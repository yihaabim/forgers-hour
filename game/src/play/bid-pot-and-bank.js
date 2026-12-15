// The core rule: every find raises the bid, and you choose when to bank.
// A find pays 100 × the current bid into the pot, then the bid rises one step
// (×1 → ×5). Banking (B) moves the pot to your banked score, safe for good, and
// drops the bid back to ×1. A wrong stamp burns the whole unbanked pot and drops
// the bid to ×1; so does the gavel. Push for ×5 or bank now: that is the decision.

export const FIND_POINTS = 100;
export const MAX_BID = 5;

/** A find: pays FIND_POINTS × bid into the pot, then raises the bid. Returns what it paid. */
export function payFind(hunt) {
  const paid = FIND_POINTS * hunt.bid;
  hunt.pot += paid;
  hunt.bestBid = Math.max(hunt.bestBid, hunt.bid);
  const at = hunt.bid;
  hunt.bid = Math.min(MAX_BID, hunt.bid + 1);
  return { paid, at };
}

/** Bank the pot: safe for good, but the bid falls back to ×1. Returns the amount banked. */
export function bankPot(hunt) {
  if (hunt.pot <= 0) return 0;
  const amount = hunt.pot;
  hunt.banked += amount;
  hunt.pot = 0;
  hunt.bid = 1;
  hunt.banks.push({ at: hunt.elapsed, amount });
  return amount;
}

/** A wrong stamp (or the gavel) burns everything unbanked and drops the bid to ×1. */
export function burnPot(hunt, cause) {
  const amount = hunt.pot;
  hunt.burned += amount;
  hunt.pot = 0;
  hunt.bid = 1;
  if (amount > 0) hunt.burns.push({ at: hunt.elapsed, amount, cause });
  return amount;
}
