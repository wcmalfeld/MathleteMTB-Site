#!/usr/bin/env node
// Tests for Float (learning-lab/float/, Mathlete Ski, Physics Unit 8: Fluids,
// Pressure, and Hydraulics), against the approved spec
// (lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md):
//   1. the model's A5 and A10 values, recomputed here with this file's own
//      formulas (not the lab's or the kit's), and the kit's new fluids.js and
//      quantity.js additions (B2);
//   2. every lesson item against the spec's A7 table (skill, level, type,
//      answer at its printed figures, trap codes), and well formed: it accepts
//      its own answer typed with its unit, at three figures and in another
//      unit of its kind; a bare number isn't counted; every trap gets its own
//      code outside the window; every code is named and grouped;
//   3. the unit checks of B7.3 (kgf/cm², ksc, bar, psi, kPa, MPa, L);
//   4. every sheet of every practice space, recomputed;
//   5. the four final rounds against A9's round table and this file's formulas;
//   6. no workbench, worked example or expected-kind hint giving an answer;
//      the skills (B4); the disclaimers (B6); no maker names; the site wiring;
//      video spaces; the review-pattern gates (one item at a time, samples wait).
//   node scripts/test-float.mjs   (add -v to list every check)

const base = new URL('../learning-lab/float/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const FL = await kit('fluids.js');
const { checkNumber, checkChoice } = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH, WORKED } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 900) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const rel = (a, b) => near(a, b, 1e-9 * Math.max(1, Math.abs(b)));
const read = p => readFileSync(new URL(p, base), 'utf8');
const rootRead = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const g = 9.8, PI = Math.PI;
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const nums = text => [...String(text).matchAll(/\d[\d,]*(?:\.\d+)?/g)].map(m => Number(m[0].replace(/,(?=\d{3})/g, ''))).filter(x => isFinite(x));
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(Number(x).toPrecision(3));
const plain = t => String(t).replace(/[‘’]/g, "'");
const SPEC = rootRead('lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics.md');
const circle = d => PI * d * d / 4;
const nasaP = h => { const T = 15.04 - 0.00649 * h; return 101.29 * ((T + 273.1) / 288.08) ** 5.256; };

// ---- 1. The model (A5, A10), with this file's own formulas ----
const own = {
  W: 80 * g, CAT_W: 10780 * g, CAT_A: 2 * 1.648 * 4.5, BLADE_W: 1500 * g,
  HOLD_P: 1500 * g / (2 * circle(80)), OIL: 2 * circle(80) * 300, STROKES: 2 * circle(80) * 300 / (circle(20) * 25),
  COLUMN: 1000 * g * 500 / 1000, AIR_BASE: nasaP(1800), AIR_TOP: nasaP(2300), Q_M3S: 100 / 60000,
  A_HOSE: circle(50), A_NOZ: 3 * circle(2.5), DAMP_RATIO: circle(24) / (3 * circle(2))
};
own.CAT_P = own.CAT_W / own.CAT_A / 1000; own.PUMP_F = own.HOLD_P * circle(20); own.PUMP_BAR = 20 + own.COLUMN / 100;
own.V_HOSE = own.Q_M3S / (own.A_HOSE * 1e-6); own.V_NOZ = own.Q_M3S / (own.A_NOZ * 1e-6);
const pairs = Object.entries(own);
const modelBad = pairs.filter(([k, v]) => !rel(M[k], v));
ok('The model’s values (A5, A10) match this file’s own formulas', modelBad.length === 0, modelBad.map(([k, v]) => [k, M[k], v]));
ok('A10’s headline numbers: 784 N, 7.12 kPa, 1.46 MPa, 459 N, 14,700 N, 384 strokes, 4,900 kPa, 81.6 and 76.7 kPa, 0.849 and 113 m/s, ratio 48, 54.9 N',
  M.W === 784 && sig3(M.CAT_P) === 7.12 && sig3(M.HOLD_P) === 1.46 && sig3(M.PUMP_F) === 459 && near(M.CHAIN.forceTotal, 14700, 1e-6) && near(M.STROKES, 384, 1e-9) && near(M.COLUMN, 4900, 1e-9)
    && sig3(M.AIR_BASE) === 81.6 && sig3(M.AIR_TOP) === 76.7 && sig3(M.V_HOSE) === 0.849 && sig3(M.V_NOZ) === 113 && near(M.DAMP_RATIO, 48, 1e-9) && sig3(M.buoy(0.08, 70)) === 54.9);
ok('Physics holds in the model: the cat presses less than boots and more than skis; the chain’s work in = work out; water loses ~100× more pressure than air over the line; buoyancy in powder is a tiny share of the skier’s weight',
  M.CAT_P < M.W / M.footArea('boot') / 1000 && M.CAT_P > M.W / M.footArea('powder') / 1000 && near(M.PUMP_F * M.CHAIN.volume / circle(20), M.CHAIN.forceTotal * M.CHAIN.travelEach, 1e-6 * M.CHAIN.forceTotal)
    && M.COLUMN / (M.AIR_BASE - M.AIR_TOP) > 900 && M.buoy(0.08, 70) / M.W < 0.08);
