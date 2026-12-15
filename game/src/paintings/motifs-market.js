// Night-market motifs for Room IV: striped stalls, a string of paper lanterns,
// apple crates, a teapot with steam, shoppers, a cat, a bicycle and hanging signs.

import { paint, dab, line, glow, ellipse, rect, poly, TAU } from './paint-shapes.js';
import { shade } from '../core/paint-color.js';

export const MARKET_MOTIFS = {
  lanternString(ctx, o) {
    const n = o.count ?? 7;
    const span = o.span ?? 520;
    ctx.save();
    ctx.strokeStyle = '#2a2020';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(span / 2, 46, span, 10);
    ctx.stroke();
    ctx.restore();
    const colours = o.colours ?? ['#e2513a', '#f0a43a', '#e2513a', '#f0c84a', '#e2513a', '#f0a43a', '#e2513a'];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / 7;
      const x = span * t;
      const y = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 46 + t * t * 10;
      glow(ctx, x, y + 16, 34, '255,170,90', 0.4);
      paint(ctx, ellipse(x, y + 16, 11, 14), colours[i % colours.length], `${o.id}:${i}`, { x: x - 11, y: y + 2, w: 22, h: 28 }, { light: 0.35, strokes: 8, length: 6 });
      dab(ctx, rect(x - 5, y + 1, 10, 3), '#2a2020');
      dab(ctx, rect(x - 5, y + 29, 10, 3), '#2a2020');
    }
  },
  stall(ctx, o) {
    const w = o.w ?? 170;
    const stripes = o.stripes ?? 7;
    const sw = w / stripes;
    for (let i = 0; i < stripes; i++) {
      const pig = i % 2 === 0 ? o.color ?? '#b8392e' : o.color2 ?? '#efe2c6';
      paint(ctx, poly([[i * sw, -150], [(i + 1) * sw, -150], [(i + 1) * sw + 4, -120], [i * sw + 4, -120]]), pig, `${o.id}:a${i}`, { x: i * sw, y: -150, w: sw + 4, h: 30 }, { light: 0.15, strokes: 8 });
      dab(ctx, ellipse(i * sw + sw / 2 + 4, -120, sw / 2, 6), pig);
    }
    for (const x of [6, w - 6]) line(ctx, x, -120, x, 0, '#3a2a22', 4);
    paint(ctx, rect(0, -46, w, 46), o.counter ?? '#5a3a2a', o.id + ':counter', { x: 0, y: -46, w, h: 46 }, { angle: 0, light: 0.15 });
    glow(ctx, w / 2, -100, w * 0.6, '255,180,100', 0.22);
  },
  appleCrate(ctx, o) {
    paint(ctx, rect(-30, -22, 60, 22), '#8a6038', o.id, { x: -30, y: -22, w: 60, h: 22 }, { light: 0.2, strokes: 8 });
    const n = o.count ?? 6;
    for (let i = 0; i < n; i++) {
      const x = -22 + (i % 4) * 14 + (i >= 4 ? 7 : 0);
      const y = i >= 4 ? -34 : -24;
      paint(ctx, ellipse(x, y, 7, 7), o.color ?? '#c0302a', `${o.id}:${i}`, { x: x - 7, y: y - 7, w: 14, h: 14 }, { light: 0.4, strokes: 5, length: 4 });
    }
  },
  teapot(ctx, o) {
    paint(ctx, ellipse(0, -14, 16, 13), o.color ?? '#3d6a6a', o.id, { x: -16, y: -27, w: 32, h: 26 }, { light: 0.35, strokes: 8 });
    paint(ctx, poly([[14, -14], [30, -28], [32, -24], [16, -8]]), o.color ?? '#3d6a6a', o.id + ':spout', { x: 14, y: -28, w: 18, h: 20 }, { light: 0.2, strokes: 4 });
    ctx.save();
    ctx.strokeStyle = shade(o.color ?? '#3d6a6a', -0.3);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-16, -14, 8, Math.PI / 2, Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();
    dab(ctx, ellipse(0, -28, 6, 3), shade(o.color ?? '#3d6a6a', -0.3));
    if (o.steam !== false) {
      for (let i = 0; i < 3; i++) dab(ctx, ellipse(34 + i * 4, -36 - i * 10, 4 + i, 3 + i), '#e8e6f0', 0.4 - i * 0.08);
    }
  },
  shopper(ctx, o) {
    const coat = o.color ?? '#2c3550';
    paint(ctx, poly([[-14, 0], [-12, -50], [-8, -58], [8, -58], [12, -50], [14, 0]]), coat, o.id, { x: -14, y: -58, w: 28, h: 58 }, { light: 0.25, strokes: 10 });
    paint(ctx, ellipse(0, -66, 8, 9), '#d8a88a', o.id + ':face', { x: -8, y: -75, w: 16, h: 18 }, { light: 0.2, strokes: 4 });
    if (o.hat) dab(ctx, poly([[-11, -70], [11, -70], [6, -76], [-6, -76]]), o.hat);
    if (o.basket) {
      ctx.save();
      ctx.strokeStyle = '#a8803a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(18, -30, 7, Math.PI, 0);
      ctx.stroke();
      ctx.restore();
      dab(ctx, rect(10, -30, 16, 10), '#a8803a');
    }
  },
  cat(ctx, o) {
    const c = o.color ?? '#1e1a1a';
    dab(ctx, ellipse(0, -12, 16, 11), c);
    dab(ctx, ellipse(14, -24, 8, 8), c);
    dab(ctx, poly([[9, -30], [11, -38], [14, -31]]), c);
    dab(ctx, poly([[15, -31], [19, -38], [20, -29]]), c);
    ctx.save();
    ctx.strokeStyle = c;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -8);
    ctx.quadraticCurveTo(-30, -10, -26, -28);
    ctx.stroke();
    ctx.restore();
    dab(ctx, ellipse(17, -25, 1.8, 1.8), '#f2d04a');
  },
  bicycle(ctx, o) {
    ctx.save();
    ctx.strokeStyle = o.color ?? '#8a2e2a';
    ctx.lineWidth = 2.6;
    for (const x of [-24, 24]) { ctx.beginPath(); ctx.arc(x, -16, 15, 0, TAU); ctx.stroke(); }
    ctx.beginPath();
    ctx.moveTo(-24, -16); ctx.lineTo(-4, -16); ctx.lineTo(12, -38); ctx.lineTo(-10, -38); ctx.lineTo(-24, -16);
    ctx.moveTo(-4, -16); ctx.lineTo(-12, -42);
    ctx.moveTo(12, -38); ctx.lineTo(24, -16);
    ctx.moveTo(12, -38); ctx.lineTo(10, -46); ctx.lineTo(18, -48);
    ctx.stroke();
    ctx.restore();
    dab(ctx, rect(-17, -45, 12, 4), '#2a2020');
    dab(ctx, rect(14, -52, 16, 9), '#a8803a');
  },
  hangingSign(ctx, o) {
    line(ctx, -10, -30, -10, -20, '#2a2020', 1.4);
    line(ctx, 10, -30, 10, -20, '#2a2020', 1.4);
    const half = Math.max(16, (o.text ?? 'TEA').length * 5 + 6);
    paint(ctx, rect(-half, -20, half * 2, 22), o.color ?? '#e8d4a0', o.id, { x: -half, y: -20, w: half * 2, h: 22 }, { light: 0.2, strokes: 6 });
    ctx.save();
    ctx.fillStyle = '#7a2a22';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(o.text ?? 'TEA', 0, -4);
    ctx.restore();
  },
  fishLine(ctx, o) {
    const n = o.count ?? 4;
    line(ctx, 0, 0, n * 18, 0, '#2a2020', 1.4);
    for (let i = 0; i < n; i++) {
      const x = 9 + i * 18;
      line(ctx, x, 0, x, 8, '#2a2020', 1);
      paint(ctx, ellipse(x, 18, 5, 11), o.color ?? '#9fb0b8', `${o.id}:${i}`, { x: x - 5, y: 7, w: 10, h: 22 }, { light: 0.4, strokes: 4 });
    }
  },
  moth(ctx, o) {
    dab(ctx, ellipse(-4, 0, 5, 3.5), '#e6dcc0', 0.9);
    dab(ctx, ellipse(4, 0, 5, 3.5), '#e6dcc0', 0.9);
    dab(ctx, ellipse(0, 0, 1.4, 4), '#4a3a2a');
  },
};
