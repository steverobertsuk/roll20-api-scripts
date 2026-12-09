// Chat output in the house style shared by MidNiteShadow7's Mods (from
// GMEyesOnly): a dark gradient card with the Mod's icon in the header, a
// one-line message for short confirmations, light red boxes for errors, and
// primary/secondary buttons. Every message sets its own background and text
// colour, so it reads the same in Roll20's light and dark themes. Whispers
// are not kept in the chat archive.

import {
  SCRIPT_NAME,
  COLOR_ACCENT,
  COLOR_BORDER,
  COLOR_BUTTON_ALT_BG,
  COLOR_BUTTON_ALT_BORDER,
  COLOR_BUTTON_BG,
  COLOR_BUTTON_TEXT,
  COLOR_CARD_BG_BOTTOM,
  COLOR_CARD_BG_TOP,
  COLOR_CODE,
  COLOR_ERROR_BG,
  COLOR_ERROR_BORDER,
  COLOR_ERROR_TEXT,
  COLOR_HEADER_BG,
  COLOR_HEADER_TEXT,
  COLOR_MUTED,
  COLOR_SUCCESS,
  COLOR_TEXT,
  HANDOUT_ICON,
} from './constants.js';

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

// A one-line message: a small box with its own background and text colour.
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

const ERROR_STYLE = [
  `background:${COLOR_ERROR_BG}`,
  `color:${COLOR_ERROR_TEXT}`,
  `border:1px solid ${COLOR_ERROR_BORDER}`,
  'padding:4px 8px',
  'border-radius:4px',
  'font-size:0.95em',
].join(';');

// How a button sits in a line of text, how it fills a cell of a button grid
// (the whole cell, so every button in a row has the tallest one's height), and
// how it sits at the right of a label/value row (one fixed width, so the
// buttons of a card form one straight column; long text wraps inside).
const BUTTON_INLINE_LAYOUT = 'display:inline-block;margin:1px 2px';
const BUTTON_GRID_LAYOUT =
  'display:block;margin:0;text-align:center;box-sizing:border-box;height:100%;white-space:normal';
const BUTTON_ROW_LAYOUT =
  'display:inline-block;margin:0;text-align:center;box-sizing:border-box;width:8em;white-space:normal;vertical-align:middle';
// A table cell holding a grid button: the 1px height lets the button's 100%
// height stretch to the row's tallest cell.
const GRID_CELL_STYLE = 'padding:2px;height:1px';
export const GRID_TABLE_STYLE =
  'width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0';

const BUTTON_STYLE = [
  `background:${COLOR_BUTTON_BG}`,
  `color:${COLOR_BUTTON_TEXT}`,
  `border:1px solid ${COLOR_BUTTON_BG}`,
  'padding:2px 7px',
  'border-radius:3px',
  'text-decoration:none',
  'font-size:0.9em',
  BUTTON_INLINE_LAYOUT,
].join(';');

const BUTTON_SECONDARY_STYLE = [
  `background:${COLOR_BUTTON_ALT_BG}`,
  `color:${COLOR_TEXT}`,
  `border:1px solid ${COLOR_BUTTON_ALT_BORDER}`,
  'padding:2px 7px',
  'border-radius:3px',
  'text-decoration:none',
  'font-size:0.9em',
  BUTTON_INLINE_LAYOUT,
].join(';');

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

const NOTE_STYLE = `color:${COLOR_MUTED};font-size:0.85em;line-height:1.35;margin:2px 0`;

// Code samples inside messages: their own colour, so Roll20's theme does not
// pick one that cannot be read on the card.
const CODE_STYLE = `font-family:monospace;color:${COLOR_CODE};background:transparent`;
const CODE_ON_LIGHT_STYLE = 'font-family:monospace;color:inherit;background:transparent';

/**
 * Escapes HTML-sensitive characters for safe chat rendering.
 *
 * @param {string} value Text to escape.
 * @returns {string} Escaped text.
 */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Builds a safe display name for a token in chat output.
 *
 * @param {object} token Roll20 graphic token object.
 * @param {string} fallback Fallback label when token has no name.
 * @returns {string} Escaped token display name.
 */
export function getSafeTokenName(token, fallback) {
  const name = token.get('name');
  return escapeHtml(name?.trim() ? name : fallback);
}

/**
 * Gives every `<code>` in translated text its own colours.
 *
 * @param {string} html Trusted HTML.
 * @param {boolean} [onLight=false] True inside a light box (errors).
 * @returns {string} HTML.
 */
function styleCode(html, onLight = false) {
  const style = onLight ? CODE_ON_LIGHT_STYLE : CODE_STYLE;
  return String(html).replaceAll('<code>', `<code style="${style}">`);
}

