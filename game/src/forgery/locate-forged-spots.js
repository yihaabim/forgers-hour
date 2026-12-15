// Where each forgery sits on the canvas, measured, not guessed: the master is painted,
// then the master with one difference applied, and the pixels that changed give the
// ellipse a click must land in. It also counts the changed pixels, so a difference
// too faint to be fair is caught before a player ever meets it.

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

/** Returns one spot per difference: {x, y, rx, ry, r, pixels} in canvas units. */
export function locateForgedSpots(painting) {
  const scratch = document.createElement('canvas');
  const master = paintCanvas(scratch, painting, masterObjects(painting), 1).getImageData(0, 0, CANVAS_W, CANVAS_H).data.slice();
  return painting.differences.map((diff) => {
    const one = paintCanvas(scratch, painting, forgeWith(painting, [diff]), 1).getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    const box = changedBox(master, one);
    if (box.count === 0) return { x: -999, y: -999, r: 0, pixels: 0 };
    const w = box.x1 - box.x0 + 1;
    const h = box.y1 - box.y0 + 1;
    const rx = Math.max(17, w / 2 + 8);
    const ry = Math.max(17, h / 2 + 8);
    return { x: box.x0 + w / 2, y: box.y0 + h / 2, rx, ry, r: Math.max(rx, ry), pixels: box.count };
  });
}
