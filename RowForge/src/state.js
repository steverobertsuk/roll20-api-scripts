// Persistent state: the settings only. Masters, their options and what made
// each row are kept on the character sheets themselves (TEMPLATE_FORMAT.md),
// so they survive a game copy and travel with a character.

import { DEFAULT_SETTINGS, SCHEMA_VERSION, SCRIPT_VERSION, STATE_KEY } from './constants.js';
import { getLocale, normalizeLocale } from './i18n.js';
import { isRecord, splitList, toText } from './utils.js';

/**
 * Returns a fresh state.
 *
 * @returns {object} State.
 */
export function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    version: SCRIPT_VERSION,
    settings: { ...DEFAULT_SETTINGS },
  };
}

/**
 * Checks a value for a setting.
 *
 * @param {string} key Setting name.
 * @param {*} value Proposed value.
 * @returns {{ok: boolean, value?: string}} Result with the cleaned value.
 */
export function checkSetting(key, value) {
  if (!(key in DEFAULT_SETTINGS)) {
    return { ok: false };
  }
  const text = toText(value);
  if (key === 'language') {
    const locale = normalizeLocale(text);
    return locale ? { ok: true, value: locale } : { ok: false };
  }
  if (key === 'template') {
    return text.length <= 200 ? { ok: true, value: text } : { ok: false };
  }
  if (key === 'masterPrefix') {
    return text.length <= 40 ? { ok: true, value: text } : { ok: false };
  }
  // The two lists: field names or patterns separated by commas. "none" empties a list.
  if (text.toLowerCase() === 'none') {
    return key === 'nameFields' ? { ok: false } : { ok: true, value: '' };
  }
  const items = splitList(text);
  const valid = items.every((item) => /^[\w*-]+$/.test(item));
  if (!valid || (key === 'nameFields' && items.length === 0)) {
    return { ok: false };
  }
  return { ok: true, value: items.join(', ') };
}

/**
 * Brings stored state up to date, keeping what is valid.
 *
 * @param {*} raw Stored state.
 * @returns {object} Clean state.
 */
export function migrateState(raw) {
  const clean = createDefaultState();
  if (isRecord(raw) && isRecord(raw.settings)) {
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
  return clean;
}

/**
 * Loads state at start-up.
 *
 * @returns {{fresh: boolean}} Whether this is the first run.
 */
export function initialiseState() {
  const fresh = !isRecord(state[STATE_KEY]);
  state[STATE_KEY] = migrateState(state[STATE_KEY]);
  return { fresh };
}

/**
 * Returns the live state object.
 *
 * @returns {object} State.
 */
export function getState() {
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
export function getSettings() {
  return getState().settings;
}

/**
 * Returns the language menus and handouts are written in.
 *
 * @returns {string} Locale code.
 */
export function getLang() {
  return getLocale(getSettings().language);
}

/**
 * Changes a setting.
 *
 * @param {string} key Setting name.
 * @param {*} value New value.
 * @returns {boolean} True when it was accepted.
 */
export function setSetting(key, value) {
  const checked = checkSetting(key, value);
  if (checked.ok) {
    getSettings()[key] = checked.value;
  }
  return checked.ok;
}
