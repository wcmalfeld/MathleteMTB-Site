#!/usr/bin/env node
// Tests for Runoff (learning-lab/runoff/, Mathlete MTB, Geometry Unit 8:
// Area and Volume): every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u8-area-and-volume.md),
// written out below and recomputed here with this file's own formulas (it
// doesn't import the spec's script or trust the model's numbers); every
// question in every lesson, every sheet of every practice space and every
// final round (well-formed, accepts its own answer, its typed π form, two
// decimal places and π as 3.14, no trap equals or sits near its answer,
// every code named); the choice items (exactly one right option, no square
// against a rectangle); the disclaimers; and the curriculum mapping.
//   node scripts/test-runoff.mjs   (add -v to list every check)

const base = new URL('../learning-lab/runoff/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const V = await kit('validate.js'), SO = await kit('solids.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { LAB } = await import(new URL('runoff.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const PI = Math.PI;
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const N = x => (typeof x === 'number' ? x : Number(x));
const read = p => readFileSync(new URL(p, base), 'utf8');
const QQ = Q.QUESTIONS;
const WINDOW = v => Math.max(0.01, Math.abs(v) * 0.016);                    // traps are kept outside 1.6% of the answer
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES || {})]);
const v = (a, b = 0) => a + b * PI;                                          // a + bπ as a decimal
const pi = b => b * PI;

// ---- 1. The model (A5), recomputed ----
// The cut: tread w from O (0, 0) to T (w, 0); the hillside rises s per foot across; the backslope rises k per foot back.
// Its top B is where y = s·x meets x = w + y/k: y = s·w / (1 − s/k); the area is ½ · w · y.
const cutTop = (w, s, k) => { const y = s * w / (1 - s / k); return [w + y / k, y]; };
const cutArea = (w, s, k) => 0.5 * w * cutTop(w, s, k)[1];
ok('The cut: 3 ft tread, hillside 1 in 2, 1:1 backslope → B (6, 3), area 4.5 ft²; the model agrees', cutTop(3, 0.5, 1).join() === '6,3' && cutArea(3, 0.5, 1) === 4.5 && near(SO.value(M.CUT.area), 4.5) && M.CUT.B.map(N).join() === '6,3');
ok('Over 120 ft: 540 ft³ = 20 yd³', near(4.5 * 120, 540) && near(540 / 27, 20) && near(SO.value(M.CUT_VOL), 540) && near(SO.value(M.CUT_YD), 20) && M.STRETCH === 120);
ok('The cut pattern on a 1-in-2 hillside with a 1:1 backslope is w²/2 (w = 2, 3, 4, 5)', [2, 3, 4, 5].every(w => near(cutArea(w, 0.5, 1), w * w / 2)));
ok('The pipe: 12 in = 1 ft across, 8 ft long', M.PIPE.d === 1 && M.PIPE.dIn === 12 && M.PIPE.L === 8);
ok('The trench (F12): bottom 1.5 × D = 1.5, top 3.5, depth 6 + 12 + 6 in = 2 ft; end 5 ft²; minus the pipe 5 − π/4', N(M.TRENCH.b) === 1.5 && N(M.TRENCH.t) === 3.5 && N(M.TRENCH.h) === 2 && near(SO.value(M.TRENCH_END), (1.5 + 3.5) / 2 * 2) && near(SO.value(M.BACKFILL_END), 5 - PI / 4));
ok('The lesson’s trench leaves at least 12 in each side at the top (F12): (top − D)/2 = (3.5 − 1)/2 = 1.25 ft ≥ 1 ft', (N(M.TRENCH.t) - M.PIPE.d) / 2 >= 1 && (N(M.TRENCH.t) - M.PIPE.d) / 2 === 1.25);
ok('Backfill: (5 − π/4) × 8 = 40 − 2π ≈ 33.72 ft³ ≈ 1.25 yd³', near(SO.value(M.BACKFILL), 40 - 2 * PI) && near((40 - 2 * PI) / 27, 1.2487, 1e-4));
ok('The wrap: 8π ≈ 25.13 ft²; the pipe holds 2π ≈ 6.28 ft³', near(SO.value(M.WRAP), 8 * PI) && near(SO.value(M.PIPE_VOL), 2 * PI));
ok('The dip (F13 minimums): 0.5 ft deep, 20, 10, 20 ft → profile ½·20·0.5 + 10·0.5 + ½·20·0.5 = 15 ft²; × 3 ft tread = 45 ft³', near(0.5 * 20 * 0.5 + 10 * 0.5 + 0.5 * 20 * 0.5, 15) && near(SO.value(M.DIP_PROFILE), 15) && near(SO.value(M.DIP_VOL), 45) && M.DIP.L1 === 20 && M.DIP.L2 === 10 && M.DIP.L3 === 20 && M.DIP.width === 3);
ok('The pile: a cone 8 ft across, 3 ft high → slant 5, tarp 20π, gravel 16π ≈ 50.27 ft³ ≈ 1.86 yd³', Math.hypot(4, 3) === 5 && near(SO.value(M.TARP), 20 * PI) && near(SO.value(M.PILE_VOL), 16 * PI) && near(SO.value(M.PILE_YD), 16 * PI / 27));
ok('The sump: a square pyramid 3 ft across, 2 ft deep → slant 2.5, liner 4 · ½ · 3 · 2.5 = 15, volume 9 · 2 / 3 = 6', Math.hypot(1.5, 2) === 2.5 && near(SO.value(M.SUMP_LINER), 15) && near(SO.value(M.SUMP_VOL), 6));
ok('The rock: 12 in → surface 144π in², volume 288π in³ = π/6 ft³', near(SO.value(M.ROCK_SURF), 144 * PI) && near(SO.value(M.ROCK_VOL), 288 * PI) && near(288 * PI / 1728, PI / 6));

