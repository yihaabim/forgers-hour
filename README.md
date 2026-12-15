# forgers-hour

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yihaabim/forgers-hour/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yihaabim/forgers-hour/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Forger's Hour** is a spot the difference auction with one rule: **every find raises the bid, ×1 up to ×5,
and a wrong stamp burns the unbanked pot.** In each gallery the left canvas is the master and the right
canvas a forgery with ten forged strokes. Click or tap a difference on either canvas (or aim with the
arrow keys and press Enter) to press a wax seal on it before the auction gavel falls.

- Each find pays 100 × the bid into the pot, then the bid rises one step. Press B to bank the pot: it is
  safe for good, and the bid drops back to ×1. A wrong stamp costs 4 s and burns whatever is unbanked; so
  does the gavel. Push for ×5 or bank now: the desk shows what the next find pays and what a miss burns.
- 5 galleries, 50 forgeries. The forger learns as you go: VANISH and PLANT, then RECOLOUR, then SHIFT,
  then MIRROR and RECOUNT, and in the last gallery every trick painted small.
- The loupe (H, three a room) narrows the search in two steps for 8 s each and drops the bid to ×1.
  The frames glow hotter as the auction calls rise, and at the last call the canvases burn red at the
  edges while the clock ticks.
- The casebook (C) keeps your best run in each gallery and counts every trick across the five.
- Every painting is drawn in code with seeded brushwork, cast shadows, a warm light and an impasto pass,
  and every hit area is measured from the pixels the forger changed (a dev check keeps them apart).
- After each room the report on the desk gives the cause, the effect (grade) and a fix, with the run's
  bids, banks and burns in order.

## Run it

```sh
node serve.ts                      # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
