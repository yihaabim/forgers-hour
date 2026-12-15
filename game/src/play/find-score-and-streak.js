// Finds in quick succession build a streak: each find within the window after the
// last one raises the multiplier, and a miss breaks it.

export const FIND_POINTS = 100;
export const STREAK_WINDOW_SECONDS = 12;
export const STREAK_STEP_POINTS = 25;

export function scoreFind(hunt) {
  const quick = hunt.lastFindAt !== null && hunt.elapsed - hunt.lastFindAt <= STREAK_WINDOW_SECONDS;
  hunt.streak = quick ? hunt.streak + 1 : 1;
  const bonus = (hunt.streak - 1) * STREAK_STEP_POINTS;
  hunt.score += FIND_POINTS + bonus;
  hunt.lastFindAt = hunt.elapsed;
  return FIND_POINTS + bonus;
}
