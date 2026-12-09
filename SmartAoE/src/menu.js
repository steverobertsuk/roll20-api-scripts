// ————— MENU, SETTINGS, SPELL TEMPLATES AND HELP COMMANDS —————
// `!smartaoe menu | spells | spell | set | help` (and `!smarthelp`). A `!smartaoe` with --parameters still creates
// an AoE (create.js).

import {
  buildButton,
  buildButtonGrid,
  buildCard,
  buildLine,
  buildNote,
  buildRow,
  buildSecondaryButton,
  buildSectionLabel,
  chatText,
  sayError,
  sayLine,
} from './chat.js';
import {
  COLOR_ACCENT,
  COLOR_CARD_BG_BOTTOM,
  COMMAND,
  HANDOUT_HELP_NAME,
  scriptName,
  SETTINGS,
  SPELL_RULES_OPTIONS,
} from './constants.js';
import { handleCreateAoeCommand } from './create.js';
import { getCaller, installHandout, spellShapeText } from './help.js';
import { LOCALE_DEFINITIONS } from './i18n.js';
import { resetLinks } from './links.js';
import { buildGeneratorMacroText } from './install.js';
import { findSpellTemplate, SPELL_TEMPLATES, spellParameterLines, spellsForRules } from './spells.js';
import { getConfig, resetConfig, setConfigValue } from './state.js';
import { escapeHtml, queryText, tr } from './text.js';

/** Name of the GM macro that opens the spell templates menu. */
export const SPELL_MACRO_NAME = 'AoESpells';

/** Lists the spell templates menu can show, besides a rules edition. */
const SPELL_LISTS = new Set(['2014', '2024', 'tce', 'all']);

/**
 * Sends a card to the caller of a command.
 *
 * @param {string} whisperString - '/w "name"', '/w gm' or ''.
 * @param {string} title - Card title.
 * @param {string[]} parts - Body HTML parts.
 * @returns {void}
 */
const sayCard = function (whisperString, title, parts) {
  sendChat(scriptName, `${whisperString} ${buildCard(title, parts.join(''))}`.trim(), null, { noarchive: true });
};

/**
 * Whether the command came from a GM (or from another Mod).
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {boolean} True for a GM or the API.
 */
const fromGM = (msg) => msg.playerid === 'API' || playerIsGM(msg.playerid);

/**
 * The words after `!smartaoe` (or another command word).
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {string[]} Words, the sub-command first.
 */
const commandWords = (msg) => msg.content.trim().split(/\s+/).slice(1);

/**
 * A button that opens the Help handout, or runs `help` when the handout is missing.
 *
 * @returns {string} HTML anchor.
 */
export const helpButton = function () {
  const handout = findObjs({ _type: 'handout', name: HANDOUT_HELP_NAME })[0];
  const target = handout ? `http://journal.roll20.net/handout/${handout.id}` : `${COMMAND} help`;
  return buildSecondaryButton(tr('buttons.help'), target);
};