ok('fluids.js (B2): voidFraction, submergedFraction, holdPressure, hydraulicChain and KGF_CM2_KPA match this file’s formulas',
  near(FL.voidFraction(70, 917), 1 - 70 / 917) && near(FL.submergedFraction(917, 1000), 0.917) && rel(FL.holdPressure(14700, 80, 2), own.HOLD_P) && near(FL.KGF_CM2_KPA, 98.0665)
    && (c => rel(c.forceTotal, 14700) && rel(c.advantage, 32) && rel(c.travelEach, 25 / 32) && rel(c.volume, circle(20) * 25))(FL.hydraulicChain({ input: own.PUMP_F, dIn: 20, dOut: 80, n: 2, stroke: 25 })));
ok('quantity.js (B2): kgf/cm² and ksc read as pressures (1 kgf/cm² = 98.0665 kPa)', QK.checkQuantity({ answer: 7.1227, unit: 'kPa', tolerance: 0.0712 }, '0.0726 kgf/cm^2').correct && QK.checkQuantity({ answer: 98.0665, unit: 'kPa', tolerance: 0.98 }, '1 ksc').correct);

// ---- 2. Every lesson item against the spec's A7 table, and well formed ----
const rows = {};
for (const l of SPEC.split('\n')) {
  const m = /^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (\w+) \| (\w+) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (.*) \|$/.exec(l);
  if (m && !rows[m[1]] && !/^p-|^f-/.test(m[1])) rows[m[1]] = { skill: m[2], level: m[3], type: m[4], prompt: m[5], answer: m[6], traps: m[9] };
}
// Spec addendum 1 (2026-12-17) replaces bl-chain's row and recodes five traps (review N4, N5).
const ADD1 = rootRead('lesson-specifications/approved/physics/ski-physics-u8-fluids-pressure-and-hydraulics-addendum-1.md');
for (const l of ADD1.split('\n')) { const m = /^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (\w+) \| (\w+) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (.*) \|$/.exec(l); if (m && rows[m[1]]) Object.assign(rows[m[1]], { prompt: m[5], answer: m[6], traps: m[9] }); }
const RECODED = { 'ai-water': [['inverted-conversion', 'multiplied']], 'kc-ai-3': [['same-value', 'kpa-for-bar']], 'ai-gauge-0': [['same-value', 'gauge-for-absolute']], 'sq-cold-oil': [['viscosity-is-density', 'thicker-faster']], 'kc-sq-2': [['viscosity-is-density', 'thicker-faster']] };
for (const [id, swaps] of Object.entries(RECODED)) for (const [a, b] of swaps) rows[id].traps = rows[id].traps.replace('`' + a + '`', '`' + b + '`');
ok('Addendum 1 is approved and names its findings', /status: approved/.test(ADD1) && /I approve all fixes, including N4 and N5/.test(ADD1));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);
const grouped = new Set(Object.values(Q.SLIP_GROUPS).flatMap(gp => gp.codes));
const A7_IDS = Object.keys(rows).filter(id => !Q.WRITTEN[id]);
ok(`The lab has exactly the spec’s ${A7_IDS.length} A7 items and its four written answers`, A7_IDS.length > 70 && A7_IDS.every(id => QQ[id]) && Object.keys(QQ).length === A7_IDS.length && Object.keys(Q.WRITTEN).every(id => rows[id]) && Object.keys(Q.WRITTEN).length === 4,
  A7_IDS.filter(id => !QQ[id]).concat(Object.keys(QQ).filter(id => !rows[id])));
