// The painter: lays a painting's objects onto a canvas in order, each at its place,
// size and facing, then varnishes the canvas. The master and the forgery are both
// painted here from their own object lists.

import { MOTIFS } from './motif-library.js';
import { varnishCanvas } from './brush-texture.js';

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export { CANVAS_W, CANVAS_H };

export function paintObject(ctx, o) {
  if (o.hidden) return;
  const draw = MOTIFS[o.type];
  if (!draw) throw new Error(`no motif painter for "${o.type}"`);
  const s = o.s ?? 1;
  ctx.save();
  ctx.translate(o.x ?? 0, o.y ?? 0);
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(o.flip ? -s : s, s);
  draw(ctx, o);
  ctx.restore();
}

/** Paint a whole canvas at the given pixel ratio. */
export function paintCanvas(canvas, painting, objects, ratio = 1) {
  canvas.width = Math.round(CANVAS_W * ratio);
  canvas.height = Math.round(CANVAS_H * ratio);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  for (const o of objects) paintObject(ctx, o);
  varnishCanvas(ctx, CANVAS_W, CANVAS_H, painting.id);
  return ctx;
}
