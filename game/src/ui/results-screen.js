// The screens over the gallery: the opening card, the pause card, and the auction
// report at the end of a room with its diagnosis and the ladder of rooms.

import { ROOMS } from '../core/room-ladder.js';
import { diagnose } from './results-diagnosis.js';
import { formatClock } from '../play/gavel-clock.js';
import { paintCanvas } from '../paintings/paint-canvas.js';
import { masterObjects } from '../forgery/forge-the-copy.js';

/** A small copy of each room's master, painted once, for the ladder of rooms. */
const miniatures = new Map();
function miniature(painting) {
  if (!miniatures.has(painting.id)) {
    const c = document.createElement('canvas');
    paintCanvas(c, painting, masterObjects(painting), 0.25);
    miniatures.set(painting.id, c.toDataURL('image/png'));
  }
  return miniatures.get(painting.id);
}

const screen = () => document.getElementById('screen');

export function hideScreen() {
  screen().className = 'screen hidden';
  screen().innerHTML = '';
}

/** The five rooms in a row: cleared ones green, the room just played marked, the room that opens next gold. */
function ladderHtml(unlocked, nextRoom, current = -1) {
  return `<div class="ladder">${ROOMS.map((r, i) => {
    const cls = [i === nextRoom ? 'next' : i < unlocked - 1 ? 'done' : '', i === current ? 'current' : ''].join(' ');
    const teaches = (i === current ? 'THIS ROOM · ' : '') + (r.newTricks.length ? r.newTricks.join(' + ') : 'ALL SIX, SMALL');
    const mark = cls.includes('done') ? '<i class="rung-mark">✓</i>' : i >= unlocked && i !== nextRoom && i !== current ? '<i class="rung-mark locked">🔒</i>' : '';
    return `<div class="rung ${cls}"><span class="mini"><img src="${miniature(r.painting)}" alt="">${mark}</span><b>${r.numeral}. ${r.painting.title}</b>${i === nextRoom ? 'NEXT · learns ' : ''}${teaches}</div>`;
  }).join('')}</div>`;
}

export function showReport(hunt, unlocked) {
  const d = diagnose(hunt);
  const room = ROOMS[hunt.roomIndex];
  const won = hunt.status === 'won';
  const next = ROOMS[hunt.roomIndex + 1];
  screen().className = 'screen';
  screen().innerHTML = `<div class="card">
    <div class="grade grade-${d.grade}">${d.grade}</div>
    <h2>${won ? 'FORGERY EXPOSED' : 'SOLD!'} <small>Room ${room.numeral} · ${room.painting.title}</small></h2>
    <div class="verdict" style="padding-right:110px">${won ? `All ${hunt.spots.length} forgeries stamped` : `${hunt.found.size} of ${hunt.spots.length} stamped before the gavel`} · grade ${d.grade}</div>
    <div class="stats">
      <div class="stat"><b>${hunt.score + d.timeBonus}</b><span>SCORE</span></div>
      <div class="stat"><b>${formatClock(d.left)}</b><span>LEFT ON CLOCK</span></div>
      <div class="stat"><b>${hunt.misses.length}</b><span>WRONG CLICKS</span></div>
      <div class="stat"><b>${hunt.hintsUsed}</b><span>LOUPES USED</span></div>
      <div class="stat"><b>×${hunt.bestStreak}</b><span>BEST STREAK</span></div>
    </div>
    <dl class="diagnosis">
      <dt>CAUSE</dt><dd>${d.cause}</dd>
      <dt>EFFECT</dt><dd>${d.effect}</dd>
      <dt>FIX</dt><dd>${d.fix}</dd>
    </dl>
    ${ladderHtml(unlocked, won && next ? hunt.roomIndex + 1 : -1, hunt.roomIndex)}
    <div class="actions">${won && next ? `<kbd>N</kbd> next room: the forger learns ${next.newTricks.length ? next.newTricks.join(' & ') : 'all six tricks, painted small'} · ` : ''}<kbd>R</kbd> replay this room · <kbd>1–5</kbd> choose a room</div>
  </div>`;
}

export function showTitle() {
  screen().className = 'screen';
  screen().innerHTML = `<div class="card">
    <h2>FORGER'S HOUR <small>a spot the difference auction</small></h2>
    <p>A forger is selling copies of the gallery's paintings tonight. Each room holds the master on the left and the forgery on the right, with ten forged strokes hidden in it. Click a difference on either canvas to press a wax seal on it. Every wrong click costs 4 seconds; the loupe (H) narrows the search but costs 8.</p>
    <p>The forger grows bolder room by room: VANISH and PLANT, then RECOLOUR, then SHIFT, then MIRROR and RECOUNT, and at last all six tricks with a fine brush.</p>
    ${ladderHtml(0, 0)}
    <div class="actions"><kbd>Enter</kbd> or click to open Room I</div>
  </div>`;
}

export function showPause() {
  screen().className = 'screen paused';
  screen().innerHTML = `<div class="card"><h2>AUCTION PAUSED</h2><p>The canvases are covered while the clock is stopped.</p><div class="actions"><kbd>P</kbd> resume</div></div>`;
}