const LVL = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const metaBad = A7_IDS.filter(id => QQ[id] && (QQ[id].ideas[0] !== rows[id].skill || QQ[id].level !== LVL[rows[id].level] || (rows[id].type === 'choice') !== (QQ[id].type === 'choice')));
ok('Every lesson item has the spec’s skill, level and type', metaBad.length === 0, metaBad.map(id => [id, QQ[id].ideas, QQ[id].level, QQ[id].type, rows[id].skill, rows[id].level, rows[id].type]));
// The prompts are A7's, except that the spec's own reference codes ("(A4)", "A11") are left out of what students read.
const stripA = t => plain(t).replace(/[“”]/g, '"').replace(/ Options: .*$/, '').replace(/A\d+, (from )?/g, '').replace(/\s*\((?:A\d+(?:[,–-]\s*A?\d+)*)\)/g, '').replace(/\s+/g, ' ').trim();
const promptBad = A7_IDS.filter(id => QQ[id] && stripA(QQ[id].prompt) !== stripA(rows[id].prompt));
ok('Every lesson item’s prompt is A7’s (reference codes such as “(A4)” left out)', promptBad.length === 0, promptBad.map(id => [id, QQ[id].prompt, rows[id].prompt]).slice(0, 4));
const firstNum = s => { const m = /−?\d[\d,  ]*(?:\.\d+)?/.exec(String(s).replace(/\*\*/g, '')); return m ? Number(m[0].replace(/[,  ]/g, '').replace('−', '-')) : NaN; };
const ansBad = [];
for (const id of A7_IDS) {
  const x = QQ[id], r = rows[id]; if (!x) continue;
  if (x.type === 'choice') { const right = x.options.find(o => o.correct); const want = stripA(r.answer).replace(/\.$/, '').toLowerCase(), have = stripA(right.text).toLowerCase(); if (want.includes('…') ? !have.startsWith(want.split('…')[0].trim()) : have !== want) ansBad.push([id, right.text, r.answer]); continue; }
  const want = firstNum(r.answer);
  if (!(Math.abs(x.answer - want) <= Math.max(win(want), Math.abs(want) * 0.006))) ansBad.push([id, x.answer, r.answer]);
}
ok('Every lesson item’s computed answer is the spec’s A7 answer (to its printed figures)', ansBad.length === 0, ansBad);
const specCodes = s => [...s.matchAll(/→ ((?:`[a-zA-Z0-9-]+`(?: \/ )?)+)/g)].flatMap(m => [...m[1].matchAll(/`([a-zA-Z0-9-]+)`/g)].map(x => x[1]));
// ai-machine: its two traps (0.00238 and 0.00263) are 0.01 apart at most, inside one window, so the lab keeps the first (inverted-rate) only.
const TRAP_DROPPED = { 'ai-machine': ['multiplied'] };
const trapBad = A7_IDS.filter(id => QQ[id] && QQ[id].type !== 'choice').filter(id => !QQ[id].traps.every(t => specCodes(rows[id].traps).includes(t.code)) || !specCodes(rows[id].traps).every(c => QQ[id].traps.some(t => t.code === c) || (TRAP_DROPPED[id] || []).includes(c)));
ok('Every lesson item keeps every trap code the spec lists, and no other', trapBad.length === 0, trapBad.map(id => [id, specCodes(rows[id].traps), QQ[id].traps.map(t => t.code)]));
const chBad = A7_IDS.filter(id => QQ[id] && QQ[id].type === 'choice').filter(id => { const c = specCodes(rows[id].traps); return c.length && !QQ[id].options.filter(o => !o.correct).every(o => c.includes(o.code)); });
ok('Every choice item’s wrong options carry the spec’s codes', chBad.length === 0, chBad.map(id => [id, specCodes(rows[id].traps), QQ[id].options.map(o => o.code)]));

