// Persistent state: settings and the dialogue.

import {
  DEFAULT_CONFIG,
  SCHEMA_VERSION,
  SETTINGS,
  STATE_KEY,
  USEROPTION_KEYS,
} from './constants.js';
import { clampNumber, isRecord, parseBoolean, toText } from './utils.js';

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
export function validateConfigValue(key, raw) {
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
export function getState() {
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
export function getConfig() {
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
export function newId() {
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
export function setConfigValue(key, raw) {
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
export function applyGlobalConfig() {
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
