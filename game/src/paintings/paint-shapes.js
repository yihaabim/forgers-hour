// Shared shapes for the motif painters: paths, a painted shape with light on it,
// and a dark ink outline. Every motif is drawn around its own origin.

import { brushFill, glaze } from './brush-texture.js';

export const TAU = Math.PI * 2;

export const ellipse = (cx, cy, rx, ry) => (c) => c.ellipse(cx, cy, rx, ry, 0, 0, TAU);
export const rect = (x, y, w, h) => (c) => c.rect(x, y, w, h);
export const poly = (pts) => (c) => {
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
};

export function boxOf(pts) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) {
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** Paint a shape with brush texture and a glaze of light. */
export function paint(ctx, path, pigment, seed, box, opts = {}) {
  brushFill(ctx, path, pigment, seed, box, opts);
  if (opts.light !== 0) glaze(ctx, path, box, opts.light ?? 0.2);
}

/** A flat fill with no texture, for small details where strokes would be noise. */
export function dab(ctx, path, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  path(ctx);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export function ink(ctx, path, color = '#1c120a', width = 1.4, alpha = 0.55) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  path(ctx);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();
}

export function line(ctx, x0, y0, x1, y1, color, width = 2, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.restore();
}

/** A soft warm glow, for lamp light and candle flames. */
export function glow(ctx, x, y, r, color = '255,210,120', alpha = 0.55) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${color},${alpha})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}