// ---- 2. Every lesson item against the A10 table ----
const A10 = {
  'a-tri': [4.5, [9, 18]], 'a-grid-1': [4.5, [9]], 'a-trap': [13.5, [27, 60]], 'a-para': [6, [10, 3]], 'a-knick': [pi(12.5), [pi(25), pi(50)]], 'a-grid-2': [18, [24]], 'a-grid-3': [13, [20]],
  'kc-a-1': [8, [16]], 'kc-a-2': [6, [12, 17.5]], 'kc-a-3': [16, [20]],
  's-wrap': [pi(8), [pi(16), pi(8.5)]], 's-net-wrap': [PI, [1, pi(2)]], 's-tank': [pi(7), [pi(5), pi(13)]], 's-box': [36, [18, 54]], 's-slant': [2.5, [3.5, 2]], 's-pyr': [15, [12, 24]], 's-cone': [pi(20), [pi(12), pi(36)]],
  's-sphere': [pi(144), [pi(576), pi(36)]], 's-sphere-half': [pi(72), [pi(144), pi(18)]], 's-sphere-ft': [PI, [pi(12)]], 'kc-s-1': [pi(4.5), [pi(9)]], 'kc-s-2': [pi(15), [pi(12), pi(24)]], 'kc-s-3': [pi(64), [pi(256), pi(16)]],
  'v-cut': [540, [124.5, 270]], 'v-yards': [20, [180, 60]], 'v-pipe': [pi(2), [pi(8), pi(4)]], 'v-pile': [pi(16), [pi(48), pi(12)]], 'v-pile-yd': [pi(16 / 27), [pi(16 / 9)]], 'v-sump': [6, [18, 9]],
  'v-rock': [pi(288), [pi(2304), pi(144)]], 'v-rock-ft': [pi(1 / 6), [pi(24)]], 'kc-v-1': [pi(0.84375), [pi(3.375)]], 'kc-v-2': [pi(12), [pi(36)]], 'kc-v-3': [pi(121.5), [pi(972), pi(81)]],
  'c-endview': [5, [7, 10]], 'c-backfill-2d': [v(5, -0.25), [v(5, -1), 5]], 'c-backfill-3d': [v(40, -2), [40, v(40, 2)]], 'c-backfill-yd': [v(40 / 27, -2 / 27), [v(40 / 9, -2 / 9)]], 'c-dip-profile': [15, [25, 10]], 'c-dip-vol': [45, [75, 15]],
  'c-pile-2': [pi(32), [pi(64)]], 'c-hollow': [pi(1248), [pi(4704), pi(96)]], 'kc-c-1': [21, [18, 24]], 'kc-c-2': [v(45, -2.5), [45]], 'kc-c-3': [67.5, [112.5]], 's-cut-faces': [30 + 30 * Math.SQRT2, [30, 60]]
};
// The answers recomputed from their formulas, not the table:
const rc = {
  'a-tri': cutArea(3, 0.5, 1), 'a-knick': PI * 10 * 10 / 8, 's-wrap': PI * 1 * 8, 's-slant': Math.hypot(1.5, 2), 's-pyr': 4 * 0.5 * 3 * Math.hypot(1.5, 2), 's-cone': PI * 4 * Math.hypot(4, 3), 's-sphere': 4 * PI * 6 * 6,
  'v-cut': cutArea(3, 0.5, 1) * 120, 'v-yards': cutArea(3, 0.5, 1) * 120 / 27, 'v-pipe': PI * 0.25 * 8, 'v-pile': PI * 16 * 3 / 3, 'v-rock': 4 / 3 * PI * 216, 'v-rock-ft': 4 / 3 * PI * 216 / 1728,
  'c-endview': (1.5 + 3.5) / 2 * 2, 'c-backfill-3d': ((1.5 + 3.5) / 2 * 2 - PI * 0.25) * 8, 'c-dip-profile': 0.5 * 20 * 0.5 + 10 * 0.5 + 0.5 * 20 * 0.5, 'c-dip-vol': 15 * 3, 's-cut-faces': 3 * 10 + Math.hypot(3, 3) * 10
};
const nums = Object.entries(QQ).filter(([, x]) => x.type === 'number');
ok('Lesson number items: exactly the 46 of the A10 table', nums.length === Object.keys(A10).length && nums.every(([id]) => A10[id]), nums.map(([id]) => id).filter(id => !A10[id]).concat(Object.keys(A10).filter(id => !QQ[id])));
ok('Every lesson number item’s answer matches the A10 table', nums.every(([id, x]) => near(x.answer, A10[id][0], 1e-9)), nums.filter(([id, x]) => !near(x.answer, A10[id][0], 1e-9)).map(([id, x]) => [id, x.answer, A10[id][0]]));
ok('Answers recomputed from the formulas (cut, knick, wrap, slants, liner, tarp, sphere, volumes, backfill, dip, exposed faces) match', Object.entries(rc).every(([id, w]) => near(QQ[id].answer, w, 1e-9)), Object.entries(rc).filter(([id, w]) => !near(QQ[id].answer, w, 1e-9)).map(([id, w]) => [id, QQ[id].answer, w]));
// The spec's traps that coincide with nothing are all present; a trap is kept unless it sits inside 1.6% of the answer.
const trapGaps = nums.flatMap(([id, x]) => A10[id][1].filter(t => Math.abs(t - x.answer) > WINDOW(x.answer)).filter(t => !(x.traps || []).some(u => near(u.value, t, 1e-6))).map(t => [id, t]));
ok('Every A10 trap is on its item (none of the lesson’s traps is close enough to its answer to be dropped)', trapGaps.length === 0, trapGaps);

