// Chat commands: !actiondeck and its sub-commands.

import { whisper, whisperError } from './chat.js';
import { API_PLAYER_ID, COMMAND, ENTRY_KIND, ENTRY_MODE, SCRIPT_NAME } from './constants.js';
import { convertRow, revertRow } from './convert.js';
import {
  addCheckEntry,
  addCommandEntry,
  applyToSection,
  copyDeck,
  addResourceEntry,
  addRowEntry,
  entryLabel,
  listItems,
  ownQuantityAttr,
  removeEntry,
  scanSheet,
  undoRemove,
} from './deck.js';
import { t } from './i18n.js';
import { installHandouts } from './journals.js';
import { createMacro, removeMacro, removeMacrosFor } from './macros.js';
import {
  canEdit,
  showAddMenu,
  showChecks,
  showDeckInChat,
  showDeckMenu,
  showEntry,
  showHelp,
  showItems,
  showMacros,
  showMenu,
  showPacks,
  showRows,
  showSettings,
} from './menu.js';
import { allPacks, exportPack, importPack, packFor, removePack } from './packs.js';
import { drawDeck, removeDeckHandout } from './render.js';
import { controls, findCharacter, selectedCharacters } from './sheet.js';
import { dropDeck, getDeck, getEntry, getLang, getState, setSetting } from './state.js';
import { drawShared, handleShared } from './shared.js';
import { adjustEntry, useEntry } from './steps.js';
import { handleTemplates } from './templatecommands.js';
import { escapeForChat, toText } from './utils.js';

/**
 * Splits a command line into words and --flags. A flag's value runs to the
 * next " --", so values can hold spaces. --q may be given many times and is
 * gathered into `answers` as key|answer. Row templates do the same with --a
 * (an answer, by its label), --p (a chosen row, by its section) and --calc (a
 * field a master works out, as field|text; `badCalc` says one was not written
 * that way).
 *
 * @param {string} content Message text.
 * @returns {{command: string, words: string[], flags: Record<string, string>, answers: Record<string, string>, ask: Record<string, string>, pick: Record<string, string>, calc: Record<string, string>, badCalc: boolean}} Parts.
 */
export function parseCommand(content) {
  const [head, ...rest] = String(content ?? '').split(/\s+--/);
  const words = head.trim().split(/\s+/);
  const command = (words.shift() || '').toLowerCase();
  const flags = {};
  const answers = {};
  const ask = {};
  const pick = {};
  const calc = {};
  let badCalc = false;
  for (const part of rest) {
    const space = part.search(/\s/);
    const name = (space < 0 ? part : part.slice(0, space)).toLowerCase();
    const value = space < 0 ? '' : part.slice(space + 1).trim();
    if (name === 'q') {
      const bar = value.indexOf('|');
      if (bar > 0) {
        answers[value.slice(0, bar)] = value.slice(bar + 1);
      }
    } else if (name === 'a' || name === 'p') {
      const bar = value.indexOf('|');
      if (bar > 0) {
        const key = value.slice(0, bar).trim();
        if (name === 'a') {
          ask[key] = value.slice(bar + 1);
        } else {
          pick[key.toLowerCase()] = value.slice(bar + 1).trim();
        }
      }
    } else if (name === 'calc') {
      const bar = value.indexOf('|');
      const field = (bar < 0 ? value : value.slice(0, bar)).trim();
      if (bar > 0 && /^[\w-]+$/.test(field)) {
        calc[field] = value.slice(bar + 1).trim();
      } else {
        badCalc = true;
      }
    } else if (name) {
      flags[name] = value;
    }
  }
  return { command, words, flags, answers, ask, pick, calc, badCalc };
}

/**
 * Finds the character a command names, and checks the sender may see it.
 * Whispers the reason when it cannot go ahead.
 *
 * @param {object} msg Chat message.
 * @param {string} ref Character ID or name.
 * @param {boolean} [editing=false] The command changes the deck.
 * @returns {object|null} Roll20 character.
 */
function characterFor(msg, ref, editing = false) {
  const lang = getLang();
  const character = findCharacter(ref);
  if (!character) {
    whisperError(msg.playerid, t('errors.noCharacter', lang), t('errors.noCharacterHint', lang));
    return null;
  }
  const allowed = editing ? canEdit(msg.playerid, character) : controls(msg.playerid, character);
  if (!allowed) {
    whisperError(
      msg.playerid,
      t(editing ? 'errors.notAllowed' : 'errors.notYours', lang, {
        character: character.get('name'),
      })
    );
    return null;
  }
  return character;
}

