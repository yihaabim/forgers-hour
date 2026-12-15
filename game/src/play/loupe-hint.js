// The loupe: a hint that narrows in two steps and always points at a real forgery.
// The first press lights the quarter of the canvas that holds the oldest unfound
// forgery; a second press on the same forgery tightens to a ring around it.
// Each press costs 8 seconds and drops the bid back to ×1 (the pot is kept), and
// there are three loupes a room.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export const LOUPES_PER_ROOM = 3;
export const LOUPE_COST_SECONDS = 8;

export function useLoupe(hunt) {
  if (hunt.loupesLeft <= 0) return null;
  const target = hunt.spots.findIndex((_, i) => !hunt.found.has(i));
  if (target < 0) return null;
  const stage = hunt.hint && hunt.hint.target === target ? 2 : 1;
  if (stage === 2 && hunt.hint.stage === 2) return hunt.hint;
  hunt.loupesLeft -= 1;
  hunt.clockSpent += LOUPE_COST_SECONDS;
  hunt.bid = 1;
  const spot = hunt.spots[target];
  const qx = spot.x < CANVAS_W / 2 ? 0 : CANVAS_W / 2;
  const qy = spot.y < CANVAS_H / 2 ? 0 : CANVAS_H / 2;
  hunt.hint = { target, stage, quarter: { x: qx, y: qy, w: CANVAS_W / 2, h: CANVAS_H / 2 }, ring: { x: spot.x, y: spot.y, r: spot.r + 12 }, at: hunt.elapsed };
  hunt.hintsUsed += 1;
  return hunt.hint;
}

/** Once its forgery is stamped the loupe has done its job and goes away. */
export function clearSpentLoupe(hunt) {
  if (hunt.hint && hunt.found.has(hunt.hint.target)) hunt.hint = null;
}
