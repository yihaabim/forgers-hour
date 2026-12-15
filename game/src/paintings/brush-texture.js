// Oil-paint texture: a shape is filled with its base pigment, then clipped and
// worked over with seeded short brush strokes in nearby shades. Because the seed
// is the object's own name, a moved or resized object carries its strokes with it.

import { makeRng, range } from '../core/seeded-random.js';
import { shade } from '../core/paint-color.js';

/**
 * Fill the current path-producing function with brushwork.
 * @param {CanvasRenderingContext2D} ctx
 * @param {(ctx: CanvasRenderingContext2D) => void} outline builds the path to fill
 * @param {string} pigment base colour
 * @param {string} seed object name
 * @param {{x:number,y:number,w:number,h:number}} box local bounds the strokes cover
 * @param {{strokes?:number, jitter?:number, length?:number, angle?:number, width?:number, alpha?:number}} [opts]
 */
export function brushFill(ctx, outline, pigment, seed, box, opts = {}) {
  ctx.save();
  ctx.beginPath();
  outline(ctx);
  ctx.fillStyle = pigment;
  ctx.fill();
  ctx.clip();
  const rng = makeRng(seed);
  const area = Math.max(1, box.w * box.h);
  const count = opts.strokes ?? Math.min(260, Math.max(10, Math.round(area / 70)));
  const jitter = opts.jitter ?? 0.16;
  const length = opts.length ?? Math.max(4, Math.min(box.w, box.h) * 0.45);
  const width = opts.width ?? 2.2;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = box.x + rng() * box.w;
    const py = box.y + rng() * box.h;
    const ang = opts.angle !== undefined ? opts.angle + range(rng, -0.35, 0.35) : rng() * Math.PI;
    const len = range(rng, 0.35, 1) * length;
    ctx.strokeStyle = shade(pigment, range(rng, -jitter, jitter));
    ctx.globalAlpha = opts.alpha ?? range(rng, 0.25, 0.6);
    ctx.lineWidth = range(rng, 0.6, 1.4) * width;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

/** A soft light falling on a shape: a radial glaze from the upper left. */
export function glaze(ctx, outline, box, light = 0.22) {
  ctx.save();
  ctx.beginPath();
  outline(ctx);
  ctx.clip();
  const g = ctx.createRadialGradient(box.x + box.w * 0.3, box.y + box.h * 0.25, 1, box.x + box.w * 0.5, box.y + box.h * 0.5, Math.max(box.w, box.h) * 0.8);
  g.addColorStop(0, `rgba(255,244,214,${light})`);
  g.addColorStop(0.55, 'rgba(255,244,214,0)');
  g.addColorStop(1, `rgba(20,10,0,${light * 0.9})`);
  ctx.fillStyle = g;
  ctx.fillRect(box.x, box.y, box.w, box.h);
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
