// ————— AOE LINKS (STATE) —————

import { schemaVersion, scriptName } from './constants.js';
import { rememberZeroHPMarkers } from './damage.js';
import { calcRectangleOverlapArea, getCellCoords } from './geometry.js';

/**
 * Expands a hex colour (#rgb, #rgba, #rrggbb or #rrggbbaa) to the full 8-digit #rrggbbaa form.
 *
 * @param {string} htmlstring - Hex colour string, with or without '#'.
 * @param {string} [defaultAlpha='ff'] - Alpha to append when the input has none.
 * @returns {string} Colour in '#rrggbbaa' form (other lengths are returned unchanged with '#').
 */
export const toFullColor = function (htmlstring, defaultAlpha = 'ff') {
  let s = htmlstring.toLowerCase().replaceAll(/[^0-9a-f]/g, ''); //strip every non-hex character (was the first only)
  switch (s.length) {
    case 3:
      s = `${s[0]}${s[0]}${s[1]}${s[1]}${s[2]}${s[2]}${defaultAlpha}`;
      break;
    case 4:
      s = `${s[0]}${s[0]}${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
      break;
    case 6:
      s = `${s}${defaultAlpha}`;
      break;
  }
  return `#${s}`;
};

/**
 * Empties SmartAoE's state: every AoE in the campaign is unlinked (paths and control tokens are left on the board).
 * Used on first install, when the stored schema is unknown, and by !smartclearcache.
 */
export const resetLinks = function () {
  state[scriptName] = {
    version: schemaVersion,
    links: [],
  };
};

/**
 * Writes recalculated path ids, origin index and bounding box back to an existing AoE link in state.
 *
 * @param {number} linkIndex - Index of the link in state[scriptName].links.
 * @param {string[]} pathIDs - Ids of the AoE's current Roll20 paths (copied).
 * @param {number} originIndex - Index into the link's originPts of the active origin.
 * @param {pt[]} boundingBox - Corner points [UL, UR, LR, LL] of the affected grid area.
 */
export const updateAoELink = function (linkIndex, pathIDs, originIndex, boundingBox) {
  //clear old paths from memory

  state[scriptName].links[linkIndex].pathIDs = pathIDs.map((x) => x);
  state[scriptName].links[linkIndex].originIndex = originIndex;
  state[scriptName].links[linkIndex].boundingBox = boundingBox;
};

/**
 * Creates a new AoE link record from all of the parsed !smartaoe options and saves it to state[scriptName].links.
 * Also records the zero-HP markers via rememberZeroHPMarkers.
 * Each parameter is copied to the link property of the same name; only those whose meaning is not obvious are listed.
 *
 * @param {string} controlTokName - Name of the control token.
 * @param {string} controlTokID - Id of the control token that moves the AoE.
 * @param {string} aoeType - AoE shape (e.g. 'square', 'circle', 'PFcircle', 'line', 'cone', '5econe', 'PFcone').
 * @param {pt} originPt - Starting origin point, stored as originPts[0].
 * @param {string} originTokID - Id of the caster/origin token.
 * @param {string} pathID - Id of the AoE's first drawn path (the link keeps a list of path ids).
 * @param {string} pageID - Page the AoE is on.
 * @param {object} cardParameters - Chat card style settings for the results card.
 * @param {...*} rest - The remaining options (save, damage, resistance, condition, sound, whisper, layer and caster
 *   settings) stored unchanged.
 * @returns {object} The new link object.
 */
export const makeAoELink = function (
  controlTokName,
  controlTokID,
  aoeType,
  coneWidth,
  aoeFloat,
  instant,
  forceIntersection,
  aoeColor,
  aoeOutlineColor,
  gridColor,
  radius,
  wallWidth,
  originType,
  originPt,
  minGridArea,
  minTokArea,
  originTokID,
  pathID,
  pageID,
  fxType,
  saveFormula,
  saveName,
  ignoreAttr,
  ignoreVal,
  DC,
  noSave,
  damageBar,
  autoApply,
  damageFormula1,
  damageFormula2,
  damageBase1,
  damageBase2,
  damageType1,
  damageType2,
  rollDamage1,
  rollDamage2,
  damageSaveRule,
  resistanceRule,
  vulnerableRule,
  immunityRule,
  resistAttrs,
  vulnerableAttrs,
  immunityAttrs,
  conditionPass,
  conditionFail,
  zeroHPmarker,
  removeAtZero,
  hideNames,
  spawnSound,
  moveSound,
  triggerSound,
  deleteSound,
  cardParameters,
  whisperString,
  whisperAll,
  whisperResults,
  outlineOnly,
  aoeLayer,
  casterCondition,
  casterConditionOnFail,
  affectsCaster,
  blockedBy,
) {
  const link = {
    //tokName: state[scriptName].links.length.toString(),
    controlTokName: controlTokName,
    aoeType: aoeType,
    coneWidth: coneWidth,
    aoeFloat: aoeFloat,
    instant: instant,
    forceIntersection: forceIntersection,
    aoeColor: aoeColor,
    aoeOutlineColor: aoeOutlineColor,
    gridColor: gridColor,
    radius: radius,
    wallWidth: wallWidth,
    fxType: fxType,
    minGridArea: minGridArea,
    minTokArea: minTokArea,
    pageID: pageID,
    originTokID: originTokID,
    controlTokID: controlTokID,
    boundingBox: [], //will be array of pts [UL, UR, LR, LL], defined by the min/max x/y of the affected grid squares
    originType: originType,
    originPts: [originPt],
    originIndex: 0,
    pathIDs: [pathID],
    saveFormula: saveFormula,
    saveName: saveName,
    ignoreAttr: ignoreAttr,
    ignoreVal: ignoreVal,
    DC: DC,
    noSave: noSave,
    damageBar: damageBar,
    autoApply: autoApply,
    damageFormula1: damageFormula1,
    damageFormula2: damageFormula2,
    damageBase1: damageBase1,
    damageBase2: damageBase2,
    damageType1: damageType1,
    damageType2: damageType2,
    rollDamage1: rollDamage1,
    rollDamage2: rollDamage2,
    damageSaveRule: damageSaveRule,
    resistanceRule: resistanceRule,
    vulnerableRule: vulnerableRule,
    immunityRule: immunityRule,
    resistAttrs: resistAttrs,
    vulnerableAttrs: vulnerableAttrs,
    immunityAttrs: immunityAttrs,
    conditionPass: conditionPass,
    conditionFail: conditionFail,
    zeroHPmarker: zeroHPmarker,
    removeAtZero: removeAtZero,
    hideNames: hideNames,
    spawnSound: spawnSound,
    moveSound: moveSound,
    triggerSound: triggerSound,
    deleteSound: deleteSound,
    cardParameters: cardParameters,
    whisperString: whisperString,
    whisperAll: whisperAll,
    whisperResults: whisperResults,
    outlineOnly: outlineOnly,
    aoeLayer: aoeLayer,
    casterCondition: casterCondition,
    casterConditionOnFail: casterConditionOnFail,
    affectsCaster: affectsCaster,
    blockedBy: blockedBy,
  };

  state[scriptName].links.push(link);
  rememberZeroHPMarkers(zeroHPmarker);
  return link;
};

//Return object containing arrays of {[linkObj], [indices]} from state object, given tokenID or pathID based on searchType. Returns undefined if none found.
//normally an AoEControlToken id is passed, but a potential target token_id can also be passed (fromTarget=true) to find all AoE's that overlap the target's square
/**
 * Finds AoE links in state. Normally matches links whose control or origin token is the given id. With fromTarget,
 * treats the id as a target token and returns the links on its page whose grid squares cover at least minTokArea of
 * the token.
 * Grid-square paths that no longer exist are skipped.
 *
 * @param {string} ID - Control/origin token id, or a target token id when fromTarget is true.
 * @param {boolean} [fromTarget=false] - Search by area overlap with the target token instead of by id.
 * @returns {{links:object[], indices:number[]}|undefined} Matching links and their indices in state, or undefined
 *   if none are found.
 */
export const getAoELinks = function (ID, fromTarget = false) {
  const linkObjs = [];
  const indices = [];

  if (fromTarget) {
    const tok = getObj('graphic', ID);
    if (!tok) {
      return undefined;
    }
    const tokX = tok.get('left');
    const tokY = tok.get('top');
    const tokWidth = tok.get('width');
    const tokHeight = tok.get('height');
    const tokArea = tokWidth * tokHeight;
    const tokCorners = getCellCoords(tokX, tokY, tokWidth, tokHeight);
    const pageID = tok.get('_pageid');
    const page = getObj('page', pageID);
    if (!page) {
      return undefined;
    }
    const pageGridIncrement = page.get('snapping_increment');

    state[scriptName].links.forEach((link, index) => {
      if (link.pageID === pageID) {
        let totalOverlapArea = 0;
        (link.pathIDs || []).forEach((pid) => {
          const path = getObj('path', pid);

          //skip paths that no longer exist (deleted by hand, page copied, etc.). A stale AoE used to
          //throw "Cannot read properties of undefined (reading 'get')" and break every Trigger-Target
          //only check grid squares, not the outer AoE boundary path
          if (path && path.get('width') * path.get('height') <= 4900 * pageGridIncrement) {
            const gridSq = getCellCoords(path.get('left'), path.get('top'), path.get('width'), path.get('height'));
            const overlapArea = calcRectangleOverlapArea(gridSq, tokCorners);
            totalOverlapArea += overlapArea;
          }
        });
        if (totalOverlapArea >= link.minTokArea * tokArea) {
          linkObjs.push(link);
          indices.push(index);
        }
      }
    });
  } else {
    state[scriptName].links.forEach((link, index) => {
      if (link.controlTokID === ID || link.originTokID === ID) {
        linkObjs.push(link);
        indices.push(index);
      }
    });
  }

  if (linkObjs.length > 0) {
    const retVal = {
      links: linkObjs,
      indices: indices,
    };
    return retVal;
  } else {
    return undefined;
  }
};
