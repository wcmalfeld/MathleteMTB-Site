#!/usr/bin/env node
// Tests for Cycle Count (learning-lab/cycle-count/, Mathlete MTB, Algebra 2
// Unit 8: Sequences and Series): every A10 value of the spec
// (lesson-specifications/approved/algebra-2/algebra-2-u8-sequences-and-series.md),
// recomputed here independently, the geometric values with exact BigInt
// rationals (0.98¹² is beyond the kit's whole-number fractions); every
// question in every lesson, every combination of every practice generator
// (logic/model.js SPACE) and every final round; the traps (more than 1.5%
// and the tolerance from the answer, each reached with its own A8 code); the
// disclaimers; and the curriculum mapping.
//   node scripts/test-cycle-count.mjs   (add -v to list every check)

const base = new URL('../learning-lab/cycle-count/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const V = await kit('validate.js'), E = await kit('expr.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t + 1e-9;
const r1 = (x, p = 1) => Math.round(x * 10 ** p) / 10 ** p;
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);   // validate.js: a trap matches within 1.5% of its value
const read = p => readFileSync(new URL(p, base), 'utf8');
const labSrc = read('cycle-count.js'), labsSrc = read('components/labs.js'), cardSrc = read('components/card.js'), modelSrc = read('logic/model.js'), qSrc = read('logic/questions.js');

// ---- exact rationals with BigInt, written out here (not the lab's) ----
const g = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
class R { constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const k = g(n, d) || 1n; this.n = n / k; this.d = d / k; }
  static of(x) { if (x instanceof R) return x; const s = String(x); if (!s.includes('.')) return new R(BigInt(s)); const [a, b] = s.split('.'); return new R(BigInt(a + b), 10n ** BigInt(b.length)); }
  add(o) { o = R.of(o); return new R(this.n * o.d + o.n * this.d, this.d * o.d); } sub(o) { o = R.of(o); return this.add(new R(-o.n, o.d)); }
  mul(o) { o = R.of(o); return new R(this.n * o.n, this.d * o.d); } div(o) { o = R.of(o); return new R(this.n * o.d, this.d * o.n); }
  pow(k) { return new R(this.n ** BigInt(k), this.d ** BigInt(k)); } num() { return Number(this.n * 10n ** 12n / this.d) / 1e12; }
  lt(o) { o = R.of(o); return this.n * o.d < o.n * this.d; } eq(o) { o = R.of(o); return this.n === o.n && this.d === o.d; } }
const capX = (F, r, k) => R.of(F).mul(R.of(r).pow(k - 1));                                  // Cₖ = F·r^(k−1)
const geoSumX = (a1, r, n) => R.of(a1).mul(new R(1).sub(R.of(r).pow(n))).div(new R(1).sub(R.of(r)));
const lifeX = (F, r, n) => geoSumX(100 * F, r, n);                                         // Wh in the first n blocks (A3)
const termByTerm = (F, r, n) => { let s = new R(0); for (let k = 1; k <= n; k++) s = s.add(capX(F, r, k).mul(100)); return s; };
const blocksX = (F, r) => { let k = 1; while (R.of(F).mul('0.8').lt(capX(F, r, k))) k++; return k - 1; };
const sumK = n => n * (n + 1) / 2;

// ---- 1. The central model (A5, A10), recomputed here ----
const a = n => 750 - 45 * n;
ok('Lesson 1 model: aₙ = 705 − 45(n − 1); a₁ = 705, a₁₀ = 300; 13 laps before the 150 Wh reserve (a₁₃ = 165, a₁₄ = 120); guide b₁ = 585, b₁₀ = 225', [...Array(16)].every((_, i) => a(i + 1) === 705 - 45 * i) && M.M.a1 === 705 && M.M.a10 === 300 && M.M.laps === 13 && a(13) === 165 && a(14) === 120
  && M.lapsToReserve(750, 45) === 13 && M.M.b1 === 585 && M.M.b10 === 225 && M.left(625, 40, 10) === 225);
ok('Lesson 2 model: C₁₂ = 600.55 > 600 and C₁₃ = 588.54, so 12 working blocks; the linear model hits 600 at block 11, so 10 (the spec’s corrections to the brief)', blocksX(750, '0.98') === 12 && r1(capX(750, '0.98', 12).num(), 2) === 600.55 && r1(capX(750, '0.98', 13).num(), 2) === 588.54
  && M.M.eolGeo === 12 && M.M.eolLin === 10 && M.blocksGeo(750, 0.98) === 12 && M.blocksLin(750, 15) === 10 && 750 - 15 * 10 === 600);
