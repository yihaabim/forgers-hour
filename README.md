# forgers-hour

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yihaabim/forgers-hour/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yihaabim/forgers-hour/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Forger's Hour** is a spot the difference auction. In each gallery room the left canvas is the master
and the right canvas a forgery with ten forged strokes. Click or tap a difference on either canvas (or aim
with the arrow keys and press Enter) to press a wax seal on it before the auction gavel falls.

- 5 rooms, 50 forgeries. The forger learns as you go: VANISH and PLANT, then RECOLOUR, then SHIFT,
  then MIRROR and RECOUNT, and in the last room every trick painted small.
- A wrong click costs 4 s; the loupe (H, three a room) narrows the search in two steps for 8 s each;
  quick finds build a streak. The frames glow hotter as the auction calls rise, and at the last call the
  canvases burn red at the edges while the clock ticks.
- Every painting is drawn in code with seeded brushwork, cast shadows, a warm light and an impasto pass,
  and every hit area is measured from the pixels the forger changed (a dev check keeps them apart).
- After each room an auction report gives the cause (seconds lost), the effect (grade) and a fix
  for the trick that cost you most.

## Run it

```sh
node serve.ts                      # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # the hand-in
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
