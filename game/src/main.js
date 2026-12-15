// Forger's Hour: boots the gallery, loads a room's master and forgery, runs the
// auction clock, and wires mouse and keyboard to the hunt: stamp to raise the bid,
// B to bank the pot, C for the casebook.

import { ROOMS } from './core/room-ladder.js';
import { createHunt, stampAt, advance, bankAt } from './core/hunt-state.js';
import { CANVAS_W, CANVAS_H } from './core/canvas-size.js';
import { useLoupe } from './play/loupe-hint.js';
import { auctionCall, timeLeft } from './play/gavel-clock.js';
import { renderHud } from './ui/hud-counter-room-clock.js';
import { renderRoomBar } from './ui/room-bar-trick-ladder.js';
import { renderLedger } from './ui/evidence-ledger.js';
import { drawOverlay } from './ui/painting-overlay-layers.js';
import { showReport, hideReport, showTitle, showPause, hideScreen } from './ui/results-screen.js';
import { showCasebook } from './ui/forger-casebook.js';
import { diagnose } from './ui/results-diagnosis.js';
import { bindPointerStamp } from './play/pointer-stamp.js';
import { bindKeyboard, clampAim } from './play/keyboard-controls.js';
import { sounds } from './audio/wax-and-gavel-sounds.js';
import { masterObjects, forgeAll } from './forgery/forge-the-copy.js';
import { forgedSpotsOf } from './forgery/locate-forged-spots.js';
import { paintCanvas } from './paintings/paint-canvas.js';
import { fitStage } from './ui/fit-stage.js';
import { SHOTS, playShot } from './shots/screenshot-states.js';

const $ = (id) => document.getElementById(id);
const canvases = { master: $('master'), forgery: $('forgery'), masterOverlay: $('master-overlay'), forgeryOverlay: $('forgery-overlay') };
const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
// The canvases show 600 × 450 on a stage of 1280 × 800; paintings are drawn in 576 × 432 units.
const ratio = (600 / CANVAS_W) * (shotName ? 1 : Math.min(2, window.devicePixelRatio || 1));

const game = {
  hunt: null,
  unlocked: 1,
  records: [],
  before: 'play',
  screen: 'title',
  view: { crosshair: null },
  aim: { x: CANVAS_W / 2, y: CANVAS_H / 2 },
  lastCallLevel: 0,
  lastSecond: null,
};

function loadRoom(index) {
  const room = ROOMS[index];
  const painting = room.painting;
  const spots = forgedSpotsOf(painting);
  paintCanvas(canvases.master, painting, masterObjects(painting), ratio);
  paintCanvas(canvases.forgery, painting, forgeAll(painting), ratio);
  game.hunt = createHunt(index, room, spots);
  game.lastCallLevel = 0;
  game.screen = 'play';
  renderRoomBar(index);
  hideReport();
  hideScreen();
  refresh();
}

function refresh() {
  if (!game.hunt) return;
  renderHud(game.hunt);
  renderLedger(game.hunt);
  drawOverlay(canvases.masterOverlay, game.hunt, game.view, ratio, 'master');
  drawOverlay(canvases.forgeryOverlay, game.hunt, game.view, ratio, 'forgery');
}

function finishRoom() {
  const hunt = game.hunt;
  if (hunt.status === 'won') {
    game.unlocked = Math.max(game.unlocked, Math.min(ROOMS.length, hunt.roomIndex + 2));
    sounds.exposed();
  } else sounds.sold();
  keepRecord(hunt);
  game.screen = 'report';
  refresh();
  setTimeout(() => showReport(hunt), 700);
}

/** The best run in each gallery, for the casebook. */
function keepRecord(hunt) {
  const d = diagnose(hunt);
  const run = { grade: d.grade, banked: hunt.banked, found: hunt.found.size, total: hunt.spots.length, bestBid: hunt.bestBid };
  const old = game.records[hunt.roomIndex];
  if (!old || run.banked > old.banked) game.records[hunt.roomIndex] = run;
}

function stamp(x, y, panel) {
  if (game.screen === 'title') { loadRoom(0); return; }
  if (game.screen !== 'play') return;
  const r = stampAt(game.hunt, x, y, panel);
  if (r.result === 'hit') sounds.seal(r.bid);
  if (r.result === 'miss') sounds.miss();
  refresh();
  if (game.hunt.status !== 'playing') finishRoom();
}

