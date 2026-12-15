// The reward rising off a fresh seal: a gold flash ring, the points and the streak.

const TAU = Math.PI * 2;

/**
 * The reward for a find, rising off its seal for 1.6 s: a gold flash ring that opens
 * out from the spot, the points earned and, on a streak, the streak count.
 */
export function drawFindReward(ctx, spot, find, age) {
  if (age < 0 || age > 1.6) return;
  ctx.save();
  if (age < 0.45) {
    const k = age / 0.45;
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = '#ffe08a';
    ctx.lineWidth = 4 * (1 - k) + 1;
    ctx.beginPath();
    ctx.ellipse(spot.x, spot.y, spot.rx + 4 + 22 * k, spot.ry + 4 + 22 * k, 0, 0, TAU);
    ctx.stroke();
  }
  const fade = age < 1.1 ? 1 : 1 - (age - 1.1) / 0.5;
  ctx.globalAlpha = Math.max(0, fade);
  // Above the ring if there is room, otherwise below it: never over the find itself.
  const x = Math.min(520, Math.max(50, spot.x));
  const rise = age * 14;
  const above = spot.y - spot.ry - 12 - rise;
  const y = above >= 26 ? above : Math.min(400, spot.y + spot.ry + 26 - rise);
  ctx.textAlign = 'center';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(40,14,2,0.95)';
  ctx.fillStyle = '#ffd86a';
  const text = `+${find.points}`;
  ctx.strokeText(text, x, y);
  ctx.fillText(text, x, y);
  if (find.streak > 1) {
    ctx.font = 'bold 14px Georgia, serif';
    ctx.lineWidth = 4;
    ctx.fillStyle = '#ffb08a';
    ctx.strokeText(`STREAK ×${find.streak}`, x, y + 17);
    ctx.fillText(`STREAK ×${find.streak}`, x, y + 17);
  }
  ctx.restore();
}
