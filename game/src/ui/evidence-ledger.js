// The evidence ledger on the desk: the latest three stamped forgeries, newest first,
// each with the trick that hid it and what it paid at its bid.

import { TRICKS } from '../core/room-ladder.js';

const SHOWN = 3;

export function renderLedger(hunt) {
  const finds = [...hunt.found.entries()].sort((a, b) => b[1].order - a[1].order).slice(0, SHOWN);
  const rows = finds.map(([i, f]) => {
    const d = hunt.painting.differences[i];
    const trick = TRICKS[d.trick];
    return `<li><span class="tag" style="background:${trick.colour}">${trick.name}</span><span>${d.note}</span><span class="paid">+${f.points} ×${f.bid}</span></li>`;
  });
  const waiting = hunt.spots.length - hunt.found.size;
  if (rows.length < SHOWN && waiting > 0) rows.push(`<li class="waiting">${waiting} forger${waiting === 1 ? 'y' : 'ies'} still hidden…</li>`);
  document.getElementById('finds').innerHTML = rows.join('');
}
