// Harbour motifs for Room II: quay houses, lighthouse, sailing boats, rowboat,
// buoy, gulls, crates, pier posts and pennants.

import { paint, dab, line, glow, ellipse, rect, poly } from './paint-shapes.js';
import { shade } from '../core/paint-color.js';

export const HARBOUR_MOTIFS = {
  quay(ctx, o) {
    paint(ctx, rect(0, 0, 300, 44), '#6d6258', o.id, { x: 0, y: 0, w: 300, h: 44 }, { angle: 0, length: 20, light: 0.12 });
    ctx.save();
    ctx.strokeStyle = 'rgba(30,22,16,0.45)';
    for (let x = 0; x < 300; x += 28) { ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x, 44); ctx.stroke(); }
    ctx.restore();
    paint(ctx, rect(0, 44, 300, 10), '#2e2a2a', o.id + ':wet', { x: 0, y: 44, w: 300, h: 10 }, { light: 0 });
  },
  house(ctx, o) {
    const w = o.w ?? 50, h = o.h ?? 80;
    paint(ctx, rect(-w / 2, -h, w, h), o.color ?? '#d9b48c', o.id, { x: -w / 2, y: -h, w, h }, { angle: 1.5, light: 0.18 });
    paint(ctx, poly([[-w / 2 - 4, -h], [0, -h - (o.pitch ?? 26)], [w / 2 + 4, -h]]), o.roof ?? '#9a4a32', o.id + ':roof', { x: -w / 2 - 4, y: -h - 30, w: w + 8, h: 30 }, { angle: 0.6, light: 0.15 });
    const lit = o.lit ?? [true, true];
    [-w / 4, w / 4].forEach((x, i) => {
      dab(ctx, rect(x - 6, -h + 16, 12, 14), lit[i] ? '#f6c56a' : '#2e3548');
      if (lit[i]) glow(ctx, x, -h + 23, 16, '255,200,110', 0.35);
    });
    paint(ctx, rect(-7, -26, 14, 26), o.door ?? '#3b5a7a', o.id + ':door', { x: -7, y: -26, w: 14, h: 26 }, { light: 0.1, strokes: 8 });
  },
  rock(ctx, o) {
    paint(ctx, poly([[-70, 0], [-56, -26], [-20, -40], [24, -38], [58, -20], [76, 0]]), '#4a4440', o.id, { x: -70, y: -40, w: 146, h: 40 }, { light: 0.2, angle: 0.4 });
  },
  lighthouse(ctx, o) {
    const tower = poly([[-18, 0], [-12, -130], [12, -130], [18, 0]]);
    paint(ctx, tower, '#efe8dc', o.id, { x: -18, y: -130, w: 36, h: 130 }, { angle: 1.57, light: 0.3 });
    const stripe = o.stripe ?? '#b23a2e';
    for (const [y0, y1] of [[-24, -44], [-68, -88], [-108, -122]]) {
      const k0 = 18 - ((-y0) / 130) * 6, k1 = 18 - ((-y1) / 130) * 6;
      paint(ctx, poly([[-k0, y0], [-k1, y1], [k1, y1], [k0, y0]]), stripe, `${o.id}:s${y0}`, { x: -18, y: y1, w: 36, h: y0 - y1 }, { light: 0.25, strokes: 14 });
    }
    paint(ctx, rect(-15, -144, 30, 14), '#2c2c34', o.id + ':gallery', { x: -15, y: -144, w: 30, h: 14 }, { light: 0 });
    dab(ctx, rect(-9, -142, 18, 10), '#ffe29a');
    glow(ctx, 0, -137, 60, '255,226,150', 0.55);
    paint(ctx, poly([[-15, -144], [0, -160], [15, -144]]), '#2c2c34', o.id + ':cap', { x: -15, y: -160, w: 30, h: 16 }, { light: 0 });
    if (o.door !== false) dab(ctx, rect(-5, -16, 10, 16), '#3a2a20');
  },
  sailboat(ctx, o) {
    const hull = (c) => { c.moveTo(-50, -12); c.lineTo(50, -12); c.quadraticCurveTo(40, 6, 30, 6); c.lineTo(-34, 6); c.quadraticCurveTo(-44, 4, -50, -12); c.closePath(); };
    paint(ctx, hull, o.hull ?? '#4b2f22', o.id + ':hull', { x: -50, y: -12, w: 100, h: 18 }, { angle: 0, light: 0.2 });
    line(ctx, 0, -12, 0, -112, '#2a1b10', 3);
    paint(ctx, poly([[3, -108], [3, -18], [52, -20]]), o.sail ?? '#efe0c4', o.id + ':sail', { x: 3, y: -108, w: 50, h: 90 }, { angle: 1.2, light: 0.3 });
    paint(ctx, poly([[-3, -96], [-3, -20], [-40, -22]]), shade(o.sail ?? '#efe0c4', -0.06), o.id + ':jib', { x: -40, y: -96, w: 37, h: 76 }, { angle: 1.2, light: 0.25 });
    if (o.pennant) dab(ctx, poly([[0, -112], [22, -107], [0, -102]]), o.pennant);
    if (o.secondPennant) dab(ctx, poly([[0, -98], [-30, -91], [0, -84]]), o.secondPennant);
  },
  rowboat(ctx, o) {
    const hull = (c) => { c.moveTo(-32, -8); c.lineTo(32, -8); c.quadraticCurveTo(26, 6, 18, 6); c.lineTo(-20, 6); c.quadraticCurveTo(-28, 4, -32, -8); c.closePath(); };
    paint(ctx, hull, o.color ?? '#a8432e', o.id, { x: -32, y: -8, w: 64, h: 14 }, { angle: 0, light: 0.25 });
    if (o.oar !== false) {
      line(ctx, -10, -8, -30, -26, '#5a3a22', 3);
      dab(ctx, ellipse(-32, -28, 4, 7), '#7a5232');
    }
  },
  buoy(ctx, o) {
    paint(ctx, poly([[-9, 0], [-6, -22], [6, -22], [9, 0]]), o.color ?? '#c83b2c', o.id, { x: -9, y: -22, w: 18, h: 22 }, { light: 0.3, strokes: 8 });
    dab(ctx, rect(-7, -14, 14, 5), '#f2ede0');
    dab(ctx, ellipse(0, 1, 13, 3), 'rgba(255,255,255,0.25)');
  },
  gull(ctx, o) {
    ctx.save();
    ctx.strokeStyle = o.color ?? '#f4efe8';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-6, -7, 0, 0); ctx.quadraticCurveTo(6, -7, 12, 0);
    ctx.stroke();
    ctx.restore();
  },
  crate(ctx, o) {
    const n = o.count ?? 1;
    for (let i = 0; i < n; i++) {
      const x = i * 22 - (n - 1) * 11;
      paint(ctx, rect(x - 10, -20, 20, 20), o.color ?? '#8a6038', `${o.id}:${i}`, { x: x - 10, y: -20, w: 20, h: 20 }, { light: 0.2, strokes: 8 });
      line(ctx, x - 10, -20, x + 10, 0, '#4a3018', 1.2, 0.7);
    }
  },
  posts(ctx, o) {
    const n = o.count ?? 4;
    for (let i = 0; i < n; i++) paint(ctx, rect(i * 24, -40, 8, 52), '#3a2a1e', `${o.id}:${i}`, { x: i * 24, y: -40, w: 8, h: 52 }, { light: 0.15, strokes: 6 });
    line(ctx, 0, -34, (n - 1) * 24 + 8, -34, '#5a4632', 4);
  },
};
