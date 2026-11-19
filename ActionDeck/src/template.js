// The row template format, shared with the RowForge Mod (its
// TEMPLATE_FORMAT.md): finding and replacing %%…%% placeholders, and swapping
// a hand-typed row's references for placeholders. Pure text work: nothing here
// touches Roll20.

// %%word%% or %%word:body%%. The word must start straight after %%, so
// "%NEWLINE%%%row%%" is read as %NEWLINE% followed by %%row%%.
const PLACEHOLDER = /%%([a-z]+)(?::([^%]*))?%%/gi;
const SIMPLE = new Set(['row', 'name', 'character', 'characterid']);
const BAD_LABEL = /[%|{},]/;

/**
 * @typedef {object} Placeholder
 * @property {'row'|'name'|'character'|'characterid'|'ask'|'pick'|'attr'|'field'|'calc'} kind What it is.
 * @property {string} [label] ask: the label.
 * @property {string[]} [options] ask: the options (one is a starting value, more a list).
 * @property {string} [key] pick: "section" or "section#tag".
 * @property {string} [section] pick: the section.
 * @property {string} [field] pick: the field to read, when the value is wanted and not the ID.
 * @property {string} [attr] attr: the attribute of the target character.
 * @property {string} [name] field: the field of the new row itself.
 * @property {'current'|'max'} [which] attr: which value.
 * @property {object} [tree] calc: the calculation, read into a tree.
 */

// --- Calculations: %%calc:…%% -------------------------------------------

const CALC_FUNCTIONS = {
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  abs: Math.abs,
  min: Math.min,
  max: Math.max,
};
const CALC_TOKEN =
  /\s*(?:(\d+(?:\.\d+)?|\.\d+)|@\{([^}|]+)(?:\|(max))?\}|([a-z_]\w*)|(<=|>=|==|!=|[-+*/(),<>]))/giy;
// How many times a value that is itself one reference is followed.
const CALC_FOLLOW = 5;

/**
 * Reads a calculation into a tree. Numbers, + - * /, brackets, comparisons
 * (which give 1 or 0), the functions floor, ceil, round, abs, min and max, and
 * references: @{name}, @{name|max}, or a bare name, which can be typed in a
 * chat command where Roll20 would try to fill in @{name} itself.
 *
 * @param {string} text The calculation.
 * @returns {object|null} The tree, or null when the text is not a calculation.
 */
export function parseCalc(text) {
  const tokens = [];
  CALC_TOKEN.lastIndex = 0;
  let at = 0;
  const source = String(text ?? '');
  while (at < source.length) {
    if (/^\s*$/.test(source.slice(at))) {
      break;
    }
    CALC_TOKEN.lastIndex = at;
    const m = CALC_TOKEN.exec(source);
    if (!m) {
      return null;
    }
    at = CALC_TOKEN.lastIndex;
    if (m[1] !== undefined) {
      tokens.push({ type: 'num', value: Number(m[1]) });
    } else if (m[2] !== undefined) {
      tokens.push({ type: 'ref', name: m[2].trim(), which: m[3] ? 'max' : 'current' });
    } else if (m[4] !== undefined) {
      tokens.push({ type: 'id', value: m[4] });
    } else {
      tokens.push({ type: 'op', value: m[5] });
    }
  }
  let pos = 0;
  const peek = (value) => tokens[pos]?.type === 'op' && tokens[pos].value === value;
  const take = (value) => (peek(value) ? ((pos += 1), true) : false);
  const fail = () => {
    throw new Error('syntax');
  };
  let additive;
  const primary = () => {
    const token = tokens[pos];
    if (!token) {
      fail();
    }
    pos += 1;
    if (token.type === 'num') {
      return { num: token.value };
    }
    if (token.type === 'ref') {
      return { ref: token.name, which: token.which };
    }
    if (token.type === 'id') {
      const fn = token.value.toLowerCase();
      // A name is a function only when a bracket follows; otherwise it is a reference.
      if (!Object.hasOwn(CALC_FUNCTIONS, fn) || !take('(')) {
        return { ref: token.value, which: 'current' };
      }
      const args = [];
      do {
        args.push(additive());
      } while (take(','));
      if (!take(')')) {
        fail();
      }
      return { fn, args };
    }
    if (token.value === '(') {
      const inner = additive();
      if (!take(')')) {
        fail();
      }
      return inner;
    }
    if (token.value === '-' || token.value === '+') {
      const operand = primary();
      return token.value === '-' ? { op: '*', left: { num: -1 }, right: operand } : operand;
    }
    return fail();
  };
  const binary = (next, ops) => () => {
    let left = next();
    while (tokens[pos]?.type === 'op' && ops.includes(tokens[pos].value)) {
      const op = tokens[pos].value;
      pos += 1;
      left = { op, left, right: next() };
    }
    return left;
  };
  const multiplicative = binary(primary, ['*', '/']);
  const sum = binary(multiplicative, ['+', '-']);
  additive = binary(sum, ['<', '>', '<=', '>=', '==', '!=']);
  try {
    const tree = additive();
    return pos === tokens.length ? tree : null;
  } catch (e) {
    return null;
  }
}