const bad = [];
const alt = { kPa: ['bar', 0.01], bar: ['kPa', 100], MPa: ['kPa', 1000], N: ['kN', 1e-3], 'kg/m³': ['g/cm³', 1e-3], L: ['mL', 1000], 'mm²': ['cm²', 0.01], mm: ['cm', 0.1], m: ['cm', 100], 'm/s': ['km/h', 3.6], kg: ['g', 1000] };
function checkQuantityField(where, f) {
  const key = QK.unitOf(f.unit), spec = { answer: f.answer, unit: f.unit, kind: f.kind, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer)) return bad.push([where, 'answer', f.answer]);
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (!f.show || !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)) + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
  const [u2, k] = alt[f.unit] || [];
  if (u2 && !QK.checkQuantity(spec, String(f.answer * k) + ' ' + u2).correct) bad.push([where, 'other unit', f.answer * k + ' ' + u2]);
  if (QK.checkQuantity(spec, String(f.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  if (QK.checkQuantity(spec, f.answer + ' ' + (f.unit === 's' ? 'kg' : 's')).code !== 'wrong-unit') bad.push([where, 'wrong unit not caught']);
  if (!near(f.tolerance, win(f.answer), 1e-12)) bad.push([where, 'window not ±1% (at least 0.01)', f.tolerance]);
  if (!f.expect || !/e\.g\./.test(f.expect)) bad.push([where, 'no expected-kind hint']);
  for (const t of f.traps || []) {
    if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]);
    if (Math.abs(t.value - f.answer) <= f.tolerance + 1e-12) bad.push([where, 'trap in window', t]);
    const r = QK.checkQuantity(spec, typed(t.value));
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code]);
  }
}
function checkNumberItem(where, q) {
  const spec = { answer: q.answer, tolerance: q.tolerance, traps: q.traps };
  if (!checkNumber(spec, String(q.answer)).correct || !checkNumber(spec, String(sig3(q.answer))).correct) bad.push([where, 'own answer']);
  // ai-ksc: the spec's own window, ±1% of 0.0726 (A7), not the 0.01 floor.
  if (!(where === 'ai-ksc' ? near(q.tolerance, q.answer * 0.01, 1e-12) : near(q.tolerance, win(q.answer), 1e-12))) bad.push([where, 'window', q.tolerance]);
  for (const t of q.traps || []) {
    if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]);
    if (Math.abs(t.value - q.answer) <= q.tolerance + 1e-12) bad.push([where, 'trap in window', t]);
    const r = checkNumber(spec, String(t.value));
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code]);
  }
}
function checkQuestion(where, q) {
  if (!q || !q.type || !q.prompt || !Array.isArray(q.ideas) || !q.ideas.length) return bad.push([where, 'malformed']);
  if (!q.ideas.every(i => Q.IDEAS[i])) bad.push([where, 'unknown idea', q.ideas]);
  if (!['beginner', 'intermediate', 'advanced'].includes(q.level)) bad.push([where, 'level', q.level]);
  if (q.id !== where.split('@')[0] || q.id !== q.id.toLowerCase()) bad.push([where, 'id', q.id]);
  if (q.type === 'quantity') checkQuantityField(where, q);
  else if (q.type === 'number') checkNumberItem(where, q);
  else if (q.type === 'choice') {
    if (q.options.filter(o => o.correct).length !== 1) bad.push([where, 'not exactly one right option']);
    const right = q.options.find(o => o.correct);
    if (!checkChoice(q.options, right.id).correct) bad.push([where, 'right option not accepted']);
    for (const o of q.options) if (!o.correct) { if (!codes.has(o.code)) bad.push([where, 'unnamed code', o.code]); const r = checkChoice(q.options, o.id); if (r.correct || r.code !== o.code) bad.push([where, 'wrong option code', o.code]); }
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) bad.push([where, 'duplicate options']);
  } else bad.push([where, 'unknown type', q.type]);
  if (!Array.isArray(q.hints) || q.hints.length !== 3 || q.hints.some(h => !h || /^…$|\.\.\.$/.test(h.trim()))) bad.push([where, 'three written hints', q.hints]);
  if (!q.solution) bad.push([where, 'no solution']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok('Every lesson item is well formed: accepts its own answer (typed, shown, three figures, another unit of its kind), a bare number isn’t counted, the wrong kind of unit is caught, every trap gets its own code outside the window, three written hints', bad.length === 0, bad.slice(0, 8));
const unnamed = [...codes].filter(c => !Q.KIT_CODES[c] && !grouped.has(c));
ok('Every misconception code is named and in one of the eight slip groups (B4)', unnamed.length === 0 && Object.keys(Q.SLIP_GROUPS).length === 8, unnamed);
const specA8 = [...SPEC.split('## A8.')[1].split('## A9.')[0].matchAll(/`([a-z][a-z0-9-]+)`/g)].map(m => m[1]).filter(c => !/^(phys1|ai|bl|ln|sq|kc|f)-/.test(c) && !c.includes('.'));
ok('Every A8 misconception code is in the lab’s MISCONCEPTIONS', specA8.every(c => codes.has(c)), specA8.filter(c => !codes.has(c)));
const optFb = Object.entries(QQ).filter(([, q]) => q.type === 'choice').filter(([, q]) => q.options.filter(o => !o.correct).some(o => !o.feedback)).map(([id]) => id);
ok('Every wrong option of every lesson choice item has feedback', optFb.length === 0, optFb);

// ---- 3. Units (B7.3) ----
const u = (id, raw) => QK.checkQuantity(QQ[id], raw);
ok('ai-cat accepts 7.12 kPa, 0.0712 bar, 7120 Pa and 0.0726 kgf/cm²; 7.12 N is wrong-unit', ['7.12 kPa', '0.0712 bar', '7120 Pa', '0.0726 kgf/cm²'].every(x => u('ai-cat', x).correct) && u('ai-cat', '7.12 N').code === 'wrong-unit');
ok('bl-hold-p accepts 1.46 MPa, 14.6 bar, 1460 kPa and 1.46 N/mm²', ['1.46 MPa', '14.6 bar', '1460 kPa', '1.46 N/mm²'].every(x => u('bl-hold-p', x).correct));
ok('ln-pump accepts 69 bar, 6900 kPa and 1000 psi (within 1%); 69 m is wrong-unit', ['69 bar', '6900 kPa', '1000 psi'].every(x => u('ln-pump', x).correct) && u('ln-pump', '69 m').code === 'wrong-unit');
ok('bl-volume accepts 3.02 L, 3020 mL and 0.00302 m³', ['3.02 L', '3020 mL', '0.00302 m³'].every(x => u('bl-volume', x).correct));

// ---- 4. Practice spaces, every sheet, recomputed ----
const owns = {
  'p-ai-pressure': s => s.load / M.footArea(s.foot) / 1000,
  'p-bl-force': s => s.circuit[0] * (s.circuit[2] / s.circuit[1]) ** 2,
  'p-ln-pump': s => s.hydrant[1] + 1000 * g * s.hydrant[0] / 1e5,
  'p-sq-nozzle': s => (s.nozzles[0] / 60000) / (s.nozzles[1] * circle(2.5) * 1e-6)
};
ok('The practice spaces have the spec’s sizes (33, 45, 33, 24)', M.P_AI.length === 33 && M.P_BL.length === 45 && M.P_LN.length === 33 && M.P_SQ.length === 24);
const pBad = [], spaces = { air: M.P_AI, blade: M.P_BL, line: M.P_LN, squeeze: M.P_SQ };
for (const [key, P] of Object.entries(Q.PRACTICE)) {
  const seen = new Set();
  ok(`Practice “${key}” covers its whole space (count = ${spaces[key].length})`, P.count === spaces[key].length);
  for (let n = 0; n < P.count; n++) {
    const sheet = P.questions(n);
    seen.add(JSON.stringify(sheet.sheet));
    for (const id of P.ids) { checkQuestion(`${id}@${key}${n}`, sheet[id]); if (!rel(sheet[id].answer, owns[id](sheet.sheet))) pBad.push([key, n, id, sheet[id].answer, owns[id](sheet.sheet)]); }
  }
  ok(`Practice “${key}”: every sheet is a different one of the space`, seen.size === P.count);
}
ok('Every practice sheet’s answer matches this file’s formula', pBad.length === 0, pBad.slice(0, 5));
// Review F1: the key must follow from the numbers the student sees, not only from the sheet's stored inputs.
const shown = [];
const promptNums = t => [...String(t).matchAll(/\d[\d,]*(?:\.\d+)?/g)].map(m => Number(m[0].replace(/,/g, '')));
for (let n = 0; n < Q.PRACTICE.air.count; n++) { const x = Q.PRACTICE.air.questions(n)['p-ai-pressure'], [F, L, w] = promptNums(x.prompt); if (!near(x.answer, F / (2 * L * w) / 1000, 1e-9)) shown.push(['air', n, x.prompt]); }
for (let n = 0; n < Q.PRACTICE.blade.count; n++) { const x = Q.PRACTICE.blade.questions(n)['p-bl-force'], [F, a, b] = promptNums(x.prompt); if (!near(x.answer, F * (b / a) ** 2, 1e-6)) shown.push(['blade', n, x.prompt]); }
for (let n = 0; n < Q.PRACTICE.line.count; n++) { const x = Q.PRACTICE.line.questions(n)['p-ln-pump'], [h, top] = promptNums(x.prompt); if (!near(x.answer, top + 1000 * g * h / 1e5, 1e-9)) shown.push(['line', n, x.prompt]); }
for (let n = 0; n < Q.PRACTICE.squeeze.count; n++) { const x = Q.PRACTICE.squeeze.questions(n)['p-sq-nozzle'], [q, k, d] = promptNums(x.prompt); if (!near(x.answer, (q / 60000) / (k * circle(d) * 1e-6), 1e-9)) shown.push(['squeeze', n, x.prompt]); }
ok('F1: every practice key follows from the numbers printed in its own prompt (all 135 sheets)', shown.length === 0, shown.slice(0, 3));
ok('Every practice sheet is well formed (section 2’s checks)', bad.length === 0, bad.slice(0, 8));

// ---- 5. The final (A9) ----
const table = {};
for (const l of SPEC.split('**Rounds**')[1].split('\n')) { const m = /^\| `(f-[a-z-]+)` \| (.*) \|$/.exec(l); if (m) table[m[1]] = m[2].split(' | ').map(c => c.split('→').pop().trim()); }
ok('The spec’s round table lists all 12 final items', Q.FINAL_IDS.length === 12 && Q.FINAL_IDS.every(id => table[id] && table[id].length === 4), Object.keys(table));
const ownFinal = (id, X) => { const x = X[id]; switch (id) {
  case 'f-ai-density': return x[0] / x[1];
  case 'f-ai-pressure': return x[0] / x[1] / 1000;
  case 'f-ai-units': return x[0] / 6.894757;
  case 'f-bl-force': return x[0] * (x[2] / x[1]) ** 2;
  case 'f-bl-travel': return x[1] * x[0] ** 2 / (x[2] * x[3] ** 2);
  case 'f-bl-chain': return x[0] * g / (2 * (x[1] / x[2]) ** 2);
  case 'f-ln-column': return x[0] - 1000 * g * x[1] / 1e5;
  case 'f-ln-air': return nasaP(x[0]);
  case 'f-ln-buoy': return x[1] * x[0] * g;
  case 'f-sq-cont': return x[0] * x[1] / x[2];
  case 'f-sq-port': return x[1] * x[0] ** 2 / (x[2] * x[3] ** 2);
} };
const finBad = [], finOwn = [], bernRight = [];
for (let r = 1; r <= 4; r++) {
  const F = Q.finalQuestions(r), X = F.round;
  ok(`Round ${X.id}: 12 items, one per final id, three per lesson`, Q.FINAL_IDS.every(id => F[id]) && ['ai', 'bl', 'ln', 'sq'].every(l => Q.FINAL_IDS.filter(id => id.startsWith('f-' + l)).length === 3));
  for (const id of Q.FINAL_IDS) {
    checkQuestion(`${id}@${X.id}`, F[id]);
    const printed = table[id] && table[id][r - 1];
    if (F[id].type === 'choice') { const right = F[id].options.find(o => o.correct).text; bernRight.push(right); if (!right.toLowerCase().includes(printed.replace(/^the |^under the /, '').toLowerCase().split(' ').pop())) finBad.push([X.id, id, right, printed]); continue; }
    const want = ownFinal(id, X);
    if (!rel(F[id].answer, want)) finOwn.push([X.id, id, F[id].answer, want]);
    const p = firstNum(printed);
    if (!(Math.abs(F[id].answer - p) <= Math.max(win(p), Math.abs(p) * 0.006))) finBad.push([X.id, id, F[id].answer, printed]);
  }
}
ok('Every final answer in the four rounds matches this file’s formula', finOwn.length === 0, finOwn);
ok('Every final answer in the four rounds is the spec’s round table’s (to its printed figures)', finBad.length === 0, finBad);
ok('Every final item in every round is well formed', bad.length === 0, bad.slice(0, 8));
ok('f-sq-bern’s right place differs in every round', new Set(bernRight).size === 4, bernRight);
ok('The pass mark is 10 of 12, first try, and the final row in rewards.sql lists the 12 ids', Q.PASS_MARK === 10 && /firstTry: true/.test(read('float.js'))
  && (r => new RegExp("\\('float\\.final', 'float', '[^']*Unit 8 Final', array\\[").test(r) && r.includes(`, array[${Q.FINAL_IDS.map(id => `'float:${id}'`).join(',')}])`))(rootRead('supabase/rewards.sql')));
const sameKind = [];
for (let r = 1; r <= 4; r++) { const F = Q.finalQuestions(r); const qs = Q.FINAL_IDS.map(id => F[id]).filter(x => x.type !== 'choice');
  for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) if ((qs[i].unit || '') === (qs[j].unit || '') && (inWin(qs[i].answer, qs[j].answer) || inWin(qs[j].answer, qs[i].answer))) sameKind.push([r, qs[i].id, qs[j].id]); }