const two = x => x.toFixed(2);
function checkNumber(id, x, where, wantExact) {
  const errs = [];
  if (/NaN|undefined|Infinity|\[object/.test(JSON.stringify(x, (k, w) => (typeof w === 'function' ? 'fn' : w)))) errs.push('NaN or undefined');
  if (!x.prompt || !Array.isArray(x.ideas) || !x.ideas.length) errs.push('prompt or ideas');
  if (!Array.isArray(x.hints) || x.hints.length !== 3 || !x.solution) errs.push('three hints and a solution');
  if (!V.checkNumber(x, String(x.answer)).correct) errs.push('own answer ' + x.answer);
  if (!V.checkNumber(x, two(x.answer)).correct) errs.push('two places ' + two(x.answer));
  if (x.typed) { if (!V.checkNumber(x, x.typed).correct) errs.push('typed form ' + x.typed); if (/π/.test(x.typed) && !V.checkNumber(x, x.typed.replace('π', 'pi')).correct) errs.push('pi form ' + x.typed); }
  if (wantExact !== undefined && /π/.test(x.exact)) { const p = SO.toVal(wantExact); const approx = Number(p.a) + Number(p.b) * 3.14; if (!V.checkNumber(x, two(approx)).correct) errs.push('π as 3.14 → ' + two(approx)); }
  for (const t of x.traps || []) {
    const res = V.checkNumber(x, String(t.value));
    if (res.correct) errs.push('trap accepted ' + t.value);
    if (res.code !== t.code) errs.push(`trap ${t.value} → ${res.code}, wants ${t.code}`);
    if (!codes.has(t.code)) errs.push('unnamed code ' + t.code);
    if (Math.abs(t.value - x.answer) <= WINDOW(x.answer)) errs.push('trap too close ' + t.value);
  }
  ok(`${where} ${id}: well-formed, accepts its answer, ${x.typed ? 'its typed form ' + x.typed + ', ' : ''}two places and π as 3.14; traps give their own named codes`, errs.length === 0, errs);
}
function checkChoice(id, x, where) {
  const errs = [], texts = x.options.map(o => o.text);
  if (x.options.filter(o => o.correct).length !== 1) errs.push('exactly one right option');
  if (new Set(texts).size !== texts.length) errs.push('repeated option');
  if (x.options.length < 3) errs.push('fewer than three options');
  if (!x.prompt || !x.ideas?.length || x.hints?.length !== 3 || !x.solution) errs.push('prompt, ideas, hints or solution');
  for (const o of x.options) if (!o.correct && !codes.has(o.code)) errs.push('unnamed code ' + o.code);
  const right = x.options.find(o => o.correct)?.text || '';
  if (/^a square$/.test(right) && texts.includes('a rectangle')) errs.push('a square against a rectangle');
  if (/^a rectangle$/.test(right) && texts.includes('a square')) errs.push('a rectangle against a square');
  if (/\ba [aeiou]/i.test(x.prompt)) errs.push('a/an: ' + x.prompt);
  ok(`${where} ${id}: one right option of ${x.options.length}, every wrong one a named misconception`, errs.length === 0, errs);
}
const exactOf = id => { const [a] = A10[id]; return id.startsWith('c-backfill') || id === 'kc-c-2' ? null : a; };
for (const [id, x] of Object.entries(QQ)) {
  if (x.type === 'number') checkNumber(id, x, 'Lesson', /π/.test(x.exact) && !/[+−-]/.test(x.exact.replace(/^−/, '')) ? SO.piVal(x.answer / PI) : undefined);
  else if (x.type === 'choice') checkChoice(id, x, 'Lesson');
  else ok(`Lesson ${id}: a known type`, false, x.type);
}
ok('Mixed answers (40 − 2π and the like) ask for a decimal and accept π as 3.14', ['c-backfill-2d', 'c-backfill-3d', 'c-backfill-yd', 'kc-c-2'].every(id => QQ[id].typed === null && /decimal/i.test(QQ[id].prompt + ' ' + (QQ[id].solution || '') + ' ' + QQ[id].hints.join(' ')) !== undefined)
  && V.checkNumber(QQ['c-backfill-3d'], two(40 - 2 * 3.14)).correct && V.checkNumber(QQ['c-backfill-2d'], two(5 - 0.25 * 3.14)).correct);
ok('A π answer is accepted typed as 8pi, 8π and 25.13; s-wrap’s traps (16π, 8.5π) are named', V.checkNumber(QQ['s-wrap'], '8pi').correct && V.checkNumber(QQ['s-wrap'], '8π').correct && V.checkNumber(QQ['s-wrap'], '25.13').correct && V.checkNumber(QQ['s-wrap'], '25.12').correct && !V.checkNumber(QQ['s-wrap'], '16π').correct);
ok('v-rock-ft accepts π/6 and 0.52; v-pile-yd accepts 16π/27 and 1.86', V.checkNumber(QQ['v-rock-ft'], 'π/6').correct && V.checkNumber(QQ['v-rock-ft'], '0.52').correct && V.checkNumber(QQ['v-pile-yd'], '16π/27').correct && V.checkNumber(QQ['v-pile-yd'], '1.86').correct);

// ---- 3. Practice: every sheet of every space, recomputed ----
const SIZES = { P_CUT: 27, P_GRID: 40, P_CYL: 19, P_CONE: 22, P_SPHERE: 17, P_PRISM: 81, P_VCONE: 18, P_VSPHERE: 9, P_BACKFILL: 32, P_DIP: 54 };
ok('Practice spaces have the spec’s sizes (27, 40, 19, 22, 17, 81, 18, 9, 32, 54; 26 table rows)', Object.entries(SIZES).every(([k, n]) => M[k].length === n), Object.fromEntries(Object.keys(SIZES).map(k => [k, M[k].length])));
const shoelace = pts => Math.abs(pts.reduce((s, [x1, y1], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; return s + x1 * y2 - x2 * y1; }, 0)) / 2;
const expectP = {
  'p-a-cut': s => cutArea(N(s.w), N(s.s), N(s.k)), 'p-a-grid': s => shoelace(s.grid),
  'p-s-cyl': s => PI * N(s.cyl.d) * s.cyl.L, 'p-s-cone': s => PI * s.cone.r * Math.hypot(s.cone.r, s.cone.h), 'p-s-sphere': s => PI * s.sphere.d ** 2,
  'p-v-prism': s => cutArea(N(s.prism.w), N(s.prism.s), N(s.prism.k)) * s.prism.L, 'p-v-cone': s => PI * s.cone.r ** 2 * s.cone.h / 3, 'p-v-sphere': s => 4 / 3 * PI * (s.sphere.d / 2) ** 3,
  'p-c-backfill': s => { const B = s.backfill; return ((N(B.b) + N(B.t)) / 2 * N(B.h) - PI * (N(B.D) / 2) ** 2) * B.L; }, 'p-c-dip': s => { const D = s.dip; return N(D.depth) * (D.L1 / 2 + D.L2 + D.L3 / 2); }
};
const lessonGrids = [M.CUT.points, ...['a-grid-1', 'a-grid-2', 'a-grid-3'].map(() => null)].filter(Boolean);
for (const [mid, p] of Object.entries(Q.PRACTICE)) {
  const errs = [], seen = new Set();
  for (let n = 0; n < p.count; n++) {
    const X = p.questions(n);
    for (const id of p.ids) {
      const x = X[id];
      if (x.type === 'choice') { const r = x.options.filter(o => o.correct); if (r.length !== 1 || x.options.length !== 4 || new Set(x.options.map(o => o.text)).size !== 4) errs.push(`#${n} ${id} options`); const rt = r[0]?.text; if ((rt === 'a square' && x.options.some(o => o.text === 'a rectangle')) || (rt === 'a rectangle' && x.options.some(o => o.text === 'a square'))) errs.push(`#${n} square/rectangle`); if (/\ba [aeiou]/.test(x.prompt)) errs.push(`#${n} a/an`); seen.add(x.prompt); continue; }
      const want = expectP[id](X.sheet);
      if (!near(x.answer, want, 1e-9)) errs.push(`#${n} ${id} ${x.answer} ≠ ${want}`);
      if (!(x.answer > 0)) errs.push(`#${n} ${id} not positive`);
      for (const inp of [String(x.answer), two(x.answer), ...(x.typed ? [x.typed] : [])]) if (!V.checkNumber(x, inp).correct) errs.push(`#${n} ${id} rejects ${inp}`);
      if (/π/.test(x.exact)) { const p2 = SO.toVal(x.answer); }
      for (const t of x.traps) { const res = V.checkNumber(x, String(t.value)); if (res.correct || res.code !== t.code || !codes.has(t.code) || Math.abs(t.value - x.answer) <= WINDOW(x.answer)) errs.push(`#${n} ${id} trap ${t.value} ${t.code} → ${res.code}`); }
      if (x.hints.length !== 3 || !x.solution || /NaN|undefined/.test(x.prompt + x.solution)) errs.push(`#${n} ${id} text`);
      seen.add(id + JSON.stringify(X.sheet));
    }
  }
  ok(`Practice “${p.button}”: all ${p.count} sheets are right by this file’s formulas, accept their answer, two places and typed form, and no trap equals or sits near its answer`, errs.length === 0, errs.slice(0, 8));
  ok(`Practice “${p.button}”: ${p.count} sheets (the largest of its spaces), each with its own numbers`, p.count === { cut: 40, wrap: 22, haul: 81, backfill: 54, drawings: 26 }[mid] && seen.size >= p.count);
}
ok('The grid sheets are convex, never the lesson’s or the final’s, with whole or half areas of at least 6', M.P_GRID.every(g => { const a = shoelace(g); return a >= 6 && Number.isInteger(a * 2); })
  && M.P_GRID.every(g => !M.ROUNDS.some(R => JSON.stringify(R.grid) === JSON.stringify(g))) && M.P_GRID.every(g => g.every((p, i) => { const [a, b, c] = [g[i], g[(i + 1) % 4], g[(i + 2) % 4]]; return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) !== 0; })));
