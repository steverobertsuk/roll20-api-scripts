// The Mod's text. English only for now. Every word is in src/locales, so that
// other languages can be added without touching the rest.

import en from './locales/locale/en-US.js';
import { escapeHtml } from './utils.js';

/** Finds a text, or a list of texts. */
const find = (key) => key.split('.').reduce((at, part) => at?.[part], en);

/**
 * Returns a list of texts.
 *
 * @param {string} key Dot-separated key.
 * @returns {string[]} Texts.
 */
export const trList = (key) => find(key) || [];

/**
 * Returns text with its {placeholders} filled in.
 *
 * @param {string} key Dot-separated key.
 * @param {object} [vars] Values.
 * @returns {string} Text, or the key when there is none.
 */
export function tr(key, vars = {}) {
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
export function rich(key, vars = {}) {
  return escapeHtml(tr(key, vars)).replaceAll(/\*\*([^*]{1,200})\*\*/g, '<strong>$1</strong>');
}