/**
 * Turns a looked-up value into a number. Nothing and an empty value count as
 * 0. A value that is itself one @{reference} is followed.
 *
 * @param {string} name The name looked up.
 * @param {'current'|'max'} which Which value.
 * @param {(name: string, which: string) => string|undefined} lookup Finds a value.
 * @returns {number} The number.
 */
function calcNumber(name, which, lookup) {
  let value = lookup(name, which);
  for (let i = 0; i < CALC_FOLLOW; i += 1) {
    const text = String(value ?? '').trim();
    if (text === '') {
      return 0;
    }
    if (/^[-+]?(\d+\.?\d*|\.\d+)$/.test(text)) {
      return Number(text);
    }
    const again = /^@\{([^}|]+)(?:\|(max))?\}$/.exec(text);
    if (!again) {
      break;
    }
    value = lookup(again[1].trim(), again[2] ? 'max' : 'current');
  }
  throw new Error(`"${name}" is not a number`);
}

/**
 * Works out a calculation tree.
 *
 * @param {object} tree Tree from parseCalc.
 * @param {(name: string, which: string) => string|undefined} lookup Finds the value of a reference.
 * @returns {number} The result.
 */
export function evaluateCalc(tree, lookup) {
  if ('num' in tree) {
    return tree.num;
  }
  if ('ref' in tree) {
    return calcNumber(tree.ref, tree.which, lookup);
  }
  if ('fn' in tree) {
    return CALC_FUNCTIONS[tree.fn](...tree.args.map((arg) => evaluateCalc(arg, lookup)));
  }
  const a = evaluateCalc(tree.left, lookup);
  const b = evaluateCalc(tree.right, lookup);
  switch (tree.op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      if (b === 0) {
        throw new Error('cannot divide by zero');
      }
      return a / b;
    case '<':
      return a < b ? 1 : 0;
    case '>':
      return a > b ? 1 : 0;
    case '<=':
      return a <= b ? 1 : 0;
    case '>=':
      return a >= b ? 1 : 0;
    case '==':
      return a === b ? 1 : 0;
    default:
      return a !== b ? 1 : 0;
  }
}

/**
 * Writes a calculated number as text: whole numbers plainly, others to four places.
 *
 * @param {number} value The number.
 * @returns {string} Text.
 */
function calcText(value) {
  return String(Number.isInteger(value) ? value : Math.round(value * 1e4) / 1e4);
}

/**
 * Reads one placeholder.
 *
 * @param {string} word The word after %%.
 * @param {string|undefined} body The text after the colon.
 * @returns {Placeholder|null} What it is, or null when it is not a placeholder.
 */
