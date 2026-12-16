// ============================================================
// Lesson plans: do answers leak, and does class reuse the homework lab?
//
//   node scripts/lesson-plan-scan.mjs <plans .mjs> <lab id> [report.md …] [--kept] [--phrases]
//
// Two levels.
// FAIL (exit code 1): must be zero before a review or a sign-off.
//   1. a whole answer in the public files (lessons.json, the topic pages)
//   2. a whole answer still in the plan after its answer fields are stripped,
//      as lesson_without_answers() does (supabase/teacher-curriculum.sql)
//   3. a whole answer in a report named on the command line
//   (Answers under 16 characters, such as "No solution", are left to READ:
//   they turn up in questions and definitions by coincidence.)
// READ (exit code 0): judge each line in context; some are coincidence.
//   4. an equation, decimal, angle or "x = 5" from an answer in the text a
//      teacher without answer access still sees
//   5. wording in that text that names a result instead of a method
//   6. an expression or a solving step ("5x = 90") shared with the lab, taken
//      from every question the lab can generate, not only from its source code
//   7. an exit question that asks for something the class was just asked
//   8. a calculation from an answer in a report
// --kept prints every expect, ifWrong, followup, note, extension and
// investigate line, to read through. --phrases lists the six-word phrases
// shared with the lab (definitions are normal; scenarios are not). --all lists
// every small shared expression too (x + 5): mostly noise in algebra units.
//
// The output quotes private plans: never paste its READ lines into a
// committed file. Companion to lesson-plan-overlap.mjs (source-code search).
// Used by the plan-mathlete-unit and review-mathlete-lesson-plans skills.
// ============================================================
import { readFileSync, existsSync, readdirSync } from 'fs';
import { pathToFileURL } from 'url';
import { resolve } from 'path';
const root = new URL('..', import.meta.url).pathname;
const args = process.argv.slice(2), flags = new Set(args.filter(a => a.startsWith('--')));
const [plansFile, labId, ...reports] = args.filter(a => !a.startsWith('--'));
if (!plansFile || !labId) { console.error('usage: node scripts/lesson-plan-scan.mjs <plans .mjs> <lab id> [report.md …] [--kept] [--phrases]'); process.exit(2); }
const plans = (await import(pathToFileURL(resolve(root, plansFile)).href)).default.filter(p => p.format === 2);
if (!plans.length) { console.error('No format 2 plans in ' + plansFile); process.exit(2); }

const tight = s => s.replace(/\$/g, '').replace(/\\(?:,|;|!| )/g, '').replace(/[−–]/g, '-').replace(/\s+/g, '');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const strings = (v, out = [], seen = new Set()) => {
  if (typeof v === 'string') out.push(v);
  else if (v && typeof v === 'object' && !seen.has(v)) { seen.add(v); for (const x of Object.values(v)) strings(x, out, seen); }
  return out;
};

// Every answer, with a name for it.
const answersOf = P => [
  ...(P.warmup || []).map((x, i) => [`warmup[${i}]`, x.a]),
  ...P.stages.flatMap((s, i) => s.check ? [[`stages[${i}].check`, s.check.a]] : []),
  ...P.guided.flatMap((g, i) => [[`guided[${i}]`, g.answer], ...(g.steps || []).map((t, j) => [`guided[${i}].steps[${j}]`, t])]),
  ...P.practice.flatMap((x, i) => [[`practice[${i}]`, x.a], ...(x.work ? [[`practice[${i}].work`, [].concat(x.work).join(' ')]] : [])]),
  ...P.exit.map((x, i) => [`exit[${i}]`, x.a]),
  ...P.activity.answers.map((a, i) => [`activity.answers[${i}]`, a]),
  ...P.homework.review.map((r, i) => [`homework.review[${i}]`, r.a]),
  ...((P.resources || {}).challenge || []).map((c, i) => [`challenge[${i}]`, c.a])
].filter(([, a]) => typeof a === 'string');

