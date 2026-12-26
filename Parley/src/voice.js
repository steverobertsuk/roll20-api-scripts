// Plays voice recordings from the Jukebox. Only tracks that a line names are
// ever started or stopped, so music and effects are left alone.
//
// What Roll20 does, measured on 2026-12-26:
// - With a GM online, a clip's end sets softstop to true and tells Mods.
// - With only players online nothing happens at the end: the track stays
//   marked as playing, and sounds again whenever another track changes. So a
//   timer always stops the track shortly after its length.
// - A track that is stopped and started within about 0.75 s stays silent, or
//   restarts for some people only. Another track can start at once.

import {
  LOAD_MS,
  MAX_QUEUE,
  RESTART_GAP_MS,
  SCRIPT_NAME,
  SETTLE_MS,
  SLOWEST_CHARS_PER_SECOND,
  UNKNOWN_EXTRA_MS,
} from './constants.js';
import { allItems } from './library.js';
import { getConfig } from './state.js';
import { nameKey } from './utils.js';

// now: the clip playing or about to (item, track, serial); queue: items
// waiting, each with what to do when its turn comes; stopped: when each track
// was last stopped.
const runtime = { now: null, queue: [], serial: 0, stopped: new Map() };

/**
 * Lists the Jukebox tracks by the letters and digits of their titles.
 *
 * @returns {Map<string, object[]>} Tracks.
 */
export function trackIndex() {
  const index = new Map();
  for (const track of findObjs({ _type: 'jukeboxtrack' })) {
    const key = nameKey(track.get('title'));
    index.set(key, [...(index.get(key) || []), track]);
  }
  return index;
}

/**
 * Finds an item's recording.
 *
 * @param {object} item From itemOf().
 * @param {Map<string, object[]>} [index] From trackIndex(), when looking up many.
 * @returns {object|undefined} Track. The first, when several share the title.
 */
export function recordingOf(item, index = trackIndex()) {
  return item.track ? index.get(nameKey(item.track))?.[0] : undefined;
}

/** Marks a track as stopped. One that had finished by itself needs no gap before it plays again. */
function silence(track) {
  if (!track.get('softstop')) {
    runtime.stopped.set(track.id, Date.now());
  }
  track.set({ playing: false, softstop: false });
}

/** Stops every voice that is marked as playing, whoever started it. */
function silenceVoices() {
  const voices = new Set(allItems().map((item) => nameKey(item.track)));
  findObjs({ _type: 'jukeboxtrack', playing: true })
    .filter((track) => voices.has(nameKey(track.get('title'))))
    .forEach(silence);
}

/** How long to wait before taking a clip as finished. */
function lengthOf(item) {
  return item.secs
    ? item.secs * 1000 + LOAD_MS
    : (item.words.length / SLOWEST_CHARS_PER_SECOND) * 1000 + UNKNOWN_EXTRA_MS;
}

/** Runs something later, unless another clip has started or everything has stopped. */
function later(ms, fn) {
  const { serial } = runtime;
  setTimeout(() => {
    if (runtime.serial !== serial) {
      return;
    }
    try {
      fn();
    } catch (err) {
      log(`${SCRIPT_NAME}: ${err?.stack || err}`);
    }
  }, ms);
}

/** Says the next waiting item, if any. */
function playNext() {
  runtime.now = null;
  runtime.serial += 1;
  const next = runtime.queue.shift();
  if (next) {
    next.begin(next.item);
  }
}

/** The clip playing has ended. */
function finish() {
  silence(runtime.now.track);
  playNext();
}

function start() {
  const { item, track } = runtime.now;
  runtime.now.started = Date.now();
  track.set({ playing: false, softstop: false });
  track.set({
    playing: true,
    softstop: false,
    loop: false,
    volume: getConfig().voiceVolume,
  });
  later(lengthOf(item), finish);
}

/**
 * Plays an item's recording, in place of any voice now playing.
 *
 * @param {object} item From itemOf().
 * @returns {boolean} Whether it has a recording.
 */
export function playVoice(item) {
  const track = recordingOf(item);
  silenceVoices();
  runtime.serial += 1;
  runtime.now = track ? { item, track, started: 0 } : null;
  if (!track) {
    return false;
  }
  const since = Date.now() - (runtime.stopped.get(track.id) ?? -Infinity);
  if (since >= RESTART_GAP_MS) {
    start();
  } else {
    later(RESTART_GAP_MS - since, start);
  }
  return true;
}

/**
 * Does something with an item when the voice now playing has finished, and
 * those already waiting: at once when there is none.
 *
 * @param {object} item From itemOf().
 * @param {Function} begin Says the item.
 * @returns {'now'|'waiting'|'full'} What happened.
 */
export function queueVoice(item, begin) {
  if (!runtime.now) {
    begin(item);
    return 'now';
  }
  if (runtime.queue.length >= MAX_QUEUE) {
    return 'full';
  }
  runtime.queue.push({ item, begin });
  return 'waiting';
}

/**
 * Carries on with what is waiting, after an item without a recording.
 *
 * @returns {void}
 */
export function carryOn() {
  if (!runtime.now) {
    playNext();
  }
}

/**
 * Stops talking, and forgets what was waiting.
 *
 * @returns {void}
 */
export function stopVoices() {
  runtime.serial += 1;
  runtime.now = null;
  runtime.queue = [];
  silenceVoices();
}

/**
 * What is being said and what is waiting.
 *
 * @returns {{now: object|null, waiting: object[]}} Items.
 */
export function voiceStatus() {
  return { now: runtime.now?.item || null, waiting: runtime.queue.map((q) => q.item) };
}

/** A track has changed outside this Mod: it ended, or a GM stopped it. */
function onTrack(track) {
  const { now } = runtime;
  const settled = now?.started && Date.now() - now.started >= SETTLE_MS;
  if (!settled || now.track.id !== track.id) {
    return;
  }
  if (!track.get('playing')) {
    // The GM pressed stop in the Jukebox, so the rest is not wanted either.
    stopVoices();
  } else if (track.get('softstop')) {
    finish();
  }
}

/**
 * Starts watching the Jukebox. A voice that was playing when the sandbox
 * stopped is stopped, or it would sound again later.
 *
 * @returns {void}
 */
export function startVoices() {
  silenceVoices();
  on('change:jukeboxtrack', onTrack);
}
