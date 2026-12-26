// The GM's chat cards. Each has a Mod Panel key, so that in the panel the
// cards for finding a line replace each other.

import {
  buildButton,
  buildButtonGrid,
  buildButtonRows,
  buildCommandHelp,
  buildNote,
  buildSecondaryButton,
  whisper,
} from './chat.js';
import {
  COLOR_ACCENT,
  COLOR_BORDER,
  COLOR_MUTED,
  COMMAND,
  HELP_COMMANDS,
  LINES_PER_CARD,
  NAMES_PER_CARD,
  PROBLEMS_SHOWN,
  SCRIPT_NAME,
  SETTINGS,
} from './constants.js';
import { journalLink } from './handouts.js';
import { updateHelp } from './help.js';
import { listJournals } from './journals.js';
import {
  allItems,
  answersFor,
  findPlace,
  findSpeaker,
  itemOf,
  linesOf,
  speakersIn,
} from './library.js';
import { buildLineCard } from './speak.js';
import { getConfig, getState } from './state.js';
import { rich, tr } from './text.js';
import { chatText, clampNumber, nameKey, queryText } from './utils.js';
import { recordingOf, trackIndex, voiceStatus } from './voice.js';

const BROWSE = { key: 'browse' };
const main = (key, command) => buildButton(tr(`buttons.${key}`), `${COMMAND} ${command}`.trim());
const other = (key, command) =>
  buildSecondaryButton(tr(`buttons.${key}`), `${COMMAND} ${command}`.trim());
const muted = (html) =>
  `<span style="color:${COLOR_MUTED};font-size:0.9em;line-height:1.35">${html}</span>`;
const label = (html) =>
  `<div style="color:${COLOR_ACCENT};font-weight:bold;margin:8px 0 2px 0;border-bottom:1px solid ${COLOR_BORDER}">${html}</div>`;

/** Lists a place's code and name; just one when they are the same. */
export const placeName = (place) =>
  nameKey(place.code) === nameKey(place.name) ? place.name : `${place.code}: ${place.name}`;

/** Picks the part of a long list to show, with buttons for the parts before and after. */
function pageOf(list, from, size, command) {
  const start = clampNumber(from, 0, Math.max(0, list.length - 1)) || 0;
  const move = (key, at) => other(key, `${command} ${at}`);
  const buttons = [
    start > 0 && move('back', Math.max(0, start - size)),
    start + size < list.length && move('more', start + size),
  ];
  const vars = { from: start + 1, to: Math.min(list.length, start + size), all: list.length };
  return {
    shown: list.slice(start, start + size),
    nav: list.length > size ? buildNote(tr('page', vars)) + buildButtonGrid(buttons) : '',
  };
}

/** Says when a line was sent, or has no recording. */
function marks(item, index) {
  return [
    item.line?.sent && `✓ ${tr('marks.sent')}`,
    item.line?.gone && tr('marks.gone'),
    !recordingOf(item, index) && tr('marks.silent'),
  ]
    .filter(Boolean)
    .join(' • ');
}

/** Draws a line: its title and when to use it, then its buttons. */
function lineEntry(item, index, showSpeaker) {
  const who = showSpeaker ? `${chatText(item.speaker.name)}: ` : '';
  const notes = [item.when && chatText(item.when), marks(item, index)].filter(Boolean);
  return [
    `<div style="margin-top:7px;line-height:1.35">${who}<strong>${chatText(item.title)}</strong>`,
    notes.length ? `<br>${notes.map(muted).join('<br>')}` : '',
    '</div>',
    buildButtonGrid(
      [
        other('preview', `preview ${item.ref}`),
        main('send', `send ${item.ref}`),
        other('next', `next ${item.ref}`),
      ],
      3
    ),
  ].join('');
}

/** Draws one page of lines. */
function lineList(lines, from, command, showSpeaker) {
  const index = trackIndex();
  const { shown, nav } = pageOf(lines, from, LINES_PER_CARD, command);
  return shown.map((line) => lineEntry(itemOf(line), index, showSpeaker)).join('') + nav;
}

/** The buttons at the foot of every card for finding a line. */
const footer = (...extra) =>
  label('') + buildButtonGrid([...extra, other('stop', 'stop'), other('menu', '')]);

/**
 * Says what is being said and what is waiting.
 *
 * @returns {string} HTML, or nothing.
 */
