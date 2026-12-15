// The mark of a wrong click: a red cross where the stamp fell, the seconds it cost and
// the unbanked pot it burned.

/** A wrong click: a red cross with the time and the pot it cost, fading over 1.8 s. */
export function drawMissMark(ctx, miss, age, cost) {
  const fade = Math.max(0, 1 - age / 1.8);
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
  // The words sit on whichever side of the cross has room.
  const right = miss.x < 380;
  ctx.textAlign = right ? 'left' : 'right';
  const tx = right ? miss.x + 14 : miss.x - 14;
  ctx.strokeText(`−${cost} s`, tx, miss.y - 8);
  ctx.fillText(`−${cost} s`, tx, miss.y - 8);
  if (miss.burned > 0) {
    const line = `POT BURNED −${miss.burned.toLocaleString('en-US')}`;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillStyle = '#ff8f7a';
    ctx.strokeText(line, tx, miss.y + 16);
    ctx.fillText(line, tx, miss.y + 16);
  }
  ctx.restore();
}
