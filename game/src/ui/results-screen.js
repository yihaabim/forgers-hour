// The screens over the gallery (the opening card and the pause card) and the auction
// report, which takes over the desk at the end of a room while both paintings stay
// in view with every seal on them.

import { ROOMS } from '../core/room-ladder.js';
import { diagnose } from './results-diagnosis.js';
import { miniature } from './room-miniatures.js';

const screen = () => document.getElementById('screen');
const money = (n) => n.toLocaleString('en-US');

export function hideScreen() {
  screen().className = 'screen hidden';
  screen().innerHTML = '';
}

/** The five galleries in a row: cleared ones ticked, the one that opens next gold. */
export function ladderHtml(records, nextRoom, current = -1) {
  return `<div class="ladder">${ROOMS.map((r, i) => {
    const rec = records[i];
    const cls = [i === nextRoom ? 'next' : rec ? 'done' : '', i === current ? 'current' : ''].join(' ');
    const teaches = r.newTricks.length ? r.newTricks.join(' + ') : 'ALL SIX, SMALL';
    const mark = rec ? `<i class="rung-mark">${rec.grade}</i>` : '';
    const line = rec ? `banked ${money(rec.banked)}` : i === nextRoom ? `NEXT · ${teaches}` : teaches;
    return `<div class="rung ${cls}"><span class="mini"><img src="${miniature(r.painting)}" alt="">${mark}</span><b>${r.numeral}. ${r.painting.title}</b>${line}</div>`;
  }).join('')}</div>`;
}

/** Every find, bank and burn of the room in order: the run's bids at a glance. */
function tapeHtml(hunt) {
  const events = [
    ...[...hunt.found.values()].map((f) => ({ at: f.at, html: `<i class="t-find">×${f.bid}</i>` })),
    ...hunt.banks.map((b) => ({ at: b.at + 1e-6, html: `<i class="t-bank">BANK ${money(b.amount)}</i>` })),
    ...hunt.burns.map((b) => ({ at: b.at + 1e-6, html: `<i class="t-burn">BURN −${money(b.amount)}</i>` })),
  ].sort((a, b) => a.at - b.at);
  return `<div class="tape"><span>THE RUN</span>${events.map((e) => e.html).join('')}</div>`;
}

/** The end of a room: grade, what was banked, and cause, effect and fix, on the desk. */
export function showReport(hunt) {
  const d = diagnose(hunt);
  const room = ROOMS[hunt.roomIndex];
  const won = hunt.status === 'won';
  const next = ROOMS[hunt.roomIndex + 1];
  const finds = [...hunt.found.values()].reduce((n, f) => n + f.points, 0);
  const desk = document.getElementById('desk');
  const report = document.getElementById('report');
  desk.classList.add('reporting');
  report.className = 'report';
  report.innerHTML = `<div class="grade grade-${d.grade}">${d.grade}</div>
    <div>
      <h2>${won ? 'FORGERY EXPOSED' : 'SOLD!'}<small>Gallery ${room.numeral} · ${room.painting.title} · ${hunt.found.size} / ${hunt.spots.length} stamped</small></h2>
      <div class="totals">BANKED <b class="big">${money(hunt.banked)}</b><br>
        finds <b>${money(finds)}</b> · burned <b>${money(hunt.burned)}</b><br>
        time bonus <b>+${money(hunt.timeBonus)}</b> · best bid <b>×${hunt.bestBid}</b></div>
    </div>
    <dl class="diagnosis">
      <dt>CAUSE</dt><dd>${d.cause}</dd>
      <dt>EFFECT</dt><dd>${d.effect}</dd>
      <dt>FIX</dt><dd>${d.fix}</dd>
    </dl>
    ${tapeHtml(hunt)}
    <div class="next">${won && next ? `<kbd>N</kbd> Gallery ${next.numeral}: the forger learns ${next.newTricks.length ? next.newTricks.join(' & ') : 'all six tricks, painted small'} · ` : won ? 'All five galleries cleared · ' : ''}<kbd>R</kbd> replay · <kbd>C</kbd> casebook · <kbd>1–5</kbd> galleries</div>`;
}

export function hideReport() {
  document.getElementById('desk').classList.remove('reporting');
  document.getElementById('report').className = 'report hidden';
}

export function showTitle(records) {
  screen().className = 'screen';
  screen().innerHTML = `<div class="card">
    <h2>FORGER'S HOUR <small>bank or push: a spot the difference auction</small></h2>
    <p>Each gallery holds the master on the left and a forgery on the right, ten forged strokes hidden in it. Stamp them on either canvas. <b>Every find pays 100 × the bid into the pot and raises the bid, ×1 up to ×5.</b> A wrong stamp burns the unbanked pot and costs 4 s; press <kbd>B</kbd> to bank the pot safely, which drops the bid back to ×1.</p>
    <p>The forger grows bolder gallery by gallery: VANISH and PLANT, then RECOLOUR, then SHIFT, then MIRROR and RECOUNT, and at last all six tricks painted small.</p>
    ${ladderHtml(records, 0)}
    <div class="actions"><kbd>Enter</kbd> or click to open Gallery I</div>
  </div>`;
}

export function showPause() {
  screen().className = 'screen paused';
  screen().innerHTML = `<div class="card"><h2>AUCTION PAUSED</h2><p>The canvases are covered while the clock is stopped.</p><div class="actions"><kbd>P</kbd> resume</div></div>`;
}