ok('After 1,000 cycles (block 11): 612.8 Wh = 81.7% (the model matches Bosch’s about 80%); block 2 = 735, block 3 = 720.3', r1(capX(750, '0.98', 11).num()) === 612.8 && r1(100 * capX(750, '0.98', 11).num() / 750) === 81.7 && capX(750, '0.98', 2).eq(735) && capX(750, '0.98', 3).eq('720.3') && near(M.cap(750, 0.98, 11), capX(750, '0.98', 11).num(), 1e-9));
ok('Lesson 3 model: recharge 45 × 36 = 1,620 Wh; linear life 682,500 Wh; geometric life (12 blocks) ≈ 807,312 Wh = 807.3 kWh, the formula equal to the term-by-term sum exactly; ceiling 3,750,000 Wh; share 21.5%',
  M.M.recharge === 1620 && 45 * sumK(8) === 1620 && M.M.lifeLinWh === 682500 && M.lifeLin(750, 15, 10) === 682500 && lifeX(750, '0.98', 12).eq(termByTerm(750, '0.98', 12)) && r1(lifeX(750, '0.98', 12).num() / 1000) === 807.3
  && near(M.M.lifeGeoWh, lifeX(750, '0.98', 12).num(), 1e-6) && new R(75000).div(R.of('0.02')).eq(3750000) && M.M.ceilingWh === 3750000 && r1(100 * lifeX(750, '0.98', 12).num() / 3750000) === 21.5 && near(M.M.share, 100 * lifeX(750, '0.98', 12).num() / 3750000, 1e-9));
ok('Sₙ formula = term-by-term sum for n = 1 to 20 at r = 0.96, 0.97 and 0.98 (exact)', ['0.96', '0.97', '0.98'].every(r => [...Array(20)].every((_, i) => lifeX(750, r, i + 1).eq(termByTerm(750, r, i + 1)))));
ok('The ceiling is never reached: every partial sum (n ≤ 500) is below 3,750,000 Wh', [...Array(500)].every((_, i) => lifeX(750, '0.98', i + 1).lt(3750000)));
ok('Notation: Σₖ₌₁⁸ 45k reads “the sum, for k from 1 to 8, of 45k”; aₙ₋₁ reads “a sub n minus 1”; S∞ and |r| are read as words', M.sigmaText(1, 8, '45k') === 'Σₖ₌₁⁸ 45k' && /the sum, for k from 1 to 8, of 45k/.test(M.speak('Σₖ₌₁⁸ 45k')) && /a sub n minus 1/.test(M.speak('aₙ₋₁')) && /S sub infinity/.test(M.speak('S∞')) && /absolute value of r/.test(M.speak('|r|'))
  && !/[Σ∞ₖ₌₁⁸]/.test(M.speak('Σₖ₌₁⁸ 45k + S∞')) && /to the power/.test(M.speak('0.98¹²')));

// ---- 2. Every lesson question's key (A7, A10) ----
const QQ = Q.QUESTIONS;
const C = k => capX(750, '0.98', k).num();
const KEY = {
  'ar-diff': -45, 'ar-next': '525,480', 'ar-explicit': '705 - 45(n - 1)', 'ar-a10': 300, 'ar-reserve': 13, 'ar-recursive': 'a₁ = 705, aₙ = aₙ₋₁ − 45', 'ar-guide-diff': -40, 'ar-guide-rule': '585 - 40(n - 1)', 'ar-guide-lap': 10,
  'ar-two-terms-d': (384 - 576) / 4, 'ar-two-terms-a1': 576 + 2 * 48, 'ar-recursive-write': '585,-40', 'ar-meaning': 'The battery loses 45 Wh on every lap', 'kc-ar-1': -48, 'kc-ar-2': '672 - 48(n - 1)', 'kc-ar-3': 'a₁ = 672, aₙ = aₙ₋₁ − 48',
  'ge-ratio': 0.98, 'ge-next': r1(C(5)), 'ge-rule': '750(0.98)^(k - 1)', 'ge-1000': r1(C(11)), 'ge-percent': r1(100 * C(11) / 750), 'ge-recursive': 'C₁ = 750, Cₖ = 0.98 · Cₖ₋₁', 'ge-recursive-write': '625,0.97', 'ge-eol': 12,
  'ag-linear': 'Arithmetic (d = −15)', 'ag-geom': 'Geometric (r = 0.98)', 'ag-neither': 'Neither', 'ag-compare': r1(C(11) - 600), 'ag-slows': 'The geometric model: it loses 2% of a smaller capacity each block', 'ge-meaning': 'Each block of 100 cycles, the battery keeps 98% of its capacity',
  'kc-ge-1': 0.98, 'kc-ge-2': '800(0.98)^(k - 1)', 'kc-ge-3': 'Arithmetic (d = −12)',
  'se-recharge': 45 * sumK(8), 'se-lin-terms': 10, 'se-lin-life': 682.5, 'se-geo-parts': '75000,0.98,12', 'se-geo-10': r1(lifeX(750, '0.98', 10).num() / 1000), 'se-geo-life': r1(lifeX(750, '0.98', 12).num() / 1000),
  'se-converge': 'Yes: |r| = 0.98 < 1, so the terms shrink toward 0 fast enough', 'se-infinite': 3750, 'se-ceiling': 'Real batteries are retired at about 80% and also age with time', 'se-which-sum': '1,000 + 500 + 250 + … (r = 0.5)',
  'se-share': r1(100 * lifeX(750, '0.98', 12).num() / 3750000), 'se-compare': r1((lifeX(750, '0.98', 12).num() - 682500) / 1000), 'kc-se-1': 40 * sumK(6), 'kc-se-2': r1(lifeX(800, '0.98', 5).num() / 1000), 'kc-se-3': r1(new R(80000).div('0.02').num() / 1000),
  'sg-expand': '45 + 90 + 135 + 180', 'sg-value': 45 * sumK(4), 'sg-count': 8, 'sg-constant': 150 * 8, 'sg-write-term': '45k', 'sg-write-limits': '1,8', 'sg-write-geo': '75000(0.98)^(k - 1)', 'sg-read-life': 682500, 'sg-prop-const': 'Σ 45k = 45 Σ k',
  'sg-sumk': sumK(20), 'sg-split': 750 * 13 - 45 * sumK(13), 'sg-infinite': 'Σ (k = 1 to ∞) 75,000(0.98)ᵏ⁻¹ = 3,750,000 Wh', 'kc-sg-1': 40 * sumK(5), 'kc-sg-2': '40k', 'kc-sg-3': 140
};
const right = x => x.type === 'choice' ? x.options.find(o => o.correct).text : x.type === 'fields' ? x.fields.map(f => f.answer).join(',') : x.answer;
const keyBad = Object.entries(KEY).filter(([id, v]) => !QQ[id] || (typeof v === 'number' ? !near(right(QQ[id]), v, 1e-9) : String(right(QQ[id])) !== String(v))).map(([id]) => id + ' = ' + (QQ[id] ? right(QQ[id]) : 'missing'));
ok(`All ${Object.keys(QQ).length} lesson answers match the spec’s A10 values (recomputed here)`, keyBad.length === 0 && Object.keys(KEY).length === Object.keys(QQ).length, keyBad);
function termFn(t) { // a simple term like 45k, (750 − 45k), (2k + 3), 150, 75000(0.98)ᵏ⁻¹ → a function of k
  const s = String(t).replace(/[()]/g, '').replace(/−/g, '-').replace(/\s/g, '').replace(/,/g, '');
  let m;
  if ((m = s.match(/^(-?\d*\.?\d*)k$/))) return k => Number(m[1] || 1) * k;
  if ((m = s.match(/^(-?\d+)([+-]\d*)k$/))) return k => Number(m[1]) + Number(m[2].length === 1 ? m[2] + '1' : m[2]) * k;
  if ((m = s.match(/^(-?\d*)k([+-]\d+)$/))) return k => Number(m[1] || 1) * k + Number(m[2]);
  if ((m = s.match(/^(\d+)$/))) return () => Number(m[1]);
  return null;
}
const sigBad = [];
for (const [id, x] of Object.entries(QQ)) if (x.sigma && x.type === 'number') { const f = termFn(x.sigma.term); if (!f) continue; if (!near(x.answer, M.sigma(x.sigma.lo, x.sigma.hi, f))) sigBad.push(id); }
ok('Every typed Σ item’s answer equals its own sum, added term by term here', sigBad.length === 0, sigBad);