/**
 * Sends the main menu: spell templates, the plain shapes macro, settings and help.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const sendMainMenu = function (msg) {
  const { whisperString } = getCaller(msg, '/w gm');
  const gm = fromGM(msg);
  const parts = [
    `<div>${chatText(tr('menu.body'))}</div>`,
    buildButtonGrid(
      [
        buildButton(tr('buttons.spells'), `${COMMAND} spells`),
        buildSecondaryButton(tr('buttons.generator'), `${COMMAND} shapes`),
        helpButton(),
        gm ? buildSecondaryButton(tr('buttons.settings'), `${COMMAND} set`) : '',
      ],
      2,
    ),
  ];
  if (gm) {
    parts.push(
      buildSectionLabel(tr('menu.tools')),
      buildButtonGrid(
        [
          buildSecondaryButton(tr('buttons.macro'), `${COMMAND} spells macro`),
          buildSecondaryButton(
            tr('buttons.clearCache'),
            `!smartclearcache ?{${queryText(tr('menu.clearConfirm'))}|NO}`,
          ),
        ],
        2,
      ),
    );
  }
  sayCard(whisperString, tr('titles.menu'), parts);
};

/**
 * Sends the settings menu (GM only).
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const sendSettingsMenu = function (msg) {
  const { whisperString } = getCaller(msg, '/w gm');
  const config = getConfig();
  const rows = SETTINGS.map(([key, kind]) => {
    const value = config[key];
    const label = tr(`settings.${key}.label`);
    const ask = (choices) => `${COMMAND} set ${key} ?{${queryText(label)}|${choices}}`;
    let control;
    if (kind === 'boolean') {
      control = buildSecondaryButton(
        tr(value ? 'values.on' : 'values.off'),
        `${COMMAND} set ${key} ${value ? 'off' : 'on'}`,
      );
    } else if (kind === 'locale') {
      const options = LOCALE_DEFINITIONS.map((l) => `${queryText(l.nativeName || l.name)},${l.code}`).join('|');
      control = buildSecondaryButton(value, ask(options));
    } else {
      const optionLabel = (o) => tr(`settings.${key}.options.${o}`);
      const options = kind.map((o) => `${queryText(optionLabel(o))},${o}`).join('|');
      control = buildSecondaryButton(optionLabel(value), ask(options));
    }
    return buildRow(label, control, true);
  });
  sayCard(whisperString, tr('titles.settings'), [
    ...rows,
    buildButtonGrid([buildButton(tr('buttons.menu'), `${COMMAND} menu`), helpButton()], 2),
  ]);
};

/**
 * Handles `!smartaoe set [<setting> <value>]` (GM only): shows the settings, or changes one and shows them again.
 * Changing the language or the spell rules rebuilds the Help handout.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const handleSetCommand = function (msg) {
  const { whisperString } = getCaller(msg, '/w gm');
  if (!fromGM(msg)) {
    sayError(whisperString, tr('errors.gmOnly'));
    return;
  }
  const [, key, ...rest] = commandWords(msg);
  if (key === 'reset') {
    resetConfig();
    installHandout();
  } else if (key) {
    const value = rest.join(' ');
    if (!setConfigValue(key, value).ok) {
      sayError(whisperString, `${tr('errors.badSetting', { key, value })} ${tr('errors.badSettingHint')}`);
      return;
    }
    if (key === 'language' || key === 'spellRules') installHandout();
  }
  sendSettingsMenu(msg);
};

/**
 * Builds one spell template's button for the menu: its name (⟳ when it lasts) and its shape as the tooltip.
 *
 * @param {object} spell - Template.
 * @param {string} rules - '2014' or '2024'.
 * @returns {string} HTML anchor.
 */
const spellButton = function (spell, rules) {
  const html = buildSecondaryButton(`${spell.name}${spell.lasting ? ' ⟳' : ''}`, `${COMMAND} spell ${spell.key}`);
  return html.replace('<a ', `<a title="${escapeHtml(spellShapeText(spell, rules, getConfig().language))}" `);
};

/**
 * Sends the spell templates menu for a list: a rules edition (its Player's Handbook and Tasha's), Tasha's alone, or
 * every book.
 *
 * @param {object} msg - Roll20 chat message.
 * @param {string} [list] - '2014', '2024', 'tce' or 'all' (default: the spellRules setting).
 * @returns {void}
 */
export const sendSpellsMenu = function (msg, list) {
  const { whisperString } = getCaller(msg, '/w gm');
  const rules = getConfig().spellRules;
  const chosen = SPELL_LISTS.has(list) ? list : rules;
  let spells;
  if (chosen === 'all') spells = SPELL_TEMPLATES;
  else if (chosen === 'tce') spells = SPELL_TEMPLATES.filter((s) => s.books.includes('tce'));
  else spells = spellsForRules(chosen);
  const shownRules = SPELL_RULES_OPTIONS.includes(chosen) ? chosen : rules;
  const listName = chosen === 'tce' ? tr('spells.books.tce') : tr(`spells.lists.${chosen}`);
  sayCard(whisperString, tr('titles.spells'), [
    `<div>${chatText(tr('spells.intro'))}</div>`,
    buildNote(tr('spells.listFor', { list: listName })),
    buildButtonGrid(
      spells.map((s) => spellButton(s, shownRules)),
      2,
    ),
    buildButtonGrid(
      [
        buildSecondaryButton(tr('buttons.rules2024'), `${COMMAND} spells 2024`),
        buildSecondaryButton(tr('buttons.rules2014'), `${COMMAND} spells 2014`),
        buildSecondaryButton(tr('spells.books.tce'), `${COMMAND} spells tce`),
        buildSecondaryButton(tr('buttons.allBooks'), `${COMMAND} spells all`),
      ],
      4,
    ),
  ]);
};