/**
 * Builds a styled chat card.
 *
 * @param {string} title Header text (escaped here).
 * @param {string} body Body HTML (trusted).
 * @returns {string} HTML string.
 */
export function buildCard(title, body) {
  const icon = HANDOUT_ICON ? `<img src="${HANDOUT_ICON}" alt="" style="${CHAT_ICON_STYLE}">` : '';
  return [
    `<div style="${CHAT_CARD_STYLE}">`,
    `<div style="${CHAT_HEADER_STYLE}">${icon}${escapeHtml(title)}</div>`,
    `<div style="${CHAT_CONTENT_STYLE}">${styleCode(body)}</div>`,
    '</div>',
  ].join('');
}

/**
 * Builds a one-line message: a small box with its own colours, for a line
 * that does not need a whole card.
 *
 * @param {string} html Trusted HTML.
 * @param {string} [extraStyle=''] More CSS, such as a border colour.
 * @returns {string} HTML string.
 */
export function buildLine(html, extraStyle = '') {
  const style = extraStyle ? `${LINE_STYLE};${extraStyle}` : LINE_STYLE;
  return `<div style="${style}">${styleCode(html)}</div>`;
}

/**
 * Builds an error box: a light red box with dark text, the title in bold.
 *
 * @param {string} title Short title (escaped here).
 * @param {string} html What went wrong (trusted HTML).
 * @returns {string} HTML string.
 */
export function buildError(title, html) {
  const heading = title ? `<strong>${escapeHtml(title)}</strong><br>` : '';
  return `<div style="${ERROR_STYLE}">${heading}${styleCode(html, true)}</div>`;
}

/**
 * Builds a primary action button.
 *
 * @param {string} label Button label (escaped here).
 * @param {string} command Chat command the button runs.
 * @returns {string} HTML anchor.
 */
export function buildButton(label, command) {
  return `<a href="${escapeHtml(command)}" style="${BUTTON_STYLE}">${escapeHtml(label)}</a>`;
}

/**
 * Builds a secondary action button.
 *
 * @param {string} label Button label (escaped here).
 * @param {string} command Chat command the button runs.
 * @returns {string} HTML anchor.
 */
export function buildSecondaryButton(label, command) {
  return `<a href="${escapeHtml(command)}" style="${BUTTON_SECONDARY_STYLE}">${escapeHtml(label)}</a>`;
}

/**
 * Turns a button into a grid button that fills its cell, width and height.
 *
 * @param {string} button Button HTML from buildButton or buildSecondaryButton.
 * @returns {string} Button HTML.
 */
export function toGridButton(button) {
  return button.replace(BUTTON_INLINE_LAYOUT, BUTTON_GRID_LAYOUT);
}

/**
 * Builds a table cell for a grid, holding a button made by toGridButton.
 *
 * @param {string} html Cell content.
 * @param {string} [attrs=''] More attributes, such as a colspan.
 * @param {number} [width=0] Cell width in per cent; 0 leaves it to the table.
 * @returns {string} HTML table cell.
 */
export function buildGridCell(html, attrs = '', width = 0) {
  const size = width ? `width:${Number(width.toFixed(2))}%;` : '';
  return `<td${attrs} style="${size}${GRID_CELL_STYLE}">${html}</td>`;
}

/**
 * Turns a button into a row button: one fixed width, so every button down the
 * right of a card lines up; long text wraps inside it.
 *
 * @param {string} button Button HTML from buildButton or buildSecondaryButton.
 * @returns {string} Button HTML.
 */
export function toRowButton(button) {
  return button.replace(BUTTON_INLINE_LAYOUT, BUTTON_ROW_LAYOUT);
}

/**
 * Lays buttons out in equal columns, each button filling its cell.
 * A button left over on the last row takes the whole row.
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
  const rows = [];
  for (let i = 0; i < list.length; i += columns) {
    const row = list.slice(i, i + columns);
    const span = row.length === 1 && columns > 1 ? ` colspan="${columns}"` : '';
    const width = span ? 100 : 100 / columns;
    const cells = row.map((button) => buildGridCell(toGridButton(button), span, width)).join('');
    rows.push(`<tr>${cells}</tr>`);
  }
  return `<table style="${GRID_TABLE_STYLE}">${rows.join('')}</table>`;
}

/**
 * Builds a line of small print.
 *
 * @param {string} html Trusted HTML.
 * @returns {string} HTML string.
 */
export function buildNote(html) {
  return `<div style="${NOTE_STYLE}">${html}</div>`;
}

/**
 * Builds one entry of a command list: the command in the accent colour, with
 * what it does underneath.
 *
 * @param {string} command Command text (escaped here).
 * @param {string} description What it does (escaped here).
 * @returns {string} HTML string.
 */
