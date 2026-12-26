// The saved dialogue: finding lines, and bringing in an imported text.

import { lineKey } from './importer.js';
import { getState, newId } from './state.js';
import { nameKey, toText } from './utils.js';

const byId = (list, id) => list.find((x) => x.id === Number(id));

export const findPlace = (id) => byId(getState().places, id);
export const findSpeaker = (id) => byId(getState().speakers, id);
export const findLine = (id) => byId(getState().lines, id);
export const findAnswer = (id) => byId(getState().answers, id);

/** The key of a saved line. */
function savedKey(line) {
  return lineKey(findPlace(line.place)?.code, findSpeaker(line.speaker)?.name, line.title);
}

/** Lists the saved lines by their keys. */
const savedLines = () => new Map(getState().lines.map((line) => [savedKey(line), line]));

// What an import can change about a line that is already saved.
const FIELDS = ['title', 'when', 'words', 'scene', 'track', 'secs'];
const differs = (line, wanted) => FIELDS.some((f) => (line[f] || '') !== (wanted[f] || ''));

/**
 * Compares an imported text with what is saved.
 *
 * @param {object} parsed From parseImport().
 * @returns {{added: number, changed: number, same: number, gone: object[]}} Counts, and the saved lines it no longer has.
 */
export function compareImport(parsed) {
  const saved = savedLines();
  const out = { added: 0, changed: 0, same: 0, gone: [] };
  for (const line of parsed.lines) {
    const old = saved.get(line.key);
    saved.delete(line.key);
    if (!old) {
      out.added += 1;
    } else if (differs(old, line)) {
      out.changed += 1;
    } else {
      out.same += 1;
    }
  }
  // A text with no lines at all, such as a new cast, says nothing about them.
  out.gone = parsed.lines.length ? [...saved.values()] : [];
  return out;
}

/** Finds a record by name, or makes it. */
function ensure(list, field, value) {
  const wanted = nameKey(value);
  let found = list.find((x) => nameKey(x[field]) === wanted);
  if (!found) {
    found = { id: newId(), [field]: value };
    list.push(found);
  }
  return found;
}

/** Sets a value, or removes it when there is none. */
function put(record, field, value) {
  if (value) {
    record[field] = value;
  } else {
    delete record[field];
  }
}

function applyCast(cast) {
  const { speakers } = getState();
  for (const part of cast) {
    const speaker = ensure(speakers, 'name', part.name);
    ['character', 'shown', 'voice', 'picture'].forEach((f) => put(speaker, f, part[f]));
  }
}

function applyAnswers(answers) {
  const s = getState();
  if (answers.length) {
    // The text holds the whole set. Answers that stay keep their numbers.
    const old = s.answers;
    s.answers = answers.map((a) => ({
      ...a,
      id: old.find((o) => nameKey(o.title) === nameKey(a.title))?.id || newId(),
    }));
  }
}

/** Puts the saved lines in the order of the text, with those it lacks at the end. */
function sortLike(list, wanted, key) {
  const order = new Map(wanted.map((x, i) => [key(x), i]));
  const place = (x) => order.get(key(x)) ?? wanted.length;
  list.sort((a, b) => place(a) - place(b));
}

/**
 * Saves an imported text. Lines keep their numbers and sent marks. Lines the
 * text no longer has are marked, and kept until removeGone().
 *
 * @param {object} parsed From parseImport().
 * @returns {void}
 */
export function applyImport(parsed) {
  const s = getState();
  const saved = savedLines();
  for (const p of parsed.places) {
    const place = ensure(s.places, 'code', p.code);
    place.name = p.name;
    put(place, 'page', p.page);
  }
  const kept = new Set();
  const places = new Map(s.places.map((p) => [nameKey(p.code), p.id]));
  for (const wanted of parsed.lines) {
    let line = saved.get(wanted.key);
    if (!line) {
      line = {
        id: newId(),
        place: places.get(nameKey(wanted.place)),
        speaker: ensure(s.speakers, 'name', wanted.speaker).id,
      };
      s.lines.push(line);
    }
    FIELDS.forEach((f) => put(line, f, wanted[f]));
    kept.add(line.id);
  }
  if (kept.size) {
    s.lines.forEach((line) => put(line, 'gone', !kept.has(line.id)));
  }
  applyCast(parsed.cast);
  applyAnswers(parsed.answers);
  const order = new Map(parsed.lines.map((l, i) => [l.key, i]));
  const keys = new Map(s.lines.map((l) => [l.id, order.get(savedKey(l)) ?? order.size]));
  s.lines.sort((a, b) => keys.get(a.id) - keys.get(b.id));
  sortLike(s.places, parsed.places, (p) => nameKey(p.code));
}

/**
 * Removes the lines that the last import no longer had, and the places and
 * speakers left with nothing.
 *
 * @returns {number} Lines removed.
 */
export function removeGone() {
  const s = getState();
  const gone = s.lines.filter((line) => line.gone);
  s.lines = s.lines.filter((line) => !line.gone);
  const emptied = (field, id) =>
    gone.some((line) => line[field] === id) && !s.lines.some((line) => line[field] === id);
  s.places = s.places.filter((p) => !emptied('place', p.id));
  s.speakers = s.speakers.filter((p) => !emptied('speaker', p.id));
  return gone.length;
}

