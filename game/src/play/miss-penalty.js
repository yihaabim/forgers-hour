// A wrong stamp costs twice: 4 seconds off the gavel clock, and the whole unbanked
// pot burns (the bid drops back to ×1).

import { burnPot } from './bid-pot-and-bank.js';

export const MISS_COST_SECONDS = 4;

export function chargeMiss(hunt, x, y, panel) {
  hunt.clockSpent += MISS_COST_SECONDS;
  const burned = burnPot(hunt, 'wrong stamp');
  hunt.misses.push({ x, y, panel, at: hunt.elapsed, burned });
  return { seconds: MISS_COST_SECONDS, burned };
}