// ---- 3. Every question is well-formed, accepts its own answer, and every trap is reached with its own A8 code, more than 1.5% from the answer ----
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (!/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (typeof x.speak !== 'function') bad.push('speak');
  const text = [x.prompt, x.solution, ...(x.hints || []), ...(x.options || []).map(o => o.text + (o.feedback || '')), ...(x.traps || []).map(t => t.message || ''), ...(x.fields || []).map(f => f.label + (f.traps || []).map(t => t.message).join())].join(' ');
  if (/undefined|NaN|\[object|Infinity|\bnull\b/.test(text)) bad.push('text has undefined/NaN/null');
  if (x.type === 'number') {
    if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer');
    for (const t of x.traps || []) { codes.push(t.code); const r = V.checkNumber(x, String(t.value)); if (r.correct) bad.push('trap = answer ' + t.value); else if (r.code !== t.code) bad.push(`trap ${t.value} → ${r.code}, not ${t.code}`); if (!(Math.abs(t.value - x.answer) > Math.max(x.tolerance || 0, TT(t.value)))) bad.push('trap within 1.5% ' + t.value); }
  } else if (x.type === 'fields') {
    if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer');
    for (const f of x.fields) for (const t of f.traps || []) { codes.push(t.code); const r = V.checkNumber(f, String(t.value)); if (r.correct || r.code !== t.code) bad.push('field trap ' + t.value); }
  } else if (x.type === 'expression') {
    if (!E.checkExpression(x, x.answer).correct) bad.push('own answer');
    for (const t of x.traps || []) { codes.push(t.code); const r = E.checkExpression(x, t.expr); if (r.correct) bad.push('trap = answer ' + t.expr); else if (r.code !== t.code) bad.push(`trap ${t.expr} → ${r.code}`); }
  } else if (x.type === 'choice') {
    if (x.options.filter(o => o.correct).length !== 1 || x.options.length < 2) bad.push('one right');
    if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options');
    x.options.filter(o => !o.correct).forEach(o => codes.push(o.code));
    if (!V.checkChoice(x.options, x.options.find(o => o.correct).id).correct) bad.push('own answer');
  } else bad.push('type ' + x.type);
  const unknown = codes.filter(c => !A8.has(c) && !Q.KIT_CODES[c]);
  if (unknown.length) bad.push('codes not in A8: ' + unknown.join(','));
  return bad.length ? `${where} ${id}: ${bad.join('; ')}` : null;
}
const problems = Object.entries(QQ).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
ok(`All ${Object.keys(QQ).length} lesson questions are well-formed, accept their own answer, and every trap is reached with its own A8 code, more than 1.5% from the answer`, problems.length === 0, problems.slice(0, 6));
ok('Expressions accept the equivalent forms A7 lists (750 − 45n, 625 − 40n, 720 − 48n, 750·0.98^(k−1) and 750*0.98^(k-1) for the fade, 45 × k)', E.checkExpression(QQ['ar-explicit'], '750 - 45n').correct && E.checkExpression(QQ['ar-explicit'], '-45n + 750').correct && E.checkExpression(QQ['ar-guide-rule'], '625 - 40n').correct
  && E.checkExpression(QQ['kc-ar-2'], '720 - 48n').correct && E.checkExpression(QQ['ge-rule'], '750·0.98^(k−1)').correct && E.checkExpression(QQ['ge-rule'], '750*0.98^(k-1)').correct && E.checkExpression(QQ['sg-write-geo'], '75000*0.98^(k-1)').correct && E.checkExpression(QQ['sg-write-term'], '45*k').correct);

// ---- 4. Practice: every combination of every generator (A6 item 9, A10) ----
const SP = M.SPACE;
ok('Review R1: rewritten exponential forms are accepted (735(0.98)^(k − 2), (750/0.98)(0.98)^k, 73500·0.98^(k−2)), and the near misses still aren’t (a rounded 765.306122449(0.98)^k, 735(0.98)^(k − 1), 750(0.97)^(k − 1))', E.checkExpression(QQ['ge-rule'], '735(0.98)^(k - 2)').correct && E.checkExpression(QQ['ge-rule'], '(750/0.98)(0.98)^k').correct && E.checkExpression(QQ['kc-ge-2'], '784(0.98)^(k - 2)').correct && E.checkExpression(QQ['sg-write-geo'], '73500*0.98^(k-2)').correct
  && !E.checkExpression(QQ['ge-rule'], '765.306122449(0.98)^k').correct && E.checkExpression(QQ['ge-rule'], '735(0.98)^(k - 1)').code === 'index-shift' && !E.checkExpression(QQ['ge-rule'], '750(0.97)^(k - 1)').correct
  && [1, 2, 3, 4].every(r => { const f = Q.finalQuestions(r)['f-sg-write']; const m = String(f.answer).match(/^(\d+)\((0\.\d+)\)\^\(k - 1\)$/); return m && E.checkExpression(f, `${Number(m[1]) * Number(m[2])}(${m[2]})^(k - 2)`).correct; }));
ok('Review R2: ar-two-terms-a1 names 480 as diff-sign and 624 (a₂, one step back) as two-term-gap', V.checkNumber(QQ['ar-two-terms-a1'], '480').code === 'diff-sign' && V.checkNumber(QQ['ar-two-terms-a1'], '624').code === 'two-term-gap');
ok('Review N1: a number typed with Wh or kWh is read (612.8 Wh, 807.3 kWh, 1,620 Wh)', V.checkNumber(QQ['ge-1000'], '612.8 Wh').correct && V.checkNumber(QQ['se-recharge'], '1,620 Wh').correct && V.parseNumber('807.3 kWh').value === 807.3);
ok('Practice spaces have the spec’s sizes (A10): 681, 72, 168, 120, 81, 192, 320, 65', [SP.arTerm, SP.arLaps, SP.geTerm, SP.geType, SP.seArith, SP.seGeo, SP.sgEval, SP.sgCount].map(s => s.length).join() === '681,72,168,120,81,192,320,65');
const pProblems = [], pAns = [];
const runSheet = (where, X, ids) => { for (const id of ids) { const r = X[id] ? checkQ(id, X[id], where) : `${where}: ${id} missing`; if (r) pProblems.push(r); } };
SP.arTerm.forEach((s, i) => { const X = Q.lapQuestions(s, 'c' + i); runSheet('arTerm ' + i, X, Q.LAP_IDS); if (X['p-ar-term'].answer !== s.F - s.d * s.n || X['p-ar-laps'].answer !== Math.floor(4 * s.F / (5 * s.d)) || s.F - s.d * s.n < s.F / 5) pAns.push('arTerm ' + i); });
SP.arLaps.forEach((s, i) => { const X = Q.lapQuestions({ ...s, n: 2 }, 'l' + i); runSheet('arLaps ' + i, X, ['p-ar-laps']); const L = X['p-ar-laps'].answer; if (!(s.F - s.d * L >= s.F / 5 && s.F - s.d * (L + 1) < s.F / 5)) pAns.push('arLaps ' + i); });
SP.geTerm.forEach((s, i) => { const X = Q.fadeQuestions({ term: s, type: { ...SP.geType[i % SP.geType.length], type: 'geometric' } }, 'g' + i); runSheet('geTerm ' + i, X, ['p-ge-term']); if (!near(X['p-ge-term'].answer, r1(capX(s.F, String(s.r), s.k).num()), 1e-9)) pAns.push('geTerm ' + i); });
let typeChecks = 0;
SP.geType.forEach((s, i) => M.TYPES.forEach(type => { typeChecks++; const X = Q.fadeQuestions({ term: SP.geTerm[0], type: { ...s, type } }, 't' + i + type); runSheet(`geType ${i} ${type}`, X, ['p-ge-type']);
  const L = M.typeList(type, s.F, s.d, s.r), dif = L.slice(1).map((v, j) => r1(v - L[j], 6)), rat = L.slice(1).map((v, j) => v / L[j]);
  const isA = new Set(dif).size === 1, isG = rat.every(q => near(q, s.r, 0.0005)), truth = isA ? 'arithmetic' : isG ? 'geometric' : 'neither';
  if (truth !== type || X['p-ge-type'].options.find(o => o.correct).text.toLowerCase() !== type) pAns.push(`geType ${i} ${type}`); }));
SP.seArith.forEach((s, i) => { const X = Q.totalsQuestions({ arith: s, geo: SP.seGeo[0] }, 'a' + i); runSheet('seArith ' + i, X, ['p-se-arith']); let t = 0; for (let k = 1; k <= s.m; k++) t += s.d * k; if (X['p-se-arith'].answer !== t) pAns.push('seArith ' + i); });
SP.seGeo.forEach((s, i) => { const X = Q.totalsQuestions({ arith: SP.seArith[0], geo: s }, 's' + i); runSheet('seGeo ' + i, X, ['p-se-geo']); if (!near(X['p-se-geo'].answer, r1(termByTerm(s.F, String(s.r), s.N).num() / 1000), 1e-9)) pAns.push('seGeo ' + i); });
SP.sgEval.forEach((s, i) => { const X = Q.logQuestions({ eval: s, count: SP.sgCount[0] }, 'e' + i); runSheet('sgEval ' + i, X, ['p-sg-eval']); let t = 0; for (let k = 1; k <= s.n; k++) t += s.a + s.b * k; if (X['p-sg-eval'].answer !== t) pAns.push('sgEval ' + i); });
SP.sgCount.forEach((s, i) => { const X = Q.logQuestions({ eval: SP.sgEval[0], count: s }, 'n' + i); runSheet('sgCount ' + i, X, ['p-sg-count']); let t = 0; for (let k = s.m; k <= s.n; k++) t++; if (X['p-sg-count'].answer !== t) pAns.push('sgCount ' + i); });
ok(`Practice: every combination (${SP.arTerm.length + SP.arLaps.length + SP.geTerm.length + typeChecks + SP.seArith.length + SP.seGeo.length + SP.sgEval.length + SP.sgCount.length} sheets) is well-formed, accepts its own answer, and reaches every trap with its own code`, pProblems.length === 0, pProblems.slice(0, 6));
ok('Practice: every combination’s answer recomputed here (term by term, exact for the geometric ones), every arithmetic/geometric/neither log classified from its own differences and ratios', pAns.length === 0, pAns.slice(0, 6));
const linTrapSheets = SP.geTerm.filter((s, i) => Q.fadeQuestions({ term: s, type: { ...SP.geType[0], type: 'neither' } }, 'g' + i)['p-ge-term'].traps.some(t => t.code === 'linear-for-geometric')).length;
ok(`p-ge-term offers the linear trap only where it is more than 1.5% from both the answer and the index-shift trap (${linTrapSheets} of ${SP.geTerm.length} sheets; recorded as a deviation)`, linTrapSheets > 0 && linTrapSheets < SP.geTerm.length);
const sheetProblems = [];
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < 200; n++) { const X = P.questions(n); for (const id of P.ids) { const r = checkQ(id, X[id], `${mid} sheet ${n}`); if (r) sheetProblems.push(r); } }
ok('The seeded sheets the shell shows (200 per lesson) are all well-formed; every lesson has a set of 24; the eight practice kinds are the spec’s', sheetProblems.length === 0 && Q.MISSIONS.every(m => Q.PRACTICE[m.id].count === 24)
  && Object.values(Q.PRACTICE).flatMap(p => p.ids).sort().join() === ['p-ar-term', 'p-ar-laps', 'p-ge-term', 'p-ge-type', 'p-se-arith', 'p-se-geo', 'p-sg-eval', 'p-sg-count'].sort().join(), sheetProblems.slice(0, 4));
