// Takes the entry's screenshots: opens game/index.html?shot=<name> in Chromium at
// 1280 x 800, waits for the scripted hunt to render, and saves a JPEG per shot.
// node tools/take-screenshots.mjs [outDir]
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { mkdirSync, statSync } from 'node:fs';
import { startStaticServer } from './static-server.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
export const SHOT_LIST = [
  ['1-cover-alpine-inn-bid-x4.jpg', 'alpine-push'],
  ['2-night-market-pot-burned.jpg', 'market-burn'],
  ['3-casebook-five-galleries.jpg', 'casebook'],
  ['4-orangery-report-grade-s.jpg', 'orangery-report'],
];

const outDir = process.argv[2] ?? 'screenshots';
mkdirSync(outDir, { recursive: true });
const server = await startStaticServer(join(process.cwd(), 'game'), 8092);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const problems = [];
page.on('pageerror', (e) => problems.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(m.text()); });
page.on('request', (r) => { if (!r.url().startsWith('http://localhost:8092/')) problems.push('network: ' + r.url()); });
for (const [file, shot] of SHOT_LIST) {
  await page.goto(`http://localhost:8092/index.html?shot=${shot}`);
  await page.waitForSelector('body[data-shot-ready="yes"]', { timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  const path = join(outDir, file);
  await page.screenshot({ path, type: 'jpeg', quality: 86 });
  console.log(file, statSync(path).size, 'bytes');
}
await browser.close();
server.close();
if (problems.length) { console.log('PROBLEMS:\n' + problems.join('\n')); process.exitCode = 1; }
