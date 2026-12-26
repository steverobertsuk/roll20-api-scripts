// Reads the dialogue from plain text. Nothing here changes what is saved.
//
//   # 1A | The Toll Bridge | Adventure 1A - The Toll Bridge     a place, and its page
//   @ Big Dunstan                                               who speaks
//   > He leans on the barrier.                                  narration for the next line
//   Title | When | Words | Jukebox track | Seconds              a line
//   [cast]      Speaker | Character | Shown as | Voice | Picture
//   [answers]   Title | Words | Clip ending | Seconds
//   // a note, which is left out

import { MAX_LINES, MAX_NAME, MAX_WORDS } from './constants.js';
import { cleanName, nameKey, toText } from './utils.js';

const ENTITIES = { nbsp: ' ', lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' };
const MAX_CODE = 0x10ffff;

/** Turns one HTML entity into its character. */
function decodeEntity(whole, name) {
  if (Object.hasOwn(ENTITIES, name.toLowerCase())) {
    return ENTITIES[name.toLowerCase()];
  }
  const code = /^#x/i.test(name) ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
  return name.startsWith('#') && code > 0 && code <= MAX_CODE ? String.fromCodePoint(code) : whole;
}

/**
 * Turns a handout's HTML back into the lines of text that were typed or
 * pasted into it. Runs of spaces become one, and spaces at the ends go.
 *
 * @param {string} html Handout notes.
 * @returns {string[]} Lines, blank ones included.
 */
export function htmlToLines(html) {
  return String(html)
    .replaceAll(/<br\s*\/?>|<\/(?:p|div|li|h[1-6]|tr|pre)>/gi, '\n')
    .replaceAll(/<[^>]{0,5000}>/g, '')
    .replaceAll(/&(#x[\da-f]{1,6}|#\d{1,7}|[a-z]{2,6});/gi, decodeEntity)
    .split(/\r\n|\r|\n/)
    .map((line) => line.replaceAll(/[\s\u00a0\u200b\ufeff]+/g, ' ').trim());
}

/** Leaves out [delivery notes], which are for whoever records the line. */
const spoken = (text) =>
  toText(text)
    .replaceAll(/\[[^\]]*\]+/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim();

/** Reads a clip's length. Returns null when it is not a length. */
function readSeconds(text) {
  if (!text) {
    return 0;
  }
  const secs = Number(text);
  return secs > 0 && secs <= 600 ? Math.round(secs * 100) / 100 : null;
}

const name = (text) => cleanName(text, MAX_NAME);

/** Removes the parts that are empty, so that the saved data stays small. */
const trim = (record) => Object.fromEntries(Object.entries(record).filter(([, v]) => v));

/** What each kind of row does. They return the key of a problem, or nothing. */
const ROWS = {
  place(at, [code, title, page]) {
    if (!name(code)) {
      return 'noName';
    }
    const id = name(code);
    at.place = at.out.places.find((p) => nameKey(p.code) === nameKey(id));
    if (!at.place) {
      at.place = trim({ code: id, name: name(title) || id, page: name(page) });
      at.out.places.push(at.place);
    }
    at.speaker = '';
    at.scene = '';
    return '';
  },
  line(at, parts) {
    // The "when" may be left out: Title | Words.
    const [title, when, words, track, seconds] =
      parts.length === 2 ? [parts[0], '', parts[1]] : parts;
    const { scene } = at;
    at.scene = '';
    if (!at.place || !at.speaker) {
      return 'noSpeaker';
    }
    const secs = readSeconds(seconds);
    const text = spoken(words);
    if (parts.length < 2 || parts.length > 5 || !name(title) || !text) {
      return 'badLine';
    }
    if (text.length > MAX_WORDS) {
      return 'tooLong';
    }
    if (secs === null) {
      return 'badSeconds';
    }
    const key = lineKey(at.place.code, at.speaker, title);
    if (at.seen.has(key)) {
      return 'twice';
    }
    if (at.out.lines.length >= MAX_LINES) {
      return 'tooMany';
    }
    at.seen.add(key);
    at.out.lines.push(
      trim({
        key,
        place: at.place.code,
        speaker: at.speaker,
        title: name(title),
        when: toText(when).slice(0, MAX_WORDS),
        words: text,
        scene,
        track: name(track),
        secs,
      })
    );
    return '';
  },
  cast(at, [speaker, character, shown, voice, picture]) {
    if (!nameKey(speaker)) {
      return 'noName';
    }
    if (picture && !/^https:\/\/[^\s"'<>]+$/.test(picture)) {
      return 'badPicture';
    }
    at.out.cast.push({
      name: name(speaker),
      character: name(character),
      shown: name(shown),
      voice: name(voice),
      picture: picture || '',
    });
    return '';
  },
  answers(at, [title, words, clip, seconds]) {
    const secs = readSeconds(seconds);
    if (!name(title) || !spoken(words)) {
      return 'badAnswer';
    }
    if (secs === null) {
      return 'badSeconds';
    }
    at.out.answers.push(trim({ title: name(title), words: spoken(words), clip: name(clip), secs }));
    return '';
  },
};

/**
 * What makes a line itself: its place, speaker and title. Everything else
 * about it can change without it becoming another line.
 *
 * @param {string} place Place code.
 * @param {string} speaker Speaker.
 * @param {string} title Title.
 * @returns {string} Key.
 */
export function lineKey(place, speaker, title) {
  return [place, speaker, title].map(nameKey).join('|');
}

/** Reads one line of the text. */
function readRow(at, row) {
  const section = /^\[(cast|answers|lines)\]$/i.exec(row);
  if (section) {
    at.section = section[1].toLowerCase();
    return '';
  }
  if (row.startsWith('#')) {
    at.section = 'lines';
    return ROWS.place(at, split(row.replace(/^#+/, '')));
  }
  if (at.section !== 'lines') {
    return ROWS[at.section](at, split(row));
  }
  if (row.startsWith('@')) {
    at.speaker = name(row.slice(1).replaceAll('@', ' '));
    at.scene = '';
    return at.speaker ? '' : 'noName';
  }
  if (row.startsWith('>')) {
    at.scene = `${at.scene} ${row.slice(1)}`.trim().slice(0, MAX_WORDS);
    return '';
  }
  return ROWS.line(at, split(row));
}

const split = (row) => row.split('|').map((part) => part.trim());

/**
 * Reads the whole text.
 *
 * @param {string[]} rows Lines, from htmlToLines().
 * @returns {{places: object[], lines: object[], cast: object[], answers: object[],
 *   problems: Array<{row: number, error: string, text: string}>}} What it holds, and the rows that could not be read.
 */
export function parseImport(rows) {
  const out = { places: [], lines: [], cast: [], answers: [], problems: [] };
  const at = { out, section: 'lines', place: null, speaker: '', scene: '', seen: new Set() };
  rows.forEach((row, i) => {
    if (row && !row.startsWith('//')) {
      const error = readRow(at, row);
      if (error) {
        out.problems.push({ row: i + 1, error, text: row.slice(0, 60) });
      }
    }
  });
  return out;
}
