// Screenshot states: ?shot=<name> plays a scripted hunt through the game's own rules
// (stampAt, bankAt, useLoupe, advance) to a fixed moment, so each screenshot is a real
// render of play and comes out the same every time. The four go forward through the
// galleries: III in play, IV at a burned pot, the casebook after IV, V's report.

import { stampAt, advance, bankAt } from '../core/hunt-state.js';
import { useLoupe } from '../play/loupe-hint.js';

/** Steps: ['find', i] stamps forgery i, ['miss', x, y] stamps a blank spot, ['bank'], ['wait', s], ['loupe']. */
const RUNS = {
  // Gallery I won clean: bank at ×4, then push the last six to ×5.
  quinces: { room: 0, steps: [['wait', 5], ['find', 0], ['wait', 5], ['find', 1], ['wait', 6], ['find', 2], ['wait', 5], ['find', 3], ['bank'], ['wait', 6], ['find', 4], ['wait', 5], ['find', 5], ['wait', 7], ['find', 6], ['wait', 6], ['find', 7], ['wait', 6], ['find', 8], ['wait', 5], ['find', 9]] },
  // Gallery II: one bank, one late loupe.
  harbour: { room: 1, steps: [['wait', 6], ['find', 0], ['wait', 5], ['find', 3], ['wait', 7], ['find', 4], ['bank'], ['wait', 8], ['find', 1], ['wait', 7], ['find', 2], ['wait', 8], ['find', 6], ['wait', 6], ['find', 8], ['bank'], ['wait', 14], ['loupe'], ['wait', 5], ['find', 5], ['wait', 6], ['find', 7], ['wait', 7], ['find', 9]] },
  // Gallery III mid-hunt: three found and banked, three more pushed to bid ×4 with 600 unbanked.
  alpineOpen: { room: 2, steps: [['wait', 8], ['find', 0], ['wait', 6], ['find', 5], ['wait', 7], ['find', 2], ['bank'], ['wait', 9], ['find', 1], ['wait', 6], ['find', 3], ['wait', 7], ['find', 8], ['wait', 0.45]] },
  alpineRest: [['wait', 6], ['find', 4], ['bank'], ['wait', 9], ['find', 6], ['wait', 7], ['find', 7], ['wait', 8], ['find', 9]],
  // Gallery IV: banked 300, pushed four finds to 1,000 unbanked, then a wrong stamp burns it.
  marketOpen: { room: 3, steps: [['wait', 7], ['find', 3], ['wait', 6], ['find', 1], ['bank'], ['wait', 8], ['find', 6], ['wait', 7], ['find', 7], ['wait', 6], ['find', 0], ['wait', 8], ['find', 4], ['wait', 5], ['miss', 300, 400], ['wait', 0.35]] },
  marketRest: [['wait', 7], ['find', 8], ['wait', 6], ['find', 2], ['bank'], ['wait', 9], ['find', 5], ['wait', 8], ['find', 9]],
  // Gallery V, all six tricks small: banked at ×5 twice, no wrong stamp, out with time to spare.
  orangery: { room: 4, steps: [['wait', 6], ['find', 4], ['wait', 5], ['find', 7], ['wait', 6], ['find', 1], ['wait', 7], ['find', 5], ['wait', 6], ['find', 2], ['bank'], ['wait', 6], ['find', 0], ['wait', 7], ['find', 8], ['wait', 6], ['find', 6], ['wait', 7], ['find', 3], ['wait', 6], ['find', 9]] },
};

const alpineWon = { room: 2, steps: [...RUNS.alpineOpen.steps, ...RUNS.alpineRest] };
const marketWon = { room: 3, steps: [...RUNS.marketOpen.steps, ...RUNS.marketRest] };

export const SHOTS = {
  // 1. Gallery III in play: the bid at ×4, 600 at risk, the latest find's +300 rising.
  'alpine-push': { earlier: [RUNS.quinces, RUNS.harbour], ...RUNS.alpineOpen },
  // 2. Gallery IV: a wrong stamp just burned the 1,000 unbanked pot; the bid is back to ×1.
  'market-burn': { earlier: [RUNS.quinces, RUNS.harbour, alpineWon], ...RUNS.marketOpen },
  // 3. The casebook after Gallery IV: four galleries' real records, V next, the six tricks counted.
  'casebook': { earlier: [RUNS.quinces, RUNS.harbour, alpineWon], ...marketWon, casebook: true },
  // 4. Gallery V exposed: the report on the desk, both canvases still in view.
  'orangery-report': { earlier: [RUNS.quinces, RUNS.harbour, alpineWon, marketWon], ...RUNS.orangery, report: true },
};

export function playShot(hunt, script, view) {
  for (const step of script.steps) {
    const [kind, a, b] = step;
    if (kind === 'wait') advance(hunt, a);
    else if (kind === 'find') {
      const s = hunt.spots[a];
      stampAt(hunt, s.x, s.y, 'forgery');
    } else if (kind === 'miss') stampAt(hunt, a, b, 'forgery');
    else if (kind === 'bank') bankAt(hunt);
    else if (kind === 'loupe') useLoupe(hunt);
    else if (kind === 'aim') view.crosshair = { x: a, y: b };
  }
}
