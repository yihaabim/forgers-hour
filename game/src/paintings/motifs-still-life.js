// Still-life motifs for Room I: table, linen, jug, vase and tulips, fruit, candle,
// glass, bread, knife, key, book, teacup, grapes and the small things a forger plants.
// Origin is where the object rests; y grows downward, so the object rises into -y.

import { paint, dab, ink, line, glow, ellipse, rect, poly, TAU } from './paint-shapes.js';
import { shade } from '../core/paint-color.js';

export const STILL_LIFE_MOTIFS = {
  casement(ctx, o) {
    const w = 150, h = 165;
    paint(ctx, rect(0, 0, w, h), '#3c4f78', o.id, { x: 0, y: 0, w, h }, { angle: 0, light: 0.25 });
    paint(ctx, rect(0, h * 0.62, w, h * 0.38), '#5f6c8e', o.id + ':hill', { x: 0, y: h * 0.62, w, h: h * 0.38 }, { light: 0 });
    const frame = '#2a1b10';
    ctx.save();
    ctx.strokeStyle = frame;
    ctx.lineWidth = 9;
    ctx.strokeRect(0, 0, w, h);
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (o.bars !== false) {
      ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
      ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
    }
    ctx.stroke();
    ctx.restore();
  },
  table(ctx, o) {
    paint(ctx, rect(0, 0, 576, 62), '#7a4b2b', o.id + ':top', { x: 0, y: 0, w: 576, h: 62 }, { angle: 0, length: 40, light: 0.1 });
    paint(ctx, rect(0, 62, 576, 90), '#4a2c18', o.id + ':apron', { x: 0, y: 62, w: 576, h: 90 }, { angle: 0, length: 40, light: 0 });
    line(ctx, 0, 62, 576, 62, '#2a170b', 3, 0.8);
    ctx.save();
    ctx.strokeStyle = 'rgba(20,10,4,0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 80, 150, 44);
    ctx.restore();
    if (o.knob !== false) {
      dab(ctx, ellipse(135, 102, 6, 6), '#c9a24c');
      dab(ctx, ellipse(133, 100, 2, 2), '#fff1c0', 0.8);
    }
  },
  linen(ctx, o) {
    const pts = [[0, 0], [270, -6], [282, 150], [210, 140], [150, 152], [70, 138], [10, 150]];
    paint(ctx, poly(pts), '#e8e0cf', o.id, { x: 0, y: -6, w: 282, h: 158 }, { angle: 1.5, length: 26, light: 0.25 });
    ctx.save();
    ctx.strokeStyle = 'rgba(120,105,80,0.35)';
    ctx.lineWidth = 2;
    for (const x of [70, 150, 210]) {
      ctx.beginPath();
      ctx.moveTo(x, 66);
      ctx.quadraticCurveTo(x + 6, 110, x, 146);
      ctx.stroke();
    }
    ctx.restore();
  },
  jug(ctx, o) {
    const body = (c) => {
      c.moveTo(-34, 0);
      c.bezierCurveTo(-52, -40, -48, -86, -24, -104);
      c.lineTo(-22, -122);
      c.lineTo(22, -126);
      c.lineTo(24, -104);
      c.bezierCurveTo(48, -86, 52, -40, 34, 0);
      c.closePath();
    };
    paint(ctx, body, o.color ?? '#a8693a', o.id, { x: -52, y: -126, w: 104, h: 126 }, { angle: 1.4, light: 0.32 });
    ctx.save();
    ctx.strokeStyle = shade(o.color ?? '#a8693a', -0.35);
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(38, -92);
    ctx.bezierCurveTo(76, -92, 74, -40, 40, -34);
    ctx.stroke();
    ctx.restore();
    paint(ctx, poly([[-24, -122], [-40, -132], [-20, -128]]), shade(o.color ?? '#a8693a', -0.1), o.id + ':lip', { x: -40, y: -132, w: 20, h: 10 }, { light: 0 });
    dab(ctx, ellipse(-22, -70, 5, 18), '#fff2d0', 0.35);
  },
  vase(ctx, o) {
    const body = (c) => {
      c.moveTo(-16, 0);
      c.bezierCurveTo(-38, -24, -36, -56, -12, -72);
      c.lineTo(-10, -92);
      c.lineTo(10, -92);
      c.lineTo(12, -72);
      c.bezierCurveTo(36, -56, 38, -24, 16, 0);
      c.closePath();
    };
    paint(ctx, body, o.color ?? '#3d5f8a', o.id, { x: -38, y: -92, w: 76, h: 92 }, { angle: 1.5, light: 0.35 });
    dab(ctx, ellipse(-14, -40, 4, 14), '#e8f0ff', 0.35);
  },
  tulip(ctx, o) {
    const h = o.stem ?? 120;
    ctx.save();
    ctx.strokeStyle = '#4c6b2f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(o.lean ?? 0, -h * 0.5, (o.lean ?? 0) * 1.4, -h);
    ctx.stroke();
    ctx.restore();
    paint(ctx, poly([[0, -h * 0.35], [-16, -h * 0.55], [-4, -h * 0.5]]), '#557a33', o.id + ':leaf', { x: -16, y: -h * 0.6, w: 20, h: 30 }, { light: 0 });
    const hx = (o.lean ?? 0) * 1.4;
    const head = (c) => {
      c.moveTo(hx - 11, -h);
      c.quadraticCurveTo(hx - 13, -h - 22, hx - 6, -h - 26);
      c.lineTo(hx, -h - 18);
      c.lineTo(hx + 6, -h - 26);
      c.quadraticCurveTo(hx + 13, -h - 22, hx + 11, -h);
      c.quadraticCurveTo(hx, -h + 7, hx - 11, -h);
      c.closePath();
    };
    paint(ctx, head, o.color ?? '#c0392b', o.id, { x: hx - 13, y: -h - 26, w: 26, h: 33 }, { light: 0.3, length: 8 });
  },
  bowl(ctx, o) {
    const body = (c) => {
      c.moveTo(-70, -22);
      c.quadraticCurveTo(-64, 6, -20, 6);
      c.lineTo(20, 6);
      c.quadraticCurveTo(64, 6, 70, -22);
      c.closePath();
    };
    paint(ctx, body, o.color ?? '#7f8a8c', o.id, { x: -70, y: -22, w: 140, h: 28 }, { angle: 0, light: 0.35 });
    dab(ctx, ellipse(0, -22, 70, 7), shade(o.color ?? '#7f8a8c', -0.35));
  },
  fruit(ctx, o) {
    const r = o.r ?? 18;
    const shape = o.pear ? (c) => {
      c.moveTo(0, -r * 1.9);
      c.bezierCurveTo(r * 0.6, -r * 1.9, r * 0.5, -r * 1.1, r, -r * 0.6);
      c.bezierCurveTo(r * 1.4, 0, -r * 1.4, 0, -r, -r * 0.6);
      c.bezierCurveTo(-r * 0.5, -r * 1.1, -r * 0.6, -r * 1.9, 0, -r * 1.9);
      c.closePath();
    } : ellipse(0, -r, r * 1.05, r);
    paint(ctx, shape, o.color ?? '#d9b13b', o.id, { x: -r * 1.4, y: -r * 2, w: r * 2.8, h: r * 2 }, { light: 0.38, length: 9 });
    const top = o.pear ? -r * 1.9 : -r * 2;
    line(ctx, 0, top + 2, 3, top - 7, '#4a3018', 2.2);
    if (o.leaf) paint(ctx, poly([[3, top - 4], [16, top - 12], [8, top - 2]]), '#5d7c2e', o.id + ':leaf', { x: 3, y: top - 12, w: 13, h: 10 }, { light: 0 });
  },
  cherries(ctx, o) {
    line(ctx, -6, -8, 2, -26, '#4a3018', 1.6);
    line(ctx, 7, -7, 2, -26, '#4a3018', 1.6);
    dab(ctx, ellipse(-6, -5, 6, 6), '#8e1424');
    dab(ctx, ellipse(7, -4, 6, 6), '#a3192c');
    dab(ctx, ellipse(-8, -7, 1.6, 1.6), '#ffd6d6', 0.8);
  },
  grapes(ctx, o) {
    const spots = [[0, -30], [-10, -22], [10, -22], [-14, -12], [0, -12], [14, -12], [-8, -2], [8, -2], [0, 8]];
    spots.forEach(([x, y], i) => {
      paint(ctx, ellipse(x, y, 8, 8), o.color ?? '#4d2a5c', `${o.id}:${i}`, { x: x - 8, y: y - 8, w: 16, h: 16 }, { light: 0.35, strokes: 8, length: 5 });
    });
    line(ctx, 0, -38, 4, -48, '#4a3018', 2);
  },
  candle(ctx, o) {
    paint(ctx, poly([[-22, 0], [22, 0], [12, -8], [5, -12], [-5, -12], [-12, -8]]), '#b88a3a', o.id + ':holder', { x: -22, y: -12, w: 44, h: 12 }, { light: 0.4 });
    paint(ctx, rect(-7, -78, 14, 66), '#efe5c8', o.id, { x: -7, y: -78, w: 14, h: 66 }, { angle: 1.57, light: 0.3, length: 10 });
    line(ctx, 0, -78, 0, -84, '#2a1b10', 1.5);
    if (o.lit !== false) {
      glow(ctx, 0, -94, 46, '255,200,110', 0.55);
      dab(ctx, (c) => { c.moveTo(0, -108); c.quadraticCurveTo(8, -92, 0, -84); c.quadraticCurveTo(-8, -92, 0, -108); }, '#ffd36e');
      dab(ctx, ellipse(0, -90, 2.5, 4), '#fff6d8');
    }
  },
  wineglass(ctx, o) {
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = '#e6e6e6';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.lineTo(14, 0);
    ctx.moveTo(0, 0); ctx.lineTo(0, -26);
    ctx.moveTo(-16, -62); ctx.quadraticCurveTo(-18, -28, 0, -26); ctx.quadraticCurveTo(18, -28, 16, -62);
    ctx.stroke();
    ctx.restore();
    dab(ctx, (c) => { c.moveTo(-15, -46); c.quadraticCurveTo(-15, -28, 0, -28); c.quadraticCurveTo(15, -28, 15, -46); c.closePath(); }, o.color ?? '#7a1426', 0.9);
  },
  bread(ctx, o) {
    const body = (c) => { c.moveTo(-38, 0); c.bezierCurveTo(-44, -30, 38, -38, 40, 0); c.closePath(); };
    paint(ctx, body, '#b7743a', o.id, { x: -44, y: -32, w: 84, h: 32 }, { light: 0.35, angle: 0.3 });
    for (const x of [-18, 0, 18]) line(ctx, x - 6, -12, x + 4, -24, '#e2b27a', 3, 0.8);
  },
  knife(ctx, o) {
    paint(ctx, poly([[0, 0], [70, -6], [74, -2], [4, 6]]), '#c9cdd2', o.id, { x: 0, y: -6, w: 74, h: 12 }, { light: 0.45, length: 14, angle: 0 });
    paint(ctx, rect(-34, -3, 36, 9), '#3a2414', o.id + ':handle', { x: -34, y: -3, w: 36, h: 9 }, { light: 0.2 });
  },
  key(ctx, o) {
    ctx.save();
    ctx.strokeStyle = '#c69b3f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-14, 0, 6, 0, TAU);
    ctx.moveTo(-8, 0); ctx.lineTo(16, 0);
    ctx.moveTo(10, 0); ctx.lineTo(10, 5);
    ctx.moveTo(15, 0); ctx.lineTo(15, 6);
    ctx.stroke();
    ctx.restore();
  },
  book(ctx, o) {
    paint(ctx, rect(-36, -22, 72, 22), o.color ?? '#6e2a22', o.id, { x: -36, y: -22, w: 72, h: 22 }, { angle: 0, light: 0.25 });
    paint(ctx, rect(-33, -8, 66, 5), '#e8dcc0', o.id + ':pages', { x: -33, y: -8, w: 66, h: 5 }, { light: 0, strokes: 6 });
    line(ctx, -36, -15, 36, -15, '#c9a24c', 1.4, 0.8);
  },
  teacup(ctx, o) {
    const cup = (c) => { c.moveTo(-18, -26); c.quadraticCurveTo(-16, 0, 0, 0); c.quadraticCurveTo(16, 0, 18, -26); c.closePath(); };
    paint(ctx, cup, o.color ?? '#e9e4da', o.id, { x: -18, y: -26, w: 36, h: 26 }, { light: 0.3, length: 6 });
    line(ctx, -18, -26, 18, -26, '#3d5f8a', 2);
    if (o.handle !== false) {
      ctx.save();
      ctx.strokeStyle = o.color ?? '#e9e4da';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(20, -15, 7, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.restore();
    }
    dab(ctx, ellipse(0, 1, 26, 4), '#d8d2c4');
  },
  fly(ctx, o) {
    dab(ctx, ellipse(0, 0, 4, 2.6), '#14110e');
    dab(ctx, ellipse(-3, -3, 3, 2), '#cfd8e0', 0.75);
    dab(ctx, ellipse(3, -3, 3, 2), '#cfd8e0', 0.75);
  },
};