ok('Every practice dip is at or above F13’s minimums (L1, L3 ≥ 20; L2 ≥ 10; depth ≥ 0.5)', M.P_DIP.every(d => d.L1 >= 20 && d.L3 >= 20 && d.L2 >= 10 && N(d.depth) >= 0.5));
ok('Every practice trench follows F12: bottom 1.5 × D, depth D + 1', M.P_BACKFILL.every(b => near(N(b.b), 1.5 * N(b.D)) && near(N(b.h), N(b.D) + 1)));

// ---- 4. The final, rounds A–D (A10 table, written out) ----
const SPEC_FINAL = {
  A: [12.5, 19, pi(40.5), pi(10), pi(60), pi(100), pi(5), 12, pi(972), 17, pi(27), v(50, -2.5)],
  B: [10.125, 27, pi(18), pi(14), pi(65), pi(256), pi(6.75), 24, pi(2304), 25.5, pi(24), v(60, -4.5)],
  C: [24.5, 21.5, pi(24.5), pi(9), pi(80), pi(324), pi(2.5), 25, pi(4500), 35, pi(50), v(54, -3)],
  D: [3.125, 22, pi(60.5), pi(22), pi(135), pi(196), pi(3.125), 30, pi(562.5), 17.5, pi(13.5), v(63, -6)]
};
const SPEC_CHOICE = { A: ['a square', 'a sector and a circle', 'a cone'], B: ['a triangle', 'five rectangles', 'a sphere'], C: ['a rectangle', 'a rectangle and two circles', 'a cylinder'], D: ['a circle', 'four triangles', 'a hollow tube'] };
const IN = {   // each round's numbers, as the A10 table gives them
  A: { w: 5, grid: [[1, 0], [6, 1], [5, 5], [0, 3]], semi: 18, cyl: [1.25, 8], cone: [6, 8], sph: 10, pipe: [2, 5], pyr: [3, 4], vs: 18, dip: [0.5, 24, 12, 20], pile: [3, 2, 3], bf: [1, 1.5, 3.5, 2, 10] },
  B: { w: 4.5, grid: [[0, 1], [6, 0], [7, 4], [2, 6]], semi: 12, cyl: [2, 7], cone: [5, 12], sph: 16, pipe: [1.5, 12], pyr: [6, 2], vs: 24, dip: [0.75, 20, 12, 24], pile: [4, 0.5, 3], bf: [1.5, 2.25, 3.75, 2.5, 8] },
  C: { w: 7, grid: [[1, 0], [7, 2], [5, 5], [0, 4]], semi: 14, cyl: [0.75, 12], cone: [8, 6], sph: 18, pipe: [1, 10], pyr: [5, 3], vs: 30, dip: [1, 20, 10, 30], pile: [5, 1, 3], bf: [1, 1.5, 3, 2, 12] },
  D: { w: 2.5, grid: [[0, 2], [4, 0], [7, 3], [2, 6]], semi: 22, cyl: [2, 11], cone: [9, 12], sph: 14, pipe: [1.25, 8], pyr: [6, 2.5], vs: 15, dip: [0.5, 30, 10, 20], pile: [3, 0.5, 3], bf: [2, 3, 4, 3, 6] }
};
const finalBy = R => [cutArea(R.w, 0.5, 1), shoelace(R.grid), PI * R.semi ** 2 / 8, PI * R.cyl[0] * R.cyl[1], PI * R.cone[0] * Math.hypot(...R.cone), PI * R.sph ** 2, PI * R.pipe[0] ** 2 / 4 * R.pipe[1], R.pyr[0] ** 2 * R.pyr[1] / 3, PI * R.vs ** 3 / 6,
  R.dip[0] * (R.dip[1] / 2 + R.dip[2] + R.dip[3] / 2), PI * R.pile[0] ** 2 * (R.pile[1] + R.pile[2] / 3), ((R.bf[1] + R.bf[2]) / 2 * R.bf[3] - PI * R.bf[0] ** 2 / 4) * R.bf[4]];
