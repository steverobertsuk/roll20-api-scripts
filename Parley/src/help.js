// The Help handout (GM only). Keep it in step with README.md.

import {
  AUTHOR_LINKS,
  COMMAND,
  HANDOUT_HELP_NAME,
  HELP_COMMANDS,
  SCRIPT_NAME,
  SCRIPT_VERSION,
  SETTINGS,
} from './constants.js';
import { codeBlock, handoutHeader, list, STYLE, table, upsertHandout } from './handouts.js';
import { getState } from './state.js';
import { tr, trList } from './text.js';
import { escapeHtml } from './utils.js';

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
export function updateHelp() {
  const { notices } = getState();
  const [handout] = findObjs({ _type: 'handout', name: HANDOUT_HELP_NAME });
  if (handout && notices.help === SCRIPT_VERSION) {
    return handout;
  }
  notices.help = SCRIPT_VERSION;
  return upsertHandout(HANDOUT_HELP_NAME, buildHelpHtml());
}
