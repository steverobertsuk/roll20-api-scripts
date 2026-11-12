/**
 * NOTE: GENERATED FILE - DO NOT EDIT DIRECTLY.
 * NOTE: Source files live under src/ and are bundled with `npm run build`.
 * ------------------------------------------------
 * Name: ActionDeck
 * Script: ActionDeck.js
 * Version: 1.0.0
 * Built: 2026-11-12T02:33:32.016Z
 */
const ActionDeckMod = (() => {
  'use strict';

  // Build-time placeholders replaced by rollup.config.js inject-build-metadata plugin.
  const SCRIPT_NAME = 'ActionDeck';
  const SCRIPT_VERSION = '1.0.0';
  const SCRIPT_LAST_UPDATED = '2026-11-12T02:33:32.016Z';

  const STATE_KEY = 'ActionDeck';
  const SCHEMA_VERSION = 1;

  // One command word only, so no other Mod's command is taken.
  const COMMAND = '!actiondeck';

  // The player ID Roll20 gives chat messages sent by Mods with sendChat.
  const API_PLAYER_ID = 'API';

  const HANDOUT_HELP_NAME = 'ActionDeck - Help';
  // Journal icon (the handouts' avatar): the purple ActionDeck icon in Roll20's
  // file store. Roll20 keeps it as `.../max.webp?<number>`, so an icon is matched
  // on its image path. Only the webp files exist (thumb.png is a 404).
  // Roll20 always shows the full-size file at the top of an open handout, so the
  // uploaded image is a 100 pixel copy, not the full artwork.
  const HANDOUT_ICON_PATH = '/images/506991420/7OQwJKQXeUh95nIK-8v5dA/';
  const HANDOUT_ICON = `https://files.d20.io${HANDOUT_ICON_PATH}thumb.webp`;
  // Opens a handout from a chat link.
  const HANDOUT_URL = 'http://journal.roll20.net/handout/';
  // A pack exported for editing is kept in a handout with this name and the pack's ID.
  const HANDOUT_PACK_PREFIX = 'ActionDeck Pack - ';
  // How many removed buttons are kept for Undo.
  const RECYCLE_LIMIT = 20;
  // Shared decks (no character) are handouts with this in front of their name.
  const SHARED_PREFIX = 'ActionDeck - ';

  // Row templates. The format is shared with the RowForge Mod, so the attribute
  // names are that format's, whatever Mod wrote them: a row made by one Mod can
  // be re-applied by the other.
  const TEMPLATE_FORMAT_VERSION = 1;
  const TEMPLATE_TRACK_FIELD = 'rowforge';
  const TEMPLATE_MASTER_FIELD = 'rowforge_master';
  const TEMPLATE_RESERVED_PREFIX = 'rowforge';
  const TEMPLATE_DEFAULT_NAME = '%%ask:Name%%';
  // Fields that can hold a row's name, first match wins, after the one the pack
  // gives for the section.
  const TEMPLATE_NAME_FIELDS = Object.freeze([
    'name',
    'weapon',
    'spellname',
    'itemname',
    'atkname',
    'title',
    'label',
  ]);
  // Fields a sheet usually works out for itself, left out of a copy when
  // neither the master nor the pack says otherwise.
  const TEMPLATE_SKIP_FIELDS = Object.freeze(['*_roll', '*_roll2', '*_roll3', '*_display']);
  // How many rows a list shows before it says how many more there are.
  const TEMPLATE_LIST_LIMIT = 40;

  const AUTHOR_LINKS = {
    maintainer: {
      name: 'MidNiteShadow7',
      profile: 'https://app.roll20.net/users/16506286/midniteshadow7',
      github: 'https://github.com/steverobertsuk',
    },
  };

  // What a deck entry can be.
  const ENTRY_KIND = Object.freeze({
    ROW: 'row',
    // A roll of the character as a whole, such as a skill or a save.
    CHECK: 'check',
    RESOURCE: 'resource',
    COMMAND: 'command',
  });

  // How a row entry rolls: a card built by ActionDeck, or the sheet's own roll.
  const ENTRY_MODE = Object.freeze({ CARD: 'card', SHEET: 'sheet' });

  // How deep attribute references inside attribute values are followed.
  const RESOLVE_DEPTH = 12;
  // How long one character's attributes are kept in memory between reads.
  const ATTR_CACHE_MS = 1500;
  // How long sheet changes are gathered before a deck is redrawn.
  const REDRAW_DELAY_MS = 600;

  const SETTING_CHOICES = Object.freeze({
    wizardAccess: ['gm', 'players'],
    macroAccess: ['gm', 'players'],
    visibility: ['sheet', 'public', 'gm'],
    speakAs: ['character', 'player'],
    injections: ['honour', 'strip'],
    deckSync: ['ask', 'auto', 'off'],
    deckSharing: ['controllers', 'journal', 'all'],
    handoutEdit: ['none', 'controllers'],
    outcomes: ['gm', 'public', 'off'],
  });

  const DEFAULT_SETTINGS = {
    language: 'en-US',
    // Who may add and change deck buttons.
    wizardAccess: 'gm',
    // Who may turn deck buttons into macros.
    macroAccess: 'players',
    // Who sees cards: as the sheet says, everyone, or the GM and the roller.
    visibility: 'sheet',
    speakAs: 'character',
    // Roll-template text typed into sheet fields: honour it (as the sheet's own
    // roll does) or strip it.
    injections: 'honour',
    pack: 'auto',
    // A new row on the sheet: ask the GM, add a button for it, or do nothing.
    deckSync: 'ask',
    // Who sees a deck handout: the character's controllers, everyone who can see
    // the character's journal entry, or all players.
    deckSharing: 'controllers',
    // Who can edit the deck handout's text. Edits do not change the deck and are
    // lost at the next redraw, so this is best left at none.
    handoutEdit: 'none',
    // When a button asks for a target, who is told how the roll went against
    // the target's defence. The defence itself is never shown.
    outcomes: 'gm',
    deckName: 'ActionDeck - {character}',
    // The journal folder the GM keeps decks in. A Mod cannot move journal
    // entries, so ActionDeck only says which decks are outside it. Empty for none.
    deckFolder: 'Action Decks',
    // Row templates: the character that holds the master rows (a name or an ID;
    // empty until chosen), and how the name of a master row starts.
    templateCharacter: '',
    masterPrefix: 'Master',
  };

  const COLOR_HEADER_BG = '#1d1638';
  const COLOR_HEADER_TEXT = '#f3edff';
  const COLOR_CARD_BG_TOP = '#2a1f4f';
  const COLOR_CARD_BG_BOTTOM = '#151027';
  const COLOR_BORDER = '#4b3a85';
  const COLOR_TEXT = '#ece8f7';
  const COLOR_MUTED = '#a99fc9';
  const COLOR_ACCENT = '#b388ff';
  const COLOR_BUTTON_BG = '#6a0dad';
  const COLOR_BUTTON_TEXT = '#ffffff';
  const COLOR_BUTTON2_BG = '#2f2556';
  const COLOR_BUTTON2_BORDER = '#5b4a99';
  const COLOR_WARNING_BG = '#fef3c7';
  const COLOR_WARNING_BORDER = '#92400e';
  const COLOR_WARNING_TEXT = '#92400e';
  const COLOR_ERROR_BG = '#fee2e2';
  const COLOR_ERROR_BORDER = '#991b1b';
  const COLOR_ERROR_TEXT = '#991b1b';

  /**
   * Returns true when a value is a plain non-null, non-array object.
   *
   * @param {*} value Value to test.
   * @returns {boolean} True when the value is a record.
   */
  function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  /**
   * Converts a value to trimmed text, treating null and undefined as empty.
   *
   * @param {*} value Value to convert.
   * @returns {string} Trimmed string.
   */
  function toText(value) {
    return value === null || value === undefined ? '' : String(value).trim();
  }

  /**
   * Escapes HTML special characters.
   *
   * @param {*} text Text to escape.
   * @returns {string} Escaped text.
   */
  function escapeHtml(text) {
    return String(text)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  // Characters Roll20's chat would act on: rolls, attribute and ability calls,
  // queries and macros. Sheet values shown in menus go through this.
  const CHAT_ENTITIES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
    '[': '&#91;',
    ']': '&#93;',
    '{': '&#123;',
    '}': '&#125;',
    '@': '&#64;',
    '%': '&#37;',
    '?': '&#63;',
    '#': '&#35;',
    '|': '&#124;',
    '`': '&#96;',
    '~': '&#126;',
  };

  /**
   * Escapes text so Roll20's chat shows it as written instead of running it.
   *
   * @param {*} text Text to escape.
   * @returns {string} Escaped text.
   */
  function escapeForChat(text) {
    return String(text).replaceAll(/[&<>"'[\]{}@%?#|`~]/g, (c) => CHAT_ENTITIES[c]);
  }

  /**
   * Escapes text for use as an option label inside a roll query. The characters
   * that would end the option or the query become HTML entities, which Roll20
   * shows as the characters themselves.
   *
   * @param {*} text Label text.
   * @returns {string} Safe label.
   */
  function escapeQueryLabel(text) {
    return String(text).replaceAll(/[|,{}&()]/g, (c) => `&#${c.charCodeAt(0)};`);
  }

  /**
   * Parses a number. Roll20 keeps values as numbers or as text ("10").
   *
   * @param {*} raw Raw value.
   * @returns {number|null} Finite number, or null when the value is empty or not a number.
   */
  function toNumber(raw) {
    if (typeof raw === 'number') {
      return Number.isFinite(raw) ? raw : null;
    }
    const text = toText(raw);
    if (text === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(text)) {
      return null;
    }
    return Number(text);
  }

  /**
   * Shortens text to a maximum length.
   *
   * @param {*} text Text.
   * @param {number} max Maximum length.
   * @returns {string} Text, cut with an ellipsis when too long.
   */
  function truncate(text, max) {
    const s = toText(text);
    return s.length > max ? `${s.slice(0, max - 1)}…` : s;
  }

  /**
   * Gives a handout ActionDeck's journal icon, unless it already has it or
   * there is no icon to give.
   *
   * @param {object} handout Roll20 handout.
   * @param {string} icon Icon URL.
   * @param {string} iconPath The part of the URL that identifies the image.
   * @returns {void}
   */
  function ensureIcon(handout, icon, iconPath) {
    if (handout && icon && !String(handout.get('avatar') || '').includes(iconPath)) {
      handout.set('avatar', icon);
    }
  }

  /**
   * Makes a short ID for a deck entry.
   *
   * @returns {string} Eight letters and digits.
   */
  function shortId() {
    let id = '';
    while (id.length < 8) {
      id += Math.floor(Math.random() * 36).toString(36);
    }
    return id;
  }

  /**
   * Makes a short, stable key for a piece of text (a prompt), so a button and
   * the card it runs can refer to the same prompt without storing it.
   *
   * @param {string} text Text to key.
   * @returns {string} Key such as "q1x9f3a".
   */
  function hashKey(text) {
    let h = 5381;
    for (let i = 0; i < text.length; i += 1) {
      h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
    }
    return `q${h.toString(36)}`;
  }

  /**
   * Splits a comma-separated list into trimmed, non-empty items.
   *
   * @param {*} text List text, or an array.
   * @returns {string[]} Items.
   */
  function splitList(text) {
    const parts = Array.isArray(text) ? text : String(text ?? '').split(',');
    return parts.map((item) => toText(item)).filter(Boolean);
  }

  /**
   * Builds a test for field names from patterns in which * stands for any run
   * of characters. Case is ignored.
   *
   * @param {string[]} patterns Patterns.
   * @returns {(name: string) => boolean} True when a name matches any pattern.
   */
  function globMatcher(patterns) {
    const tests = patterns.map(
      (pattern) =>
        new RegExp(
          `^${pattern
            .split('*')
            .map((part) => part.replaceAll(/[.+?^${}()|[\]\\]/g, '\\$&'))
            .join('.*')}$`,
          'i'
        )
    );
    return (name) => tests.some((re) => re.test(name));
  }

  /**
   * Reads JSON without throwing.
   *
   * @param {*} text JSON text.
   * @returns {object|null} The record, or null when the text is not a JSON object.
   */
  function parseRecord(text) {
    try {
      const value = JSON.parse(String(text ?? ''));
      return isRecord(value) ? value : null;
    } catch (e) {
      return null;
    }
  }

  const CHAT_CARD_STYLE = [
    'width:100%',
    'border-radius:4px',
    'box-shadow:1px 1px 3px rgba(0,0,0,0.4)',
    'text-align:left',
    'margin:2px auto',
    `border:1px solid ${COLOR_BORDER}`,
    `color:${COLOR_TEXT}`,
    `background-image:-webkit-linear-gradient(135deg,${COLOR_CARD_BG_TOP} 0%,${COLOR_CARD_BG_BOTTOM} 100%)`,
    `background-color:${COLOR_CARD_BG_BOTTOM}`,
    'overflow:hidden',
  ].join(';');

  const CHAT_HEADER_STYLE = [
    `background:${COLOR_HEADER_BG}`,
    `color:${COLOR_HEADER_TEXT}`,
    'padding:4px 8px',
    `border-bottom:2px solid ${COLOR_ACCENT}`,
    'font-variant:small-caps',
    'font-weight:bold',
    'font-size:1.05em',
    'text-align:center',
    'letter-spacing:0.05em',
  ].join(';');

  const CHAT_CONTENT_STYLE = 'padding:5px 8px;line-height:1.5';

  // How a button sits in a line of text, and how it fills a cell of a button grid.
  const BUTTON_INLINE_LAYOUT = 'display:inline-block;margin:1px 2px';
  const BUTTON_GRID_LAYOUT = 'display:block;margin:0;text-align:center';

  const BUTTON_STYLE = [
    `background:${COLOR_BUTTON_BG}`,
    `color:${COLOR_BUTTON_TEXT}`,
    // Same width of border as the secondary button, so both are the same height.
    `border:1px solid ${COLOR_BUTTON_BG}`,
    'padding:2px 7px',
    'border-radius:3px',
    'text-decoration:none',
    'font-size:0.9em',
    BUTTON_INLINE_LAYOUT,
  ].join(';');

  const BUTTON_SECONDARY_STYLE = [
    `background:${COLOR_BUTTON2_BG}`,
    `color:${COLOR_TEXT}`,
    `border:1px solid ${COLOR_BUTTON2_BORDER}`,
    'padding:2px 7px',
    'border-radius:3px',
    'text-decoration:none',
    'font-size:0.9em',
    BUTTON_INLINE_LAYOUT,
  ].join(';');

  // Matches the section headings of a deck handout.
  const SECTION_LABEL_STYLE = [
    `background:${COLOR_HEADER_BG}`,
    `color:${COLOR_ACCENT}`,
    `border-left:3px solid ${COLOR_ACCENT}`,
    'padding:2px 8px',
    'font-variant:small-caps',
    'font-weight:bold',
    'letter-spacing:0.05em',
    'margin:8px 0 3px 0',
  ].join(';');

  const DIVIDER_STYLE = `border:none;border-top:1px solid ${COLOR_BORDER};margin:4px 0`;

  /**
   * Returns the whisper target for a player, falling back to all GMs.
   *
   * Double quotes are stripped so the name is safe inside /w "name".
   *
   * @param {string} [playerId] Roll20 player ID.
   * @returns {string} Whisper target text.
   */
  function whisperTarget(playerId) {
    const player = playerId ? getObj('player', playerId) : null;
    if (!player) {
      return 'gm';
    }
    return `"${String(player.get('displayname') || playerId).replaceAll('"', '')}"`;
  }

  /**
   * Sends a styled card whispered to a player, or to every GM when no player is given.
   *
   * @param {string|null} playerId Roll20 player ID.
   * @param {string} title Card header text.
   * @param {string|string[]} content HTML body content.
   * @returns {void}
   */
  function whisper(playerId, title, content) {
    const body = Array.isArray(content) ? content.join('') : content;
    sendChat(SCRIPT_NAME, `/w ${whisperTarget(playerId)} ${buildCard$1(title, body)}`, null, {
      noarchive: true,
    });
  }

  /**
   * Sends a warning whispered to a player (or every GM).
   *
   * @param {string|null} playerId Roll20 player ID.
   * @param {string} message Warning text.
   * @returns {void}
   */
  function whisperWarning(playerId, message) {
    const style = [
      `background:${COLOR_WARNING_BG}`,
      `color:${COLOR_WARNING_TEXT}`,
      `border:1px solid ${COLOR_WARNING_BORDER}`,
      'padding:4px 8px',
      'border-radius:4px',
      'font-size:0.95em',
    ].join(';');
    const html = `<div style="${style}">${escapeHtml(message)}</div>`;
    sendChat(SCRIPT_NAME, `/w ${whisperTarget(playerId)} ${html}`, null, { noarchive: true });
  }

  /**
   * Sends an error whispered to a player (or every GM).
   *
   * @param {string|null} playerId Roll20 player ID.
   * @param {string} message What went wrong.
   * @param {string} [hint] How to fix it.
   * @returns {void}
   */
  function whisperError(playerId, message, hint) {
    const style = [
      `background:${COLOR_ERROR_BG}`,
      `color:${COLOR_ERROR_TEXT}`,
      `border:1px solid ${COLOR_ERROR_BORDER}`,
      'padding:4px 8px',
      'border-radius:4px',
      'font-size:0.95em',
    ].join(';');
    const hintHtml = hint
      ? `<div style="margin-top:3px;font-size:0.9em">${escapeHtml(hint)}</div>`
      : '';
    const html = `<div style="${style}"><strong>${escapeHtml(message)}</strong>${hintHtml}</div>`;
    sendChat(SCRIPT_NAME, `/w ${whisperTarget(playerId)} ${html}`, null, { noarchive: true });
  }

  /**
   * Builds a styled chat card.
   *
   * @param {string} title Header text (escaped).
   * @param {string} body Body HTML (trusted).
   * @returns {string} HTML string.
   */
  function buildCard$1(title, body) {
    return [
      `<div style="${CHAT_CARD_STYLE}">`,
      `<div style="${CHAT_HEADER_STYLE}">${escapeHtml(title)}</div>`,
      `<div style="${CHAT_CONTENT_STYLE}">${body}</div>`,
      '</div>',
    ].join('');
  }

  /**
   * Builds a primary action button.
   *
   * @param {string} label Button label.
   * @param {string} command Chat command the button runs.
   * @returns {string} HTML anchor.
   */
  function buildButton(label, command) {
    return `<a href="${escapeHtml(command)}" style="${BUTTON_STYLE}">${escapeHtml(label)}</a>`;
  }

  /**
   * Builds a secondary action button.
   *
   * @param {string} label Button label.
   * @param {string} command Chat command the button runs.
   * @param {string} [prefixHtml=''] Trusted HTML shown before the label, such as a flag.
   * @returns {string} HTML anchor.
   */
  function buildSecondaryButton(label, command, prefixHtml = '') {
    return `<a href="${escapeHtml(command)}" style="${BUTTON_SECONDARY_STYLE}">${prefixHtml}${escapeHtml(label)}</a>`;
  }

  /**
   * Lays buttons out in equal columns, each button filling its cell, so a set
   * of buttons lines up instead of wrapping wherever the labels happen to end.
   * A button left over on the last row takes the whole row.
   *
   * @param {string[]} buttons Button HTML from buildButton or buildSecondaryButton; empty items are skipped.
   * @param {number} [columns=2] Buttons per row.
   * @returns {string} HTML table, or an empty string when there are no buttons.
   */
  function buildButtonGrid(buttons, columns = 2) {
    const list = buttons.filter(Boolean);
    if (list.length === 0) {
      return '';
    }
    const width = Math.floor(100 / columns);
    const rows = [];
    for (let i = 0; i < list.length; i += columns) {
      const row = list.slice(i, i + columns);
      const span = row.length === 1 && columns > 1 ? ` colspan="${columns}"` : '';
      rows.push(
        `<tr>${row
          .map(
            (button) =>
              `<td${span} style="width:${span ? 100 : width}%;padding:2px">${button.replace(BUTTON_INLINE_LAYOUT, BUTTON_GRID_LAYOUT)}</td>`
          )
          .join('')}</tr>`
      );
    }
    return `<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0">${rows.join('')}</table>`;
  }

  /**
   * Builds a Twemoji asset URL for a locale flag.
   *
   * @param {string} flag Unicode regional-indicator flag.
   * @returns {string} SVG asset URL or an empty string.
   */
  function flagAssetUrl(flag) {
    const codepoints = Array.from(String(flag || '').trim())
      .map((character) => character.codePointAt(0).toString(16))
      .join('-');
    return codepoints
      ? `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${codepoints}.svg`
      : '';
  }

  /**
   * Builds a locale's flag as a Twemoji image. Roll20 on Windows shows emoji
   * flags as letter pairs, so the flag is drawn from an SVG instead.
   *
   * @param {object} locale Locale metadata.
   * @returns {string} Trusted flag HTML, or an empty string when there is no flag.
   */
  function buildLocaleFlag(locale) {
    const label = escapeHtml(locale?.flagLabel || locale?.name || '');
    const url = flagAssetUrl(locale?.flag);
    if (!url) {
      return '';
    }
    return `<img src="${escapeHtml(url)}" alt="${label}" title="${label}" style="width:1.1em;height:1.1em;vertical-align:-0.15em;margin-right:4px;" />`;
  }

  /**
   * Builds a section label.
   *
   * @param {string} text Label text.
   * @returns {string} HTML string.
   */
  function buildSectionLabel(text) {
    return `<div style="${SECTION_LABEL_STYLE}">${escapeHtml(text)}</div>`;
  }

  /**
   * Builds a horizontal divider.
   *
   * @returns {string} HTML string.
   */
  function buildDivider() {
    return `<hr style="${DIVIDER_STYLE}">`;
  }

  /**
   * Builds a label/value row. The value may be trusted HTML (e.g. a button).
   * The label is shown as written, so sheet text in it cannot run as chat
   * commands.
   *
   * @param {string} label Label text (escaped).
   * @param {string} valueHtml Value HTML.
   * @param {boolean} [keepTogether=false] Keeps the value on one line and lets the label take what is left, for a row of buttons.
   * @returns {string} HTML string.
   */
  function buildRow(label, valueHtml, keepTogether = false) {
    const labelWidth = keepTogether ? '' : 'width:50%;';
    const valueWidth = keepTogether ? 'white-space:nowrap;' : 'width:50%;';
    return [
      '<table style="width:100%;border-collapse:collapse;margin:1px 0"><tr>',
      `<td style="color:${COLOR_MUTED};${labelWidth}font-size:0.9em;vertical-align:middle">${escapeForChat(label)}</td>`,
      `<td style="text-align:right;${valueWidth}vertical-align:middle">${valueHtml}</td>`,
      '</tr></table>',
    ].join('');
  }

  // Working out simple rolls that have no dice in them.
  //
  // Roll20 reads a roll nested inside another ("[[ [[2+1]]d6 ]]") from the
  // inside out, but a Mod's chat message fails when the nested roll comes
  // straight after a "[", as in a table roll: [[1t[[[{1,0}>1]]Name]]]. Such
  // nested rolls are sums and comparisons with fixed numbers, so ActionDeck
  // works them out itself before sending.

  const FUNCTIONS = { ceil: Math.ceil, floor: Math.floor, round: Math.round, abs: Math.abs };

  /**
   * Works out an expression of numbers, + - * /, brackets, ceil(), floor(),
   * round() and abs(), or a group with a target such as {1,0}>1 (how many of
   * the group meet the target).
   *
   * @param {string} text Expression.
   * @returns {number|null} Result, or null when it is anything else (dice, labels, text).
   */
  function evaluate(text) {
    const src = String(text).replace(/\s+/g, '');
    let pos = 0;
    const fail = () => {
      throw new Error('not simple');
    };
    const number = () => {
      const m = /^\d+(\.\d+)?/.exec(src.slice(pos));
      if (!m) {
        fail();
      }
      pos += m[0].length;
      return Number(m[0]);
    };
    let sum;
    const atom = () => {
      if (src[pos] === '-') {
        pos += 1;
        return -atom();
      }
      if (src[pos] === '+') {
        pos += 1;
        return atom();
      }
      if (src[pos] === '(') {
        pos += 1;
        const value = sum();
        if (src[pos] !== ')') {
          fail();
        }
        pos += 1;
        return value;
      }
      const fn = /^(ceil|floor|round|abs)\(/.exec(src.slice(pos));
      if (fn) {
        pos += fn[0].length;
        const value = sum();
        if (src[pos] !== ')') {
          fail();
        }
        pos += 1;
        return FUNCTIONS[fn[1]](value);
      }
      return number();
    };
    const product = () => {
      let value = atom();
      while (src[pos] === '*' || src[pos] === '/') {
        const op = src[pos];
        pos += 1;
        const right = atom();
        value = op === '*' ? value * right : value / right;
      }
      return value;
    };
    sum = () => {
      let value = product();
      while (src[pos] === '+' || src[pos] === '-') {
        const op = src[pos];
        pos += 1;
        const right = product();
        value = op === '+' ? value + right : value - right;
      }
      return value;
    };
    try {
      let result;
      if (src[pos] === '{') {
        pos += 1;
        const items = [sum()];
        while (src[pos] === ',') {
          pos += 1;
          items.push(sum());
        }
        if (src[pos] !== '}' || !/[<>]/.test(src[pos + 1] || '')) {
          fail();
        }
        const above = src[pos + 1] === '>';
        pos += 2;
        const target = sum();
        result = items.filter((v) => (above ? v >= target : v <= target)).length;
      } else {
        result = sum();
      }
      return pos === src.length && Number.isFinite(result) ? result : null;
    } catch (e) {
      return null;
    }
  }

  /**
   * Replaces nested rolls that come straight after a "[" with their results,
   * when they have no dice in them.
   *
   * @param {string} text Chat text.
   * @returns {string} Text a Mod can send.
   */
  function settleNestedRolls(text) {
    let out = String(text);
    for (let i = 0; i < 20; i += 1) {
      let changed = false;
      // Exactly three brackets: one that belongs to the outer roll, then the
      // nested roll. Four is a nested roll leading a roll, which Roll20 reads.
      out = out.replace(/(?<!\[)\[\[\[(?!\[)([^[\]]*)\]\]/g, (whole, inner) => {
        const value = evaluate(inner);
        if (value === null) {
          return whole;
        }
        changed = true;
        return `[${value}`;
      });
      if (!changed) {
        break;
      }
    }
    return out;
  }

  // Reading and writing character sheets: attributes, repeating rows and who
  // controls a character. Nothing here knows about any game system.

  // repeating_<section>_<row id>_<field>. Row IDs are 20 characters, start with
  // "-" and can themselves hold "_" and "-".
  const ROW_ATTR = /^repeating_([^_]+)_(-[A-Za-z0-9_-]{19})_(.+)$/;

  const cache = new Map();

  /**
   * Reads every attribute of a character once and indexes it by lower-cased
   * name. Kept for a moment so one button press does one read.
   *
   * @param {string} charId Character ID.
   * @returns {{byName: Map<string, object>, list: object[]}} Index.
   */
  function attrIndex(charId) {
    const hit = cache.get(charId);
    if (hit && Date.now() - hit.at < ATTR_CACHE_MS) {
      return hit;
    }
    const list = findObjs({ _type: 'attribute', _characterid: charId });
    const byName = new Map();
    for (const attr of list) {
      const key = String(attr.get('name') || '').toLowerCase();
      if (!byName.has(key)) {
        byName.set(key, attr);
      }
    }
    const entry = { byName, list, at: Date.now() };
    cache.set(charId, entry);
    return entry;
  }

  /**
   * Forgets what is remembered about a character's attributes.
   *
   * @param {string} [charId] Character ID; every character when omitted.
   * @returns {void}
   */
  function forgetAttrs(charId) {
    if (charId) {
      cache.delete(charId);
    } else {
      cache.clear();
    }
  }

  /**
   * Returns an attribute object by name, ignoring case.
   *
   * @param {string} charId Character ID.
   * @param {string} name Attribute name.
   * @returns {object|undefined} Roll20 attribute.
   */
  function getAttrObj(charId, name) {
    return attrIndex(charId).byName.get(String(name).toLowerCase());
  }

  /**
   * Says whether a character has an attribute.
   *
   * @param {string} charId Character ID.
   * @param {string} name Attribute name.
   * @returns {boolean} True when it exists.
   */
  function hasAttr(charId, name) {
    return !!getAttrObj(charId, name);
  }

  /**
   * Returns an attribute's value as text. An attribute the character does not
   * have falls back to the sheet's default, when the sheet has one.
   *
   * @param {string} charId Character ID.
   * @param {string} name Attribute name.
   * @param {'current'|'max'} [which='current'] Which value.
   * @returns {string|undefined} Value, or undefined when there is none.
   */
  function getAttr(charId, name, which = 'current') {
    const obj = getAttrObj(charId, name);
    if (obj) {
      const value = obj.get(which);
      return value === null || value === undefined ? '' : String(value);
    }
    if (!String(name).toLowerCase().startsWith('repeating_')) {
      try {
        const value = getAttrByName(charId, name, which);
        if (value !== undefined && value !== null && value !== '') {
          return String(value);
        }
      } catch (e) {
        // No sheet default: fall through.
      }
    }
    return undefined;
  }

  /**
   * Sets an attribute so the sheet's own workers run, creating it when needed.
   *
   * @param {string} charId Character ID.
   * @param {string} name Attribute name.
   * @param {string|number} value New value.
   * @returns {void}
   */
  function setAttr(charId, name, value) {
    const obj = getAttrObj(charId, name);
    if (obj) {
      if (typeof obj.setWithWorker === 'function') {
        obj.setWithWorker({ current: value });
      } else {
        obj.set('current', value);
      }
    } else {
      createObj('attribute', { _characterid: charId, name, current: value, max: '' });
    }
    forgetAttrs(charId);
  }

  /**
   * Lists the row IDs of a repeating section in the order the sheet shows
   * them: the saved order first, then the rest as created.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name without "repeating_".
   * @returns {string[]} Row IDs as the attributes spell them.
   */
  function rowIds(charId, section) {
    const wanted = section.toLowerCase();
    const seen = new Map();
    for (const attr of attrIndex(charId).list) {
      const m = ROW_ATTR.exec(String(attr.get('name') || ''));
      if (m && m[1].toLowerCase() === wanted && !seen.has(m[2].toLowerCase())) {
        seen.set(m[2].toLowerCase(), m[2]);
      }
    }
    const order = toText(getAttr(charId, `_reporder_repeating_${section}`))
      .split(',')
      .map((id) => id.trim().toLowerCase())
      .filter(Boolean);
    const ids = [];
    for (const id of order) {
      if (seen.has(id)) {
        ids.push(seen.get(id));
        seen.delete(id);
      }
    }
    return [...ids, ...seen.values()];
  }

  /**
   * Builds the full attribute name of a row field.
   *
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @param {string} field Field name.
   * @returns {string} Attribute name.
   */
  function rowAttrName(section, rowId, field) {
    return `repeating_${section}_${rowId}_${field}`;
  }

  /**
   * Returns a row field's value.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @param {string} field Field name.
   * @returns {string|undefined} Value.
   */
  function rowField(charId, section, rowId, field) {
    const obj = getAttrObj(charId, rowAttrName(section, rowId, field));
    return obj ? String(obj.get('current') ?? '') : undefined;
  }

  /**
   * Says whether a row still exists.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @returns {boolean} True when it does.
   */
  function rowExists(charId, section, rowId) {
    return rowIds(charId, section).some((id) => id.toLowerCase() === String(rowId).toLowerCase());
  }

  /**
   * Splits a repeating attribute name into its parts.
   *
   * @param {string} name Attribute name.
   * @returns {{section: string, rowId: string, field: string}|null} Parts, or null.
   */
  function parseRowAttr(name) {
    const m = ROW_ATTR.exec(String(name || ''));
    return m ? { section: m[1], rowId: m[2], field: m[3] } : null;
  }

  /**
   * Finds a character by ID or by exact name.
   *
   * @param {string} ref Character ID or name.
   * @returns {object|undefined} Roll20 character.
   */
  function findCharacter(ref) {
    const text = toText(ref);
    if (!text) {
      return undefined;
    }
    return getObj('character', text) || findObjs({ _type: 'character', name: text })[0];
  }

  /**
   * Lists the players who control a character.
   *
   * @param {object} character Roll20 character.
   * @returns {string[]} Player IDs, or ["all"].
   */
  function controllers(character) {
    return toText(character?.get('controlledby'))
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);
  }

  /**
   * Says whether a player may act for a character: the GM, or a controller.
   *
   * @param {string} playerId Player ID.
   * @param {object} character Roll20 character.
   * @returns {boolean} True when they may.
   */
  function controls(playerId, character) {
    if (!character) {
      return false;
    }
    if (playerIsGM(playerId)) {
      return true;
    }
    const list = controllers(character);
    return list.includes('all') || list.includes(playerId);
  }

  /**
   * Returns the characters represented by the selected tokens.
   *
   * @param {object} msg Chat message.
   * @returns {object[]} Characters, without repeats.
   */
  function selectedCharacters(msg) {
    const found = new Map();
    for (const sel of msg.selected || []) {
      const token = getObj('graphic', sel._id);
      const character = token && getObj('character', token.get('represents'));
      if (character) {
        found.set(character.id, character);
      }
    }
    return [...found.values()];
  }

  /**
   * @typedef {object} Row
   * @property {string} section Section name as the attributes spell it.
   * @property {string} id Row ID as the attributes spell it.
   * @property {Map<string, object>} fields Roll20 attributes by field name, in the order Roll20 lists them.
   */

  /**
   * Sorts a character's repeating attributes into rows, by section.
   *
   * @param {string} charId Character ID.
   * @returns {Map<string, Map<string, Row>>} Rows by lower-cased section, then lower-cased row ID.
   */
  function rowIndex(charId) {
    const index = attrIndex(charId);
    if (!index.sections) {
      index.sections = new Map();
      for (const attr of index.list) {
        const m = ROW_ATTR.exec(String(attr.get('name') || ''));
        if (!m) {
          continue;
        }
        const sectionKey = m[1].toLowerCase();
        if (!index.sections.has(sectionKey)) {
          index.sections.set(sectionKey, new Map());
        }
        const rows = index.sections.get(sectionKey);
        const rowKey = m[2].toLowerCase();
        if (!rows.has(rowKey)) {
          rows.set(rowKey, { section: m[1], id: m[2], fields: new Map() });
        }
        const { fields } = rows.get(rowKey);
        if (!fields.has(m[3])) {
          fields.set(m[3], attr);
        }
      }
    }
    return index.sections;
  }

  /**
   * Lists the repeating sections a character has rows in.
   *
   * @param {string} charId Character ID.
   * @returns {string[]} Section names as the attributes spell them.
   */
  function sectionNames(charId) {
    return [...rowIndex(charId).values()]
      .map((rows) => rows.values().next().value?.section)
      .filter(Boolean);
  }

  /**
   * Returns one row with all its fields.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @returns {Row|undefined} Row.
   */
  function getRow(charId, section, rowId) {
    return rowIndex(charId).get(String(section).toLowerCase())?.get(String(rowId).toLowerCase());
  }

  /**
   * Lists the rows of a section, with all their fields, in the order the sheet
   * shows them.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @returns {Row[]} Rows.
   */
  function listRows(charId, section) {
    return rowIds(charId, section)
      .map((id) => getRow(charId, section, id))
      .filter(Boolean);
  }

  /**
   * Returns a value of a row's field, whatever the case of its name.
   *
   * @param {Row} row Row.
   * @param {string} field Field name.
   * @param {'current'|'max'} [which='current'] Which value.
   * @returns {string|undefined} Value, or undefined when the row has no such field.
   */
  function fieldValue(row, field, which = 'current') {
    let attr = row?.fields.get(field);
    if (!attr && row) {
      const wanted = String(field).toLowerCase();
      for (const [name, candidate] of row.fields) {
        if (name.toLowerCase() === wanted) {
          attr = candidate;
          break;
        }
      }
    }
    if (!attr) {
      return undefined;
    }
    const value = attr.get(which);
    return value === null || value === undefined ? '' : String(value);
  }

  /**
   * Makes a new row ID in Roll20's form: "-", seven characters of the time and
   * twelve random ones. It has no "_" in it, because Roll20 splits attribute
   * names on that. Roll20 reads row IDs without regard to case, so an ID never
   * repeats one made before, whatever its case.
   *
   * @returns {string} Row ID.
   */
  const newRowId = (() => {
    const TIME_CHARS = '-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';
    const CHARS = TIME_CHARS.replace('_', '');
    const issued = new Set();
    return () => {
      let now = Date.now();
      const stamp = new Array(7);
      for (let i = 6; i >= 0; i -= 1) {
        stamp[i] = TIME_CHARS.charAt(now % 64);
        now = Math.floor(now / 64);
      }
      const time = stamp.join('').replaceAll('_', 'Z');
      let id;
      do {
        let random = '';
        for (let i = 0; i < 12; i += 1) {
          random += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
        }
        id = `-${time}${random}`;
      } while (issued.has(id.toLowerCase()));
      issued.add(id.toLowerCase());
      return id;
    };
  })();

  /**
   * Writes one field of a row. A new attribute is created empty first and then
   * set, because the sheet's workers do not run for createObj.
   *
   * @param {string} charId Character ID.
   * @param {Row} row Row, or the outline of a new one.
   * @param {string} field Field name.
   * @param {{current?: string, max?: string}} values What to write.
   * @param {boolean} [quiet=false] Write without running the sheet's workers.
   * @returns {void}
   */
  function writeRowField(charId, row, field, values, quiet = false) {
    let attr = row.fields.get(field);
    if (!attr) {
      attr = createObj('attribute', {
        _characterid: charId,
        name: rowAttrName(row.section, row.id, field),
        current: '',
        max: '',
      });
      if (!attr) {
        return;
      }
      row.fields.set(field, attr);
    }
    if (quiet || typeof attr.setWithWorker !== 'function') {
      attr.set(values);
    } else {
      attr.setWithWorker(values);
    }
  }

  /**
   * Deletes a row: every attribute it has, and its place in the saved order.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @returns {number} How many attributes were removed.
   */
  function removeRow(charId, section, rowId) {
    const row = getRow(charId, section, rowId);
    if (!row) {
      return 0;
    }
    const orderAttr = getAttrObj(charId, `_reporder_repeating_${section}`);
    let count = 0;
    for (const attr of row.fields.values()) {
      attr.remove();
      count += 1;
    }
    if (orderAttr) {
      const kept = toText(orderAttr.get('current'))
        .split(',')
        .filter((id) => id.trim() && id.trim().toLowerCase() !== String(rowId).toLowerCase());
      orderAttr.set('current', kept.join(','));
    }
    forgetAttrs(charId);
    return count;
  }

  // Turning sheet text into finished text. A Mod's chat messages cannot use
  // @{...} on repeating rows and cannot ask ?{...} prompts, so ActionDeck reads
  // every reference itself and takes prompt answers from the button that was
  // pressed.

  const REF = /@\{([^{}@]+)\}/;
  const QUERY = /\?\{[^{}]*\}/g;
  const INDEXED_ROW = /^repeating_([^_]+)_\$(\d+)_(.+)$/i;
  // An ability call with no character and no row, as sheets write them:
  // ~repeating_melee-strikes_CRITICAL_DAMAGE
  const RELATIVE_ROLL = /~repeating_([^_|)\s]+)_(?!-[A-Za-z0-9_-]{19}_)(?!\$\d+_)([A-Za-z0-9_-]+)/g;

  /**
   * @typedef {object} ResolveContext
   * @property {string} charId The character the text belongs to.
   * @property {string} [section] The entry's repeating section.
   * @property {string} [rowId] The entry's row.
   * @property {Record<string, Record<string, string>>} [defaults] Starting values of row fields, by section.
   * @property {Record<string, Record<string, string>>} [defaults] Starting values of row fields, by section.
   * @property {Record<string, string>} [answers] Prompt answers by prompt key.
   * @property {{key: string, text: string}[]} [queries] Filled with each prompt found.
   * @property {(field: string, value: string) => string} [onRowField] Lets the caller alter a row field's value.
   */

  /**
   * Returns the default answer of a prompt: its first option's value.
   *
   * @param {string} query Prompt text, such as ?{Bonus|0}.
   * @returns {string} Default answer.
   */
  function queryDefault(query) {
    const parts = query.slice(2, -1).split('|');
    if (parts.length < 2) {
      return '';
    }
    const first = parts[1];
    const comma = first.indexOf(',');
    return parts.length > 2 || comma >= 0 ? first.slice(comma + 1) : first;
  }

  /**
   * Looks up one @{...} reference.
   *
   * @param {string} inner Text between the braces.
   * @param {ResolveContext} ctx Context.
   * @returns {string} Value, or an empty string when there is none.
   */
  function lookup(inner, ctx) {
    const parts = inner.split('|').map((p) => p.trim());
    let which = 'current';
    if (parts.length > 1 && parts.at(-1).toLowerCase() === 'max') {
      which = 'max';
      parts.pop();
    }
    let charId = ctx.charId;
    let sameCharacter = true;
    if (parts.length > 1) {
      const who = parts.shift();
      // Selected and targeted tokens cannot be read from a Mod's message.
      if (/^(selected|target)$/i.test(who)) {
        return '';
      }
      const character = findCharacter(who);
      if (!character) {
        return '';
      }
      sameCharacter = character.id === ctx.charId;
      charId = character.id;
    }
    let name = parts.join('|');
    const lower = name.toLowerCase();
    if (lower === 'character_name') {
      return getObj('character', charId)?.get('name') || '';
    }
    if (lower === 'character_id') {
      return charId;
    }
    const indexed = INDEXED_ROW.exec(name);
    if (indexed) {
      const id = rowIds(charId, indexed[1])[Number(indexed[2])];
      if (!id) {
        return '';
      }
      name = rowAttrName(indexed[1], id, indexed[3]);
    } else if (sameCharacter && ctx.rowId && !lower.startsWith('repeating_')) {
      const inRow = getAttr(charId, rowAttrName(ctx.section, ctx.rowId, name), which);
      if (inRow !== undefined) {
        return ctx.onRowField ? ctx.onRowField(name, inRow) : inRow;
      }
      // A field the row has not stored yet still has its starting value.
      const starting = which === 'current' ? ctx.defaults?.[ctx.section]?.[lower] : undefined;
      if (starting !== undefined) {
        return starting;
      }
    }
    const value = getAttr(charId, name, which);
    const row = parseRowAttr(name);
    if (value === undefined) {
      return (which === 'current' && row && ctx.defaults?.[row.section]?.[row.field]) || '';
    }
    return row && ctx.onRowField ? ctx.onRowField(row.field, value) : value;
  }

  /**
   * Replaces every attribute reference in a text, following references inside
   * the values it finds, then answers the prompts.
   *
   * @param {string} text Text to resolve.
   * @param {ResolveContext} ctx Context.
   * @returns {string} Text with no @{...} and no ?{...} left.
   */
  function resolveText(text, ctx) {
    let out = String(text ?? '');
    // A value can refer to itself; the count stops that going on for ever.
    for (let i = 0; i < RESOLVE_DEPTH * 40; i += 1) {
      const m = REF.exec(out);
      if (!m) {
        break;
      }
      out = out.slice(0, m.index) + lookup(m[1], ctx) + out.slice(m.index + m[0].length);
    }
    out = out.replace(REF, '');
    if (ctx.rowId) {
      // "$#" is a row number left unfilled in typed-in text. It can only mean
      // the row the text is in.
      out = out.replaceAll(
        `repeating_${ctx.section}_$#_`,
        `repeating_${ctx.section}_${ctx.rowId}_`
      );
    }
    if (ctx.rowId) {
      out = out.replace(
        RELATIVE_ROLL,
        (_, section, roll) => `~${ctx.charId}|repeating_${section}_${ctx.rowId}_${roll}`
      );
    }
    // Roll20 asks a prompt once per name and uses that answer wherever the
    // name appears again, even with other options. The first one found is the
    // one that is asked.
    const asked = new Map();
    return out.replace(QUERY, (query) => {
      const name = query.slice(2, -1).split('|')[0].trim().toLowerCase();
      const key = hashKey(name);
      if (!asked.has(key)) {
        asked.set(key, query);
      }
      if (ctx.queries && !ctx.queries.some((q) => q.key === key)) {
        ctx.queries.push({ key, text: query });
      }
      const answer = ctx.answers?.[key];
      return answer === undefined ? queryDefault(asked.get(key)) : answer;
    });
  }

  /**
   * Reads roll-template text into its {{key=value}} pairs the way Roll20 does:
   * a value ends at the first "}}", anything between pairs is ignored, and a
   * key given twice keeps its last value. This is what makes template text
   * typed into a sheet field ("}} {{info10=...") behave as it does on the
   * sheet's own roll.
   *
   * @param {string} text Template text.
   * @returns {Map<string, string>} Pairs in the order their keys first appear.
   */
  function parsePairs(text) {
    const pairs = new Map();
    const chunks = String(text ?? '').split('{{');
    chunks.shift();
    for (const chunk of chunks) {
      // A single "{...}" inside a value, such as ^{attack}, is part of the
      // value, so "^{attack}}}" ends after the third brace, not the first two.
      let depth = 0;
      let end = chunk.length;
      for (let i = 0; i < chunk.length; i += 1) {
        if (chunk[i] === '{') {
          depth += 1;
        } else if (chunk[i] === '}') {
          if (depth > 0) {
            depth -= 1;
          } else if (chunk[i + 1] === '}') {
            end = i;
            break;
          }
        }
      }
      const body = chunk.slice(0, end);
      const eq = body.indexOf('=');
      if (eq > 0) {
        pairs.set(body.slice(0, eq).trim(), body.slice(eq + 1).trim());
      }
    }
    return pairs;
  }

  /**
   * Removes template text typed into a field, keeping what comes before it.
   *
   * @param {string} value Field value.
   * @returns {string} Value with no template text.
   */
  function stripInjection(value) {
    const cut = String(value ?? '').split('}}')[0];
    return cut.split('{{')[0].trim();
  }

  // Afrikaans.
  var localeAf = {
    titles: {
      ready: 'ActionDeck is gereed',
      deck: 'Deck: {character}',
      add: 'Voeg by {character}',
      ammo: 'Watter ammunisie?',
      items: 'Tel watter item?',
      settings: 'ActionDeck-instellings',
      help: 'ActionDeck-hulp',
      macros: "ActionDeck-makro's",
      packs: 'ActionDeck-pakkette',
    },
    buttons: {
      manage: 'Bestuur',
      createDeck: 'Skep deck',
      help: 'Hulp',
      settings: 'Instellings',
      rebuildAll: 'Teken alle decks oor',
      macros: "Makro's",
      open: 'Maak deck oop',
      showInChat: 'Wys in klets',
      add: 'Voeg knoppie by',
      scan: 'Skandeer blad',
      rebuild: 'Teken oor',
      deleteDeck: 'Skrap deck',
      edit: 'Wysig',
      itemCounter: "'n Item",
      otherAttribute: "'n Ander attribuut",
      commandButton: "'n Opdragknoppie",
      back: 'Terug',
      addThis: 'Voeg by',
      useThis: 'Gebruik dit',
      noAmmo: 'Geen ammunisie',
      rename: 'Hernoem',
      regroup: 'Verander afdeling',
      remove: 'Verwyder',
      createMacro: "Skep 'n Action Deck-makro",
      undo: 'Ontdoen verwydering',
      packs: 'Pakkette',
      addAll: 'Voeg alles by',
      convert: 'Skakel ry om',
      revert: 'Sit ry terug',
      packExport: 'Skryf na uitdeelstuk',
      packLoad: 'Laai uit uitdeelstuk',
      packLoadNew: "Laai nog 'n pakket",
    },
    menu: {
      selected: 'Gekose tokens',
      decks: 'Decks',
      noDecks: "Nog geen decks nie. Kies 'n token en gebruik Skep deck.",
      folderMissing:
        "Om decks bymekaar te hou, maak 'n joernaalgids met die naam {folder} en sleep hierdie decks daarin: {decks}. Roll20 laat nie 'n Mod toe om joernaalinskrywings te skuif nie.",
      folderOutside:
        'Nog nie in die joernaalgids {folder} nie: {decks}. Sleep hulle in; hulle bly daar wanneer hulle oorgeteken word.',
    },
    prompts: {
      deleteDeck: 'Skrap hierdie deck en sy uitdeelstuk?',
      no: 'Nee',
      yes: 'Ja',
      attrName: 'Naam van die attribuut op die blad',
      label: 'Naam om te wys',
      command: 'Kletsteks of opdrag om te stuur',
      group: 'Naam van die afdeling',
      packId: 'Pakket-ID soos in die naam van die uitdeelstuk',
    },
    deck: {
      stale: 'nie meer op die blad nie',
      ungrouped: 'Knoppies',
      empty: 'Hierdie deck het nog geen knoppies nie. Die GM kan met {command} knoppies byvoeg.',
      footer: 'Tik {command} om decks te bestuur.',
    },
    wizard: {
      fromSheet: 'Van die blad ({pack})',
      noSections:
        'Hierdie blad het geen afdelings wat ActionDeck ken nie. Voeg tellers en opdragknoppies hieronder by.',
      checks: 'Toetse en reddingsgooie',
      ownCount: 'Hierdie item se eie telling',
      counters: 'Tellers',
      commands: 'Opdragte',
      noRows: 'Die blad het niks in hierdie afdeling nie.',
      noItems: 'Die blad het geen items om te tel nie.',
    },
    entry: {
      kind: 'Soort',
      kinds: {
        row: 'Van die blad',
        check: 'Toets of reddingsgooi',
        resource: 'Teller',
        command: 'Opdrag',
      },
      group: 'Afdeling',
      mode: 'Gooi met',
      modeCard: 'ActionDeck-kaart',
      modeSheet: 'Die blad se eie gooi',
      ammo: 'Gebruik ammunisie',
      ammoNone: 'Geen',
      converted: 'Hierdie ry is omgeskakel',
    },
    settings: {
      language: {
        label: 'Taal',
        help: 'Taal van kieslyste en uitdeelstukke.',
      },
      wizardAccess: {
        label: 'Wie decks mag verander',
        help: 'Net die GM, of ook spelers vir die karakters wat hulle beheer.',
        options: { gm: 'Net die GM', players: 'GM en beherende spelers' },
      },
      macroAccess: {
        label: "Wie makro's mag skep",
        help: 'Net die GM, of ook spelers vir die karakters wat hulle beheer.',
        options: { gm: 'Net die GM', players: 'GM en beherende spelers' },
      },
      visibility: {
        label: 'Wie kaarte sien',
        help: 'Volg die blad se eie fluisterinstelling, wys vir almal, of fluister vir die GM.',
        options: { sheet: 'Soos die blad sê', public: 'Almal', gm: 'Net die GM' },
      },
      speakAs: {
        label: 'Kaarte word geplaas as',
        help: 'Die karakter of die speler wat die knoppie gedruk het.',
        options: { character: 'Die karakter', player: 'Die speler' },
      },
      injections: {
        label: 'Sjabloonteks wat in bladvelde getik is',
        help: 'Eerbiedig dit soos die blad se eie gooi doen, of haal dit uit kaarte.',
        options: { honour: 'Eerbiedig dit', strip: 'Haal dit uit' },
      },
      pack: {
        label: 'Karakterblad',
        help: 'Watter pakket die spel gebruik. Bespeur werk dit vir elke karakter uit.',
        auto: 'Bespeur',
      },
      deckSync: {
        label: 'Nuwe rye op die blad',
        help: "Wanneer 'n nuwe aanval of towerspreuk verskyn in 'n afdeling wat 'n deck reeds gebruik: vra die GM, voeg 'n knoppie by, of doen niks.",
        options: { ask: 'Vra die GM', auto: 'Voeg knoppie by', off: 'Doen niks' },
      },
      deckSharing: {
        label: "Wie 'n deck sien",
        help: 'Die spelers wat die karakter beheer, almal wat die karakter in hul joernaal kan sien, of alle spelers.',
        options: {
          controllers: 'Beherende spelers',
          journal: 'Soos die karakter in die joernaal',
          all: 'Alle spelers',
        },
      },
      handoutEdit: {
        label: 'Wie die deck se uitdeelstuk mag wysig',
        help: 'Wysigings aan die teks van die uitdeelstuk verander nie die deck nie en gaan verlore wanneer dit weer oorgeteken word. Los dit liefs op Niemand.',
        options: { none: 'Niemand', controllers: 'Beherende spelers' },
      },
      deckFolder: {
        label: 'Joernaalgids vir decks',
        help: 'Die joernaalgids waarin jy decks hou. ActionDeck sê vir die GM watter decks daarbuite is. Los leeg vir geen gids.',
      },
      deckName: {
        label: 'Naam van die deck se uitdeelstuk',
        help: 'Naam van elke deck se uitdeelstuk. Moet {character} bevat.',
      },
    },
    help: {
      menu: 'Maak die hoofkieslys oop.',
      help: 'Wys hierdie hulp.',
      settings: 'Maak die instellings oop (GM).',
      create: "Skep 'n deck vir die gekose tokens, gevul vanaf die blad.",
      deck: "Maak 'n karakter se deck-kieslys oop.",
      show: "Wys 'n deck se knoppies in die klets.",
      scan: "Voeg 'n knoppie by vir elke aanval op die blad.",
      add: "Voeg 'n knoppie by 'n deck.",
      rebuild: 'Teken elke deck se uitdeelstuk oor.',
      use: "Voer 'n deck-knoppie uit. Deck-knoppies en makro's stuur dit.",
      adjust: "Verander 'n teller.",
      macro: "Skep 'n makro of token-aksie vir 'n deck-knoppie.",
      macros: "Lys die makro's wat ActionDeck gemaak het (GM).",
      undo: "Sit die knoppie terug wat laaste uit 'n deck verwyder is.",
      convert:
        "Herskryf 'n ry op die blad met 'n pakketresep, sodat die blad se eie gooi die veranderde kaart plaas (GM).",
      revert: "Sit 'n omgeskakelde ry terug soos dit was (GM).",
      pack: "Lys pakkette, skryf een na 'n uitdeelstuk, laai een uit 'n uitdeelstuk, of verwyder 'n gelaaide een (GM).",
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Token-aksie',
      promptButton: 'Watter knoppie',
      promptKind: 'Skep as',
      none: "ActionDeck het nog geen makro's gemaak nie.",
    },
    packs: {
      intro:
        "'n Pakket beskryf een karakterblad. Skryf 'n pakket na 'n uitdeelstuk om dit te lees of te verander, en laai dit dan terug.",
      replaced: "gelaai uit 'n uitdeelstuk in die plek van die ingeboude een",
      loaded: "gelaai uit 'n uitdeelstuk",
    },
    errors: {
      noEntry: 'Daardie knoppie is nie meer op die deck nie.',
      noEntryHint: 'Maak die deck weer oop, of verwyder die makro wat dit gestuur het.',
      notYours: 'Jy beheer nie {character} nie.',
      notAllowed: 'Jy mag nie die deck van {character} verander nie.',
      stale: '{name} is nie meer op die blad nie.',
      noLayout: 'ActionDeck het geen kaartuitleg vir hierdie soort knoppie nie.',
      badAdjust: "Gebruik +1, -1 of =3 op 'n teller.",
      macroNotAllowed: "Die GM het spelers nie toegelaat om makro's te skep nie.",
      macroFailed: 'Roll20 wou nie die makro skep nie.',
      noCharacter: 'Geen karakter gevind nie.',
      noCharacterHint: "Kies 'n token wat 'n karakter voorstel, of gee 'n karakternaam.",
      cannotAdd: 'Dit kon nie bygevoeg word nie.',
      gmOnly: 'Net die GM kan dit doen.',
      badSetting: "Dit is nie 'n geldige instelling of waarde nie.",
      unknown: 'Onbekende opdrag. Tik {command} help.',
      cannotConvert: 'Daardie ry kan nie omgeskakel word nie, of dit is reeds omgeskakel.',
      noPack: 'Daar is geen pakket met daardie ID nie.',
      badPack: 'Die pakket kon nie gelaai word nie: {problem}.',
      badPackHint: 'Die uitdeelstuk moet ActionDeck Pack - <id> heet en die pakket as JSON bevat.',
    },
    messages: {
      readyHint: "Kies 'n token en tik {command} om sy deck te skep.",
      ammoNone: 'Geen {item} oor nie.',
      ammoUsed: '1 {item} gebruik. {left} oor.',
      sentToGm: 'Jou gooi is vir die GM gefluister.',
      atLimit: '{name} is reeds op {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Makro {name} geskep. Kry dit in die Versameling-oortjie, waar jy In balk kan merk.',
      actionMade: 'Token-aksie {name} by {character} gevoeg. Kies die token om dit te sien.',
      rebuilt: 'Decks oorgeteken: {count}.',
      scanned: 'Knoppies bygevoeg: {count}.',
      added: '{name} bygevoeg.',
      deleted: 'Die deck van {character} is geskrap.',
      converted: '{name} is omgeskakel. Gebruik Sit ry terug om dit te ontdoen.',
      reverted: '{name} is teruggesit soos dit was.',
      packExported: 'Die pakket is in die uitdeelstuk {name}.',
      packLoaded: 'Pakket gelaai: {name}.',
      rowAdded: '{name} is by die deck van {character} gevoeg.',
      rowFound: "{character} het 'n nuwe ry op die blad: {name}.",
    },
    handout: {
      versionLabel: 'Weergawe',
      subtitle: "'n Stream Deck vir jou karakterblad",
      overview: {
        heading: 'Oorsig',
        body: "ActionDeck gee elke karakter 'n joernaal-uitdeelstuk vol knoppies: sy deck. Dink aan 'n Stream Deck: elke knoppie doen 'n hele taak met een druk. 'n Knoppie kan 'n aanvalskaart plaas wat uit die huidige blad gebou is, een van die blad se eie gooie afvuur, 'n teller soos Heldepunte verander, of enige kletsopdrag stuur. Spelers wat die karakter beheer, sien die deck in hul joernaal.",
      },
      quickStart: {
        heading: 'Vinnige begin',
        steps: [
          "Kies 'n karakter se token en tik !actiondeck.",
          "Druk Skep deck. ActionDeck voeg 'n knoppie by vir elke aanval op die blad.",
          'Druk Maak deck oop. Hou die uitdeelstuk oop langs die speelveld en druk sy knoppies om te gooi.',
          'Gebruik Voeg knoppie by om towerspreuke, alchemie-items, aksies, toetse, tellers en opdragknoppies by te voeg. Voeg alles by neem die hele afdeling.',
          "Gebruik Wysig langs 'n knoppie om dit te hernoem, te skuif, of die ammunisie te kies wat dit gebruik.",
        ],
      },
      buttons: {
        heading: 'Soorte knoppies',
        points: [
          "Van die blad: 'n aanval, towerspreuk, bom, eliksir, gif, aksie of ander ry op die blad. Dit plaas 'n kaart wat ActionDeck bou, of vuur die blad se eie gooi af, soos onder Wysig gekies.",
          "Toets of reddingsgooi: 'n gooi vir 'n vaardigheid, redding, vermoë of Waarneming.",
          "Teller: 'n getal op die blad met knoppies - en +, soos Heldepunte of pyle.",
          'Opdrag: enige kletsteks, makro of Mod-opdrag.',
          "'n Knoppie kan met elke druk een stuk ammunisie gebruik, of sy eie item aftel, soos 'n bom doen.",
          "'n Knoppie per ongeluk verwyder? Gebruik Ontdoen verwydering op die deck-kieslys.",
        ],
      },
      macros: {
        heading: "Makro's",
        points: [
          "Druk Skep 'n Action Deck-makro onderaan 'n deck en kies 'n knoppie uit die lys.",
          'Kies Makro vir jou makrobalk, of Token-aksie om dit te sien wanneer die token gekies is.',
          'Die makro voer die deck-knoppie uit, dus bly dit werk wanneer die knoppie hernoem of geskuif word.',
        ],
      },
      packs: {
        heading: 'Pakkette en ander blaaie',
        points: [
          "Alles wat ActionDeck van 'n karakterblad weet, is in 'n pakket: sy afdelings, sy gooiknoppies en sy tellers.",
          "Tik !actiondeck pack list (GM). Skryf na uitdeelstuk sit 'n pakket as JSON in 'n uitdeelstuk met die naam ActionDeck Pack - <id>.",
          "Verander die JSON, of skryf 'n nuwe pakket vir 'n ander blad, en druk dan Laai uit uitdeelstuk.",
          "'n Gelaaide pakket met dieselfde ID as 'n ingeboude pakket vervang dit totdat jy dit verwyder.",
        ],
      },
      sharing: {
        heading: "Wie 'n deck sien en verander",
        points: [
          "'n Deck se uitdeelstuk word gedeel met die spelers wat die karakter beheer. Die GM kan dit in die instellings verbreed.",
          "Net die assistent verander 'n deck. Die uitdeelstuk word daaruit oorgeteken, dus verander dit niks as jy in die uitdeelstuk tik nie.",
          "'n Speler kan net knoppies druk, tellers verander en makro's maak vir karakters wat hy beheer.",
          "Roll20 laat nie 'n Mod toe om uitdeelstukke in joernaalgidse te sit nie. Maak 'n gids, sleep die decks een keer in, en hulle bly daar. Die hoofkieslys sê vir die GM watter decks daarbuite is.",
        ],
      },
      convert: {
        heading: 'Skakel bladrye om',
        points: [
          "'n Pakket kan resepte bevat wat 'n ry se velde herskryf, sodat die blad se eie gooiknoppie 'n veranderde kaart plaas.",
          "Maak 'n knoppie met Wysig oop en druk Skakel ry om (GM). Sit ry terug herstel die velde presies.",
          'ActionDeck-kaarte het dit nie nodig nie. Dit is vir mense wat ook van die blad af gooi.',
        ],
      },
      commands: {
        heading: 'Opdragte',
        intro: "Alles kan vanaf die kieslys gedoen word. Die opdragte is vir makro's.",
        colCommand: 'Opdrag',
        colDesc: 'Wat dit doen',
      },
      settings: {
        heading: 'Instellings',
        intro: 'Net die GM kan instellings verander.',
        colKey: 'Instelling',
        colDesc: 'Wat dit doen',
      },
      languages: {
        heading: 'Tale',
        body: "ActionDeck praat hierdie tale. Die GM kies een in die instellings. Name van knoppies en afdelings wat uit 'n pakket kom, bly in Engels.",
        colLanguage: 'Taal',
        colNative: 'Eie naam',
        colCode: 'Kode',
      },
      credits: {
        heading: 'Erkennings',
        maintainer: 'Geskryf deur',
      },
    },
  };

  // Català (Catalan).
  var localeCa = {
    titles: {
      ready: 'ActionDeck està a punt',
      deck: 'Panell: {character}',
      add: 'Afegeix a {character}',
      ammo: 'Quina munició?',
      items: 'Quin objecte vols comptar?',
      settings: "Configuració d'ActionDeck",
      help: "Ajuda d'ActionDeck",
      macros: "Macros d'ActionDeck",
      packs: "Paquets d'ActionDeck",
    },
    buttons: {
      manage: 'Gestiona',
      createDeck: 'Crea un panell',
      help: 'Ajuda',
      settings: 'Configuració',
      rebuildAll: 'Redibuixa-ho tot',
      macros: 'Macros',
      open: 'Obre el panell',
      showInChat: 'Mostra al xat',
      add: 'Afegeix un botó',
      scan: 'Llegeix el full',
      rebuild: 'Redibuixa',
      deleteDeck: 'Suprimeix el panell',
      edit: 'Edita',
      itemCounter: 'Un objecte',
      otherAttribute: 'Un altre atribut',
      commandButton: "Un botó d'ordre",
      back: 'Enrere',
      addThis: 'Afegeix',
      useThis: 'Fes servir aquesta',
      noAmmo: 'Sense munició',
      rename: 'Canvia el nom',
      regroup: 'Canvia de secció',
      remove: 'Treu',
      createMacro: "Crea una macro d'Action Deck",
      undo: 'Desfés treure',
      packs: 'Paquets',
      addAll: 'Afegeix-ho tot',
      convert: 'Converteix la fila',
      revert: 'Restaura la fila',
      packExport: 'Escriu en un document',
      packLoad: "Carrega d'un document",
      packLoadNew: 'Carrega un altre paquet',
    },
    menu: {
      selected: 'Fitxes seleccionades',
      decks: 'Panells',
      noDecks: 'Encara no hi ha cap panell. Selecciona una fitxa i fes servir Crea un panell.',
      folderMissing:
        'Per tenir els panells junts, crea al diari una carpeta anomenada {folder} i arrossega-hi aquests panells: {decks}. Roll20 no permet que un Mod mogui les entrades del diari.',
      folderOutside:
        "Encara no són a la carpeta {folder} del diari: {decks}. Arrossega'ls a dins; s'hi queden quan es redibuixen.",
    },
    prompts: {
      deleteDeck: 'Vols suprimir aquest panell i el seu document?',
      no: 'No',
      yes: 'Sí',
      attrName: "Nom de l'atribut al full",
      label: 'Nom que es mostra',
      command: "Text o ordre que s'envia al xat",
      group: 'Nom de la secció',
      packId: 'ID del paquet tal com surt al nom del document',
    },
    deck: {
      stale: 'ja no és al full',
      ungrouped: 'Botons',
      empty: 'Aquest panell encara no té cap botó. El DJ en pot afegir amb {command}.',
      footer: 'Escriu {command} per gestionar els panells.',
    },
    wizard: {
      fromSheet: 'Del full ({pack})',
      noSections:
        "Aquest full no té cap secció que ActionDeck conegui. Afegeix comptadors i botons d'ordre a sota.",
      checks: 'Proves i salvacions',
      ownCount: "La quantitat d'aquest mateix objecte",
      counters: 'Comptadors',
      commands: 'Ordres',
      noRows: 'El full no té res en aquesta secció.',
      noItems: 'El full no té cap objecte per comptar.',
    },
    entry: {
      kind: 'Tipus',
      kinds: {
        row: 'Del full',
        check: 'Prova o salvació',
        resource: 'Comptador',
        command: 'Ordre',
      },
      group: 'Secció',
      mode: 'Tira amb',
      modeCard: "Targeta d'ActionDeck",
      modeSheet: 'La tirada del mateix full',
      ammo: 'Fa servir munició',
      ammoNone: 'Cap',
      converted: "Aquesta fila s'ha convertit",
    },
    settings: {
      language: {
        label: 'Llengua',
        help: 'Llengua dels menús i dels documents.',
      },
      wizardAccess: {
        label: 'Qui pot canviar els panells',
        help: 'Només el DJ, o també els jugadors per als personatges que controlen.',
        options: { gm: 'Només el DJ', players: 'El DJ i els jugadors que controlen' },
      },
      macroAccess: {
        label: 'Qui pot crear macros',
        help: 'Només el DJ, o també els jugadors per als personatges que controlen.',
        options: { gm: 'Només el DJ', players: 'El DJ i els jugadors que controlen' },
      },
      visibility: {
        label: 'Qui veu les targetes',
        help: 'Seguir el paràmetre de xiuxiueig del full, mostrar-les a tothom, o xiuxiuejar-les al DJ.',
        options: { sheet: 'Com digui el full', public: 'Tothom', gm: 'Només el DJ' },
      },
      speakAs: {
        label: 'Les targetes es publiquen com a',
        help: 'El personatge o el jugador que ha premut el botó.',
        options: { character: 'El personatge', player: 'El jugador' },
      },
      injections: {
        label: 'Text de plantilla escrit als camps del full',
        help: 'Respectar-lo com fa la tirada del mateix full, o treure-lo de les targetes.',
        options: { honour: 'Respectar-lo', strip: 'Treure-lo' },
      },
      pack: {
        label: 'Full de personatge',
        help: 'Quin paquet fa servir la partida. Detecta ho esbrina per a cada personatge.',
        auto: 'Detecta',
      },
      deckSync: {
        label: 'Files noves al full',
        help: 'Quan apareix un atac o un conjur nou en una secció que un panell ja fa servir: preguntar al DJ, afegir un botó, o no fer res.',
        options: { ask: 'Pregunta al DJ', auto: 'Afegeix un botó', off: 'No facis res' },
      },
      deckSharing: {
        label: 'Qui veu un panell',
        help: 'Els qui controlen el personatge, tothom qui pot veure el personatge al seu diari, o tots els jugadors.',
        options: {
          controllers: 'Els qui el controlen',
          journal: 'Com el personatge al diari',
          all: 'Tots els jugadors',
        },
      },
      handoutEdit: {
        label: 'Qui pot editar el document del panell',
        help: 'Els canvis al text del document no canvien el panell i es perden quan es torna a redibuixar. És millor deixar-ho en Ningú.',
        options: { none: 'Ningú', controllers: 'Els qui el controlen' },
      },
      deckFolder: {
        label: 'Carpeta del diari per als panells',
        help: 'La carpeta del diari on deses els panells. ActionDeck diu al DJ quins panells en són fora. Deixa-ho buit per no fer-ne servir cap.',
      },
      deckName: {
        label: 'Nom del document del panell',
        help: 'Nom de cada document de panell. Ha de contenir {character}.',
      },
    },
    help: {
      menu: 'Obre el menú principal.',
      help: 'Mostra aquesta ajuda.',
      settings: 'Obre la configuració (DJ).',
      create: 'Crea un panell per a les fitxes seleccionades, omplert a partir del full.',
      deck: "Obre el menú del panell d'un personatge.",
      show: "Mostra els botons d'un panell al xat.",
      scan: 'Afegeix un botó per a cada Cop del full.',
      add: 'Afegeix un botó a un panell.',
      rebuild: 'Redibuixa tots els documents de panell.',
      use: 'Executa un botó de panell. Els botons de panell i les macros envien això.',
      adjust: 'Canvia un comptador.',
      macro: 'Crea una macro o una acció de fitxa per a un botó de panell.',
      macros: 'Llista les macros que ActionDeck ha creat (DJ).',
      undo: "Torna a posar l'últim botó tret d'un panell.",
      convert:
        'Reescriu una fila del full amb una recepta del paquet, perquè la tirada del mateix full publiqui la targeta canviada (DJ).',
      revert: 'Deixa una fila convertida tal com era (DJ).',
      pack: "Llista els paquets, n'escriu un en un document, en carrega un d'un document, o en treu un de carregat (DJ).",
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Acció de fitxa',
      promptButton: 'Quin botó',
      promptKind: 'Crea com a',
      none: 'ActionDeck encara no ha creat cap macro.',
    },
    packs: {
      intro:
        'Un paquet descriu un full de personatge. Escriu un paquet en un document per llegir-lo o canviar-lo, i després torna a carregar-lo.',
      replaced: "carregat d'un document en lloc de l'integrat",
      loaded: "carregat d'un document",
    },
    errors: {
      noEntry: 'Aquest botó ja no és al panell.',
      noEntryHint: 'Torna a obrir el panell, o suprimeix la macro que ha enviat això.',
      notYours: 'No controles {character}.',
      notAllowed: 'No pots canviar el panell de {character}.',
      stale: '{name} ja no és al full.',
      noLayout: 'ActionDeck no té cap disseny de targeta per a aquest tipus de botó.',
      badAdjust: 'En un comptador fes servir: +1, -1 o =3.',
      macroNotAllowed: 'El DJ no ha permès que els jugadors creïn macros.',
      macroFailed: 'Roll20 no ha volgut crear la macro.',
      noCharacter: "No s'ha trobat cap personatge.",
      noCharacterHint:
        "Selecciona una fitxa que representi un personatge, o dona el nom d'un personatge.",
      cannotAdd: "Això no s'ha pogut afegir.",
      gmOnly: 'Només el DJ pot fer això.',
      badSetting: 'Aquest paràmetre o aquest valor no és vàlid.',
      unknown: 'Ordre desconeguda. Escriu {command} help.',
      cannotConvert: "Aquesta fila no es pot convertir, o ja s'ha convertit.",
      noPack: 'No hi ha cap paquet amb aquest ID.',
      badPack: "No s'ha pogut carregar el paquet: {problem}.",
      badPackHint:
        "El document s'ha de dir ActionDeck Pack - <id> i ha de contenir el paquet en JSON.",
    },
    messages: {
      readyHint: 'Selecciona una fitxa i escriu {command} per crear-ne el panell.',
      ammoNone: 'No queda {item}.',
      ammoUsed: "S'ha fet servir 1 {item}. En queden {left}.",
      sentToGm: "La teva tirada s'ha xiuxiuejat al DJ.",
      atLimit: '{name} ja és a {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        "S'ha creat la macro {name}. És a la pestanya Col·lecció, on pots marcar A la barra.",
      actionMade:
        "S'ha afegit l'acció de fitxa {name} a {character}. Selecciona la fitxa per veure-la.",
      rebuilt: 'Panells redibuixats: {count}.',
      scanned: 'Botons afegits: {count}.',
      added: "S'ha afegit {name}.",
      deleted: "S'ha suprimit el panell de {character}.",
      converted: "S'ha convertit {name}. Fes servir Restaura la fila per desfer-ho.",
      reverted: '{name} torna a ser com era.',
      packExported: 'El paquet és al document {name}.',
      packLoaded: 'Paquet carregat: {name}.',
      rowAdded: "S'ha afegit {name} al panell de {character}.",
      rowFound: '{character} té una fila nova al full: {name}.',
    },
    handout: {
      versionLabel: 'Versió',
      subtitle: 'Un Stream Deck per al teu full de personatge',
      overview: {
        heading: 'Resum',
        body: "ActionDeck dona a cada personatge un document del diari ple de botons: el seu panell. Pensa en un Stream Deck: cada botó fa una feina sencera amb una sola pulsació. Un botó pot publicar una targeta d'atac feta a partir del full actual, llançar una de les tirades del mateix full, canviar un comptador com els Punts d'Heroi, o enviar qualsevol ordre de xat. Els jugadors que controlen el personatge veuen el panell al seu diari.",
      },
      quickStart: {
        heading: 'Inici ràpid',
        steps: [
          "Selecciona la fitxa d'un personatge i escriu !actiondeck.",
          'Prem Crea un panell. ActionDeck afegeix un botó per a cada Cop del full.',
          'Prem Obre el panell. Deixa el document obert al costat del mapa i prem els seus botons per tirar.',
          "Fes servir Afegeix un botó per afegir conjurs, objectes alquímics, accions, proves, comptadors i botons d'ordre. Afegeix-ho tot agafa una secció sencera.",
          "Fes servir Edita al costat d'un botó per canviar-ne el nom, moure'l, o triar la munició que fa servir.",
        ],
      },
      buttons: {
        heading: 'Tipus de botó',
        points: [
          "Del full: un atac, conjur, bomba, elixir, verí, acció o una altra fila del full. Publica una targeta feta per ActionDeck, o llança la tirada del mateix full, segons el que s'hagi triat a Edita.",
          "Prova o salvació: una tirada d'habilitat, de salvació, de característica o de Percepció.",
          "Comptador: un nombre del full amb botons - i +, com els Punts d'Heroi o les fletxes.",
          'Ordre: qualsevol text de xat, macro o ordre de Mod.',
          'Un botó pot gastar una munició a cada pulsació, o descomptar el seu propi objecte, com fa una bomba.',
          'Has tret un botó per error? Fes servir Desfés treure al menú del panell.',
        ],
      },
      macros: {
        heading: 'Macros',
        points: [
          "Prem Crea una macro d'Action Deck al peu d'un panell i tria un botó de la llista.",
          'Tria Macro per a la teva barra de macros, o Acció de fitxa per veure-la quan la fitxa està seleccionada.',
          'La macro executa el botó del panell, de manera que continua funcionant quan el botó canvia de nom o de lloc.',
        ],
      },
      packs: {
        heading: 'Paquets i altres fulls',
        points: [
          "Tot el que ActionDeck sap d'un full de personatge és en un paquet: les seccions, els botons de tirada i els comptadors.",
          'Escriu !actiondeck pack list (DJ). Escriu en un document posa un paquet en un document anomenat ActionDeck Pack - <id> en JSON.',
          "Canvia el JSON, o escriu un paquet nou per a un altre full, i després prem Carrega d'un document.",
          "Un paquet carregat amb el mateix ID que un d'integrat el substitueix fins que el treguis.",
        ],
      },
      sharing: {
        heading: 'Qui veu i canvia un panell',
        points: [
          "El document d'un panell es comparteix amb els jugadors que controlen el personatge. El DJ ho pot ampliar a la configuració.",
          "Només l'assistent canvia un panell. El document es redibuixa a partir d'ell, de manera que escriure al document no canvia res.",
          'Un jugador només pot prémer botons, canviar comptadors i crear macros per als personatges que controla.',
          "Roll20 no permet que un Mod posi documents en carpetes del diari. Crea una carpeta, arrossega-hi els panells una vegada, i s'hi queden. El menú principal diu al DJ quins panells en són fora.",
        ],
      },
      convert: {
        heading: 'Convertir files del full',
        points: [
          "Un paquet pot contenir receptes que reescriuen els camps d'una fila, perquè el botó de tirada del mateix full publiqui una targeta canviada.",
          'Obre un botó amb Edita i prem Converteix la fila (DJ). Restaura la fila deixa els camps exactament com eren.',
          "Les targetes d'ActionDeck no ho necessiten. És per a qui també tira des del full.",
        ],
      },
      commands: {
        heading: 'Ordres',
        intro: 'Tot es pot fer des del menú. Les ordres són per a les macros.',
        colCommand: 'Ordre',
        colDesc: 'Què fa',
      },
      settings: {
        heading: 'Configuració',
        intro: 'Només el DJ pot canviar la configuració.',
        colKey: 'Paràmetre',
        colDesc: 'Què fa',
      },
      languages: {
        heading: 'Llengües',
        body: "ActionDeck parla aquestes llengües. El DJ en tria una a la configuració. Els noms de botons i de seccions que venen d'un paquet es queden en anglès.",
        colLanguage: 'Llengua',
        colNative: 'Nom propi',
        colCode: 'Codi',
      },
      credits: {
        heading: 'Crèdits',
        maintainer: 'Escrit per',
      },
    },
  };

  // Traditional Chinese (Taiwan)
  var localeZhTW = {
    titles: {
      ready: 'ActionDeck 已就緒',
      deck: '面板：{character}',
      add: '加入到 {character}',
      ammo: '使用哪種彈藥？',
      items: '要計數哪個物品？',
      settings: 'ActionDeck 設定',
      help: 'ActionDeck 說明',
      macros: 'ActionDeck 巨集',
      packs: 'ActionDeck 資料包',
    },
    buttons: {
      manage: '管理',
      createDeck: '建立面板',
      help: '說明',
      settings: '設定',
      rebuildAll: '重繪所有面板',
      macros: '巨集',
      open: '開啟面板',
      showInChat: '顯示在聊天室',
      add: '新增按鈕',
      scan: '掃描角色卡',
      rebuild: '重繪',
      deleteDeck: '刪除面板',
      edit: '編輯',
      itemCounter: '物品',
      otherAttribute: '其他屬性',
      commandButton: '指令按鈕',
      back: '返回',
      addThis: '新增',
      useThis: '使用這個',
      noAmmo: '不用彈藥',
      rename: '重新命名',
      regroup: '變更分區',
      remove: '移除',
      createMacro: '建立 Action Deck 巨集',
      undo: '復原移除',
      packs: '資料包',
      addAll: '全部新增',
      convert: '轉換條目',
      revert: '還原條目',
      packExport: '寫入講義',
      packLoad: '從講義載入',
      packLoadNew: '載入其他資料包',
    },
    menu: {
      selected: '已選取的指示物',
      decks: '面板',
      noDecks: '還沒有面板。請選取一個指示物，然後按「建立面板」。',
      folderMissing:
        '若要把面板放在一起，請在日誌中建立名為 {folder} 的資料夾，並把這些面板拖進去：{decks}。Roll20 不允許 Mod 移動日誌項目。',
      folderOutside: '尚未放入日誌資料夾 {folder}：{decks}。請把它們拖進去；重繪後仍會留在那裡。',
    },
    prompts: {
      deleteDeck: '要刪除這個面板和它的講義嗎？',
      no: '否',
      yes: '是',
      attrName: '角色卡上的屬性名稱',
      label: '要顯示的名稱',
      command: '要送出的聊天文字或指令',
      group: '分區名稱',
      packId: '講義名稱中的資料包 ID',
    },
    deck: {
      stale: '已不在角色卡上',
      ungrouped: '按鈕',
      empty: '這個面板還沒有按鈕。GM 可以用 {command} 新增。',
      footer: '輸入 {command} 來管理面板。',
    },
    wizard: {
      fromSheet: '來自角色卡（{pack}）',
      noSections: '這張角色卡沒有 ActionDeck 認得的分區。請在下方新增計數器和指令按鈕。',
      checks: '檢定與豁免',
      ownCount: '這個物品本身的數量',
      counters: '計數器',
      commands: '指令',
      noRows: '角色卡的這個分區沒有內容。',
      noItems: '角色卡上沒有可以計數的物品。',
    },
    entry: {
      kind: '種類',
      kinds: {
        row: '來自角色卡',
        check: '檢定或豁免',
        resource: '計數器',
        command: '指令',
      },
      group: '分區',
      mode: '擲骰方式',
      modeCard: 'ActionDeck 卡片',
      modeSheet: '角色卡本身的擲骰',
      ammo: '使用的彈藥',
      ammoNone: '無',
      converted: '這個條目已轉換',
    },
    settings: {
      language: {
        label: '語言',
        help: '選單和講義使用的語言。',
      },
      wizardAccess: {
        label: '誰可以變更面板',
        help: '只有 GM，或者玩家也可以變更自己控制的角色。',
        options: { gm: '只有 GM', players: 'GM 和控制角色的玩家' },
      },
      macroAccess: {
        label: '誰可以建立巨集',
        help: '只有 GM，或者玩家也可以為自己控制的角色建立。',
        options: { gm: '只有 GM', players: 'GM 和控制角色的玩家' },
      },
      visibility: {
        label: '誰看得到卡片',
        help: '依照角色卡本身的密語設定、顯示給所有人，或密語給 GM。',
        options: { sheet: '依角色卡設定', public: '所有人', gm: '只有 GM' },
      },
      speakAs: {
        label: '卡片的發言身分',
        help: '角色，或按下按鈕的玩家。',
        options: { character: '角色', player: '玩家' },
      },
      injections: {
        label: '輸入在角色卡欄位中的範本文字',
        help: '像角色卡本身的擲骰一樣採用，或從卡片中去除。',
        options: { honour: '採用', strip: '去除' },
      },
      pack: {
        label: '角色卡',
        help: '遊戲使用哪個資料包。「自動偵測」會為每個角色判斷。',
        auto: '自動偵測',
      },
      deckSync: {
        label: '角色卡上的新條目',
        help: '面板已使用的分區出現新的攻擊或法術時：詢問 GM、新增按鈕，或不做任何事。',
        options: { ask: '詢問 GM', auto: '新增按鈕', off: '不做任何事' },
      },
      deckSharing: {
        label: '誰看得到面板',
        help: '角色的控制者、所有能在日誌中看到該角色的人，或所有玩家。',
        options: {
          controllers: '控制者',
          journal: '與角色日誌相同',
          all: '所有玩家',
        },
      },
      handoutEdit: {
        label: '誰可以編輯面板講義',
        help: '編輯講義文字不會改變面板，而且下次重繪時會消失。建議保持「沒有人」。',
        options: { none: '沒有人', controllers: '控制者' },
      },
      deckFolder: {
        label: '放面板的日誌資料夾',
        help: '你用來放面板的日誌資料夾。ActionDeck 會告訴 GM 哪些面板不在裡面。不使用就留空。',
      },
      deckName: {
        label: '面板講義名稱',
        help: '每個面板講義的名稱。必須包含 {character}。',
      },
    },
    help: {
      menu: '開啟主選單。',
      help: '顯示這份說明。',
      settings: '開啟設定（GM）。',
      create: '為已選取的指示物建立面板，並從角色卡填入內容。',
      deck: '開啟角色的面板選單。',
      show: '在聊天室顯示面板的按鈕。',
      scan: '為角色卡上的每個打擊新增按鈕。',
      add: '在面板上新增按鈕。',
      rebuild: '重繪所有面板講義。',
      use: '執行面板按鈕。面板按鈕和巨集送出的就是這個指令。',
      adjust: '變更計數器。',
      macro: '為面板按鈕建立巨集或指示物動作。',
      macros: '列出 ActionDeck 建立的巨集（GM）。',
      undo: '還原最近從面板移除的按鈕。',
      convert: '用資料包的配方改寫角色卡條目，讓角色卡本身的擲骰送出改過的卡片（GM）。',
      revert: '把已轉換的條目還原成原樣（GM）。',
      pack: '列出資料包、把資料包寫入講義、從講義載入資料包，或移除已載入的資料包（GM）。',
    },
    macro: {
      kindMacro: '巨集',
      kindAction: '指示物動作',
      promptButton: '哪個按鈕',
      promptKind: '建立為',
      none: 'ActionDeck 還沒有建立任何巨集。',
    },
    packs: {
      intro: '一個資料包描述一種角色卡。把資料包寫入講義就能閱讀或修改，之後再載入回來。',
      replaced: '已從講義載入，取代內建資料包',
      loaded: '已從講義載入',
    },
    errors: {
      noEntry: '那個按鈕已不在面板上。',
      noEntryHint: '請重新開啟面板，或移除送出這個指令的巨集。',
      notYours: '你沒有控制 {character}。',
      notAllowed: '你不能變更 {character} 的面板。',
      stale: '{name} 已不在角色卡上。',
      noLayout: 'ActionDeck 沒有這種按鈕的卡片版面。',
      badAdjust: '計數器請使用 +1、-1 或 =3。',
      macroNotAllowed: 'GM 沒有允許玩家建立巨集。',
      macroFailed: 'Roll20 無法建立巨集。',
      noCharacter: '找不到角色。',
      noCharacterHint: '請選取代表角色的指示物，或提供角色名稱。',
      cannotAdd: '無法新增。',
      gmOnly: '只有 GM 可以這樣做。',
      badSetting: '這不是有效的設定或數值。',
      unknown: '未知的指令。請輸入 {command} help。',
      cannotConvert: '那個條目無法轉換，或已經轉換過。',
      noPack: '沒有這個 ID 的資料包。',
      badPack: '無法載入資料包：{problem}。',
      badPackHint: '講義必須命名為 ActionDeck Pack - <id>，內容是 JSON 格式的資料包。',
    },
    messages: {
      readyHint: '選取一個指示物並輸入 {command}，就能建立它的面板。',
      ammoNone: '{item} 已用完。',
      ammoUsed: '用掉 1 個 {item}。剩下 {left}。',
      sentToGm: '你的擲骰已密語給 GM。',
      atLimit: '{name} 已經是 {value}。',
      adjusted: '{name}：{value}',
      macroMade:
        '已建立巨集 {name}。它在收藏（Collection）分頁，你可以在那裡勾選「顯示在巨集列」（In Bar）。',
      actionMade: '已為 {character} 新增指示物動作 {name}。選取指示物就能看到。',
      rebuilt: '已重繪的面板：{count}。',
      scanned: '已新增的按鈕：{count}。',
      added: '已新增 {name}。',
      deleted: '已刪除 {character} 的面板。',
      converted: '{name} 已轉換。要復原請按「還原條目」。',
      reverted: '{name} 已還原成原樣。',
      packExported: '資料包在講義 {name} 中。',
      packLoaded: '已載入資料包：{name}。',
      rowAdded: '已把 {name} 加入 {character} 的面板。',
      rowFound: '{character} 的角色卡上有新條目：{name}。',
    },
    handout: {
      versionLabel: '版本',
      subtitle: '角色卡專用的 Stream Deck',
      overview: {
        heading: '概觀',
        body: 'ActionDeck 為每個角色提供一份放滿按鈕的日誌講義，也就是它的面板。可以把它想成 Stream Deck：每個按鈕按一下就完成一整件事。按鈕可以送出依角色卡目前內容製作的攻擊卡片、執行角色卡本身的擲骰、變更英雄點之類的計數器，或送出任何聊天指令。控制該角色的玩家可以在自己的日誌中看到面板。',
      },
      quickStart: {
        heading: '快速上手',
        steps: [
          '選取角色的指示物，輸入 !actiondeck。',
          '按「建立面板」。ActionDeck 會為角色卡上的每個打擊新增按鈕。',
          '按「開啟面板」。讓講義開在地圖旁邊，按上面的按鈕來擲骰。',
          '用「新增按鈕」加入法術、煉金物品、動作、檢定、計數器和指令按鈕。「全部新增」會加入整個分區。',
          '按按鈕旁邊的「編輯」可以重新命名、移動，或選擇它使用的彈藥。',
        ],
      },
      buttons: {
        heading: '按鈕的種類',
        points: [
          '來自角色卡：角色卡上的攻擊、法術、炸彈、靈藥、毒藥、動作或其他條目。它會送出 ActionDeck 製作的卡片，或執行角色卡本身的擲骰，依「編輯」中的選擇而定。',
          '檢定或豁免：技能、豁免、屬性或察覺擲骰。',
          '計數器：角色卡上的數字，附有 - 和 + 按鈕，例如英雄點或箭矢。',
          '指令：任何聊天文字、巨集或 Mod 指令。',
          '按鈕可以每按一次用掉一份彈藥，或像炸彈一樣扣減自己的物品數量。',
          '不小心移除了按鈕？請用面板選單上的「復原移除」。',
        ],
      },
      macros: {
        heading: '巨集',
        points: [
          '按面板底部的「建立 Action Deck 巨集」，從清單中選一個按鈕。',
          '選「巨集」可放在巨集列，選「指示物動作」則會在選取指示物時顯示。',
          '巨集執行的是面板按鈕，所以按鈕重新命名或移動後仍然有效。',
        ],
      },
      packs: {
        heading: '資料包與其他角色卡',
        points: [
          'ActionDeck 對一種角色卡所知的一切都在資料包裡：它的分區、擲骰按鈕和計數器。',
          '輸入 !actiondeck pack list（GM）。「寫入講義」會把資料包以 JSON 放進名為 ActionDeck Pack - <id> 的講義。',
          '修改 JSON，或為其他角色卡寫一個新的資料包，然後按「從講義載入」。',
          '載入的資料包如果和內建資料包的 ID 相同，就會取代內建資料包，直到你移除它。',
        ],
      },
      sharing: {
        heading: '誰看得到和能變更面板',
        points: [
          '面板講義會分享給控制該角色的玩家。GM 可以在設定中擴大範圍。',
          '只有聊天室選單能變更面板。講義是依面板重繪的，所以在講義裡打字不會改變任何東西。',
          '玩家只能為自己控制的角色按按鈕、變更計數器和建立巨集。',
          'Roll20 不允許 Mod 把講義放進日誌資料夾。請建立資料夾並把面板拖進去一次，它們就會留在那裡。主選單會告訴 GM 哪些面板不在資料夾裡。',
        ],
      },
      convert: {
        heading: '轉換角色卡條目',
        points: [
          '資料包可以包含改寫條目欄位的配方，讓角色卡本身的擲骰按鈕送出改過的卡片。',
          '用「編輯」開啟按鈕，然後按「轉換條目」（GM）。「還原條目」會把欄位完全還原。',
          'ActionDeck 卡片不需要這個功能。它是給同時也從角色卡擲骰的人用的。',
        ],
      },
      commands: {
        heading: '指令',
        intro: '所有操作都可以從選單完成。指令是給巨集用的。',
        colCommand: '指令',
        colDesc: '作用',
      },
      settings: {
        heading: '設定',
        intro: '只有 GM 可以變更設定。',
        colKey: '設定',
        colDesc: '作用',
      },
      languages: {
        heading: '語言',
        body: 'ActionDeck 支援這些語言。GM 可在設定中選擇一種。來自資料包的按鈕名稱和分區名稱會保持英文。',
        colLanguage: '語言',
        colNative: '原文名稱',
        colCode: '代碼',
      },
      credits: {
        heading: '製作人員',
        maintainer: '作者',
      },
    },
  };

  // Czech (Čeština).
  var localeCs = {
    titles: {
      ready: 'ActionDeck je připraven',
      deck: 'Deck: {character}',
      add: 'Přidat k postavě {character}',
      ammo: 'Která munice?',
      items: 'Který předmět počítat?',
      settings: 'Nastavení ActionDeck',
      help: 'Nápověda ActionDeck',
      macros: 'Makra ActionDeck',
      packs: 'Balíčky ActionDeck',
    },
    buttons: {
      manage: 'Spravovat',
      createDeck: 'Vytvořit deck',
      help: 'Nápověda',
      settings: 'Nastavení',
      rebuildAll: 'Překreslit všechny decky',
      macros: 'Makra',
      open: 'Otevřít deck',
      showInChat: 'Ukázat v chatu',
      add: 'Přidat tlačítko',
      scan: 'Načíst deník',
      rebuild: 'Překreslit',
      deleteDeck: 'Smazat deck',
      edit: 'Upravit',
      itemCounter: 'Předmět',
      otherAttribute: 'Jiný atribut',
      commandButton: 'Příkazové tlačítko',
      back: 'Zpět',
      addThis: 'Přidat',
      useThis: 'Použít toto',
      noAmmo: 'Žádná munice',
      rename: 'Přejmenovat',
      regroup: 'Změnit sekci',
      remove: 'Odebrat',
      createMacro: 'Vytvořit makro Action Deck',
      undo: 'Vrátit odebrání',
      packs: 'Balíčky',
      addAll: 'Přidat vše',
      convert: 'Převést řádek',
      revert: 'Vrátit řádek zpět',
      packExport: 'Zapsat do handoutu',
      packLoad: 'Načíst z handoutu',
      packLoadNew: 'Načíst jiný balíček',
    },
    menu: {
      selected: 'Vybrané tokeny',
      decks: 'Decky',
      noDecks: 'Zatím žádné decky. Vyber token a použij Vytvořit deck.',
      folderMissing:
        'Chceš-li mít decky pohromadě, vytvoř v Journalu složku s názvem {folder} a přetáhni do ní tyto decky: {decks}. Roll20 nedovoluje, aby Mod přesouval položky Journalu.',
      folderOutside:
        'Zatím nejsou ve složce Journalu {folder}: {decks}. Přetáhni je tam; po překreslení tam zůstanou.',
    },
    prompts: {
      deleteDeck: 'Smazat tento deck a jeho handout?',
      no: 'Ne',
      yes: 'Ano',
      attrName: 'Název atributu v deníku',
      label: 'Název k zobrazení',
      command: 'Text chatu nebo příkaz k odeslání',
      group: 'Název sekce',
      packId: 'ID balíčku jako v názvu handoutu',
    },
    deck: {
      stale: 'už není v deníku',
      ungrouped: 'Tlačítka',
      empty: 'Tento deck zatím nemá žádná tlačítka. PJ je může přidat příkazem {command}.',
      footer: 'Decky spravuješ příkazem {command}.',
    },
    wizard: {
      fromSheet: 'Z deníku ({pack})',
      noSections:
        'Tento deník nemá žádné sekce, které ActionDeck zná. Níže přidej počítadla a příkazová tlačítka.',
      checks: 'Ověření a záchranné hody',
      ownCount: 'Vlastní počet tohoto předmětu',
      counters: 'Počítadla',
      commands: 'Příkazy',
      noRows: 'Deník v této sekci nic nemá.',
      noItems: 'Deník nemá žádné předměty k počítání.',
    },
    entry: {
      kind: 'Druh',
      kinds: {
        row: 'Z deníku',
        check: 'Ověření nebo záchranný hod',
        resource: 'Počítadlo',
        command: 'Příkaz',
      },
      group: 'Sekce',
      mode: 'Hází pomocí',
      modeCard: 'Karta ActionDeck',
      modeSheet: 'Vlastní hod deníku',
      ammo: 'Spotřebovává munici',
      ammoNone: 'Žádná',
      converted: 'Tento řádek byl převeden',
    },
    settings: {
      language: {
        label: 'Jazyk',
        help: 'Jazyk nabídek a handoutů.',
      },
      wizardAccess: {
        label: 'Kdo smí měnit decky',
        help: 'Jen PJ, nebo také hráči u postav, které ovládají.',
        options: { gm: 'Jen PJ', players: 'PJ a ovládající hráči' },
      },
      macroAccess: {
        label: 'Kdo smí vytvářet makra',
        help: 'Jen PJ, nebo také hráči u postav, které ovládají.',
        options: { gm: 'Jen PJ', players: 'PJ a ovládající hráči' },
      },
      visibility: {
        label: 'Kdo vidí karty',
        help: 'Řídit se nastavením šeptání v deníku, ukázat všem, nebo šeptat PJ.',
        options: { sheet: 'Podle deníku', public: 'Všichni', gm: 'Jen PJ' },
      },
      speakAs: {
        label: 'Karty se odesílají jako',
        help: 'Postava, nebo hráč, který tlačítko stiskl.',
        options: { character: 'Postava', player: 'Hráč' },
      },
      injections: {
        label: 'Text šablony napsaný do polí deníku',
        help: 'Respektovat ho, jako to dělá vlastní hod deníku, nebo ho z karet odstranit.',
        options: { honour: 'Respektovat', strip: 'Odstranit' },
      },
      pack: {
        label: 'Deník postavy',
        help: 'Který balíček hra používá. Rozpoznat ho zjistí pro každou postavu.',
        auto: 'Rozpoznat',
      },
      deckSync: {
        label: 'Nové řádky v deníku',
        help: 'Když se nový útok nebo kouzlo objeví v sekci, kterou deck už používá: zeptat se PJ, přidat tlačítko, nebo nedělat nic.',
        options: { ask: 'Zeptat se PJ', auto: 'Přidat tlačítko', off: 'Nedělat nic' },
      },
      deckSharing: {
        label: 'Kdo vidí deck',
        help: 'Hráči, kteří postavu ovládají, všichni, kdo postavu vidí ve svém Journalu, nebo všichni hráči.',
        options: {
          controllers: 'Ovládající hráči',
          journal: 'Jako postava v Journalu',
          all: 'Všichni hráči',
        },
      },
      handoutEdit: {
        label: 'Kdo může upravovat handout decku',
        help: 'Úpravy textu handoutu deck nemění a při příštím překreslení se ztratí. Nejlépe ponechat na Nikdo.',
        options: { none: 'Nikdo', controllers: 'Ovládající hráči' },
      },
      deckFolder: {
        label: 'Složka Journalu pro decky',
        help: 'Složka Journalu, ve které máš decky. ActionDeck řekne PJ, které decky jsou mimo ni. Nech prázdné, pokud žádnou nechceš.',
      },
      deckName: {
        label: 'Název handoutu decku',
        help: 'Název handoutu každého decku. Musí obsahovat {character}.',
      },
    },
    help: {
      menu: 'Otevře hlavní nabídku.',
      help: 'Zobrazí tuto nápovědu.',
      settings: 'Otevře nastavení (PJ).',
      create: 'Vytvoří deck pro vybrané tokeny, naplněný z deníku.',
      deck: 'Otevře nabídku decku postavy.',
      show: 'Ukáže tlačítka decku v chatu.',
      scan: 'Přidá tlačítko pro každý úder v deníku.',
      add: 'Přidá do decku tlačítko.',
      rebuild: 'Překreslí handout každého decku.',
      use: 'Spustí tlačítko decku. Tohle odesílají tlačítka decku a makra.',
      adjust: 'Změní počítadlo.',
      macro: 'Vytvoří makro nebo akci tokenu pro tlačítko decku.',
      macros: 'Vypíše makra, která ActionDeck vytvořil (PJ).',
      undo: 'Vrátí tlačítko, které bylo z decku odebráno naposledy.',
      convert:
        'Přepíše řádek deníku receptem z balíčku, takže vlastní hod deníku odešle změněnou kartu (PJ).',
      revert: 'Vrátí převedený řádek do původního stavu (PJ).',
      pack: 'Vypíše balíčky, zapíše balíček do handoutu, načte balíček z handoutu, nebo odebere načtený balíček (PJ).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Akce tokenu',
      promptButton: 'Které tlačítko',
      promptKind: 'Vytvořit jako',
      none: 'ActionDeck zatím žádná makra nevytvořil.',
    },
    packs: {
      intro:
        'Balíček popisuje jeden deník postavy. Zapiš balíček do handoutu, abys ho mohl číst nebo měnit, a pak ho načti zpět.',
      replaced: 'načten z handoutu místo vestavěného',
      loaded: 'načten z handoutu',
    },
    errors: {
      noEntry: 'Toto tlačítko už v decku není.',
      noEntryHint: 'Otevři deck znovu, nebo odeber makro, které tohle odeslalo.',
      notYours: 'Postavu {character} neovládáš.',
      notAllowed: 'Deck postavy {character} nesmíš měnit.',
      stale: '{name} už není v deníku.',
      noLayout: 'ActionDeck nemá pro tento druh tlačítka rozvržení karty.',
      badAdjust: 'U počítadla použij +1, -1 nebo =3.',
      macroNotAllowed: 'PJ hráčům nepovolil vytvářet makra.',
      macroFailed: 'Roll20 makro nevytvořil.',
      noCharacter: 'Žádná postava nenalezena.',
      noCharacterHint: 'Vyber token, který představuje postavu, nebo zadej jméno postavy.',
      cannotAdd: 'Tohle se nepodařilo přidat.',
      gmOnly: 'Tohle může udělat jen PJ.',
      badSetting: 'Tohle není platné nastavení ani hodnota.',
      unknown: 'Neznámý příkaz. Napiš {command} help.',
      cannotConvert: 'Tento řádek nelze převést, nebo už převeden byl.',
      noPack: 'Balíček s tímto ID neexistuje.',
      badPack: 'Balíček se nepodařilo načíst: {problem}.',
      badPackHint:
        'Handout se musí jmenovat ActionDeck Pack - <id> a obsahovat balíček ve formátu JSON.',
    },
    messages: {
      readyHint: 'Vyber token a napiš {command}, tím vytvoříš jeho deck.',
      ammoNone: '{item}: nic nezbývá.',
      ammoUsed: '{item}: použito 1. Zbývá {left}.',
      sentToGm: 'Tvůj hod byl pošeptán PJ.',
      atLimit: '{name} už má hodnotu {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Makro {name} vytvořeno. Najdeš ho na kartě Kolekce, kde můžeš zaškrtnout V liště.',
      actionMade:
        'Akce tokenu {name} přidána k postavě {character}. Uvidíš ji, když vybereš token.',
      rebuilt: 'Překreslené decky: {count}.',
      scanned: 'Přidaná tlačítka: {count}.',
      added: 'Přidáno: {name}.',
      deleted: 'Deck postavy {character} byl smazán.',
      converted: 'Převedeno: {name}. Vrátit to můžeš tlačítkem Vrátit řádek zpět.',
      reverted: 'Vráceno do původního stavu: {name}.',
      packExported: 'Balíček je v handoutu {name}.',
      packLoaded: 'Balíček načten: {name}.',
      rowAdded: 'Do decku postavy {character} přidáno: {name}.',
      rowFound: 'Postava {character} má v deníku nový řádek: {name}.',
    },
    handout: {
      versionLabel: 'Verze',
      subtitle: 'Stream Deck pro tvůj deník postavy',
      overview: {
        heading: 'Přehled',
        body: 'ActionDeck dá každé postavě handout v Journalu plný tlačítek: její deck. Představ si Stream Deck: každé tlačítko udělá jedním stiskem celou práci. Tlačítko může odeslat kartu útoku sestavenou z aktuálního deníku, spustit některý z vlastních hodů deníku, změnit počítadlo, třeba Body hrdinství, nebo odeslat libovolný příkaz chatu. Hráči, kteří postavu ovládají, vidí deck ve svém Journalu.',
      },
      quickStart: {
        heading: 'Rychlý start',
        steps: [
          'Vyber token postavy a napiš !actiondeck.',
          'Stiskni Vytvořit deck. ActionDeck přidá tlačítko pro každý úder v deníku.',
          'Stiskni Otevřít deck. Nech handout otevřený vedle mapy a házej stisky jeho tlačítek.',
          'Pomocí Přidat tlačítko přidáš kouzla, alchymistické předměty, akce, ověření, počítadla a příkazová tlačítka. Přidat vše vezme celou sekci.',
          'Pomocí Upravit vedle tlačítka ho přejmenuješ, přesuneš nebo zvolíš munici, kterou spotřebovává.',
        ],
      },
      buttons: {
        heading: 'Druhy tlačítek',
        points: [
          'Z deníku: útok, kouzlo, bomba, elixír, jed, akce nebo jiný řádek v deníku. Odešle kartu sestavenou ActionDeckem, nebo spustí vlastní hod deníku, podle volby v Upravit.',
          'Ověření nebo záchranný hod: hod na dovednost, záchranu, vlastnost nebo Vnímání.',
          'Počítadlo: číslo v deníku s tlačítky - a +, například Body hrdinství nebo šípy.',
          'Příkaz: libovolný text chatu, makro nebo příkaz Modu.',
          'Tlačítko může při každém stisku spotřebovat jeden kus munice, nebo odečítat vlastní předmět, jako to dělá bomba.',
          'Odebral jsi tlačítko omylem? Použij Vrátit odebrání v nabídce decku.',
        ],
      },
      macros: {
        heading: 'Makra',
        points: [
          'Stiskni Vytvořit makro Action Deck dole v decku a vyber tlačítko ze seznamu.',
          'Zvol Makro pro svou lištu maker, nebo Akce tokenu, aby bylo vidět, když je token vybraný.',
          'Makro spouští tlačítko decku, takže funguje dál, i když tlačítko přejmenuješ nebo přesuneš.',
        ],
      },
      packs: {
        heading: 'Balíčky a jiné deníky',
        points: [
          'Vše, co ActionDeck o deníku postavy ví, je v balíčku: jeho sekce, jeho tlačítka hodů a jeho počítadla.',
          'Napiš !actiondeck pack list (PJ). Zapsat do handoutu uloží balíček jako JSON do handoutu s názvem ActionDeck Pack - <id>.',
          'Změň JSON, nebo napiš nový balíček pro jiný deník, a pak stiskni Načíst z handoutu.',
          'Načtený balíček se stejným ID jako vestavěný balíček ho nahradí, dokud ho neodebereš.',
        ],
      },
      sharing: {
        heading: 'Kdo deck vidí a mění',
        points: [
          'Handout decku se sdílí s hráči, kteří postavu ovládají. PJ to může v nastavení rozšířit.',
          'Deck mění jen průvodce. Handout se podle něj překresluje, takže psaní do handoutu nic nezmění.',
          'Hráč může mačkat tlačítka, měnit počítadla a vytvářet makra jen u postav, které ovládá.',
          'Roll20 nedovoluje, aby Mod vkládal handouty do složek Journalu. Vytvoř složku, jednou do ní decky přetáhni a zůstanou tam. Hlavní nabídka řekne PJ, které decky jsou mimo ni.',
        ],
      },
      convert: {
        heading: 'Převod řádků deníku',
        points: [
          'Balíček může obsahovat recepty, které přepíšou pole řádku, takže vlastní tlačítko hodu v deníku odešle změněnou kartu.',
          'Otevři tlačítko pomocí Upravit a stiskni Převést řádek (PJ). Vrátit řádek zpět obnoví pole přesně.',
          'Karty ActionDeck tohle nepotřebují. Je to pro ty, kdo házejí i z deníku.',
        ],
      },
      commands: {
        heading: 'Příkazy',
        intro: 'Všechno lze udělat z nabídky. Příkazy jsou určeny pro makra.',
        colCommand: 'Příkaz',
        colDesc: 'Co dělá',
      },
      settings: {
        heading: 'Nastavení',
        intro: 'Nastavení může měnit jen PJ.',
        colKey: 'Nastavení',
        colDesc: 'Co dělá',
      },
      languages: {
        heading: 'Jazyky',
        body: 'ActionDeck mluví těmito jazyky. PJ jeden vybere v nastavení. Názvy tlačítek a sekcí, které pocházejí z balíčku, zůstávají anglicky.',
        colLanguage: 'Jazyk',
        colNative: 'Vlastní název',
        colCode: 'Kód',
      },
      credits: {
        heading: 'Poděkování',
        maintainer: 'Napsal',
      },
    },
  };

  // Danish (Dansk).
  var localeDa = {
    titles: {
      ready: 'ActionDeck er klar',
      deck: 'Deck: {character}',
      add: 'Føj til {character}',
      ammo: 'Hvilken ammunition?',
      items: 'Hvilken genstand skal tælles?',
      settings: 'ActionDeck-indstillinger',
      help: 'ActionDeck-hjælp',
      macros: 'ActionDeck-makroer',
      packs: 'ActionDeck-pakker',
    },
    buttons: {
      manage: 'Administrer',
      createDeck: 'Opret deck',
      help: 'Hjælp',
      settings: 'Indstillinger',
      rebuildAll: 'Gentegn alle decks',
      macros: 'Makroer',
      open: 'Åbn deck',
      showInChat: 'Vis i chat',
      add: 'Tilføj en knap',
      scan: 'Scan ark',
      rebuild: 'Gentegn',
      deleteDeck: 'Slet deck',
      edit: 'Rediger',
      itemCounter: 'En genstand',
      otherAttribute: 'En anden attribut',
      commandButton: 'En kommandoknap',
      back: 'Tilbage',
      addThis: 'Tilføj',
      useThis: 'Brug denne',
      noAmmo: 'Ingen ammunition',
      rename: 'Omdøb',
      regroup: 'Skift sektion',
      remove: 'Fjern',
      createMacro: 'Opret en Action Deck-makro',
      undo: 'Fortryd fjernelse',
      packs: 'Pakker',
      addAll: 'Tilføj alle',
      convert: 'Konverter række',
      revert: 'Sæt række tilbage',
      packExport: 'Skriv til handout',
      packLoad: 'Indlæs fra handout',
      packLoadNew: 'Indlæs en anden pakke',
    },
    menu: {
      selected: 'Valgte tokens',
      decks: 'Decks',
      noDecks: 'Ingen decks endnu. Vælg en token, og brug Opret deck.',
      folderMissing:
        'Hvis du vil holde decks samlet, så lav en journalmappe med navnet {folder}, og træk disse decks ind i den: {decks}. Roll20 lader ikke en Mod flytte journalposter.',
      folderOutside:
        'Endnu ikke i journalmappen {folder}: {decks}. Træk dem ind; de bliver der, når de gentegnes.',
    },
    prompts: {
      deleteDeck: 'Slet dette deck og dets handout?',
      no: 'Nej',
      yes: 'Ja',
      attrName: 'Attributtens navn på arket',
      label: 'Navn der skal vises',
      command: 'Chattekst eller kommando der skal sendes',
      group: 'Sektionens navn',
      packId: 'Pakke-ID som i navnet på handoutet',
    },
    deck: {
      stale: 'findes ikke længere på arket',
      ungrouped: 'Knapper',
      empty: 'Dette deck har ingen knapper endnu. GM kan tilføje nogle med {command}.',
      footer: 'Skriv {command} for at administrere decks.',
    },
    wizard: {
      fromSheet: 'Fra arket ({pack})',
      noSections:
        'Dette ark har ingen sektioner, som ActionDeck kender. Tilføj tællere og kommandoknapper nedenfor.',
      checks: 'Tjek og redningskast',
      ownCount: 'Denne genstands eget antal',
      counters: 'Tællere',
      commands: 'Kommandoer',
      noRows: 'Arket har intet i denne sektion.',
      noItems: 'Arket har ingen genstande at tælle.',
    },
    entry: {
      kind: 'Slags',
      kinds: {
        row: 'Fra arket',
        check: 'Tjek eller redningskast',
        resource: 'Tæller',
        command: 'Kommando',
      },
      group: 'Sektion',
      mode: 'Slår med',
      modeCard: 'ActionDeck-kort',
      modeSheet: 'Arkets eget slag',
      ammo: 'Bruger ammunition',
      ammoNone: 'Ingen',
      converted: 'Denne række er konverteret',
    },
    settings: {
      language: {
        label: 'Sprog',
        help: 'Sprog i menuer og handouts.',
      },
      wizardAccess: {
        label: 'Hvem må ændre decks',
        help: 'Kun GM, eller også spillere for de karakterer, de styrer.',
        options: { gm: 'Kun GM', players: 'GM og styrende spillere' },
      },
      macroAccess: {
        label: 'Hvem må oprette makroer',
        help: 'Kun GM, eller også spillere for de karakterer, de styrer.',
        options: { gm: 'Kun GM', players: 'GM og styrende spillere' },
      },
      visibility: {
        label: 'Hvem ser kort',
        help: 'Følg arkets egen hviskeindstilling, vis til alle, eller hvisk til GM.',
        options: { sheet: 'Som arket siger', public: 'Alle', gm: 'Kun GM' },
      },
      speakAs: {
        label: 'Kort sendes som',
        help: 'Karakteren eller den spiller, der trykkede på knappen.',
        options: { character: 'Karakteren', player: 'Spilleren' },
      },
      injections: {
        label: 'Skabelontekst skrevet i arkets felter',
        help: 'Respekter den, som arkets eget slag gør, eller fjern den fra kort.',
        options: { honour: 'Respekter den', strip: 'Fjern den' },
      },
      pack: {
        label: 'Karakterark',
        help: 'Hvilken pakke spillet bruger. Registrer finder den for hver karakter.',
        auto: 'Registrer',
      },
      deckSync: {
        label: 'Nye rækker på arket',
        help: 'Når et nyt angreb eller en ny besværgelse dukker op i en sektion, som et deck allerede bruger: spørg GM, tilføj en knap, eller gør ingenting.',
        options: { ask: 'Spørg GM', auto: 'Tilføj en knap', off: 'Gør ingenting' },
      },
      deckSharing: {
        label: 'Hvem ser et deck',
        help: 'De spillere, der styrer karakteren, alle, der kan se karakteren i deres journal, eller alle spillere.',
        options: {
          controllers: 'Styrende spillere',
          journal: 'Som karakteren i journalen',
          all: 'Alle spillere',
        },
      },
      handoutEdit: {
        label: 'Hvem kan redigere deckets handout',
        help: 'Ændringer i handoutets tekst ændrer ikke decket og går tabt ved næste gentegning. Lad den helst stå på Ingen.',
        options: { none: 'Ingen', controllers: 'Styrende spillere' },
      },
      deckFolder: {
        label: 'Journalmappe til decks',
        help: 'Den journalmappe, du har decks i. ActionDeck fortæller GM, hvilke decks der ligger uden for den. Lad feltet stå tomt for ingen.',
      },
      deckName: {
        label: 'Navn på deckets handout',
        help: 'Navnet på hvert decks handout. Skal indeholde {character}.',
      },
    },
    help: {
      menu: 'Åbn hovedmenuen.',
      help: 'Vis denne hjælp.',
      settings: 'Åbn indstillingerne (GM).',
      create: 'Opret et deck til de valgte tokens, udfyldt fra arket.',
      deck: 'Åbn en karakters deckmenu.',
      show: 'Vis et decks knapper i chatten.',
      scan: 'Tilføj en knap for hvert angreb på arket.',
      add: 'Tilføj en knap til et deck.',
      rebuild: 'Gentegn alle deck-handouts.',
      use: 'Kør en deckknap. Deckknapper og makroer sender denne.',
      adjust: 'Ændr en tæller.',
      macro: 'Opret en makro eller token-handling til en deckknap.',
      macros: 'Vis de makroer, ActionDeck har lavet (GM).',
      undo: 'Sæt den knap tilbage, der senest blev fjernet fra et deck.',
      convert:
        'Omskriv en række på arket med en opskrift fra en pakke, så arkets eget slag sender det ændrede kort (GM).',
      revert: 'Sæt en konverteret række tilbage, som den var (GM).',
      pack: 'Vis pakker, skriv en til et handout, indlæs en fra et handout, eller fjern en indlæst pakke (GM).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Token-handling',
      promptButton: 'Hvilken knap',
      promptKind: 'Opret som',
      none: 'ActionDeck har ikke lavet nogen makroer endnu.',
    },
    packs: {
      intro:
        'En pakke beskriver ét karakterark. Skriv en pakke til et handout for at læse eller ændre den, og indlæs den så igen.',
      replaced: 'indlæst fra et handout i stedet for den indbyggede',
      loaded: 'indlæst fra et handout',
    },
    errors: {
      noEntry: 'Den knap findes ikke længere på decket.',
      noEntryHint: 'Åbn decket igen, eller fjern den makro, der sendte dette.',
      notYours: 'Du styrer ikke {character}.',
      notAllowed: 'Du må ikke ændre decket for {character}.',
      stale: '{name} findes ikke længere på arket.',
      noLayout: 'ActionDeck har intet kortlayout til denne slags knap.',
      badAdjust: 'Brug +1, -1 eller =3 på en tæller.',
      macroNotAllowed: 'GM har ikke givet spillere lov til at oprette makroer.',
      macroFailed: 'Roll20 ville ikke oprette makroen.',
      noCharacter: 'Ingen karakter fundet.',
      noCharacterHint: 'Vælg en token, der repræsenterer en karakter, eller angiv et karakternavn.',
      cannotAdd: 'Det kunne ikke tilføjes.',
      gmOnly: 'Det kan kun GM gøre.',
      badSetting: 'Det er ikke en gyldig indstilling eller værdi.',
      unknown: 'Ukendt kommando. Skriv {command} help.',
      cannotConvert: 'Den række kan ikke konverteres, eller den er allerede konverteret.',
      noPack: 'Der er ingen pakke med det ID.',
      badPack: 'Pakken kunne ikke indlæses: {problem}.',
      badPackHint: 'Handoutet skal hedde ActionDeck Pack - <id> og indeholde pakken som JSON.',
    },
    messages: {
      readyHint: 'Vælg en token, og skriv {command} for at oprette dens deck.',
      ammoNone: 'Ikke mere {item} tilbage.',
      ammoUsed: 'Brugte 1 {item}. {left} tilbage.',
      sentToGm: 'Dit slag blev hvisket til GM.',
      atLimit: '{name} er allerede på {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Makroen {name} er oprettet. Find den på fanen Samling, hvor du kan sætte flueben ved I bjælke.',
      actionMade: 'Token-handlingen {name} er føjet til {character}. Vælg tokenen for at se den.',
      rebuilt: 'Decks gentegnet: {count}.',
      scanned: 'Knapper tilføjet: {count}.',
      added: 'Tilføjede {name}.',
      deleted: 'Decket for {character} blev slettet.',
      converted: '{name} blev konverteret. Brug Sæt række tilbage for at fortryde.',
      reverted: '{name} blev sat tilbage, som den var.',
      packExported: 'Pakken ligger i handoutet {name}.',
      packLoaded: 'Pakke indlæst: {name}.',
      rowAdded: '{name} blev føjet til decket for {character}.',
      rowFound: '{character} har en ny række på arket: {name}.',
    },
    handout: {
      versionLabel: 'Version',
      subtitle: 'Et Stream Deck til dit karakterark',
      overview: {
        heading: 'Overblik',
        body: 'ActionDeck giver hver karakter et journal-handout med knapper: dens deck. Tænk på et Stream Deck: hver knap klarer en hel opgave med ét tryk. En knap kan sende et angrebskort bygget ud fra det aktuelle ark, udløse et af arkets egne slag, ændre en tæller såsom Heltepoint eller sende en hvilken som helst chatkommando. Spillere, der styrer karakteren, ser decket i deres journal.',
      },
      quickStart: {
        heading: 'Kom hurtigt i gang',
        steps: [
          'Vælg en karakters token, og skriv !actiondeck.',
          'Tryk på Opret deck. ActionDeck tilføjer en knap for hvert angreb på arket.',
          'Tryk på Åbn deck. Hold handoutet åbent ved siden af spillepladen, og tryk på dets knapper for at slå.',
          'Brug Tilføj en knap til at tilføje besværgelser, alkymigenstande, handlinger, tjek, tællere og kommandoknapper. Tilføj alle tager en hel sektion.',
          'Brug Rediger ved siden af en knap til at omdøbe den, flytte den eller vælge den ammunition, den bruger.',
        ],
      },
      buttons: {
        heading: 'Slags knapper',
        points: [
          'Fra arket: et angreb, en besværgelse, en bombe, en eliksir, en gift, en handling eller en anden række på arket. Den sender et kort bygget af ActionDeck eller udløser arkets eget slag, som valgt under Rediger.',
          'Tjek eller redningskast: et slag for en færdighed, et redningskast, en evne eller Opfattelse.',
          'Tæller: et tal på arket med knapperne - og +, såsom Heltepoint eller pile.',
          'Kommando: enhver chattekst, makro eller Mod-kommando.',
          'En knap kan bruge ét stykke ammunition ved hvert tryk eller tælle sin egen genstand ned, som en bombe gør.',
          'Fjernet en knap ved en fejl? Brug Fortryd fjernelse i deckmenuen.',
        ],
      },
      macros: {
        heading: 'Makroer',
        points: [
          'Tryk på Opret en Action Deck-makro nederst på et deck, og vælg en knap på listen.',
          'Vælg Makro til din makrobjælke eller Token-handling for at se den, når tokenen er valgt.',
          'Makroen kører deckknappen, så den bliver ved med at virke, når knappen omdøbes eller flyttes.',
        ],
      },
      packs: {
        heading: 'Pakker og andre ark',
        points: [
          'Alt, hvad ActionDeck ved om et karakterark, ligger i en pakke: dets sektioner, dets slagknapper og dets tællere.',
          'Skriv !actiondeck pack list (GM). Skriv til handout lægger en pakke som JSON i et handout med navnet ActionDeck Pack - <id>.',
          'Ændr JSON-teksten, eller skriv en ny pakke til et andet ark, og tryk så på Indlæs fra handout.',
          'En indlæst pakke med samme ID som en indbygget pakke erstatter den, indtil du fjerner den.',
        ],
      },
      sharing: {
        heading: 'Hvem ser og ændrer et deck',
        points: [
          'Et decks handout deles med de spillere, der styrer karakteren. GM kan udvide dette i indstillingerne.',
          'Kun guiden ændrer et deck. Handoutet gentegnes ud fra den, så det ændrer intet at skrive i handoutet.',
          'En spiller kan kun trykke på knapper, ændre tællere og lave makroer for karakterer, vedkommende styrer.',
          'Roll20 lader ikke en Mod lægge handouts i journalmapper. Lav en mappe, træk dine decks ind én gang, så bliver de der. Hovedmenuen fortæller GM, hvilke decks der ligger uden for den.',
        ],
      },
      convert: {
        heading: 'Konvertering af rækker på arket',
        points: [
          'En pakke kan indeholde opskrifter, der omskriver en rækkes felter, så arkets egen slagknap sender et ændret kort.',
          'Åbn en knap med Rediger, og tryk på Konverter række (GM). Sæt række tilbage gendanner felterne præcist.',
          'ActionDeck-kort har ikke brug for dette. Det er til dem, der også slår fra arket.',
        ],
      },
      commands: {
        heading: 'Kommandoer',
        intro: 'Alt kan gøres fra menuen. Kommandoerne er til makroer.',
        colCommand: 'Kommando',
        colDesc: 'Hvad den gør',
      },
      settings: {
        heading: 'Indstillinger',
        intro: 'Kun GM kan ændre indstillinger.',
        colKey: 'Indstilling',
        colDesc: 'Hvad den gør',
      },
      languages: {
        heading: 'Sprog',
        body: 'ActionDeck taler disse sprog. GM vælger et i indstillingerne. Navne på knapper og sektioner, der kommer fra en pakke, forbliver på engelsk.',
        colLanguage: 'Sprog',
        colNative: 'Eget navn',
        colCode: 'Kode',
      },
      credits: {
        heading: 'Tak til',
        maintainer: 'Skrevet af',
      },
    },
  };

  // Dutch (Nederlands).
  var localeNl = {
    titles: {
      ready: 'ActionDeck is klaar',
      deck: 'Deck: {character}',
      add: 'Toevoegen aan {character}',
      ammo: 'Welke munitie?',
      items: 'Welk voorwerp tellen?',
      settings: 'ActionDeck-instellingen',
      help: 'ActionDeck-hulp',
      macros: "ActionDeck-macro's",
      packs: 'ActionDeck-pakketten',
    },
    buttons: {
      manage: 'Beheren',
      createDeck: 'Deck maken',
      help: 'Hulp',
      settings: 'Instellingen',
      rebuildAll: 'Alle decks hertekenen',
      macros: "Macro's",
      open: 'Deck openen',
      showInChat: 'Toon in chat',
      add: 'Knop toevoegen',
      scan: 'Blad scannen',
      rebuild: 'Hertekenen',
      deleteDeck: 'Deck verwijderen',
      edit: 'Bewerken',
      itemCounter: 'Een voorwerp',
      otherAttribute: 'Ander attribuut',
      commandButton: 'Een opdrachtknop',
      back: 'Terug',
      addThis: 'Toevoegen',
      useThis: 'Deze gebruiken',
      noAmmo: 'Geen munitie',
      rename: 'Hernoemen',
      regroup: 'Sectie wijzigen',
      remove: 'Verwijderen',
      createMacro: 'Action Deck-macro maken',
      undo: 'Verwijderen herstellen',
      packs: 'Pakketten',
      addAll: 'Alles toevoegen',
      convert: 'Rij omzetten',
      revert: 'Rij terugzetten',
      packExport: 'Naar hand-out schrijven',
      packLoad: 'Uit hand-out laden',
      packLoadNew: 'Ander pakket laden',
    },
    menu: {
      selected: 'Geselecteerde tokens',
      decks: 'Decks',
      noDecks: 'Nog geen decks. Selecteer een token en gebruik Deck maken.',
      folderMissing:
        'Om decks bij elkaar te houden maak je in het journaal een map met de naam {folder} en sleep je deze decks erin: {decks}. Roll20 laat een Mod geen journaalitems verplaatsen.',
      folderOutside:
        'Nog niet in de journaalmap {folder}: {decks}. Sleep ze erin; ze blijven daar als ze opnieuw worden getekend.',
    },
    prompts: {
      deleteDeck: 'Dit deck en de hand-out ervan verwijderen?',
      no: 'Nee',
      yes: 'Ja',
      attrName: 'Naam van het attribuut op het blad',
      label: 'Naam om te tonen',
      command: 'Chattekst of opdracht om te versturen',
      group: 'Naam van de sectie',
      packId: 'Pakket-ID zoals in de naam van de hand-out',
    },
    deck: {
      stale: 'staat niet meer op het blad',
      ungrouped: 'Knoppen',
      empty: 'Dit deck heeft nog geen knoppen. De GM kan er met {command} een paar toevoegen.',
      footer: 'Typ {command} om decks te beheren.',
    },
    wizard: {
      fromSheet: 'Van het blad ({pack})',
      noSections:
        'Dit blad heeft geen secties die ActionDeck kent. Voeg hieronder tellers en opdrachtknoppen toe.',
      checks: 'Tests en reddingsworpen',
      ownCount: 'Het eigen aantal van dit voorwerp',
      counters: 'Tellers',
      commands: 'Opdrachten',
      noRows: 'Het blad heeft niets in deze sectie.',
      noItems: 'Het blad heeft geen voorwerpen om te tellen.',
    },
    entry: {
      kind: 'Soort',
      kinds: {
        row: 'Van het blad',
        check: 'Test of reddingsworp',
        resource: 'Teller',
        command: 'Opdracht',
      },
      group: 'Sectie',
      mode: 'Werpt met',
      modeCard: 'ActionDeck-kaart',
      modeSheet: 'De eigen worp van het blad',
      ammo: 'Gebruikt munitie',
      ammoNone: 'Geen',
      converted: 'Deze rij is omgezet',
    },
    settings: {
      language: {
        label: 'Taal',
        help: "Taal van menu's en hand-outs.",
      },
      wizardAccess: {
        label: 'Wie decks mag wijzigen',
        help: 'Alleen de GM, of ook spelers voor de personages die zij besturen.',
        options: { gm: 'Alleen GM', players: 'GM en besturende spelers' },
      },
      macroAccess: {
        label: "Wie macro's mag maken",
        help: 'Alleen de GM, of ook spelers voor de personages die zij besturen.',
        options: { gm: 'Alleen GM', players: 'GM en besturende spelers' },
      },
      visibility: {
        label: 'Wie kaarten ziet',
        help: 'De fluisterinstelling van het blad volgen, aan iedereen tonen of naar de GM fluisteren.',
        options: { sheet: 'Zoals het blad aangeeft', public: 'Iedereen', gm: 'Alleen GM' },
      },
      speakAs: {
        label: 'Kaarten worden geplaatst als',
        help: 'Het personage of de speler die op de knop drukte.',
        options: { character: 'Het personage', player: 'De speler' },
      },
      injections: {
        label: 'Sjabloontekst getypt in velden van het blad',
        help: 'Die volgen zoals de eigen worp van het blad doet, of uit de kaarten halen.',
        options: { honour: 'Volgen', strip: 'Weghalen' },
      },
      pack: {
        label: 'Karakterblad',
        help: 'Welk pakket het spel gebruikt. Detecteren zoekt het voor elk personage uit.',
        auto: 'Detecteren',
      },
      deckSync: {
        label: 'Nieuwe rijen op het blad',
        help: 'Als er een nieuwe aanval of spreuk verschijnt in een sectie die een deck al gebruikt: de GM vragen, een knop toevoegen of niets doen.',
        options: { ask: 'De GM vragen', auto: 'Knop toevoegen', off: 'Niets doen' },
      },
      deckSharing: {
        label: 'Wie een deck ziet',
        help: 'De spelers die het personage besturen, iedereen die het personage in het journaal kan zien, of alle spelers.',
        options: {
          controllers: 'Besturende spelers',
          journal: 'Zoals het personage in het journaal',
          all: 'Alle spelers',
        },
      },
      handoutEdit: {
        label: 'Wie de deck-hand-out mag bewerken',
        help: 'Wijzigingen in de tekst van de hand-out veranderen het deck niet en gaan verloren bij de volgende hertekening. Laat dit het liefst op Niemand staan.',
        options: { none: 'Niemand', controllers: 'Besturende spelers' },
      },
      deckFolder: {
        label: 'Journaalmap voor decks',
        help: 'De journaalmap waarin je decks bewaart. ActionDeck vertelt de GM welke decks erbuiten staan. Laat leeg voor geen map.',
      },
      deckName: {
        label: 'Naam van de deck-hand-out',
        help: 'Naam van elke deck-hand-out. Moet {character} bevatten.',
      },
    },
    help: {
      menu: 'Het hoofdmenu openen.',
      help: 'Deze hulp tonen.',
      settings: 'De instellingen openen (GM).',
      create: 'Een deck maken voor de geselecteerde tokens, gevuld vanaf het blad.',
      deck: 'Het deckmenu van een personage openen.',
      show: 'De knoppen van een deck in de chat tonen.',
      scan: 'Een knop toevoegen voor elke aanval op het blad.',
      add: 'Een knop aan een deck toevoegen.',
      rebuild: 'Elke deck-hand-out hertekenen.',
      use: "Een deckknop uitvoeren. Deckknoppen en macro's versturen dit.",
      adjust: 'Een teller wijzigen.',
      macro: 'Een macro of tokenactie maken voor een deckknop.',
      macros: "De macro's tonen die ActionDeck heeft gemaakt (GM).",
      undo: 'De knop terugzetten die het laatst uit een deck is verwijderd.',
      convert:
        'Een rij van het blad herschrijven met een recept uit een pakket, zodat de eigen worp van het blad de gewijzigde kaart plaatst (GM).',
      revert: 'Een omgezette rij terugzetten zoals die was (GM).',
      pack: 'Pakketten tonen, er een naar een hand-out schrijven, er een uit een hand-out laden of een geladen pakket verwijderen (GM).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Tokenactie',
      promptButton: 'Welke knop',
      promptKind: 'Maken als',
      none: "ActionDeck heeft nog geen macro's gemaakt.",
    },
    packs: {
      intro:
        'Een pakket beschrijft één karakterblad. Schrijf een pakket naar een hand-out om het te lezen of te wijzigen en laad het daarna weer.',
      replaced: 'geladen uit een hand-out in plaats van het ingebouwde pakket',
      loaded: 'geladen uit een hand-out',
    },
    errors: {
      noEntry: 'Die knop staat niet meer op het deck.',
      noEntryHint: 'Open het deck opnieuw of verwijder de macro die dit verstuurde.',
      notYours: 'Jij bestuurt {character} niet.',
      notAllowed: 'Je mag het deck van {character} niet wijzigen.',
      stale: '{name} staat niet meer op het blad.',
      noLayout: 'ActionDeck heeft geen kaartindeling voor dit soort knop.',
      badAdjust: 'Gebruik +1, -1 of =3 bij een teller.',
      macroNotAllowed: "De GM heeft spelers niet toegestaan macro's te maken.",
      macroFailed: 'Roll20 wilde de macro niet maken.',
      noCharacter: 'Geen personage gevonden.',
      noCharacterHint:
        'Selecteer een token dat een personage voorstelt of geef de naam van een personage op.',
      cannotAdd: 'Dat kon niet worden toegevoegd.',
      gmOnly: 'Alleen de GM kan dat doen.',
      badSetting: 'Dat is geen geldige instelling of waarde.',
      unknown: 'Onbekende opdracht. Typ {command} help.',
      cannotConvert: 'Die rij kan niet worden omgezet, of is al omgezet.',
      noPack: 'Er is geen pakket met die ID.',
      badPack: 'Het pakket kon niet worden geladen: {problem}.',
      badPackHint: 'De hand-out moet ActionDeck Pack - <id> heten en het pakket als JSON bevatten.',
    },
    messages: {
      readyHint: 'Selecteer een token en typ {command} om het deck ervan te maken.',
      ammoNone: 'Geen {item} meer over.',
      ammoUsed: '1 {item} gebruikt. Nog {left} over.',
      sentToGm: 'Je worp is naar de GM gefluisterd.',
      atLimit: '{name} staat al op {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Macro {name} gemaakt. Je vindt hem op het tabblad Verzameling, waar je In balk kunt aanvinken.',
      actionMade:
        'Tokenactie {name} toegevoegd aan {character}. Selecteer het token om hem te zien.',
      rebuilt: 'Decks hertekend: {count}.',
      scanned: 'Knoppen toegevoegd: {count}.',
      added: '{name} toegevoegd.',
      deleted: 'Het deck van {character} is verwijderd.',
      converted: '{name} is omgezet. Gebruik Rij terugzetten om dit ongedaan te maken.',
      reverted: '{name} is teruggezet zoals het was.',
      packExported: 'Het pakket staat in de hand-out {name}.',
      packLoaded: 'Pakket geladen: {name}.',
      rowAdded: '{name} is toegevoegd aan het deck van {character}.',
      rowFound: '{character} heeft een nieuwe rij op het blad: {name}.',
    },
    handout: {
      versionLabel: 'Versie',
      subtitle: 'Een Stream Deck voor je karakterblad',
      overview: {
        heading: 'Overzicht',
        body: 'ActionDeck geeft elk personage een hand-out met knoppen in het journaal: zijn deck. Denk aan een Stream Deck: elke knop doet met één druk een hele taak. Een knop kan een aanvalskaart plaatsen die uit het actuele blad is opgebouwd, een van de eigen worpen van het blad starten, een teller zoals Heldenpunten wijzigen of een willekeurige chatopdracht versturen. Spelers die het personage besturen zien het deck in hun journaal.',
      },
      quickStart: {
        heading: 'Snel beginnen',
        steps: [
          'Selecteer het token van een personage en typ !actiondeck.',
          'Druk op Deck maken. ActionDeck voegt een knop toe voor elke aanval op het blad.',
          'Druk op Deck openen. Houd de hand-out open naast het speelveld en druk op de knoppen om te werpen.',
          'Gebruik Knop toevoegen om spreuken, alchemistische voorwerpen, acties, tests, tellers en opdrachtknoppen toe te voegen. Alles toevoegen neemt een hele sectie.',
          'Gebruik Bewerken naast een knop om hem te hernoemen, te verplaatsen of de munitie te kiezen die hij gebruikt.',
        ],
      },
      buttons: {
        heading: 'Soorten knoppen',
        points: [
          'Van het blad: een aanval, spreuk, bom, elixer, gif, actie of andere rij op het blad. De knop plaatst een kaart die ActionDeck opbouwt, of start de eigen worp van het blad, zoals gekozen onder Bewerken.',
          'Test of reddingsworp: een worp voor een vaardigheid, redding, eigenschap of Waarneming.',
          'Teller: een getal op het blad met de knoppen - en +, zoals Heldenpunten of pijlen.',
          'Opdracht: elke chattekst, macro of Mod-opdracht.',
          'Een knop kan bij elke druk één stuk munitie gebruiken, of zijn eigen voorwerp aftellen, zoals een bom doet.',
          'Per ongeluk een knop verwijderd? Gebruik Verwijderen herstellen in het deckmenu.',
        ],
      },
      macros: {
        heading: "Macro's",
        points: [
          'Druk onderaan een deck op Action Deck-macro maken en kies een knop uit de lijst.',
          'Kies Macro voor je macrobalk, of Tokenactie om hem te zien wanneer het token is geselecteerd.',
          'De macro voert de deckknop uit en blijft dus werken als de knop wordt hernoemd of verplaatst.',
        ],
      },
      packs: {
        heading: 'Pakketten en andere bladen',
        points: [
          'Alles wat ActionDeck over een karakterblad weet staat in een pakket: de secties, de werpknoppen en de tellers.',
          'Typ !actiondeck pack list (GM). Naar hand-out schrijven zet een pakket als JSON in een hand-out met de naam ActionDeck Pack - <id>.',
          'Wijzig de JSON, of schrijf een nieuw pakket voor een ander blad, en druk dan op Uit hand-out laden.',
          'Een geladen pakket met dezelfde ID als een ingebouwd pakket vervangt dat pakket totdat je het verwijdert.',
        ],
      },
      sharing: {
        heading: 'Wie een deck ziet en wijzigt',
        points: [
          'Een deck-hand-out wordt gedeeld met de spelers die het personage besturen. De GM kan dit in de instellingen verruimen.',
          'Alleen de wizard wijzigt een deck. De hand-out wordt daaruit opnieuw getekend, dus typen in de hand-out verandert niets.',
          "Een speler kan alleen op knoppen drukken, tellers wijzigen en macro's maken voor personages die hij bestuurt.",
          'Roll20 laat een Mod geen hand-outs in journaalmappen zetten. Maak een map, sleep de decks er één keer in, en ze blijven daar. Het hoofdmenu vertelt de GM welke decks erbuiten staan.',
        ],
      },
      convert: {
        heading: 'Rijen van het blad omzetten',
        points: [
          'Een pakket kan recepten bevatten die de velden van een rij herschrijven, zodat de eigen werpknop van het blad een gewijzigde kaart plaatst.',
          'Open een knop met Bewerken en druk op Rij omzetten (GM). Rij terugzetten herstelt de velden precies.',
          'ActionDeck-kaarten hebben dit niet nodig. Het is voor mensen die ook vanaf het blad werpen.',
        ],
      },
      commands: {
        heading: 'Opdrachten',
        intro: "Alles kan vanuit het menu. De opdrachten zijn voor macro's.",
        colCommand: 'Opdracht',
        colDesc: 'Wat het doet',
      },
      settings: {
        heading: 'Instellingen',
        intro: 'Alleen de GM kan instellingen wijzigen.',
        colKey: 'Instelling',
        colDesc: 'Wat het doet',
      },
      languages: {
        heading: 'Talen',
        body: 'ActionDeck spreekt deze talen. De GM kiest er een in de instellingen. Namen van knoppen en secties die uit een pakket komen blijven in het Engels.',
        colLanguage: 'Taal',
        colNative: 'Eigen naam',
        colCode: 'Code',
      },
      credits: {
        heading: 'Met dank aan',
        maintainer: 'Geschreven door',
      },
    },
  };

  // English (the source language). Text used inside a prompt (prompts.*,
  // macro.prompt*, macro.kind*, settings.*.label and settings.*.options.*) must
  // not contain a comma, a vertical bar or a closing brace.
  var localeEnUS = {
    titles: {
      ready: 'ActionDeck is ready',
      deck: 'Deck: {character}',
      add: 'Add to {character}',
      ammo: 'Which ammunition?',
      items: 'Count which item?',
      settings: 'ActionDeck settings',
      help: 'ActionDeck help',
      macros: 'ActionDeck macros',
      packs: 'ActionDeck packs',
      shared: 'Shared decks',
    },
    buttons: {
      manage: 'Manage',
      createDeck: 'Create deck',
      help: 'Help',
      settings: 'Settings',
      rebuildAll: 'Redraw all decks',
      macros: 'Macros',
      open: 'Open deck',
      showInChat: 'Show in chat',
      add: 'Add a button',
      scan: 'Scan sheet',
      rebuild: 'Redraw',
      deleteDeck: 'Delete deck',
      edit: 'Edit',
      itemCounter: 'An item',
      otherAttribute: 'Another attribute',
      commandButton: 'A command button',
      back: 'Back',
      addThis: 'Add',
      useThis: 'Use this',
      noAmmo: 'No ammunition',
      rename: 'Rename',
      regroup: 'Change section',
      remove: 'Remove',
      createMacro: 'Create an Action Deck Macro',
      undo: 'Undo remove',
      copyDeck: 'Copy to...',
      likeSection: 'Apply',
      shared: 'Shared decks',
      sharedCreate: 'New shared deck',
      packs: 'Packs',
      addAll: 'Add all',
      convert: 'Convert row',
      revert: 'Put row back',
      packExport: 'Write to handout',
      packLoad: 'Load from handout',
      packLoadNew: 'Load another pack',
      templates: 'Row templates',
      newRow: 'New sheet row from a master',
    },
    menu: {
      selected: 'Selected tokens',
      decks: 'Decks',
      noDecks: 'No decks yet. Select a token and use Create deck.',
      folderMissing:
        'To keep decks together, make a journal folder named {folder} and drag these decks into it: {decks}. Roll20 does not let a Mod move journal entries.',
      folderOutside:
        'Not yet in the {folder} journal folder: {decks}. Drag them in; they stay there when redrawn.',
    },
    prompts: {
      deleteDeck: 'Delete this deck and its handout?',
      no: 'No',
      yes: 'Yes',
      attrName: 'Attribute name on the sheet',
      label: 'Name to show',
      command: 'Chat text or command to send',
      group: 'Section name',
      packId: 'Pack ID as in the handout name',
      copyTo: 'Copy this deck to which character',
      sharedName: 'Name of the shared deck',
    },
    deck: {
      stale: 'no longer on the sheet',
      ungrouped: 'Buttons',
      empty: 'This deck has no buttons yet. The GM can add some with {command}.',
      footer: 'Type {command} to manage decks.',
    },
    wizard: {
      fromSheet: 'From the sheet ({pack})',
      noSections:
        'This sheet has no sections ActionDeck knows. Add counters and command buttons below.',
      checks: 'Checks and saves',
      ownCount: "This item's own count",
      counters: 'Counters',
      commands: 'Commands',
      noRows: 'The sheet has nothing in this section.',
      noItems: 'The sheet has no items to count.',
      templates: 'New on the sheet',
    },
    entry: {
      kind: 'Kind',
      kinds: {
        row: 'From the sheet',
        check: 'Check or save',
        resource: 'Counter',
        command: 'Command',
      },
      group: 'Section',
      mode: 'Rolls with',
      modeCard: 'ActionDeck card',
      modeSheet: "The sheet's own roll",
      ammo: 'Uses ammunition',
      ammoNone: 'None',
      converted: 'This row was converted',
      target: 'Ask for a target',
      targetOn: 'Yes',
      targetOff: 'No',
      likeSection: 'Use these settings for the whole section',
    },
    settings: {
      language: {
        label: 'Language',
        help: 'Language of menus and handouts.',
      },
      wizardAccess: {
        label: 'Who may change decks',
        help: 'GM only, or also players for the characters they control.',
        options: { gm: 'GM only', players: 'GM and controlling players' },
      },
      macroAccess: {
        label: 'Who may create macros',
        help: 'GM only, or also players for the characters they control.',
        options: { gm: 'GM only', players: 'GM and controlling players' },
      },
      visibility: {
        label: 'Who sees cards',
        help: "Follow the sheet's own whisper setting, show everyone, or whisper to the GM.",
        options: { sheet: 'As the sheet says', public: 'Everyone', gm: 'GM only' },
      },
      speakAs: {
        label: 'Cards are posted as',
        help: 'The character or the player who pressed the button.',
        options: { character: 'The character', player: 'The player' },
      },
      injections: {
        label: 'Template text typed into sheet fields',
        help: "Honour it as the sheet's own roll does, or strip it out of cards.",
        options: { honour: 'Honour it', strip: 'Strip it' },
      },
      pack: {
        label: 'Character sheet',
        help: 'Which pack the game uses. Detect works it out for each character.',
        auto: 'Detect',
      },
      deckSync: {
        label: 'New rows on the sheet',
        help: 'When a new attack or spell appears in a section a deck already uses: ask the GM, add a button, or do nothing.',
        options: { ask: 'Ask the GM', auto: 'Add a button', off: 'Do nothing' },
      },
      deckSharing: {
        label: 'Who sees a deck',
        help: "The character's controllers, everyone who can see the character in their journal, or all players.",
        options: {
          controllers: 'Controllers',
          journal: 'As the character journal',
          all: 'All players',
        },
      },
      outcomes: {
        label: 'Who is told how a targeted roll went',
        help: "When a button asks for a target, ActionDeck compares the roll with the target's defence. Tell the GM and the roller, tell everyone, or tell nobody. The defence is never shown.",
        options: { gm: 'GM and the roller', public: 'Everyone', off: 'Nobody' },
      },
      handoutEdit: {
        label: 'Who can edit the deck handout',
        help: 'Edits to the handout text do not change the deck and are lost at the next redraw. Best left at Nobody.',
        options: { none: 'Nobody', controllers: 'Controllers' },
      },
      deckFolder: {
        label: 'Journal folder for decks',
        help: 'The journal folder you keep decks in. ActionDeck tells the GM which decks are outside it. Leave empty for none.',
      },
      templateCharacter: {
        label: 'Character that holds master rows',
        help: 'Row templates: the name or ID of the character whose rows are the masters. Empty until you choose one.',
      },
      masterPrefix: {
        label: 'Master row names start with',
        help: 'Row templates: a row on that character is listed as a master when its name starts with this. Leave empty to list every row.',
      },
      deckName: {
        label: 'Deck handout name',
        help: 'Name of each deck handout. Must contain {character}.',
      },
    },
    help: {
      menu: 'Open the main menu.',
      help: 'Show this help.',
      settings: 'Open the settings (GM).',
      create: 'Create a deck for the selected tokens, filled from the sheet.',
      deck: "Open a character's deck menu.",
      show: "Show a deck's buttons in chat.",
      scan: 'Add a button for every strike on the sheet.',
      add: 'Add a button to a deck.',
      rebuild: 'Redraw every deck handout.',
      use: 'Run a deck button. Deck buttons and macros send this.',
      adjust: 'Change a counter.',
      macro: 'Create a macro or token action for a deck button.',
      macros: 'List the macros ActionDeck has made (GM).',
      undo: 'Put back the button most recently removed from a deck.',
      convert:
        "Rewrite a sheet row with a pack recipe, so the sheet's own roll posts the changed card (GM).",
      revert: 'Put a converted row back as it was (GM).',
      pack: 'List packs, write one to a handout, load one from a handout, or remove a loaded one (GM).',
      copy: "Copy a deck's buttons to another character, matching rows by name.",
      shared: 'Decks of command buttons that belong to no character (GM).',
      templates:
        'Row templates: list the master rows, with a Create button for the named character or the selected tokens (GM).',
      templateCreate:
        'Make a new sheet row from a master. Add --name, --a Label|answer and --p section|row for what the master asks, and --deck yes to give the row a deck button (GM).',
      templateMaster:
        'Show a master: what it copies, asks and skips. --name sets how new rows are named (ask, from <section>, or a pattern), --skip the fields left to the sheet (GM).',
      templateRows: 'List the rows made from masters (GM).',
      templateReapply: 'Push a changed master to every row made from it (GM).',
      templatePreview: 'Show what re-applying would change, without changing anything (GM).',
      templateForce: 'Re-apply to one row, overwriting fields changed by hand (GM).',
      templateAdopt:
        'Copy an existing row to the template character as a master, swapping its $n references for placeholders (GM).',
      templateDelete: 'Delete a row that was made from a master, and its deck button (GM).',
      templateCharacter:
        'Choose the character that holds the master rows; "selected" uses the selected token (GM).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Token action',
      promptButton: 'Which button',
      promptKind: 'Create as',
      none: 'ActionDeck has made no macros yet.',
    },
    shared: {
      intro:
        'A shared deck is a handout of command buttons that belongs to no character: a GM deck or a party deck.',
      empty: 'This shared deck has no buttons yet. The GM can add some with {command} shared.',
      forGm: 'Seen by: GM only',
      forAll: 'Seen by: all players',
    },
    packs: {
      intro:
        'A pack describes one character sheet. Write a pack to a handout to read or change it, then load it back.',
      replaced: 'loaded from a handout in place of the built-in one',
      loaded: 'loaded from a handout',
    },
    // Row templates. Text used inside a prompt (prompt*, yes, no) must not
    // contain a comma, a vertical bar or a closing brace.
    templates: {
      title: 'Row templates',
      masterTitle: 'Master: {name}',
      rowsTitle: 'Rows made from masters',
      createdTitle: 'Row created',
      reapplyTitle: 'Masters re-applied',
      previewTitle: 'Re-apply preview',
      adoptedTitle: 'Master created',
      holder: 'Masters are on',
      section: 'Section',
      fieldsCopied: 'Fields copied',
      rowsMade: 'Rows made',
      asks: 'What it asks',
      askList: 'Typed or chosen',
      pickList: 'Rows picked from',
      naming: 'New rows are named',
      once: 'Written once, never re-applied',
      onceUsual:
        'The usual list for this character sheet. Give this master its own list with --once.',
      onceOwn: 'This master has its own list. --once default goes back to the usual one.',
      skipped: 'Left to the sheet',
      skipUsual:
        'The usual list for this character sheet. Give this master its own list with --skip.',
      skipOwn: 'This master has its own list. --skip default goes back to the usual one.',
      unknown: 'Left as written (not a placeholder):',
      noCharacter:
        'Choose the character that holds your master rows. A master is an ordinary row on that sheet whose name starts with Master.',
      noMasters:
        '{character} has no master rows yet. Add a row on its sheet and give it a name that starts with {prefix}.',
      selectTarget:
        'Select the token of the character that should get the new row, then press Row templates again.',
      createOn: 'New row on {character}',
      noRowsToPick: 'no {section} rows',
      noRows: 'No rows have been made from masters yet.',
      more: 'And {count} more.',
      created: '<b>{name}</b> was added to {character} from {master}. Fields written: {count}.',
      deckAdded: 'It has a button on the deck of {character}.',
      deckNotAdded:
        'No deck button was added: {character} has no deck, or its pack does not know this section.',
      changed: 'Changed {count}',
      wouldChange: 'Would change {count}',
      kept: 'Changed by hand and left alone {count}',
      keptHint: 'Overwrite replaces the fields that were changed by hand.',
      upToDate: 'Already up to date.',
      notDeleted: '{name} on {character} was not deleted.',
      deleted: '{name} was deleted from {character}.',
      adopted: '<b>{name}</b> was made on {character}. Fields copied: {count}.',
      adoptSelf: 'References to the row itself swapped: {count}.',
      adoptLinked: 'References to linked rows swapped: {list}.',
      adoptLeft: 'Left as written:',
      useSelected: "Use the selected token's character",
      nameIt: 'Type a character name',
      details: 'Details',
      create: 'Create',
      menu: 'Main menu',
      back: 'Row templates',
      preview: 'Preview re-apply',
      previewAll: 'Preview re-apply all',
      reapply: 'Re-apply',
      reapplyAll: 'Re-apply to all rows',
      reapplyNow: 'Re-apply now',
      overwrite: 'Overwrite hand changes',
      delete: 'Delete',
      undo: 'Undo (delete the row)',
      another: 'Another row',
      nameAsk: 'Name: ask each time',
      nameFromPick: 'Name: from the chosen {section} row',
      promptPick: 'Which {section} row',
      promptDeck: 'Add a button to the deck',
      promptDelete: 'Delete this row from the sheet',
      promptCharacter: 'Name of the character that holds the master rows',
      yes: 'Yes',
      no: 'No',
      errors: {
        badRef: 'Name a row as Character|section|Row, by names or IDs.',
        noCharacter: 'No character found with that name or ID.',
        noRow: 'That character has no such row in that section.',
        noMaster: 'No master row found. Name it as Character|section|Row name.',
        noNameField: 'That row has no name field this Mod knows.',
        noTarget: 'Select a token that represents a character, or name one with --to.',
        noName: 'The new row needs a name. Add --name.',
        missing: 'Still needed: {missing}.',
        badPick: 'The row chosen for {picks} is not on {character}.',
        badCalc:
          'A calculation in the master could not be worked out: {problems}. A name inside a calculation must hold a plain number.',
        notTracked: 'That row was not made from a master.',
        attached: 'That row was only linked to a master, so it is not deleted.',
        masterGone: 'Its master row can no longer be found.',
        masterExists: 'The template character already has a row named {name} in that section.',
        noHolder: 'Choose the character that holds master rows first, or name one with --to.',
        noAs: 'Give the new master a name with --as.',
        badSkip: 'Give --skip a list of field names separated by commas, or default, or none.',
        reapplyWhat: 'Say what to re-apply: --master, --row or --all.',
        unknown: 'Unknown row template command. Type {command} help.',
      },
    },
    errors: {
      noEntry: 'That button is no longer on the deck.',
      noEntryHint: 'Open the deck again, or remove the macro that sent this.',
      notYours: 'You do not control {character}.',
      notAllowed: 'You may not change the deck of {character}.',
      stale: '{name} is no longer on the sheet.',
      noLayout: 'ActionDeck has no card layout for this kind of button.',
      badAdjust: 'Use +1, -1 or =3 on a counter.',
      macroNotAllowed: 'The GM has not allowed players to create macros.',
      macroFailed: 'Roll20 would not create the macro.',
      noCharacter: 'No character found.',
      noCharacterHint: 'Select a token that represents a character, or give a character name.',
      cannotAdd: 'That could not be added.',
      gmOnly: 'Only the GM can do that.',
      badSetting: 'That is not a valid setting or value.',
      unknown: 'Unknown command. Type {command} help.',
      cannotConvert: 'That row cannot be converted, or it already has been.',
      noPack: 'There is no pack with that ID.',
      badPack: 'The pack could not be loaded: {problem}.',
      badPackHint: 'The handout must be named ActionDeck Pack - <id> and hold the pack as JSON.',
    },
    messages: {
      readyHint: 'Select a token and type {command} to create its deck.',
      ammoNone: 'No {item} left.',
      ammoUsed: 'Used 1 {item}. {left} left.',
      sentToGm: 'Your roll was whispered to the GM.',
      atLimit: '{name} is already at {value}.',
      adjusted: '{name}: {value}',
      macroMade: 'Macro {name} created. Find it in the Collection tab, where you can tick In Bar.',
      actionMade: 'Token action {name} added to {character}. Select the token to see it.',
      rebuilt: 'Decks redrawn: {count}.',
      scanned: 'Buttons added: {count}.',
      added: 'Added {name}.',
      deleted: 'The deck of {character} was deleted.',
      converted: '{name} was converted. Use Put row back to undo it.',
      reverted: '{name} was put back as it was.',
      packExported: 'The pack is in the handout {name}.',
      packLoaded: 'Pack loaded: {name}.',
      rowAdded: '{name} was added to the deck of {character}.',
      rowFound: '{character} has a new row on the sheet: {name}.',
      sectionSet: 'Buttons changed: {count}.',
      copied: 'Copied {count} buttons to {character}.',
      copiedSome:
        'Copied {count} buttons to {character}. No row with the same name for: {missing}.',
      outcome: '{character} against {target}: {result}',
    },
    handout: {
      versionLabel: 'Version',
      subtitle: 'A Stream Deck for your character sheet',
      overview: {
        heading: 'Overview',
        body: 'ActionDeck gives each character a journal handout of buttons, its deck. Think of a Stream Deck: each button does a whole job with one press. A button can post an attack card built from the live sheet, fire one of the sheet’s own rolls, change a counter such as Hero Points, or send any chat command. Players who control the character see the deck in their journal.',
      },
      quickStart: {
        heading: 'Quick start',
        steps: [
          'Select a character’s token and type !actiondeck.',
          'Press Create deck. ActionDeck adds a button for every strike on the sheet.',
          'Press Open deck. Keep the handout open beside the map and press its buttons to roll.',
          'Use Add a button to add spells, alchemy items, actions, checks, counters and command buttons. Add all takes a whole section.',
          'Use Edit beside a button to rename it, move it, or choose the ammunition it uses.',
        ],
      },
      buttons: {
        heading: 'Kinds of button',
        points: [
          'From the sheet: an attack, spell, bomb, elixir, poison, action or other row on the sheet. It posts a card built by ActionDeck, or fires the sheet’s own roll, as chosen under Edit.',
          'Check or save: a skill, save, ability or Perception roll.',
          'Counter: a number on the sheet with - and + buttons, such as Hero Points or arrows.',
          'Command: any chat text, macro or Mod command.',
          'A button can use one piece of ammunition on every press, or count down its own item, as a bomb does.',
          'Removed a button by mistake? Use Undo remove on the deck menu.',
          'An attack button can ask for a target. ActionDeck then says whether it was a hit or a miss, without showing the target\u2019s defence.',
          'Copy to... copies a deck to another character, matching attacks and spells by name.',
          'Shared decks hold command buttons for the GM or the whole party.',
        ],
      },
      macros: {
        heading: 'Macros',
        points: [
          'Press Create an Action Deck Macro at the foot of a deck and pick a button from the list.',
          'Choose Macro for your macro bar, or Token action to see it when the token is selected.',
          'The macro runs the deck button, so it keeps working when the button is renamed or moved.',
        ],
      },
      packs: {
        heading: 'Packs and other sheets',
        points: [
          'Everything ActionDeck knows about a character sheet is in a pack: its sections, its roll buttons and its counters.',
          'Type !actiondeck pack list (GM). Write to handout puts a pack into a handout named ActionDeck Pack - <id> as JSON.',
          'Change the JSON, or write a new pack for another sheet, then press Load from handout.',
          'A loaded pack with the same ID as a built-in pack replaces it until you remove it.',
        ],
      },
      sharing: {
        heading: 'Who sees and changes a deck',
        points: [
          'A deck handout is shared with the players who control the character. The GM can widen this in the settings.',
          'Only the wizard changes a deck. The handout is redrawn from it, so typing in the handout changes nothing.',
          'A player can only press buttons, change counters and make macros for characters they control.',
          'Roll20 does not let a Mod put handouts into journal folders. Make a folder, drag the decks in once, and they stay there. The main menu tells the GM which decks are outside it.',
        ],
      },
      convert: {
        heading: 'Converting sheet rows',
        points: [
          "A pack can hold recipes that rewrite a row's fields, so the sheet's own roll button posts a changed card.",
          'Open a button with Edit and press Convert row (GM). Put row back restores the fields exactly.',
          'ActionDeck cards do not need this. It is for people who also roll from the sheet.',
        ],
      },
      templates: {
        heading: 'Row templates',
        points: [
          'A row template makes a new row on a character sheet from a master row, with every field filled in. Build a strike, a bomb attack or a spell once, then make it on any character with one button.',
          'A master is an ordinary row, typed into the sheet of a character you keep for the purpose, in any repeating section. Give it a name that starts with Master.',
          'Type !actiondeck templates (GM), choose that character once, select the token that should get the row and press Create. A deck menu has the same button: New sheet row from a master.',
          'Fields are copied by the Mod and never pass through chat, so Roll20 codes in them arrive unchanged: template text such as }} {{info10_name=Traits}}, attribute calls, inline rolls and the > sign.',
          'Each field is written so that the sheet\u2019s own calculations run. A pack says which fields are left for the sheet to fill in. The Pathfinder Second Edition sheet does not recalculate a row a Mod has written, so on that sheet every field of the master is copied, roll formulas included.',
          'A master can ask for values, and for a row to pair with, such as the bomb a bomb attack reads from. You are prompted once for each. Details on a master shows what it asks and lets you name new rows after the chosen row.',
          'The new row can be given a deck button straight away.',
          'Each row remembers its master and your answers. Change the master, then use Re-apply to push the change to every row made from it. A field you have since changed by hand is left alone unless you choose to overwrite it.',
          'template adopt copies a row you already have to the template character as a master, swapping its references by position ($0, $1 ...) for placeholders.',
          'A master can work out a number the sheet would normally calculate, such as an attack total, with a calculation: %%calc:@{weapon_ability}+@{weapon_proficiency}%%. Inside it @{name} is a field of the new row itself or, failing that, an attribute of the character. It can use + - * / and brackets, comparisons, and floor, ceil, round, abs, min and max.',
          'A master can list fields that are written when a row is made and never by a re-apply (--once), so the sheet\u2019s own sums are safe once the row exists.',
          'The format is shared with the RowForge Mod, so masters and the rows made from them work in both.',
        ],
        colPlaceholder: 'In a master',
        colMeaning: 'Becomes',
        placeholders: [
          ['%%row%%', "The new row's ID."],
          ['%%name%%', "The new row's name."],
          ['%%character%%', "The character's name."],
          ['%%characterid%%', "The character's ID."],
          ['%%ask:Label%%', 'A value you type. Asked once per label.'],
          ['%%ask:Label|a|b|c%%', 'A value you choose from a list.'],
          [
            '%%pick:section%%',
            "The ID of a row you choose from that section of the character's sheet.",
          ],
          ['%%pick:section|field%%', 'The value of a field in that chosen row.'],
          ['%%attr:name%%', 'The value of that attribute of the character when the row is made.'],
          ['%%calc:@{level}+2%%', 'The answer to a sum, worked out when the row is made.'],
        ],
      },
      commands: {
        heading: 'Commands',
        intro: 'Everything can be done from the menu. The commands are for macros.',
        colCommand: 'Command',
        colDesc: 'What it does',
      },
      settings: {
        heading: 'Settings',
        intro: 'Only the GM can change settings.',
        colKey: 'Setting',
        colDesc: 'What it does',
      },
      languages: {
        heading: 'Languages',
        body: 'ActionDeck speaks these languages. The GM picks one in the settings. Button and section names that come from a pack stay in English.',
        colLanguage: 'Language',
        colNative: 'Own name',
        colCode: 'Code',
      },
      credits: {
        heading: 'Credits',
        maintainer: 'Written by',
      },
    },
  };

  // Finnish (Suomi).
  var localeFi = {
    titles: {
      ready: 'ActionDeck on valmis',
      deck: 'Pakka: {character}',
      add: 'Lisää hahmolle {character}',
      ammo: 'Mitkä ammukset?',
      items: 'Mikä esine lasketaan?',
      settings: 'ActionDeckin asetukset',
      help: 'ActionDeckin ohje',
      macros: 'ActionDeckin makrot',
      packs: 'ActionDeckin paketit',
    },
    buttons: {
      manage: 'Hallitse',
      createDeck: 'Luo pakka',
      help: 'Ohje',
      settings: 'Asetukset',
      rebuildAll: 'Piirrä kaikki pakat uudelleen',
      macros: 'Makrot',
      open: 'Avaa pakka',
      showInChat: 'Näytä chatissa',
      add: 'Lisää painike',
      scan: 'Lue lomake',
      rebuild: 'Piirrä uudelleen',
      deleteDeck: 'Poista pakka',
      edit: 'Muokkaa',
      itemCounter: 'Esine',
      otherAttribute: 'Muu attribuutti',
      commandButton: 'Komentopainike',
      back: 'Takaisin',
      addThis: 'Lisää',
      useThis: 'Käytä tätä',
      noAmmo: 'Ei ammuksia',
      rename: 'Nimeä uudelleen',
      regroup: 'Vaihda osio',
      remove: 'Poista',
      createMacro: 'Luo Action Deck -makro',
      undo: 'Kumoa poisto',
      packs: 'Paketit',
      addAll: 'Lisää kaikki',
      convert: 'Muunna rivi',
      revert: 'Palauta rivi',
      packExport: 'Kirjoita monisteeseen',
      packLoad: 'Lataa monisteesta',
      packLoadNew: 'Lataa toinen paketti',
    },
    menu: {
      selected: 'Valitut tokenit',
      decks: 'Pakat',
      noDecks: 'Pakkoja ei vielä ole. Valitse tokeni ja käytä Luo pakka -painiketta.',
      folderMissing:
        'Jos haluat pitää pakat yhdessä, tee päiväkirjaan kansio nimeltä {folder} ja vedä siihen nämä pakat: {decks}. Roll20 ei anna Modin siirtää päiväkirjan kohteita.',
      folderOutside:
        'Ei vielä päiväkirjan kansiossa {folder}: {decks}. Vedä ne sinne; ne pysyvät siellä, kun ne piirretään uudelleen.',
    },
    prompts: {
      deleteDeck: 'Poistetaanko tämä pakka ja sen moniste?',
      no: 'Ei',
      yes: 'Kyllä',
      attrName: 'Attribuutin nimi lomakkeella',
      label: 'Näytettävä nimi',
      command: 'Lähetettävä chat-teksti tai komento',
      group: 'Osion nimi',
      packId: 'Paketin tunnus kuten monisteen nimessä',
    },
    deck: {
      stale: 'ei enää lomakkeella',
      ungrouped: 'Painikkeet',
      empty: 'Tässä pakassa ei ole vielä painikkeita. PJ voi lisätä niitä komennolla {command}.',
      footer: 'Hallitse pakkoja kirjoittamalla {command}.',
    },
    wizard: {
      fromSheet: 'Lomakkeelta ({pack})',
      noSections:
        'Tällä lomakkeella ei ole osioita, jotka ActionDeck tuntee. Lisää laskureita ja komentopainikkeita alta.',
      checks: 'Tarkistukset ja pelastusheitot',
      ownCount: 'Tämän esineen oma määrä',
      counters: 'Laskurit',
      commands: 'Komennot',
      noRows: 'Lomakkeella ei ole mitään tässä osiossa.',
      noItems: 'Lomakkeella ei ole laskettavia esineitä.',
    },
    entry: {
      kind: 'Laji',
      kinds: {
        row: 'Lomakkeelta',
        check: 'Tarkistus tai pelastusheitto',
        resource: 'Laskuri',
        command: 'Komento',
      },
      group: 'Osio',
      mode: 'Heittotapa',
      modeCard: 'ActionDeck-kortti',
      modeSheet: 'Lomakkeen oma heitto',
      ammo: 'Käyttää ammuksia',
      ammoNone: 'Ei mitään',
      converted: 'Tämä rivi on muunnettu',
    },
    settings: {
      language: {
        label: 'Kieli',
        help: 'Valikoiden ja monisteiden kieli.',
      },
      wizardAccess: {
        label: 'Kuka saa muuttaa pakkoja',
        help: 'Vain PJ tai myös pelaajat niiden hahmojen osalta, joita he ohjaavat.',
        options: { gm: 'Vain PJ', players: 'PJ ja hahmoa ohjaavat pelaajat' },
      },
      macroAccess: {
        label: 'Kuka saa luoda makroja',
        help: 'Vain PJ tai myös pelaajat niiden hahmojen osalta, joita he ohjaavat.',
        options: { gm: 'Vain PJ', players: 'PJ ja hahmoa ohjaavat pelaajat' },
      },
      visibility: {
        label: 'Kuka näkee kortit',
        help: 'Noudata lomakkeen omaa kuiskausasetusta, näytä kaikille tai kuiskaa PJ:lle.',
        options: { sheet: 'Lomakkeen mukaan', public: 'Kaikki', gm: 'Vain PJ' },
      },
      speakAs: {
        label: 'Kortit lähetetään nimellä',
        help: 'Hahmo tai pelaaja, joka painoi painiketta.',
        options: { character: 'Hahmo', player: 'Pelaaja' },
      },
      injections: {
        label: 'Lomakkeen kenttiin kirjoitettu malliteksti',
        help: 'Noudata sitä kuten lomakkeen oma heitto tekee tai poista se korteista.',
        options: { honour: 'Noudata sitä', strip: 'Poista se' },
      },
      pack: {
        label: 'Hahmolomake',
        help: 'Mitä pakettia peli käyttää. Tunnista selvittää sen jokaiselle hahmolle.',
        auto: 'Tunnista',
      },
      deckSync: {
        label: 'Uudet rivit lomakkeella',
        help: 'Kun uusi hyökkäys tai loitsu ilmestyy osioon, jota pakka jo käyttää: kysy PJ:ltä, lisää painike tai älä tee mitään.',
        options: { ask: 'Kysy PJ:ltä', auto: 'Lisää painike', off: 'Älä tee mitään' },
      },
      deckSharing: {
        label: 'Kuka näkee pakan',
        help: 'Hahmoa ohjaavat pelaajat, kaikki, jotka näkevät hahmon päiväkirjassaan, tai kaikki pelaajat.',
        options: {
          controllers: 'Hahmoa ohjaavat pelaajat',
          journal: 'Kuten hahmo päiväkirjassa',
          all: 'Kaikki pelaajat',
        },
      },
      handoutEdit: {
        label: 'Kuka voi muokata pakan monistetta',
        help: 'Monisteen tekstin muokkaukset eivät muuta pakkaa ja katoavat seuraavassa uudelleenpiirrossa. Paras jättää arvoon Ei kukaan.',
        options: { none: 'Ei kukaan', controllers: 'Hahmoa ohjaavat pelaajat' },
      },
      deckFolder: {
        label: 'Päiväkirjan kansio pakoille',
        help: 'Päiväkirjan kansio, jossa pidät pakkoja. ActionDeck kertoo PJ:lle, mitkä pakat ovat sen ulkopuolella. Jätä tyhjäksi, jos kansiota ei ole.',
      },
      deckName: {
        label: 'Pakan monisteen nimi',
        help: 'Jokaisen pakan monisteen nimi. Nimessä on oltava {character}.',
      },
    },
    help: {
      menu: 'Avaa päävalikko.',
      help: 'Näytä tämä ohje.',
      settings: 'Avaa asetukset (PJ).',
      create: 'Luo valituille tokeneille pakka, joka täytetään lomakkeelta.',
      deck: 'Avaa hahmon pakkavalikko.',
      show: 'Näytä pakan painikkeet chatissa.',
      scan: 'Lisää painike jokaiselle lomakkeen iskulle.',
      add: 'Lisää pakkaan painike.',
      rebuild: 'Piirrä jokaisen pakan moniste uudelleen.',
      use: 'Suorita pakan painike. Pakan painikkeet ja makrot lähettävät tämän.',
      adjust: 'Muuta laskuria.',
      macro: 'Luo makro tai tokenitoiminto pakan painikkeelle.',
      macros: 'Luettele ActionDeckin tekemät makrot (PJ).',
      undo: 'Palauta pakasta viimeksi poistettu painike.',
      convert:
        'Kirjoita lomakkeen rivi uudelleen paketin reseptillä, jolloin lomakkeen oma heitto lähettää muutetun kortin (PJ).',
      revert: 'Palauta muunnettu rivi ennalleen (PJ).',
      pack: 'Luettele paketit, kirjoita paketti monisteeseen, lataa paketti monisteesta tai poista ladattu paketti (PJ).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Tokenitoiminto',
      promptButton: 'Mikä painike',
      promptKind: 'Luo muodossa',
      none: 'ActionDeck ei ole vielä tehnyt makroja.',
    },
    packs: {
      intro:
        'Paketti kuvaa yhden hahmolomakkeen. Kirjoita paketti monisteeseen, jos haluat lukea tai muuttaa sitä, ja lataa se sitten takaisin.',
      replaced: 'ladattu monisteesta sisäänrakennetun tilalle',
      loaded: 'ladattu monisteesta',
    },
    errors: {
      noEntry: 'Tuota painiketta ei enää ole pakassa.',
      noEntryHint: 'Avaa pakka uudelleen tai poista makro, joka lähetti tämän.',
      notYours: 'Et ohjaa hahmoa {character}.',
      notAllowed: 'Et saa muuttaa hahmon {character} pakkaa.',
      stale: '{name} ei ole enää lomakkeella.',
      noLayout: 'ActionDeckillä ei ole korttipohjaa tämänlajiselle painikkeelle.',
      badAdjust: 'Käytä laskuriin arvoa +1, -1 tai =3.',
      macroNotAllowed: 'PJ ei ole antanut pelaajille lupaa luoda makroja.',
      macroFailed: 'Roll20 ei suostunut luomaan makroa.',
      noCharacter: 'Hahmoa ei löytynyt.',
      noCharacterHint: 'Valitse tokeni, joka edustaa hahmoa, tai anna hahmon nimi.',
      cannotAdd: 'Sitä ei voitu lisätä.',
      gmOnly: 'Vain PJ voi tehdä sen.',
      badSetting: 'Se ei ole kelvollinen asetus tai arvo.',
      unknown: 'Tuntematon komento. Kirjoita {command} help.',
      cannotConvert: 'Tuota riviä ei voi muuntaa, tai se on jo muunnettu.',
      noPack: 'Tuolla tunnuksella ei ole pakettia.',
      badPack: 'Pakettia ei voitu ladata: {problem}.',
      badPackHint:
        'Monisteen nimen on oltava ActionDeck Pack - <id>, ja sen on sisällettävä paketti JSON-muodossa.',
    },
    messages: {
      readyHint: 'Valitse tokeni ja luo sen pakka kirjoittamalla {command}.',
      ammoNone: '{item}: ei yhtään jäljellä.',
      ammoUsed: '{item}: käytetty 1. Jäljellä {left}.',
      sentToGm: 'Heittosi kuiskattiin PJ:lle.',
      atLimit: '{name} on jo arvossa {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Makro {name} luotu. Löydät sen Kokoelma-välilehdeltä, jossa voit valita kohdan Palkissa.',
      actionMade:
        'Tokenitoiminto {name} lisätty hahmolle {character}. Näet sen, kun valitset tokenin.',
      rebuilt: 'Pakkoja piirretty uudelleen: {count}.',
      scanned: 'Painikkeita lisätty: {count}.',
      added: 'Lisätty: {name}.',
      deleted: 'Hahmon {character} pakka poistettiin.',
      converted: '{name} muunnettiin. Voit kumota sen painikkeella Palauta rivi.',
      reverted: '{name} palautettiin ennalleen.',
      packExported: 'Paketti on monisteessa {name}.',
      packLoaded: 'Paketti ladattu: {name}.',
      rowAdded: '{name} lisättiin hahmon {character} pakkaan.',
      rowFound: 'Hahmolla {character} on lomakkeella uusi rivi: {name}.',
    },
    handout: {
      versionLabel: 'Versio',
      subtitle: 'Stream Deck hahmolomakkeellesi',
      overview: {
        heading: 'Yleiskuva',
        body: 'ActionDeck antaa jokaiselle hahmolle päiväkirjaan monisteen täynnä painikkeita: hahmon pakan. Ajattele Stream Deckiä: jokainen painike hoitaa kokonaisen tehtävän yhdellä painalluksella. Painike voi lähettää hyökkäyskortin, joka rakennetaan lomakkeen ajantasaisista tiedoista, laukaista jonkin lomakkeen omista heitoista, muuttaa laskuria, kuten sankaripisteitä, tai lähettää minkä tahansa chat-komennon. Hahmoa ohjaavat pelaajat näkevät pakan päiväkirjassaan.',
      },
      quickStart: {
        heading: 'Pika-aloitus',
        steps: [
          'Valitse hahmon tokeni ja kirjoita !actiondeck.',
          'Paina Luo pakka. ActionDeck lisää painikkeen jokaiselle lomakkeen iskulle.',
          'Paina Avaa pakka. Pidä moniste auki kartan vieressä ja heitä painamalla sen painikkeita.',
          'Lisää painike -toiminnolla lisäät loitsuja, alkemiaesineitä, toimintoja, tarkistuksia, laskureita ja komentopainikkeita. Lisää kaikki ottaa koko osion.',
          'Painikkeen vieressä olevalla Muokkaa-painikkeella voit nimetä sen uudelleen, siirtää sitä tai valita ammukset, joita se käyttää.',
        ],
      },
      buttons: {
        heading: 'Painikkeiden lajit',
        points: [
          'Lomakkeelta: hyökkäys, loitsu, pommi, eliksiiri, myrkky, toiminto tai muu lomakkeen rivi. Se lähettää ActionDeckin rakentaman kortin tai laukaisee lomakkeen oman heiton sen mukaan, mitä Muokkaa-kohdassa on valittu.',
          'Tarkistus tai pelastusheitto: taidon, pelastuksen, ominaisuuden tai Havainnoinnin heitto.',
          'Laskuri: lomakkeella oleva luku, jolla on painikkeet - ja +, esimerkiksi sankaripisteet tai nuolet.',
          'Komento: mikä tahansa chat-teksti, makro tai Mod-komento.',
          'Painike voi käyttää yhden ammuksen joka painalluksella tai vähentää omaa esinettään, kuten pommi tekee.',
          'Poistitko painikkeen vahingossa? Käytä pakkavalikon Kumoa poisto -painiketta.',
        ],
      },
      macros: {
        heading: 'Makrot',
        points: [
          'Paina pakan alaosassa Luo Action Deck -makro ja valitse painike luettelosta.',
          'Valitse Makro, jos haluat sen makropalkkiisi, tai Tokenitoiminto, jos haluat nähdä sen, kun tokeni on valittuna.',
          'Makro suorittaa pakan painikkeen, joten se toimii edelleen, kun painike nimetään uudelleen tai siirretään.',
        ],
      },
      packs: {
        heading: 'Paketit ja muut lomakkeet',
        points: [
          'Kaikki, mitä ActionDeck tietää hahmolomakkeesta, on paketissa: sen osiot, heittopainikkeet ja laskurit.',
          'Kirjoita !actiondeck pack list (PJ). Kirjoita monisteeseen tallentaa paketin JSON-muodossa monisteeseen nimeltä ActionDeck Pack - <id>.',
          'Muuta JSON-tekstiä tai kirjoita uusi paketti toiselle lomakkeelle ja paina sitten Lataa monisteesta.',
          'Ladattu paketti, jolla on sama tunnus kuin sisäänrakennetulla paketilla, korvaa sen, kunnes poistat sen.',
        ],
      },
      sharing: {
        heading: 'Kuka näkee pakan ja muuttaa sitä',
        points: [
          'Pakan moniste jaetaan hahmoa ohjaaville pelaajille. PJ voi laajentaa tätä asetuksissa.',
          'Pakkaa muutetaan vain ohjatulla toiminnolla. Moniste piirretään sen pohjalta uudelleen, joten monisteeseen kirjoittaminen ei muuta mitään.',
          'Pelaaja voi painaa painikkeita, muuttaa laskureita ja tehdä makroja vain ohjaamilleen hahmoille.',
          'Roll20 ei anna Modin siirtää monisteita päiväkirjan kansioihin. Tee kansio ja vedä pakat siihen kerran, niin ne pysyvät siellä. Päävalikko kertoo PJ:lle, mitkä pakat ovat sen ulkopuolella.',
        ],
      },
      convert: {
        heading: 'Lomakkeen rivien muuntaminen',
        points: [
          'Paketissa voi olla reseptejä, jotka kirjoittavat rivin kentät uudelleen, jolloin lomakkeen oma heittopainike lähettää muutetun kortin.',
          'Avaa painike Muokkaa-painikkeella ja paina Muunna rivi (PJ). Palauta rivi palauttaa kentät täsmälleen ennalleen.',
          'ActionDeck-kortit eivät tarvitse tätä. Se on niille, jotka heittävät myös lomakkeelta.',
        ],
      },
      commands: {
        heading: 'Komennot',
        intro: 'Kaiken voi tehdä valikosta. Komennot on tarkoitettu makroihin.',
        colCommand: 'Komento',
        colDesc: 'Mitä se tekee',
      },
      settings: {
        heading: 'Asetukset',
        intro: 'Vain PJ voi muuttaa asetuksia.',
        colKey: 'Asetus',
        colDesc: 'Mitä se tekee',
      },
      languages: {
        heading: 'Kielet',
        body: 'ActionDeck puhuu näitä kieliä. PJ valitsee kielen asetuksista. Paketista tulevat painikkeiden ja osioiden nimet pysyvät englanninkielisinä.',
        colLanguage: 'Kieli',
        colNative: 'Oma nimi',
        colCode: 'Koodi',
      },
      credits: {
        heading: 'Tekijät',
        maintainer: 'Kirjoittanut',
      },
    },
  };

  // Français (French).
  var localeFr = {
    titles: {
      ready: 'ActionDeck est prêt',
      deck: 'Panneau : {character}',
      add: 'Ajouter à {character}',
      ammo: 'Quelles munitions ?',
      items: 'Quel objet compter ?',
      settings: "Paramètres d'ActionDeck",
      help: "Aide d'ActionDeck",
      macros: "Macros d'ActionDeck",
      packs: "Packs d'ActionDeck",
    },
    buttons: {
      manage: 'Gérer',
      createDeck: 'Créer un panneau',
      help: 'Aide',
      settings: 'Paramètres',
      rebuildAll: 'Tout redessiner',
      macros: 'Macros',
      open: 'Ouvrir le panneau',
      showInChat: 'Afficher dans le chat',
      add: 'Ajouter un bouton',
      scan: 'Analyser la fiche',
      rebuild: 'Redessiner',
      deleteDeck: 'Supprimer le panneau',
      edit: 'Modifier',
      itemCounter: 'Un objet',
      otherAttribute: 'Un autre attribut',
      commandButton: 'Un bouton de commande',
      back: 'Retour',
      addThis: 'Ajouter',
      useThis: 'Utiliser',
      noAmmo: 'Aucune munition',
      rename: 'Renommer',
      regroup: 'Changer de section',
      remove: 'Retirer',
      createMacro: 'Créer une macro Action Deck',
      undo: 'Annuler le retrait',
      packs: 'Packs',
      addAll: 'Tout ajouter',
      convert: 'Convertir la ligne',
      revert: 'Rétablir la ligne',
      packExport: 'Écrire dans une aide de jeu',
      packLoad: 'Charger une aide de jeu',
      packLoadNew: 'Charger un autre pack',
    },
    menu: {
      selected: 'Jetons sélectionnés',
      decks: 'Panneaux',
      noDecks: "Aucun panneau pour l'instant. Sélectionnez un jeton et utilisez Créer un panneau.",
      folderMissing:
        'Pour regrouper les panneaux, créez dans le journal un dossier nommé {folder} et faites-y glisser ces panneaux : {decks}. Roll20 ne permet pas à un Mod de déplacer les entrées du journal.',
      folderOutside:
        'Pas encore dans le dossier {folder} du journal : {decks}. Faites-les glisser dedans ; ils y restent quand ils sont redessinés.',
    },
    prompts: {
      deleteDeck: 'Supprimer ce panneau et son aide de jeu ?',
      no: 'Non',
      yes: 'Oui',
      attrName: "Nom de l'attribut sur la fiche",
      label: 'Nom à afficher',
      command: 'Texte ou commande à envoyer dans le chat',
      group: 'Nom de la section',
      packId: "ID du pack tel qu'il figure dans le nom de l'aide de jeu",
    },
    deck: {
      stale: "n'est plus sur la fiche",
      ungrouped: 'Boutons',
      empty: "Ce panneau n'a pas encore de bouton. Le MJ peut en ajouter avec {command}.",
      footer: 'Tapez {command} pour gérer les panneaux.',
    },
    wizard: {
      fromSheet: 'Depuis la fiche ({pack})',
      noSections:
        "Cette fiche n'a aucune section connue d'ActionDeck. Ajoutez des compteurs et des boutons de commande ci-dessous.",
      checks: 'Tests et jets de sauvegarde',
      ownCount: 'La quantité de cet objet',
      counters: 'Compteurs',
      commands: 'Commandes',
      noRows: "La fiche n'a rien dans cette section.",
      noItems: "La fiche n'a aucun objet à compter.",
    },
    entry: {
      kind: 'Type',
      kinds: {
        row: 'Depuis la fiche',
        check: 'Test ou jet de sauvegarde',
        resource: 'Compteur',
        command: 'Commande',
      },
      group: 'Section',
      mode: 'Lance avec',
      modeCard: 'Carte ActionDeck',
      modeSheet: 'Le jet de la fiche',
      ammo: 'Utilise des munitions',
      ammoNone: 'Aucune',
      converted: 'Cette ligne a été convertie',
    },
    settings: {
      language: {
        label: 'Langue',
        help: 'Langue des menus et des aides de jeu.',
      },
      wizardAccess: {
        label: 'Qui peut modifier les panneaux',
        help: "Le MJ seulement, ou aussi les joueurs pour les personnages qu'ils contrôlent.",
        options: { gm: 'MJ seulement', players: 'MJ et joueurs qui contrôlent' },
      },
      macroAccess: {
        label: 'Qui peut créer des macros',
        help: "Le MJ seulement, ou aussi les joueurs pour les personnages qu'ils contrôlent.",
        options: { gm: 'MJ seulement', players: 'MJ et joueurs qui contrôlent' },
      },
      visibility: {
        label: 'Qui voit les cartes',
        help: 'Suivre le réglage de murmure de la fiche, montrer à tout le monde, ou murmurer au MJ.',
        options: { sheet: 'Comme la fiche', public: 'Tout le monde', gm: 'MJ seulement' },
      },
      speakAs: {
        label: 'Les cartes sont publiées en tant que',
        help: 'Le personnage ou le joueur qui a appuyé sur le bouton.',
        options: { character: 'Le personnage', player: 'Le joueur' },
      },
      injections: {
        label: 'Texte de modèle saisi dans les champs de la fiche',
        help: 'Le respecter comme le fait le jet de la fiche, ou le retirer des cartes.',
        options: { honour: 'Le respecter', strip: 'Le retirer' },
      },
      pack: {
        label: 'Fiche de personnage',
        help: 'Le pack utilisé par la partie. Détecter le détermine pour chaque personnage.',
        auto: 'Détecter',
      },
      deckSync: {
        label: 'Nouvelles lignes sur la fiche',
        help: 'Quand une nouvelle attaque ou un nouveau sort apparaît dans une section déjà utilisée par un panneau : demander au MJ, ajouter un bouton, ou ne rien faire.',
        options: { ask: 'Demander au MJ', auto: 'Ajouter un bouton', off: 'Ne rien faire' },
      },
      deckSharing: {
        label: 'Qui voit un panneau',
        help: 'Ceux qui contrôlent le personnage, tous ceux qui voient le personnage dans leur journal, ou tous les joueurs.',
        options: {
          controllers: 'Ceux qui le contrôlent',
          journal: 'Comme le personnage dans le journal',
          all: 'Tous les joueurs',
        },
      },
      handoutEdit: {
        label: "Qui peut modifier l'aide de jeu du panneau",
        help: "Les modifications du texte de l'aide de jeu ne changent pas le panneau et sont perdues quand il est redessiné. Mieux vaut laisser Personne.",
        options: { none: 'Personne', controllers: 'Ceux qui le contrôlent' },
      },
      deckFolder: {
        label: 'Dossier du journal pour les panneaux',
        help: 'Le dossier du journal où vous rangez les panneaux. ActionDeck indique au MJ quels panneaux sont en dehors. Laissez vide pour aucun.',
      },
      deckName: {
        label: "Nom de l'aide de jeu du panneau",
        help: 'Nom de chaque aide de jeu de panneau. Doit contenir {character}.',
      },
    },
    help: {
      menu: 'Ouvrir le menu principal.',
      help: 'Afficher cette aide.',
      settings: 'Ouvrir les paramètres (MJ).',
      create: 'Créer un panneau pour les jetons sélectionnés, rempli depuis la fiche.',
      deck: "Ouvrir le menu du panneau d'un personnage.",
      show: "Afficher les boutons d'un panneau dans le chat.",
      scan: 'Ajouter un bouton pour chaque Frappe de la fiche.',
      add: 'Ajouter un bouton à un panneau.',
      rebuild: 'Redessiner toutes les aides de jeu des panneaux.',
      use: "Exécuter un bouton de panneau. C'est ce qu'envoient les boutons et les macros.",
      adjust: 'Modifier un compteur.',
      macro: 'Créer une macro ou une action de jeton pour un bouton de panneau.',
      macros: 'Lister les macros créées par ActionDeck (MJ).',
      undo: "Remettre le dernier bouton retiré d'un panneau.",
      convert:
        'Réécrire une ligne de la fiche avec une recette de pack, pour que le jet de la fiche publie la carte modifiée (MJ).',
      revert: "Rétablir une ligne convertie telle qu'elle était (MJ).",
      pack: 'Lister les packs, en écrire un dans une aide de jeu, en charger un depuis une aide de jeu, ou retirer un pack chargé (MJ).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Action de jeton',
      promptButton: 'Quel bouton',
      promptKind: 'Créer comme',
      none: "ActionDeck n'a encore créé aucune macro.",
    },
    packs: {
      intro:
        'Un pack décrit une fiche de personnage. Écrivez un pack dans une aide de jeu pour le lire ou le modifier, puis rechargez-le.',
      replaced: 'chargé depuis une aide de jeu à la place du pack intégré',
      loaded: 'chargé depuis une aide de jeu',
    },
    errors: {
      noEntry: "Ce bouton n'est plus sur le panneau.",
      noEntryHint: 'Rouvrez le panneau, ou supprimez la macro qui a envoyé ceci.',
      notYours: 'Vous ne contrôlez pas {character}.',
      notAllowed: "Vous n'avez pas le droit de modifier le panneau de {character}.",
      stale: "{name} n'est plus sur la fiche.",
      noLayout: "ActionDeck n'a pas de modèle de carte pour ce type de bouton.",
      badAdjust: 'Sur un compteur, utilisez : +1, -1 ou =3.',
      macroNotAllowed: "Le MJ n'a pas autorisé les joueurs à créer des macros.",
      macroFailed: "Roll20 n'a pas voulu créer la macro.",
      noCharacter: 'Aucun personnage trouvé.',
      noCharacterHint:
        'Sélectionnez un jeton qui représente un personnage, ou donnez un nom de personnage.',
      cannotAdd: "Cela n'a pas pu être ajouté.",
      gmOnly: 'Seul le MJ peut faire cela.',
      badSetting: "Ce n'est pas un paramètre ou une valeur valide.",
      unknown: 'Commande inconnue. Tapez {command} help.',
      cannotConvert: "Cette ligne ne peut pas être convertie, ou elle l'a déjà été.",
      noPack: "Il n'y a aucun pack avec cet ID.",
      badPack: "Le pack n'a pas pu être chargé : {problem}.",
      badPackHint:
        "L'aide de jeu doit être nommée ActionDeck Pack - <id> et contenir le pack en JSON.",
    },
    messages: {
      readyHint: 'Sélectionnez un jeton et tapez {command} pour créer son panneau.',
      ammoNone: 'Il ne reste plus de {item}.',
      ammoUsed: '1 {item} utilisé. Il en reste {left}.',
      sentToGm: 'Votre jet a été murmuré au MJ.',
      atLimit: '{name} est déjà à {value}.',
      adjusted: '{name} : {value}',
      macroMade:
        "Macro {name} créée. Vous la trouverez dans l'onglet Collection, où vous pouvez cocher Dans la barre.",
      actionMade:
        'Action de jeton {name} ajoutée à {character}. Sélectionnez le jeton pour la voir.',
      rebuilt: 'Panneaux redessinés : {count}.',
      scanned: 'Boutons ajoutés : {count}.',
      added: 'Ajout effectué : {name}.',
      deleted: 'Le panneau de {character} a été supprimé.',
      converted: 'Ligne convertie : {name}. Utilisez Rétablir la ligne pour annuler.',
      reverted: 'Ligne rétablie telle quelle : {name}.',
      packExported: "Le pack est dans l'aide de jeu {name}.",
      packLoaded: 'Pack chargé : {name}.',
      rowAdded: 'Ajout au panneau de {character} : {name}.',
      rowFound: '{character} a une nouvelle ligne sur la fiche : {name}.',
    },
    handout: {
      versionLabel: 'Version',
      subtitle: 'Un Stream Deck pour votre fiche de personnage',
      overview: {
        heading: "Vue d'ensemble",
        body: "ActionDeck donne à chaque personnage une aide de jeu remplie de boutons dans le journal : son panneau. Pensez à un Stream Deck : chaque bouton fait tout un travail en un seul appui. Un bouton peut publier une carte d'attaque construite à partir de la fiche actuelle, lancer un des jets de la fiche, modifier un compteur comme les points d'héroïsme, ou envoyer n'importe quelle commande de chat. Les joueurs qui contrôlent le personnage voient le panneau dans leur journal.",
      },
      quickStart: {
        heading: 'Démarrage rapide',
        steps: [
          "Sélectionnez le jeton d'un personnage et tapez !actiondeck.",
          'Appuyez sur Créer un panneau. ActionDeck ajoute un bouton pour chaque Frappe de la fiche.',
          "Appuyez sur Ouvrir le panneau. Gardez l'aide de jeu ouverte à côté de la carte et appuyez sur ses boutons pour lancer les dés.",
          'Utilisez Ajouter un bouton pour ajouter des sorts, des objets alchimiques, des actions, des tests, des compteurs et des boutons de commande. Tout ajouter prend une section entière.',
          "Utilisez Modifier à côté d'un bouton pour le renommer, le déplacer, ou choisir les munitions qu'il utilise.",
        ],
      },
      buttons: {
        heading: 'Types de bouton',
        points: [
          'Depuis la fiche : une attaque, un sort, une bombe, un élixir, un poison, une action ou une autre ligne de la fiche. Il publie une carte construite par ActionDeck, ou lance le jet de la fiche, selon le choix fait sous Modifier.',
          'Test ou jet de sauvegarde : un jet de compétence, de sauvegarde, de caractéristique ou de Perception.',
          "Compteur : un nombre de la fiche avec des boutons - et +, comme les points d'héroïsme ou les flèches.",
          "Commande : n'importe quel texte de chat, macro ou commande de Mod.",
          'Un bouton peut utiliser une munition à chaque appui, ou décompter son propre objet, comme le fait une bombe.',
          'Un bouton retiré par erreur ? Utilisez Annuler le retrait dans le menu du panneau.',
        ],
      },
      macros: {
        heading: 'Macros',
        points: [
          "Appuyez sur Créer une macro Action Deck au bas d'un panneau et choisissez un bouton dans la liste.",
          'Choisissez Macro pour votre barre de macros, ou Action de jeton pour la voir quand le jeton est sélectionné.',
          'La macro exécute le bouton du panneau. Elle continue donc de fonctionner quand le bouton est renommé ou déplacé.',
        ],
      },
      packs: {
        heading: 'Packs et autres fiches',
        points: [
          "Tout ce qu'ActionDeck sait d'une fiche de personnage se trouve dans un pack : ses sections, ses boutons de jet et ses compteurs.",
          'Tapez !actiondeck pack list (MJ). Écrire dans une aide de jeu place un pack dans une aide de jeu nommée ActionDeck Pack - <id> en JSON.',
          'Modifiez le JSON, ou écrivez un nouveau pack pour une autre fiche, puis appuyez sur Charger une aide de jeu.',
          "Un pack chargé qui a le même ID qu'un pack intégré le remplace jusqu'à ce que vous le retiriez.",
        ],
      },
      sharing: {
        heading: 'Qui voit et modifie un panneau',
        points: [
          "L'aide de jeu d'un panneau est partagée avec les joueurs qui contrôlent le personnage. Le MJ peut élargir cela dans les paramètres.",
          "Seul l'assistant modifie un panneau. L'aide de jeu est redessinée à partir de lui : écrire dans l'aide de jeu ne change donc rien.",
          "Un joueur peut seulement appuyer sur les boutons, modifier les compteurs et créer des macros pour les personnages qu'il contrôle.",
          'Roll20 ne permet pas à un Mod de ranger les aides de jeu dans des dossiers du journal. Créez un dossier, faites-y glisser les panneaux une fois, et ils y restent. Le menu principal indique au MJ quels panneaux sont en dehors.',
        ],
      },
      convert: {
        heading: 'Convertir des lignes de la fiche',
        points: [
          "Un pack peut contenir des recettes qui réécrivent les champs d'une ligne, pour que le bouton de jet de la fiche publie une carte modifiée.",
          "Ouvrez un bouton avec Modifier et appuyez sur Convertir la ligne (MJ). Rétablir la ligne restaure les champs à l'identique.",
          "Les cartes ActionDeck n'en ont pas besoin. C'est pour ceux qui lancent aussi les dés depuis la fiche.",
        ],
      },
      commands: {
        heading: 'Commandes',
        intro: 'Tout peut se faire depuis le menu. Les commandes servent aux macros.',
        colCommand: 'Commande',
        colDesc: 'Ce que cela fait',
      },
      settings: {
        heading: 'Paramètres',
        intro: 'Seul le MJ peut modifier les paramètres.',
        colKey: 'Paramètre',
        colDesc: 'Ce que cela fait',
      },
      languages: {
        heading: 'Langues',
        body: "ActionDeck parle ces langues. Le MJ en choisit une dans les paramètres. Les noms de boutons et de sections qui viennent d'un pack restent en anglais.",
        colLanguage: 'Langue',
        colNative: 'Nom dans la langue',
        colCode: 'Code',
      },
      credits: {
        heading: 'Crédits',
        maintainer: 'Écrit par',
      },
    },
  };

  // German (Deutsch).
  var localeDe = {
    titles: {
      ready: 'ActionDeck ist bereit',
      deck: 'Deck: {character}',
      add: 'Zu {character} hinzufügen',
      ammo: 'Welche Munition?',
      items: 'Welchen Gegenstand zählen?',
      settings: 'ActionDeck-Einstellungen',
      help: 'ActionDeck-Hilfe',
      macros: 'ActionDeck-Makros',
      packs: 'ActionDeck-Packs',
    },
    buttons: {
      manage: 'Verwalten',
      createDeck: 'Deck erstellen',
      help: 'Hilfe',
      settings: 'Einstellungen',
      rebuildAll: 'Alle Decks neu zeichnen',
      macros: 'Makros',
      open: 'Deck öffnen',
      showInChat: 'Im Chat zeigen',
      add: 'Taste hinzufügen',
      scan: 'Bogen einlesen',
      rebuild: 'Neu zeichnen',
      deleteDeck: 'Deck löschen',
      edit: 'Bearbeiten',
      itemCounter: 'Ein Gegenstand',
      otherAttribute: 'Anderes Attribut',
      commandButton: 'Eine Befehlstaste',
      back: 'Zurück',
      addThis: 'Hinzufügen',
      useThis: 'Dies verwenden',
      noAmmo: 'Keine Munition',
      rename: 'Umbenennen',
      regroup: 'Abschnitt ändern',
      remove: 'Entfernen',
      createMacro: 'Action Deck-Makro erstellen',
      undo: 'Entfernen rückgängig',
      packs: 'Packs',
      addAll: 'Alle hinzufügen',
      convert: 'Zeile umwandeln',
      revert: 'Zeile zurücksetzen',
      packExport: 'In Handout schreiben',
      packLoad: 'Aus Handout laden',
      packLoadNew: 'Weiteres Pack laden',
    },
    menu: {
      selected: 'Ausgewählte Token',
      decks: 'Decks',
      noDecks: 'Noch keine Decks. Wähle ein Token aus und nutze Deck erstellen.',
      folderMissing:
        'Um Decks zusammenzuhalten, lege im Journal einen Ordner namens {folder} an und ziehe diese Decks hinein: {decks}. Roll20 erlaubt einem Mod nicht, Journaleinträge zu verschieben.',
      folderOutside:
        'Noch nicht im Journalordner {folder}: {decks}. Ziehe sie hinein; sie bleiben dort, wenn sie neu gezeichnet werden.',
    },
    prompts: {
      deleteDeck: 'Dieses Deck und sein Handout löschen?',
      no: 'Nein',
      yes: 'Ja',
      attrName: 'Name des Attributs auf dem Bogen',
      label: 'Anzuzeigender Name',
      command: 'Chattext oder Befehl zum Senden',
      group: 'Name des Abschnitts',
      packId: 'Pack-ID wie im Namen des Handouts',
    },
    deck: {
      stale: 'nicht mehr auf dem Bogen',
      ungrouped: 'Tasten',
      empty: 'Dieses Deck hat noch keine Tasten. Die SL kann mit {command} welche hinzufügen.',
      footer: 'Gib {command} ein, um Decks zu verwalten.',
    },
    wizard: {
      fromSheet: 'Vom Bogen ({pack})',
      noSections:
        'Dieser Bogen hat keine Abschnitte, die ActionDeck kennt. Füge unten Zähler und Befehlstasten hinzu.',
      checks: 'Würfe und Rettungswürfe',
      ownCount: 'Die eigene Anzahl dieses Gegenstands',
      counters: 'Zähler',
      commands: 'Befehle',
      noRows: 'Der Bogen hat in diesem Abschnitt nichts.',
      noItems: 'Der Bogen hat keine Gegenstände zum Zählen.',
    },
    entry: {
      kind: 'Art',
      kinds: {
        row: 'Vom Bogen',
        check: 'Wurf oder Rettungswurf',
        resource: 'Zähler',
        command: 'Befehl',
      },
      group: 'Abschnitt',
      mode: 'Würfelt mit',
      modeCard: 'ActionDeck-Karte',
      modeSheet: 'Der eigene Wurf des Bogens',
      ammo: 'Verbraucht Munition',
      ammoNone: 'Keine',
      converted: 'Diese Zeile wurde umgewandelt',
    },
    settings: {
      language: {
        label: 'Sprache',
        help: 'Sprache der Menüs und Handouts.',
      },
      wizardAccess: {
        label: 'Wer Decks ändern darf',
        help: 'Nur die SL oder auch Spieler für die Charaktere, die sie steuern.',
        options: { gm: 'Nur SL', players: 'SL und steuernde Spieler' },
      },
      macroAccess: {
        label: 'Wer Makros erstellen darf',
        help: 'Nur die SL oder auch Spieler für die Charaktere, die sie steuern.',
        options: { gm: 'Nur SL', players: 'SL und steuernde Spieler' },
      },
      visibility: {
        label: 'Wer Karten sieht',
        help: 'Der Flüstereinstellung des Bogens folgen, allen zeigen oder der SL zuflüstern.',
        options: { sheet: 'Wie der Bogen vorgibt', public: 'Alle', gm: 'Nur SL' },
      },
      speakAs: {
        label: 'Karten werden gepostet als',
        help: 'Der Charakter oder der Spieler, der die Taste gedrückt hat.',
        options: { character: 'Der Charakter', player: 'Der Spieler' },
      },
      injections: {
        label: 'In Bogenfelder getippter Vorlagentext',
        help: 'Ihn beachten, wie es der eigene Wurf des Bogens tut, oder aus den Karten entfernen.',
        options: { honour: 'Beachten', strip: 'Entfernen' },
      },
      pack: {
        label: 'Charakterbogen',
        help: 'Welches Pack das Spiel verwendet. Erkennen ermittelt es für jeden Charakter.',
        auto: 'Erkennen',
      },
      deckSync: {
        label: 'Neue Zeilen auf dem Bogen',
        help: 'Wenn ein neuer Angriff oder Zauber in einem Abschnitt erscheint, den ein Deck bereits nutzt: die SL fragen, eine Taste hinzufügen oder nichts tun.',
        options: { ask: 'SL fragen', auto: 'Taste hinzufügen', off: 'Nichts tun' },
      },
      deckSharing: {
        label: 'Wer ein Deck sieht',
        help: 'Die Spieler, die den Charakter steuern, alle, die den Charakter in ihrem Journal sehen können, oder alle Spieler.',
        options: {
          controllers: 'Steuernde Spieler',
          journal: 'Wie das Charakterjournal',
          all: 'Alle Spieler',
        },
      },
      handoutEdit: {
        label: 'Wer das Deck-Handout bearbeiten darf',
        help: 'Änderungen am Text des Handouts ändern das Deck nicht und gehen beim nächsten Neuzeichnen verloren. Am besten bei Niemand belassen.',
        options: { none: 'Niemand', controllers: 'Steuernde Spieler' },
      },
      deckFolder: {
        label: 'Journalordner für Decks',
        help: 'Der Journalordner, in dem du Decks aufbewahrst. ActionDeck sagt der SL, welche Decks außerhalb liegen. Leer lassen für keinen.',
      },
      deckName: {
        label: 'Name des Deck-Handouts',
        help: 'Name jedes Deck-Handouts. Muss {character} enthalten.',
      },
    },
    help: {
      menu: 'Das Hauptmenü öffnen.',
      help: 'Diese Hilfe zeigen.',
      settings: 'Die Einstellungen öffnen (SL).',
      create: 'Ein Deck für die ausgewählten Token erstellen, gefüllt vom Bogen.',
      deck: 'Das Deckmenü eines Charakters öffnen.',
      show: 'Die Tasten eines Decks im Chat zeigen.',
      scan: 'Für jeden Angriff auf dem Bogen eine Taste hinzufügen.',
      add: 'Einem Deck eine Taste hinzufügen.',
      rebuild: 'Jedes Deck-Handout neu zeichnen.',
      use: 'Eine Decktaste ausführen. Decktasten und Makros senden dies.',
      adjust: 'Einen Zähler ändern.',
      macro: 'Ein Makro oder eine Token-Aktion für eine Decktaste erstellen.',
      macros: 'Die Makros auflisten, die ActionDeck erstellt hat (SL).',
      undo: 'Die zuletzt aus einem Deck entfernte Taste zurückholen.',
      convert:
        'Eine Bogenzeile mit einem Pack-Rezept umschreiben, sodass der eigene Wurf des Bogens die geänderte Karte postet (SL).',
      revert: 'Eine umgewandelte Zeile wieder so herstellen, wie sie war (SL).',
      pack: 'Packs auflisten, eines in ein Handout schreiben, eines aus einem Handout laden oder ein geladenes entfernen (SL).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Token-Aktion',
      promptButton: 'Welche Taste',
      promptKind: 'Erstellen als',
      none: 'ActionDeck hat noch keine Makros erstellt.',
    },
    packs: {
      intro:
        'Ein Pack beschreibt einen Charakterbogen. Schreibe ein Pack in ein Handout, um es zu lesen oder zu ändern, und lade es dann wieder.',
      replaced: 'aus einem Handout geladen, anstelle des eingebauten',
      loaded: 'aus einem Handout geladen',
    },
    errors: {
      noEntry: 'Diese Taste ist nicht mehr auf dem Deck.',
      noEntryHint: 'Öffne das Deck erneut oder entferne das Makro, das dies gesendet hat.',
      notYours: 'Du steuerst {character} nicht.',
      notAllowed: 'Du darfst das Deck von {character} nicht ändern.',
      stale: '{name} ist nicht mehr auf dem Bogen.',
      noLayout: 'ActionDeck hat kein Kartenlayout für diese Art von Taste.',
      badAdjust: 'Nutze bei einem Zähler +1, -1 oder =3.',
      macroNotAllowed: 'Die SL hat Spielern nicht erlaubt, Makros zu erstellen.',
      macroFailed: 'Roll20 wollte das Makro nicht erstellen.',
      noCharacter: 'Kein Charakter gefunden.',
      noCharacterHint:
        'Wähle ein Token aus, das einen Charakter darstellt, oder gib einen Charakternamen an.',
      cannotAdd: 'Das konnte nicht hinzugefügt werden.',
      gmOnly: 'Das kann nur die SL tun.',
      badSetting: 'Das ist keine gültige Einstellung oder kein gültiger Wert.',
      unknown: 'Unbekannter Befehl. Gib {command} help ein.',
      cannotConvert: 'Diese Zeile kann nicht umgewandelt werden oder wurde es bereits.',
      noPack: 'Es gibt kein Pack mit dieser ID.',
      badPack: 'Das Pack konnte nicht geladen werden: {problem}.',
      badPackHint:
        'Das Handout muss ActionDeck Pack - <id> heißen und das Pack als JSON enthalten.',
    },
    messages: {
      readyHint: 'Wähle ein Token aus und gib {command} ein, um sein Deck zu erstellen.',
      ammoNone: 'Kein {item} mehr übrig.',
      ammoUsed: '1 {item} verbraucht. Noch {left} übrig.',
      sentToGm: 'Dein Wurf wurde der SL zugeflüstert.',
      atLimit: '{name} steht bereits bei {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Makro {name} erstellt. Du findest es im Reiter Sammlung, wo du In Leiste ankreuzen kannst.',
      actionMade:
        'Token-Aktion {name} zu {character} hinzugefügt. Wähle das Token aus, um sie zu sehen.',
      rebuilt: 'Neu gezeichnete Decks: {count}.',
      scanned: 'Hinzugefügte Tasten: {count}.',
      added: '{name} hinzugefügt.',
      deleted: 'Das Deck von {character} wurde gelöscht.',
      converted: '{name} wurde umgewandelt. Nutze Zeile zurücksetzen, um es rückgängig zu machen.',
      reverted: '{name} wurde wieder so hergestellt, wie es war.',
      packExported: 'Das Pack steht im Handout {name}.',
      packLoaded: 'Pack geladen: {name}.',
      rowAdded: '{name} wurde dem Deck von {character} hinzugefügt.',
      rowFound: '{character} hat eine neue Zeile auf dem Bogen: {name}.',
    },
    handout: {
      versionLabel: 'Version',
      subtitle: 'Ein Stream Deck für deinen Charakterbogen',
      overview: {
        heading: 'Überblick',
        body: 'ActionDeck gibt jedem Charakter ein Journal-Handout voller Tasten, sein Deck. Denk an ein Stream Deck: Jede Taste erledigt mit einem Druck eine ganze Aufgabe. Eine Taste kann eine Angriffskarte posten, die aus dem aktuellen Bogen gebaut wird, einen der eigenen Würfe des Bogens auslösen, einen Zähler wie Heldenpunkte ändern oder einen beliebigen Chatbefehl senden. Spieler, die den Charakter steuern, sehen das Deck in ihrem Journal.',
      },
      quickStart: {
        heading: 'Schnellstart',
        steps: [
          'Wähle das Token eines Charakters aus und gib !actiondeck ein.',
          'Drücke Deck erstellen. ActionDeck fügt für jeden Angriff auf dem Bogen eine Taste hinzu.',
          'Drücke Deck öffnen. Lass das Handout neben dem Spielfeld offen und drücke seine Tasten, um zu würfeln.',
          'Nutze Taste hinzufügen, um Zauber, alchemistische Gegenstände, Aktionen, Würfe, Zähler und Befehlstasten hinzuzufügen. Alle hinzufügen nimmt einen ganzen Abschnitt.',
          'Nutze Bearbeiten neben einer Taste, um sie umzubenennen, zu verschieben oder die Munition zu wählen, die sie verbraucht.',
        ],
      },
      buttons: {
        heading: 'Arten von Tasten',
        points: [
          'Vom Bogen: ein Angriff, ein Zauber, eine Bombe, ein Elixier, ein Gift, eine Aktion oder eine andere Zeile auf dem Bogen. Sie postet eine von ActionDeck gebaute Karte oder löst den eigenen Wurf des Bogens aus, je nach Wahl unter Bearbeiten.',
          'Wurf oder Rettungswurf: ein Fertigkeits-, Rettungs-, Attributs- oder Wahrnehmungswurf.',
          'Zähler: eine Zahl auf dem Bogen mit den Tasten - und +, etwa Heldenpunkte oder Pfeile.',
          'Befehl: beliebiger Chattext, ein Makro oder ein Mod-Befehl.',
          'Eine Taste kann bei jedem Druck ein Stück Munition verbrauchen oder ihren eigenen Gegenstand herunterzählen, wie es eine Bombe tut.',
          'Eine Taste versehentlich entfernt? Nutze Entfernen rückgängig im Deckmenü.',
        ],
      },
      macros: {
        heading: 'Makros',
        points: [
          'Drücke Action Deck-Makro erstellen am Fuß eines Decks und wähle eine Taste aus der Liste.',
          'Wähle Makro für deine Makroleiste oder Token-Aktion, um es zu sehen, wenn das Token ausgewählt ist.',
          'Das Makro führt die Decktaste aus und funktioniert daher weiter, wenn die Taste umbenannt oder verschoben wird.',
        ],
      },
      packs: {
        heading: 'Packs und andere Bögen',
        points: [
          'Alles, was ActionDeck über einen Charakterbogen weiß, steht in einem Pack: seine Abschnitte, seine Wurftasten und seine Zähler.',
          'Gib !actiondeck pack list ein (SL). In Handout schreiben legt ein Pack als JSON in ein Handout namens ActionDeck Pack - <id>.',
          'Ändere das JSON oder schreibe ein neues Pack für einen anderen Bogen und drücke dann Aus Handout laden.',
          'Ein geladenes Pack mit derselben ID wie ein eingebautes Pack ersetzt dieses, bis du es entfernst.',
        ],
      },
      sharing: {
        heading: 'Wer ein Deck sieht und ändert',
        points: [
          'Ein Deck-Handout wird mit den Spielern geteilt, die den Charakter steuern. Die SL kann das in den Einstellungen erweitern.',
          'Nur der Assistent ändert ein Deck. Das Handout wird daraus neu gezeichnet, daher ändert Tippen im Handout nichts.',
          'Ein Spieler kann nur für Charaktere, die er steuert, Tasten drücken, Zähler ändern und Makros erstellen.',
          'Roll20 erlaubt einem Mod nicht, Handouts in Journalordner zu legen. Lege einen Ordner an, ziehe die Decks einmal hinein, und sie bleiben dort. Das Hauptmenü sagt der SL, welche Decks außerhalb liegen.',
        ],
      },
      convert: {
        heading: 'Bogenzeilen umwandeln',
        points: [
          'Ein Pack kann Rezepte enthalten, die die Felder einer Zeile umschreiben, sodass die eigene Wurftaste des Bogens eine geänderte Karte postet.',
          'Öffne eine Taste mit Bearbeiten und drücke Zeile umwandeln (SL). Zeile zurücksetzen stellt die Felder exakt wieder her.',
          'ActionDeck-Karten brauchen das nicht. Es ist für Leute gedacht, die auch vom Bogen würfeln.',
        ],
      },
      commands: {
        heading: 'Befehle',
        intro: 'Alles lässt sich über das Menü erledigen. Die Befehle sind für Makros gedacht.',
        colCommand: 'Befehl',
        colDesc: 'Was er tut',
      },
      settings: {
        heading: 'Einstellungen',
        intro: 'Nur die SL kann Einstellungen ändern.',
        colKey: 'Einstellung',
        colDesc: 'Was sie tut',
      },
      languages: {
        heading: 'Sprachen',
        body: 'ActionDeck spricht diese Sprachen. Die SL wählt eine in den Einstellungen. Namen von Tasten und Abschnitten, die aus einem Pack stammen, bleiben englisch.',
        colLanguage: 'Sprache',
        colNative: 'Eigener Name',
        colCode: 'Code',
      },
      credits: {
        heading: 'Mitwirkende',
        maintainer: 'Geschrieben von',
      },
    },
  };

  // Greek
  var localeEl = {
    titles: {
      ready: 'Το ActionDeck είναι έτοιμο',
      deck: 'Ταμπλό: {character}',
      add: 'Προσθήκη για {character}',
      ammo: 'Ποια πυρομαχικά;',
      items: 'Ποιο αντικείμενο να μετριέται;',
      settings: 'Ρυθμίσεις ActionDeck',
      help: 'Βοήθεια ActionDeck',
      macros: 'Μακροεντολές ActionDeck',
      packs: 'Πακέτα ActionDeck',
    },
    buttons: {
      manage: 'Διαχείριση',
      createDeck: 'Δημιουργία ταμπλό',
      help: 'Βοήθεια',
      settings: 'Ρυθμίσεις',
      rebuildAll: 'Ανανέωση όλων',
      macros: 'Μακροεντολές',
      open: 'Άνοιγμα ταμπλό',
      showInChat: 'Εμφάνιση στο chat',
      add: 'Προσθήκη κουμπιού',
      scan: 'Σάρωση φύλλου',
      rebuild: 'Ανανέωση',
      deleteDeck: 'Διαγραφή ταμπλό',
      edit: 'Επεξεργασία',
      itemCounter: 'Αντικείμενο',
      otherAttribute: 'Άλλο χαρακτηριστικό',
      commandButton: 'Κουμπί εντολής',
      back: 'Πίσω',
      addThis: 'Προσθήκη',
      useThis: 'Επιλογή',
      noAmmo: 'Χωρίς πυρομαχικά',
      rename: 'Μετονομασία',
      regroup: 'Αλλαγή ενότητας',
      remove: 'Αφαίρεση',
      createMacro: 'Δημιουργία μακροεντολής Action Deck',
      undo: 'Αναίρεση αφαίρεσης',
      packs: 'Πακέτα',
      addAll: 'Προσθήκη όλων',
      convert: 'Μετατροπή γραμμής',
      revert: 'Επαναφορά γραμμής',
      packExport: 'Εγγραφή σε φυλλάδιο',
      packLoad: 'Φόρτωση από φυλλάδιο',
      packLoadNew: 'Φόρτωση άλλου πακέτου',
    },
    menu: {
      selected: 'Επιλεγμένα token',
      decks: 'Ταμπλό',
      noDecks: 'Δεν υπάρχουν ακόμη ταμπλό. Επιλέξτε ένα token και πατήστε «Δημιουργία ταμπλό».',
      folderMissing:
        'Για να μένουν τα ταμπλό μαζί, φτιάξτε στο ημερολόγιο έναν φάκελο με όνομα {folder} και σύρετε μέσα αυτά τα ταμπλό: {decks}. Το Roll20 δεν επιτρέπει σε ένα Mod να μετακινεί εγγραφές του ημερολογίου.',
      folderOutside:
        'Δεν είναι ακόμη στον φάκελο {folder} του ημερολογίου: {decks}. Σύρετέ τα μέσα· μένουν εκεί και μετά την ανανέωση.',
    },
    prompts: {
      deleteDeck: 'Διαγραφή αυτού του ταμπλό και του φυλλαδίου του;',
      no: 'Όχι',
      yes: 'Ναι',
      attrName: 'Όνομα χαρακτηριστικού στο φύλλο',
      label: 'Όνομα που θα εμφανίζεται',
      command: 'Κείμενο chat ή εντολή προς αποστολή',
      group: 'Όνομα ενότητας',
      packId: 'ID πακέτου όπως στο όνομα του φυλλαδίου',
    },
    deck: {
      stale: 'δεν υπάρχει πια στο φύλλο',
      ungrouped: 'Κουμπιά',
      empty:
        'Αυτό το ταμπλό δεν έχει ακόμη κουμπιά. Ο GM μπορεί να προσθέσει με την εντολή {command}.',
      footer: 'Γράψτε {command} για να διαχειριστείτε τα ταμπλό.',
    },
    wizard: {
      fromSheet: 'Από το φύλλο ({pack})',
      noSections:
        'Αυτό το φύλλο δεν έχει ενότητες που γνωρίζει το ActionDeck. Προσθέστε παρακάτω μετρητές και κουμπιά εντολών.',
      checks: 'Έλεγχοι και ζαριές διάσωσης',
      ownCount: 'Η ποσότητα του ίδιου του αντικειμένου',
      counters: 'Μετρητές',
      commands: 'Εντολές',
      noRows: 'Το φύλλο δεν έχει τίποτα σε αυτή την ενότητα.',
      noItems: 'Το φύλλο δεν έχει αντικείμενα για μέτρημα.',
    },
    entry: {
      kind: 'Είδος',
      kinds: {
        row: 'Από το φύλλο',
        check: 'Έλεγχος ή ζαριά διάσωσης',
        resource: 'Μετρητής',
        command: 'Εντολή',
      },
      group: 'Ενότητα',
      mode: 'Ρίχνει με',
      modeCard: 'Κάρτα ActionDeck',
      modeSheet: 'Τη ζαριά του ίδιου του φύλλου',
      ammo: 'Χρησιμοποιεί πυρομαχικά',
      ammoNone: 'Κανένα',
      converted: 'Αυτή η γραμμή έχει μετατραπεί',
    },
    settings: {
      language: {
        label: 'Γλώσσα',
        help: 'Γλώσσα των μενού και των φυλλαδίων.',
      },
      wizardAccess: {
        label: 'Ποιος αλλάζει τα ταμπλό',
        help: 'Μόνο ο GM, ή και οι παίκτες για τους χαρακτήρες που ελέγχουν.',
        options: { gm: 'Μόνο ο GM', players: 'Ο GM και οι παίκτες που ελέγχουν' },
      },
      macroAccess: {
        label: 'Ποιος δημιουργεί μακροεντολές',
        help: 'Μόνο ο GM, ή και οι παίκτες για τους χαρακτήρες που ελέγχουν.',
        options: { gm: 'Μόνο ο GM', players: 'Ο GM και οι παίκτες που ελέγχουν' },
      },
      visibility: {
        label: 'Ποιος βλέπει τις κάρτες',
        help: 'Όπως ορίζει η ρύθμιση ψιθύρου του φύλλου, εμφάνιση σε όλους, ή ψίθυρος στον GM.',
        options: { sheet: 'Όπως ορίζει το φύλλο', public: 'Όλοι', gm: 'Μόνο ο GM' },
      },
      speakAs: {
        label: 'Οι κάρτες στέλνονται ως',
        help: 'Ο χαρακτήρας ή ο παίκτης που πάτησε το κουμπί.',
        options: { character: 'Ο χαρακτήρας', player: 'Ο παίκτης' },
      },
      injections: {
        label: 'Κείμενο προτύπου γραμμένο σε πεδία του φύλλου',
        help: 'Να λαμβάνεται υπόψη όπως στη ζαριά του ίδιου του φύλλου, ή να αφαιρείται από τις κάρτες.',
        options: { honour: 'Να λαμβάνεται υπόψη', strip: 'Να αφαιρείται' },
      },
      pack: {
        label: 'Φύλλο χαρακτήρα',
        help: 'Ποιο πακέτο χρησιμοποιεί το παιχνίδι. Η «Ανίχνευση» το βρίσκει για κάθε χαρακτήρα.',
        auto: 'Ανίχνευση',
      },
      deckSync: {
        label: 'Νέες γραμμές στο φύλλο',
        help: 'Όταν εμφανίζεται νέα επίθεση ή ξόρκι σε ενότητα που ήδη χρησιμοποιεί ένα ταμπλό: ερώτηση στον GM, προσθήκη κουμπιού, ή καμία ενέργεια.',
        options: { ask: 'Ερώτηση στον GM', auto: 'Προσθήκη κουμπιού', off: 'Καμία ενέργεια' },
      },
      deckSharing: {
        label: 'Ποιος βλέπει ένα ταμπλό',
        help: 'Όσοι ελέγχουν τον χαρακτήρα, όλοι όσοι βλέπουν τον χαρακτήρα στο ημερολόγιό τους, ή όλοι οι παίκτες.',
        options: {
          controllers: 'Όσοι τον ελέγχουν',
          journal: 'Όπως ο χαρακτήρας στο ημερολόγιο',
          all: 'Όλοι οι παίκτες',
        },
      },
      handoutEdit: {
        label: 'Ποιος επεξεργάζεται το φυλλάδιο του ταμπλό',
        help: 'Οι αλλαγές στο κείμενο του φυλλαδίου δεν αλλάζουν το ταμπλό και χάνονται στην επόμενη ανανέωση. Καλύτερα να μείνει στο «Κανείς».',
        options: { none: 'Κανείς', controllers: 'Όσοι τον ελέγχουν' },
      },
      deckFolder: {
        label: 'Φάκελος ημερολογίου για τα ταμπλό',
        help: 'Ο φάκελος του ημερολογίου όπου κρατάτε τα ταμπλό. Το ActionDeck λέει στον GM ποια ταμπλό είναι έξω από αυτόν. Αφήστε το κενό αν δεν θέλετε φάκελο.',
      },
      deckName: {
        label: 'Όνομα φυλλαδίου ταμπλό',
        help: 'Το όνομα κάθε φυλλαδίου ταμπλό. Πρέπει να περιέχει το {character}.',
      },
    },
    help: {
      menu: 'Άνοιγμα του κύριου μενού.',
      help: 'Εμφάνιση αυτής της βοήθειας.',
      settings: 'Άνοιγμα των ρυθμίσεων (GM).',
      create: 'Δημιουργία ταμπλό για τα επιλεγμένα token, συμπληρωμένου από το φύλλο.',
      deck: 'Άνοιγμα του μενού ταμπλό ενός χαρακτήρα.',
      show: 'Εμφάνιση των κουμπιών ενός ταμπλό στο chat.',
      scan: 'Προσθήκη κουμπιού για κάθε χτύπημα του φύλλου.',
      add: 'Προσθήκη κουμπιού σε ταμπλό.',
      rebuild: 'Ανανέωση όλων των φυλλαδίων ταμπλό.',
      use: 'Εκτέλεση κουμπιού ταμπλό. Αυτό στέλνουν τα κουμπιά του ταμπλό και οι μακροεντολές.',
      adjust: 'Αλλαγή μετρητή.',
      macro: 'Δημιουργία μακροεντολής ή ενέργειας token για ένα κουμπί ταμπλό.',
      macros: 'Λίστα με τις μακροεντολές που έχει φτιάξει το ActionDeck (GM).',
      undo: 'Επαναφορά του κουμπιού που αφαιρέθηκε πιο πρόσφατα από ένα ταμπλό.',
      convert:
        'Επανεγγραφή μιας γραμμής του φύλλου με συνταγή πακέτου, ώστε η ζαριά του ίδιου του φύλλου να στέλνει την αλλαγμένη κάρτα (GM).',
      revert: 'Επαναφορά μιας γραμμής που έχει μετατραπεί στην αρχική της μορφή (GM).',
      pack: 'Λίστα πακέτων, εγγραφή πακέτου σε φυλλάδιο, φόρτωση πακέτου από φυλλάδιο, ή αφαίρεση φορτωμένου πακέτου (GM).',
    },
    macro: {
      kindMacro: 'Μακροεντολή',
      kindAction: 'Ενέργεια token',
      promptButton: 'Ποιο κουμπί',
      promptKind: 'Δημιουργία ως',
      none: 'Το ActionDeck δεν έχει φτιάξει ακόμη μακροεντολές.',
    },
    packs: {
      intro:
        'Ένα πακέτο περιγράφει ένα φύλλο χαρακτήρα. Γράψτε ένα πακέτο σε φυλλάδιο για να το διαβάσετε ή να το αλλάξετε, και μετά φορτώστε το ξανά.',
      replaced: 'φορτώθηκε από φυλλάδιο στη θέση του ενσωματωμένου',
      loaded: 'φορτώθηκε από φυλλάδιο',
    },
    errors: {
      noEntry: 'Αυτό το κουμπί δεν υπάρχει πια στο ταμπλό.',
      noEntryHint: 'Ανοίξτε ξανά το ταμπλό, ή αφαιρέστε τη μακροεντολή που το έστειλε.',
      notYours: 'Δεν ελέγχετε τον χαρακτήρα {character}.',
      notAllowed: 'Δεν επιτρέπεται να αλλάξετε το ταμπλό του χαρακτήρα {character}.',
      stale: 'Το {name} δεν υπάρχει πια στο φύλλο.',
      noLayout: 'Το ActionDeck δεν έχει διάταξη κάρτας για αυτό το είδος κουμπιού.',
      badAdjust: 'Σε μετρητή χρησιμοποιήστε +1, -1 ή =3.',
      macroNotAllowed: 'Ο GM δεν έχει επιτρέψει στους παίκτες να δημιουργούν μακροεντολές.',
      macroFailed: 'Το Roll20 δεν δημιούργησε τη μακροεντολή.',
      noCharacter: 'Δεν βρέθηκε χαρακτήρας.',
      noCharacterHint: 'Επιλέξτε ένα token που αντιπροσωπεύει χαρακτήρα, ή δώστε όνομα χαρακτήρα.',
      cannotAdd: 'Αυτό δεν μπόρεσε να προστεθεί.',
      gmOnly: 'Μόνο ο GM μπορεί να το κάνει αυτό.',
      badSetting: 'Αυτή δεν είναι έγκυρη ρύθμιση ή τιμή.',
      unknown: 'Άγνωστη εντολή. Γράψτε {command} help.',
      cannotConvert: 'Αυτή η γραμμή δεν μπορεί να μετατραπεί, ή έχει ήδη μετατραπεί.',
      noPack: 'Δεν υπάρχει πακέτο με αυτό το ID.',
      badPack: 'Το πακέτο δεν μπόρεσε να φορτωθεί: {problem}.',
      badPackHint:
        'Το φυλλάδιο πρέπει να ονομάζεται ActionDeck Pack - <id> και να περιέχει το πακέτο ως JSON.',
    },
    messages: {
      readyHint: 'Επιλέξτε ένα token και γράψτε {command} για να δημιουργήσετε το ταμπλό του.',
      ammoNone: 'Δεν έμεινε {item}.',
      ammoUsed: 'Χρησιμοποιήθηκε 1 {item}. Απομένουν {left}.',
      sentToGm: 'Η ζαριά σας στάλθηκε ψιθυριστά στον GM.',
      atLimit: 'Το {name} είναι ήδη {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Η μακροεντολή {name} δημιουργήθηκε. Θα τη βρείτε στην καρτέλα Συλλογή (Collection), όπου μπορείτε να σημειώσετε το «Στη μπάρα» (In Bar).',
      actionMade:
        'Η ενέργεια token {name} προστέθηκε στον χαρακτήρα {character}. Επιλέξτε το token για να τη δείτε.',
      rebuilt: 'Ταμπλό που ανανεώθηκαν: {count}.',
      scanned: 'Κουμπιά που προστέθηκαν: {count}.',
      added: 'Προστέθηκε: {name}.',
      deleted: 'Το ταμπλό του χαρακτήρα {character} διαγράφηκε.',
      converted: 'Το {name} μετατράπηκε. Πατήστε «Επαναφορά γραμμής» για αναίρεση.',
      reverted: 'Το {name} επανήλθε στην αρχική του μορφή.',
      packExported: 'Το πακέτο βρίσκεται στο φυλλάδιο {name}.',
      packLoaded: 'Το πακέτο φορτώθηκε: {name}.',
      rowAdded: 'Το {name} προστέθηκε στο ταμπλό του χαρακτήρα {character}.',
      rowFound: 'Ο χαρακτήρας {character} έχει νέα γραμμή στο φύλλο: {name}.',
    },
    handout: {
      versionLabel: 'Έκδοση',
      subtitle: 'Ένα Stream Deck για το φύλλο του χαρακτήρα σας',
      overview: {
        heading: 'Επισκόπηση',
        body: 'Το ActionDeck δίνει σε κάθε χαρακτήρα ένα φυλλάδιο με κουμπιά στο ημερολόγιο, το ταμπλό του. Σκεφτείτε ένα Stream Deck: κάθε κουμπί κάνει μια ολόκληρη δουλειά με ένα πάτημα. Ένα κουμπί μπορεί να στείλει κάρτα επίθεσης φτιαγμένη από τα τρέχοντα στοιχεία του φύλλου, να εκτελέσει μια ζαριά του ίδιου του φύλλου, να αλλάξει έναν μετρητή όπως οι Πόντοι Ήρωα, ή να στείλει οποιαδήποτε εντολή chat. Οι παίκτες που ελέγχουν τον χαρακτήρα βλέπουν το ταμπλό στο ημερολόγιό τους.',
      },
      quickStart: {
        heading: 'Γρήγορη εκκίνηση',
        steps: [
          'Επιλέξτε το token ενός χαρακτήρα και γράψτε !actiondeck.',
          'Πατήστε «Δημιουργία ταμπλό». Το ActionDeck προσθέτει ένα κουμπί για κάθε χτύπημα του φύλλου.',
          'Πατήστε «Άνοιγμα ταμπλό». Κρατήστε το φυλλάδιο ανοιχτό δίπλα στον χάρτη και πατάτε τα κουμπιά του για να ρίχνετε.',
          'Με το «Προσθήκη κουμπιού» προσθέτετε ξόρκια, αλχημικά αντικείμενα, ενέργειες, ελέγχους, μετρητές και κουμπιά εντολών. Το «Προσθήκη όλων» παίρνει ολόκληρη ενότητα.',
          'Πατήστε «Επεξεργασία» δίπλα σε ένα κουμπί για να το μετονομάσετε, να το μετακινήσετε, ή να διαλέξετε τα πυρομαχικά που χρησιμοποιεί.',
        ],
      },
      buttons: {
        heading: 'Είδη κουμπιών',
        points: [
          'Από το φύλλο: επίθεση, ξόρκι, βόμβα, ελιξίριο, δηλητήριο, ενέργεια ή άλλη γραμμή του φύλλου. Στέλνει κάρτα φτιαγμένη από το ActionDeck, ή εκτελεί τη ζαριά του ίδιου του φύλλου, όπως ορίζεται στην «Επεξεργασία».',
          'Έλεγχος ή ζαριά διάσωσης: ζαριά δεξιότητας, διάσωσης, ικανότητας ή Αντίληψης.',
          'Μετρητής: ένας αριθμός του φύλλου με κουμπιά - και +, όπως οι Πόντοι Ήρωα ή τα βέλη.',
          'Εντολή: οποιοδήποτε κείμενο chat, μακροεντολή ή εντολή Mod.',
          'Ένα κουμπί μπορεί να ξοδεύει ένα πυρομαχικό σε κάθε πάτημα, ή να μειώνει την ποσότητα του δικού του αντικειμένου, όπως μια βόμβα.',
          'Αφαιρέσατε ένα κουμπί κατά λάθος; Πατήστε «Αναίρεση αφαίρεσης» στο μενού του ταμπλό.',
        ],
      },
      macros: {
        heading: 'Μακροεντολές',
        points: [
          'Πατήστε «Δημιουργία μακροεντολής Action Deck» στο κάτω μέρος ενός ταμπλό και διαλέξτε ένα κουμπί από τη λίστα.',
          'Διαλέξτε «Μακροεντολή» για τη μπάρα μακροεντολών σας, ή «Ενέργεια token» για να τη βλέπετε όταν είναι επιλεγμένο το token.',
          'Η μακροεντολή εκτελεί το κουμπί του ταμπλό, άρα συνεχίζει να δουλεύει όταν το κουμπί μετονομαστεί ή μετακινηθεί.',
        ],
      },
      packs: {
        heading: 'Πακέτα και άλλα φύλλα',
        points: [
          'Όλα όσα γνωρίζει το ActionDeck για ένα φύλλο χαρακτήρα βρίσκονται σε ένα πακέτο: οι ενότητες, τα κουμπιά ζαριών και οι μετρητές του.',
          'Γράψτε !actiondeck pack list (GM). Το «Εγγραφή σε φυλλάδιο» βάζει ένα πακέτο σε φυλλάδιο με όνομα ActionDeck Pack - <id> ως JSON.',
          'Αλλάξτε το JSON, ή γράψτε νέο πακέτο για άλλο φύλλο, και μετά πατήστε «Φόρτωση από φυλλάδιο».',
          'Ένα φορτωμένο πακέτο με το ίδιο ID με ένα ενσωματωμένο το αντικαθιστά μέχρι να το αφαιρέσετε.',
        ],
      },
      sharing: {
        heading: 'Ποιος βλέπει και αλλάζει ένα ταμπλό',
        points: [
          'Το φυλλάδιο ενός ταμπλό μοιράζεται με τους παίκτες που ελέγχουν τον χαρακτήρα. Ο GM μπορεί να το διευρύνει στις ρυθμίσεις.',
          'Ένα ταμπλό αλλάζει μόνο από τα μενού στο chat. Το φυλλάδιο ξανασχεδιάζεται από αυτό, άρα ό,τι γράψετε μέσα στο φυλλάδιο δεν αλλάζει τίποτα.',
          'Ένας παίκτης μπορεί να πατά κουμπιά, να αλλάζει μετρητές και να φτιάχνει μακροεντολές μόνο για χαρακτήρες που ελέγχει.',
          'Το Roll20 δεν επιτρέπει σε ένα Mod να βάζει φυλλάδια σε φακέλους του ημερολογίου. Φτιάξτε έναν φάκελο, σύρετε μέσα τα ταμπλό μία φορά, και μένουν εκεί. Το κύριο μενού λέει στον GM ποια ταμπλό είναι έξω από αυτόν.',
        ],
      },
      convert: {
        heading: 'Μετατροπή γραμμών του φύλλου',
        points: [
          'Ένα πακέτο μπορεί να έχει συνταγές που ξαναγράφουν τα πεδία μιας γραμμής, ώστε το κουμπί ζαριάς του ίδιου του φύλλου να στέλνει αλλαγμένη κάρτα.',
          'Ανοίξτε ένα κουμπί με την «Επεξεργασία» και πατήστε «Μετατροπή γραμμής» (GM). Η «Επαναφορά γραμμής» επαναφέρει τα πεδία ακριβώς όπως ήταν.',
          'Οι κάρτες του ActionDeck δεν το χρειάζονται. Είναι για όσους ρίχνουν και από το φύλλο.',
        ],
      },
      commands: {
        heading: 'Εντολές',
        intro: 'Όλα γίνονται από το μενού. Οι εντολές είναι για μακροεντολές.',
        colCommand: 'Εντολή',
        colDesc: 'Τι κάνει',
      },
      settings: {
        heading: 'Ρυθμίσεις',
        intro: 'Μόνο ο GM μπορεί να αλλάξει τις ρυθμίσεις.',
        colKey: 'Ρύθμιση',
        colDesc: 'Τι κάνει',
      },
      languages: {
        heading: 'Γλώσσες',
        body: 'Το ActionDeck υποστηρίζει αυτές τις γλώσσες. Ο GM διαλέγει μία στις ρυθμίσεις. Τα ονόματα κουμπιών και ενοτήτων που προέρχονται από πακέτο μένουν στα αγγλικά.',
        colLanguage: 'Γλώσσα',
        colNative: 'Όνομα στη γλώσσα',
        colCode: 'Κωδικός',
      },
      credits: {
        heading: 'Συντελεστές',
        maintainer: 'Δημιουργός',
      },
    },
  };

  // Hebrew
  var localeHe = {
    titles: {
      ready: 'ActionDeck מוכן',
      deck: 'לוח: {character}',
      add: 'הוספה עבור {character}',
      ammo: 'איזו תחמושת?',
      items: 'איזה חפץ לספור?',
      settings: 'הגדרות ActionDeck',
      help: 'עזרה של ActionDeck',
      macros: 'פקודות מאקרו של ActionDeck',
      packs: 'חבילות ActionDeck',
    },
    buttons: {
      manage: 'ניהול',
      createDeck: 'יצירת לוח',
      help: 'עזרה',
      settings: 'הגדרות',
      rebuildAll: 'רענון כל הלוחות',
      macros: 'מאקרו',
      open: 'פתיחת הלוח',
      showInChat: 'הצגה בצ׳אט',
      add: 'הוספת כפתור',
      scan: 'סריקת הגיליון',
      rebuild: 'רענון',
      deleteDeck: 'מחיקת הלוח',
      edit: 'עריכה',
      itemCounter: 'חפץ',
      otherAttribute: 'תכונה אחרת',
      commandButton: 'כפתור פקודה',
      back: 'חזרה',
      addThis: 'הוספה',
      useThis: 'בחירה',
      noAmmo: 'ללא תחמושת',
      rename: 'שינוי שם',
      regroup: 'שינוי מדור',
      remove: 'הסרה',
      createMacro: 'יצירת מאקרו Action Deck',
      undo: 'ביטול ההסרה',
      packs: 'חבילות',
      addAll: 'הוספת הכול',
      convert: 'המרת שורה',
      revert: 'החזרת שורה',
      packExport: 'כתיבה לדף מידע',
      packLoad: 'טעינה מדף מידע',
      packLoadNew: 'טעינת חבילה אחרת',
    },
    menu: {
      selected: 'אסימונים נבחרים',
      decks: 'לוחות',
      noDecks: 'אין עדיין לוחות. בחרו אסימון ולחצו על ״יצירת לוח״.',
      folderMissing:
        'כדי לשמור את הלוחות יחד, צרו ביומן תיקייה בשם {folder} וגררו אליה את הלוחות האלה: {decks}. Roll20 לא מאפשר ל-Mod להעביר פריטים ביומן.',
      folderOutside:
        'עדיין לא בתיקיית היומן {folder}: {decks}. גררו אותם פנימה; הם נשארים שם גם אחרי רענון.',
    },
    prompts: {
      deleteDeck: 'למחוק את הלוח הזה ואת דף המידע שלו?',
      no: 'לא',
      yes: 'כן',
      attrName: 'שם התכונה בגיליון',
      label: 'השם שיוצג',
      command: 'טקסט צ׳אט או פקודה לשליחה',
      group: 'שם המדור',
      packId: 'מזהה החבילה כמו בשם דף המידע',
    },
    deck: {
      stale: 'כבר לא בגיליון',
      ungrouped: 'כפתורים',
      empty: 'בלוח הזה אין עדיין כפתורים. השה״ם יכול להוסיף כפתורים בעזרת {command}.',
      footer: 'הקלידו {command} כדי לנהל לוחות.',
    },
    wizard: {
      fromSheet: 'מהגיליון ({pack})',
      noSections: 'בגיליון הזה אין מדורים ש-ActionDeck מכיר. אפשר להוסיף למטה מונים וכפתורי פקודה.',
      checks: 'בדיקות וגלגולי הצלה',
      ownCount: 'הכמות של החפץ עצמו',
      counters: 'מונים',
      commands: 'פקודות',
      noRows: 'בגיליון אין דבר במדור הזה.',
      noItems: 'בגיליון אין חפצים שאפשר לספור.',
    },
    entry: {
      kind: 'סוג',
      kinds: {
        row: 'מהגיליון',
        check: 'בדיקה או גלגול הצלה',
        resource: 'מונה',
        command: 'פקודה',
      },
      group: 'מדור',
      mode: 'מגלגל בעזרת',
      modeCard: 'כרטיס ActionDeck',
      modeSheet: 'הגלגול של הגיליון עצמו',
      ammo: 'משתמש בתחמושת',
      ammoNone: 'ללא',
      converted: 'השורה הזאת הומרה',
    },
    settings: {
      language: {
        label: 'שפה',
        help: 'שפת התפריטים ודפי המידע.',
      },
      wizardAccess: {
        label: 'מי רשאי לשנות לוחות',
        help: 'רק השה״ם, או גם שחקנים עבור הדמויות שבשליטתם.',
        options: { gm: 'רק השה״ם', players: 'השה״ם והשחקנים השולטים' },
      },
      macroAccess: {
        label: 'מי רשאי ליצור מאקרו',
        help: 'רק השה״ם, או גם שחקנים עבור הדמויות שבשליטתם.',
        options: { gm: 'רק השה״ם', players: 'השה״ם והשחקנים השולטים' },
      },
      visibility: {
        label: 'מי רואה כרטיסים',
        help: 'לפי הגדרת הלחישה של הגיליון, להציג לכולם, או ללחוש לשה״ם.',
        options: { sheet: 'לפי הגיליון', public: 'כולם', gm: 'רק השה״ם' },
      },
      speakAs: {
        label: 'הכרטיסים נשלחים בשם',
        help: 'הדמות או השחקן שלחץ על הכפתור.',
        options: { character: 'הדמות', player: 'השחקן' },
      },
      injections: {
        label: 'טקסט תבנית שהוקלד בשדות הגיליון',
        help: 'לכבד אותו כמו בגלגול של הגיליון עצמו, או להסיר אותו מהכרטיסים.',
        options: { honour: 'לכבד', strip: 'להסיר' },
      },
      pack: {
        label: 'גיליון דמות',
        help: 'באיזו חבילה המשחק משתמש. ״זיהוי״ מוצא את החבילה לכל דמות.',
        auto: 'זיהוי',
      },
      deckSync: {
        label: 'שורות חדשות בגיליון',
        help: 'כשמופיעים התקפה או לחש חדשים במדור שלוח כבר משתמש בו: לשאול את השה״ם, להוסיף כפתור, או לא לעשות דבר.',
        options: { ask: 'לשאול את השה״ם', auto: 'להוסיף כפתור', off: 'לא לעשות דבר' },
      },
      deckSharing: {
        label: 'מי רואה לוח',
        help: 'מי ששולט בדמות, כל מי שרואה את הדמות ביומן שלו, או כל השחקנים.',
        options: {
          controllers: 'השולטים בדמות',
          journal: 'כמו הדמות ביומן',
          all: 'כל השחקנים',
        },
      },
      handoutEdit: {
        label: 'מי יכול לערוך את דף המידע של הלוח',
        help: 'עריכות בטקסט של דף המידע לא משנות את הלוח ונמחקות ברענון הבא. עדיף להשאיר על ״אף אחד״.',
        options: { none: 'אף אחד', controllers: 'השולטים בדמות' },
      },
      deckFolder: {
        label: 'תיקיית יומן ללוחות',
        help: 'תיקיית היומן שבה אתם שומרים לוחות. ActionDeck מודיע לשה״ם אילו לוחות נמצאים מחוץ לה. השאירו ריק אם אין תיקייה.',
      },
      deckName: {
        label: 'שם דף המידע של הלוח',
        help: 'השם של כל דף מידע של לוח. חייב לכלול את {character}.',
      },
    },
    help: {
      menu: 'פתיחת התפריט הראשי.',
      help: 'הצגת העזרה הזאת.',
      settings: 'פתיחת ההגדרות (שה״ם).',
      create: 'יצירת לוח לאסימונים הנבחרים, ממולא מתוך הגיליון.',
      deck: 'פתיחת תפריט הלוח של דמות.',
      show: 'הצגת כפתורי הלוח בצ׳אט.',
      scan: 'הוספת כפתור לכל מכה שבגיליון.',
      add: 'הוספת כפתור ללוח.',
      rebuild: 'רענון כל דפי המידע של הלוחות.',
      use: 'הפעלת כפתור בלוח. כפתורי הלוח ופקודות המאקרו שולחים את הפקודה הזאת.',
      adjust: 'שינוי מונה.',
      macro: 'יצירת מאקרו או פעולת אסימון לכפתור בלוח.',
      macros: 'רשימת פקודות המאקרו ש-ActionDeck יצר (שה״ם).',
      undo: 'החזרת הכפתור האחרון שהוסר מלוח.',
      convert:
        'כתיבה מחדש של שורה בגיליון לפי מתכון מהחבילה, כך שהגלגול של הגיליון עצמו ישלח את הכרטיס המעודכן (שה״ם).',
      revert: 'החזרת שורה שהומרה למצבה הקודם (שה״ם).',
      pack: 'רשימת החבילות, כתיבת חבילה לדף מידע, טעינת חבילה מדף מידע, או הסרת חבילה שנטענה (שה״ם).',
    },
    macro: {
      kindMacro: 'מאקרו',
      kindAction: 'פעולת אסימון',
      promptButton: 'איזה כפתור',
      promptKind: 'ליצור בתור',
      none: 'ActionDeck עדיין לא יצר פקודות מאקרו.',
    },
    packs: {
      intro:
        'חבילה מתארת גיליון דמות אחד. כתבו חבילה לדף מידע כדי לקרוא או לשנות אותה, ואז טענו אותה בחזרה.',
      replaced: 'נטענה מדף מידע במקום החבילה המובנית',
      loaded: 'נטענה מדף מידע',
    },
    errors: {
      noEntry: 'הכפתור הזה כבר לא נמצא בלוח.',
      noEntryHint: 'פתחו את הלוח מחדש, או הסירו את המאקרו ששלח את הפקודה.',
      notYours: 'הדמות {character} לא בשליטתכם.',
      notAllowed: 'אינכם רשאים לשנות את הלוח של {character}.',
      stale: '{name} כבר לא בגיליון.',
      noLayout: 'ל-ActionDeck אין תבנית כרטיס לסוג הכפתור הזה.',
      badAdjust: 'במונה השתמשו ב-+1, -1 או =3.',
      macroNotAllowed: 'השה״ם לא התיר לשחקנים ליצור פקודות מאקרו.',
      macroFailed: 'Roll20 לא יצר את המאקרו.',
      noCharacter: 'לא נמצאה דמות.',
      noCharacterHint: 'בחרו אסימון שמייצג דמות, או ציינו שם של דמות.',
      cannotAdd: 'לא ניתן היה להוסיף את זה.',
      gmOnly: 'רק השה״ם יכול לעשות זאת.',
      badSetting: 'זו לא הגדרה תקינה או ערך תקין.',
      unknown: 'פקודה לא מוכרת. הקלידו {command} help.',
      cannotConvert: 'אי אפשר להמיר את השורה הזאת, או שהיא כבר הומרה.',
      noPack: 'אין חבילה עם המזהה הזה.',
      badPack: 'לא ניתן היה לטעון את החבילה: {problem}.',
      badPackHint:
        'שם דף המידע חייב להיות ActionDeck Pack - <id> ועליו להכיל את החבילה בפורמט JSON.',
    },
    messages: {
      readyHint: 'בחרו אסימון והקלידו {command} כדי ליצור את הלוח שלו.',
      ammoNone: 'לא נשאר {item}.',
      ammoUsed: 'נוצל 1 {item}. נשארו {left}.',
      sentToGm: 'הגלגול שלכם נלחש לשה״ם.',
      atLimit: '{name} כבר עומד על {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'המאקרו {name} נוצר. הוא נמצא בלשונית האוסף (Collection), ושם אפשר לסמן ״בסרגל״ (In Bar).',
      actionMade: 'פעולת האסימון {name} נוספה אל {character}. בחרו את האסימון כדי לראות אותה.',
      rebuilt: 'לוחות שרועננו: {count}.',
      scanned: 'כפתורים שנוספו: {count}.',
      added: 'נוסף: {name}.',
      deleted: 'הלוח של {character} נמחק.',
      converted: '{name} הומר. לחצו על ״החזרת שורה״ כדי לבטל.',
      reverted: '{name} הוחזר למצבו הקודם.',
      packExported: 'החבילה נמצאת בדף המידע {name}.',
      packLoaded: 'החבילה נטענה: {name}.',
      rowAdded: '{name} נוסף ללוח של {character}.',
      rowFound: 'אצל {character} יש שורה חדשה בגיליון: {name}.',
    },
    handout: {
      versionLabel: 'גרסה',
      subtitle: 'Stream Deck לגיליון הדמות שלכם',
      overview: {
        heading: 'סקירה',
        body: 'ActionDeck נותן לכל דמות דף מידע של כפתורים ביומן: הלוח שלה. חשבו על Stream Deck: כל כפתור מבצע פעולה שלמה בלחיצה אחת. כפתור יכול לשלוח כרטיס התקפה שנבנה מהנתונים העדכניים בגיליון, להפעיל גלגול של הגיליון עצמו, לשנות מונה כמו נקודות גבורה, או לשלוח כל פקודת צ׳אט. שחקנים ששולטים בדמות רואים את הלוח ביומן שלהם.',
      },
      quickStart: {
        heading: 'התחלה מהירה',
        steps: [
          'בחרו אסימון של דמות והקלידו !actiondeck.',
          'לחצו על ״יצירת לוח״. ActionDeck מוסיף כפתור לכל מכה שבגיליון.',
          'לחצו על ״פתיחת הלוח״. השאירו את דף המידע פתוח לצד המפה ולחצו על הכפתורים כדי לגלגל.',
          'בעזרת ״הוספת כפתור״ מוסיפים לחשים, חפצי אלכימיה, פעולות, בדיקות, מונים וכפתורי פקודה. ״הוספת הכול״ מוסיף מדור שלם.',
          'לחצו על ״עריכה״ ליד כפתור כדי לשנות את שמו, להזיז אותו, או לבחור את התחמושת שהוא משתמש בה.',
        ],
      },
      buttons: {
        heading: 'סוגי כפתורים',
        points: [
          'מהגיליון: התקפה, לחש, פצצה, שיקוי, רעל, פעולה או שורה אחרת בגיליון. הכפתור שולח כרטיס ש-ActionDeck בונה, או מפעיל את הגלגול של הגיליון עצמו, לפי הבחירה ב״עריכה״.',
          'בדיקה או גלגול הצלה: גלגול מיומנות, הצלה, תכונה או תפיסה.',
          'מונה: מספר בגיליון עם כפתורי - ו-+, כמו נקודות גבורה או חיצים.',
          'פקודה: כל טקסט צ׳אט, מאקרו או פקודת Mod.',
          'כפתור יכול לנצל יחידת תחמושת אחת בכל לחיצה, או להפחית מהכמות של החפץ שלו עצמו, כמו פצצה.',
          'הסרתם כפתור בטעות? לחצו על ״ביטול ההסרה״ בתפריט הלוח.',
        ],
      },
      macros: {
        heading: 'מאקרו',
        points: [
          'לחצו על ״יצירת מאקרו Action Deck״ בתחתית הלוח ובחרו כפתור מהרשימה.',
          'בחרו ״מאקרו״ עבור סרגל המאקרו שלכם, או ״פעולת אסימון״ כדי לראות אותו כשהאסימון נבחר.',
          'המאקרו מפעיל את הכפתור שבלוח, ולכן הוא ממשיך לעבוד גם אחרי שינוי שם או הזזה של הכפתור.',
        ],
      },
      packs: {
        heading: 'חבילות וגיליונות אחרים',
        points: [
          'כל מה ש-ActionDeck יודע על גיליון דמות נמצא בחבילה: המדורים שלו, כפתורי הגלגול שלו והמונים שלו.',
          'הקלידו !actiondeck pack list (שה״ם). ״כתיבה לדף מידע״ שם חבילה בדף מידע בשם ActionDeck Pack - <id> בפורמט JSON.',
          'שנו את ה-JSON, או כתבו חבילה חדשה לגיליון אחר, ואז לחצו על ״טעינה מדף מידע״.',
          'חבילה שנטענה עם אותו מזהה כמו חבילה מובנית מחליפה אותה עד שתסירו אותה.',
        ],
      },
      sharing: {
        heading: 'מי רואה לוח ומי משנה אותו',
        points: [
          'דף המידע של לוח משותף עם השחקנים ששולטים בדמות. השה״ם יכול להרחיב זאת בהגדרות.',
          'לוח משתנה רק דרך התפריטים בצ׳אט. דף המידע מצויר מחדש לפיהם, ולכן הקלדה בדף המידע לא משנה דבר.',
          'שחקן יכול ללחוץ על כפתורים, לשנות מונים וליצור מאקרו רק לדמויות שבשליטתו.',
          'Roll20 לא מאפשר ל-Mod לשים דפי מידע בתיקיות יומן. צרו תיקייה, גררו אליה את הלוחות פעם אחת, והם יישארו שם. התפריט הראשי מודיע לשה״ם אילו לוחות נמצאים מחוץ לה.',
        ],
      },
      convert: {
        heading: 'המרת שורות בגיליון',
        points: [
          'חבילה יכולה להכיל מתכונים שכותבים מחדש את השדות של שורה, כך שכפתור הגלגול של הגיליון עצמו שולח כרטיס שונה.',
          'פתחו כפתור בעזרת ״עריכה״ ולחצו על ״המרת שורה״ (שה״ם). ״החזרת שורה״ משחזר את השדות בדיוק.',
          'כרטיסי ActionDeck לא צריכים את זה. זה מיועד למי שמגלגל גם מהגיליון.',
        ],
      },
      commands: {
        heading: 'פקודות',
        intro: 'אפשר לעשות הכול מהתפריט. הפקודות מיועדות לפקודות מאקרו.',
        colCommand: 'פקודה',
        colDesc: 'מה היא עושה',
      },
      settings: {
        heading: 'הגדרות',
        intro: 'רק השה״ם יכול לשנות הגדרות.',
        colKey: 'הגדרה',
        colDesc: 'מה היא עושה',
      },
      languages: {
        heading: 'שפות',
        body: 'ActionDeck תומך בשפות האלה. השה״ם בוחר שפה בהגדרות. שמות של כפתורים ומדורים שמגיעים מחבילה נשארים באנגלית.',
        colLanguage: 'שפה',
        colNative: 'השם בשפה עצמה',
        colCode: 'קוד',
      },
      credits: {
        heading: 'קרדיטים',
        maintainer: 'נכתב על ידי',
      },
    },
  };

  // Hungarian (Magyar).
  var localeHu = {
    titles: {
      ready: 'Az ActionDeck készen áll',
      deck: 'Pakli: {character}',
      add: 'Hozzáadás ehhez: {character}',
      ammo: 'Melyik lőszer?',
      items: 'Melyik tárgyat számolja?',
      settings: 'ActionDeck-beállítások',
      help: 'ActionDeck-súgó',
      macros: 'ActionDeck-makrók',
      packs: 'ActionDeck-csomagok',
    },
    buttons: {
      manage: 'Kezelés',
      createDeck: 'Pakli létrehozása',
      help: 'Súgó',
      settings: 'Beállítások',
      rebuildAll: 'Minden pakli újrarajzolása',
      macros: 'Makrók',
      open: 'Pakli megnyitása',
      showInChat: 'Mutatás a chatben',
      add: 'Gomb hozzáadása',
      scan: 'Lap beolvasása',
      rebuild: 'Újrarajzolás',
      deleteDeck: 'Pakli törlése',
      edit: 'Szerkesztés',
      itemCounter: 'Egy tárgy',
      otherAttribute: 'Másik attribútum',
      commandButton: 'Parancsgomb',
      back: 'Vissza',
      addThis: 'Hozzáadás',
      useThis: 'Ezt használom',
      noAmmo: 'Nincs lőszer',
      rename: 'Átnevezés',
      regroup: 'Szakasz módosítása',
      remove: 'Eltávolítás',
      createMacro: 'Action Deck makró létrehozása',
      undo: 'Eltávolítás visszavonása',
      packs: 'Csomagok',
      addAll: 'Összes hozzáadása',
      convert: 'Sor átalakítása',
      revert: 'Sor visszaállítása',
      packExport: 'Írás handoutba',
      packLoad: 'Betöltés handoutból',
      packLoadNew: 'Másik csomag betöltése',
    },
    menu: {
      selected: 'Kijelölt tokenek',
      decks: 'Paklik',
      noDecks: 'Még nincs pakli. Jelölj ki egy tokent, és használd a Pakli létrehozása gombot.',
      folderMissing:
        'Ha együtt szeretnéd tartani a paklikat, hozz létre a naplóban egy {folder} nevű mappát, és húzd bele ezeket a paklikat: {decks}. A Roll20 nem engedi, hogy egy Mod naplóbejegyzéseket mozgasson.',
      folderOutside:
        'Még nincs a napló {folder} mappájában: {decks}. Húzd be őket; újrarajzoláskor is ott maradnak.',
    },
    prompts: {
      deleteDeck: 'Törlöd ezt a paklit és a handoutját?',
      no: 'Nem',
      yes: 'Igen',
      attrName: 'Az attribútum neve a lapon',
      label: 'Megjelenítendő név',
      command: 'Elküldendő chatszöveg vagy parancs',
      group: 'A szakasz neve',
      packId: 'Csomagazonosító a handout neve szerint',
    },
    deck: {
      stale: 'már nincs a lapon',
      ungrouped: 'Gombok',
      empty: 'Ebben a pakliban még nincs gomb. A KM ezzel a paranccsal adhat hozzá: {command}.',
      footer: 'A paklik kezeléséhez írd be: {command}.',
    },
    wizard: {
      fromSheet: 'A lapról ({pack})',
      noSections:
        'Ezen a lapon nincs olyan szakasz, amelyet az ActionDeck ismer. Lent adhatsz hozzá számlálókat és parancsgombokat.',
      checks: 'Próbák és mentődobások',
      ownCount: 'A tárgy saját darabszáma',
      counters: 'Számlálók',
      commands: 'Parancsok',
      noRows: 'A lapon nincs semmi ebben a szakaszban.',
      noItems: 'A lapon nincs megszámolható tárgy.',
    },
    entry: {
      kind: 'Fajta',
      kinds: {
        row: 'A lapról',
        check: 'Próba vagy mentődobás',
        resource: 'Számláló',
        command: 'Parancs',
      },
      group: 'Szakasz',
      mode: 'Ezzel dob',
      modeCard: 'ActionDeck-kártya',
      modeSheet: 'A lap saját dobása',
      ammo: 'Lőszert használ',
      ammoNone: 'Nincs',
      converted: 'Ez a sor át lett alakítva',
    },
    settings: {
      language: {
        label: 'Nyelv',
        help: 'A menük és a handoutok nyelve.',
      },
      wizardAccess: {
        label: 'Ki módosíthatja a paklikat',
        help: 'Csak a KM, vagy a játékosok is az általuk irányított karaktereknél.',
        options: { gm: 'Csak a KM', players: 'A KM és az irányító játékosok' },
      },
      macroAccess: {
        label: 'Ki hozhat létre makrókat',
        help: 'Csak a KM, vagy a játékosok is az általuk irányított karaktereknél.',
        options: { gm: 'Csak a KM', players: 'A KM és az irányító játékosok' },
      },
      visibility: {
        label: 'Ki látja a kártyákat',
        help: 'A lap saját suttogási beállítását követi, mindenkinek mutatja, vagy a KM-nek suttogja.',
        options: { sheet: 'Ahogy a lap megadja', public: 'Mindenki', gm: 'Csak a KM' },
      },
      speakAs: {
        label: 'A kártyák feladója',
        help: 'A karakter vagy az a játékos, aki megnyomta a gombot.',
        options: { character: 'A karakter', player: 'A játékos' },
      },
      injections: {
        label: 'A lap mezőibe írt sablonszöveg',
        help: 'Figyelembe veszi, ahogy a lap saját dobása teszi, vagy kiveszi a kártyákból.',
        options: { honour: 'Figyelembe veszi', strip: 'Kiveszi' },
      },
      pack: {
        label: 'Karakterlap',
        help: 'Melyik csomagot használja a játék. A Felismerés minden karakternél kideríti.',
        auto: 'Felismerés',
      },
      deckSync: {
        label: 'Új sorok a lapon',
        help: 'Ha új támadás vagy varázslat jelenik meg egy olyan szakaszban, amelyet egy pakli már használ: megkérdezi a KM-et, hozzáad egy gombot, vagy nem tesz semmit.',
        options: { ask: 'Megkérdezi a KM-et', auto: 'Gombot ad hozzá', off: 'Nem tesz semmit' },
      },
      deckSharing: {
        label: 'Ki lát egy paklit',
        help: 'A karaktert irányító játékosok, mindenki, aki a naplójában látja a karaktert, vagy minden játékos.',
        options: {
          controllers: 'Az irányító játékosok',
          journal: 'Ahogy a karakter a naplóban',
          all: 'Minden játékos',
        },
      },
      handoutEdit: {
        label: 'Ki szerkesztheti a pakli handoutját',
        help: 'A handout szövegének szerkesztése nem változtat a paklin, és a következő újrarajzoláskor elvész. Legjobb a Senki értéken hagyni.',
        options: { none: 'Senki', controllers: 'Az irányító játékosok' },
      },
      deckFolder: {
        label: 'Naplómappa a pakliknak',
        help: 'A napló mappája, amelyben a paklikat tartod. Az ActionDeck megmondja a KM-nek, mely paklik vannak rajta kívül. Hagyd üresen, ha nincs ilyen.',
      },
      deckName: {
        label: 'A pakli handoutjának neve',
        help: 'Az egyes paklik handoutjának neve. Tartalmaznia kell ezt: {character}.',
      },
    },
    help: {
      menu: 'Megnyitja a főmenüt.',
      help: 'Megjeleníti ezt a súgót.',
      settings: 'Megnyitja a beállításokat (KM).',
      create: 'Paklit hoz létre a kijelölt tokenekhez, a lapról feltöltve.',
      deck: 'Megnyitja egy karakter paklimenüjét.',
      show: 'Megmutatja egy pakli gombjait a chatben.',
      scan: 'Gombot ad hozzá a lap minden csapásához.',
      add: 'Gombot ad egy paklihoz.',
      rebuild: 'Újrarajzolja minden pakli handoutját.',
      use: 'Lefuttat egy pakligombot. A pakligombok és a makrók ezt küldik.',
      adjust: 'Módosít egy számlálót.',
      macro: 'Makrót vagy tokenakciót hoz létre egy pakligombhoz.',
      macros: 'Felsorolja az ActionDeck által készített makrókat (KM).',
      undo: 'Visszateszi a pakliból legutóbb eltávolított gombot.',
      convert:
        'Átírja a lap egy sorát a csomag egyik receptjével, így a lap saját dobása a módosított kártyát küldi (KM).',
      revert: 'Visszaállít egy átalakított sort az eredeti állapotába (KM).',
      pack: 'Felsorolja a csomagokat, handoutba ír egyet, handoutból betölt egyet, vagy eltávolít egy betöltöttet (KM).',
    },
    macro: {
      kindMacro: 'Makró',
      kindAction: 'Tokenakció',
      promptButton: 'Melyik gomb',
      promptKind: 'Létrehozás módja',
      none: 'Az ActionDeck még nem készített makrót.',
    },
    packs: {
      intro:
        'Egy csomag egy karakterlapot ír le. Írd a csomagot handoutba, ha el akarod olvasni vagy módosítani szeretnéd, majd töltsd vissza.',
      replaced: 'handoutból betöltve a beépített helyett',
      loaded: 'handoutból betöltve',
    },
    errors: {
      noEntry: 'Ez a gomb már nincs a pakliban.',
      noEntryHint: 'Nyisd meg újra a paklit, vagy távolítsd el a makrót, amely ezt küldte.',
      notYours: 'Nem te irányítod ezt a karaktert: {character}.',
      notAllowed: 'Nem módosíthatod ennek a karakternek a pakliját: {character}.',
      stale: '{name} már nincs a lapon.',
      noLayout: 'Az ActionDecknek nincs kártyaelrendezése ehhez a gombfajtához.',
      badAdjust: 'Számlálónál ezt használd: +1, -1 vagy =3.',
      macroNotAllowed: 'A KM nem engedélyezte a játékosoknak a makrók létrehozását.',
      macroFailed: 'A Roll20 nem hozta létre a makrót.',
      noCharacter: 'Nem található karakter.',
      noCharacterHint:
        'Jelölj ki egy tokent, amely egy karaktert képvisel, vagy adj meg egy karakternevet.',
      cannotAdd: 'Ezt nem sikerült hozzáadni.',
      gmOnly: 'Ezt csak a KM teheti meg.',
      badSetting: 'Ez nem érvényes beállítás vagy érték.',
      unknown: 'Ismeretlen parancs. Írd be: {command} help.',
      cannotConvert: 'Ez a sor nem alakítható át, vagy már át lett alakítva.',
      noPack: 'Nincs ilyen azonosítójú csomag.',
      badPack: 'A csomagot nem sikerült betölteni: {problem}.',
      badPackHint:
        'A handout neve ActionDeck Pack - <id> legyen, és JSON formában tartalmazza a csomagot.',
    },
    messages: {
      readyHint: 'Jelölj ki egy tokent, és a paklija létrehozásához írd be: {command}.',
      ammoNone: 'Elfogyott: {item}.',
      ammoUsed: 'Felhasználva: 1 {item}. Maradt: {left}.',
      sentToGm: 'A dobásodat a KM-nek suttogtuk.',
      atLimit: '{name} értéke már {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'A makró elkészült: {name}. A Gyűjtemény fülön találod, ahol bejelölheted a Sávban négyzetet.',
      actionMade: 'Tokenakció hozzáadva: {name} ({character}). Jelöld ki a tokent, hogy lásd.',
      rebuilt: 'Újrarajzolt paklik: {count}.',
      scanned: 'Hozzáadott gombok: {count}.',
      added: 'Hozzáadva: {name}.',
      deleted: '{character} paklija törölve.',
      converted: '{name} át lett alakítva. A Sor visszaállítása gombbal vonhatod vissza.',
      reverted: '{name} visszakerült az eredeti állapotába.',
      packExported: 'A csomag ebben a handoutban van: {name}.',
      packLoaded: 'Csomag betöltve: {name}.',
      rowAdded: '{name} bekerült {character} paklijába.',
      rowFound: '{character} lapján új sor van: {name}.',
    },
    handout: {
      versionLabel: 'Verzió',
      subtitle: 'Stream Deck a karakterlapodhoz',
      overview: {
        heading: 'Áttekintés',
        body: 'Az ActionDeck minden karakternek ad a naplóban egy gombokból álló handoutot: ez a paklija. Gondolj egy Stream Deck eszközre: minden gomb egyetlen nyomásra elvégez egy teljes feladatot. Egy gomb küldhet a lap aktuális adataiból épített támadáskártyát, elindíthatja a lap valamelyik saját dobását, módosíthat egy számlálót, például a Hőspontokat, vagy elküldhet bármilyen chatparancsot. A karaktert irányító játékosok a naplójukban látják a paklit.',
      },
      quickStart: {
        heading: 'Gyors kezdés',
        steps: [
          'Jelöld ki egy karakter tokenjét, és írd be: !actiondeck.',
          'Nyomd meg a Pakli létrehozása gombot. Az ActionDeck a lap minden csapásához hozzáad egy gombot.',
          'Nyomd meg a Pakli megnyitása gombot. Tartsd nyitva a handoutot a térkép mellett, és a gombjait megnyomva dobj.',
          'A Gomb hozzáadása gombbal varázslatokat, alkímiai tárgyakat, akciókat, próbákat, számlálókat és parancsgombokat adhatsz hozzá. Az Összes hozzáadása egy egész szakaszt felvesz.',
          'A gomb melletti Szerkesztés gombbal átnevezheted, áthelyezheted, vagy kiválaszthatod a lőszert, amelyet használ.',
        ],
      },
      buttons: {
        heading: 'A gombok fajtái',
        points: [
          'A lapról: támadás, varázslat, bomba, elixír, méreg, akció vagy a lap más sora. Az ActionDeck által épített kártyát küldi, vagy elindítja a lap saját dobását, ahogy a Szerkesztés alatt beállítottad.',
          'Próba vagy mentődobás: képzettség-, mentő-, tulajdonság- vagy Észlelés-dobás.',
          'Számláló: egy szám a lapon - és + gombbal, például Hőspontok vagy nyilak.',
          'Parancs: bármilyen chatszöveg, makró vagy Mod-parancs.',
          'Egy gomb minden nyomásra felhasználhat egy lőszert, vagy csökkentheti a saját tárgya darabszámát, ahogy egy bomba teszi.',
          'Véletlenül eltávolítottál egy gombot? Használd a paklimenü Eltávolítás visszavonása gombját.',
        ],
      },
      macros: {
        heading: 'Makrók',
        points: [
          'Nyomd meg a pakli alján az Action Deck makró létrehozása gombot, és válassz egy gombot a listából.',
          'Válaszd a Makró lehetőséget a makrósávodhoz, vagy a Tokenakció lehetőséget, ha akkor szeretnéd látni, amikor a token ki van jelölve.',
          'A makró a pakligombot futtatja, ezért akkor is működik, ha a gombot átnevezik vagy áthelyezik.',
        ],
      },
      packs: {
        heading: 'Csomagok és más lapok',
        points: [
          'Minden, amit az ActionDeck egy karakterlapról tud, egy csomagban van: a szakaszai, a dobógombjai és a számlálói.',
          'Írd be: !actiondeck pack list (KM). Az Írás handoutba gomb JSON formában egy ActionDeck Pack - <id> nevű handoutba teszi a csomagot.',
          'Módosítsd a JSON szöveget, vagy írj új csomagot egy másik laphoz, majd nyomd meg a Betöltés handoutból gombot.',
          'Egy betöltött csomag, amelynek az azonosítója megegyezik egy beépített csomagéval, felváltja azt, amíg el nem távolítod.',
        ],
      },
      sharing: {
        heading: 'Ki lát és ki módosít egy paklit',
        points: [
          'A pakli handoutja a karaktert irányító játékosokkal van megosztva. A KM ezt a beállításokban bővítheti.',
          'A paklit csak a varázsló módosítja. A handout ebből rajzolódik újra, ezért a handoutba gépelés semmit sem változtat.',
          'Egy játékos csak az általa irányított karaktereknél nyomhat gombokat, módosíthat számlálókat és készíthet makrókat.',
          'A Roll20 nem engedi, hogy egy Mod handoutokat tegyen naplómappákba. Hozz létre egy mappát, húzd bele egyszer a paklikat, és ott maradnak. A főmenü megmondja a KM-nek, mely paklik vannak rajta kívül.',
        ],
      },
      convert: {
        heading: 'A lap sorainak átalakítása',
        points: [
          'Egy csomag tartalmazhat recepteket, amelyek átírják egy sor mezőit, így a lap saját dobógombja módosított kártyát küld.',
          'Nyiss meg egy gombot a Szerkesztés gombbal, és nyomd meg a Sor átalakítása gombot (KM). A Sor visszaállítása pontosan visszaállítja a mezőket.',
          'Az ActionDeck-kártyákhoz erre nincs szükség. Azoknak való, akik a lapról is dobnak.',
        ],
      },
      commands: {
        heading: 'Parancsok',
        intro: 'Minden elvégezhető a menüből. A parancsok makrókhoz valók.',
        colCommand: 'Parancs',
        colDesc: 'Mit csinál',
      },
      settings: {
        heading: 'Beállítások',
        intro: 'A beállításokat csak a KM módosíthatja.',
        colKey: 'Beállítás',
        colDesc: 'Mit csinál',
      },
      languages: {
        heading: 'Nyelvek',
        body: 'Az ActionDeck ezeken a nyelveken beszél. A KM a beállításokban választ egyet. A csomagból származó gomb- és szakasznevek angolul maradnak.',
        colLanguage: 'Nyelv',
        colNative: 'Saját név',
        colCode: 'Kód',
      },
      credits: {
        heading: 'Köszönet',
        maintainer: 'Írta',
      },
    },
  };

  // Italiano (Italian).
  var localeIt = {
    titles: {
      ready: 'ActionDeck è pronto',
      deck: 'Pannello: {character}',
      add: 'Aggiungi a {character}',
      ammo: 'Quali munizioni?',
      items: 'Quale oggetto contare?',
      settings: 'Impostazioni di ActionDeck',
      help: 'Guida di ActionDeck',
      macros: 'Macro di ActionDeck',
      packs: 'Pacchetti di ActionDeck',
    },
    buttons: {
      manage: 'Gestisci',
      createDeck: 'Crea pannello',
      help: 'Guida',
      settings: 'Impostazioni',
      rebuildAll: 'Ridisegna tutti',
      macros: 'Macro',
      open: 'Apri pannello',
      showInChat: 'Mostra in chat',
      add: 'Aggiungi un pulsante',
      scan: 'Leggi la scheda',
      rebuild: 'Ridisegna',
      deleteDeck: 'Elimina pannello',
      edit: 'Modifica',
      itemCounter: 'Un oggetto',
      otherAttribute: 'Un altro attributo',
      commandButton: 'Un pulsante di comando',
      back: 'Indietro',
      addThis: 'Aggiungi',
      useThis: 'Usa queste',
      noAmmo: 'Nessuna munizione',
      rename: 'Rinomina',
      regroup: 'Cambia sezione',
      remove: 'Rimuovi',
      createMacro: 'Crea una macro Action Deck',
      undo: 'Annulla rimozione',
      packs: 'Pacchetti',
      addAll: 'Aggiungi tutto',
      convert: 'Converti riga',
      revert: 'Ripristina riga',
      packExport: 'Scrivi su handout',
      packLoad: 'Carica da handout',
      packLoadNew: 'Carica un altro pacchetto',
    },
    menu: {
      selected: 'Token selezionati',
      decks: 'Pannelli',
      noDecks: 'Ancora nessun pannello. Seleziona un token e usa Crea pannello.',
      folderMissing:
        'Per tenere insieme i pannelli, crea nel diario una cartella chiamata {folder} e trascinaci questi pannelli: {decks}. Roll20 non permette a un Mod di spostare le voci del diario.',
      folderOutside:
        'Non ancora nella cartella {folder} del diario: {decks}. Trascinali dentro; restano lì quando vengono ridisegnati.',
    },
    prompts: {
      deleteDeck: 'Eliminare questo pannello e il suo handout?',
      no: 'No',
      yes: 'Sì',
      attrName: "Nome dell'attributo sulla scheda",
      label: 'Nome da mostrare',
      command: 'Testo o comando da inviare in chat',
      group: 'Nome della sezione',
      packId: "ID del pacchetto come nel nome dell'handout",
    },
    deck: {
      stale: 'non è più sulla scheda',
      ungrouped: 'Pulsanti',
      empty: 'Questo pannello non ha ancora pulsanti. Il GM può aggiungerne con {command}.',
      footer: 'Scrivi {command} per gestire i pannelli.',
    },
    wizard: {
      fromSheet: 'Dalla scheda ({pack})',
      noSections:
        'Questa scheda non ha sezioni che ActionDeck conosce. Aggiungi contatori e pulsanti di comando qui sotto.',
      checks: 'Prove e tiri salvezza',
      ownCount: 'La quantità di questo stesso oggetto',
      counters: 'Contatori',
      commands: 'Comandi',
      noRows: 'La scheda non ha nulla in questa sezione.',
      noItems: 'La scheda non ha oggetti da contare.',
    },
    entry: {
      kind: 'Tipo',
      kinds: {
        row: 'Dalla scheda',
        check: 'Prova o tiro salvezza',
        resource: 'Contatore',
        command: 'Comando',
      },
      group: 'Sezione',
      mode: 'Tira con',
      modeCard: 'Carta ActionDeck',
      modeSheet: 'Il tiro della scheda',
      ammo: 'Usa munizioni',
      ammoNone: 'Nessuna',
      converted: 'Questa riga è stata convertita',
    },
    settings: {
      language: {
        label: 'Lingua',
        help: 'Lingua dei menu e degli handout.',
      },
      wizardAccess: {
        label: 'Chi può modificare i pannelli',
        help: 'Solo il GM, o anche i giocatori per i personaggi che controllano.',
        options: { gm: 'Solo il GM', players: 'Il GM e i giocatori che controllano' },
      },
      macroAccess: {
        label: 'Chi può creare macro',
        help: 'Solo il GM, o anche i giocatori per i personaggi che controllano.',
        options: { gm: 'Solo il GM', players: 'Il GM e i giocatori che controllano' },
      },
      visibility: {
        label: 'Chi vede le carte',
        help: "Seguire l'impostazione di sussurro della scheda, mostrarle a tutti, o sussurrarle al GM.",
        options: { sheet: 'Come dice la scheda', public: 'Tutti', gm: 'Solo il GM' },
      },
      speakAs: {
        label: 'Le carte sono pubblicate come',
        help: 'Il personaggio o il giocatore che ha premuto il pulsante.',
        options: { character: 'Il personaggio', player: 'Il giocatore' },
      },
      injections: {
        label: 'Testo di template scritto nei campi della scheda',
        help: 'Rispettarlo come fa il tiro della scheda, o toglierlo dalle carte.',
        options: { honour: 'Rispettalo', strip: 'Toglilo' },
      },
      pack: {
        label: 'Scheda del personaggio',
        help: 'Quale pacchetto usa la partita. Rileva lo stabilisce per ogni personaggio.',
        auto: 'Rileva',
      },
      deckSync: {
        label: 'Nuove righe sulla scheda',
        help: 'Quando un nuovo attacco o incantesimo compare in una sezione già usata da un pannello: chiedere al GM, aggiungere un pulsante, o non fare nulla.',
        options: { ask: 'Chiedi al GM', auto: 'Aggiungi un pulsante', off: 'Non fare nulla' },
      },
      deckSharing: {
        label: 'Chi vede un pannello',
        help: 'Chi controlla il personaggio, tutti quelli che vedono il personaggio nel loro diario, o tutti i giocatori.',
        options: {
          controllers: 'Chi lo controlla',
          journal: 'Come il personaggio nel diario',
          all: 'Tutti i giocatori',
        },
      },
      handoutEdit: {
        label: "Chi può modificare l'handout del pannello",
        help: "Le modifiche al testo dell'handout non cambiano il pannello e si perdono quando viene ridisegnato. Meglio lasciare Nessuno.",
        options: { none: 'Nessuno', controllers: 'Chi lo controlla' },
      },
      deckFolder: {
        label: 'Cartella del diario per i pannelli',
        help: 'La cartella del diario in cui tieni i pannelli. ActionDeck dice al GM quali pannelli ne sono fuori. Lascia vuoto per nessuna.',
      },
      deckName: {
        label: "Nome dell'handout del pannello",
        help: 'Nome di ogni handout di pannello. Deve contenere {character}.',
      },
    },
    help: {
      menu: 'Apre il menu principale.',
      help: 'Mostra questa guida.',
      settings: 'Apre le impostazioni (GM).',
      create: 'Crea un pannello per i token selezionati, riempito dalla scheda.',
      deck: 'Apre il menu del pannello di un personaggio.',
      show: 'Mostra in chat i pulsanti di un pannello.',
      scan: 'Aggiunge un pulsante per ogni Colpo sulla scheda.',
      add: 'Aggiunge un pulsante a un pannello.',
      rebuild: 'Ridisegna tutti gli handout dei pannelli.',
      use: 'Esegue un pulsante del pannello. I pulsanti dei pannelli e le macro inviano questo.',
      adjust: 'Cambia un contatore.',
      macro: "Crea una macro o un'azione token per un pulsante del pannello.",
      macros: 'Elenca le macro create da ActionDeck (GM).',
      undo: "Rimette l'ultimo pulsante rimosso da un pannello.",
      convert:
        'Riscrive una riga della scheda con una ricetta del pacchetto, così il tiro della scheda pubblica la carta modificata (GM).',
      revert: "Riporta una riga convertita com'era (GM).",
      pack: 'Elenca i pacchetti, ne scrive uno su un handout, ne carica uno da un handout, o ne rimuove uno caricato (GM).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Azione token',
      promptButton: 'Quale pulsante',
      promptKind: 'Crea come',
      none: 'ActionDeck non ha ancora creato macro.',
    },
    packs: {
      intro:
        'Un pacchetto descrive una scheda del personaggio. Scrivi un pacchetto su un handout per leggerlo o modificarlo, poi ricaricalo.',
      replaced: 'caricato da un handout al posto di quello integrato',
      loaded: 'caricato da un handout',
    },
    errors: {
      noEntry: 'Quel pulsante non è più sul pannello.',
      noEntryHint: 'Riapri il pannello, o elimina la macro che ha inviato questo.',
      notYours: 'Non controlli {character}.',
      notAllowed: 'Non puoi modificare il pannello di {character}.',
      stale: '{name} non è più sulla scheda.',
      noLayout: 'ActionDeck non ha un layout di carta per questo tipo di pulsante.',
      badAdjust: 'Su un contatore usa: +1, -1 o =3.',
      macroNotAllowed: 'Il GM non ha permesso ai giocatori di creare macro.',
      macroFailed: 'Roll20 non ha voluto creare la macro.',
      noCharacter: 'Nessun personaggio trovato.',
      noCharacterHint:
        'Seleziona un token che rappresenta un personaggio, o indica il nome di un personaggio.',
      cannotAdd: 'Non è stato possibile aggiungerlo.',
      gmOnly: 'Solo il GM può farlo.',
      badSetting: 'Impostazione o valore non valido.',
      unknown: 'Comando sconosciuto. Scrivi {command} help.',
      cannotConvert: 'Quella riga non può essere convertita, o lo è già stata.',
      noPack: 'Non esiste un pacchetto con questo ID.',
      badPack: 'Non è stato possibile caricare il pacchetto: {problem}.',
      badPackHint:
        "L'handout deve chiamarsi ActionDeck Pack - <id> e contenere il pacchetto in JSON.",
    },
    messages: {
      readyHint: 'Seleziona un token e scrivi {command} per creare il suo pannello.',
      ammoNone: 'Nessun {item} rimasto.',
      ammoUsed: 'Usato 1 {item}. Ne restano {left}.',
      sentToGm: 'Il tuo tiro è stato sussurrato al GM.',
      atLimit: '{name} è già a {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Macro {name} creata. La trovi nella scheda Collezione, dove puoi spuntare Nella barra.',
      actionMade: 'Azione token {name} aggiunta a {character}. Seleziona il token per vederla.',
      rebuilt: 'Pannelli ridisegnati: {count}.',
      scanned: 'Pulsanti aggiunti: {count}.',
      added: 'Aggiunto: {name}.',
      deleted: 'Il pannello di {character} è stato eliminato.',
      converted: 'Riga convertita: {name}. Usa Ripristina riga per annullare.',
      reverted: "Riga riportata com'era: {name}.",
      packExported: "Il pacchetto è nell'handout {name}.",
      packLoaded: 'Pacchetto caricato: {name}.',
      rowAdded: 'Aggiunto al pannello di {character}: {name}.',
      rowFound: '{character} ha una nuova riga sulla scheda: {name}.',
    },
    handout: {
      versionLabel: 'Versione',
      subtitle: 'Uno Stream Deck per la tua scheda del personaggio',
      overview: {
        heading: 'Panoramica',
        body: 'ActionDeck dà a ogni personaggio un handout del diario pieno di pulsanti: il suo pannello. Pensa a uno Stream Deck: ogni pulsante fa un intero lavoro con una sola pressione. Un pulsante può pubblicare una carta di attacco costruita dalla scheda attuale, lanciare uno dei tiri della scheda, cambiare un contatore come i Punti Eroe, o inviare qualsiasi comando di chat. I giocatori che controllano il personaggio vedono il pannello nel loro diario.',
      },
      quickStart: {
        heading: 'Avvio rapido',
        steps: [
          'Seleziona il token di un personaggio e scrivi !actiondeck.',
          'Premi Crea pannello. ActionDeck aggiunge un pulsante per ogni Colpo sulla scheda.',
          "Premi Apri pannello. Tieni l'handout aperto accanto alla mappa e premi i suoi pulsanti per tirare.",
          'Usa Aggiungi un pulsante per aggiungere incantesimi, oggetti alchemici, azioni, prove, contatori e pulsanti di comando. Aggiungi tutto prende una sezione intera.',
          'Usa Modifica accanto a un pulsante per rinominarlo, spostarlo, o scegliere le munizioni che usa.',
        ],
      },
      buttons: {
        heading: 'Tipi di pulsante',
        points: [
          "Dalla scheda: un attacco, un incantesimo, una bomba, un elisir, un veleno, un'azione o un'altra riga della scheda. Pubblica una carta costruita da ActionDeck, o lancia il tiro della scheda, come scelto in Modifica.",
          'Prova o tiro salvezza: un tiro di abilità, di salvezza, di caratteristica o di Percezione.',
          'Contatore: un numero sulla scheda con pulsanti - e +, come i Punti Eroe o le frecce.',
          'Comando: qualsiasi testo di chat, macro o comando di Mod.',
          'Un pulsante può usare una munizione a ogni pressione, o scalare il proprio oggetto, come fa una bomba.',
          'Hai rimosso un pulsante per errore? Usa Annulla rimozione nel menu del pannello.',
        ],
      },
      macros: {
        heading: 'Macro',
        points: [
          'Premi Crea una macro Action Deck in fondo a un pannello e scegli un pulsante dalla lista.',
          'Scegli Macro per la tua barra delle macro, o Azione token per vederla quando il token è selezionato.',
          'La macro esegue il pulsante del pannello, quindi continua a funzionare quando il pulsante viene rinominato o spostato.',
        ],
      },
      packs: {
        heading: 'Pacchetti e altre schede',
        points: [
          'Tutto ciò che ActionDeck sa di una scheda del personaggio è in un pacchetto: le sue sezioni, i suoi pulsanti di tiro e i suoi contatori.',
          'Scrivi !actiondeck pack list (GM). Scrivi su handout mette un pacchetto in un handout chiamato ActionDeck Pack - <id> in JSON.',
          "Modifica il JSON, o scrivi un nuovo pacchetto per un'altra scheda, poi premi Carica da handout.",
          'Un pacchetto caricato con lo stesso ID di uno integrato lo sostituisce finché non lo rimuovi.',
        ],
      },
      sharing: {
        heading: 'Chi vede e modifica un pannello',
        points: [
          "L'handout di un pannello è condiviso con i giocatori che controllano il personaggio. Il GM può allargare la condivisione nelle impostazioni.",
          "Solo la procedura guidata modifica un pannello. L'handout viene ridisegnato a partire da essa, quindi scrivere nell'handout non cambia nulla.",
          'Un giocatore può solo premere pulsanti, cambiare contatori e creare macro per i personaggi che controlla.',
          'Roll20 non permette a un Mod di mettere gli handout nelle cartelle del diario. Crea una cartella, trascinaci i pannelli una volta, e restano lì. Il menu principale dice al GM quali pannelli ne sono fuori.',
        ],
      },
      convert: {
        heading: 'Convertire righe della scheda',
        points: [
          'Un pacchetto può contenere ricette che riscrivono i campi di una riga, così il pulsante di tiro della scheda pubblica una carta modificata.',
          'Apri un pulsante con Modifica e premi Converti riga (GM). Ripristina riga rimette i campi esattamente come erano.',
          'Le carte di ActionDeck non ne hanno bisogno. Serve a chi tira anche dalla scheda.',
        ],
      },
      commands: {
        heading: 'Comandi',
        intro: 'Si può fare tutto dal menu. I comandi servono per le macro.',
        colCommand: 'Comando',
        colDesc: 'Che cosa fa',
      },
      settings: {
        heading: 'Impostazioni',
        intro: 'Solo il GM può cambiare le impostazioni.',
        colKey: 'Impostazione',
        colDesc: 'Che cosa fa',
      },
      languages: {
        heading: 'Lingue',
        body: 'ActionDeck parla queste lingue. Il GM ne sceglie una nelle impostazioni. I nomi di pulsanti e sezioni che vengono da un pacchetto restano in inglese.',
        colLanguage: 'Lingua',
        colNative: 'Nome nella lingua',
        colCode: 'Codice',
      },
      credits: {
        heading: 'Crediti',
        maintainer: 'Scritto da',
      },
    },
  };

  // Japanese
  var localeJa = {
    titles: {
      ready: 'ActionDeck の準備ができました',
      deck: 'デッキ：{character}',
      add: '{character} に追加',
      ammo: 'どの矢弾を使いますか？',
      items: 'どのアイテムを数えますか？',
      settings: 'ActionDeck の設定',
      help: 'ActionDeck のヘルプ',
      macros: 'ActionDeck のマクロ',
      packs: 'ActionDeck のパック',
    },
    buttons: {
      manage: '管理',
      createDeck: 'デッキを作成',
      help: 'ヘルプ',
      settings: '設定',
      rebuildAll: '全デッキを再描画',
      macros: 'マクロ',
      open: 'デッキを開く',
      showInChat: 'チャットに表示',
      add: 'ボタンを追加',
      scan: 'シートを読み取る',
      rebuild: '再描画',
      deleteDeck: 'デッキを削除',
      edit: '編集',
      itemCounter: 'アイテム',
      otherAttribute: '別の属性',
      commandButton: 'コマンドボタン',
      back: '戻る',
      addThis: '追加',
      useThis: 'これを使う',
      noAmmo: '矢弾なし',
      rename: '名前を変更',
      regroup: 'セクションを変更',
      remove: '取り除く',
      createMacro: 'Action Deck マクロを作成',
      undo: '取り除きを元に戻す',
      packs: 'パック',
      addAll: 'すべて追加',
      convert: '行を変換',
      revert: '行を元に戻す',
      packExport: 'ハンドアウトに書き出す',
      packLoad: 'ハンドアウトから読み込む',
      packLoadNew: '別のパックを読み込む',
    },
    menu: {
      selected: '選択中のトークン',
      decks: 'デッキ',
      noDecks: 'デッキはまだありません。トークンを選択して「デッキを作成」を押してください。',
      folderMissing:
        'デッキをまとめておくには、ジャーナルに {folder} という名前のフォルダを作り、次のデッキをドラッグして入れてください：{decks}。Roll20 では Mod がジャーナルの項目を移動できません。',
      folderOutside:
        'ジャーナルのフォルダ {folder} にまだ入っていません：{decks}。ドラッグして入れてください。再描画してもそこに残ります。',
    },
    prompts: {
      deleteDeck: 'このデッキとそのハンドアウトを削除しますか？',
      no: 'いいえ',
      yes: 'はい',
      attrName: 'シート上の属性名',
      label: '表示する名前',
      command: '送信するチャット文またはコマンド',
      group: 'セクション名',
      packId: 'パック ID（ハンドアウト名にあるもの）',
    },
    deck: {
      stale: 'シートにもうありません',
      ungrouped: 'ボタン',
      empty: 'このデッキにはまだボタンがありません。GM は {command} で追加できます。',
      footer: 'デッキを管理するには {command} と入力します。',
    },
    wizard: {
      fromSheet: 'シートから（{pack}）',
      noSections:
        'このシートには ActionDeck が知っているセクションがありません。下でカウンターとコマンドボタンを追加してください。',
      checks: '判定とセーヴ',
      ownCount: 'このアイテム自身の個数',
      counters: 'カウンター',
      commands: 'コマンド',
      noRows: 'シートのこのセクションには何もありません。',
      noItems: 'シートに数えられるアイテムがありません。',
    },
    entry: {
      kind: '種類',
      kinds: {
        row: 'シートから',
        check: '判定またはセーヴ',
        resource: 'カウンター',
        command: 'コマンド',
      },
      group: 'セクション',
      mode: 'ロール方法',
      modeCard: 'ActionDeck のカード',
      modeSheet: 'シート自身のロール',
      ammo: '使う矢弾',
      ammoNone: 'なし',
      converted: 'この行は変換済みです',
    },
    settings: {
      language: {
        label: '言語',
        help: 'メニューとハンドアウトの言語です。',
      },
      wizardAccess: {
        label: 'デッキを変更できる人',
        help: 'GM のみ、または自分が操作するキャラクターについてはプレイヤーも。',
        options: { gm: 'GM のみ', players: 'GM と操作するプレイヤー' },
      },
      macroAccess: {
        label: 'マクロを作成できる人',
        help: 'GM のみ、または自分が操作するキャラクターについてはプレイヤーも。',
        options: { gm: 'GM のみ', players: 'GM と操作するプレイヤー' },
      },
      visibility: {
        label: 'カードが見える人',
        help: 'シート自身のささやき設定に従う、全員に見せる、または GM にささやく。',
        options: { sheet: 'シートの設定どおり', public: '全員', gm: 'GM のみ' },
      },
      speakAs: {
        label: 'カードの発言者',
        help: 'キャラクター、またはボタンを押したプレイヤー。',
        options: { character: 'キャラクター', player: 'プレイヤー' },
      },
      injections: {
        label: 'シートの欄に入力されたテンプレート文',
        help: 'シート自身のロールと同じように反映するか、カードから取り除くか。',
        options: { honour: '反映する', strip: '取り除く' },
      },
      pack: {
        label: 'キャラクターシート',
        help: 'このゲームで使うパックです。「自動判別」はキャラクターごとに判別します。',
        auto: '自動判別',
      },
      deckSync: {
        label: 'シートの新しい行',
        help: 'デッキが使っているセクションに新しい攻撃や呪文が現れたとき：GM に尋ねる、ボタンを追加する、または何もしない。',
        options: { ask: 'GM に尋ねる', auto: 'ボタンを追加する', off: '何もしない' },
      },
      deckSharing: {
        label: 'デッキが見える人',
        help: 'キャラクターを操作する人、ジャーナルでそのキャラクターが見える全員、または全プレイヤー。',
        options: {
          controllers: '操作する人',
          journal: 'キャラクターのジャーナルと同じ',
          all: '全プレイヤー',
        },
      },
      handoutEdit: {
        label: 'デッキのハンドアウトを編集できる人',
        help: 'ハンドアウトの文を編集してもデッキは変わらず、次の再描画で消えます。「なし」のままにすることをおすすめします。',
        options: { none: 'なし', controllers: '操作する人' },
      },
      deckFolder: {
        label: 'デッキ用のジャーナルフォルダ',
        help: 'デッキを入れておくジャーナルのフォルダです。ActionDeck はフォルダの外にあるデッキを GM に知らせます。使わない場合は空にします。',
      },
      deckName: {
        label: 'デッキのハンドアウト名',
        help: '各デッキのハンドアウトの名前です。{character} を含める必要があります。',
      },
    },
    help: {
      menu: 'メインメニューを開きます。',
      help: 'このヘルプを表示します。',
      settings: '設定を開きます（GM）。',
      create: '選択中のトークンのデッキを作成し、シートの内容で埋めます。',
      deck: 'キャラクターのデッキメニューを開きます。',
      show: 'デッキのボタンをチャットに表示します。',
      scan: 'シートにある打撃ごとにボタンを追加します。',
      add: 'デッキにボタンを追加します。',
      rebuild: 'すべてのデッキのハンドアウトを再描画します。',
      use: 'デッキのボタンを実行します。デッキのボタンとマクロがこれを送信します。',
      adjust: 'カウンターを変更します。',
      macro: 'デッキのボタンのマクロまたはトークンアクションを作成します。',
      macros: 'ActionDeck が作成したマクロを一覧表示します（GM）。',
      undo: 'デッキから最後に取り除いたボタンを元に戻します。',
      convert:
        'パックのレシピでシートの行を書き換え、シート自身のロールが変更後のカードを出すようにします（GM）。',
      revert: '変換した行を元の状態に戻します（GM）。',
      pack: 'パックの一覧表示、ハンドアウトへの書き出し、ハンドアウトからの読み込み、読み込んだパックの削除を行います（GM）。',
    },
    macro: {
      kindMacro: 'マクロ',
      kindAction: 'トークンアクション',
      promptButton: 'どのボタン',
      promptKind: '作成する種類',
      none: 'ActionDeck はまだマクロを作成していません。',
    },
    packs: {
      intro:
        'パックは 1 種類のキャラクターシートを記述したものです。パックをハンドアウトに書き出して読んだり変更したりし、そのあと読み込み直します。',
      replaced: '組み込みのものに代えてハンドアウトから読み込み済み',
      loaded: 'ハンドアウトから読み込み済み',
    },
    errors: {
      noEntry: 'そのボタンはもうデッキにありません。',
      noEntryHint: 'デッキを開き直すか、これを送信したマクロを削除してください。',
      notYours: 'あなたは {character} を操作していません。',
      notAllowed: '{character} のデッキを変更することはできません。',
      stale: '{name} はシートにもうありません。',
      noLayout: 'ActionDeck にはこの種類のボタン用のカードレイアウトがありません。',
      badAdjust: 'カウンターには +1、-1 または =3 を使ってください。',
      macroNotAllowed: 'GM はプレイヤーによるマクロの作成を許可していません。',
      macroFailed: 'Roll20 がマクロを作成できませんでした。',
      noCharacter: 'キャラクターが見つかりません。',
      noCharacterHint: 'キャラクターを表すトークンを選択するか、キャラクター名を指定してください。',
      cannotAdd: '追加できませんでした。',
      gmOnly: 'それができるのは GM だけです。',
      badSetting: '有効な設定または値ではありません。',
      unknown: '不明なコマンドです。{command} help と入力してください。',
      cannotConvert: 'その行は変換できないか、すでに変換済みです。',
      noPack: 'その ID のパックはありません。',
      badPack: 'パックを読み込めませんでした：{problem}。',
      badPackHint:
        'ハンドアウトの名前は ActionDeck Pack - <id> とし、パックを JSON で入れておく必要があります。',
    },
    messages: {
      readyHint: 'トークンを選択して {command} と入力すると、そのデッキを作成できます。',
      ammoNone: '{item} が残っていません。',
      ammoUsed: '{item} を 1 つ使いました。残り {left}。',
      sentToGm: 'あなたのロールは GM にささやかれました。',
      atLimit: '{name} はすでに {value} です。',
      adjusted: '{name}：{value}',
      macroMade:
        'マクロ {name} を作成しました。コレクション（Collection）タブにあり、そこで「バーに表示」（In Bar）にチェックを入れられます。',
      actionMade:
        'トークンアクション {name} を {character} に追加しました。トークンを選択すると表示されます。',
      rebuilt: '再描画したデッキ：{count}。',
      scanned: '追加したボタン：{count}。',
      added: '{name} を追加しました。',
      deleted: '{character} のデッキを削除しました。',
      converted: '{name} を変換しました。取り消すには「行を元に戻す」を使います。',
      reverted: '{name} を元の状態に戻しました。',
      packExported: 'パックはハンドアウト {name} にあります。',
      packLoaded: 'パックを読み込みました：{name}。',
      rowAdded: '{name} を {character} のデッキに追加しました。',
      rowFound: '{character} のシートに新しい行があります：{name}。',
    },
    handout: {
      versionLabel: 'バージョン',
      subtitle: 'キャラクターシートのための Stream Deck',
      overview: {
        heading: '概要',
        body: 'ActionDeck は、キャラクターごとにボタンを並べたジャーナルのハンドアウトを用意します。これがそのキャラクターのデッキです。Stream Deck を思い浮かべてください。ボタンを 1 回押すだけで、ひとまとまりの作業が済みます。ボタンは、現在のシートから作った攻撃カードを出したり、シート自身のロールを実行したり、ヒーロー・ポイントなどのカウンターを変更したり、任意のチャットコマンドを送信したりできます。キャラクターを操作するプレイヤーは、自分のジャーナルでデッキを見られます。',
      },
      quickStart: {
        heading: 'クイックスタート',
        steps: [
          'キャラクターのトークンを選択して !actiondeck と入力します。',
          '「デッキを作成」を押します。ActionDeck がシートにある打撃ごとにボタンを追加します。',
          '「デッキを開く」を押します。ハンドアウトをマップの横に開いたままにして、ボタンを押してロールします。',
          '「ボタンを追加」で呪文、錬金術アイテム、アクション、判定、カウンター、コマンドボタンを追加します。「すべて追加」はセクション全体を追加します。',
          'ボタンの横の「編集」で、名前の変更、移動、使う矢弾の選択ができます。',
        ],
      },
      buttons: {
        heading: 'ボタンの種類',
        points: [
          'シートから：攻撃、呪文、爆弾、霊薬、毒、アクションなど、シート上の行です。「編集」での選択に応じて、ActionDeck が作ったカードを出すか、シート自身のロールを実行します。',
          '判定またはセーヴ：技能、セーヴ、能力値、〈知覚〉のロールです。',
          'カウンター：- と + のボタンが付いたシート上の数値です。ヒーロー・ポイントや矢などに使います。',
          'コマンド：任意のチャット文、マクロ、Mod のコマンドです。',
          'ボタンは、押すたびに矢弾を 1 つ使うようにも、爆弾のように自身のアイテムの個数を減らすようにもできます。',
          '間違えてボタンを取り除いたときは、デッキメニューの「取り除きを元に戻す」を使います。',
        ],
      },
      macros: {
        heading: 'マクロ',
        points: [
          'デッキの一番下にある「Action Deck マクロを作成」を押し、一覧からボタンを選びます。',
          'マクロバーに置くなら「マクロ」、トークンの選択中に表示するなら「トークンアクション」を選びます。',
          'マクロはデッキのボタンを実行するので、ボタンの名前を変えたり移動したりしても動き続けます。',
        ],
      },
      packs: {
        heading: 'パックとほかのシート',
        points: [
          'ActionDeck がキャラクターシートについて知っていることは、すべてパックに入っています。セクション、ロールボタン、カウンターです。',
          '!actiondeck pack list と入力します（GM）。「ハンドアウトに書き出す」は、パックを ActionDeck Pack - <id> という名前のハンドアウトに JSON で入れます。',
          'JSON を変更するか、別のシート用に新しいパックを書いてから、「ハンドアウトから読み込む」を押します。',
          '組み込みのパックと同じ ID のパックを読み込むと、削除するまでそれが組み込みのパックの代わりになります。',
        ],
      },
      sharing: {
        heading: 'デッキを見られる人と変更できる人',
        points: [
          'デッキのハンドアウトは、キャラクターを操作するプレイヤーと共有されます。GM は設定でこの範囲を広げられます。',
          'デッキを変更できるのはチャットのメニューだけです。ハンドアウトはデッキをもとに再描画されるので、ハンドアウトに書き込んでも何も変わりません。',
          'プレイヤーは、自分が操作するキャラクターについてのみ、ボタンを押し、カウンターを変更し、マクロを作成できます。',
          'Roll20 では Mod がハンドアウトをジャーナルのフォルダに入れられません。フォルダを作って一度デッキをドラッグして入れれば、そこに残ります。メインメニューは、フォルダの外にあるデッキを GM に知らせます。',
        ],
      },
      convert: {
        heading: 'シートの行の変換',
        points: [
          'パックには、行の欄を書き換えるレシピを入れられます。これにより、シート自身のロールボタンが変更後のカードを出します。',
          '「編集」でボタンを開き、「行を変換」を押します（GM）。「行を元に戻す」は欄を正確に元どおりにします。',
          'ActionDeck のカードにこの操作は必要ありません。シートからもロールする人のための機能です。',
        ],
      },
      commands: {
        heading: 'コマンド',
        intro: 'すべての操作はメニューからできます。コマンドはマクロ用です。',
        colCommand: 'コマンド',
        colDesc: '内容',
      },
      settings: {
        heading: '設定',
        intro: '設定を変更できるのは GM だけです。',
        colKey: '設定',
        colDesc: '内容',
      },
      languages: {
        heading: '言語',
        body: 'ActionDeck は次の言語に対応しています。GM が設定で 1 つ選びます。パックに由来するボタン名とセクション名は英語のままです。',
        colLanguage: '言語',
        colNative: '現地語名',
        colCode: 'コード',
      },
      credits: {
        heading: 'クレジット',
        maintainer: '作者',
      },
    },
  };

  // Korean
  var localeKo = {
    titles: {
      ready: 'ActionDeck 준비 완료',
      deck: '덱: {character}',
      add: '{character}에 추가',
      ammo: '어떤 탄약을 쓸까요?',
      items: '어떤 아이템을 셀까요?',
      settings: 'ActionDeck 설정',
      help: 'ActionDeck 도움말',
      macros: 'ActionDeck 매크로',
      packs: 'ActionDeck 팩',
    },
    buttons: {
      manage: '관리',
      createDeck: '덱 만들기',
      help: '도움말',
      settings: '설정',
      rebuildAll: '모든 덱 다시 그리기',
      macros: '매크로',
      open: '덱 열기',
      showInChat: '채팅에 표시',
      add: '버튼 추가',
      scan: '시트 훑기',
      rebuild: '다시 그리기',
      deleteDeck: '덱 삭제',
      edit: '편집',
      itemCounter: '아이템',
      otherAttribute: '다른 속성',
      commandButton: '명령 버튼',
      back: '뒤로',
      addThis: '추가',
      useThis: '이것 사용',
      noAmmo: '탄약 없음',
      rename: '이름 바꾸기',
      regroup: '구역 바꾸기',
      remove: '제거',
      createMacro: 'Action Deck 매크로 만들기',
      undo: '제거 취소',
      packs: '팩',
      addAll: '모두 추가',
      convert: '행 변환',
      revert: '행 되돌리기',
      packExport: '핸드아웃에 쓰기',
      packLoad: '핸드아웃에서 불러오기',
      packLoadNew: '다른 팩 불러오기',
    },
    menu: {
      selected: '선택한 토큰',
      decks: '덱',
      noDecks: '아직 덱이 없습니다. 토큰을 선택하고 「덱 만들기」를 누르세요.',
      folderMissing:
        '덱을 한곳에 모아 두려면 저널에 {folder} 폴더를 만들고 다음 덱을 끌어다 넣으세요: {decks}. Roll20에서는 Mod가 저널 항목을 옮길 수 없습니다.',
      folderOutside:
        '아직 저널의 {folder} 폴더에 없는 덱: {decks}. 끌어다 넣으세요. 다시 그려도 그 자리에 남습니다.',
    },
    prompts: {
      deleteDeck: '이 덱과 덱의 핸드아웃을 삭제할까요?',
      no: '아니요',
      yes: '예',
      attrName: '시트에 있는 속성 이름',
      label: '표시할 이름',
      command: '보낼 채팅 문구 또는 명령',
      group: '구역 이름',
      packId: '핸드아웃 이름에 있는 팩 ID',
    },
    deck: {
      stale: '시트에 더 이상 없음',
      ungrouped: '버튼',
      empty: '이 덱에는 아직 버튼이 없습니다. GM이 {command} 명령으로 추가할 수 있습니다.',
      footer: '덱을 관리하려면 {command} 를 입력하세요.',
    },
    wizard: {
      fromSheet: '시트에서 ({pack})',
      noSections:
        '이 시트에는 ActionDeck이 아는 구역이 없습니다. 아래에서 카운터와 명령 버튼을 추가하세요.',
      checks: '판정과 내성 굴림',
      ownCount: '이 아이템 자체의 개수',
      counters: '카운터',
      commands: '명령',
      noRows: '시트의 이 구역에는 아무것도 없습니다.',
      noItems: '시트에 셀 수 있는 아이템이 없습니다.',
    },
    entry: {
      kind: '종류',
      kinds: {
        row: '시트에서',
        check: '판정 또는 내성 굴림',
        resource: '카운터',
        command: '명령',
      },
      group: '구역',
      mode: '굴림 방식',
      modeCard: 'ActionDeck 카드',
      modeSheet: '시트 자체의 굴림',
      ammo: '사용하는 탄약',
      ammoNone: '없음',
      converted: '이 행은 변환되었습니다',
    },
    settings: {
      language: {
        label: '언어',
        help: '메뉴와 핸드아웃의 언어입니다.',
      },
      wizardAccess: {
        label: '덱을 바꿀 수 있는 사람',
        help: 'GM만, 또는 자신이 조종하는 캐릭터에 한해 플레이어도.',
        options: { gm: 'GM만', players: 'GM과 조종하는 플레이어' },
      },
      macroAccess: {
        label: '매크로를 만들 수 있는 사람',
        help: 'GM만, 또는 자신이 조종하는 캐릭터에 한해 플레이어도.',
        options: { gm: 'GM만', players: 'GM과 조종하는 플레이어' },
      },
      visibility: {
        label: '카드를 보는 사람',
        help: '시트 자체의 귓속말 설정을 따르거나, 모두에게 보이거나, GM에게 귓속말로 보냅니다.',
        options: { sheet: '시트 설정대로', public: '모두', gm: 'GM만' },
      },
      speakAs: {
        label: '카드를 올리는 이름',
        help: '캐릭터 또는 버튼을 누른 플레이어.',
        options: { character: '캐릭터', player: '플레이어' },
      },
      injections: {
        label: '시트 칸에 입력된 템플릿 문구',
        help: '시트 자체의 굴림처럼 반영하거나, 카드에서 빼냅니다.',
        options: { honour: '반영', strip: '빼기' },
      },
      pack: {
        label: '캐릭터 시트',
        help: '게임에서 쓰는 팩입니다. 「자동 감지」는 캐릭터마다 알아서 찾습니다.',
        auto: '자동 감지',
      },
      deckSync: {
        label: '시트의 새 행',
        help: '덱이 이미 쓰는 구역에 새 공격이나 주문이 생겼을 때: GM에게 묻거나, 버튼을 추가하거나, 아무것도 하지 않습니다.',
        options: { ask: 'GM에게 묻기', auto: '버튼 추가', off: '아무것도 안 함' },
      },
      deckSharing: {
        label: '덱을 보는 사람',
        help: '캐릭터를 조종하는 사람, 저널에서 캐릭터를 볼 수 있는 모든 사람, 또는 모든 플레이어.',
        options: {
          controllers: '조종하는 사람',
          journal: '캐릭터 저널과 같게',
          all: '모든 플레이어',
        },
      },
      handoutEdit: {
        label: '덱 핸드아웃을 편집할 수 있는 사람',
        help: '핸드아웃 글을 편집해도 덱은 바뀌지 않으며, 다음에 다시 그릴 때 사라집니다. 「없음」으로 두는 것이 좋습니다.',
        options: { none: '없음', controllers: '조종하는 사람' },
      },
      deckFolder: {
        label: '덱을 둘 저널 폴더',
        help: '덱을 넣어 두는 저널 폴더입니다. ActionDeck이 폴더 밖에 있는 덱을 GM에게 알려 줍니다. 쓰지 않으려면 비워 두세요.',
      },
      deckName: {
        label: '덱 핸드아웃 이름',
        help: '각 덱 핸드아웃의 이름입니다. {character} 가 들어 있어야 합니다.',
      },
    },
    help: {
      menu: '메인 메뉴를 엽니다.',
      help: '이 도움말을 표시합니다.',
      settings: '설정을 엽니다 (GM).',
      create: '선택한 토큰의 덱을 만들고 시트 내용으로 채웁니다.',
      deck: '캐릭터의 덱 메뉴를 엽니다.',
      show: '덱의 버튼을 채팅에 표시합니다.',
      scan: '시트에 있는 타격마다 버튼을 추가합니다.',
      add: '덱에 버튼을 추가합니다.',
      rebuild: '모든 덱 핸드아웃을 다시 그립니다.',
      use: '덱 버튼을 실행합니다. 덱 버튼과 매크로가 이 명령을 보냅니다.',
      adjust: '카운터를 바꿉니다.',
      macro: '덱 버튼의 매크로 또는 토큰 액션을 만듭니다.',
      macros: 'ActionDeck이 만든 매크로 목록을 표시합니다 (GM).',
      undo: '덱에서 가장 최근에 제거한 버튼을 되돌립니다.',
      convert:
        '팩의 레시피로 시트의 행을 다시 써서, 시트 자체의 굴림이 바뀐 카드를 올리게 합니다 (GM).',
      revert: '변환한 행을 원래대로 되돌립니다 (GM).',
      pack: '팩 목록을 표시하거나, 팩을 핸드아웃에 쓰거나, 핸드아웃에서 불러오거나, 불러온 팩을 제거합니다 (GM).',
    },
    macro: {
      kindMacro: '매크로',
      kindAction: '토큰 액션',
      promptButton: '어떤 버튼',
      promptKind: '만들 종류',
      none: 'ActionDeck이 만든 매크로가 아직 없습니다.',
    },
    packs: {
      intro:
        '팩은 캐릭터 시트 한 종류를 기술합니다. 팩을 핸드아웃에 써서 읽거나 고친 다음 다시 불러오세요.',
      replaced: '내장 팩 대신 핸드아웃에서 불러옴',
      loaded: '핸드아웃에서 불러옴',
    },
    errors: {
      noEntry: '그 버튼은 더 이상 덱에 없습니다.',
      noEntryHint: '덱을 다시 열거나, 이 명령을 보낸 매크로를 삭제하세요.',
      notYours: '{character} 캐릭터를 조종하고 있지 않습니다.',
      notAllowed: '{character} 캐릭터의 덱을 바꿀 수 없습니다.',
      stale: '{name}: 시트에 더 이상 없습니다.',
      noLayout: 'ActionDeck에는 이런 종류의 버튼에 쓸 카드 레이아웃이 없습니다.',
      badAdjust: '카운터에는 +1, -1 또는 =3 을 쓰세요.',
      macroNotAllowed: 'GM이 플레이어의 매크로 만들기를 허용하지 않았습니다.',
      macroFailed: 'Roll20이 매크로를 만들지 못했습니다.',
      noCharacter: '캐릭터를 찾을 수 없습니다.',
      noCharacterHint: '캐릭터를 나타내는 토큰을 선택하거나 캐릭터 이름을 지정하세요.',
      cannotAdd: '추가할 수 없었습니다.',
      gmOnly: 'GM만 할 수 있습니다.',
      badSetting: '올바른 설정 또는 값이 아닙니다.',
      unknown: '알 수 없는 명령입니다. {command} help 를 입력하세요.',
      cannotConvert: '그 행은 변환할 수 없거나 이미 변환되었습니다.',
      noPack: '그 ID의 팩이 없습니다.',
      badPack: '팩을 불러올 수 없습니다: {problem}.',
      badPackHint:
        '핸드아웃 이름은 ActionDeck Pack - <id> 여야 하고 팩이 JSON으로 들어 있어야 합니다.',
    },
    messages: {
      readyHint: '토큰을 선택하고 {command} 를 입력하면 그 토큰의 덱을 만듭니다.',
      ammoNone: '남은 탄약이 없습니다: {item}.',
      ammoUsed: '1개 사용: {item}. 남은 수: {left}.',
      sentToGm: '굴림 결과를 GM에게 귓속말로 보냈습니다.',
      atLimit: '{name}: 이미 {value} 입니다.',
      adjusted: '{name}: {value}',
      macroMade:
        '매크로를 만들었습니다: {name}. 컬렉션(Collection) 탭에 있으며, 거기서 「바에 표시」(In Bar)를 체크할 수 있습니다.',
      actionMade: '토큰 액션을 추가했습니다: {name} ({character}). 토큰을 선택하면 보입니다.',
      rebuilt: '다시 그린 덱: {count}.',
      scanned: '추가한 버튼: {count}.',
      added: '추가했습니다: {name}.',
      deleted: '덱을 삭제했습니다: {character}.',
      converted: '변환했습니다: {name}. 취소하려면 「행 되돌리기」를 누르세요.',
      reverted: '원래대로 되돌렸습니다: {name}.',
      packExported: '팩이 다음 핸드아웃에 있습니다: {name}.',
      packLoaded: '팩을 불러왔습니다: {name}.',
      rowAdded: '덱에 추가했습니다: {name} ({character}).',
      rowFound: '시트에 새 행이 있습니다: {name} ({character}).',
    },
    handout: {
      versionLabel: '버전',
      subtitle: '캐릭터 시트를 위한 Stream Deck',
      overview: {
        heading: '개요',
        body: 'ActionDeck은 캐릭터마다 버튼이 놓인 저널 핸드아웃을 만들어 줍니다. 이것이 그 캐릭터의 덱입니다. Stream Deck을 떠올려 보세요. 버튼을 한 번 누르면 일 하나가 통째로 처리됩니다. 버튼은 현재 시트 내용으로 만든 공격 카드를 올리거나, 시트 자체의 굴림을 실행하거나, 영웅 점수 같은 카운터를 바꾸거나, 원하는 채팅 명령을 보낼 수 있습니다. 캐릭터를 조종하는 플레이어는 자기 저널에서 덱을 볼 수 있습니다.',
      },
      quickStart: {
        heading: '빠른 시작',
        steps: [
          '캐릭터의 토큰을 선택하고 !actiondeck 을 입력합니다.',
          '「덱 만들기」를 누릅니다. ActionDeck이 시트에 있는 타격마다 버튼을 추가합니다.',
          '「덱 열기」를 누릅니다. 핸드아웃을 지도 옆에 열어 두고 버튼을 눌러 굴립니다.',
          '「버튼 추가」로 주문, 연금술 아이템, 행동, 판정, 카운터, 명령 버튼을 추가합니다. 「모두 추가」는 구역 전체를 추가합니다.',
          '버튼 옆의 「편집」으로 이름을 바꾸거나, 옮기거나, 사용할 탄약을 고릅니다.',
        ],
      },
      buttons: {
        heading: '버튼의 종류',
        points: [
          '시트에서: 공격, 주문, 폭탄, 영약, 독, 행동 등 시트에 있는 행입니다. 「편집」에서 고른 대로 ActionDeck이 만든 카드를 올리거나 시트 자체의 굴림을 실행합니다.',
          '판정 또는 내성 굴림: 기술, 내성, 능력치, 지각 굴림입니다.',
          '카운터: - 와 + 버튼이 달린 시트의 숫자입니다. 영웅 점수나 화살 등에 씁니다.',
          '명령: 원하는 채팅 문구, 매크로, Mod 명령입니다.',
          '버튼은 누를 때마다 탄약을 하나 쓰게 하거나, 폭탄처럼 자기 아이템의 개수를 줄이게 할 수 있습니다.',
          '실수로 버튼을 제거했나요? 덱 메뉴의 「제거 취소」를 누르세요.',
        ],
      },
      macros: {
        heading: '매크로',
        points: [
          '덱 맨 아래의 「Action Deck 매크로 만들기」를 누르고 목록에서 버튼을 고릅니다.',
          '매크로 바에 두려면 「매크로」를, 토큰을 선택했을 때 보이게 하려면 「토큰 액션」을 고릅니다.',
          '매크로는 덱 버튼을 실행하므로, 버튼의 이름을 바꾸거나 옮겨도 계속 작동합니다.',
        ],
      },
      packs: {
        heading: '팩과 다른 시트',
        points: [
          'ActionDeck이 캐릭터 시트에 대해 아는 것은 모두 팩에 들어 있습니다. 시트의 구역, 굴림 버튼, 카운터입니다.',
          '!actiondeck pack list 를 입력합니다 (GM). 「핸드아웃에 쓰기」는 팩을 ActionDeck Pack - <id> 라는 이름의 핸드아웃에 JSON으로 넣습니다.',
          'JSON을 고치거나 다른 시트용 새 팩을 쓴 다음 「핸드아웃에서 불러오기」를 누릅니다.',
          '내장 팩과 ID가 같은 팩을 불러오면, 제거할 때까지 그 팩이 내장 팩을 대신합니다.',
        ],
      },
      sharing: {
        heading: '덱을 보는 사람과 바꾸는 사람',
        points: [
          '덱 핸드아웃은 캐릭터를 조종하는 플레이어와 공유됩니다. GM은 설정에서 이 범위를 넓힐 수 있습니다.',
          '덱은 채팅 메뉴로만 바뀝니다. 핸드아웃은 덱을 바탕으로 다시 그려지므로, 핸드아웃에 글을 써도 아무것도 바뀌지 않습니다.',
          '플레이어는 자신이 조종하는 캐릭터에 한해 버튼을 누르고, 카운터를 바꾸고, 매크로를 만들 수 있습니다.',
          'Roll20에서는 Mod가 핸드아웃을 저널 폴더에 넣을 수 없습니다. 폴더를 만들고 덱을 한 번 끌어다 넣으면 그 자리에 남습니다. 메인 메뉴가 폴더 밖에 있는 덱을 GM에게 알려 줍니다.',
        ],
      },
      convert: {
        heading: '시트 행 변환',
        points: [
          '팩에는 행의 칸을 다시 쓰는 레시피를 넣을 수 있습니다. 그러면 시트 자체의 굴림 버튼이 바뀐 카드를 올립니다.',
          '「편집」으로 버튼을 열고 「행 변환」을 누릅니다 (GM). 「행 되돌리기」는 칸을 정확히 원래대로 복원합니다.',
          'ActionDeck 카드에는 이 기능이 필요 없습니다. 시트에서도 굴리는 사람을 위한 기능입니다.',
        ],
      },
      commands: {
        heading: '명령',
        intro: '모든 일은 메뉴에서 할 수 있습니다. 명령은 매크로용입니다.',
        colCommand: '명령',
        colDesc: '하는 일',
      },
      settings: {
        heading: '설정',
        intro: '설정은 GM만 바꿀 수 있습니다.',
        colKey: '설정',
        colDesc: '하는 일',
      },
      languages: {
        heading: '언어',
        body: 'ActionDeck은 다음 언어를 지원합니다. GM이 설정에서 하나를 고릅니다. 팩에서 온 버튼 이름과 구역 이름은 영어로 남습니다.',
        colLanguage: '언어',
        colNative: '자국어 이름',
        colCode: '코드',
      },
      credits: {
        heading: '제작',
        maintainer: '만든 사람',
      },
    },
  };

  // Polski (Polish).
  var localePl = {
    titles: {
      ready: 'ActionDeck jest gotowy',
      deck: 'Panel: {character}',
      add: 'Dodaj do panelu: {character}',
      ammo: 'Która amunicja?',
      items: 'Który przedmiot liczyć?',
      settings: 'Ustawienia ActionDeck',
      help: 'Pomoc ActionDeck',
      macros: 'Makra ActionDeck',
      packs: 'Pakiety ActionDeck',
    },
    buttons: {
      manage: 'Zarządzaj',
      createDeck: 'Utwórz panel',
      help: 'Pomoc',
      settings: 'Ustawienia',
      rebuildAll: 'Odśwież wszystkie',
      macros: 'Makra',
      open: 'Otwórz panel',
      showInChat: 'Pokaż na czacie',
      add: 'Dodaj przycisk',
      scan: 'Skanuj arkusz',
      rebuild: 'Odśwież',
      deleteDeck: 'Usuń panel',
      edit: 'Edytuj',
      itemCounter: 'Przedmiot',
      otherAttribute: 'Inny atrybut',
      commandButton: 'Przycisk polecenia',
      back: 'Wstecz',
      addThis: 'Dodaj',
      useThis: 'Użyj tej',
      noAmmo: 'Bez amunicji',
      rename: 'Zmień nazwę',
      regroup: 'Zmień sekcję',
      remove: 'Usuń',
      createMacro: 'Utwórz makro Action Deck',
      undo: 'Cofnij usunięcie',
      packs: 'Pakiety',
      addAll: 'Dodaj wszystkie',
      convert: 'Konwertuj wiersz',
      revert: 'Przywróć wiersz',
      packExport: 'Zapisz do handoutu',
      packLoad: 'Wczytaj z handoutu',
      packLoadNew: 'Wczytaj inny pakiet',
    },
    menu: {
      selected: 'Zaznaczone żetony',
      decks: 'Panele',
      noDecks: 'Nie ma jeszcze paneli. Zaznacz żeton i użyj Utwórz panel.',
      folderMissing:
        'Aby trzymać panele razem, utwórz w dzienniku folder o nazwie {folder} i przeciągnij do niego te panele: {decks}. Roll20 nie pozwala, aby Mod przenosił wpisy dziennika.',
      folderOutside:
        'Jeszcze poza folderem {folder} w dzienniku: {decks}. Przeciągnij je do środka; po odświeżeniu zostają na miejscu.',
    },
    prompts: {
      deleteDeck: 'Usunąć ten panel i jego handout?',
      no: 'Nie',
      yes: 'Tak',
      attrName: 'Nazwa atrybutu na arkuszu',
      label: 'Wyświetlana nazwa',
      command: 'Tekst lub polecenie do wysłania na czat',
      group: 'Nazwa sekcji',
      packId: 'ID pakietu takie jak w nazwie handoutu',
    },
    deck: {
      stale: 'nie ma już na arkuszu',
      ungrouped: 'Przyciski',
      empty: 'Ten panel nie ma jeszcze przycisków. MG może je dodać poleceniem {command}.',
      footer: 'Wpisz {command}, aby zarządzać panelami.',
    },
    wizard: {
      fromSheet: 'Z arkusza ({pack})',
      noSections:
        'Ten arkusz nie ma sekcji, które ActionDeck zna. Dodaj poniżej liczniki i przyciski poleceń.',
      checks: 'Testy i rzuty obronne',
      ownCount: 'Liczba sztuk tego przedmiotu',
      counters: 'Liczniki',
      commands: 'Polecenia',
      noRows: 'Arkusz nie ma nic w tej sekcji.',
      noItems: 'Arkusz nie ma przedmiotów do liczenia.',
    },
    entry: {
      kind: 'Rodzaj',
      kinds: {
        row: 'Z arkusza',
        check: 'Test lub rzut obronny',
        resource: 'Licznik',
        command: 'Polecenie',
      },
      group: 'Sekcja',
      mode: 'Rzuca przez',
      modeCard: 'Karta ActionDeck',
      modeSheet: 'Własny rzut arkusza',
      ammo: 'Zużywa amunicję',
      ammoNone: 'Brak',
      converted: 'Ten wiersz został przekonwertowany',
    },
    settings: {
      language: {
        label: 'Język',
        help: 'Język menu i handoutów.',
      },
      wizardAccess: {
        label: 'Kto może zmieniać panele',
        help: 'Tylko MG albo także gracze dla postaci, które kontrolują.',
        options: { gm: 'Tylko MG', players: 'MG i gracze kontrolujący postać' },
      },
      macroAccess: {
        label: 'Kto może tworzyć makra',
        help: 'Tylko MG albo także gracze dla postaci, które kontrolują.',
        options: { gm: 'Tylko MG', players: 'MG i gracze kontrolujący postać' },
      },
      visibility: {
        label: 'Kto widzi karty',
        help: 'Zgodnie z ustawieniem szeptu na arkuszu, pokazuj wszystkim albo szepcz do MG.',
        options: { sheet: 'Tak jak na arkuszu', public: 'Wszyscy', gm: 'Tylko MG' },
      },
      speakAs: {
        label: 'Karty są wysyłane jako',
        help: 'Postać albo gracz, który nacisnął przycisk.',
        options: { character: 'Postać', player: 'Gracz' },
      },
      injections: {
        label: 'Tekst szablonu wpisany w pola arkusza',
        help: 'Uwzględniaj go tak, jak robi to własny rzut arkusza, albo usuwaj go z kart.',
        options: { honour: 'Uwzględniaj', strip: 'Usuwaj' },
      },
      pack: {
        label: 'Arkusz postaci',
        help: 'Którego pakietu używa gra. Wykryj ustala to dla każdej postaci.',
        auto: 'Wykryj',
      },
      deckSync: {
        label: 'Nowe wiersze na arkuszu',
        help: 'Gdy nowy atak lub nowe zaklęcie pojawi się w sekcji, której panel już używa: zapytaj MG, dodaj przycisk albo nic nie rób.',
        options: { ask: 'Zapytaj MG', auto: 'Dodaj przycisk', off: 'Nic nie rób' },
      },
      deckSharing: {
        label: 'Kto widzi panel',
        help: 'Osoby kontrolujące postać, wszyscy, którzy widzą postać w swoim dzienniku, albo wszyscy gracze.',
        options: {
          controllers: 'Kontrolujący postać',
          journal: 'Tak jak postać w dzienniku',
          all: 'Wszyscy gracze',
        },
      },
      handoutEdit: {
        label: 'Kto może edytować handout panelu',
        help: 'Zmiany w tekście handoutu nie zmieniają panelu i znikają przy następnym odświeżeniu. Najlepiej zostawić Nikt.',
        options: { none: 'Nikt', controllers: 'Kontrolujący postać' },
      },
      deckFolder: {
        label: 'Folder dziennika na panele',
        help: 'Folder dziennika, w którym trzymasz panele. ActionDeck mówi MG, które panele są poza nim. Zostaw puste, aby nie używać folderu.',
      },
      deckName: {
        label: 'Nazwa handoutu panelu',
        help: 'Nazwa każdego handoutu panelu. Musi zawierać {character}.',
      },
    },
    help: {
      menu: 'Otwiera menu główne.',
      help: 'Pokazuje tę pomoc.',
      settings: 'Otwiera ustawienia (MG).',
      create: 'Tworzy panel dla zaznaczonych żetonów, wypełniony z arkusza.',
      deck: 'Otwiera menu panelu postaci.',
      show: 'Pokazuje przyciski panelu na czacie.',
      scan: 'Dodaje przycisk dla każdego Ciosu na arkuszu.',
      add: 'Dodaje przycisk do panelu.',
      rebuild: 'Odświeża wszystkie handouty paneli.',
      use: 'Uruchamia przycisk panelu. To wysyłają przyciski paneli i makra.',
      adjust: 'Zmienia licznik.',
      macro: 'Tworzy makro lub akcję żetonu dla przycisku panelu.',
      macros: 'Wypisuje makra utworzone przez ActionDeck (MG).',
      undo: 'Przywraca przycisk ostatnio usunięty z panelu.',
      convert:
        'Przepisuje wiersz arkusza według przepisu z pakietu, aby własny rzut arkusza wysyłał zmienioną kartę (MG).',
      revert: 'Przywraca przekonwertowany wiersz do poprzedniego stanu (MG).',
      pack: 'Wypisuje pakiety, zapisuje pakiet do handoutu, wczytuje pakiet z handoutu albo usuwa wczytany pakiet (MG).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Akcja żetonu',
      promptButton: 'Który przycisk',
      promptKind: 'Utwórz jako',
      none: 'ActionDeck nie utworzył jeszcze żadnych makr.',
    },
    packs: {
      intro:
        'Pakiet opisuje jeden arkusz postaci. Zapisz pakiet do handoutu, aby go przeczytać lub zmienić, a potem wczytaj go z powrotem.',
      replaced: 'wczytany z handoutu zamiast wbudowanego',
      loaded: 'wczytany z handoutu',
    },
    errors: {
      noEntry: 'Tego przycisku nie ma już na panelu.',
      noEntryHint: 'Otwórz panel ponownie albo usuń makro, które to wysłało.',
      notYours: 'Nie kontrolujesz postaci {character}.',
      notAllowed: 'Nie możesz zmieniać panelu postaci {character}.',
      stale: 'Nie ma już na arkuszu: {name}.',
      noLayout: 'ActionDeck nie ma układu karty dla tego rodzaju przycisku.',
      badAdjust: 'Na liczniku użyj: +1, -1 lub =3.',
      macroNotAllowed: 'MG nie pozwolił graczom tworzyć makr.',
      macroFailed: 'Roll20 nie utworzył makra.',
      noCharacter: 'Nie znaleziono postaci.',
      noCharacterHint: 'Zaznacz żeton, który przedstawia postać, albo podaj nazwę postaci.',
      cannotAdd: 'Nie udało się tego dodać.',
      gmOnly: 'To może zrobić tylko MG.',
      badSetting: 'To nie jest poprawne ustawienie ani wartość.',
      unknown: 'Nieznane polecenie. Wpisz {command} help.',
      cannotConvert: 'Tego wiersza nie da się przekonwertować albo już to zrobiono.',
      noPack: 'Nie ma pakietu o tym ID.',
      badPack: 'Nie udało się wczytać pakietu: {problem}.',
      badPackHint:
        'Handout musi mieć nazwę ActionDeck Pack - <id> i zawierać pakiet w formacie JSON.',
    },
    messages: {
      readyHint: 'Zaznacz żeton i wpisz {command}, aby utworzyć jego panel.',
      ammoNone: 'Skończyło się: {item}.',
      ammoUsed: 'Zużyto 1: {item}. Zostało: {left}.',
      sentToGm: 'Twój rzut został wyszeptany do MG.',
      atLimit: '{name} ma już wartość {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Utworzono makro {name}. Znajdziesz je na karcie Kolekcja, gdzie możesz zaznaczyć Na pasku.',
      actionMade:
        'Dodano akcję żetonu {name} do postaci {character}. Zaznacz żeton, aby ją zobaczyć.',
      rebuilt: 'Odświeżone panele: {count}.',
      scanned: 'Dodane przyciski: {count}.',
      added: 'Dodano: {name}.',
      deleted: 'Usunięto panel postaci {character}.',
      converted: 'Przekonwertowano: {name}. Użyj Przywróć wiersz, aby to cofnąć.',
      reverted: 'Przywrócono do poprzedniego stanu: {name}.',
      packExported: 'Pakiet jest w handoucie {name}.',
      packLoaded: 'Wczytano pakiet: {name}.',
      rowAdded: 'Dodano do panelu postaci {character}: {name}.',
      rowFound: 'Postać {character} ma nowy wiersz na arkuszu: {name}.',
    },
    handout: {
      versionLabel: 'Wersja',
      subtitle: 'Stream Deck dla twojego arkusza postaci',
      overview: {
        heading: 'Przegląd',
        body: 'ActionDeck daje każdej postaci handout w dzienniku pełen przycisków: jej panel. Pomyśl o Stream Decku: każdy przycisk wykonuje całe zadanie jednym naciśnięciem. Przycisk może wysłać kartę ataku zbudowaną z aktualnego arkusza, uruchomić jeden z własnych rzutów arkusza, zmienić licznik taki jak Punkty Bohaterstwa albo wysłać dowolne polecenie czatu. Gracze, którzy kontrolują postać, widzą panel w swoim dzienniku.',
      },
      quickStart: {
        heading: 'Szybki start',
        steps: [
          'Zaznacz żeton postaci i wpisz !actiondeck.',
          'Naciśnij Utwórz panel. ActionDeck dodaje przycisk dla każdego Ciosu na arkuszu.',
          'Naciśnij Otwórz panel. Trzymaj handout otwarty obok mapy i naciskaj jego przyciski, aby rzucać.',
          'Użyj Dodaj przycisk, aby dodać zaklęcia, przedmioty alchemiczne, akcje, testy, liczniki i przyciski poleceń. Dodaj wszystkie bierze całą sekcję.',
          'Użyj Edytuj obok przycisku, aby zmienić jego nazwę, przenieść go albo wybrać amunicję, której używa.',
        ],
      },
      buttons: {
        heading: 'Rodzaje przycisków',
        points: [
          'Z arkusza: atak, zaklęcie, bomba, eliksir, trucizna, akcja lub inny wiersz arkusza. Wysyła kartę zbudowaną przez ActionDeck albo uruchamia własny rzut arkusza, zależnie od wyboru w Edytuj.',
          'Test lub rzut obronny: rzut na umiejętność, rzut obronny, rzut na atrybut lub na Percepcję.',
          'Licznik: liczba na arkuszu z przyciskami - i +, na przykład Punkty Bohaterstwa albo strzały.',
          'Polecenie: dowolny tekst czatu, makro lub polecenie Moda.',
          'Przycisk może zużywać jedną sztukę amunicji przy każdym naciśnięciu albo odliczać własny przedmiot, tak jak bomba.',
          'Przycisk usunięty przez pomyłkę? Użyj Cofnij usunięcie w menu panelu.',
        ],
      },
      macros: {
        heading: 'Makra',
        points: [
          'Naciśnij Utwórz makro Action Deck na dole panelu i wybierz przycisk z listy.',
          'Wybierz Makro, aby mieć je na pasku makr, albo Akcja żetonu, aby widzieć je po zaznaczeniu żetonu.',
          'Makro uruchamia przycisk panelu, więc działa dalej po zmianie nazwy lub przeniesieniu przycisku.',
        ],
      },
      packs: {
        heading: 'Pakiety i inne arkusze',
        points: [
          'Wszystko, co ActionDeck wie o arkuszu postaci, jest w pakiecie: jego sekcje, przyciski rzutów i liczniki.',
          'Wpisz !actiondeck pack list (MG). Zapisz do handoutu umieszcza pakiet w handoucie o nazwie ActionDeck Pack - <id> jako JSON.',
          'Zmień JSON albo napisz nowy pakiet dla innego arkusza, a potem naciśnij Wczytaj z handoutu.',
          'Wczytany pakiet o tym samym ID co pakiet wbudowany zastępuje go, dopóki go nie usuniesz.',
        ],
      },
      sharing: {
        heading: 'Kto widzi i zmienia panel',
        points: [
          'Handout panelu jest udostępniany graczom, którzy kontrolują postać. MG może to rozszerzyć w ustawieniach.',
          'Panel zmienia tylko kreator. Handout jest odświeżany na jego podstawie, więc pisanie w handoucie niczego nie zmienia.',
          'Gracz może tylko naciskać przyciski, zmieniać liczniki i tworzyć makra dla postaci, które kontroluje.',
          'Roll20 nie pozwala, aby Mod wkładał handouty do folderów dziennika. Utwórz folder, przeciągnij do niego panele jeden raz, a zostaną tam. Menu główne mówi MG, które panele są poza nim.',
        ],
      },
      convert: {
        heading: 'Konwertowanie wierszy arkusza',
        points: [
          'Pakiet może zawierać przepisy, które przepisują pola wiersza, aby własny przycisk rzutu arkusza wysyłał zmienioną kartę.',
          'Otwórz przycisk przez Edytuj i naciśnij Konwertuj wiersz (MG). Przywróć wiersz odtwarza pola dokładnie.',
          'Karty ActionDeck tego nie potrzebują. To jest dla osób, które rzucają także z arkusza.',
        ],
      },
      commands: {
        heading: 'Polecenia',
        intro: 'Wszystko można zrobić z menu. Polecenia są dla makr.',
        colCommand: 'Polecenie',
        colDesc: 'Co robi',
      },
      settings: {
        heading: 'Ustawienia',
        intro: 'Ustawienia może zmieniać tylko MG.',
        colKey: 'Ustawienie',
        colDesc: 'Co robi',
      },
      languages: {
        heading: 'Języki',
        body: 'ActionDeck mówi w tych językach. MG wybiera jeden w ustawieniach. Nazwy przycisków i sekcji, które pochodzą z pakietu, zostają po angielsku.',
        colLanguage: 'Język',
        colNative: 'Nazwa własna',
        colCode: 'Kod',
      },
      credits: {
        heading: 'Autorzy',
        maintainer: 'Autor',
      },
    },
  };

  // Português de Portugal (European Portuguese).
  var localePtPT = {
    titles: {
      ready: 'O ActionDeck está pronto',
      deck: 'Painel: {character}',
      add: 'Adicionar a {character}',
      ammo: 'Que munição?',
      items: 'Que objeto contar?',
      settings: 'Definições do ActionDeck',
      help: 'Ajuda do ActionDeck',
      macros: 'Macros do ActionDeck',
      packs: 'Pacotes do ActionDeck',
    },
    buttons: {
      manage: 'Gerir',
      createDeck: 'Criar painel',
      help: 'Ajuda',
      settings: 'Definições',
      rebuildAll: 'Redesenhar todos',
      macros: 'Macros',
      open: 'Abrir painel',
      showInChat: 'Mostrar no chat',
      add: 'Adicionar um botão',
      scan: 'Ler a ficha',
      rebuild: 'Redesenhar',
      deleteDeck: 'Eliminar painel',
      edit: 'Editar',
      itemCounter: 'Um objeto',
      otherAttribute: 'Outro atributo',
      commandButton: 'Um botão de comando',
      back: 'Voltar',
      addThis: 'Adicionar',
      useThis: 'Usar esta',
      noAmmo: 'Sem munição',
      rename: 'Mudar o nome',
      regroup: 'Mudar de secção',
      remove: 'Remover',
      createMacro: 'Criar uma macro Action Deck',
      undo: 'Anular remoção',
      packs: 'Pacotes',
      addAll: 'Adicionar tudo',
      convert: 'Converter linha',
      revert: 'Repor linha',
      packExport: 'Escrever em handout',
      packLoad: 'Carregar de handout',
      packLoadNew: 'Carregar outro pacote',
    },
    menu: {
      selected: 'Tokens selecionados',
      decks: 'Painéis',
      noDecks: 'Ainda não há painéis. Seleciona um token e usa Criar painel.',
      folderMissing:
        'Para manter os painéis juntos, cria no diário uma pasta chamada {folder} e arrasta para lá estes painéis: {decks}. O Roll20 não permite que um Mod mova as entradas do diário.',
      folderOutside:
        'Ainda não estão na pasta {folder} do diário: {decks}. Arrasta-os para dentro; ficam lá quando são redesenhados.',
    },
    prompts: {
      deleteDeck: 'Eliminar este painel e o seu handout?',
      no: 'Não',
      yes: 'Sim',
      attrName: 'Nome do atributo na ficha',
      label: 'Nome a mostrar',
      command: 'Texto ou comando a enviar para o chat',
      group: 'Nome da secção',
      packId: 'ID do pacote tal como está no nome do handout',
    },
    deck: {
      stale: 'já não está na ficha',
      ungrouped: 'Botões',
      empty: 'Este painel ainda não tem botões. O Mestre pode adicionar alguns com {command}.',
      footer: 'Escreve {command} para gerir os painéis.',
    },
    wizard: {
      fromSheet: 'Da ficha ({pack})',
      noSections:
        'Esta ficha não tem secções que o ActionDeck conheça. Adiciona contadores e botões de comando abaixo.',
      checks: 'Testes e salvaguardas',
      ownCount: 'A quantidade deste mesmo objeto',
      counters: 'Contadores',
      commands: 'Comandos',
      noRows: 'A ficha não tem nada nesta secção.',
      noItems: 'A ficha não tem objetos para contar.',
    },
    entry: {
      kind: 'Tipo',
      kinds: {
        row: 'Da ficha',
        check: 'Teste ou salvaguarda',
        resource: 'Contador',
        command: 'Comando',
      },
      group: 'Secção',
      mode: 'Lança com',
      modeCard: 'Cartão do ActionDeck',
      modeSheet: 'O lançamento da própria ficha',
      ammo: 'Usa munição',
      ammoNone: 'Nenhuma',
      converted: 'Esta linha foi convertida',
    },
    settings: {
      language: {
        label: 'Idioma',
        help: 'Idioma dos menus e dos handouts.',
      },
      wizardAccess: {
        label: 'Quem pode alterar os painéis',
        help: 'Só o Mestre, ou também os jogadores para as personagens que controlam.',
        options: { gm: 'Só o Mestre', players: 'O Mestre e os jogadores que controlam' },
      },
      macroAccess: {
        label: 'Quem pode criar macros',
        help: 'Só o Mestre, ou também os jogadores para as personagens que controlam.',
        options: { gm: 'Só o Mestre', players: 'O Mestre e os jogadores que controlam' },
      },
      visibility: {
        label: 'Quem vê os cartões',
        help: 'Seguir a definição de sussurro da ficha, mostrar a todos, ou sussurrar ao Mestre.',
        options: { sheet: 'Como a ficha indicar', public: 'Todos', gm: 'Só o Mestre' },
      },
      speakAs: {
        label: 'Os cartões são publicados como',
        help: 'A personagem ou o jogador que premiu o botão.',
        options: { character: 'A personagem', player: 'O jogador' },
      },
      injections: {
        label: 'Texto de modelo escrito nos campos da ficha',
        help: 'Respeitá-lo como faz o lançamento da própria ficha, ou retirá-lo dos cartões.',
        options: { honour: 'Respeitar', strip: 'Retirar' },
      },
      pack: {
        label: 'Ficha de personagem',
        help: 'Que pacote o jogo usa. Detetar descobre-o para cada personagem.',
        auto: 'Detetar',
      },
      deckSync: {
        label: 'Linhas novas na ficha',
        help: 'Quando aparece um ataque ou feitiço novo numa secção que um painel já usa: perguntar ao Mestre, adicionar um botão, ou não fazer nada.',
        options: { ask: 'Perguntar ao Mestre', auto: 'Adicionar um botão', off: 'Não fazer nada' },
      },
      deckSharing: {
        label: 'Quem vê um painel',
        help: 'Quem controla a personagem, todos os que podem ver a personagem no seu diário, ou todos os jogadores.',
        options: {
          controllers: 'Quem a controla',
          journal: 'Como a personagem no diário',
          all: 'Todos os jogadores',
        },
      },
      handoutEdit: {
        label: 'Quem pode editar o handout do painel',
        help: 'As alterações ao texto do handout não mudam o painel e perdem-se quando ele é redesenhado. É melhor deixar em Ninguém.',
        options: { none: 'Ninguém', controllers: 'Quem a controla' },
      },
      deckFolder: {
        label: 'Pasta do diário para os painéis',
        help: 'A pasta do diário onde guardas os painéis. O ActionDeck diz ao Mestre que painéis estão fora dela. Deixa vazio para não usar nenhuma.',
      },
      deckName: {
        label: 'Nome do handout do painel',
        help: 'Nome de cada handout de painel. Tem de conter {character}.',
      },
    },
    help: {
      menu: 'Abrir o menu principal.',
      help: 'Mostrar esta ajuda.',
      settings: 'Abrir as definições (Mestre).',
      create: 'Criar um painel para os tokens selecionados, preenchido a partir da ficha.',
      deck: 'Abrir o menu do painel de uma personagem.',
      show: 'Mostrar os botões de um painel no chat.',
      scan: 'Adicionar um botão por cada Golpe da ficha.',
      add: 'Adicionar um botão a um painel.',
      rebuild: 'Redesenhar todos os handouts de painel.',
      use: 'Executar um botão de painel. Os botões de painel e as macros enviam isto.',
      adjust: 'Alterar um contador.',
      macro: 'Criar uma macro ou uma ação de token para um botão de painel.',
      macros: 'Listar as macros que o ActionDeck criou (Mestre).',
      undo: 'Repor o último botão removido de um painel.',
      convert:
        'Reescrever uma linha da ficha com uma receita do pacote, para que o lançamento da própria ficha publique o cartão alterado (Mestre).',
      revert: 'Repor uma linha convertida como estava (Mestre).',
      pack: 'Listar os pacotes, escrever um num handout, carregar um de um handout, ou remover um carregado (Mestre).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Ação de token',
      promptButton: 'Que botão',
      promptKind: 'Criar como',
      none: 'O ActionDeck ainda não criou nenhuma macro.',
    },
    packs: {
      intro:
        'Um pacote descreve uma ficha de personagem. Escreve um pacote num handout para o ler ou alterar, e depois volta a carregá-lo.',
      replaced: 'carregado de um handout em vez do incluído',
      loaded: 'carregado de um handout',
    },
    errors: {
      noEntry: 'Esse botão já não está no painel.',
      noEntryHint: 'Abre o painel outra vez, ou elimina a macro que enviou isto.',
      notYours: 'Não controlas {character}.',
      notAllowed: 'Não podes alterar o painel de {character}.',
      stale: '{name} já não está na ficha.',
      noLayout: 'O ActionDeck não tem um esquema de cartão para este tipo de botão.',
      badAdjust: 'Num contador usa: +1, -1 ou =3.',
      macroNotAllowed: 'O Mestre não permitiu que os jogadores criem macros.',
      macroFailed: 'O Roll20 não quis criar a macro.',
      noCharacter: 'Nenhuma personagem encontrada.',
      noCharacterHint:
        'Seleciona um token que represente uma personagem, ou indica o nome de uma personagem.',
      cannotAdd: 'Não foi possível adicionar isso.',
      gmOnly: 'Só o Mestre pode fazer isso.',
      badSetting: 'Essa definição ou esse valor não é válido.',
      unknown: 'Comando desconhecido. Escreve {command} help.',
      cannotConvert: 'Essa linha não pode ser convertida, ou já foi.',
      noPack: 'Não há nenhum pacote com esse ID.',
      badPack: 'Não foi possível carregar o pacote: {problem}.',
      badPackHint: 'O handout tem de se chamar ActionDeck Pack - <id> e conter o pacote em JSON.',
    },
    messages: {
      readyHint: 'Seleciona um token e escreve {command} para criar o seu painel.',
      ammoNone: 'Não resta {item}.',
      ammoUsed: 'Usado 1 {item}. Restam {left}.',
      sentToGm: 'O teu lançamento foi sussurrado ao Mestre.',
      atLimit: '{name} já está em {value}.',
      adjusted: '{name}: {value}',
      macroMade: 'Macro {name} criada. Está no separador Coleção, onde podes assinalar Na barra.',
      actionMade: 'Ação de token {name} adicionada a {character}. Seleciona o token para a ver.',
      rebuilt: 'Painéis redesenhados: {count}.',
      scanned: 'Botões adicionados: {count}.',
      added: 'Adicionado: {name}.',
      deleted: 'O painel de {character} foi eliminado.',
      converted: 'Linha convertida: {name}. Usa Repor linha para anular.',
      reverted: 'Linha reposta como estava: {name}.',
      packExported: 'O pacote está no handout {name}.',
      packLoaded: 'Pacote carregado: {name}.',
      rowAdded: 'Adicionado ao painel de {character}: {name}.',
      rowFound: '{character} tem uma linha nova na ficha: {name}.',
    },
    handout: {
      versionLabel: 'Versão',
      subtitle: 'Um Stream Deck para a tua ficha de personagem',
      overview: {
        heading: 'Visão geral',
        body: 'O ActionDeck dá a cada personagem um handout do diário cheio de botões: o seu painel. Pensa num Stream Deck: cada botão faz um trabalho inteiro com um só toque. Um botão pode publicar um cartão de ataque criado a partir da ficha atual, disparar um dos lançamentos da própria ficha, alterar um contador como os Pontos de Herói, ou enviar qualquer comando de chat. Os jogadores que controlam a personagem veem o painel no seu diário.',
      },
      quickStart: {
        heading: 'Início rápido',
        steps: [
          'Seleciona o token de uma personagem e escreve !actiondeck.',
          'Prime Criar painel. O ActionDeck adiciona um botão por cada Golpe da ficha.',
          'Prime Abrir painel. Mantém o handout aberto ao lado do mapa e prime os seus botões para lançar.',
          'Usa Adicionar um botão para adicionar feitiços, objetos alquímicos, ações, testes, contadores e botões de comando. Adicionar tudo leva uma secção inteira.',
          'Usa Editar ao lado de um botão para lhe mudar o nome, movê-lo, ou escolher a munição que usa.',
        ],
      },
      buttons: {
        heading: 'Tipos de botão',
        points: [
          'Da ficha: um ataque, feitiço, bomba, elixir, veneno, ação ou outra linha da ficha. Publica um cartão criado pelo ActionDeck, ou dispara o lançamento da própria ficha, conforme escolhido em Editar.',
          'Teste ou salvaguarda: um lançamento de perícia, de salvaguarda, de atributo ou de Perceção.',
          'Contador: um número da ficha com botões - e +, como os Pontos de Herói ou as flechas.',
          'Comando: qualquer texto de chat, macro ou comando de Mod.',
          'Um botão pode gastar uma munição em cada toque, ou descontar o seu próprio objeto, como faz uma bomba.',
          'Removeste um botão por engano? Usa Anular remoção no menu do painel.',
        ],
      },
      macros: {
        heading: 'Macros',
        points: [
          'Prime Criar uma macro Action Deck no fundo de um painel e escolhe um botão da lista.',
          'Escolhe Macro para a tua barra de macros, ou Ação de token para a veres quando o token está selecionado.',
          'A macro executa o botão do painel, por isso continua a funcionar quando o botão muda de nome ou de lugar.',
        ],
      },
      packs: {
        heading: 'Pacotes e outras fichas',
        points: [
          'Tudo o que o ActionDeck sabe sobre uma ficha de personagem está num pacote: as suas secções, os seus botões de lançamento e os seus contadores.',
          'Escreve !actiondeck pack list (Mestre). Escrever em handout põe um pacote num handout chamado ActionDeck Pack - <id> em JSON.',
          'Altera o JSON, ou escreve um pacote novo para outra ficha, e depois prime Carregar de handout.',
          'Um pacote carregado com o mesmo ID de um pacote incluído substitui-o até o removeres.',
        ],
      },
      sharing: {
        heading: 'Quem vê e altera um painel',
        points: [
          'O handout de um painel é partilhado com os jogadores que controlam a personagem. O Mestre pode alargar isto nas definições.',
          'Só o assistente altera um painel. O handout é redesenhado a partir dele, por isso escrever no handout não muda nada.',
          'Um jogador só pode premir botões, alterar contadores e criar macros para as personagens que controla.',
          'O Roll20 não permite que um Mod ponha handouts em pastas do diário. Cria uma pasta, arrasta os painéis para lá uma vez, e eles ficam lá. O menu principal diz ao Mestre que painéis estão fora dela.',
        ],
      },
      convert: {
        heading: 'Converter linhas da ficha',
        points: [
          'Um pacote pode conter receitas que reescrevem os campos de uma linha, para que o botão de lançamento da própria ficha publique um cartão alterado.',
          'Abre um botão com Editar e prime Converter linha (Mestre). Repor linha deixa os campos exatamente como estavam.',
          'Os cartões do ActionDeck não precisam disto. É para quem também lança a partir da ficha.',
        ],
      },
      commands: {
        heading: 'Comandos',
        intro: 'Tudo pode ser feito a partir do menu. Os comandos são para as macros.',
        colCommand: 'Comando',
        colDesc: 'O que faz',
      },
      settings: {
        heading: 'Definições',
        intro: 'Só o Mestre pode alterar as definições.',
        colKey: 'Definição',
        colDesc: 'O que faz',
      },
      languages: {
        heading: 'Idiomas',
        body: 'O ActionDeck fala estes idiomas. O Mestre escolhe um nas definições. Os nomes de botões e de secções que vêm de um pacote ficam em inglês.',
        colLanguage: 'Idioma',
        colNative: 'Nome próprio',
        colCode: 'Código',
      },
      credits: {
        heading: 'Créditos',
        maintainer: 'Escrito por',
      },
    },
  };

  // Português do Brasil (Brazilian Portuguese).
  var localePtBR = {
    titles: {
      ready: 'O ActionDeck está pronto',
      deck: 'Painel: {character}',
      add: 'Adicionar a {character}',
      ammo: 'Qual munição?',
      items: 'Qual item contar?',
      settings: 'Configurações do ActionDeck',
      help: 'Ajuda do ActionDeck',
      macros: 'Macros do ActionDeck',
      packs: 'Pacotes do ActionDeck',
    },
    buttons: {
      manage: 'Gerenciar',
      createDeck: 'Criar painel',
      help: 'Ajuda',
      settings: 'Configurações',
      rebuildAll: 'Redesenhar todos',
      macros: 'Macros',
      open: 'Abrir painel',
      showInChat: 'Mostrar no chat',
      add: 'Adicionar um botão',
      scan: 'Ler a ficha',
      rebuild: 'Redesenhar',
      deleteDeck: 'Excluir painel',
      edit: 'Editar',
      itemCounter: 'Um item',
      otherAttribute: 'Outro atributo',
      commandButton: 'Um botão de comando',
      back: 'Voltar',
      addThis: 'Adicionar',
      useThis: 'Usar esta',
      noAmmo: 'Sem munição',
      rename: 'Renomear',
      regroup: 'Mudar de seção',
      remove: 'Remover',
      createMacro: 'Criar uma macro Action Deck',
      undo: 'Desfazer remoção',
      packs: 'Pacotes',
      addAll: 'Adicionar tudo',
      convert: 'Converter linha',
      revert: 'Restaurar linha',
      packExport: 'Gravar em handout',
      packLoad: 'Carregar de handout',
      packLoadNew: 'Carregar outro pacote',
    },
    menu: {
      selected: 'Tokens selecionados',
      decks: 'Painéis',
      noDecks: 'Ainda não há painéis. Selecione um token e use Criar painel.',
      folderMissing:
        'Para manter os painéis juntos, crie no diário uma pasta chamada {folder} e arraste para ela estes painéis: {decks}. O Roll20 não permite que um Mod mova as entradas do diário.',
      folderOutside:
        'Ainda não estão na pasta {folder} do diário: {decks}. Arraste-os para dentro; eles ficam lá quando são redesenhados.',
    },
    prompts: {
      deleteDeck: 'Excluir este painel e o handout dele?',
      no: 'Não',
      yes: 'Sim',
      attrName: 'Nome do atributo na ficha',
      label: 'Nome a mostrar',
      command: 'Texto ou comando a enviar no chat',
      group: 'Nome da seção',
      packId: 'ID do pacote como está no nome do handout',
    },
    deck: {
      stale: 'não está mais na ficha',
      ungrouped: 'Botões',
      empty: 'Este painel ainda não tem botões. O Mestre pode adicionar alguns com {command}.',
      footer: 'Digite {command} para gerenciar os painéis.',
    },
    wizard: {
      fromSheet: 'Da ficha ({pack})',
      noSections:
        'Esta ficha não tem seções que o ActionDeck conheça. Adicione contadores e botões de comando abaixo.',
      checks: 'Testes e salvamentos',
      ownCount: 'A quantidade deste mesmo item',
      counters: 'Contadores',
      commands: 'Comandos',
      noRows: 'A ficha não tem nada nesta seção.',
      noItems: 'A ficha não tem itens para contar.',
    },
    entry: {
      kind: 'Tipo',
      kinds: {
        row: 'Da ficha',
        check: 'Teste ou salvamento',
        resource: 'Contador',
        command: 'Comando',
      },
      group: 'Seção',
      mode: 'Rola com',
      modeCard: 'Cartão do ActionDeck',
      modeSheet: 'A rolagem da própria ficha',
      ammo: 'Usa munição',
      ammoNone: 'Nenhuma',
      converted: 'Esta linha foi convertida',
    },
    settings: {
      language: {
        label: 'Idioma',
        help: 'Idioma dos menus e dos handouts.',
      },
      wizardAccess: {
        label: 'Quem pode alterar os painéis',
        help: 'Só o Mestre, ou também os jogadores para os personagens que controlam.',
        options: { gm: 'Só o Mestre', players: 'O Mestre e os jogadores que controlam' },
      },
      macroAccess: {
        label: 'Quem pode criar macros',
        help: 'Só o Mestre, ou também os jogadores para os personagens que controlam.',
        options: { gm: 'Só o Mestre', players: 'O Mestre e os jogadores que controlam' },
      },
      visibility: {
        label: 'Quem vê os cartões',
        help: 'Seguir a configuração de sussurro da ficha, mostrar a todos, ou sussurrar para o Mestre.',
        options: { sheet: 'Como a ficha indicar', public: 'Todos', gm: 'Só o Mestre' },
      },
      speakAs: {
        label: 'Os cartões são publicados como',
        help: 'O personagem ou o jogador que pressionou o botão.',
        options: { character: 'O personagem', player: 'O jogador' },
      },
      injections: {
        label: 'Texto de modelo digitado nos campos da ficha',
        help: 'Respeitá-lo como faz a rolagem da própria ficha, ou retirá-lo dos cartões.',
        options: { honour: 'Respeitar', strip: 'Retirar' },
      },
      pack: {
        label: 'Ficha de personagem',
        help: 'Qual pacote o jogo usa. Detectar descobre isso para cada personagem.',
        auto: 'Detectar',
      },
      deckSync: {
        label: 'Linhas novas na ficha',
        help: 'Quando um ataque ou magia novo aparece em uma seção que um painel já usa: perguntar ao Mestre, adicionar um botão, ou não fazer nada.',
        options: { ask: 'Perguntar ao Mestre', auto: 'Adicionar um botão', off: 'Não fazer nada' },
      },
      deckSharing: {
        label: 'Quem vê um painel',
        help: 'Quem controla o personagem, todos os que podem ver o personagem no diário, ou todos os jogadores.',
        options: {
          controllers: 'Quem o controla',
          journal: 'Como o personagem no diário',
          all: 'Todos os jogadores',
        },
      },
      handoutEdit: {
        label: 'Quem pode editar o handout do painel',
        help: 'As edições no texto do handout não mudam o painel e se perdem quando ele é redesenhado. É melhor deixar em Ninguém.',
        options: { none: 'Ninguém', controllers: 'Quem o controla' },
      },
      deckFolder: {
        label: 'Pasta do diário para os painéis',
        help: 'A pasta do diário onde você guarda os painéis. O ActionDeck avisa o Mestre quais painéis estão fora dela. Deixe vazio para não usar nenhuma.',
      },
      deckName: {
        label: 'Nome do handout do painel',
        help: 'Nome de cada handout de painel. Deve conter {character}.',
      },
    },
    help: {
      menu: 'Abrir o menu principal.',
      help: 'Mostrar esta ajuda.',
      settings: 'Abrir as configurações (Mestre).',
      create: 'Criar um painel para os tokens selecionados, preenchido a partir da ficha.',
      deck: 'Abrir o menu do painel de um personagem.',
      show: 'Mostrar os botões de um painel no chat.',
      scan: 'Adicionar um botão para cada Golpe da ficha.',
      add: 'Adicionar um botão a um painel.',
      rebuild: 'Redesenhar todos os handouts de painel.',
      use: 'Executar um botão de painel. Os botões de painel e as macros enviam isto.',
      adjust: 'Alterar um contador.',
      macro: 'Criar uma macro ou uma ação de token para um botão de painel.',
      macros: 'Listar as macros que o ActionDeck criou (Mestre).',
      undo: 'Devolver o último botão removido de um painel.',
      convert:
        'Reescrever uma linha da ficha com uma receita do pacote, para que a rolagem da própria ficha publique o cartão alterado (Mestre).',
      revert: 'Deixar uma linha convertida como estava (Mestre).',
      pack: 'Listar os pacotes, gravar um em um handout, carregar um de um handout, ou remover um carregado (Mestre).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Ação de token',
      promptButton: 'Qual botão',
      promptKind: 'Criar como',
      none: 'O ActionDeck ainda não criou nenhuma macro.',
    },
    packs: {
      intro:
        'Um pacote descreve uma ficha de personagem. Grave um pacote em um handout para ler ou alterar, e depois carregue de volta.',
      replaced: 'carregado de um handout no lugar do embutido',
      loaded: 'carregado de um handout',
    },
    errors: {
      noEntry: 'Esse botão não está mais no painel.',
      noEntryHint: 'Abra o painel de novo, ou exclua a macro que enviou isto.',
      notYours: 'Você não controla {character}.',
      notAllowed: 'Você não pode alterar o painel de {character}.',
      stale: '{name} não está mais na ficha.',
      noLayout: 'O ActionDeck não tem um layout de cartão para este tipo de botão.',
      badAdjust: 'Em um contador use: +1, -1 ou =3.',
      macroNotAllowed: 'O Mestre não permitiu que os jogadores criem macros.',
      macroFailed: 'O Roll20 não quis criar a macro.',
      noCharacter: 'Nenhum personagem encontrado.',
      noCharacterHint:
        'Selecione um token que represente um personagem, ou informe o nome de um personagem.',
      cannotAdd: 'Não foi possível adicionar isso.',
      gmOnly: 'Só o Mestre pode fazer isso.',
      badSetting: 'Essa configuração ou esse valor não é válido.',
      unknown: 'Comando desconhecido. Digite {command} help.',
      cannotConvert: 'Essa linha não pode ser convertida, ou já foi.',
      noPack: 'Não há nenhum pacote com esse ID.',
      badPack: 'Não foi possível carregar o pacote: {problem}.',
      badPackHint: 'O handout deve se chamar ActionDeck Pack - <id> e conter o pacote em JSON.',
    },
    messages: {
      readyHint: 'Selecione um token e digite {command} para criar o painel dele.',
      ammoNone: 'Não resta {item}.',
      ammoUsed: 'Usado 1 {item}. Restam {left}.',
      sentToGm: 'Sua rolagem foi sussurrada para o Mestre.',
      atLimit: '{name} já está em {value}.',
      adjusted: '{name}: {value}',
      macroMade: 'Macro {name} criada. Ela está na aba Coleção, onde você pode marcar Na barra.',
      actionMade: 'Ação de token {name} adicionada a {character}. Selecione o token para vê-la.',
      rebuilt: 'Painéis redesenhados: {count}.',
      scanned: 'Botões adicionados: {count}.',
      added: 'Adicionado: {name}.',
      deleted: 'O painel de {character} foi excluído.',
      converted: 'Linha convertida: {name}. Use Restaurar linha para desfazer.',
      reverted: 'Linha restaurada como estava: {name}.',
      packExported: 'O pacote está no handout {name}.',
      packLoaded: 'Pacote carregado: {name}.',
      rowAdded: 'Adicionado ao painel de {character}: {name}.',
      rowFound: '{character} tem uma linha nova na ficha: {name}.',
    },
    handout: {
      versionLabel: 'Versão',
      subtitle: 'Um Stream Deck para a sua ficha de personagem',
      overview: {
        heading: 'Visão geral',
        body: 'O ActionDeck dá a cada personagem um handout do diário cheio de botões: o painel dele. Pense em um Stream Deck: cada botão faz um trabalho inteiro com um só toque. Um botão pode publicar um cartão de ataque montado a partir da ficha atual, disparar uma das rolagens da própria ficha, alterar um contador como os Pontos Heroicos, ou enviar qualquer comando de chat. Os jogadores que controlam o personagem veem o painel no diário deles.',
      },
      quickStart: {
        heading: 'Início rápido',
        steps: [
          'Selecione o token de um personagem e digite !actiondeck.',
          'Pressione Criar painel. O ActionDeck adiciona um botão para cada Golpe da ficha.',
          'Pressione Abrir painel. Deixe o handout aberto ao lado do mapa e pressione os botões dele para rolar.',
          'Use Adicionar um botão para adicionar magias, itens alquímicos, ações, testes, contadores e botões de comando. Adicionar tudo pega uma seção inteira.',
          'Use Editar ao lado de um botão para renomeá-lo, movê-lo, ou escolher a munição que ele usa.',
        ],
      },
      buttons: {
        heading: 'Tipos de botão',
        points: [
          'Da ficha: um ataque, magia, bomba, elixir, veneno, ação ou outra linha da ficha. Publica um cartão montado pelo ActionDeck, ou dispara a rolagem da própria ficha, conforme escolhido em Editar.',
          'Teste ou salvamento: uma rolagem de perícia, de salvamento, de atributo ou de Percepção.',
          'Contador: um número da ficha com botões - e +, como os Pontos Heroicos ou as flechas.',
          'Comando: qualquer texto de chat, macro ou comando de Mod.',
          'Um botão pode gastar uma munição a cada toque, ou descontar o próprio item, como faz uma bomba.',
          'Removeu um botão por engano? Use Desfazer remoção no menu do painel.',
        ],
      },
      macros: {
        heading: 'Macros',
        points: [
          'Pressione Criar uma macro Action Deck no pé de um painel e escolha um botão da lista.',
          'Escolha Macro para a sua barra de macros, ou Ação de token para vê-la quando o token está selecionado.',
          'A macro executa o botão do painel, então continua funcionando quando o botão é renomeado ou movido.',
        ],
      },
      packs: {
        heading: 'Pacotes e outras fichas',
        points: [
          'Tudo o que o ActionDeck sabe sobre uma ficha de personagem está em um pacote: as seções, os botões de rolagem e os contadores.',
          'Digite !actiondeck pack list (Mestre). Gravar em handout coloca um pacote em um handout chamado ActionDeck Pack - <id> em JSON.',
          'Altere o JSON, ou escreva um pacote novo para outra ficha, e depois pressione Carregar de handout.',
          'Um pacote carregado com o mesmo ID de um pacote embutido o substitui até você removê-lo.',
        ],
      },
      sharing: {
        heading: 'Quem vê e altera um painel',
        points: [
          'O handout de um painel é compartilhado com os jogadores que controlam o personagem. O Mestre pode ampliar isso nas configurações.',
          'Só o assistente altera um painel. O handout é redesenhado a partir dele, então digitar no handout não muda nada.',
          'Um jogador só pode pressionar botões, alterar contadores e criar macros para os personagens que controla.',
          'O Roll20 não permite que um Mod coloque handouts em pastas do diário. Crie uma pasta, arraste os painéis para ela uma vez, e eles ficam lá. O menu principal avisa o Mestre quais painéis estão fora dela.',
        ],
      },
      convert: {
        heading: 'Converter linhas da ficha',
        points: [
          'Um pacote pode conter receitas que reescrevem os campos de uma linha, para que o botão de rolagem da própria ficha publique um cartão alterado.',
          'Abra um botão com Editar e pressione Converter linha (Mestre). Restaurar linha deixa os campos exatamente como estavam.',
          'Os cartões do ActionDeck não precisam disso. É para quem também rola pela ficha.',
        ],
      },
      commands: {
        heading: 'Comandos',
        intro: 'Tudo pode ser feito pelo menu. Os comandos são para as macros.',
        colCommand: 'Comando',
        colDesc: 'O que faz',
      },
      settings: {
        heading: 'Configurações',
        intro: 'Só o Mestre pode alterar as configurações.',
        colKey: 'Configuração',
        colDesc: 'O que faz',
      },
      languages: {
        heading: 'Idiomas',
        body: 'O ActionDeck fala estes idiomas. O Mestre escolhe um nas configurações. Os nomes de botões e de seções que vêm de um pacote ficam em inglês.',
        colLanguage: 'Idioma',
        colNative: 'Nome próprio',
        colCode: 'Código',
      },
      credits: {
        heading: 'Créditos',
        maintainer: 'Escrito por',
      },
    },
  };

  // Russian
  var localeRu = {
    titles: {
      ready: 'ActionDeck готов к работе',
      deck: 'Пульт: {character}',
      add: 'Добавить для {character}',
      ammo: 'Какие боеприпасы?',
      items: 'Какой предмет считать?',
      settings: 'Настройки ActionDeck',
      help: 'Справка ActionDeck',
      macros: 'Макросы ActionDeck',
      packs: 'Пакеты ActionDeck',
    },
    buttons: {
      manage: 'Управление',
      createDeck: 'Создать пульт',
      help: 'Справка',
      settings: 'Настройки',
      rebuildAll: 'Обновить все пульты',
      macros: 'Макросы',
      open: 'Открыть пульт',
      showInChat: 'Показать в чате',
      add: 'Добавить кнопку',
      scan: 'Сканировать лист',
      rebuild: 'Обновить',
      deleteDeck: 'Удалить пульт',
      edit: 'Изменить',
      itemCounter: 'Предмет',
      otherAttribute: 'Другой атрибут',
      commandButton: 'Кнопка команды',
      back: 'Назад',
      addThis: 'Добавить',
      useThis: 'Выбрать',
      noAmmo: 'Без боеприпасов',
      rename: 'Переименовать',
      regroup: 'Сменить раздел',
      remove: 'Убрать',
      createMacro: 'Создать макрос Action Deck',
      undo: 'Вернуть кнопку',
      packs: 'Пакеты',
      addAll: 'Добавить все',
      convert: 'Преобразовать строку',
      revert: 'Вернуть строку',
      packExport: 'Записать в материал',
      packLoad: 'Загрузить из материала',
      packLoadNew: 'Загрузить другой пакет',
    },
    menu: {
      selected: 'Выбранные токены',
      decks: 'Пульты',
      noDecks: 'Пультов пока нет. Выберите токен и нажмите «Создать пульт».',
      folderMissing:
        'Чтобы пульты лежали вместе, создайте в журнале папку {folder} и перетащите в неё эти пульты: {decks}. Roll20 не позволяет Mod перемещать записи журнала.',
      folderOutside:
        'Ещё не в папке журнала {folder}: {decks}. Перетащите их туда; после обновления они останутся на месте.',
    },
    prompts: {
      deleteDeck: 'Удалить этот пульт и его раздаточный материал?',
      no: 'Нет',
      yes: 'Да',
      attrName: 'Название атрибута на листе',
      label: 'Отображаемое название',
      command: 'Текст для чата или команда',
      group: 'Название раздела',
      packId: 'ID пакета как в названии раздаточного материала',
    },
    deck: {
      stale: 'больше нет на листе',
      ungrouped: 'Кнопки',
      empty: 'На этом пульте пока нет кнопок. Мастер может добавить их командой {command}.',
      footer: 'Введите {command}, чтобы управлять пультами.',
    },
    wizard: {
      fromSheet: 'С листа ({pack})',
      noSections:
        'На этом листе нет разделов, известных ActionDeck. Ниже можно добавить счётчики и кнопки команд.',
      checks: 'Проверки и спасброски',
      ownCount: 'Количество самого предмета',
      counters: 'Счётчики',
      commands: 'Команды',
      noRows: 'На листе в этом разделе ничего нет.',
      noItems: 'На листе нет предметов, которые можно считать.',
    },
    entry: {
      kind: 'Вид',
      kinds: {
        row: 'С листа',
        check: 'Проверка или спасбросок',
        resource: 'Счётчик',
        command: 'Команда',
      },
      group: 'Раздел',
      mode: 'Бросок через',
      modeCard: 'Карточка ActionDeck',
      modeSheet: 'Собственный бросок листа',
      ammo: 'Тратит боеприпасы',
      ammoNone: 'Нет',
      converted: 'Эта строка преобразована',
    },
    settings: {
      language: {
        label: 'Язык',
        help: 'Язык меню и раздаточных материалов.',
      },
      wizardAccess: {
        label: 'Кто может менять пульты',
        help: 'Только Мастер или также игроки для персонажей, которыми они управляют.',
        options: { gm: 'Только Мастер', players: 'Мастер и управляющие игроки' },
      },
      macroAccess: {
        label: 'Кто может создавать макросы',
        help: 'Только Мастер или также игроки для персонажей, которыми они управляют.',
        options: { gm: 'Только Мастер', players: 'Мастер и управляющие игроки' },
      },
      visibility: {
        label: 'Кто видит карточки',
        help: 'Как задано в настройке шёпота на листе, показывать всем или шептать Мастеру.',
        options: { sheet: 'Как задано на листе', public: 'Все', gm: 'Только Мастер' },
      },
      speakAs: {
        label: 'От чьего имени карточки',
        help: 'От имени персонажа или игрока, нажавшего кнопку.',
        options: { character: 'Персонаж', player: 'Игрок' },
      },
      injections: {
        label: 'Текст шаблона в полях листа',
        help: 'Учитывать его, как при собственном броске листа, или убирать из карточек.',
        options: { honour: 'Учитывать', strip: 'Убирать' },
      },
      pack: {
        label: 'Лист персонажа',
        help: 'Какой пакет используется в игре. «Определять» подбирает его для каждого персонажа.',
        auto: 'Определять',
      },
      deckSync: {
        label: 'Новые строки на листе',
        help: 'Когда в разделе, который уже используется пультом, появляется новая атака или заклинание: спросить Мастера, добавить кнопку или ничего не делать.',
        options: { ask: 'Спросить Мастера', auto: 'Добавить кнопку', off: 'Ничего не делать' },
      },
      deckSharing: {
        label: 'Кто видит пульт',
        help: 'Те, кто управляет персонажем, все, кто видит персонажа в журнале, или все игроки.',
        options: {
          controllers: 'Управляющие',
          journal: 'Как персонаж в журнале',
          all: 'Все игроки',
        },
      },
      handoutEdit: {
        label: 'Кто может править материал пульта',
        help: 'Правки текста раздаточного материала не меняют пульт и пропадают при следующем обновлении. Лучше оставить «Никто».',
        options: { none: 'Никто', controllers: 'Управляющие' },
      },
      deckFolder: {
        label: 'Папка журнала для пультов',
        help: 'Папка журнала, в которой вы храните пульты. ActionDeck сообщает Мастеру, какие пульты лежат вне её. Оставьте пустым, если папка не нужна.',
      },
      deckName: {
        label: 'Название материала пульта',
        help: 'Название раздаточного материала каждого пульта. Должно содержать {character}.',
      },
    },
    help: {
      menu: 'Открыть главное меню.',
      help: 'Показать эту справку.',
      settings: 'Открыть настройки (Мастер).',
      create: 'Создать пульт для выбранных токенов и заполнить его с листа.',
      deck: 'Открыть меню пульта персонажа.',
      show: 'Показать кнопки пульта в чате.',
      scan: 'Добавить кнопку для каждого удара на листе.',
      add: 'Добавить кнопку на пульт.',
      rebuild: 'Обновить раздаточные материалы всех пультов.',
      use: 'Нажать кнопку пульта. Эту команду отправляют кнопки пульта и макросы.',
      adjust: 'Изменить счётчик.',
      macro: 'Создать макрос или действие токена для кнопки пульта.',
      macros: 'Показать макросы, созданные ActionDeck (Мастер).',
      undo: 'Вернуть кнопку, которую убрали с пульта последней.',
      convert:
        'Переписать строку листа по рецепту из пакета, чтобы собственный бросок листа выводил изменённую карточку (Мастер).',
      revert: 'Вернуть преобразованную строку в прежний вид (Мастер).',
      pack: 'Показать пакеты, записать пакет в раздаточный материал, загрузить пакет из раздаточного материала или убрать загруженный (Мастер).',
    },
    macro: {
      kindMacro: 'Макрос',
      kindAction: 'Действие токена',
      promptButton: 'Какая кнопка',
      promptKind: 'Создать как',
      none: 'ActionDeck пока не создал ни одного макроса.',
    },
    packs: {
      intro:
        'Пакет описывает один лист персонажа. Запишите пакет в раздаточный материал, чтобы прочитать или изменить его, а затем загрузите обратно.',
      replaced: 'загружен из раздаточного материала вместо встроенного',
      loaded: 'загружен из раздаточного материала',
    },
    errors: {
      noEntry: 'Этой кнопки больше нет на пульте.',
      noEntryHint: 'Откройте пульт заново или удалите макрос, который отправил эту команду.',
      notYours: 'Вы не управляете персонажем {character}.',
      notAllowed: 'Вам нельзя менять пульт персонажа {character}.',
      stale: '{name}: больше нет на листе.',
      noLayout: 'В ActionDeck нет макета карточки для кнопок этого вида.',
      badAdjust: 'Для счётчика используйте +1, -1 или =3.',
      macroNotAllowed: 'Мастер не разрешил игрокам создавать макросы.',
      macroFailed: 'Roll20 не создал макрос.',
      noCharacter: 'Персонаж не найден.',
      noCharacterHint: 'Выберите токен, который представляет персонажа, или укажите имя персонажа.',
      cannotAdd: 'Это не удалось добавить.',
      gmOnly: 'Это может делать только Мастер.',
      badSetting: 'Такой настройки или значения нет.',
      unknown: 'Неизвестная команда. Введите {command} help.',
      cannotConvert: 'Эту строку нельзя преобразовать, или она уже преобразована.',
      noPack: 'Пакета с таким ID нет.',
      badPack: 'Не удалось загрузить пакет: {problem}.',
      badPackHint:
        'Раздаточный материал должен называться ActionDeck Pack - <id> и содержать пакет в формате JSON.',
    },
    messages: {
      readyHint: 'Выберите токен и введите {command}, чтобы создать его пульт.',
      ammoNone: 'Не осталось: {item}.',
      ammoUsed: 'Потрачено: {item}, 1 шт. Осталось: {left}.',
      sentToGm: 'Ваш бросок отправлен шёпотом Мастеру.',
      atLimit: '{name}: уже {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Макрос {name} создан. Он находится на вкладке «Коллекция» (Collection), там можно отметить «На панели» (In Bar).',
      actionMade:
        'Действие токена {name} добавлено для {character}. Выберите токен, чтобы его увидеть.',
      rebuilt: 'Обновлено пультов: {count}.',
      scanned: 'Добавлено кнопок: {count}.',
      added: 'Добавлено: {name}.',
      deleted: 'Пульт персонажа {character} удалён.',
      converted: 'Строка {name} преобразована. Чтобы отменить, нажмите «Вернуть строку».',
      reverted: 'Строка {name} возвращена в прежний вид.',
      packExported: 'Пакет записан в раздаточный материал {name}.',
      packLoaded: 'Пакет загружен: {name}.',
      rowAdded: 'Кнопка {name} добавлена на пульт персонажа {character}.',
      rowFound: 'У персонажа {character} новая строка на листе: {name}.',
    },
    handout: {
      versionLabel: 'Версия',
      subtitle: 'Stream Deck для вашего листа персонажа',
      overview: {
        heading: 'Обзор',
        body: 'ActionDeck даёт каждому персонажу раздаточный материал с кнопками в журнале. Это его пульт. Представьте Stream Deck: каждая кнопка выполняет целое действие за одно нажатие. Кнопка может вывести карточку атаки, собранную по текущим данным листа, запустить собственный бросок листа, изменить счётчик, например очки героизма, или отправить любую команду в чат. Игроки, которые управляют персонажем, видят пульт в своём журнале.',
      },
      quickStart: {
        heading: 'Быстрый старт',
        steps: [
          'Выберите токен персонажа и введите !actiondeck.',
          'Нажмите «Создать пульт». ActionDeck добавит кнопку для каждого удара на листе.',
          'Нажмите «Открыть пульт». Держите раздаточный материал открытым рядом с картой и нажимайте кнопки, чтобы делать броски.',
          'Кнопкой «Добавить кнопку» добавляйте заклинания, алхимические предметы, действия, проверки, счётчики и кнопки команд. «Добавить все» берёт весь раздел.',
          'Нажмите «Изменить» рядом с кнопкой, чтобы переименовать её, переместить или выбрать боеприпасы, которые она тратит.',
        ],
      },
      buttons: {
        heading: 'Виды кнопок',
        points: [
          'С листа: атака, заклинание, бомба, эликсир, яд, действие или другая строка листа. Кнопка выводит карточку, собранную ActionDeck, или запускает собственный бросок листа. Это выбирается в меню «Изменить».',
          'Проверка или спасбросок: бросок навыка, спасбросок, бросок характеристики или Восприятия.',
          'Счётчик: число на листе с кнопками - и +, например очки героизма или стрелы.',
          'Команда: любой текст для чата, макрос или команда Mod.',
          'Кнопка может тратить один боеприпас при каждом нажатии или уменьшать количество собственного предмета, как бомба.',
          'Убрали кнопку по ошибке? Нажмите «Вернуть кнопку» в меню пульта.',
        ],
      },
      macros: {
        heading: 'Макросы',
        points: [
          'Нажмите «Создать макрос Action Deck» внизу пульта и выберите кнопку из списка.',
          'Выберите «Макрос» для панели макросов или «Действие токена», чтобы видеть его, когда токен выбран.',
          'Макрос нажимает кнопку пульта, поэтому он продолжает работать, когда кнопку переименовали или переместили.',
        ],
      },
      packs: {
        heading: 'Пакеты и другие листы',
        points: [
          'Всё, что ActionDeck знает о листе персонажа, находится в пакете: разделы листа, его кнопки бросков и счётчики.',
          'Введите !actiondeck pack list (Мастер). «Записать в материал» помещает пакет в раздаточный материал с названием ActionDeck Pack - <id> в формате JSON.',
          'Измените JSON или напишите новый пакет для другого листа, затем нажмите «Загрузить из материала».',
          'Загруженный пакет с тем же ID, что у встроенного, заменяет его, пока вы его не уберёте.',
        ],
      },
      sharing: {
        heading: 'Кто видит и меняет пульт',
        points: [
          'Раздаточный материал пульта доступен игрокам, которые управляют персонажем. Мастер может расширить доступ в настройках.',
          'Пульт меняется только через меню в чате. Раздаточный материал перерисовывается по нему, поэтому правки в самом материале ничего не меняют.',
          'Игрок может нажимать кнопки, менять счётчики и создавать макросы только для персонажей, которыми он управляет.',
          'Roll20 не позволяет Mod класть раздаточные материалы в папки журнала. Создайте папку и один раз перетащите в неё пульты: они там останутся. Главное меню сообщает Мастеру, какие пульты лежат вне папки.',
        ],
      },
      convert: {
        heading: 'Преобразование строк листа',
        points: [
          'В пакете могут быть рецепты, которые переписывают поля строки, чтобы собственная кнопка броска на листе выводила изменённую карточку.',
          'Откройте кнопку через «Изменить» и нажмите «Преобразовать строку» (Мастер). «Вернуть строку» точно восстанавливает поля.',
          'Карточкам ActionDeck это не нужно. Это для тех, кто делает броски и с листа.',
        ],
      },
      commands: {
        heading: 'Команды',
        intro: 'Всё можно сделать через меню. Команды нужны для макросов.',
        colCommand: 'Команда',
        colDesc: 'Что делает',
      },
      settings: {
        heading: 'Настройки',
        intro: 'Менять настройки может только Мастер.',
        colKey: 'Настройка',
        colDesc: 'Что делает',
      },
      languages: {
        heading: 'Языки',
        body: 'ActionDeck работает на этих языках. Мастер выбирает язык в настройках. Названия кнопок и разделов, взятые из пакета, остаются на английском.',
        colLanguage: 'Язык',
        colNative: 'Самоназвание',
        colCode: 'Код',
      },
      credits: {
        heading: 'Авторы',
        maintainer: 'Автор',
      },
    },
  };

  // Español (Spanish).
  var localeEs = {
    titles: {
      ready: 'ActionDeck está listo',
      deck: 'Panel: {character}',
      add: 'Añadir a {character}',
      ammo: '¿Qué munición?',
      items: '¿Qué objeto contar?',
      settings: 'Ajustes de ActionDeck',
      help: 'Ayuda de ActionDeck',
      macros: 'Macros de ActionDeck',
      packs: 'Paquetes de ActionDeck',
    },
    buttons: {
      manage: 'Gestionar',
      createDeck: 'Crear panel',
      help: 'Ayuda',
      settings: 'Ajustes',
      rebuildAll: 'Redibujar todos',
      macros: 'Macros',
      open: 'Abrir panel',
      showInChat: 'Mostrar en el chat',
      add: 'Añadir un botón',
      scan: 'Leer la hoja',
      rebuild: 'Redibujar',
      deleteDeck: 'Eliminar panel',
      edit: 'Editar',
      itemCounter: 'Un objeto',
      otherAttribute: 'Otro atributo',
      commandButton: 'Un botón de comando',
      back: 'Atrás',
      addThis: 'Añadir',
      useThis: 'Usar esta',
      noAmmo: 'Sin munición',
      rename: 'Renombrar',
      regroup: 'Cambiar sección',
      remove: 'Quitar',
      createMacro: 'Crear una macro de Action Deck',
      undo: 'Deshacer quitar',
      packs: 'Paquetes',
      addAll: 'Añadir todo',
      convert: 'Convertir fila',
      revert: 'Restaurar fila',
      packExport: 'Escribir en documento',
      packLoad: 'Cargar de documento',
      packLoadNew: 'Cargar otro paquete',
    },
    menu: {
      selected: 'Fichas seleccionadas',
      decks: 'Paneles',
      noDecks: 'Todavía no hay paneles. Selecciona una ficha y usa Crear panel.',
      folderMissing:
        'Para tener los paneles juntos, crea en el diario una carpeta llamada {folder} y arrastra a ella estos paneles: {decks}. Roll20 no permite que un Mod mueva las entradas del diario.',
      folderOutside:
        'Aún no están en la carpeta {folder} del diario: {decks}. Arrástralos dentro; se quedan ahí cuando se redibujan.',
    },
    prompts: {
      deleteDeck: '¿Eliminar este panel y su documento?',
      no: 'No',
      yes: 'Sí',
      attrName: 'Nombre del atributo en la hoja',
      label: 'Nombre que se muestra',
      command: 'Texto o comando que se envía al chat',
      group: 'Nombre de la sección',
      packId: 'ID del paquete como aparece en el nombre del documento',
    },
    deck: {
      stale: 'ya no está en la hoja',
      ungrouped: 'Botones',
      empty: 'Este panel todavía no tiene botones. El DJ puede añadir algunos con {command}.',
      footer: 'Escribe {command} para gestionar los paneles.',
    },
    wizard: {
      fromSheet: 'De la hoja ({pack})',
      noSections:
        'Esta hoja no tiene secciones que ActionDeck conozca. Añade contadores y botones de comando abajo.',
      checks: 'Pruebas y salvaciones',
      ownCount: 'La cantidad de este mismo objeto',
      counters: 'Contadores',
      commands: 'Comandos',
      noRows: 'La hoja no tiene nada en esta sección.',
      noItems: 'La hoja no tiene objetos que contar.',
    },
    entry: {
      kind: 'Tipo',
      kinds: {
        row: 'De la hoja',
        check: 'Prueba o salvación',
        resource: 'Contador',
        command: 'Comando',
      },
      group: 'Sección',
      mode: 'Tira con',
      modeCard: 'Tarjeta de ActionDeck',
      modeSheet: 'La tirada de la propia hoja',
      ammo: 'Usa munición',
      ammoNone: 'Ninguna',
      converted: 'Esta fila se ha convertido',
    },
    settings: {
      language: {
        label: 'Idioma',
        help: 'Idioma de los menús y los documentos.',
      },
      wizardAccess: {
        label: 'Quién puede cambiar los paneles',
        help: 'Solo el DJ, o también los jugadores para los personajes que controlan.',
        options: { gm: 'Solo el DJ', players: 'El DJ y los jugadores que controlan' },
      },
      macroAccess: {
        label: 'Quién puede crear macros',
        help: 'Solo el DJ, o también los jugadores para los personajes que controlan.',
        options: { gm: 'Solo el DJ', players: 'El DJ y los jugadores que controlan' },
      },
      visibility: {
        label: 'Quién ve las tarjetas',
        help: 'Seguir el ajuste de susurro de la hoja, mostrarlas a todos, o susurrarlas al DJ.',
        options: { sheet: 'Como diga la hoja', public: 'Todos', gm: 'Solo el DJ' },
      },
      speakAs: {
        label: 'Las tarjetas se publican como',
        help: 'El personaje o el jugador que pulsó el botón.',
        options: { character: 'El personaje', player: 'El jugador' },
      },
      injections: {
        label: 'Texto de plantilla escrito en los campos de la hoja',
        help: 'Respetarlo como hace la tirada de la propia hoja, o quitarlo de las tarjetas.',
        options: { honour: 'Respetarlo', strip: 'Quitarlo' },
      },
      pack: {
        label: 'Hoja de personaje',
        help: 'Qué paquete usa la partida. Detectar lo averigua para cada personaje.',
        auto: 'Detectar',
      },
      deckSync: {
        label: 'Filas nuevas en la hoja',
        help: 'Cuando aparece un ataque o conjuro nuevo en una sección que un panel ya usa: preguntar al DJ, añadir un botón, o no hacer nada.',
        options: { ask: 'Preguntar al DJ', auto: 'Añadir un botón', off: 'No hacer nada' },
      },
      deckSharing: {
        label: 'Quién ve un panel',
        help: 'Quienes controlan el personaje, todos los que pueden ver el personaje en su diario, o todos los jugadores.',
        options: {
          controllers: 'Quienes lo controlan',
          journal: 'Como el personaje en el diario',
          all: 'Todos los jugadores',
        },
      },
      handoutEdit: {
        label: 'Quién puede editar el documento del panel',
        help: 'Los cambios en el texto del documento no cambian el panel y se pierden la próxima vez que se redibuja. Es mejor dejarlo en Nadie.',
        options: { none: 'Nadie', controllers: 'Quienes lo controlan' },
      },
      deckFolder: {
        label: 'Carpeta del diario para los paneles',
        help: 'La carpeta del diario donde guardas los paneles. ActionDeck le dice al DJ qué paneles están fuera de ella. Déjalo vacío para no usar ninguna.',
      },
      deckName: {
        label: 'Nombre del documento del panel',
        help: 'Nombre de cada documento de panel. Debe contener {character}.',
      },
    },
    help: {
      menu: 'Abrir el menú principal.',
      help: 'Mostrar esta ayuda.',
      settings: 'Abrir los ajustes (DJ).',
      create: 'Crear un panel para las fichas seleccionadas, rellenado desde la hoja.',
      deck: 'Abrir el menú del panel de un personaje.',
      show: 'Mostrar los botones de un panel en el chat.',
      scan: 'Añadir un botón por cada Golpe de la hoja.',
      add: 'Añadir un botón a un panel.',
      rebuild: 'Redibujar todos los documentos de panel.',
      use: 'Ejecutar un botón de panel. Los botones de panel y las macros envían esto.',
      adjust: 'Cambiar un contador.',
      macro: 'Crear una macro o una acción de ficha para un botón de panel.',
      macros: 'Listar las macros que ActionDeck ha creado (DJ).',
      undo: 'Devolver el último botón quitado de un panel.',
      convert:
        'Reescribir una fila de la hoja con una receta del paquete, para que la tirada de la propia hoja publique la tarjeta cambiada (DJ).',
      revert: 'Dejar una fila convertida como estaba (DJ).',
      pack: 'Listar los paquetes, escribir uno en un documento, cargar uno de un documento, o quitar uno cargado (DJ).',
    },
    macro: {
      kindMacro: 'Macro',
      kindAction: 'Acción de ficha',
      promptButton: 'Qué botón',
      promptKind: 'Crear como',
      none: 'ActionDeck todavía no ha creado ninguna macro.',
    },
    packs: {
      intro:
        'Un paquete describe una hoja de personaje. Escribe un paquete en un documento para leerlo o cambiarlo, y luego vuelve a cargarlo.',
      replaced: 'cargado de un documento en lugar del integrado',
      loaded: 'cargado de un documento',
    },
    errors: {
      noEntry: 'Ese botón ya no está en el panel.',
      noEntryHint: 'Abre el panel otra vez, o elimina la macro que envió esto.',
      notYours: 'No controlas a {character}.',
      notAllowed: 'No puedes cambiar el panel de {character}.',
      stale: '{name} ya no está en la hoja.',
      noLayout: 'ActionDeck no tiene un diseño de tarjeta para este tipo de botón.',
      badAdjust: 'En un contador usa: +1, -1 o =3.',
      macroNotAllowed: 'El DJ no ha permitido que los jugadores creen macros.',
      macroFailed: 'Roll20 no ha querido crear la macro.',
      noCharacter: 'No se ha encontrado ningún personaje.',
      noCharacterHint:
        'Selecciona una ficha que represente a un personaje, o da el nombre de un personaje.',
      cannotAdd: 'Eso no se ha podido añadir.',
      gmOnly: 'Solo el DJ puede hacer eso.',
      badSetting: 'Ese ajuste o ese valor no es válido.',
      unknown: 'Comando desconocido. Escribe {command} help.',
      cannotConvert: 'Esa fila no se puede convertir, o ya se ha convertido.',
      noPack: 'No hay ningún paquete con ese ID.',
      badPack: 'No se ha podido cargar el paquete: {problem}.',
      badPackHint:
        'El documento debe llamarse ActionDeck Pack - <id> y contener el paquete en JSON.',
    },
    messages: {
      readyHint: 'Selecciona una ficha y escribe {command} para crear su panel.',
      ammoNone: 'No queda {item}.',
      ammoUsed: 'Se ha usado 1 {item}. Quedan {left}.',
      sentToGm: 'Tu tirada se ha susurrado al DJ.',
      atLimit: '{name} ya está en {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Macro {name} creada. Está en la pestaña Colección, donde puedes marcar En la barra.',
      actionMade: 'Acción de ficha {name} añadida a {character}. Selecciona la ficha para verla.',
      rebuilt: 'Paneles redibujados: {count}.',
      scanned: 'Botones añadidos: {count}.',
      added: 'Se ha añadido {name}.',
      deleted: 'Se ha eliminado el panel de {character}.',
      converted: 'Se ha convertido {name}. Usa Restaurar fila para deshacerlo.',
      reverted: '{name} ha vuelto a estar como estaba.',
      packExported: 'El paquete está en el documento {name}.',
      packLoaded: 'Paquete cargado: {name}.',
      rowAdded: 'Se ha añadido {name} al panel de {character}.',
      rowFound: '{character} tiene una fila nueva en la hoja: {name}.',
    },
    handout: {
      versionLabel: 'Versión',
      subtitle: 'Un Stream Deck para tu hoja de personaje',
      overview: {
        heading: 'Resumen',
        body: 'ActionDeck da a cada personaje un documento del diario lleno de botones: su panel. Piensa en un Stream Deck: cada botón hace un trabajo completo con una sola pulsación. Un botón puede publicar una tarjeta de ataque creada a partir de la hoja actual, lanzar una de las tiradas de la propia hoja, cambiar un contador como los Puntos de Héroe, o enviar cualquier comando de chat. Los jugadores que controlan el personaje ven el panel en su diario.',
      },
      quickStart: {
        heading: 'Inicio rápido',
        steps: [
          'Selecciona la ficha de un personaje y escribe !actiondeck.',
          'Pulsa Crear panel. ActionDeck añade un botón por cada Golpe de la hoja.',
          'Pulsa Abrir panel. Deja el documento abierto junto al mapa y pulsa sus botones para tirar.',
          'Usa Añadir un botón para añadir conjuros, objetos alquímicos, acciones, pruebas, contadores y botones de comando. Añadir todo coge una sección entera.',
          'Usa Editar junto a un botón para cambiarle el nombre, moverlo, o elegir la munición que usa.',
        ],
      },
      buttons: {
        heading: 'Tipos de botón',
        points: [
          'De la hoja: un ataque, conjuro, bomba, elixir, veneno, acción u otra fila de la hoja. Publica una tarjeta creada por ActionDeck, o lanza la tirada de la propia hoja, según lo elegido en Editar.',
          'Prueba o salvación: una tirada de habilidad, de salvación, de característica o de Percepción.',
          'Contador: un número de la hoja con botones - y +, como los Puntos de Héroe o las flechas.',
          'Comando: cualquier texto de chat, macro o comando de Mod.',
          'Un botón puede gastar una munición en cada pulsación, o descontar su propio objeto, como hace una bomba.',
          '¿Has quitado un botón por error? Usa Deshacer quitar en el menú del panel.',
        ],
      },
      macros: {
        heading: 'Macros',
        points: [
          'Pulsa Crear una macro de Action Deck al pie de un panel y elige un botón de la lista.',
          'Elige Macro para tu barra de macros, o Acción de ficha para verla cuando la ficha está seleccionada.',
          'La macro ejecuta el botón del panel, así que sigue funcionando cuando el botón cambia de nombre o de sitio.',
        ],
      },
      packs: {
        heading: 'Paquetes y otras hojas',
        points: [
          'Todo lo que ActionDeck sabe de una hoja de personaje está en un paquete: sus secciones, sus botones de tirada y sus contadores.',
          'Escribe !actiondeck pack list (DJ). Escribir en documento pone un paquete en un documento llamado ActionDeck Pack - <id> en JSON.',
          'Cambia el JSON, o escribe un paquete nuevo para otra hoja, y luego pulsa Cargar de documento.',
          'Un paquete cargado con el mismo ID que uno integrado lo sustituye hasta que lo quites.',
        ],
      },
      sharing: {
        heading: 'Quién ve y cambia un panel',
        points: [
          'El documento de un panel se comparte con los jugadores que controlan el personaje. El DJ puede ampliarlo en los ajustes.',
          'Solo el asistente cambia un panel. El documento se redibuja a partir de él, así que escribir en el documento no cambia nada.',
          'Un jugador solo puede pulsar botones, cambiar contadores y crear macros para los personajes que controla.',
          'Roll20 no permite que un Mod ponga documentos en carpetas del diario. Crea una carpeta, arrastra los paneles a ella una vez, y se quedan ahí. El menú principal le dice al DJ qué paneles están fuera de ella.',
        ],
      },
      convert: {
        heading: 'Convertir filas de la hoja',
        points: [
          'Un paquete puede contener recetas que reescriben los campos de una fila, para que el botón de tirada de la propia hoja publique una tarjeta cambiada.',
          'Abre un botón con Editar y pulsa Convertir fila (DJ). Restaurar fila deja los campos exactamente como estaban.',
          'Las tarjetas de ActionDeck no lo necesitan. Es para quienes también tiran desde la hoja.',
        ],
      },
      commands: {
        heading: 'Comandos',
        intro: 'Todo se puede hacer desde el menú. Los comandos son para las macros.',
        colCommand: 'Comando',
        colDesc: 'Qué hace',
      },
      settings: {
        heading: 'Ajustes',
        intro: 'Solo el DJ puede cambiar los ajustes.',
        colKey: 'Ajuste',
        colDesc: 'Qué hace',
      },
      languages: {
        heading: 'Idiomas',
        body: 'ActionDeck habla estos idiomas. El DJ elige uno en los ajustes. Los nombres de botones y secciones que vienen de un paquete se quedan en inglés.',
        colLanguage: 'Idioma',
        colNative: 'Nombre propio',
        colCode: 'Código',
      },
      credits: {
        heading: 'Créditos',
        maintainer: 'Escrito por',
      },
    },
  };

  // Swedish (Svenska).
  var localeSv = {
    titles: {
      ready: 'ActionDeck är redo',
      deck: 'Deck: {character}',
      add: 'Lägg till för {character}',
      ammo: 'Vilken ammunition?',
      items: 'Vilket föremål ska räknas?',
      settings: 'Inställningar för ActionDeck',
      help: 'Hjälp för ActionDeck',
      macros: 'Makron för ActionDeck',
      packs: 'Paket för ActionDeck',
    },
    buttons: {
      manage: 'Hantera',
      createDeck: 'Skapa deck',
      help: 'Hjälp',
      settings: 'Inställningar',
      rebuildAll: 'Rita om alla deck',
      macros: 'Makron',
      open: 'Öppna deck',
      showInChat: 'Visa i chatten',
      add: 'Lägg till knapp',
      scan: 'Läs in formulär',
      rebuild: 'Rita om',
      deleteDeck: 'Ta bort deck',
      edit: 'Redigera',
      itemCounter: 'Ett föremål',
      otherAttribute: 'Ett annat attribut',
      commandButton: 'En kommandoknapp',
      back: 'Tillbaka',
      addThis: 'Lägg till',
      useThis: 'Använd denna',
      noAmmo: 'Ingen ammunition',
      rename: 'Byt namn',
      regroup: 'Byt sektion',
      remove: 'Ta bort',
      createMacro: 'Skapa ett Action Deck-makro',
      undo: 'Ångra borttagning',
      packs: 'Paket',
      addAll: 'Lägg till alla',
      convert: 'Konvertera rad',
      revert: 'Återställ rad',
      packExport: 'Skriv till handout',
      packLoad: 'Läs in från handout',
      packLoadNew: 'Läs in ett annat paket',
    },
    menu: {
      selected: 'Markerade tokens',
      decks: 'Deck',
      noDecks: 'Inga deck ännu. Markera en token och använd Skapa deck.',
      folderMissing:
        'För att hålla ihop dina deck skapar du en journalmapp med namnet {folder} och drar in dessa deck i den: {decks}. Roll20 låter inte en Mod flytta journalposter.',
      folderOutside:
        'Ännu inte i journalmappen {folder}: {decks}. Dra in dem; de ligger kvar där när de ritas om.',
    },
    prompts: {
      deleteDeck: 'Ta bort detta deck och dess handout?',
      no: 'Nej',
      yes: 'Ja',
      attrName: 'Attributets namn på formuläret',
      label: 'Namn som ska visas',
      command: 'Chattext eller kommando som ska skickas',
      group: 'Sektionens namn',
      packId: 'Paket-ID som i namnet på handouten',
    },
    deck: {
      stale: 'finns inte längre på formuläret',
      ungrouped: 'Knappar',
      empty: 'Detta deck har inga knappar ännu. SL kan lägga till några med {command}.',
      footer: 'Skriv {command} för att hantera deck.',
    },
    wizard: {
      fromSheet: 'Från formuläret ({pack})',
      noSections:
        'Det här formuläret har inga sektioner som ActionDeck känner till. Lägg till räknare och kommandoknappar nedan.',
      checks: 'Slag och räddningsslag',
      ownCount: 'Föremålets eget antal',
      counters: 'Räknare',
      commands: 'Kommandon',
      noRows: 'Formuläret har inget i den här sektionen.',
      noItems: 'Formuläret har inga föremål att räkna.',
    },
    entry: {
      kind: 'Typ',
      kinds: {
        row: 'Från formuläret',
        check: 'Slag eller räddningsslag',
        resource: 'Räknare',
        command: 'Kommando',
      },
      group: 'Sektion',
      mode: 'Slår med',
      modeCard: 'ActionDeck-kort',
      modeSheet: 'Formulärets eget slag',
      ammo: 'Använder ammunition',
      ammoNone: 'Ingen',
      converted: 'Den här raden har konverterats',
    },
    settings: {
      language: {
        label: 'Språk',
        help: 'Språk i menyer och handouts.',
      },
      wizardAccess: {
        label: 'Vem får ändra deck',
        help: 'Bara SL, eller även spelare för de rollpersoner de styr.',
        options: { gm: 'Bara SL', players: 'SL och styrande spelare' },
      },
      macroAccess: {
        label: 'Vem får skapa makron',
        help: 'Bara SL, eller även spelare för de rollpersoner de styr.',
        options: { gm: 'Bara SL', players: 'SL och styrande spelare' },
      },
      visibility: {
        label: 'Vem ser kort',
        help: 'Följ formulärets egen viskningsinställning, visa för alla eller viska till SL.',
        options: { sheet: 'Som formuläret anger', public: 'Alla', gm: 'Bara SL' },
      },
      speakAs: {
        label: 'Kort skickas som',
        help: 'Rollpersonen eller spelaren som tryckte på knappen.',
        options: { character: 'Rollpersonen', player: 'Spelaren' },
      },
      injections: {
        label: 'Malltext som skrivits i formulärets fält',
        help: 'Följ den som formulärets eget slag gör, eller ta bort den ur korten.',
        options: { honour: 'Följ den', strip: 'Ta bort den' },
      },
      pack: {
        label: 'Rollformulär',
        help: 'Vilket paket spelet använder. Identifiera tar reda på det för varje rollperson.',
        auto: 'Identifiera',
      },
      deckSync: {
        label: 'Nya rader på formuläret',
        help: 'När en ny attack eller besvärjelse dyker upp i en sektion som ett deck redan använder: fråga SL, lägg till en knapp eller gör ingenting.',
        options: { ask: 'Fråga SL', auto: 'Lägg till en knapp', off: 'Gör ingenting' },
      },
      deckSharing: {
        label: 'Vem ser ett deck',
        help: 'De spelare som styr rollpersonen, alla som kan se rollpersonen i sin journal, eller alla spelare.',
        options: {
          controllers: 'Styrande spelare',
          journal: 'Som rollpersonen i journalen',
          all: 'Alla spelare',
        },
      },
      handoutEdit: {
        label: 'Vem kan redigera deckets handout',
        help: 'Ändringar i handoutens text ändrar inte decket och går förlorade nästa gång det ritas om. Lämna helst på Ingen.',
        options: { none: 'Ingen', controllers: 'Styrande spelare' },
      },
      deckFolder: {
        label: 'Journalmapp för deck',
        help: 'Journalmappen där du har dina deck. ActionDeck talar om för SL vilka deck som ligger utanför den. Lämna tomt för ingen.',
      },
      deckName: {
        label: 'Namn på deckets handout',
        help: 'Namn på varje decks handout. Måste innehålla {character}.',
      },
    },
    help: {
      menu: 'Öppna huvudmenyn.',
      help: 'Visa den här hjälpen.',
      settings: 'Öppna inställningarna (SL).',
      create: 'Skapa ett deck för de markerade tokens, fyllt från formuläret.',
      deck: 'Öppna en rollpersons deckmeny.',
      show: 'Visa ett decks knappar i chatten.',
      scan: 'Lägg till en knapp för varje attack på formuläret.',
      add: 'Lägg till en knapp i ett deck.',
      rebuild: 'Rita om alla deck-handouts.',
      use: 'Kör en deckknapp. Deckknappar och makron skickar detta.',
      adjust: 'Ändra en räknare.',
      macro: 'Skapa ett makro eller en token-åtgärd för en deckknapp.',
      macros: 'Lista de makron som ActionDeck har skapat (SL).',
      undo: 'Lägg tillbaka den knapp som senast togs bort från ett deck.',
      convert:
        'Skriv om en rad på formuläret med ett recept från ett paket, så att formulärets eget slag skickar det ändrade kortet (SL).',
      revert: 'Återställ en konverterad rad som den var (SL).',
      pack: 'Lista paket, skriv ett till en handout, läs in ett från en handout eller ta bort ett inläst paket (SL).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Token-åtgärd',
      promptButton: 'Vilken knapp',
      promptKind: 'Skapa som',
      none: 'ActionDeck har inte skapat några makron ännu.',
    },
    packs: {
      intro:
        'Ett paket beskriver ett rollformulär. Skriv ett paket till en handout för att läsa eller ändra det, och läs sedan in det igen.',
      replaced: 'inläst från en handout i stället för det inbyggda',
      loaded: 'inläst från en handout',
    },
    errors: {
      noEntry: 'Den knappen finns inte längre i decket.',
      noEntryHint: 'Öppna decket igen, eller ta bort makrot som skickade detta.',
      notYours: 'Du styr inte {character}.',
      notAllowed: 'Du får inte ändra decket för {character}.',
      stale: '{name} finns inte längre på formuläret.',
      noLayout: 'ActionDeck har ingen kortlayout för den här typen av knapp.',
      badAdjust: 'Använd +1, -1 eller =3 på en räknare.',
      macroNotAllowed: 'SL har inte tillåtit spelare att skapa makron.',
      macroFailed: 'Roll20 ville inte skapa makrot.',
      noCharacter: 'Ingen rollperson hittades.',
      noCharacterHint:
        'Markera en token som representerar en rollperson, eller ange namnet på en rollperson.',
      cannotAdd: 'Det gick inte att lägga till.',
      gmOnly: 'Det kan bara SL göra.',
      badSetting: 'Det är ingen giltig inställning eller inget giltigt värde.',
      unknown: 'Okänt kommando. Skriv {command} help.',
      cannotConvert: 'Den raden kan inte konverteras, eller så har den redan konverterats.',
      noPack: 'Det finns inget paket med det ID:t.',
      badPack: 'Paketet kunde inte läsas in: {problem}.',
      badPackHint: 'Handouten måste heta ActionDeck Pack - <id> och innehålla paketet som JSON.',
    },
    messages: {
      readyHint: 'Markera en token och skriv {command} för att skapa dess deck.',
      ammoNone: 'Ingen {item} kvar.',
      ammoUsed: 'Använde 1 {item}. {left} kvar.',
      sentToGm: 'Ditt slag viskades till SL.',
      atLimit: '{name} är redan {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Makrot {name} har skapats. Du hittar det på fliken Samling, där du kan kryssa i I fältet.',
      actionMade:
        'Token-åtgärden {name} har lagts till för {character}. Markera din token för att se den.',
      rebuilt: 'Omritade deck: {count}.',
      scanned: 'Tillagda knappar: {count}.',
      added: 'Lade till {name}.',
      deleted: 'Decket för {character} togs bort.',
      converted: '{name} konverterades. Använd Återställ rad för att ångra.',
      reverted: '{name} återställdes som den var.',
      packExported: 'Paketet finns i handouten {name}.',
      packLoaded: 'Paket inläst: {name}.',
      rowAdded: '{name} lades till i decket för {character}.',
      rowFound: '{character} har en ny rad på formuläret: {name}.',
    },
    handout: {
      versionLabel: 'Version',
      subtitle: 'Ett Stream Deck för ditt rollformulär',
      overview: {
        heading: 'Översikt',
        body: 'ActionDeck ger varje rollperson en handout med knappar i journalen: dess deck. Tänk på ett Stream Deck: varje knapp gör ett helt jobb med ett tryck. En knapp kan skicka ett attackkort som byggs från det aktuella formuläret, utlösa ett av formulärets egna slag, ändra en räknare som Hjältepoäng eller skicka vilket chattkommando som helst. Spelare som styr rollpersonen ser decket i sin journal.',
      },
      quickStart: {
        heading: 'Kom igång',
        steps: [
          'Markera en rollpersons token och skriv !actiondeck.',
          'Tryck på Skapa deck. ActionDeck lägger till en knapp för varje attack på formuläret.',
          'Tryck på Öppna deck. Ha handouten öppen bredvid spelplanen och tryck på dess knappar för att slå.',
          'Använd Lägg till knapp för att lägga till besvärjelser, alkemiska föremål, handlingar, slag, räknare och kommandoknappar. Lägg till alla tar en hel sektion.',
          'Använd Redigera bredvid en knapp för att byta namn på den, flytta den eller välja vilken ammunition den använder.',
        ],
      },
      buttons: {
        heading: 'Typer av knappar',
        points: [
          'Från formuläret: en attack, besvärjelse, bomb, ett elixir, ett gift, en handling eller en annan rad på formuläret. Den skickar ett kort som ActionDeck bygger, eller utlöser formulärets eget slag, enligt valet under Redigera.',
          'Slag eller räddningsslag: ett slag för en färdighet, ett räddningsslag, en grundegenskap eller Uppfattning.',
          'Räknare: ett tal på formuläret med knapparna - och +, till exempel Hjältepoäng eller pilar.',
          'Kommando: valfri chattext, ett makro eller ett Mod-kommando.',
          'En knapp kan använda en ammunition vid varje tryck, eller räkna ned sitt eget föremål, som en bomb gör.',
          'Tog du bort en knapp av misstag? Använd Ångra borttagning i deckmenyn.',
        ],
      },
      macros: {
        heading: 'Makron',
        points: [
          'Tryck på Skapa ett Action Deck-makro längst ned i ett deck och välj en knapp i listan.',
          'Välj Makro för ditt makrofält, eller Token-åtgärd för att se det när din token är markerad.',
          'Makrot kör deckknappen, så det fortsätter att fungera när knappen byter namn eller flyttas.',
        ],
      },
      packs: {
        heading: 'Paket och andra formulär',
        points: [
          'Allt som ActionDeck vet om ett rollformulär finns i ett paket: dess sektioner, dess slagknappar och dess räknare.',
          'Skriv !actiondeck pack list (SL). Skriv till handout lägger ett paket som JSON i en handout med namnet ActionDeck Pack - <id>.',
          'Ändra JSON-texten, eller skriv ett nytt paket för ett annat formulär, och tryck sedan på Läs in från handout.',
          'Ett inläst paket med samma ID som ett inbyggt paket ersätter det tills du tar bort det.',
        ],
      },
      sharing: {
        heading: 'Vem ser och ändrar ett deck',
        points: [
          'Ett decks handout delas med de spelare som styr rollpersonen. SL kan utöka detta i inställningarna.',
          'Bara guiden ändrar ett deck. Handouten ritas om utifrån den, så att skriva i handouten ändrar ingenting.',
          'En spelare kan bara trycka på knappar, ändra räknare och skapa makron för rollpersoner som spelaren styr.',
          'Roll20 låter inte en Mod lägga handouts i journalmappar. Skapa en mapp, dra in dina deck en gång, så ligger de kvar där. Huvudmenyn talar om för SL vilka deck som ligger utanför den.',
        ],
      },
      convert: {
        heading: 'Konvertera rader på formuläret',
        points: [
          'Ett paket kan innehålla recept som skriver om en rads fält, så att formulärets egen slagknapp skickar ett ändrat kort.',
          'Öppna en knapp med Redigera och tryck på Konvertera rad (SL). Återställ rad återställer fälten exakt.',
          'ActionDeck-kort behöver inte detta. Det är till för dem som också slår från formuläret.',
        ],
      },
      commands: {
        heading: 'Kommandon',
        intro: 'Allt kan göras från menyn. Kommandona är till för makron.',
        colCommand: 'Kommando',
        colDesc: 'Vad det gör',
      },
      settings: {
        heading: 'Inställningar',
        intro: 'Bara SL kan ändra inställningar.',
        colKey: 'Inställning',
        colDesc: 'Vad den gör',
      },
      languages: {
        heading: 'Språk',
        body: 'ActionDeck talar dessa språk. SL väljer ett i inställningarna. Namn på knappar och sektioner som kommer från ett paket förblir på engelska.',
        colLanguage: 'Språk',
        colNative: 'Eget namn',
        colCode: 'Kod',
      },
      credits: {
        heading: 'Tack till',
        maintainer: 'Skrivet av',
      },
    },
  };

  // Türkçe (Turkish).
  var localeTr = {
    titles: {
      ready: 'ActionDeck hazır',
      deck: 'Panel: {character}',
      add: 'Şuna ekle: {character}',
      ammo: 'Hangi cephane?',
      items: 'Hangi eşya sayılsın?',
      settings: 'ActionDeck ayarları',
      help: 'ActionDeck yardımı',
      macros: 'ActionDeck makroları',
      packs: 'ActionDeck paketleri',
    },
    buttons: {
      manage: 'Yönet',
      createDeck: 'Panel oluştur',
      help: 'Yardım',
      settings: 'Ayarlar',
      rebuildAll: 'Tüm panelleri yenile',
      macros: 'Makrolar',
      open: 'Paneli aç',
      showInChat: 'Sohbette göster',
      add: 'Düğme ekle',
      scan: 'Kâğıdı tara',
      rebuild: 'Yenile',
      deleteDeck: 'Paneli sil',
      edit: 'Düzenle',
      itemCounter: 'Bir eşya',
      otherAttribute: 'Başka bir nitelik',
      commandButton: 'Komut düğmesi',
      back: 'Geri',
      addThis: 'Ekle',
      useThis: 'Bunu kullan',
      noAmmo: 'Cephane yok',
      rename: 'Yeniden adlandır',
      regroup: 'Bölümü değiştir',
      remove: 'Kaldır',
      createMacro: 'Action Deck Makrosu Oluştur',
      undo: 'Kaldırmayı geri al',
      packs: 'Paketler',
      addAll: 'Tümünü ekle',
      convert: 'Satırı dönüştür',
      revert: 'Satırı geri koy',
      packExport: 'El notuna yaz',
      packLoad: 'El notundan yükle',
      packLoadNew: 'Başka paket yükle',
    },
    menu: {
      selected: 'Seçili tokenlar',
      decks: 'Paneller',
      noDecks: 'Henüz panel yok. Bir token seçin ve Panel oluştur düğmesini kullanın.',
      folderMissing:
        'Panelleri bir arada tutmak için günlükte {folder} adında bir klasör oluşturun ve şu panelleri içine sürükleyin: {decks}. Roll20 bir Mod için günlük kayıtlarını taşıma izni vermez.',
      folderOutside:
        'Henüz günlükteki {folder} klasöründe olmayanlar: {decks}. İçine sürükleyin; yenilendiklerinde orada kalırlar.',
    },
    prompts: {
      deleteDeck: 'Bu panel ve el notu silinsin mi?',
      no: 'Hayır',
      yes: 'Evet',
      attrName: 'Kâğıttaki niteliğin adı',
      label: 'Gösterilecek ad',
      command: 'Gönderilecek sohbet metni veya komut',
      group: 'Bölüm adı',
      packId: 'El notu adındaki paket ID',
    },
    deck: {
      stale: 'artık kâğıtta yok',
      ungrouped: 'Düğmeler',
      empty: 'Bu panelde henüz düğme yok. GM {command} ile düğme ekleyebilir.',
      footer: 'Panelleri yönetmek için {command} yazın.',
    },
    wizard: {
      fromSheet: 'Kâğıttan ({pack})',
      noSections:
        'Bu kâğıtta ActionDeck için tanıdık bir bölüm yok. Aşağıdan sayaç ve komut düğmesi ekleyin.',
      checks: 'Kontroller ve kurtarma zarları',
      ownCount: 'Bu eşyanın kendi adedi',
      counters: 'Sayaçlar',
      commands: 'Komutlar',
      noRows: 'Kâğıtta bu bölümde hiçbir şey yok.',
      noItems: 'Kâğıtta sayılacak eşya yok.',
    },
    entry: {
      kind: 'Tür',
      kinds: {
        row: 'Kâğıttan',
        check: 'Kontrol veya kurtarma zarı',
        resource: 'Sayaç',
        command: 'Komut',
      },
      group: 'Bölüm',
      mode: 'Zar şununla atılır',
      modeCard: 'ActionDeck kartı',
      modeSheet: 'Kâğıdın kendi zarı',
      ammo: 'Cephane kullanır',
      ammoNone: 'Yok',
      converted: 'Bu satır dönüştürüldü',
    },
    settings: {
      language: {
        label: 'Dil',
        help: 'Menülerin ve el notlarının dili.',
      },
      wizardAccess: {
        label: 'Panelleri kim değiştirebilir',
        help: 'Yalnızca GM veya ayrıca kontrol ettikleri karakterler için oyuncular.',
        options: { gm: 'Yalnızca GM', players: 'GM ve kontrol eden oyuncular' },
      },
      macroAccess: {
        label: 'Kim makro oluşturabilir',
        help: 'Yalnızca GM veya ayrıca kontrol ettikleri karakterler için oyuncular.',
        options: { gm: 'Yalnızca GM', players: 'GM ve kontrol eden oyuncular' },
      },
      visibility: {
        label: 'Kartları kim görür',
        help: "Kâğıdın kendi fısıltı ayarına uy, herkese göster veya GM'e fısılda.",
        options: { sheet: 'Kâğıt ne diyorsa', public: 'Herkes', gm: 'Yalnızca GM' },
      },
      speakAs: {
        label: 'Kartlar kimin adıyla gönderilir',
        help: 'Karakter veya düğmeye basan oyuncu.',
        options: { character: 'Karakter', player: 'Oyuncu' },
      },
      injections: {
        label: 'Kâğıt alanlarına yazılmış şablon metni',
        help: 'Kâğıdın kendi zarı gibi dikkate al veya kartlardan çıkar.',
        options: { honour: 'Dikkate al', strip: 'Çıkar' },
      },
      pack: {
        label: 'Karakter kâğıdı',
        help: 'Oyunun kullandığı paket. Algıla seçeneği bunu her karakter için kendisi bulur.',
        auto: 'Algıla',
      },
      deckSync: {
        label: 'Kâğıttaki yeni satırlar',
        help: "Bir panelin zaten kullandığı bölümde yeni bir saldırı veya büyü belirdiğinde: GM'e sor, düğme ekle veya hiçbir şey yapma.",
        options: { ask: "GM'e sor", auto: 'Düğme ekle', off: 'Hiçbir şey yapma' },
      },
      deckSharing: {
        label: 'Paneli kim görür',
        help: 'Karakteri kontrol edenler, karakteri günlüğünde görebilen herkes veya tüm oyuncular.',
        options: {
          controllers: 'Kontrol edenler',
          journal: 'Günlükteki karakter gibi',
          all: 'Tüm oyuncular',
        },
      },
      handoutEdit: {
        label: 'Panelin el notunu kim düzenleyebilir',
        help: 'El notu metninde yapılan değişiklikler paneli değiştirmez ve bir sonraki yenilemede kaybolur. Hiç kimse olarak bırakmak en iyisidir.',
        options: { none: 'Hiç kimse', controllers: 'Kontrol edenler' },
      },
      deckFolder: {
        label: 'Paneller için günlük klasörü',
        help: "Panelleri tuttuğunuz günlük klasörü. ActionDeck hangi panellerin bunun dışında olduğunu GM'e söyler. Klasör kullanmamak için boş bırakın.",
      },
      deckName: {
        label: 'Panel el notunun adı',
        help: 'Her panel el notunun adı. {character} içermelidir.',
      },
    },
    help: {
      menu: 'Ana menüyü açar.',
      help: 'Bu yardımı gösterir.',
      settings: 'Ayarları açar (GM).',
      create: 'Seçili tokenlar için kâğıttan doldurulmuş bir panel oluşturur.',
      deck: 'Bir karakterin panel menüsünü açar.',
      show: 'Bir panelin düğmelerini sohbette gösterir.',
      scan: 'Kâğıttaki her Vuruş için bir düğme ekler.',
      add: 'Bir panele düğme ekler.',
      rebuild: 'Tüm panel el notlarını yeniler.',
      use: 'Bir panel düğmesini çalıştırır. Panel düğmeleri ve makrolar bunu gönderir.',
      adjust: 'Bir sayacı değiştirir.',
      macro: 'Bir panel düğmesi için makro veya token eylemi oluşturur.',
      macros: 'ActionDeck tarafından oluşturulan makroları listeler (GM).',
      undo: 'Bir panelden en son kaldırılan düğmeyi geri koyar.',
      convert:
        'Bir kâğıt satırını paket tarifiyle yeniden yazar; böylece kâğıdın kendi zarı değiştirilmiş kartı gönderir (GM).',
      revert: 'Dönüştürülmüş bir satırı eski haline getirir (GM).',
      pack: 'Paketleri listeler, birini el notuna yazar, birini el notundan yükler veya yüklenmiş birini kaldırır (GM).',
    },
    macro: {
      kindMacro: 'Makro',
      kindAction: 'Token eylemi',
      promptButton: 'Hangi düğme',
      promptKind: 'Şu olarak oluştur',
      none: 'ActionDeck henüz makro oluşturmadı.',
    },
    packs: {
      intro:
        'Bir paket tek bir karakter kâğıdını tanımlar. Okumak veya değiştirmek için paketi bir el notuna yazın, sonra geri yükleyin.',
      replaced: 'yerleşik paketin yerine bir el notundan yüklendi',
      loaded: 'bir el notundan yüklendi',
    },
    errors: {
      noEntry: 'Bu düğme artık panelde yok.',
      noEntryHint: 'Paneli yeniden açın veya bunu gönderen makroyu silin.',
      notYours: '{character} karakterini siz kontrol etmiyorsunuz.',
      notAllowed: '{character} karakterinin panelini değiştiremezsiniz.',
      stale: 'Artık kâğıtta yok: {name}.',
      noLayout: 'ActionDeck içinde bu tür düğme için bir kart düzeni yok.',
      badAdjust: 'Bir sayaçta şunu kullanın: +1, -1 veya =3.',
      macroNotAllowed: 'GM oyuncuların makro oluşturmasına izin vermedi.',
      macroFailed: 'Roll20 makroyu oluşturmadı.',
      noCharacter: 'Karakter bulunamadı.',
      noCharacterHint: 'Bir karakteri temsil eden bir token seçin veya bir karakter adı verin.',
      cannotAdd: 'Bu eklenemedi.',
      gmOnly: 'Bunu yalnızca GM yapabilir.',
      badSetting: 'Bu geçerli bir ayar veya değer değil.',
      unknown: 'Bilinmeyen komut. {command} help yazın.',
      cannotConvert: 'Bu satır dönüştürülemez veya zaten dönüştürülmüş.',
      noPack: 'Bu ID ile bir paket yok.',
      badPack: 'Paket yüklenemedi: {problem}.',
      badPackHint:
        'El notunun adı ActionDeck Pack - <id> olmalı ve paketi JSON olarak içermelidir.',
    },
    messages: {
      readyHint: 'Panelini oluşturmak için bir token seçin ve {command} yazın.',
      ammoNone: 'Hiç kalmadı: {item}.',
      ammoUsed: '1 adet kullanıldı: {item}. Kalan: {left}.',
      sentToGm: "Zarınız GM'e fısıldandı.",
      atLimit: '{name} zaten {value} değerinde.',
      adjusted: '{name}: {value}',
      macroMade:
        '{name} makrosu oluşturuldu. Koleksiyon sekmesinde bulabilir ve orada Çubukta kutusunu işaretleyebilirsiniz.',
      actionMade: '{name} token eylemi {character} karakterine eklendi. Görmek için tokenı seçin.',
      rebuilt: 'Yenilenen paneller: {count}.',
      scanned: 'Eklenen düğmeler: {count}.',
      added: 'Eklendi: {name}.',
      deleted: '{character} karakterinin paneli silindi.',
      converted: 'Dönüştürüldü: {name}. Geri almak için Satırı geri koy düğmesini kullanın.',
      reverted: 'Eski haline getirildi: {name}.',
      packExported: 'Paket şu el notunda: {name}.',
      packLoaded: 'Paket yüklendi: {name}.',
      rowAdded: '{character} karakterinin paneline eklendi: {name}.',
      rowFound: '{character} karakterinin kâğıdında yeni bir satır var: {name}.',
    },
    handout: {
      versionLabel: 'Sürüm',
      subtitle: 'Karakter kâğıdınız için bir Stream Deck',
      overview: {
        heading: 'Genel bakış',
        body: 'ActionDeck her karaktere günlükte düğmelerle dolu bir el notu verir: karakterin paneli. Bir Stream Deck düşünün: her düğme tek basışla bütün bir işi yapar. Bir düğme güncel kâğıttan oluşturulan bir saldırı kartı gönderebilir, kâğıdın kendi zarlarından birini atabilir, Kahraman Puanı gibi bir sayacı değiştirebilir veya herhangi bir sohbet komutunu gönderebilir. Karakteri kontrol eden oyuncular paneli günlüklerinde görür.',
      },
      quickStart: {
        heading: 'Hızlı başlangıç',
        steps: [
          'Bir karakterin tokenını seçin ve !actiondeck yazın.',
          'Panel oluştur düğmesine basın. ActionDeck kâğıttaki her Vuruş için bir düğme ekler.',
          'Paneli aç düğmesine basın. El notunu haritanın yanında açık tutun ve zar atmak için düğmelerine basın.',
          'Büyü, simya eşyası, eylem, kontrol, sayaç ve komut düğmesi eklemek için Düğme ekle düğmesini kullanın. Tümünü ekle bütün bir bölümü alır.',
          'Bir düğmenin yanındaki Düzenle ile onu yeniden adlandırın, taşıyın veya kullandığı cephaneyi seçin.',
        ],
      },
      buttons: {
        heading: 'Düğme türleri',
        points: [
          'Kâğıttan: bir saldırı, büyü, bomba, iksir, zehir, eylem veya kâğıttaki başka bir satır. Düzenle altında seçildiği gibi ActionDeck tarafından oluşturulan bir kart gönderir veya kâğıdın kendi zarını atar.',
          'Kontrol veya kurtarma zarı: bir beceri, kurtarma, yetenek veya Algı zarı.',
          'Sayaç: kâğıtta - ve + düğmeleri olan bir sayı; örneğin Kahraman Puanı veya oklar.',
          'Komut: herhangi bir sohbet metni, makro veya Mod komutu.',
          'Bir düğme her basışta bir cephane kullanabilir veya bir bomba gibi kendi eşyasını azaltabilir.',
          'Bir düğmeyi yanlışlıkla mı kaldırdınız? Panel menüsündeki Kaldırmayı geri al düğmesini kullanın.',
        ],
      },
      macros: {
        heading: 'Makrolar',
        points: [
          'Bir panelin altındaki Action Deck Makrosu Oluştur düğmesine basın ve listeden bir düğme seçin.',
          'Makro çubuğunuz için Makro seçin; token seçiliyken görmek için Token eylemi seçin.',
          'Makro panel düğmesini çalıştırır; bu yüzden düğme yeniden adlandırıldığında veya taşındığında da çalışmaya devam eder.',
        ],
      },
      packs: {
        heading: 'Paketler ve başka kâğıtlar',
        points: [
          'ActionDeck için bir karakter kâğıdı hakkındaki her şey bir pakettedir: bölümleri, zar düğmeleri ve sayaçları.',
          '!actiondeck pack list yazın (GM). El notuna yaz bir paketi ActionDeck Pack - <id> adlı bir el notuna JSON olarak koyar.',
          'JSON metnini değiştirin veya başka bir kâğıt için yeni bir paket yazın, sonra El notundan yükle düğmesine basın.',
          'Yerleşik bir paketle aynı ID değerine sahip yüklenmiş bir paket, siz kaldırana kadar onun yerini alır.',
        ],
      },
      sharing: {
        heading: 'Paneli kim görür ve değiştirir',
        points: [
          'Bir panelin el notu karakteri kontrol eden oyuncularla paylaşılır. GM bunu ayarlardan genişletebilir.',
          'Bir paneli yalnızca sihirbaz değiştirir. El notu ondan yeniden çizilir; bu yüzden el notuna yazmak hiçbir şeyi değiştirmez.',
          'Bir oyuncu yalnızca kontrol ettiği karakterler için düğmelere basabilir, sayaçları değiştirebilir ve makro oluşturabilir.',
          "Roll20 bir Mod için el notlarını günlük klasörlerine koyma izni vermez. Bir klasör oluşturun, panelleri bir kez içine sürükleyin; orada kalırlar. Ana menü hangi panellerin klasörün dışında olduğunu GM'e söyler.",
        ],
      },
      convert: {
        heading: 'Kâğıt satırlarını dönüştürme',
        points: [
          'Bir paket, bir satırın alanlarını yeniden yazan tarifler içerebilir; böylece kâğıdın kendi zar düğmesi değiştirilmiş bir kart gönderir.',
          'Bir düğmeyi Düzenle ile açın ve Satırı dönüştür düğmesine basın (GM). Satırı geri koy alanları tam olarak eski haline getirir.',
          'ActionDeck kartlarının buna ihtiyacı yoktur. Bu, kâğıttan da zar atanlar içindir.',
        ],
      },
      commands: {
        heading: 'Komutlar',
        intro: 'Her şey menüden yapılabilir. Komutlar makrolar içindir.',
        colCommand: 'Komut',
        colDesc: 'Ne yapar',
      },
      settings: {
        heading: 'Ayarlar',
        intro: 'Ayarları yalnızca GM değiştirebilir.',
        colKey: 'Ayar',
        colDesc: 'Ne yapar',
      },
      languages: {
        heading: 'Diller',
        body: 'ActionDeck bu dilleri konuşur. GM ayarlardan birini seçer. Bir paketten gelen düğme ve bölüm adları İngilizce kalır.',
        colLanguage: 'Dil',
        colNative: 'Kendi adı',
        colCode: 'Kod',
      },
      credits: {
        heading: 'Emeği geçenler',
        maintainer: 'Yazan',
      },
    },
  };

  // Ukrainian
  var localeUk = {
    titles: {
      ready: 'ActionDeck готовий до роботи',
      deck: 'Пульт: {character}',
      add: 'Додати для {character}',
      ammo: 'Які боєприпаси?',
      items: 'Який предмет рахувати?',
      settings: 'Налаштування ActionDeck',
      help: 'Довідка ActionDeck',
      macros: 'Макроси ActionDeck',
      packs: 'Пакети ActionDeck',
    },
    buttons: {
      manage: 'Керування',
      createDeck: 'Створити пульт',
      help: 'Довідка',
      settings: 'Налаштування',
      rebuildAll: 'Оновити всі пульти',
      macros: 'Макроси',
      open: 'Відкрити пульт',
      showInChat: 'Показати в чаті',
      add: 'Додати кнопку',
      scan: 'Сканувати аркуш',
      rebuild: 'Оновити',
      deleteDeck: 'Видалити пульт',
      edit: 'Змінити',
      itemCounter: 'Предмет',
      otherAttribute: 'Інший атрибут',
      commandButton: 'Кнопка команди',
      back: 'Назад',
      addThis: 'Додати',
      useThis: 'Вибрати',
      noAmmo: 'Без боєприпасів',
      rename: 'Перейменувати',
      regroup: 'Змінити розділ',
      remove: 'Прибрати',
      createMacro: 'Створити макрос Action Deck',
      undo: 'Повернути кнопку',
      packs: 'Пакети',
      addAll: 'Додати всі',
      convert: 'Перетворити рядок',
      revert: 'Повернути рядок',
      packExport: 'Записати в матеріал',
      packLoad: 'Завантажити з матеріалу',
      packLoadNew: 'Завантажити інший пакет',
    },
    menu: {
      selected: 'Вибрані токени',
      decks: 'Пульти',
      noDecks: 'Пультів поки немає. Виберіть токен і натисніть «Створити пульт».',
      folderMissing:
        'Щоб пульти лежали разом, створіть у журналі теку {folder} і перетягніть до неї ці пульти: {decks}. Roll20 не дозволяє Mod переміщувати записи журналу.',
      folderOutside:
        'Ще не в теці журналу {folder}: {decks}. Перетягніть їх туди; після оновлення вони залишаться на місці.',
    },
    prompts: {
      deleteDeck: 'Видалити цей пульт і його роздатковий матеріал?',
      no: 'Ні',
      yes: 'Так',
      attrName: 'Назва атрибута на аркуші',
      label: 'Назва для показу',
      command: 'Текст для чату або команда',
      group: 'Назва розділу',
      packId: 'ID пакета як у назві роздаткового матеріалу',
    },
    deck: {
      stale: 'більше немає на аркуші',
      ungrouped: 'Кнопки',
      empty: 'На цьому пульті поки немає кнопок. Майстер може додати їх командою {command}.',
      footer: 'Введіть {command}, щоб керувати пультами.',
    },
    wizard: {
      fromSheet: 'З аркуша ({pack})',
      noSections:
        'На цьому аркуші немає розділів, відомих ActionDeck. Нижче можна додати лічильники та кнопки команд.',
      checks: 'Перевірки та рятівні кидки',
      ownCount: 'Кількість самого предмета',
      counters: 'Лічильники',
      commands: 'Команди',
      noRows: 'На аркуші в цьому розділі нічого немає.',
      noItems: 'На аркуші немає предметів, які можна рахувати.',
    },
    entry: {
      kind: 'Вид',
      kinds: {
        row: 'З аркуша',
        check: 'Перевірка або рятівний кидок',
        resource: 'Лічильник',
        command: 'Команда',
      },
      group: 'Розділ',
      mode: 'Кидок через',
      modeCard: 'Картка ActionDeck',
      modeSheet: 'Власний кидок аркуша',
      ammo: 'Витрачає боєприпаси',
      ammoNone: 'Немає',
      converted: 'Цей рядок перетворено',
    },
    settings: {
      language: {
        label: 'Мова',
        help: 'Мова меню та роздаткових матеріалів.',
      },
      wizardAccess: {
        label: 'Хто може змінювати пульти',
        help: 'Лише Майстер або також гравці для персонажів, якими вони керують.',
        options: { gm: 'Лише Майстер', players: 'Майстер і гравці-керівники' },
      },
      macroAccess: {
        label: 'Хто може створювати макроси',
        help: 'Лише Майстер або також гравці для персонажів, якими вони керують.',
        options: { gm: 'Лише Майстер', players: 'Майстер і гравці-керівники' },
      },
      visibility: {
        label: 'Хто бачить картки',
        help: 'Як задано в налаштуванні шепоту на аркуші, показувати всім або шепотіти Майстрові.',
        options: { sheet: 'Як задано на аркуші', public: 'Усі', gm: 'Лише Майстер' },
      },
      speakAs: {
        label: 'Від чийого імені картки',
        help: 'Від імені персонажа або гравця, який натиснув кнопку.',
        options: { character: 'Персонаж', player: 'Гравець' },
      },
      injections: {
        label: 'Текст шаблону в полях аркуша',
        help: 'Враховувати його, як під час власного кидка аркуша, або прибирати з карток.',
        options: { honour: 'Враховувати', strip: 'Прибирати' },
      },
      pack: {
        label: 'Аркуш персонажа',
        help: 'Який пакет використовує гра. «Визначати» добирає його для кожного персонажа.',
        auto: 'Визначати',
      },
      deckSync: {
        label: 'Нові рядки на аркуші',
        help: 'Коли в розділі, який уже використовує пульт, з’являється нова атака чи закляття: запитати Майстра, додати кнопку або нічого не робити.',
        options: { ask: 'Запитати Майстра', auto: 'Додати кнопку', off: 'Нічого не робити' },
      },
      deckSharing: {
        label: 'Хто бачить пульт',
        help: 'Ті, хто керує персонажем, усі, хто бачить персонажа в журналі, або всі гравці.',
        options: {
          controllers: 'Керівники персонажа',
          journal: 'Як персонаж у журналі',
          all: 'Усі гравці',
        },
      },
      handoutEdit: {
        label: 'Хто може редагувати матеріал пульта',
        help: 'Зміни в тексті роздаткового матеріалу не змінюють пульт і зникають під час наступного оновлення. Найкраще залишити «Ніхто».',
        options: { none: 'Ніхто', controllers: 'Керівники персонажа' },
      },
      deckFolder: {
        label: 'Тека журналу для пультів',
        help: 'Тека журналу, у якій ви тримаєте пульти. ActionDeck повідомляє Майстрові, які пульти лежать поза нею. Залиште порожнім, якщо тека не потрібна.',
      },
      deckName: {
        label: 'Назва матеріалу пульта',
        help: 'Назва роздаткового матеріалу кожного пульта. Має містити {character}.',
      },
    },
    help: {
      menu: 'Відкрити головне меню.',
      help: 'Показати цю довідку.',
      settings: 'Відкрити налаштування (Майстер).',
      create: 'Створити пульт для вибраних токенів і заповнити його з аркуша.',
      deck: 'Відкрити меню пульта персонажа.',
      show: 'Показати кнопки пульта в чаті.',
      scan: 'Додати кнопку для кожного удару на аркуші.',
      add: 'Додати кнопку на пульт.',
      rebuild: 'Оновити роздаткові матеріали всіх пультів.',
      use: 'Натиснути кнопку пульта. Цю команду надсилають кнопки пульта й макроси.',
      adjust: 'Змінити лічильник.',
      macro: 'Створити макрос або дію токена для кнопки пульта.',
      macros: 'Показати макроси, які створив ActionDeck (Майстер).',
      undo: 'Повернути кнопку, яку прибрали з пульта останньою.',
      convert:
        'Переписати рядок аркуша за рецептом із пакета, щоб власний кидок аркуша виводив змінену картку (Майстер).',
      revert: 'Повернути перетворений рядок до попереднього вигляду (Майстер).',
      pack: 'Показати пакети, записати пакет у роздатковий матеріал, завантажити пакет із роздаткового матеріалу або прибрати завантажений (Майстер).',
    },
    macro: {
      kindMacro: 'Макрос',
      kindAction: 'Дія токена',
      promptButton: 'Яка кнопка',
      promptKind: 'Створити як',
      none: 'ActionDeck ще не створив жодного макросу.',
    },
    packs: {
      intro:
        'Пакет описує один аркуш персонажа. Запишіть пакет у роздатковий матеріал, щоб прочитати або змінити його, а потім завантажте назад.',
      replaced: 'завантажено з роздаткового матеріалу замість вбудованого',
      loaded: 'завантажено з роздаткового матеріалу',
    },
    errors: {
      noEntry: 'Цієї кнопки більше немає на пульті.',
      noEntryHint: 'Відкрийте пульт знову або видаліть макрос, який надіслав цю команду.',
      notYours: 'Ви не керуєте персонажем {character}.',
      notAllowed: 'Вам не можна змінювати пульт персонажа {character}.',
      stale: '{name}: більше немає на аркуші.',
      noLayout: 'ActionDeck не має макета картки для кнопок цього виду.',
      badAdjust: 'Для лічильника використовуйте +1, -1 або =3.',
      macroNotAllowed: 'Майстер не дозволив гравцям створювати макроси.',
      macroFailed: 'Roll20 не створив макрос.',
      noCharacter: 'Персонажа не знайдено.',
      noCharacterHint: 'Виберіть токен, який представляє персонажа, або вкажіть ім’я персонажа.',
      cannotAdd: 'Це не вдалося додати.',
      gmOnly: 'Це може робити лише Майстер.',
      badSetting: 'Такого налаштування або значення немає.',
      unknown: 'Невідома команда. Введіть {command} help.',
      cannotConvert: 'Цей рядок не можна перетворити, або його вже перетворено.',
      noPack: 'Пакета з таким ID немає.',
      badPack: 'Не вдалося завантажити пакет: {problem}.',
      badPackHint:
        'Роздатковий матеріал має називатися ActionDeck Pack - <id> і містити пакет у форматі JSON.',
    },
    messages: {
      readyHint: 'Виберіть токен і введіть {command}, щоб створити його пульт.',
      ammoNone: 'Не залишилося: {item}.',
      ammoUsed: 'Витрачено: {item}, 1 шт. Залишилося: {left}.',
      sentToGm: 'Ваш кидок надіслано шепотом Майстрові.',
      atLimit: '{name}: уже {value}.',
      adjusted: '{name}: {value}',
      macroMade:
        'Макрос {name} створено. Він на вкладці «Колекція» (Collection), там можна позначити «На панелі» (In Bar).',
      actionMade: 'Дію токена {name} додано для {character}. Виберіть токен, щоб її побачити.',
      rebuilt: 'Оновлено пультів: {count}.',
      scanned: 'Додано кнопок: {count}.',
      added: 'Додано: {name}.',
      deleted: 'Пульт персонажа {character} видалено.',
      converted: 'Рядок {name} перетворено. Щоб скасувати, натисніть «Повернути рядок».',
      reverted: 'Рядок {name} повернено до попереднього вигляду.',
      packExported: 'Пакет записано в роздатковий матеріал {name}.',
      packLoaded: 'Пакет завантажено: {name}.',
      rowAdded: 'Кнопку {name} додано на пульт персонажа {character}.',
      rowFound: 'У персонажа {character} новий рядок на аркуші: {name}.',
    },
    handout: {
      versionLabel: 'Версія',
      subtitle: 'Stream Deck для вашого аркуша персонажа',
      overview: {
        heading: 'Огляд',
        body: 'ActionDeck дає кожному персонажеві роздатковий матеріал із кнопками в журналі. Це його пульт. Уявіть Stream Deck: кожна кнопка виконує цілу дію за одне натискання. Кнопка може вивести картку атаки, складену за поточними даними аркуша, запустити власний кидок аркуша, змінити лічильник, наприклад очки героїзму, або надіслати будь-яку команду в чат. Гравці, які керують персонажем, бачать пульт у своєму журналі.',
      },
      quickStart: {
        heading: 'Швидкий початок',
        steps: [
          'Виберіть токен персонажа і введіть !actiondeck.',
          'Натисніть «Створити пульт». ActionDeck додасть кнопку для кожного удару на аркуші.',
          'Натисніть «Відкрити пульт». Тримайте роздатковий матеріал відкритим поруч із мапою і натискайте кнопки, щоб робити кидки.',
          'Кнопкою «Додати кнопку» додавайте закляття, алхімічні предмети, дії, перевірки, лічильники та кнопки команд. «Додати всі» бере цілий розділ.',
          'Натисніть «Змінити» поруч із кнопкою, щоб перейменувати її, перемістити або вибрати боєприпаси, які вона витрачає.',
        ],
      },
      buttons: {
        heading: 'Види кнопок',
        points: [
          'З аркуша: атака, закляття, бомба, еліксир, отрута, дія або інший рядок аркуша. Кнопка виводить картку, яку складає ActionDeck, або запускає власний кидок аркуша. Це вибирають у меню «Змінити».',
          'Перевірка або рятівний кидок: кидок навички, рятівний кидок, кидок характеристики або Сприйняття.',
          'Лічильник: число на аркуші з кнопками - і +, наприклад очки героїзму або стріли.',
          'Команда: будь-який текст для чату, макрос або команда Mod.',
          'Кнопка може витрачати один боєприпас за кожне натискання або зменшувати кількість власного предмета, як бомба.',
          'Прибрали кнопку помилково? Натисніть «Повернути кнопку» в меню пульта.',
        ],
      },
      macros: {
        heading: 'Макроси',
        points: [
          'Натисніть «Створити макрос Action Deck» унизу пульта і виберіть кнопку зі списку.',
          'Виберіть «Макрос» для панелі макросів або «Дія токена», щоб бачити його, коли токен вибрано.',
          'Макрос натискає кнопку пульта, тому він працює й далі, коли кнопку перейменували або перемістили.',
        ],
      },
      packs: {
        heading: 'Пакети та інші аркуші',
        points: [
          'Усе, що ActionDeck знає про аркуш персонажа, міститься в пакеті: розділи аркуша, його кнопки кидків і лічильники.',
          'Введіть !actiondeck pack list (Майстер). «Записати в матеріал» поміщає пакет у роздатковий матеріал із назвою ActionDeck Pack - <id> у форматі JSON.',
          'Змініть JSON або напишіть новий пакет для іншого аркуша, потім натисніть «Завантажити з матеріалу».',
          'Завантажений пакет із тим самим ID, що й у вбудованого, замінює його, доки ви його не приберете.',
        ],
      },
      sharing: {
        heading: 'Хто бачить і змінює пульт',
        points: [
          'Роздатковий матеріал пульта доступний гравцям, які керують персонажем. Майстер може розширити доступ у налаштуваннях.',
          'Пульт змінюється лише через меню в чаті. Роздатковий матеріал перемальовується за ним, тому правки в самому матеріалі нічого не змінюють.',
          'Гравець може натискати кнопки, змінювати лічильники та створювати макроси лише для персонажів, якими він керує.',
          'Roll20 не дозволяє Mod класти роздаткові матеріали в теки журналу. Створіть теку і один раз перетягніть до неї пульти: вони там залишаться. Головне меню повідомляє Майстрові, які пульти лежать поза текою.',
        ],
      },
      convert: {
        heading: 'Перетворення рядків аркуша',
        points: [
          'Пакет може містити рецепти, які переписують поля рядка, щоб власна кнопка кидка на аркуші виводила змінену картку.',
          'Відкрийте кнопку через «Змінити» і натисніть «Перетворити рядок» (Майстер). «Повернути рядок» точно відновлює поля.',
          'Карткам ActionDeck це не потрібно. Це для тих, хто також робить кидки з аркуша.',
        ],
      },
      commands: {
        heading: 'Команди',
        intro: 'Усе можна зробити через меню. Команди потрібні для макросів.',
        colCommand: 'Команда',
        colDesc: 'Що робить',
      },
      settings: {
        heading: 'Налаштування',
        intro: 'Змінювати налаштування може лише Майстер.',
        colKey: 'Налаштування',
        colDesc: 'Що робить',
      },
      languages: {
        heading: 'Мови',
        body: 'ActionDeck працює цими мовами. Майстер вибирає мову в налаштуваннях. Назви кнопок і розділів, узяті з пакета, залишаються англійською.',
        colLanguage: 'Мова',
        colNative: 'Власна назва',
        colCode: 'Код',
      },
      credits: {
        heading: 'Автори',
        maintainer: 'Автор',
      },
    },
  };

  const DEFAULT_LOCALE = 'en-US';

  const LOCALE_DEFINITIONS = Object.freeze([
    {
      code: 'af',
      name: 'Afrikaans',
      direction: 'ltr',
      translationFile: 'locale/af.js',
      flag: '🇿🇦',
      flagLabel: 'Flag of South Africa',
    },
    {
      code: 'ca',
      name: 'Catalan',
      nativeName: 'Català',
      direction: 'ltr',
      translationFile: 'locale/ca.js',
      flag: '🇪🇸',
      flagLabel: 'Flag of Spain',
    },
    {
      code: 'zh-TW',
      name: 'Chinese (Traditional)',
      nativeName: '正體中文',
      direction: 'ltr',
      translationFile: 'locale/zh-TW.js',
      aliases: ['zh'],
      flag: '🇹🇼',
      flagLabel: 'Flag of Taiwan',
    },
    {
      code: 'cs',
      name: 'Czech',
      nativeName: 'Čeština',
      direction: 'ltr',
      translationFile: 'locale/cs.js',
      flag: '🇨🇿',
      flagLabel: 'Flag of Czechia',
    },
    {
      code: 'da',
      name: 'Danish',
      nativeName: 'Dansk',
      direction: 'ltr',
      translationFile: 'locale/da.js',
      flag: '🇩🇰',
      flagLabel: 'Flag of Denmark',
    },
    {
      code: 'nl',
      name: 'Dutch',
      nativeName: 'Nederlands',
      direction: 'ltr',
      translationFile: 'locale/nl.js',
      flag: '🇳🇱',
      flagLabel: 'Flag of the Netherlands',
    },
    {
      code: 'en-US',
      name: 'English',
      nativeName: 'English',
      direction: 'ltr',
      translationFile: 'locale/en-US.js',
      aliases: ['en'],
      flag: '🇺🇸',
      flagLabel: 'Flag of the United States',
    },
    {
      code: 'fi',
      name: 'Finnish',
      nativeName: 'Suomeksi',
      direction: 'ltr',
      translationFile: 'locale/fi.js',
      flag: '🇫🇮',
      flagLabel: 'Flag of Finland',
    },
    {
      code: 'fr',
      name: 'French',
      nativeName: 'Français',
      direction: 'ltr',
      translationFile: 'locale/fr.js',
      flag: '🇫🇷',
      flagLabel: 'Flag of France',
    },
    {
      code: 'de',
      name: 'German',
      nativeName: 'Deutsch',
      direction: 'ltr',
      translationFile: 'locale/de.js',
      flag: '🇩🇪',
      flagLabel: 'Flag of Germany',
    },
    {
      code: 'el',
      name: 'Greek',
      nativeName: 'Ελληνικά',
      direction: 'ltr',
      translationFile: 'locale/el.js',
      flag: '🇬🇷',
      flagLabel: 'Flag of Greece',
    },
    {
      code: 'he',
      name: 'Hebrew',
      nativeName: 'עברית',
      direction: 'rtl',
      translationFile: 'locale/he.js',
      flag: '🇮🇱',
      flagLabel: 'Flag of Israel',
    },
    {
      code: 'hu',
      name: 'Hungarian',
      nativeName: 'Magyar',
      direction: 'ltr',
      translationFile: 'locale/hu.js',
      flag: '🇭🇺',
      flagLabel: 'Flag of Hungary',
    },
    {
      code: 'it',
      name: 'Italian',
      nativeName: 'Italiano',
      direction: 'ltr',
      translationFile: 'locale/it.js',
      flag: '🇮🇹',
      flagLabel: 'Flag of Italy',
    },
    {
      code: 'ja',
      name: 'Japanese',
      nativeName: '日本語',
      direction: 'ltr',
      translationFile: 'locale/ja.js',
      flag: '🇯🇵',
      flagLabel: 'Flag of Japan',
    },
    {
      code: 'ko',
      name: 'Korean',
      nativeName: '한국어',
      direction: 'ltr',
      translationFile: 'locale/ko.js',
      flag: '🇰🇷',
      flagLabel: 'Flag of South Korea',
    },
    {
      code: 'pl',
      name: 'Polish',
      nativeName: 'Polski',
      direction: 'ltr',
      translationFile: 'locale/pl.js',
      flag: '🇵🇱',
      flagLabel: 'Flag of Poland',
    },
    {
      code: 'pt-PT',
      name: 'Portuguese (Portugal)',
      nativeName: 'Português - Portugal',
      direction: 'ltr',
      translationFile: 'locale/pt-PT.js',
      aliases: ['pt'],
      flag: '🇵🇹',
      flagLabel: 'Flag of Portugal',
    },
    {
      code: 'pt-BR',
      name: 'Portuguese (Brazil)',
      nativeName: 'Português - Brasil',
      direction: 'ltr',
      translationFile: 'locale/pt-BR.js',
      flag: '🇧🇷',
      flagLabel: 'Flag of Brazil',
    },
    {
      code: 'ru',
      name: 'Russian',
      nativeName: 'Русский',
      direction: 'ltr',
      translationFile: 'locale/ru.js',
      flag: '🇷🇺',
      flagLabel: 'Flag of Russia',
    },
    {
      code: 'es',
      name: 'Spanish',
      nativeName: 'Español',
      direction: 'ltr',
      translationFile: 'locale/es.js',
      flag: '🇪🇸',
      flagLabel: 'Flag of Spain',
    },
    {
      code: 'sv',
      name: 'Swedish',
      nativeName: 'Svenska',
      direction: 'ltr',
      translationFile: 'locale/sv.js',
      flag: '🇸🇪',
      flagLabel: 'Flag of Sweden',
    },
    {
      code: 'tr',
      name: 'Turkish',
      nativeName: 'Türkçe',
      direction: 'ltr',
      translationFile: 'locale/tr.js',
      flag: '🇹🇷',
      flagLabel: 'Flag of Turkey',
    },
    {
      code: 'uk',
      name: 'Ukrainian',
      nativeName: 'Українська',
      direction: 'ltr',
      translationFile: 'locale/uk.js',
      flag: '🇺🇦',
      flagLabel: 'Flag of Ukraine',
    },
  ]);

  const SUPPORTED_LOCALES = Object.freeze(LOCALE_DEFINITIONS.map(({ code }) => code));
  const VALID_LOCALES = new Set(SUPPORTED_LOCALES);
  const LOCALE_ALIASES = Object.freeze(
    LOCALE_DEFINITIONS.reduce((aliases, locale) => {
      for (const alias of locale.aliases || []) {
        aliases[alias] = locale.code;
      }
      return aliases;
    }, {})
  );
  const LOCALE_LABELS = Object.freeze(
    LOCALE_DEFINITIONS.reduce((labels, locale) => {
      const displayName = locale.nativeName
        ? `${locale.code} - ${locale.name} (${locale.nativeName})`
        : `${locale.code} - ${locale.name}`;
      labels[locale.code] = displayName;
      return labels;
    }, {})
  );
  SUPPORTED_LOCALES.map((code) => LOCALE_LABELS[code]).join(' / ');

  const TRANSLATIONS = {
    af: localeAf,
    ca: localeCa,
    'zh-TW': localeZhTW,
    cs: localeCs,
    da: localeDa,
    nl: localeNl,
    'en-US': localeEnUS,
    fi: localeFi,
    fr: localeFr,
    de: localeDe,
    el: localeEl,
    he: localeHe,
    hu: localeHu,
    it: localeIt,
    ja: localeJa,
    ko: localeKo,
    pl: localePl,
    'pt-PT': localePtPT,
    'pt-BR': localePtBR,
    ru: localeRu,
    es: localeEs,
    sv: localeSv,
    tr: localeTr,
    uk: localeUk,
  };

  /**
   * Returns the canonical locale for a supported locale string or alias.
   * Matching is case-insensitive after exact matches are checked.
   *
   * @param {string} lang Locale string or alias (e.g. 'en', 'fr', 'zh-TW').
   * @returns {string} Canonical locale code, or an empty string when unsupported.
   */
  function normalizeLocale(lang) {
    const s = typeof lang === 'string' ? lang.trim() : '';
    if (VALID_LOCALES.has(s)) {
      return s;
    }
    if (LOCALE_ALIASES[s]) {
      return LOCALE_ALIASES[s];
    }
    const normalized = s.toLowerCase();
    const found = Array.from(VALID_LOCALES).find((locale) => locale.toLowerCase() === normalized);
    return (
      found ||
      Object.entries(LOCALE_ALIASES).find(([alias]) => alias.toLowerCase() === normalized)?.[1] ||
      ''
    );
  }

  /**
   * Returns a valid canonical locale, falling back to the default when unsupported.
   *
   * @param {string} lang Locale string to validate.
   * @returns {string} Validated canonical locale.
   */
  function getLocale(lang) {
    return normalizeLocale(lang) || DEFAULT_LOCALE;
  }

  /**
   * Navigates a nested object following dot-separated key path segments.
   *
   * @param {object} obj Root object.
   * @param {string[]} parts Key path segments.
   * @returns {*} Value at the path, or undefined.
   */
  function getNestedValue(obj, parts) {
    let current = obj;
    for (const part of parts) {
      if (current == null || typeof current !== 'object') {
        return undefined;
      }
      current = current[part];
    }
    return current;
  }

  /**
   * Returns the raw translated value (string, array or object) for a key,
   * falling back to en-US when the key is missing in the requested locale.
   *
   * @param {string} key Dot-separated translation key.
   * @param {string} locale Locale code.
   * @returns {*} Raw value, or undefined when not found.
   */
  function tRaw(key, locale) {
    const lang = getLocale(locale);
    const parts = key.split('.');
    const value = getNestedValue(TRANSLATIONS[lang], parts);
    return value === undefined && lang !== DEFAULT_LOCALE
      ? getNestedValue(TRANSLATIONS[DEFAULT_LOCALE], parts)
      : value;
  }

  /**
   * Returns the text direction CSS for a locale.
   *
   * @param {string} locale Locale code.
   * @returns {string} CSS declarations, empty for left-to-right locales.
   */
  function getDirectionStyle(locale) {
    const lang = getLocale(locale);
    const def = LOCALE_DEFINITIONS.find((d) => d.code === lang);
    return def?.direction === 'rtl' ? 'direction:rtl;text-align:right;' : '';
  }

  /**
   * Returns the translated string for a dot-separated key, interpolating {placeholder} vars.
   * Falls back to en-US when the key is missing in the requested locale.
   * No HTML escaping is performed — callers must pre-escape HTML-unsafe values.
   *
   * @param {string} key Dot-separated translation key (e.g. 'errors.noTokensSelected').
   * @param {string} locale Locale code.
   * @param {object} [vars] Interpolation variables mapped to {placeholder} names.
   * @returns {string} Translated and interpolated string. Returns the key when not found.
   */
  function t(key, locale, vars = {}) {
    const lang = getLocale(locale);
    const parts = key.split('.');
    let value = getNestedValue(TRANSLATIONS[lang], parts);

    if (value === undefined && lang !== DEFAULT_LOCALE) {
      value = getNestedValue(TRANSLATIONS[DEFAULT_LOCALE], parts);
    }

    if (typeof value !== 'string') {
      return key;
    }

    return value.replaceAll(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
  }

  // Persistent state: state.ActionDeck. Settings, one deck per character and
  // the macros ActionDeck has made. A deck's handout is only a drawing of what
  // is kept here.

  /**
   * @typedef {object} DeckEntry
   * @property {string} id Short ID.
   * @property {'row'|'check'|'resource'|'command'} kind What the entry is.
   * @property {string} [key] Checks: the check's key in the pack.
   * @property {string} group Heading the entry sits under.
   * @property {string} label Name shown; empty to use the sheet's own name.
   * @property {string} [section] Row entries: repeating section.
   * @property {string} [rowId] Row entries: row ID.
   * @property {string} [rowName] Row entries: the row's name when added.
   * @property {'card'|'sheet'} [mode] Row entries: how it rolls.
   * @property {string} [ammoAttr] Row entries: attribute reduced by 1 on each use.
   * @property {string} [ammoLabel] Row entries: what the ammunition is called.
   * @property {boolean} [target] Row entries: ask for a target and say how the roll went.
   * @property {string} [attr] Resources: attribute name.
   * @property {number|null} [min] Resources: lowest value.
   * @property {number|null} [max] Resources: highest value; null reads the sheet's max.
   * @property {string} [command] Commands: chat text to send.
   */

  /**
   * Returns a fresh, empty state.
   *
   * @returns {object} State.
   */
  function createDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      version: SCRIPT_VERSION,
      settings: { ...DEFAULT_SETTINGS },
      decks: {},
      macros: [],
      // Removed buttons, newest last, for Undo.
      recycle: [],
      // Packs loaded from handouts, by pack ID.
      packs: {},
      // Row fields as they were before a conversion, for Revert.
      converted: {},
      // Decks of command buttons that belong to no character, by ID.
      shared: {},
    };
  }

  /**
   * Cleans one stored entry.
   *
   * @param {*} raw Stored entry.
   * @returns {DeckEntry|null} Clean entry, or null when it cannot be used.
   */
  function cleanEntry(raw) {
    if (!isRecord(raw) || !Object.values(ENTRY_KIND).includes(raw.kind)) {
      return null;
    }
    const entry = {
      id: toText(raw.id) || shortId(),
      kind: raw.kind,
      group: toText(raw.group),
      label: toText(raw.label),
    };
    if (raw.kind === ENTRY_KIND.ROW) {
      if (!toText(raw.section) || !toText(raw.rowId)) {
        return null;
      }
      Object.assign(entry, {
        section: toText(raw.section),
        rowId: toText(raw.rowId),
        rowName: toText(raw.rowName),
        mode: raw.mode === ENTRY_MODE.SHEET ? ENTRY_MODE.SHEET : ENTRY_MODE.CARD,
        ammoAttr: toText(raw.ammoAttr),
        ammoLabel: toText(raw.ammoLabel),
        target: raw.target === true,
      });
    } else if (raw.kind === ENTRY_KIND.CHECK) {
      if (!toText(raw.key)) {
        return null;
      }
      Object.assign(entry, {
        key: toText(raw.key),
        mode: raw.mode === ENTRY_MODE.SHEET ? ENTRY_MODE.SHEET : ENTRY_MODE.CARD,
      });
    } else if (raw.kind === ENTRY_KIND.RESOURCE) {
      if (!toText(raw.attr)) {
        return null;
      }
      Object.assign(entry, {
        attr: toText(raw.attr),
        min: Number.isFinite(raw.min) ? raw.min : null,
        max: Number.isFinite(raw.max) ? raw.max : null,
      });
    } else {
      if (!toText(raw.command)) {
        return null;
      }
      entry.command = toText(raw.command);
    }
    return entry;
  }

  /**
   * Brings stored state up to date, keeping what is valid.
   *
   * @param {*} raw Stored state.
   * @returns {object} Clean state.
   */
  function migrateState(raw) {
    const clean = createDefaultState();
    if (!isRecord(raw)) {
      return clean;
    }
    if (isRecord(raw.settings)) {
      for (const key of Object.keys(DEFAULT_SETTINGS)) {
        // A setting added by a newer version is not in older state: it keeps its default.
        if (!(key in raw.settings)) {
          continue;
        }
        const checked = checkSetting(key, raw.settings[key]);
        if (checked.ok) {
          clean.settings[key] = checked.value;
        }
      }
    }
    if (isRecord(raw.decks)) {
      for (const [charId, deck] of Object.entries(raw.decks)) {
        if (isRecord(deck)) {
          clean.decks[charId] = {
            handoutId: toText(deck.handoutId),
            entries: (Array.isArray(deck.entries) ? deck.entries : [])
              .map(cleanEntry)
              .filter(Boolean),
          };
        }
      }
    }
    if (Array.isArray(raw.recycle)) {
      clean.recycle = raw.recycle
        .map((r) =>
          isRecord(r)
            ? { charId: toText(r.charId), index: Number(r.index) || 0, entry: cleanEntry(r.entry) }
            : null
        )
        .filter((r) => r && r.charId && r.entry);
    }
    if (isRecord(raw.packs)) {
      clean.packs = raw.packs;
    }
    if (isRecord(raw.shared)) {
      for (const [id, deck] of Object.entries(raw.shared)) {
        if (isRecord(deck) && toText(deck.name)) {
          clean.shared[id] = {
            name: toText(deck.name),
            handoutId: toText(deck.handoutId),
            audience: deck.audience === 'all' ? 'all' : 'gm',
            entries: (Array.isArray(deck.entries) ? deck.entries : []).filter(
              (e) => isRecord(e) && toText(e.id) && toText(e.command)
            ),
          };
        }
      }
    }
    if (isRecord(raw.converted)) {
      clean.converted = raw.converted;
    }
    if (Array.isArray(raw.macros)) {
      clean.macros = raw.macros.filter((m) => isRecord(m) && toText(m.id));
    }
    return clean;
  }

  /**
   * Loads state at start-up.
   *
   * @returns {{fresh: boolean}} Whether this is the first run.
   */
  function initialiseState() {
    const fresh = !isRecord(state[STATE_KEY]);
    state[STATE_KEY] = migrateState(state[STATE_KEY]);
    return { fresh };
  }

  /**
   * Returns the live state object.
   *
   * @returns {object} State.
   */
  function getState() {
    if (!isRecord(state[STATE_KEY])) {
      state[STATE_KEY] = createDefaultState();
    }
    return state[STATE_KEY];
  }

  /**
   * Returns the settings.
   *
   * @returns {object} Settings.
   */
  function getSettings() {
    return getState().settings;
  }

  /**
   * Returns the language menus and handouts are written in.
   *
   * @returns {string} Locale code.
   */
  function getLang() {
    return getLocale(getSettings().language);
  }

  /**
   * Checks a value for a setting.
   *
   * @param {string} key Setting name.
   * @param {*} value Proposed value.
   * @returns {{ok: boolean, value?: *}} Result with the cleaned value.
   */
  function checkSetting(key, value) {
    if (!(key in DEFAULT_SETTINGS)) {
      return { ok: false };
    }
    const text = toText(value);
    if (key === 'language') {
      const locale = normalizeLocale(text);
      return locale ? { ok: true, value: locale } : { ok: false };
    }
    if (key === 'deckName') {
      return text.includes('{character}') && text.length <= 80
        ? { ok: true, value: text }
        : { ok: false };
    }
    if (key === 'deckFolder') {
      return text.length <= 40 && !/[|,{}]/.test(text) ? { ok: true, value: text } : { ok: false };
    }
    if (key === 'templateCharacter') {
      // Shown inside a prompt, so it cannot hold the characters that end one.
      return text.length <= 100 && !/[|{}]/.test(text) ? { ok: true, value: text } : { ok: false };
    }
    if (key === 'masterPrefix') {
      return text.length <= 40 && !/[|,{}]/.test(text) ? { ok: true, value: text } : { ok: false };
    }
    if (key === 'pack') {
      // Checked against the packs that exist when it is used (packs.js).
      return /^[\w-]{1,40}$/.test(text) ? { ok: true, value: text } : { ok: false };
    }
    const choices = SETTING_CHOICES[key];
    const found = choices?.find((c) => c.toLowerCase() === text.toLowerCase());
    return found ? { ok: true, value: found } : { ok: false };
  }

  /**
   * Changes a setting.
   *
   * @param {string} key Setting name.
   * @param {*} value New value.
   * @returns {boolean} True when it was accepted.
   */
  function setSetting(key, value) {
    const checked = checkSetting(key, value);
    if (checked.ok) {
      getSettings()[key] = checked.value;
    }
    return checked.ok;
  }

  /**
   * Returns a character's deck.
   *
   * @param {string} charId Character ID.
   * @param {boolean} [create=false] Make an empty deck when there is none.
   * @returns {{handoutId: string, entries: DeckEntry[]}|null} Deck.
   */
  function getDeck(charId, create = false) {
    const decks = getState().decks;
    if (!decks[charId] && create) {
      decks[charId] = { handoutId: '', entries: [] };
    }
    return decks[charId] || null;
  }

  /**
   * Forgets a character's deck.
   *
   * @param {string} charId Character ID.
   * @returns {void}
   */
  function dropDeck(charId) {
    delete getState().decks[charId];
  }

  /**
   * Finds an entry in a deck.
   *
   * @param {string} charId Character ID.
   * @param {string} entryId Entry ID.
   * @returns {DeckEntry|null} Entry.
   */
  function getEntry(charId, entryId) {
    return getDeck(charId)?.entries.find((e) => e.id === entryId) || null;
  }

  // Building a chat card from one of a sheet's own rolls.

  const TEMPLATE = /&\{template:([^}]+)\}/;

  /**
   * Says whether a field's value starts with roll-template text someone typed
   * in to change the card ("}} {{info10=..."). Template text the sheet itself
   * keeps in a field opens a pair before it closes one, so it is left alone.
   *
   * @param {string} value Field value.
   * @returns {boolean} True when it is typed-in template text.
   */
  function isInjection(value) {
    const close = value.indexOf('}}');
    const open = value.indexOf('{{');
    return close >= 0 && (open < 0 || close < open);
  }

  /**
   * Builds the text of a card from a roll's text.
   *
   * @param {object} o Options.
   * @param {object} o.pack Pack.
   * @param {string} o.charId Character ID.
   * @param {string} [o.section] Section name; empty for a roll of the character as a whole.
   * @param {string} [o.rowId] Row ID.
   * @param {string} o.roll The roll's name in the pack.
   * @param {Record<string, string>} [o.answers] Prompt answers by key.
   * @returns {{text: string, queries: {key: string, text: string}[], pairs: Map<string, string>}} Card text (no whisper prefix), the prompts it uses, and its pairs.
   */
  function buildCard({ pack, charId, section = '', rowId = '', roll, answers = {} }) {
    const queries = [];
    let raw = pack.rolls?.[`${section}|${roll}`];
    if (!raw) {
      return { text: '', queries, pairs: new Map() };
    }
    // The sheet's whisper choice is applied by whisperPrefix, not from the text.
    if (pack.whisperAttr) {
      raw = raw.replace(`@{${pack.whisperAttr}}`, '');
    }
    const template = TEMPLATE.exec(raw)?.[1] || 'default';
    raw = raw.replace(TEMPLATE, '');
    const strip = getSettings().injections === 'strip';
    const ctx = {
      charId,
      section,
      rowId,
      answers,
      queries,
      defaults: pack.defaults || {},
      onRowField: (field, value) => (strip && isInjection(value) ? stripInjection(value) : value),
    };
    const pairs = parsePairs(settleNestedRolls(resolveText(raw, ctx)));
    const body = [...pairs]
      .map(([key, value]) => `{{${key}=${value.replace(/\r?\n/g, '<br>')}}}`)
      .join(' ');
    return { text: `&{template:${template}} ${body}`, queries, pairs };
  }

  /**
   * Returns the chat prefix that whispers a card, from the visibility setting.
   *
   * @param {object} pack Pack.
   * @param {string} charId Character ID.
   * @returns {string} "/w gm " or an empty string.
   */
  function whisperPrefix(pack, charId) {
    const mode = getSettings().visibility;
    if (mode === 'gm') {
      return '/w gm ';
    }
    if (mode === 'sheet' && pack.whisperAttr) {
      return /^\/w\b/i.test(toText(getAttr(charId, pack.whisperAttr))) ? '/w gm ' : '';
    }
    return '';
  }

  // Pack: any character sheet. It knows no sections or rolls, so decks hold
  // command buttons and counters for attributes named by the GM.

  var generic = {
    id: 'generic',
    name: 'Any character sheet',
    detect: [],
    whisperAttr: '',
    npc: null,
    rolls: {},
    defaults: {},
    sections: {},
    checks: {},
    items: null,
    resources: {},
    scanResources: [],
    recipes: {},
    outcome: null,
    templates: null,
  };

  // What a row's fields hold on the Pathfinder Second Edition by Roll20 sheet
  // before anyone changes them (sheet version 4.99, read 10 November 2026).
  // Roll20 only stores a field once it differs from this, so a card needs
  // these to read a row the way the sheet does.
  //
  // To refresh after a sheet update: open a character sheet in the game and
  // read the starting value of every attr_ input inside each repeating
  // fieldset of the sheet frame.

  /* prettier-ignore */
  var defaults = {
  "melee-strikes": {
    "damage_display_npc":
      "@{weapon_strike_damage} @{weapon_strike_damage_type}",
    "weapon_roll_npc":
      "{{roll01_name=^{attack}}} {{roll01=[[1d20cs20cf1 + (@{weapon_strike}[@{text_modifier}]) + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "damage_roll_npc":
      "{{roll02_name=^{damage}}} {{roll02=[[@{weapon_strike_damage} + @{query_roll_damage_bonus}[@{text_roll_damage_bonus}]]]}} {{roll02_type=damage}} {{roll02_info=@{weapon_strike_damage_type}}}",
    "damage_critical_roll_npc":
      "{{roll03_name=^{critical_damage}}} {{roll03=[[(@{weapon_strike_damage} + @{query_roll_damage_bonus}[@{text_roll_damage_bonus}])*2]]}} {{roll03_type=critical-damage}}",
    "damage_additional_roll_npc":
      "{{roll04_name=^{damage_additional}}} {{roll04=@{weapon_strike_damage_additional}}} {{roll04_type=damage}}",
    "roll_critical_damage_button_npc":
      "{{roll03misc=[^{roll} ^{critical_damage}](~repeating_melee-strikes_CRITICAL_DAMAGE_NPC) }}",
    "roll_critical_damage_npc":
      "@{damage_critical_roll_npc}",
    "weapon":
      "",
    "npc_weapon_strike":
      "",
    "weapon_strike":
      "0",
    "weapon_traits":
      "",
    "weapon_agile":
      "",
    "weapon_map2":
      "@{strikes_map2}",
    "weapon_map3":
      "@{strikes_map3}",
    "npc_weapon_strike_damage":
      "1d6",
    "weapon_strike_damage":
      "",
    "weapon_strike_damage_type":
      "",
    "weapon_strike_damage_additional":
      "",
    "npc_weapon_notes":
      "",
    "weapon_notes":
      "",
    "weapon_display":
      "+0",
    "weapon_proficiency_display":
      "",
    "damage_display":
      "0",
    "damage_bonus_display":
      "0",
    "damage_info":
      "",
    "damage_dice_query":
      "@{damage_dice}",
    "critical_damage_dice_query":
      "@{critical_damage_dice}",
    "weapon_roll":
      "{{roll01_name=^{attack}}} {{roll01=[[1d20cs20cf1 + [@{weapon_proficiency_display}] @{weapon_strike}[@{text_modifier}] + (@{max_melee_attack_circ_modifier}[CIRCUMSTANCE]) + (@{max_melee_attack_status_modifier}[STATUS]) + (@{weapon_other})[@{text_other}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "weapon_roll2":
      "{{roll01_name=^{attack #2}}} {{roll01=[[1d20cs20cf1 + [@{weapon_proficiency_display}] @{weapon_strike}[@{text_modifier}] + (@{strikes_map2})[MAP #2] + (@{max_melee_attack_circ_modifier}[CIRCUMSTANCE]) + (@{max_melee_attack_status_modifier}[STATUS]) + (@{weapon_other})[@{text_other}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "weapon_roll3":
      "{{roll01_name=^{attack #3}}} {{roll01=[[1d20cs20cf1 + [@{weapon_proficiency_display}] @{weapon_strike}[@{text_modifier}] + (@{strikes_map3})[MAP #3] + (@{max_melee_attack_circ_modifier}[CIRCUMSTANCE]) + (@{max_melee_attack_status_modifier}[STATUS]) + (@{weapon_other})[@{text_other}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "damage_roll":
      "{{roll02_name=^{damage}}} {{roll02=[[@{damage_dice_query}@{damage_dice_size} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_weapon_specialization})[WEAPON SPECIALIZATION] + (@{max_melee_damage_circ_modifier}[CIRCUMSTANCE]) + (@{max_melee_damage_status_modifier}[STATUS]) + (@{damage_temporary})[TEMP] + (@{damage_other})[@{text_other}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}]]]}} {{roll02_type=damage}} {{roll02_info=@{damage_info}}}",
    "damage_critical_roll":
      "{{roll03_name=^{critical_damage}}} {{roll03=[[([[@{critical_damage_dice_query}@{critical_damage_dice_size} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_weapon_specialization})[WEAPON SPECIALIZATION] + (@{max_melee_damage_circ_modifier}[CIRCUMSTANCE]) + (@{max_melee_damage_status_modifier}[STATUS]) + (@{damage_temporary})[TEMP] + (@{damage_other})[OTHER] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}]]])*2 + (@{critical_damage_additional})[additional] ]]}} {{roll03_type=critical-damage}} {{roll03_info=@{damage_info}}}",
    "roll_damage_roll":
      "@{damage_roll} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}} @{roll_critical_damage}",
    "roll_critical_damage":
      "@{damage_critical_roll}",
    "weapon_ability_select":
      "@{strength_modifier}",
    "weapon_ability":
      "0",
    "weapon_rank":
      "0",
    "weapon_item":
      "0",
    "weapon_temporary":
      "0",
    "weapon_other":
      "",
    "weapon_category":
      "",
    "weapon_group":
      "",
    "damage_dice":
      "",
    "damage_dice_size":
      "",
    "damage_ability_select":
      "@{strength_modifier}",
    "damage_ability":
      "0",
    "damage_weapon_specialization":
      "0",
    "damage_temporary":
      "0",
    "damage_b":
      "",
    "damage_p":
      "",
    "damage_s":
      "",
    "damage_other":
      "",
    "damage_effects":
      "",
    "damage_additional":
      "",
    "critical_damage_dice":
      "",
    "critical_damage_dice_size":
      "",
    "critical_damage_additional":
      "",
    "weapon_critical_notes":
      "",
    "weapon_source_id":
      "",
  },
  "ranged-strikes": {
    "damage_display_npc":
      "@{weapon_strike_damage} @{weapon_strike_damage_type}",
    "weapon_roll_npc":
      "{{roll01_name=^{attack}}} {{roll01=[[1d20cs20cf1 + (@{weapon_strike}[@{text_modifier}]) + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "damage_roll_npc":
      "{{roll02_name=^{damage}}} {{roll02=[[@{weapon_strike_damage} + @{query_roll_damage_bonus}[@{text_roll_damage_bonus}]]]}} {{roll02_type=damage}} {{roll02_info=@{weapon_strike_damage_type}}}",
    "damage_critical_roll_npc":
      "{{roll03_name=^{critical_damage}}} {{roll03=[[(@{weapon_strike_damage} + @{query_roll_damage_bonus}[@{text_roll_damage_bonus}])*2]]}} {{roll03_type=critical-damage}}",
    "damage_additional_roll_npc":
      "{{roll04_name=^{damage_additional}}} {{roll04=@{weapon_strike_damage_additional}}} {{roll04_type=damage}}",
    "roll_critical_damage_button_npc":
      "{{roll03misc=[^{roll} ^{critical_damage}](~repeating_ranged-strikes_CRITICAL_DAMAGE_NPC) }}",
    "roll_critical_damage_npc":
      "@{damage_critical_roll_npc}",
    "weapon":
      "",
    "npc_weapon_strike":
      "",
    "weapon_strike":
      "0",
    "weapon_traits":
      "",
    "weapon_agile":
      "",
    "weapon_map2":
      "@{strikes_map2}",
    "weapon_map3":
      "@{strikes_map3}",
    "npc_weapon_strike_damage":
      "1d6",
    "weapon_strike_damage":
      "",
    "weapon_strike_damage_type":
      "",
    "weapon_strike_damage_additional":
      "",
    "weapon_range":
      "",
    "npc_weapon_notes":
      "",
    "weapon_notes":
      "",
    "weapon_display":
      "+0",
    "damage_display":
      "0",
    "damage_bonus_display":
      "0",
    "damage_info":
      "",
    "damage_dice_query":
      "@{damage_dice}",
    "critical_damage_dice_query":
      "@{critical_damage_dice}",
    "weapon_roll":
      "{{roll01_name=^{attack}}} {{roll01=[[1d20cs20cf1 + [@{weapon_proficiency_display}] @{weapon_strike}[@{text_modifier}] + (@{max_ranged_attack_circ_modifier}[CIRCUMSTANCE]) + (@{max_ranged_attack_status_modifier}[STATUS]) + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "weapon_roll2":
      "{{roll01_name=^{attack #2}}} {{roll01=[[1d20cs20cf1 + [@{weapon_proficiency_display}] @{weapon_strike}[@{text_modifier}] + (@{strikes_map2})[MAP #2] + (@{max_ranged_attack_circ_modifier}[CIRCUMSTANCE]) + (@{max_ranged_attack_status_modifier}[STATUS]) + (@{weapon_other})[@{text_other}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "weapon_roll3":
      "{{roll01_name=^{attack #3}}} {{roll01=[[1d20cs20cf1 + [@{weapon_proficiency_display}] @{weapon_strike}[@{text_modifier}] + (@{strikes_map3})[MAP #3] + (@{max_ranged_attack_circ_modifier}[CIRCUMSTANCE]) + (@{max_ranged_attack_status_modifier}[STATUS]) + (@{weapon_other})[@{text_other}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}}",
    "damage_roll":
      "{{roll02_name=^{damage}}} {{roll02=[[@{damage_dice_query}@{damage_dice_size} + @{damage_ability}[@{text_ability_modifier}] + @{damage_weapon_specialization}[WEAPON SPECIALIZATION] + (@{max_ranged_damage_circ_modifier}[CIRCUMSTANCE]) + (@{max_ranged_damage_status_modifier}[STATUS]) + @{damage_temporary}[TEMP] + @{damage_other}[OTHER] + @{query_roll_damage_bonus}[@{text_roll_damage_bonus}]]]}} {{roll02_type=damage}} {{roll02_info=@{damage_info}}}",
    "damage_critical_roll":
      "{{roll03_name=^{critical_damage}}} {{roll03=[[([[@{critical_damage_dice_query}@{critical_damage_dice_size} + @{damage_ability}[@{text_ability_modifier}] + @{damage_weapon_specialization}[WEAPON SPECIALIZATION] + (@{max_ranged_damage_circ_modifier}[CIRCUMSTANCE]) + (@{max_ranged_damage_status_modifier}[STATUS]) + @{damage_temporary}[TEMP] + @{damage_other}[OTHER] + @{query_roll_damage_bonus}[@{text_roll_damage_bonus}]]])*2]]}} {{roll03_type=critical-damage}} {{roll03_info=@{damage_info}}}",
    "weapon_proficiency_display":
      "",
    "roll_damage_roll":
      "@{damage_roll} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}} @{roll_critical_damage}",
    "roll_critical_damage_button":
      "{{roll03misc=[^{roll} ^{critical_damage}](~repeating_ranged-strikes_CRITICAL_DAMAGE) }}",
    "roll_critical_damage":
      "@{damage_critical_roll}",
    "weapon_ability_select":
      "@{dexterity_modifier}",
    "weapon_ability":
      "0",
    "weapon_rank":
      "0",
    "weapon_item":
      "0",
    "weapon_temporary":
      "0",
    "weapon_other":
      "",
    "weapon_reload":
      "",
    "weapon_category":
      "",
    "weapon_group":
      "",
    "damage_dice":
      "",
    "damage_dice_size":
      "",
    "damage_ability_select":
      "custom",
    "damage_ability":
      "0",
    "damage_weapon_specialization":
      "0",
    "damage_temporary":
      "0",
    "damage_b":
      "",
    "damage_p":
      "",
    "damage_s":
      "",
    "damage_other":
      "",
    "damage_effects":
      "",
    "damage_additional":
      "",
    "critical_damage_dice":
      "",
    "critical_damage_dice_size":
      "",
    "critical_damage_additional":
      "",
    "weapon_critical_notes":
      "",
    "weapon_source_id":
      "",
  },
  "cantrip": {
    "damage_roll":
      "@{roll_damage_roll}",
    "roll_damage_roll":
      "{{roll02_name=^{damage}}} {{roll02=[[@{damage_dice} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_misc})[@{text_misc}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}] + (@{damage_other})[@{text_other}]]]}} {{roll02_type=damage}} {{roll02_info=@{damage_type}}} @{roll_critical_damage} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}}",
    "roll_critical_damage":
      "@{damage_critical_roll}",
    "damage_critical_roll":
      " {{roll03_name=^{critical_damage}}} {{roll03=[[([[@{damage_dice} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_misc})[@{text_misc}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}] + (@{damage_other})[@{text_other}]]])*2]]}} {{roll03_type=critical-damage}} {{roll03_info=@{damage_type}}}",
    "npc_attack_checkbox":
      "",
    "attack_checkbox":
      "",
    "cast_actions":
      "1-action",
    "current_level":
      "",
    "uses":
      "0",
    "uses_max":
      "0",
    "school":
      "",
    "traits":
      "",
    "source":
      "",
    "magic_tradition":
      "empty-string",
    "duration":
      "",
    "cast":
      "",
    "cast_detail_information":
      "",
    "range":
      "",
    "area":
      "",
    "target":
      "",
    "save_critical_success":
      "",
    "save_success":
      "",
    "save_failure":
      "",
    "save_critical_failure":
      "",
    "heightened":
      "",
    "name":
      "",
    "spelllevel":
      "1",
    "source_label":
      "domain",
    "cast_detail_label":
      "requirement",
    "frequency":
      "constant",
    "spellattack_final":
      "0",
    "attack_roll":
      " {{roll01=[[1d20cs20cf1 + (@{spellattack})[Spell attack] + (@{spellattack_misc})[@{text_misc}] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}}",
    "map_attack_roll":
      " {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}} {{roll01=[[1d20cs20cf1 + (@{spellattack})[Spell attack] + (@{spellattack_misc})[@{text_misc}]",
    "npc_attack_roll":
      " {{roll01=[[1d20cs20cf1 + (@{spellattack})[Spell attack] + (@{spellattack_misc})[@{text_misc}] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}}",
    "npc_map_attack_roll":
      " {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}} {{roll01=[[1d20cs20cf1 + (@{spellattack})[ATK] + (@{spellattack_misc})[@{text_misc}]",
    "spellattack":
      "0",
    "spellattack_custom":
      "0",
    "spellattack_misc":
      "0",
    "spellattack_other":
      "",
    "damage_checkbox":
      "",
    "damage_dice":
      "",
    "damage_ability":
      "0",
    "damage_misc":
      "0",
    "damage_other":
      "",
    "damage_type":
      "",
    "damage_additional":
      "",
    "npc_save_roll_basic":
      "{{savedc=[[@{spell_dc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savespecialdc=[[0 + @{spelldc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savedcmisc=[[0 + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}} {{savebasic=true}}",
    "npc_save_roll":
      "{{savedc=[[@{spell_dc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savespecialdc=[[0 + @{spelldc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savedcmisc=[[0 + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}}",
    "save_roll_basic":
      "{{savedc=[[@{spelldc}[SPELL DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}} {{savebasic=true}}",
    "save_roll":
      "{{savedc=[[@{spelldc}[SPELL DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}}",
    "saving_throw_select":
      "",
    "npc_saving_throw_select":
      "",
    "save_type":
      "empty-string",
    "spell_dc":
      "0",
    "spelldc":
      "0",
    "spelldc_misc":
      "0",
    "description":
      "",
  },
  "normalspells": {
    "damage_roll":
      "@{roll_damage_roll}",
    "roll_damage_roll":
      "{{roll02_name=^{damage}}} {{roll02=[[@{damage_dice} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_misc})[@{text_misc}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}] + (@{damage_other})[@{text_other}]]]}} {{roll02_type=damage}} {{roll02_info=@{damage_type}}} @{roll_critical_damage} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}}",
    "roll_critical_damage":
      "@{damage_critical_roll}",
    "damage_critical_roll":
      " {{roll03_name=^{critical_damage}}} {{roll03=[[([[@{damage_dice} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_misc})[@{text_misc}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}] + (@{damage_other})[@{text_other}]]])*2]]}} {{roll03_type=critical-damage}} {{roll03_info=@{damage_type}}}",
    "npc_attack_checkbox":
      "",
    "attack_checkbox":
      "",
    "cast_actions":
      "1-action",
    "current_level":
      "",
    "uses":
      "0",
    "uses_max":
      "0",
    "school":
      "",
    "traits":
      "",
    "magic_tradition":
      "empty-string",
    "duration":
      "",
    "cast":
      "",
    "cast_detail_information":
      "",
    "range":
      "",
    "area":
      "",
    "target":
      "",
    "save_critical_success":
      "",
    "save_success":
      "",
    "save_failure":
      "",
    "save_critical_failure":
      "",
    "heightened":
      "",
    "name":
      "",
    "spelllevel":
      "1",
    "cast_detail_label":
      "requirement",
    "frequency":
      "constant",
    "spellattack_final":
      "0",
    "attack_roll":
      " {{roll01=[[1d20cs20cf1 + (@{spellattack})[Spell attack] + (@{spellattack_misc})[@{text_misc}] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}}",
    "map_attack_roll":
      " {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}} {{roll01=[[1d20cs20cf1 + (@{spellattack})[Spell attack] + (@{spellattack_misc})[@{text_misc}]",
    "npc_attack_roll":
      " {{roll01=[[1d20cs20cf1 + (@{spellattack})[Spell attack] + (@{spellattack_misc})[@{text_misc}] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}}",
    "npc_map_attack_roll":
      " {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}} {{roll01=[[1d20cs20cf1 + (@{spellattack})[ATK] + (@{spellattack_misc})[@{text_misc}]",
    "spellattack":
      "0",
    "spellattack_custom":
      "0",
    "spellattack_misc":
      "0",
    "spellattack_other":
      "",
    "damage_checkbox":
      "",
    "damage_dice":
      "",
    "damage_ability":
      "0",
    "damage_misc":
      "0",
    "damage_other":
      "",
    "damage_type":
      "",
    "damage_additional":
      "",
    "npc_save_roll_basic":
      "{{savedc=[[@{spell_dc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savespecialdc=[[0 + @{spelldc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savedcmisc=[[0 + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}} {{savebasic=true}}",
    "npc_save_roll":
      "{{savedc=[[@{spell_dc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savespecialdc=[[0 + @{spelldc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savedcmisc=[[0 + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}}",
    "save_roll_basic":
      "{{savedc=[[@{spelldc}[SPELL DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}} {{savebasic=true}}",
    "save_roll":
      "{{savedc=[[@{spelldc}[SPELL DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}}",
    "saving_throw_select":
      "",
    "npc_saving_throw_select":
      "",
    "save_type":
      "empty-string",
    "spell_dc":
      "0",
    "spelldc":
      "0",
    "spelldc_misc":
      "0",
    "description":
      "",
  },
  "spellfocus": {
    "damage_roll":
      "@{roll_damage_roll}",
    "roll_damage_roll":
      "{{roll02_name=^{damage}}} {{roll02=[[@{damage_dice} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_misc})[@{text_misc}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}] + (@{damage_other})[@{text_other}]]]}} {{roll02_type=damage}} {{roll02_info=@{damage_type}}} @{roll_critical_damage} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}}",
    "roll_critical_damage":
      "@{damage_critical_roll}",
    "damage_critical_roll":
      " {{roll03_name=^{critical_damage}}} {{roll03=[[([[@{damage_dice} + (@{damage_ability})[@{text_ability_modifier}] + (@{damage_misc})[@{text_misc}] + (@{query_roll_damage_bonus})[@{text_roll_damage_bonus}] + (@{damage_other})[@{text_other}]]])*2]]}} {{roll03_type=critical-damage}} {{roll03_info=@{damage_type}}}",
    "npc_attack_checkbox":
      "",
    "attack_checkbox":
      "",
    "cast_actions":
      "1-action",
    "current_level":
      "",
    "school":
      "",
    "traits":
      "",
    "source":
      "",
    "duration":
      "",
    "cast":
      "",
    "cast_detail_information":
      "",
    "range":
      "",
    "area":
      "",
    "target":
      "",
    "save_critical_success":
      "",
    "save_success":
      "",
    "save_failure":
      "",
    "save_critical_failure":
      "",
    "heightened":
      "",
    "name":
      "",
    "spelllevel":
      "1",
    "source_label":
      "domain",
    "cast_detail_label":
      "requirement",
    "frequency":
      "constant",
    "spellattack_final":
      "0",
    "attack_roll":
      " {{roll01=[[1d20cs20cf1 + (@{spellattack_ability})[@{text_ability_modifier}] + (@{spellattack_misc})[@{text_misc}] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}}",
    "map_attack_roll":
      " {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}} {{roll01=[[1d20cs20cf1 + (@{spellattack_ability})[@{text_ability_modifier}] + (@{spellattack_misc})[@{text_misc}]",
    "npc_attack_roll":
      " {{roll01=[[1d20cs20cf1 + (@{spell_attack})[ATK] + (@{spellattack_misc})[@{text_misc}] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}}",
    "npc_map_attack_roll":
      " {{roll01_name=^{attack}}} {{roll01_type=attack}} {{roll01_critical=1}} {{roll01=[[1d20cs20cf1 + (@{spell_attack})[ATK] + (@{spellattack_misc})[@{text_misc}]",
    "spellattack":
      "0",
    "spellattack_custom":
      "0",
    "spellattack_ability":
      "0",
    "spellattack_misc":
      "0",
    "spellattack_other":
      "",
    "damage_checkbox":
      "",
    "damage_dice":
      "",
    "damage_ability":
      "0",
    "damage_misc":
      "0",
    "damage_other":
      "",
    "damage_type":
      "",
    "damage_additional":
      "",
    "npc_save_roll_basic":
      "{{savedc=[[@{spell_dc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savespecialdc=[[0 + @{spelldc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savedcmisc=[[0 + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}} {{savebasic=true}}",
    "npc_save_roll":
      "{{savedc=[[@{spell_dc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savespecialdc=[[0 + @{spelldc}[DC] + @{spelldc_misc}[@{text_misc}]]]}} {{savedcmisc=[[0 + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}}",
    "save_roll_basic":
      "{{savedc=[[10 + @{spelldc_rank}[DC Proficiency]  + @{level}[Level] + @{spelldc_ability}[@{text_ability_modifier}] + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}} {{savebasic=true}}",
    "save_roll":
      "{{savedc=[[10 + @{spelldc_rank}[DC Proficiency]  + @{level}[Level] + @{spelldc_ability}[@{text_ability_modifier}] + @{spelldc_misc}[@{text_misc}]]]}} {{savetype=^{@{save_type}}}}",
    "saving_throw_select":
      "",
    "npc_saving_throw_select":
      "",
    "save_type":
      "empty-string",
    "spell_dc":
      "0",
    "spelldc":
      "0",
    "spelldc_rank":
      "2",
    "spelldc_ability":
      "0",
    "spelldc_misc":
      "0",
    "description":
      "",
  },
  "bombs": {
    "additional_damage_calc":
      "@{damage_splash}",
    "bomb_damage_roll":
      "{{roll02_name=^{damage}}} {{roll02= [[@{damage_dice} + (@{damage_misc})[MISC]]] }} {{roll02_type=damage}} {{roll02_info=@{damage_type} @{bomb_effects} @{active_bomb_effect} @{active_bomb_save_type} @{active_bomb_dc}}} {{roll03_name=^{damage_additional_splash}}} {{roll03=@{additional_damage_calc}}} {{roll03_type=damage}} {{roll04_name=^{damage_additional_persistent}}} {{roll04=@{damage_additional} @{active_bomb_damage_additional}}} {{roll04_type=damage}}",
    "quantity":
      "0",
    "current_level":
      "",
    "formula_type":
      "",
    "attack_bonus":
      "",
    "name":
      "",
    "usage":
      "",
    "activate":
      "",
    "price":
      "",
    "bulk":
      "",
    "traits":
      "",
    "damage_checkbox":
      "",
    "damage_dice":
      "",
    "damage_misc":
      "0",
    "damage_type":
      "",
    "damage_splash":
      "",
    "damage_additional":
      "",
    "additional_requirements":
      "",
    "signature":
      "",
    "description":
      "",
  },
  "elixirs": {
    "duration_calc":
      "",
    "mutagen_roll":
      "",
    "healing_bomb":
      "",
    "quantity":
      "0",
    "current_level":
      "",
    "formula_type":
      "",
    "item_bonus":
      "",
    "name":
      "",
    "usage":
      "",
    "activate":
      "",
    "price":
      "",
    "bulk":
      "",
    "duration":
      "",
    "traits":
      "",
    "benefit":
      "",
    "drawback":
      "",
    "additional_requirements":
      "",
    "signature":
      "",
    "description":
      "",
  },
  "poisons": {
    "duration_calc":
      "",
    "dc_calc":
      "",
    "quantity":
      "0",
    "current_level":
      "",
    "formula_type":
      "",
    "name":
      "",
    "usage":
      "",
    "activate":
      "",
    "price":
      "",
    "bulk":
      "",
    "duration":
      "",
    "traits":
      "",
    "save_type":
      "empty-string",
    "poisondc":
      "0",
    "stages":
      "",
    "additional_requirements":
      "",
    "signature":
      "",
    "description":
      "",
  },
  "actions": {
    "action_type":
      "",
    "name":
      "",
    "activate":
      "",
    "action":
      "other",
    "other":
      "",
    "trigger":
      "",
    "requirements":
      "",
    "frequency":
      "",
    "traits":
      "",
    "source":
      "",
    "description":
      "",
    "source_id":
      "",
  },
  "items-readied": {
    "readied_broken":
      "",
    "readied_misc_data":
      "",
    "readied_misc_data_used":
      "",
    "readied_quantity":
      "1",
    "readied_item":
      "",
    "readied_price":
      "",
    "readied_bulk":
      "",
    "readied_traits":
      "",
    "readied_level":
      "",
    "readied_hardness":
      "0",
    "readied_hit_points":
      "0",
    "readied_hit_points_max":
      "0",
    "readied_broken_threshold":
      "0",
    "readied_invest":
      "",
    "readied_bulk_quantity":
      "1",
    "readied_misc":
      "",
    "readied_item_notes":
      "",
    "readied_item_transfer":
      "readied",
    "readied_capacity":
      "",
  },
  "lore": {
    "lore_name":
      "Lore",
    "npc_lore":
      "",
    "lore_proficiency_display":
      "",
    "lore_notes":
      "",
    "lore":
      "0",
    "lore_ability_select":
      "@{intelligence_modifier}",
    "lore_ability":
      "",
    "lore_rank":
      "0",
    "lore_item":
      "",
    "lore_temporary":
      "",
  },
};

  // The roll buttons of the Pathfinder Second Edition by Roll20 sheet, as the
  // sheet writes them (sheet version 4.99, read 10 November 2026). Keys are
  // "<repeating section>|<roll name>"; rolls that belong to the character as a
  // whole have an empty section. ActionDeck resolves this text itself, so a
  // card it posts is the card the sheet would post.
  //
  // To refresh after a sheet update: open a character sheet in the game and
  // read every button[type=roll] name and value from the sheet frame.

  /* prettier-ignore */
  var rolls = {
  "lore|LORE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{lore_name}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{lore})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{lore_notes}}}",
  "melee-strikes|CRITICAL_DAMAGE_NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_critical_roll_npc}",
  "melee-strikes|ATTACK-DAMAGE-NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll_npc} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "melee-strikes|ATTACK-NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll_npc}",
  "melee-strikes|ATTACK-DAMAGE-NPC2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} {{roll01_name=^{attack #2}}} {{roll01=[[1d20cs20cf1 + (@{weapon_strike}[@{text_modifier}]) + (@{weapon_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "melee-strikes|ATTACK-DAMAGE-NPC3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} {{roll01_name=^{attack #3}}} {{roll01=[[1d20cs20cf1 + (@{weapon_strike}[@{text_modifier}]) + (@{weapon_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "melee-strikes|DAMAGE-NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "ranged-strikes|CRITICAL_DAMAGE_NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_critical_roll_npc}",
  "ranged-strikes|ATTACK-DAMAGE-NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} @{weapon_roll_npc} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "ranged-strikes|ATTACK-NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} @{weapon_roll_npc}",
  "ranged-strikes|ATTACK-DAMAGE-NPC2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{roll01_name=^{attack #2}}} {{roll01=[[1d20cs20cf1 + (@{weapon_strike}[@{text_modifier}]) + (@{weapon_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "ranged-strikes|ATTACK-DAMAGE-NPC3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{roll01_name=^{attack #3}}} {{roll01=[[1d20cs20cf1 + (@{weapon_strike}[@{text_modifier}]) + (@{weapon_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{weapon_traits}}} {{roll01_critical=1}} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "ranged-strikes|DAMAGE-NPC":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_roll_npc} @{roll_critical_damage_npc} @{damage_additional_roll_npc}",
  "melee-strikes|CRITICAL_DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_critical_roll}",
  "melee-strikes|ATTACK-DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll} @{roll_damage_roll}",
  "melee-strikes|ATTACK-DAMAGE2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll2} @{roll_damage_roll}",
  "melee-strikes|ATTACK-DAMAGE3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll3} @{roll_damage_roll}",
  "melee-strikes|ATTACK":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll}",
  "melee-strikes|ATTACK2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll2}",
  "melee-strikes|ATTACK3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll3}",
  "melee-strikes|DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{melee_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_roll} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}} @{roll_critical_damage}",
  "ranged-strikes|CRITICAL_DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_critical_roll}",
  "ranged-strikes|ATTACK-DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{notes=@{weapon_notes}}} @{weapon_roll} @{roll_damage_roll}",
  "ranged-strikes|ATTACK-DAMAGE2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll2} @{roll_damage_roll}",
  "ranged-strikes|ATTACK-DAMAGE3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{weapon_roll3} @{roll_damage_roll}",
  "ranged-strikes|ATTACK":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{info02_name=^{reload}}} {{info02=@{weapon_reload}}} {{notes=@{weapon_notes}}} @{weapon_roll}",
  "ranged-strikes|ATTACK2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{notes=@{weapon_notes}}} @{weapon_roll2}",
  "ranged-strikes|ATTACK3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}} {{info01=@{weapon_range}}} {{notes=@{weapon_notes}}} @{weapon_roll3}",
  "ranged-strikes|DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{weapon}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{notes=@{weapon_notes}}} @{damage_roll} {{roll04_name=^{damage_additional}}} {{roll04=@{damage_additional}}} {{roll04_type=damage}} @{roll_critical_damage}",
  "actions|action":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{action}}} {{info01_name=^{action_type}}} {{info01=@{action_type} @{other}}} {{info02_name=^{activate}}} {{info02=@{activate}}} {{info03_name=^{source}}} {{info03=@{source}}} {{info04_name=^{traits}}} {{info04=@{traits}}} {{info05_name=^{trigger}}} {{info05=@{trigger}}} {{info06_name=^{frequency}}} {{info06=@{frequency}}} {{info07_name=^{requirements}}} {{info07=@{requirements}}} {{desc=@{description}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{action}}}",
  "items-readied|action":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{readied_item}}} {{subheader=^{held item}}} {{info01_name=^{bulk}}} {{info01=@{readied_bulk}}} {{info02_name=^{quantity}}} {{info02=@{readied_quantity}}} {{info04_name=^{traits}}} {{info04=@{readied_traits}}} {{info05_name=^{price}}} {{info05=@{readied_price}}} {{info06_name=^{level}}} {{info06=@{readied_level}}} {{desc=@{readied_misc}}} {{notes_show=[[1]]}} {{notes=@{readied_item_notes}}}",
  "spellfocus|DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{roll_damage_roll}",
  "spellfocus|CRITICAL_DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{damage_critical_roll}",
  "spellfocus|spellroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{saving_throw_select} @{attack_checkbox} @{damage_checkbox}",
  "spellfocus|npcspellroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{npc_saving_throw_select} @{npc_attack_checkbox} @{damage_checkbox}",
  "spellfocus|spellroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{saving_throw_select} @{map_attack_roll} + (@{strikes_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "spellfocus|npcspellroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{npc_saving_throw_select} @{npc_map_attack_roll} + (@{strikes_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "spellfocus|spellroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{saving_throw_select} @{map_attack_roll} + (@{strikes_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "spellfocus|npcspellroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{focus_spell} ^{level} @{current_level}}} @{npc_saving_throw_select} @{npc_map_attack_roll} + (@{strikes_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "cantrip|DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}}  {{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{roll_damage_roll}",
  "cantrip|CRITICAL_DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}}  {{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{damage_critical_roll}",
  "cantrip|spellroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{saving_throw_select} @{attack_checkbox} @{damage_checkbox}",
  "cantrip|npcspellroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{npc_saving_throw_select} @{npc_attack_checkbox} @{damage_checkbox}",
  "cantrip|spellroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{saving_throw_select} @{map_attack_roll} + (@{strikes_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "cantrip|npcspellroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{npc_saving_throw_select} @{npc_map_attack_roll} + (@{strikes_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "cantrip|spellroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{saving_throw_select} @{map_attack_roll} + (@{strikes_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "cantrip|npcspellroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{cantrip}}} @{npc_saving_throw_select} @{npc_map_attack_roll} + (@{strikes_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "normalspells|DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{roll_damage_roll}",
  "normalspells|CRITICAL_DAMAGE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{damage_critical_roll}",
  "normalspells|spellroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{saving_throw_select} @{attack_checkbox} @{damage_checkbox}",
  "normalspells|npcspellroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{npc_saving_throw_select} @{npc_attack_checkbox} @{damage_checkbox}",
  "normalspells|spellroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{saving_throw_select} @{map_attack_roll} + (@{strikes_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "normalspells|npcspellroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{npc_saving_throw_select} @{npc_map_attack_roll} + (@{strikes_map2})[MAP #2] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "normalspells|spellroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{saving_throw_select} @{map_attack_roll} + (@{strikes_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "normalspells|npcspellroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{desc=@{description}}} {{info01_name=^{action}}} {{info01=^{@{cast_actions}}}} {{info02_name=^{cast}}} {{info02=@{cast}}} {{info03_name=^{traits}}} {{info03=@{traits}}} {{info04_name=^{@{cast_detail_label}}}} {{info04=@{cast_detail_information}}} {{info05_name=^{range}}} {{info05=@{range}}} {{info06_name=^{target}}} {{info06=@{target}}} {{info07_name=^{area}}} {{info07=@{area}}} {{info08_name=^{duration}}} {{info08=@{duration}}} @{option_spell_heightened} {{info10=@{heightened}}} {{show_action_icon=@{roll_option_action_icon}}} {{action_icon=@{cast_actions}}}  {{savecriticalsuccess=@{save_critical_success}}} {{savesuccess=@{save_success}}} {{savecriticalfailure=@{save_critical_failure}}} {{savefailure=@{save_failure}}}{{subheader=^{ @{school} } ^{@{magic_tradition}} ^{spell} ^{level} @{current_level}}} @{npc_saving_throw_select} @{npc_map_attack_roll} + (@{strikes_map3})[MAP #3] + (@{query_roll_bonus})[@{text_bonus}] + (@{spellattack_other})[@{text_other}]]]}} @{damage_checkbox}",
  "bombs|bombroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}}{{info01=@{bomb_range}}} {{info02_name=^{bomb_splash_range}}}{{info02=@{bomb_splash_range}}}  {{notes=@{description}}} {{roll01_name=^{attack}}} {{roll01= [[1d20cs20cf1 + (@{bomb_attack})[@{text_modifier}] + (@{attack_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{traits}, @{active_bomb_traits}Manipulate}} {{roll01_critical=1}} @{damage_checkbox}",
  "bombs|bombroll2":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}}{{info01=@{bomb_range}}} {{info02_name=^{bomb_splash_range}}}{{info02=@{bomb_splash_range}}}  {{notes=@{description}}} {{roll01_name=^{attack}}} {{roll01= [[1d20cs20cf1 + (@{bomb_attack})[@{text_modifier}] + (@{strikes_map2})[MAP #2] + (@{attack_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{traits}, @{active_bomb_traits}Manipulate}} {{roll01_critical=1}} @{damage_checkbox}",
  "bombs|bombroll3":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{ranged_strike}}} {{notes_show=@{roll_show_notes}}} {{info01_name=^{range}}}{{info01=@{bomb_range}}} {{info02_name=^{bomb_splash_range}}}{{info02=@{bomb_splash_range}}}  {{notes=@{description}}} {{roll01_name=^{attack}}} {{roll01= [[1d20cs20cf1 + (@{bomb_attack})[@{text_modifier}] + (@{strikes_map3})[MAP #3] + (@{attack_bonus})[@{text_bonus}]]]}} {{roll01_type=attack}} {{roll01_info=@{traits}, @{active_bomb_traits}Manipulate}} {{roll01_critical=1}} @{damage_checkbox}",
  "elixirs|elixirroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{elixir}}} {{notes_show=[[1]]}} {{info01_name=^{traits}}}{{info01=@{traits} @{active_elixir_traits}}} {{info02_name=^{duration}}}{{info02=@{duration_calc}}} @{healing_bomb} @{mutagen_roll} {{notes=@{description}  @{elixir_effects}@{active_elixir_effects}}}",
  "poisons|poisonroll":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=@{name}}} {{subheader=^{poison}}} {{notes_show=[[1]]}} {{info01_name=^{traits}}}{{info01=@{traits}}} {{info02_name=^{duration}}}{{info02=@{duration_calc}}} {{info03_name=^{save}}}{{info03=DC @{dc_calc} @{save_type}}} {{desc=**STAGES:** @{stages}}} {{notes=@{description} @{poison_effects}}}",
  "|ACROBATICS":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{acrobatics}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{acrobatics})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{acrobatics_notes}}}",
  "|ARCANA":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{arcana}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{arcana})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{arcana_notes}}}",
  "|ATHLETICS":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{athletics}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{athletics})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{athletics_notes}}}",
  "|CRAFTING":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{crafting}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{crafting})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{crafting_notes}}}",
  "|DECEPTION":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{deception}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{deception})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{deception_notes}}}",
  "|DIPLOMACY":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{diplomacy}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{diplomacy})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{diplomacy_notes}}}",
  "|INTIMIDATION":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{intimidation}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{intimidation})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{intimidation_notes}}}",
  "|MEDICINE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{medicine}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{medicine})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{medicine_notes}}}",
  "|NATURE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{nature}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{nature})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{nature_notes}}}",
  "|OCCULTISM":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{occultism}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{occultism})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{occultism_notes}}}",
  "|PERFORMANCE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{performance}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{performance})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{performance_notes}}}",
  "|RELIGION":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{religion}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{religion})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{religion_notes}}}",
  "|SOCIETY":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{society}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{society})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{society_notes}}}",
  "|STEALTH":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{stealth}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{stealth})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{stealth_notes}}}",
  "|SURVIVAL":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{survival}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{survival})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{survival_notes}}}",
  "|THIEVERY":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{thievery}}} {{subheader=^{skill}}} {{roll01=[[1d20cs20cf1 + (@{thievery})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=skill}} {{notes_show=@{roll_show_notes}}} {{notes=@{thievery_notes}}}",
  "|STR":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{strength}}} {{subheader=^{ability}}} {{roll01=[[1d20cs20cf1 + (@{strength_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=ability}}",
  "|DEX":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{dexterity}}} {{subheader=^{ability}}} {{roll01=[[1d20cs20cf1 + (@{dexterity_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=ability}}",
  "|CON":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{constitution}}} {{subheader=^{ability}}} {{roll01=[[1d20cs20cf1 + (@{constitution_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=ability}}",
  "|INT":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{intelligence}}} {{subheader=^{ability}}} {{roll01=[[1d20cs20cf1 + (@{intelligence_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=ability}}",
  "|WIS":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{wisdom}}} {{subheader=^{ability}}} {{roll01=[[1d20cs20cf1 + (@{wisdom_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=ability}}",
  "|CHA":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{charisma}}} {{subheader=^{ability}}} {{roll01=[[1d20cs20cf1 + (@{charisma_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=ability}}",
  "|FORT":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{fortitude}}} {{subheader=^{saving_throw}}} {{roll01=[[1d20cs20cf1 + (@{saving_throws_fortitude})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=saving-throw}} {{notes_show=@{roll_show_notes}}} {{notes=@{saving_throws_notes}}}",
  "|REF":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{reflex}}} {{subheader=^{saving_throw}}} {{roll01=[[1d20cs20cf1 + (@{saving_throws_reflex})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=saving-throw}} {{notes_show=@{roll_show_notes}}} {{notes=@{saving_throws_notes}}}",
  "|WILL":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{will}}} {{subheader=^{saving_throw}}} {{roll01=[[1d20cs20cf1 + (@{saving_throws_will})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=saving-throw}} {{notes_show=@{roll_show_notes}}} {{notes=@{saving_throws_notes}}}",
  "|PERCEPTION":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{perception}}} {{roll01=[[1d20cs20cf1 + [@{perception_proficiency_display}] (@{perception})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]}} {{roll01_type=perception}} {{notes_show=@{roll_show_notes}}} {{notes=@{perception_notes}}}",
  "|INITIATIVE":
    "@{whispertype} &{template:rolls} {{limit_height=@{roll_limit_height}}} {{charactername=@{character_name}}} {{header=^{initiative}}} {{subheader=^{@{initiative_skill}}}}  {{roll01=[[1d20cs20cf1 + (@{initiative}) + (@{initiative_modifier})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}] &{tracker}]]}} {{roll01_type=initiative}}",
};

  // Pack: Pathfinder Second Edition by Roll20 (the legacy sheet).
  //
  // A pack is data only. Each button names one of the sheet's own rolls; the
  // text of those rolls is in pf2e-roll20.rolls.js. ActionDeck resolves that
  // text the way the sheet does, so its cards match the sheet's.

  const STRIKE_BUTTONS = [
    { id: 'main', label: 'Strike', roll: 'ATTACK-DAMAGE', npcRoll: 'ATTACK-DAMAGE-NPC' },
    { id: '2', label: '#2', roll: 'ATTACK-DAMAGE2', npcRoll: 'ATTACK-DAMAGE-NPC2' },
    { id: '3', label: '#3', roll: 'ATTACK-DAMAGE3', npcRoll: 'ATTACK-DAMAGE-NPC3' },
    // `free` buttons use no ammunition.
    { id: 'dmg', label: 'Dmg', roll: 'DAMAGE', npcRoll: 'DAMAGE-NPC', free: true },
    // A sheet button: it always fires the sheet's own roll.
    {
      id: 'crit',
      label: 'Crit',
      roll: 'CRITICAL_DAMAGE',
      npcRoll: 'CRITICAL_DAMAGE_NPC',
      sheet: true,
    },
  ];

  // `when` names a row field; the button is shown only when that field is set.
  const SPELL_BUTTONS = [
    { id: 'main', label: 'Cast', roll: 'spellroll', npcRoll: 'npcspellroll' },
    { id: '2', label: '#2', roll: 'spellroll2', npcRoll: 'npcspellroll2', when: 'attack_checkbox' },
    { id: '3', label: '#3', roll: 'spellroll3', npcRoll: 'npcspellroll3', when: 'attack_checkbox' },
    { id: 'dmg', label: 'Dmg', roll: 'DAMAGE', when: 'damage_checkbox', free: true },
    { id: 'crit', label: 'Crit', roll: 'CRITICAL_DAMAGE', sheet: true, when: 'damage_checkbox' },
  ];

  const skill = (label) => ({ label, group: 'Skills' });
  const ability = (label) => ({ label, group: 'Abilities' });
  const save = (label) => ({ label, group: 'Saves' });

  var pf2eRoll20 = {
    id: 'pf2e-roll20',
    name: 'Pathfinder Second Edition by Roll20',
    // A character is on this sheet when it has any of these attributes.
    detect: ['text_ability_modifier', 'roll_option_critical_damage'],
    // Holds "/w gm" when the sheet is set to whisper rolls to the GM.
    whisperAttr: 'whispertype',
    // A character is an NPC, with its own roll buttons, when this attribute has this value.
    npc: { attr: 'sheet_type', value: 'npc' },
    rolls,
    // Starting values of row fields, by section.
    defaults,
    sections: {
      'melee-strikes': {
        label: 'Melee strikes',
        group: 'Strikes',
        nameField: 'weapon',
        buttons: STRIKE_BUTTONS,
        scan: true,
        targets: true,
      },
      'ranged-strikes': {
        label: 'Ranged strikes',
        group: 'Strikes',
        nameField: 'weapon',
        buttons: STRIKE_BUTTONS,
        scan: true,
        ammo: true,
        targets: true,
      },
      cantrip: {
        label: 'Cantrips',
        group: 'Cantrips',
        nameField: 'name',
        buttons: SPELL_BUTTONS,
      },
      normalspells: {
        label: 'Spells',
        group: 'Spells',
        nameField: 'name',
        buttons: SPELL_BUTTONS,
      },
      spellfocus: {
        label: 'Focus spells',
        group: 'Focus spells',
        nameField: 'name',
        buttons: SPELL_BUTTONS,
      },
      bombs: {
        label: 'Bombs',
        group: 'Alchemy',
        nameField: 'name',
        quantityField: 'quantity',
        buttons: [
          { id: 'main', label: 'Throw', roll: 'bombroll' },
          { id: '2', label: '#2', roll: 'bombroll2' },
          { id: '3', label: '#3', roll: 'bombroll3' },
        ],
      },
      elixirs: {
        label: 'Elixirs',
        group: 'Alchemy',
        nameField: 'name',
        quantityField: 'quantity',
        buttons: [{ id: 'main', label: 'Drink', roll: 'elixirroll' }],
      },
      poisons: {
        label: 'Poisons',
        group: 'Alchemy',
        nameField: 'name',
        quantityField: 'quantity',
        buttons: [{ id: 'main', label: 'Use', roll: 'poisonroll' }],
      },
      actions: {
        label: 'Actions',
        group: 'Actions',
        nameField: 'name',
        buttons: [{ id: 'main', label: 'Use', roll: 'action' }],
      },
      lore: {
        label: 'Lore skills',
        group: 'Skills',
        nameField: 'lore_name',
        buttons: [{ id: 'main', label: 'Roll', roll: 'LORE' }],
      },
      'items-readied': {
        label: 'Readied items',
        group: 'Items',
        nameField: 'readied_item',
        quantityField: 'readied_quantity',
        buttons: [{ id: 'main', label: 'Show', roll: 'action' }],
      },
    },
    // Rolls that belong to the character as a whole. The key is the roll's name.
    checks: {
      PERCEPTION: { label: 'Perception', group: 'Checks' },
      // Adds the selected token to the turn order, which only the sheet's own roll can do.
      INITIATIVE: { label: 'Initiative', group: 'Checks', sheet: true },
      FORT: save('Fortitude'),
      REF: save('Reflex'),
      WILL: save('Will'),
      ACROBATICS: skill('Acrobatics'),
      ARCANA: skill('Arcana'),
      ATHLETICS: skill('Athletics'),
      CRAFTING: skill('Crafting'),
      DECEPTION: skill('Deception'),
      DIPLOMACY: skill('Diplomacy'),
      INTIMIDATION: skill('Intimidation'),
      MEDICINE: skill('Medicine'),
      NATURE: skill('Nature'),
      OCCULTISM: skill('Occultism'),
      PERFORMANCE: skill('Performance'),
      RELIGION: skill('Religion'),
      SOCIETY: skill('Society'),
      STEALTH: skill('Stealth'),
      SURVIVAL: skill('Survival'),
      THIEVERY: skill('Thievery'),
      STR: ability('Strength'),
      DEX: ability('Dexterity'),
      CON: ability('Constitution'),
      INT: ability('Intelligence'),
      WIS: ability('Wisdom'),
      CHA: ability('Charisma'),
    },
    // Where ammunition and other counted items live.
    items: {
      section: 'items-readied',
      nameField: 'readied_item',
      quantityField: 'readied_quantity',
    },
    resources: {
      hero_points: { label: 'Hero Points', min: 0, max: 3 },
      focus_points: { label: 'Focus Points', min: 0, maxFromSheet: true },
    },
    // Counters a scan adds to a new deck.
    scanResources: ['hero_points'],
    // How an attack is judged against a target: the roll's pair on the card, the
    // target's defence attribute, and the four results from worst to best. Ten
    // over or under is a critical result; a natural 20 or 1 moves it one step.
    outcome: {
      roll: 'roll01',
      defence: 'armor_class',
      critMargin: 10,
      natural: true,
      labels: ['Critical miss', 'Miss', 'Hit', 'Critical hit'],
    },
    // Row templates: fields that are not copied from a master row (* stands for
    // any run of characters), and the fields that can hold a row's name in
    // sections not listed above. Nothing is left out on this sheet. It does not
    // recalculate a row when a Mod writes to it (checked in a live game, with
    // ChatSetAttr too), and the roll formulas it stores in a row are not the
    // ones in its HTML: a row without them rolls a first attack that ignores
    // the row's "other" modifier. So a new row gets every field of its master.
    templates: {
      skip: [],
      nameFields: ['name', 'weapon', 'lore_name', 'readied_item'],
    },
    // Row conversions: text written into a row's fields. <<old:field>> is the
    // field's value before, <<row>> the row's ID, <<character>> its name.
    recipes: {
      'traits-line': {
        label: 'Traits on their own line, attack buttons by row ID',
        sections: ['melee-strikes', 'ranged-strikes'],
        fields: {
          weapon_traits: '}} {{info10_name=Traits}} {{info10=<<old:weapon_traits>>',
          weapon_notes:
            '<<old:weapon_notes>>\n}} {{roll01misc=[ATTACK #2](~<<character>>|repeating_<<section>>_<<row>>_ATTACK-DAMAGE2) [ATTACK #3](~<<character>>|repeating_<<section>>_<<row>>_ATTACK-DAMAGE3)',
        },
      },
    },
  };

  // Packs: the data that describes one character sheet. The engine reads
  // everything game-specific from here. Packs are built in, or loaded by the
  // GM from a handout, which is how a pack is changed or a new sheet is
  // supported without a new version of ActionDeck.

  const BUILT_IN_PACKS = Object.freeze({
    [pf2eRoll20.id]: pf2eRoll20,
    [generic.id]: generic,
  });

  /**
   * Returns every pack: the built-in ones, with packs loaded from handouts
   * added. A loaded pack replaces a built-in pack with the same ID.
   *
   * @returns {Record<string, object>} Packs by ID.
   */
  function allPacks() {
    return { ...BUILT_IN_PACKS, ...getState().packs };
  }

  /**
   * Returns the pack for a character: the one chosen in settings, or the first
   * pack whose marker attributes the character has.
   *
   * @param {string} charId Character ID.
   * @returns {object} Pack.
   */
  function packFor(charId) {
    const packs = allPacks();
    const chosen = getSettings().pack;
    if (chosen !== 'auto' && packs[chosen]) {
      return packs[chosen];
    }
    const found = Object.values(packs).find(
      (pack) => pack.detect.length > 0 && pack.detect.some((name) => hasAttr(charId, name))
    );
    return found || packs.generic;
  }

  /**
   * Checks a pack read from a handout and fills in the parts it leaves out.
   *
   * @param {*} raw Parsed JSON.
   * @returns {{pack?: object, error?: string}} The pack, or what is wrong with it.
   */
  function checkPack(raw) {
    if (!isRecord(raw)) {
      return { error: 'not an object' };
    }
    const id = toText(raw.id);
    if (!/^[\w-]{1,40}$/.test(id) || id === 'auto') {
      return { error: 'id' };
    }
    const sections = {};
    for (const [key, def] of Object.entries(isRecord(raw.sections) ? raw.sections : {})) {
      if (!isRecord(def) || !toText(def.nameField) || !Array.isArray(def.buttons)) {
        return { error: `sections.${key}` };
      }
      const buttons = def.buttons.filter(
        (b) => isRecord(b) && toText(b.id) && toText(b.label) && toText(b.roll)
      );
      if (buttons.length !== def.buttons.length || !buttons.some((b) => b.id === 'main')) {
        return { error: `sections.${key}.buttons` };
      }
      sections[key] = { ...def, label: toText(def.label) || key, buttons };
    }
    const record = (value) => (isRecord(value) ? value : {});
    return {
      pack: {
        id,
        name: toText(raw.name) || id,
        detect: Array.isArray(raw.detect) ? raw.detect.map(toText).filter(Boolean) : [],
        whisperAttr: toText(raw.whisperAttr),
        npc: isRecord(raw.npc) && toText(raw.npc.attr) ? raw.npc : null,
        rolls: record(raw.rolls),
        defaults: record(raw.defaults),
        sections,
        checks: record(raw.checks),
        items: isRecord(raw.items) && toText(raw.items.section) ? raw.items : null,
        resources: record(raw.resources),
        scanResources: Array.isArray(raw.scanResources) ? raw.scanResources.map(toText) : [],
        recipes: record(raw.recipes),
        outcome: isRecord(raw.outcome) && toText(raw.outcome.roll) ? raw.outcome : null,
        templates: isRecord(raw.templates) ? raw.templates : null,
      },
    };
  }

  /**
   * Turns a handout's notes back into the text typed into them.
   *
   * @param {string} html Handout notes.
   * @returns {string} Plain text.
   */
  function notesToText(html) {
    return String(html ?? '')
      .replace(/<br\s*\/?>|<\/p>|<\/div>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;/g, "'")
      .replace(/&amp;/g, '&');
  }

  /**
   * Writes a pack into a GM-only handout as JSON, for reading or editing.
   *
   * @param {string} id Pack ID.
   * @returns {object|null} The handout, or null when there is no such pack.
   */
  function exportPack(id) {
    const pack = allPacks()[id];
    if (!pack) {
      return null;
    }
    const name = `${HANDOUT_PACK_PREFIX}${id}`;
    const handout =
      findObjs({ _type: 'handout', name })[0] || createObj('handout', { name, archived: false });
    if (!handout) {
      return null;
    }
    handout.set({ inplayerjournals: '', controlledby: '' });
    ensureIcon(handout, HANDOUT_ICON, HANDOUT_ICON_PATH);
    handout.set(
      'notes',
      `<pre style="white-space:pre-wrap;font-family:monospace;">${escapeHtml(JSON.stringify(pack, null, 2))}</pre>`
    );
    return handout;
  }

  /**
   * Loads a pack from its handout. Reading a handout's notes is not instant,
   * so the result is given to a callback.
   *
   * @param {string} id Pack ID (the handout is "ActionDeck Pack - <id>").
   * @param {(result: {pack?: object, error?: string}) => void} done Called with the outcome.
   * @returns {void}
   */
  function importPack(id, done) {
    const handout = findObjs({ _type: 'handout', name: `${HANDOUT_PACK_PREFIX}${id}` })[0];
    if (!handout) {
      done({ error: 'no handout' });
      return;
    }
    handout.get('notes', (notes) => {
      let result;
      try {
        result = checkPack(JSON.parse(notesToText(notes)));
      } catch (e) {
        result = { error: 'JSON' };
      }
      if (result.pack) {
        getState().packs[result.pack.id] = result.pack;
      }
      done(result);
    });
  }

  /**
   * Forgets a pack loaded from a handout, going back to the built-in one when
   * there is one.
   *
   * @param {string} id Pack ID.
   * @returns {boolean} True when a loaded pack was removed.
   */
  function removePack(id) {
    const packs = getState().packs;
    if (!packs[id]) {
      return false;
    }
    delete packs[id];
    return true;
  }

  // The deck model: what each entry is called, whether its row still exists,
  // and the buttons it has. The handout, the chat view and macros are all made
  // from the same buttons, so they always send the same commands.

  /**
   * @typedef {object} DeckButton
   * @property {string} id Button ID within its entry ("main", "2", "minus", "plus").
   * @property {string} label Text on the button.
   * @property {string} command Chat text the button sends.
   * @property {boolean} primary Shown as the entry's main button.
   * @property {boolean} sheetRoll True when the command is a sheet roll link (~character|roll).
   */

  /**
   * Says whether a character uses the pack's NPC rolls.
   *
   * @param {string} charId Character ID.
   * @param {object} pack Pack.
   * @returns {boolean} True for an NPC.
   */
  function isNpc(charId, pack) {
    return !!pack.npc && toText(getAttr(charId, pack.npc.attr)) === pack.npc.value;
  }

  /**
   * Returns the name of the sheet roll behind a pack button.
   *
   * @param {string} charId Character ID.
   * @param {object} pack Pack.
   * @param {{roll: string, npcRoll?: string}} button Pack button.
   * @returns {string} Roll name.
   */
  function rollName(charId, pack, button) {
    return button.npcRoll && isNpc(charId, pack) ? button.npcRoll : button.roll;
  }

  /**
   * Returns the name of a sheet row, without any template text typed into it.
   *
   * @param {string} charId Character ID.
   * @param {object} pack Pack.
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @returns {string} Name, or an empty string.
   */
  function rowName(charId, pack, section, rowId) {
    const field = pack.sections[section]?.nameField;
    return field ? stripInjection(rowField(charId, section, rowId, field) ?? '') : '';
  }

  /**
   * Says whether an entry can no longer work: its row has gone from the sheet,
   * or the pack no longer knows its section or check.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Deck entry.
   * @returns {boolean} True when it cannot.
   */
  function isStale(charId, entry) {
    if (entry.kind === ENTRY_KIND.ROW) {
      return !rowExists(charId, entry.section, entry.rowId);
    }
    if (entry.kind === ENTRY_KIND.CHECK) {
      return !packFor(charId).checks?.[entry.key];
    }
    return false;
  }

  /**
   * Returns the name shown for an entry.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Deck entry.
   * @returns {string} Name.
   */
  function entryLabel(charId, entry) {
    if (entry.label) {
      return entry.label;
    }
    if (entry.kind === ENTRY_KIND.ROW) {
      return rowName(charId, packFor(charId), entry.section, entry.rowId) || entry.rowName || '?';
    }
    if (entry.kind === ENTRY_KIND.CHECK) {
      return packFor(charId).checks?.[entry.key]?.label || entry.key;
    }
    return entry.attr || entry.command || '?';
  }

  /**
   * Returns a counter's value and limits.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Resource entry.
   * @returns {{value: number, min: number|null, max: number|null}} Value and limits.
   */
  function resourceValue(charId, entry) {
    const value = toNumber(getAttr(charId, entry.attr)) ?? 0;
    const max = entry.max ?? toNumber(getAttr(charId, entry.attr, 'max'));
    return { value, min: entry.min ?? null, max: max ?? null };
  }

  /**
   * Returns the pack buttons of a row or check entry that apply to it now.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Deck entry.
   * @param {object} pack Pack.
   * @returns {object[]} Pack buttons.
   */
  function packButtons(charId, entry, pack) {
    if (entry.kind === ENTRY_KIND.CHECK) {
      const check = pack.checks?.[entry.key];
      return check ? [{ id: 'main', label: 'Roll', roll: entry.key, sheet: !!check.sheet }] : [];
    }
    const set = (field) => {
      const value = toText(rowField(charId, entry.section, entry.rowId, field));
      return value !== '' && value !== '0';
    };
    return (pack.sections[entry.section]?.buttons || []).filter((b) => !b.when || set(b.when));
  }

  /**
   * Builds the link that fires a sheet roll.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Deck entry.
   * @param {string} roll Roll name.
   * @returns {string} "~character|roll".
   */
  function sheetLink(charId, entry, roll) {
    return entry.kind === ENTRY_KIND.CHECK
      ? `~${charId}|${roll}`
      : `~${charId}|${rowAttrName(entry.section, entry.rowId, roll)}`;
  }

  /**
   * Builds the command that runs a card, carrying the prompts its card needs
   * so the player is asked when the button is pressed.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row or check entry.
   * @param {object} pack Pack.
   * @param {object} button Pack button.
   * @returns {string} Chat command.
   */
  function useCommand(charId, entry, pack, button) {
    const { queries } = buildCard({
      pack,
      charId,
      section: entry.section || '',
      rowId: entry.rowId || '',
      roll: rollName(charId, pack, button),
    });
    const parts = [`${COMMAND} use ${charId} ${entry.id}`];
    if (button.id !== 'main') {
      parts.push(`--v ${button.id}`);
    }
    for (const q of queries) {
      parts.push(`--q ${q.key}|${q.text}`);
    }
    // Roll20 asks the player to click a token and puts its ID here.
    if (entry.target && !button.free && pack.outcome) {
      parts.push('--t @{target|token_id}');
    }
    return parts.join(' ');
  }

  /**
   * Returns the buttons of an entry.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Deck entry.
   * @returns {DeckButton[]} Buttons, main one first.
   */
  function entryButtons(charId, entry) {
    if (entry.kind === ENTRY_KIND.COMMAND) {
      return [
        {
          id: 'main',
          label: entryLabel(charId, entry),
          command: entry.command,
          primary: true,
          sheetRoll: false,
        },
      ];
    }
    if (entry.kind === ENTRY_KIND.RESOURCE) {
      const adjust = (id, label, by) => ({
        id,
        label,
        command: `${COMMAND} adjust ${charId} ${entry.id} ${by}`,
        primary: false,
        sheetRoll: false,
      });
      return [adjust('minus', '−', '-1'), adjust('plus', '+', '+1')];
    }
    if (isStale(charId, entry)) {
      return [];
    }
    const pack = packFor(charId);
    const allSheet = entry.mode === ENTRY_MODE.SHEET;
    return packButtons(charId, entry, pack).map((button) => {
      const asSheet = allSheet || !!button.sheet;
      return {
        id: button.id,
        label: button.label,
        command: asSheet
          ? sheetLink(charId, entry, rollName(charId, pack, button))
          : useCommand(charId, entry, pack, button),
        primary: button.id === 'main',
        sheetRoll: asSheet,
      };
    });
  }

  /**
   * Adds an entry for a sheet row.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @param {string} rowId Row ID.
   * @returns {object|null} The new entry, or the one already there; null when the section is not in the pack.
   */
  function addRowEntry(charId, section, rowId) {
    const pack = packFor(charId);
    const def = pack.sections[section];
    if (!def || !rowExists(charId, section, rowId)) {
      return null;
    }
    const deck = getDeck(charId, true);
    const existing = deck.entries.find(
      (e) =>
        e.kind === ENTRY_KIND.ROW &&
        e.section === section &&
        e.rowId.toLowerCase() === rowId.toLowerCase()
    );
    if (existing) {
      return existing;
    }
    const entry = {
      id: shortId(),
      kind: ENTRY_KIND.ROW,
      group: def.group || def.label,
      label: '',
      section,
      rowId,
      rowName: rowName(charId, pack, section, rowId),
      mode: ENTRY_MODE.CARD,
      ammoAttr: '',
      ammoLabel: '',
    };
    deck.entries.push(entry);
    return entry;
  }

  /**
   * Adds an entry for a roll of the character as a whole (a skill, a save).
   *
   * @param {string} charId Character ID.
   * @param {string} key The check's key in the pack.
   * @returns {object|null} The new entry, or the one already there; null when the pack has no such check.
   */
  function addCheckEntry(charId, key) {
    const check = packFor(charId).checks?.[key];
    if (!check) {
      return null;
    }
    const deck = getDeck(charId, true);
    const existing = deck.entries.find((e) => e.kind === ENTRY_KIND.CHECK && e.key === key);
    if (existing) {
      return existing;
    }
    const entry = {
      id: shortId(),
      kind: ENTRY_KIND.CHECK,
      group: check.group || 'Checks',
      label: '',
      key,
      mode: ENTRY_MODE.CARD,
    };
    deck.entries.push(entry);
    return entry;
  }

  /**
   * Adds a counter for an attribute.
   *
   * @param {string} charId Character ID.
   * @param {object} o Options.
   * @param {string} o.attr Attribute name.
   * @param {string} o.label Name shown.
   * @param {number|null} [o.min=0] Lowest value.
   * @param {number|null} [o.max=null] Highest value; null reads the sheet's max.
   * @param {string} [o.group='Resources'] Heading.
   * @returns {object} The new entry, or the one already there.
   */
  function addResourceEntry(charId, { attr, label, min = 0, max = null, group = 'Resources' }) {
    const deck = getDeck(charId, true);
    const existing = deck.entries.find(
      (e) => e.kind === ENTRY_KIND.RESOURCE && e.attr.toLowerCase() === attr.toLowerCase()
    );
    if (existing) {
      return existing;
    }
    const entry = { id: shortId(), kind: ENTRY_KIND.RESOURCE, group, label, attr, min, max };
    deck.entries.push(entry);
    return entry;
  }

  /**
   * Adds a button that sends a chat command.
   *
   * @param {string} charId Character ID.
   * @param {string} label Name shown.
   * @param {string} command Chat text.
   * @param {string} [group='Commands'] Heading.
   * @returns {object} The new entry.
   */
  function addCommandEntry(charId, label, command, group = 'Commands') {
    const entry = { id: shortId(), kind: ENTRY_KIND.COMMAND, group, label, command };
    getDeck(charId, true).entries.push(entry);
    return entry;
  }

  /**
   * Adds an entry for every row of some sections, and the pack's usual counters.
   *
   * @param {string} charId Character ID.
   * @param {string} [which] A section name, or "all"; the pack's own choice (its `scan` sections) when omitted.
   * @returns {number} How many entries were added.
   */
  function scanSheet(charId, which) {
    const pack = packFor(charId);
    const deck = getDeck(charId, true);
    const before = deck.entries.length;
    for (const [section, def] of Object.entries(pack.sections)) {
      const wanted = which ? which === 'all' || which === section : def.scan;
      if (wanted) {
        for (const rowId of rowIds(charId, section)) {
          addRowEntry(charId, section, rowId);
        }
      }
    }
    // The pack's usual counters are for player characters.
    if (!which && !isNpc(charId, pack)) {
      for (const key of pack.scanResources || []) {
        const def = pack.resources[key];
        addResourceEntry(charId, {
          attr: key,
          label: def.label,
          min: def.min ?? 0,
          max: def.maxFromSheet ? null : (def.max ?? null),
        });
      }
    }
    return deck.entries.length - before;
  }

  /**
   * Lists the countable items of a character (ammunition and the like).
   *
   * @param {string} charId Character ID.
   * @returns {{rowId: string, name: string, attr: string, quantity: string}[]} Items.
   */
  function listItems(charId) {
    const items = packFor(charId).items;
    if (!items) {
      return [];
    }
    return rowIds(charId, items.section).map((rowId) => ({
      rowId,
      name: toText(rowField(charId, items.section, rowId, items.nameField)) || '?',
      attr: rowAttrName(items.section, rowId, items.quantityField),
      quantity: toText(rowField(charId, items.section, rowId, items.quantityField)),
    }));
  }

  /**
   * Returns the attribute that counts how many of a row's own item are left
   * (a bomb's quantity), when its section has one.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @returns {string} Attribute name, or an empty string.
   */
  function ownQuantityAttr(charId, entry) {
    const field = packFor(charId).sections[entry.section]?.quantityField;
    return field ? rowAttrName(entry.section, entry.rowId, field) : '';
  }

  /**
   * Returns a deck's entries under their headings, in the order the headings
   * first appear.
   *
   * @param {string} charId Character ID.
   * @returns {{group: string, entries: object[]}[]} Groups.
   */
  function groupedEntries(charId) {
    const groups = new Map();
    for (const entry of getDeck(charId)?.entries || []) {
      const key = entry.group || '';
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key).push(entry);
    }
    return [...groups].map(([group, entries]) => ({ group, entries }));
  }

  /**
   * Takes an entry off a deck and keeps it for Undo.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Deck entry.
   * @returns {{charId: string, entry: object}[]} Older removed entries that can no longer be undone.
   */
  function removeEntry(charId, entry) {
    const deck = getDeck(charId);
    const index = deck.entries.indexOf(entry);
    if (index < 0) {
      return [];
    }
    deck.entries.splice(index, 1);
    const recycle = getState().recycle;
    recycle.push({ charId, index, entry });
    const dropped = [];
    while (recycle.length > RECYCLE_LIMIT) {
      dropped.push(recycle.shift());
    }
    return dropped;
  }

  /**
   * Puts back the entry most recently removed from a character's deck.
   *
   * @param {string} charId Character ID.
   * @returns {object|null} The entry, or null when there is nothing to undo.
   */
  function undoRemove(charId) {
    const recycle = getState().recycle;
    const at = recycle.findLastIndex((r) => r.charId === charId);
    const deck = getDeck(charId);
    if (at < 0 || !deck) {
      return null;
    }
    const [{ index, entry }] = recycle.splice(at, 1);
    deck.entries.splice(Math.min(index, deck.entries.length), 0, entry);
    return entry;
  }

  /**
   * Gives every other row entry of the same section this entry's section
   * heading, way of rolling, target choice and ammunition (when that is another
   * item, not its own count).
   *
   * @param {string} charId Character ID.
   * @param {object} entry The entry to copy from.
   * @returns {number} How many entries were changed.
   */
  function applyToSection(charId, entry) {
    if (entry.kind !== ENTRY_KIND.ROW) {
      return 0;
    }
    const own = ownQuantityAttr(charId, entry);
    const others = getDeck(charId).entries.filter(
      (e) => e !== entry && e.kind === ENTRY_KIND.ROW && e.section === entry.section
    );
    for (const other of others) {
      other.group = entry.group;
      other.mode = entry.mode;
      other.target = entry.target;
      if (entry.ammoAttr && entry.ammoAttr === own) {
        other.ammoAttr = ownQuantityAttr(charId, other);
        other.ammoLabel = entryLabel(charId, other);
      } else {
        other.ammoAttr = entry.ammoAttr;
        other.ammoLabel = entry.ammoLabel;
      }
    }
    return others.length;
  }

  /**
   * Copies a deck's buttons to another character. Rows are matched by name,
   * so a button is only copied when the other sheet has a row called the same.
   *
   * @param {string} fromId Character the deck belongs to.
   * @param {string} toId Character to copy it to.
   * @returns {{copied: number, missing: string[]}} How many buttons were copied, and the names with no match.
   */
  function copyDeck(fromId, toId) {
    const source = getDeck(fromId);
    const missing = [];
    let copied = 0;
    if (!source || fromId === toId) {
      return { copied, missing };
    }
    getDeck(toId, true);
    const pack = packFor(toId);
    const same = (a, b) => toText(a).toLowerCase() === toText(b).toLowerCase();
    const itemAttr = (label) => listItems(toId).find((i) => same(i.name, label))?.attr || '';
    for (const entry of source.entries) {
      let made = null;
      if (entry.kind === ENTRY_KIND.ROW) {
        const name = entryRowName(fromId, entry);
        const rowId = rowIds(toId, entry.section).find((id) =>
          same(rowName(toId, pack, entry.section, id), name)
        );
        made = rowId ? addRowEntry(toId, entry.section, rowId) : null;
        if (made) {
          made.mode = entry.mode;
          made.target = entry.target;
          if (entry.ammoAttr && entry.ammoAttr === ownQuantityAttr(fromId, entry)) {
            made.ammoAttr = ownQuantityAttr(toId, made);
            made.ammoLabel = entryLabel(toId, made);
          } else if (entry.ammoAttr) {
            made.ammoAttr = itemAttr(entry.ammoLabel);
            made.ammoLabel = made.ammoAttr ? entry.ammoLabel : '';
          }
        }
      } else if (entry.kind === ENTRY_KIND.CHECK) {
        made = addCheckEntry(toId, entry.key);
      } else if (entry.kind === ENTRY_KIND.RESOURCE) {
        // A counted item is found by name; any other counter has the same attribute.
        const attr = parseRowAttr(entry.attr) ? itemAttr(entry.label) : entry.attr;
        made = attr
          ? addResourceEntry(toId, {
              attr,
              label: entry.label,
              min: entry.min,
              max: entry.max,
              group: entry.group,
            })
          : null;
      } else {
        made = addCommandEntry(toId, entry.label, entry.command, entry.group);
      }
      if (made) {
        made.group = entry.group;
        if (entry.label && entry.kind !== ENTRY_KIND.ROW) {
          made.label = entry.label;
        }
        copied += 1;
      } else {
        missing.push(entryLabel(fromId, entry));
      }
    }
    return { copied, missing };
  }

  /**
   * Returns the sheet's own name for a row entry, whatever the entry was renamed to.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @returns {string} Name.
   */
  function entryRowName(charId, entry) {
    return rowName(charId, packFor(charId), entry.section, entry.rowId) || entry.rowName;
  }

  // Row conversions, for people who want the sheet's own roll buttons to post
  // a changed card. A recipe from the pack writes text into a row's fields;
  // what was there before is kept so the row can be put back.

  /**
   * Lists the recipes that can be used on an entry's row.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @returns {{id: string, label: string}[]} Recipes.
   */
  function recipesFor(charId, entry) {
    return Object.entries(packFor(charId).recipes || {})
      .filter(([, recipe]) => (recipe.sections || []).includes(entry.section))
      .map(([id, recipe]) => ({ id, label: recipe.label || id }));
  }

  /**
   * Says whether a row has been converted and can be put back.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @returns {boolean} True when it has.
   */
  function isConverted(charId, entry) {
    return !!getState().converted[`${charId}|${entry.section}|${entry.rowId}`];
  }

  /**
   * Converts an entry's row with a recipe. A row already converted is left as
   * it is, so a recipe is never applied on top of itself.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @param {string} recipeId Recipe ID.
   * @returns {string[]|null} The fields written, or null when nothing was done.
   */
  function convertRow(charId, entry, recipeId) {
    const recipe = packFor(charId).recipes?.[recipeId];
    if (!recipe || !(recipe.sections || []).includes(entry.section) || isConverted(charId, entry)) {
      return null;
    }
    const character = getObj('character', charId);
    const before = {};
    for (const [field, text] of Object.entries(recipe.fields || {})) {
      const old = rowField(charId, entry.section, entry.rowId, field);
      before[field] = old ?? null;
      const value = text
        .replace(/<<old:([\w-]+)>>/g, (_, name) =>
          name === field ? (old ?? '') : (rowField(charId, entry.section, entry.rowId, name) ?? '')
        )
        .replaceAll('<<row>>', entry.rowId)
        .replaceAll('<<section>>', entry.section)
        .replaceAll('<<character>>', character?.get('name') || '');
      setAttr(charId, rowAttrName(entry.section, entry.rowId, field), value.trim());
    }
    getState().converted[`${charId}|${entry.section}|${entry.rowId}`] = {
      recipe: recipeId,
      before,
    };
    return Object.keys(before);
  }

  /**
   * Puts a converted row's fields back as they were.
   *
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @returns {boolean} True when the row was put back.
   */
  function revertRow(charId, entry) {
    const key = `${charId}|${entry.section}|${entry.rowId}`;
    const saved = getState().converted[key];
    if (!saved) {
      return false;
    }
    for (const [field, value] of Object.entries(saved.before)) {
      setAttr(charId, rowAttrName(entry.section, entry.rowId, field), value ?? '');
    }
    delete getState().converted[key];
    return true;
  }

  // Drawing a deck into its journal handout, and keeping the handout shared
  // with the players who control the character.

  const STYLE$1 = {
    outer: `background:${COLOR_CARD_BG_BOTTOM};color:${COLOR_TEXT};padding:12px 14px;border:1px solid ${COLOR_BORDER};border-radius:6px;font-family:Arial,sans-serif;line-height:1.5;`,
    header: `background:${COLOR_HEADER_BG};padding:10px;border-radius:4px;text-align:center;border-bottom:3px solid ${COLOR_ACCENT};margin-bottom:10px;`,
    h1: `color:${COLOR_HEADER_TEXT};margin:0;font-size:1.6em;letter-spacing:0.05em;`,
    subtitle: `color:${COLOR_MUTED};margin:4px 0 0 0;font-size:0.85em;`,
    section: `background:${COLOR_HEADER_BG};color:${COLOR_ACCENT};padding:4px 8px;font-variant:small-caps;font-weight:bold;letter-spacing:0.05em;border-left:3px solid ${COLOR_ACCENT};margin:12px 0 4px 0;`,
    table: 'width:100%;border-collapse:collapse;',
    name: `color:${COLOR_TEXT};padding:4px 6px;border-bottom:1px solid ${COLOR_BORDER};font-weight:bold;`,
    stale: `color:${COLOR_MUTED};padding:4px 6px;border-bottom:1px solid ${COLOR_BORDER};text-decoration:line-through;`,
    detail: `color:${COLOR_MUTED};font-size:0.85em;font-weight:normal;margin-left:6px;`,
    buttons: `padding:4px 6px;border-bottom:1px solid ${COLOR_BORDER};text-align:right;white-space:nowrap;`,
    value: `color:${COLOR_HEADER_TEXT};font-weight:bold;font-size:1.1em;margin:0 8px;`,
    btn: `background:${COLOR_BUTTON_BG};color:${COLOR_BUTTON_TEXT};padding:3px 10px;border-radius:3px;text-decoration:none;font-size:0.9em;display:inline-block;margin:1px 2px;font-weight:bold;`,
    btnDark: `background:${COLOR_BUTTON2_BG};color:${COLOR_TEXT};border:1px solid ${COLOR_BUTTON2_BORDER};padding:2px 8px;border-radius:3px;text-decoration:none;font-size:0.9em;display:inline-block;margin:1px 2px;`,
    empty: `color:${COLOR_MUTED};text-align:center;margin:14px 0;`,
    footer: `color:${COLOR_MUTED};font-size:0.85em;text-align:center;margin-top:14px;border-top:1px solid ${COLOR_BORDER};padding-top:8px;`,
  };

  const timers = new Map();

  /**
   * Returns the name of a character's deck handout.
   *
   * @param {object} character Roll20 character.
   * @returns {string} Handout name.
   */
  function deckTitle(character) {
    return getSettings().deckName.replace('{character}', character.get('name') || '?');
  }

  /**
   * Builds one button.
   *
   * @param {{label: string, command: string, primary: boolean}} button Button.
   * @returns {string} HTML anchor.
   */
  function deckButtonHtml(button) {
    return `<a href="${escapeHtml(button.command)}" style="${button.primary ? STYLE$1.btn : STYLE$1.btnDark}">${escapeHtml(button.label)}</a>`;
  }

  /**
   * Lists every button of a deck as "Section - Button description", for the
   * macro dialog.
   *
   * @param {string} charId Character ID.
   * @returns {{label: string, ref: string}[]} Options; ref is "<entry id>:<button id>".
   */
  function macroOptions(charId) {
    const options = [];
    for (const { group, entries } of groupedEntries(charId)) {
      for (const entry of entries) {
        const name = entryLabel(charId, entry);
        for (const button of entryButtons(charId, entry)) {
          const suffix = button.id === 'main' ? '' : ` (${button.label})`;
          options.push({
            label: `${group ? `${group} - ` : ''}${name}${suffix}`,
            ref: `${entry.id}:${button.id}`,
          });
        }
      }
    }
    return options;
  }

  /**
   * Builds the command behind the "Create an Action Deck Macro" button: a
   * drop-down of every button on the deck, then what to create.
   *
   * @param {string} charId Character ID.
   * @param {string} lang Locale code.
   * @returns {string} Chat command, or an empty string when the deck has no buttons.
   */
  function macroCommand(charId, lang) {
    const options = macroOptions(charId);
    if (options.length === 0) {
      return '';
    }
    const list = options.map((o) => `${escapeQueryLabel(o.label)},${o.ref}`).join('|');
    const kinds = [
      `${escapeQueryLabel(t('macro.kindMacro', lang))},macro`,
      `${escapeQueryLabel(t('macro.kindAction', lang))},action`,
    ].join('|');
    return `${COMMAND} macro ${charId} ?{${t('macro.promptButton', lang)}|${list}} ?{${t('macro.promptKind', lang)}|${kinds}}`;
  }

  /**
   * Builds the HTML of a deck.
   *
   * @param {string} charId Character ID.
   * @param {string} lang Locale code.
   * @returns {string} HTML string.
   */
  function buildDeckHtml(charId, lang) {
    const character = getObj('character', charId);
    const name = character?.get('name') || '?';
    const sections = groupedEntries(charId).map(({ group, entries }) => {
      const rows = entries.map((entry) => {
        const label = escapeHtml(entryLabel(charId, entry));
        if (isStale(charId, entry)) {
          return `<tr><td style="${STYLE$1.stale}">${label}</td><td style="${STYLE$1.buttons}"><span style="${STYLE$1.detail}">${escapeHtml(t('deck.stale', lang))}</span></td></tr>`;
        }
        const buttons = entryButtons(charId, entry);
        if (entry.kind === ENTRY_KIND.RESOURCE) {
          const { value, max } = resourceValue(charId, entry);
          const shown = max === null ? `${value}` : `${value} / ${max}`;
          return `<tr><td style="${STYLE$1.name}">${label}</td><td style="${STYLE$1.buttons}">${deckButtonHtml(buttons[0])}<span style="${STYLE$1.value}">${shown}</span>${deckButtonHtml(buttons[1])}</td></tr>`;
        }
        if (entry.kind === ENTRY_KIND.COMMAND) {
          return `<tr><td style="${STYLE$1.name}" colspan="2">${buttons.map(deckButtonHtml).join('')}</td></tr>`;
        }
        const ammo = entry.ammoAttr
          ? `<span style="${STYLE$1.detail}">${escapeHtml(entry.ammoLabel)} ${escapeHtml(toText(getAttr(charId, entry.ammoAttr)) || '0')}</span>`
          : '';
        return `<tr><td style="${STYLE$1.name}">${label}${ammo}</td><td style="${STYLE$1.buttons}">${buttons.map(deckButtonHtml).join('')}</td></tr>`;
      });
      return { title: group || t('deck.ungrouped', lang), rows };
    });
    const macro = macroCommand(charId, lang);
    const footer = macro
      ? `<div><a href="${escapeHtml(macro)}" style="${STYLE$1.btnDark}">${escapeHtml(t('buttons.createMacro', lang))}</a></div>`
      : '';
    return deckFrame(
      name,
      sections,
      footer,
      lang,
      escapeHtml(t('deck.empty', lang, { command: COMMAND }))
    );
  }

  /**
   * Builds the outside of a deck handout: its title, its sections and its foot.
   *
   * @param {string} name Title (a character or a shared deck).
   * @param {{title: string, rows: string[]}[]} sections Sections with their table rows (trusted HTML).
   * @param {string} footerHtml Trusted HTML shown above the foot line.
   * @param {string} lang Locale code.
   * @param {string} emptyHtml Trusted HTML shown when there are no sections.
   * @returns {string} HTML string.
   */
  function deckFrame(name, sections, footerHtml, lang, emptyHtml) {
    const body =
      sections.length > 0
        ? sections
            .map(
              (s) =>
                `<div style="${STYLE$1.section}">${escapeHtml(s.title)}</div><table style="${STYLE$1.table}">${s.rows.join('')}</table>`
            )
            .join('')
        : `<p style="${STYLE$1.empty}">${emptyHtml}</p>`;
    return `<div style="${STYLE$1.outer}${getDirectionStyle(lang)}">
    <div style="${STYLE$1.header}">
      <h1 style="${STYLE$1.h1}">✦ ${escapeHtml(name)} ✦</h1>
      <p style="${STYLE$1.subtitle}">${SCRIPT_NAME} • v${SCRIPT_VERSION}</p>
    </div>
    ${body}
    <div style="${STYLE$1.footer}">
      ${footerHtml}
      <div>${escapeHtml(t('deck.footer', lang, { command: COMMAND }))}</div>
    </div>
  </div>`;
  }

  /**
   * Draws a deck into its handout now, creating the handout when needed, and
   * shares it with the character's controlling players.
   *
   * @param {string} charId Character ID.
   * @returns {object|null} The handout, or null when there is no deck or character.
   */
  function drawDeck(charId) {
    const deck = getDeck(charId);
    const character = getObj('character', charId);
    if (!deck || !character) {
      return null;
    }
    const title = deckTitle(character);
    let handout = deck.handoutId ? getObj('handout', deck.handoutId) : null;
    if (!handout) {
      handout =
        findObjs({ _type: 'handout', name: title })[0] || createObj('handout', { name: title });
    }
    if (!handout) {
      return null;
    }
    deck.handoutId = handout.id;
    ensureIcon(handout, HANDOUT_ICON, HANDOUT_ICON_PATH);
    if (handout.get('name') !== title) {
      handout.set('name', title);
    }
    const settings = getSettings();
    const owners = controllers(character);
    let viewers = owners;
    if (settings.deckSharing === 'all') {
      viewers = ['all'];
    } else if (settings.deckSharing === 'journal') {
      const journal = toText(character.get('inplayerjournals')).split(',').filter(Boolean);
      viewers = journal.includes('all') ? ['all'] : [...new Set([...owners, ...journal])];
    }
    handout.set({
      inplayerjournals: viewers.join(','),
      controlledby: settings.handoutEdit === 'controllers' ? owners.join(',') : '',
    });
    handout.set('notes', buildDeckHtml(charId, getLang()));
    return handout;
  }

  /**
   * Lists the decks that are not in the journal folder the GM keeps decks in.
   * Roll20 lets a Mod read the journal folders but not change them.
   *
   * @returns {{folder: string, exists: boolean, outside: string[]}|null} The folder, whether it exists, and the names of decks outside it; null when no folder is set.
   */
  function folderReport() {
    const folder = toText(getSettings().deckFolder);
    if (!folder) {
      return null;
    }
    let tree = [];
    try {
      tree = JSON.parse(Campaign().get('_journalfolder') || '[]');
    } catch (e) {
      tree = [];
    }
    const inside = new Set();
    let exists = false;
    const walk = (items, within) => {
      for (const item of Array.isArray(items) ? items : []) {
        if (typeof item === 'string') {
          if (within) {
            inside.add(item);
          }
        } else if (item) {
          const match = toText(item.n).toLowerCase() === folder.toLowerCase();
          exists = exists || match;
          walk(item.i, within || match);
        }
      }
    };
    walk(tree, false);
    const outside = Object.entries(getState().decks)
      .filter(([, deck]) => deck.handoutId && getObj('handout', deck.handoutId))
      .filter(([, deck]) => !inside.has(deck.handoutId))
      .map(([charId]) => getObj('character', charId)?.get('name') || '?');
    return { folder, exists, outside };
  }

  /**
   * Draws a deck shortly, so a burst of sheet changes causes one redraw.
   *
   * @param {string} charId Character ID.
   * @returns {void}
   */
  function scheduleDraw(charId) {
    if (timers.has(charId)) {
      return;
    }
    timers.set(
      charId,
      setTimeout(() => {
        timers.delete(charId);
        try {
          drawDeck(charId);
        } catch (e) {
          log(`ActionDeck: could not draw the deck of ${charId}: ${e?.stack || e}`);
        }
      }, REDRAW_DELAY_MS)
    );
  }

  /**
   * Removes a deck's handout.
   *
   * @param {string} charId Character ID.
   * @returns {void}
   */
  function removeDeckHandout(charId) {
    const id = getDeck(charId)?.handoutId;
    const handout = id ? getObj('handout', id) : null;
    if (handout) {
      handout.remove();
    }
  }

  // Chat menus: the main menu, the deck wizard and the settings card.

  // Every sub-command, with the key of its help text.
  const COMMAND_LIST = [
    ['', 'menu'],
    ['help', 'help'],
    ['settings', 'settings'],
    ['create', 'create'],
    ['deck <character>', 'deck'],
    ['show <character>', 'show'],
    ['scan <character>', 'scan'],
    ['add <character>', 'add'],
    ['rebuild', 'rebuild'],
    ['use <character> <entry>', 'use'],
    ['adjust <character> <entry> <+1|-1|=n>', 'adjust'],
    ['macro <character> <entry:button> <macro|action>', 'macro'],
    ['macros', 'macros'],
    ['undo <character>', 'undo'],
    ['convert <character> <entry> <recipe>', 'convert'],
    ['revert <character> <entry>', 'revert'],
    ['pack list|export|load|remove <id>', 'pack'],
    ['copy <character> --to <character>', 'copy'],
    ['shared', 'shared'],
    ['templates [character]', 'templates'],
    ['template create --master <master> --to <character>', 'templateCreate'],
    ['template master --master <master>', 'templateMaster'],
    ['template rows', 'templateRows'],
    ['template reapply --master <master>', 'templateReapply'],
    ['template reapply --all --preview', 'templatePreview'],
    ['template reapply --row <row> --force', 'templateForce'],
    ['template adopt --row <row> --as <name> --link <sections>', 'templateAdopt'],
    ['template delete --row <row> --confirm yes', 'templateDelete'],
    ['template character <character>', 'templateCharacter'],
  ];

  /**
   * Says whether a player may change a character's deck.
   *
   * @param {string} playerId Player ID.
   * @param {object} character Roll20 character.
   * @returns {boolean} True when they may.
   */
  function canEdit(playerId, character) {
    return (
      playerIsGM(playerId) ||
      (getSettings().wizardAccess === 'players' && controls(playerId, character))
    );
  }

  /**
   * Builds a link that opens a handout.
   *
   * @param {string} handoutId Handout ID.
   * @param {string} label Link text.
   * @returns {string} HTML anchor.
   */
  function handoutLink(handoutId, label) {
    return buildButton(label, `${HANDOUT_URL}${handoutId}`);
  }

  /**
   * Shows the main menu: decks for the selected tokens, every deck, settings.
   *
   * @param {object} msg Chat message.
   * @returns {void}
   */
  function showMenu(msg) {
    const lang = getLang();
    const tr = (key, vars) => t(key, lang, vars);
    const parts = [];
    const selected = selectedCharacters(msg).filter((c) => controls(msg.playerid, c));
    if (selected.length > 0) {
      parts.push(buildSectionLabel(tr('menu.selected')));
      for (const character of selected) {
        const deck = getDeck(character.id);
        const name = character.get('name');
        const action = deck
          ? buildButton(tr('buttons.manage'), `${COMMAND} deck ${character.id}`)
          : canEdit(msg.playerid, character)
            ? buildButton(tr('buttons.createDeck'), `${COMMAND} create ${character.id}`)
            : '';
        parts.push(buildRow(name, action));
      }
      parts.push(buildDivider());
    }
    const decks = Object.keys(getState().decks)
      .map((id) => getObj('character', id))
      .filter((c) => c && controls(msg.playerid, c))
      // Decks of the selected tokens are already listed above.
      .filter((c) => !selected.some((s) => s.id === c.id))
      .sort((a, b) => String(a.get('name')).localeCompare(String(b.get('name'))));
    parts.push(buildSectionLabel(tr('menu.decks')));
    if (decks.length === 0 && selected.length === 0) {
      parts.push(`<div>${tr('menu.noDecks')}</div>`);
    }
    for (const character of decks) {
      parts.push(
        buildRow(
          character.get('name'),
          buildSecondaryButton(tr('buttons.manage'), `${COMMAND} deck ${character.id}`)
        )
      );
    }
    parts.push(buildDivider());
    const tools = [buildSecondaryButton(tr('buttons.help'), `${COMMAND} help`)];
    if (playerIsGM(msg.playerid)) {
      tools.unshift(
        buildSecondaryButton(tr('buttons.settings'), `${COMMAND} settings`),
        buildSecondaryButton(tr('buttons.rebuildAll'), `${COMMAND} rebuild all`),
        buildSecondaryButton(tr('buttons.macros'), `${COMMAND} macros`),
        buildSecondaryButton(tr('buttons.packs'), `${COMMAND} pack list`),
        buildSecondaryButton(tr('buttons.shared'), `${COMMAND} shared`),
        buildSecondaryButton(tr('buttons.templates'), `${COMMAND} templates`)
      );
    }
    parts.push(buildButtonGrid(tools));
    const folder = playerIsGM(msg.playerid) ? folderReport() : null;
    if (folder && folder.outside.length > 0) {
      parts.push(buildDivider());
      parts.push(
        `<div style="font-size:0.9em">${tr(
          folder.exists ? 'menu.folderOutside' : 'menu.folderMissing',
          {
            folder: escapeForChat(folder.folder),
            decks: escapeForChat(folder.outside.join(', ')),
          }
        )}</div>`
      );
    }
    whisper(msg.playerid, `${SCRIPT_NAME} v${SCRIPT_VERSION}`, parts);
  }

  /**
   * Shows the menu for one deck: open it, and for those who may edit, every
   * entry with its Edit button.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @returns {void}
   */
  function showDeckMenu(msg, character) {
    const lang = getLang();
    const tr = (key, vars) => t(key, lang, vars);
    const deck = getDeck(character.id);
    const id = character.id;
    const parts = [];
    const top = [];
    if (deck?.handoutId) {
      top.push(handoutLink(deck.handoutId, tr('buttons.open')));
    }
    top.push(buildSecondaryButton(tr('buttons.showInChat'), `${COMMAND} show ${id}`));
    parts.push(buildButtonGrid(top));
    if (canEdit(msg.playerid, character)) {
      parts.push(
        buildButtonGrid([
          buildButton(tr('buttons.add'), `${COMMAND} add ${id}`),
          buildSecondaryButton(tr('buttons.scan'), `${COMMAND} scan ${id}`),
          buildSecondaryButton(tr('buttons.rebuild'), `${COMMAND} rebuild ${id}`),
          buildSecondaryButton(
            tr('buttons.deleteDeck'),
            `${COMMAND} delete ${id} ?{${tr('prompts.deleteDeck')}|${tr('prompts.no')},no|${tr('prompts.yes')},yes}`
          ),
          buildSecondaryButton(
            tr('buttons.copyDeck'),
            `${COMMAND} copy ${id} --to ?{${tr('prompts.copyTo')}}`
          ),
          // Row templates write to the sheet, so they are the GM's.
          playerIsGM(msg.playerid)
            ? buildSecondaryButton(tr('buttons.newRow'), `${COMMAND} templates ${id}`)
            : '',
          getState().recycle.some((r) => r.charId === id)
            ? buildSecondaryButton(tr('buttons.undo'), `${COMMAND} undo ${id}`)
            : '',
        ])
      );
      for (const { group, entries } of groupedEntries(id)) {
        parts.push(buildSectionLabel(group || tr('deck.ungrouped')));
        for (const entry of entries) {
          const label = truncate(entryLabel(id, entry), 34);
          parts.push(
            buildRow(
              isStale(id, entry) ? `${label} ✗` : label,
              buildSecondaryButton(tr('buttons.edit'), `${COMMAND} entry ${id} ${entry.id}`)
            )
          );
        }
      }
    }
    whisper(msg.playerid, tr('titles.deck', { character: character.get('name') }), parts);
  }

  /**
   * Shows a deck's buttons in chat, for people who prefer chat to the handout.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @returns {void}
   */
  function showDeckInChat(msg, character) {
    const lang = getLang();
    const id = character.id;
    const parts = [];
    for (const { group, entries } of groupedEntries(id)) {
      parts.push(buildSectionLabel(group || t('deck.ungrouped', lang)));
      for (const entry of entries) {
        const made = entryButtons(id, entry).map((b) =>
          (b.primary ? buildButton : buildSecondaryButton)(b.label, b.command)
        );
        if (entry.kind === ENTRY_KIND.RESOURCE && made.length === 2 && !isStale(id, entry)) {
          // As in the deck handout, the count sits between the two buttons.
          const { value, max } = resourceValue(id, entry);
          const shown = max === null ? `${value}` : `${value} / ${max}`;
          made.splice(1, 0, `<span style="font-weight:bold;margin:0 6px">${shown}</span>`);
        }
        const buttons = made.join('');
        parts.push(buildRow(truncate(entryLabel(id, entry), 30), buttons, true));
      }
    }
    if (parts.length === 0) {
      parts.push(`<div>${t('deck.empty', lang, { command: COMMAND })}</div>`);
    }
    whisper(msg.playerid, character.get('name'), parts);
  }

  /**
   * Shows what can be added to a deck.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @returns {void}
   */
  function showAddMenu(msg, character) {
    const lang = getLang();
    const tr = (key, vars) => t(key, lang, vars);
    const id = character.id;
    const pack = packFor(id);
    const parts = [buildSectionLabel(tr('wizard.fromSheet', { pack: pack.name }))];
    const sections = Object.entries(pack.sections).map(([key, def]) =>
      buildButton(def.label, `${COMMAND} add ${id} rows ${key}`)
    );
    parts.push(buildButtonGrid(sections) || `<div>${tr('wizard.noSections')}</div>`);
    const groups = [...new Set(Object.values(pack.checks || {}).map((c) => c.group || 'Checks'))];
    if (groups.length > 0) {
      parts.push(buildSectionLabel(tr('wizard.checks')));
      parts.push(
        buildButtonGrid(
          groups.map((g) => buildButton(g, `${COMMAND} add ${id} checks ${g.replaceAll(' ', '_')}`))
        )
      );
    }
    parts.push(buildSectionLabel(tr('wizard.counters')));
    const counters = Object.entries(pack.resources).map(([key, def]) =>
      buildSecondaryButton(def.label, `${COMMAND} add ${id} resource ${key}`)
    );
    if (pack.items) {
      counters.push(buildSecondaryButton(tr('buttons.itemCounter'), `${COMMAND} add ${id} items`));
    }
    counters.push(
      buildSecondaryButton(
        tr('buttons.otherAttribute'),
        `${COMMAND} add ${id} attr --attr ?{${tr('prompts.attrName')}} --label ?{${tr('prompts.label')}}`
      )
    );
    parts.push(buildButtonGrid(counters));
    parts.push(buildSectionLabel(tr('wizard.commands')));
    parts.push(
      `<div>${buildSecondaryButton(
        tr('buttons.commandButton'),
        `${COMMAND} add ${id} command --label ?{${tr('prompts.label')}} --cmd ?{${tr('prompts.command')}}`
      )}</div>`
    );
    if (playerIsGM(msg.playerid)) {
      parts.push(buildSectionLabel(tr('wizard.templates')));
      parts.push(
        `<div>${buildSecondaryButton(tr('buttons.newRow'), `${COMMAND} templates ${id}`)}</div>`
      );
    }
    parts.push(buildDivider());
    parts.push(buildSecondaryButton(tr('buttons.back'), `${COMMAND} deck ${id}`));
    whisper(msg.playerid, tr('titles.add', { character: character.get('name') }), parts);
  }

  /**
   * Shows the rows of a sheet section, each with an Add button.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @param {string} section Section name.
   * @returns {void}
   */
  function showRows$1(msg, character, section) {
    const lang = getLang();
    const id = character.id;
    const pack = packFor(id);
    const def = pack.sections[section];
    const deck = getDeck(id);
    const parts = [];
    for (const rowId of def ? rowIds(id, section) : []) {
      const name = truncate(rowName(id, pack, section, rowId) || '?', 34);
      const have = deck?.entries.some(
        (e) => e.kind === ENTRY_KIND.ROW && e.section === section && e.rowId === rowId
      );
      parts.push(
        buildRow(
          name,
          have
            ? `<span>✓</span>`
            : buildButton(
                t('buttons.addThis', lang),
                `${COMMAND} add ${id} row ${section} ${rowId}`
              )
        )
      );
    }
    const rows = parts.length;
    if (rows === 0) {
      parts.push(`<div>${t('wizard.noRows', lang)}</div>`);
    }
    parts.push(buildDivider());
    parts.push(
      buildButtonGrid([
        rows > 1
          ? buildSecondaryButton(t('buttons.addAll', lang), `${COMMAND} scan ${id} ${section}`)
          : '',
        buildSecondaryButton(t('buttons.back', lang), `${COMMAND} add ${id}`),
      ])
    );
    whisper(msg.playerid, def?.label || section, parts);
  }

  /**
   * Shows one group of the pack's checks (skills, saves), each with an Add button.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @param {string} group Group name, with "_" for spaces.
   * @returns {void}
   */
  function showChecks(msg, character, group) {
    const lang = getLang();
    const id = character.id;
    const wanted = String(group || '').replaceAll('_', ' ');
    const deck = getDeck(id);
    const parts = [];
    for (const [key, check] of Object.entries(packFor(id).checks || {})) {
      if ((check.group || 'Checks') !== wanted) {
        continue;
      }
      const have = deck?.entries.some((e) => e.kind === ENTRY_KIND.CHECK && e.key === key);
      parts.push(
        buildRow(
          check.label || key,
          have
            ? `<span>✓</span>`
            : buildButton(t('buttons.addThis', lang), `${COMMAND} add ${id} check ${key}`)
        )
      );
    }
    parts.push(buildDivider());
    parts.push(buildSecondaryButton(t('buttons.back', lang), `${COMMAND} add ${id}`));
    whisper(msg.playerid, wanted, parts);
  }

  /**
   * Shows the character's countable items, to add a counter or pick ammunition.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @param {string} [entryId] Entry choosing its ammunition; a counter is added when omitted.
   * @returns {void}
   */
  function showItems(msg, character, entryId) {
    const lang = getLang();
    const id = character.id;
    const parts = [];
    const entry = entryId ? getDeck(id)?.entries.find((e) => e.id === entryId) : null;
    if (entry && ownQuantityAttr(id, entry)) {
      parts.push(
        buildRow(
          t('wizard.ownCount', lang),
          buildButton(t('buttons.useThis', lang), `${COMMAND} ammo ${id} ${entryId} own`)
        )
      );
    }
    for (const item of listItems(id)) {
      const command = entryId
        ? `${COMMAND} ammo ${id} ${entryId} ${item.rowId}`
        : `${COMMAND} add ${id} item ${item.rowId}`;
      parts.push(
        buildRow(
          `${truncate(item.name, 28)} (${item.quantity || '0'})`,
          buildButton(t(entryId ? 'buttons.useThis' : 'buttons.addThis', lang), command)
        )
      );
    }
    if (parts.length === 0) {
      parts.push(`<div>${t('wizard.noItems', lang)}</div>`);
    }
    if (entryId) {
      parts.push(
        buildSecondaryButton(t('buttons.noAmmo', lang), `${COMMAND} ammo ${id} ${entryId} none`)
      );
    }
    whisper(msg.playerid, t(entryId ? 'titles.ammo' : 'titles.items', lang), parts);
  }

  /**
   * Shows the edit card for one entry.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @param {object} entry Deck entry.
   * @returns {void}
   */
  function showEntry(msg, character, entry) {
    const lang = getLang();
    const tr = (key, vars) => t(key, lang, vars);
    const id = character.id;
    const ref = `${id} ${entry.id}`;
    const parts = [];
    parts.push(buildRow(tr('entry.kind'), tr(`entry.kinds.${entry.kind}`)));
    parts.push(buildRow(tr('entry.group'), escapeForChat(entry.group || '-')));
    if (entry.kind === ENTRY_KIND.ROW || entry.kind === ENTRY_KIND.CHECK) {
      const sheet = entry.mode === ENTRY_MODE.SHEET;
      parts.push(
        buildRow(
          tr('entry.mode'),
          buildSecondaryButton(
            tr(sheet ? 'entry.modeSheet' : 'entry.modeCard'),
            `${COMMAND} mode ${ref} ${sheet ? 'card' : 'sheet'}`
          )
        )
      );
      const section = packFor(id).sections[entry.section];
      if (section?.ammo || section?.quantityField) {
        parts.push(
          buildRow(
            tr('entry.ammo'),
            buildSecondaryButton(
              entry.ammoAttr ? entry.ammoLabel : tr('entry.ammoNone'),
              `${COMMAND} ammo ${ref}`
            )
          )
        );
      }
      if (entry.kind === ENTRY_KIND.ROW && section?.targets && packFor(id).outcome) {
        parts.push(
          buildRow(
            tr('entry.target'),
            buildSecondaryButton(
              tr(entry.target ? 'entry.targetOn' : 'entry.targetOff'),
              `${COMMAND} target ${ref} ${entry.target ? 'off' : 'on'}`
            )
          )
        );
      }
      if (entry.kind === ENTRY_KIND.ROW) {
        parts.push(
          buildRow(
            tr('entry.likeSection'),
            buildSecondaryButton(tr('buttons.likeSection'), `${COMMAND} likesection ${ref}`)
          )
        );
      }
      if (entry.kind === ENTRY_KIND.ROW && playerIsGM(msg.playerid)) {
        if (isConverted(id, entry)) {
          parts.push(
            buildRow(
              tr('entry.converted'),
              buildSecondaryButton(tr('buttons.revert'), `${COMMAND} revert ${ref}`)
            )
          );
        } else {
          for (const recipe of recipesFor(id, entry)) {
            parts.push(
              buildRow(
                recipe.label,
                buildSecondaryButton(
                  tr('buttons.convert'),
                  `${COMMAND} convert ${ref} ${recipe.id}`
                )
              )
            );
          }
        }
      }
    }
    parts.push(buildDivider());
    parts.push(
      buildButtonGrid([
        buildSecondaryButton(
          tr('buttons.rename'),
          `${COMMAND} rename ${ref} --label ?{${tr('prompts.label')}}`
        ),
        buildSecondaryButton(
          tr('buttons.regroup'),
          `${COMMAND} group ${ref} --label ?{${tr('prompts.group')}|${entry.group}}`
        ),
        buildSecondaryButton('▲', `${COMMAND} move ${ref} up`),
        buildSecondaryButton('▼', `${COMMAND} move ${ref} down`),
        buildSecondaryButton(tr('buttons.remove'), `${COMMAND} remove ${ref}`),
        buildSecondaryButton(tr('buttons.back'), `${COMMAND} deck ${id}`),
      ])
    );
    whisper(msg.playerid, entryLabel(id, entry), parts);
  }

  /**
   * Shows the settings card (GM).
   *
   * @param {string} playerId Player ID.
   * @returns {void}
   */
  function showSettings(playerId) {
    const lang = getLang();
    const settings = getSettings();
    const parts = [];
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      const label = t(`settings.${key}.label`, lang);
      let control;
      if (key === 'language') {
        const options = LOCALE_DEFINITIONS.map(
          (l) => `${(l.nativeName || l.name).replace(/[|,{}]/g, ' ')},${l.code}`
        ).join('|');
        const current = LOCALE_DEFINITIONS.find((l) => l.code === settings.language);
        control = buildSecondaryButton(
          current?.nativeName || current?.name || settings.language,
          `${COMMAND} set language ?{${label}|${options}}`
        );
      } else if (key === 'pack') {
        const packs = allPacks();
        const options = [
          `${t('settings.pack.auto', lang)},auto`,
          ...Object.values(packs).map((p) => `${p.name.replace(/[|,{}]/g, ' ')},${p.id}`),
        ].join('|');
        control = buildSecondaryButton(
          packs[settings.pack]?.name || t('settings.pack.auto', lang),
          `${COMMAND} set pack ?{${label}|${options}}`
        );
      } else if (SETTING_CHOICES[key]) {
        const options = SETTING_CHOICES[key]
          .map((c) => `${t(`settings.${key}.options.${c}`, lang)},${c}`)
          .join('|');
        control = buildSecondaryButton(
          t(`settings.${key}.options.${settings[key]}`, lang),
          `${COMMAND} set ${key} ?{${label}|${options}}`
        );
      } else {
        control = buildSecondaryButton(
          truncate(settings[key], 24),
          `${COMMAND} set ${key} ?{${label}|${settings[key]}}`
        );
      }
      parts.push(buildRow(label, control));
    }
    whisper(playerId, t('titles.settings', lang), parts);
  }

  /**
   * Shows where the help is.
   *
   * @param {string} playerId Player ID.
   * @returns {void}
   */
  function showHelp(playerId) {
    const lang = getLang();
    const handout = findObjs({ _type: 'handout', name: HANDOUT_HELP_NAME })[0];
    const rows = COMMAND_LIST.map(([cmd, key]) =>
      buildRow(`${COMMAND} ${cmd}`.trim(), t(`help.${key}`, lang))
    );
    if (handout) {
      rows.unshift(`<div>${handoutLink(handout.id, HANDOUT_HELP_NAME)}</div>`, buildDivider());
    }
    whisper(playerId, t('titles.help', lang), rows);
  }

  /**
   * Shows the macros ActionDeck has made, with Remove buttons (GM).
   *
   * @param {string} playerId Player ID.
   * @returns {void}
   */
  function showMacros(playerId) {
    const lang = getLang();
    const rows = getState().macros.map((m) => {
      const owner =
        m.kind === 'action'
          ? getObj('character', m.charId)?.get('name')
          : getObj('player', m.playerId)?.get('displayname');
      return buildRow(
        `${m.name} (${owner || '?'})`,
        buildSecondaryButton(t('buttons.remove', lang), `${COMMAND} macro remove ${m.id}`)
      );
    });
    whisper(
      playerId,
      t('titles.macros', lang),
      rows.length > 0 ? rows : `<div>${t('macro.none', lang)}</div>`
    );
  }

  /**
   * Shows the packs, with buttons to write one to a handout for editing and
   * to load it back (GM).
   *
   * @param {string} playerId Player ID.
   * @returns {void}
   */
  function showPacks(playerId) {
    const lang = getLang();
    const loaded = getState().packs;
    const parts = [`<div>${t('packs.intro', lang)}</div>`, buildDivider()];
    for (const pack of Object.values(allPacks())) {
      const tag = loaded[pack.id]
        ? ` (${t(BUILT_IN_PACKS[pack.id] ? 'packs.replaced' : 'packs.loaded', lang)})`
        : '';
      const buttons = [
        buildSecondaryButton(t('buttons.packExport', lang), `${COMMAND} pack export ${pack.id}`),
        buildSecondaryButton(t('buttons.packLoad', lang), `${COMMAND} pack load ${pack.id}`),
      ];
      if (loaded[pack.id]) {
        buttons.push(
          buildSecondaryButton(t('buttons.remove', lang), `${COMMAND} pack remove ${pack.id}`)
        );
      }
      parts.push(`<div><strong>${escapeForChat(pack.name)}</strong>${tag}</div>`);
      parts.push(buildButtonGrid(buttons, buttons.length));
    }
    parts.push(buildDivider());
    parts.push(
      buildSecondaryButton(
        t('buttons.packLoadNew', lang),
        `${COMMAND} pack load ?{${t('prompts.packId', lang)}}`
      )
    );
    whisper(playerId, t('titles.packs', lang), parts);
  }

  // The Help handout, rebuilt on every start and when the language changes so
  // it always matches the installed version.

  const STYLE = {
    outer: `background:${COLOR_CARD_BG_BOTTOM};color:${COLOR_TEXT};padding:14px 18px;border:1px solid ${COLOR_BORDER};border-radius:6px;font-family:Arial,sans-serif;line-height:1.5;`,
    header: `background:${COLOR_HEADER_BG};padding:12px;border-radius:4px;text-align:center;border-bottom:3px solid ${COLOR_ACCENT};margin-bottom:12px;`,
    h1: `color:${COLOR_HEADER_TEXT};margin:0;font-size:1.8em;letter-spacing:0.05em;`,
    subtitle: `color:${COLOR_MUTED};margin:4px 0 0 0;font-size:0.9em;`,
    h2: `color:${COLOR_ACCENT};border-bottom:1px solid ${COLOR_BORDER};padding-bottom:3px;margin:18px 0 8px 0;font-size:1.25em;`,
    p: `color:${COLOR_TEXT};margin:6px 0;`,
    li: `color:${COLOR_TEXT};margin:3px 0;`,
    table: 'width:100%;border-collapse:collapse;margin:6px 0;font-size:0.92em;',
    th: `background:${COLOR_HEADER_BG};color:${COLOR_HEADER_TEXT};padding:5px 8px;text-align:left;border:1px solid ${COLOR_BORDER};`,
    td: `padding:5px 8px;border:1px solid ${COLOR_BORDER};vertical-align:top;color:${COLOR_TEXT};`,
    code: 'font-family:monospace;color:#d9c2ff;',
    link: `color:${COLOR_ACCENT};`,
    footer: `color:${COLOR_MUTED};font-size:0.85em;text-align:center;margin-top:16px;border-top:1px solid ${COLOR_BORDER};padding-top:8px;`,
  };

  /**
   * Builds a table.
   *
   * @param {string[]} headings Column headings (escaped here).
   * @param {string[][]} rows Row cells (trusted HTML).
   * @returns {string} HTML string.
   */
  function table(headings, rows) {
    const head = headings.map((h) => `<th style="${STYLE.th}">${escapeHtml(h)}</th>`).join('');
    const body = rows
      .map((cells) => `<tr>${cells.map((c) => `<td style="${STYLE.td}">${c}</td>`).join('')}</tr>`)
      .join('');
    return `<table style="${STYLE.table}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  }

  /**
   * Builds a list from a translated array.
   *
   * @param {*} items Translated value (an array of strings).
   * @param {boolean} [ordered=false] Use a numbered list.
   * @returns {string} HTML string.
   */
  function list(items, ordered = false) {
    const tag = ordered ? 'ol' : 'ul';
    const lis = (Array.isArray(items) ? items : [])
      .map((item) => `<li style="${STYLE.li}">${escapeHtml(item)}</li>`)
      .join('');
    return `<${tag}>${lis}</${tag}>`;
  }

  /**
   * Builds the Help handout HTML.
   *
   * @param {string} locale Locale code.
   * @returns {string} HTML string.
   */
  function buildHelpHtml(locale) {
    const lang = getLocale(locale);
    const h = (key, vars) => escapeHtml(t(`handout.${key}`, lang, vars));
    const raw = (key) => tRaw(`handout.${key}`, lang);
    const code = (text) => `<span style="${STYLE.code}">${escapeHtml(text)}</span>`;
    const p = (key) => `<p style="${STYLE.p}">${h(key)}</p>`;
    const section = (key, body) => `<h2 style="${STYLE.h2}">${h(`${key}.heading`)}</h2>${body}`;
    const commands = COMMAND_LIST.map(([cmd, key]) => [
      code(`${COMMAND} ${cmd}`.trim()),
      escapeHtml(t(`help.${key}`, lang)),
    ]);
    const settings = Object.keys(DEFAULT_SETTINGS).map((key) => [
      code(key),
      escapeHtml(t(`settings.${key}.help`, lang)),
    ]);
    const locales = LOCALE_DEFINITIONS.map((locale) => [
      escapeHtml(locale.name),
      escapeHtml(locale.nativeName || locale.name),
      `${buildLocaleFlag(locale)}${code(locale.code)}`,
    ]);
    const { maintainer } = AUTHOR_LINKS;

    return `<div style="${STYLE.outer}${getDirectionStyle(lang)}">
    <div style="${STYLE.header}">
      <h1 style="${STYLE.h1}">✦ ${SCRIPT_NAME} ✦</h1>
      <p style="${STYLE.subtitle}">${h('versionLabel')} ${SCRIPT_VERSION} • ${h('subtitle')}</p>
    </div>
    ${section('overview', p('overview.body'))}
    ${section('quickStart', list(raw('quickStart.steps'), true))}
    ${section('buttons', list(raw('buttons.points')))}
    ${section('macros', list(raw('macros.points')))}
    ${section('sharing', list(raw('sharing.points')))}
    ${section('packs', list(raw('packs.points')))}
    ${section('convert', list(raw('convert.points')))}
    ${section(
      'templates',
      `${list(raw('templates.points'))}${table(
        [t('handout.templates.colPlaceholder', lang), t('handout.templates.colMeaning', lang)],
        raw('templates.placeholders').map(([text, meaning]) => [code(text), escapeHtml(meaning)])
      )}`
    )}
    ${section('commands', `${p('commands.intro')}${table([t('handout.commands.colCommand', lang), t('handout.commands.colDesc', lang)], commands)}`)}
    ${section('settings', `${p('settings.intro')}${table([t('handout.settings.colKey', lang), t('handout.settings.colDesc', lang)], settings)}`)}
    ${section('languages', `${p('languages.body')}${table([t('handout.languages.colLanguage', lang), t('handout.languages.colNative', lang), t('handout.languages.colCode', lang)], locales)}`)}
    ${section(
      'credits',
      `<p style="${STYLE.p}">${h('credits.maintainer')} <a href="${escapeHtml(maintainer.profile)}" style="${STYLE.link}">${escapeHtml(maintainer.name)}</a> • <a href="${escapeHtml(maintainer.github)}" style="${STYLE.link}">GitHub</a></p>`
    )}
    <div style="${STYLE.footer}">${SCRIPT_NAME} ${SCRIPT_VERSION}</div>
  </div>`;
  }

  /**
   * Creates or refreshes the Help handout in the GM's language.
   *
   * @returns {void}
   */
  function installHandouts() {
    const [primary, ...duplicates] = findObjs({ _type: 'handout', name: HANDOUT_HELP_NAME });
    const handout = primary || createObj('handout', { name: HANDOUT_HELP_NAME });
    if (!handout) {
      return;
    }
    handout.set({ inplayerjournals: 'all', controlledby: '' });
    ensureIcon(handout, HANDOUT_ICON, HANDOUT_ICON_PATH);
    handout.set('notes', buildHelpHtml(getLang()));
    for (const dup of duplicates) {
      dup.remove();
    }
  }

  // Turning deck buttons into Roll20 macros or token actions.

  /**
   * Makes a name Roll20 accepts for a macro: no spaces, as it is called with #name.
   *
   * @param {string} text Wanted name.
   * @returns {string} Macro name.
   */
  function macroName(text) {
    return (
      String(text)
        .replace(/[^\p{L}\p{N}#+-]+/gu, '-')
        .replace(/-{2,}/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) || 'ActionDeck'
    );
  }

  /**
   * Turns a deck button's command into macro text. A sheet roll link
   * (~character|roll) becomes an ability call, which is what macros use.
   *
   * @param {{command: string, sheetRoll: boolean}} button Deck button.
   * @param {object} character Roll20 character.
   * @returns {string} Macro text.
   */
  function macroAction(button, character) {
    if (!button.sheetRoll) {
      return button.command;
    }
    const roll = button.command.slice(button.command.indexOf('|') + 1);
    return `%{${character.get('name')}|${roll}}`;
  }

  /**
   * Creates or updates a macro (or token action) for a deck button.
   *
   * @param {object} msg Chat message.
   * @param {string} charId Character ID.
   * @param {string} ref "<entry id>:<button id>".
   * @param {string} kind "macro" or "action".
   * @returns {object|null} The macro or ability, or null when it was not made.
   */
  function createMacro(msg, charId, ref, kind) {
    const lang = getLang();
    const character = getObj('character', charId);
    const [entryId, buttonId = 'main'] = String(ref || '').split(':');
    const entry = character && getEntry(charId, entryId);
    const button = entry && entryButtons(charId, entry).find((b) => b.id === buttonId);
    if (!button) {
      whisperError(msg.playerid, t('errors.noEntry', lang), t('errors.noEntryHint', lang));
      return null;
    }
    const allowed =
      playerIsGM(msg.playerid) ||
      (getSettings().macroAccess === 'players' && controls(msg.playerid, character));
    if (!allowed) {
      whisperError(msg.playerid, t('errors.macroNotAllowed', lang));
      return null;
    }
    const label = entryLabel(charId, entry);
    const suffix = buttonId === 'main' ? '' : `-${button.label}`;
    const action = macroAction(button, character);
    const asAction = kind === 'action';
    const name = macroName(
      asAction ? `${label}${suffix}` : `${character.get('name')}-${label}${suffix}`
    );
    const macros = getState().macros;
    const known = macros.find(
      (m) =>
        m.charId === charId &&
        m.ref === `${entryId}:${buttonId}` &&
        m.kind === kind &&
        (asAction || m.playerId === msg.playerid)
    );
    let obj = known ? getObj(asAction ? 'ability' : 'macro', known.id) : null;
    if (obj) {
      obj.set({ name, action });
    } else if (asAction) {
      obj = createObj('ability', { _characterid: charId, name, action, istokenaction: true });
    } else {
      obj = createObj('macro', {
        _playerid: msg.playerid,
        name,
        action,
        visibleto: msg.playerid,
        istokenaction: false,
      });
    }
    if (!obj) {
      whisperError(msg.playerid, t('errors.macroFailed', lang));
      return null;
    }
    if (known) {
      known.id = obj.id;
      known.name = name;
    } else {
      macros.push({
        id: obj.id,
        kind: asAction ? 'action' : 'macro',
        playerId: msg.playerid,
        charId,
        ref: `${entryId}:${buttonId}`,
        name,
      });
    }
    whisper(
      msg.playerid,
      SCRIPT_NAME,
      t(asAction ? 'messages.actionMade' : 'messages.macroMade', lang, {
        name: escapeForChat(name),
        character: escapeForChat(character.get('name')),
      })
    );
    return obj;
  }

  /**
   * Removes a macro ActionDeck made.
   *
   * @param {string} id Macro or ability ID.
   * @returns {boolean} True when it was known.
   */
  function removeMacro(id) {
    const macros = getState().macros;
    const index = macros.findIndex((m) => m.id === id);
    if (index < 0) {
      return false;
    }
    const [known] = macros.splice(index, 1);
    const obj = getObj(known.kind === 'action' ? 'ability' : 'macro', known.id);
    if (obj) {
      obj.remove();
    }
    return true;
  }

  /**
   * Removes the macros made for an entry.
   *
   * @param {string} charId Character ID.
   * @param {string} [entryId] Entry ID; every entry of the deck when omitted.
   * @returns {number} How many were removed.
   */
  function removeMacrosFor(charId, entryId) {
    const ids = getState()
      .macros.filter(
        (m) => m.charId === charId && (!entryId || String(m.ref).startsWith(`${entryId}:`))
      )
      .map((m) => m.id);
    ids.forEach(removeMacro);
    return ids.length;
  }

  // Shared decks: a handout of command buttons that belongs to no character,
  // such as a GM deck or a party deck. The GM makes and changes them.

  /**
   * Returns a shared deck.
   *
   * @param {string} id Shared deck ID.
   * @returns {object|null} Deck.
   */
  function getShared(id) {
    return getState().shared[id] || null;
  }

  /**
   * Draws a shared deck into its handout.
   *
   * @param {string} id Shared deck ID.
   * @returns {object|null} The handout.
   */
  function drawShared(id) {
    const deck = getShared(id);
    if (!deck) {
      return null;
    }
    const title = `${SHARED_PREFIX}${deck.name}`;
    let handout = deck.handoutId ? getObj('handout', deck.handoutId) : null;
    if (!handout) {
      handout =
        findObjs({ _type: 'handout', name: title })[0] || createObj('handout', { name: title });
    }
    if (!handout) {
      return null;
    }
    deck.handoutId = handout.id;
    ensureIcon(handout, HANDOUT_ICON, HANDOUT_ICON_PATH);
    const groups = new Map();
    for (const entry of deck.entries) {
      const key = entry.group || '';
      groups.set(key, [...(groups.get(key) || []), entry]);
    }
    const lang = getLang();
    const sections = [...groups].map(([group, entries]) => ({
      title: group || t('deck.ungrouped', lang),
      rows: entries.map(
        (e) =>
          `<tr><td colspan="2">${deckButtonHtml({ label: e.label, command: e.command, primary: true })}</td></tr>`
      ),
    }));
    handout.set({
      name: title,
      inplayerjournals: deck.audience === 'all' ? 'all' : '',
      controlledby: '',
    });
    handout.set(
      'notes',
      deckFrame(
        deck.name,
        sections,
        '',
        lang,
        escapeHtml(t('shared.empty', lang, { command: COMMAND }))
      )
    );
    return handout;
  }

  /**
   * Shows the shared decks, or one of them with its buttons (GM).
   *
   * @param {string} playerId Player ID.
   * @param {string} [id] Shared deck to show.
   * @returns {void}
   */
  function showShared(playerId, id) {
    const lang = getLang();
    const tr = (key, vars) => t(key, lang, vars);
    const deck = id ? getShared(id) : null;
    if (!deck) {
      const rows = Object.entries(getState().shared).map(([key, d]) =>
        buildRow(
          d.name,
          buildSecondaryButton(tr('buttons.manage'), `${COMMAND} shared show ${key}`)
        )
      );
      whisper(playerId, tr('titles.shared'), [
        `<div>${tr('shared.intro')}</div>`,
        ...rows,
        buildDivider(),
        buildButton(
          tr('buttons.sharedCreate'),
          `${COMMAND} shared create --name ?{${tr('prompts.sharedName')}}`
        ),
      ]);
      return;
    }
    const parts = [];
    const top = [];
    if (deck.handoutId) {
      top.push(buildButton(tr('buttons.open'), `${HANDOUT_URL}${deck.handoutId}`));
    }
    top.push(
      buildSecondaryButton(
        tr('buttons.commandButton'),
        `${COMMAND} shared add ${id} --label ?{${tr('prompts.label')}} --cmd ?{${tr('prompts.command')}} --group ?{${tr('prompts.group')}|}`
      ),
      buildSecondaryButton(
        tr(deck.audience === 'all' ? 'shared.forAll' : 'shared.forGm'),
        `${COMMAND} shared audience ${id} ${deck.audience === 'all' ? 'gm' : 'all'}`
      ),
      buildSecondaryButton(
        tr('buttons.deleteDeck'),
        `${COMMAND} shared delete ${id} ?{${tr('prompts.deleteDeck')}|${tr('prompts.no')},no|${tr('prompts.yes')},yes}`
      )
    );
    parts.push(buildButtonGrid(top));
    for (const entry of deck.entries) {
      parts.push(
        buildRow(
          entry.label,
          buildSecondaryButton(tr('buttons.remove'), `${COMMAND} shared remove ${id} ${entry.id}`)
        )
      );
    }
    if (deck.entries.length === 0) {
      parts.push(`<div style="font-size:0.9em">${tr('shared.empty', { command: COMMAND })}</div>`);
    }
    whisper(playerId, deck.name, parts);
  }

  /**
   * Handles `!actiondeck shared ...` (GM).
   *
   * @param {object} msg Chat message.
   * @param {string[]} words Words after "shared".
   * @param {Record<string, string>} flags Flags.
   * @returns {void}
   */
  function handleShared(msg, words, flags) {
    const [action, id, arg] = words;
    const shared = getState().shared;
    const deck = id ? shared[id] : null;
    if (action === 'create' && toText(flags.name)) {
      const key = shortId();
      shared[key] = {
        name: toText(flags.name).slice(0, 60),
        handoutId: '',
        audience: 'gm',
        entries: [],
      };
      drawShared(key);
      showShared(msg.playerid, key);
      return;
    }
    if (!deck) {
      showShared(msg.playerid);
      return;
    }
    if (action === 'add' && toText(flags.cmd)) {
      deck.entries.push({
        id: shortId(),
        label: toText(flags.label) || toText(flags.cmd),
        command: toText(flags.cmd),
        group: toText(flags.group),
      });
    } else if (action === 'remove') {
      deck.entries = deck.entries.filter((e) => e.id !== arg);
    } else if (action === 'audience') {
      deck.audience = arg === 'all' ? 'all' : 'gm';
    } else if (action === 'delete') {
      if (arg === 'yes') {
        const handout = deck.handoutId ? getObj('handout', deck.handoutId) : null;
        if (handout) {
          handout.remove();
        }
        delete shared[id];
        showShared(msg.playerid);
      }
      return;
    }
    drawShared(id);
    showShared(msg.playerid, id);
  }

  // Targets and outcomes: when a button asks for a target, ActionDeck compares
  // the roll with the target's defence and says how it went, without showing
  // the defence itself.
  //
  // A Mod cannot see a roll it sends until Roll20 has made it, so each card
  // carries a tag. When the finished message comes back through chat, the tag
  // says which target it was for.

  // The pair a tagged card carries. Roll templates ignore keys they do not know.
  const TAG_KEY = 'actiondeck';
  const PENDING_MS = 60_000;
  const pending = new Map();

  /**
   * Remembers who a card is aimed at and returns the tag to put on the card.
   *
   * @param {object} o Options.
   * @param {string} o.charId The acting character.
   * @param {string} o.tokenId The targeted token.
   * @param {string} o.playerId Who pressed the button.
   * @returns {string} Tag, or an empty string when there is nothing to compare.
   */
  function tagFor({ charId, tokenId, playerId }) {
    const rule = packFor(charId).outcome;
    const token = tokenId ? getObj('graphic', tokenId) : null;
    if (!rule || !token || getSettings().outcomes === 'off') {
      return '';
    }
    const now = Date.now();
    for (const [key, item] of pending) {
      if (now - item.at > PENDING_MS) {
        pending.delete(key);
      }
    }
    const tag = shortId();
    pending.set(tag, { charId, tokenId, playerId, at: now });
    return tag;
  }

  /**
   * Works out how a roll went against a defence.
   *
   * @param {object} rule The pack's outcome rule.
   * @param {number} total The roll's total.
   * @param {number|null} natural The number on the die.
   * @param {number} defence The target's defence.
   * @returns {number} 0 for the worst result up to 3 for the best.
   */
  function degree(rule, total, natural, defence) {
    const margin = rule.critMargin ?? 10;
    let step = 1;
    if (total >= defence + margin) {
      step = 3;
    } else if (total >= defence) {
      step = 2;
    } else if (total <= defence - margin) {
      step = 0;
    }
    if (rule.natural && natural === (rule.dieSize ?? 20)) {
      step = Math.min(3, step + 1);
    } else if (rule.natural && natural === 1) {
      step = Math.max(0, step - 1);
    }
    return step;
  }

  /**
   * Looks at a chat message. When it is one of ActionDeck's tagged cards with
   * its roll made, says how the roll went against the target.
   *
   * @param {object} msg Chat message.
   * @returns {boolean} True when an outcome was posted.
   */
  function watchForOutcome(msg) {
    const content = String(msg.content || '');
    const tag = new RegExp(`\\{\\{${TAG_KEY}=(\\w+)\\}\\}`).exec(content)?.[1];
    const item = tag && pending.get(tag);
    if (!item) {
      return false;
    }
    pending.delete(tag);
    const rule = packFor(item.charId).outcome;
    const token = getObj('graphic', item.tokenId);
    const index = new RegExp(`\\{\\{${rule.roll}=\\$\\[\\[(\\d+)\\]\\]`).exec(content)?.[1];
    const roll = index === undefined ? null : msg.inlinerolls?.[Number(index)];
    const targetChar = token && token.get('represents');
    const defence = targetChar ? toNumber(getAttr(targetChar, rule.defence)) : null;
    if (!roll || defence === null) {
      return false;
    }
    const total = toNumber(roll.results?.total);
    const natural = toNumber(roll.results?.rolls?.[0]?.results?.[0]?.v);
    if (total === null) {
      return false;
    }
    const lang = getLang();
    const step = degree(rule, total, natural, defence);
    const text = t('messages.outcome', lang, {
      character: escapeForChat(getObj('character', item.charId)?.get('name') || '?'),
      target: escapeForChat(
        token.get('name') || getObj('character', targetChar)?.get('name') || '?'
      ),
      result: escapeForChat(rule.labels?.[step] || String(step)),
    });
    if (getSettings().outcomes === 'public') {
      sendChat(SCRIPT_NAME, `<div>${text}</div>`);
    } else {
      whisper(null, SCRIPT_NAME, `<div>${text}</div>`);
      if (!playerIsGM(item.playerId)) {
        whisper(item.playerId, SCRIPT_NAME, `<div>${text}</div>`);
      }
    }
    return true;
  }

  // What happens when a deck button is pressed: post a card, use ammunition,
  // change a counter.

  /**
   * Finds the character and entry a button refers to, and checks the presser
   * may act for the character. Whispers the reason when it cannot go ahead.
   *
   * @param {object} msg Chat message.
   * @param {string} charId Character ID.
   * @param {string} entryId Entry ID.
   * @returns {{character: object, entry: object}|null} Parts, or null.
   */
  function locate(msg, charId, entryId) {
    const lang = getLang();
    const character = getObj('character', charId);
    const entry = character && getEntry(charId, entryId);
    if (!entry) {
      whisperError(msg.playerid, t('errors.noEntry', lang), t('errors.noEntryHint', lang));
      return null;
    }
    if (!controls(msg.playerid, character)) {
      whisperError(msg.playerid, t('errors.notYours', lang, { character: character.get('name') }));
      return null;
    }
    return { character, entry };
  }

  /**
   * Takes one from an entry's ammunition and tells the presser what is left.
   *
   * @param {object} msg Chat message.
   * @param {string} charId Character ID.
   * @param {object} entry Row entry.
   * @returns {void}
   */
  function useAmmo(msg, charId, entry) {
    if (!entry.ammoAttr) {
      return;
    }
    const lang = getLang();
    const have = toNumber(getAttr(charId, entry.ammoAttr)) ?? 0;
    const item = escapeForChat(entry.ammoLabel || '?');
    if (have <= 0) {
      whisperWarning(msg.playerid, t('messages.ammoNone', lang, { item: entry.ammoLabel || '?' }));
      return;
    }
    setAttr(charId, entry.ammoAttr, have - 1);
    whisper(msg.playerid, SCRIPT_NAME, t('messages.ammoUsed', lang, { item, left: have - 1 }));
  }

  /**
   * Runs a row or check entry: posts its card and uses its ammunition.
   *
   * @param {object} msg Chat message.
   * @param {string} charId Character ID.
   * @param {string} entryId Entry ID.
   * @param {string} [buttonId] Which of the entry's buttons; the main one when omitted.
   * @param {Record<string, string>} [answers] Prompt answers by key.
   * @param {string} [targetId] Token the player picked as the target.
   * @returns {boolean} True when a card was posted.
   */
  function useEntry(msg, charId, entryId, buttonId, answers = {}, targetId = '') {
    const found = locate(msg, charId, entryId);
    if (!found) {
      return false;
    }
    const { entry } = found;
    const lang = getLang();
    const rolls = entry.kind === ENTRY_KIND.ROW || entry.kind === ENTRY_KIND.CHECK;
    if (!rolls || isStale(charId, entry)) {
      whisperError(msg.playerid, t('errors.stale', lang, { name: entryLabel(charId, entry) }));
      return false;
    }
    const pack = packFor(charId);
    const wanted = buttonId || 'main';
    const button = packButtons(charId, entry, pack).find((b) => b.id === wanted);
    if (!button) {
      whisperError(msg.playerid, t('errors.noEntry', lang), t('errors.noEntryHint', lang));
      return false;
    }
    if (entry.mode === ENTRY_MODE.SHEET || button.sheet) {
      // A Mod cannot fire a sheet roll, so the presser gets the button for it.
      const link = entryButtons(charId, entry).find((b) => b.id === wanted);
      whisper(
        msg.playerid,
        entryLabel(charId, entry),
        `<a href="${escapeForChat(link.command)}">${escapeForChat(link.label)}</a>`
      );
      return false;
    }
    const card = buildCard({
      pack,
      charId,
      section: entry.section || '',
      rowId: entry.rowId || '',
      roll: rollName(charId, pack, button),
      answers,
    });
    if (!card.text) {
      whisperError(msg.playerid, t('errors.noLayout', lang));
      return false;
    }
    const speaker =
      getSettings().speakAs === 'player' && getObj('player', msg.playerid)
        ? `player|${msg.playerid}`
        : `character|${charId}`;
    const prefix = whisperPrefix(pack, charId);
    const tag =
      entry.target && !button.free && targetId
        ? tagFor({ charId, tokenId: targetId, playerId: msg.playerid })
        : '';
    sendChat(speaker, `${prefix}${card.text}${tag ? ` {{${TAG_KEY}=${tag}}}` : ''}`);
    if (prefix && !playerIsGM(msg.playerid)) {
      whisper(msg.playerid, SCRIPT_NAME, t('messages.sentToGm', lang));
    }
    // Buttons marked free (damage on its own) use nothing up.
    if (entry.ammoAttr && !button.free) {
      useAmmo(msg, charId, entry);
      drawDeck(charId);
    }
    return true;
  }

  /**
   * Changes a counter: "+1", "-1" or "=3".
   *
   * @param {object} msg Chat message.
   * @param {string} charId Character ID.
   * @param {string} entryId Entry ID.
   * @param {string} by Change.
   * @returns {number|null} The new value, or null when nothing changed.
   */
  function adjustEntry(msg, charId, entryId, by) {
    const found = locate(msg, charId, entryId);
    if (!found) {
      return null;
    }
    const { entry } = found;
    const lang = getLang();
    const text = toText(by);
    const amount = toNumber(text.replace(/^=/, ''));
    if (entry.kind !== ENTRY_KIND.RESOURCE || amount === null) {
      whisperError(msg.playerid, t('errors.badAdjust', lang));
      return null;
    }
    const { value, min, max } = resourceValue(charId, entry);
    let next = text.startsWith('=') ? amount : value + amount;
    if (min !== null) {
      next = Math.max(min, next);
    }
    if (max !== null) {
      next = Math.min(max, next);
    }
    const name = entryLabel(charId, entry);
    if (next === value) {
      whisperWarning(msg.playerid, t('messages.atLimit', lang, { name, value }));
      return null;
    }
    setAttr(charId, entry.attr, next);
    drawDeck(charId);
    whisper(
      msg.playerid,
      SCRIPT_NAME,
      t('messages.adjusted', lang, {
        name: escapeForChat(name),
        value: max === null ? next : `${next} / ${max}`,
      })
    );
    return next;
  }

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
   * @property {'row'|'name'|'character'|'characterid'|'ask'|'pick'|'attr'|'calc'} kind What it is.
   * @property {string} [label] ask: the label.
   * @property {string[]} [options] ask: the options (one is a starting value, more a list).
   * @property {string} [key] pick: "section" or "section#tag".
   * @property {string} [section] pick: the section.
   * @property {string} [field] pick: the field to read, when the value is wanted and not the ID.
   * @property {string} [attr] attr: the attribute of the target character.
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
    /\s*(?:(\d+(?:\.\d+)?|\.\d+)|@\{([^}|]+)(?:\|(max))?\}|([a-z]+)|(<=|>=|==|!=|[-+*/(),<>]))/giy;
  // How many times a value that is itself one reference is followed.
  const CALC_FOLLOW = 5;

  /**
   * Reads a calculation into a tree. Numbers, + - * /, brackets, comparisons
   * (which give 1 or 0), the functions floor, ceil, round, abs, min and max, and
   * @{name} references.
   *
   * @param {string} text The calculation.
   * @returns {object|null} The tree, or null when the text is not a calculation.
   */
  function parseCalc(text) {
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
        tokens.push({ type: 'id', value: m[4].toLowerCase() });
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
        if (!Object.hasOwn(CALC_FUNCTIONS, token.value) || !take('(')) {
          fail();
        }
        const args = [];
        do {
          args.push(additive());
        } while (take(','));
        if (!take(')')) {
          fail();
        }
        return { fn: token.value, args };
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
  function evaluateCalc(tree, lookup) {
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
  function readPlaceholder(word, body) {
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
  function scanValues(values) {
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
  function renderValue(value, ctx, missing, problems) {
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
  function createAdopter(source) {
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

  // Row templates: making a sheet row from a master row, re-applying a changed
  // master, and turning an existing row into a master. The format is shared
  // with the RowForge Mod (its TEMPLATE_FORMAT.md), so a master and the rows
  // made from it work in both. Nothing here talks to chat, and nothing here
  // knows a game system: a pack only supplies defaults.

  /**
   * @typedef {import('./sheet.js').Row} Row
   */

  /**
   * @typedef {object} Master
   * @property {object} character Roll20 character that holds the master.
   * @property {Row} row The master row.
   * @property {string} section Section name.
   * @property {string} nameField The field that holds a row's name.
   * @property {string} name The master's name.
   * @property {{name: string, skip: string[]|null, once: string[]|null}} options The master's options.
   */

  /**
   * Returns the fields that can hold the name of a row, most likely first: the
   * one the character's pack gives for the section, then the pack's or the
   * format's usual names.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @returns {string[]} Field names.
   */
  function nameCandidates(charId, section) {
    const pack = packFor(charId);
    const wanted = String(section).toLowerCase();
    const key = Object.keys(pack.sections || {}).find((k) => k.toLowerCase() === wanted);
    const own = key ? toText(pack.sections[key].nameField) : '';
    const usual = splitList(pack.templates?.nameFields);
    return [own, ...(usual.length ? usual : TEMPLATE_NAME_FIELDS)].filter(Boolean);
  }

  /**
   * Works out which field holds a row's name: the first candidate the row has.
   *
   * @param {string} charId Character ID.
   * @param {Row} row Row.
   * @returns {string} Field name as the row spells it, or an empty string.
   */
  function nameFieldOf(charId, row) {
    for (const candidate of nameCandidates(charId, row.section)) {
      for (const name of row.fields.keys()) {
        if (name.toLowerCase() === candidate.toLowerCase()) {
          return name;
        }
      }
    }
    return '';
  }

  /**
   * Returns a row's name.
   *
   * @param {string} charId Character ID.
   * @param {Row} row Row.
   * @returns {string} Name, or an empty string.
   */
  function templateRowName(charId, row) {
    const field = nameFieldOf(charId, row);
    return field ? toText(fieldValue(row, field)) : '';
  }

  /**
   * Finds a row by its ID or its name.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @param {string} ref Row ID or row name.
   * @returns {Row|undefined} Row.
   */
  function findRow(charId, section, ref) {
    const text = toText(ref);
    if (!text) {
      return undefined;
    }
    const wanted = text.toLowerCase();
    return (
      getRow(charId, section, text) ||
      listRows(charId, section).find((row) => templateRowName(charId, row).toLowerCase() === wanted)
    );
  }

  /**
   * Says whether a field belongs to the template format and not to the sheet.
   *
   * @param {string} field Field name.
   * @returns {boolean} True when it is never copied.
   */
  function isReserved(field) {
    return field.toLowerCase().startsWith(TEMPLATE_RESERVED_PREFIX);
  }

  /**
   * Reads a master's options from its row.
   *
   * @param {Row} row Master row.
   * @returns {{name: string, skip: string[]|null, once: string[]|null}} Options, with defaults filled in.
   */
  function readMasterOptions(row) {
    const raw = parseRecord(fieldValue(row, TEMPLATE_MASTER_FIELD)) || {};
    return {
      name:
        typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : TEMPLATE_DEFAULT_NAME,
      skip: Array.isArray(raw.skip) ? splitList(raw.skip) : null,
      once: Array.isArray(raw.once) ? splitList(raw.once) : null,
    };
  }

  /**
   * Changes a master's options.
   *
   * @param {Master} master Master.
   * @param {{name?: string, skip?: string[]|null, once?: string[]|null}} changes New values; a null list goes back to the usual one.
   * @returns {void}
   */
  function writeMasterOptions(master, changes) {
    const next = { ...master.options, ...changes };
    const stored = { v: TEMPLATE_FORMAT_VERSION };
    if (next.name && next.name !== TEMPLATE_DEFAULT_NAME) {
      stored.name = next.name;
    }
    if (Array.isArray(next.skip)) {
      stored.skip = next.skip;
    }
    if (Array.isArray(next.once)) {
      stored.once = next.once;
    }
    writeRowField(
      master.character.id,
      master.row,
      TEMPLATE_MASTER_FIELD,
      { current: JSON.stringify(stored) },
      true
    );
    forgetAttrs(master.character.id);
    master.options = next;
  }

  /**
   * Splits "Character|section|Row" into its parts.
   *
   * @param {string} ref Reference text.
   * @returns {{character: string, section: string, row: string}} Parts (empty when missing).
   */
  function parseRowRef(ref) {
    const text = toText(ref);
    const first = text.indexOf('|');
    const second = first < 0 ? -1 : text.indexOf('|', first + 1);
    if (second < 0) {
      return { character: '', section: '', row: '' };
    }
    return {
      character: text.slice(0, first).trim(),
      section: text.slice(first + 1, second).trim(),
      row: text.slice(second + 1).trim(),
    };
  }

  /**
   * Finds a row from a reference.
   *
   * @param {string} ref "Character|section|Row", by names or IDs.
   * @returns {{character?: object, row?: Row, error?: string}} The row, or which part was not found.
   */
  function resolveRow(ref) {
    const parts = parseRowRef(ref);
    if (!parts.character || !parts.section || !parts.row) {
      return { error: 'badRef' };
    }
    const character = findCharacter(parts.character);
    if (!character) {
      return { error: 'noCharacter' };
    }
    const row = findRow(character.id, parts.section, parts.row);
    return row ? { character, row } : { character, error: 'noRow' };
  }

  /**
   * Builds a master from its row.
   *
   * @param {object} character Roll20 character.
   * @param {Row} row Master row.
   * @returns {Master} Master.
   */
  function toMaster(character, row) {
    const nameField = nameFieldOf(character.id, row);
    return {
      character,
      row,
      section: row.section,
      nameField,
      name: nameField ? toText(fieldValue(row, nameField)) : '',
      options: readMasterOptions(row),
    };
  }

  /**
   * Finds a master from a reference.
   *
   * @param {string} ref "Character|section|Row", by names or IDs.
   * @returns {{master?: Master, error?: string}} The master, or why not.
   */
  function resolveMaster(ref) {
    const found = resolveRow(ref);
    if (found.error) {
      return { error: found.error === 'noRow' ? 'noMaster' : found.error };
    }
    const master = toMaster(found.character, found.row);
    return master.nameField ? { master } : { error: 'noNameField' };
  }

  /**
   * Returns the template character: the one named in the settings.
   *
   * @returns {object|undefined} Roll20 character.
   */
  function templateCharacter() {
    return findCharacter(getSettings().templateCharacter);
  }

  /**
   * Lists the masters on the template character: its rows whose name starts
   * with the master prefix.
   *
   * @returns {{character?: object, masters: Master[]}} The template character and its masters.
   */
  function listMasters() {
    const character = templateCharacter();
    if (!character) {
      return { masters: [] };
    }
    const prefix = toText(getSettings().masterPrefix).toLowerCase();
    const masters = [];
    const sections = sectionNames(character.id).sort((a, b) => a.localeCompare(b));
    for (const section of sections) {
      for (const row of listRows(character.id, section)) {
        const name = templateRowName(character.id, row);
        if (name && name.toLowerCase().startsWith(prefix)) {
          masters.push(toMaster(character, row));
        }
      }
    }
    return { character, masters };
  }

  /**
   * Returns the usual list of fields that are not copied, for a master with no
   * list of its own: the pack's, or the format's.
   *
   * @param {string} charId The master's character.
   * @returns {string[]} Field patterns.
   */
  function usualSkip(charId) {
    const fromPack = packFor(charId).templates?.skip;
    return Array.isArray(fromPack) ? splitList(fromPack) : TEMPLATE_SKIP_FIELDS;
  }

  /**
   * Returns the test for fields a master does not copy.
   *
   * @param {Master} master Master.
   * @returns {(field: string) => boolean} True when a field is left to the sheet.
   */
  function skipTest(master) {
    const matches = globMatcher(master.options.skip ?? usualSkip(master.character.id));
    return (field) => isReserved(field) || (field !== master.nameField && matches(field));
  }

  /**
   * Returns the test for fields a master writes when a row is made and never
   * again: what the sheet goes on to calculate for itself. A master's own list,
   * or the pack's.
   *
   * @param {Master} master Master.
   * @returns {(field: string) => boolean} True when a field is written once only.
   */
  function onceTest(master) {
    const fromPack = packFor(master.character.id).templates?.once;
    const usual = Array.isArray(fromPack) ? splitList(fromPack) : [];
    const matches = globMatcher(master.options.once ?? usual);
    return (field) => field !== master.nameField && matches(field);
  }

  /**
   * Lists the fields of a master that are written once only.
   *
   * @param {Master} master Master.
   * @returns {string[]} Field names.
   */
  function onceFields(master) {
    const once = onceTest(master);
    return masterFields(master)
      .map(({ field }) => field)
      .filter(once);
  }

  /**
   * Lists the fields a master copies, as typed.
   *
   * @param {Master} master Master.
   * @returns {{field: string, current: string, max: string}[]} Fields in sheet order.
   */
  function masterFields(master) {
    const skipped = skipTest(master);
    const fields = [];
    for (const [field, attr] of master.row.fields) {
      if (!skipped(field)) {
        fields.push({
          field,
          current: String(attr.get('current') ?? ''),
          max: String(attr.get('max') ?? ''),
        });
      }
    }
    return fields;
  }

  /**
   * Lists the fields of a master that are left to the sheet.
   *
   * @param {Master} master Master.
   * @returns {string[]} Field names.
   */
  function skippedFields(master) {
    const skipped = skipTest(master);
    return [...master.row.fields.keys()].filter((field) => !isReserved(field) && skipped(field));
  }

  /**
   * Lists what must be answered before a master can make a row.
   *
   * @param {Master} master Master.
   * @param {boolean} [named=false] The row's name is already given, so the name pattern asks nothing.
   * @returns {{asks: {label: string, options: string[]}[], picks: {key: string, section: string}[], unknown: string[]}} What is needed.
   */
  function requirements(master, named = false) {
    const values = [];
    if (!named) {
      values.push(master.options.name);
    }
    for (const { field, current, max } of masterFields(master)) {
      if (field !== master.nameField) {
        values.push(current, max);
      }
    }
    return scanValues(values);
  }

  /**
   * Builds what placeholders are replaced with for one target row.
   *
   * @param {object} target Target character.
   * @param {string} rowId The row's ID.
   * @param {{name?: string, ask?: Record<string, string>, pick?: Record<string, string>}} answers Answers.
   * @returns {import('./template.js').RenderContext} Context.
   */
  function contextFor(target, rowId, answers) {
    const readAttr = (name, which) => getAttr(target.id, name, which);
    return {
      readAttr,
      // Until the row's own fields are known (computeFields), a reference in a
      // calculation is an attribute of the character.
      lookup: readAttr,
      row: rowId,
      name: answers.name ?? '',
      character: target.get('name') || '',
      characterId: target.id,
      ask: answers.ask || {},
      pick: answers.pick || {},
      readField: (section, pickedId, field) => {
        const picked = getRow(target.id, section, pickedId);
        if (!picked) {
          return '';
        }
        const value = fieldValue(picked, field);
        // "name" reads the row's name whatever its name field is called.
        return value === undefined && field.toLowerCase() === 'name'
          ? templateRowName(target.id, picked)
          : (value ?? '');
      },
    };
  }

  /**
   * Works out every field of a row from its master.
   *
   * @param {Master} master Master.
   * @param {import('./template.js').RenderContext} ctx Context, with the row's name set.
   * @param {Row} [existing] The row as it is now, when re-applying.
   * @returns {{fields: {field: string, current: string, max: string}[], missing: string[], problems: string[]}} Values to write, what had no answer, and calculations that failed.
   */
  function computeFields(master, ctx, existing) {
    const missing = new Set();
    const problems = new Set();
    const source = masterFields(master);
    // In a calculation @{name} is first a field of the row itself, as the sheet
    // reads it: the row's present value when re-applying, otherwise what the
    // master gives that field. Failing that it is an attribute of the character.
    const byName = new Map(source.map((f) => [f.field.toLowerCase(), f]));
    const worked = new Map();
    const busy = new Set();
    const rowField = (name) => {
      const key = name.toLowerCase();
      const present = existing ? fieldValue(existing, name) : undefined;
      if (present !== undefined) {
        return present;
      }
      const own = byName.get(key);
      if (!own) {
        return undefined;
      }
      if (own.field === master.nameField) {
        return ctx.name;
      }
      if (!worked.has(key)) {
        if (busy.has(key)) {
          throw new Error(`"${name}" refers to itself`);
        }
        busy.add(key);
        try {
          worked.set(key, renderValue(own.current, ctx, missing, problems));
        } finally {
          busy.delete(key);
        }
      }
      return worked.get(key);
    };
    const readAttr = ctx.readAttr || (() => undefined);
    ctx.lookup = (name, which) => {
      const own = which === 'max' ? undefined : rowField(name);
      return own === undefined ? readAttr(name, which) : own;
    };
    const fields = source.map(({ field, current, max }) =>
      field === master.nameField
        ? { field, current: ctx.name, max: '' }
        : {
            field,
            current: renderValue(current, ctx, missing, problems),
            max: renderValue(max, ctx, missing, problems),
          }
    );
    return { fields, missing: [...missing], problems: [...problems] };
  }

  /**
   * Builds the record kept on a row that says what made it.
   *
   * @param {Master} master Master.
   * @param {{name: string, ask: Record<string, string>, pick: Record<string, string>}} answers Answers used.
   * @param {Record<string, string>} applied Hashes of what was written.
   * @returns {object} Tracking record.
   */
  function trackingRecord(master, answers, applied) {
    return {
      v: TEMPLATE_FORMAT_VERSION,
      by: `${SCRIPT_NAME} ${SCRIPT_VERSION}`,
      master: {
        character: master.character.get('name') || '',
        characterId: master.character.id,
        section: master.section,
        row: master.row.id,
        name: master.name,
      },
      name: answers.name,
      ask: answers.ask,
      pick: answers.pick,
      applied,
      attached: false,
    };
  }

  /**
   * Makes a new row on a character from a master.
   *
   * @param {Master} master Master.
   * @param {object} target Target character.
   * @param {{name?: string, ask?: Record<string, string>, pick?: Record<string, string>}} [answers] Answers.
   * @returns {{ok: boolean, error?: string, missing?: string[], badPicks?: string[], rowId?: string, name?: string, written?: number, unknown?: string[]}} Result.
   */
  function createRow(master, target, answers = {}) {
    const given = toText(answers.name);
    const needs = requirements(master, !!given);
    // Only the answers the master uses are kept.
    const ask = {};
    const pick = {};
    for (const { label } of needs.asks) {
      if (answers.ask && Object.hasOwn(answers.ask, label)) {
        ask[label] = String(answers.ask[label]);
      }
    }
    for (const { key, section } of needs.picks) {
      if (answers.pick?.[key]) {
        // A row can be chosen by its name; its ID is what is kept.
        const chosen = String(answers.pick[key]);
        pick[key] = findRow(target.id, section, chosen)?.id ?? chosen;
      }
    }
    const bad = needs.picks
      .filter(({ key, section }) => pick[key] && !getRow(target.id, section, pick[key]))
      .map(({ key }) => key);
    if (bad.length) {
      return { ok: false, error: 'badPick', badPicks: bad };
    }
    const rowId = newRowId();
    const ctx = contextFor(target, rowId, { ask, pick, name: '' });
    const nameMissing = new Set();
    const nameProblems = new Set();
    ctx.name = given || renderValue(master.options.name, ctx, nameMissing, nameProblems).trim();
    const { fields, missing, problems } = computeFields(master, ctx);
    const allMissing = [...new Set([...nameMissing, ...missing])];
    if (allMissing.length) {
      return { ok: false, error: 'missing', missing: allMissing };
    }
    const allProblems = [...new Set([...nameProblems, ...problems])];
    if (allProblems.length) {
      return { ok: false, error: 'badCalc', problems: allProblems };
    }
    if (!ctx.name) {
      return { ok: false, error: 'noName' };
    }
    const row = { section: master.section, id: rowId, fields: new Map() };
    const applied = {};
    for (const { field, current, max } of fields) {
      const values = { current };
      applied[field] = hashKey(current);
      if (max !== '') {
        values.max = max;
        applied[`${field}|max`] = hashKey(max);
      }
      writeRowField(target.id, row, field, values);
    }
    const record = trackingRecord(master, { ask, pick, name: ctx.name }, applied);
    writeRowField(target.id, row, TEMPLATE_TRACK_FIELD, { current: JSON.stringify(record) }, true);
    forgetAttrs(target.id);
    return { ok: true, rowId, name: ctx.name, written: fields.length, unknown: needs.unknown };
  }

  /**
   * Reads the tracking record of a row.
   *
   * @param {Row} row Row.
   * @returns {object|null} Tracking record, or null when the row was not made from a master.
   */
  function readTracking(row) {
    const record = parseRecord(fieldValue(row, TEMPLATE_TRACK_FIELD));
    return record && isRecord(record.master) ? record : null;
  }

  /**
   * Finds the master a tracking record names: the character by ID then by name
   * (IDs change when a game is copied), the row by ID then by name.
   *
   * @param {object} tracking Tracking record.
   * @returns {Master|null} Master, or null when it is gone.
   */
  function masterOf(tracking) {
    const ref = tracking.master;
    const character = findCharacter(ref.characterId) || findCharacter(ref.character);
    if (!character) {
      return null;
    }
    const row =
      findRow(character.id, ref.section, ref.row) || findRow(character.id, ref.section, ref.name);
    const master = row ? toMaster(character, row) : null;
    return master?.nameField ? master : null;
  }

  /**
   * Lists every row made from a master, in the whole game.
   *
   * @param {Master} [master] Only rows made from this master.
   * @returns {{character: object, row: Row, tracking: object}[]} Rows.
   */
  function trackedRows(master) {
    const suffix = `_${TEMPLATE_TRACK_FIELD}`;
    const found = [];
    for (const attr of findObjs({ _type: 'attribute' })) {
      const name = String(attr.get('name') || '');
      if (!name.toLowerCase().endsWith(suffix)) {
        continue;
      }
      const parts = parseRowAttr(name);
      const character = parts && getObj('character', attr.get('_characterid'));
      const row = character && getRow(character.id, parts.section, parts.rowId);
      const tracking =
        row && parts.field.toLowerCase() === TEMPLATE_TRACK_FIELD && readTracking(row);
      if (!tracking) {
        continue;
      }
      if (master) {
        const ref = tracking.master;
        const sameRow = toText(ref.row).toLowerCase() === master.row.id.toLowerCase();
        const sameName =
          toText(ref.name).toLowerCase() === master.name.toLowerCase() &&
          toText(ref.section).toLowerCase() === master.section.toLowerCase() &&
          (ref.characterId === master.character.id ||
            toText(ref.character) === master.character.get('name'));
        if (!sameRow && !sameName) {
          continue;
        }
      }
      found.push({ character, row, tracking });
    }
    return found;
  }

  /**
   * Pushes a master's current text to a row made from it. Fields changed by
   * hand since they were last written are left alone unless forced.
   *
   * @param {object} character The row's character.
   * @param {Row} row The row.
   * @param {{preview?: boolean, force?: boolean}} [options] Preview only; overwrite hand-made changes.
   * @returns {{ok: boolean, error?: string, missing?: string[], written?: string[], kept?: string[], same?: number, name?: string}} Result.
   */
  function reapplyRow(character, row, { preview = false, force = false } = {}) {
    const tracking = readTracking(row);
    if (!tracking) {
      return { ok: false, error: 'notTracked' };
    }
    const master = masterOf(tracking);
    if (!master) {
      return { ok: false, error: 'masterGone', name: toText(tracking.name) };
    }
    const ctx = contextFor(character, row.id, {
      name: toText(tracking.name),
      ask: isRecord(tracking.ask) ? tracking.ask : {},
      pick: isRecord(tracking.pick) ? tracking.pick : {},
    });
    const { fields, missing, problems } = computeFields(master, ctx, row);
    if (missing.length) {
      return { ok: false, error: 'missing', missing, name: ctx.name };
    }
    if (problems.length) {
      return { ok: false, error: 'badCalc', problems, name: ctx.name };
    }
    const applied = isRecord(tracking.applied) ? { ...tracking.applied } : {};
    const written = [];
    const kept = [];
    let same = 0;
    const once = onceTest(master);
    for (const { field, current, max } of fields) {
      // Written when the row was made; the sheet's own sums own it now.
      if (once(field)) {
        continue;
      }
      const values = {};
      for (const [which, value] of [
        ['current', current],
        ['max', max],
      ]) {
        const key = which === 'max' ? `${field}|max` : field;
        const now = fieldValue(row, field, which);
        if (which === 'max' && value === '' && !now) {
          continue;
        }
        if (now === value) {
          same += 1;
          applied[key] = hashKey(value);
        } else if (force || !now || (applied[key] && applied[key] === hashKey(now))) {
          values[which] = value;
          written.push(key);
          applied[key] = hashKey(value);
        } else {
          kept.push(key);
        }
      }
      if (!preview && Object.keys(values).length) {
        writeRowField(character.id, row, field, values);
      }
    }
    if (!preview) {
      const record = { ...tracking, applied, by: `${SCRIPT_NAME} ${SCRIPT_VERSION}` };
      record.master = trackingRecord(master, {}, {}).master;
      writeRowField(
        character.id,
        row,
        TEMPLATE_TRACK_FIELD,
        { current: JSON.stringify(record) },
        true
      );
      forgetAttrs(character.id);
    }
    return { ok: true, written, kept, same, name: ctx.name };
  }

  /**
   * Deletes a row that was made from a master. Rows that were only linked to a
   * master, and rows no master made, are never deleted.
   *
   * @param {object} character The row's character.
   * @param {Row} row The row.
   * @returns {{ok: boolean, error?: string, name?: string}} Result.
   */
  function deleteRow(character, row) {
    const tracking = readTracking(row);
    if (!tracking) {
      return { ok: false, error: 'notTracked' };
    }
    if (tracking.attached) {
      return { ok: false, error: 'attached' };
    }
    const name = templateRowName(character.id, row);
    removeRow(character.id, row.section, row.id);
    return { ok: true, name };
  }

  /**
   * Turns an existing row into a master on the template character, swapping its
   * references by position ($n) and by row ID for placeholders.
   *
   * @param {object} sourceCharacter The row's character.
   * @param {Row} sourceRow The row to copy.
   * @param {object} template The character that will hold the master.
   * @param {string} masterName The new master's name.
   * @param {string[]} [links] Sections whose references become picks.
   * @returns {{ok: boolean, error?: string, master?: Master, report?: object}} Result.
   */
  function adoptRow(sourceCharacter, sourceRow, template, masterName, links = []) {
    const nameField = nameFieldOf(sourceCharacter.id, sourceRow);
    if (!nameField) {
      return { ok: false, error: 'noNameField' };
    }
    if (findRow(template.id, sourceRow.section, masterName)) {
      return { ok: false, error: 'masterExists' };
    }
    const index = listRows(sourceCharacter.id, sourceRow.section).findIndex(
      (row) => row.id === sourceRow.id
    );
    const adopter = createAdopter({
      section: sourceRow.section,
      rowId: sourceRow.id,
      index,
      name: toText(fieldValue(sourceRow, nameField)),
      links: links.map((section) => ({
        section,
        rowIds: listRows(sourceCharacter.id, section).map((row) => row.id),
      })),
    });
    const skipped = globMatcher(usualSkip(sourceCharacter.id));
    const row = { section: sourceRow.section, id: newRowId(), fields: new Map() };
    let copied = 0;
    for (const [field, attr] of sourceRow.fields) {
      if (isReserved(field) || (field !== nameField && skipped(field))) {
        continue;
      }
      const values =
        field === nameField
          ? { current: masterName }
          : { current: adopter.swap(String(attr.get('current') ?? '')) };
      const max = String(attr.get('max') ?? '');
      if (max !== '' && field !== nameField) {
        values.max = adopter.swap(max);
      }
      writeRowField(template.id, row, field, values);
      copied += 1;
    }
    forgetAttrs(template.id);
    const made = getRow(template.id, row.section, row.id);
    return {
      ok: true,
      master: toMaster(template, made),
      report: { ...adopter.report(), copied },
    };
  }

  // Row templates in chat: `!actiondeck templates`, `!actiondeck template ...`
  // and their menus. What they do to sheets is in templates.js.

  const tr = (key, vars) => t(`templates.${key}`, getLang(), vars);

  /**
   * Writes a row reference by IDs, for use in a button.
   *
   * @param {object} character Roll20 character.
   * @param {{section: string, id: string}} row Row.
   * @returns {string} "characterId|section|rowId".
   */
  function refOf(character, row) {
    return `${character.id}|${row.section}|${row.id}`;
  }

  /**
   * Makes text safe inside a roll query that sits in a button link. Braces
   * would end the query. A colon straight after a word ("fire:2") would make
   * Roll20 drop the whole button, because it reads the link as an address of a
   * kind it does not know. Roll20 turns the entities back when the query runs.
   *
   * @param {string} text Text.
   * @returns {string} Safe text.
   */
  function queryText(text) {
    return String(text).replaceAll(/[{}:]/g, (c) => `&#${c.charCodeAt(0)};`);
  }

  /**
   * Makes a label or key safe outside a query in a button link, where only the
   * colon matters. The command reads it back with plainKey().
   *
   * @param {string} text Text.
   * @returns {string} Safe text.
   */
  function linkKey(text) {
    return String(text).replaceAll(':', '&#58;');
  }

  /**
   * Turns the answers of a command back into what the master calls them.
   *
   * @param {Record<string, string>} record Answers by label, as sent.
   * @returns {Record<string, string>} Answers by label, as written in the master.
   */
  function plainKeys(record) {
    return Object.fromEntries(
      Object.entries(record || {}).map(([key, value]) => [key.replaceAll('&#58;', ':'), value])
    );
  }

  /**
   * Turns what a placeholder lacked ("ask:Range", "pick:bombs") into the flags
   * that give it.
   *
   * @param {string[]} missing What had no answer.
   * @returns {string} A list for a message.
   */
  function describeMissing(missing) {
    return missing.map((m) => m.replace(/^ask:/, '--a ').replace(/^pick:/, '--p ')).join(', ');
  }

  /**
   * Whispers why something could not be done.
   *
   * @param {object} msg Chat message.
   * @param {{error?: string, missing?: string[], badPicks?: string[]}} result A failed result.
   * @param {Record<string, string>} [vars] Extra words for the message.
   * @returns {void}
   */
  function explain(msg, result, vars = {}) {
    whisperError(
      msg.playerid,
      escapeForChat(
        tr(`errors.${result.error}`, {
          missing: describeMissing(result.missing || []),
          picks: (result.badPicks || []).join(', '),
          problems: (result.problems || []).join('; '),
          command: COMMAND,
          ...vars,
        })
      )
    );
  }

  /**
   * Finds the master a command names, whispering the reason when it cannot.
   *
   * @param {object} msg Chat message.
   * @param {string} ref Master reference.
   * @returns {import('./templates.js').Master|null} Master.
   */
  function masterFor(msg, ref) {
    const found = resolveMaster(ref);
    if (found.error) {
      explain(msg, found);
      return null;
    }
    return found.master;
  }

  /**
   * Finds the row a command names, whispering the reason when it cannot.
   *
   * @param {object} msg Chat message.
   * @param {string} ref Row reference.
   * @returns {{character: object, row: object}|null} The row and its character.
   */
  function rowFor(msg, ref) {
    const found = resolveRow(ref);
    if (found.error) {
      explain(msg, found);
      return null;
    }
    return found;
  }

  /**
   * Says whether a new row in a section can be given a deck button: the
   * character has a deck and its pack knows the section.
   *
   * @param {string} charId Character ID.
   * @param {string} section Section name.
   * @returns {boolean} True when it can.
   */
  function canJoinDeck(charId, section) {
    return !!getDeck(charId) && !!packFor(charId).sections?.[section];
  }

  /**
   * Builds the command a master's Create button sends for one target, with a
   * Roll20 prompt for each thing the master asks.
   *
   * @param {import('./templates.js').Master} master Master.
   * @param {object} target Target character.
   * @returns {{command?: string, blocked?: string}} The command, or the section the target has no rows in.
   */
  function createCommand(master, target) {
    const needs = requirements(master);
    let command = `${COMMAND} template create --master ${refOf(master.character, master.row)} --to ${target.id}`;
    for (const { label, options } of needs.asks) {
      const list = options.length ? `|${options.map(queryText).join('|')}` : '';
      command += ` --a ${linkKey(label)}|?{${queryText(label)}${list}}`;
    }
    for (const { key, section } of needs.picks) {
      const rows = listRows(target.id, section);
      if (rows.length === 0) {
        return { blocked: section };
      }
      if (rows.length === 1) {
        // Roll20 shows a one-option query as a text box, so the only row is used.
        command += ` --p ${key}|${rows[0].id}`;
        continue;
      }
      const choices = rows
        .map(
          (row) =>
            `${queryText(escapeQueryLabel(templateRowName(target.id, row) || row.id))},${row.id}`
        )
        .join('|');
      const tag = key.includes('#') ? ` ${key.slice(key.indexOf('#'))}` : '';
      command += ` --p ${key}|?{${queryText(tr('promptPick', { section }))}${tag}|${choices}}`;
    }
    if (canJoinDeck(target.id, master.section)) {
      command += ` --deck ?{${tr('promptDeck')}|${tr('yes')},yes|${tr('no')},no}`;
    }
    return { command };
  }

  /**
   * Shows the row templates menu: the masters, with a Create button for each
   * target character.
   *
   * @param {string} playerId Who asked.
   * @param {object[]} targets Target characters.
   * @returns {void}
   */
  function showTemplates(playerId, targets) {
    const { character, masters } = listMasters();
    const body = [];
    if (!character) {
      body.push(
        `<div>${escapeForChat(tr('noCharacter'))}</div>`,
        buildButtonGrid(
          [
            buildButton(tr('useSelected'), `${COMMAND} template character selected`),
            buildSecondaryButton(
              tr('nameIt'),
              `${COMMAND} template character ?{${tr('promptCharacter')}}`
            ),
          ],
          1
        )
      );
    } else {
      body.push(buildRow(tr('holder'), escapeForChat(character.get('name'))));
      if (masters.length === 0) {
        body.push(
          `<div>${escapeForChat(tr('noMasters', { character: character.get('name'), prefix: getSettings().masterPrefix }))}</div>`
        );
      } else if (targets.length === 0) {
        body.push(`<div>${escapeForChat(tr('selectTarget'))}</div>`);
      }
      const details = (master) =>
        buildSecondaryButton(
          tr('details'),
          `${COMMAND} template master --master ${refOf(master.character, master.row)}`
        );
      if (targets.length === 0) {
        for (const master of masters) {
          body.push(buildRow(`${master.name} (${master.section})`, details(master), true));
        }
      }
      for (const target of targets) {
        body.push(buildSectionLabel(tr('createOn', { character: target.get('name') })));
        for (const master of masters) {
          const { command, blocked } = createCommand(master, target);
          body.push(
            buildRow(
              `${master.name} (${master.section})`,
              blocked
                ? `<span style="font-size:0.85em">${escapeForChat(tr('noRowsToPick', { section: blocked }))}</span> ${details(master)}`
                : `${buildButton(tr('create'), command)} ${details(master)}`,
              true
            )
          );
        }
      }
    }
    body.push(
      buildDivider(),
      buildButtonGrid([
        buildSecondaryButton(tr('rowsMade'), `${COMMAND} template rows`),
        buildSecondaryButton(tr('menu'), COMMAND),
      ])
    );
    whisper(playerId, tr('title'), body);
  }

  /**
   * Shows one master: what it copies, what it asks, how rows are named and the
   * rows made from it.
   *
   * @param {string} playerId Who asked.
   * @param {import('./templates.js').Master} master Master.
   * @returns {void}
   */
  function showMaster(playerId, master) {
    const ref = refOf(master.character, master.row);
    const needs = requirements(master);
    const list = (items) => (items.length ? escapeForChat(items.join(', ')) : '—');
    const body = [
      buildRow(tr('holder'), escapeForChat(master.character.get('name'))),
      buildRow(tr('section'), escapeForChat(master.section)),
      buildRow(tr('fieldsCopied'), String(masterFields(master).length)),
      buildRow(tr('rowsMade'), String(trackedRows(master).length)),
      buildSectionLabel(tr('asks')),
      `<div>${escapeForChat(tr('askList'))}: ${list(needs.asks.map((a) => a.label))}</div>`,
      `<div>${escapeForChat(tr('pickList'))}: ${list(needs.picks.map((p) => p.key))}</div>`,
    ];
    if (needs.unknown.length) {
      body.push(
        `<div>${escapeForChat(tr('unknown'))} ${list(needs.unknown.map((u) => truncate(u, 40)))}</div>`
      );
    }
    body.push(
      buildSectionLabel(tr('naming')),
      `<div>${escapeForChat(master.options.name)}</div>`,
      buildButtonGrid(
        [
          buildSecondaryButton(
            tr('nameAsk'),
            `${COMMAND} template master --master ${ref} --name ask`
          ),
          ...needs.picks
            .filter((p) => !p.key.includes('#'))
            .map((p) =>
              buildSecondaryButton(
                tr('nameFromPick', { section: p.section }),
                `${COMMAND} template master --master ${ref} --name from ${p.section}`
              )
            ),
        ],
        1
      ),
      buildSectionLabel(tr('once')),
      `<div style="font-size:0.9em">${list(onceFields(master))}</div>`,
      `<div style="font-size:0.85em">${escapeForChat(tr(master.options.once ? 'onceOwn' : 'onceUsual'))}</div>`,
      buildSectionLabel(tr('skipped')),
      `<div style="font-size:0.9em">${list(skippedFields(master))}</div>`,
      `<div style="font-size:0.85em">${escapeForChat(tr(master.options.skip ? 'skipOwn' : 'skipUsual'))}</div>`,
      buildDivider(),
      buildButtonGrid([
        buildSecondaryButton(tr('rowsMade'), `${COMMAND} template rows --master ${ref}`),
        buildSecondaryButton(
          tr('preview'),
          `${COMMAND} template reapply --master ${ref} --preview`
        ),
        buildButton(tr('reapplyAll'), `${COMMAND} template reapply --master ${ref}`),
        buildSecondaryButton(tr('back'), `${COMMAND} templates`),
      ])
    );
    whisper(playerId, tr('masterTitle', { name: master.name }), body);
  }

  /**
   * Shows the rows made from masters, with their buttons.
   *
   * @param {string} playerId Who asked.
   * @param {import('./templates.js').Master} [master] Only this master's rows.
   * @returns {void}
   */
  function showRows(playerId, master) {
    const rows = trackedRows(master);
    const body = [];
    if (rows.length === 0) {
      body.push(`<div>${escapeForChat(tr('noRows'))}</div>`);
    }
    const groups = new Map();
    for (const item of rows) {
      const from = item.tracking.master;
      const key = `${from.name} (${from.character} · ${from.section})`;
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key).push(item);
    }
    let shown = 0;
    for (const [title, items] of groups) {
      body.push(buildSectionLabel(title));
      if (!masterOf(items[0].tracking)) {
        body.push(`<div style="font-size:0.85em">${escapeForChat(tr('errors.masterGone'))}</div>`);
      }
      for (const { character, row, tracking } of items) {
        if (shown >= TEMPLATE_LIST_LIMIT) {
          continue;
        }
        shown += 1;
        const ref = refOf(character, row);
        const buttons = [
          buildSecondaryButton(tr('reapply'), `${COMMAND} template reapply --row ${ref}`),
        ];
        if (!tracking.attached) {
          buttons.push(
            buildSecondaryButton(
              tr('delete'),
              `${COMMAND} template delete --row ${ref} --confirm ?{${tr('promptDelete')}|${tr('no')},no|${tr('yes')},yes}`
            )
          );
        }
        body.push(
          buildRow(
            `${character.get('name')}: ${templateRowName(character.id, row) || row.id}`,
            buttons.join(''),
            true
          )
        );
      }
    }
    if (rows.length > shown) {
      body.push(`<div>${escapeForChat(tr('more', { count: rows.length - shown }))}</div>`);
    }
    body.push(
      buildDivider(),
      buildButtonGrid([
        buildSecondaryButton(tr('previewAll'), `${COMMAND} template reapply --all --preview`),
        buildSecondaryButton(tr('back'), `${COMMAND} templates`),
      ])
    );
    whisper(playerId, tr('rowsTitle'), body);
  }

  /**
   * Works out which characters a command is for: the one named, or the
   * selected tokens.
   *
   * @param {object} msg Chat message.
   * @param {string} name A character name or ID; empty for the selected tokens.
   * @returns {object[]|null} Characters, or null when the name matches nobody.
   */
  function targetsFor(msg, name) {
    if (!toText(name)) {
      return selectedCharacters(msg);
    }
    const character = findCharacter(name);
    if (!character) {
      explain(msg, { error: 'noCharacter' });
      return null;
    }
    return [character];
  }

  /**
   * Handles `template create`: makes a row from a master on each target, and a
   * deck button for it when asked.
   *
   * @param {object} msg Chat message.
   * @param {object} parsed Parsed command.
   * @returns {void}
   */
  function handleCreate$1(msg, parsed) {
    const { flags } = parsed;
    const master = masterFor(msg, flags.master);
    const targets = master && targetsFor(msg, flags.to);
    if (!targets) {
      return;
    }
    if (targets.length === 0) {
      explain(msg, { error: 'noTarget' });
      return;
    }
    const wantsDeck = ['yes', 'true', '1', ''].includes(toText(flags.deck).toLowerCase());
    for (const target of targets) {
      const result = createRow(master, target, {
        name: flags.name,
        ask: plainKeys(parsed.ask),
        pick: parsed.pick,
      });
      if (!result.ok) {
        explain(msg, result, { character: target.get('name') });
        continue;
      }
      const vars = {
        name: escapeForChat(result.name),
        character: escapeForChat(target.get('name')),
        master: escapeForChat(master.name),
        count: result.written,
      };
      const body = [`<div>${tr('created', vars)}</div>`];
      if ('deck' in flags && wantsDeck) {
        const entry = canJoinDeck(target.id, master.section)
          ? addRowEntry(target.id, master.section, result.rowId)
          : null;
        if (entry) {
          drawDeck(target.id);
        }
        body.push(`<div>${tr(entry ? 'deckAdded' : 'deckNotAdded', vars)}</div>`);
      }
      if (result.unknown.length) {
        body.push(
          `<div style="font-size:0.85em">${escapeForChat(tr('unknown'))} ${escapeForChat(result.unknown.join(', '))}</div>`
        );
      }
      body.push(
        buildButtonGrid([
          buildSecondaryButton(
            tr('undo'),
            `${COMMAND} template delete --row ${target.id}|${master.section}|${result.rowId} --confirm yes`
          ),
          buildSecondaryButton(tr('another'), `${COMMAND} templates ${target.id}`),
        ])
      );
      whisper(msg.playerid, tr('createdTitle'), body);
    }
  }

  /**
   * Handles `template reapply`: pushes masters to the rows made from them.
   *
   * @param {object} msg Chat message.
   * @param {object} parsed Parsed command.
   * @returns {void}
   */
  function handleReapply(msg, parsed) {
    const { flags } = parsed;
    const preview = 'preview' in flags;
    const force = 'force' in flags;
    let rows;
    let again = '';
    if (toText(flags.row)) {
      const found = rowFor(msg, flags.row);
      if (!found) {
        return;
      }
      rows = [found];
      again = `--row ${refOf(found.character, found.row)}`;
    } else if (toText(flags.master)) {
      const master = masterFor(msg, flags.master);
      if (!master) {
        return;
      }
      rows = trackedRows(master);
      again = `--master ${refOf(master.character, master.row)}`;
    } else if ('all' in flags) {
      rows = trackedRows();
      again = '--all';
    } else {
      explain(msg, { error: 'reapplyWhat' });
      return;
    }
    const title = tr(preview ? 'previewTitle' : 'reapplyTitle');
    if (rows.length === 0) {
      whisper(msg.playerid, title, `<div>${escapeForChat(tr('noRows'))}</div>`);
      return;
    }
    const lines = [];
    const touched = new Set();
    let anyKept = false;
    let anyWritten = false;
    for (const { character, row } of rows) {
      const result = reapplyRow(character, row, { preview, force });
      const label = `<b>${escapeForChat(character.get('name'))}: ${escapeForChat(result.name || templateRowName(character.id, row) || row.id)}</b>`;
      if (!result.ok) {
        const reason = tr(`errors.${result.error}`, {
          missing: describeMissing(result.missing || []),
          problems: (result.problems || []).join('; '),
        });
        lines.push(`<div style="margin:3px 0">${label}<br>${escapeForChat(reason)}</div>`);
        continue;
      }
      anyKept = anyKept || result.kept.length > 0;
      anyWritten = anyWritten || result.written.length > 0;
      const parts = [];
      if (result.written.length) {
        touched.add(character.id);
        parts.push(
          `${escapeForChat(tr(preview ? 'wouldChange' : 'changed', { count: result.written.length }))}: ${escapeForChat(result.written.join(', '))}`
        );
      }
      if (result.kept.length) {
        parts.push(
          `${escapeForChat(tr('kept', { count: result.kept.length }))}: ${escapeForChat(result.kept.join(', '))}`
        );
      }
      if (parts.length === 0) {
        parts.push(escapeForChat(tr('upToDate')));
      }
      lines.push(`<div style="margin:3px 0">${label}<br>${parts.join('<br>')}</div>`);
    }
    if (!preview) {
      // Changes made by a Mod raise no events, so the decks are redrawn here.
      for (const charId of touched) {
        drawDeck(charId);
      }
    }
    const buttons = [];
    if (preview && anyWritten) {
      buttons.push(buildButton(tr('reapplyNow'), `${COMMAND} template reapply ${again}`));
    }
    if (anyKept) {
      buttons.push(
        buildSecondaryButton(
          tr('overwrite'),
          `${COMMAND} template reapply ${again} --force${preview ? ' --preview' : ''}`
        )
      );
      lines.push(`<div style="font-size:0.85em">${escapeForChat(tr('keptHint'))}</div>`);
    }
    whisper(msg.playerid, title, [...lines, buildButtonGrid(buttons)]);
  }

  /**
   * Turns the short ways of saying how rows are named into the pattern kept on
   * the master. Roll20 drops a chat button whose link holds a word, a colon and
   * another word, as every placeholder with a colon does, so the menu's buttons
   * send these words instead of the pattern itself.
   *
   * @param {string} text "ask", "from <section>", or a pattern.
   * @returns {string} The pattern.
   */
  function namePattern(text) {
    if (text.toLowerCase() === 'ask') {
      return TEMPLATE_DEFAULT_NAME;
    }
    const from = /^from\s+([^\s_#|%{},:]+)$/i.exec(text);
    return from ? `%%pick:${from[1]}|name%%` : text;
  }

  /**
   * Handles `template master`: shows a master, or changes its options.
   *
   * @param {object} msg Chat message.
   * @param {object} parsed Parsed command.
   * @returns {void}
   */
  function handleMaster(msg, parsed) {
    const { flags } = parsed;
    const master = masterFor(msg, flags.master);
    if (!master) {
      return;
    }
    const changes = {};
    if (toText(flags.name)) {
      changes.name = namePattern(toText(flags.name));
    }
    // The two field lists: "default" goes back to the usual list, "none" empties it.
    for (const key of ['skip', 'once']) {
      if (!(key in flags)) {
        continue;
      }
      const text = toText(flags[key]).toLowerCase();
      if (text === 'default' || text === '') {
        changes[key] = null;
      } else if (text === 'none') {
        changes[key] = [];
      } else {
        const items = splitList(flags[key]);
        if (!items.every((item) => /^[\w*-]+$/.test(item))) {
          explain(msg, { error: 'badSkip' });
          return;
        }
        changes[key] = items;
      }
    }
    if (Object.keys(changes).length) {
      writeMasterOptions(master, changes);
    }
    showMaster(msg.playerid, master);
  }

  /**
   * Handles `template adopt`: turns an existing row into a master.
   *
   * @param {object} msg Chat message.
   * @param {object} parsed Parsed command.
   * @returns {void}
   */
  function handleAdopt(msg, parsed) {
    const { flags } = parsed;
    const source = rowFor(msg, flags.row);
    if (!source) {
      return;
    }
    const holder = toText(flags.to) ? findCharacter(flags.to) : templateCharacter();
    if (!holder) {
      explain(msg, { error: 'noHolder' });
      return;
    }
    const name = toText(flags.as);
    if (!name) {
      explain(msg, { error: 'noAs' });
      return;
    }
    const result = adoptRow(source.character, source.row, holder, name, splitList(flags.link));
    if (!result.ok) {
      explain(msg, result, { name });
      return;
    }
    const { report } = result;
    const linked = Object.entries(report.linked)
      .map(([section, count]) => `${section} × ${count}`)
      .join(', ');
    const body = [
      `<div>${tr('adopted', {
        name: escapeForChat(name),
        character: escapeForChat(holder.get('name')),
        count: report.copied,
      })}</div>`,
      `<div>${escapeForChat(tr('adoptSelf', { count: report.self }))}</div>`,
      `<div>${escapeForChat(tr('adoptLinked', { list: linked || '—' }))}</div>`,
    ];
    if (report.left.length) {
      body.push(`<div>${escapeForChat(`${tr('adoptLeft')} ${report.left.join(', ')}`)}</div>`);
    }
    body.push(
      buildButtonGrid(
        [
          buildButton(
            tr('details'),
            `${COMMAND} template master --master ${refOf(result.master.character, result.master.row)}`
          ),
        ],
        1
      )
    );
    whisper(msg.playerid, tr('adoptedTitle'), body);
  }

  /**
   * Handles `template delete`: deletes a row a master made, and its deck button.
   *
   * @param {object} msg Chat message.
   * @param {object} parsed Parsed command.
   * @returns {void}
   */
  function handleDelete(msg, parsed) {
    const found = rowFor(msg, parsed.flags.row);
    if (!found) {
      return;
    }
    const { character, row } = found;
    const vars = {
      name: templateRowName(character.id, row) || row.id,
      character: character.get('name'),
    };
    if (toText(parsed.flags.confirm).toLowerCase() !== 'yes') {
      if (readTracking(row)) {
        whisper(msg.playerid, tr('title'), `<div>${escapeForChat(tr('notDeleted', vars))}</div>`);
      } else {
        explain(msg, { error: 'notTracked' });
      }
      return;
    }
    const result = deleteRow(character, row);
    if (!result.ok) {
      explain(msg, result, vars);
      return;
    }
    const deck = getDeck(character.id);
    const at = deck
      ? deck.entries.findIndex(
          (e) => e.kind === ENTRY_KIND.ROW && e.rowId.toLowerCase() === row.id.toLowerCase()
        )
      : -1;
    if (at >= 0) {
      deck.entries.splice(at, 1);
      drawDeck(character.id);
    }
    whisper(msg.playerid, tr('title'), `<div>${escapeForChat(tr('deleted', vars))}</div>`);
  }

  /**
   * Handles `template character`: chooses the character that holds the masters.
   *
   * @param {object} msg Chat message.
   * @param {string} name A character name or ID, or "selected".
   * @returns {void}
   */
  function handleCharacter(msg, name) {
    const selected = name.toLowerCase() === 'selected';
    const character = selected ? selectedCharacters(msg)[0] : findCharacter(name);
    if (!character) {
      explain(msg, { error: selected ? 'noTarget' : 'noCharacter' });
      return;
    }
    // A name is kept so the setting survives a copy of the game; a name the
    // settings cannot hold is kept as the character's ID.
    if (!setSetting('templateCharacter', character.get('name'))) {
      setSetting('templateCharacter', character.id);
    }
    showTemplates(msg.playerid, []);
  }

  /**
   * Handles `templates` and `template <action>` (GM).
   *
   * @param {object} msg Chat message.
   * @param {string} sub "templates" or "template".
   * @param {object} parsed Parsed command, with the words after the sub-command.
   * @returns {void}
   */
  function handleTemplates(msg, sub, parsed) {
    const action = sub === 'templates' ? 'menu' : (parsed.words.shift() || 'menu').toLowerCase();
    const rest = parsed.words.join(' ');
    switch (action) {
      case 'menu': {
        const targets = targetsFor(msg, rest);
        if (targets) {
          showTemplates(msg.playerid, targets);
        }
        return;
      }
      case 'character':
        handleCharacter(msg, rest);
        return;
      case 'master':
        handleMaster(msg, parsed);
        return;
      case 'create':
        handleCreate$1(msg, parsed);
        return;
      case 'rows': {
        const master = toText(parsed.flags.master)
          ? masterFor(msg, parsed.flags.master)
          : undefined;
        if (master !== null) {
          showRows(msg.playerid, master);
        }
        return;
      }
      case 'reapply':
        handleReapply(msg, parsed);
        return;
      case 'adopt':
        handleAdopt(msg, parsed);
        return;
      case 'delete':
        handleDelete(msg, parsed);
        return;
      default:
        explain(msg, { error: 'unknown' });
    }
  }

  // Chat commands: !actiondeck and its sub-commands.

  /**
   * Splits a command line into words and --flags. A flag's value runs to the
   * next " --", so values can hold spaces. --q may be given many times and is
   * gathered into `answers` as key|answer. Row templates do the same with --a
   * (an answer, by its label) and --p (a chosen row, by its section).
   *
   * @param {string} content Message text.
   * @returns {{command: string, words: string[], flags: Record<string, string>, answers: Record<string, string>, ask: Record<string, string>, pick: Record<string, string>}} Parts.
   */
  function parseCommand(content) {
    const [head, ...rest] = String(content ?? '').split(/\s+--/);
    const words = head.trim().split(/\s+/);
    const command = (words.shift() || '').toLowerCase();
    const flags = {};
    const answers = {};
    const ask = {};
    const pick = {};
    for (const part of rest) {
      const space = part.search(/\s/);
      const name = (space < 0 ? part : part.slice(0, space)).toLowerCase();
      const value = space < 0 ? '' : part.slice(space + 1).trim();
      if (name === 'q') {
        const bar = value.indexOf('|');
        if (bar > 0) {
          answers[value.slice(0, bar)] = value.slice(bar + 1);
        }
      } else if (name === 'a' || name === 'p') {
        const bar = value.indexOf('|');
        if (bar > 0) {
          const key = value.slice(0, bar).trim();
          if (name === 'a') {
            ask[key] = value.slice(bar + 1);
          } else {
            pick[key.toLowerCase()] = value.slice(bar + 1).trim();
          }
        }
      } else if (name) {
        flags[name] = value;
      }
    }
    return { command, words, flags, answers, ask, pick };
  }

  /**
   * Finds the character a command names, and checks the sender may see it.
   * Whispers the reason when it cannot go ahead.
   *
   * @param {object} msg Chat message.
   * @param {string} ref Character ID or name.
   * @param {boolean} [editing=false] The command changes the deck.
   * @returns {object|null} Roll20 character.
   */
  function characterFor(msg, ref, editing = false) {
    const lang = getLang();
    const character = findCharacter(ref);
    if (!character) {
      whisperError(msg.playerid, t('errors.noCharacter', lang), t('errors.noCharacterHint', lang));
      return null;
    }
    const allowed = editing ? canEdit(msg.playerid, character) : controls(msg.playerid, character);
    if (!allowed) {
      whisperError(
        msg.playerid,
        t(editing ? 'errors.notAllowed' : 'errors.notYours', lang, {
          character: character.get('name'),
        })
      );
      return null;
    }
    return character;
  }

  /**
   * Handles `create`: makes decks for the named character or the selected
   * tokens, filled from the sheet.
   *
   * @param {object} msg Chat message.
   * @param {string[]} words Words after the sub-command.
   * @returns {void}
   */
  function handleCreate(msg, words) {
    const lang = getLang();
    const characters =
      words.length > 0 ? [findCharacter(words.join(' '))] : selectedCharacters(msg);
    const made = [];
    for (const character of characters.filter(Boolean)) {
      if (!canEdit(msg.playerid, character)) {
        continue;
      }
      getDeck(character.id, true);
      scanSheet(character.id);
      drawDeck(character.id);
      made.push(character);
    }
    if (made.length === 0) {
      whisperError(msg.playerid, t('errors.noCharacter', lang), t('errors.noCharacterHint', lang));
      return;
    }
    for (const character of made) {
      showDeckMenu(msg, character);
    }
  }

  /**
   * Handles `add <character> ...`: the wizard's steps.
   *
   * @param {object} msg Chat message.
   * @param {object} character Roll20 character.
   * @param {string[]} words Words after the character.
   * @param {Record<string, string>} flags Flags.
   * @returns {void}
   */
  function handleAdd(msg, character, words, flags) {
    const lang = getLang();
    const id = character.id;
    const [what, a, b] = words;
    const pack = packFor(id);
    let entry = null;
    if (!what) {
      showAddMenu(msg, character);
      return;
    }
    if (what === 'rows') {
      showRows$1(msg, character, a);
      return;
    }
    if (what === 'items') {
      showItems(msg, character);
      return;
    }
    if (what === 'checks') {
      showChecks(msg, character, a);
      return;
    }
    if (what === 'row') {
      entry = addRowEntry(id, a, b);
    } else if (what === 'check') {
      entry = addCheckEntry(id, a);
    } else if (what === 'resource' && pack.resources[a]) {
      const def = pack.resources[a];
      entry = addResourceEntry(id, {
        attr: a,
        label: def.label,
        min: def.min ?? 0,
        max: def.maxFromSheet ? null : (def.max ?? null),
      });
    } else if (what === 'item') {
      const item = listItems(id).find((i) => i.rowId === a);
      entry = item && addResourceEntry(id, { attr: item.attr, label: item.name, group: 'Items' });
    } else if (what === 'attr' && toText(flags.attr)) {
      entry = addResourceEntry(id, {
        attr: toText(flags.attr),
        label: toText(flags.label) || toText(flags.attr),
      });
    } else if (what === 'command' && toText(flags.cmd)) {
      entry = addCommandEntry(id, toText(flags.label) || toText(flags.cmd), toText(flags.cmd));
    }
    if (!entry) {
      whisperError(msg.playerid, t('errors.cannotAdd', lang));
      return;
    }
    drawDeck(id);
    whisper(
      msg.playerid,
      SCRIPT_NAME,
      t('messages.added', lang, { name: escapeForChat(entryLabel(id, entry)) })
    );
    if (what === 'row') {
      showRows$1(msg, character, a);
    } else if (what === 'check') {
      showChecks(msg, character, pack.checks[a]?.group || 'Checks');
    }
  }

  /**
   * Handles the commands that change one entry.
   *
   * @param {object} msg Chat message.
   * @param {string} sub Sub-command.
   * @param {object} character Roll20 character.
   * @param {string[]} words Words after the character.
   * @param {Record<string, string>} flags Flags.
   * @returns {void}
   */
  function handleEntry(msg, sub, character, words, flags) {
    const lang = getLang();
    const id = character.id;
    const deck = getDeck(id);
    const entry = getEntry(id, words[0]);
    if (!deck || !entry) {
      whisperError(msg.playerid, t('errors.noEntry', lang), t('errors.noEntryHint', lang));
      return;
    }
    const arg = toText(words[1]);
    if (sub === 'entry') {
      showEntry(msg, character, entry);
      return;
    }
    if (sub === 'remove') {
      // The button's macros are kept while it can still be put back with Undo.
      for (const gone of removeEntry(id, entry)) {
        removeMacrosFor(gone.charId, gone.entry.id);
      }
      drawDeck(id);
      showDeckMenu(msg, character);
      return;
    }
    if (sub === 'ammo') {
      if (!arg) {
        showItems(msg, character, entry.id);
        return;
      }
      const item = listItems(id).find((i) => i.rowId === arg);
      if (arg === 'own' && ownQuantityAttr(id, entry)) {
        // The row counts itself down, as a bomb does.
        entry.ammoAttr = ownQuantityAttr(id, entry);
        entry.ammoLabel = entryLabel(id, entry);
      } else {
        entry.ammoAttr = item ? item.attr : '';
        entry.ammoLabel = item ? item.name : '';
      }
    } else if (sub === 'convert' || sub === 'revert') {
      if (!playerIsGM(msg.playerid) || entry.kind !== ENTRY_KIND.ROW) {
        whisperError(msg.playerid, t('errors.gmOnly', lang));
        return;
      }
      const done = sub === 'convert' ? convertRow(id, entry, arg) : revertRow(id, entry);
      if (!done) {
        whisperError(msg.playerid, t('errors.cannotConvert', lang));
        return;
      }
      whisper(
        msg.playerid,
        SCRIPT_NAME,
        t(sub === 'convert' ? 'messages.converted' : 'messages.reverted', lang, {
          name: escapeForChat(entryLabel(id, entry)),
        })
      );
    } else if (
      sub === 'mode' &&
      (entry.kind === ENTRY_KIND.ROW || entry.kind === ENTRY_KIND.CHECK)
    ) {
      entry.mode = arg === ENTRY_MODE.SHEET ? ENTRY_MODE.SHEET : ENTRY_MODE.CARD;
    } else if (sub === 'target' && entry.kind === ENTRY_KIND.ROW) {
      entry.target = arg === 'on';
    } else if (sub === 'likesection') {
      const changed = applyToSection(id, entry);
      whisper(msg.playerid, SCRIPT_NAME, t('messages.sectionSet', lang, { count: changed }));
    } else if (sub === 'rename') {
      entry.label = toText(flags.label);
    } else if (sub === 'group') {
      entry.group = toText(flags.label);
    } else if (sub === 'move') {
      // Moves past the next button of the same section, so the move always shows.
      const from = deck.entries.indexOf(entry);
      const step = arg === 'up' ? -1 : 1;
      let to = from + step;
      while (deck.entries[to] && deck.entries[to].group !== entry.group) {
        to += step;
      }
      if (deck.entries[to]) {
        deck.entries.splice(from, 1);
        deck.entries.splice(to, 0, entry);
      }
    }
    drawDeck(id);
    showEntry(msg, character, entry);
  }

  /**
   * Handles a chat message.
   *
   * @param {object} msg Chat message.
   * @returns {void}
   */
  function handleChat(msg) {
    if (msg.type !== 'api') {
      return;
    }
    const { command, words, flags, answers, ask, pick } = parseCommand(msg.content);
    if (command !== COMMAND) {
      return;
    }
    // Commands sent by other Mods have no player, so they run as the GM would.
    const fromMod = msg.playerid === API_PLAYER_ID;
    const lang = getLang();
    const isGm = fromMod || playerIsGM(msg.playerid);
    const sub = (words.shift() || 'menu').toLowerCase();

    switch (sub) {
      case 'menu':
        showMenu(msg);
        return;
      case 'help':
        showHelp(msg.playerid);
        return;
      case 'settings':
      case 'set': {
        if (!isGm) {
          whisperError(msg.playerid, t('errors.gmOnly', lang));
          return;
        }
        if (sub === 'set') {
          const [key, ...value] = words;
          const unknownPack =
            key === 'pack' && value.join(' ') !== 'auto' && !allPacks()[value.join(' ')];
          if (unknownPack || !setSetting(key, value.join(' '))) {
            whisperError(msg.playerid, t('errors.badSetting', lang));
            return;
          }
          if (key === 'language') {
            installHandouts();
          }
          Object.keys(getState().decks).forEach(drawDeck);
          Object.keys(getState().shared).forEach(drawShared);
        }
        showSettings(msg.playerid);
        return;
      }
      case 'create':
        handleCreate(msg, words);
        return;
      case 'rebuild': {
        const all = !words[0] || words[0].toLowerCase() === 'all';
        const ids = all ? Object.keys(getState().decks) : [findCharacter(words.join(' '))?.id];
        const drawn = ids.filter((id) => {
          const character = id && getObj('character', id);
          return character && controls(msg.playerid, character) && drawDeck(id);
        });
        whisper(msg.playerid, SCRIPT_NAME, t('messages.rebuilt', lang, { count: drawn.length }));
        return;
      }
      case 'pack': {
        if (!isGm) {
          whisperError(msg.playerid, t('errors.gmOnly', lang));
          return;
        }
        const [action, id] = words;
        if (action === 'export') {
          const handout = exportPack(id);
          if (handout) {
            whisper(
              msg.playerid,
              SCRIPT_NAME,
              t('messages.packExported', lang, { name: escapeForChat(handout.get('name')) })
            );
          } else {
            whisperError(msg.playerid, t('errors.noPack', lang));
          }
        } else if (action === 'load') {
          importPack(toText(id), (result) => {
            if (result.pack) {
              Object.keys(getState().decks).forEach(drawDeck);
              whisper(
                msg.playerid,
                SCRIPT_NAME,
                t('messages.packLoaded', lang, { name: escapeForChat(result.pack.name) })
              );
            } else {
              whisperError(
                msg.playerid,
                t('errors.badPack', lang, { problem: result.error }),
                t('errors.badPackHint', lang)
              );
            }
          });
        } else if (action === 'remove') {
          if (removePack(id)) {
            Object.keys(getState().decks).forEach(drawDeck);
          }
          showPacks(msg.playerid);
        } else {
          showPacks(msg.playerid);
        }
        return;
      }
      case 'shared':
        if (isGm) {
          handleShared(msg, words, flags);
        } else {
          whisperError(msg.playerid, t('errors.gmOnly', lang));
        }
        return;
      case 'templates':
      case 'template':
        if (isGm) {
          handleTemplates(msg, sub, { words, flags, ask, pick });
        } else {
          whisperError(msg.playerid, t('errors.gmOnly', lang));
        }
        return;
      case 'macros':
        if (isGm) {
          showMacros(msg.playerid);
        } else {
          whisperError(msg.playerid, t('errors.gmOnly', lang));
        }
        return;
      case 'macro': {
        if (words[0] === 'remove') {
          if (isGm && removeMacro(words[1])) {
            showMacros(msg.playerid);
          }
          return;
        }
        const character = characterFor(msg, words[0]);
        if (character) {
          createMacro(msg, character.id, words[1], words[2] === 'action' ? 'action' : 'macro');
        }
        return;
      }
      case 'use':
        useEntry(msg, words[0], words[1], toText(flags.v), answers, toText(flags.t));
        return;
      case 'adjust':
        adjustEntry(msg, words[0], words[1], words[2]);
        return;
    }

    // Everything else names a character first.
    const editing = !['deck', 'show'].includes(sub);
    // A character can be named with spaces: take the longest run of words that names one.
    let nameWords = 1;
    for (let n = words.length; n > 1; n -= 1) {
      if (findCharacter(words.slice(0, n).join(' '))) {
        nameWords = n;
        break;
      }
    }
    const character = characterFor(msg, words.splice(0, nameWords).join(' '), editing);
    if (!character) {
      return;
    }
    switch (sub) {
      case 'deck':
        showDeckMenu(msg, character);
        return;
      case 'show':
        showDeckInChat(msg, character);
        return;
      case 'scan': {
        getDeck(character.id, true);
        const added = scanSheet(character.id, toText(words[0]) || undefined);
        drawDeck(character.id);
        whisper(msg.playerid, SCRIPT_NAME, t('messages.scanned', lang, { count: added }));
        showDeckMenu(msg, character);
        return;
      }
      case 'add':
        getDeck(character.id, true);
        handleAdd(msg, character, words, flags);
        return;
      case 'delete':
        if (words[0] === 'yes') {
          removeMacrosFor(character.id);
          removeDeckHandout(character.id);
          dropDeck(character.id);
          whisper(
            msg.playerid,
            SCRIPT_NAME,
            t('messages.deleted', lang, { character: escapeForChat(character.get('name')) })
          );
        }
        return;
      case 'copy': {
        const to = findCharacter(toText(flags.to));
        if (!to || !canEdit(msg.playerid, to) || !getDeck(character.id)) {
          whisperError(
            msg.playerid,
            t('errors.noCharacter', lang),
            t('errors.noCharacterHint', lang)
          );
          return;
        }
        const result = copyDeck(character.id, to.id);
        drawDeck(to.id);
        whisper(
          msg.playerid,
          SCRIPT_NAME,
          t(result.missing.length ? 'messages.copiedSome' : 'messages.copied', lang, {
            count: result.copied,
            character: escapeForChat(to.get('name')),
            missing: escapeForChat(result.missing.join(', ')),
          })
        );
        showDeckMenu(msg, to);
        return;
      }
      case 'undo': {
        const entry = undoRemove(character.id);
        if (entry) {
          drawDeck(character.id);
        }
        showDeckMenu(msg, character);
        return;
      }
      case 'entry':
      case 'remove':
      case 'convert':
      case 'revert':
      case 'target':
      case 'likesection':
      case 'ammo':
      case 'mode':
      case 'rename':
      case 'group':
      case 'move':
        handleEntry(msg, sub, character, words, flags);
        return;
      default:
        whisperError(msg.playerid, t('errors.unknown', lang, { command: COMMAND }));
    }
  }

  // ActionDeck: start-up, event wiring and the public ActionDeck object.

  let started = false;

  /**
   * Wraps an event handler so one failure is logged instead of stopping the sandbox.
   *
   * @param {string} label Where the failure happened.
   * @param {Function} fn Handler.
   * @returns {Function} Wrapped handler.
   */
  function guarded(label, fn) {
    return (...args) => {
      try {
        fn(...args);
      } catch (e) {
        log(`ActionDeck: ${label} failed: ${e?.stack || e}`);
      }
    };
  }

  /**
   * Says whether a change to an attribute alters what a deck shows: a counter,
   * an entry's ammunition, or the name of a row on the deck.
   *
   * @param {string} charId Character ID.
   * @param {string} name Attribute name.
   * @returns {boolean} True when the deck should be redrawn.
   */
  function affectsDeck(charId, name) {
    const lower = String(name || '').toLowerCase();
    const row = parseRowAttr(name);
    const pack = packFor(charId);
    return getDeck(charId).entries.some((entry) => {
      if (entry.kind === ENTRY_KIND.RESOURCE) {
        return entry.attr.toLowerCase() === lower;
      }
      if (entry.kind !== ENTRY_KIND.ROW) {
        return false;
      }
      if (entry.ammoAttr && entry.ammoAttr.toLowerCase() === lower) {
        return true;
      }
      // The row's name, or a field that decides which of its buttons are shown.
      const section = pack.sections[entry.section];
      return (
        !!row &&
        !!section &&
        row.rowId.toLowerCase() === entry.rowId.toLowerCase() &&
        (row.field === section.nameField || section.buttons.some((b) => b.when === row.field))
      );
    });
  }

  /**
   * Handles a sheet change: forgets remembered values and redraws the deck
   * when what it shows has changed.
   *
   * @param {object} attr Roll20 attribute.
   * @returns {void}
   */
  function handleAttribute(attr) {
    const charId = attr.get('_characterid');
    forgetAttrs(charId);
    if (getDeck(charId) && affectsDeck(charId, attr.get('name'))) {
      scheduleDraw(charId);
    }
  }

  /**
   * Handles a new attribute: when it names a new row in a section the deck
   * already draws from, adds a button for it, or asks the GM, as set.
   *
   * @param {object} attr Roll20 attribute.
   * @returns {void}
   */
  function handleNewAttribute(attr) {
    handleAttribute(attr);
    const charId = attr.get('_characterid');
    const deck = getDeck(charId);
    const row = parseRowAttr(attr.get('name'));
    const mode = getSettings().deckSync;
    if (!deck || !row || mode === 'off') {
      return;
    }
    const section = packFor(charId).sections[row.section];
    const drawsFrom = deck.entries.some(
      (e) => e.kind === ENTRY_KIND.ROW && e.section === row.section
    );
    const known = deck.entries.some(
      (e) => e.kind === ENTRY_KIND.ROW && e.rowId.toLowerCase() === row.rowId.toLowerCase()
    );
    if (!section || row.field !== section.nameField || !drawsFrom || known) {
      return;
    }
    const lang = getLang();
    const character = getObj('character', charId);
    const vars = {
      name: escapeForChat(String(attr.get('current') || '?')),
      character: escapeForChat(character?.get('name') || '?'),
    };
    if (mode === 'auto') {
      if (addRowEntry(charId, row.section, row.rowId)) {
        scheduleDraw(charId);
        whisper(null, SCRIPT_NAME, t('messages.rowAdded', lang, vars));
      }
      return;
    }
    whisper(null, SCRIPT_NAME, [
      `<div>${t('messages.rowFound', lang, vars)}</div>`,
      buildButton(
        t('buttons.addThis', lang),
        `${COMMAND} add ${charId} row ${row.section} ${row.rowId}`
      ),
    ]);
  }

  /**
   * Starts ActionDeck once Roll20 is ready.
   *
   * @returns {void}
   */
  function start() {
    if (started) {
      return;
    }
    started = true;
    const { fresh } = initialiseState();
    on('chat:message', guarded('chat:message', handleChat));
    on('chat:message', guarded('outcome', watchForOutcome));
    on('change:attribute', guarded('change:attribute', handleAttribute));
    on('add:attribute', guarded('add:attribute', handleNewAttribute));
    on('destroy:attribute', guarded('destroy:attribute', handleAttribute));
    on(
      'change:character',
      guarded('change:character', (character) => {
        if (getDeck(character.id)) {
          scheduleDraw(character.id);
        }
      })
    );
    on(
      'destroy:character',
      guarded('destroy:character', (character) => {
        if (getDeck(character.id)) {
          removeMacrosFor(character.id);
          removeDeckHandout(character.id);
          dropDeck(character.id);
        }
      })
    );
    // Changes made by other Mods raise no events. ChatSetAttr tells its observers,
    // so decks follow the changes it makes.
    if (typeof ChatSetAttr !== 'undefined' && typeof ChatSetAttr.registerObserver === 'function') {
      for (const event of ['add', 'change', 'destroy']) {
        ChatSetAttr.registerObserver(event, guarded('ChatSetAttr', handleAttribute));
      }
    }
    installHandouts();
    Object.keys(getState().decks).forEach(guarded('draw', drawDeck));
    Object.keys(getState().shared).forEach(guarded('draw', drawShared));

    log(`-=> ${SCRIPT_NAME} v${SCRIPT_VERSION} [Updated: ${SCRIPT_LAST_UPDATED}] <=-`);
    if (fresh) {
      const lang = getLang();
      whisper(
        null,
        t('titles.ready', lang),
        `<div>${t('messages.readyHint', lang, { command: COMMAND })}</div>`
      );
    }
  }

  on('ready', start);

  /** The public ActionDeck object, for other Mods. */
  globalThis.ActionDeck = {
    version: SCRIPT_VERSION,
    /** Redraws a character's deck. */
    redraw: (charId) => !!drawDeck(charId),
    /** Says whether a character has a deck. */
    hasDeck: (charId) => !!getDeck(charId),
  };
})();