function speakingNow() {
  const { now, waiting } = voiceStatus();
  if (!now) {
    return '';
  }
  const text = tr('speaking', { speaker: now.speaker.name, title: now.title });
  const queue = waiting.length ? ` ${tr('waiting', { count: waiting.length })}` : '';
  return `<div>${chatText(text + queue)}</div>`;
}

export function sendMainMenu() {
  const { lines, speakers } = getState();
  const counts = { lines: lines.length, speakers: speakers.length };
  const find = `find ?{${queryText(tr('ask.find'))}}`;
  whisper(
    null,
    SCRIPT_NAME,
    [
      speakingNow(),
      lines.length ? buildNote(tr('counts', counts)) : `<div>${rich('empty')}</div>`,
      buildButtonGrid([
        main('here', 'here'),
        main('find', find),
        other('places', 'places'),
        other('speakers', 'speakers'),
        other('stop', 'stop'),
        other('recordings', 'recordings'),
        other('journals', 'journals'),
        other('import', 'import'),
        other('newParty', 'party'),
        other('settings', 'set'),
      ]),
    ],
    BROWSE
  );
}

/** Sends a card of places to choose from. */
export function sendPlaces(places, from, command = 'places') {
  const { shown, nav } = pageOf(places, from, NAMES_PER_CARD, command);
  const buttons = shown.map((p) => buildSecondaryButton(placeName(p), `${COMMAND} place ${p.id}`));
  const body = buildButtonGrid(buttons) || `<div>${rich('empty')}</div>`;
  whisper(null, tr('titles.places'), [body, nav, footer()], BROWSE);
}

export function sendSpeakers(from) {
  const speakers = [...getState().speakers].sort((a, b) => a.name.localeCompare(b.name));
  const { shown, nav } = pageOf(speakers, from, NAMES_PER_CARD, 'speakers');
  const buttons = shown.map((p) => buildSecondaryButton(p.name, `${COMMAND} speaker ${p.id}`));
  const body = buildButtonGrid(buttons) || `<div>${rich('empty')}</div>`;
  whisper(null, tr('titles.speakers'), [body, nav, footer()], BROWSE);
}

/** Sends a place: its speakers to choose from, or its lines when there are few. */
export function sendPlace(place, from) {
  const lines = linesOf({ place });
  const speakers = speakersIn(place);
  const pick = speakers.map((p) =>
    buildSecondaryButton(p.name, `${COMMAND} speaker ${p.id} ${place.id}`)
  );
  const isShort = lines.length <= LINES_PER_CARD || speakers.length === 1;
  const body = isShort
    ? lineList(lines, from, `place ${place.id}`, speakers.length > 1)
    : buildButtonGrid(pick);
  whisper(
    null,
    placeName(place),
    [
      body,
      footer(
        speakers.length === 1 && other('answers', `answers ${speakers[0].id}`),
        other('journal', `journal place ${place.id}`)
      ),
    ],
    BROWSE
  );
}

/** Sends a speaker's lines, in one place or everywhere. */
export function sendSpeaker(speaker, placeId, from) {
  const place = findPlace(placeId);
  const lines = linesOf({ place, speaker });
  const elsewhere = place && linesOf({ speaker }).length > lines.length;
  const note = place
    ? placeName(place)
    : [...new Set(lines.map((l) => l.place))].map((id) => placeName(findPlace(id))).join(', ');
  whisper(
    null,
    speaker.name,
    [
      note ? muted(chatText(note)) : '',
      lineList(lines, from, `speaker ${speaker.id} ${place?.id || 0}`),
      footer(
        getState().answers.length > 0 && other('answers', `answers ${speaker.id}`),
        elsewhere && other('allLines', `speaker ${speaker.id}`),
        place && other('place', `place ${place.id}`),
        other('journal', `journal speaker ${speaker.id}`)
      ),
    ],
    BROWSE
  );
}

/** Sends a speaker's short answers. One button each: they are short, so there is no preview. */
export function sendAnswers(speaker) {
  const index = trackIndex();
  const items = answersFor(speaker).map(({ answer, line }) => itemOf(line, speaker, answer));
  const silent = items.filter((item) => !recordingOf(item, index)).length;
  const buttons = items.map((item) =>
    buildSecondaryButton(item.title, `${COMMAND} send ${item.ref}`)
  );
  const note = silent ? buildNote(tr('answersSilent', { count: silent, all: items.length })) : '';
  whisper(
    null,
    `${speaker.name}: ${tr('titles.answers')}`,
    [
      buildButtonGrid(buttons, 3) || `<div>${rich('noAnswers')}</div>`,
      note,
      footer(other('allLines', `speaker ${speaker.id}`)),
    ],
    BROWSE
  );
}

