// A wrong click costs time: the auctioneer does not wait for guesses.

export const MISS_COST_SECONDS = 4;

export function chargeMiss(hunt, x, y, panel) {
  hunt.clockSpent += MISS_COST_SECONDS;
  hunt.misses.push({ x, y, panel, at: hunt.elapsed });
  hunt.streak = 0;
  return MISS_COST_SECONDS;
}
