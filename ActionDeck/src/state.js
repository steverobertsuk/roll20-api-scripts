// Persistent state: state.ActionDeck. Settings, one deck per character and
// the macros ActionDeck has made. A deck's handout is only a drawing of what
// is kept here.

import {
  DEFAULT_SETTINGS,
  ENTRY_KIND,
  ENTRY_MODE,
  SCHEMA_VERSION,
  SCRIPT_VERSION,
  SETTING_CHOICES,
  STATE_KEY,
} from './constants.js';
import { getLocale, normalizeLocale } from './i18n.js';
import { isRecord, shortId, toText } from './utils.js';

/**
 * @typedef {object} DeckEntry
 * @property {string} id Short ID.
 * @property {'row'|'check'|'resource'|'command'} kind What the entry is.
 * @property {string} [key] Checks: the check's key in the pack.
 * @property {string} group Heading the entry sits under.
 * @property {string} label Name shown; empty to use the sheet's own name.
 * @property {string} [section] Row entries: repeating section.
 * @property {string} [rowId] Row entries: row ID.
 * @property {string} [rowName] Row entries: the row's name when added.
 * @property {'card'|'sheet'} [mode] Row entries: how it rolls.
 * @property {string} [ammoAttr] Row entries: attribute reduced by 1 on each use.
 * @property {string} [ammoLabel] Row entries: what the ammunition is called.
 * @property {boolean} [target] Row entries: ask for a target and say how the roll went.
 * @property {string} [attr] Resources: attribute name.
 * @property {number|null} [min] Resources: lowest value.
 * @property {number|null} [max] Resources: highest value; null reads the sheet's max.
 * @property {string} [command] Commands: chat text to send.
 */

/**
 * Returns a fresh, empty state.
 *
 * @returns {object} State.
 */
export function createDefaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    version: SCRIPT_VERSION,
    settings: { ...DEFAULT_SETTINGS },
    decks: {},
    macros: [],
    // Removed buttons, newest last, for Undo.
    recycle: [],
    // Packs loaded from handouts, by pack ID.
    packs: {},
    // Row fields as they were before a conversion, for Revert.
    converted: {},
    // Decks of command buttons that belong to no character, by ID.
    shared: {},
  };
}

/**
 * Cleans one stored entry.
 *
 * @param {*} raw Stored entry.
 * @returns {DeckEntry|null} Clean entry, or null when it cannot be used.
 */
export function cleanEntry(raw) {
  if (!isRecord(raw) || !Object.values(ENTRY_KIND).includes(raw.kind)) {
    return null;
  }
  const entry = {
    id: toText(raw.id) || shortId(),
    kind: raw.kind,
    group: toText(raw.group),
    label: toText(raw.label),
  };
  if (raw.kind === ENTRY_KIND.ROW) {
    if (!toText(raw.section) || !toText(raw.rowId)) {
      return null;
    }
    Object.assign(entry, {
      section: toText(raw.section),
      rowId: toText(raw.rowId),
      rowName: toText(raw.rowName),
      mode: raw.mode === ENTRY_MODE.SHEET ? ENTRY_MODE.SHEET : ENTRY_MODE.CARD,
      ammoAttr: toText(raw.ammoAttr),
      ammoLabel: toText(raw.ammoLabel),
      target: raw.target === true,
    });
  } else if (raw.kind === ENTRY_KIND.CHECK) {
    if (!toText(raw.key)) {
      return null;
    }
    Object.assign(entry, {
      key: toText(raw.key),
      mode: raw.mode === ENTRY_MODE.SHEET ? ENTRY_MODE.SHEET : ENTRY_MODE.CARD,
    });
  } else if (raw.kind === ENTRY_KIND.RESOURCE) {
    if (!toText(raw.attr)) {
      return null;
    }
    Object.assign(entry, {
      attr: toText(raw.attr),
      min: Number.isFinite(raw.min) ? raw.min : null,
      max: Number.isFinite(raw.max) ? raw.max : null,
    });
  } else {
    if (!toText(raw.command)) {
      return null;
    }
    entry.command = toText(raw.command);
  }
  return entry;
}

