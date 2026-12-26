// Parley: holds the GM's NPC dialogue, sends it to chat a line at a time, and
// plays its voice recordings from the Jukebox.

import { whisperError } from './chat.js';
import { handleCommand } from './commands.js';
import { API_VERSION, COMMAND, SCRIPT_NAME, SCRIPT_VERSION } from './constants.js';
import { updateHelp } from './help.js';
import { findItem, findPlace, findSpeaker, itemOf } from './library.js';
import { sendStartMessage } from './ready.js';
import { say, sayNext } from './speak.js';
import { applyGlobalConfig, getState } from './state.js';
import { tr } from './text.js';
import { nameKey, toText } from './utils.js';
import { startVoices, stopVoices, voiceStatus } from './voice.js';

let started = false;

/**
 * Handles every chat message.
 *
 * @param {object} msg Roll20 chat message.
 * @returns {void}
 */
function onChat(msg) {
  const content = msg.type === 'api' ? toText(msg.content) : '';
  if (content !== COMMAND && !content.startsWith(`${COMMAND} `)) {
    return;
  }
  try {
    handleCommand(msg);
  } catch (err) {
    log(`${SCRIPT_NAME}: ${err?.stack || err}`);
    whisperError(null, tr('errors.internal'));
  }
}

/** Finds a line for another Mod: by its number, or by `speaker/title`. */
function findForMod(which) {
  const [speaker, ...title] = toText(which).split('/');
  if (!title.length) {
    return findItem(which);
  }
  const wanted = [speaker, title.join('/')].map(nameKey);
  return itemOf(
    getState().lines.find(
      (l) => nameKey(findSpeaker(l.speaker)?.name) === wanted[0] && nameKey(l.title) === wanted[1]
    )
  );
}

/**
 * Publishes Parley's API for other Mods, as soon as the script loads.
 *
 * @returns {void}
 */
function publishApi() {
  globalThis.Parley = Object.freeze({
    version: SCRIPT_VERSION,
    apiVersion: API_VERSION,
    /**
     * Says a line, by its number or as 'speaker/title'. With { next: true } it
     * waits for the voice now playing. Returns false when there is no such line.
     */
    say(which, { next = false } = {}) {
      const item = started ? findForMod(which) : null;
      if (!item) {
        return false;
      }
      return next ? sayNext(item) !== 'full' : say(item) || true;
    },
    /** Stops talking, and forgets the lines that are waiting. */
    stop() {
      if (started) {
        stopVoices();
      }
    },
    /** Whether a voice is playing. */
    isSpeaking: () => voiceStatus().now !== null,
    /** Lists the lines: id, place, speaker, title, sent. */
    list: () =>
      started
        ? getState().lines.map((l) => ({
            id: l.id,
            place: findPlace(l.place).code,
            speaker: findSpeaker(l.speaker).name,
            title: l.title,
            sent: Boolean(l.sent),
          }))
        : [],
  });
}

/**
 * Starts Parley once Roll20 is ready.
 *
 * @returns {void}
 */
function start() {
  if (started) {
    return;
  }
  started = true;
  getState();
  applyGlobalConfig();
  updateHelp();
  startVoices();
  on('chat:message', onChat);
  sendStartMessage();
  log(`${SCRIPT_NAME} ${SCRIPT_VERSION} ready: ${COMMAND}`);
}

publishApi();
on('ready', start);
