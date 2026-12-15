// ============================================================
// Lesson plans: does the class lesson reuse the homework lab's own items?
//
//   node scripts/lesson-plan-overlap.mjs <plans .mjs> <lab id>
//   e.g. node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u1-foundations-of-algebra.mjs dream-line-project
//
// Lists every calculation (two or more operations, or an "a op b = c"
// statement) and every decimal used in class that also appears in the lab's
// learning-lab/<id>/logic/*.js. homework.review is left out: it is meant to
// use the lab, after the homework. Decimal matches are often coincidence;
// read each one. A clean run is not proof: the lab may word an item
// differently (a fraction "with 30 − 6 on top"), so read the lab too.
// Used by .claude/skills/plan-mathlete-unit. Prints no answers.
// ============================================================
import { readFileSync, readdirSync } from 'fs';
import { pathToFileURL } from 'url';
const root = new URL('..', import.meta.url).pathname;
const [plansFile, labId] = process.argv.slice(2);
if (!plansFile || !labId) { console.error('usage: node scripts/lesson-plan-overlap.mjs <plans .mjs> <lab id>'); process.exit(2); }
const norm = s => s.replace(/\\times|×|\\cdot|·/g, '*').replace(/\\div|÷/g, '/').replace(/−|–/g, '-').replace(/²/g, '^2').replace(/³/g, '^3')
  .replace(/\\ne/g, '≠').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\\\\/g, '\\').replace(/\s+/g, '').replace(/[{}]/g, '');
const dir = root + `learning-lab/${labId}/logic/`;
const lab = norm(readdirSync(dir).filter(f => f.endsWith('.js')).map(f => readFileSync(dir + f, 'utf8')).join('\n'));
const plans = (await import(pathToFileURL(root + plansFile).href)).default;
const CLASS = ['foundation', 'stages', 'activity', 'guided', 'practice', 'exit', 'warmup', 'mtb', 'resources'];
let total = 0;
for (const P of plans) {
  const texts = [], walk = v => typeof v === 'string' ? texts.push(v) : Array.isArray(v) ? v.forEach(walk) : v && typeof v === 'object' ? Object.values(v).forEach(walk) : 0;
  CLASS.forEach(k => walk(P[k]));
  const calc = new Set(), dec = new Set();
  for (const t of texts) for (const m of t.match(/(?<!\\)\$[^$]+(?<!\\)\$/g) || []) {
    const s = norm(m.slice(1, -1));
    for (const c of s.match(/[\d.()[\]-]+(?:[-+*/^=≠][\d.()[\]-]+){2,}/g) || []) if (c.replace(/[()[\]]/g, '').length >= 5 && lab.includes(c)) calc.add(c);
    for (const c of s.match(/[\d.()[\]-]+(?:[-+*/^][\d.()[\]-]+){1,}/g) || []) if (c.replace(/[()[\]]/g, '').length >= 6 && lab.includes(c)) calc.add(c);
    for (const d of s.match(/\d+\.\d+/g) || []) if (new RegExp('(?<![\\d.])' + d.replace('.', '\\.') + '(?!\\d)').test(lab)) dec.add(d);
  }
  total += calc.size;
  console.log(`${P.id}\n  calculations also in the lab: ${calc.size ? [...calc].join('  ') : 'none'}\n  decimals also in the lab (check context): ${dec.size ? [...dec].join(' ') : 'none'}`);
}
console.log(total ? `\n${total} calculation(s) also in the lab: change them, or say in the report why they stay.` : '\nNo calculations shared with the lab.');
