// ————— CHAT COMMANDS —————
//Finds the token to trigger from the chat selection. In Jumpgate the AoE squares can sit on top of the
//control token, so clicking it may select one of the squares instead: map a selected AoE square back to
//its link's control token. Returns undefined when nothing usable is selected.

import { scriptName } from './constants.js';
import { addStatusMarkers, applyDamage } from './damage.js';
import { deleteAoELinksAndControlToks } from './events.js';
import { getCaller } from './help.js';
import { getAoELinks, resetLinks } from './links.js';
import { updateMapWithAoE } from './map.js';
import { splitBeforeFlag } from './utils.js';

/**
 * Picks the token to trigger from the chat selection. If an AoE grid square (path) is selected instead, as can
 * happen in Jumpgate where squares sit over the control token, it maps the path back to its link's control token.
 *
 * @param {object[]} selected - msg.selected entries ({_type, _id}).
 * @returns {object|undefined} Roll20 graphic to trigger, or undefined if nothing usable is selected.
 */
export const findTriggerToken = function (selected) {
  if (!selected || selected.length === 0) {
    return undefined;
  }
  for (let i = 0; i < selected.length; i++) {
    const sel = selected[i];
    if (sel._type === 'graphic') {
      const g = getObj('graphic', sel._id);
      if (g) {
        return g;
      }
    } else if (sel._type === 'path') {
      const link = state[scriptName].links.find((l) => (l.pathIDs || []).includes(sel._id));
      if (link) {
        const ctl = getObj('graphic', link.controlTokID);
        if (ctl) {
          return ctl;
        }
      }
    }
  }
  return undefined;
};

