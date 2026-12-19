// Where the photo and video spaces must be (docs/MEDIA-SPACES.md), for
// scripts/test-video-spaces.mjs and scripts/check-site.mjs.
//
// expectedRoutes(lab id) -> the routes a live lab must have a space on: its opening
// page and every lesson. Read from the lab itself, so a new lesson needs a new space.
//   mission shell (missions.js)   'start' and every mission
//   lesson kit (lesson.js)        'start' and every section
//   own shells                    every section of their navigation (the first is the opening page)
//   single-page labs              'page'
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const SINGLE = ['jump-lab', 'gear-ratio-lab'];
const OWN = { 'jump-trajectory-lab': 'logic/progress.js', 'berm-lab': 'logic/progress.js' };

export async function liveLabs() {
  const { ACTIVITIES } = await import('../content/classes/activities.mjs');
  return ACTIVITIES.filter(a => a.status === 'live');
}

export async function expectedRoutes(id) {
  if (SINGLE.includes(id)) return ['page'];
  if (OWN[id]) return [...(await import(new URL(`learning-lab/${id}/${OWN[id]}`, root))).SECTIONS];
  const dir = new URL(`learning-lab/${id}/`, root);
  for (const f of readdirSync(dir).filter(x => x.endsWith('.js') && x !== 'main.js')) {
    const src = readFileSync(new URL(f, dir), 'utf8');
    if (!/mountMissions\(|mountLesson\(/.test(src)) continue;
    const m = await import(new URL(f, dir));
    if (m.LAB && m.LAB.missions) return ['start', ...m.LAB.missions.map(x => x.id)];
    if (m.LESSON && m.LESSON.sections) return ['start', ...m.LESSON.sections.map(x => x.id)];
  }
  throw new Error(`${id}: can't tell which pages the lab has`);
}

export const labFileExists = id => existsSync(new URL(`learning-lab/video-spaces/labs/${id}.js`, root));
export const SINGLE_PAGE_LABS = SINGLE;

// Every space id written into a generated or hand-edited page, with the file it's in.
export function pageSlots(files) {
  const out = [];
  for (const f of files) {
    const html = readFileSync(new URL(f, root), 'utf8');
    for (const m of html.matchAll(/<div class="[^"]*vs-slot[^"]*" data-video-space="([^"]+)" data-vs-title="([^"]*)" data-vs-watch="([^"]*)" data-vs-film="([^"]*)"/g))
      out.push({ file: f, id: m[1], title: m[2], watch: m[3], film: m[4] });
  }
  return out;
}
// The generated Classes and Teacher Curriculum pages.
export function generatedPages() {
  const walk = (d, acc = []) => { for (const e of readdirSync(new URL(d, root), { withFileTypes: true })) { if (e.isDirectory()) walk(d + e.name + '/', acc); else if (e.name === 'index.html') acc.push(d + e.name); } return acc; };
  return ['classes/', 'ski/classes/', 'teacher-curriculum/'].flatMap(d => walk(d));
}