/**
 * Brings stored state up to date, keeping what is valid.
 *
 * @param {*} raw Stored state.
 * @returns {object} Clean state.
 */
export function migrateState(raw) {
  const clean = createDefaultState();
  if (!isRecord(raw)) {
    return clean;
  }
  if (isRecord(raw.settings)) {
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
  if (isRecord(raw.decks)) {
    for (const [charId, deck] of Object.entries(raw.decks)) {
      if (isRecord(deck)) {
        clean.decks[charId] = {
          handoutId: toText(deck.handoutId),
          entries: (Array.isArray(deck.entries) ? deck.entries : [])
            .map(cleanEntry)
            .filter(Boolean),
        };
      }
    }
  }
  if (Array.isArray(raw.recycle)) {
    clean.recycle = raw.recycle
      .map((r) =>
        isRecord(r)
          ? { charId: toText(r.charId), index: Number(r.index) || 0, entry: cleanEntry(r.entry) }
          : null
      )
      .filter((r) => r && r.charId && r.entry);
  }
  if (isRecord(raw.packs)) {
    clean.packs = raw.packs;
  }
  if (isRecord(raw.shared)) {
    for (const [id, deck] of Object.entries(raw.shared)) {
      if (isRecord(deck) && toText(deck.name)) {
        clean.shared[id] = {
          name: toText(deck.name),
          handoutId: toText(deck.handoutId),
          audience: deck.audience === 'all' ? 'all' : 'gm',
          entries: (Array.isArray(deck.entries) ? deck.entries : []).filter(
            (e) => isRecord(e) && toText(e.id) && toText(e.command)
          ),
        };
      }
    }
  }
  if (isRecord(raw.converted)) {
    clean.converted = raw.converted;
  }
  if (Array.isArray(raw.macros)) {
    clean.macros = raw.macros.filter((m) => isRecord(m) && toText(m.id));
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
 * Checks a value for a setting.
 *
 * @param {string} key Setting name.
 * @param {*} value Proposed value.
 * @returns {{ok: boolean, value?: *}} Result with the cleaned value.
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
  if (key === 'deckName') {
    return text.includes('{character}') && text.length <= 80
      ? { ok: true, value: text }
      : { ok: false };
  }
  if (key === 'deckFolder') {
    return text.length <= 40 && !/[|,{}]/.test(text) ? { ok: true, value: text } : { ok: false };
  }
  if (key === 'templateCharacter') {
    // Shown inside a prompt, so it cannot hold the characters that end one.
    return text.length <= 100 && !/[|{}]/.test(text) ? { ok: true, value: text } : { ok: false };
  }
  if (key === 'masterPrefix') {
    return text.length <= 40 && !/[|,{}]/.test(text) ? { ok: true, value: text } : { ok: false };
  }
  if (key === 'pack') {
    // Checked against the packs that exist when it is used (packs.js).
    return /^[\w-]{1,40}$/.test(text) ? { ok: true, value: text } : { ok: false };
  }
  const choices = SETTING_CHOICES[key];
  const found = choices?.find((c) => c.toLowerCase() === text.toLowerCase());
  return found ? { ok: true, value: found } : { ok: false };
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

/**
 * Returns a character's deck.
 *
 * @param {string} charId Character ID.
 * @param {boolean} [create=false] Make an empty deck when there is none.
 * @returns {{handoutId: string, entries: DeckEntry[]}|null} Deck.
 */
export function getDeck(charId, create = false) {
  const decks = getState().decks;
  if (!decks[charId] && create) {
    decks[charId] = { handoutId: '', entries: [] };
  }
  return decks[charId] || null;
}

/**
 * Forgets a character's deck.
 *
 * @param {string} charId Character ID.
 * @returns {void}
 */
export function dropDeck(charId) {
  delete getState().decks[charId];
}

/**
 * Finds an entry in a deck.
 *
 * @param {string} charId Character ID.
 * @param {string} entryId Entry ID.
 * @returns {DeckEntry|null} Entry.
 */
export function getEntry(charId, entryId) {
  return getDeck(charId)?.entries.find((e) => e.id === entryId) || null;
}
