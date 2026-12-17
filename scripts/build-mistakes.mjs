// Builds supabase/mistakes.sql: the plain name of every kind of mistake a
// lab can recognise, so dashboards can show "Swapped the x- and y-coordinates"
// instead of a code (product-specs/seasonPass.md, Phase 1).
//
//   node scripts/build-mistakes.mjs           write supabase/mistakes.sql
//   node scripts/build-mistakes.mjs --check   say what's missing, write nothing
//
// Names come from each lab's own MISCONCEPTIONS (and KIT_CODES) in its
// logic/ folder, keyed by the lab's game id, plus the kit's own names
// (learning-lab/lesson-kit/mistakes.js) under '*'. A lab's name wins.
//
// codesFor(lab) finds the codes a lab can send: every quoted code in its
// source, and every `code` in its question data (exports walked, and its
// practice and final generators run for a few rounds). check-site.mjs and
// scripts/test-mistakes.mjs fail when one of them has no name.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';
import { KIT_MISTAKES, NO_REASON } from '../learning-lab/lesson-kit/mistakes.js';

const root = new URL('..', import.meta.url).pathname;
const LABS_DIR = join(root, 'learning-lab');
export const OUT = 'supabase/mistakes.sql';

// What the database keeps (record_attempt in progress.sql applies the same rule).
export const CODE_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,59}$/;
export { NO_REASON, KIT_MISTAKES };

// Codes a lab sends that its own list doesn't name. Kept here, not in the
// lab, so each lab's list stays exactly its approved spec's A8.
export const EXTRA = {
  'slope-lab': {
    'same-point': 'Used the same point twice to find a slope',
    'one-point': 'Used a point that isn’t on the line'
  },
  'bike-park-blueprint-lab': {
    'augmented': 'Set up the augmented matrix wrongly',
    'model': 'Wrote an equation that doesn’t match the situation'
  },
  'jump-trajectory-lab': {
    'wrong-zero': 'Gave the takeoff zero instead of the landing zero',
    'partly': 'Found only one of the places the curve meets the ground'
  }
};

// Labs whose mistakes have no names yet. Their codes are saved, but no
// dashboard shows them until the lab gets a list (new lesson content, so
// it needs the owner's approval).
export const UNNAMED = {
  'intro-to-physics': 'a lesson-shell lab with no mistake list; some codes are built from answer ids',
  'newtons-laws': 'a lesson-shell lab with no mistake list; some codes are built from force names'
};

