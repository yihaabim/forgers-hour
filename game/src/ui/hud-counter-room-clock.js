// The heads-up display: forgeries left, stamped count, the bid ladder (×1 to ×5, the
// current step lit), the unbanked pot and the banked score, and the gavel clock with
// its auction call (which also sets how hot the frames glow).

import { remaining } from '../core/hunt-state.js';
import { MAX_BID, FIND_POINTS } from '../play/bid-pot-and-bank.js';
import { timeLeft, auctionCall, formatClock } from '../play/gavel-clock.js';

const $ = (id) => document.getElementById(id);
const money = (n) => n.toLocaleString('en-US');

export function renderHud(hunt) {
  $('left-n').textContent = String(remaining(hunt));
  $('stamped').textContent = `${hunt.found.size} / ${hunt.spots.length} stamped`;
  let steps = '';
  for (let b = 1; b <= MAX_BID; b++) {
    const cls = b === hunt.bid ? 'now' : b < hunt.bid ? 'reached' : '';
    steps += `<div class="bid-step ${cls}">×${b}</div>`;
  }
  $('bid-ladder').innerHTML = steps;
  $('pot').textContent = money(hunt.pot);
  $('banked').textContent = money(hunt.banked);
  // The stake of the next stamp, in numbers: what a find adds against what a miss burns.
  $('stake').innerHTML = `next find pays <b>+${money(FIND_POINTS * hunt.bid)}</b> · a wrong stamp burns <b class="risk">${money(hunt.pot)}</b>`;
  const lastBurn = hunt.burns[hunt.burns.length - 1];
  const lastBank = hunt.banks[hunt.banks.length - 1];
  $('bidding').classList.toggle('burnt', Boolean(lastBurn && hunt.elapsed - lastBurn.at < 1.5));
  $('bidding').classList.toggle('just-banked', Boolean(lastBank && hunt.elapsed - lastBank.at < 1.2));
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