const actions = {
  aimBy(dx, dy) {
    if (game.screen !== 'play') return;
    game.aim = clampAim({ x: game.aim.x + dx, y: game.aim.y + dy });
    game.view.crosshair = game.aim;
    refresh();
  },
  confirm() {
    if (game.screen === 'title') loadRoom(0);
    else if (game.screen === 'play') stamp(game.aim.x, game.aim.y, 'keyboard');
    else if (game.screen === 'report' && game.hunt.status === 'won' && game.hunt.roomIndex + 1 < ROOMS.length) loadRoom(game.hunt.roomIndex + 1);
  },
  loupe() {
    if (game.screen !== 'play') return;
    if (useLoupe(game.hunt)) sounds.loupe();
    refresh();
  },
  bank() {
    if (game.screen !== 'play') return;
    if (bankAt(game.hunt) > 0) sounds.bank();
    refresh();
  },
  casebook() {
    if (game.screen === 'casebook') { game.screen = game.before; if (game.screen === 'paused') showPause(); else if (game.screen === 'title') showTitle(game.records); else hideScreen(); return; }
    if (game.screen === 'paused') return;
    game.before = game.screen;
    game.screen = 'casebook';
    showCasebook(game.records, Math.min(ROOMS.length - 1, game.unlocked - 1));
  },
  pause() {
    if (game.screen === 'play') { game.screen = 'paused'; showPause(); }
    else if (game.screen === 'paused') { game.screen = 'play'; hideScreen(); }
  },
  restart() {
    if (game.hunt) loadRoom(game.hunt.roomIndex);
  },
  next() {
    if (game.screen === 'report' && game.hunt.status === 'won' && game.hunt.roomIndex + 1 < ROOMS.length) loadRoom(game.hunt.roomIndex + 1);
  },
  room(i) {
    if (i < game.unlocked && game.screen !== 'paused' && game.screen !== 'title') loadRoom(i);
  },
  mute() { sounds.toggleMute(); },
};

function tick(last) {
  requestAnimationFrame((now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    if (game.screen === 'play' && game.hunt.status === 'playing') {
      advance(game.hunt, dt);
      const level = auctionCall(game.hunt).level;
      if (level > game.lastCallLevel) { game.lastCallLevel = level; sounds.gavel(); }
      const second = Math.ceil(timeLeft(game.hunt));
      if (level >= 3 && second !== game.lastSecond) sounds.tick(second);
      game.lastSecond = second;
      refresh();
      if (game.hunt.status !== 'playing') finishRoom();
    }
    tick(now);
  });
}

function startShot(name) {
  const script = SHOTS[name];
  // Earlier galleries are played first, through the same rules, so their records are real.
  for (const run of script.earlier ?? []) {
    loadRoom(run.room);
    playShot(game.hunt, run, game.view);
    keepRecord(game.hunt);
    game.unlocked = Math.max(game.unlocked, Math.min(ROOMS.length, run.room + 2));
  }
  loadRoom(script.room);
  playShot(game.hunt, script, game.view);
  if (game.hunt.status !== 'playing') {
    keepRecord(game.hunt);
    game.unlocked = Math.max(game.unlocked, Math.min(ROOMS.length, script.room + 2));
  }
  game.view.quiet = Boolean(script.report); // a finished room: seals only, no rising rewards
  refresh();
  if (script.report) showReport(game.hunt);
  if (script.casebook) showCasebook(game.records, Math.min(ROOMS.length - 1, game.unlocked - 1));
  document.body.dataset.shotReady = 'yes';
}

fitStage($('stage'));
if (shotName && SHOTS[shotName]) startShot(shotName);
else {
  bindPointerStamp(canvases.masterOverlay, 'master', stamp, () => {});
  bindPointerStamp(canvases.forgeryOverlay, 'forgery', stamp, () => {});
  $('screen').addEventListener('pointerdown', () => { if (game.screen === 'title') loadRoom(0); });
  bindKeyboard(actions);
  // The BANK panel is a button too, for the mouse and for touch.
  $('bank-btn').addEventListener('pointerdown', (e) => { e.preventDefault(); actions.bank(); });
  // The title card shows at once; Room I is painted behind it a frame later.
  showTitle(game.records);
  setTimeout(() => {
    if (game.screen !== 'title') return;
    loadRoom(0);
    game.screen = 'title';
    showTitle(game.records);
  }, 30);
  tick(performance.now());
}
