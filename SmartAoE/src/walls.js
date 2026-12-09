// ————— WALLS —————
// `--blockedBy|walls` stops an AoE at dynamic lighting walls (pathv2 in Jumpgate, path in Legacy, on the walls
// layer) and at closed doors and windows. Doors and windows are placed by x and -y (y measured upwards), with two
// handles relative to that point. The wall geometry matches TokenController's.

import {
  convertPtPixels2Units,
  distBetweenPts,
  getAngle2ControlToken,
  getCircleLocations,
  getConeLocations,
  getIntersectionPt,
  getLineLocations,
  getNewControlPt,
  getSquareLocations,
  getWallLocations,
} from './geometry.js';
import { pt } from './points.js';

export const WALL_CURVE_SEGMENTS = 8;
export const WALL_ELLIPSE_SEGMENTS = 16;

/**
 * Converts points relative to a drawing's bounding box into page pixels, scaling and rotating them about the
 * drawing's centre.
 *
 * @param {number[][]} points - Points in the drawing's own coordinates.
 * @param {object} box - { width, height, cx, cy, scaleX, scaleY, rotation }.
 * @returns {{x:number, y:number}[]} Page points.
 */
export const placeWallPoints = function (points, box) {
  const angle = ((Number(box.rotation) || 0) * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return points.map(([x, y]) => {
    const lx = (x - box.width / 2) * (box.scaleX || 1);
    const ly = (y - box.height / 2) * (box.scaleY || 1);
    return { x: box.cx + lx * cos - ly * sin, y: box.cy + lx * sin + ly * cos };
  });
};

/**
 * Parses JSON, returning null when it is not valid.
 *
 * @param {string} text - JSON text.
 * @returns {*} Parsed value, or null.
 */
export const parseWallJson = function (text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

/**
 * Reads the lines of a wall drawing in page pixels: a Jumpgate pathv2 (points, shape, x, y, rotation) or a Legacy
 * path (_path commands M, L, Q and C, placed by left/top and scaled by scaleX/scaleY).
 *
 * @param {object} wall - Roll20 path or pathv2 on the walls layer.
 * @param {object} page - Roll20 page (for Legacy paths that use mapWidth/mapHeight).
 * @returns {{x:number, y:number}[][]} Lines, each a list of points.
 */
export const wallLines = function (wall, page) {
  if (wall.get('_type') === 'pathv2') {
    const raw = (parseWallJson(wall.get('points')) || [])
      .filter((p) => Array.isArray(p) && p.length >= 2)
      .map(([x, y]) => [Number(x), Number(y)]);
    if (raw.length < 2) return [];
    const minX = Math.min(...raw.map((p) => p[0]));
    const minY = Math.min(...raw.map((p) => p[1]));
    const local = raw.map(([x, y]) => [x - minX, y - minY]);
    const width = Math.max(...local.map((p) => p[0]));
    const height = Math.max(...local.map((p) => p[1]));
    let ring = local;
    if (wall.get('shape') === 'rec') {
      ring = [
        [0, 0],
        [width, 0],
        [width, height],
        [0, height],
        [0, 0],
      ];
    } else if (wall.get('shape') === 'eli') {
      ring = [];
      for (let i = 0; i <= WALL_ELLIPSE_SEGMENTS; i++) {
        const a = (i / WALL_ELLIPSE_SEGMENTS) * Math.PI * 2;
        ring.push([width / 2 + (Math.cos(a) * width) / 2, height / 2 + (Math.sin(a) * height) / 2]);
      }
    }
    const box = {
      width,
      height,
      cx: Number(wall.get('x')) || 0,
      cy: Number(wall.get('y')) || 0,
      rotation: wall.get('rotation'),
    };
    return [placeWallPoints(ring, box)];
  }

  const text = String(wall.get('_path') || '')
    .replaceAll('mapWidth', String((Number(page && page.get('width')) || 0) * 70))
    .replaceAll('mapHeight', String((Number(page && page.get('height')) || 0) * 70));
  const commands = parseWallJson(text);
  if (!Array.isArray(commands)) return [];
  const lines = [];
  let line = [];
  let prevType = null;
  //samples a Bezier curve given its weights at t: [[weight, point], ...]
  const curve = (weights) => {
    for (let i = 1; i <= WALL_CURVE_SEGMENTS; i++) {
      const w = weights(i / WALL_CURVE_SEGMENTS);
      line.push([w.reduce((sum, [k, p]) => sum + k * p[0], 0), w.reduce((sum, [k, p]) => sum + k * p[1], 0)]);
    }
  };
  for (const cmd of commands) {
    if (!Array.isArray(cmd)) continue;
    const [type, ...args] = cmd;
    const n = args.map(Number);
    const prev = line[line.length - 1];
    if (type === 'M' && prevType !== 'M') {
      if (line.length > 0) lines.push(line);
      line = [[n[0], n[1]]];
    } else if (type === 'L' || type === 'M') {
      line.push([n[0], n[1]]);
    } else if (type === 'Q' && prev) {
      const c = [n[0], n[1]];
      const e = [n[2], n[3]];
      curve((t) => [
        [(1 - t) ** 2, prev],
        [2 * (1 - t) * t, c],
        [t * t, e],
      ]);
    } else if (type === 'C' && prev) {
      const c1 = [n[0], n[1]];
      const c2 = [n[2], n[3]];
      const e = [n[4], n[5]];
      curve((t) => [
        [(1 - t) ** 3, prev],
        [3 * (1 - t) ** 2 * t, c1],
        [3 * (1 - t) * t * t, c2],
        [t ** 3, e],
      ]);
    }
    prevType = type;
  }
  if (line.length > 0) lines.push(line);
  const box = {
    width: Number(wall.get('width')) || 0,
    height: Number(wall.get('height')) || 0,
    cx: Number(wall.get('left')) || 0,
    cy: Number(wall.get('top')) || 0,
    scaleX: Number(wall.get('scaleX')) || 1,
    scaleY: Number(wall.get('scaleY')) || 1,
    rotation: wall.get('rotation'),
  };
  return lines.map((l) => placeWallPoints(l, box));
};

/**
 * Returns the segments of every barrier on a page: walls of any kind (wall, one-way, transparent) and closed doors
 * and windows. Open doors and windows let an AoE through.
 *
 * @param {string} pageID - Page id.
 * @returns {{a:{x:number, y:number}, b:{x:number, y:number}}[]} Barrier segments in pixels.
 */
export const getBarrierSegments = function (pageID) {
  const page = getObj('page', pageID);
  const segments = [];
  for (const type of ['pathv2', 'path']) {
    for (const wall of findObjs({ _type: type, _pageid: pageID, layer: 'walls' })) {
      for (const line of wallLines(wall, page)) {
        for (let i = 1; i < line.length; i++) {
          segments.push({ a: line[i - 1], b: line[i] });
        }
      }
    }
  }
  for (const type of ['door', 'window']) {
    for (const portal of findObjs({ _type: type, _pageid: pageID })) {
      if (portal.get('isOpen') === true) continue;
      let handles = portal.get('path');
      if (typeof handles === 'string') handles = parseWallJson(handles);
      if (!handles || !handles.handle0 || !handles.handle1) continue;
      const x = Number(portal.get('x')) || 0;
      const y = Number(portal.get('y')) || 0;
      const end = (h) => ({ x: x + (Number(h.x) || 0), y: -(y + (Number(h.y) || 0)) });
      segments.push({ a: end(handles.handle0), b: end(handles.handle1) });
    }
  }
  return segments;
};

/**
 * Returns true when a straight line between two points touches or crosses any barrier.
 *
 * @param {{x:number, y:number}} from - Start point.
 * @param {{x:number, y:number}} to - End point.
 * @param {object[]} segments - From getBarrierSegments.
 * @returns {boolean} True when blocked.
 */
export const isLineBlocked = function (from, to, segments) {
  return segments.some((s) => getIntersectionPt(from.x, from.y, to.x, to.y, s.a.x, s.a.y, s.b.x, s.b.y) !== null);
};

/**
 * Removes the grid cells an AoE cannot reach past walls and closed doors.
 *
 * 'line' keeps a cell when a straight line from the point of origin reaches it unblocked, as D&D 5e rules it. The
 * cell's centre and four points near its corners are tried, so a cell seen through a doorway counts. 'spread'
 * also lets the effect flow round corners from cell to cell, as the 2014 Fireball does, as long as the distance
 * travelled is no more than the AoE's reach.
 *
 * @param {{xVals:number[], yVals:number[]}} locations - Cell centres from getPathLocations.
 * @param {string} mode - 'line' or 'spread'.
 * @param {pt} originPt - Point of origin, in pixels.
 * @param {pt} casterPt - Centre of the origin token. The origin is nudged 1 px towards it, so an origin on the
 *   caster's edge is not blocked by a wall the caster stands against.
 * @param {string} pageID - Page id.
 * @param {number} pageGridIncrement - Page snapping_increment.
 * @returns {{xVals:number[], yVals:number[]}} The cells left.
 */
export const filterLocationsByWalls = function (locations, mode, originPt, casterPt, pageID, pageGridIncrement) {
  const segments = getBarrierSegments(pageID);
  if (segments.length === 0 || !locations || locations.xVals.length === 0) return locations;

  let origin = { x: originPt.x, y: originPt.y };
  const toCaster = Math.hypot(casterPt.x - originPt.x, casterPt.y - originPt.y);
  if (toCaster > 1) {
    origin = {
      x: originPt.x + (casterPt.x - originPt.x) / toCaster,
      y: originPt.y + (casterPt.y - originPt.y) / toCaster,
    };
  }
  const half = 35 * pageGridIncrement;
  const inset = half * 0.8;
  const samples = [
    [0, 0],
    [-inset, -inset],
    [inset, -inset],
    [-inset, inset],
    [inset, inset],
  ];
  const cells = locations.xVals.map((x, i) => ({ x, y: locations.yVals[i] }));
  const key = (c) => `${Math.round(c.x)},${Math.round(c.y)}`;
  const seen = (c) => samples.some(([dx, dy]) => !isLineBlocked(origin, { x: c.x + dx, y: c.y + dy }, segments));

  const kept = new Set();
  const distance = new Map();
  for (const c of cells) {
    if (seen(c)) {
      kept.add(key(c));
      distance.set(key(c), Math.hypot(c.x - origin.x, c.y - origin.y));
    }
  }

  if (mode === 'spread') {
    //flow from the cells the origin can see to their neighbours, round corners, up to the AoE's reach
    const reach = Math.max(...cells.map((c) => Math.hypot(c.x - origin.x, c.y - origin.y)));
    const byKey = new Map(cells.map((c) => [key(c), c]));
    const step = 2 * half;
    const neighbours = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ];
    const queue = cells.filter((c) => kept.has(key(c)));
    while (queue.length > 0) {
      queue.sort((p, q) => distance.get(key(p)) - distance.get(key(q)));
      const c = queue.shift();
      for (const [dx, dy] of neighbours) {
        const next = byKey.get(key({ x: c.x + dx * step, y: c.y + dy * step }));
        if (!next || isLineBlocked(c, next, segments)) continue;
        const d = distance.get(key(c)) + step * Math.hypot(dx, dy);
        const k = key(next);
        if (d <= reach + 1 && (!distance.has(k) || d < distance.get(k))) {
          distance.set(k, d);
          kept.add(k);
          queue.push(next);
        }
      }
    }
  }

  const left = cells.filter((c) => kept.has(key(c)));
  return { xVals: left.map((c) => c.x), yVals: left.map((c) => c.y) };
};

/**
 * Works out the grid cells covered by an AoE link by building the page's grid-cell centres and calling the
 * shape-specific function for link.aoeType (cone types, square, wall, circle types, otherwise line). For a
 * fixed-radius line the control point is first moved to the set length along the same bearing. Pixels throughout.
 *
 * @param {object} link - AoE link from state (aoeType, radius, coneWidth, minGridArea, aoeFloat, forceIntersection,
 *   pageID, ...).
 * @param {object} oTok - Roll20 graphic for the origin token.
 * @param {pt} originPtPx - Origin point.
 * @param {pt} controlPtPx - Control point.
 * @param {number} offsetX - Origin x offset from the token centre.
 * @param {number} offsetY - Origin y offset from the token centre.
 * @param {number} pageGridIncrement - Page snapping_increment.
 * @param {number} pageScaleNumber - Page scale_number.
 * @param {object} [wallParams] - From getWallParams; needed only for walls.
 * @returns {{xVals:number[], yVals:number[]}|undefined} Pixel centres of the covered cells.
 */
export const getPathLocations = function (
  link,
  oTok,
  originPtPx,
  controlPtPx,
  offsetX,
  offsetY,
  pageGridIncrement,
  pageScaleNumber,
  wallParams,
) {
  let locationsArr; //return value - array of pts (x & y)
  let coneDirection = 0; //angle (in degrees) between originPt & controlPt
  let rad = 0; //radius of effect in pixels

  //find center coords of each token
  const oHeight = oTok.get('height');
  const oWidth = oTok.get('width');

  const page = getObj('page', link.pageID);
  const pageGridCenters = [];
  const pageWidth = page.get('width');
  const pageHeight = page.get('height');

  for (let i = 0 - pageWidth; i < 2 * pageWidth * (1 / pageGridIncrement); i++) {
    for (let j = 0 - pageHeight; j < 2 * pageHeight * (1 / pageGridIncrement); j++) {
      pageGridCenters.push(
        new pt(
          35 * pageGridIncrement + i * 70 * pageGridIncrement,
          35 * pageGridIncrement + j * 70 * pageGridIncrement,
        ),
      );
    }
  }
  if (page) {
    const originPtU = convertPtPixels2Units(originPtPx, pageGridIncrement);
    let controlPtU = convertPtPixels2Units(controlPtPx, pageGridIncrement);

    //add error handling.  TBD
    //etc..

    switch (link.aoeType) {
      case '5econe':
      //Fall through
      case 'PFcone':
      //Fall through
      case 'cone':
        //use pt in pixels for cones (higher resolution needed)
        coneDirection = getAngle2ControlToken(originPtPx, controlPtPx);
        if (link.radius === 'variable') {
          rad = distBetweenPts(originPtPx, controlPtPx);
        } else {
          rad = link.radius;
        }
        locationsArr = getConeLocations(
          pageGridCenters,
          link.aoeType,
          link.minGridArea,
          originPtPx,
          coneDirection,
          link.coneWidth,
          rad,
          pageGridIncrement,
          pageScaleNumber,
          offsetX,
          offsetY,
          oWidth,
          oHeight,
        );
        break;
      case 'square':
        rad = link.radius;
        if (link.radius === 'variable' && !link.aoeFloat) {
          rad = Math.max(Math.abs(originPtPx.x - controlPtPx.x), Math.abs(originPtPx.y - controlPtPx.y));
        }
        locationsArr = getSquareLocations(
          pageGridCenters,
          link.minGridArea,
          originPtPx,
          rad,
          pageGridIncrement,
          offsetX,
          offsetY,
        );
        break;
      case 'wall':
        //walls are a bit different. We passed wallParams into this function, which includes radius, so we don't have to calculate again.
        locationsArr = getWallLocations(pageGridCenters, link.minGridArea, wallParams, pageGridIncrement);
        break;
      case 'PFcircle':
      //Fall through
      case 'circle':
        rad = link.radius;
        if (link.radius === 'variable' && !link.aoeFloat) {
          rad = distBetweenPts(originPtPx, controlPtPx);
        }
        locationsArr = getCircleLocations(
          pageGridCenters,
          link.aoeType,
          link.minGridArea,
          originPtPx,
          rad,
          pageGridIncrement,
          pageScaleNumber,
          offsetX,
          offsetY,
          link.forceIntersection,
        );
        break;
      case 'line':
      // falls through: 'line' is the default
      default:
        if (link.radius !== 'variable') {
          //if pre-defined radius, recalculate the controlPt (originPt remains the same)
          const direction = getAngle2ControlToken(originPtPx, controlPtPx);

          controlPtPx = getNewControlPt(originPtPx, link.radius, direction);
          controlPtU = convertPtPixels2Units(controlPtPx, pageGridIncrement);
        }
        locationsArr = getLineLocations(originPtU.x, originPtU.y, controlPtU.x, controlPtU.y, pageGridIncrement);
        break;
    }

    return locationsArr;
  }
};

/**
 * Finds the index of a point in an array of points by exact x/y equality.
 * Used to record which candidate origin point an AoE is currently using.
 *
 * @param {pt[]} arr - Array of points to search.
 * @param {pt} pt - Point to look for.
 * @returns {number} Index of the first matching point, or -1 if not found.
 */
export const getIndexFromPtArray = function (arr, pt) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].x === pt.x && arr[i].y === pt.y) {
      return i;
    }
  }
  return -1;
};
