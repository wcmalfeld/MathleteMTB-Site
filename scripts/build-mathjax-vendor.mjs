#!/usr/bin/env node
// Copies MathJax (Apache-2.0) into js/vendor/mathjax/ for the whiteboard's equation
// editor (product-specs/whiteboardPlan.md, Phase 4). The whiteboard draws each
// equation with it as an SVG picture, in the browser.
//
// Run it only when upgrading MathJax; the output is committed:
//   node scripts/build-mathjax-vendor.mjs            (installs the pinned package in a temp folder; needs npm and the network)
//   node scripts/build-mathjax-vendor.mjs --from DIR (uses DIR/node_modules/mathjax, already installed at the version below)
//
// It copies one ready-built file, es5/tex-svg-full.js (LaTeX in, SVG out, every TeX
// extension built in, so nothing else is fetched later), and the licence. SVG output
// draws letters as shapes, so no fonts are needed. Nothing loads from a CDN.
// The owner chose MathJax over the plan's KaTeX on 2026-12-07: KaTeX's HTML can't be
// turned into a picture reliably on iPads.

import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const VERSION = '3.2.2';
const OUT = new URL('../js/vendor/mathjax/', import.meta.url).pathname;

const fromIdx = process.argv.indexOf('--from');
let work = fromIdx > 0 ? path.resolve(process.argv[fromIdx + 1]) : null;
let temp = null;
if (!work) {
  temp = work = mkdtempSync(path.join(tmpdir(), 'mathjax-vendor-'));
  writeFileSync(path.join(work, 'package.json'), JSON.stringify({ name: 'mathjax-vendor', private: true, dependencies: { mathjax: VERSION } }, null, 2));
  console.log('Installing mathjax@' + VERSION);
  execFileSync('npm', ['install', '--no-audit', '--no-fund', '--save-exact', '--ignore-scripts', '--omit=optional'], { cwd: work, stdio: 'inherit' });
}
const pkgDir = path.join(work, 'node_modules', 'mathjax');
const pkg = JSON.parse(readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
if (pkg.version !== VERSION) { console.error(`mathjax is ${pkg.version}; this script pins ${VERSION}.`); process.exit(1); }
if (pkg.license !== 'Apache-2.0') { console.error('Unexpected licence: ' + pkg.license); process.exit(1); }

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(path.join(pkgDir, 'es5', 'tex-svg-full.js'), path.join(OUT, 'tex-svg-full.js'));
cpSync(path.join(pkgDir, 'LICENSE'), path.join(OUT, 'LICENSE'));
writeFileSync(path.join(OUT, 'README.md'), `# MathJax (vendored)

Copied by \`scripts/build-mathjax-vendor.mjs\`. Don't edit these files: change the script and run it again.

| Package | Version | Licence |
|---|---|---|
| mathjax | ${VERSION} | Apache-2.0 (\`LICENSE\`) |

- \`tex-svg-full.js\`: LaTeX in, SVG out, with every TeX extension built in (so nothing else is fetched). The whiteboard loads it only when someone opens the equation editor or a board with an equation on it (js/whiteboard/equation-ui.js), and turns each equation into an SVG picture. SVG draws letters as shapes, so no fonts are needed.
- The whiteboard switches off the TeX extensions that load files or make links (require, autoload, html).
`);
console.log(`Wrote js/vendor/mathjax/ (${(statSync(path.join(OUT, 'tex-svg-full.js')).size / 1e6).toFixed(1)} MB).`);
if (temp) rmSync(temp, { recursive: true, force: true });
