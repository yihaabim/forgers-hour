// Dev check: paints each painting's master and forgery side by side, saves a PNG,
// and prints each difference's measured spot and changed-pixel count.
// node tools/preview-paintings.mjs <painting-module> <export-name>
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { startStaticServer } from './static-server.mjs';
import { join } from 'node:path';

const [mod, name] = process.argv.slice(2); // mod: a file under game/src/rooms/
const server = await startStaticServer(join(process.cwd(), 'game'), 8091);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1180, height: 460 } });
page.on('console', (m) => console.log('[page]', m.text()));
page.on('pageerror', (e) => console.log('[error]', e.message));
await page.goto('http://localhost:8091/index.html?preview=1');
await page.setContent(`<body style="margin:0;background:#222"><canvas id=a></canvas> <canvas id=b></canvas>
<script type=module>
import { paintCanvas } from '/src/paintings/paint-canvas.js';
import { masterObjects, forgeAll } from '/src/forgery/forge-the-copy.js';
import { locateForgedSpots } from '/src/forgery/locate-forged-spots.js';
import { ${name} as P } from '/src/rooms/${mod}.js';
const t0 = performance.now();
paintCanvas(document.getElementById('a'), P, masterObjects(P));
const ctx = paintCanvas(document.getElementById('b'), P, forgeAll(P));
const spots = locateForgedSpots(P);
spots.forEach((s, i) => { ctx.strokeStyle = 'lime'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.stroke(); console.log(i + 1, P.differences[i].trick, P.differences[i].note, JSON.stringify({x: Math.round(s.x), y: Math.round(s.y), rx: Math.round(s.rx), ry: Math.round(s.ry), r: Math.round(s.r), px: s.pixels})); });
console.log('ms', Math.round(performance.now() - t0));
window.done = true;
</script></body>`);
await page.waitForFunction(() => window.done === true, null, { timeout: 20000 }).catch((e) => console.log('timeout', e.message));
await page.screenshot({ path: `tools/tmp/${mod}.png` });
await browser.close();
server.close();
