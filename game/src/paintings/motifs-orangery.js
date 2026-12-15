// Orangery motifs for Room V: glasshouse panes, potted orange trees, a birdcage with
// its canary, a fountain, a watering can, a hanging fern, a wall clock, a butterfly,
// a snail and pot labels. Room V is the fine brush: every trick, painted small.

import { paint, dab, line, ellipse, rect, poly, TAU } from './paint-shapes.js';
import { makeRng, range } from '../core/seeded-random.js';

export const ORANGERY_MOTIFS = {
  panes(ctx, o) {
    ctx.save();
    ctx.strokeStyle = '#f7f4ea';
    ctx.lineWidth = 4;
    for (let x = 0; x <= 576; x += 72) {
      if (o.missingBar === x) continue;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 322); ctx.stroke();
    }
    ctx.lineWidth = 3;
    for (const y of [110, 220]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(576, y); ctx.stroke(); }
    ctx.restore();
    const rng = makeRng(o.id);
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 8; i++) ctx.fillRect(rng() * 576, rng() * 300, 3, 40 + rng() * 30);
    ctx.restore();
  },
  orangeTree(ctx, o) {
    paint(ctx, poly([[-26, 0], [-32, -40], [32, -40], [26, 0]]), o.pot ?? '#b2603a', o.id + ':pot', { x: -32, y: -40, w: 64, h: 40 }, { light: 0.3 });
    dab(ctx, rect(-34, -46, 68, 8), '#9a4e2e');
    line(ctx, 0, -46, 0, -110, '#5a3a22', 6);
    const canopy = [[0, -150, 52, 40], [-30, -130, 32, 28], [30, -132, 34, 28], [0, -122, 40, 24]];
    canopy.forEach(([x, y, rx, ry], i) => paint(ctx, ellipse(x, y, rx, ry), '#3f6a34', `${o.id}:leaf${i}`, { x: x - rx, y: y - ry, w: rx * 2, h: ry * 2 }, { light: 0.3, length: 7 }));
    const spots = [[-34, -138], [-14, -160], [10, -170], [30, -146], [18, -124], [-20, -118], [42, -128]];
    const n = o.count ?? 7;
    for (let i = 0; i < n; i++) {
      const [x, y] = spots[i];
      paint(ctx, ellipse(x, y, 7, 7), '#f08a24', `${o.id}:o${i}`, { x: x - 7, y: y - 7, w: 14, h: 14 }, { light: 0.4, strokes: 4, length: 4 });
    }
    if (o.tag) {
      dab(ctx, rect(10, -28, 18, 10), o.tag);
      line(ctx, 13, -23, 25, -23, '#3a2a1a', 1, 0.6);
    }
  },
  birdcage(ctx, o) {
    line(ctx, 0, -60, 0, 0, '#8a7a5a', 1.6);
    ctx.save();
    ctx.strokeStyle = '#b89a4a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 30, 30, Math.PI, 0);
    ctx.lineTo(30, 80);
    ctx.lineTo(-30, 80);
    ctx.closePath();
    ctx.stroke();
    for (let x = -24; x <= 24; x += 8) {
      ctx.beginPath(); ctx.moveTo(x, 30 - Math.sqrt(Math.max(0, 900 - x * x))); ctx.lineTo(x, 80); ctx.stroke();
    }
    ctx.restore();
    dab(ctx, rect(-32, 78, 64, 5), '#8a6a2a');
    line(ctx, -20, 62, 20, 62, '#6a4a2a', 2);
  },
  canary(ctx, o) {
    dab(ctx, ellipse(0, -6, 8, 6), o.color ?? '#f2c84a');
    dab(ctx, ellipse(7, -11, 5, 5), o.color ?? '#f2c84a');
    dab(ctx, poly([[11, -11], [16, -10], [11, -8]]), '#d0802a');
    dab(ctx, poly([[-7, -6], [-15, -2], [-8, -1]]), '#d8aa3a');
    dab(ctx, ellipse(8, -12, 1.2, 1.2), '#1a1a1a');
  },
  fountain(ctx, o) {
    paint(ctx, poly([[-60, 0], [-52, -24], [52, -24], [60, 0]]), '#c8c0b0', o.id, { x: -60, y: -24, w: 120, h: 24 }, { light: 0.3, angle: 0 });
    dab(ctx, ellipse(0, -24, 52, 7), '#6e9aa8');
    paint(ctx, rect(-6, -60, 12, 36), '#c8c0b0', o.id + ':stem', { x: -6, y: -60, w: 12, h: 36 }, { light: 0.2, strokes: 6 });
    dab(ctx, ellipse(0, -60, 22, 5), '#b8b0a0');
    const jet = o.jet ?? 44;
    ctx.save();
    ctx.strokeStyle = 'rgba(225,245,252,0.95)';
    ctx.lineWidth = 3.2;
    for (const dx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, -60);
      ctx.quadraticCurveTo(dx * 14, -60 - jet, dx * 22, -62);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, -60 - jet); ctx.stroke();
    ctx.restore();
  },
  wateringCan(ctx, o) {
    paint(ctx, rect(-16, -24, 32, 24), o.color ?? '#5a7a8a', o.id, { x: -16, y: -24, w: 32, h: 24 }, { light: 0.35, strokes: 6 });
    paint(ctx, poly([[14, -14], [36, -34], [38, -30], [16, -8]]), o.color ?? '#5a7a8a', o.id + ':spout', { x: 14, y: -34, w: 24, h: 26 }, { light: 0.2, strokes: 4 });
    dab(ctx, ellipse(38, -33, 4, 3), '#3a4a52');
    ctx.save();
    ctx.strokeStyle = o.color ?? '#5a7a8a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-4, -26, 10, Math.PI, 0);
    ctx.stroke();
    ctx.restore();
  },
  fern(ctx, o) {
    line(ctx, 0, -40, 0, 0, '#8a7a5a', 1.4);
    paint(ctx, poly([[-16, 0], [16, 0], [12, 18], [-12, 18]]), '#a8583a', o.id + ':pot', { x: -16, y: 0, w: 32, h: 18 }, { light: 0.25, strokes: 6 });
    const n = o.count ?? 5;
    const angles = [-1.2, -0.6, 0, 0.6, 1.2];
    for (let i = 0; i < n; i++) {
      const a = angles[i];
      const len = 46 - Math.abs(a) * 8;
      ctx.save();
      ctx.translate(0, 14);
      ctx.rotate(a);
      paint(ctx, ellipse(0, len / 2, 6, len / 2), '#4f8a3a', `${o.id}:${i}`, { x: -6, y: 0, w: 12, h: len }, { light: 0.25, strokes: 8, angle: 1.57, length: 5 });
      ctx.restore();
    }
  },
  wallClock(ctx, o) {
    paint(ctx, ellipse(0, 0, 20, 20), '#6a4a2a', o.id + ':rim', { x: -20, y: -20, w: 40, h: 40 }, { light: 0.25, strokes: 8 });
    dab(ctx, ellipse(0, 0, 16, 16), '#f2ead6');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      dab(ctx, ellipse(Math.cos(a) * 13, Math.sin(a) * 13, 1, 1), '#3a2a1a');
    }
    const h = o.hour ?? 10, m = o.minute ?? 10;
    const ha = ((h % 12) / 12) * TAU - Math.PI / 2;
    const ma = (m / 60) * TAU - Math.PI / 2;
    line(ctx, 0, 0, Math.cos(ha) * 8, Math.sin(ha) * 8, '#1a120a', 2.2);
    line(ctx, 0, 0, Math.cos(ma) * 12, Math.sin(ma) * 12, '#1a120a', 1.4);
  },
  butterfly(ctx, o) {
    const c = o.color ?? '#4a7ad0';
    dab(ctx, ellipse(-6, -4, 6, 5), c);
    dab(ctx, ellipse(6, -4, 6, 5), c);
    dab(ctx, ellipse(-5, 4, 4, 4), c);
    dab(ctx, ellipse(5, 4, 4, 4), c);
    dab(ctx, ellipse(0, 0, 1.4, 6), '#1a1a1a');
  },
  snail(ctx, o) {
    dab(ctx, ellipse(4, -2, 9, 3), '#b8a07a');
    ctx.save();
    ctx.strokeStyle = '#7a4a2a';
    ctx.fillStyle = '#c08a4a';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -8, 7, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -8, 3.5, 0, TAU); ctx.stroke();
    ctx.restore();
    line(ctx, 11, -4, 14, -10, '#b8a07a', 1.2);
  },
  bench2(ctx, o) {
    paint(ctx, rect(-40, -24, 80, 7), '#e8e4da', o.id, { x: -40, y: -24, w: 80, h: 7 }, { light: 0.2, strokes: 6 });
    for (const x of [-34, 30]) line(ctx, x, -18, x, 0, '#c8c0b0', 4);
    const rng = makeRng(o.id);
    for (let i = 0; i < 3; i++) dab(ctx, ellipse(range(rng, -30, 30), -26, 3, 2), '#f08a24');
  },
};
