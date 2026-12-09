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
import { escapeForChat, escapeHtml } from './utils.js';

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

// Small print under an item or at the foot of a card.
const NOTE_STYLE = `color:${COLOR_MUTED};font-size:0.85em;line-height:1.35;margin:2px 0`;

// How a button sits in a line of text, and how it fills a table cell (a cell
// of a button grid or the button column of a row): a block as wide as the
// cell, text centred, long text wrapping inside, so every button in a grid or
// column is the same width and lines up with its neighbours. Roll20's chat
// drops display:flex, box-sizing and align-items, so equal heights come from
// padding: a button with fewer lines than the tallest gets more above and
// below its text (see inCell).
const BUTTON_INLINE_LAYOUT = 'display:inline-block;margin:1px 2px';
const BUTTON_CELL_LAYOUT = [
  'display:block',
  'margin:0',
  'text-align:center',
  'white-space:normal',
  'line-height:1.3',
].join(';');
const BUTTON_CELL_STYLE = 'padding:2px;vertical-align:middle;text-align:center';
// Line height of a button's text and its padding, in em of the button's font.
const BUTTON_LINE_EM = 1.3;
const BUTTON_PAD_EM = 0.18;
const BUTTON_SIDE_PAD_EM = 0.4;

// The button column of a label row: one fixed width, so every button in a card
// has the same right edge and size, and about how many characters fit on one
// line of it (for giving every button in a list the height of the tallest).
const ROW_BUTTON_WIDTH = '9.5em';
const ROW_BUTTON_CHARS = 19;
// About how many characters fit across a whole card, for the cells of a grid.
const CARD_CHARS = 34;
const MAX_BUTTON_LINES = 3;
// A value this short (such as ✓) stands in a row's button column.
const SHORT_MARK = 2;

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
 * @param {string} message What went wrong (plain text: made safe for chat here).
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
    ? `<div style="margin-top:3px;font-size:0.9em">${escapeForChat(hint)}</div>`
    : '';
  const html = `<div style="${style}"><strong>${escapeForChat(message)}</strong>${hintHtml}</div>`;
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
 * @param {string} [extraStyle=''] More CSS, such as 'font-style:italic'.
 * @returns {string} HTML string.
 */
