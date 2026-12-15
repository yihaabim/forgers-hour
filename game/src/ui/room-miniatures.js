// A small copy of each room's master, painted once and kept, for the ladder of rooms
// on the title card and the auction report.

import { paintCanvas } from '../paintings/paint-canvas.js';
import { masterObjects } from '../forgery/forge-the-copy.js';

const miniatures = new Map();
export function miniature(painting) {
  if (!miniatures.has(painting.id)) {
    const c = document.createElement('canvas');
    paintCanvas(c, painting, masterObjects(painting), 0.25);
    miniatures.set(painting.id, c.toDataURL('image/png'));
  }
  return miniatures.get(painting.id);
}
