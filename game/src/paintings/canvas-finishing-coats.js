// The coats laid over a whole finished canvas, the same on both panels: the scene's
// light, an impasto of short strokes in the picture's own colours, and the varnish
// (weave, grain and a darkened edge).

import { makeRng, range } from '../core/seeded-random.js';

/**
 * The light of the scene laid over the finished picture: warm from the upper left,
 * falling to shade at the lower right, worked in with soft-light so colours deepen
 * rather than wash out. A painting may name its own light, and a band of lamp glow
 * (light.glowY) that lifts the middle of a night scene.
 */
export function lightFall(ctx, width, height, light = {}) {
  const warm = light.warm ?? 'rgba(255,226,160,0.55)';
  const shadow = light.shadow ?? 'rgba(20,8,0,0.6)';
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  const g = ctx.createLinearGradient(0, 0, width, height);
  g.addColorStop(0, warm);
  g.addColorStop(0.45, 'rgba(128,128,128,0)');
  g.addColorStop(1, shadow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  if (light.glowY !== undefined) {
    ctx.globalCompositeOperation = 'screen';
    ctx.translate(width / 2, light.glowY);
    ctx.scale(1, 0.45);
    const r = width * 0.62;
    const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    pool.addColorStop(0, light.glow ?? 'rgba(255,170,90,0.3)');
    pool.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(-r, -r, r * 2, r * 2);
  }
  ctx.restore();
}

/**
 * Impasto: short strokes laid over the finished picture in its own colours, each
 * taking the colour of the paint under its middle and following a slow swirl, so
 * the whole canvas reads as worked by one hand. The strokes sit in the same places
 * on both panels, so they never tell the forgery apart from the master.
 */
export function impasto(ctx, width, height, seed, ratio = 1) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const pixels = ctx.getImageData(0, 0, W, H).data;
  const rng = makeRng(seed + ':impasto');
  ctx.save();
  ctx.lineCap = 'round';
  const count = Math.round((width * height) / 52);
  for (let i = 0; i < count; i++) {
    const x = rng() * width;
    const y = rng() * height;
    const len = range(rng, 3, 7.5);
    const w = range(rng, 1.2, 2.6);
    const a = range(rng, 0.22, 0.42);
    const ang = Math.sin(x * 0.021 + y * 0.008) * 1.2 + Math.cos(y * 0.027) * 0.8 + range(rng, -0.3, 0.3);
    const px = Math.min(W - 1, Math.round(x * ratio));
    const py = Math.min(H - 1, Math.round(y * ratio));
    const k = (py * W + px) * 4;
    const lift = rng() < 0.5 ? 14 : -12;
    const r = Math.max(0, Math.min(255, pixels[k] + lift));
    const g = Math.max(0, Math.min(255, pixels[k + 1] + lift));
    const b = Math.max(0, Math.min(255, pixels[k + 2] + lift));
    ctx.strokeStyle = `rgba(${r},${g},${b},${a})`;
    ctx.lineWidth = w;
    const dx = Math.cos(ang) * len * 0.5;
    const dy = Math.sin(ang) * len * 0.5;
    ctx.beginPath();
    ctx.moveTo(x - dx, y - dy);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
  ctx.restore();
}

/** The finished canvas: weave, grain specks and a varnish vignette, the same seed on both panels. */
export function varnishCanvas(ctx, width, height, seed) {
  const rng = makeRng(seed + ':grain');
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 1;
  for (let y = 0; y < height; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(width, y + 0.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 900; i++) {
    const v = rng() < 0.5 ? '255,240,210' : '30,18,6';
    ctx.fillStyle = `rgba(${v},${range(rng, 0.03, 0.09)})`;
    ctx.fillRect(rng() * width, rng() * height, 1 + rng() * 1.5, 1 + rng() * 1.5);
  }
  const g = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.35, width / 2, height / 2, Math.max(width, height) * 0.72);
  g.addColorStop(0, 'rgba(60,35,10,0)');
  g.addColorStop(1, 'rgba(40,20,4,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}
