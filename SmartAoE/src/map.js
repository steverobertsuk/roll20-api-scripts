// ————— MAP UPDATES —————

import {
  distBetweenPts,
  getAngle2ControlToken,
  getClosestGridPt,
  getNearestOriginPt,
  getPossibleOriginPts,
} from './geometry.js';
import { updateAoELink } from './links.js';
import { notifyObservers } from './observers.js';
import {
  build5eCone,
  buildCirclePath,
  buildSquarePath,
  buildWallPath,
  createPath,
  deleteLinkedPaths,
  getWallParams,
} from './paths.js';
import { pt } from './points.js';
import { filterLocationsByWalls, getIndexFromPtArray, getPathLocations } from './walls.js';

/**
 * Redraws every AoE in the given link set: deletes the old grid-square and outline paths, recalculates the origin
 * point (optionally re-picking the nearest corner/face), creates new Roll20 paths for the affected cells and the true
 * outline, then saves the new path IDs, origin index and bounding box to state via updateAoELink.
 *
 * @param {{links: object[], indices: number[]}} aoeLinks - Links (and their state indices) returned by getAoELinks.
 * @param {boolean} [recalcNearest=true] - Re-compute candidate origin points and pick the nearest; false reuses the
 *   stored originIndex.
 * @param {number} [offsetX=0] - X offset (px) of the origin from the origin token centre; overwritten when the
 *   nearest origin is recalculated.
 * @param {number} [offsetY=0] - Y offset (px) of the origin from the origin token centre; overwritten when the
 *   nearest origin is recalculated.
 * @returns {Promise<void>} Resolves once all paths have been created and state updated.
 */
