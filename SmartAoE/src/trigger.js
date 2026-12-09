import { baseDamageFormula } from './cards.js';
import { findTriggerToken } from './commands.js';
import { resetCardCounters, scriptName } from './constants.js';
import { deleteAoELinksAndControlToks } from './events.js';
import { calcRectangleOverlapArea, getCellCoords, rectanglesOverlap, sortPathsByDistanceToOrigin } from './geometry.js';
import { getCaller } from './help.js';
import { getAoELinks } from './links.js';
import { processTokenRolls, readCharacterValue, sortTokenRollsByLayer } from './parsing.js';
import { pt } from './points.js';
import { processMessagesMaster, sendErrorMessage } from './results.js';
import { playJukeboxTrack } from './utils.js';

/**
 * Handles `!smarttrigger [controlTokenID] [targetTokenID]`. Resolves the AoE linked to the selected (or given) token:
 * finds character tokens covered by it (respecting ignore attributes, affectsCaster and minTokArea), spawns FX,
 * plays the trigger sound, rolls damage and saves, and continues in processMessagesMaster. With a target ID only that
 * token is resolved. Instant AoEs are deleted afterwards.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleTriggerCommand = async function (msg) {
  let pageGridIncrement;
  let tok;
  let pageID;
  let controlTok = {}; //hoist to top so we can set from within a callback function
  let aoeLinks;

  const { whisperString } = getCaller(msg);

  const args = msg.content.split(/\s+/);
  let singleTarget = false;
  let targetID;
  let targetTok;

  if (args.length === 1) {
    //no ids passed - standard trigger that affects all toks in range
    tok = findTriggerToken(msg.selected);
  } else {
    tok = getObj('graphic', args[1]);
    if (args[2]) {
      //target id passed, this is a trigger for a single target (e.g. effect that happens on the targets turn rather than one a caster's turn)
      targetID = args[2];
      targetTok = getObj('graphic', targetID);
      if (!targetTok) {
        sendChat(scriptName, `${whisperString} Unable to find a target token with id = ${targetID}`, null, {
          noarchive: true,
        });
        return;
      }
      singleTarget = true;
    }
    //"!smarttrigger <controlTokenID>" with no target triggers everything in range (it used to crash)
  }

  if (!tok) {
    sendChat(
      scriptName,
      `${whisperString} Select an AoE control token (or its caster) to trigger, or pass its token id.`,
      null,
      {
        noarchive: true,
      },
    );
    return;
  }

  resetCardCounters();

  pageID = tok.get('pageid');
  const thePage = getObj('page', pageID);
  pageGridIncrement = thePage.get('snapping_increment');

  //find links associated with the aoeControlToken
  aoeLinks = getAoELinks(tok.get('id'));
  if (!aoeLinks) {
    sendChat(
      scriptName,
      `${whisperString} That token is not part of a SmartAoE. Select an AoE control token (or its caster).`,
      null,
      {
        noarchive: true,
      },
    );
    return;
  }

  let validToks = [];
  if (singleTarget) {
    validToks.push(getObj('graphic', targetID));
  } else {
    //get an array of all tokens representing characters on the page
    validToks = findObjs({
      _pageid: pageID,
      _type: 'graphic',
    });

    validToks = validToks.filter((t) => {
      return t.get('represents') !== '' && (t.get('layer') === 'objects' || t.get('layer') === 'gmlayer');
    });
  }

  //add some key location & size params to validToks for later evaluation
  validToks = validToks.map((t) => {
    return {
      tok: t,
      center: new pt(t.get('left'), t.get('top')),
      width: t.get('width'),
      height: t.get('height'),
      area: t.get('width') * t.get('height'),
      corners: getCellCoords(t.get('left'), t.get('top'), t.get('width'), t.get('height')),
      overlapArea: 0,
    };
  });

  let instant = false;
  let isOriginTok = false;
  if (aoeLinks.indices.length > 0) {
    const trackName = aoeLinks.links[0].triggerSound;
    if (trackName !== '') {
      playJukeboxTrack(trackName, whisperString);
    }
    //for each link associated with selected token (could be originTok or controlTok)
    for (let a = 0; a < aoeLinks.indices.length; a++) {
      //rolls and targets belong to this AoE only: each link posts its own card (they used to pile up across links)
      let tokenRolls = [];
      const damageRolls = [];
      //an AoE whose control token hasn't moved yet has no squares (or bounding box) to test against
      if (!aoeLinks.links[a].boundingBox || aoeLinks.links[a].boundingBox.length === 0) {
        sendChat(
          scriptName,
          `${whisperString} Move the AoE's control token to draw the area before triggering it.`,
          null,
          {
            noarchive: true,
          },
        );
        continue;
      }

      //first, filter for "ignore" attributes (legacy attribute objects, else the sheet item on Beacon sheets)
      let thisValidToks = [];
      for (const obj of validToks) {
        const represents = obj.tok.get('represents');
        const name = obj.tok.get('name');
        if (!represents || name === aoeLinks.links[a].controlTokName) continue;
        const ignoreAttr = aoeLinks.links[a].ignoreAttr;
        const ignoreVal = aoeLinks.links[a].ignoreVal.toString();
        const ignoreValue = ignoreAttr !== '' ? await readCharacterValue(represents, ignoreAttr) : undefined;
        if (!ignoreValue || ignoreValue.raw !== ignoreVal) thisValidToks.push(obj);
      }

      //Next, omit origin token and any tokens that don't have at least one corner in the AoE bounding box (or at least one corner of AoE bounding box is within the token bounding box)
      if (aoeLinks.links[a].affectsCaster) {
        thisValidToks = thisValidToks.filter((obj) => {
          return rectanglesOverlap(
            obj.corners[0],
            obj.corners[2],
            aoeLinks.links[a].boundingBox[0],
            aoeLinks.links[a].boundingBox[2],
          );
        });
      } else {
        thisValidToks = thisValidToks.filter((obj) => {
          return (
            obj.tok.get('_id') !== aoeLinks.links[a].originTokID &&
            rectanglesOverlap(
              obj.corners[0],
              obj.corners[2],
              aoeLinks.links[a].boundingBox[0],
              aoeLinks.links[a].boundingBox[2],
            )
          );
        });
      }

      //sort the linked paths by distance to originPt
      const tempOriginPt = aoeLinks.links[a].originPts[aoeLinks.links[a].originIndex];
      aoeLinks.links[a].pathIDs = sortPathsByDistanceToOrigin(aoeLinks.links[a].pathIDs, tempOriginPt);

      controlTok = getObj('graphic', aoeLinks.links[a].controlTokID);
      const tempControlPt = new pt(controlTok.get('left'), controlTok.get('top'));

      //beam is a special fx, only fired once
      if (aoeLinks.links[a].fxType.match(/beam/i) && aoeLinks.links[a].aoeType === 'line') {
        spawnFxBetweenPoints(tempOriginPt, tempControlPt, aoeLinks.links[a].fxType, pageID);
      } else if (singleTarget && aoeLinks.links[a].fxType !== '') {
        //if a singeTarget trigger, only spawn fx at target location
        spawnFx(targetTok.get('left'), targetTok.get('top'), aoeLinks.links[a].fxType, pageID);
      }

      //do stuff for every affected square of the linked AoE
      for (let p = 0; p < aoeLinks.links[a].pathIDs.length; p++) {
        const tempPath = getObj('path', aoeLinks.links[a].pathIDs[p]);
        if (tempPath) {
          if (tempPath.get('width') <= 70 * pageGridIncrement) {
            //possibly spawn FX
            if (aoeLinks.links[a].fxType !== '' && singleTarget === false) {
              spawnFx(tempPath.get('left'), tempPath.get('top'), aoeLinks.links[a].fxType, pageID);
            }
            //check for tokens within affected grid square, add area overlapping with AoE
            for (let t = 0; t < thisValidToks.length; t++) {
              const pathRect = getCellCoords(tempPath.get('left'), tempPath.get('top'), tempPath.get('width'));
              const overlapArea = calcRectangleOverlapArea(pathRect, thisValidToks[t].corners);
              thisValidToks[t].overlapArea += overlapArea;
            }
          }
        }
      }

      //define rolls for damage formulas 1 & 2. Each may be a roll or a plain number, independently
      //(previously formula 2 was dropped unless both formulas were rolls)
      const thisLink = aoeLinks.links[a];
      damageRolls.push({
        formula: thisLink.rollDamage1 ? thisLink.damageFormula1 : baseDamageFormula(thisLink.damageBase1),
      });
      if (thisLink.rollDamage2) {
        damageRolls.push({ formula: thisLink.damageFormula2 });
      } else if (Number.isFinite(thisLink.damageBase2) && thisLink.damageBase2 !== 0) {
        damageRolls.push({ formula: baseDamageFormula(thisLink.damageBase2) });
      }

      let foundIndex = -1;
      for (let t = 0; t < thisValidToks.length; t++) {
        if (thisValidToks[t].overlapArea >= aoeLinks.links[a].minTokArea * thisValidToks[t].area) {
          //only add unique tokenids to the array of "hit" tokens
          foundIndex = tokenRolls.findIndex((e) => e.id === thisValidToks[t].tok.get('_id'));
          if (foundIndex === -1) {
            const roll = await processTokenRolls(thisValidToks[t].tok, aoeLinks.links[a]);
            if (roll) tokenRolls.push(roll); //null when the token's character no longer exists
          }
        }
      }

      //sort tokenRolls by layer (descending -> "objects", "gmlayer") to put targets on gmlayer last in order
      //(in case hideNames is used, don't want a "skipped" token number spoiling anything)
      if (tokenRolls.length > 0) {
        tokenRolls = sortTokenRollsByLayer(tokenRolls);
      }

      Promise.all(
        damageRolls.map(
          (o) =>
            new Promise((resolve) => {
              sendChat('', `${o.formula}`, resolve);
            }),
        ),
      )
        .then(async (messages) => processMessagesMaster(messages, damageRolls, tokenRolls, aoeLinks.links[a]))
        .catch((err) => sendErrorMessage(err));

      //finally, check for instantaneous AoE and set flag for deletion
      if (aoeLinks.links[a].instant) {
        instant = true;
      }
      if (tok.get('id') === aoeLinks.links[a].originTokID) {
        isOriginTok = true;
      }
    } //end aoeLink loop
  }

  //if the AoE settings are set to instant, remove the AoE after triggering
  if (instant) {
    if (isOriginTok) {
      deleteAoELinksAndControlToks(tok);
    } else {
      tok.remove();
    }
  }
};
