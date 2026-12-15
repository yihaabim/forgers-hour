// Where each forgery sits on the canvas, measured, not guessed: the master is painted,
// then the master with one difference applied, and the pixels that changed give the
// ellipse a click must land in. It also counts the changed pixels, so a difference
// too faint to be fair is caught before a player ever meets it. The measuring is done
// on sketches (no cast shadows, no impasto), so it rings the forged object itself.

import { paintCanvas, CANVAS_W, CANVAS_H } from '../paintings/paint-canvas.js';
import { masterObjects, forgeWith } from './forge-the-copy.js';

const THRESHOLD = 48;

function changedBox(a, b) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, count = 0;
  for (let y = 0; y < CANVAS_H; y++) {
    for (let x = 0; x < CANVAS_W; x++) {
      const i = (y * CANVAS_W + x) * 4;
      const d = Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
      if (d > THRESHOLD) {
        count++;
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  }
  return { x0, y0, x1, y1, count };
}

const measured = new Map();

/** A painting's spots, measured the first time they are asked for. */
export function forgedSpotsOf(painting) {
  if (!measured.has(painting.id)) measured.set(painting.id, locateForgedSpots(painting));
  return measured.get(painting.id);
}

/** Returns one spot per difference: {x, y, rx, ry, r, pixels} in canvas units. */
export function locateForgedSpots(painting) {
  const scratch = document.createElement('canvas');
  const master = paintCanvas(scratch, painting, masterObjects(painting), 1, true).getImageData(0, 0, CANVAS_W, CANVAS_H).data.slice();
  return painting.differences.map((diff) => {
    const one = paintCanvas(scratch, painting, forgeWith(painting, [diff]), 1, true).getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    const box = changedBox(master, one);
    if (box.count === 0) return { x: -999, y: -999, r: 0, pixels: 0 };
    const w = box.x1 - box.x0 + 1;
    const h = box.y1 - box.y0 + 1;
    // A long thin stroke (a glazing bar, a mast) gets a ring at least a quarter as wide
    // as it is tall, so it reads as a ring and is fair to click.
    let rx = Math.max(15, w / 2 + 5);
    let ry = Math.max(15, h / 2 + 5);
    rx = Math.max(rx, ry * 0.25);
    ry = Math.max(ry, rx * 0.25);
    return { x: box.x0 + w / 2, y: box.y0 + h / 2, rx, ry, r: Math.max(rx, ry), pixels: box.count };
  });
}
