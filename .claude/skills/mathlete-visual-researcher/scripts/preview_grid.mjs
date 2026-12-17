#!/usr/bin/env node
// Numbered contact sheets of search candidates, so many can be looked at at once.
//
//   node preview_grid.mjs <pack-dir> [--per 20] [--only <id,id,…>] [--png]
//
// Reads research/candidates.json and the previews search_images.mjs saved in research/previews/,
// and writes research/grid-01.html, grid-02.html … (about 20 photos a sheet) plus
// research/grid-legend.txt, which maps each number to its candidate id, size, licence and title.
// With --png it renders each sheet to grid-NN.png with headless Chrome (if installed), so the
// sheets can be read as images. Candidates without a preview are listed in the legend as such.
// --only makes a separate shortlist (pick-01.html, pick-legend.txt) and leaves the full sheets and their numbers alone.
// Look at a shortlisted photo at full size before choosing it (SKILL.md step 4).

import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { esc, findCandidate, shortTitle, slug } from './lib.mjs';

const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const dir = args[0];
if (!dir || !existsSync(join(dir, 'research', 'candidates.json'))) { console.error('usage: preview_grid.mjs <pack-dir> [--per 20] [--only id,id] [--png]   (needs research/candidates.json)'); process.exit(2); }
const per = Math.max(4, Number(opt('--per')) || 20);
let cands = JSON.parse(readFileSync(join(dir, 'research', 'candidates.json'), 'utf8'));
const only = opt('--only'), kind = only ? 'pick' : 'grid';
if (only) { const ids = only.split(',').map(s => s.trim()), hits = ids.map(id => findCandidate(cands, id)); ids.forEach((id, i) => { if (!hits[i]) console.error(`  ${id}: not found, or not unique`); }); cands = [...new Set(hits.filter(Boolean))]; }
const pdir = join(dir, 'research', 'previews');
const files = existsSync(pdir) ? readdirSync(pdir) : [];
const previewOf = c => { const stem = slug(c.id); return files.find(f => f.replace(/\.[a-z]+$/i, '') === stem); };

// Sheets from an earlier run would mix with this one's numbers: remove them first.
for (const f of readdirSync(join(dir, 'research'))) if (new RegExp(`^${kind}-\\d+\\.(html|png)$`).test(f)) unlinkSync(join(dir, 'research', f));
const legend = [], sheets = [];
for (let s = 0; s * per < cands.length; s++) {
  const page = cands.slice(s * per, (s + 1) * per);
  const cells = page.map((c, i) => {
    const n = s * per + i + 1, p = previewOf(c);
    legend.push(`${String(n).padStart(3)}  ${c.id}  ${c.width}×${c.height}  ${c.licence?.name || '?'}  ${shortTitle(c.title, 70)}${p ? '' : '  (no preview)'}`);
    return `<figure><b>${n}</b>${p ? `<img src="previews/${esc(p)}" alt="">` : '<div class="none">no preview</div>'}<figcaption>${c.width}×${c.height} · ${esc(c.licence?.code || '?')}</figcaption></figure>`;
  }).join('');
  const name = `${kind}-${String(s + 1).padStart(2, '0')}.html`;
  writeFileSync(join(dir, 'research', name), `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:8px;background:#111;color:#eee;font:13px Arial,sans-serif}main{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
figure{margin:0;position:relative;background:#222}img,.none{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}.none{display:grid;place-items:center;color:#888}
b{position:absolute;top:4px;left:4px;background:#47DD2C;color:#000;padding:1px 6px;border-radius:3px;font-size:15px}figcaption{padding:2px 4px;color:#aaa}</style></head><body><main>${cells}</main></body></html>\n`);
  sheets.push(name);
}
writeFileSync(join(dir, 'research', kind + '-legend.txt'), legend.join('\n') + '\n');
console.log(`${cands.length} candidates on ${sheets.length} sheet(s): ${sheets.map(f => join(dir, 'research', f)).join(', ')}\nLegend: ${join(dir, 'research', kind + '-legend.txt')}`);

if (args.includes('--png')) {
  const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
  if (!chrome) { console.log('No Chrome found: open the HTML sheets instead.'); process.exit(0); }
  for (const f of sheets) {
    const out = resolve(dir, 'research', f.replace('.html', '.png'));
    const rows = Math.ceil(Math.min(per, cands.length) / 5);
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--screenshot=${out}`, `--window-size=1400,${Math.max(400, rows * 225 + 20)}`, 'file://' + resolve(dir, 'research', f)], { stdio: 'ignore', timeout: 60000 });
    console.log('  ' + out);
  }
}
