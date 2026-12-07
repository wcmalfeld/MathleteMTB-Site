#!/usr/bin/env node
// Builds the whiteboard's vendored drawing engine into js/vendor/whiteboard/
// (product-specs/whiteboardPlan.md, owner decision 2026-12-06: a vendored
// bundle, so the live site keeps no build step and loads nothing from a
// third-party CDN when a student opens the board).
//
// Run it only when upgrading the engine; the output is committed:
//   node scripts/build-whiteboard-vendor.mjs            (installs the pinned packages in a temp folder; needs npm and the network)
//   node scripts/build-whiteboard-vendor.mjs --from DIR (uses DIR/node_modules, already installed with the versions below)
//
// What it bundles (all MIT): Excalidraw (the drawing engine), React (which
// Excalidraw needs) and Yjs (the shared document for live sessions, Phase 2).
// The result is one ES module plus on-demand chunks, Excalidraw's CSS and its
// fonts (without the 12 MB Chinese handwriting font, Xiaolai). The engine's
// licences are kept in whiteboard-vendor.js.LEGAL.txt, and README.md says
// what's here.

import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';

const VERSIONS = { '@excalidraw/excalidraw': '0.18.1', react: '18.3.1', 'react-dom': '18.3.1', yjs: '13.6.33', esbuild: '0.24.2' };
const OUT = new URL('../js/vendor/whiteboard/', import.meta.url).pathname;

const fromIdx = process.argv.indexOf('--from');
let work = fromIdx > 0 ? path.resolve(process.argv[fromIdx + 1]) : null;
let temp = null;
if (!work) {
  temp = work = mkdtempSync(path.join(tmpdir(), 'wb-vendor-'));
  writeFileSync(path.join(work, 'package.json'), JSON.stringify({ name: 'wb-vendor', private: true, dependencies: VERSIONS }, null, 2));
  console.log('Installing', Object.entries(VERSIONS).map(([k, v]) => k + '@' + v).join(', '));
  execFileSync('npm', ['install', '--no-audit', '--no-fund', '--save-exact'], { cwd: work, stdio: 'inherit' });
}
for (const [name, want] of Object.entries(VERSIONS)) {
  const pkg = JSON.parse(readFileSync(path.join(work, 'node_modules', name, 'package.json'), 'utf8'));
  if (pkg.version !== want) { console.error(`${name} is ${pkg.version}; this script pins ${want}.`); process.exit(1); }
}

// The entry: everything the site's whiteboard modules use, as one ES module.
// The main menu is replaced so it has no links to outside sites (Excalidraw's
// default one links to its own social accounts and cloud product).
writeFileSync(path.join(work, 'wb-entry.jsx'), `
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Excalidraw, MainMenu, exportToCanvas, restoreElements, CaptureUpdateAction, getSceneVersion,
  reconcileElements, convertToExcalidrawElements, getCommonBounds, sceneCoordsToViewportCoords } from '@excalidraw/excalidraw';
import * as Y from 'yjs';

// mountExcalidraw(host, props, { menu: [{ label, onSelect }], clearCanvas: true })
export function mountExcalidraw(host, props = {}, opts = {}) {
  const root = createRoot(host);
  let api = null;
  const ready = new Promise(res => {
    const menu = React.createElement(MainMenu, null,
      ...(opts.menu || []).map((m, i) => React.createElement(MainMenu.Item, { key: 'm' + i, onSelect: m.onSelect }, m.label)),
      opts.clearCanvas === false ? null : React.createElement(MainMenu.DefaultItems.ClearCanvas, { key: 'clear' }));
    root.render(React.createElement(Excalidraw, { ...props, excalidrawAPI: a => { api = a; res(a); } }, menu));
  });
  return { ready, get api() { return api; }, unmount: () => root.unmount() };
}
export { exportToCanvas, restoreElements, CaptureUpdateAction, getSceneVersion, reconcileElements,
  convertToExcalidrawElements, getCommonBounds, sceneCoordsToViewportCoords, Y };
`);

const { build } = await import(path.join(work, 'node_modules', 'esbuild', 'lib', 'main.js'));
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const result = await build({
  absWorkingDir: work,
  entryPoints: { 'whiteboard-vendor': 'wb-entry.jsx' },
  bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020',
  outdir: OUT, chunkNames: 'chunks/[name]-[hash]',
  loader: { '.js': 'jsx', '.css': 'empty', '.woff2': 'empty' },
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.IS_PREACT': '"false"' },
  legalComments: 'linked', logLevel: 'warning', metafile: true
});

