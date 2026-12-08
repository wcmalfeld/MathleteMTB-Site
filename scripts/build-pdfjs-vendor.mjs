#!/usr/bin/env node
// Copies Mozilla's pdf.js (Apache-2.0) into js/vendor/pdfjs/ for the whiteboard's
// PDF uploads (product-specs/whiteboardPlan.md, Phase 3). The whiteboard turns
// each page of an uploaded worksheet into an image with it, in the browser.
//
// Run it only when upgrading pdf.js; the output is committed:
//   node scripts/build-pdfjs-vendor.mjs            (installs the pinned package in a temp folder; needs npm and the network)
//   node scripts/build-pdfjs-vendor.mjs --from DIR (uses DIR/node_modules/pdfjs-dist, already installed at the version below)
//
// It copies pdf.js's ready-built "legacy" files (they run in older browsers too,
// such as older iPads) and its licence. Nothing is rebuilt and nothing loads from
// a CDN. pdf.js's standard fonts are left out: some are GPL-licensed, and a
// browser can show a PDF's unembedded fonts with its own (useSystemFonts).
// The whiteboard loads these only when someone uploads a PDF.

import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, statSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const VERSION = '6.5.438';
const OUT = new URL('../js/vendor/pdfjs/', import.meta.url).pathname;

const fromIdx = process.argv.indexOf('--from');
let work = fromIdx > 0 ? path.resolve(process.argv[fromIdx + 1]) : null;
let temp = null;
if (!work) {
  temp = work = mkdtempSync(path.join(tmpdir(), 'pdfjs-vendor-'));
  writeFileSync(path.join(work, 'package.json'), JSON.stringify({ name: 'pdfjs-vendor', private: true, dependencies: { 'pdfjs-dist': VERSION } }, null, 2));
  console.log('Installing pdfjs-dist@' + VERSION);
  execFileSync('npm', ['install', '--no-audit', '--no-fund', '--save-exact', '--ignore-scripts', '--omit=optional'], { cwd: work, stdio: 'inherit' });
}
const pkgDir = path.join(work, 'node_modules', 'pdfjs-dist');
const pkg = JSON.parse(readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
if (pkg.version !== VERSION) { console.error(`pdfjs-dist is ${pkg.version}; this script pins ${VERSION}.`); process.exit(1); }
if (pkg.license !== 'Apache-2.0') { console.error('Unexpected licence: ' + pkg.license); process.exit(1); }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const f of ['pdf.min.mjs', 'pdf.worker.min.mjs']) cpSync(path.join(pkgDir, 'legacy', 'build', f), path.join(OUT, f));
cpSync(path.join(pkgDir, 'LICENSE'), path.join(OUT, 'LICENSE'));

const size = p => statSync(p).isDirectory() ? readdirSync(p).reduce((s, f) => s + size(path.join(p, f)), 0) : statSync(p).size;
writeFileSync(path.join(OUT, 'README.md'), `# pdf.js (vendored)

Copied by \`scripts/build-pdfjs-vendor.mjs\`. Don't edit these files: change the script and run it again.

| Package | Version | Licence |
|---|---|---|
| pdfjs-dist (Mozilla pdf.js) | ${VERSION} | Apache-2.0 (\`LICENSE\`) |

- \`pdf.min.mjs\` and \`pdf.worker.min.mjs\`: pdf.js's "legacy" build, which also runs in older browsers. The whiteboard loads them only when someone uploads a PDF, and turns each page into an image (js/whiteboard/uploads.js). It opens PDFs with \`isEvalSupported: false\`, so a PDF can't run code.
- Not included: pdf.js's standard fonts (some are GPL-licensed). For a PDF that doesn't embed its fonts, the browser's own fonts are used.
- Not included: the character maps for Chinese, Japanese and Korean PDFs (about 1.5 MB). Such a PDF's text may show as boxes.
`);
console.log(`Wrote js/vendor/pdfjs/ (${(size(OUT) / 1e6).toFixed(1)} MB on disk).`);
if (temp) rmSync(temp, { recursive: true, force: true });
