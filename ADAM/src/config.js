import { ALLOWED_PROFILE_CREATION_MODES } from './constants.js';
import { getSettings, resetSettings } from './state.js';
import { whisperSender, whisperSenderError, whisperSenderSuccess } from './messages.js';
import { parseFreeStringFlag, parseBooleanFlag, parseIntegerFlag } from './parsers.js';
import { t, normalizeLocale, SUPPORTED_LOCALE_LIST } from './i18n.js';

/**
 * Reads an integer setting value.
 *
 * @param {RegExp} flag Regex for the option name.
 * @param {number} min Lowest allowed value.
 * @param {number} max Highest allowed value.
 * @returns {function(string): {valid:boolean, value:*}} Value reader.
 */
function integerValue(flag, min, max) {
  return (content) => parseIntegerFlag(content, flag, min, max);
}

/**
 * Reads an on/off setting value.
 *
 * @param {RegExp} flag Regex for the option name.
 * @returns {function(string): {valid:boolean, value:*}} Value reader.
 */
function booleanValue(flag) {
  return (content) => parseBooleanFlag(content, flag);
}

/**
 * Reads a language code.
 *
 * @param {string} content Command content.
 * @returns {{valid:boolean, value:string}} Parse result.
 */
function languageValue(content) {
  const r = parseFreeStringFlag(content, /language\b/i);
  const canonical = r.found && r.value ? normalizeLocale(r.value) : '';
  return { valid: Boolean(canonical), value: canonical };
}

/**
 * Reads a profile creation mode.
 *
 * @param {string} content Command content.
 * @returns {{valid:boolean, value:string}} Parse result.
 */
function profileModeValue(content) {
  const r = parseFreeStringFlag(content, /profile-creation-mode\b/i);
  const value = r.found && r.value ? r.value.toLowerCase() : '';
  return { valid: ALLOWED_PROFILE_CREATION_MODES.includes(value), value };
}

/**
 * The settings `!adam --config <option> <value>` can change, in the order they
 * are applied: the option's flag, the settings key, how to read the value, and
 * the error to whisper when the value is not valid.
 */
const CONFIG_OPTIONS = [
  {
    flag: /--config\s+grid-size\b/i,
    key: 'gridSize',
    read: integerValue(/grid-size\b/i, 10, 1000),
    error: ['errors.gridSizeInvalid', 'titles.invalidValue'],
  },
  {
    flag: /--config\s+move-distance\b/i,
    key: 'moveDistance',
    read: integerValue(/move-distance\b/i, 1, 20),
    error: ['errors.moveDistanceInvalid', 'titles.invalidValue'],
  },
  {
    flag: /--config\s+auto-face\b/i,
    key: 'autoFace',
    read: booleanValue(/auto-face\b/i),
    error: ['errors.autoFaceInvalid', 'titles.invalidValue'],
  },
  {
    flag: /--config\s+humour\b/i,
    key: 'humour',
    read: booleanValue(/humour\b/i),
    error: ['errors.humourInvalid', 'titles.invalidValue'],
  },
  {
    flag: /--config\s+language\b/i,
    key: 'language',
    read: languageValue,
    error: ['errors.langInvalid', 'titles.langInvalid'],
  },
  {
    flag: /--config\s+profile-creation-mode\b/i,
    key: 'profileCreationMode',
    read: profileModeValue,
    error: ['errors.profileCreationModeInvalid', 'titles.invalidValue'],
  },
];

const FLAG_CONFIG_RESET = /--config\s+reset\b/i;

// One-Click useroption names (script.json) and the settings they set; the
// names are the same words as `!adam --config <option>`.
const USEROPTIONS = {
  'grid-size': 'gridSize',
  'move-distance': 'moveDistance',
  'auto-face': 'autoFace',
  humour: 'humour',
  language: 'language',
};

/**
 * Turns a One-Click value into the words `--config` reads. Roll20 sends an
 * unticked checkbox as an empty string, which means off.
 *
 * @param {*} raw Value from globalconfig.
 * @returns {string} Value text.
 */
function useroptionText(raw) {
  const text = String(raw ?? '').trim();
  return text === '' ? 'off' : text;
}

/**
 * Returns the One-Click options Roll20 passes for ADAM, or null.
 *
 * @returns {object|null} Useroption values by name.
 */
function readGlobalConfig() {
  if (typeof globalconfig === 'undefined' || !globalconfig) return null;
  const branch = globalconfig.adam || globalconfig.ADAM;
  if (!branch || typeof branch !== 'object') return null;
  return branch.useroptions && typeof branch.useroptions === 'object' ? branch.useroptions : branch;
}

/**
 * Applies the One-Click useroptions that changed since they were last
 * applied, so a GM's later `--config` changes are not overwritten at every
 * sandbox start. Values that are not valid are logged and skipped.
 *
 * @returns {string[]} The settings keys that changed.
 */