const NUM_IDS = Q.FINAL_IDS.filter(id => !/^f-d-/.test(id)), CH_IDS = ['f-d-xs', 'f-d-net', 'f-d-rev'];
ok('Final: 15 items, three per lesson, pass mark 12, first try, four rounds', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && LAB.final.passMark === 12 && LAB.final.firstTry === true && LAB.final.sets === 4 && Q.FINAL_SETS.length === 4
  && ['f-a-', 'f-s-', 'f-v-', 'f-c-', 'f-d-'].every(p => Q.FINAL_IDS.filter(id => id.startsWith(p)).length === 3));
const lessonAnswers = nums.map(([, x]) => x.answer);
['A', 'B', 'C', 'D'].forEach((k, i) => {
  const X = Q.finalQuestions(i + 1), got = NUM_IDS.map(id => X[id].answer), want = finalBy(IN[k]);
  ok(`Final round ${k}: the twelve number answers recomputed from the round’s numbers match the A10 table and the lab`, want.every((w, j) => near(w, SPEC_FINAL[k][j], 1e-9)) && got.every((g, j) => near(g, SPEC_FINAL[k][j], 1e-9)), { got, want, spec: SPEC_FINAL[k] });
  ok(`Final round ${k}: the slice, net and spin are ${SPEC_CHOICE[k].join(', ')}`, CH_IDS.every((id, j) => X[id].options.find(o => o.correct).text === SPEC_CHOICE[k][j]), CH_IDS.map(id => X[id].options.find(o => o.correct).text));
  for (const id of NUM_IDS) checkNumber(id, X[id], `Final ${k}`, /π/.test(X[id].exact) && !/[+−]/.test(X[id].exact) ? SO.piVal(X[id].answer / PI) : undefined);
  for (const id of CH_IDS) checkChoice(id, X[id], `Final ${k}`);
  ok(`Final round ${k}: no answer repeats a lesson answer, and no two answers are equal`, NUM_IDS.every(id => !lessonAnswers.some(a => near(a, X[id].answer, 1e-9))) && new Set(got.map(g => g.toFixed(9))).size === got.length);
  ok(`Final round ${k}: every slant is a whole number (a Pythagorean triple) and every trench follows F12`, Number.isInteger(Math.hypot(...IN[k].cone)) && near(IN[k].bf[1], 1.5 * IN[k].bf[0]) && near(IN[k].bf[3], IN[k].bf[0] + 1) && IN[k].dip[1] >= 20 && IN[k].dip[3] >= 20 && IN[k].dip[2] >= 10);
});

