// Backdrops: the skies, walls, seas, meadows and floors every painting is laid on.
// They fill the whole 576 x 432 canvas and are never the forger's target.

import { brushFill } from './brush-texture.js';
import { makeRng, range } from '../core/seeded-random.js';
import { blend, shade } from '../core/paint-color.js';
import { paint, rect, poly, dab, glow, ellipse, TAU } from './paint-shapes.js';

const W = 576;
const H = 432;

function bands(ctx, seed, top, bottom, y0, y1, steps = 14, angle = 0) {
  for (let i = 0; i < steps; i++) {
    const a = y0 + ((y1 - y0) * i) / steps;
    const b = y0 + ((y1 - y0) * (i + 1)) / steps + 1;
    const color = blend(top, bottom, i / (steps - 1));
    brushFill(ctx, rect(0, a, W, b - a), color, `${seed}:${i}`, { x: 0, y: a, w: W, h: b - a }, { angle, length: 34, jitter: 0.08, width: 4, strokes: 70 });
  }
}

export const BACKDROPS = {
  umberWall(ctx, o) {
    bands(ctx, o.id, '#4a3424', '#22160d', 0, H, 12, -1.2);
    glow(ctx, 120, 120, 260, '255,196,120', 0.18);
  },
  duskSky(ctx, o) {
    bands(ctx, o.id, '#5a3f78', '#f4b77c', 0, o.horizon ?? 230, 16, 0);
  },
  daySky(ctx, o) {
    bands(ctx, o.id, '#6f9fd0', '#d8e8ef', 0, o.horizon ?? 240, 14, 0);
  },
  nightSky(ctx, o) {
    bands(ctx, o.id, '#0d1330', '#2b2346', 0, o.horizon ?? 260, 12, 0);
    const rng = makeRng(o.id + ':stars');
    for (let i = 0; i < (o.stars ?? 40); i++) {
      const x = rng() * W;
      const y = rng() * (o.horizon ?? 260) * 0.8;
      dab(ctx, ellipse(x, y, 0.9 + rng(), 0.9 + rng()), '#fff4d6', range(rng, 0.4, 0.9));
    }
  },
  sea(ctx, o) {
    const top = o.y0 ?? 226;
    bands(ctx, o.id, '#3d6f86', '#173548', top, H, 10, 0.02);
    const rng = makeRng(o.id + ':glints');
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 90; i++) {
      const y = top + Math.pow(rng(), 1.6) * (H - top);
      const x = rng() * W;
      ctx.strokeStyle = rng() < 0.6 ? 'rgba(255,214,160,0.45)' : 'rgba(200,230,240,0.3)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 8 + rng() * 18, y);
      ctx.stroke();
    }
    ctx.restore();
  },
  meadow(ctx, o) {
    const top = o.y0 ?? 250;
    bands(ctx, o.id, '#7fa35a', '#3f6a30', top, H, 10, -0.3);
    const rng = makeRng(o.id + ':blades');
    ctx.save();
    for (let i = 0; i < 160; i++) {
      const x = rng() * W;
      const y = top + 10 + rng() * (H - top);
      ctx.strokeStyle = shade('#4f7d36', range(rng, -0.3, 0.25));
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + range(rng, -3, 3), y - range(rng, 4, 9));
      ctx.stroke();
    }
    ctx.restore();
  },
  mountains(ctx, o) {
    const peaks = [
      [[-20, 240], [90, 120], [170, 200], [250, 96], [350, 210], [440, 110], [600, 230], [600, 260], [-20, 260]],
    ];
    for (const pts of peaks) paint(ctx, poly(pts), '#7d86a6', o.id, { x: -20, y: 90, w: 620, h: 170 }, { angle: 1.1, length: 22, light: 0.15 });
    const caps = [
      [[90, 120], [112, 150], [98, 146], [82, 158], [70, 144]],
      [[250, 96], [278, 134], [262, 128], [246, 142], [228, 126]],
      [[440, 110], [466, 146], [450, 140], [434, 152], [420, 136]],
    ];
    caps.forEach((pts, i) => paint(ctx, poly(pts), '#f1f2f6', `${o.id}:cap${i}`, { x: 60, y: 90, w: 420, h: 70 }, { light: 0.1, length: 6 }));
    paint(ctx, poly([[-20, 250], [120, 205], [260, 232], [420, 198], [600, 236], [600, 270], [-20, 270]]), '#6f9150', o.id + ':hills', { x: -20, y: 195, w: 620, h: 75 }, { angle: 0.2, light: 0.12 });
  },
  rooftops(ctx, o) {
    const pts = [[0, 250], [0, 170], [40, 170], [40, 150], [70, 130], [100, 150], [100, 175], [160, 175], [160, 140], [200, 140], [200, 180], [260, 180], [280, 150], [300, 180], [360, 180], [360, 130], [380, 120], [400, 130], [400, 175], [470, 175], [470, 155], [520, 155], [520, 180], [576, 180], [576, 250]];
    paint(ctx, poly(pts), '#1c1a2e', o.id, { x: 0, y: 120, w: W, h: 130 }, { light: 0, jitter: 0.1 });
    const rng = makeRng(o.id + ':windows');
    for (let i = 0; i < 14; i++) {
      const x = 10 + rng() * 550;
      const y = 185 + rng() * 40;
      dab(ctx, rect(x, y, 6, 8), '#f0b75a', 0.7);
    }
  },
  marketGround(ctx, o) {
    bands(ctx, o.id, '#3a2d2a', '#1d1615', o.y0 ?? 330, H, 6, 0);
  },
  glasshouse(ctx, o) {
    bands(ctx, o.id, o.top ?? '#bfd8c5', o.bottom ?? '#e7efdf', 0, 330, 10, 1.5);
    ctx.save();
    ctx.strokeStyle = '#f7f4ea';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(288, 300, 300, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.restore();
  },
  tiledFloor(ctx, o) {
    const top = o.y0 ?? 322;
    brushFill(ctx, rect(0, top, W, H - top), '#8a4a30', o.id + ':grout', { x: 0, y: top, w: W, h: H - top }, { strokes: 30 });
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      const ya = top + ((H - top) * Math.pow(r / rows, 1.3));
      const yb = top + ((H - top) * Math.pow((r + 1) / rows, 1.3));
      const cols = 12;
      for (let c = 0; c < cols; c++) {
        const spread = (k, y) => 288 + (k * (W / cols) - 288) * (0.75 + 0.45 * ((y - top) / (H - top)));
        const pts = [[spread(c, ya), ya], [spread(c + 1, ya), ya], [spread(c + 1, yb), yb], [spread(c, yb), yb]];
        const pig = (r + c) % 2 === 0 ? '#b5653f' : '#e6d6b8';
        paint(ctx, poly(pts), pig, `${o.id}:${r}:${c}`, { x: pts[0][0], y: ya, w: pts[2][0] - pts[0][0] + 20, h: yb - ya }, { light: 0, strokes: 12, length: 10 });
      }
    }
  },
  sun(ctx, o) {
    glow(ctx, 0, 0, 70, '255,214,140', 0.5);
    paint(ctx, ellipse(0, 0, 26, 26), o.color ?? '#ffd88a', o.id, { x: -26, y: -26, w: 52, h: 52 }, { light: 0.1, length: 8 });
  },
  moon(ctx, o) {
    glow(ctx, 0, 0, 50, '220,230,255', 0.35);
    dab(ctx, ellipse(0, 0, 18, 18), '#f3edd6');
    dab(ctx, ellipse(7, -4, 15, 15), o.shadow ?? '#1b2040', o.crescent ? 1 : 0);
  },
  cloud(ctx, o) {
    const lobes = [[-30, 4, 24, 14], [0, -6, 26, 18], [30, 4, 24, 14], [8, 8, 34, 12]];
    lobes.forEach(([x, y, rx, ry], i) => paint(ctx, ellipse(x, y, rx, ry), o.color ?? '#f6e6d6', `${o.id}:${i}`, { x: x - rx, y: y - ry, w: rx * 2, h: ry * 2 }, { light: 0.12, length: 10, angle: 0 }));
  },
  star(ctx, o) {
    glow(ctx, 0, 0, 9, '255,240,200', 0.6);
    ctx.save();
    ctx.fillStyle = '#fff6da';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? 5 : 1.6;
      const a = (i / 8) * TAU - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },
};
