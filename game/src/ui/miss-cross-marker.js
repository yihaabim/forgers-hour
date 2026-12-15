// The mark of a wrong click: a red cross where the stamp fell, with the seconds it cost.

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