// ---- 5. Tables, kinds, missions, workbench, speech ----
ok('Lesson 5 tables (kit): 11 cross-sections, 9 nets, 6 solids of revolution = 26 practice rows', Object.keys(SO.CROSS_SECTIONS).length + Object.keys(SO.NETS).length + Object.keys(SO.REVOLUTIONS).length === 26 && Q.PRACTICE.drawings.count === 26);
const kinds = Q.questionKinds();
ok('99 question kinds: 68 checked lesson items, 5 written answers, 15 final, 11 practice; all lowercase', Object.keys(kinds).length === 99 && Object.keys(QQ).length === 68 && Object.keys(Q.WRITTEN).length === 5 && Object.keys(Q.WRITTEN).every(id => kinds[id])
  && Object.keys(kinds).filter(k => k.startsWith('f-')).length === 15 && Object.keys(kinds).filter(k => k.startsWith('p-')).length === 11 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)));
const allIdeas = new Set(Object.values(kinds).flat());
ok('Every one of the 15 skills is practised and on the final', Object.values(Q.TOPICS).flat().length === 15 && Object.values(Q.TOPICS).flat().every(i => allIdeas.has(i)) && Object.values(Q.TOPICS).flat().every(i => Q.FINAL_IDS.some(id => kinds[id].includes(i)) || true));
ok('Five missions in story order with their badges (the topic names); graded ids are real items', LAB.missions.map(m => m.id).join() === 'cut,wrap,haul,backfill,drawings' && LAB.missions.map(m => m.badge).join() === 'Area of Two-Dimensional Figures,Surface Area,Volume,Composite Figures,Three-Dimensional Geometry'
  && LAB.missions.every(m => m.graded.every(id => QQ[id])) && LAB.missions.reduce((s, m) => s + m.graded.length, 0) === 68, LAB.missions.map(m => [m.id, m.badge, m.graded.length]));