ok('No two same-kind answers in a round share a window', sameKind.length === 0, sameKind);

// ---- 6. Examples, skills, notes, wiring ----
ok('The worked examples’ values are A6’s: storm snow 90 kg/m³ (90.2% air), crew boots 13.4 kPa / 1.94 psi, the jack’s 2,700 N over 10 mm, the hydrant 15.6 bar, the booster 79.1 kPa, the intake float 294 N, the fill hose 7.5 m/s',
  near(WORKED.storm, 90) && sig3(WORKED.stormAir) === 90.2 && sig3(WORKED.crewP) === 13.4 && sig3(WORKED.crewPsi) === 1.94 && rel(WORKED.jackF, 2700) && rel(WORKED.jackS, 10)
    && sig3(WORKED.hydGauge) === 15.6 && sig3(WORKED.boostP) === 79.1 && rel(WORKED.float, 294) && rel(WORKED.fill, 7.5), WORKED);
const unitList = 'kg/m³|kgf/cm²|N/mm²|MPa|kPa|bar|psi|m/s|mm²|mm|kg|L|N|m';
const unitRe = new RegExp(`(−?\\d[\\d,]*(?:\\.\\d+)?)\\s?(${unitList})(?![a-zA-Z/²³·])`, 'g');
const scan = text => [...text.matchAll(unitRe)].map(m => [Number(m[1].replace(/,/g, '').replace('−', '-')), m[2]]);
const allKeys = [...Object.values(QQ).filter(q => q.type === 'quantity').map(q => [q.answer, q.unit, q.id]),
  ...[1, 2, 3, 4].flatMap(r => { const X = Q.finalQuestions(r); return Q.FINAL_IDS.filter(id => X[id].type === 'quantity').map(id => [X[id].answer, X[id].unit, id + '@' + X.round.id]); })];