/**
 * Handles `create`: makes decks for the named character or the selected
 * tokens, filled from the sheet.
 *
 * @param {object} msg Chat message.
 * @param {string[]} words Words after the sub-command.
 * @returns {void}
 */
function handleCreate(msg, words) {
  const lang = getLang();
  const characters = words.length > 0 ? [findCharacter(words.join(' '))] : selectedCharacters(msg);
  const made = [];
  for (const character of characters.filter(Boolean)) {
    if (!canEdit(msg.playerid, character)) {
      continue;
    }
    getDeck(character.id, true);
    scanSheet(character.id);
    drawDeck(character.id);
    made.push(character);
  }
  if (made.length === 0) {
    whisperError(msg.playerid, t('errors.noCharacter', lang), t('errors.noCharacterHint', lang));
    return;
  }
  for (const character of made) {
    showDeckMenu(msg, character);
  }
}

/**
 * Handles `add <character> ...`: the wizard's steps.
 *
 * @param {object} msg Chat message.
 * @param {object} character Roll20 character.
 * @param {string[]} words Words after the character.
 * @param {Record<string, string>} flags Flags.
 * @returns {void}
 */
function handleAdd(msg, character, words, flags) {
  const lang = getLang();
  const id = character.id;
  const [what, a, b] = words;
  const pack = packFor(id);
  let entry = null;
  if (!what) {
    showAddMenu(msg, character);
    return;
  }
  if (what === 'rows') {
    showRows(msg, character, a);
    return;
  }
  if (what === 'items') {
    showItems(msg, character);
    return;
  }
  if (what === 'checks') {
    showChecks(msg, character, a);
    return;
  }
  if (what === 'row') {
    entry = addRowEntry(id, a, b);
  } else if (what === 'check') {
    entry = addCheckEntry(id, a);
  } else if (what === 'resource' && pack.resources[a]) {
    const def = pack.resources[a];
    entry = addResourceEntry(id, {
      attr: a,
      label: def.label,
      min: def.min ?? 0,
      max: def.maxFromSheet ? null : (def.max ?? null),
    });
  } else if (what === 'item') {
    const item = listItems(id).find((i) => i.rowId === a);
    entry = item && addResourceEntry(id, { attr: item.attr, label: item.name, group: 'Items' });
  } else if (what === 'attr' && toText(flags.attr)) {
    entry = addResourceEntry(id, {
      attr: toText(flags.attr),
      label: toText(flags.label) || toText(flags.attr),
    });
  } else if (what === 'command' && toText(flags.cmd)) {
    entry = addCommandEntry(id, toText(flags.label) || toText(flags.cmd), toText(flags.cmd));
  }
  if (!entry) {
    whisperError(msg.playerid, t('errors.cannotAdd', lang));
    return;
  }
  drawDeck(id);
  whisper(
    msg.playerid,
    SCRIPT_NAME,
    t('messages.added', lang, { name: escapeForChat(entryLabel(id, entry)) })
  );
  if (what === 'row') {
    showRows(msg, character, a);
  } else if (what === 'check') {
    showChecks(msg, character, pack.checks[a]?.group || 'Checks');
  }
}

/**
 * Handles the commands that change one entry.
 *
 * @param {object} msg Chat message.
 * @param {string} sub Sub-command.
 * @param {object} character Roll20 character.
 * @param {string[]} words Words after the character.
 * @param {Record<string, string>} flags Flags.
 * @returns {void}
 */