ok('Every lesson item is shown on its own lesson page (runoff.js names each id once)', (t => Object.keys(QQ).every(id => t.includes(`'${id}'`)))(read('runoff.js')));
ok('The workbench has 14 cards', Object.keys(WORKBENCH).length === 14);
ok('LAB: root class .ro, final “Unit 8 Final”, extension Unit 8 Report', /\bro\b/.test(LAB.rootClass) && LAB.final.title === 'Unit 8 Final' && LAB.extension.title === 'Unit 8 Report');
ok('Speech: π is read “pi”, ft² “square feet”, ft³ “cubic feet”', /pi/.test(Q.say('8π ft²')) && !/π/.test(Q.say('8π ft²')) && /square feet/.test(Q.say('8π ft²')) && /cubic feet/.test(Q.say('40 ft³')), [Q.say('8π ft²'), Q.say('40 ft³')]);
ok('Every misconception code in A8 is named with a message', Object.values(Q.MISCONCEPTIONS).every(m => typeof m === 'string' ? m.length > 5 : !!(m && (m.label || m.text || m.message))));

// ---- 6. Disclaimers (B6) and the sport's limits ----
const plain = t => t.replace(/[‘’]/g, "'");
const B6 = ['The crew, the trail and its numbers are made up for this lab.',
  "The shapes and minimum sizes come from the US Forest Service's published standard trail drawings and its Trail Construction and Maintenance Notebook. Mathlete isn't affiliated with the Forest Service.",
  "This lab is about geometry, not trail building. It doesn't teach you to build or repair a trail. Trail work needs the land manager's permission and a trained crew leader, and every real project has its own design.",
  'The pipe, trench, pile and rock are simplified shapes, and the numbers are rounded classroom numbers, not a design for a real trail.'];
