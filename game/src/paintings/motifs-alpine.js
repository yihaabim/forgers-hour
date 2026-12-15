// Alpine motifs for Room III: pines, the inn with its shutters and sign, chimney smoke,
// cows, fence, bench, chapel and wildflowers.

import { paint, dab, line, ellipse, rect, poly } from './paint-shapes.js';
import { makeRng, range } from '../core/seeded-random.js';

export const ALPINE_MOTIFS = {
  pine(ctx, o) {
    paint(ctx, rect(-4, -14, 8, 14), '#4a3020', o.id + ':trunk', { x: -4, y: -14, w: 8, h: 14 }, { light: 0, strokes: 4 });
    const tiers = [[-34, -12, 0], [-28, -40, 1], [-22, -66, 2], [-15, -88, 3]];
    for (const [half, y, i] of tiers) {
      paint(ctx, poly([[half, y], [0, y - 40], [-half, y]]), o.color ?? '#2f5a3a', `${o.id}:${i}`, { x: half, y: y - 40, w: -half * 2, h: 40 }, { angle: 0.9, light: 0.18, length: 9 });
    }
  },
  inn(ctx, o) {
    const w = 170, h = 110;
    paint(ctx, rect(-w / 2, -h, w, h), '#e8dcc4', o.id, { x: -w / 2, y: -h, w, h }, { angle: 1.57, light: 0.22 });
    paint(ctx, rect(-w / 2, -h, w, 40), '#8a5a34', o.id + ':timber', { x: -w / 2, y: -h, w, h: 40 }, { angle: 1.57, light: 0.15 });
    paint(ctx, poly([[-w / 2 - 22, -h + 2], [0, -h - 62], [w / 2 + 22, -h + 2]]), '#5b3424', o.id + ':roof', { x: -w / 2 - 22, y: -h - 62, w: w + 44, h: 64 }, { angle: 0.5, light: 0.18 });
    paint(ctx, rect(38, -h - 58, 16, 36), '#6d625a', o.id + ':chimney', { x: 38, y: -h - 58, w: 16, h: 36 }, { light: 0.1, strokes: 6 });
    const shutter = o.shutters ?? '#3f6b3a';
    for (const x of [-58, -16, 30]) {
      const s = x === -58 && o.leftShutters ? o.leftShutters : shutter;
      dab(ctx, rect(x, -h + 50, 22, 22), '#3a4a5a');
      dab(ctx, rect(x - 8, -h + 50, 7, 22), s);
      dab(ctx, rect(x + 23, -h + 50, 7, 22), s);
      dab(ctx, rect(x - 2, -h + 72, 26, 6), '#6b4026');
      for (let i = 0; i < 4; i++) dab(ctx, ellipse(x + 2 + i * 6, -h + 71, 2.6, 2.6), i % 2 ? '#d94a5a' : '#f2c14a');
    }
    paint(ctx, rect(-12, -38, 24, 38), '#5a3a22', o.id + ':door', { x: -12, y: -38, w: 24, h: 38 }, { light: 0.1, strokes: 8 });
    for (const x of [-58, -16, 30]) dab(ctx, rect(x, -h + 12, 22, 18), '#3a4a5a');
  },
  innSign(ctx, o) {
    line(ctx, 0, 0, 0, -10, '#2a1b10', 2);
    paint(ctx, rect(-20, -26, 40, 18), '#6b2f22', o.id, { x: -20, y: -26, w: 40, h: 18 }, { light: 0.2, strokes: 8 });
    ctx.save();
    ctx.fillStyle = '#f2d38a';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('INN', 0, -13);
    ctx.restore();
  },
  smoke(ctx, o) {
    const rng = makeRng(o.id);
    for (let i = 0; i < 6; i++) {
      dab(ctx, ellipse(i * 7 + range(rng, -3, 3), -i * 14, 8 + i * 2, 6 + i), '#e6e9ee', 0.55 - i * 0.06);
    }
  },
  cow(ctx, o) {
    const body = ellipse(0, -22, 30, 14);
    paint(ctx, body, o.color ?? '#8a5a3a', o.id, { x: -30, y: -36, w: 60, h: 28 }, { angle: 0, light: 0.25, length: 10 });
    for (const x of [-20, -10, 12, 22]) line(ctx, x, -12, x, 0, '#3a2414', 4);
    paint(ctx, ellipse(34, -30, 11, 8), o.color ?? '#8a5a3a', o.id + ':head', { x: 23, y: -38, w: 22, h: 16 }, { light: 0.2, strokes: 6 });
    dab(ctx, ellipse(41, -27, 5, 4), '#e8c4b0');
    line(ctx, 30, -38, 26, -44, '#e8e0cc', 2);
    line(ctx, 38, -38, 42, -44, '#e8e0cc', 2);
    if (o.spots !== false) {
      dab(ctx, ellipse(-8, -26, 7, 5), '#f2ece0', 0.9);
      dab(ctx, ellipse(10, -18, 5, 4), '#f2ece0', 0.9);
    }
    line(ctx, 30, -24, 30, -20, '#3a2414', 1.5);
    dab(ctx, ellipse(30, -16, 5, 5.5), o.bell ?? '#d4aa3a');
  },
  fence(ctx, o) {
    const n = o.count ?? 9;
    const gap = o.gap ?? 30;
    for (let i = 0; i < n; i++) {
      if (o.missing === i) continue;
      paint(ctx, rect(i * gap, -34, 6, 34), '#7a5a3a', `${o.id}:${i}`, { x: i * gap, y: -34, w: 6, h: 34 }, { light: 0.1, strokes: 4 });
    }
    line(ctx, 0, -26, (n - 1) * gap + 6, -26, '#6b4a2e', 4);
    line(ctx, 0, -12, (n - 1) * gap + 6, -12, '#6b4a2e', 4);
  },
  bench(ctx, o) {
    paint(ctx, rect(-26, -18, 52, 6), '#7a4a2a', o.id, { x: -26, y: -18, w: 52, h: 6 }, { light: 0.2, strokes: 6 });
    paint(ctx, rect(-26, -32, 52, 6), '#7a4a2a', o.id + ':back', { x: -26, y: -32, w: 52, h: 6 }, { light: 0.2, strokes: 6 });
    for (const x of [-22, 18]) line(ctx, x, -32, x, 0, '#4a2c18', 3);
  },
  chapel(ctx, o) {
    paint(ctx, rect(-12, -30, 24, 30), '#ece4d4', o.id, { x: -12, y: -30, w: 24, h: 30 }, { light: 0.2, strokes: 6 });
    paint(ctx, rect(-6, -54, 12, 24), '#ece4d4', o.id + ':tower', { x: -6, y: -54, w: 12, h: 24 }, { light: 0.2, strokes: 6 });
    dab(ctx, poly([[-8, -54], [0, -70], [8, -54]]), '#5b3424');
    dab(ctx, poly([[-14, -30], [0, -40], [14, -30]]), '#5b3424');
    dab(ctx, ellipse(0, -46, 2.5, 3), o.bell ?? '#c9a24c');
  },
  wildflowers(ctx, o) {
    const rng = makeRng(o.id);
    for (let i = 0; i < (o.count ?? 14); i++) {
      dab(ctx, ellipse(range(rng, -40, 40), range(rng, -10, 6), 2.4, 2.4), o.color ?? (rng() < 0.5 ? '#f2e6a0' : '#d96a8a'));
    }
  },
  bird(ctx, o) {
    dab(ctx, ellipse(0, -5, 7, 5), o.color ?? '#3a3a48');
    dab(ctx, ellipse(6, -9, 4, 4), o.color ?? '#3a3a48');
    dab(ctx, poly([[10, -9], [15, -8], [10, -7]]), '#e0a030');
    dab(ctx, poly([[-6, -6], [-14, -10], [-12, -3]]), o.color ?? '#3a3a48');
  },
  woodpile(ctx, o) {
    paint(ctx, rect(-30, -34, 60, 4), '#5b3424', o.id + ':roof', { x: -30, y: -34, w: 60, h: 4 }, { light: 0, strokes: 4 });
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 5 - (row === 2 ? 1 : 0); i++) {
        const x = -24 + i * 12 + (row === 2 ? 6 : 0);
        const y = -6 - row * 10;
        dab(ctx, ellipse(x, y, 6, 5), '#9a6a3a');
        dab(ctx, ellipse(x, y, 3, 2.5), '#d8b07a');
      }
    }
  },
  trough(ctx, o) {
    paint(ctx, poly([[-30, -18], [30, -18], [26, 0], [-26, 0]]), '#7a5a3a', o.id, { x: -30, y: -18, w: 60, h: 18 }, { light: 0.2, strokes: 8 });
    dab(ctx, rect(-27, -18, 54, 4), '#6a9ac0', 0.9);
    line(ctx, -16, -18, -16, -40, '#5a4632', 3);
    line(ctx, -16, -40, -6, -40, '#5a4632', 3);
    line(ctx, -6, -40, -6, -32, '#8ab0c8', 1.5, 0.8);
  },
  hayBale(ctx, o) {
    paint(ctx, ellipse(0, -14, 18, 14), '#d8b45a', o.id, { x: -18, y: -28, w: 36, h: 28 }, { light: 0.3, angle: 0.4, length: 8 });
    ctx.save();
    ctx.strokeStyle = 'rgba(120,80,20,0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, -14, 10, 8, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  },
  path(ctx, o) {
    paint(ctx, poly([[-10, 0], [10, 0], [70, 182], [-30, 182]]), '#c9b48a', o.id, { x: -30, y: 0, w: 100, h: 182 }, { angle: 1.2, light: 0.08 });
  },
};
