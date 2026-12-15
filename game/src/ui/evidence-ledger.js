// The evidence ledger: every stamped forgery written down as the inspector would,
// newest first, with the trick that hid it and the time it was found.

import { TRICKS } from '../core/room-ladder.js';
import { formatClock } from '../play/gavel-clock.js';

const SHOWN = 5;

export function renderLedger(hunt) {
  const list = document.getElementById('ledger');
  const finds = [...hunt.found.entries()].sort((a, b) => b[1].order - a[1].order).slice(0, SHOWN);
  const rows = finds.map(([i, f]) => {
    const d = hunt.painting.differences[i];
    const trick = TRICKS[d.trick];
    return `<li><span class="no">No.${f.order}</span><span class="tag" style="background:${trick.colour}">${trick.name}</span><span>${d.note}</span><span class="t">${formatClock(f.at)}</span></li>`;
  });
  const waiting = hunt.spots.length - hunt.found.size;
  if (rows.length < SHOWN && waiting > 0) rows.push(`<li class="waiting">${waiting} forger${waiting === 1 ? 'y' : 'ies'} still hidden in this canvas…</li>`);
  list.innerHTML = rows.join('');
  document.getElementById('ledger-count').textContent = hunt.found.size > SHOWN ? `· latest ${SHOWN} of ${hunt.found.size}` : '';
}
