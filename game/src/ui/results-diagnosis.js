// The auction report after each room: cause (what the clock was spent on, in seconds),
// effect (the grade and the sale), and a fix aimed at the trick that cost the most.

import { TRICKS } from '../core/room-ladder.js';
import { MISS_COST_SECONDS } from '../play/miss-penalty.js';
import { LOUPE_COST_SECONDS } from '../play/loupe-hint.js';
import { timeLeft } from '../play/gavel-clock.js';

export const FIXES = {
  VANISH: 'count the objects shelf by shelf, left to right, on both canvases',
  PLANT: 'sweep the empty places first: sky, wall, tabletop, floor',
  RECOLOUR: 'squint until the shapes blur, then compare colour patch by patch',
  SHIFT: 'measure each object against a fixed edge: frame, horizon, doorway',
  MIRROR: 'check which way things face: spouts, heads, handlebars, tails',
  RECOUNT: 'count anything that repeats: lanterns, fruit, stripes, fronds',
};

export function diagnose(hunt) {
  const missSeconds = hunt.misses.length * MISS_COST_SECONDS;
  const loupeSeconds = hunt.hintsUsed * LOUPE_COST_SECONDS;
  const order = [...hunt.found.entries()].sort((a, b) => a[1].at - b[1].at);
  let slowest = null;
  let prev = 0;
  for (const [i, f] of order) {
    const took = f.at - prev;
    if (!slowest || took > slowest.took) slowest = { index: i, took };
    prev = f.at;
  }
  const unfound = hunt.spots.map((_, i) => i).filter((i) => !hunt.found.has(i));
  const costByTrick = {};
  for (const i of unfound) {
    const t = hunt.painting.differences[i].trick;
    costByTrick[t] = (costByTrick[t] ?? 0) + 30;
  }
  if (slowest) {
    const t = hunt.painting.differences[slowest.index].trick;
    costByTrick[t] = (costByTrick[t] ?? 0) + slowest.took;
  }
  const worst = Object.entries(costByTrick).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'VANISH';
  const left = timeLeft(hunt);
  const share = left / hunt.seconds;
  const sold = hunt.status === 'sold';
  const grade = sold ? 'F' : share >= 0.5 && hunt.misses.length === 0 ? 'S' : share >= 0.35 ? 'A' : share >= 0.15 ? 'B' : 'C';
  const timeBonus = sold ? 0 : Math.round(left) * 10;

  const cause = [
    `${hunt.misses.length} wrong click${hunt.misses.length === 1 ? '' : 's'} cost ${missSeconds} s`,
    `${hunt.hintsUsed} loupe${hunt.hintsUsed === 1 ? '' : 's'} cost ${loupeSeconds} s`,
    slowest ? `slowest find: ${TRICKS[hunt.painting.differences[slowest.index].trick].name} — "${hunt.painting.differences[slowest.index].note}" took ${Math.round(slowest.took)} s` : 'no finds yet',
  ].join(' · ');
  const effect = sold
    ? `SOLD to the forger with ${unfound.length} forger${unfound.length === 1 ? 'y' : 'ies'} unstamped — grade F`
    : `forgery withdrawn from sale with ${Math.round(left)} s on the clock: +${timeBonus} time bonus, grade ${grade}`;
  const fix = `${TRICKS[worst].name} cost you most — ${FIXES[worst]}`;
  return { cause, effect, fix, grade, timeBonus, missSeconds, loupeSeconds, worst, left };
}