export async function updateMapWithAoE(aoeLinks, recalcNearest = true, offsetX = 0, offsetY = 0) {
  let pageScaleNumber, originIndex, pathstring, path;
  let pathLocations;
  let newPaths = [];
  let pageGridIncrement;
  let rad;

  //delete the linked paths and clear the pathIDs array from the state object

  //do for each matching link in state object
  for (let a = 0; a < aoeLinks.indices.length; a++) {
    newPaths = [];

    //generate new paths based on aoeType and current posiitons or originTok and controlTok
    const oTok = getObj('graphic', aoeLinks.links[a].originTokID);
    const oHeight = oTok.get('height');
    const oWidth = oTok.get('width');

    const cTok = getObj('graphic', aoeLinks.links[a].controlTokID);

    let originPtPx = new pt(oTok.get('left'), oTok.get('top')); //the origin coords of the effect (in pixels) - this may be different than the origin token center
    const controlPtPx = new pt(cTok.get('left'), cTok.get('top')); //the coords of the control pt of the effect (in pixels) - this may be different than the control token center

    const pageID = aoeLinks.links[a].pageID;
    const page = getObj('page', pageID);

    //physically delete existing paths
    deleteLinkedPaths(aoeLinks.links[a].pathIDs);

    if (
      aoeLinks.links[a].aoeFloat === true &&
      (aoeLinks.links[a].aoeType === 'square' ||
        aoeLinks.links[a].aoeType === 'circle' ||
        aoeLinks.links[a].aoeType === 'PFcircle')
    ) {
      originPtPx.x = controlPtPx.x;
      originPtPx.y = controlPtPx.y;
    }

    if (page && recalcNearest) {
      let oX, oY;
      pageGridIncrement = page.get('snapping_increment');
      pageScaleNumber = page.get('scale_number');

      //possibly shift origin pt
      if (
        aoeLinks.links[a].originType.match(/nearest/i) &&
        (aoeLinks.links[a].aoeType.match(/cone/i) ||
          (aoeLinks.links[a].aoeType.match(/wall/i) && aoeLinks.links[a].forceIntersection === false))
      ) {
        const possibleOrigins = getPossibleOriginPts(
          originPtPx,
          oHeight,
          oWidth,
          pageGridIncrement,
          aoeLinks.links[a].originType.match(/face/i),
        );
        aoeLinks.links[a].originPts = possibleOrigins.map((x) => x);

        oX = originPtPx.x;
        oY = originPtPx.y;
        originPtPx = getNearestOriginPt(
          controlPtPx,
          originPtPx.x - oWidth / 2,
          originPtPx.y - oHeight / 2,
          originPtPx.x + oWidth / 2,
          originPtPx.y + oHeight / 2,
          possibleOrigins,
        );
        aoeLinks.links[a].originIndex = getIndexFromPtArray(possibleOrigins, originPtPx);

        offsetX = originPtPx.x - oX;
        offsetY = originPtPx.y - oY;
      } else {
        aoeLinks.links[a].originPts = [originPtPx];
        aoeLinks.links[a].originIndex = 0;
      }
    } else if (page) {
      pageGridIncrement = page.get('snapping_increment');
      pageScaleNumber = page.get('scale_number');
      //use the originPt found in state object link
      originIndex = aoeLinks.links[a].originIndex;
      originPtPx = aoeLinks.links[a].originPts[originIndex];
    }

    //walls are handled a bit differently. We're going to pre-calculate some parameters, which get used twice: once for grid area paths and once for aoe outline path
    let wallParams;
    if (aoeLinks.links[a].aoeType === 'wall') {
      wallParams = getWallParams(originPtPx, controlPtPx, aoeLinks.links[a].radius, aoeLinks.links[a].wallWidth);
    }

    if (aoeLinks.links[a].outlineOnly === false) {
      //This function returns the coords of the grid area paths (the individual squares)
      pathLocations = getPathLocations(
        aoeLinks.links[a],
        oTok,
        originPtPx,
        controlPtPx,
        offsetX,
        offsetY,
        pageGridIncrement,
        pageScaleNumber,
        wallParams,
      );

      //cut the AoE off at walls and closed doors (--blockedBy|walls)
      if (aoeLinks.links[a].blockedBy === 'line' || aoeLinks.links[a].blockedBy === 'spread') {
        pathLocations = filterLocationsByWalls(
          pathLocations,
          aoeLinks.links[a].blockedBy,
          originPtPx,
          new pt(oTok.get('left'), oTok.get('top')),
          pageID,
          pageGridIncrement,
        );
      }

      //define the bounding box of affected grid squares
      const ptUL = new pt(
        Math.min(...pathLocations.xVals) - 35 * pageGridIncrement,
        Math.min(...pathLocations.yVals) - 35 * pageGridIncrement,
      );
      const ptUR = new pt(
        Math.max(...pathLocations.xVals) + 35 * pageGridIncrement,
        Math.min(...pathLocations.yVals) - 35 * pageGridIncrement,
      );
      const ptLR = new pt(
        Math.max(...pathLocations.xVals) + 35 * pageGridIncrement,
        Math.max(...pathLocations.yVals) + 35 * pageGridIncrement,
      );
      const ptLL = new pt(
        Math.min(...pathLocations.xVals) - 35 * pageGridIncrement,
        Math.max(...pathLocations.yVals) + 35 * pageGridIncrement,
      );
      aoeLinks.links[a].boundingBox = [ptUL, ptUR, ptLR, ptLL];

      let path;
      let pathstring;

      for (let p = 0; p < pathLocations.xVals.length; p++) {
        pathstring = buildSquarePath(35 * pageGridIncrement);
        path = await new Promise(function (resolve) {
          const thePath = createPath(
            pathstring,
            pageID,
            aoeLinks.links[a].aoeLayer,
            aoeLinks.links[a].aoeColor,
            aoeLinks.links[a].gridColor,
            2,
            70 * pageGridIncrement,
            70 * pageGridIncrement,
            pathLocations.xVals[p],
            pathLocations.yVals[p],
          );
          resolve(thePath);
        });
        newPaths.push(path.get('_id'));
      }
    }

    //create a path with the true outline of the AoE
    if (aoeLinks.links[a].aoeType === '5econe') {
      //
      const coneDirection = getAngle2ControlToken(originPtPx, controlPtPx);
      if (aoeLinks.links[a].radius === 'variable') {
        rad = distBetweenPts(originPtPx, controlPtPx);
      } else {
        rad = aoeLinks.links[a].radius;
      }
      const coneWidth = 53.14; //hardcode
      const z = rad / (2 * Math.sin(Math.atan(0.5))) - rad;

      pathstring = build5eCone(rad, z, coneWidth, coneDirection);
      path = await new Promise(function (resolve) {
        const thePath = createPath(
          pathstring,
          pageID,
          aoeLinks.links[a].aoeLayer,
          'transparent',
          aoeLinks.links[a].aoeOutlineColor,
          3,
          rad * 2,
          rad * 2,
          originPtPx.x - z,
          originPtPx.y - z,
        );
        resolve(thePath);
      });
      newPaths.push(path.get('_id'));
    } else if (aoeLinks.links[a].aoeType === 'cone' || aoeLinks.links[a].aoeType === 'PFcone') {
      //
      const coneDirection = getAngle2ControlToken(originPtPx, controlPtPx);
      if (aoeLinks.links[a].radius === 'variable') {
        rad = distBetweenPts(originPtPx, controlPtPx);
      } else {
        rad = aoeLinks.links[a].radius;
      }
      pathstring = buildCirclePath(rad, aoeLinks.links[a].coneWidth, coneDirection);
      path = await new Promise(function (resolve) {
        const thePath = createPath(
          pathstring,
          pageID,
          aoeLinks.links[a].aoeLayer,
          'transparent',
          aoeLinks.links[a].aoeOutlineColor,
          3,
          rad * 2,
          rad * 2,
          originPtPx.x,
          originPtPx.y,
        );
        resolve(thePath);
      });
      newPaths.push(path.get('_id'));
    } else if (aoeLinks.links[a].aoeType === 'square') {
      //
      rad = aoeLinks.links[a].radius;
      if (aoeLinks.links[a].radius === 'variable' && !aoeLinks.links[a].aoeFloat) {
        rad = Math.max(Math.abs(originPtPx.x - controlPtPx.x), Math.abs(originPtPx.y - controlPtPx.y));
      }

      pathstring = buildSquarePath(rad);
      path = await new Promise(function (resolve) {
        const thePath = createPath(
          pathstring,
          pageID,
          aoeLinks.links[a].aoeLayer,
          'transparent',
          aoeLinks.links[a].aoeOutlineColor,
          3,
          rad * 2,
          rad * 2,
          originPtPx.x,
          originPtPx.y,
        );
        resolve(thePath);
      });
      newPaths.push(path.get('_id'));
    } else if (aoeLinks.links[a].aoeType === 'circle' || aoeLinks.links[a].aoeType === 'PFcircle') {
      //
      if (aoeLinks.links[a].radius === 'variable') {
        rad = distBetweenPts(originPtPx, controlPtPx);
      } else {
        rad = aoeLinks.links[a].radius;
      }
      pathstring = buildCirclePath(rad, 360, 0);
      path = await new Promise(function (resolve) {
        const thePath = createPath(
          pathstring,
          pageID,
          aoeLinks.links[a].aoeLayer,
          'transparent',
          aoeLinks.links[a].aoeOutlineColor,
          3,
          rad * 2,
          rad * 2,
          originPtPx.x,
          originPtPx.y,
        );
        resolve(thePath);
      });
      newPaths.push(path.get('_id'));
    } else if (aoeLinks.links[a].aoeType === 'wall') {
      //
      pathstring = buildWallPath(wallParams);
      path = await new Promise(function (resolve) {
        const thePath = createPath(
          pathstring,
          pageID,
          aoeLinks.links[a].aoeLayer,
          'transparent',
          aoeLinks.links[a].aoeOutlineColor,
          3,
          wallParams.heightBB,
          wallParams.widthBB,
          wallParams.pCenter.x,
          wallParams.pCenter.y,
        );
        resolve(thePath);
      });
      newPaths.push(path.get('_id'));
    }

    //Update the State object with new paths, originIndex, and bounding box array
    updateAoELink(aoeLinks.indices[a], newPaths, aoeLinks.links[a].originIndex, aoeLinks.links[a].boundingBox);
  }
}

