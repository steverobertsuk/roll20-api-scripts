// ————— UTILITIES —————

import { scriptName } from './constants.js';

/**
 * Checks whether a value is a finite number (excludes NaN, Infinity and numeric strings).
 *
 * @param {*} value - Value to test.
 * @returns {boolean} True if value is a finite number.
 */
export const isNumber = function isNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
};

//Jukebox function taken from Kurt J.'s Scriptcards script'
/**
 * Starts playing the jukebox track with the given title. Whispers an error to chat if no such track exists.
 * Adapted from Kurt J.'s ScriptCards script.
 *
 * @param {string} trackname - Title of the Roll20 jukebox track.
 * @param {string} whisperString - Whisper prefix (e.g. '/w gm') used for the error message.
 */
export const playJukeboxTrack = function (trackname, whisperString) {
  const track = findObjs({ type: 'jukeboxtrack', title: trackname })[0];
  if (track) {
    track.set('softstop', false);
    track.set('playing', true);
  } else {
    sendChat(scriptName, `${whisperString} Error: Jukebox track ${trackname} not found in game`);
  }
};

/**
 * Adds a custom entry to, or removes a SmartAoE entry from, the Campaign turn order and writes it back to Campaign().
 * Added turns are inserted directly after the current turn and, when linked, tagged with a smartaoeid so they can
 * be removed when the control token is deleted.
 *
 * @param {string} operation - 'add' or 'remove'; anything else is a no-op.
 * @param {string} turnName - Custom name shown in the turn tracker (add only).
 * @param {number|string} turnValue - Initial turn value 'pr' (add only).
 * @param {string} turnFormula - Turn tracker formula applied each round (add only).
 * @param {string} controlTokID - Control token id stored as smartaoeid (add) or used to find the turn to remove
 *   (remove).
 * @param {string} pageID - Page id stored on the turn entry (add only).
 * @param {boolean} [linkToToken=true] - Whether to tag the added turn with smartaoeid so it is removed with the
 *   control token.
 */
export const modifyTurnTracker = function (
  operation,
  turnName,
  turnValue,
  turnFormula,
  controlTokID,
  pageID,
  linkToToken = true,
) {
  let turnOrder;
  if (Campaign().get('turnorder') !== '') {
    turnOrder = JSON.parse(Campaign().get('turnorder'));
  } else {
    turnOrder = [];
  }

  switch (operation) {
    case 'add':
      //Add custom turn immediately after the current turn.
      //      NOTE: we add an additional parameter "smartaoeid". This is to allow removal of the turn when the controlTok is deleted
      //      We could have used the normal "id" parameter, but the turn tracker won't allow us to override the name if we do so. Defaulting to the name of the controlTok rather than the AoE effect name
      let newTurn;
      if (linkToToken) {
        newTurn = {
          id: '-1',
          pr: turnValue,
          custom: turnName,
          _pageid: pageID,
          formula: turnFormula,
          smartaoeid: controlTokID,
        };
      } else {
        newTurn = { id: '-1', pr: turnValue, custom: turnName, _pageid: pageID, formula: turnFormula };
      }
      turnOrder.splice(1, 0, newTurn);
      Campaign().set('turnorder', JSON.stringify(turnOrder));
      break;
    case 'remove':
      const turnIndex = turnOrder.findIndex((t) => t.smartaoeid === controlTokID);
      if (turnIndex > -1) {
        turnOrder.splice(turnIndex, 1);
        Campaign().set('turnorder', JSON.stringify(turnOrder));
      }
      break;
    default:
      break;
  }
};
