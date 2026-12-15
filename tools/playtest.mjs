// Play-test: plays Room I for real with mouse and keyboard in Chromium, checks the
// counter, misses, loupe, report and next room, and fails on any page error.
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { startStaticServer } from './static-server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const server = await startStaticServer(join(process.cwd(), 'game'), 8093);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('http://localhost:8093/index.html');
await page.waitForTimeout(600);
const text = async (id) => page.$eval('#' + id, (e) => e.textContent);
const check = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) errors.push(msg); };
check(await page.$eval('#screen', (e) => !e.classList.contains('hidden')), 'title card shows');
await page.keyboard.press('Enter');
await page.waitForTimeout(200);
check(await page.$eval('#screen', (e) => e.classList.contains('hidden')), 'Enter opens Room I');
check((await text('left-n')) === '10', 'counter starts at 10 left');
// spots are measured in the page: read them through a stamp of the overlay geometry
const box = await page.$eval('#forgery-overlay', (c) => { const r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
const toScreen = (x, y) => [box.x + (x / 576) * box.w, box.y + (y / 432) * box.h];
// a miss on the bare wall
const clockBefore = await text('clock');
await page.mouse.click(...toScreen(300, 30));
await page.waitForTimeout(100);
check((await text('left-n')) === '10', 'miss leaves counter at 10');
console.log('clock', clockBefore, '->', await text('clock'));
// the loupe
await page.keyboard.press('h');
await page.waitForTimeout(100);
check((await text('loupes')) === '2', 'loupe used: 2 left');
// find all ten by measured spots, through mouse clicks on the MASTER panel
const mbox = await page.$eval('#master-overlay', (c) => { const r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
const spots = await page.evaluate(async () => {
  const { locateForgedSpots } = await import('/src/forgery/locate-forged-spots.js');
  const { ROOMS } = await import('/src/core/room-ladder.js');
  return locateForgedSpots(ROOMS[0].painting);
});
for (let i = 0; i < spots.length - 1; i++) {
  const s = spots[i];
  await page.mouse.click(mbox.x + (s.x / 576) * mbox.w, mbox.y + (s.y / 432) * mbox.h);
  await page.waitForTimeout(60);
}
check((await text('left-n')) === '1', 'nine finds by mouse leave 1');
// the last one by keyboard: aim from the centre with arrows, then Enter
const last = spots[spots.length - 1];
let ax = 288, ay = 216;
await page.keyboard.press('ArrowLeft');
await page.keyboard.press('ArrowRight');
while (Math.abs(ax - last.x) > 8) { const k = ax < last.x ? 'ArrowRight' : 'ArrowLeft'; await page.keyboard.press(k); ax += k === 'ArrowRight' ? 8 : -8; }
while (Math.abs(ay - last.y) > 8) { const k = ay < last.y ? 'ArrowDown' : 'ArrowUp'; await page.keyboard.press(k); ay += k === 'ArrowDown' ? 8 : -8; }
await page.keyboard.press('Enter');
await page.waitForTimeout(1000);
check((await text('left-n')) === '0', 'keyboard stamp finds the last forgery');
check(await page.$eval('#screen', (e) => e.textContent.includes('FORGERY EXPOSED')), 'room report shows');
check(await page.$eval('#screen', (e) => /CAUSE.*EFFECT.*FIX/s.test(e.textContent)), 'report has cause, effect, fix');
await page.screenshot({ path: 'tools/tmp/playtest-report.png' });
await page.keyboard.press('n');
await page.waitForTimeout(300);
check((await text('room-title')).includes('ROOM II'), 'N opens Room II');
await page.keyboard.press('p');
check(await page.$eval('#screen', (e) => e.textContent.includes('PAUSED')), 'P pauses');
await page.keyboard.press('p');
await page.keyboard.press('1');
await page.waitForTimeout(200);
check((await text('room-title')).includes('ROOM I '), '1 returns to Room I');
// let Room I run out: fast-forward through the page clock
await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));
await browser.close();
server.close();
if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exitCode = 1; } else console.log('playtest ok');
