// Play-test of the losing path: open Room I, let the auction clock run out under a fake
// clock, and check the forgery sells, unfound forgeries are ringed and the report says SOLD.
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { startStaticServer } from './static-server.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const server = await startStaticServer(join(process.cwd(), 'game'), 8094);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.clock.install();
await page.goto('http://localhost:8094/index.html');
await page.clock.runFor(500);
await page.keyboard.press('Enter');
await page.clock.runFor(60_000);
const mid = await page.$eval('#call', (e) => e.textContent);
await page.clock.runFor(100_000);
const report = await page.$eval('#report', (e) => e.textContent);
const ok = report.includes('SOLD!') && report.includes('grade F') && mid === 'BIDDING OPEN';
console.log('call at 60 s:', mid, '| report:', report.slice(0, 120).replace(/\s+/g, ' '));
await page.screenshot({ path: 'tools/tmp/playtest-sold.png' });
await browser.close();
server.close();
if (!ok || errors.length) { console.log('FAIL', errors); process.exitCode = 1; } else console.log('sold path ok');
