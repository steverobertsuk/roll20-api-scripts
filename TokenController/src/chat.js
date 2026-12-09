import {
  COLOR_ACCENT,
  COLOR_BORDER,
  COLOR_BUTTON_ALT_BG,
  COLOR_BUTTON_ALT_BORDER,
  COLOR_BUTTON_BG,
  COLOR_BUTTON_TEXT,
  COLOR_CARD_BG_BOTTOM,
  COLOR_CARD_BG_TOP,
  COLOR_ERROR_BG,
  COLOR_ERROR_BORDER,
  COLOR_ERROR_TEXT,
  COLOR_HEADER_BG,
  COLOR_HEADER_TEXT,
  COLOR_MUTED,
  COLOR_TEXT,
  COLOR_WARNING_BG,
  COLOR_WARNING_BORDER,
  COLOR_WARNING_TEXT,
  HANDOUT_ICON,
  SCRIPT_NAME,
} from './constants.js';
import { escapeHtml } from './utils.js';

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

// The Mod's icon at the left of every card header (house style).
const CHAT_ICON_STYLE =
  'width:18px;height:18px;vertical-align:middle;margin:-2px 6px 0 0;border:none;border-radius:3px';

// A one-line message: a small box with its own background and text colour, so
// it reads the same in Roll20's light and dark themes.
const LINE_STYLE = [
  `border:1px solid ${COLOR_BORDER}`,
  `border-left:3px solid ${COLOR_ACCENT}`,
  'border-radius:3px',
  'padding:3px 6px',
  'margin:2px 0',
  `background:${COLOR_CARD_BG_BOTTOM}`,
  `color:${COLOR_TEXT}`,
  'font-size:0.92em',
].join(';');

// A button's look (colours, border, corners, text size). Both kinds have the
// same width of border, so they are the same height.
const BUTTON_LOOK = [
  `background:${COLOR_BUTTON_BG}`,
  `color:${COLOR_BUTTON_TEXT}`,
  `border:1px solid ${COLOR_BUTTON_BG}`,
  'border-radius:3px',
  'font-size:0.9em',
].join(';');

const BUTTON_SECONDARY_LOOK = [
  `background:${COLOR_BUTTON_ALT_BG}`,
  `color:${COLOR_TEXT}`,
  `border:1px solid ${COLOR_BUTTON_ALT_BORDER}`,
  'border-radius:3px',
  'font-size:0.9em',
].join(';');

const BUTTON_TEXT_COLOR = {
  [BUTTON_LOOK]: COLOR_BUTTON_TEXT,
  [BUTTON_SECONDARY_LOOK]: COLOR_TEXT,
};

// How a button sits on its own in a line of text.
const BUTTON_INLINE_LAYOUT =
  'padding:2px 7px;text-decoration:none;display:inline-block;margin:1px 2px';

const BUTTON_STYLE = `${BUTTON_LOOK};${BUTTON_INLINE_LAYOUT}`;
const BUTTON_SECONDARY_STYLE = `${BUTTON_SECONDARY_LOOK};${BUTTON_INLINE_LAYOUT}`;

// Buttons in a grid or a row: each table cell is the button (it carries the
// look), so every button in a table row is as tall as the tallest, and its
// width comes from the cell, never from its text. Long labels wrap inside.
const BUTTON_TABLE_STYLE =
  'width:100%;border-collapse:separate;border-spacing:3px;table-layout:fixed;margin:0;border:none';
const BUTTON_CELL_LAYOUT = 'padding:0;text-align:center;vertical-align:middle';
// Roll20 gives chat links its own button look (pink, white border) unless the
// link sets its own, so the link is made see-through over the cell's look.
const BUTTON_ANCHOR_LAYOUT = [
  'display:block',
  'background:transparent',
  'border:none',
  'border-radius:0',
  'margin:0',
  'padding:2px 4px',
  'font-weight:normal',
  'text-decoration:none',
  'overflow-wrap:anywhere',
].join(';');