/** Sends the lines that a search found. */
export function sendFound(lines, from) {
  const body = lines.length
    ? lineList(lines, from, 'found', true)
    : `<div>${rich('found.none')}</div>`;
  const again = other('find', `find ?{${queryText(tr('ask.find'))}}`);
  whisper(null, tr('titles.found', { count: lines.length }), [body, footer(again)], BROWSE);
}

/** Shows the GM a line as players will see it. Nothing is played or marked. */
export function sendPreview(item) {
  const heard = recordingOf(item) ? '' : muted(tr('marks.silent'));
  whisper(
    null,
    tr('titles.preview'),
    [
      buildLineCard(item),
      heard,
      buildButtonGrid([main('send', `send ${item.ref}`), other('next', `next ${item.ref}`)]),
    ],
    { key: 'preview' }
  );
}

/** Says that a line is waiting for the voice before it. */
export function sendWaiting(item) {
  const vars = { speaker: item.speaker.name, title: item.title };
  whisper(
    null,
    tr('titles.waiting'),
    [`<div>${chatText(tr('willSay', vars))}</div>`, buildButtonGrid([other('stop', 'stop')], 1)],
    { key: 'waiting' }
  );
}

// ------------------------------------------------------------------ recordings

/** Sorts what could have a recording: with one, without, and with more than one. */
export function sortRecordings() {
  const index = trackIndex();
  const tracksOf = (item) => index.get(nameKey(item.track)) || [];
  const items = allItems().filter((item) => item.track);
  return {
    found: items.filter((item) => tracksOf(item).length > 0),
    missing: items.filter((item) => tracksOf(item).length === 0),
    twice: items.filter((item) => tracksOf(item).length > 1),
  };
}

export function sendRecordings(which, from) {
  const sorted = sortRecordings();
  if (!Object.hasOwn(sorted, which || '')) {
    const rows = Object.keys(sorted).map((key) => ({
      label: `${tr(`recordings.${key}`)}: ${sorted[key].length}`,
      buttons: [sorted[key].length > 0 && other('list', `recordings ${key}`)],
    }));
    const body = [
      buildButtonRows(rows, { widths: [70] }),
      sorted.twice.length ? buildNote(tr('recordings.twiceNote')) : '',
      buildNote(tr('recordings.note')),
      footer(),
    ];
    whisper(null, tr('titles.recordings'), body, BROWSE);
    return;
  }
  const { shown, nav } = pageOf(sorted[which], from, NAMES_PER_CARD, `recordings ${which}`);
  const rows = shown.map(
    (item) =>
      `<div style="line-height:1.35;margin:4px 0"><strong>${chatText(item.track)}</strong><br>${muted(chatText(`${item.speaker.name}: ${item.title}`))}</div>`
  );
  const back = other('recordings', 'recordings');
  whisper(null, tr(`recordings.${which}`), [rows.join(''), nav, footer(back)], BROWSE);
}

// ------------------------------------------------------------------ import

/** Lists the rows of the text that could not be read. */
function problemList(problems) {
  if (!problems.length) {
    return '';
  }
  const rows = problems.slice(0, PROBLEMS_SHOWN).map(({ row, error, text }) => {
    const why = tr(`problems.${error}`);
    return `<div style="margin:3px 0;line-height:1.35">${chatText(tr('problems.row', { row, why }))}<br>${muted(chatText(text))}</div>`;
  });
  const rest = problems.length - PROBLEMS_SHOWN;
  return [
    label(chatText(tr('problems.heading', { count: problems.length }))),
    ...rows,
    rest > 0 ? buildNote(tr('problems.more', { count: rest })) : '',
  ].join('');
}

/** Shows what an import would do. */
export function sendImportSummary(parsed, changes, handout) {
  const nothing = !parsed.lines.length && !parsed.cast.length && !parsed.answers.length;
  const rows = [
    ['added', changes.added],
    ['changed', changes.changed],
    ['same', changes.same],
    ['gone', changes.gone.length],
    ['cast', parsed.cast.length],
    ['answers', parsed.answers.length],
  ].filter(([, count]) => count > 0);
  const counts = rows.map(([key, count]) => `<div>${rich(`import.${key}`, { count })}</div>`);
  whisper(
    null,
    tr('titles.import'),
    [
      `<div>${journalLink(handout)}</div>`,
      nothing ? `<div>${rich('import.nothing')}</div>` : counts.join(''),
      problemList(parsed.problems),
      buildButtonGrid([!nothing && main('importNow', 'import yes'), other('checkAgain', 'import')]),
      buildNote(tr('import.hint')),
    ],
    { key: 'import' }
  );
}