const pkgDir = path.join(work, 'node_modules', '@excalidraw', 'excalidraw', 'dist', 'prod');
cpSync(path.join(pkgDir, 'index.css'), path.join(OUT, 'excalidraw.css'));
const fonts = path.join(pkgDir, 'fonts');
for (const f of readdirSync(fonts)) if (f !== 'Xiaolai') cpSync(path.join(fonts, f), path.join(OUT, 'fonts', f), { recursive: true });
function licenceOf(pkg, dir = path.join(work, 'node_modules', pkg.name)) {
  if (typeof pkg.license === 'string') return pkg.license;
  if (pkg.license && pkg.license.type) return pkg.license.type;
  if (Array.isArray(pkg.licenses)) return pkg.licenses.map(l => l.type).join(' OR ');
  const f = existsSync(dir) && readdirSync(dir).find(x => /^licen[cs]e(\.|$)/i.test(x));   // no field: read the file's heading
  return f && /^\s*(The )?MIT License/i.test(readFileSync(path.join(dir, f), 'utf8')) ? 'MIT' : '';
}
// Every package that ended up in the bundle, with its licence text (MIT asks for the notice to travel with the code).
const pkgs = new Set();
for (const input of Object.keys(result.metafile.inputs)) {
  const m = input.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//g);
  if (m) pkgs.add(m[m.length - 1].replace(/^node_modules\/|\/$/g, ''));
}
const notices = [];
for (const name of [...pkgs].sort()) {
  const dir = path.join(work, 'node_modules', name);
  const pkg = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));
  pkg.license = licenceOf(pkg);
  const lic = readdirSync(dir).find(f => /^(licen[cs]e|copying)(\.|$)/i.test(f));
  const text = lic ? readFileSync(path.join(dir, lic), 'utf8').trim()
    : name === '@excalidraw/excalidraw' ? 'MIT License\n\nCopyright (c) 2020 Excalidraw\n\n(The npm package ships without a LICENSE file; the licence is MIT, as in its package.json and https://github.com/excalidraw/excalidraw/blob/master/LICENSE.)'
    : `Licence: ${pkg.license || 'unknown'} (no licence file in the package${(pkg.licenses || []).map(l => '; ' + l.url).join('')}${pkg.author ? '; author: ' + (pkg.author.name || pkg.author) : ''})`;
  notices.push(`## ${name} ${pkg.version} (${pkg.license || 'unknown'})\n\n${text}\n`);
}
const OK = /^\(?(MIT|ISC|Apache-2\.0|BSD-[23]-Clause|0BSD|CC0-1\.0|Zlib|MPL-2\.0)((\s+(OR|AND)\s+)(MIT|ISC|Apache-2\.0|BSD-[23]-Clause|0BSD|CC0-1\.0|Zlib|MPL-2\.0))*\)?$/;
const bad = [...pkgs].filter(n => !OK.test(licenceOf(JSON.parse(readFileSync(path.join(work, 'node_modules', n, 'package.json'), 'utf8')))));
writeFileSync(path.join(OUT, 'LICENSES.md'), `# Licences of the bundled packages\n\nGenerated by scripts/build-whiteboard-vendor.mjs from the packages in the bundle.\n\n${notices.join('\n')}`);
if (bad.length) console.warn('Check these licences by hand:', bad.join(', '));

const size = p => statSync(p).isDirectory() ? readdirSync(p).reduce((s, f) => s + size(path.join(p, f)), 0) : statSync(p).size;
writeFileSync(path.join(OUT, 'README.md'), `# Whiteboard drawing engine (vendored)

Built by \`scripts/build-whiteboard-vendor.mjs\`. Don't edit these files: change the script and rebuild.

| Package | Version | Licence |
|---|---|---|
${Object.entries(VERSIONS).filter(([k]) => k !== 'esbuild').map(([k, v]) => `| ${k} | ${v} | MIT |`).join('\n')}

- \`whiteboard-vendor.js\`: the entry, loaded only when someone opens the whiteboard. Its chunks are in \`chunks/\` (most are never loaded: languages, the diagram converter).
- \`excalidraw.css\`, \`fonts/\` (served from here through \`window.EXCALIDRAW_ASSET_PATH\`; the Chinese handwriting font Xiaolai is left out).
- Licences: \`LICENSES.md\` (every bundled package) and \`whiteboard-vendor.js.LEGAL.txt\`.
`);
console.log(`Wrote js/vendor/whiteboard/ (${(size(OUT) / 1e6).toFixed(1)} MB on disk; entry ${(statSync(path.join(OUT, 'whiteboard-vendor.js')).size / 1e6).toFixed(2)} MB).`);
if (temp) rmSync(temp, { recursive: true, force: true });
