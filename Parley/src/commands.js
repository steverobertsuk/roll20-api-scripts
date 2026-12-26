// The !parley command, for the GM's typing and buttons, and for other Mods.
//
// Players can read typed commands in the chat log, so a button names a line,
// place or speaker by its number, never by its words.

import { whisperError } from './chat.js';
import { API_PLAYER_ID } from './constants.js';
import { htmlToLines, parseImport } from './importer.js';
import {
  clearImport,
  deleteJournals,
  importHandout,
  makeJournal,
  refreshJournals,
  scheduleDialogue,
} from './journals.js';
import {
  applyImport,
  compareImport,
  findItem,
  findPlace,
  findSpeaker,
  placesOnPage,
  removeGone,
  searchLines,
} from './library.js';
import {
  askNewParty,
  sendAnswers,
  sendFound,
  sendHelp,
  sendImported,
  sendImportReady,
  sendImportSummary,
  sendJournal,
  sendJournals,
  sendMainMenu,
  sendNote,
  sendPlace,
  sendPlaces,
  sendPreview,
  sendRecordings,
  sendSettings,
  sendSpeaker,
  sendSpeakers,
  sendWaiting,
} from './menu.js';
import { newParty, say, sayNext } from './speak.js';
import { getState, setConfigValue } from './state.js';
import { tr } from './text.js';
import { chatText, isGmOrMod, toText } from './utils.js';
import { stopVoices } from './voice.js';

const refuse = (key, vars) => whisperError(null, tr(`errors.${key}`, vars));

// What the last search found, for the buttons that show the rest of it. The
// words are not put in those buttons, as players could read them.
let lastSearch = '';

/** Runs something with what a number names, or says that there is no such thing. */
function withThing(thing, action) {
  if (thing) {
    action(thing);
  } else {
    refuse('notFound');
  }
}

// ------------------------------------------------------------------ finding a line

/** Shows the place whose map the players are on, or else the one the GM is looking at. */
function doHere(words, msg) {
  const pages = [Campaign().get('playerpageid'), getObj('player', msg.playerid)?.get('_lastpage')];
  for (const id of pages) {
    const places = placesOnPage(toText(getObj('page', id || '')?.get('name')));
    if (places.length === 1) {
      sendPlace(places[0]);
      return;
    }
    if (places.length) {
      sendPlaces(places);
      return;
    }
  }
  sendNote('places', 'nowhere', {}, 'browse');
}

function doFind(words) {
  lastSearch = words.join(' ');
  sendFound(searchLines(lastSearch));
}

// ------------------------------------------------------------------ speaking

function doSay(item) {
  say(item);
}

function doNext(item) {
  const result = sayNext(item);
  if (result === 'waiting') {
    sendWaiting(item);
  } else if (result === 'full') {
    refuse('queueFull');
  }
}

// ------------------------------------------------------------------ import

/** Reads the import handout, then does something with what it holds. */
function readImport(handout, action) {
  handout.get('notes', (notes) => {
    try {
      const parsed = parseImport(htmlToLines(notes));
      action(parsed, compareImport(parsed));
    } catch (err) {
      log(err?.stack || err);
      refuse('internal');
    }
  });
}

const IMPORT_ACTIONS = {
  yes(handout) {
    readImport(handout, (parsed, changes) => {
      applyImport(parsed);
      refreshJournals();
      scheduleDialogue();
      sendImported(changes);
    });
  },
  clear() {
    sendImportReady(clearImport(), 'import.cleared');
  },
  remove(handout, answer) {
    if (answer === 'yes') {
      stopVoices();
      const count = removeGone();
      refreshJournals();
      scheduleDialogue();
      sendNote('import', 'import.removed', { count });
    }
  },
};

function doImport([action, answer]) {
  const { handout, made } = importHandout();
  if (made) {
    sendImportReady(handout, 'import.ready');
  } else if (Object.hasOwn(IMPORT_ACTIONS, action || '')) {
    IMPORT_ACTIONS[action](handout, answer);
  } else {
    readImport(handout, (parsed, changes) => sendImportSummary(parsed, changes, handout));
  }
}

// ------------------------------------------------------------------ the rest

function doJournals([action, kind, about]) {
  if (action === 'delete') {
    deleteJournals((j) => kind === 'all' || (j.kind === kind && j.about === Number(about)));
  }
  sendJournals();
}

function doParty([action]) {
  if (action === 'new') {
    newParty();
    sendNote('party', 'party.done');
  } else {
    askNewParty();
  }
}

function doSet([key, ...value]) {
  if (key && !setConfigValue(key, value.join(' ')).ok) {
    refuse('badSetting');
    return;
  }
  if (key === 'playersHandout') {
    scheduleDialogue();
  }
  sendSettings();
}

const ACTIONS = {
  '': sendMainMenu,
  menu: sendMainMenu,
  here: doHere,
  places: ([from]) => sendPlaces(getState().places, from),
  place: ([id, from]) => withThing(findPlace(id), (place) => sendPlace(place, from)),
  speakers: ([from]) => sendSpeakers(from),
  speaker: ([id, place, from]) =>
    withThing(findSpeaker(id), (speaker) => sendSpeaker(speaker, place, from)),
  answers: ([id]) => withThing(findSpeaker(id), sendAnswers),
  find: doFind,
  found: ([from]) => sendFound(searchLines(lastSearch), from),
  preview: ([ref]) => withThing(findItem(ref), sendPreview),
  send: ([ref]) => withThing(findItem(ref), doSay),
  next: ([ref]) => withThing(findItem(ref), doNext),
  stop: stopVoices,
  recordings: ([which, from]) => sendRecordings(which, from),
  import: doImport,
  journal: ([kind, id]) => withThing(makeJournal(kind, id), sendJournal),
  journals: doJournals,
  party: doParty,
  set: doSet,
  help: sendHelp,
};

/**
 * Runs a !parley command.
 *
 * @param {object} msg Roll20 chat message.
 * @returns {void}
 */
export function handleCommand(msg) {
  if (!isGmOrMod(msg.playerid, API_PLAYER_ID)) {
    whisperError(msg.playerid, tr('errors.gmOnly'));
    return;
  }
  const [, ...words] = toText(msg.content).split(/\s+/);
  const action = toText(words.shift()).toLowerCase();
  if (Object.hasOwn(ACTIONS, action)) {
    ACTIONS[action](words, msg);
  } else {
    refuse('unknown', { command: chatText(action.slice(0, 40)) });
  }
}
