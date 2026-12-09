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
  COMMAND,
  HANDOUT_ICON,
  SCRIPT_NAME,
} from './constants.js';
import { isRtlLocale, t } from './i18n.js';
import { getConfig } from './state.js';
import { escapeHtml, getGmPlayerIds, toText } from './utils.js';

// House chat style shared by MidNiteShadow7's Mods (GMEyesOnly src/chat.js):
// every message starts with a box that sets its own background and text
// colour, so it reads the same in Roll20's light and dark themes.

const DEFAULT_WHISPER_TARGET = 'gm';

const CHAT_CARD_STYLE = [
  'width:100%',
  'border-radius:4px',
  'box-shadow:1px 1px 3px rgba(0,0,0,0.4)',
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

// A one-line message (a public announcement): a small box with its own
// background and text colour.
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

const WARNING_BOX_STYLE = [
  `background:${COLOR_WARNING_BG}`,
  `color:${COLOR_WARNING_TEXT}`,
  `border:1px solid ${COLOR_WARNING_BORDER}`,
  'padding:4px 8px',
  'border-radius:4px',
  'font-size:0.95em',
].join(';');

const ERROR_BOX_STYLE = [
  `background:${COLOR_ERROR_BG}`,
  `color:${COLOR_ERROR_TEXT}`,
  `border:1px solid ${COLOR_ERROR_BORDER}`,
  'padding:4px 8px',
  'border-radius:4px',
  'font-size:0.95em',
].join(';');

// Matches the section headings of the Help handout.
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

const TABLE_HEADER_STYLE = [
  'text-align:left',
  'padding:2px 4px',
  `color:${COLOR_MUTED}`,
  `border-bottom:1px solid ${COLOR_BORDER}`,
].join(';');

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
  `background:${COLOR_BUTTON_ALT_BG}`,
  `color:${COLOR_TEXT}`,
  `border:1px solid ${COLOR_BUTTON_ALT_BORDER}`,
  'padding:2px 7px',
  'border-radius:3px',
  'text-decoration:none',
  'font-size:0.9em',
  BUTTON_INLINE_LAYOUT,
].join(';');

/**
 * Builds inline text direction styles for the active chat locale.
 *
 * @param {string} locale Locale code.
 * @returns {string} Inline CSS direction and alignment.
 */
function getDirectionStyle(locale) {
  return isRtlLocale(locale) ? 'direction:rtl;text-align:right' : 'direction:ltr;text-align:left';
}

/**
 * Returns the table header style adjusted for locale direction.
 *
 * @param {string} locale Locale code.
 * @returns {string} Inline CSS for table headers.
 */
function getTableHeaderStyle(locale) {
  return isRtlLocale(locale)
    ? TABLE_HEADER_STYLE.replace('text-align:left', 'text-align:right')
    : TABLE_HEADER_STYLE;
}

/**
 * Marks a string as trusted HTML for controlled chat rendering.
 *
 * @param {string} value Trusted HTML fragment.
 * @returns {object} Trusted HTML wrapper.
 */
export function rawHtml(value) {
  return { __trustedHtml: String(value) };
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
  const locale = getConfig().language;
  const style = [LINE_STYLE, getDirectionStyle(locale), extraStyle].filter(Boolean).join(';');
  return `<div style="${style}">${html}</div>`;
}

/**
 * Sends a public chat message (plain text, HTML-escaped) as a one-line message.
 * Skipped when suppressPublicChat is enabled in config.
 *
 * @param {string} message Message body.
 * @returns {void}
 */
export function announce(message) {
  if (getConfig().suppressPublicChat) return;
  sendChat(SCRIPT_NAME, buildLine(escapeHtml(message)));
}

/**
 * Sends a public chat message from trusted HTML as a one-line message.
 * Skipped when suppressPublicChat is enabled in config.
 *
 * @param {string} html Trusted HTML message body.
 * @returns {void}
 */
export function announceHtml(html) {
  if (getConfig().suppressPublicChat) return;
  sendChat(SCRIPT_NAME, buildLine(html));
}

/**
 * Whispers a card to a GM or player.
 *
 * @param {string} playerId Player id.
 * @param {string} title Message title.
 * @param {string|string[]} body Message body lines.
 * @returns {void}
 */
export function whisper(playerId, title, body) {
  whisperWithBox(playerId, body, (lines, locale) => buildBox(title, lines, locale));
}

/**
 * Whispers a card to every GM in the game.
 *
 * @param {string} title Message title.
 * @param {string|string[]} body Message body lines.
 * @returns {void}
 */
export function whisperGms(title, body) {
  const gmIds = getGmPlayerIds();
  for (const gmId of gmIds) {
    whisper(gmId, title, body);
  }
}

