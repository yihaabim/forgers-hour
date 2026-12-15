// Screenshot states: ?shot=<name> plays a scripted hunt through the game's own rules
// (stampAt, useLoupe, advance) to a fixed moment, so each screenshot is a real render
// of play and comes out the same every time.

import { stampAt, advance } from '../core/hunt-state.js';
import { useLoupe } from '../play/loupe-hint.js';

/** Steps: ['find', index] stamps a forgery, ['miss', x, y] stamps a blank spot, ['wait', s], ['loupe'], ['aim', x, y]. */
export const SHOTS = {
  // Room III mid-hunt: six seals down, four left, the latest find's points rising off its seal, a streak running, the gavel going once.
  'alpine-hunt': {
    room: 2,
    steps: [['wait', 11], ['find', 6], ['wait', 7], ['find', 0], ['wait', 7], ['miss', 120, 210], ['wait', 9], ['find', 5], ['wait', 9], ['find', 2], ['wait', 9], ['find', 8], ['wait', 8], ['find', 3], ['wait', 0.45]],
  },
  // Room IV late: seven seals, the loupe ring on a hidden forgery, a fresh miss, going twice.
  'market-loupe': {
    room: 3,
    steps: [['wait', 10], ['find', 3], ['wait', 9], ['find', 1], ['wait', 12], ['find', 6], ['wait', 8], ['find', 7], ['wait', 11], ['find', 0], ['wait', 7], ['find', 4], ['wait', 12], ['find', 8], ['wait', 9], ['loupe'], ['wait', 4], ['loupe'], ['wait', 3], ['miss', 420, 380], ['wait', 0.3]],
  },
  // Room V, all six tricks painted small: last call, eight of ten found, the quarter loupe lit.
  'orangery-last-call': {
    room: 4,
    steps: [['wait', 12], ['find', 4], ['wait', 10], ['find', 7], ['wait', 9], ['find', 1], ['wait', 14], ['find', 5], ['wait', 10], ['miss', 260, 180], ['wait', 8], ['find', 2], ['wait', 11], ['find', 0], ['wait', 13], ['find', 8], ['wait', 7], ['find', 6], ['wait', 4], ['loupe'], ['wait', 1.5]],
  },
  // Room II finished: the auction report with its diagnosis and the ladder of rooms.
  'harbour-report': {
    room: 1,
    report: true,
    steps: [['wait', 6], ['find', 0], ['wait', 5], ['find', 3], ['wait', 9], ['find', 4], ['wait', 4], ['miss', 300, 80], ['wait', 8], ['find', 1], ['wait', 7], ['find', 2], ['wait', 12], ['find', 6], ['wait', 6], ['miss', 60, 380], ['wait', 9], ['find', 8], ['wait', 18], ['loupe'], ['wait', 5], ['find', 5], ['wait', 6], ['find', 7], ['wait', 9], ['find', 9]],
  },
};

export function playShot(hunt, script, view) {
  for (const step of script.steps) {
    const [kind, a, b] = step;
    if (kind === 'wait') advance(hunt, a);
    else if (kind === 'find') {
      const s = hunt.spots[a];
      stampAt(hunt, s.x, s.y, 'forgery');
    } else if (kind === 'miss') stampAt(hunt, a, b, 'forgery');
    else if (kind === 'loupe') useLoupe(hunt);
    else if (kind === 'aim') view.crosshair = { x: a, y: b };
  }
}