const questionOf = (P, w) => { const m = w.match(/^(warmup|practice|exit|guided|stages|homework\.review|challenge)\[(\d+)\]/); if (!m) return null;
  const list = { 'homework.review': P.homework.review, challenge: (P.resources || {}).challenge, stages: P.stages.map(s => s.check || {}) }[m[1]] || P[m[1]]; return ((list || [])[m[2]] || {}).q || null; };

// What lesson_without_answers() leaves.
const drop = (o, ...keys) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
const stripped = P => ({ ...P,
  practice: P.practice.map(e => drop(e, 'a', 'work')), exit: P.exit.map(e => drop(e, 'a', 'why')), guided: P.guided.map(e => drop(e, 'steps', 'answer')),
  activity: drop(P.activity, 'answers'), warmup: (P.warmup || []).map(e => drop(e, 'a')),
  stages: P.stages.map(s => s.check ? { ...s, check: drop(s.check, 'a') } : s),
  homework: { ...P.homework, review: P.homework.review.map(e => drop(e, 'a')) },
  resources: { ...P.resources, challenge: ((P.resources || {}).challenge || []).map(e => drop(e, 'a')) } });

// The kept text, field by field: what a teacher reads, without the questions.
const keptOf = P => {
  const R = P.resources || {}, out = [];
  P.stages.forEach((s, i) => { for (const k of ['teach', 'students', 'expect']) if (s[k]) out.push([`stages[${i}].${k}`, s[k]]);
    (s.ask || []).forEach((t, j) => out.push([`stages[${i}].ask[${j}]`, t])); if (s.check && s.check.ifWrong) out.push([`stages[${i}].check.ifWrong`, s.check.ifWrong]); });
  for (const [k, v] of Object.entries(P.activity)) if (k !== 'answers') strings(v).forEach((t, j) => out.push([`activity.${k}[${j}]`, t]));
  for (const k of ['assign', 'why', 'before', 'followup']) strings({ v: P.homework[k] }).forEach((t, j) => out.push([`homework.${k}[${j}]`, t]));
  for (const [k, v] of Object.entries(R)) if (k !== 'challenge') strings({ v }).forEach((t, j) => out.push([`resources.${k}[${j}]`, t]));
  (P.foundation || []).forEach((b, i) => strings(b).forEach(t => out.push([`foundation[${i}]`, t])));
  return out;
};

