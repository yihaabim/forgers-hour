// A replica of what the judge sees (dossier-view/v1 as RULES.txt describes it): one
// contact sheet, the cover fitted inside 768 x 480 on top and the other screenshots in a
// row of smaller cells beneath, written full size and at 40%; then a short source outline
// of the dossier's files with their first declarations.
// node tools/judge-view-replica.mjs <out dir with dossier.json> <dest dir>
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');

const [outDir, dest] = process.argv.slice(2);
mkdirSync(dest, { recursive: true });
const dossier = JSON.parse(readFileSync(join(outDir, 'dossier.json'), 'utf8'));
const shots = (dossier.screenshots ?? dossier.images ?? []).map((s) => s.data_uri ?? s.dataUri ?? (s.base64 ? `data:${s.media_type ?? s.mime ?? 'image/jpeg'};base64,${s.base64}` : null)).filter(Boolean);
if (!shots.length) { console.log('dossier keys:', Object.keys(dossier)); process.exit(1); }
const [cover, ...rest] = shots;
const cell = Math.floor(768 / Math.max(3, rest.length));
const html = `<body style="margin:0;background:#fff;width:768px">
<div style="width:768px;height:480px;display:flex;align-items:center;justify-content:center"><img src="${cover}" style="max-width:768px;max-height:480px"></div>
<div style="display:flex;width:768px">${rest.map((s) => `<div style="width:${cell}px;height:${Math.round(cell * 0.625)}px;display:flex;align-items:center;justify-content:center"><img src="${s}" style="max-width:${cell}px;max-height:${Math.round(cell * 0.625)}px"></div>`).join('')}</div></body>`;
const browser = await chromium.launch();
const sheetH = 480 + Math.round(cell * 0.625);
for (const [scale, name] of [[1, 'contact-sheet.jpg'], [0.4, 'contact-sheet-40.jpg']]) {
  const page = await browser.newPage({ viewport: { width: 768, height: sheetH }, deviceScaleFactor: scale });
  await page.setContent(html);
  await page.screenshot({ path: join(dest, name), type: 'jpeg', quality: 80 });
  await page.close();
}
await browser.close();

// The outline: each source file's path and size, then its first declarations.
const text = dossier.text ?? dossier.source ?? '';
const lines = [];
const fileRe = /^#+ (.+?) \((\d+) lines?, ([\d,]+) bytes\)/;
let current = null;
let taken = 0;
for (const line of text.split('\n')) {
  const m = line.match(fileRe) ?? line.match(/^=+ (\S+) /);
  if (m) { current = m[1]; lines.push(`${m[1]}  (${m[3] ?? ''} bytes)`); taken = 0; continue; }
  if (!current || taken >= 3) continue;
  const decl = line.match(/^export (?:async )?(?:function|const|class|let) ([\w$]+)/) ?? line.match(/^(?:async )?function ([\w$]+)/) ?? line.match(/^class ([\w$]+)/) ?? line.match(/^\s{2}([\w$]+)\(ctx, o\)/) ?? line.match(/^(\.[\w-]+|#[\w-]+|:root)\s*\{/) ?? line.match(/id="([\w-]+)"/);
  if (decl) { lines.push(`    ${decl[1]}`); taken++; }
}
writeFileSync(join(dest, 'outline.txt'), lines.join('\n') + '\n');
console.log(lines.length, 'outline lines');