ok('Practice ids don’t collide with lesson or final ids', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)));

// ---- 5. The final's four rounds (A9, A10) ----
const RV = { // the spec's A10 final values (its “Final rounds” table), written out
  A: { rule: '510 - 30(n - 1)', term: 330, ratio: 0.97, gterm: 463.7, type: 'Geometric', arith: 1080, geo: 300.7, inf: 1800, read: 55, prop: 3240 },
  B: { rule: '565 - 35(n - 1)', term: 285, ratio: 0.98, gterm: 531.5, type: 'Arithmetic', arith: 735, geo: 288.2, inf: 3000, read: 72, prop: 4075 },
  C: { rule: '475 - 25(n - 1)', term: 225, ratio: 0.95, gterm: 331.7, type: 'Neither', arith: 1125, geo: 336.6, inf: 1000, read: 46, prop: 4050 },
  D: { rule: '575 - 50(n - 1)', term: 325, ratio: 0.96, gterm: 530.8, type: 'Geometric', arith: 1800, geo: 388.4, inf: 1562.5, read: 75, prop: 3375 }
};
const roundBad = [], fProblems = [];
M.ROUNDS.forEach((Rd, i) => {
  const X = Q.finalQuestions(i + 1), W = RV[Rd.id], f = [], r = String(Rd.r);
  for (const id of Q.FINAL_IDS) { const p = checkQ(id, X[id], 'round ' + Rd.id); if (p) fProblems.push(p); }
  if (X['f-ar-rule'].answer !== W.rule || !E.checkExpression(X['f-ar-rule'], `${Rd.F} - ${Rd.d}n`).correct) f.push('f-ar-rule');
  if (X['f-ar-term'].answer !== W.term || W.term !== Rd.F - Rd.d * Rd.n) f.push('f-ar-term');
  if (right(X['f-ar-recursive']) !== `a₁ = ${Rd.F - Rd.d}, aₙ = aₙ₋₁ − ${Rd.d}`) f.push('f-ar-recursive');
  if (X['f-ge-ratio'].answer !== W.ratio) f.push('f-ge-ratio');
  if (!near(X['f-ge-term'].answer, W.gterm) || r1(capX(Rd.F, r, Rd.k).num()) !== W.gterm) f.push('f-ge-term');
  if (right(X['f-ag-type']) !== W.type) f.push('f-ag-type');
  if (X['f-se-arith'].answer !== W.arith || Rd.d * sumK(Rd.m) !== W.arith) f.push('f-se-arith');
  if (!near(X['f-se-geo'].answer, W.geo) || r1(lifeX(Rd.F, r, Rd.N).num() / 1000) !== W.geo) f.push('f-se-geo');
  if (!near(X['f-se-inf'].answer, W.inf) || r1(new R(100 * Rd.F).div(new R(1).sub(R.of(r))).num() / 1000) !== W.inf) f.push('f-se-inf');
  const [p, c, n] = Rd.read; let rv = 0; for (let k = 1; k <= n; k++) rv += p * k + c;
  if (X['f-sg-read'].answer !== W.read || rv !== W.read) f.push('f-sg-read');
  if (X['f-sg-write'].answer !== `${100 * Rd.F}(${Rd.r})^(k - 1)`) f.push('f-sg-write');
  let pv = 0; for (let k = 1; k <= Rd.prop; k++) pv += Rd.F - Rd.d * k;
  if (X['f-sg-prop'].answer !== W.prop || pv !== W.prop) f.push('f-sg-prop');
  if (f.length) roundBad.push(Rd.id + ': ' + f.join(', '));
});
ok('Final: all 12 items in all four rounds are well-formed, accept their own answer, and every trap is reached with its own A8 code', fProblems.length === 0, fProblems.slice(0, 6));
ok('Final rounds A–D: every A10 value, each recomputed here (term by term or exact)', roundBad.length === 0, roundBad);
ok('The rounds’ logs are what they say: A and D geometric (r 0.97, 0.96 to 2 dp), B arithmetic (d = −24), C neither', (() => { const cls = L => { const d = L.slice(1).map((v, j) => r1(v - L[j], 6)), q = L.slice(1).map((v, j) => v / L[j]); return new Set(d).size === 1 ? 'arithmetic' : q.every(x => near(x, q[0], 0.0005)) ? 'geometric' : 'neither'; }; return M.ROUNDS.every(Rd => cls(Rd.list) === Rd.type); })());
const lessonNums = Object.values(QQ).filter(x => x.type === 'number').map(x => Number(x.answer));
const repeats = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) if (X[id].type === 'number' && !['f-ge-ratio'].includes(id) && lessonNums.some(v => near(v, X[id].answer, 1e-9))) repeats.push(r + ' ' + id + ' ' + X[id].answer); }
ok('No final number repeats a lesson answer (the ratio items give their battery’s own r, as A9 allows)', repeats.length === 0, repeats);
ok('No final choice item keeps its right option in the same position in all four rounds', Q.FINAL_IDS.every(id => Q.finalQuestions(1)[id].type !== 'choice' || new Set([1, 2, 3, 4].map(r => Q.finalQuestions(r)[id].options.findIndex(o => o.correct))).size > 1));
ok('Final: pass mark 10 of 12 on the first try; three items per lesson; round 5 repeats round 1; round metadata isn’t treated as a question; the title is “Unit 8 Final”', Q.PASS_MARK === 10 && Q.FINAL_IDS.length === 12 && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief && /^Round A:/.test(Q.finalQuestions(1).brief) && M.ROUNDS.map(x => x.id).join() === 'A,B,C,D'
  && /firstTry: true/.test(labSrc) && /title: 'Unit 8 Final'/.test(labSrc) && Object.values(Q.TOPICS).every(ids => Q.FINAL_IDS.filter(f => Q.FINAL_SKILLS[f].some(s => ids.includes(s))).length === 3));