function handleEntry(msg, sub, character, words, flags) {
  const lang = getLang();
  const id = character.id;
  const deck = getDeck(id);
  const entry = getEntry(id, words[0]);
  if (!deck || !entry) {
    whisperError(msg.playerid, t('errors.noEntry', lang), t('errors.noEntryHint', lang));
    return;
  }
  const arg = toText(words[1]);
  if (sub === 'entry') {
    showEntry(msg, character, entry);
    return;
  }
  if (sub === 'remove') {
    // The button's macros are kept while it can still be put back with Undo.
    for (const gone of removeEntry(id, entry)) {
      removeMacrosFor(gone.charId, gone.entry.id);
    }
    drawDeck(id);
    showDeckMenu(msg, character);
    return;
  }
  if (sub === 'ammo') {
    if (!arg) {
      showItems(msg, character, entry.id);
      return;
    }
    const item = listItems(id).find((i) => i.rowId === arg);
    if (arg === 'own' && ownQuantityAttr(id, entry)) {
      // The row counts itself down, as a bomb does.
      entry.ammoAttr = ownQuantityAttr(id, entry);
      entry.ammoLabel = entryLabel(id, entry);
    } else {
      entry.ammoAttr = item ? item.attr : '';
      entry.ammoLabel = item ? item.name : '';
    }
  } else if (sub === 'convert' || sub === 'revert') {
    if (!playerIsGM(msg.playerid) || entry.kind !== ENTRY_KIND.ROW) {
      whisperError(msg.playerid, t('errors.gmOnly', lang));
      return;
    }
    const done = sub === 'convert' ? convertRow(id, entry, arg) : revertRow(id, entry);
    if (!done) {
      whisperError(msg.playerid, t('errors.cannotConvert', lang));
      return;
    }
    whisper(
      msg.playerid,
      SCRIPT_NAME,
      t(sub === 'convert' ? 'messages.converted' : 'messages.reverted', lang, {
        name: escapeForChat(entryLabel(id, entry)),
      })
    );
  } else if (sub === 'mode' && (entry.kind === ENTRY_KIND.ROW || entry.kind === ENTRY_KIND.CHECK)) {
    entry.mode = arg === ENTRY_MODE.SHEET ? ENTRY_MODE.SHEET : ENTRY_MODE.CARD;
  } else if (sub === 'target' && entry.kind === ENTRY_KIND.ROW) {
    entry.target = arg === 'on';
  } else if (sub === 'likesection') {
    const changed = applyToSection(id, entry);
    whisper(msg.playerid, SCRIPT_NAME, t('messages.sectionSet', lang, { count: changed }));
  } else if (sub === 'rename') {
    entry.label = toText(flags.label);
  } else if (sub === 'group') {
    entry.group = toText(flags.label);
  } else if (sub === 'move') {
    // Moves past the next button of the same section, so the move always shows.
    const from = deck.entries.indexOf(entry);
    const step = arg === 'up' ? -1 : 1;
    let to = from + step;
    while (deck.entries[to] && deck.entries[to].group !== entry.group) {
      to += step;
    }
    if (deck.entries[to]) {
      deck.entries.splice(from, 1);
      deck.entries.splice(to, 0, entry);
    }
  }
  drawDeck(id);
  showEntry(msg, character, entry);
}

/**
 * Handles a chat message.
 *
 * @param {object} msg Chat message.
 * @returns {void}
 */
