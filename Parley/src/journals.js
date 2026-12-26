// The handouts: the import text, the players' Dialogue, and the GM's voice
// journals. Players' browsers can read the text of every handout, GM-only
// ones too, so the import text can be cleared and the voice journals are only
// made when asked for.

import { button, buildButtonGrid, HANDOUT_BODY_PX } from './buttons.js';
import { COMMAND, HANDOUT_ICON, HANDOUT_IMPORT_NAME, SCRIPT_NAME } from './constants.js';
import { handoutHeader, STYLE } from './handouts.js';
import {
  answersFor,
  findPlace,
  findSpeaker,
  isAnswer,
  itemOf,
  linesOf,
  speakersIn,
} from './library.js';
import { getConfig, getState } from './state.js';
import { tr } from './text.js';
import { escapeHtml } from './utils.js';

const UPDATE_MS = 1000;
let timer = null;

/** Builds a handout: a header, then its body (trusted HTML). */
const page = (title, subtitle, body) =>
  `<div style="${STYLE.outer}">${handoutHeader(title, subtitle)}${body}</div>`;

const heading = (text) => `<h2 style="${STYLE.h2}">${escapeHtml(text)}</h2>`;
const paragraph = (html) => `<p style="${STYLE.p}">${html}</p>`;

/** Makes a handout, for the GM only unless given players. */
function make(name, inplayerjournals = '') {
  const avatar = HANDOUT_ICON ? { avatar: HANDOUT_ICON } : {};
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
export function importHandout() {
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
export function clearImport() {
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
export const shownName = (speaker) => speaker.shown || speaker.name;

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
export function scheduleDialogue() {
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
export function listJournals() {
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
export function makeJournal(kind, id) {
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
export function deleteJournals(which = () => true) {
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
export function refreshJournals() {
  for (const { id, kind, about } of [...listJournals()]) {
    if (!makeJournal(kind, about)) {
      deleteJournals((j) => j.id === id);
    }
  }
}
