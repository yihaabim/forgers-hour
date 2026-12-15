// What lies over each painting: wax seals on stamped forgeries (on both panels) with
// the points each find earned rising off it, fading miss crosses, the loupe's lit
// quarter or ring, a red closing-in vignette at the last call, the keyboard
// crosshair, and, once the forgery is sold, dotted rings on the forgeries nobody found.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';
import { drawWaxSeal } from './wax-seal-marker.js';
import { drawMissMark } from './miss-cross-marker.js';
import { drawFindReward } from './find-reward-popup.js';
import { auctionCall } from '../play/gavel-clock.js';
import { MISS_COST_SECONDS } from '../play/miss-penalty.js';

export function drawOverlay(canvas, hunt, view, ratio) {
  canvas.width = Math.round(CANVAS_W * ratio);
  canvas.height = Math.round(CANVAS_H * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  if (!hunt) return;

  if (hunt.status === 'playing' && auctionCall(hunt).level >= 3) drawLastCall(ctx, hunt.elapsed);
  if (hunt.hint) drawLoupe(ctx, hunt.hint, hunt.elapsed);

  for (const [i, f] of hunt.found) drawWaxSeal(ctx, hunt.spots[i], f.order, hunt.elapsed - f.at);
  for (const m of hunt.misses) drawMissMark(ctx, m, hunt.elapsed - m.at, MISS_COST_SECONDS);
  if (!view.quiet) for (const [i, f] of hunt.found) drawFindReward(ctx, hunt.spots[i], f, hunt.elapsed - f.at);

  if (hunt.status === 'sold') {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,240,140,0.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([3, 6]);
    hunt.spots.forEach((s, i) => {
      if (hunt.found.has(i)) return;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();
  }

  if (view.crosshair) drawCrosshair(ctx, view.crosshair);
}

/** Last call: the edges of the canvas burn red and breathe with the clock. */
function drawLastCall(ctx, now) {
  const pulse = 0.5 + 0.5 * Math.sin(now * 6);
  const g = ctx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.42, CANVAS_W / 2, CANVAS_H / 2, CANVAS_W * 0.62);
  g.addColorStop(0, 'rgba(200,20,10,0)');
  g.addColorStop(1, `rgba(200,20,10,${0.28 + 0.2 * pulse})`);
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.restore();
}

function drawLoupe(ctx, hint, now) {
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

function drawCrosshair(ctx, c) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,250,230,0.95)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(c.x, c.y, 13, 0, Math.PI * 2);
  ctx.moveTo(c.x - 22, c.y); ctx.lineTo(c.x - 6, c.y);
  ctx.moveTo(c.x + 6, c.y); ctx.lineTo(c.x + 22, c.y);
  ctx.moveTo(c.x, c.y - 22); ctx.lineTo(c.x, c.y - 6);
  ctx.moveTo(c.x, c.y + 6); ctx.lineTo(c.x, c.y + 22);
  ctx.stroke();
  ctx.restore();
}
