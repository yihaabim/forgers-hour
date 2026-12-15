// The mark of a find: a red wax seal pressed onto the forgery, with a ring around the
// changed spot and the find's number, kept inside the canvas. It drops in from above and settles in 0.25 s.

const TAU = Math.PI * 2;

export function drawWaxSeal(ctx, spot, number, age) {
  const settle = Math.min(1, age / 0.25);
  const drop = 1 + (1 - settle) * 0.7;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,236,200,0.95)';
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.ellipse(spot.x, spot.y, spot.rx, spot.ry, 0, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(150,20,24,0.95)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(spot.x, spot.y, spot.rx + 2.5, spot.ry + 2.5, 0, 0, TAU);
  ctx.stroke();

  const sx = Math.min(560, Math.max(16, spot.x + spot.rx * 0.72));
  const sy = Math.min(416, Math.max(16, spot.y - spot.ry * 0.72));
  ctx.translate(sx, sy);
  ctx.scale(drop, drop);
  ctx.globalAlpha = 0.4 + 0.6 * settle;
  ctx.fillStyle = 'rgba(20,4,4,0.35)';
  ctx.beginPath();
  ctx.arc(2, 3, 15, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    const r = i % 2 === 0 ? 15 : 13;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(-4, -5, 2, 0, 0, 16);
  g.addColorStop(0, '#e0473f');
  g.addColorStop(1, '#8e1418');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,200,180,0.5)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, 9.5, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = '#ffe9d6';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), 0, 1);
  ctx.restore();
}

/** A wrong click: a charcoal cross with the time it cost, fading over 1.2 s. */
export function drawMissMark(ctx, miss, age, cost) {
  const fade = Math.max(0, 1 - age / 1.2);
  if (fade <= 0) return;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = '#ff6a5a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(miss.x - 9, miss.y - 9); ctx.lineTo(miss.x + 9, miss.y + 9);
  ctx.moveTo(miss.x + 9, miss.y - 9); ctx.lineTo(miss.x - 9, miss.y + 9);
  ctx.stroke();
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillStyle = '#ffe2d8';
  ctx.strokeStyle = 'rgba(40,6,4,0.9)';
  ctx.lineWidth = 4;
  ctx.textAlign = 'left';
  ctx.strokeText(`−${cost} s`, miss.x + 13, miss.y - 8);
  ctx.fillText(`−${cost} s`, miss.x + 13, miss.y - 8);
  ctx.restore();
}
