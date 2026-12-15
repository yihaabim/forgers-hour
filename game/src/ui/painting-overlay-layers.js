// The layers over each painting, in order: the last-call vignette, the loupe, wax
// seals on stamped forgeries (on both panels), fading miss crosses, the points a find
// earned (on the panel that was clicked), the keyboard crosshair and, once the forgery
// is sold, dotted rings on the forgeries nobody found.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';
import { drawWaxSeal } from './wax-seal-marker.js';
import { drawMissMark } from './miss-cross-marker.js';
import { drawFindReward } from './find-reward-popup.js';
import { auctionCall } from '../play/gavel-clock.js';
import { drawLastCall } from './last-call-vignette.js';
import { drawLoupe } from './loupe-overlay.js';
import { MISS_COST_SECONDS } from '../play/miss-penalty.js';

/** panel: 'master' or 'forgery', the painting this overlay lies on. */
export function drawOverlay(canvas, hunt, view, ratio, panel) {
  canvas.width = Math.round(CANVAS_W * ratio);
  canvas.height = Math.round(CANVAS_H * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  if (!hunt) return;

  if (hunt.status === 'playing' && auctionCall(hunt).level >= 3) drawLastCall(ctx, hunt.elapsed);
  if (hunt.hint) drawLoupe(ctx, hunt.hint, hunt.elapsed);

  for (const [i, f] of hunt.found) drawWaxSeal(ctx, hunt.spots[i], f.order, view.quiet ? 9 : hunt.elapsed - f.at);
  for (const m of hunt.misses) if ((m.panel === 'master') === (panel === 'master')) drawMissMark(ctx, m, hunt.elapsed - m.at, MISS_COST_SECONDS);
  if (!view.quiet) {
    for (const [i, f] of hunt.found) {
      if ((f.panel === 'master') === (panel === 'master')) drawFindReward(ctx, hunt.spots[i], f, hunt.elapsed - f.at);
    }
  }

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