/**
 * Moves a token to the nearest grid intersection on its page, then notifies observers of the change.
 * Used for floating AoEs whose control token must sit on grid lines (forceIntersection).
 *
 * @param {object} tok - Roll20 graphic (token) to snap; its left/top are updated.
 */
export const snapToIntersection = function (tok) {
  const pageID = tok.get('_pageid');
  const page = getObj('page', pageID);
  const pageGridIncrement = page.get('snapping_increment');
  const pageWidthPx = page.get('width') * 70;
  const pageHeightPx = page.get('height') * 70;

  const intersections = [];
  for (let i = 0; i <= pageWidthPx * (1 / pageGridIncrement); i += 70 * pageGridIncrement) {
    for (let j = 0; j <= pageHeightPx * (1 / pageGridIncrement); j += 70 * pageGridIncrement) {
      intersections.push(new pt(i, j));
    }
  }
  const tokPt = new pt(tok.get('left'), tok.get('top'));
  const newPt = getClosestGridPt(tokPt, intersections, pageGridIncrement);

  //grab the previous token settings before setting new ones
  const prevTok = JSON.parse(JSON.stringify(tok));
  //set new tok settings
  tok.set({ left: newPt.x, top: newPt.y });
  //trigger tokenChange event for other api scripts
  notifyObservers('tokenChange', tok, prevTok);
};
