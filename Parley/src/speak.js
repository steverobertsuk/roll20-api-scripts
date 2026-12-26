// Says a line: the card in chat, the voice, the sent mark and the players' handout.

import {
  COLOR_ACCENT,
  COLOR_BORDER,
  COLOR_CARD_BG_BOTTOM,
  COLOR_MUTED,
  COLOR_TEXT,
} from './constants.js';
import { scheduleDialogue, shownName } from './journals.js';
import { getConfig, getState } from './state.js';
import { chatText, escapeHtml, nameKey } from './utils.js';
import { carryOn, playVoice, queueVoice } from './voice.js';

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
export function buildLineCard(item) {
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
export function say(item) {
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
export function sayNext(item) {
  return queueVoice(item, say);
}

/**
 * Forgets what has been sent, for a new group of players.
 *
 * @returns {void}
 */
export function newParty() {
  const s = getState();
  s.lines.forEach((line) => delete line.sent);
  s.nextSent = 1;
  scheduleDialogue();
}