/**
 * Builds a house-style chat card: a header with the Mod's icon and the title,
 * then the body lines.
 *
 * @param {string} title Message title.
 * @param {(string|object)[]} lines Message body lines.
 * @param {string} [locale] Locale for text direction.
 * @returns {string} Chat HTML.
 */
export function buildBox(title, lines, locale = getConfig().language) {
  const icon = HANDOUT_ICON ? `<img src="${HANDOUT_ICON}" alt="" style="${CHAT_ICON_STYLE}">` : '';
  const directionStyle = getDirectionStyle(locale);
  return [
    `<div style="${CHAT_CARD_STYLE};${directionStyle}">`,
    `<div style="${CHAT_HEADER_STYLE}">${icon}${escapeHtml(title)}</div>`,
    `<div style="${CHAT_CONTENT_STYLE};${directionStyle}">${buildBody(lines)}</div>`,
    '</div>',
  ].join('');
}

/**
 * Builds a warning or error box: a light box with dark text, its title in
 * bold, then the body lines.
 *
 * @param {string} style Box style.
 * @param {string} title Title text.
 * @param {(string|object)[]} lines Message body lines.
 * @param {string} locale Locale for text direction.
 * @returns {string} Chat HTML.
 */
function buildNoticeBox(style, title, lines, locale) {
  return [
    `<div style="${style};${getDirectionStyle(locale)}">`,
    `<div style="font-weight:bold;margin-bottom:2px">${escapeHtml(title)}</div>`,
    buildBody(lines),
    '</div>',
  ].join('');
}

/**
 * Whispers a warning message to a GM or player.
 *
 * @param {string} playerId Player id.
 * @param {string|string[]} body Message body lines.
 * @returns {void}
 */
export function whisperWarning(playerId, body) {
  whisperWithBox(playerId, body, (lines, locale) =>
    buildNoticeBox(WARNING_BOX_STYLE, `⚠️ ${t('ui.title.warning', locale)}`, lines, locale)
  );
}

/**
 * Whispers an error message to a GM or player.
 *
 * @param {string} playerId Player id.
 * @param {string|string[]} body Message body lines.
 * @returns {void}
 */
export function whisperError(playerId, body) {
  whisperWithBox(playerId, body, (lines, locale) =>
    buildNoticeBox(ERROR_BOX_STYLE, `❌ ${t('ui.title.error', locale)}`, lines, locale)
  );
}

/**
 * Normalizes whisper input, builds a box, and sends it.
 *
 * @param {string} playerId Player id.
 * @param {string|string[]} body Message body lines.
 * @param {(lines: string[], locale: string) => string} boxBuilder Chat box builder.
 * @returns {void}
 */
function whisperWithBox(playerId, body, boxBuilder) {
  const lines = Array.isArray(body) ? body : [body];
  const locale = getConfig().language;
  sendWhisperHtml(playerId, boxBuilder(lines, locale));
}

/**
 * Sends prebuilt whisper HTML to a player or GM target. Whispers are not
 * kept in the chat archive.
 *
 * @param {string} playerId Player id.
 * @param {string} html Prebuilt chat card HTML.
 * @returns {void}
 */
function sendWhisperHtml(playerId, html) {
  const target = getWhisperTarget(playerId);
  sendChat(SCRIPT_NAME, `/w "${target}" ${html}`, null, { noarchive: true });
}

/**
 * Builds escaped chat body HTML.
 *
 * @param {(string|object)[]} lines Body lines.
 * @returns {string} Body HTML.
 */
function buildBody(lines) {
  return lines.map((line) => `<div>${formatChatLine(line)}</div>`).join('');
}

/**
 * Formats one line for chat body rendering.
 *
 * @param {*} line Chat line value.
 * @returns {string} Escaped or trusted HTML content.
 */
function formatChatLine(line) {
  if (isTrustedHtmlLine(line)) {
    return getTrustedHtml(line);
  }

  return escapeHtml(line);
}

/**
 * Returns true for internally generated chat HTML fragments.
 *
 * @param {*} line Chat line value.
 * @returns {boolean} True when the line is trusted HTML.
 */
function isTrustedHtmlLine(line) {
  return Boolean(line) && typeof line === 'object' && hasValue(line.__trustedHtml);
}

/**
 * Returns the HTML payload from a trusted chat line.
 *
 * @param {*} line Chat line value.
 * @returns {string} Trusted HTML.
 */
function getTrustedHtml(line) {
  if (line === null || line === undefined) return '';
  if (typeof line === 'object') {
    return hasValue(line.__trustedHtml) ? String(line.__trustedHtml) : '';
  }
  return String(line);
}

/**
 * Returns true when a value exists.
 *
 * @param {*} value The value to inspect.
 * @returns {boolean} True when the value is neither undefined nor null.
 */
function hasValue(value) {
  return value !== undefined && value !== null;
}