/**
 * Lists the lines of a place, a speaker, or both.
 *
 * @param {{place?: object, speaker?: object}} where Place, speaker.
 * @returns {object[]} Lines.
 */
export function linesOf({ place, speaker }) {
  return getState().lines.filter(
    (l) => (!place || l.place === place.id) && (!speaker || l.speaker === speaker.id)
  );
}

/**
 * Lists the people who speak in a place.
 *
 * @param {object} place Place.
 * @returns {object[]} Speakers, in the order they first speak.
 */
export function speakersIn(place) {
  return [...new Set(linesOf({ place }).map((l) => l.speaker))].map(findSpeaker);
}

/**
 * Finds lines by their speaker, title, when and words. Every word must be there.
 *
 * @param {string} text What to look for.
 * @returns {object[]} Lines.
 */
export function searchLines(text) {
  const words = toText(text).split(/\s+/).map(nameKey).filter(Boolean);
  if (!words.length) {
    return [];
  }
  return getState().lines.filter((line) => {
    const all = [findSpeaker(line.speaker)?.name, line.title, line.when, line.words]
      .map(nameKey)
      .join(' ');
    return words.every((w) => all.includes(w));
  });
}

/** Whether a page's name holds a code as a word of its own: "Journey R1, R3 - Bridge" holds R3. */
function holdsCode(pageName, code) {
  return pageName
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .includes(code.toLowerCase());
}

/**
 * Finds the places on a page: by the page's name in the import, or else by
 * the place's code or name in the page's name.
 *
 * @param {string} pageName Page name.
 * @returns {object[]} Places.
 */
export function placesOnPage(pageName) {
  const { places } = getState();
  const wanted = nameKey(pageName);
  const exact = places.filter((p) => p.page && nameKey(p.page) === wanted);
  if (exact.length || !wanted) {
    return exact;
  }
  return places.filter(
    (p) => holdsCode(pageName, p.code) || (nameKey(p.name) && wanted.includes(nameKey(p.name)))
  );
}

/**
 * Lists the short answers a speaker has. An answer that the speaker has as a
 * line of their own is that line.
 *
 * @param {object} speaker Speaker.
 * @returns {Array<{answer: object, line?: object}>} Answers.
 */
export function answersFor(speaker) {
  const own = new Map(linesOf({ speaker }).map((l) => [nameKey(l.title), l]));
  return getState().answers.map((answer) => ({ answer, line: own.get(nameKey(answer.title)) }));
}

/**
 * Whether a line is one of the short answers, in the speaker's own recording.
 *
 * @param {object} line Line.
 * @returns {boolean} True for a short answer.
 */
export function isAnswer(line) {
  return getState().answers.some((a) => nameKey(a.title) === nameKey(line.title));
}

/**
 * Gathers what is needed to say a line, or a speaker's short answer.
 *
 * @param {object|undefined} line Line.
 * @param {object} [speaker] Speaker of an answer.
 * @param {object} [answer] Answer.
 * @returns {object|null} speaker, line, title, words, scene, secs, track (the
 *   Jukebox title, or nothing) and ref (its number in commands).
 */
export function itemOf(line, speaker, answer) {
  if (line) {
    const who = findSpeaker(line.speaker);
    return {
      line,
      speaker: who,
      title: line.title,
      words: line.words,
      scene: line.scene || '',
      when: line.when || '',
      secs: line.secs || 0,
      track: line.track || `VO ${who.name} - ${line.title}`,
      ref: String(line.id),
    };
  }
  if (!speaker || !answer) {
    return null;
  }
  return {
    speaker,
    title: answer.title,
    words: answer.words,
    scene: '',
    when: '',
    secs: answer.secs || 0,
    track: speaker.voice && answer.clip ? `${speaker.voice}-${answer.clip}` : '',
    ref: `${speaker.id}.${answer.id}`,
  };
}

/**
 * Finds what a command names: a line's number, or `speaker.answer` for a short answer.
 *
 * @param {*} ref Reference.
 * @returns {object|null} From itemOf().
 */
export function findItem(ref) {
  const found = /^(\d{1,9})(?:\.(\d{1,9}))?$/.exec(toText(ref));
  if (!found) {
    return null;
  }
  const [, first, second] = found;
  if (!second) {
    return itemOf(findLine(first));
  }
  const speaker = findSpeaker(first);
  const own = speaker && answersFor(speaker).find((a) => a.answer.id === Number(second))?.line;
  return itemOf(own, speaker, findAnswer(second));
}

/**
 * Lists everything that could have a recording: every line, and the short
 * answers of every speaker with a voice.
 *
 * @returns {object[]} From itemOf().
 */
export function allItems() {
  const { lines, speakers } = getState();
  const answers = speakers
    .filter((s) => s.voice)
    .flatMap((s) =>
      answersFor(s)
        .filter((a) => !a.line)
        .map((a) => itemOf(undefined, s, a.answer))
    );
  return [...lines.map((l) => itemOf(l)), ...answers];
}