/** Says that the import is done, with what to do next. */
export function sendImported(changes) {
  const gone = changes.gone.length;
  const names = changes.gone
    .slice(0, PROBLEMS_SHOWN)
    .map((l) => `${findSpeaker(l.speaker).name}: ${l.title}`)
    .join('; ');
  whisper(
    null,
    tr('titles.import'),
    [
      `<div>${rich('import.done', { added: changes.added, changed: changes.changed })}</div>`,
      gone ? `<div>${chatText(tr('import.kept', { count: gone, names }))}</div>` : '',
      buildNote(tr('import.clearHint')),
      buildButtonGrid([
        main('clearText', 'import clear'),
        gone &&
          other(
            'removeGone',
            `import remove ?{${queryText(tr('ask.removeGone', { count: gone }))}|${queryText(tr('no'))},no|${queryText(tr('yes'))},yes}`
          ),
        other('recordings', 'recordings'),
        other('menu', ''),
      ]),
    ],
    { key: 'import' }
  );
}

/** Sends one line of text on a card. */
export function sendNote(title, key, vars, panelKey) {
  whisper(null, tr(`titles.${title}`), `<div>${rich(key, vars)}</div>`, { key: panelKey || title });
}

/** Sends a new import handout, or a cleared one. */
export function sendImportReady(handout, key) {
  whisper(
    null,
    tr('titles.import'),
    [
      `<div>${rich(key)} ${journalLink(handout)}</div>`,
      buildButtonGrid([main('checkText', 'import')], 1),
    ],
    { key: 'import' }
  );
}

// ------------------------------------------------------------------ journals, party and settings

export function sendJournals() {
  const journals = listJournals();
  const rows = journals.map((j) => ({
    labelHtml: journalLink(getObj('handout', j.id)),
    buttons: [other('delete', `journals delete ${j.kind} ${j.about}`)],
  }));
  whisper(
    null,
    tr('titles.journals'),
    [
      `<div>${rich('journals.about')}</div>`,
      rows.length ? buildButtonRows(rows, { widths: [70] }) : buildNote(tr('journals.none')),
      footer(journals.length > 1 && other('deleteAll', 'journals delete all')),
    ],
    { key: 'journals' }
  );
}

/** Sends a journal's link. */
export function sendJournal(handout) {
  whisper(
    null,
    tr('titles.journals'),
    [
      `<div>${rich('journals.made')} ${journalLink(handout)}</div>`,
      buildButtonGrid([other('journals', 'journals')], 1),
    ],
    { key: 'journals' }
  );
}

export function askNewParty() {
  whisper(
    null,
    tr('titles.party'),
    [
      `<div>${rich('party.ask')}</div>`,
      buildButtonGrid([main('newParty', 'party new'), other('menu', '')]),
    ],
    { key: 'party' }
  );
}

export function sendSettings() {
  const config = getConfig();
  const rows = SETTINGS.map(([key, kind]) => {
    const text = tr(`settings.${key}.label`);
    const value = config[key];
    const isOn = kind === 'boolean';
    const shown = isOn ? tr(value ? 'on' : 'off') : `${value}%`;
    const next = isOn ? (value ? 'off' : 'on') : `?{${queryText(text)}|${value}}`;
    return { label: text, buttons: [buildSecondaryButton(shown, `${COMMAND} set ${key} ${next}`)] };
  });
  const notes = SETTINGS.map(([key]) =>
    buildNote(`${tr(`settings.${key}.label`)}: ${tr(`settings.${key}.desc`)}`)
  );
  whisper(
    null,
    tr('titles.settings'),
    [buildButtonRows(rows, { widths: [70] }), ...notes, buildButtonGrid([other('menu', '')], 1)],
    { key: 'settings' }
  );
}

export function sendHelp() {
  const commands = HELP_COMMANDS.map(([command, key]) =>
    buildCommandHelp(`${COMMAND} ${command}`.trim(), tr(`help.${key}`))
  );
  whisper(
    null,
    tr('titles.help'),
    [
      `<div>${journalLink(updateHelp())}</div>`,
      ...commands,
      buildButtonGrid([other('menu', '')], 1),
    ],
    {
      key: 'help',
    }
  );
}
