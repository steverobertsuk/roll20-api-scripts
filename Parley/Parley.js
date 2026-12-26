/**
 * NOTE: GENERATED FILE - DO NOT EDIT DIRECTLY.
 * NOTE: Source files live under src/ and are bundled with `npm run build`.
 * ------------------------------------------------
 * Name: Parley
 * Script: Parley.js
 * Version: 1.0.0
 * Built: 2026-12-26T20:28:06.538Z
 */
const ParleyMod = (() => {
  'use strict';

  // Build-time placeholders replaced by rollup.config.js inject-build-metadata plugin.
  const SCRIPT_NAME = 'Parley';
  const SCRIPT_VERSION = '1.0.0';

  const STATE_KEY = 'Parley';
  const SCHEMA_VERSION = 1;
  const API_VERSION = 1;
  const COMMAND = '!parley';

  // The player ID Roll20 gives chat messages sent by Mods with sendChat.
  const API_PLAYER_ID = 'API';

  // The Mod Panel marker: a hidden span the Mod Panel extension looks for.
  const MARKER_PREFIX = 'MODPANEL';
  const PANEL_MOD_ID = 'parley';
  const MAX_MARKER_ID = 40;
  const MAX_MARKER_TITLE = 80;
  const MAX_MARKER_INPUT = 400;

  const HANDOUT_IMPORT_NAME = 'Parley - Import';
  const HANDOUT_HELP_NAME = 'Parley - Help';

  const AUTHOR_LINKS = {
    profile: ['MidNiteShadow7', 'https://app.roll20.net/users/16506286/midniteshadow7'],
    github: ['GitHub', 'https://github.com/steverobertsuk'],
  };

  // Limits that keep the saved data and the chat cards a sensible size.
  const MAX_LINES = 5000;
  const MAX_NAME = 120;
  const MAX_WORDS = 1500;
  const LINES_PER_CARD = 8;
  const NAMES_PER_CARD = 24;
  const PROBLEMS_SHOWN = 8;
  const MAX_QUEUE = 20;

  // Playing a clip (measured in Roll20, 2026-12-26).
  // Roll20 reports a clip's end only while a GM is online, so a timer always
  // runs too: the clip's length, and time for it to load.
  const LOAD_MS = 2500;
  // Without a known length: slower than anyone speaks, so no clip is cut short.
  const SLOWEST_CHARS_PER_SECOND = 7;
  const UNKNOWN_EXTRA_MS = 5000;
  // The same clip cannot start again within about 0.75 s of being stopped.
  const RESTART_GAP_MS = 1000;
  // Roll20 can report a change made by this Mod about 0.1 s late, which would
  // look like the GM pressing stop.
  const SETTLE_MS = 600;

  const DEFAULT_CONFIG = {
    voiceVolume: 100,
    pictures: true,
    playersHandout: true,
    showReadyMessage: false,
  };

  // Settings the GM can change on the Mod's page in the API Scripts screen.
  const USEROPTION_KEYS = ['showReadyMessage'];

  // Settings shown in the settings menu, in order, with their kinds.
  const SETTINGS = [
    ['voiceVolume', 'percent'],
    ['pictures', 'boolean'],
    ['playersHandout', 'boolean'],
    ['showReadyMessage', 'boolean'],
  ];

  // Commands listed by `help`, with their help keys.
  const HELP_COMMANDS = [
    ['', 'menu'],
    ['here', 'here'],
    ['places', 'places'],
    ['speakers', 'speakers'],
    ['find <words>', 'find'],
    ['preview|send|next <line number>', 'send'],
    ['stop', 'stop'],
    ['recordings', 'recordings'],
    ['import', 'import'],
    ['journals', 'journals'],
    ['party new', 'party'],
    ['set [<setting> <value>]', 'set'],
    ['help', 'help'],
  ];

  // Colour palette for chat cards. The house layout (every Mod): dark slate
  // backgrounds with light text, so they read the same in Roll20's light and
  // dark themes; each Mod has its own accent and button colour (Parley: teal,
  // with white button text at more than 6:1).
  const COLOR_HEADER_BG = '#1e2733';
  const COLOR_HEADER_TEXT = '#eef3f8';
  const COLOR_CARD_BG_TOP = '#33414f';
  const COLOR_CARD_BG_BOTTOM = '#19212b';
  const COLOR_BORDER = '#4f6276';
  const COLOR_TEXT = '#e7edf3';
  const COLOR_MUTED = '#a7b5c3';
  const COLOR_ACCENT = '#6fd9c6';
  const COLOR_BUTTON_BG = '#0f665a';
  const COLOR_BUTTON_TEXT = '#ffffff';
  const COLOR_BUTTON_ALT_BG = '#26303c';
  const COLOR_BUTTON_ALT_BORDER = '#5d7186';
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

  /**
   * Parses a yes/no style value.
   *
   * @param {*} raw Raw input.
   * @returns {boolean|null} Parsed boolean, or null when not recognised.
   */
  function parseBoolean(raw) {
    if (typeof raw === 'boolean') {
      return raw;
    }
    const text = toText(raw).toLowerCase();
    if (['on', 'true', 'yes', '1'].includes(text)) {
      return true;
    }
    if (['off', 'false', 'no', '0'].includes(text)) {
      return false;
    }
    return null;
  }

  /**
   * Returns true when a player may act as GM: a real GM, or another Mod
   * sending commands with sendChat.
   *
   * @param {string} playerId Roll20 player ID.
   * @param {string} apiId The ID Roll20 gives Mod messages.
   * @returns {boolean} True for GMs and Mods.
   */
  function isGmOrMod(playerId, apiId) {
    return playerId === apiId || playerIsGM(playerId);
  }

  /**
   * Makes text safe inside a Roll20 roll query option (`?{Q|label,value}`).
   *
   * @param {string} text Text.
   * @returns {string} Text without the characters that end a query option.
   */
  function queryText(text) {
    return toText(text)
      .replaceAll(/[|,{}]/g, ' ')
      .replaceAll(/\s+/g, ' ')
      .trim();
  }

  /**
   * Makes a name safe to keep, show on a card and put in a chat button: one
   * line, without the characters Roll20 reads as rolls, links or queries.
   *
   * @param {*} value Name.
   * @param {number} max Longest length kept.
   * @returns {string} Clean name (may be empty).
   */
  function cleanName(value, max) {
    return toText(value)
      .slice(0, 400)
      .replaceAll('[', '(')
      .replaceAll(']', ')')
      .replaceAll(/[{}|@%*<>`\\]/g, ' ')
      .replaceAll(/\s+/g, ' ')
      .trim()
      .slice(0, max)
      .trim();
  }

  /**
   * Keeps a number between two limits.
   *
   * @param {*} value Number or text.
   * @param {number} low Lowest.
   * @param {number} high Highest.
   * @returns {number|null} Whole number, or null when it is not a number.
   */
  function clampNumber(value, low, high) {
    const text = toText(value);
    const number = Number(text);
    return text === '' || !Number.isFinite(number)
      ? null
      : Math.min(high, Math.max(low, Math.round(number)));
  }

  /**
   * Reduces a name to its letters and digits, for comparing names and Jukebox
   * titles. Accents count; case, spaces, punctuation and ".mp3" do not.
   *
   * @param {*} value Name.
   * @returns {string} Letters and digits in lower case.
   */
  function nameKey(value) {
    return toText(value)
      .replace(/\.mp3$/i, '')
      .normalize('NFC')
      .toLowerCase()
      .replaceAll(/[^\p{L}\p{N}]+/gu, '');
  }

  /**
   * Escapes text for chat, where Roll20 would otherwise read rolls, attributes,
   * queries, macros, links and italics in it.
   *
   * @param {*} text Text.
   * @returns {string} HTML that shows the text as it is.
   */
  function chatText(text) {
    // "#" goes first, as every entity has one.
    return escapeHtml(toText(text).replaceAll('#', '\u0000'))
      .replaceAll(/[[\]{}@%*|~`_\\]/g, (c) => `&#${c.codePointAt(0)};`)
      .replaceAll('\u0000', '&#35;');
  }

  // Ported from Blood and Honor (sr/bloodandhonor-v1-1-0, src/chat.js, up to
  // commit 528f21ca), the reference for every Mod. GMEyesOnly adds
  // HANDOUT_BODY_PX and button()'s `href` option, for a link that must not be
  // escaped (the check macro's `!&#13;#Macro`).

  // Aligned buttons (house rule, 2026-12-09): every button in a grid or a
  // column of rows has the same width and height and lines up with its
  // neighbours. Each button is a one-cell table with a set height, inside a
  // cell of a fixed width: labels wrap instead of widening a button, the
  // height is set from the longest label so a wrapped label does not leave the
  // other buttons shorter, and a row made taller by its label does not stretch
  // the button.

  // Usable width of a chat card's body; the usual character width at the
  // buttons' font size (lower-case letters and digits, measured in Roll20,
  // rounded up); and the border and padding around a button's text. Used to
  // guess how many lines a label needs.
  const CHAT_BODY_PX = 250;
  const HANDOUT_BODY_PX = 440;
  const CHAR_PX = 7.2;
  const BUTTON_TEXT_INSET_PX = 12;
  const BUTTON_LINE_EM = 1.35;
  const BUTTON_CELL_PAD_EM = 0.45;

  // The width of the button column in rows of a label and a button.
  const VALUE_BUTTON_PX = 120;

  // Rows and grids use the same spacing, so their buttons share a right-hand edge.
  const BUTTON_TABLE_STYLE =
    'width:100%;border-collapse:separate;border-spacing:3px;table-layout:fixed;margin:0;border:none';
  const GRID_TABLE_STYLE = BUTTON_TABLE_STYLE;
  const INNER_TABLE_STYLE =
    'width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;margin:0;border:none';

  /**
   * Describes a button for buildButtonGrid and buildButtonRows.
   *
   * @param {string} label Button label (escaped when drawn).
   * @param {string} command Chat command or link the button runs.
   * @param {{primary?: boolean, prefixHtml?: string, href?: string}} [options] Main colour, trusted HTML before
   *   the label (a swatch or flag), and a trusted link used as it is instead of the command (GMEyesOnly).
   * @returns {{label: string, command: string, primary: boolean, prefixHtml: string, href: string}} Button.
   */
  function button(label, command, options = {}) {
    return {
      label: String(label),
      command,
      primary: Boolean(options.primary),
      prefixHtml: options.prefixHtml || '',
      href: options.href || '',
    };
  }

  /**
   * Guesses a character's width in pixels in a chat button (Roll20's Proxima
   * Nova at 12.3 px, measured in the browser; rounded up a little).
   *
   * @param {string} c One character.
   * @returns {number} Width in pixels.
   */
  function charWidth(c) {
    // CJK, Hangul, CJK compatibility and full-width forms, written as escapes:
    // U+F900 typed as itself is turned into U+8C48 by Unicode normalisation.
    if (/[\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF]/.test(c)) {
      return 12.5;
    }
    if (/[ijlI.,:;'!|]/.test(c)) {
      return 3;
    }
    if (/[\sftr()[\]\-1]/.test(c)) {
      return 4.2;
    }
    if (/[mwMWOQ%≤✕@]/.test(c)) {
      return 10.5;
    }
    if (/[A-Z]/.test(c)) {
      return 8.8;
    }
    return CHAR_PX;
  }

  /**
   * Guesses how many lines a label takes in a button whose text area is
   * `room` pixels wide, wrapping between words as the browser does (and inside
   * a word that is longer than a line).
   *
   * @param {string} text Label.
   * @param {number} room Text width in pixels.
   * @returns {number} Lines, at least 1.
   */
  function textLines(text, room) {
    const space = charWidth(' ');
    let lines = 1;
    let used = 0;
    for (const word of text.split(/\s+/).filter(Boolean)) {
      const width = Array.from(word).reduce((sum, c) => sum + charWidth(c), 0);
      const needed = used ? used + space + width : width;
      if (needed <= room) {
        used = needed;
      } else if (width <= room) {
        lines += used ? 1 : 0;
        used = width;
      } else {
        lines += (used ? 1 : 0) + Math.ceil(width / room) - 1;
        used = width % room;
      }
    }
    return lines;
  }

  /**
   * Guesses how many lines the longest label needs in a button of a given width.
   *
   * @param {Array<object|null|undefined>} buttons Buttons from button(); empty items are skipped.
   * @param {number} widthPx Button width in pixels.
   * @returns {number} Lines, at least 1.
   */
  function buttonLines(buttons, widthPx) {
    const room = Math.max(20, widthPx - BUTTON_TEXT_INSET_PX);
    const lines = buttons
      .filter(Boolean)
      .map((b) => textLines(b.label, b.prefixHtml ? room - 14 : room));
    return Math.max(1, ...lines);
  }

  /**
   * Draws one button as a table cell.
   *
   * @param {object} b Button from button().
   * @param {{lines: number, width?: string, colspan?: number}} layout Height in lines, width and span.
   * @returns {string} HTML table cell.
   */
  function buttonCell(b, { lines, width = '', colspan = 1 }) {
    const height = (lines * BUTTON_LINE_EM * 0.9 + BUTTON_CELL_PAD_EM).toFixed(2);
    const cell = [
      `background:${b.primary ? COLOR_BUTTON_BG : COLOR_BUTTON_ALT_BG}`,
      `border:1px solid ${b.primary ? COLOR_BUTTON_BG : COLOR_BUTTON_ALT_BORDER}`,
      'border-radius:3px',
      'padding:0',
      'text-align:center',
      'vertical-align:middle',
      `height:${height}em`,
    ].join(';');
    const anchor = [
      `color:${b.primary ? COLOR_BUTTON_TEXT : COLOR_TEXT}`,
      'background:transparent',
      'border:none',
      'display:block',
      'padding:1px 4px',
      'text-decoration:none',
      'font-size:0.9em',
      `line-height:${BUTTON_LINE_EM}`,
      'white-space:normal',
      'overflow-wrap:anywhere',
    ].join(';');
    const span = colspan > 1 ? ` colspan="${colspan}"` : '';
    const outer = [
      'padding:0',
      'border:none',
      'vertical-align:middle',
      width ? `width:${width}` : '',
    ]
      .filter(Boolean)
      .join(';');
    // The button is a one-cell table of its own, so a row made taller by a
    // wrapped label does not stretch it.
    return [
      `<td${span} style="${outer}">`,
      `<table style="${INNER_TABLE_STYLE}"><tr>`,
      `<td style="${cell}"><a href="${b.href || escapeHtml(b.command)}" style="${anchor}">${b.prefixHtml}${escapeHtml(b.label)}</a></td>`,
      '</tr></table></td>',
    ].join('');
  }

  /**
   * Lays buttons out in equal columns, every button the same size. A single
   * button left over on the last row takes the whole row; other short rows
   * keep the column widths.
   *
   * @param {Array<object|null|undefined>} buttons Buttons from button(); empty items are skipped.
   * @param {number} [columns=2] Buttons per row.
   * @param {number} [widthPx=CHAT_BODY_PX] Width the grid has, to work out the height.
   * @returns {string} HTML table, or an empty string when there are no buttons.
   */
  function buildButtonGrid(buttons, columns = 2, widthPx = CHAT_BODY_PX) {
    const list = buttons.filter(Boolean);
    if (list.length === 0) {
      return '';
    }
    const lines = buttonLines(list, widthPx / columns);
    const width = `${(100 / columns).toFixed(2)}%`;
    const rows = [];
    for (let i = 0; i < list.length; i += columns) {
      const row = list.slice(i, i + columns);
      if (row.length === 1 && columns > 1) {
        rows.push(`<tr>${buttonCell(row[0], { lines, colspan: columns })}</tr>`);
        continue;
      }
      const cells = row.map((b) => buttonCell(b, { lines, width }));
      while (cells.length < columns) {
        cells.push(`<td style="width:${width};border:none"></td>`);
      }
      rows.push(`<tr>${cells.join('')}</tr>`);
    }
    return `<table style="${GRID_TABLE_STYLE}">${rows.join('')}</table>`;
  }

  /**
   * Builds rows of a label (and an optional value) with buttons in fixed-width
   * columns at the right-hand edge, so the buttons of every row form straight
   * columns of one width and height. A row may leave a column empty.
   *
   * @param {Array<{label: string, labelHtml?: string, value?: string, buttons?: Array<object|null|undefined>}>} rows
   *   Rows: label text (escaped), or trusted labelHtml; trusted value HTML; buttons from button().
   * @param {{widths?: number[], valuePx?: number, lines?: number}} [layout] Button column widths in pixels,
   *   the value column's width (0 for none) and a height in lines (worked out from the labels when left out).
   * @returns {string} HTML table.
   */
  function buildButtonRows(rows, layout = {}) {
    const widths = layout.widths || [VALUE_BUTTON_PX];
    const valuePx = layout.valuePx || 0;
    const lines =
      layout.lines ||
      Math.max(
        1,
        ...widths.map((w, i) =>
          buttonLines(
            rows.map((r) => (r.buttons || [])[i]),
            w
          )
        )
      );
    const body = rows.map((row) => {
      const label = row.labelHtml ?? escapeHtml(row.label);
      const cells = [
        `<td style="color:${COLOR_MUTED};font-size:0.9em;vertical-align:middle;padding-right:4px;border:none">${label}</td>`,
      ];
      if (valuePx) {
        cells.push(
          `<td style="width:${valuePx}px;text-align:right;white-space:nowrap;vertical-align:middle;padding-right:6px;border:none">${row.value || ''}</td>`
        );
      }
      widths.forEach((w, i) => {
        const b = (row.buttons || [])[i];
        cells.push(
          b
            ? buttonCell(b, { lines, width: `${w}px` })
            : `<td style="width:${w}px;padding:0;border:none"></td>`
        );
      });
      return `<tr>${cells.join('')}</tr>`;
    });
    return `<table style="${BUTTON_TABLE_STYLE}">${body.join('')}</table>`;
  }

  // The Mod Panel marker: a hidden span that tells the Mod Panel for Roll20
  // browser extension to move a card from chat into its side panel.
  //
  //   <span style="display:none">MODPANEL|<mod>|<key>|<title></span>
  //
  // mod groups the cards; a card with a key replaces the earlier card with the
  // same mod and key; cards with no key stack; the title is shown in the
  // panel's card header. Without the extension the span is invisible.

  /**
   * Keeps an id to letters, digits, "-" and "_", at most MAX_MARKER_ID long.
   *
   * @param {*} value Mod id or key.
   * @returns {string} Clean id (may be empty).
   */
  function cleanId(value) {
    if (value === null || value === undefined) {
      return '';
    }
    return String(value)
      .slice(0, MAX_MARKER_INPUT)
      .replaceAll(/[^\w-]/g, '')
      .slice(0, MAX_MARKER_ID);
  }

  /**
   * Makes a title safe for the marker: one line, no "|", HTML-escaped, and
   * with "[", "]" and "*" written as entities, so Roll20 never reads "[[…]]"
   * as an inline roll, "[text](link)" as a link or "*…*" as italics.
   *
   * @param {*} value Title.
   * @returns {string} Escaped title.
   */
  function cleanTitle(value) {
    if (value === null || value === undefined) {
      return '';
    }
    const text = String(value)
      .slice(0, MAX_MARKER_INPUT)
      .replaceAll('|', ' ')
      .replaceAll(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_MARKER_TITLE)
      .trim();
    return escapeHtml(text)
      .replaceAll('[', '&#91;')
      .replaceAll(']', '&#93;')
      .replaceAll('*', '&#42;');
  }

  /**
   * Builds the hidden marker span for a card.
   *
   * @param {string} mod Mod id: groups the cards in the panel.
   * @param {string} [key] Cards with the same mod and key replace each other.
   * @param {string} [title] Shown in the panel's card header.
   * @returns {string} The span, or an empty string when the mod id is empty.
   */
  function tag(mod, key = '', title = '') {
    const modId = cleanId(mod);
    if (!modId) {
      return '';
    }
    return `<span style="display:none">${MARKER_PREFIX}|${modId}|${cleanId(key)}|${cleanTitle(title)}</span>`;
  }

  // Chat cards in the house style. Every card Parley whispers carries a Mod
  // Panel marker (mod id "parley"), so that extension can show it in its
  // panel; a card with a key replaces the one before.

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

  const NOTE_STYLE = `color:${COLOR_MUTED};font-size:0.85em;line-height:1.35;margin:2px 0`;

  /**
   * Returns the whisper target for a player: `gm` for every GM (or when no
   * player is given), or the player's display name in double quotes.
   *
   * Double quotes are stripped so the name is safe inside /w "name".
   *
   * @param {string|null} [playerId] Roll20 player ID.
   * @returns {string} Whisper target text.
   */
  function whisperTarget(playerId) {
    const player = playerId ? getObj('player', playerId) : null;
    if (!player || playerIsGM(playerId)) {
      return 'gm';
    }
    return `"${String(player.get('displayname') || playerId).replaceAll('"', '')}"`;
  }

  /**
   * Builds a styled chat card.
   *
   * @param {string} title Header text (escaped).
   * @param {string} body Body HTML (trusted).
   * @param {string} [markerHtml=''] The Mod Panel marker, from tag().
   * @returns {string} HTML string.
   */
  function buildCard(title, body, markerHtml = '') {
    const icon = '';
    return [
      `<div style="${CHAT_CARD_STYLE}">`,
      markerHtml,
      `<div style="${CHAT_HEADER_STYLE}">${icon}${escapeHtml(title)}</div>`,
      `<div style="${CHAT_CONTENT_STYLE}">${body}</div>`,
      '</div>',
    ].join('');
  }

  /**
   * Sends a styled card, marked for Mod Panel for Roll20, whispered to a player, or to
   * every GM when no player (or a GM) is given.
   *
   * @param {string|null} playerId Roll20 player ID.
   * @param {string} title Card header text.
   * @param {string|string[]} content HTML body content.
   * @param {{key?: string, panelTitle?: string}} [panel] Mod Panel key (cards
   *   with a key replace each other; cards without one stack) and title (the
   *   card's title when left out).
   * @returns {void}
   */
  function whisper(playerId, title, content, panel = {}) {
    const body = Array.isArray(content) ? content.join('') : content;
    const marker = tag(PANEL_MOD_ID, panel.key || '', panel.panelTitle ?? title);
    sendChat(SCRIPT_NAME, `/w ${whisperTarget(playerId)} ${buildCard(title, body, marker)}`, null, {
      noarchive: true,
    });
  }

  /**
   * Sends an error whispered to a player (or every GM), marked for the panel
   * with no key, so notices stack.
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
    const hintHtml = '';
    const marker = tag(PANEL_MOD_ID, '', SCRIPT_NAME);
    const html = `<div style="${style}">${marker}<strong>${escapeHtml(message)}</strong>${hintHtml}</div>`;
    sendChat(SCRIPT_NAME, `/w ${whisperTarget(playerId)} ${html}`, null, { noarchive: true });
  }

  /**
   * Describes a primary action button, for buildButtonGrid or buildButtonRows.
   *
   * @param {string} label Button label.
   * @param {string} command Chat command the button runs.
   * @returns {object} Button from button().
   */
  function buildButton(label, command) {
    return button(label, command, { primary: true });
  }

  /**
   * Describes a secondary action button, for buildButtonGrid or buildButtonRows.
   *
   * @param {string} label Button label.
   * @param {string} command Chat command the button runs.
   * @returns {object} Button from button().
   */
  function buildSecondaryButton(label, command) {
    return button(label, command);
  }

  /**
   * Builds a line of small print.
   *
   * @param {string} text Text (escaped).
   * @returns {string} HTML string.
   */
  function buildNote(text) {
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
  function buildCommandHelp(command, description) {
    return [
      `<div style="margin:7px 0 1px 0;font-family:monospace;font-size:0.85em;color:${COLOR_ACCENT};word-break:break-word">${escapeHtml(command)}</div>`,
      `<div style="font-size:0.9em;line-height:1.35">${escapeHtml(description)}</div>`,
    ].join('');
  }

  // Reads the dialogue from plain text. Nothing here changes what is saved.
  //
  //   # 1A | The Toll Bridge | Adventure 1A - The Toll Bridge     a place, and its page
  //   @ Big Dunstan                                               who speaks
  //   > He leans on the barrier.                                  narration for the next line
  //   Title | When | Words | Jukebox track | Seconds              a line
  //   [cast]      Speaker | Character | Shown as | Voice | Picture
  //   [answers]   Title | Words | Clip ending | Seconds
  //   // a note, which is left out

  const ENTITIES = { nbsp: ' ', lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' };
  const MAX_CODE = 0x10ffff;

  /** Turns one HTML entity into its character. */
  function decodeEntity(whole, name) {
    if (Object.hasOwn(ENTITIES, name.toLowerCase())) {
      return ENTITIES[name.toLowerCase()];
    }
    const code = /^#x/i.test(name) ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return name.startsWith('#') && code > 0 && code <= MAX_CODE
      ? String.fromCodePoint(code)
      : whole;
  }

  /**
   * Turns a handout's HTML back into the lines of text that were typed or
   * pasted into it. Runs of spaces become one, and spaces at the ends go.
   *
   * @param {string} html Handout notes.
   * @returns {string[]} Lines, blank ones included.
   */
  function htmlToLines(html) {
    return String(html)
      .replaceAll(/<br\s*\/?>|<\/(?:p|div|li|h[1-6]|tr|pre)>/gi, '\n')
      .replaceAll(/<[^>]{0,5000}>/g, '')
      .replaceAll(/&(#x[\da-f]{1,6}|#\d{1,7}|[a-z]{2,6});/gi, decodeEntity)
      .split(/\r\n|\r|\n/)
      .map((line) => line.replaceAll(/[\s\u00a0\u200b\ufeff]+/g, ' ').trim());
  }

  /** Leaves out [delivery notes], which are for whoever records the line. */
  const spoken = (text) =>
    toText(text)
      .replaceAll(/\[[^\]]*\]+/g, ' ')
      .replaceAll(/\s+/g, ' ')
      .trim();

  /** Reads a clip's length. Returns null when it is not a length. */
  function readSeconds(text) {
    if (!text) {
      return 0;
    }
    const secs = Number(text);
    return secs > 0 && secs <= 600 ? Math.round(secs * 100) / 100 : null;
  }

  const name = (text) => cleanName(text, MAX_NAME);

  /** Removes the parts that are empty, so that the saved data stays small. */
  const trim = (record) => Object.fromEntries(Object.entries(record).filter(([, v]) => v));

  /** What each kind of row does. They return the key of a problem, or nothing. */
  const ROWS = {
    place(at, [code, title, page]) {
      if (!name(code)) {
        return 'noName';
      }
      const id = name(code);
      at.place = at.out.places.find((p) => nameKey(p.code) === nameKey(id));
      if (!at.place) {
        at.place = trim({ code: id, name: name(title) || id, page: name(page) });
        at.out.places.push(at.place);
      }
      at.speaker = '';
      at.scene = '';
      return '';
    },
    line(at, parts) {
      // The "when" may be left out: Title | Words.
      const [title, when, words, track, seconds] =
        parts.length === 2 ? [parts[0], '', parts[1]] : parts;
      const { scene } = at;
      at.scene = '';
      if (!at.place || !at.speaker) {
        return 'noSpeaker';
      }
      const secs = readSeconds(seconds);
      const text = spoken(words);
      if (parts.length < 2 || parts.length > 5 || !name(title) || !text) {
        return 'badLine';
      }
      if (text.length > MAX_WORDS) {
        return 'tooLong';
      }
      if (secs === null) {
        return 'badSeconds';
      }
      const key = lineKey(at.place.code, at.speaker, title);
      if (at.seen.has(key)) {
        return 'twice';
      }
      if (at.out.lines.length >= MAX_LINES) {
        return 'tooMany';
      }
      at.seen.add(key);
      at.out.lines.push(
        trim({
          key,
          place: at.place.code,
          speaker: at.speaker,
          title: name(title),
          when: toText(when).slice(0, MAX_WORDS),
          words: text,
          scene,
          track: name(track),
          secs,
        })
      );
      return '';
    },
    cast(at, [speaker, character, shown, voice, picture]) {
      if (!nameKey(speaker)) {
        return 'noName';
      }
      if (picture && !/^https:\/\/[^\s"'<>]+$/.test(picture)) {
        return 'badPicture';
      }
      at.out.cast.push({
        name: name(speaker),
        character: name(character),
        shown: name(shown),
        voice: name(voice),
        picture: picture || '',
      });
      return '';
    },
    answers(at, [title, words, clip, seconds]) {
      const secs = readSeconds(seconds);
      if (!name(title) || !spoken(words)) {
        return 'badAnswer';
      }
      if (secs === null) {
        return 'badSeconds';
      }
      at.out.answers.push(
        trim({ title: name(title), words: spoken(words), clip: name(clip), secs })
      );
      return '';
    },
  };

  /**
   * What makes a line itself: its place, speaker and title. Everything else
   * about it can change without it becoming another line.
   *
   * @param {string} place Place code.
   * @param {string} speaker Speaker.
   * @param {string} title Title.
   * @returns {string} Key.
   */
  function lineKey(place, speaker, title) {
    return [place, speaker, title].map(nameKey).join('|');
  }

  /** Reads one line of the text. */
  function readRow(at, row) {
    const section = /^\[(cast|answers|lines)\]$/i.exec(row);
    if (section) {
      at.section = section[1].toLowerCase();
      return '';
    }
    if (row.startsWith('#')) {
      at.section = 'lines';
      return ROWS.place(at, split(row.replace(/^#+/, '')));
    }
    if (at.section !== 'lines') {
      return ROWS[at.section](at, split(row));
    }
    if (row.startsWith('@')) {
      at.speaker = name(row.slice(1).replaceAll('@', ' '));
      at.scene = '';
      return at.speaker ? '' : 'noName';
    }
    if (row.startsWith('>')) {
      at.scene = `${at.scene} ${row.slice(1)}`.trim().slice(0, MAX_WORDS);
      return '';
    }
    return ROWS.line(at, split(row));
  }

  const split = (row) => row.split('|').map((part) => part.trim());

  /**
   * Reads the whole text.
   *
   * @param {string[]} rows Lines, from htmlToLines().
   * @returns {{places: object[], lines: object[], cast: object[], answers: object[],
   *   problems: Array<{row: number, error: string, text: string}>}} What it holds, and the rows that could not be read.
   */
  function parseImport(rows) {
    const out = { places: [], lines: [], cast: [], answers: [], problems: [] };
    const at = { out, section: 'lines', place: null, speaker: '', scene: '', seen: new Set() };
    rows.forEach((row, i) => {
      if (row && !row.startsWith('//')) {
        const error = readRow(at, row);
        if (error) {
          out.problems.push({ row: i + 1, error, text: row.slice(0, 60) });
        }
      }
    });
    return out;
  }

  // Shared look and saving for Parley's handouts.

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
    code: 'font-family:monospace;color:#ffd58a;white-space:nowrap;',
    pre: `font-family:monospace;font-size:0.88em;color:#ffd58a;background:${COLOR_HEADER_BG};border:1px solid ${COLOR_BORDER};border-left:3px solid ${COLOR_ACCENT};border-radius:3px;padding:6px 8px;margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere;`,
    link: `color:${COLOR_ACCENT};`,
    scene: `color:${COLOR_MUTED};font-style:italic;`,
    footer: `color:${COLOR_MUTED};font-size:0.85em;text-align:center;margin-top:16px;border-top:1px solid ${COLOR_BORDER};padding-top:8px;`,
  };

  /**
   * Builds a handout's header: the title (escaped) and a line of small print
   * under it (escaped). The Mod's icon, when it has one, is the handout's
   * journal avatar, so the header does not repeat it.
   *
   * @param {string} title Title text.
   * @param {string} subtitle Small print.
   * @returns {string} HTML.
   */
  function handoutHeader(title, subtitle) {
    return `<div style="${STYLE.header}"><h1 style="${STYLE.h1}">${escapeHtml(title)}</h1><p style="${STYLE.subtitle}">${escapeHtml(subtitle)}</p></div>`;
  }

  /**
   * Builds a table.
   *
   * @param {string[]} headings Column headings (escaped).
   * @param {string[][]} rows Row cells (trusted HTML).
   * @returns {string} HTML.
   */
  function table(headings, rows) {
    const head = headings.map((h) => `<th style="${STYLE.th}">${escapeHtml(h)}</th>`).join('');
    const body = rows
      .map(
        (cells) => '<tr>' + cells.map((c) => `<td style="${STYLE.td}">${c}</td>`).join('') + '</tr>'
      )
      .join('');
    return `<table style="${STYLE.table}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  }

  /**
   * Builds a list from a translated array.
   *
   * @param {*} items Strings.
   * @param {boolean} [ordered] Numbered list.
   * @returns {string} HTML.
   */
  function list(items, ordered = false) {
    const tag = ordered ? 'ol' : 'ul';
    const lis = (Array.isArray(items) ? items : [])
      .map((item) => `<li style="${STYLE.li}">${escapeHtml(item)}</li>`)
      .join('');
    return `<${tag}>${lis}</${tag}>`;
  }

  /**
   * Builds a block of code (escaped).
   *
   * @param {string} code Code text.
   * @returns {string} HTML.
   */
  function codeBlock(code) {
    return `<div style="${STYLE.pre}">${escapeHtml(code)}</div>`;
  }

  /**
   * Creates or updates a GM-only handout. Others with the same name are left alone:
   * the GM may have brought one from another game.
   *
   * @param {string} name Handout name.
   * @param {string} html Notes HTML.
   * @returns {object|null} The handout.
   */
  function upsertHandout(name, html) {
    const [primary] = findObjs({ _type: 'handout', name });
    const handout = primary || createObj('handout', { name });
    if (!handout) {
      return null;
    }
    if (handout.get('inplayerjournals')) {
      handout.set('inplayerjournals', '');
    }
    if (handout.get('controlledby')) {
      handout.set('controlledby', '');
    }
    handout.set('notes', html);
    return handout;
  }

  /**
   * Returns a handout's link for chat.
   *
   * @param {object} handout Roll20 handout.
   * @returns {string} HTML anchor.
   */
  function journalLink(handout) {
    return `<a href="http://journal.roll20.net/handout/${handout.id}" style="${STYLE.link}">${escapeHtml(handout.get('name'))}</a>`;
  }

  // Persistent state: settings and the dialogue.

  const CHECKS = {
    boolean: (raw) => parseBoolean(raw),
    percent: (raw) => clampNumber(raw, 0, 100),
  };

  /**
   * Checks a setting value.
   *
   * @param {string} key Setting.
   * @param {*} raw Value given.
   * @returns {{ok: boolean, value?: *}} Checked value.
   */
  function validateConfigValue(key, raw) {
    const entry = SETTINGS.find(([k]) => k === key);
    const value = entry ? CHECKS[entry[1]](raw) : null;
    return value === null ? { ok: false } : { ok: true, value };
  }

  /** Fills in missing or broken settings with defaults. */
  function mergeConfig(config) {
    const out = { ...DEFAULT_CONFIG };
    for (const [key] of SETTINGS) {
      const checked = key in config ? validateConfigValue(key, config[key]) : { ok: false };
      if (checked.ok) {
        out[key] = checked.value;
      }
    }
    return out;
  }

  /**
   * Returns a fresh state.
   *
   * @returns {object} places: id, code, name, page; speakers: id, name, and
   *   from the cast character, shown, voice and picture; lines: id, place,
   *   speaker, title, when, words, scene, track, secs, sent (its order) and
   *   gone (no longer in the imported text); answers: id, title, words, clip,
   *   secs; journals: IDs of the handouts made on demand, with what each is
   *   about; playersHandout: its ID.
   */
  function freshState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      config: { ...DEFAULT_CONFIG },
      notices: {},
      nextId: 1,
      nextSent: 1,
      places: [],
      speakers: [],
      lines: [],
      answers: [],
      journals: [],
      playersHandout: '',
    };
  }

  /**
   * Returns the Mod's state, creating or repairing it.
   *
   * @returns {object} State.
   */
  function getState() {
    if (!isRecord(state[STATE_KEY])) {
      state[STATE_KEY] = freshState();
    }
    const s = state[STATE_KEY];
    const fresh = freshState();
    for (const key of Object.keys(fresh)) {
      const same = typeof s[key] === typeof fresh[key] && s[key] !== null;
      if (!same || Array.isArray(s[key]) !== Array.isArray(fresh[key])) {
        s[key] = fresh[key];
      }
    }
    return s;
  }

  /**
   * Returns the settings.
   *
   * @returns {object} Settings.
   */
  function getConfig() {
    const s = getState();
    s.config = mergeConfig(s.config);
    return s.config;
  }

  /**
   * Makes a number that nothing else has. Commands use these numbers instead of
   * names, because players can read typed commands in the chat log.
   *
   * @returns {number} Number.
   */
  function newId() {
    const s = getState();
    s.nextId += 1;
    return s.nextId - 1;
  }

  /**
   * Changes one setting.
   *
   * @param {string} key Setting.
   * @param {*} raw Value.
   * @returns {{ok: boolean, value?: *}} Result.
   */
  function setConfigValue(key, raw) {
    const checked = validateConfigValue(key, raw);
    if (checked.ok) {
      getConfig()[key] = checked.value;
    }
    return checked;
  }

  /**
   * Applies One-Click useroptions that changed since they were last applied, so
   * a GM's later chat changes are not overwritten on every restart. An unticked
   * checkbox comes through as an empty value, which means off.
   *
   * @returns {void}
   */
  function applyGlobalConfig() {
    const all = typeof globalconfig === 'undefined' ? null : globalconfig;
    const branch = isRecord(all) ? all[STATE_KEY.toLowerCase()] || all[STATE_KEY] : null;
    if (!isRecord(branch)) {
      return;
    }
    const options = isRecord(branch.useroptions) ? branch.useroptions : branch;
    const s = getState();
    const applied = isRecord(s.notices.useroptions) ? s.notices.useroptions : {};
    for (const key of USEROPTION_KEYS) {
      if (key in options && options[key] !== applied[key]) {
        setConfigValue(key, toText(options[key]) === '' ? false : options[key]);
        applied[key] = options[key];
      }
    }
    s.notices.useroptions = applied;
  }

  // The saved dialogue: finding lines, and bringing in an imported text.

  const byId = (list, id) => list.find((x) => x.id === Number(id));

  const findPlace = (id) => byId(getState().places, id);
  const findSpeaker = (id) => byId(getState().speakers, id);
  const findLine = (id) => byId(getState().lines, id);
  const findAnswer = (id) => byId(getState().answers, id);

  /** The key of a saved line. */
  function savedKey(line) {
    return lineKey(findPlace(line.place)?.code, findSpeaker(line.speaker)?.name, line.title);
  }

  /** Lists the saved lines by their keys. */
  const savedLines = () => new Map(getState().lines.map((line) => [savedKey(line), line]));

  // What an import can change about a line that is already saved.
  const FIELDS = ['title', 'when', 'words', 'scene', 'track', 'secs'];
  const differs = (line, wanted) => FIELDS.some((f) => (line[f] || '') !== (wanted[f] || ''));

  /**
   * Compares an imported text with what is saved.
   *
   * @param {object} parsed From parseImport().
   * @returns {{added: number, changed: number, same: number, gone: object[]}} Counts, and the saved lines it no longer has.
   */
  function compareImport(parsed) {
    const saved = savedLines();
    const out = { added: 0, changed: 0, same: 0, gone: [] };
    for (const line of parsed.lines) {
      const old = saved.get(line.key);
      saved.delete(line.key);
      if (!old) {
        out.added += 1;
      } else if (differs(old, line)) {
        out.changed += 1;
      } else {
        out.same += 1;
      }
    }
    // A text with no lines at all, such as a new cast, says nothing about them.
    out.gone = parsed.lines.length ? [...saved.values()] : [];
    return out;
  }

  /** Finds a record by name, or makes it. */
  function ensure(list, field, value) {
    const wanted = nameKey(value);
    let found = list.find((x) => nameKey(x[field]) === wanted);
    if (!found) {
      found = { id: newId(), [field]: value };
      list.push(found);
    }
    return found;
  }

  /** Sets a value, or removes it when there is none. */
  function put(record, field, value) {
    if (value) {
      record[field] = value;
    } else {
      delete record[field];
    }
  }

  function applyCast(cast) {
    const { speakers } = getState();
    for (const part of cast) {
      const speaker = ensure(speakers, 'name', part.name);
      ['character', 'shown', 'voice', 'picture'].forEach((f) => put(speaker, f, part[f]));
    }
  }

  function applyAnswers(answers) {
    const s = getState();
    if (answers.length) {
      // The text holds the whole set. Answers that stay keep their numbers.
      const old = s.answers;
      s.answers = answers.map((a) => ({
        ...a,
        id: old.find((o) => nameKey(o.title) === nameKey(a.title))?.id || newId(),
      }));
    }
  }

  /** Puts the saved lines in the order of the text, with those it lacks at the end. */
  function sortLike(list, wanted, key) {
    const order = new Map(wanted.map((x, i) => [key(x), i]));
    const place = (x) => order.get(key(x)) ?? wanted.length;
    list.sort((a, b) => place(a) - place(b));
  }

  /**
   * Saves an imported text. Lines keep their numbers and sent marks. Lines the
   * text no longer has are marked, and kept until removeGone().
   *
   * @param {object} parsed From parseImport().
   * @returns {void}
   */
  function applyImport(parsed) {
    const s = getState();
    const saved = savedLines();
    for (const p of parsed.places) {
      const place = ensure(s.places, 'code', p.code);
      place.name = p.name;
      put(place, 'page', p.page);
    }
    const kept = new Set();
    const places = new Map(s.places.map((p) => [nameKey(p.code), p.id]));
    for (const wanted of parsed.lines) {
      let line = saved.get(wanted.key);
      if (!line) {
        line = {
          id: newId(),
          place: places.get(nameKey(wanted.place)),
          speaker: ensure(s.speakers, 'name', wanted.speaker).id,
        };
        s.lines.push(line);
      }
      FIELDS.forEach((f) => put(line, f, wanted[f]));
      kept.add(line.id);
    }
    if (kept.size) {
      s.lines.forEach((line) => put(line, 'gone', !kept.has(line.id)));
    }
    applyCast(parsed.cast);
    applyAnswers(parsed.answers);
    const order = new Map(parsed.lines.map((l, i) => [l.key, i]));
    const keys = new Map(s.lines.map((l) => [l.id, order.get(savedKey(l)) ?? order.size]));
    s.lines.sort((a, b) => keys.get(a.id) - keys.get(b.id));
    sortLike(s.places, parsed.places, (p) => nameKey(p.code));
  }

  /**
   * Removes the lines that the last import no longer had, and the places and
   * speakers left with nothing.
   *
   * @returns {number} Lines removed.
   */
  function removeGone() {
    const s = getState();
    const gone = s.lines.filter((line) => line.gone);
    s.lines = s.lines.filter((line) => !line.gone);
    const emptied = (field, id) =>
      gone.some((line) => line[field] === id) && !s.lines.some((line) => line[field] === id);
    s.places = s.places.filter((p) => !emptied('place', p.id));
    s.speakers = s.speakers.filter((p) => !emptied('speaker', p.id));
    return gone.length;
  }

  /**
   * Lists the lines of a place, a speaker, or both.
   *
   * @param {{place?: object, speaker?: object}} where Place, speaker.
   * @returns {object[]} Lines.
   */
  function linesOf({ place, speaker }) {
    return getState().lines.filter(
      (l) => (!place || l.place === place.id) && (!speaker || l.speaker === speaker.id)
    );
  }

  /**
   * Lists the people who speak in a place.
   *
   * @param {object} place Place.
   * @returns {object[]} Speakers, in the order they first speak.
   */
  function speakersIn(place) {
    return [...new Set(linesOf({ place }).map((l) => l.speaker))].map(findSpeaker);
  }

  /**
   * Finds lines by their speaker, title, when and words. Every word must be there.
   *
   * @param {string} text What to look for.
   * @returns {object[]} Lines.
   */
  function searchLines(text) {
    const words = toText(text).split(/\s+/).map(nameKey).filter(Boolean);
    if (!words.length) {
      return [];
    }
    return getState().lines.filter((line) => {
      const all = [findSpeaker(line.speaker)?.name, line.title, line.when, line.words]
        .map(nameKey)
        .join(' ');
      return words.every((w) => all.includes(w));
    });
  }

  /** Whether a page's name holds a code as a word of its own: "Journey R1, R3 - Bridge" holds R3. */
  function holdsCode(pageName, code) {
    return pageName
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .includes(code.toLowerCase());
  }

  /**
   * Finds the places on a page: by the page's name in the import, or else by
   * the place's code or name in the page's name.
   *
   * @param {string} pageName Page name.
   * @returns {object[]} Places.
   */
  function placesOnPage(pageName) {
    const { places } = getState();
    const wanted = nameKey(pageName);
    const exact = places.filter((p) => p.page && nameKey(p.page) === wanted);
    if (exact.length || !wanted) {
      return exact;
    }
    return places.filter(
      (p) => holdsCode(pageName, p.code) || (nameKey(p.name) && wanted.includes(nameKey(p.name)))
    );
  }

  /**
   * Lists the short answers a speaker has. An answer that the speaker has as a
   * line of their own is that line.
   *
   * @param {object} speaker Speaker.
   * @returns {Array<{answer: object, line?: object}>} Answers.
   */
  function answersFor(speaker) {
    const own = new Map(linesOf({ speaker }).map((l) => [nameKey(l.title), l]));
    return getState().answers.map((answer) => ({ answer, line: own.get(nameKey(answer.title)) }));
  }

  /**
   * Whether a line is one of the short answers, in the speaker's own recording.
   *
   * @param {object} line Line.
   * @returns {boolean} True for a short answer.
   */
  function isAnswer(line) {
    return getState().answers.some((a) => nameKey(a.title) === nameKey(line.title));
  }

  /**
   * Gathers what is needed to say a line, or a speaker's short answer.
   *
   * @param {object|undefined} line Line.
   * @param {object} [speaker] Speaker of an answer.
   * @param {object} [answer] Answer.
   * @returns {object|null} speaker, line, title, words, scene, secs, track (the
   *   Jukebox title, or nothing) and ref (its number in commands).
   */
  function itemOf(line, speaker, answer) {
    if (line) {
      const who = findSpeaker(line.speaker);
      return {
        line,
        speaker: who,
        title: line.title,
        words: line.words,
        scene: line.scene || '',
        when: line.when || '',
        secs: line.secs || 0,
        track: line.track || `VO ${who.name} - ${line.title}`,
        ref: String(line.id),
      };
    }
    if (!speaker || !answer) {
      return null;
    }
    return {
      speaker,
      title: answer.title,
      words: answer.words,
      scene: '',
      when: '',
      secs: answer.secs || 0,
      track: speaker.voice && answer.clip ? `${speaker.voice}-${answer.clip}` : '',
      ref: `${speaker.id}.${answer.id}`,
    };
  }

  /**
   * Finds what a command names: a line's number, or `speaker.answer` for a short answer.
   *
   * @param {*} ref Reference.
   * @returns {object|null} From itemOf().
   */
  function findItem(ref) {
    const found = /^(\d{1,9})(?:\.(\d{1,9}))?$/.exec(toText(ref));
    if (!found) {
      return null;
    }
    const [, first, second] = found;
    if (!second) {
      return itemOf(findLine(first));
    }
    const speaker = findSpeaker(first);
    const own = speaker && answersFor(speaker).find((a) => a.answer.id === Number(second))?.line;
    return itemOf(own, speaker, findAnswer(second));
  }

  /**
   * Lists everything that could have a recording: every line, and the short
   * answers of every speaker with a voice.
   *
   * @returns {object[]} From itemOf().
   */
  function allItems() {
    const { lines, speakers } = getState();
    const answers = speakers
      .filter((s) => s.voice)
      .flatMap((s) =>
        answersFor(s)
          .filter((a) => !a.line)
          .map((a) => itemOf(undefined, s, a.answer))
      );
    return [...lines.map((l) => itemOf(l)), ...answers];
  }

  var en = {
    on: 'On',
    off: 'Off',
    yes: 'Yes',
    no: 'No',
    page: '{from} to {to} of {all}',
    counts: '{lines} lines, {speakers} speakers',
    empty: 'There are no lines yet. Click **Import** to add some.',
    nowhere:
      'No place in your dialogue matches the page the players are on, or the one you are looking at.',
    speaking: 'Speaking: {speaker}, {title}.',
    waiting: 'Waiting: {count}.',
    willSay: '{speaker}, {title}: waiting for the voice before it.',
    noAnswers: 'There are no short answers. Add them to the import text, under **[answers]**.',
    answersSilent: '{count} of {all} have no recording for this speaker.',
    buttons: {
      allLines: 'All their lines',
      answers: 'Short answers',
      back: 'Back',
      checkAgain: 'Check again',
      checkText: 'Check the text',
      clearText: 'Clear the text',
      delete: 'Delete',
      deleteAll: 'Delete all',
      find: 'Search',
      help: 'Help',
      here: 'Here',
      hideReady: 'Hide at load',
      import: 'Import',
      importNow: 'Import',
      journal: 'Make a journal',
      journals: 'Voice journals',
      list: 'List',
      menu: 'Menu',
      more: 'More',
      newParty: 'New party',
      next: 'Next',
      place: 'Place',
      places: 'Places',
      preview: 'Preview',
      recordings: 'Recordings',
      removeGone: 'Remove old lines',
      send: 'Send',
      settings: 'Settings',
      speakers: 'Speakers',
      stop: 'Stop talking',
    },
    titles: {
      answers: 'Short answers',
      found: 'Found: {count}',
      help: 'Parley commands',
      import: 'Import dialogue',
      journals: 'Voice journals',
      party: 'New party',
      places: 'Places',
      preview: 'Preview',
      recordings: 'Recordings',
      settings: 'Settings',
      speakers: 'Speakers',
      waiting: 'Up next',
    },
    marks: {
      sent: 'Sent',
      gone: 'Not in the last import',
      silent: 'No recording',
    },
    found: {
      none: 'No line has all of those words.',
    },
    ask: {
      find: 'Search for',
      removeGone: 'Remove {count} old lines?',
    },
    recordings: {
      found: 'Found',
      missing: 'Missing',
      twice: 'More than one track',
      twiceNote: 'Where tracks share a title, Parley plays the first.',
      note: 'Tracks are matched by title. Lines without a recording are sent as text only.',
    },
    import: {
      ready:
        'Paste your lines into this handout and save it. The instructions in it show how to write them.',
      cleared: 'The text is gone from the handout. Your lines are saved.',
      nothing: 'There is nothing to import in the handout yet.',
      added: '**{count}** new lines',
      changed: '**{count}** changed lines',
      same: '**{count}** lines with no changes',
      gone: '**{count}** saved lines that are not in this text. They will be kept.',
      cast: '**{count}** speakers in the cast',
      answers: '**{count}** short answers',
      hint: 'Nothing is saved until you click Import.',
      done: 'Imported: **{added}** new lines and **{changed}** changed lines.',
      kept: '{count} older lines were not in this text and have been kept: {names}',
      clearHint:
        'Players can read the text of any handout with their browser’s developer tools. Clear it once you have a copy somewhere else.',
      removed: 'Lines removed: **{count}**.',
    },
    problems: {
      heading: 'Rows left out: {count}',
      row: 'Row {row}: {why}',
      more: 'And {count} more.',
      noName: 'it has no name.',
      noSpeaker: 'there is no place (#) and speaker (@) above it.',
      badLine: 'a line needs: Title | When | Words.',
      badAnswer: 'an answer needs: Title | Words.',
      badSeconds: 'the length must be a number of seconds, up to 600.',
      badPicture: 'the picture must be a link that starts with https://.',
      tooLong: 'the words are too long for one line.',
      twice: 'this place has another line with the same speaker and title.',
      tooMany: 'there are too many lines.',
    },
    journals: {
      name: '{mod} - Voices - {name}',
      subtitle: 'For the GM only',
      about:
        'A voice journal is a handout with every line of a place or speaker. Players can read it with their browser’s developer tools, so delete it when you have finished.',
      none: 'There are none. Open a place or a speaker to make one.',
      made: 'Ready:',
    },
    dialogue: {
      title: 'Dialogue',
      subtitle: 'What people have told you',
      empty: 'Nobody has spoken yet.',
    },
    party: {
      ask: 'This clears every Sent mark and the players’ Dialogue handout, for a new group of players. Your lines are kept.',
      done: 'Ready for a new party.',
    },
    settings: {
      voiceVolume: {
        label: 'Voice volume',
        desc: 'How loud recordings play, from 0 to 100.',
      },
      pictures: {
        label: 'Pictures',
        desc: 'Show the speaker’s picture beside the words.',
      },
      playersHandout: {
        label: 'Dialogue handout',
        desc: 'Keep a handout for the players with the lines they have heard.',
      },
      showReadyMessage: {
        label: 'Show the ready message at load',
        desc: 'A short card for you each time the API sandbox starts.',
      },
    },
    errors: {
      gmOnly: 'Only the GM can use Parley.',
      unknown: 'Parley has no command called “{command}”. Type !parley help for the list.',
      notFound: 'That is no longer there. Open the list again.',
      queueFull: 'Too many lines are waiting already.',
      badSetting: 'Parley cannot use that setting or value.',
      internal: 'Something went wrong in Parley. The API console has the details.',
    },
    help: {
      menu: 'Open the menu.',
      here: 'Show the lines for the page the players are on.',
      places: 'List the places.',
      speakers: 'List the speakers.',
      find: 'Search the lines. Players can read what you type here.',
      send: 'Preview a line, send it, or send it after the voice now playing.',
      stop: 'Stop talking, and forget the lines that are waiting.',
      recordings: 'Show which lines have a Jukebox track.',
      import: 'Check the text in the import handout, then import it.',
      journals: 'List or delete your voice journals.',
      party: 'Clear the Sent marks and the players’ Dialogue handout.',
      set: 'Open the settings, or change one.',
      help: 'Show this list.',
    },
    welcome: {
      body: '**Parley {version}** is installed. Import your lines, then send them from the menu.',
    },
    ready: {
      body: '**Parley {version}** is ready.',
      hint: 'To see a card like this every time, turn on “{setting}” in Settings.',
    },
    handout: {
      subtitle: 'Help for the GM',
      overview: {
        heading: 'Overview',
        body: 'Parley holds what your NPCs say and sends it to chat one line at a time, with the speaker’s picture and voice recording. Recordings are optional: a line without one is sent as text.',
      },
      start: {
        heading: 'Getting started',
        steps: [
          'Type !parley and click Import. This makes the handout Parley - Import, for you only, with instructions in it.',
          'Put your lines in the handout in place of the instructions, and save it.',
          'Type !parley import to see what will change and which rows cannot be read, then click Import.',
          'Upload any recordings to the Jukebox. Recordings in the menu shows which lines have one.',
          'Type !parley, click Here, and send a line.',
        ],
      },
      format: {
        heading: 'Writing your lines',
        points: [
          'A row that starts with # is a place: code, name, and the name of its map page.',
          'A row that starts with @ is who speaks the lines under it.',
          'A row that starts with > is what the players see happen. It goes with the next line.',
          'Other rows are lines: title, when to use it, and the words. The Jukebox track and its length in seconds can follow.',
          'Words in [square brackets] are left out, so you can keep notes for whoever records the line.',
          'In [cast], a speaker can have a character, a name for players to see, a voice, and a link to a picture. Without them, Parley looks for a character with the speaker’s name.',
          'A row that starts with // is left out.',
          'You can import again at any time. A line with the same place, speaker and title is changed, not added. Lines that the text no longer has are kept until you click Remove old lines.',
        ],
      },
      sending: {
        heading: 'Finding and sending lines',
        points: [
          'Here shows the place whose page the players are on, or else the page you are looking at.',
          'Places, Speakers and Search find lines in other ways.',
          'Preview shows the card to you only, with no sound.',
          'Send says the line at once, and stops any voice that is playing.',
          'Next says the line when the voices before it have finished.',
          'Stop talking stops the voice and forgets the lines that are waiting.',
          'A tick marks the lines you have sent. New party clears the ticks.',
        ],
      },
      voices: {
        heading: 'Voice recordings',
        points: [
          'A line plays the Jukebox track named in its row, or else the track called VO Speaker - Title. Capitals, spaces and punctuation do not matter.',
          'Only one voice plays at a time. Parley never stops your music or other sounds.',
          'Give the length in seconds where you can. Roll20 does not always say when a track ends, and the length tells Parley when to stop it.',
          'The same recording waits a second before it plays again, as Roll20 can miss a quicker restart.',
        ],
      },
      answers: {
        heading: 'Short answers',
        points: [
          'Lines under [answers], such as yes and no, can be said by every speaker. Open a speaker and click Short answers.',
          'The recording is the track named after the speaker’s voice, a hyphen, and the ending in the answer’s row, such as deep-voice-yes.',
          'If the speaker has a line of their own with the same title, that line is used.',
        ],
      },
      players: {
        heading: 'What players see',
        points: [
          'Players see the card in chat, and hear the recording if they have the Jukebox turned up.',
          'The handout Dialogue keeps the lines they have heard, place by place. Short answers are left out. You can turn it off in the settings.',
        ],
      },
      secrets: {
        heading: 'Keeping lines secret',
        points: [
          'Players with their browser’s developer tools can read the text of every handout, the title of every Jukebox track, and what you type in chat.',
          'After an import, click Clear the text. Your lines stay saved in Parley, where players have not been found able to read them.',
          'Name tracks by number, such as VO 0001, so that their titles give nothing away.',
          'Parley’s buttons use numbers, not words. A search is typed in chat, so players could read what you searched for.',
          'A voice journal is a handout with every line of a place or speaker, with buttons. Delete it when you have finished.',
        ],
      },
      authors: {
        heading: 'For Mod authors',
        body: 'Other Mods can say your lines. Name a line by its number, or by its speaker and title.',
      },
      commands: { heading: 'Commands' },
      settings: { heading: 'Settings' },
      credits: { heading: 'Credits' },
      columns: { command: 'Command', does: 'What it does', key: 'Name', setting: 'Setting' },
    },
    importGuide: `// Paste your lines here in place of this text, save, then type !parley import
// Rows that start with // are left out.
//
// # Code | Place | Name of its map page
// @ Speaker
// > What the players see happen (optional, for the next line)
// Title | When to use it | The words
// Title | When to use it | The words | Jukebox track | Length in seconds
//
// [cast]
// Speaker | Character | Name players see | Voice | Picture link
//
// [answers]
// Title | Words | End of the track's name | Length in seconds
//
// Only the first part of each row is needed in the cast.
// A line's track is called VO Speaker - Title unless you name another.
// A short answer's track is the speaker's voice, a hyphen, and the end given here.`,
  };

  // The Mod's text. English only for now. Every word is in src/locales, so that
  // other languages can be added without touching the rest.

  /** Finds a text, or a list of texts. */
  const find = (key) => key.split('.').reduce((at, part) => at?.[part], en);

  /**
   * Returns a list of texts.
   *
   * @param {string} key Dot-separated key.
   * @returns {string[]} Texts.
   */
  const trList = (key) => find(key) || [];

  /**
   * Returns text with its {placeholders} filled in.
   *
   * @param {string} key Dot-separated key.
   * @param {object} [vars] Values.
   * @returns {string} Text, or the key when there is none.
   */
  function tr(key, vars = {}) {
    const value = find(key);
    return typeof value === 'string'
      ? value.replaceAll(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`))
      : key;
  }

  /**
   * Returns text as HTML, with **bold** turned into <strong>. The rest is escaped.
   *
   * @param {string} key Key.
   * @param {object} [vars] Values.
   * @returns {string} HTML.
   */
  function rich(key, vars = {}) {
    return escapeHtml(tr(key, vars)).replaceAll(/\*\*([^*]{1,200})\*\*/g, '<strong>$1</strong>');
  }

  // The handouts: the import text, the players' Dialogue, and the GM's voice
  // journals. Players' browsers can read the text of every handout, GM-only
  // ones too, so the import text can be cleared and the voice journals are only
  // made when asked for.

  const UPDATE_MS = 1000;
  let timer = null;

  /** Builds a handout: a header, then its body (trusted HTML). */
  const page = (title, subtitle, body) =>
    `<div style="${STYLE.outer}">${handoutHeader(title, subtitle)}${body}</div>`;

  const heading = (text) => `<h2 style="${STYLE.h2}">${escapeHtml(text)}</h2>`;
  const paragraph = (html) => `<p style="${STYLE.p}">${html}</p>`;

  /** Makes a handout, for the GM only unless given players. */
  function make(name, inplayerjournals = '') {
    const avatar = {};
    return createObj('handout', { name, inplayerjournals, ...avatar });
  }

  // ------------------------------------------------------------------ import text

  /** The text a new or cleared import handout holds: how to write the lines. */
  const importGuide = () =>
    tr('importGuide')
      .split('\n')
      .map((line) => `<p>${escapeHtml(line) || '<br>'}</p>`)
      .join('');

  /**
   * Finds the import handout, or makes it with instructions in it.
   *
   * @returns {{handout: object, made: boolean}} Handout.
   */
  function importHandout() {
    const [found] = findObjs({ _type: 'handout', name: HANDOUT_IMPORT_NAME });
    if (found) {
      return { handout: found, made: false };
    }
    const handout = make(HANDOUT_IMPORT_NAME);
    handout.set('notes', importGuide());
    return { handout, made: true };
  }

  /**
   * Puts the instructions back in place of the imported text.
   *
   * @returns {object} Handout.
   */
  function clearImport() {
    const { handout } = importHandout();
    handout.set('notes', importGuide());
    return handout;
  }

  // ------------------------------------------------------------------ players' Dialogue

  /**
   * The name players see for a speaker.
   *
   * @param {object} speaker Speaker.
   * @returns {string} Name.
   */
  const shownName = (speaker) => speaker.shown || speaker.name;

  /** Lists the lines players have heard, in the order they heard them. */
  const heard = () =>
    getState()
      .lines.filter((line) => line.sent && !isAnswer(line))
      .sort((a, b) => a.sent - b.sent);

  /** Draws one line that players have heard. */
  function saidLine(line) {
    const scene = line.scene
      ? `<span style="${STYLE.scene}">${escapeHtml(line.scene)}</span><br>`
      : '';
    const who = escapeHtml(shownName(findSpeaker(line.speaker)));
    return paragraph(`${scene}<strong>${who}:</strong> ${escapeHtml(line.words)}`);
  }

  /** Builds the players' handout: what was said, place by place. */
  function buildDialogue(lines) {
    const places = [...new Set(lines.map((line) => line.place))];
    const body = places.map((id) => {
      const said = lines.filter((line) => line.place === id).map(saidLine);
      return heading(findPlace(id).name) + said.join('');
    });
    const empty = paragraph(escapeHtml(tr('dialogue.empty')));
    return page(tr('dialogue.title'), tr('dialogue.subtitle'), body.join('') || empty);
  }

  /** Writes the players' handout. It is made with the first line sent. */
  function updateDialogue() {
    timer = null;
    const s = getState();
    if (!getConfig().playersHandout) {
      return;
    }
    const lines = heard();
    let handout = getObj('handout', s.playersHandout);
    if (!handout) {
      if (!lines.length) {
        return;
      }
      handout = make(tr('dialogue.title'), 'all');
      s.playersHandout = handout.id;
    }
    handout.set('notes', buildDialogue(lines));
  }

  /**
   * Writes the players' handout shortly, once for changes that come together.
   *
   * @returns {void}
   */
  function scheduleDialogue() {
    clearTimeout(timer);
    timer = setTimeout(updateDialogue, UPDATE_MS);
  }

  // ------------------------------------------------------------------ voice journals

  const JOURNALS = {
    place: { find: findPlace, title: (place) => `${place.code}: ${place.name}` },
    speaker: { find: findSpeaker, title: (speaker) => speaker.name },
  };

  /** Draws one line with its buttons. */
  function journalItem(item) {
    const act = (action, primary) =>
      button(tr(`buttons.${action}`), `${COMMAND} ${action} ${item.ref}`, { primary });
    const when = item.when ? ` <span style="${STYLE.scene}">${escapeHtml(item.when)}</span>` : '';
    return [
      paragraph(`<strong>${escapeHtml(item.title)}</strong>${when}<br>${escapeHtml(item.words)}`),
      buildButtonGrid([act('send', true), act('next', false)], 2, HANDOUT_BODY_PX),
    ].join('');
  }

  /** Builds a speaker's part of a journal: lines, then short answers. */
  function journalSpeaker(speaker, place) {
    const lines = linesOf({ place, speaker }).map((line) => journalItem(itemOf(line)));
    const answers = answersFor(speaker)
      .filter((a) => !a.line)
      .map(({ answer }) => itemOf(undefined, speaker, answer))
      .map((item) => button(item.title, `${COMMAND} send ${item.ref}`));
    const grid = answers.length
      ? paragraph(`<strong>${escapeHtml(tr('titles.answers'))}</strong>`) +
        buildButtonGrid(answers, 3, HANDOUT_BODY_PX)
      : '';
    return heading(speaker.name) + lines.join('') + grid;
  }

  /** Writes a journal's text. */
  function fillJournal(handout, kind, about) {
    const [place, speakers] = kind === 'place' ? [about, speakersIn(about)] : [undefined, [about]];
    const body = speakers.map((speaker) => journalSpeaker(speaker, place)).join('');
    handout.set('notes', page(JOURNALS[kind].title(about), tr('journals.subtitle'), body));
  }

  /**
   * Lists the journals that still exist.
   *
   * @returns {Array<{id: string, kind: string, about: number}>} Journals.
   */
  function listJournals() {
    const s = getState();
    s.journals = s.journals.filter((j) => getObj('handout', j.id));
    return s.journals;
  }

  /**
   * Makes a GM-only journal of a place's or a speaker's lines, or writes it again.
   *
   * @param {string} kind place or speaker.
   * @param {*} id Its number.
   * @returns {object|null} Handout, or null when there is no such place or speaker.
   */
  function makeJournal(kind, id) {
    const about = Object.hasOwn(JOURNALS, kind) ? JOURNALS[kind].find(id) : null;
    if (!about) {
      return null;
    }
    const journals = listJournals();
    const old = journals.find((j) => j.kind === kind && j.about === about.id);
    const name = tr('journals.name', { mod: SCRIPT_NAME, name: JOURNALS[kind].title(about) });
    const handout = old ? getObj('handout', old.id) : make(name);
    if (!old) {
      journals.push({ id: handout.id, kind, about: about.id });
    }
    fillJournal(handout, kind, about);
    return handout;
  }

  /**
   * Deletes journals that this Mod made.
   *
   * @param {Function} [which] Picks them. All, when left out.
   * @returns {number} How many.
   */
  function deleteJournals(which = () => true) {
    const s = getState();
    const chosen = listJournals().filter(which);
    chosen.forEach((j) => getObj('handout', j.id).remove());
    s.journals = s.journals.filter((j) => !chosen.includes(j));
    return chosen.length;
  }

  /**
   * Writes every journal again, after an import. One whose place or speaker has
   * gone is deleted.
   *
   * @returns {void}
   */
  function refreshJournals() {
    for (const { id, kind, about } of [...listJournals()]) {
      if (!makeJournal(kind, about)) {
        deleteJournals((j) => j.id === id);
      }
    }
  }

  // The Help handout (GM only). Keep it in step with README.md.

  const TEXT_EXAMPLE = [
    '# 1A | The Toll Bridge | Adventure 1A - The Toll Bridge',
    '@ Big Dunstan',
    '> He leans on the barrier.',
    'Opening price | The party arrives | Four hundred gold, please. Each.',
    'Rings the bell | He rings it | That is my bell. | VO 0002 | 2.5',
    '',
    '[cast]',
    'Big Dunstan | Dunstan the Toll Keeper | A huge man | deep-voice',
    '',
    '[answers]',
    'Yes | Yes. | yes',
  ].join('\n');

  const API_EXAMPLE = [
    "if (globalThis.Parley) Parley.say('Big Dunstan/Opening price');",
    "Parley.say('Big Dunstan/Rings the bell', { next: true });",
    'Parley.stop();',
    'Parley.isSpeaking(); // true, false',
    'Parley.list(); // [{ id, place, speaker, title, sent }]',
  ].join('\n');

  const h = (key) => escapeHtml(tr(`handout.${key}`));
  const p = (key) => `<p style="${STYLE.p}">${h(key)}</p>`;
  const link = ([text, href]) => `<a href="${href}" style="${STYLE.link}">${text}</a>`;
  const code = (text) => `<span style="${STYLE.code}white-space:normal">${escapeHtml(text)}</span>`;
  const section = (key, ...body) =>
    [`<h2 style="${STYLE.h2}">`, h(`${key}.heading`), '</h2>', ...body].join('');
  const points = (key, ordered) => list(trList(`handout.${key}`), ordered);
  const columns = (...keys) => keys.map((key) => tr(`handout.columns.${key}`));

  /** Builds the Help handout. */
  function buildHelpHtml() {
    const commands = HELP_COMMANDS.map(([text, key]) => [
      code(`${COMMAND} ${text}`.trim()),
      escapeHtml(tr(`help.${key}`)),
    ]);
    const settings = SETTINGS.map(([key]) => [
      code(key),
      escapeHtml(tr(`settings.${key}.label`)),
      escapeHtml(tr(`settings.${key}.desc`)),
    ]);
    return [
      `<div style="${STYLE.outer}">`,
      handoutHeader(SCRIPT_NAME, `${SCRIPT_VERSION} • ${tr('handout.subtitle')}`),
      section('overview', p('overview.body')),
      section('start', points('start.steps', true)),
      section('format', codeBlock(TEXT_EXAMPLE), points('format.points')),
      section('sending', points('sending.points')),
      section('voices', points('voices.points')),
      section('answers', points('answers.points')),
      section('players', points('players.points')),
      section('secrets', points('secrets.points')),
      section('authors', p('authors.body'), codeBlock(API_EXAMPLE)),
      section('commands', table(columns('command', 'does'), commands)),
      section('settings', table(columns('key', 'setting', 'does'), settings)),
      section(
        'credits',
        `<p style="${STYLE.p}">${link(AUTHOR_LINKS.profile)} • ${link(AUTHOR_LINKS.github)}</p>`
      ),
      `<div style="${STYLE.footer}">${SCRIPT_NAME} ${SCRIPT_VERSION}</div>`,
      '</div>',
    ].join('');
  }

  /**
   * Makes the Help handout, or brings it up to date for a new version.
   *
   * @returns {object} The handout.
   */
  function updateHelp() {
    const { notices } = getState();
    const [handout] = findObjs({ _type: 'handout', name: HANDOUT_HELP_NAME });
    if (handout && notices.help === SCRIPT_VERSION) {
      return handout;
    }
    notices.help = SCRIPT_VERSION;
    return upsertHandout(HANDOUT_HELP_NAME, buildHelpHtml());
  }

  // Plays voice recordings from the Jukebox. Only tracks that a line names are
  // ever started or stopped, so music and effects are left alone.
  //
  // What Roll20 does, measured on 2026-12-26:
  // - With a GM online, a clip's end sets softstop to true and tells Mods.
  // - With only players online nothing happens at the end: the track stays
  //   marked as playing, and sounds again whenever another track changes. So a
  //   timer always stops the track shortly after its length.
  // - A track that is stopped and started within about 0.75 s stays silent, or
  //   restarts for some people only. Another track can start at once.

  // now: the clip playing or about to (item, track, serial); queue: items
  // waiting, each with what to do when its turn comes; stopped: when each track
  // was last stopped.
  const runtime = { now: null, queue: [], serial: 0, stopped: new Map() };

  /**
   * Lists the Jukebox tracks by the letters and digits of their titles.
   *
   * @returns {Map<string, object[]>} Tracks.
   */
  function trackIndex() {
    const index = new Map();
    for (const track of findObjs({ _type: 'jukeboxtrack' })) {
      const key = nameKey(track.get('title'));
      index.set(key, [...(index.get(key) || []), track]);
    }
    return index;
  }

  /**
   * Finds an item's recording.
   *
   * @param {object} item From itemOf().
   * @param {Map<string, object[]>} [index] From trackIndex(), when looking up many.
   * @returns {object|undefined} Track. The first, when several share the title.
   */
  function recordingOf(item, index = trackIndex()) {
    return item.track ? index.get(nameKey(item.track))?.[0] : undefined;
  }

  /** Marks a track as stopped. One that had finished by itself needs no gap before it plays again. */
  function silence(track) {
    if (!track.get('softstop')) {
      runtime.stopped.set(track.id, Date.now());
    }
    track.set({ playing: false, softstop: false });
  }

  /** Stops every voice that is marked as playing, whoever started it. */
  function silenceVoices() {
    const voices = new Set(allItems().map((item) => nameKey(item.track)));
    findObjs({ _type: 'jukeboxtrack', playing: true })
      .filter((track) => voices.has(nameKey(track.get('title'))))
      .forEach(silence);
  }

  /** How long to wait before taking a clip as finished. */
  function lengthOf(item) {
    return item.secs
      ? item.secs * 1000 + LOAD_MS
      : (item.words.length / SLOWEST_CHARS_PER_SECOND) * 1000 + UNKNOWN_EXTRA_MS;
  }

  /** Runs something later, unless another clip has started or everything has stopped. */
  function later(ms, fn) {
    const { serial } = runtime;
    setTimeout(() => {
      if (runtime.serial !== serial) {
        return;
      }
      try {
        fn();
      } catch (err) {
        log(`${SCRIPT_NAME}: ${err?.stack || err}`);
      }
    }, ms);
  }

  /** Says the next waiting item, if any. */
  function playNext() {
    runtime.now = null;
    runtime.serial += 1;
    const next = runtime.queue.shift();
    if (next) {
      next.begin(next.item);
    }
  }

  /** The clip playing has ended. */
  function finish() {
    silence(runtime.now.track);
    playNext();
  }

  function start$1() {
    const { item, track } = runtime.now;
    runtime.now.started = Date.now();
    track.set({ playing: false, softstop: false });
    track.set({
      playing: true,
      softstop: false,
      loop: false,
      volume: getConfig().voiceVolume,
    });
    later(lengthOf(item), finish);
  }

  /**
   * Plays an item's recording, in place of any voice now playing.
   *
   * @param {object} item From itemOf().
   * @returns {boolean} Whether it has a recording.
   */
  function playVoice(item) {
    const track = recordingOf(item);
    silenceVoices();
    runtime.serial += 1;
    runtime.now = track ? { item, track, started: 0 } : null;
    if (!track) {
      return false;
    }
    const since = Date.now() - (runtime.stopped.get(track.id) ?? -Infinity);
    if (since >= RESTART_GAP_MS) {
      start$1();
    } else {
      later(RESTART_GAP_MS - since, start$1);
    }
    return true;
  }

  /**
   * Does something with an item when the voice now playing has finished, and
   * those already waiting: at once when there is none.
   *
   * @param {object} item From itemOf().
   * @param {Function} begin Says the item.
   * @returns {'now'|'waiting'|'full'} What happened.
   */
  function queueVoice(item, begin) {
    if (!runtime.now) {
      begin(item);
      return 'now';
    }
    if (runtime.queue.length >= MAX_QUEUE) {
      return 'full';
    }
    runtime.queue.push({ item, begin });
    return 'waiting';
  }

  /**
   * Carries on with what is waiting, after an item without a recording.
   *
   * @returns {void}
   */
  function carryOn() {
    if (!runtime.now) {
      playNext();
    }
  }

  /**
   * Stops talking, and forgets what was waiting.
   *
   * @returns {void}
   */
  function stopVoices() {
    runtime.serial += 1;
    runtime.now = null;
    runtime.queue = [];
    silenceVoices();
  }

  /**
   * What is being said and what is waiting.
   *
   * @returns {{now: object|null, waiting: object[]}} Items.
   */
  function voiceStatus() {
    return { now: runtime.now?.item || null, waiting: runtime.queue.map((q) => q.item) };
  }

  /** A track has changed outside this Mod: it ended, or a GM stopped it. */
  function onTrack(track) {
    const { now } = runtime;
    const settled = now?.started && Date.now() - now.started >= SETTLE_MS;
    if (!settled || now.track.id !== track.id) {
      return;
    }
    if (!track.get('playing')) {
      // The GM pressed stop in the Jukebox, so the rest is not wanted either.
      stopVoices();
    } else if (track.get('softstop')) {
      finish();
    }
  }

  /**
   * Starts watching the Jukebox. A voice that was playing when the sandbox
   * stopped is stopped, or it would sound again later.
   *
   * @returns {void}
   */
  function startVoices() {
    silenceVoices();
    on('change:jukeboxtrack', onTrack);
  }

  // Says a line: the card in chat, the voice, the sent mark and the players' handout.

  const CARD_STYLE = [
    `background:${COLOR_CARD_BG_BOTTOM}`,
    `color:${COLOR_TEXT}`,
    `border:1px solid ${COLOR_BORDER}`,
    `border-left:3px solid ${COLOR_ACCENT}`,
    'border-radius:4px',
    'padding:6px 8px',
    'line-height:1.45',
    'text-align:left',
  ].join(';');
  const TABLE_STYLE =
    'width:100%;border-collapse:collapse;table-layout:fixed;margin:0;border:none;background:transparent';
  const PICTURE_PX = 54;

  /** Finds a speaker's character: the one the cast names, or one with the speaker's name. */
  function characterOf(speaker) {
    const wanted = nameKey(speaker.character || speaker.name);
    return findObjs({ _type: 'character' }).find((c) => nameKey(c.get('name')) === wanted);
  }

  /** Finds a speaker's picture, in a size that suits chat. */
  function pictureOf(speaker, character) {
    const url = String(speaker.picture || character?.get('avatar') || '');
    return /^https:\/\/[^\s"'<>]+$/.test(url)
      ? url.replace(/\/(?:max|original)\.(\w+)(?=$|\?)/, '/med.$1')
      : '';
  }

  /**
   * Builds the card of a line, as players see it.
   *
   * @param {object} item From itemOf().
   * @returns {string} HTML.
   */
  function buildLineCard(item) {
    const { speaker } = item;
    const picture = getConfig().pictures ? pictureOf(speaker, characterOf(speaker)) : '';
    const scene = item.scene
      ? `<div style="color:${COLOR_MUTED};font-style:italic;margin-bottom:3px">${chatText(item.scene)}</div>`
      : '';
    const said = [
      `<div style="color:${COLOR_ACCENT};font-weight:bold">${chatText(shownName(speaker))}</div>`,
      `<div style="color:${COLOR_TEXT}">${chatText(item.words)}</div>`,
    ].join('');
    const cell = 'vertical-align:top;border:none;padding:0';
    const image = `<img src="${escapeHtml(picture)}" alt="" style="width:${PICTURE_PX - 8}px;border:none;border-radius:3px">`;
    const body = picture
      ? `<table style="${TABLE_STYLE}"><tr><td style="${cell};width:${PICTURE_PX}px">${image}</td><td style="${cell}">${said}</td></tr></table>`
      : said;
    return `<div style="${CARD_STYLE}">${scene}${body}</div>`;
  }

  /** Posts a line's card as its speaker, and marks the line as sent. */
  function post(item) {
    const { speaker, line } = item;
    // Speaking as the character would show its real name, so not when another is given.
    const character = speaker.shown ? null : characterOf(speaker);
    const as = character ? `character|${character.id}` : shownName(speaker);
    sendChat(as, buildLineCard(item));
    if (line && getState().lines.includes(line)) {
      const s = getState();
      line.sent = s.nextSent;
      s.nextSent += 1;
      scheduleDialogue();
    }
  }

  /**
   * Says an item at once, in place of any voice now playing.
   *
   * @param {object} item From itemOf().
   * @returns {boolean} Whether it has a recording.
   */
  function say(item) {
    const hasVoice = playVoice(item);
    post(item);
    if (!hasVoice) {
      carryOn();
    }
    return hasVoice;
  }

  /**
   * Says an item when the voices before it have finished.
   *
   * @param {object} item From itemOf().
   * @returns {'now'|'waiting'|'full'} What happened.
   */
  function sayNext(item) {
    return queueVoice(item, say);
  }

  /**
   * Forgets what has been sent, for a new group of players.
   *
   * @returns {void}
   */
  function newParty() {
    const s = getState();
    s.lines.forEach((line) => delete line.sent);
    s.nextSent = 1;
    scheduleDialogue();
  }

  // The GM's chat cards. Each has a Mod Panel key, so that in the panel the
  // cards for finding a line replace each other.

  const BROWSE = { key: 'browse' };
  const main = (key, command) => buildButton(tr(`buttons.${key}`), `${COMMAND} ${command}`.trim());
  const other = (key, command) =>
    buildSecondaryButton(tr(`buttons.${key}`), `${COMMAND} ${command}`.trim());
  const muted = (html) =>
    `<span style="color:${COLOR_MUTED};font-size:0.9em;line-height:1.35">${html}</span>`;
  const label = (html) =>
    `<div style="color:${COLOR_ACCENT};font-weight:bold;margin:8px 0 2px 0;border-bottom:1px solid ${COLOR_BORDER}">${html}</div>`;

  /** Lists a place's code and name; just one when they are the same. */
  const placeName = (place) =>
    nameKey(place.code) === nameKey(place.name) ? place.name : `${place.code}: ${place.name}`;

  /** Picks the part of a long list to show, with buttons for the parts before and after. */
  function pageOf(list, from, size, command) {
    const start = clampNumber(from, 0, Math.max(0, list.length - 1)) || 0;
    const move = (key, at) => other(key, `${command} ${at}`);
    const buttons = [
      start > 0 && move('back', Math.max(0, start - size)),
      start + size < list.length && move('more', start + size),
    ];
    const vars = { from: start + 1, to: Math.min(list.length, start + size), all: list.length };
    return {
      shown: list.slice(start, start + size),
      nav: list.length > size ? buildNote(tr('page', vars)) + buildButtonGrid(buttons) : '',
    };
  }

  /** Says when a line was sent, or has no recording. */
  function marks(item, index) {
    return [
      item.line?.sent && `✓ ${tr('marks.sent')}`,
      item.line?.gone && tr('marks.gone'),
      !recordingOf(item, index) && tr('marks.silent'),
    ]
      .filter(Boolean)
      .join(' • ');
  }

  /** Draws a line: its title and when to use it, then its buttons. */
  function lineEntry(item, index, showSpeaker) {
    const who = showSpeaker ? `${chatText(item.speaker.name)}: ` : '';
    const notes = [item.when && chatText(item.when), marks(item, index)].filter(Boolean);
    return [
      `<div style="margin-top:7px;line-height:1.35">${who}<strong>${chatText(item.title)}</strong>`,
      notes.length ? `<br>${notes.map(muted).join('<br>')}` : '',
      '</div>',
      buildButtonGrid(
        [
          other('preview', `preview ${item.ref}`),
          main('send', `send ${item.ref}`),
          other('next', `next ${item.ref}`),
        ],
        3
      ),
    ].join('');
  }

  /** Draws one page of lines. */
  function lineList(lines, from, command, showSpeaker) {
    const index = trackIndex();
    const { shown, nav } = pageOf(lines, from, LINES_PER_CARD, command);
    return shown.map((line) => lineEntry(itemOf(line), index, showSpeaker)).join('') + nav;
  }

  /** The buttons at the foot of every card for finding a line. */
  const footer = (...extra) =>
    label('') + buildButtonGrid([...extra, other('stop', 'stop'), other('menu', '')]);

  /**
   * Says what is being said and what is waiting.
   *
   * @returns {string} HTML, or nothing.
   */
  function speakingNow() {
    const { now, waiting } = voiceStatus();
    if (!now) {
      return '';
    }
    const text = tr('speaking', { speaker: now.speaker.name, title: now.title });
    const queue = waiting.length ? ` ${tr('waiting', { count: waiting.length })}` : '';
    return `<div>${chatText(text + queue)}</div>`;
  }

  function sendMainMenu() {
    const { lines, speakers } = getState();
    const counts = { lines: lines.length, speakers: speakers.length };
    const find = `find ?{${queryText(tr('ask.find'))}}`;
    whisper(
      null,
      SCRIPT_NAME,
      [
        speakingNow(),
        lines.length ? buildNote(tr('counts', counts)) : `<div>${rich('empty')}</div>`,
        buildButtonGrid([
          main('here', 'here'),
          main('find', find),
          other('places', 'places'),
          other('speakers', 'speakers'),
          other('stop', 'stop'),
          other('recordings', 'recordings'),
          other('journals', 'journals'),
          other('import', 'import'),
          other('newParty', 'party'),
          other('settings', 'set'),
        ]),
      ],
      BROWSE
    );
  }

  /** Sends a card of places to choose from. */
  function sendPlaces(places, from, command = 'places') {
    const { shown, nav } = pageOf(places, from, NAMES_PER_CARD, command);
    const buttons = shown.map((p) =>
      buildSecondaryButton(placeName(p), `${COMMAND} place ${p.id}`)
    );
    const body = buildButtonGrid(buttons) || `<div>${rich('empty')}</div>`;
    whisper(null, tr('titles.places'), [body, nav, footer()], BROWSE);
  }

  function sendSpeakers(from) {
    const speakers = [...getState().speakers].sort((a, b) => a.name.localeCompare(b.name));
    const { shown, nav } = pageOf(speakers, from, NAMES_PER_CARD, 'speakers');
    const buttons = shown.map((p) => buildSecondaryButton(p.name, `${COMMAND} speaker ${p.id}`));
    const body = buildButtonGrid(buttons) || `<div>${rich('empty')}</div>`;
    whisper(null, tr('titles.speakers'), [body, nav, footer()], BROWSE);
  }

  /** Sends a place: its speakers to choose from, or its lines when there are few. */
  function sendPlace(place, from) {
    const lines = linesOf({ place });
    const speakers = speakersIn(place);
    const pick = speakers.map((p) =>
      buildSecondaryButton(p.name, `${COMMAND} speaker ${p.id} ${place.id}`)
    );
    const isShort = lines.length <= LINES_PER_CARD || speakers.length === 1;
    const body = isShort
      ? lineList(lines, from, `place ${place.id}`, speakers.length > 1)
      : buildButtonGrid(pick);
    whisper(
      null,
      placeName(place),
      [
        body,
        footer(
          speakers.length === 1 && other('answers', `answers ${speakers[0].id}`),
          other('journal', `journal place ${place.id}`)
        ),
      ],
      BROWSE
    );
  }

  /** Sends a speaker's lines, in one place or everywhere. */
  function sendSpeaker(speaker, placeId, from) {
    const place = findPlace(placeId);
    const lines = linesOf({ place, speaker });
    const elsewhere = place && linesOf({ speaker }).length > lines.length;
    const note = place
      ? placeName(place)
      : [...new Set(lines.map((l) => l.place))].map((id) => placeName(findPlace(id))).join(', ');
    whisper(
      null,
      speaker.name,
      [
        note ? muted(chatText(note)) : '',
        lineList(lines, from, `speaker ${speaker.id} ${place?.id || 0}`),
        footer(
          getState().answers.length > 0 && other('answers', `answers ${speaker.id}`),
          elsewhere && other('allLines', `speaker ${speaker.id}`),
          place && other('place', `place ${place.id}`),
          other('journal', `journal speaker ${speaker.id}`)
        ),
      ],
      BROWSE
    );
  }

  /** Sends a speaker's short answers. One button each: they are short, so there is no preview. */
  function sendAnswers(speaker) {
    const index = trackIndex();
    const items = answersFor(speaker).map(({ answer, line }) => itemOf(line, speaker, answer));
    const silent = items.filter((item) => !recordingOf(item, index)).length;
    const buttons = items.map((item) =>
      buildSecondaryButton(item.title, `${COMMAND} send ${item.ref}`)
    );
    const note = silent ? buildNote(tr('answersSilent', { count: silent, all: items.length })) : '';
    whisper(
      null,
      `${speaker.name}: ${tr('titles.answers')}`,
      [
        buildButtonGrid(buttons, 3) || `<div>${rich('noAnswers')}</div>`,
        note,
        footer(other('allLines', `speaker ${speaker.id}`)),
      ],
      BROWSE
    );
  }

  /** Sends the lines that a search found. */
  function sendFound(lines, from) {
    const body = lines.length
      ? lineList(lines, from, 'found', true)
      : `<div>${rich('found.none')}</div>`;
    const again = other('find', `find ?{${queryText(tr('ask.find'))}}`);
    whisper(null, tr('titles.found', { count: lines.length }), [body, footer(again)], BROWSE);
  }

  /** Shows the GM a line as players will see it. Nothing is played or marked. */
  function sendPreview(item) {
    const heard = recordingOf(item) ? '' : muted(tr('marks.silent'));
    whisper(
      null,
      tr('titles.preview'),
      [
        buildLineCard(item),
        heard,
        buildButtonGrid([main('send', `send ${item.ref}`), other('next', `next ${item.ref}`)]),
      ],
      { key: 'preview' }
    );
  }

  /** Says that a line is waiting for the voice before it. */
  function sendWaiting(item) {
    const vars = { speaker: item.speaker.name, title: item.title };
    whisper(
      null,
      tr('titles.waiting'),
      [`<div>${chatText(tr('willSay', vars))}</div>`, buildButtonGrid([other('stop', 'stop')], 1)],
      { key: 'waiting' }
    );
  }

  // ------------------------------------------------------------------ recordings

  /** Sorts what could have a recording: with one, without, and with more than one. */
  function sortRecordings() {
    const index = trackIndex();
    const tracksOf = (item) => index.get(nameKey(item.track)) || [];
    const items = allItems().filter((item) => item.track);
    return {
      found: items.filter((item) => tracksOf(item).length > 0),
      missing: items.filter((item) => tracksOf(item).length === 0),
      twice: items.filter((item) => tracksOf(item).length > 1),
    };
  }

  function sendRecordings(which, from) {
    const sorted = sortRecordings();
    if (!Object.hasOwn(sorted, which || '')) {
      const rows = Object.keys(sorted).map((key) => ({
        label: `${tr(`recordings.${key}`)}: ${sorted[key].length}`,
        buttons: [sorted[key].length > 0 && other('list', `recordings ${key}`)],
      }));
      const body = [
        buildButtonRows(rows, { widths: [70] }),
        sorted.twice.length ? buildNote(tr('recordings.twiceNote')) : '',
        buildNote(tr('recordings.note')),
        footer(),
      ];
      whisper(null, tr('titles.recordings'), body, BROWSE);
      return;
    }
    const { shown, nav } = pageOf(sorted[which], from, NAMES_PER_CARD, `recordings ${which}`);
    const rows = shown.map(
      (item) =>
        `<div style="line-height:1.35;margin:4px 0"><strong>${chatText(item.track)}</strong><br>${muted(chatText(`${item.speaker.name}: ${item.title}`))}</div>`
    );
    const back = other('recordings', 'recordings');
    whisper(null, tr(`recordings.${which}`), [rows.join(''), nav, footer(back)], BROWSE);
  }

  // ------------------------------------------------------------------ import

  /** Lists the rows of the text that could not be read. */
  function problemList(problems) {
    if (!problems.length) {
      return '';
    }
    const rows = problems.slice(0, PROBLEMS_SHOWN).map(({ row, error, text }) => {
      const why = tr(`problems.${error}`);
      return `<div style="margin:3px 0;line-height:1.35">${chatText(tr('problems.row', { row, why }))}<br>${muted(chatText(text))}</div>`;
    });
    const rest = problems.length - PROBLEMS_SHOWN;
    return [
      label(chatText(tr('problems.heading', { count: problems.length }))),
      ...rows,
      rest > 0 ? buildNote(tr('problems.more', { count: rest })) : '',
    ].join('');
  }

  /** Shows what an import would do. */
  function sendImportSummary(parsed, changes, handout) {
    const nothing = !parsed.lines.length && !parsed.cast.length && !parsed.answers.length;
    const rows = [
      ['added', changes.added],
      ['changed', changes.changed],
      ['same', changes.same],
      ['gone', changes.gone.length],
      ['cast', parsed.cast.length],
      ['answers', parsed.answers.length],
    ].filter(([, count]) => count > 0);
    const counts = rows.map(([key, count]) => `<div>${rich(`import.${key}`, { count })}</div>`);
    whisper(
      null,
      tr('titles.import'),
      [
        `<div>${journalLink(handout)}</div>`,
        nothing ? `<div>${rich('import.nothing')}</div>` : counts.join(''),
        problemList(parsed.problems),
        buildButtonGrid([
          !nothing && main('importNow', 'import yes'),
          other('checkAgain', 'import'),
        ]),
        buildNote(tr('import.hint')),
      ],
      { key: 'import' }
    );
  }

  /** Says that the import is done, with what to do next. */
  function sendImported(changes) {
    const gone = changes.gone.length;
    const names = changes.gone
      .slice(0, PROBLEMS_SHOWN)
      .map((l) => `${findSpeaker(l.speaker).name}: ${l.title}`)
      .join('; ');
    whisper(
      null,
      tr('titles.import'),
      [
        `<div>${rich('import.done', { added: changes.added, changed: changes.changed })}</div>`,
        gone ? `<div>${chatText(tr('import.kept', { count: gone, names }))}</div>` : '',
        buildNote(tr('import.clearHint')),
        buildButtonGrid([
          main('clearText', 'import clear'),
          gone &&
            other(
              'removeGone',
              `import remove ?{${queryText(tr('ask.removeGone', { count: gone }))}|${queryText(tr('no'))},no|${queryText(tr('yes'))},yes}`
            ),
          other('recordings', 'recordings'),
          other('menu', ''),
        ]),
      ],
      { key: 'import' }
    );
  }

  /** Sends one line of text on a card. */
  function sendNote(title, key, vars, panelKey) {
    whisper(null, tr(`titles.${title}`), `<div>${rich(key, vars)}</div>`, {
      key: panelKey || title,
    });
  }

  /** Sends a new import handout, or a cleared one. */
  function sendImportReady(handout, key) {
    whisper(
      null,
      tr('titles.import'),
      [
        `<div>${rich(key)} ${journalLink(handout)}</div>`,
        buildButtonGrid([main('checkText', 'import')], 1),
      ],
      { key: 'import' }
    );
  }

  // ------------------------------------------------------------------ journals, party and settings

  function sendJournals() {
    const journals = listJournals();
    const rows = journals.map((j) => ({
      labelHtml: journalLink(getObj('handout', j.id)),
      buttons: [other('delete', `journals delete ${j.kind} ${j.about}`)],
    }));
    whisper(
      null,
      tr('titles.journals'),
      [
        `<div>${rich('journals.about')}</div>`,
        rows.length ? buildButtonRows(rows, { widths: [70] }) : buildNote(tr('journals.none')),
        footer(journals.length > 1 && other('deleteAll', 'journals delete all')),
      ],
      { key: 'journals' }
    );
  }

  /** Sends a journal's link. */
  function sendJournal(handout) {
    whisper(
      null,
      tr('titles.journals'),
      [
        `<div>${rich('journals.made')} ${journalLink(handout)}</div>`,
        buildButtonGrid([other('journals', 'journals')], 1),
      ],
      { key: 'journals' }
    );
  }

  function askNewParty() {
    whisper(
      null,
      tr('titles.party'),
      [
        `<div>${rich('party.ask')}</div>`,
        buildButtonGrid([main('newParty', 'party new'), other('menu', '')]),
      ],
      { key: 'party' }
    );
  }

  function sendSettings() {
    const config = getConfig();
    const rows = SETTINGS.map(([key, kind]) => {
      const text = tr(`settings.${key}.label`);
      const value = config[key];
      const isOn = kind === 'boolean';
      const shown = isOn ? tr(value ? 'on' : 'off') : `${value}%`;
      const next = isOn ? (value ? 'off' : 'on') : `?{${queryText(text)}|${value}}`;
      return {
        label: text,
        buttons: [buildSecondaryButton(shown, `${COMMAND} set ${key} ${next}`)],
      };
    });
    const notes = SETTINGS.map(([key]) =>
      buildNote(`${tr(`settings.${key}.label`)}: ${tr(`settings.${key}.desc`)}`)
    );
    whisper(
      null,
      tr('titles.settings'),
      [buildButtonRows(rows, { widths: [70] }), ...notes, buildButtonGrid([other('menu', '')], 1)],
      { key: 'settings' }
    );
  }

  function sendHelp() {
    const commands = HELP_COMMANDS.map(([command, key]) =>
      buildCommandHelp(`${COMMAND} ${command}`.trim(), tr(`help.${key}`))
    );
    whisper(
      null,
      tr('titles.help'),
      [
        `<div>${journalLink(updateHelp())}</div>`,
        ...commands,
        buildButtonGrid([other('menu', '')], 1),
      ],
      {
        key: 'help',
      }
    );
  }

  // The !parley command, for the GM's typing and buttons, and for other Mods.
  //
  // Players can read typed commands in the chat log, so a button names a line,
  // place or speaker by its number, never by its words.

  const refuse = (key, vars) => whisperError(null, tr(`errors.${key}`, vars));

  // What the last search found, for the buttons that show the rest of it. The
  // words are not put in those buttons, as players could read them.
  let lastSearch = '';

  /** Runs something with what a number names, or says that there is no such thing. */
  function withThing(thing, action) {
    if (thing) {
      action(thing);
    } else {
      refuse('notFound');
    }
  }

  // ------------------------------------------------------------------ finding a line

  /** Shows the place whose map the players are on, or else the one the GM is looking at. */
  function doHere(words, msg) {
    const pages = [
      Campaign().get('playerpageid'),
      getObj('player', msg.playerid)?.get('_lastpage'),
    ];
    for (const id of pages) {
      const places = placesOnPage(toText(getObj('page', id || '')?.get('name')));
      if (places.length === 1) {
        sendPlace(places[0]);
        return;
      }
      if (places.length) {
        sendPlaces(places);
        return;
      }
    }
    sendNote('places', 'nowhere', {}, 'browse');
  }

  function doFind(words) {
    lastSearch = words.join(' ');
    sendFound(searchLines(lastSearch));
  }

  // ------------------------------------------------------------------ speaking

  function doSay(item) {
    say(item);
  }

  function doNext(item) {
    const result = sayNext(item);
    if (result === 'waiting') {
      sendWaiting(item);
    } else if (result === 'full') {
      refuse('queueFull');
    }
  }

  // ------------------------------------------------------------------ import

  /** Reads the import handout, then does something with what it holds. */
  function readImport(handout, action) {
    handout.get('notes', (notes) => {
      try {
        const parsed = parseImport(htmlToLines(notes));
        action(parsed, compareImport(parsed));
      } catch (err) {
        log(err?.stack || err);
        refuse('internal');
      }
    });
  }

  const IMPORT_ACTIONS = {
    yes(handout) {
      readImport(handout, (parsed, changes) => {
        applyImport(parsed);
        refreshJournals();
        scheduleDialogue();
        sendImported(changes);
      });
    },
    clear() {
      sendImportReady(clearImport(), 'import.cleared');
    },
    remove(handout, answer) {
      if (answer === 'yes') {
        stopVoices();
        const count = removeGone();
        refreshJournals();
        scheduleDialogue();
        sendNote('import', 'import.removed', { count });
      }
    },
  };

  function doImport([action, answer]) {
    const { handout, made } = importHandout();
    if (made) {
      sendImportReady(handout, 'import.ready');
    } else if (Object.hasOwn(IMPORT_ACTIONS, action || '')) {
      IMPORT_ACTIONS[action](handout, answer);
    } else {
      readImport(handout, (parsed, changes) => sendImportSummary(parsed, changes, handout));
    }
  }

  // ------------------------------------------------------------------ the rest

  function doJournals([action, kind, about]) {
    if (action === 'delete') {
      deleteJournals((j) => kind === 'all' || (j.kind === kind && j.about === Number(about)));
    }
    sendJournals();
  }

  function doParty([action]) {
    if (action === 'new') {
      newParty();
      sendNote('party', 'party.done');
    } else {
      askNewParty();
    }
  }

  function doSet([key, ...value]) {
    if (key && !setConfigValue(key, value.join(' ')).ok) {
      refuse('badSetting');
      return;
    }
    if (key === 'playersHandout') {
      scheduleDialogue();
    }
    sendSettings();
  }

  const ACTIONS = {
    '': sendMainMenu,
    menu: sendMainMenu,
    here: doHere,
    places: ([from]) => sendPlaces(getState().places, from),
    place: ([id, from]) => withThing(findPlace(id), (place) => sendPlace(place, from)),
    speakers: ([from]) => sendSpeakers(from),
    speaker: ([id, place, from]) =>
      withThing(findSpeaker(id), (speaker) => sendSpeaker(speaker, place, from)),
    answers: ([id]) => withThing(findSpeaker(id), sendAnswers),
    find: doFind,
    found: ([from]) => sendFound(searchLines(lastSearch), from),
    preview: ([ref]) => withThing(findItem(ref), sendPreview),
    send: ([ref]) => withThing(findItem(ref), doSay),
    next: ([ref]) => withThing(findItem(ref), doNext),
    stop: stopVoices,
    recordings: ([which, from]) => sendRecordings(which, from),
    import: doImport,
    journal: ([kind, id]) => withThing(makeJournal(kind, id), sendJournal),
    journals: doJournals,
    party: doParty,
    set: doSet,
    help: sendHelp,
  };

  /**
   * Runs a !parley command.
   *
   * @param {object} msg Roll20 chat message.
   * @returns {void}
   */
  function handleCommand(msg) {
    if (!isGmOrMod(msg.playerid, API_PLAYER_ID)) {
      whisperError(msg.playerid, tr('errors.gmOnly'));
      return;
    }
    const [, ...words] = toText(msg.content).split(/\s+/);
    const action = toText(words.shift()).toLowerCase();
    if (Object.hasOwn(ACTIONS, action)) {
      ACTIONS[action](words, msg);
    } else {
      refuse('unknown', { command: chatText(action.slice(0, 40)) });
    }
  }

  // The welcome card (first install) and the ready card (each sandbox start,
  // when the GM turns on "Show the ready message at load"). House pattern for
  // every Mod: off by default.

  /** Builds a start-up card's body: a line of text and its buttons. */
  function buildBody(key, last) {
    return [
      `<div>${rich(key, { version: SCRIPT_VERSION })}</div>`,
      buildButtonGrid([
        buildButton(tr('buttons.menu'), COMMAND),
        buildSecondaryButton(tr('buttons.help'), `${COMMAND} help`),
        buildSecondaryButton(tr('buttons.settings'), `${COMMAND} set`),
        last,
      ]),
    ];
  }

  /**
   * Whispers the GM the welcome card on first install, or the ready card when
   * the setting is on.
   *
   * @returns {'welcome'|'ready'|''} Which card was sent.
   */
  function sendStartMessage() {
    const { notices } = getState();
    if (!notices.installed) {
      notices.installed = true;
      const body = buildBody(
        'welcome.body',
        buildSecondaryButton(tr('buttons.import'), `${COMMAND} import`)
      );
      const hint = tr('ready.hint', { setting: tr('settings.showReadyMessage.label') });
      whisper(null, SCRIPT_NAME, [...body, buildNote(hint)], { key: 'ready' });
      return 'welcome';
    }
    if (!getConfig().showReadyMessage) {
      return '';
    }
    const hide = buildSecondaryButton(
      tr('buttons.hideReady'),
      `${COMMAND} set showReadyMessage off`
    );
    whisper(null, SCRIPT_NAME, buildBody('ready.body', hide), { key: 'ready' });
    return 'ready';
  }

  // Parley: holds the GM's NPC dialogue, sends it to chat a line at a time, and
  // plays its voice recordings from the Jukebox.

  let started = false;

  /**
   * Handles every chat message.
   *
   * @param {object} msg Roll20 chat message.
   * @returns {void}
   */
  function onChat(msg) {
    const content = msg.type === 'api' ? toText(msg.content) : '';
    if (content !== COMMAND && !content.startsWith(`${COMMAND} `)) {
      return;
    }
    try {
      handleCommand(msg);
    } catch (err) {
      log(`${SCRIPT_NAME}: ${err?.stack || err}`);
      whisperError(null, tr('errors.internal'));
    }
  }

  /** Finds a line for another Mod: by its number, or by `speaker/title`. */
  function findForMod(which) {
    const [speaker, ...title] = toText(which).split('/');
    if (!title.length) {
      return findItem(which);
    }
    const wanted = [speaker, title.join('/')].map(nameKey);
    return itemOf(
      getState().lines.find(
        (l) => nameKey(findSpeaker(l.speaker)?.name) === wanted[0] && nameKey(l.title) === wanted[1]
      )
    );
  }

  /**
   * Publishes Parley's API for other Mods, as soon as the script loads.
   *
   * @returns {void}
   */
  function publishApi() {
    globalThis.Parley = Object.freeze({
      version: SCRIPT_VERSION,
      apiVersion: API_VERSION,
      /**
       * Says a line, by its number or as 'speaker/title'. With { next: true } it
       * waits for the voice now playing. Returns false when there is no such line.
       */
      say(which, { next = false } = {}) {
        const item = started ? findForMod(which) : null;
        if (!item) {
          return false;
        }
        return next ? sayNext(item) !== 'full' : say(item) || true;
      },
      /** Stops talking, and forgets the lines that are waiting. */
      stop() {
        if (started) {
          stopVoices();
        }
      },
      /** Whether a voice is playing. */
      isSpeaking: () => voiceStatus().now !== null,
      /** Lists the lines: id, place, speaker, title, sent. */
      list: () =>
        started
          ? getState().lines.map((l) => ({
              id: l.id,
              place: findPlace(l.place).code,
              speaker: findSpeaker(l.speaker).name,
              title: l.title,
              sent: Boolean(l.sent),
            }))
          : [],
    });
  }

  /**
   * Starts Parley once Roll20 is ready.
   *
   * @returns {void}
   */
  function start() {
    if (started) {
      return;
    }
    started = true;
    getState();
    applyGlobalConfig();
    updateHelp();
    startVoices();
    on('chat:message', onChat);
    sendStartMessage();
    log(`${SCRIPT_NAME} ${SCRIPT_VERSION} ready: ${COMMAND}`);
  }

  publishApi();
  on('ready', start);
})();
