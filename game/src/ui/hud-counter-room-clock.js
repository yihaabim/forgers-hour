// The heads-up display: forgeries left, stamped count, score, streak, and the gavel
// clock with its auction call (which also sets how hot the frames glow).

import { remaining } from '../core/hunt-state.js';
import { timeLeft, auctionCall, formatClock } from '../play/gavel-clock.js';

const $ = (id) => document.getElementById(id);

export function renderHud(hunt) {
  const left = remaining(hunt);
  $('left-n').textContent = String(left);
  $('stamped').textContent = `${hunt.found.size} / ${hunt.spots.length} stamped`;
  $('score').textContent = `Score ${hunt.score}`;
  $('streak').textContent = `Streak ×${hunt.streak}`;
  const t = timeLeft(hunt);
  $('clock').textContent = formatClock(t);
  const call = auctionCall(hunt);
  $('call').textContent = call.call;
  $('gavel').className = `gavel level-${call.level}`;
  document.body.dataset.call = String(Math.min(3, call.level));
  document.body.style.setProperty('--pulse', (0.5 + 0.5 * Math.sin(hunt.elapsed * 6)).toFixed(3));
  $('clock-fill').style.width = `${(100 * t) / hunt.seconds}%`;
  $('loupes').textContent = String(hunt.loupesLeft);
}