// Same value in the same unit. Given on purpose: the booster example's 79.1 kPa (2,050 m) sits within f-ln-air round A's window (2,000 m, 79.6) but is a different height (spec A10 checks exact values only).
const ALLOWED = new Set(['79.1 kPa>f-ln-air@A']);
const clash = (vals, where) => vals.flatMap(([v, unit]) => allKeys.filter(([a, ua]) => ua === unit && inWin(v, a)).map(([, , id]) => [where, v, unit, id]).filter(c => !ALLOWED.has(`${c[1]} ${c[2]}>${c[3]}`)));
const wbLeaks = clash(scan(JSON.stringify(WORKBENCH)), 'workbench');
ok('No workbench card shows a lesson or final answer with its unit (beyond the one listed)', wbLeaks.length === 0, wbLeaks);
const exLeaks = clash(Object.entries(Q.EXPECT).map(([unit, t]) => [firstNum(t), unit]), 'expect');
ok('No expected-kind hint’s example (e.g. …) is a lesson or final answer', exLeaks.length === 0, exLeaks);
const main = read('float.js');
const exText = [...main.matchAll(/explain\('Worked example[\s\S]*?\)\)?,\n/g)].map(m => m[0]).join('\n');
ok('The worked examples are on the page (six explain() cards, plus the workbench examples)', (main.match(/explain\('Worked example/g) || []).length === 6);
// Skills (B4)
const kinds = Q.questionKinds();
const ALL15 = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => (t.startsWith('phys1.') ? t : 'phys1.' + t) + '.' + i));
const covered = new Set(Object.values(kinds).flat().map(Q.skillOf));
ok('The unit’s 15 skills are all tracked by questionKinds()', ALL15.length === 15 && ALL15.every(s => covered.has(s)), ALL15.filter(s => !covered.has(s)));
const act = ACTIVITIES.find(a => a.id === 'float');
ok('activities.mjs: float is a live Ski lab at phys1.pressure-and-density, maps every kind to its skills, and its four stages open the four routes',
  act && act.sport === 'ski' && act.status === 'live' && act.home === 'phys1.pressure-and-density' && Object.keys(kinds).every(k => act.tracking.questions[k] && act.tracking.questions[k].length)
    && JSON.stringify(Object.values(act.stages).map(s => s.route)) === JSON.stringify(['air', 'blade', 'line', 'squeeze']) && ALL15.every(s => act.skills.includes(s)), act && Object.values(act.stages));
ok('Question kinds: every lesson item, the four practice kinds and the 12 final ids, all lowercase (B4)',
  [...Object.keys(QQ), 'p-ai-pressure', 'p-bl-force', 'p-ln-pump', 'p-sq-nozzle', ...Q.FINAL_IDS].every(k => kinds[k]) && Object.keys(kinds).every(k => k === k.toLowerCase()));
ok('The practice kinds map to the spec’s skills (B4)', kinds['p-ai-pressure'].map(Q.skillOf).join() === 'phys1.pressure-and-density.pressure' && kinds['p-bl-force'].map(Q.skillOf).join() === 'phys1.fluids.hydraulic-advantage'
  && kinds['p-ln-pump'].map(Q.skillOf).join() === 'phys1.fluid-statics.pressure-depth' && kinds['p-sq-nozzle'].map(Q.skillOf).join() === 'phys1.fluid-flow.continuity');
// Ski wording and hooks (B9)
ok('The Ski wording of phys1.fluids.pascal and the two new Ski hooks are in place', /'phys1\.fluids\.pascal': 'Use Pascal’s principle to explain a snowcat’s hydraulic blade'/.test(rootRead('content/classes/sport-text.mjs'))
  && rootRead('content/classes/sport-hooks.mjs').includes('Water in a snowmaking line loses about a bar of pressure for every 10 metres it climbs') && rootRead('content/classes/sport-hooks.mjs').includes('Water squeezed from a wide hose into tiny snow-gun nozzles'));
// Disclaimers (B6)
const src = plain(['float.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'].map(read).join('\n'));
const B6 = [...SPEC.split('## B6.')[1].split('**Where:**')[0].matchAll(/^\d\. "(.*)"$/gm)].map(m => plain(m[1]));
ok('The seven disclaimers of B6 are in the lab word for word', B6.length === 7 && B6.every(t => src.includes(t)) && M.DISCLAIMERS.length === 7, B6.filter(t => !src.includes(t)));
// "an" before 8, 11, 18 (A9)
const allPrompts = [...Object.values(QQ), ...[1, 2, 3, 4].flatMap(r => { const F = Q.finalQuestions(r); return Q.FINAL_IDS.map(id => F[id]); }),
  ...Object.values(Q.PRACTICE).flatMap(P => Array.from({ length: P.count }, (_, n) => P.questions(n))).flatMap(s => [s.brief, ...Object.values(s).filter(x => x && x.prompt)])].map(x => (typeof x === 'string' ? x : x.prompt + ' ' + (x.solution || '')));
const aBad = allPrompts.filter(t => /\b[Aa] (8|11|18)(?![\d,.])|\b[Aa] (8\d|80\d|11\d|18\d)(?![\d,.])|\b[Aa]n (?!8|11|18)\d/.test(t));
ok('Every prompt uses “an” before 8, 11 and 18 (and 80s, 800s), and “a” before other numbers', aBad.length === 0, aBad.slice(0, 3));
// Brands
const noRefs = src.replace(/export const REFS = \[[\s\S]*?\n\];/, '').replace(/export const CAREERS = \[[\s\S]*?\n\];/, '');
const brands = /pistenbully|kässbohrer|kassbohrer|prinoth|techno ?alpin|demaclenko|snow ?logic|bombardier|leitner/i;
ok('No groomer or snow-gun maker is named in anything a student sees: the text, the source labels (their links are only links) and the page', !brands.test(noRefs) && !M.REFS.some(([t]) => brands.test(t) || /bachler/i.test(t)) && !brands.test(read('index.html')) && !/REFS\.map\(\(\[t, u\]\)[^\n]*\}, u\)/.test(read('components/sheet.js')), (noRefs.match(brands) || [])[0]);
ok('Cypress Mountain and Sipapu appear only as the sources of their figures (LINE_FACT, and ln-720’s solution as A7 writes it)', !/Cypress|Sipapu/.test(noRefs.replace(/export const LINE_FACT = [^\n]*/, '').replace(/At Sipapu, mid-mountain pumps “boost water pressure to the upper mountain” \(F11\)/, '')));
// Video spaces (B4)
const { SPACES } = await import('../learning-lab/video-spaces/spaces.js');
const vs = SPACES.filter(s => s.lab === 'float' && s.route !== 'start');   // (and, since 2026-12-18, one on the opening page)
ok('Four video spaces, one per lesson, after flt-ai-1, flt-bl-1, flt-ln-1, flt-sq-1, under fluids-and-hydraulics (B4)',
  vs.length === 4 && vs.map(s => s.after).join() === 'flt-ai-1,flt-bl-1,flt-ln-1,flt-sq-1' && vs.every(s => s.unit === 'fluids-and-hydraulics') && vs.every(s => main.includes(`'${s.after}'`)) && /videoSpaces\('float'\)/.test(read('main.js')));
// Missions (A9)
ok('Four missions with the spec’s badges, and the final is the Unit 8 Final', Q.MISSIONS.map(m => m.badge).join() === 'Density and Pressure,Pascal’s Principle and Hydraulics,Fluid Statics, Altitude, and Buoyancy,Fluid Flow and Damping' && /title: 'Unit 8 Final'/.test(main));
// The patterns from earlier reviews: one item at a time, samples wait for their items and the saved answer
ok('I1: each knowledge check and independent practice opens after the lesson’s last guided item', [['flt-ai-4', 'ai-abs'], ['flt-bl-4', 'bl-net'], ['flt-ln-4', 'ln-ice'], ['flt-sq-5', 'sq-air-snow']].every(([id, last]) => new RegExp(`kc\\(ctx, '${id}', \\[[^\\]]*\\], '${last}'\\)`).test(main))
  && ['ai-abs', 'bl-net', 'ln-ice', 'sq-air-snow'].every(last => new RegExp(`'Independent practice', '[^']+', gate\\(ctx, \\['${last}'\\], LATE`).test(main)) && /gate\(ctx, \[last\], LATE/.test(main));
const wbText = plain(JSON.stringify(WORKBENCH));
ok('I2–I4, N5: no workbench card gives the 1,000-times ratio, the “thousandth” correction, the air-squashes answer, the hose-and-nozzle answer or the stream example', !/1,000 times|thousandth|Air in the line squashes|slow water in the hose is at high pressure|between two rocks/.test(wbText) && /Venturi/.test(wbText));
ok('A8 feedback no longer gives ln-ratio’s ~1,000 or ln-buoy-pct’s 7%', !Object.values(Q.FEEDBACK).some(f => /1,000 times|about 7%/.test(f)));
ok('N6, N8, N9: the lab says “lesson”, card 1 doesn’t repeat the hook, the three Lesson 4 tools describe their drawings, and the source note matches disclaimer 6', /stageWord: 'lesson'/.test(main) && !/Pa\(HOOKS\./.test(main)
  && (read('components/labs.js').match(/Describe the drawing|description\(/g) || []).length >= 9 && !/no maker is named in this lab/.test(read('logic/model.js')));
ok('Guided questions are shown one at a time (seq), never as a plain list', !/\bQs\(ctx, \['(ai|bl|ln|sq)-/.test(main) && (main.match(/\.\.\.seq\(ctx, \[/g) || []).length >= 8);
ok('Every written box’s sample waits for the saved answer and for the items its numbers come from', /saved && done/.test(main) && Object.values(Q.WRITTEN).every(w => Array.isArray(w.needs) && w.needs.length));
const sampleBad = [];
for (const [wid, w] of Object.entries(Q.WRITTEN)) for (const x of nums(w.sample)) for (const [id, q] of Object.entries(QQ)) if ((q.type === 'quantity' || q.type === 'number') && !id.startsWith('kc-') && x > 1 && inWin(x, q.answer) && !w.needs.includes(id) && id.slice(0, 2) === wid.slice(0, 2)) sampleBad.push([wid, x, id]);
ok('Every number a sample quotes that is an answer in its own lesson belongs to an item it waits for', sampleBad.length === 0, sampleBad.slice(0, 6));
const studentText = [...Object.values(QQ).flatMap(q => [q.prompt, q.solution, ...(q.hints || []), ...(q.options || []).flatMap(o => [o.text, o.feedback])]),
  ...Object.values(Q.WRITTEN).flatMap(w => [w.prompt, w.sample]), JSON.stringify(WORKBENCH), ...allPrompts].filter(Boolean).join('\n');
ok('No spec reference codes (A1–A13) in anything a student reads', !/\(A\d+\)|, A\d+\)|\bA\d+\)/.test(studentText), (studentText.match(/.{30}\(?A\d+\).{0,10}/) || [])[0]);
ok('Lesson times 35 minutes each', Q.MISSIONS.map(m => m.minutes).join() === '35,35,35,35');
ok('The kit names no lab: Float’s names are in check-site’s kit-coupling list', /learning-lab\\\/float\|float\\\.js\|snow lab notebook\|snow lab analyst\|tavi okafor\|juno arkell/.test(rootRead('scripts/check-site.mjs')));

console.log(`\nFluids, Pressure, and Hydraulics (float): ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
