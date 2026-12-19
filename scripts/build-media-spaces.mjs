// Writes the photo and video spaces (docs/MEDIA-SPACES.md) into the hand-edited pages
// that have them: the home page, About, Our Story (learning-lab/video-spaces/pages.js)
// and the single-page labs Jump Lab and Gear Ratio Lab (learning-lab/video-spaces/labs/).
// Each goes between  <!-- BUILD:media-space <id> -->  and  <!-- /BUILD:media-space -->.
// (Classes and Teacher Curriculum pages get theirs from their own builders.)
//   node scripts/build-media-spaces.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { PAGE_SPACES } from '../learning-lab/video-spaces/pages.js';
import { LAB_SPACES, slotHtml } from '../learning-lab/video-spaces/spaces.js';

const root = new URL('../', import.meta.url);
export const SINGLE_PAGE_LABS = ['jump-lab', 'gear-ratio-lab'];

export function targets() {
  return [...PAGE_SPACES.map(s => ({ file: s.file, space: s, cls: 'wrap vs-slot' })),
    ...LAB_SPACES.filter(s => SINGLE_PAGE_LABS.includes(s.lab)).map(s => ({ file: `learning-lab/${s.lab}/index.html`, space: s, cls: 'vs-slot vs-slot--page' }))];
}
// { file: html } for every page that changes.
export function render(read = f => readFileSync(new URL(f, root), 'utf8')) {
  const out = {};
  for (const { file, space, cls } of targets()) {
    const html = out[file] || read(file), esc = space.id.replace(/\./g, '\\.');
    const re = new RegExp(`(<!-- BUILD:media-space ${esc} -->)[\\s\\S]*?(<!-- /BUILD:media-space -->)`);
    if (!re.test(html)) throw new Error(`${file} is missing <!-- BUILD:media-space ${space.id} --> … <!-- /BUILD:media-space -->`);
    out[file] = html.replace(re, (m, a, b) => a + slotHtml(space, cls) + b);
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pages = render();
  for (const [f, html] of Object.entries(pages)) writeFileSync(new URL(f, root), html);
  console.log(`wrote ${targets().length} spaces into ${Object.keys(pages).length} pages`);
}
