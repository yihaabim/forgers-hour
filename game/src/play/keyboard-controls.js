// Keyboard: the arrow keys steer a crosshair shown on both canvases (Shift moves it
// faster), Enter or Space stamps under it, B banks the pot, C opens the casebook, and
// single keys run the room.

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export function bindKeyboard(actions) {
  window.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 24 : 8;
    const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (move) {
      e.preventDefault();
      actions.aimBy(move[0], move[1]);
      return;
    }
    const key = e.key.toLowerCase();
    if (key === 'enter' || key === ' ') { e.preventDefault(); actions.confirm(); }
    else if (key === 'h') actions.loupe();
    else if (key === 'p') actions.pause();
    else if (key === 'b') actions.bank();
    else if (key === 'c') actions.casebook();
    else if (key === 'r') actions.restart();
    else if (key === 'n') actions.next();
    else if (key === 'm') actions.mute();
    else if (key >= '1' && key <= '5') actions.room(Number(key) - 1);
  });
}

export function clampAim(aim) {
  return { x: Math.max(0, Math.min(CANVAS_W, aim.x)), y: Math.max(0, Math.min(CANVAS_H, aim.y)) };
}