// The share of a label-and-button row that its buttons take. Every such row
// in a card uses the same share, so the buttons form one straight column.
const ROW_BUTTON_SHARE = 44;

const BUTTON_PATTERN = /^<a href="([^"]*)" style="([^"]*)">([\s\S]*)<\/a>$/;

// Matches the section headings of the Help and Command Deck handouts.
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

// Small print under an item or at the foot of a card.
const NOTE_STYLE = `color:${COLOR_MUTED};font-size:0.85em;line-height:1.35;margin:2px 0`;

const DIVIDER_STYLE = `border:none;border-top:1px solid ${COLOR_BORDER};margin:6px 0 4px 0`;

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
export function whisper(playerId, title, content) {
  const body = Array.isArray(content) ? content.join('') : content;
  sendChat(SCRIPT_NAME, `/w ${whisperTarget(playerId)} ${buildCard(title, body)}`, null, {
    noarchive: true,
  });
}

/**
 * Sends a styled card to everyone.
 *
 * @param {string} title Card header text.
 * @param {string} body HTML body content.
 * @returns {void}
 */
export function broadcast(title, body) {
  sendChat(SCRIPT_NAME, buildCard(title, body));
}

/**
 * Sends a warning whispered to a player (or every GM).
 *
 * @param {string|null} playerId Roll20 player ID.
 * @param {string} message Warning text.
 * @returns {void}
 */
export function whisperWarning(playerId, message) {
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
export function whisperError(playerId, message, hint) {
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
export function buildCard(title, body) {
  const icon = HANDOUT_ICON ? `<img src="${HANDOUT_ICON}" alt="" style="${CHAT_ICON_STYLE}">` : '';
  return [
    `<div style="${CHAT_CARD_STYLE}">`,
    `<div style="${CHAT_HEADER_STYLE}">${icon}${escapeHtml(title)}</div>`,
    `<div style="${CHAT_CONTENT_STYLE}">${body}</div>`,
    '</div>',
  ].join('');
}

/**
 * Builds a one-line message: a small box with its own colours, for a line
 * that does not need a whole card.
 *
 * @param {string} html Trusted HTML.
 * @param {string} [extraStyle=''] More CSS.
 * @returns {string} HTML string.
 */
export function buildLine(html, extraStyle = '') {
  const style = extraStyle ? `${LINE_STYLE};${extraStyle}` : LINE_STYLE;
  return `<div style="${style}">${html}</div>`;
}

/**
 * Builds a primary action button.
 *
 * @param {string} label Button label.
 * @param {string} command Chat command the button runs.
 * @returns {string} HTML anchor.
 */
export function buildButton(label, command) {
  return `<a href="${escapeHtml(command)}" style="${BUTTON_STYLE}">${escapeHtml(label)}</a>`;
}

/**
 * Builds a secondary action button.
 *
 * @param {string} label Button label.
 * @param {string} command Chat command the button runs.
 * @returns {string} HTML anchor.
 */
export function buildSecondaryButton(label, command) {
  return `<a href="${escapeHtml(command)}" style="${BUTTON_SECONDARY_STYLE}">${escapeHtml(label)}</a>`;
}

/**
 * Turns a button from buildButton or buildSecondaryButton into a table cell
 * that is the button: the cell carries the look and the link fills it.
 *
 * @param {string} button Button HTML.
 * @param {string} [attrs=''] Extra cell attributes, such as colspan.
 * @param {string} [width=''] CSS width of the cell.
 * @returns {string} HTML table cell.
 */
function buttonCell(button, attrs = '', width = '') {
  const widthStyle = width ? `;width:${width}` : '';
  const match = BUTTON_PATTERN.exec(button);
  const look = match ? match[2].replace(`;${BUTTON_INLINE_LAYOUT}`, '') : '';
  if (!match || !BUTTON_TEXT_COLOR[look]) {
    return `<td${attrs} style="${BUTTON_CELL_LAYOUT}${widthStyle}">${button}</td>`;
  }
  const [, href, , label] = match;
  const anchor = `<a href="${href}" style="${BUTTON_ANCHOR_LAYOUT};color:${BUTTON_TEXT_COLOR[look]}">${label}</a>`;
  return `<td${attrs} style="${look};${BUTTON_CELL_LAYOUT}${widthStyle}">${anchor}</td>`;
}

/**
 * Lays buttons out in equal columns, each button filling its cell, and every
 * button in a row as tall as the tallest. A button left over on its own on
 * the last row takes the whole row.
 *
 * @param {string[]} buttons Button HTML; empty items are skipped.
 * @param {number} [columns=2] Buttons per row.
 * @returns {string} HTML table, or an empty string when there are no buttons.
 */
export function buildButtonGrid(buttons, columns = 2) {
  const list = buttons.filter(Boolean);
  if (list.length === 0) {
    return '';
  }
  const width = `${(100 / columns).toFixed(2)}%`;
  const rows = [];
  for (let i = 0; i < list.length; i += columns) {
    const row = list.slice(i, i + columns);
    if (row.length === 1 && columns > 1) {
      rows.push(`<tr>${buttonCell(row[0], ` colspan="${columns}"`)}</tr>`);
      continue;
    }
    const cells = row.map((button) => buttonCell(button, '', width));
    for (let j = row.length; j < columns; j++) {
      cells.push(`<td style="width:${width}"></td>`);
    }
    rows.push(`<tr>${cells.join('')}</tr>`);
  }
  return `<table style="${BUTTON_TABLE_STYLE}">${rows.join('')}</table>`;
}

/**
 * Builds a row with a label on the left and one or more buttons on the
 * right. The buttons take a fixed share of the row, split equally, so in
 * every row of a card they have the same width and the same right edge. Long
 * labels wrap inside the button instead of widening it.
 *
 * @param {string} label Label text (escaped).
 * @param {string|string[]} buttons Button HTML; empty items are skipped.
 * @param {number} [share=ROW_BUTTON_SHARE] Percent of the row for the buttons.
 * @returns {string} HTML table.
 */
export function buildButtonRow(label, buttons, share = ROW_BUTTON_SHARE) {
  const list = (Array.isArray(buttons) ? buttons : [buttons]).filter(Boolean);
  const width = `${(share / Math.max(list.length, 1)).toFixed(2)}%`;
  return [
    `<table style="${BUTTON_TABLE_STYLE}"><tr>`,
    `<td style="color:${COLOR_MUTED};font-size:0.9em;vertical-align:middle;padding:0 2px 0 0;overflow-wrap:anywhere">${escapeHtml(label)}</td>`,
    ...list.map((button) => buttonCell(button, '', width)),
    '</tr></table>',
  ].join('');
}

/**
 * Builds a line of small print.
 *
 * @param {string} text Text (escaped).
 * @returns {string} HTML string.
 */
export function buildNote(text) {
  return `<div style="${NOTE_STYLE}">${escapeHtml(text)}</div>`;
}

/**
 * Builds a section label.
 *
 * @param {string} text Label text.
 * @returns {string} HTML string.
 */
export function buildSectionLabel(text) {
  return `<div style="${SECTION_LABEL_STYLE}">${escapeHtml(text)}</div>`;
}

/**
 * Builds a horizontal divider.
 *
 * @returns {string} HTML string.
 */
export function buildDivider() {
  return `<hr style="${DIVIDER_STYLE}">`;
}

/**
 * Builds a label/value row. The value may be trusted HTML (e.g. a button).
 *
 * @param {string} label Label text (escaped).
 * @param {string} valueHtml Value HTML.
 * @returns {string} HTML string.
 */
export function buildRow(label, valueHtml) {
  return [
    '<table style="width:100%;border-collapse:collapse;margin:1px 0"><tr>',
    `<td style="color:${COLOR_MUTED};width:50%;font-size:0.9em">${escapeHtml(label)}</td>`,
    `<td style="text-align:right;width:50%">${valueHtml}</td>`,
    '</tr></table>',
  ].join('');
}
