// The loupe hint drawn over a canvas: first the lit quarter (the rest dimmed, gold
// brackets on its corners), then a ring around the forgery, each with a label plaque.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export function drawLoupe(ctx, hint, now) {
  const pulse = 0.5 + 0.5 * Math.sin((now - hint.at) * 4);
  ctx.save();
  if (hint.stage === 1) {
    const q = hint.quarter;
    ctx.fillStyle = 'rgba(10,6,2,0.62)';
    ctx.beginPath();
    ctx.rect(0, 0, CANVAS_W, CANVAS_H);
    ctx.rect(q.x + q.w, q.y, -q.w, q.h);
    ctx.fill('evenodd');
    ctx.strokeStyle = `rgba(255,214,120,${0.75 + 0.25 * pulse})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
    corners(ctx, q.x + 3, q.y + 3, q.w - 6, q.h - 6);
    label(ctx, 'LOUPE: the forgery is in this quarter', q.x + 14, q.y + 28);
  } else {
    const r = hint.ring;
    ctx.fillStyle = 'rgba(10,6,2,0.35)';
    ctx.beginPath();
    ctx.rect(0, 0, CANVAS_W, CANVAS_H);
    ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2, true);
    ctx.fill();
    ctx.strokeStyle = `rgba(255,214,120,${0.75 + 0.25 * pulse})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
    ctx.stroke();
    const below = r.y + r.r + 30 < CANVAS_H;
    label(ctx, 'LOUPE: look inside the ring', Math.max(8, Math.min(r.x - 110, CANVAS_W - 250)), below ? r.y + r.r + 22 : r.y - r.r - 10);
  }
  ctx.restore();
}

/** Heavy gold brackets on the lit quarter's corners, so it reads even when small. */
function corners(ctx, x, y, w, h) {
  const k = 26;
  ctx.save();
  ctx.strokeStyle = '#ffd77a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'square';
  ctx.beginPath();
  for (const [cx, cy, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
    ctx.moveTo(cx, cy + sy * k); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * k, cy);
  }
  ctx.stroke();
  ctx.restore();
}

/** A label on a dark plaque, readable over any part of any painting. */
function label(ctx, text, x, y) {
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(text).width;
  ctx.fillStyle = 'rgba(24,12,4,0.88)';
  ctx.strokeStyle = 'rgba(255,214,120,0.9)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x - 8, y - 18, w + 16, 26, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe2a0';
  ctx.fillText(text, x, y);
}
