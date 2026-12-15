// One room's hunt: which forgeries are stamped, the misses, the loupes, the score,
// the streak and the clock. Time only moves through advance(), so a hunt replays
// the same way every time it is given the same steps.

import { chargeMiss } from '../play/miss-penalty.js';
import { scoreFind } from '../play/find-score-and-streak.js';
import { LOUPES_PER_ROOM, clearSpentLoupe } from '../play/loupe-hint.js';
import { timeLeft } from '../play/gavel-clock.js';

export function createHunt(roomIndex, room, spots) {
  return {
    roomIndex,
    room,
    painting: room.painting,
    spots,
    seconds: room.seconds,
    elapsed: 0,
    clockSpent: 0,
    found: new Map(),
    misses: [],
    loupesLeft: LOUPES_PER_ROOM,
    hintsUsed: 0,
    hint: null,
    score: 0,
    streak: 0,
    bestStreak: 0,
    lastFindAt: null,
    status: 'playing',
  };
}

export function remaining(hunt) {
  return hunt.spots.length - hunt.found.size;
}

/** How far (x, y) lies inside a spot's ellipse: below 1 is inside. */
export function ellipseReach(s, x, y) {
  return Math.hypot((x - s.x) / s.rx, (y - s.y) / s.ry);
}

/** The unfound forgery a click at (x, y) lands on, the most central first, or -1. */
export function forgeryUnder(hunt, x, y) {
  let best = -1;
  let bestD = Infinity;
  hunt.spots.forEach((s, i) => {
    if (hunt.found.has(i)) return;
    const d = ellipseReach(s, x, y);
    if (d <= 1 && d < bestD) { best = i; bestD = d; }
  });
  return best;
}

export function alreadyStampedUnder(hunt, x, y) {
  for (const i of hunt.found.keys()) {
    if (ellipseReach(hunt.spots[i], x, y) <= 1) return i;
  }
  return -1;
}

/** A stamp at (x, y) in canvas units on either panel. */
export function stampAt(hunt, x, y, panel) {
  if (hunt.status !== 'playing') return { result: 'idle' };
  const i = forgeryUnder(hunt, x, y);
  if (i >= 0) {
    const points = scoreFind(hunt);
    hunt.bestStreak = Math.max(hunt.bestStreak, hunt.streak);
    hunt.found.set(i, { order: hunt.found.size + 1, at: hunt.elapsed, streak: hunt.streak, points, panel });
    clearSpentLoupe(hunt);
    if (remaining(hunt) === 0) hunt.status = 'won';
    return { result: 'hit', index: i, points };
  }
  if (alreadyStampedUnder(hunt, x, y) >= 0) return { result: 'already' };
  const cost = chargeMiss(hunt, x, y, panel);
  if (timeLeft(hunt) <= 0) hunt.status = 'sold';
  return { result: 'miss', cost };
}

export function advance(hunt, dt) {
  if (hunt.status !== 'playing') return;
  hunt.elapsed += dt;
  if (timeLeft(hunt) <= 0) hunt.status = 'sold';
}