const WHOLE = 16; // characters, spaces left out
const fails = [], reads = [], keptHits = new Map();
const pub = JSON.parse(readFileSync(root + 'content/teacher-curriculum/lessons.json', 'utf8'));
const pubText = JSON.stringify(pub);
const pages = []; const walkPages = d => { for (const e of readdirSync(d, { withFileTypes: true })) e.isDirectory() ? walkPages(d + e.name + '/') : e.name.endsWith('.html') && pages.push(readFileSync(d + e.name, 'utf8')); };
walkPages(root + 'teacher-curriculum/');
const pageText = pages.join('\n');
const htmlOf = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- the lab: every string its questions can show ----------
const labDir = root + `learning-lab/${labId}/logic/`;
if (!existsSync(labDir + 'questions.js')) { console.error(`No learning-lab/${labId}/logic/questions.js`); process.exit(2); }
const Q = await import(pathToFileURL(labDir + 'questions.js').href), labStrings = [];
const addLab = v => { const take = strings(v); for (const t of take) labStrings.push(t); };
for (const [k, v] of Object.entries(Q)) {
  if (typeof v !== 'function') { addLab({ v }); continue; }
  if (!/practice|questions$/i.test(k) || k === 'questionKinds') continue;
  for (let n = 0; n < 24; n++) { try { addLab({ v: v(n) }); } catch { break; } }
}
if (existsSync(labDir + 'workbench.js')) { try { addLab({ v: { ...(await import(pathToFileURL(labDir + 'workbench.js').href)) } }); } catch (e) { console.log('workbench.js not read: ' + e.message); } }
const labTight = new Set(labStrings.map(tight)), LAB = [...labTight].join('\n');
// An expression with a letter (3x + 5) and a solving step (5x = 90, 5x + 10 = 90).
const exprs = s => new Set((tight(s).match(/(?<![\w.^])\d*\.?\d*[a-zA-Z](?:\^?[²³\d])?[+-]\d+(?:\.\d+)?(?![\w.])/g) || []));
const steps = s => new Set((tight(s).match(/(?<![\w.+\-*/^=(])-?\d+(?:\.\d+)?[a-zA-Z](?:[+-]\d+(?:\.\d+)?)?=-?\d+(?:\.\d+)?(?![\w.°]|\.\d)/g) || []));
const labExprs = exprs([...labTight].join(' ; ')), labSteps = steps([...labTight].join(' ; '));
const shingles = s => { const w = s.replace(/\$/g, '').toLowerCase().replace(/[^a-z0-9∠ ]/g, ' ').split(/\s+/).filter(Boolean), o = new Set(); for (let i = 0; i + 6 <= w.length; i++) o.add(w.slice(i, i + 6).join(' ')); return o; };
const labSh = flags.has('--phrases') ? new Set(labStrings.flatMap(s => [...shingles(s)])) : null;

const COMMON = new Set(['0°', '45°', '90°', '180°', '270°', '360°']);
const tokens = a => { const t = tight(a); return new Set([...(t.match(/(?<![\d.])\d+(?:\.\d+)?°/g) || []), ...(t.match(/(?<![A-Za-z\\])[A-Za-z]{1,3}=-?\d+(?:\.\d+)?(?![\w.]*[+\-*/=])/g) || [])].filter(x => !COMMON.has(x))); };
const WORDING = [
  [/whether\s+\$?-?\d[\d.,]*\S*\s+(?:is|are|makes?)\b/i, 'names the wrong value in “ask whether … is”'],
  [/\b(?:cards?|items?)\s+[A-H](?:,\s*[A-H])*(?:,?\s+and\s+[A-H])?\s+(?:is|are|fail|don’t|doesn’t|proves?|belongs?|goes|go)\b/, 'gives the verdict on a named card'],
  [/\bput\s+card\s+[A-H]\b/i, 'says where a named card goes'],
  [/\bthe\s+(?:right|correct)\s+answer\s+is\b/i, 'states the answer']
];

// One line per value, however many answers and fields share it.
const hitKept = (id, value, w, f) => { const k = id + '|' + value, h = keptHits.get(k) || { id, value, from: new Set(), to: new Set() }; h.from.add(w.replace(/\.(steps\[\d+\]|work)$/, '')); h.to.add(f); keptHits.set(k, h); };
let count = 0;
for (const P of plans) {
  const A = answersOf(P), S = JSON.stringify(stripped({ ...P, foundation: [], stages: P.stages.map(s => drop(s, 'teach')) })), kept = keptOf(P), id = P.id || P.topic;
  for (const [w, a] of A) {
    count++;
    if (tight(a).length >= WHOLE) {
      if (pubText.includes(JSON.stringify(a).slice(1, -1)) || pageText.includes(a) || pageText.includes(htmlOf(a))) fails.push(`${id} ${w}: whole answer in a public file`);
      const j = t => JSON.stringify(t).slice(1, -1), own = questionOf(P, w); // “Which is larger, A or B?” holds its own answer
      if ((own ? S.split(j(own)).join(' ') : S).includes(j(a))) fails.push(`${id} ${w}: whole answer still in the plan after stripping`);
    }
    const algebra = (a.match(/\$[^$]+\$/g) || []).map(tight).filter(m => m.length >= 7 && /[a-zA-Z].*[=+\-]|[+\-].*[a-zA-Z]/.test(m));
    const decimals = [...new Set(a.match(/(?<![\d.])\d+\.\d+/g) || [])], toks = [...tokens(a)];
    for (const [f, t] of kept) {
      const k = tight(t);
      for (const m of algebra) if (k.includes(m)) hitKept(id, m, w, f);
      for (const d of decimals) if (new RegExp(`(?<![\\d.])${esc(d)}(?!\\d)`).test(k)) hitKept(id, d, w, f);
      for (const x of toks) if (new RegExp(`(?<![\\w.])${esc(x)}(?![\\d.]\\d|\\d)`).test(k)) hitKept(id, x, w, f);
    }
  }
  for (const [f, t] of kept) for (const [re, why] of WORDING) if (re.test(t)) reads.push([id, 'wording', `${f}: ${why}: “${t.match(re)[0]}”`]);
  // the lab, against everything but the next-day review and the homework text (which name the lab on purpose)
  const cls = strings({ ...P, homework: null, id: null });
  const e = new Set(), st = new Set(), ph = new Set();
  for (const t of cls) { {
    const sh = [...exprs(t)].filter(x => labExprs.has(x));
    for (const x of sh) if (flags.has('--all') || /[+-]\d{2,}/.test(x)) e.add(x);
    if (sh.length > 1) { const both = [...labTight].find(l => l.length < 400 && sh.filter(x => exprs(l).has(x)).length > 1); if (both) e.add(sh.filter(x => exprs(both).has(x)).join(' with ') + ', together'); } } for (const x of steps(t)) if (labSteps.has(x)) st.add(x); if (labSh) for (const x of shingles(t)) if (labSh.has(x)) ph.add(x); }
  for (const x of e) reads.push([id, 'shared with the lab', 'expression ' + x]);
  for (const x of st) reads.push([id, 'shared with the lab', 'solving step ' + x]);
  for (const x of ph) reads.push([id, 'phrase shared with the lab', x]);
  // exit questions against the checks, guided examples and practice
  const asked = [...P.stages.flatMap((s, i) => s.check ? [[`stages[${i}].check`, s.check.q]] : []), ...P.guided.map((g, i) => [`guided[${i}]`, g.q]), ...P.practice.map((g, i) => [`practice[${i}]`, g.q])];
  P.exit.forEach((x, i) => { const pairs = s => new Set((s.match(/∠\d+ and ∠\d+/g) || []));
    for (const [w, q] of asked) { for (const p of pairs(x.q)) if (pairs(q).has(p)) reads.push([id, 'exit repeats class', `exit[${i}] and ${w}: ${p}`]); if (tight(q) === tight(x.q)) reads.push([id, 'exit repeats class', `exit[${i}] is ${w}`]); } });
}

for (const r of reports) {
  const rep = tight(readFileSync(resolve(root, r), 'utf8')), hit = new Set();
  for (const P of plans) for (const [w, a] of answersOf(P)) for (const m of (a.match(/\$[^$]+\$/g) || [a])) { const t = tight(m); if (t.length >= 6 && /\d.*[=+\-].*\d/.test(t) && rep.includes(t)) reads.push([P.id || P.topic, 'calculation in a report', `${w} → ${r.split('/').pop()}: ${t}`]); }
  for (const P of plans) for (const [w, a] of answersOf(P)) if (tight(a).length >= WHOLE && rep.includes(tight(a))) hit.add(`${P.id || P.topic} ${w}: whole answer in ${r}`);
  fails.push(...hit);
}

console.log(`${plans.length} plans, ${count} answer strings, ${labStrings.length} lab strings, ${reports.length} report(s)`);
console.log(`\nFAIL: ${fails.length}`); fails.forEach(f => console.log('  ' + f));
for (const h of keptHits.values()) { const to = [...h.to]; reads.push([h.id, 'answer in kept text', `${h.value}: ${[...h.from].join(', ')} → ${to.slice(0, 4).join(', ')}${to.length > 4 ? ` and ${to.length - 4} more` : ''}`]); }
const uniq = [...new Map(reads.map(r => [r.join('|'), r])).values()];
console.log(`\nREAD (judge in context; private, don’t paste into a report): ${uniq.length}`);
for (const kind of [...new Set(uniq.map(r => r[1]))]) { const g = uniq.filter(r => r[1] === kind); console.log(`  ${kind}: ${g.length}`); g.forEach(r => console.log(`    ${String(r[0]).split('.').pop()} ${r[2]}`)); }
if (flags.has('--kept')) for (const P of plans) { console.log(`\nKEPT TEXT ${P.id || P.topic}`); for (const [f, t] of keptOf(P)) if (/expect|ifWrong|followup|notes|extend|investigate/.test(f)) console.log(`  ${f}: ${t}`); }
process.exit(fails.length ? 1 : 0);