export function buildCommandHelp(command, description) {
  return [
    `<div style="margin:7px 0 1px 0;font-family:monospace;font-size:0.85em;color:${COLOR_ACCENT};word-break:break-word">${escapeHtml(command)}</div>`,
    `<div style="font-size:0.9em;line-height:1.35">${escapeHtml(description)}</div>`,
  ].join('');
}

/**
 * Builds a section label.
 *
 * @param {string} text Label text (escaped here).
 * @returns {string} HTML string.
 */
export function buildSectionLabel(text) {
  return `<div style="${SECTION_LABEL_STYLE}">${escapeHtml(text)}</div>`;
}

/**
 * Builds a label/value row.
 *
 * @param {string} label Label text (escaped here).
 * @param {string} valueHtml Value HTML (trusted).
 * @returns {string} HTML string.
 */
export function buildRow(label, valueHtml) {
  return [
    '<table style="width:100%;border-collapse:collapse;margin:2px 0"><tr>',
    `<td style="color:${COLOR_MUTED};width:50%;font-size:0.9em;vertical-align:middle">${escapeHtml(label)}</td>`,
    `<td style="text-align:right;width:50%;vertical-align:middle;padding:0">${valueHtml}</td>`,
    '</tr></table>',
  ].join('');
}

/**
 * Returns the Roll20 whisper target for the player who sent a message.
 * Double quotes are removed so the name is safe inside /w "name".
 *
 * @param {object} msgObj Roll20 chat message object.
 * @returns {string} Whisper target text, quoted.
 */
function getWhisperTarget(msgObj) {
  const player = getObj('player', msgObj.playerid);
  const name = player ? player.get('_displayname') : msgObj.who;
  return `"${String(name ?? '').replaceAll('"', '')}"`;
}

/**
 * Whispers HTML to the sender of a message, not archived.
 *
 * @param {object} msgObj Roll20 chat message object.
 * @param {string} html HTML.
 * @returns {void}
 */
function whisperHtml(msgObj, html) {
  sendChat(SCRIPT_NAME, `/w ${getWhisperTarget(msgObj)} ${html}`, null, { noarchive: true });
}

/**
 * Whispers HTML to every GM, not archived.
 *
 * @param {string} html HTML.
 * @returns {void}
 */
function whisperGMHtml(html) {
  sendChat(SCRIPT_NAME, `/w gm ${html}`, null, { noarchive: true });
}

/**
 * Whispers a card to every GM, or a one-line message when there is no header.
 *
 * @param {string} html Message body as HTML.
 * @param {string} [header=""] Card header.
 * @returns {void}
 */
export function whisperGMCard(html, header = '') {
  whisperGMHtml(header ? buildCard(header, html) : buildLine(html));
}

/**
 * Whispers a card to the user that sent the command, or a one-line message
 * when there is no header.
 *
 * @param {object} msgObj Roll20 chat message object.
 * @param {string} html Message body as HTML.
 * @param {string} [header=""] Card header.
 * @returns {void}
 */
export function whisperSender(msgObj, html, header = '') {
  whisperHtml(msgObj, header ? buildCard(header, html) : buildLine(html));
}

/**
 * Whispers an error to the user that sent the command.
 *
 * @param {object} msgObj Roll20 chat message object.
 * @param {string} html What went wrong, as HTML.
 * @param {string} [header="Error"] Short title.
 * @returns {void}
 */
export function whisperSenderError(msgObj, html, header = 'Error') {
  whisperHtml(msgObj, buildError(header, html));
}

/**
 * Builds a success line: the title in bold, then the message, with a green
 * left border.
 *
 * @param {string} html Message as HTML.
 * @param {string} header Short title.
 * @returns {string} HTML string.
 */
function buildSuccess(html, header) {
  const heading = header ? `<strong>${escapeHtml(header)}:</strong> ` : '';
  return buildLine(`${heading}${html}`, `border-left-color:${COLOR_SUCCESS}`);
}

/**
 * Whispers a success line to the user that sent the command.
 *
 * @param {object} msgObj Roll20 chat message object.
 * @param {string} html Message as HTML.
 * @param {string} [header="Success"] Short title.
 * @returns {void}
 */
export function whisperSenderSuccess(msgObj, html, header = 'Success') {
  whisperHtml(msgObj, buildSuccess(html, header));
}

/**
 * Whispers a success line to every GM.
 *
 * @param {string} html Message as HTML.
 * @param {string} [header="Success"] Short title.
 * @returns {void}
 */
export function whisperGMSuccess(html, header = 'Success') {
  whisperGMHtml(buildSuccess(html, header));
}
