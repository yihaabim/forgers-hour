// The gallery's five rooms and the forger's six tricks. Rooms I to IV teach the forger
// new tricks and keep the old ones, Room V paints all six small; the gavel gives less time each room.

import { STILL_LIFE_WITH_QUINCES } from '../rooms/room1-still-life-vanish-and-plant.js';
import { HARBOUR_AT_VESPERS } from '../rooms/room2-harbour-recolour.js';
import { THE_ALPINE_INN } from '../rooms/room3-alpine-inn-shift.js';
import { LANTERN_ROW_NIGHT_MARKET } from '../rooms/room4-night-market-mirror-and-recount.js';
import { THE_ORANGERY } from '../rooms/room5-orangery-fine-brush.js';

export const TRICKS = {
  VANISH: { name: 'VANISH', tells: 'something painted out', colour: '#b9443a' },
  PLANT: { name: 'PLANT', tells: 'something painted in', colour: '#c98a2e' },
  RECOLOUR: { name: 'RECOLOUR', tells: 'a colour swapped', colour: '#8a4fb0' },
  SHIFT: { name: 'SHIFT', tells: 'moved or resized', colour: '#2f7f9a' },
  MIRROR: { name: 'MIRROR', tells: 'facing the other way', colour: '#3f8a4f' },
  RECOUNT: { name: 'RECOUNT', tells: 'one too few', colour: '#a86a2a' },
};

export const TRICK_ORDER = ['VANISH', 'PLANT', 'RECOLOUR', 'SHIFT', 'MIRROR', 'RECOUNT'];

export const ROOMS = [
  { numeral: 'I', painting: STILL_LIFE_WITH_QUINCES, newTricks: ['VANISH', 'PLANT'], lesson: 'things painted out and painted in', seconds: 150 },
  { numeral: 'II', painting: HARBOUR_AT_VESPERS, newTricks: ['RECOLOUR'], lesson: 'a colour swapped for a near one', seconds: 145 },
  { numeral: 'III', painting: THE_ALPINE_INN, newTricks: ['SHIFT'], lesson: 'things moved or resized', seconds: 140 },
  { numeral: 'IV', painting: LANTERN_ROW_NIGHT_MARKET, newTricks: ['MIRROR', 'RECOUNT'], lesson: 'things flipped, and one too few', seconds: 130 },
  { numeral: 'V', painting: THE_ORANGERY, newTricks: [], lesson: 'the fine brush: every trick, painted small', seconds: 120 },
];

/** Tricks the forger knows by the given room (0-based). */
export function tricksKnownBy(roomIndex) {
  const known = new Set();
  for (let i = 0; i <= roomIndex; i++) ROOMS[i].newTricks.forEach((t) => known.add(t));
  if (roomIndex >= 4) TRICK_ORDER.forEach((t) => known.add(t));
  return known;
}

export const TOTAL_FORGERIES = ROOMS.reduce((n, r) => n + r.painting.differences.length, 0);