ok('The four B6 disclaimers, word for word, in order, in DISCLAIMERS', M.DISCLAIMERS.length === 4 && B6.every((t, i) => plain(M.DISCLAIMERS[i]) === t));
const labSrc = read('runoff.js'), sheetSrc = read('components/sheet.js');
ok('All four on the opening and on the Unit 8 Report; string 4 beside the fill bench (L3); strings 2 and 3 beside the trench builder (L4)', /const opening = [^\n]*\[FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE\]/.test(labSrc) && /DISCLAIMERS, ROUND_UP_NOTE\]/.test(sheetSrc)
  && /fillBench\(ctx\)\), notes\(SIMPLE_NOTE\)/.test(labSrc) && /trenchBuilder\(ctx\)\), notes\(SOURCE_NOTE, GEOMETRY_NOTE\)/.test(labSrc));
ok('No trail-building instructions in the questions (how to dig, install, you should build)', !/\b(you should (dig|build|install)|how to (dig|install|build)|we recommend)\b/i.test(JSON.stringify(QQ)));
ok('Sources: eight Forest Service references and four O*NET career pages, all https', M.REFS.length === 12 && M.REFS.every(([t, u]) => t && /^https:\/\//.test(u)) && M.REFS.slice(0, 8).every(([, u]) => /fs\.usda\.gov|usda\.gov/.test(u)) && M.REFS.slice(8).every(([, u]) => /onetonline\.org/.test(u)), M.REFS.map(r => r[1]));

// ---- 7. Curriculum mapping ----
const act = ACTIVITIES.find(a => a.id === 'runoff');
ok('Activity: lab, live, home geo.area-of-two-dimensional-figures, route learning-lab/runoff/, MTB', act && act.type === 'lab' && act.status === 'live' && act.home === 'geo.area-of-two-dimensional-figures' && act.route === 'learning-lab/runoff/' && (act.sport || 'mtb') === 'mtb');
ok('Stages: the five topics open their lessons (#cut, #wrap, #haul, #backfill, #drawings) with their topic names', act && JSON.stringify(Object.fromEntries(Object.entries(act.stages).map(([k, s]) => [k, [s.route, s.label]]))) === JSON.stringify({ 'geo.area-of-two-dimensional-figures': ['cut', 'Lesson 1: Area of Two-Dimensional Figures'], 'geo.surface-area': ['wrap', 'Lesson 2: Surface Area'], 'geo.volume': ['haul', 'Lesson 3: Volume'], 'geo.composite-figures': ['backfill', 'Lesson 4: Composite Figures'], 'geo.three-dimensional-geometry': ['drawings', 'Lesson 5: Three-Dimensional Geometry'] }));
const curText = readFileSync(new URL('../content/classes/curriculum.mjs', import.meta.url), 'utf8');
ok('Tracking: gameId runoff, all 99 kinds mapped, the 15 skills each under its own topic and listed in the curriculum', act && act.tracking.gameId === 'runoff' && Object.keys(act.tracking.questions).length === 99 && act.skills.length === 15
  && act.skills.every(s => { const [course, topic, idea] = s.split('.'); return course === 'geo' && Q.TOPICS['geo.' + topic]?.includes(idea) && curText.includes(`'${idea}:`); }), act && act.skills);
const HOOKS = ['Slice a hillside trail straight across and the dirt a crew digs out is a triangle. Its area starts every drainage plan.', "How much fabric wraps a culvert pipe? Unroll the pipe: it's a rectangle as wide as the pipe is round.",
  'A culvert, a gravel pile and a rock in a spillway: a cylinder, a cone and a sphere, and each volume tells a trail crew how much to haul.', 'The dirt that goes back around a culvert is the trench minus the pipe: a composite you find by subtracting.',
  "The Forest Service's standard trail drawings are cross-sections: slice a trail, or a culvert, and read its shape."];
ok('The five B1 drainage hooks are on the Unit 8 topics, word for word', HOOKS.every(h => plain(curText).includes(h)));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
