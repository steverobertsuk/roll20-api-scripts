// The start-up cards: the welcome card (first install) and the ready card
// (each sandbox start, when the GM turns on "Show the ready message at
// load"). House pattern for every Mod: off by default; Menu, Help, Settings
// and Hide-at-load buttons. News the GM must see (a migration, a recovery
// summary) is always sent, with the same buttons.

import { buildButton, buildSecondaryButton, whisper } from './chat.js';
import { COMMAND, SCRIPT_NAME, SCRIPT_VERSION } from './constants.js';
import { dashboardUrl } from './dashboard.js';
import { t } from './i18n.js';
import { getConfig, getState } from './state.js';
import { escapeHtml } from './utils.js';

const HINT_STYLE = 'font-size:0.85em;margin-top:3px';

/**
 * Returns a button that opens the Help handout, or runs `help` when the
 * handout is missing.
 *
 * @param {string} lang Locale.
 * @returns {string} HTML anchor.
 */
function helpButton(lang) {
  const id = getState().dashboard.helpHandoutId;
  const target = id ? `http://journal.roll20.net/handout/${id}` : `${COMMAND} help`;
  return buildSecondaryButton(t('buttons.help', lang), target);
}

/**
 * Builds the row of start-up buttons.
 *
 * @param {string} lang Locale.
 * @param {boolean} withHide Whether to add the Hide-at-load button.
 * @returns {string} HTML.
 */
function startButtons(lang, withHide) {
  const url = dashboardUrl();
  const buttons = [
    buildButton(t('buttons.menu', lang), COMMAND),
    url ? buildButton(t('buttons.dashboard', lang), url) : '',
    helpButton(lang),
    buildSecondaryButton(t('buttons.settings', lang), `${COMMAND} config show`),
  ];
  if (withHide) {
    buttons.push(
      buildSecondaryButton(
        t('buttons.hideReady', lang),
        `${COMMAND} config set showReadyMessage off`
      )
    );
  }
  return `<div style="margin-top:4px">${buttons.join('')}</div>`;
}

/**
 * Builds the start-up card body.
 *
 * @param {'welcome'|'ready'} kind Which card.
 * @param {string[]} notices Extra lines (trusted HTML) the GM must see.
 * @param {string} lang Locale.
 * @returns {string[]} HTML parts.
 */
export function buildStartBody(kind, notices, lang) {
  const showing = getConfig().showReadyMessage === true;
  const parts = [`<div><strong>${escapeHtml(t('titles.ready', lang))}</strong></div>`, ...notices];
  parts.push(startButtons(lang, kind === 'ready' && showing));
  const hints = [];
  if (kind === 'welcome') {
    hints.push('messages.readyHint');
  }
  if (!showing) {
    hints.push('messages.readyOff');
  }
  for (const key of hints) {
    parts.push(`<div style="${HINT_STYLE}">${escapeHtml(t(key, lang))}</div>`);
  }
  return parts;
}

/**
 * Whispers the GM the welcome card on first install, or the ready card when
 * the setting is on or there is news to tell. Call once at the end of start-up,
 * after the handouts are made (so Help and Dashboard can open them).
 *
 * @param {{fresh: boolean, notices: string[]}} info Whether this is a first
 *   install, and lines the GM must see.
 * @returns {'welcome'|'ready'|''} Which card was sent.
 */
export function sendStartMessage({ fresh, notices }) {
  const lang = getConfig().language;
  const title = `${SCRIPT_NAME} v${SCRIPT_VERSION}`;
  if (fresh) {
    whisper(null, title, buildStartBody('welcome', notices, lang));
    return 'welcome';
  }
  if (getConfig().showReadyMessage === true || notices.length > 0) {
    whisper(null, title, buildStartBody('ready', notices, lang));
    return 'ready';
  }
  return '';
}