export function handleChat(msg) {
  if (msg.type !== 'api') {
    return;
  }
  const { command, words, flags, answers, ask, pick, calc, badCalc } = parseCommand(msg.content);
  if (command !== COMMAND) {
    return;
  }
  // Commands sent by other Mods have no player, so they run as the GM would.
  const fromMod = msg.playerid === API_PLAYER_ID;
  const lang = getLang();
  const isGm = fromMod || playerIsGM(msg.playerid);
  const sub = (words.shift() || 'menu').toLowerCase();

  switch (sub) {
    case 'menu':
      showMenu(msg);
      return;
    case 'help':
      showHelp(msg.playerid);
      return;
    case 'settings':
    case 'set': {
      if (!isGm) {
        whisperError(msg.playerid, t('errors.gmOnly', lang));
        return;
      }
      if (sub === 'set') {
        const [key, ...value] = words;
        const unknownPack =
          key === 'pack' && value.join(' ') !== 'auto' && !allPacks()[value.join(' ')];
        if (unknownPack || !setSetting(key, value.join(' '))) {
          whisperError(msg.playerid, t('errors.badSetting', lang));
          return;
        }
        if (key === 'language') {
          installHandouts();
        }
        Object.keys(getState().decks).forEach(drawDeck);
        Object.keys(getState().shared).forEach(drawShared);
      }
      showSettings(msg.playerid);
      return;
    }
    case 'create':
      handleCreate(msg, words);
      return;
    case 'rebuild': {
      const all = !words[0] || words[0].toLowerCase() === 'all';
      const ids = all ? Object.keys(getState().decks) : [findCharacter(words.join(' '))?.id];
      const drawn = ids.filter((id) => {
        const character = id && getObj('character', id);
        return character && controls(msg.playerid, character) && drawDeck(id);
      });
      whisper(msg.playerid, SCRIPT_NAME, t('messages.rebuilt', lang, { count: drawn.length }));
      return;
    }
    case 'pack': {
      if (!isGm) {
        whisperError(msg.playerid, t('errors.gmOnly', lang));
        return;
      }
      const [action, id] = words;
      if (action === 'export') {
        const handout = exportPack(id);
        if (handout) {
          whisper(
            msg.playerid,
            SCRIPT_NAME,
            t('messages.packExported', lang, { name: escapeForChat(handout.get('name')) })
          );
        } else {
          whisperError(msg.playerid, t('errors.noPack', lang));
        }
      } else if (action === 'load') {
        importPack(toText(id), (result) => {
          if (result.pack) {
            Object.keys(getState().decks).forEach(drawDeck);
            whisper(
              msg.playerid,
              SCRIPT_NAME,
              t('messages.packLoaded', lang, { name: escapeForChat(result.pack.name) })
            );
          } else {
            whisperError(
              msg.playerid,
              t('errors.badPack', lang, { problem: result.error }),
              t('errors.badPackHint', lang)
            );
          }
        });
      } else if (action === 'remove') {
        if (removePack(id)) {
          Object.keys(getState().decks).forEach(drawDeck);
        }
        showPacks(msg.playerid);
      } else {
        showPacks(msg.playerid);
      }
      return;
    }
    case 'shared':
      if (isGm) {
        handleShared(msg, words, flags);
      } else {
        whisperError(msg.playerid, t('errors.gmOnly', lang));
      }
      return;
    case 'templates':
    case 'template':
      if (isGm) {
        handleTemplates(msg, sub, { words, flags, ask, pick, calc, badCalc });
      } else {
        whisperError(msg.playerid, t('errors.gmOnly', lang));
      }
      return;
    case 'macros':
      if (isGm) {
        showMacros(msg.playerid);
      } else {
        whisperError(msg.playerid, t('errors.gmOnly', lang));
      }
      return;
    case 'macro': {
      if (words[0] === 'remove') {
        if (isGm && removeMacro(words[1])) {
          showMacros(msg.playerid);
        }
        return;
      }
      const character = characterFor(msg, words[0]);
      if (character) {
        createMacro(msg, character.id, words[1], words[2] === 'action' ? 'action' : 'macro');
      }
      return;
    }
    case 'use':
      useEntry(msg, words[0], words[1], toText(flags.v), answers, toText(flags.t));
      return;
    case 'adjust':
      adjustEntry(msg, words[0], words[1], words[2]);
      return;
    default:
      break;
  }

  // Everything else names a character first.
  const editing = !['deck', 'show'].includes(sub);
  // A character can be named with spaces: take the longest run of words that names one.
  let nameWords = 1;
  for (let n = words.length; n > 1; n -= 1) {
    if (findCharacter(words.slice(0, n).join(' '))) {
      nameWords = n;
      break;
    }
  }
  const character = characterFor(msg, words.splice(0, nameWords).join(' '), editing);
  if (!character) {
    return;
  }
  switch (sub) {
    case 'deck':
      showDeckMenu(msg, character);
      return;
    case 'show':
      showDeckInChat(msg, character);
      return;
    case 'scan': {
      getDeck(character.id, true);
      const added = scanSheet(character.id, toText(words[0]) || undefined);
      drawDeck(character.id);
      whisper(msg.playerid, SCRIPT_NAME, t('messages.scanned', lang, { count: added }));
      showDeckMenu(msg, character);
      return;
    }
    case 'add':
      getDeck(character.id, true);
      handleAdd(msg, character, words, flags);
      return;
    case 'delete':
      if (words[0] === 'yes') {
        removeMacrosFor(character.id);
        removeDeckHandout(character.id);
        dropDeck(character.id);
        whisper(
          msg.playerid,
          SCRIPT_NAME,
          t('messages.deleted', lang, { character: escapeForChat(character.get('name')) })
        );
      }
      return;
    case 'copy': {
      const to = findCharacter(toText(flags.to));
      if (!to || !canEdit(msg.playerid, to) || !getDeck(character.id)) {
        whisperError(
          msg.playerid,
          t('errors.noCharacter', lang),
          t('errors.noCharacterHint', lang)
        );
        return;
      }
      const result = copyDeck(character.id, to.id);
      drawDeck(to.id);
      whisper(
        msg.playerid,
        SCRIPT_NAME,
        t(result.missing.length ? 'messages.copiedSome' : 'messages.copied', lang, {
          count: result.copied,
          character: escapeForChat(to.get('name')),
          missing: escapeForChat(result.missing.join(', ')),
        })
      );
      showDeckMenu(msg, to);
      return;
    }
    case 'undo': {
      const entry = undoRemove(character.id);
      if (entry) {
        drawDeck(character.id);
      }
      showDeckMenu(msg, character);
      return;
    }
    case 'entry':
    case 'remove':
    case 'convert':
    case 'revert':
    case 'target':
    case 'likesection':
    case 'ammo':
    case 'mode':
    case 'rename':
    case 'group':
    case 'move':
      handleEntry(msg, sub, character, words, flags);
      return;
    default:
      whisperError(msg.playerid, t('errors.unknown', lang, { command: COMMAND }));
  }
}
