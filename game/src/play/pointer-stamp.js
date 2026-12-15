// Mouse: a click on either canvas is a stamp at that point, converted from screen
// pixels to canvas units whatever the stage's scale.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export function bindPointerStamp(canvas, panel, onStamp, onAim) {
  const toCanvas = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * CANVAS_W, y: ((e.clientY - r.top) / r.height) * CANVAS_H };
  };
  canvas.addEventListener('pointerdown', (e) => {
    const p = toCanvas(e);
    onStamp(p.x, p.y, panel);
  });
  canvas.addEventListener('pointermove', (e) => onAim(toCanvas(e)));
}
