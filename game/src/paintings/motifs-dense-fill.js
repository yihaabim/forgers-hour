// Fill motifs that keep the paintings dense: no wide empty sky, wall or ground. A hot
// air balloon, a flock, distant chalets and hens for the Alpine Inn; lit townhouses,
// cobbles, a street lamp, puddles and baskets for the night market; garlands, hanging
// baskets, plant shelves, a rose trellis and potted geraniums for the Orangery.

import { paint, dab, line, ellipse, rect, poly, TAU } from './paint-shapes.js';
import { makeRng, range } from '../core/seeded-random.js';

function flowerCluster(ctx, rng, cx, cy, n, spread, colours) {
  for (let i = 0; i < n; i++) {
    const x = cx + range(rng, -spread, spread);
    const y = cy + range(rng, -spread * 0.6, spread * 0.6);
    dab(ctx, ellipse(x, y, 3.2, 3.2), colours[i % colours.length]);
    dab(ctx, ellipse(x, y, 1.1, 1.1), '#ffe9a0');
  }
}

export const DENSE_FILL_MOTIFS = {
  balloon(ctx, o) {
    const stripes = o.stripes ?? ['#c8402e', '#f2c84a', '#2f6a9a', '#f2ead6'];
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, -40, 26, 30, 0, 0, TAU);
      ctx.clip();
      dab(ctx, rect(-26 + i * 9, -72, 9, 64), stripes[i % stripes.length]);
      ctx.restore();
    }
    dab(ctx, poly([[-18, -20], [18, -20], [8, -4], [-8, -4]]), stripes[0]);
    line(ctx, -8, -4, -6, 8, '#5a3a22', 1);
    line(ctx, 8, -4, 6, 8, '#5a3a22', 1);
    paint(ctx, rect(-7, 8, 14, 10), '#8a5a2a', o.id + ':basket', { x: -7, y: 8, w: 14, h: 10 }, { light: 0.2, strokes: 4 });
  },
  flock(ctx, o) {
    const rng = makeRng(o.id);
    ctx.save();
    ctx.strokeStyle = o.color ?? '#3a3a48';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < (o.count ?? 6); i++) {
      const x = range(rng, -50, 50);
      const y = range(rng, -14, 14);
      const w = range(rng, 5, 8);
      ctx.beginPath();
      ctx.moveTo(x - w, y - 2);
      ctx.quadraticCurveTo(x - w / 2, y - 5, x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y - 2);
      ctx.stroke();
    }
    ctx.restore();
  },
  chalet(ctx, o) {
    paint(ctx, rect(-18, -16, 36, 16), o.color ?? '#efe2c8', o.id, { x: -18, y: -16, w: 36, h: 16 }, { light: 0.25, strokes: 5 });
    dab(ctx, poly([[-24, -14], [0, -32], [24, -14]]), o.roof ?? '#7a3a26');
    dab(ctx, rect(-11, -11, 6, 6), '#3a4a62');
    dab(ctx, rect(5, -11, 6, 6), '#3a4a62');
  },
  hen(ctx, o) {
    dab(ctx, ellipse(0, -8, 9, 7), o.color ?? '#f2ead6');
    dab(ctx, ellipse(8, -15, 4.5, 4.5), o.color ?? '#f2ead6');
    dab(ctx, poly([[-8, -10], [-15, -18], [-12, -6]]), o.color ?? '#f2ead6');
    dab(ctx, ellipse(8, -20, 2.4, 2), '#c8302a');
    dab(ctx, poly([[12, -15], [16, -14], [12, -13]]), '#e0a030');
    line(ctx, -2, -1, -2, 3, '#d08a2a', 1.2);
    line(ctx, 3, -1, 3, 3, '#d08a2a', 1.2);
  },
  flowerPatch(ctx, o) {
    const rng = makeRng(o.id);
    flowerCluster(ctx, rng, 0, 0, o.count ?? 14, o.spread ?? 26, o.colours ?? ['#e8d84a', '#f2f2f2', '#d0607a', '#8a6ad0']);
  },
  townhouses(ctx, o) {
    const rng = makeRng(o.id);
    let x = 0;
    const wall = ['#3a2c3a', '#2e2a40', '#43302c', '#30343e'];
    let i = 0;
    while (x < 576) {
      const w = range(rng, 54, 82);
      const top = (o.y ?? 150) + range(rng, -12, 20);
      const bottom = o.bottom ?? 292;
      paint(ctx, rect(x, top, w - 3, bottom - top), wall[i % wall.length], `${o.id}:${i}`, { x, y: top, w, h: bottom - top }, { light: 0.12, strokes: 10 });
      dab(ctx, poly([[x - 3, top], [x + w / 2, top - range(rng, 10, 22)], [x + w, top]]), '#1e1826');
      for (let wy = top + 12; wy < bottom - 24; wy += 26) {
        for (let wx = x + 10; wx < x + w - 18; wx += 20) {
          const lit = rng() < 0.62;
          dab(ctx, rect(wx, wy, 10, 13), lit ? '#ffcf72' : '#1a1622', lit ? 0.92 : 1);
          if (lit) dab(ctx, rect(wx, wy + 6, 10, 1.4), '#8a5a2a', 0.8);
        }
      }
      x += w;
      i++;
    }
  },
  cobbles(ctx, o) {
    const rng = makeRng(o.id);
    const top = o.y0 ?? 330;
    for (let i = 0; i < (o.count ?? 260); i++) {
      const y = range(rng, top, 432);
      const k = (y - top) / (432 - top);
      const x = rng() * 576;
      const rx = 4 + k * 6;
      dab(ctx, ellipse(x, y, rx, rx * 0.45), rng() < 0.5 ? '#4a3a34' : '#55443a', 0.75);
      dab(ctx, ellipse(x - rx * 0.2, y - rx * 0.12, rx * 0.5, rx * 0.16), '#8a6a52', 0.35);
    }
  },
  streetLamp(ctx, o) {
    const h = o.h ?? 150;
    paint(ctx, rect(-3, -h, 6, h), '#2a2a2e', o.id, { x: -3, y: -h, w: 6, h }, { light: 0.15, strokes: 4 });
    ctx.save();
    const g = ctx.createRadialGradient(0, -h - 10, 0, 0, -h - 10, 46);
    g.addColorStop(0, 'rgba(255,220,140,0.55)');
    g.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(-46, -h - 56, 92, 92);
    ctx.restore();
    dab(ctx, poly([[-10, -h], [10, -h], [7, -h - 20], [-7, -h - 20]]), '#ffe2a0');
    dab(ctx, poly([[-12, -h - 20], [12, -h - 20], [0, -h - 30]]), '#2a2a2e');
    dab(ctx, rect(-12, -h, 24, 4), '#2a2a2e');
  },
  puddle(ctx, o) {
    dab(ctx, ellipse(0, 0, o.w ?? 40, (o.w ?? 40) * 0.22), '#2a2a3e', 0.85);
    dab(ctx, ellipse(-6, -1, (o.w ?? 40) * 0.5, 2), '#ffcf72', 0.45);
    dab(ctx, ellipse(10, 2, (o.w ?? 40) * 0.25, 1.4), '#f2e8d0', 0.35);
  },
  basket(ctx, o) {
    paint(ctx, poly([[-20, -18], [20, -18], [15, 0], [-15, 0]]), '#a8783a', o.id, { x: -20, y: -18, w: 40, h: 18 }, { light: 0.25, strokes: 6 });
    for (let y = -14; y < 0; y += 4) line(ctx, -18 + (y + 18) * 0.25, y, 18 - (y + 18) * 0.25, y, '#6a4a22', 0.8, 0.7);
    const rng = makeRng(o.id + ':fruit');
    for (let i = 0; i < 6; i++) dab(ctx, ellipse(range(rng, -14, 14), -20 - range(rng, 0, 5), 5, 5), o.fruit ?? '#e06a2a');
  },
  garland(ctx, o) {
    const rng = makeRng(o.id);
    const y = o.y ?? 12;
    for (let x = 0; x <= 576; x += 6) {
      const sag = Math.sin((x / 96) * Math.PI) ** 2 * 12;
      dab(ctx, ellipse(x, y + sag + range(rng, -3, 3), 6, 3.6), rng() < 0.5 ? '#3f6a34' : '#4f8a3a');
      if (rng() < 0.12) dab(ctx, ellipse(x, y + sag + 5, 3.4, 3.4), o.bloom ?? '#e86a5a');
    }
  },
  hangingBasket(ctx, o) {
    const drop = o.drop ?? 50;
    line(ctx, 0, -drop, -12, 0, '#6a5a3a', 1);
    line(ctx, 0, -drop, 12, 0, '#6a5a3a', 1);
    const rng = makeRng(o.id);
    for (let i = 0; i < 9; i++) {
      const x = range(rng, -18, 18);
      paint(ctx, ellipse(x, 6 + range(rng, 0, 22), 3.5, 10), '#4f8a3a', `${o.id}:t${i}`, { x: x - 4, y: 0, w: 8, h: 34 }, { light: 0.2, strokes: 3 });
    }
    paint(ctx, poly([[-17, 0], [17, 0], [11, 12], [-11, 12]]), '#8a5a2a', o.id + ':pot', { x: -17, y: 0, w: 34, h: 12 }, { light: 0.25, strokes: 5 });
    flowerCluster(ctx, rng, 0, -2, 10, 15, o.colours ?? ['#e8406a', '#f2f2f2', '#e86a2a']);
  },
  plantShelf(ctx, o) {
    const n = o.count ?? 4;
    const w = o.w ?? 84;
    paint(ctx, rect(-w / 2, 0, w, 6), '#8a5a32', o.id, { x: -w / 2, y: 0, w, h: 6 }, { light: 0.2, strokes: 5 });
    line(ctx, -w / 2 + 8, 6, -w / 2 + 8, 16, '#6a4422', 3);
    line(ctx, w / 2 - 8, 6, w / 2 - 8, 16, '#6a4422', 3);
    const rng = makeRng(o.id + ':pots');
    const step = w / n;
    for (let i = 0; i < n; i++) {
      if (o.missing === i) continue;
      const x = -w / 2 + step * (i + 0.5);
      paint(ctx, poly([[x - 8, 0], [x - 10, -14], [x + 10, -14], [x + 8, 0]]), '#b8603a', `${o.id}:p${i}`, { x: x - 10, y: -14, w: 20, h: 14 }, { light: 0.3, strokes: 4 });
      dab(ctx, ellipse(x, -22, 10, 8), '#3f6a34');
      flowerCluster(ctx, rng, x, -26, 4, 6, [i % 2 ? '#e8406a' : '#d8302a']);
    }
  },
  trellis(ctx, o) {
    const w = o.w ?? 70, h = o.h ?? 100;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    ctx.strokeStyle = '#efe6d2'; ctx.lineWidth = 2;
    for (let k = -h; k <= w + h; k += 14) {
      ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + h, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(k + h, 0); ctx.lineTo(k, h); ctx.stroke();
    }
    ctx.restore();
    const rng = makeRng(o.id);
    for (let i = 0; i < 26; i++) {
      const x = range(rng, 4, w - 4), y = range(rng, h * 0.2, h);
      dab(ctx, ellipse(x, y, 5, 3.4), rng() < 0.5 ? '#3f6a34' : '#5a8a3a');
    }
    flowerCluster(ctx, rng, w / 2, h * 0.55, 12, w * 0.42, ['#d8302a', '#e8506a', '#f2a0a8']);
  },
  geranium(ctx, o) {
    paint(ctx, poly([[-14, 0], [-17, -22], [17, -22], [14, 0]]), o.pot ?? '#b8603a', o.id, { x: -17, y: -22, w: 34, h: 22 }, { light: 0.3, strokes: 5 });
    dab(ctx, rect(-18, -25, 36, 5), '#9a4e2e');
    const rng = makeRng(o.id + ':leaves');
    for (let i = 0; i < 9; i++) dab(ctx, ellipse(range(rng, -16, 16), -30 - range(rng, 0, 16), 7, 5), rng() < 0.5 ? '#3f6a34' : '#4f7a3a');
    flowerCluster(ctx, rng, 0, -42, 9, 13, o.colours ?? ['#d8302a', '#e8406a']);
  },
};
