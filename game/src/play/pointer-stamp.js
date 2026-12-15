// Mouse, pen or touch: a click or tap on either canvas is a stamp at that point,
// converted from screen pixels to canvas units whatever the stage's scale. Touch does
// not scroll or zoom the page, so a quick second tap is a second stamp.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export function bindPointerStamp(canvas, panel, onStamp, onAim) {
  const toCanvas = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * CANVAS_W, y: ((e.clientY - r.top) / r.height) * CANVAS_H };
  };
  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const p = toCanvas(e);
    onStamp(p.x, p.y, panel);
  });
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') onAim(toCanvas(e)); });
}
