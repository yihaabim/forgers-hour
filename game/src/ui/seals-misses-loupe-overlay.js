// What lies over each painting: wax seals on stamped forgeries (on both panels),
// fading miss crosses, the loupe's lit quarter or ring, the keyboard crosshair, and,
// once the forgery is sold, dotted rings on the forgeries nobody found.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';
import { drawWaxSeal, drawMissMark } from './wax-seal-marker.js';
import { MISS_COST_SECONDS } from '../play/miss-penalty.js';

export function drawOverlay(canvas, hunt, view, ratio) {
  canvas.width = Math.round(CANVAS_W * ratio);
  canvas.height = Math.round(CANVAS_H * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  if (!hunt) return;

  if (hunt.hint) drawLoupe(ctx, hunt.hint, hunt.elapsed);

  for (const [i, f] of hunt.found) drawWaxSeal(ctx, hunt.spots[i], f.order, hunt.elapsed - f.at);
  for (const m of hunt.misses) drawMissMark(ctx, m, hunt.elapsed - m.at, MISS_COST_SECONDS);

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

function drawLoupe(ctx, hint, now) {
  const pulse = 0.5 + 0.5 * Math.sin((now - hint.at) * 4);
  ctx.save();
  if (hint.stage === 1) {
    const q = hint.quarter;
    ctx.fillStyle = 'rgba(10,6,2,0.42)';
    ctx.beginPath();
    ctx.rect(0, 0, CANVAS_W, CANVAS_H);
    ctx.rect(q.x + q.w, q.y, -q.w, q.h);
    ctx.fill('evenodd');
    ctx.strokeStyle = `rgba(255,214,120,${0.7 + 0.3 * pulse})`;
    ctx.lineWidth = 3;
    ctx.strokeRect(q.x + 3, q.y + 3, q.w - 6, q.h - 6);
    label(ctx, 'LOUPE: the forgery is in this quarter', q.x + 12, q.y + 24);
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

function label(ctx, text, x, y) {
  ctx.font = 'bold 16px Georgia, serif';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(20,10,2,0.9)';
  ctx.fillStyle = '#ffe2a0';
  ctx.strokeText(text, x, y);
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