/**
 * Handles `!smartclearcache`. Resets SmartAoE's state, unlinking every AoE in the campaign (existing paths and
 * control tokens are left on the board), and whispers a confirmation to the caller.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleClearCacheCommand = async function (msg) {
  const { whisperString } = getCaller(msg);
  resetLinks();
  sendChat(
    scriptName,
    `${whisperString} The SmartAoE cache has been cleared and all AoEs have been unlinked!<br>Any active AoEs in the campaign will have to be deleted manually.`,
    null,
    {
      noarchive: true,
    },
  );
};

/**
 * Handles `!smartremove [tokenID]`. Deletes the AoE links, paths and control tokens for the given token, or the
 * first selected token if no ID is passed; whispers an error if neither is available.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleRemoveCommand = async function (msg) {
  let tok;

  const { whisperString } = getCaller(msg);
  let tokID;

  const args = msg.content.split(/\s+/);

  if (args.length > 1) {
    tokID = args[1];
  } else if (msg.selected) {
    tokID = msg.selected[0]._id;
  } else {
    sendChat(
      scriptName,
      `${whisperString} You must have a token selected or pass a valid token_id in order to proceed`,
      null,
      {
        noarchive: true,
      },
    );
    return;
  }

  tok = getObj('graphic', tokID);
  if (!tok) {
    sendChat(scriptName, `${whisperString} Unable to find a token with id = ${tokID}`, null, { noarchive: true });
    return;
  }
  deleteAoELinksAndControlToks(tok);
};

/**
 * Handles `!smartquery [targetTokenID]`. Finds every AoE that covers the target token (or the first selected
 * token) and sends `!smarttrigger controlTokenID targetTokenID` for each one, so the target alone is resolved.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleQueryCommand = async function (msg) {
  const { whisperString } = getCaller(msg);
  let targetTok;
  let targetTokID;

  const args = msg.content.split(/\s+/);

  if (args.length > 1) {
    targetTokID = args[1];
  } else if (msg.selected && msg.selected.length > 0) {
    targetTokID = msg.selected[0]._id;
  } else {
    sendChat(
      scriptName,
      `${whisperString} You must have a token selected or pass a valid token_id in order to proceed`,
      null,
      {
        noarchive: true,
      },
    );
    return;
  }
  targetTok = getObj('graphic', targetTokID);

  if (targetTok) {
    const aoeLinks = getAoELinks(targetTokID, true);

    if (aoeLinks) {
      aoeLinks.links.forEach((link) => {
        sendChat('', `!smarttrigger ${link.controlTokID} ${targetTok.get('_id')}`);
      });
    }
  } else {
    sendChat(scriptName, `${whisperString} Unable to find a token with id = ${targetTokID}`, null, {
      noarchive: true,
    });
  }
};

/**
 * Handles the chat-card button command `!smartapply
 * --args|tokenID|"name"|bars|damage|marker|zeroHPmarker|removeAtZero|gmWhisper|whisperString`.
 * Restores %apostrophe%/%backtick% escapes and %% as ::, applies the damage via applyDamage, adds the condition
 * marker, and reports the result in chat (GM whisper if gmWhisper is true). "n/a" means no marker; damage is
 * "/"-separated.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleApplyCommand = async function (msg) {
  //Before parsing, Un-replace any temporary special character replacements made when the button event text was created
  let args = splitBeforeFlag(msg.content.replaceAll('%apostrophe%', "'").replaceAll('%backtick%', '`'), '--args');
  if (args.length > 1) {
    args = args[1].split(/\|/);
  }
  log(args);
  let damageMsg = '';

  const tokenID = args[1];
  const name = args[2];
  const bar = args[3].split(',').map((b) => b.trim());
  const damageArr = args[4].split('/').map((e) => Number.parseInt(e));
  const marker = args[5].replaceAll(/%%/g, '::').replace('n/a', '') || ''; //not all commands will include status marker(s)
  const zeroHPmarker = args[6].replaceAll(/%%/g, '::').replace('n/a', '') || ''; //not all commands will include seroHPmarker(s)
  const removeAtZero = args[7].includes('true') ? true : false;
  const gmWhisper = args[8].includes('true') ? true : false;
  const whisperString = args[9];

  const token = getObj('graphic', tokenID);
  if (token) {
    damageMsg = applyDamage(tokenID, name, bar, damageArr, zeroHPmarker, removeAtZero);

    if (gmWhisper) {
      sendChat(scriptName, `/w gm ${damageMsg}`);
    } else {
      sendChat(scriptName, `${whisperString} ${damageMsg}`);
    }

    if (marker) {
      addStatusMarkers(tokenID, marker);
    }
  } else {
    sendChat(
      scriptName,
      `${whisperString} TokenID ${tokenID} does not seem to exist. Perhaps it was deleted or the id is incorrect.`,
      null,
      {
        noarchive: true,
      },
    );
  }
};

/**
 * Handles `!smartpinggm tokenID` and `!smartpingall tokenID`. Pings the token's location and moves the view there,
 * for all players (pingall) or only the caller (pinggm).
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handlePingCommand = async function (msg) {
  const { whisperString } = getCaller(msg);

  const args = msg.content.split(/\s+/);
  //the chat card buttons pass the token id; typed by hand, the selected token is pinged
  const tokenID = args[1] || (msg.selected && msg.selected[0] ? msg.selected[0]._id : undefined);
  if (tokenID === undefined) {
    sendChat(scriptName, `${whisperString} Select a token, or give its token id, to ping it.`, null, {
      noarchive: true,
    });
    return;
  }

  const token = getObj('graphic', tokenID);
  if (token) {
    const page = getObj('page', token.get('_pageid'));
    if (msg.content.includes('smartpingall')) {
      sendPing(token.get('left'), token.get('top'), page.get('_id'), msg.playerid, true);
    } else {
      sendPing(token.get('left'), token.get('top'), page.get('_id'), msg.playerid, true, msg.playerid);
    }
  } else {
    sendChat(
      scriptName,
      `${whisperString} TokenID ${tokenID} does not exist. Perhaps it was deleted or the id is incorrect.`,
      null,
      {
        noarchive: true,
      },
    );
  }
};

/**
 * Handles `!smartrotateorigin cw|ccw` with a token selected. Moves each linked non-floating AoE (or wall) to the
 * next or previous candidate origin point and redraws it. "ccw" rotates counter-clockwise; anything else rotates
 * clockwise.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleRotateOriginCommand = async function (msg) {
  let newIndex;
  let aoeLinks;

  const { whisperString } = getCaller(msg);

  const cmd = msg.content.split(/\s+/);

  if (cmd.length > 1) {
    let tok;
    let direction; // either +1 or -1

    tok = msg.selected && msg.selected[0] ? getObj('graphic', msg.selected[0]._id) : undefined;

    if (!tok) {
      sendChat(scriptName, `${whisperString} You must select a token to proceed`);
      return;
    }

    if (cmd[1].match(/ccw/i)) {
      //rotate originPt counter-clockwise
      direction = -1;
    } else {
      //default: rotate originPt clockwise
      direction = 1;
    }

    aoeLinks = getAoELinks(tok.get('id'));

    if (aoeLinks && aoeLinks.indices.length > 0) {
      //for each link associated with selected token (could be originTok or controlTok)
      for (let a = 0; a < aoeLinks.indices.length; a++) {
        if (aoeLinks.links[a].aoeFloat === false || aoeLinks.links[a].aoeType.match(/wall/i)) {
          //if floating AoE, rotating the origin point has no meaning (unless it is a wall, lol)

          //find new index (recycle through array of potential originPts)
          if (aoeLinks.links[a].originIndex + direction < 0) {
            newIndex = aoeLinks.links[a].originPts.length - 1;
          } else if (aoeLinks.links[a].originIndex + direction > aoeLinks.links[a].originPts.length - 1) {
            newIndex = 0;
          } else {
            newIndex = aoeLinks.links[a].originIndex + direction;
          }
          aoeLinks.links[a].originIndex = newIndex;

          //Update the State object with new origin index
          const oTok = getObj('graphic', aoeLinks.links[a].originTokID);
          if (!oTok) continue; //the caster token was deleted
          const oX = oTok.get('left');
          const oY = oTok.get('top');
          const offsetX = aoeLinks.links[a].originPts[aoeLinks.links[a].originIndex].x - oX;
          const offsetY = aoeLinks.links[a].originPts[aoeLinks.links[a].originIndex].y - oY;
          //Re-draw this AoE only (it used to redraw every linked AoE with this one's offsets)
          const thisLink = { links: [aoeLinks.links[a]], indices: [aoeLinks.indices[a]] };
          updateMapWithAoE(thisLink, false, offsetX, offsetY);
        }
      }
    }
  }
};
