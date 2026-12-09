// ————— CHAT CARDS AND MESSAGES (house style) —————
// The same layout as MidNiteShadow7's other Mods (reference: GMEyesOnly src/chat.js), with SmartAoE's accent.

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
  scriptName,
} from './constants.js';
import { escapeHtml } from './text.js';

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

// A one-line message (a GM extras line, a player's confirmation, the ready
// line): a small card with its own background and text colour, so it reads
// the same in Roll20's light and dark themes.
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

// How a button sits in a line of text, and how it fills a cell of a button grid or the settings column: the whole
// width of the cell and two lines high, its label centred, so every button in a grid or column is the same size
// whatever its label or language. A long label wraps inside the button; it never widens it. Roll20 drops display:flex
// from chat, so the button is a one-cell table (which it keeps) with the label in a middle-aligned cell.
const BUTTON_INLINE_LAYOUT = 'display:inline-block;margin:1px 2px';
const BUTTON_BLOCK_LAYOUT = [
  'display:table',
  'table-layout:fixed',
  'box-sizing:border-box',
  'width:100%',
  'height:2.6em',
  'margin:0',
  'line-height:1.15',
  'text-align:center',
  'white-space:normal',
  'overflow-wrap:anywhere',
].join(';');
const BUTTON_LABEL_CELL = 'display:table-cell;vertical-align:middle;text-align:center';
const BUTTON_CELL_STYLE = 'padding:2px;vertical-align:middle';
// Width of the settings column of buttons.
const SETTING_BUTTON_WIDTH = '42%';

/**
 * Turns a button from buildButton or buildSecondaryButton into one that fills its cell (BUTTON_BLOCK_LAYOUT). Roll20
 * rewrites links to handouts and keeps none of their layout, so for those the face is a box around the link.
 *
 * @param {string} button Button HTML.
 * @returns {string} HTML.
 */
function blockButton(button) {
  //split '<a {before}style="{style}"{after}>{label}</a>' with plain searches (our own buttons, so the shape is known)
  const styleAt = button.indexOf('style="');
  const styleEnd = button.indexOf('"', styleAt + 7);
  const tagEnd = button.indexOf('>', styleEnd);
  if (!button.startsWith('<a ') || !button.endsWith('</a>') || styleAt < 0 || styleEnd < 0 || tagEnd < 0) {
    return button;
  }
  const before = button.slice(3, styleAt);
  const style = button.slice(styleAt + 7, styleEnd);
  const after = button.slice(styleEnd + 1, tagEnd);
  const label = button.slice(tagEnd + 1, -4);
  const face = style.replace(BUTTON_INLINE_LAYOUT, BUTTON_BLOCK_LAYOUT);
  if (/journal\.roll20\.net/.test(before + after)) {
    const colour = /(?:^|;)color:([^;]+)/.exec(style)?.[1] ?? COLOR_TEXT;
    return `<div style="${face}"><span style="${BUTTON_LABEL_CELL}"><a ${before}${after.trim()} style="color:${colour};text-decoration:none">${label}</a></span></div>`;
  }
  return `<a ${before}style="${face}"${after}><span style="${BUTTON_LABEL_CELL}">${label}</span></a>`;
}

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
  `background:${COLOR_BUTTON_ALT_BG}`,
  `color:${COLOR_TEXT}`,
  `border:1px solid ${COLOR_BUTTON_ALT_BORDER}`,
  'padding:2px 7px',
  'border-radius:3px',
  'text-decoration:none',
  'font-size:0.9em',
  BUTTON_INLINE_LAYOUT,
].join(';');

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

// A name inside a section, such as a character or a pool.
const ITEM_TITLE_STYLE = 'font-weight:bold;margin:6px 0 1px 0';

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
  sendChat(scriptName, `/w ${whisperTarget(playerId)} ${buildCard(title, body)}`, null, {
    noarchive: true,
  });
}

/**
 * Sends the same card to several players, once each.
 *
 * @param {string[]} playerIds Roll20 player IDs.
 * @param {string} title Card header text.
 * @param {string|string[]} content HTML body content.
 * @returns {void}
 */
export function whisperEach(playerIds, title, content) {
  for (const id of new Set(playerIds)) {
    whisper(id, title, content);
  }
}

/**
 * Sends a styled card to everyone.
 *
 * @param {string} title Card header text.
 * @param {string} body HTML body content.
 * @returns {void}
 */
