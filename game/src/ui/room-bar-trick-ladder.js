// The bar over the paintings: which room this is, what the forger has just learned,
// and the six trick chips (locked, known, or new in this room).

import { ROOMS, TRICKS, TRICK_ORDER, tricksKnownBy } from '../core/room-ladder.js';

const $ = (id) => document.getElementById(id);

export function renderRoomBar(roomIndex) {
  const room = ROOMS[roomIndex];
  const lesson = room.newTricks.length ? `${room.newTricks.length > 1 ? 'NEW' : 'NEW TRICK'}: <em>${room.newTricks.join(' & ')}</em>` : 'ALL SIX TRICKS: <em>PAINTED SMALL</em>';
  $('room-title').innerHTML = `ROOM ${room.numeral} of V · ${room.painting.title} · ${lesson}`;
  const known = tricksKnownBy(roomIndex);
  $('trick-ladder').innerHTML = TRICK_ORDER.map((t) => {
    const cls = !known.has(t) ? 'locked' : room.newTricks.includes(t) ? 'new' : '';
    return `<span class="trick ${cls}" style="color:${TRICKS[t].colour}">${TRICKS[t].name}</span>`;
  }).join('');
}
