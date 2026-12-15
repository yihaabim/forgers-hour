// The casebook (key C): the five galleries with what you banked in each, and the six
// tricks the forger uses with how many of each are hidden across the galleries and
// how to see them. Opened from play (the clock stops) or from the report.

import { ROOMS, TRICKS } from '../core/room-ladder.js';
import { FIXES } from './results-diagnosis.js';
import { miniature } from './room-miniatures.js';

const money = (n) => n.toLocaleString('en-US');

/** How many forgeries of each trick are painted into each gallery. */
export function trickCounts() {
  return Object.keys(TRICKS).map((t) => ({
    trick: t,
    perRoom: ROOMS.map((r) => r.painting.differences.filter((d) => d.trick === t).length),
  }));
}

function galleryCard(room, i, record, nextRoom) {
  const teaches = room.newTricks.length ? `new: ${room.newTricks.join(' + ')}` : 'all six tricks, small';
  const state = record
    ? `<span class="seal grade-${record.grade}">${record.grade}</span><b>${record.found} / ${record.total}</b> stamped<br>banked <b>${money(record.banked)}</b> · best bid <b>×${record.bestBid}</b>`
    : i === nextRoom
      ? `<span class="seal next">NEXT</span>${room.seconds} s on the clock<br>10 forgeries to stamp`
      : `${room.seconds} s on the clock<br>10 forgeries to stamp`;
  return `<div class="case ${record ? 'done' : i === nextRoom ? 'next' : ''}">
    <img src="${miniature(room.painting)}" alt="">
    <h3>${room.numeral}. ${room.painting.title}</h3>
    <p class="teaches">${teaches}</p>
    <p class="record">${state}</p>
  </div>`;
}

export function casebookHtml(records, nextRoom) {
  const total = records.reduce((n, r) => n + (r ? r.banked : 0), 0);
  const counts = trickCounts();
  return `<div class="casebook">
    <header><h2>THE CASEBOOK</h2><p>Every find raises the bid, ×1 up to ×5 · a wrong stamp burns the unbanked pot · <b>banked in all: ${money(total)}</b></p></header>
    <div class="cases">${ROOMS.map((r, i) => galleryCard(r, i, records[i], nextRoom)).join('')}</div>
    <table class="tricks-table">
      <tr><th>TRICK</th><th>THE TELL</th><th>HOW TO SEE IT</th>${ROOMS.map((r) => `<th>${r.numeral}</th>`).join('')}</tr>
      ${counts.map((c) => `<tr><td><i style="background:${TRICKS[c.trick].colour}"></i>${c.trick}</td><td>${TRICKS[c.trick].tells}</td><td>${FIXES[c.trick]}</td>${c.perRoom.map((n) => `<td>${n || '·'}</td>`).join('')}</tr>`).join('')}
    </table>
    <footer><kbd>C</kbd> close · <kbd>1–5</kbd> open a gallery you have reached</footer>
  </div>`;
}

export function showCasebook(records, nextRoom) {
  const screen = document.getElementById('screen');
  screen.className = 'screen casebook-screen';
  screen.innerHTML = casebookHtml(records, nextRoom);
}