export function buildLine(html, extraStyle = '') {
  const style = extraStyle ? `${LINE_STYLE};${extraStyle}` : LINE_STYLE;
  return `<div style="${style}">${html}</div>`;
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
 * @param {string} [prefixHtml=''] Trusted HTML shown before the label, such as a flag.
 * @returns {string} HTML anchor.
 */
export function buildSecondaryButton(label, command, prefixHtml = '') {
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
    const chars = span ? CARD_CHARS : Math.max(4, Math.floor(CARD_CHARS / columns));
    const lines = Math.max(...row.map((button) => buttonLines(button, chars)));
    rows.push(
      `<tr>${row
        .map(
          (button) =>
            `<td${span} style="width:${span ? 100 : width}%;${BUTTON_CELL_STYLE}">${inCell(button, lines, chars)}</td>`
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
export function buildLocaleFlag(locale) {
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
 * Tells whether some HTML is one button and nothing else.
 *
 * @param {string} html HTML.
 * @returns {boolean} True for a single anchor.
 */
function isButton(html) {
  const text = String(html || '').trim();
  return text.startsWith('<a ') && text.endsWith('</a>') && !text.includes('<a ', 1);
}

/**
 * Turns a button into one that fills its table cell; other HTML is kept.
 *
 * @param {string} html Button or other HTML.
 * @param {number} [lines=1] Lines of text every button in the column or grid row has room for.
 * @param {number} [chars] Characters that fit on one line of the cell.
 * @returns {string} HTML string.
 */
function inCell(html, lines = 1, chars = ROW_BUTTON_CHARS) {
  if (!isButton(html)) {
    return html;
  }
  const extra =
    ((Math.max(lines, buttonLines(html, chars)) - buttonLines(html, chars)) * BUTTON_LINE_EM) / 2;
  const pad = `padding:${(BUTTON_PAD_EM + extra).toFixed(2)}em ${BUTTON_SIDE_PAD_EM}em`;
  return html.replace(BUTTON_INLINE_LAYOUT, `${BUTTON_CELL_LAYOUT};${pad}`);
}

/**
 * Counts the characters a reader sees in some HTML: tags are skipped and an
 * entity counts as one character.
 *
 * @param {string} html HTML.
 * @returns {number} Visible length.
 */
function visibleLength(html) {
  const text = String(html || '');
  let count = 0;
  let i = 0;
  while (i < text.length) {
    const semicolon = text[i] === '&' ? text.indexOf(';', i) : -1;
    if (text[i] === '<') {
      const end = text.indexOf('>', i);
      i = end === -1 ? text.length : end + 1;
    } else if (semicolon > i && semicolon - i < 10) {
      count += 1;
      i = semicolon + 1;
    } else {
      count += 1;
      i += 1;
    }
  }
  return count;
}

/**
 * The lines of text a button needs in a cell.
 *
 * @param {string|string[]} value Value HTML.
 * @param {number} [chars] Characters that fit on one line of the cell.
 * @returns {number} Lines, 1 to 3.
 */
function buttonLines(value, chars = ROW_BUTTON_CHARS) {
  if (!isButton(value)) {
    return 1;
  }
  return Math.min(MAX_BUTTON_LINES, Math.max(1, Math.ceil(visibleLength(value) / chars)));
}

/**
 * Builds a label/value row. The value may be text, one button, or a list of
 * buttons. A button sits in a fixed-width column at the right, so the buttons
 * of a card line up and are the same size; a long value wraps inside it. A list
 * puts the label on its own line and the buttons under it in equal columns
 * across the card, as there is no room for several in the button column. The
 * label is shown as written, so sheet text in it cannot run as chat commands.
 *
 * @param {string} label Label text (escaped).
 * @param {string|string[]} value Value HTML, or the buttons of a row.
 * @param {number} [lines] Lines of text the button has room for (from buildRows).
 * @returns {string} HTML string.
 */
export function buildRow(label, value, lines) {
  const labelStyle = `color:${COLOR_MUTED};font-size:0.9em;vertical-align:middle;overflow-wrap:anywhere`;
  if (Array.isArray(value)) {
    const items = value.filter(Boolean);
    return `<div style="${labelStyle};margin-top:3px">${escapeForChat(label)}</div>${buildButtonGrid(items, items.length)}`;
  }
  const labelCell = `<td style="${labelStyle}">${escapeForChat(label)}</td>`;
  let cells;
  if (isButton(value)) {
    cells = `<td style="width:${ROW_BUTTON_WIDTH};${BUTTON_CELL_STYLE}">${inCell(value, lines || buttonLines(value))}</td>`;
  } else if (visibleLength(value) <= SHORT_MARK) {
    // A mark such as ✓ in place of a button sits in the button column.
    cells = `<td style="width:${ROW_BUTTON_WIDTH};text-align:center;vertical-align:middle">${value}</td>`;
  } else {
    cells = `<td style="text-align:right;width:50%;vertical-align:middle">${value}</td>`;
  }
  return [
    '<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:1px 0"><tr>',
    labelCell,
    cells,
    '</tr></table>',
  ].join('');
}

/**
 * Builds several label rows whose buttons all have the height of the tallest,
 * so a long value that wraps does not leave its neighbours short.
 *
 * @param {Array<Array<string|string[]>>} rows Label and value of each row.
 * @returns {string[]} HTML of each row.
 */
export function buildRows(rows) {
  const lines = Math.max(1, ...rows.map(([, value]) => buttonLines(value)));
  return rows.map(([label, value]) => buildRow(label, value, lines));
}