const walkFiles = dir => readdirSync(dir, { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? walkFiles(join(dir, e.name)) : e.name.endsWith('.js') ? [join(dir, e.name)] : []);

// Every lab whose main.js saves answers, with its game id.
export function labs() {
  const out = [];
  for (const d of readdirSync(LABS_DIR).sort()) {
    const main = join(LABS_DIR, d, 'main.js');
    if (!existsSync(main)) continue;
    const src = readFileSync(main, 'utf8');
    if (!src.includes('recordQuestionAttempt')) continue;
    const lit = src.match(/gameId:\s*'([a-z0-9-]+)'/), viaConst = src.match(/gameId:\s*([A-Z_]+)\b/);
    const id = lit ? lit[1] : viaConst ? (src.match(new RegExp(`const ${viaConst[1]}\\s*=\\s*'([a-z0-9-]+)'`)) || [])[1] : null;
    if (id) out.push({ dir: d, id, main: `learning-lab/${d}/main.js` });
  }
  return out;
}

const logicFiles = dir => existsSync(join(LABS_DIR, dir, 'logic')) ? walkFiles(join(LABS_DIR, dir, 'logic')) : [];

// A lab's own names: MISCONCEPTIONS and KIT_CODES exported from logic/, then EXTRA.
export async function namesFor(lab) {
  const names = {};
  for (const f of logicFiles(lab.dir)) {
    if (!/export const (MISCONCEPTIONS|KIT_CODES)\b/.test(readFileSync(f, 'utf8'))) continue;
    const m = await import(pathToFileURL(f).href);
    for (const src of [m.KIT_CODES, m.MISCONCEPTIONS]) {
      for (const [code, v] of Object.entries(src || {})) {
        const label = typeof v === 'string' ? v : v && typeof v.label === 'string' ? v.label : null;
        if (label) names[code] = label.trim();
      }
    }
  }
  Object.assign(names, EXTRA[lab.id] || {});
  return names;
}

// Quoted codes in source: `code: 'x'`, `code: a ? 'x' : 'y'`, `mismatchCode: 'x'`.
export function sourceCodes(src) {
  const out = new Set();
  for (const m of src.matchAll(/\b(?:code|mismatchCode)\s*:\s*([^,}\n]+)/g)) {
    // Strings compared against (v === 'fits' ? …) are conditions, not codes.
    const expr = m[1].replace(/[!=]==?\s*('[^']*'|"[^"]*")/g, '').replace(/('[^']*'|"[^"]*")\s*[!=]==?/g, '');
    for (const q of expr.matchAll(/'([A-Za-z0-9][A-Za-z0-9._-]*)'|"([A-Za-z0-9][A-Za-z0-9._-]*)"/g)) out.add(q[1] || q[2]);
  }
  return out;
}

function walkData(v, out, seen = new Set(), depth = 0) {
  if (!v || typeof v !== 'object' || seen.has(v) || depth > 12) return;
  seen.add(v);
  for (const [k, x] of Object.entries(v)) {
    if ((k === 'code' || k === 'mismatchCode') && typeof x === 'string') out.add(x);
    else if (x && typeof x === 'object') walkData(x, out, seen, depth + 1);
  }
}

// Every code the lab can send, as far as its source and data show.
export async function codesFor(lab) {
  const out = new Set();
  for (const f of walkFiles(join(LABS_DIR, lab.dir))) for (const c of sourceCodes(readFileSync(f, 'utf8'))) out.add(c);
  for (const f of logicFiles(lab.dir)) {
    let m;
    try { m = await import(pathToFileURL(f).href); } catch { continue; }
    for (const [name, v] of Object.entries(m)) {
      if (typeof v === 'function' && /practice|final/i.test(name) && !/^[A-Z]/.test(name)) {
        for (let i = 0; i < 8; i++) { try { walkData({ r: v(i) }, out); } catch { /* not a generator */ } }
      } else walkData({ v }, out);
    }
  }
  return out;
}

const KIT_DIR = join(LABS_DIR, 'lesson-kit');
// The codes the kit's checkers return (for check-site: each needs a name in KIT_MISTAKES).
export function kitCodes() {
  const out = new Set();
  for (const f of walkFiles(KIT_DIR)) if (!f.endsWith('mistakes.js')) for (const c of sourceCodes(readFileSync(f, 'utf8'))) out.add(c);
  return out;
}

// What check-site and the tests report: codes nobody has named, per lab.
export async function audit() {
  const kit = kitCodes(), none = new Set(NO_REASON);
  const problems = [];
  const kitUnnamed = [...kit].filter(c => !none.has(c) && !KIT_MISTAKES[c]);
  if (kitUnnamed.length) problems.push({ lab: 'lesson-kit', unnamed: kitUnnamed });
  const perLab = [];
  for (const lab of labs()) {
    const names = await namesFor(lab), codes = await codesFor(lab);
    const unnamed = [...codes].filter(c => !none.has(c) && !names[c] && !KIT_MISTAKES[c]).sort();
    const badShape = [...codes].filter(c => !none.has(c) && !CODE_RE.test(c));
    perLab.push({ ...lab, names: Object.keys(names).length, codes: codes.size, unnamed, badShape });
    if (UNNAMED[lab.id]) continue;
    if (unnamed.length || badShape.length) problems.push({ lab: lab.id, unnamed, badShape });
  }
  return { problems, perLab };
}

const sq = s => `'${String(s).replace(/'/g, "''")}'`;

export async function render() {
  const rows = [];
  for (const [code, label] of Object.entries(KIT_MISTAKES).sort(([a], [b]) => a.localeCompare(b))) rows.push(['*', code, label]);
  for (const lab of labs()) {
    const names = await namesFor(lab);
    for (const code of Object.keys(names).sort()) {
      if (!CODE_RE.test(code)) throw new Error(`${lab.id}: the code ${JSON.stringify(code)} can't be saved (letters, digits, . _ - only, 60 at most)`);
      if (names[code].length > 200) throw new Error(`${lab.id}: the name of ${code} is over 200 characters`);
      rows.push([lab.id, code, names[code]]);
    }
  }
  const labCount = new Set(rows.map(r => r[0]).filter(g => g !== '*')).size;
  return `-- GENERATED by scripts/build-mistakes.mjs: do not edit by hand.
-- The plain name of every kind of mistake the labs recognise, for the
-- dashboards (question_attempts.mistake_code, supabase/progress.sql).
-- ${rows.length} names: ${Object.keys(KIT_MISTAKES).length} from the lesson kit ('*') and the rest from ${labCount} labs.
-- Run after progress.sql. Safe to re-run: it replaces every name.

do $$
begin
  if to_regclass('public.mistake_labels') is null then
    raise exception 'Run supabase/progress.sql first: it creates the mistake_labels table.';
  end if;
end;
$$;

begin;
delete from public.mistake_labels;
insert into public.mistake_labels (game_id, code, label) values
${rows.map(r => `  (${r.map(sq).join(', ')})`).join(',\n')};
commit;
`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { problems, perLab } = await audit();
  for (const p of problems) console.log(`unnamed  ${p.lab}: ${[...p.unnamed, ...(p.badShape || []).map(c => c + ' (bad shape)')].join(', ')}`);
  for (const l of perLab) if (UNNAMED[l.id]) console.log(`not shown  ${l.id}: ${l.unnamed.length} codes saved without names (${UNNAMED[l.id]})`);
  if (process.argv.includes('--check')) process.exit(problems.length ? 1 : 0);
  const sql = await render();
  writeFileSync(join(root, OUT), sql);
  console.log(`wrote ${OUT}: ${sql.split('\n').filter(l => l.startsWith('  (')).length} names; ${problems.length ? problems.length + ' problem(s) above' : 'every code named'}`);
}
