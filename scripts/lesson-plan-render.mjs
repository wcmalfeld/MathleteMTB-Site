// ============================================================
// Lesson plans: draw each built plan at desktop and phone width, check the
// layout, and save screenshots to look at.
//
//   PUPPETEER_DIR=<folder with node_modules/puppeteer-core> \
//   node scripts/lesson-plan-render.mjs <plans .mjs> <output folder>
//
// Run build-teacher-curriculum.mjs first: this draws the built lessons.
// puppeteer-core isn't a site dependency, so it comes from a folder outside
// the repository. Nothing is served: the browser's requests are answered
// from disk, and private-content/ is always refused. Keep the screenshots
// out of the repository too (they show answers).
// ============================================================
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { resolve } from 'path';
const root = resolve(new URL('..', import.meta.url).pathname) + '/';
const [plansFile, outArg] = process.argv.slice(2), dir = process.env.PUPPETEER_DIR;
if (!plansFile || !outArg || !dir) { console.error('usage: PUPPETEER_DIR=<dir> node scripts/lesson-plan-render.mjs <plans .mjs> <output folder>'); process.exit(2); }
const out = resolve(outArg) + '/';
if (out.startsWith(root) && !out.startsWith(root + 'private-content/')) { console.error('The screenshots show answers: choose a folder outside the repository.'); process.exit(2); }
mkdirSync(out, { recursive: true });
const puppeteer = (await import(pathToFileURL(createRequire(resolve(dir) + '/x.js').resolve('puppeteer-core')).href)).default;
const ids = new Set((await import(pathToFileURL(resolve(root, plansFile)).href)).default.map(p => p.topic || p.id));
const rows = JSON.parse(readFileSync(root + 'private-content/build/teacher-lessons.json', 'utf8')).filter(b => ids.has(b.topic_id));
if (rows.length !== ids.size) { console.error(`${ids.size} plans but ${rows.length} built lessons: run build-teacher-curriculum.mjs first.`); process.exit(2); }
const type = f => f.endsWith('.css') ? 'text/css' : f.endsWith('.js') || f.endsWith('.mjs') ? 'text/javascript' : f.endsWith('.svg') ? 'image/svg+xml' : 'application/octet-stream';
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
let bad = 0;
for (const row of rows) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="/css/site.css"><link rel="stylesheet" href="/css/teacher-curriculum.css"></head>
<body><div class="wrap tc-workspace"><nav class="tc-toc"></nav><div class="tc-plan" id="p"></div></div><script type="module">
import { renderLesson } from '/js/teacher-curriculum/render.js';
document.getElementById('p').append(renderLesson(${JSON.stringify(row.content).replace(/</g, '\\u003c')}, {})); document.body.dataset.done = '1';</script></body></html>`;
  for (const [width, tag] of [[1280, 'desktop'], [390, 'phone']]) {
    const page = await browser.newPage(), errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.setRequestInterception(true);
    page.on('request', r => {
      const u = new URL(r.url());
      if (u.pathname === '/') return r.respond({ contentType: 'text/html', body: html });
      const f = resolve(root, '.' + decodeURIComponent(u.pathname));
      if (u.host === 'plan.local' && f.startsWith(root) && !f.startsWith(root + 'private') && existsSync(f)) return r.respond({ contentType: type(f), body: readFileSync(f) });
      r.respond({ status: 404, body: '' });
    });
    await page.setViewport({ width, height: 900 });
    await page.goto('http://plan.local/'); await page.waitForSelector('body[data-done]', { timeout: 8000 });
    const info = await page.evaluate(() => ({
      sections: document.querySelectorAll('.tc-sec-title').length, figures: document.querySelectorAll('#p svg').length,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      rawMarkup: (document.getElementById('p').innerText.match(/\\(?:frac|times|angle|overline|overrightarrow|sqrt|div)/g) || []).slice(0, 3),
      wideMath: [...document.querySelectorAll('#p .m')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.tc-scroll, .tc-table-wrap, .tc-formula')).map(e => e.textContent.slice(0, 30)).slice(0, 4) }));
    const slug = row.topic_id.split('.').pop(), ok = !errs.length && !info.overflow && !info.rawMarkup.length && !info.wideMath.length;
    if (!ok) bad++;
    await page.screenshot({ path: `${out}${slug}-${tag}.png`, fullPage: true });
    let n = 0;
    for (const f of await page.$$('#p svg')) { const b = await f.boundingBox(); if (b && b.width > 120 && b.height > 60) await f.screenshot({ path: `${out}${slug}-figure${n++}-${tag}.png` }); }
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${slug} ${tag} ${JSON.stringify(info)}${errs.length ? ' errors: ' + errs.join('; ') : ''}`);
    await page.close();
  }
}
await browser.close();
console.log(`\n${rows.length * 2 - bad} of ${rows.length * 2} renders clean. Screenshots: ${out}`);
process.exit(bad ? 1 : 0);