/**
 * Builds a primary Roll20 API command button.
 *
 * @param {string} label Button label.
 * @param {string} command Command text.
 * @returns {object} Trusted button HTML.
 */
export function buildButton(label, command) {
  return rawHtml(
    `<a style="${BUTTON_STYLE}" href="${escapeHtml(command)}">${escapeHtml(label)}</a>`
  );
}

/**
 * Builds a secondary Roll20 API command button (dark, with a border).
 *
 * @param {string} label Button label.
 * @param {string} command Command text.
 * @returns {object} Trusted button HTML.
 */
export function buildSecondaryButton(label, command) {
  return rawHtml(
    `<a style="${BUTTON_SECONDARY_STYLE}" href="${escapeHtml(command)}">${escapeHtml(label)}</a>`
  );
}

/**
 * Lays buttons out in equal columns, each button filling its cell. A button
 * left over on the last row takes the whole row.
 *
 * @param {object[]} buttons Buttons from buildButton or buildSecondaryButton; empty items are skipped.
 * @param {number} [columns=2] Buttons per row.
 * @returns {object|string} Trusted table HTML, or an empty string when there are no buttons.
 */
export function buildButtonGrid(buttons, columns = 2) {
  const list = buttons.filter(Boolean).map(getTrustedHtml);
  if (list.length === 0) {
    return '';
  }
  const width = Math.floor(100 / columns);
  const rows = [];
  for (let i = 0; i < list.length; i += columns) {
    const row = list.slice(i, i + columns);
    const span = row.length === 1 && columns > 1 ? ` colspan="${columns}"` : '';
    const cells = row
      .map(
        (button) =>
          `<td${span} style="width:${span ? 100 : width}%;padding:2px">${button.replace(BUTTON_INLINE_LAYOUT, BUTTON_GRID_LAYOUT)}</td>`
      )
      .join('');
    rows.push(`<tr>${cells}</tr>`);
  }
  return rawHtml(
    `<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0">${rows.join('')}</table>`
  );
}

/**
 * Builds an in-card section heading, matching the Help handout's headings.
 *
 * @param {string} text Heading text.
 * @returns {object} Trusted HTML line.
 */
export function heading(text) {
  return rawHtml(`<div style="${SECTION_LABEL_STYLE}">${escapeHtml(text)}</div>`);
}

/**
 * Builds a line of small print.
 *
 * @param {string} text Text (escaped).
 * @returns {object} Trusted HTML line.
 */
export function buildNote(text) {
  return rawHtml(`<div style="${NOTE_STYLE}">${escapeHtml(text)}</div>`);
}

/**
 * Builds a remove button for an active condition.
 *
 * @param {object} condition Active condition record.
 * @returns {object} Trusted button HTML.
 */
export function buildRemoveButton(condition) {
  return buildButton(
    t('ui.btn.removeCondition', getConfig().language, { name: condition.displayText }),
    `${COMMAND} --remove ${condition.id}`
  );
}

/**
 * Makes a cell that holds one button fill the cell, so the buttons in a
 * column are the same width and line up. Cells with text or several buttons
 * are left as they are.
 *
 * @param {string} html Cell HTML.
 * @returns {string} Cell HTML.
 */
function fillCellButton(html) {
  const single = html.startsWith('<a ') && html.endsWith('</a>') && !html.includes('<a ', 1);
  return single ? html.replace(BUTTON_INLINE_LAYOUT, BUTTON_GRID_LAYOUT) : html;
}

/**
 * Creates a compact HTML table for chat output.
 *
 * @param {string[]} headers Column labels.
 * @param {string[][]} rows Table rows with trusted cell HTML.
 * @returns {object} Trusted HTML line.
 */
export function htmlTable(headers, rows) {
  const locale = getConfig().language;
  const tableHeaderStyle = getTableHeaderStyle(locale);
  const directionStyle = getDirectionStyle(locale);
  const headerCells = headers
    .map((header) => `<th style="${tableHeaderStyle}"><strong>${escapeHtml(header)}</strong></th>`)
    .join('');

  const bodyRows = rows
    .map(
      (cells) =>
        `<tr>${cells
          .map(
            (cell) =>
              `<td style="padding:2px 4px;vertical-align:top;${directionStyle}">${fillCellButton(getTrustedHtml(cell))}</td>`
          )
          .join('')}</tr>`
    )
    .join('');

  return rawHtml(
    `<table style="width:100%;border-collapse:collapse;${directionStyle}"><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table>`
  );
}

/**
 * Resolves a player whisper target.
 *
 * @param {string} playerId Player id.
 * @returns {string} Display name suitable for /w.
 */
function getWhisperTarget(playerId) {
  const player = getObj('player', playerId);
  const displayName = player ? toText(player.get('_displayname')).replaceAll('"', '') : '';
  if (displayName) {
    return displayName;
  }

  return DEFAULT_WHISPER_TARGET;
}
