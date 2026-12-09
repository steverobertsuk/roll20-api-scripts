// ————— TRANSLATED TEXT —————
// Text in the GM's chosen language (setting `language`), with helpers to escape it for chat and handouts.

import { t, tRaw } from './i18n.js';
import { getConfig } from './state.js';

/**
 * Escapes HTML special characters.
 *
 * @param {*} text - Text to escape.
 * @returns {string} Escaped text.
 */
export const escapeHtml = function (text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
};

/**
 * Returns translated text in the Mod's language.
 *
 * @param {string} key - Translation key.
 * @param {object} [vars] - Values for {placeholders}.
 * @returns {string} Text.
 */
export const tr = (key, vars = {}) => t(key, getConfig().language, vars);

/**
 * Returns translated text as HTML: the values are escaped first, then **bold** becomes <strong>.
 *
 * @param {string} key - Translation key.
 * @param {object} [vars] - Values.
 * @returns {string} HTML.
 */
export const rich = function (key, vars = {}) {
  const safe = Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, escapeHtml(v)]));
  return escapeHtml(tr(key, safe))
    .replaceAll('&amp;', '&')
    .replaceAll(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
};

/**
 * Returns a raw translated value (string, array or object) in the Mod's language.
 *
 * @param {string} key - Translation key.
 * @returns {*} Value.
 */
export const trRaw = (key) => tRaw(key, getConfig().language);

/**
 * Makes text safe inside a Roll20 query (?{Label|…}): drops the characters that end or split one.
 *
 * @param {*} text - Text.
 * @returns {string} Query-safe text.
 */
export const queryText = (text) =>
  String(text ?? '')
    .replaceAll(/[|,{}]/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim();