export function readPlaceholder(word, body) {
  const kind = word.toLowerCase();
  if (SIMPLE.has(kind)) {
    return body === undefined ? { kind } : null;
  }
  if (body === undefined) {
    return null;
  }
  if (kind === 'calc') {
    const tree = parseCalc(body);
    return tree ? { kind, tree } : null;
  }
  if (kind === 'field') {
    const name = body.trim();
    return /^[\w-]+$/.test(name) ? { kind, name } : null;
  }
  if (kind === 'attr') {
    const m = /^([^|{}]+?)\s*(?:\|\s*(max)\s*)?$/i.exec(body.trim());
    return m ? { kind, attr: m[1].trim(), which: m[2] ? 'max' : 'current' } : null;
  }
  const [head, ...rest] = body.split('|');
  const first = head.trim();
  if (!first || BAD_LABEL.test(first)) {
    return null;
  }
  if (kind === 'ask') {
    return { kind, label: first, options: rest };
  }
  if (kind === 'pick') {
    const field = (rest[0] || '').trim();
    if (rest.length > 1 || !/^[^_#\s]+(#\w+)?$/.test(first) || (rest.length === 1 && !field)) {
      return null;
    }
    const [section, tag] = first.split('#');
    const key = tag ? `${section.toLowerCase()}#${tag}` : section.toLowerCase();
    return { kind, key, section, field };
  }
  return null;
}

/**
 * Lists what a set of values asks for.
 *
 * @param {string[]} values Field values, in order.
 * @returns {{asks: {label: string, options: string[]}[], picks: {key: string, section: string}[], unknown: string[]}} What is needed and what was not understood.
 */
export function scanValues(values) {
  const asks = new Map();
  const picks = new Map();
  const unknown = new Set();
  for (const value of values) {
    for (const m of String(value ?? '').matchAll(PLACEHOLDER)) {
      const found = readPlaceholder(m[1], m[2]);
      if (!found) {
        unknown.add(m[0]);
      } else if (found.kind === 'ask') {
        // The first use of a label that gives options supplies them.
        const known = asks.get(found.label);
        if (!known || (known.options.length === 0 && found.options.length > 0)) {
          asks.set(found.label, { label: found.label, options: found.options });
        }
      } else if (found.kind === 'pick' && !picks.has(found.key)) {
        picks.set(found.key, { key: found.key, section: found.section });
      }
    }
  }
  return { asks: [...asks.values()], picks: [...picks.values()], unknown: [...unknown] };
}

/**
 * @typedef {object} RenderContext
 * @property {string} row The new row's ID.
 * @property {string} name The new row's name.
 * @property {string} character The target character's name.
 * @property {string} characterId The target character's ID.
 * @property {Record<string, string>} ask Answers by label.
 * @property {Record<string, string>} pick Chosen row IDs by key.
 * @property {(section: string, rowId: string, field: string) => string|undefined} [readField] Reads a field of a chosen row.
 * @property {(name: string, which: string) => string|undefined} [readAttr] Reads an attribute of the target character.
 * @property {(name: string, which: string) => string|undefined} [lookup] Finds what a reference in a calculation stands for.
 * @property {(name: string) => string|undefined} [field] Reads a field of the new row itself, as it will be written.
 */

/**
 * Replaces the placeholders in a value. Text that is not a placeholder, and
 * placeholders with no answer, are left as they are.
 *
 * @param {string} value Field value.
 * @param {RenderContext} ctx What to replace them with.
 * @param {Set<string>} [missing] Gathers what had no answer: "ask:Label" or "pick:key".
 * @param {Set<string>} [problems] Gathers why a calculation could not be worked out.
 * @returns {string} The value with placeholders replaced.
 */
export function renderValue(value, ctx, missing, problems) {
  return String(value ?? '').replaceAll(PLACEHOLDER, (whole, word, body) => {
    const found = readPlaceholder(word, body);
    if (!found) {
      return whole;
    }
    if (found.kind === 'ask') {
      if (ctx.ask && Object.hasOwn(ctx.ask, found.label)) {
        return String(ctx.ask[found.label]);
      }
      missing?.add(`ask:${found.label}`);
      return whole;
    }
    if (found.kind === 'pick') {
      const rowId = ctx.pick?.[found.key];
      if (!rowId) {
        missing?.add(`pick:${found.key}`);
        return whole;
      }
      if (!found.field) {
        return rowId;
      }
      return ctx.readField?.(found.section, rowId, found.field) ?? '';
    }
    if (found.kind === 'attr') {
      return ctx.readAttr?.(found.attr, found.which) ?? '';
    }
    if (found.kind === 'field') {
      try {
        return ctx.field?.(found.name) ?? '';
      } catch (e) {
        problems?.add(e.message);
        return whole;
      }
    }
    if (found.kind === 'calc') {
      try {
        return calcText(evaluateCalc(found.tree, ctx.lookup || (() => undefined)));
      } catch (e) {
        problems?.add(e.message);
        return whole;
      }
    }
    if (found.kind === 'characterid') {
      return ctx.characterId ?? '';
    }
    return ctx[found.kind] ?? '';
  });
}

/**
 * Escapes text for use inside a regular expression.
 *
 * @param {string} text Text.
 * @returns {string} Escaped text.
 */
function escapeRegExp(text) {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * @typedef {object} AdoptSource
 * @property {string} section The row's own section.
 * @property {string} rowId The row's own ID.
 * @property {number} index The row's own position in its section.
 * @property {string} name The row's own name.
 * @property {{section: string, rowIds: string[]}[]} links Linked sections and the IDs of their rows, in sheet order.
 */

/**
 * Makes a swapper that turns a hand-typed row's references into placeholders
 * (TEMPLATE_FORMAT.md, section 9). One swapper is used for all of a row's
 * values so the same linked row always gets the same placeholder.
 *
 * @param {AdoptSource} source The row being turned into a master.
 * @returns {{swap: (value: string, isNameField?: boolean) => string, report: () => {self: number, linked: Record<string, number>, named: number, left: string[]}}} The swapper and what it did.
 */
export function createAdopter(source) {
  const counts = { self: 0, linked: {}, named: 0 };
  const left = new Set();
  // Per linked section: which row (by position or ID) got which pick key.
  const keys = new Map();
  const linkBySection = new Map(source.links.map((l) => [l.section.toLowerCase(), l]));

  const pickFor = (link, rowKey) => {
    const lower = link.section.toLowerCase();
    if (!keys.has(lower)) {
      keys.set(lower, new Map());
    }
    const known = keys.get(lower);
    if (!known.has(rowKey)) {
      known.set(rowKey, known.size === 0 ? link.section : `${link.section}#${known.size + 1}`);
    }
    counts.linked[lower] = (counts.linked[lower] || 0) + 1;
    return `%%pick:${known.get(rowKey)}%%`;
  };

  // A linked row is one row whether a value names it by position or by ID.
  const rowKeyOf = (link, position, rowId) => {
    if (rowId) {
      const at = link.rowIds.findIndex((id) => id.toLowerCase() === rowId.toLowerCase());
      return at >= 0 ? `#${at}` : rowId.toLowerCase();
    }
    return `#${position}`;
  };

  const swap = (value, isNameField = false) => {
    let text = String(value ?? '');
    if (isNameField) {
      return text;
    }
    // References by position: repeating_<section>_$<n>_
    text = text.replaceAll(/repeating_([^_\s|{}@]+)_\$(\d+)_/gi, (whole, section, n) => {
      const lower = section.toLowerCase();
      if (lower === source.section.toLowerCase()) {
        if (Number(n) === source.index) {
          counts.self += 1;
          return `repeating_${section}_%%row%%_`;
        }
        left.add(whole);
        return whole;
      }
      const link = linkBySection.get(lower);
      if (link) {
        return `repeating_${section}_${pickFor(link, rowKeyOf(link, Number(n)))}_`;
      }
      left.add(whole);
      return whole;
    });
    // The row's own ID.
    text = text.replaceAll(new RegExp(escapeRegExp(source.rowId), 'gi'), () => {
      counts.self += 1;
      return '%%row%%';
    });
    // IDs of rows in linked sections.
    for (const link of source.links) {
      for (const rowId of link.rowIds) {
        text = text.replaceAll(new RegExp(escapeRegExp(rowId), 'gi'), () =>
          pickFor(link, rowKeyOf(link, -1, rowId))
        );
      }
    }
    // The row's own name.
    if (source.name.length >= 3) {
      text = text.replaceAll(source.name, () => {
        counts.named += 1;
        return '%%name%%';
      });
    }
    return text;
  };

  return { swap, report: () => ({ ...counts, left: [...left] }) };
}