export function broadcast(title, body) {
  sendChat(scriptName, buildCard(title, body));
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
  sendChat(scriptName, `/w ${whisperTarget(playerId)} ${html}`, null, { noarchive: true });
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
  const hintHtml = hint ? `<div style="margin-top:3px;font-size:0.9em">${escapeHtml(hint)}</div>` : '';
  const html = `<div style="${style}"><strong>${escapeHtml(message)}</strong>${hintHtml}</div>`;
  sendChat(scriptName, `/w ${whisperTarget(playerId)} ${html}`, null, { noarchive: true });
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
 * @param {string} [extraStyle=''] More CSS, such as 'font-style:italic'.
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
 * Lays buttons out in equal columns, each button filling its cell, so a set
 * of buttons lines up instead of wrapping wherever the labels happen to end.
 * A button left over on the last row takes the whole row.
 *
 * @param {string[]} buttons Button HTML from buildButton or buildSecondaryButton; empty items are skipped.
 * @param {number} [columns=2] Buttons per row.
 * @returns {string} HTML table, or an empty string when there are no buttons.
 */
export function buildButtonGrid(buttons, columns = 2) {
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
            `<td${span} style="width:${span ? 100 : width}%;${BUTTON_CELL_STYLE}">${blockButton(button)}</td>`,
        )
        .join('')}</tr>`,
    );
  }
  return `<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0">${rows.join('')}</table>`;
}

/**
 * Builds the name of one item in a section, such as a character, with its
 * value (a tick, or a number of points) at the right-hand edge.
 *
 * @param {string} text Name (escaped).
 * @param {string} [valueHtml=''] Trusted HTML for the right-hand edge.
 * @param {string} [afterHtml=''] Trusted HTML after the name, such as a muted tag.
 * @returns {string} HTML string.
 */
export function buildItemTitle(text, valueHtml = '', afterHtml = '') {
  if (!valueHtml) {
    return `<div style="${ITEM_TITLE_STYLE}">${escapeHtml(text)}${afterHtml}</div>`;
  }
  return [
    `<table style="width:100%;border-collapse:collapse;${ITEM_TITLE_STYLE}"><tr>`,
    `<td style="vertical-align:middle">${escapeHtml(text)}${afterHtml}</td>`,
    `<td style="text-align:right;white-space:nowrap;vertical-align:middle;padding-left:6px">${valueHtml}</td>`,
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
 * Builds one entry of a command list: the command in the accent colour, with
 * what it does underneath.
 *
 * @param {string} command Command text (escaped).
 * @param {string} description What it does (escaped).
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
 * Builds label/button rows, such as the settings card, as one table: every button sits in the same fixed-width
 * column with the same right edge and the same minimum height, and a long value wraps inside its button.
 *
 * @param {Array<[string, string]>} rows Label text (escaped) and button HTML from buildButton or buildSecondaryButton.
 * @returns {string} HTML table, or an empty string when there are no rows.
 */
export function buildButtonRows(rows) {
  if (rows.length === 0) {
    return '';
  }
  const body = rows
    .map(
      ([label, button]) =>
        `<tr><td style="color:${COLOR_MUTED};font-size:0.9em;vertical-align:middle;padding:2px 6px 2px 0">${escapeHtml(label)}</td>` +
        `<td style="width:${SETTING_BUTTON_WIDTH};${BUTTON_CELL_STYLE}">${blockButton(button)}</td></tr>`,
    )
    .join('');
  return `<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0">${body}</table>`;
}

/**
 * Escapes text for a chat message: HTML characters, plus square brackets, because sendChat would try to roll a
 * literal [[formula]] and crash the sandbox.
 *
 * @param {*} text - Text.
 * @returns {string} Safe HTML text.
 */
export function chatText(text) {
  return escapeHtml(text).replaceAll('[', '&#91;').replaceAll(']', '&#93;');
}

/**
 * Builds an error box: light red with dark text, so it reads in both themes.
 *
 * @param {string} message - What went wrong (plain text).
 * @returns {string} HTML.
 */
export function buildErrorBox(message) {
  const style = [
    `background:${COLOR_ERROR_BG}`,
    `color:${COLOR_ERROR_TEXT}`,
    `border:1px solid ${COLOR_ERROR_BORDER}`,
    'padding:4px 8px',
    'border-radius:4px',
    'font-size:0.95em',
  ].join(';');
  return `<div style="${style}">${chatText(message)}</div>`;
}

/**
 * Sends a one-line message to the caller of a command: whispered when whisperString is a /w prefix, public when it
 * is empty (as the command's other output).
 *
 * @param {string} whisperString - '/w "name"', '/w gm' or ''.
 * @param {string} text - Plain text.
 * @returns {void}
 */
export function sayLine(whisperString, text) {
  sendChat(scriptName, `${whisperString} ${buildLine(chatText(text))}`.trim(), null, { noarchive: true });
}

/**
 * Sends an error box to the caller of a command (see sayLine).
 *
 * @param {string} whisperString - '/w "name"', '/w gm' or ''.
 * @param {string} text - Plain text.
 * @returns {void}
 */
export function sayError(whisperString, text) {
  sendChat(scriptName, `${whisperString} ${buildErrorBox(text)}`.trim(), null, { noarchive: true });
}
