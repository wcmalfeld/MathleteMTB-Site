#!/usr/bin/env node
// Tests for Center Line (learning-lab/center-line/, Mathlete MTB, Geometry
// Unit 2: Reasoning and Proof). Every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md)
// is recomputed here from the log and the rules, written out independently
// (this file doesn't import the spec's script), and compared with the lab.
// Then every question in every lesson, practice sheet (every sheet of every
// space) and final round is graded with the kit's own checkers; the lab's
// speech, disclaimers, configuration and curriculum mapping are checked too.
//   node scripts/test-center-line.mjs   (add -v to list every check)

import { readFileSync } from 'node:fs';
const base = new URL('../learning-lab/center-line/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const V = await kit('validate.js'), CG = await kit('congruence.js'), LG = await kit('logic.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
globalThis.window = globalThis.window || {};
const { LAB } = await import(new URL('center-line.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { CURRICULUM } = await import('../content/classes/curriculum.mjs').catch(() => ({}));

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const F = x => Frac.of(x), half = w => F(w).div(F(2)), num = f => Number(f);
const solve = (a, b, c) => F(c).sub(F(b)).div(F(a));
const TT = v => Math.max(0.01, Math.abs(v) * 0.015);                  // the kit's trap tolerance (1.5%)
const apart = (a, b) => Math.abs(a - b) > TT(b) && Math.abs(a - b) > TT(a);
const read = p => readFileSync(new URL(p, base), 'utf8');
const QQ = Q.QUESTIONS;

// ============================================================ 1. speech and kit independence (B5)
const say = Q.say;
ok('Speech: △ “triangle”, ≅ “is congruent to”, ∠ “angle”, ≠ “is not equal to”, · “times”, ° “degrees”',
  say('△HSL ≅ △HSR') === 'triangle H S L is congruent to triangle H S R' && say('∠HLS') === 'angle H L S' && say('LM ≠ MR') === 'LM is not equal to MR' && say('2·LM') === '2 times LM' && say('111°') === '111 degrees', [say('△HSL ≅ △HSR'), say('∠HLS'), say('LM ≠ MR'), say('2·LM'), say('111°')]);
ok('Every question speaks through the lab’s reader', Object.values(QQ).every(x => x.speak === say));
const kitText = ['logic.js', 'congruence.js', 'ask.js', 'validate.js', 'missions.js', 'triangles.js', 'frac.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/center-line|center line|fennwick|rue okonjo/i.test(kitText));

// ============================================================ 2. the model (A5), recomputed here
const side = f => f.reading === 'same' ? 'aligned' : f.reading === 'seat' ? 'right' : 'left';    // F3, F4, F5
const triOK = f => f.reading === 'same' || f.gap < 2;                                               // F8
const passes = f => triOK(f) && f.parallel;
const P = {
  triOK, parallel: f => f.parallel, passes, fails: f => !passes(f), carbon: f => f.material === 'carbon', steel: f => f.material === 'steel',
  alu: f => f.material === 'aluminum', h148: f => f.hub === 148, gap: f => f.gap > 0, same: f => f.reading === 'same', right: f => side(f) === 'right', left: f => side(f) === 'left'
};
const holds = (frames, p, q) => frames.every(f => !P[p](f) || P[q](f));
const counters = (frames, p, q) => frames.filter(f => P[p](f) && !P[q](f)).map(f => f.id);
const mk = (id, material, reading, gap, parallel, hub) => ({ id, material, reading, gap, parallel, hub });
const LOG = [mk(1, 'steel', 'same', 0, true, 135), mk(2, 'aluminum', 'same', 0, true, 148), mk(3, 'carbon', 'drop', 1, true, 148), mk(4, 'steel', 'seat', 3, true, 135), mk(5, 'titanium', 'same', 0, true, 135),
  mk(6, 'carbon', 'same', 0, true, 148), mk(7, 'aluminum', 'same', 0, false, 148), mk(8, 'steel', 'drop', 4, true, 130), mk(9, 'carbon', 'seat', 1.5, true, 148), mk(10, 'steel', 'same', 0, true, 130)];
const first6 = LOG.slice(0, 6);
ok('The lab’s log is the spec’s ten frames, field for field', JSON.stringify(M.LOG) === JSON.stringify(LOG), M.LOG);
ok('Frames 1–6 arrive first', M.FIRST === 6);
ok('Passes are frames 1, 2, 3, 5, 6, 9, 10 (spec and lab agree)', LOG.filter(passes).map(f => f.id).join() === '1,2,3,5,6,9,10' && M.LOG.filter(M.passes).map(f => f.id).join() === '1,2,3,5,6,9,10');
ok('Sides: aligned, aligned, left, right, aligned, aligned, aligned, left, right, aligned', LOG.map(side).join() === 'aligned,aligned,left,right,aligned,aligned,aligned,left,right,aligned' && M.LOG.map(M.side).join() === LOG.map(side).join());
ok('The 2 mm pass line (F8): under 2 mm is within the guide', M.PASS_LINE === 2 && M.triOK(mk(0, 'steel', 'seat', 1.5, true, 135)) && !M.triOK(mk(0, 'steel', 'seat', 2, true, 135)));
const preds = Object.keys(P);
ok('The lab’s predicates match the spec’s on every frame (12 predicates × 10 frames)', preds.every(k => M.PRED[k] && LOG.every(f => M.PRED[k].test(f) === P[k](f))), preds.filter(k => !M.PRED[k]));
ok('The lab’s holds and counters match on all 144 predicate pairs over the log', preds.every(p => preds.every(q => M.holds(LOG, p, q) === holds(LOG, p, q) && M.counters(LOG, p, q).join() === counters(LOG, p, q).join())));
const fam = (p, q) => ({ cond: holds(LOG, p, q), conv: holds(LOG, q, p), inv: LOG.every(f => P[p](f) || !P[q](f)), contra: LOG.every(f => P[q](f) || !P[p](f)) });
const s1 = fam('parallel', 'passes'), s2 = fam('carbon', 'passes');
ok('S1 (parallel → passes): false (frames 4, 8), converse and inverse true, contrapositive false', !s1.cond && s1.conv && s1.inv && !s1.contra && counters(LOG, 'parallel', 'passes').join() === '4,8');
ok('S1 through the kit’s family(): the same four truth values', JSON.stringify(LG.family(M.S1, M.LOG)) === JSON.stringify({ conditional: false, converse: true, inverse: true, contrapositive: false }));
ok('S2 (carbon → passes): true; converse false, first counterexample frame 1', s2.cond && !s2.conv && counters(LOG, 'passes', 'carbon')[0] === 1 && LG.holdsOver(M.S2, M.LOG) && !LG.holdsOver(LG.form(M.S2, 'converse'), M.LOG));
ok('On all 144 pairs, contrapositive ≡ original and inverse ≡ converse', preds.every(p => preds.every(q => { const x = fam(p, q); return x.cond === x.contra && x.conv === x.inv; })));
ok('lr-conj-1: only “passes the check → parallel” fits frames 1–6; frame 7 breaks it among 7–10', holds(first6, 'triOK', 'parallel') && !holds(first6, 'carbon', 'gap') && !holds(first6, 'steel', 'fails') && !holds(first6, 'h148', 'alu') && counters(LOG.slice(6), 'triOK', 'parallel').join() === '7');
ok('lr-counter-2: frame 3 is the only counterexample in frames 1–6 to “a gap → fails”', counters(first6, 'gap', 'fails').join() === '3');
ok('kc-lr-2: frame 7 is the only counterexample to “148 mm hub → passes”', counters(LOG, 'h148', 'passes').join() === '7');
ok('lr-enough: all three carbon frames (3, 6, 9) pass', LOG.filter(P.carbon).map(f => f.id).join() === '3,6,9' && holds(LOG, 'carbon', 'passes'));
ok('Deductions: frame 4 right of center; frame 8 left, 4 mm, outside the guide, fails; frame 9 right, 1.5 mm, within the guide', side(LOG[3]) === 'right' && side(LOG[7]) === 'left' && !triOK(LOG[7]) && !passes(LOG[7]) && side(LOG[8]) === 'right' && triOK(LOG[8]));

// Numbers (A10): halves of the hubs, the spacer stack, the triangles.
ok('Centers: 130 → 65, 135 → 67.5, 148 → 74, 140 → 70, 120 → 60 (the lab’s centre() agrees)', [130, 135, 148, 140, 120].every(w => M.centre(w).eq(half(w))) && [130, 135, 148, 140, 120].map(w => num(half(w))).join() === '65,67.5,74,70,60');
ok('solveLinear: 2x + 7.5 = 67.5 → 30', M.solveLinear(2, 7.5, 67.5).eq(solve(2, 7.5, 67.5)) && num(solve(2, 7.5, 67.5)) === 30);
const deg = x => x * Math.PI / 180;
const SL = Math.round(610 * Math.sin(deg(12)) / Math.sin(deg(57))), HL = Math.round(610 * Math.sin(deg(111)) / Math.sin(deg(57)));
ok('The triangles: 111° + 12° + 57° = 180°, HS 610, law of sines SL 151 and HL 679, triangle inequality', M.ANG.S + M.ANG.H + M.ANG.L === 180 && M.HS === 610 && SL === 151 && HL === 679 && M.SL === SL && M.HL === HL && 610 + 151 > 679);
ok('The mirror △HSL ≅ △HSR and the second pair △ABC ≅ △EFD', M.MIRROR === 'HSL≅HSR' && M.SECOND === 'ABC≅EFD' && JSON.stringify(CG.correspondence(M.SECOND)) === '{"A":"E","B":"F","C":"D"}');
ok('Corresponding parts: SL ↔ SR, ∠HLS ↔ ∠HRS, QR ↔ ZY, ∠C ↔ ∠D, HS ↔ HS, HL ↔ HR', M.partnerOf(M.MIRROR, 'SL') === 'SR' && M.partnerOf(M.MIRROR, '∠HLS') === '∠HRS' && M.partnerOf('PQR≅XZY', 'QR') === 'ZY' && M.partnerOf(M.SECOND, '∠C') === '∠D' && M.partnerOf(M.MIRROR, 'HS') === 'HS' && M.partnerOf(M.MIRROR, 'HL') === 'HR');

// ============================================================ 3. a grader for every question type
const CODES = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES), 'correct', 'wrong', 'empty', 'unreadable']);
function grade(id, x) {
  const bad = [];
  const code = c => { if (!CODES.has(c)) bad.push('unknown code ' + c); };
  if (!x || !x.type) return ['no question'];
  if (!x.prompt) bad.push('no prompt');
  if (!Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(Q.skillOf)) bad.push('ideas');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (!Array.isArray(x.hints) || x.hints.length !== 3) bad.push('three hints');
  if (!x.solution) bad.push('solution');
  if (x.type === 'choice') {
    const right = x.options.filter(o => o.correct);
    if (right.length !== 1) bad.push(right.length + ' right options');
    if (new Set(x.options.map(o => o.id)).size !== x.options.length) bad.push('option ids repeat');
    if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('option texts repeat');
    if (right[0] && !V.checkChoice(x.options, right[0].id).correct) bad.push('right option not accepted');
    for (const o of x.options.filter(o => !o.correct)) { const r = V.checkChoice(x.options, o.id); if (r.correct) bad.push('wrong option accepted'); code(r.code); }
  } else if (x.type === 'number') {
    if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer rejected');
    for (const t of x.traps) {
      if (!apart(t.value, x.answer)) nearTraps++;
      if (Math.abs(t.value - x.answer) <= 1e-9) bad.push('trap ' + t.value + ' is the answer');
      const r = V.checkNumber(x, String(t.value)); if (r.correct || r.code !== t.code) bad.push('trap ' + t.value + ' → ' + r.code);
      code(t.code);
    }
    if (V.checkNumber(x, String(x.answer + 1000)).correct) bad.push('a random wrong value accepted');
  } else if (x.type === 'congruence') {
    const all = [...CG.orders(x.answer), ...CG.orders(CG.parseCongruence(x.answer).right.join('') + '≅' + CG.parseCongruence(x.answer).left.join(''))];
    if (!all.every(s => CG.checkCongruence(x, s).correct)) bad.push('an order of the answer rejected');
    if (!CG.checkCongruence(x, 'triangle ' + x.answer.replace('≅', ' =~ triangle ').toLowerCase()).correct) bad.push('typed form rejected');
    for (const t of x.traps) { const r = CG.checkCongruence(x, t.value); if (r.correct || r.code !== t.code) bad.push('trap ' + t.value + ' → ' + r.code); if (CG.sameCorrespondence(t.value, x.answer)) bad.push('trap is the answer'); code(t.code); }
    code(x.mismatchCode);
  } else if (x.type === 'proof') {
    const right = {}; x.rows.forEach((r, i) => { if (r.blank) right[i] = r.blank === 'statement' ? r.statement : r.reason; });
    if (!Object.keys(right).length) bad.push('no blanks');
    if (!CG.checkProof(x, right).correct) bad.push('own answers rejected');
    x.rows.forEach((r, i) => {
      if (!r.blank) return;
      const pool = r.blank === 'statement' ? x.statements : x.bank;
      if (!pool || !pool.includes(right[i])) bad.push(`row ${i + 1}: answer not in its bank`);
      for (const [choice, [c]] of Object.entries(r.traps || {})) { const res = CG.checkProof(x, { ...right, [i]: choice }); if (res.correct || res.code !== c) bad.push(`row ${i + 1} trap ${choice} → ${res.code}`); if (pool && !pool.includes(choice)) bad.push(`row ${i + 1} trap ${choice} not offered`); code(c); }
    });
    code(x.defaultCode);
  } else bad.push('unknown type ' + x.type);
  return bad;
}
const gradeAll = (label, qs, ids) => { const errs = ids.map(id => [id, grade(id, qs[id])]).filter(([, b]) => b.length); ok(label, errs.length === 0, errs.slice(0, 4)); };

let nearTraps = 0;   // traps inside the kit's 1.5% trap window of the answer (distinct values; the answer is checked first)
// ============================================================ 4. the lesson items (A7)
const A7 = { 'lr-pattern': 70, 'kc-lr-1': 60, 'gp-mid': 67.5, 'gp-mid-148': 74, 'gp-solve': 30, 'kc-gp-2': 65, 'cg-cpctc-val': 151, 'cg-cpctc-alg': 35, 'cg-cpctc-angle': 111, 'cg-cpctc-len': 679, 'kc-cg-3': 97 };
const A7_TRAPS = { 'lr-pattern': [140, 35], 'kc-lr-1': [120, 30], 'gp-mid': [135, 270, 33.75], 'gp-mid-148': [148, 296], 'gp-solve': [num(half(135).add(F(7.5)).div(F(2))), num(half(135).div(F(2)).sub(F(7.5)))], 'kc-gp-2': [130, 260],
  'cg-cpctc-val': [610, 679], 'cg-cpctc-alg': [-23, 5], 'cg-cpctc-angle': [35, 69], 'cg-cpctc-len': [300, 1358], 'kc-cg-3': [18, 25] };
const recomputed = { 'lr-pattern': num(half(140)), 'kc-lr-1': num(half(120)), 'gp-mid': num(half(135)), 'gp-mid-148': num(half(148)), 'gp-solve': num(solve(2, 7.5, num(half(135)))), 'kc-gp-2': num(half(130)),
  'cg-cpctc-val': SL, 'cg-cpctc-alg': (-29 - 6) / (3 - 4), 'cg-cpctc-angle': 3 * 35 + 6, 'cg-cpctc-len': 2 * ((-221 - 79) / (2 - 3)) + 79, 'kc-cg-3': 5 * ((-11 - 7) / (5 - 6)) + 7 };
ok('The spec’s A7 numbers recompute from the model (halves, the spacer, CPCTC equations)', Object.entries(A7).every(([k, v]) => recomputed[k] === v), recomputed);
const nums = Object.entries(QQ).filter(([, x]) => x.type === 'number');
ok('Every number item’s answer matches A7 (11 items)', nums.length === 11 && nums.every(([id, x]) => x.answer === A7[id]), nums.map(([id, x]) => [id, x.answer]));
ok('Every number item’s traps are A7’s', nums.every(([id, x]) => JSON.stringify(x.traps.map(t => t.value)) === JSON.stringify(A7_TRAPS[id])), nums.map(([id, x]) => [id, x.traps.map(t => t.value)]));
ok('67.5 also accepts 135/2 (A7 accepted forms)', V.checkNumber(QQ['gp-mid'], '135/2').correct && V.checkNumber(QQ['gp-mid'], '67.5').correct);
ok('59 graded lesson items: 13, 16, 15 and 15 (A7), plus 4 written answers', Object.keys(QQ).length === 59 && LAB.missions.map(m => m.graded.length).join() === '13,16,15,15' && Object.keys(Q.WRITTEN).sort().join() === 'cg-para,cs-write,gp-para,lr-write' && Object.keys(Q.WRITTEN).every(id => !QQ[id]));
const SPEC_IDS = {
  log: 'lr-pattern lr-conj-1 lr-counter-1 lr-counter-2 lr-enough lr-detach lr-detach-2 lr-syllogism lr-invalid lr-which kc-lr-1 kc-lr-2 kc-lr-3',
  rules: 'cs-hyp cs-ifthen-1 cs-ifthen-2 cs-converse cs-inverse cs-contra cs-truth-s1 cs-truth-conv cs-truth-contra cs-equiv cs-r5-conv cs-bicond cs-bicond-def kc-cs-1 kc-cs-2 kc-cs-3',
  proof: 'gp-prop-1 gp-prop-2 gp-prop-3 gp-prop-4 gp-mid gp-mid-148 gp-proof-1 gp-solve gp-solve-why gp-proof-2 gp-proof-3 gp-para-valid kc-gp-1 kc-gp-2 kc-gp-3',
  mirror: 'cg-write cg-write-2 cg-part-side cg-part-angle cg-part-from-statement cg-shared cg-cpctc-val cg-cpctc-alg cg-cpctc-angle cg-cpctc-len cg-proof cg-not-cpctc kc-cg-1 kc-cg-2 kc-cg-3'
};
const missing = Object.entries(SPEC_IDS).flatMap(([m, ids]) => ids.split(' ').filter(id => !LAB.missions.find(x => x.id === m).graded.includes(id)));
ok('Every A7 item id is in its lesson', missing.length === 0, missing);
gradeAll('Every lesson item is well-formed and accepts its own answer; no trap is the answer; every code is in A8', QQ, Object.keys(QQ));
const rightText = id => QQ[id].options.find(o => o.correct).text;
ok('Computed keys (A10): lr-conj-1, lr-counter-1 (frame 7), lr-counter-2 (frame 3), kc-lr-2 (frame 7)', /passes the rear-triangle check has parallel dropouts/.test(rightText('lr-conj-1')) && /\b7\b/.test(rightText('lr-counter-1')) && /\b3\b/.test(rightText('lr-counter-2')) && /\b7\b/.test(rightText('kc-lr-2')), ['lr-conj-1', 'lr-counter-1', 'lr-counter-2', 'kc-lr-2'].map(rightText));
ok('Computed keys (A10): cs-truth-s1 false (frame 4), cs-truth-conv true, cs-truth-contra false (frame 8), kc-cs-2 true, kc-cs-3 false (frame 1)',
  /^False.*\b4\b/.test(rightText('cs-truth-s1')) && /^True/.test(rightText('cs-truth-conv')) && /^False.*\b8\b/.test(rightText('cs-truth-contra')) && /^True/.test(rightText('kc-cs-2')) && /^False.*\b1\b/.test(rightText('kc-cs-3')),
  ['cs-truth-s1', 'cs-truth-conv', 'cs-truth-contra', 'kc-cs-2', 'kc-cs-3'].map(rightText));
ok('Forms of S1: converse, inverse and contrapositive answers are the kit’s forms', ['converse', 'inverse', 'contrapositive'].every(k => rightText('cs-' + (k === 'contrapositive' ? 'contra' : k)) === LG.sentence(LG.form(M.S1, k))));
ok('Congruence items: cg-write △HSL ≅ △HSR, cg-write-2 △ABC ≅ △EFD, kc-cg-1 △JKM ≅ △TRS; their traps are A7’s', QQ['cg-write'].answer === 'HSL≅HSR' && QQ['cg-write-2'].answer === 'ABC≅EFD' && QQ['kc-cg-1'].answer === 'JKM≅TRS'
  && QQ['cg-write'].traps.map(t => t.value).join() === 'HSL≅HRS,HSL≅SHR,HLS≅HSR' && QQ['cg-write-2'].traps.map(t => t.value).join() === 'ABC≅DEF,ABC≅EDF' && QQ['kc-cg-1'].traps.map(t => t.value).join() === 'JKM≅RST,JKM≅TSR');
ok('gp-proof-1: the half-hub proof, 7 rows, reasons 2, 3, 4 and 7 blank', QQ['gp-proof-1'].rows.length === 7 && QQ['gp-proof-1'].rows.map((r, i) => r.blank ? i + 1 : 0).filter(Boolean).join() === '2,3,4,7'
  && ['Definition of midpoint', 'Segment Addition Postulate', 'Substitution Property'].every((t, i) => QQ['gp-proof-1'].rows[i + 1].reason.startsWith(t.split(' ')[0])) && /Division/.test(QQ['gp-proof-1'].rows[6].reason));
ok('gp-proof-1: choosing “Given” for the statement to prove is the circular slip', CG.checkProof(QQ['gp-proof-1'], { ...Object.fromEntries(QQ['gp-proof-1'].rows.map((r, i) => [i, r.reason]).filter(([i]) => QQ['gp-proof-1'].rows[i].blank)), 6: 'Given' }).code === 'circular');
ok('kc-gp-3 accepts Transitive or Substitution for MR = 74 (A7)', (x => { const i = x.rows.findIndex(r => r.statement.startsWith('MR = 74')); const base2 = { 2: x.rows[2].reason }; return ['Transitive Property of Equality', 'Substitution Property'].every(c => CG.checkProof(x, { ...base2, [i]: c }).correct); })(QQ['kc-gp-3']));
ok('The reason bank has 19 entries and includes every proof answer', Q.REASONS.length === 19 && Object.values(QQ).filter(x => x.type === 'proof').every(x => x.rows.every(r => r.blank !== 'reason' || Q.REASONS.includes(r.reason))));

// ============================================================ 5. every practice sheet (A6 item 9, A10)
ok('Practice spaces: p-lr-log 40, p-cs-forms 24, p-gp-mid 55, p-gp-solve 42, p-cg-part 108 (3 letter sets × 36), p-cg-cpctc 2,663', M.LR_LOG.length === 40 && M.CS_FORMS.length === 24 && M.GP_MID.length === 55 && M.GP_SOLVE.length === 42 && M.CG_PART.length === 108 && M.CG_CPCTC.length === 2663,
  [M.LR_LOG.length, M.CS_FORMS.length, M.GP_MID.length, M.GP_SOLVE.length, M.CG_PART.length, M.CG_CPCTC.length]);
// The spaces, rebuilt here from the spec's rules.
const gpMid = []; for (let w = 100; w <= 160; w++) if (![130, 135, 148, 140, 120, 100].includes(w)) gpMid.push(w);
const gpSolve = []; for (const a of [2, 3, 4, 5]) for (const b of [1, 2, 2.5, 3, 4, 5, 7.5]) for (const w of [130, 135, 142, 148]) { const x = num(solve(a, b, half(w))); if (Number.isInteger(x * 2) && x > 0 && num(F(num(half(w)) + b).div(F(a))) !== x) gpSolve.push([a, b, w, x]); }
const cgC = []; for (let a = 2; a <= 6; a++) for (let c = a + 1; c <= 8; c++) for (let X = 8; X <= 40; X++) for (const b of [-10, 4, 9, 15, 22]) { const ang = a * X + b, d = ang - c * X; if (ang > 30 && ang < 150 && d !== b && X !== ang) cgC.push([a, b, c, d, X, ang]); }
ok('p-gp-mid is the spec’s hub list', JSON.stringify(M.GP_MID) === JSON.stringify(gpMid));
ok('p-gp-solve is the spec’s (a, b, w) list, x whole or a half', JSON.stringify(M.GP_SOLVE.map(s => [s.a, s.b, s.w, num(s.x)])) === JSON.stringify(gpSolve));
ok('p-cg-cpctc is the spec’s equation list (2 ≤ a < c ≤ 8, x 8–40, angle 30–150°)', JSON.stringify(M.CG_CPCTC.map(s => [s.a, s.b, s.c, s.d, s.x, s.angle])) === JSON.stringify(cgC));
ok('p-lr-log: every sheet has a conjecture that fits frames 1–5 (with at least one case) and frame 6 as its only counterexample', M.LR_LOG.every(s => s.frames.length === 6 && s.frames.slice(0, 5).some(f => P[s.p](f)) && holds(s.frames.slice(0, 5), s.p, s.q) && counters(s.frames, s.p, s.q).join() === '6'));
ok('p-cs-forms: 8 conditionals (R1–R6, S1, S2) × converse, inverse, contrapositive', M.CS_FORMS.map(s => s.name).filter((v, i, a) => a.indexOf(v) === i).join() === 'R1,R2,R3,R4,R5,R6,S1,S2' && M.CS_FORMS.every(s => ['converse', 'inverse', 'contrapositive'].includes(s.kind)));
ok('p-cg-part: per letter set, every one of 6 correspondences × 6 parts (3 sides, 3 angles)', (() => { const sets = {}; for (const s of M.CG_PART) { const k = s.letters.slice().sort().join(''); (sets[k] = sets[k] || new Set()).add(s.stmt + '|' + s.part); } return Object.keys(sets).length === 3 && Object.values(sets).every(v => v.size === 36); })());
for (const [mission, P2] of Object.entries(Q.PRACTICE)) {
  const errs = [];
  for (let n = 0; n < P2.count; n++) { const X = P2.questions(n); for (const id of P2.ids) { const b = grade(id, X[id]); if (b.length) errs.push([n, id, b]); } }
  ok(`Practice ${mission}: all ${P2.count} sheets × ${P2.ids.join(', ')} well-formed, own answers accepted, traps ≠ answers, codes in A8`, errs.length === 0, errs.slice(0, 3));
}
// Each p-cg-cpctc sheet in the rotation: answer equal both ways; p-cg-part's answer is the partner.
const cgSheets = Array.from({ length: Q.PRACTICE.mirror.count }, (_, n) => Q.PRACTICE.mirror.questions(n));
ok('Practice mirror: every angle is the same both ways, and every part answer is the partner by the statement', cgSheets.every(X => { const C = X.sheet.cpctc, Pp = X.sheet.part; return C.a * C.x + C.b === C.angle && C.c * C.x + C.d === C.angle && X['p-cg-part'].options.find(o => o.correct).text === CG.partner(Pp.stmt, Pp.part); }));
const gpSheets = Array.from({ length: Q.PRACTICE.proof.count }, (_, n) => Q.PRACTICE.proof.questions(n));
ok('Practice proof: every mid answer is w ÷ 2 and every solve answer satisfies a·x + b = w ÷ 2', gpSheets.every(X => X['p-gp-mid'].answer === num(half(X.sheet.w)) && (s => s.a * num(s.x) + s.b === num(half(s.w)) && X['p-gp-solve'].answer === num(s.x))(X.sheet.solve)), gpSheets[0] && gpSheets[0].sheet);

// ============================================================ 6. the final, rounds A–D (A9, A10)
const ROUNDS = {
  A: { frames: [mk(1, 'steel', 'same', 0, true, 135), mk(2, 'carbon', 'same', 0, true, 148), mk(3, 'aluminum', 'seat', 3, true, 148), mk(4, 'steel', 'same', 0, true, 130), mk(5, 'titanium', 'same', 0, false, 135)],
    conj: [['triOK', 'parallel'], ['steel', 'fails'], ['h148', 'passes'], ['carbon', 'gap']], deduce: [/right/i, /outside/], truth: ['parallel', 'passes', 'False', 3], hub: 142, mid: 71, x: 33.5, xTraps: [37.5, 31.5],
    cong: 'DEF≅MNP', congTraps: ['DEF≅NMP', 'DEF≅PNM'], part: ['DEF≅MNP', 'EF', 'NP'], reason: 'Symmetric', cx: 24, angle: 86, form: ['R2', 'converse'], src: 'F6' },
  B: { frames: [mk(1, 'carbon', 'same', 0, true, 148), mk(2, 'steel', 'drop', 1, true, 135), mk(3, 'aluminum', 'same', 0, true, 148), mk(4, 'steel', 'seat', 4, true, 130), mk(5, 'carbon', 'drop', 3, true, 148)],
    conj: [['carbon', 'passes'], ['gap', 'fails'], ['alu', 'fails'], ['h148', 'gap']], deduce: [/left/i, /outside/], truth: ['steel', 'fails', 'False', 2], hub: 110, mid: 55, x: 25, xTraps: [30, 22.5],
    cong: 'RST≅WYX', congTraps: ['RST≅WXY', 'RST≅XYW'], part: ['RST≅WYX', '∠S', '∠Y'], reason: 'Transitive', cx: 30, angle: 129, form: ['R5', 'contrapositive'], src: 'F7' },
  C: { frames: [mk(1, 'aluminum', 'same', 0, true, 148), mk(2, 'steel', 'same', 0, true, 135), mk(3, 'titanium', 'drop', 1.5, true, 135), mk(4, 'carbon', 'same', 0, true, 148), mk(5, 'steel', 'seat', 3, true, 130)],
    conj: [['parallel', 'passes'], ['steel', 'h148'], ['gap', 'fails'], ['carbon', 'gap']], deduce: [/aligned/i], truth: ['triOK', 'passes', 'True'], hub: 150, mid: 75, x: 14, xTraps: [16, 10],
    cong: 'GHK≅PQR', congTraps: ['GHK≅QPR', 'GHK≅PRQ'], part: ['GHK≅PQR', 'GK', 'PR'], reason: 'Division', cx: 43, angle: 117, form: ['the midpoint definition', 'inverse'], src: 'F8' },
  D: { frames: [mk(1, 'steel', 'seat', 1, true, 130), mk(2, 'carbon', 'same', 0, true, 148), mk(3, 'steel', 'same', 0, true, 135), mk(4, 'aluminum', 'same', 0, true, 148), mk(5, 'steel', 'seat', 3, true, 130)],
    conj: [['steel', 'passes'], ['alu', 'fails'], ['carbon', 'gap'], ['h148', 'steel']], deduce: [/left/i, /within/], truth: ['gap', 'fails', 'False', 1], hub: 100, mid: 50, x: 12, xTraps: [13, 10.5],
    cong: 'UVW≅ZXY', congTraps: ['UVW≅XYZ', 'UVW≅ZYX'], part: ['UVW≅ZXY', '∠W', '∠Y'], reason: 'Substitution', cx: 26, angle: 142, form: ['R6', 'converse'], src: 'A5' }
};
ok('Four final rounds of 12 items, pass mark 10, first try only', Q.FINAL_SETS.length === 4 && Q.FINAL_IDS.length === 12 && Q.PASS_MARK === 10 && LAB.final.passMark === 10 && LAB.final.firstTry === true && LAB.final.sets === 4);
const lessonNumbers = new Set(nums.map(([, x]) => x.answer));
Object.entries(ROUNDS).forEach(([r, R], i) => {
  const X = Q.finalQuestions(i + 1), M2 = M.ROUNDS[i], right = id => X[id].options.find(o => o.correct).text;
  ok(`Round ${r}: the mini-log is the spec’s`, JSON.stringify(M2.frames) === JSON.stringify(R.frames), M2.frames);
  const fits = R.conj.map(([p, q]) => holds(R.frames.slice(0, 4), p, q));
  ok(`Round ${r}: exactly one conjecture (the first) fits frames 1–4; frame 5 is its only counterexample`, fits.join() === 'true,false,false,false' && counters(R.frames, ...R.conj[0]).join() === '5' && right('f-lr-conj') === M.conjecture(...R.conj[0]) && /\b5\b/.test(right('f-lr-counter')));
  ok(`Round ${r}: f-lr-deduce concludes ${R.deduce.map(String).join(' ')}`, R.deduce.every(re => re.test(right('f-lr-deduce'))), right('f-lr-deduce'));
  const cx = counters(R.frames, R.truth[0], R.truth[1]);
  ok(`Round ${r}: f-cs-truth is ${R.truth[2]}${R.truth[3] ? ' (frame ' + R.truth[3] + ')' : ''}, with at most one counterexample`, cx.length <= 1 && (R.truth[2] === 'True' ? cx.length === 0 && /^True/.test(right('f-cs-truth')) : cx[0] === R.truth[3] && new RegExp('^False.*\\b' + R.truth[3] + '\\b').test(right('f-cs-truth'))), [cx, right('f-cs-truth')]);
  ok(`Round ${r}: f-cs-ifthen quotes ${R.src}; f-cs-form is ${R.form[0]}’s ${R.form[1]}`, M2.ifthen.src === R.src && right('f-cs-ifthen') === LG.sentence(M2.ifthen.c) && M2.form.name === R.form[0] && M2.form.kind === R.form[1] && right('f-cs-form') === LG.sentence(LG.form(M2.form.c(), R.form[1])));
  ok(`Round ${r}: f-gp-mid ${R.hub} → ${R.mid}; f-gp-solve x = ${R.x} (traps ${R.xTraps.join(', ')})`, num(half(R.hub)) === R.mid && X['f-gp-mid'].answer === R.mid && X['f-gp-solve'].answer === R.x && num(solve(M2.solve[0], M2.solve[1], R.mid)) === R.x && JSON.stringify(X['f-gp-solve'].traps.map(t => t.value)) === JSON.stringify(R.xTraps));
  ok(`Round ${r}: f-gp-reason is the ${R.reason} property`, right('f-gp-reason').startsWith(R.reason));
  ok(`Round ${r}: f-cg-write ${R.cong} (traps ${R.congTraps.join(', ')}); f-cg-part ${R.part[1]} → ${R.part[2]}`, X['f-cg-write'].answer === R.cong && X['f-cg-write'].traps.map(t => t.value).join() === R.congTraps.join() && right('f-cg-part') === R.part[2] && CG.partner(R.part[0], R.part[1]) === R.part[2]);
  const [a, b, c, d] = M2.cpctc, x = (d - b) / (a - c);
  ok(`Round ${r}: f-cg-cpctc x = ${R.cx}, angle ${R.angle}° (traps ${R.cx}, ${180 - R.angle}); x whole, angle 20–160° and equal both ways`, x === R.cx && a * x + b === R.angle && c * x + d === R.angle && R.angle > 20 && R.angle < 160 && X['f-cg-cpctc'].answer === R.angle && X['f-cg-cpctc'].traps.map(t => t.value).join() === [R.cx, 180 - R.angle].join());
  gradeAll(`Round ${r}: all 12 items well-formed, own answers accepted, traps ≠ answers, codes in A8`, X, Q.FINAL_IDS);
  ok(`Round ${r}: no final number repeats a lesson answer`, ['f-gp-mid', 'f-gp-solve', 'f-cg-cpctc'].every(k => !lessonNumbers.has(X[k].answer)));
  ok(`Round ${r}: every item maps to its A7 skills`, Q.FINAL_IDS.every(id => JSON.stringify(X[id].ideas) === JSON.stringify(Q.FINAL_SKILLS[id])));
});
ok('Each round uses a different hub (142, 110, 150, 100), all inside 100–160 mm (F9)', M.ROUNDS.map(r => r.hub).join() === '142,110,150,100' && M.ROUNDS.every(r => r.hub >= 100 && r.hub <= 160));

// ============================================================ 7. the lab: missions, workbench, disclaimers, report
ok('Four missions in order; badges and titles are the topic names (naming 2026-12-18)', LAB.missions.map(m => m.id).join() === 'log,rules,proof,mirror' && LAB.missions.map(m => m.badge).join() === 'Logical Reasoning,Conditional Statements,Geometric Proofs,Congruence Statements' && LAB.missions.every(m => m.title === m.badge && m.short === m.badge));
ok('Every mission has a practice set wired to its sheets (p-lr-log; p-cs-forms; p-gp-mid + p-gp-solve; p-cg-part + p-cg-cpctc)', LAB.missions.map(m => m.practice.ids.join('+')).join() === 'p-lr-log,p-cs-forms,p-gp-mid+p-gp-solve,p-cg-part+p-cg-cpctc' && LAB.missions.every(m => m.practice && m.practice.count > 0 && typeof m.practice.questions === 'function'));
ok('The workbench has the eleven key-idea cards, each simple and advanced', ['inductive', 'counterexample', 'deductive', 'ifthen', 'forms', 'truth', 'properties', 'twoColumn', 'paragraph', 'congruence', 'cpctc'].every(k => WORKBENCH[k] && WORKBENCH[k].simple && WORKBENCH[k].advanced));
const B6 = ['The shop, its frames and its inspection log are made up for this lab.',
  "The gauge rules are quoted from Park Tool's published instructions as real examples of if-then rules. Mathlete isn't affiliated with Park Tool.",
  "This lab is about reasoning, not repair. It doesn't teach you to check, bend or fix a real frame, and it can't tell you whether a frame is safe to ride. That's a job for a professional mechanic and the frame's manufacturer. Never try to bend a carbon or aluminum frame.",
  "Hub widths and gaps are rounded classroom numbers. Park Tool's 1–2 mm guide is for its own gauge, not a rule for every frame."];
ok('The four disclaimers (B6), word for word', JSON.stringify(M.DISCLAIMERS.map(t => t.replace(/’/g, "'"))) === JSON.stringify(B6));
const page = read('center-line.js'), report = read('components/report.js');
ok('All four on the opening; strings 2 and 3 beside the rules; string 4 beside the hub; all four in the report’s footer', /\[FICTION_NOTE, AFFILIATION_NOTE, REPAIR_NOTE, NUMBERS_NOTE\]/.test(page) && /notes\(AFFILIATION_NOTE, REPAIR_NOTE\)/.test(page) && /hubSvg\(135\)[^\n]*notes\(NUMBERS_NOTE\)/.test(page) && /footer[^\n]*DISCLAIMERS\.map/.test(report));
ok('The Inspection Report reads only saved answers (no recalculation): it imports no solver', !/solveLinear|centre\(|finalQuestions|partnerOf/.test(report));
ok('Fictional names only: the shop and mechanic are the spec’s', M.SHOP.name === 'Fennwick Cycle Works' && M.SHOP.mechanic === 'Rue Okonjo');
ok('No answers typed into the page or components: every number comes from the model', !/\b(67\.5|33\.5|151|679)\b/.test(page.replace(/\/\/.*$/gm, '')));

// ============================================================ 8. the curriculum mapping
const kinds = Q.questionKinds(), act = ACTIVITIES.find(a => a.id === 'center-line');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('81 tracked kinds: 59 lesson items, 4 written, 6 practice and 12 final', Object.keys(kinds).length === 81 && Q.FINAL_IDS.every(id => kinds[id]) && ['p-lr-log', 'p-lr-counter', 'p-cs-forms', 'p-cs-truth', 'p-gp-mid', 'p-gp-solve', 'p-cg-part', 'p-cg-cpctc'].filter(id => kinds[id]).length === 6, Object.keys(kinds).length);
ok('Every kind maps to the unit’s skills, and all 12 skills are practised', Object.values(kinds).every(ideas => ideas.every(Q.skillOf)) && SKILLS.every(s => Object.values(kinds).some(ideas => ideas.map(Q.skillOf).includes(s))));
ok('The activity: live MTB lab, home geo.logical-reasoning, all 12 skills, tracking center-line', act && act.type === 'lab' && act.status === 'live' && !act.sport && act.home === 'geo.logical-reasoning' && act.skills.length === 12 && SKILLS.every(s => act.skills.includes(s)) && act.tracking.gameId === 'center-line');
ok('Stages open each topic at its lesson (B1)', act && JSON.stringify(act.stages) === JSON.stringify({ 'geo.logical-reasoning': { route: 'log', label: 'Lesson 1: Logical Reasoning' }, 'geo.conditional-statements': { route: 'rules', label: 'Lesson 2: Conditional Statements' }, 'geo.geometric-proofs': { route: 'proof', label: 'Lesson 3: Geometric Proofs' }, 'geo.congruence-statements': { route: 'mirror', label: 'Lesson 4: Congruence Statements' } }));
ok('Tracking covers every kind with its skills', act && Object.keys(act.tracking.questions).length === 81 && Object.entries(kinds).every(([id, ideas]) => JSON.stringify(act.tracking.questions[id]) === JSON.stringify([...new Set(ideas.map(Q.skillOf))])));
const cur = readFileSync(new URL('../content/classes/curriculum.mjs', import.meta.url), 'utf8');
ok('The four approved topic hooks (B1) are in the curriculum', ['Six frames pass the alignment gauge with straight dropouts.', 'A frame alignment gauge’s instructions are if-then rules', 'Half the hub width either side of the bike’s center line', 'A frame’s left and right rear triangles should be mirror images'].every(h => cur.includes(h)));

// ---- review fixes (approved 2026-12-08)
{
  const src = ['logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/report.js', 'center-line.js'].map(p => readFileSync(new URL(p, base), 'utf8')).join('\n');
  ok('N3: the lab spells it “aluminum” (no “aluminium” anywhere)', !/aluminium/i.test(src) && M.LOG.some(f => f.material === 'aluminum'));
  ok('I1: F8 names the gap it is about (pointer and dropout)', /pointer and the dropout/.test(M.FACTS.F8) && /under 2mm\), it means a wheel will sit within 1mm of center/.test(M.FACTS.F8), M.FACTS.F8);
  ok('I1: the pass line is labelled the shop’s rule (fictional), adapted from F8', /shop’s rule \(fictional\)/.test(M.SHOP_RULE) && /F8/.test(M.SHOP_RULE));
  ok('I1: no “2 mm guide” wording is left in the lab', !/the 2 mm guide|the guide is|inside the guide/i.test(src));
  const deduce = [Q.QUESTIONS['kc-lr-3'], ...[1, 2, 3, 4].map(r => Q.finalQuestions(r)['f-lr-deduce'])];
  ok('I1: the deduction items name the shop’s rule in their options and hints', deduce.every(x => x.options.some(o => /shop’s 2 mm rule/.test(o.text)) && x.hints.some(h => /shop’s 2 mm rule/.test(h))));
  ok('I1: R4 (F8) is about the pointer-to-dropout gap', /pointer and the dropout/.test(M.RULES.R4.c.p.text));
  ok('I4: the second pair’s partners by position (A↔E, B↔F, C↔D)', ['AB', 'BC', 'AC', '∠A', '∠B', '∠C'].map(p => CG.partner(M.SECOND, p)).join() === 'EF,FD,ED,∠E,∠F,∠D');
  ok('N5: no unused `shown` in the proof bench; report.js no longer imports LOG or S', !/shown = \(i, r\)/.test(src) && !/REFS, LOG, frame, S \}/.test(src));
}
void CURRICULUM;

console.log(`(${nearTraps} trap values sit inside the kit's 1.5% window of their answer without equalling it; the answer is checked first.)`);
console.log(`\nCenter Line: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