export function applyGlobalConfig() {
  const options = readGlobalConfig();
  if (!options) return [];
  const notices = state.ADAM.notices;
  const applied = notices.useroptions ?? {};
  const settings = getSettings();
  const changed = [];
  for (const [name, key] of Object.entries(USEROPTIONS)) {
    if (!(name in options) || options[name] === applied[name]) continue;
    applied[name] = options[name];
    const option = CONFIG_OPTIONS.find((o) => o.key === key);
    const r = option.read(`--config ${name} ${useroptionText(options[name])}`);
    if (r.valid) {
      settings[key] = r.value;
      changed.push(key);
    } else {
      log(`ADAM: ignored One-Click option ${name} = ${JSON.stringify(options[name])}`);
    }
  }
  notices.useroptions = applied;
  return changed;
}

/**
 * Returns true when the command changes a setting (rather than showing them).
 *
 * @param {string} content Command content.
 * @returns {boolean} True for a change.
 */
export function isConfigChange(content) {
  return FLAG_CONFIG_RESET.test(content) || CONFIG_OPTIONS.some((o) => o.flag.test(content));
}

/**
 * Whispers a summary of the current settings to the sender.
 *
 * @param {object} msg Roll20 chat message object.
 * @returns {void}
 */
export function showSettingsCard(msg) {
  const s = getSettings();
  const lang = s.language;
  const onOff = (v) => t(v ? 'settings.on' : 'settings.off', lang);

  const lines = [
    `<strong>${t('settings.gridSize', lang)}:</strong> ${t('settings.gridSizeDesc', lang, { size: s.gridSize })}<br>`,
    `<strong>${t('settings.moveDistance', lang)}:</strong> ${t('settings.moveDistanceDesc', lang, { squares: s.moveDistance, pixels: s.gridSize * s.moveDistance })}<br>`,
    `<strong>${t('settings.autoFace', lang)}:</strong> ${onOff(s.autoFace)}<br>`,
    `<strong>${t('settings.humour', lang)}:</strong> ${onOff(s.humour)}<br>`,
    `<strong>${t('settings.language', lang)}:</strong> ${s.language}<br>`,
    `<strong>${t('settings.profileCreationMode', lang)}:</strong> ${s.profileCreationMode}<br>`,
  ].join('');

  whisperSender(msg, lines, t('titles.adamsSettings', lang), 'left');
}

/**
 * Resets every setting and confirms it (in the default language).
 *
 * @param {object} msg Roll20 chat message object.
 * @returns {void}
 */
export function resetAndConfirm(msg) {
  resetSettings();
  const resetLang = getSettings().language;
  whisperSenderSuccess(
    msg,
    t('confirm.settingsReset', resetLang),
    t('titles.settingsReset', resetLang)
  );
  showSettingsCard(msg);
}

/**
 * Applies every option named in the command, whispering an error for each
 * value that is not valid.
 *
 * @param {object} msg Roll20 chat message object.
 * @param {string} content Command content.
 * @returns {string[]} The settings keys that changed.
 */
function applyOptions(msg, content) {
  const settings = getSettings();
  const { language } = settings;
  const changed = [];
  for (const option of CONFIG_OPTIONS) {
    if (!option.flag.test(content)) continue;
    const r = option.read(content);
    if (r.valid) {
      settings[option.key] = r.value;
      changed.push(option.key);
    } else {
      const [errorKey, titleKey] = option.error;
      whisperSenderError(
        msg,
        t(errorKey, language, { locales: SUPPORTED_LOCALE_LIST }),
        t(titleKey, language)
      );
    }
  }
  return changed;
}

/**
 * Handles !adam --config [...].
 * Configuration changes are GM-only; viewing is open to all.
 *
 * @param {object} msg Roll20 chat message object.
 * @param {string} content Command content string.
 * @param {boolean} isGM Whether the sender is the GM.
 * @returns {boolean} True unless the change was refused.
 */
export function handleConfig(msg, content, isGM) {
  const { language } = getSettings();
  if (!isConfigChange(content)) {
    showSettingsCard(msg);
    return true;
  }
  if (!isGM) {
    whisperSenderError(
      msg,
      t('errors.accessDeniedConfig', language),
      t('titles.accessDenied', language)
    );
    return false;
  }
  if (FLAG_CONFIG_RESET.test(content)) {
    resetAndConfirm(msg);
    return true;
  }

  const changed = applyOptions(msg, content);
  const newLang = getSettings().language;
  if (changed.includes('language')) {
    // Confirm in the new language.
    whisperSenderSuccess(
      msg,
      t('confirm.langSet', newLang, { locale: newLang }),
      t('titles.langSet', newLang)
    );
  } else if (changed.length > 0) {
    whisperSenderSuccess(
      msg,
      t('confirm.configUpdated', newLang),
      t('titles.configuration', newLang)
    );
  }
  showSettingsCard(msg);
  return true;
}