/**
 * Creates or updates the GM's AoESpells macro, which opens the spell templates menu.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const makeSpellMacro = function (msg) {
  const { whisperString } = getCaller(msg, '/w gm');
  if (!fromGM(msg)) {
    sayError(whisperString, tr('errors.gmOnly'));
    return;
  }
  const action = `${COMMAND} spells`;
  const existing = findObjs({ _type: 'macro', name: SPELL_MACRO_NAME })[0];
  if (existing) {
    existing.set('action', action);
    sayLine(whisperString, tr('spells.macroUpdated', { macro: SPELL_MACRO_NAME }));
    return;
  }
  const playerid =
    msg.playerid === 'API' ? findObjs({ _type: 'player' }).find((p) => playerIsGM(p.id))?.id : msg.playerid;
  if (!playerid) return;
  createObj('macro', { playerid, name: SPELL_MACRO_NAME, visibleto: playerid, action, istokenaction: true });
  sayLine(whisperString, tr('spells.macroMade', { macro: SPELL_MACRO_NAME }));
};

/**
 * Handles `!smartaoe spells [2014|2024|tce|all|macro]`.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const handleSpellsCommand = function (msg) {
  const [, list] = commandWords(msg);
  if (list?.toLowerCase() === 'macro') {
    makeSpellMacro(msg);
    return;
  }
  sendSpellsMenu(msg, list?.toLowerCase());
};

/**
 * Handles `!smartaoe spell <name> [--param|value …]`: creates the template's AoE for the selected token, with the
 * extra parameters after the template's own (so they can replace them).
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleSpellCommand = async function (msg) {
  const { whisperString } = getCaller(msg);
  const rest = msg.content.trim().replace(/^\S+\s+spell\s*/i, '');
  const flag = rest.indexOf('--');
  const name = (flag === -1 ? rest : rest.slice(0, flag)).trim();
  const extra = flag === -1 ? '' : rest.slice(flag);
  const spell = findSpellTemplate(name);
  if (!spell) {
    sayError(whisperString, tr('spells.unknown', { name }));
    return;
  }
  //one line: the parser only unwraps {{ }} that has no line breaks inside
  const params = spellParameterLines(spell, getConfig().spellRules).join(' ');
  await handleCreateAoeCommand({ ...msg, content: `${COMMAND} ${params} ${extra}`.trim() });
};

/**
 * Handles `!smartaoe help` and `!smarthelp`: rebuilds the help handout and whispers the caller a link to it.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const handleHelpCommand = function (msg) {
  const { whisperString } = getCaller(msg, '/w gm');
  const handout = installHandout();
  if (!handout) {
    sayError(whisperString, tr('messages.helpMissing'));
    return;
  }
  const link = `<a href="http://journal.roll20.net/handout/${handout.id}" style="color:${COLOR_ACCENT};background:${COLOR_CARD_BG_BOTTOM}">${chatText(tr('messages.helpLink'))}</a>`;
  sendChat(scriptName, `${whisperString} ${buildLine(link)}`.trim(), null, { noarchive: true });
};

/**
 * Handles `!smartclearcache`. Resets SmartAoE's links, unlinking every AoE in the campaign (existing paths and control
 * tokens are left on the board), and tells the caller. From the menu's button the GM must type YES first.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const handleClearCacheCommand = function (msg) {
  const { whisperString } = getCaller(msg);
  const [answer] = commandWords(msg);
  if (answer !== undefined && answer.toUpperCase() !== 'YES') return;
  resetLinks();
  sayLine(whisperString, tr('messages.cacheCleared'));
};

/**
 * Handles `!smartaoe shapes`: whispers the AoE Generator menu of plain shapes (the same as the AoEGenerator macro).
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {void}
 */
export const sendShapesMenu = function (msg) {
  const { whisperString } = getCaller(msg, '/w gm');
  sendChat(scriptName, buildGeneratorMacroText().replace(/^\/w gm/, whisperString || '/w gm'), null, {
    noarchive: true,
  });
};

/** Sub-commands of `!smartaoe`, matched on the first word after it. */
export const SUB_COMMANDS = {
  menu: sendMainMenu,
  shapes: sendShapesMenu,
  spells: handleSpellsCommand,
  spell: handleSpellCommand,
  set: handleSetCommand,
  settings: handleSetCommand,
  help: handleHelpCommand,
};

/**
 * The `!smartaoe` sub-command a message asks for, if any.
 *
 * @param {string} content - Lower-cased message text.
 * @returns {Function|undefined} Its handler.
 */
export const findSubCommand = function (content) {
  const m = /^!smartaoe\s+([a-z]+)(?:\s|$)/.exec(content);
  return m && Object.hasOwn(SUB_COMMANDS, m[1]) ? SUB_COMMANDS[m[1]] : undefined;
};