ok('Final items map to their A7 skills in every round', Q.FINAL_IDS.every(id => [1, 2, 3, 4].every(r => Q.finalQuestions(r)[id].ideas.join() === Q.FINAL_SKILLS[id].join())));

// ---- 6. Misconceptions (A8) ----
const used = new Set(); const collect = x => { for (const o of x.options || []) if (!o.correct) used.add(o.code); for (const t of x.traps || []) used.add(t.code); for (const f of x.fields || []) for (const t of f.traps || []) used.add(t.code); };
Object.values(QQ).forEach(collect); for (let r = 1; r <= 4; r++) Q.FINAL_IDS.forEach(id => collect(Q.finalQuestions(r)[id]));
for (const P of Object.values(Q.PRACTICE)) for (let n = 0; n < 200; n++) { const X = P.questions(n); P.ids.forEach(id => collect(X[id])); }
SP.geType.forEach(s => M.TYPES.forEach(type => collect(Q.fadeQuestions({ term: SP.geTerm[0], type: { ...s, type } })['p-ge-type'])));
const A8_SPEC = ['arith-geom-swap', 'block-not-cycles', 'ceiling-as-estimate', 'close-to-one', 'const-add', 'const-once', 'const-sum', 'count-terms', 'cycles-as-blocks', 'diff-as-count', 'diff-as-percent', 'diff-sign', 'diverge-growth', 'diverge-negative', 'diverge-one', 'eol-count', 'finite-vs-infinite', 'first-term-matters', 'first-term-only', 'half-sum', 'ignore-reserve', 'index-shift', 'inf-formula-r', 'infinite-means-infinite', 'last-term-only', 'linear-for-geometric', 'n-times-first', 'n-times-last', 'pattern-forced', 'pattern-missed', 'power-as-product', 'ratio-as-loss', 'ratio-as-percent', 'ratio-as-total', 'ratio-inverted', 'ratio-vs-diff', 'real-vs-model', 'recursive-vs-explicit', 'round-up-laps', 'rounding-blame', 'same-loss', 'series-denominator', 'share-complement', 'sigma-add-index', 'sigma-index-ignored', 'sigma-product', 'sigma-square', 'sigma-upper-as-count', 'term-not-diff', 'two-term-gap'];
ok('The misconception list is exactly the spec’s 50 codes (A8), each with its fix as default feedback', [...A8].sort().join() === A8_SPEC.join() && A8_SPEC.length === 50 && A8_SPEC.every(c => Q.FEEDBACK[c]));
ok('Every A8 code is used by at least one trap or wrong option somewhere in the lab, and every code used is in A8', A8_SPEC.every(c => used.has(c)) && [...used].every(c => A8.has(c) || Q.KIT_CODES[c]), { unused: A8_SPEC.filter(c => !used.has(c)), unknown: [...used].filter(c => !A8.has(c) && !Q.KIT_CODES[c]) });
ok('Every A8 code is in one of the report’s slip groups (B4), and every group code is an A8 or kit code', [...A8].every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))) && Object.values(Q.SLIP_GROUPS).flatMap(G => G.codes).every(c => A8.has(c) || Q.KIT_CODES[c]),
  [...A8].filter(c => !Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))));
