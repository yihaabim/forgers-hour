// The heads-up display: forgeries left, stamped count, score, streak, the room and the
// forger's trick ladder, and the gavel clock with its auction call.

import { ROOMS, TRICKS, TRICK_ORDER, tricksKnownBy } from '../core/room-ladder.js';
import { remaining } from '../core/hunt-state.js';
import { timeLeft, auctionCall, formatClock } from '../play/gavel-clock.js';

const $ = (id) => document.getElementById(id);

export function renderRoomBar(roomIndex) {
  const room = ROOMS[roomIndex];
  const lesson = room.newTricks.length ? `${room.newTricks.length > 1 ? 'NEW' : 'NEW TRICK'}: <em>${room.newTricks.join(' & ')}</em>` : 'NEW: <em>FINE BRUSH</em>';
  $('room-title').innerHTML = `ROOM ${room.numeral} of V · ${room.painting.title} · ${lesson}`;
  const known = tricksKnownBy(roomIndex);
  $('trick-ladder').innerHTML = TRICK_ORDER.map((t) => {
    const cls = !known.has(t) ? 'locked' : room.newTricks.includes(t) ? 'new' : '';
    return `<span class="trick ${cls}" style="color:${TRICKS[t].colour}">${TRICKS[t].name}</span>`;
  }).join('');
}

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
  $('clock-fill').style.width = `${(100 * t) / hunt.seconds}%`;
  $('loupes').textContent = String(hunt.loupesLeft);
}
