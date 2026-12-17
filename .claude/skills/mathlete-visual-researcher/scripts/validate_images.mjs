#!/usr/bin/env node
// Check every image file in a pack folder from its own bytes.
//
//   node validate_images.mjs <pack-dir> [--min 1000] [--web-copy <dir>]
//
// For each image: a real JPEG/PNG/WebP/GIF (not an HTML error page), complete, its size,
// long edge at least --min px, whether a 16:9 hero crop can be 1600 px wide, whether it
// carries EXIF/XMP metadata or GPS. Across the pack: exact duplicates (same bytes) and the
// same photo twice (same source page). Every file must match research/downloads.json.
// Writes research/validation.json. Exits 1 if any file fails.
//
// --web-copy writes JPEG copies with their EXIF/XMP/comment blocks removed (same pixels,
// nothing re-encoded) into <dir>, ready to place on the site. Resizing is up to the person
// placing them (the site keeps photos under 400 KB).

import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { sniff, sha256, heroCrop, longEdge, stripJpeg, flickrId } from './lib.mjs';

const args = process.argv.slice(2), dir = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const min = Number(opt('min', 1000)) || 1000, web = opt('web-copy', null);
if (!dir || !existsSync(dir)) { console.error('usage: validate_images.mjs <pack-dir> [--min 1000] [--web-copy <dir>]'); process.exit(2); }

const dlFile = join(dir, 'research', 'downloads.json');
const downloads = existsSync(dlFile) ? JSON.parse(readFileSync(dlFile, 'utf8')) : [];
const files = readdirSync(dir).filter(f => /\.(jpe?g|png|webp|gif)$/i.test(f)).sort();
const rows = [], hashes = new Map();
for (const f of files) {
  const b = readFileSync(join(dir, f)), s = sniff(b), h = sha256(b), d = downloads.find(x => x.file === f), problems = [], notes = [];
  if (!['jpeg', 'png', 'webp', 'gif'].includes(s.format)) problems.push(`not an image (${s.format || 'unknown bytes'})`);
  else {
    const named = f.split('.').pop().toLowerCase().replace('jpg', 'jpeg');
    if (named !== s.format) problems.push(`named .${f.split('.').pop()} but is ${s.format}`);
    if (s.complete === false) problems.push('incomplete file (cut short)');
    if (!s.width || !s.height) problems.push('size unreadable');
    else if (longEdge(s) < min) problems.push(`low resolution: ${s.width}×${s.height} (long edge under ${min})`);
  }
  if (hashes.has(h)) problems.push('exact duplicate of ' + hashes.get(h)); else hashes.set(h, f);
  if (!d) problems.push('not in research/downloads.json (where did it come from?)');
  else {
    if (d.sha256 && d.sha256 !== h) problems.push('changed since download (hash differs)');
    const fk = flickrId(d), twin = downloads.find(x => x !== d && x.file && ((x.sourcePage && x.sourcePage === d.sourcePage) || (fk && flickrId(x) === fk)));
    if (twin) problems.push('same source photo as ' + twin.file);
  }
  if (s.gps) notes.push('GPS location in EXIF: strip before publishing');
  else if (s.metadata) notes.push('EXIF/XMP metadata: strip before publishing');
  const hero = heroCrop(s);
  rows.push({ file: f, format: s.format, width: s.width, height: s.height, bytes: b.length, sha256: h, heroCrop16x9: hero.ok ? `${hero.width}×${hero.height}` : `too small (${hero.width} px wide)`, metadata: !!s.metadata, gps: !!s.gps, ok: !problems.length, problems, notes });
  if (web && s.format === 'jpeg' && !problems.length) { mkdirSync(web, { recursive: true }); writeFileSync(join(web, f), stripJpeg(b)); }
}
// Every downloaded entry must still have its file.
const missing = downloads.filter(d => d.status === 'downloaded' && !files.includes(d.file)).map(d => d.file);
writeFileSync(join(dir, 'research', 'validation.json'), JSON.stringify({ checked: new Date().toISOString(), downloadsHash: existsSync(dlFile) ? sha256(readFileSync(dlFile)) : '', min, files: rows, missing }, null, 2) + '\n');

const bad = rows.filter(r => !r.ok);
console.log(`${rows.length} files checked, ${rows.length - bad.length} OK, ${bad.length} failed` + (missing.length ? `, ${missing.length} downloaded files missing: ${missing.join(', ')}` : ''));
for (const r of rows) console.log(`  ${r.ok ? 'OK  ' : 'FAIL'} ${r.file.padEnd(36)} ${r.format || '?'} ${r.width}×${r.height} ${Math.round(r.bytes / 1024)} KB  16:9 crop ${r.heroCrop16x9}` + (r.problems.length ? '  ✗ ' + r.problems.join('; ') : '') + (r.notes.length ? '  · ' + r.notes.join('; ') : ''));
if (web) console.log(`Web copies without metadata: ${web}`);
process.exit(bad.length || missing.length ? 1 : 0);
