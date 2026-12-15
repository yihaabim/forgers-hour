// Dev check: measures every room's forged spots in a browser and lists any two whose
// hit ellipses touch, so no click can be claimed by two forgeries at once.
// node tools/check-spot-overlap.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { startStaticServer } from './static-server.mjs';
import { join } from 'node:path';

const server = await startStaticServer(join(process.cwd(), 'game'), 8092);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://localhost:8092/index.html?preview=1');
const report = await page.evaluate(async () => {
  const { ROOMS } = await import('/src/core/room-ladder.js');
  const { locateForgedSpots } = await import('/src/forgery/locate-forged-spots.js');
  const out = [];
  for (const room of ROOMS) {
    const spots = locateForgedSpots(room.painting);
    spots.forEach((s, i) => {
      if (s.pixels < 50) out.push(`${room.numeral} #${i + 1} faint: ${s.pixels} px`);
      for (let j = i + 1; j < spots.length; j++) {
        const t = spots[j];
        // sample the first ellipse's edge and inside: does any point fall inside the other?
        for (let k = 0; k < 64; k++) {
          const a = (k / 64) * Math.PI * 2;
          const x = s.x + Math.cos(a) * s.rx;
          const y = s.y + Math.sin(a) * s.ry;
          if (Math.hypot((x - t.x) / t.rx, (y - t.y) / t.ry) <= 1 || Math.hypot((t.x + Math.cos(a) * t.rx - s.x) / s.rx, (t.y + Math.sin(a) * t.ry - s.y) / s.ry) <= 1) {
            out.push(`${room.numeral} #${i + 1} "${room.painting.differences[i].note}" touches #${j + 1} "${room.painting.differences[j].note}"`);
            break;
          }
        }
      }
    });
  }
  return out;
});
console.log(report.length ? report.join('\n') : 'no overlapping or faint spots');
await browser.close();
server.close();
