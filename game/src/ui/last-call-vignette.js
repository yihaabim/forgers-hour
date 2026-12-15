// At the last call the edges of each canvas burn red and breathe with the clock.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

/** Last call: the edges of the canvas burn red and breathe with the clock. */
export function drawLastCall(ctx, now) {
  const pulse = 0.5 + 0.5 * Math.sin(now * 6);
  const g = ctx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.42, CANVAS_W / 2, CANVAS_H / 2, CANVAS_W * 0.62);
  g.addColorStop(0, 'rgba(200,20,10,0)');
  g.addColorStop(1, `rgba(200,20,10,${0.28 + 0.2 * pulse})`);
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.restore();
}