ok('se-explain is a written response, saved and printed on the card, not a graded kind', !QQ['se-explain'] && !Q.questionKinds()['se-explain'] && /writtenResponse\(ctx, 'se-explain'/.test(labSrc) && /P\.written\('se-explain'\)/.test(cardSrc));

// ---- 7. Interactives, the workbench and the card (B3, B5, A9) ----
ok('The five tools save their state under their own keys (planner, fade, tally, meter, sigma), and the report counts them', ['planner', 'fade', 'tally', 'meter', 'sigma'].every(k => new RegExp(`P\\.setData\\('${k}'`).test(labsSrc) && labSrc.includes(`['${k}', `)));
ok('Controls are buttons (− / +) with 44 px targets, toggles report aria-pressed, the gauge jumps (no animation), and charts are named in words', /cc-step-btn/.test(labsSrc) && /'aria-pressed'/.test(labsSrc) && /min-width: 44px; min-height: 44px/.test(read('styles/cycle-count.css')) && /no drain animation/.test(labsSrc) && /Describe the chart in words/.test(labsSrc));
ok('Charts mount the kit plot’s node (plot() returns { node, X, Y, … }), never the result object', (labsSrc.match(/\bplot\(\{/g) || []).length === 2 && labsSrc.includes("Wh)` }] }).node;") && labsSrc.includes("(never reached)` }] : [] }).node,"));
ok('Every workbench card has its simple and advanced parts (13 cards), with no undefined or NaN', Object.keys(WORKBENCH).length === 13 && Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length) && !/undefined|NaN/.test(JSON.stringify(WORKBENCH)));
ok('Prediction first: each lesson’s prediction locks before its worked example, tool and the items that would give it away', ['reserve', 'which-more', 'forever', 'factor'].every(p => new RegExp(`predict\\(ctx, '${p}'[\\s\\S]*?reveal: \\(\\) => \\[explain\\(`).test(labSrc))
  && /reveal: \(\) => \[[\s\S]*?Qs\(ctx, \['ar-explicit', 'ar-a10', 'ar-reserve'/.test(labSrc) && /reveal: \(\) => \[[\s\S]*?Qs\(ctx, \['ge-1000'/.test(labSrc) && /reveal: \(\) => \[[\s\S]*?Qs\(ctx, \['se-geo-parts'/.test(labSrc) && /reveal: \(\) => \[[\s\S]*?Qs\(ctx, \['sg-constant'/.test(labSrc));
ok('The Unit 8 Report is built from saved answers only (P.question / P.written), carries all five disclaimers and prints', /P\.question\(id\)/.test(cardSrc) && /DISCLAIMERS\.map/.test(cardSrc) && /window\.print\(\)/.test(cardSrc) && ['ar-explicit', 'ar-reserve', 'ge-rule', 'ge-1000', 'ge-eol', 'se-recharge', 'se-geo-life', 'se-infinite', 'se-share', 'sg-write-term', 'sg-write-geo'].every(id => cardSrc.includes(`'${id}'`)));
ok('No answer is typed in: lesson numbers come from the model (no literal 807.3, 612.8, 3750 or 1620 in the question bank)', !/\b(807\.3|612\.8|3750|1620|682500)\b/.test(qSrc));

// ---- 8. Disclaimers (A4, B6) ----
const B6 = ["The battery, the tour company and every number in this lab are fictional classroom data. Real e-bike range depends on the rider, the support mode, the bike, temperature, wind and surface.",
  "The capacity models are simplified. Real batteries don't lose exactly the same percentage every 100 charges, and they also age with time, even when not used. Bosch's published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer's, not a rule for every battery.",
  "This lab isn't battery-care, charging or riding advice. Follow your battery manufacturer's instructions.",
  "The infinite total is a mathematical ceiling. No real battery reaches it: batteries are usually retired at about 80% of their original capacity.",
  "Real companies are mentioned as context only. Mathlete isn't affiliated with them."];
ok('The five B6 strings are the model’s, word for word (typographic apostrophes)', B6.map(t => t.replace(/'/g, '’')).join('|') === M.DISCLAIMERS.join('|'));
ok('B6 placement: all five on the opening and the card; string 1 beside the lap planner; string 2 beside the fade bench; string 4 beside the lifetime meter and with se-infinite’s solution', /const opening = [^\n]*\[FICTION_NOTE, MODEL_NOTE, ADVICE_NOTE, CEILING_NOTE, AFFILIATION_NOTE\]/.test(labSrc)
  && /lapPlanner\(ctx\)\), notes\(FICTION_NOTE\)/.test(labSrc) && /fadeBench\(ctx\)\), notes\(MODEL_NOTE\)/.test(labSrc) && /lifetimeMeter\(ctx\)\), notes\(CEILING_NOTE\)/.test(labSrc) && QQ['se-infinite'].solution.includes(M.CEILING_NOTE));
ok('No real e-bike or battery brand is drawn or named as Kestrel Ridge’s (B8): only Bosch, and only in the facts, sources and disclaimer', !/Shimano|Yamaha|Brose|Specialized|Giant|Trek|Panasonic/.test(labsSrc + cardSrc + labSrc) && !/Bosch/.test(labsSrc + cardSrc));

// ---- 9. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(x => x.id === 'cycle-count');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: an MTB lab at learning-lab/cycle-count/, home Arithmetic Sequences, gameId cycle-count, replaces nothing', act && !act.sport && act.type === 'lab' && act.route === 'learning-lab/cycle-count/' && act.home === 'alg2.arithmetic-sequences' && act.tracking.gameId === 'cycle-count' && act.status === 'live' && act.listed !== false && !ACTIVITIES.some(x => x.listed === false && x.replacedBy === 'cycle-count'));
ok('All 13 of the unit’s skills are practised and tracked', SKILLS.length === 13 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 13);
ok('Every question kind (63 lesson, 8 practice, 12 final = 83) is mapped to skills', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === 83 && Object.keys(Q.questionKinds()).length === 83 && Object.keys(QQ).length === 63);
ok('Each lesson’s questions practise only that lesson’s skills', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }));
ok('Mission routes (B1): #laps #fade #lifetime #sigma, one per topic; this lab sits before the Unit 7 lab so it lists first', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === Object.keys(Q.TOPICS).map((t, i) => t + '#' + ['laps', 'fade', 'lifetime', 'sigma'][i]).join() && Q.MISSIONS.map(m => m.id).join() === 'laps,fade,lifetime,sigma'
  && ACTIVITIES.findIndex(x => x.id === 'cycle-count') < ACTIVITIES.findIndex(x => x.id === 'suspension-systems-lab'));
ok('Badges: the topic names (Arithmetic Sequences, Geometric Sequences, Series, Summation Notation)', Q.MISSIONS.map(m => m.badge).join() === 'Arithmetic Sequences,Geometric Sequences,Series,Summation Notation');
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));
const rw = readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8');
ok('rewards.sql: the cycle-count lab row (alg2, session) and cycle-count.final with the 12 final ids', /\('cycle-count',\s+'Sequences and Series',\s+'lab',\s+'alg2',\s+'session'/.test(rw) && Q.FINAL_IDS.every(id => rw.includes(`'cycle-count:${id}'`)) && rw.includes("('cycle-count.final', 'cycle-count'"));
const main = read('main.js');
ok('main.js: questionId is "cycle-count:<id>", Exit goes back to ?from= (classes, ski/classes, teacher-curriculum) or Arithmetic Sequences', /questionId: GAME \+ ':' \+ r\.questionId/.test(main) && /const GAME = 'cycle-count'/.test(main) && /\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(main) && main.includes("'../../classes/algebra-2/arithmetic-sequences/'"));
const css = read('styles/cycle-count.css');
ok('Print: Letter, the card in black, sections kept whole, the page wrapper reset', /@page \{ size: letter/.test(css) && /\.cyc \.cc-card h2[^{]*\{ color: #000 !important/.test(css) && /break-inside: avoid/.test(css) && /\.cyc \.ls-wrap, \.cyc \.ls-main, \.cyc \.ms-mission \{ min-height: 0; padding: 0/.test(css));
ok('The symbol font covers Σ, ∞ and the sub/superscripts (B2)', /unicode-range: U\+03A3, U\+2211, U\+221E[^;]*U\+00B9[^;]*U\+2070-209C/.test(css));
const kitText = ['ask.js', 'validate.js', 'missions.js', 'expr.js', 'plot.js', 'dom.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/cycle-count|cycle count|kestrel ridge/i.test(kitText));

console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
