#!/usr/bin/env node
// Tests for Spin Theory (learning-lab/spin-theory/, Mathlete Ski, Physics
// Unit 7: Rotation, Torque, and Mechanical Advantage), against the approved
// spec (lesson-specifications/approved/physics/
// ski-physics-u7-rotation-torque-and-mechanical-advantage.md):
//   1. the model's A10 values, recomputed here with this file's own formulas
//      (not the lab's or the kit's), and the kit's new rotation.js functions;
//   2. every lesson item against the spec's A7 table (prompt, answer at three
//      figures, trap codes), and well formed: it accepts its own answer typed
//      with its unit, at three figures and in another unit of its kind; a bare
//      number isn't counted; every trap gets its own code outside the window;
//      every code is named and grouped (B7.2);
//   3. the unit checks of B7.3;
//   4. every sheet of every practice space and the Drive Sheet, recomputed;
//   5. the four final rounds against A10.2's table and this file's formulas (A9, B7.10);
//   6. the spins drawn upright (B3, B7.7); no bench, workbench or hint
//      example giving an answer (B7.8); the skills (B4, B7.5); the
//      disclaimers (B6, B7.9); no brand names (B7.12); "an" before 8, 11, 18.
//   node scripts/test-spin-theory.mjs   (add -v to list every check)

const base = new URL('../learning-lab/spin-theory/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const R = await kit('rotation.js');
const { checkNumber, checkChoice } = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH, WORKED } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 900) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const read = p => readFileSync(new URL(p, base), 'utf8');
const rootRead = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const g = 9.8, PI = Math.PI, RAD = PI / 180, sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD);
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
// every number in a text (thousands commas allowed)
const nums = text => [...String(text).matchAll(/\d[\d,]*(?:\.\d+)?/g)].map(m => Number(m[0].replace(/,(?=\d{3})/g, ''))).filter(x => isFinite(x));
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(Number(x).toPrecision(3));
const plain = t => String(t).replace(/[‘’]/g, "'");
const SPEC = rootRead('lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage.md');

// ---- 1. The model (A5, A10), with this file's own formulas ----
const own = {
  omegaBW: 5.0 / 2.5, rpmBW: 5.0 / 2.5 * 60 / (2 * PI), pull: 300e3 / 5.0, tauBW: 300e3 / 5.0 * 2.5,
  motorRpm: 5.0 / 2.5 * 60 / (2 * PI) * 75, motorT: 300e3 / 5.0 * 2.5 / (75 * 0.95), motorP: 300e3 / 0.95,
  skiAxis: 2.0 * 1.7 * 1.7 / 12 + 2.0 * 0.15 * 0.15, iWide: 2.8 + 2 * (2.0 * 1.7 ** 2 / 12 + 2.0 * 0.15 ** 2), iIn: 1.2 + 2 * (2.0 * 1.7 ** 2 / 12 + 2.0 * 0.15 ** 2),
  front: 75 * g * 0.70 / 1.50, tail: 75 * g * 0.80 / 1.50, poFlat: 0.80 / 0.94, po20: 0.80 / 0.94 * cos(20) - sin(20), po30: 0.80 / 0.94 * cos(30) - sin(30),
  rateRev: 3 / 2.0, rateRad: 6 * PI / 2.0, rateRpm: 90, alpha: 2.0 / 10, ropeA: 2.0 / 10 * 2.5, ma: 1.20 / 0.15, frame: 300e3,
  iTuck: 12 * 0.46, flipTuck: 0.75 / 0.46
};
own.fIn = own.iWide * 1.0 / own.iIn; own.keWide = 0.5 * own.iWide * (2 * PI) ** 2; own.keIn = 0.5 * own.iIn * (2 * PI * own.fIn) ** 2;
const pairs = [['OMEGA_BW', own.omegaBW], ['RPM_BW', own.rpmBW], ['PULL', own.pull], ['TAU_BW', own.tauBW], ['MOTOR_RPM', own.motorRpm], ['MOTOR_T', own.motorT], ['MOTOR_P', own.motorP],
  ['SKI_AXIS', own.skiAxis], ['I_WIDE', own.iWide], ['I_IN', own.iIn], ['F_IN', own.fIn], ['KE_WIDE', own.keWide], ['KE_IN', own.keIn], ['FRONT', own.front], ['TAIL', own.tail],
  ['PO_FLAT', own.poFlat], ['PO_20', own.po20], ['PO_30', own.po30], ['RATE_REV', own.rateRev], ['RATE_RAD', own.rateRad], ['RATE_RPM', own.rateRpm], ['ALPHA', own.alpha], ['ROPE_A', own.ropeA],
  ['MA_BAR', own.ma], ['FRAME', own.frame], ['I_TUCK', own.iTuck], ['FLIP_TUCK', own.flipTuck]];
const modelBad = pairs.filter(([k, v]) => !near(M[k], v, 1e-9 * Math.max(1, Math.abs(v))));
ok('The model’s values (A5, A10) match this file’s own formulas', modelBad.length === 0, modelBad.map(([k, v]) => [k, M[k], v]));
ok('The brief’s and A10’s headline numbers: 2.00 rad/s, 19.1 rpm, 60 kN, 150 kN·m, 1432 rpm, 2105 N·m, 316 kW, 0.527 and 3.85/2.25 kg·m², 1.71 rev/s, 343 N, 0.851 g',
  sig3(M.OMEGA_BW) === 2 && sig3(M.RPM_BW) === 19.1 && M.PULL === 60e3 && M.TAU_BW === 150e3 && Math.round(M.MOTOR_RPM) === 1432 && Math.round(M.MOTOR_T) === 2105 && sig3(M.MOTOR_P / 1000) === 316
    && sig3(M.SKI_AXIS) === 0.527 && sig3(M.I_WIDE) === 3.85 && sig3(M.I_IN) === 2.25 && sig3(M.F_IN) === 1.71 && sig3(M.FRONT) === 343 && sig3(M.PO_FLAT) === 0.851);
ok('Physics holds in the model: loads add to the weight; P = τω at the bullwheel is 300 kW; L is conserved in the pull-in; pulling in adds energy; the same L without skis spins faster; steeper → smaller tip-forward limit',
  near(M.FRONT + M.TAIL, 75 * g, 1e-9) && near(M.TAU_BW * M.OMEGA_BW, 300e3, 1e-6) && near(M.I_WIDE * 2 * PI, M.I_IN * 2 * PI * M.F_IN, 1e-9) && M.KE_IN > M.KE_WIDE && M.F_NOSKI > M.F_IN && M.PO_30 < M.PO_20 && M.PO_20 < M.PO_FLAT);
// The kit's new functions (B2), against this file's formulas
ok('rotation.js: degToRev, degToRad, spinRate, pitchOverLimitDeg, rodInertia, parallelAxis, pulleyTorque, pulleyPull, gearboxIn match this file’s formulas',
  near(R.degToRev(1080), 3) && near(R.degToRad(180), PI) && near(R.spinRate(1080, 2), 3 * PI) && near(R.pitchOverLimitDeg(0.8, 0.94, 20), own.po20) && near(R.rodInertia(2, 1.7), 2 * 1.7 ** 2 / 12)
    && near(R.parallelAxis(1, 2, 0.15), 1 + 2 * 0.0225) && near(R.pulleyTorque(180e3, 120e3, 2.5), 150e3, 1e-6) && near(R.pulleyPull(300e3, 5), 60e3, 1e-6) && near(R.gearboxIn(150e3, 75, 0.95), own.motorT, 1e-9));

// ---- 2. Every lesson item against the spec's A7 table, and well formed ----
const rows = {};
for (const l of SPEC.split('\n')) {
  const m = /^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (\w+) \| (\w+) \| (.*?) \| (.*?) \| (.*?) \| (.*?) \| (.*) \|$/.exec(l);
  if (m && !rows[m[1]]) rows[m[1]] = { skill: m[2], level: m[3], type: m[4], prompt: m[5], answer: m[6], traps: m[9] };
}
// Spec addendum 1 (2026-12-17) replaces the prompts of six A7 rows (review F11, N6).
const ADD1 = rootRead('lesson-specifications/approved/physics/ski-physics-u7-rotation-torque-and-mechanical-advantage-addendum-1.md');
for (const l of ADD1.split('\n')) { const m = /^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (\w+) \| (\w+) \| (.*?) \| (.*?) \| as A7 \| as A7 \| as A7 \|$/.exec(l); if (m && rows[m[1]]) rows[m[1]].prompt = m[5]; }
// Plain curriculum names (owner, 2026-12-18): a prompt that named another lab by its old name now names it by its unit.
const RENAMED = [['(Soft Landings’ model)', '(the Unit 5 lab’s model)']];
for (const r of Object.values(rows)) for (const [a, b] of RENAMED) r.prompt = r.prompt.split(a).join(b);
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);
const grouped = new Set(Object.values(Q.SLIP_GROUPS).flatMap(gp => gp.codes));
const A7_IDS = Object.keys(rows).filter(id => !/^f-/.test(id) && !Q.WRITTEN[id]);
ok(`The lab has exactly the spec’s ${A7_IDS.length} A7 items (84) and its five written answers`, A7_IDS.length === 84 && A7_IDS.every(id => QQ[id]) && Object.keys(QQ).length === 84 && Object.keys(Q.WRITTEN).every(id => rows[id]) && Object.keys(Q.WRITTEN).length === 5,
  A7_IDS.filter(id => !QQ[id]).concat(Object.keys(QQ).filter(id => !rows[id])));
const promptBad = A7_IDS.filter(id => QQ[id] && plain(QQ[id].prompt) !== plain(rows[id].prompt));
ok('Every lesson item’s prompt is the spec’s A7 prompt, word for word', promptBad.length === 0, promptBad);
const writtenBad = Object.keys(Q.WRITTEN).filter(id => !plain(Q.WRITTEN[id].prompt).startsWith(plain(rows[id].prompt)));
ok('Every written prompt is the spec’s A7 prompt', writtenBad.length === 0, writtenBad);
const LVL = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const metaBad = A7_IDS.filter(id => QQ[id] && (QQ[id].ideas[0] !== rows[id].skill || QQ[id].level !== LVL[rows[id].level] || (rows[id].type === 'choice') !== (QQ[id].type === 'choice')));
ok('Every lesson item has the spec’s skill, level and type', metaBad.length === 0, metaBad.map(id => [id, QQ[id].ideas, QQ[id].level, QQ[id].type, rows[id]]));
// The answer at three figures (the spec's printed answer: the first number in its Answer column)
const firstNum = s => { const m = /−?\d[\d,]*(?:\.\d+)?/.exec(s.replace(/\*\*/g, '')); return m ? Number(m[0].replace(/,/g, '').replace('−', '-')) : NaN; };
const ansBad = [];
for (const id of A7_IDS) {
  const x = QQ[id], r = rows[id]; if (!x) continue;
  if (x.type === 'choice') { const right = x.options.find(o => o.correct); if (plain(right.text) !== plain(r.answer)) ansBad.push([id, right.text, r.answer]); continue; }
  const want = firstNum(r.answer), unit = x.unit ? QK.unitOf(x.unit) : null;
  const got = x.answer;
  // The spec prints kN·m and kN answers in their own unit; the lab's answer is in that unit too.
  if (!(Math.abs(got - want) <= Math.max(win(want), Math.abs(want) * 0.006))) ansBad.push([id, got, r.answer, unit && unit.unit]);
}
ok('Every lesson item’s computed answer is the spec’s A7 answer (to its printed figures)', ansBad.length === 0, ansBad);
const specCodes = s => [...s.matchAll(/→ `([a-zA-Z0-9-]+)`/g)].map(m => m[1]);
const trapBad = A7_IDS.filter(id => QQ[id] && QQ[id].type !== 'choice').filter(id => specCodes(rows[id].traps).sort().join() !== QQ[id].traps.map(t => t.code).sort().join());
ok('Every lesson item keeps every trap the spec lists, with its code (none dropped inside the window)', trapBad.length === 0, trapBad.map(id => [id, specCodes(rows[id].traps), QQ[id].traps.map(t => t.code)]));
const chBad = A7_IDS.filter(id => QQ[id] && QQ[id].type === 'choice').filter(id => { const c = specCodes(rows[id].traps); return !QQ[id].options.filter(o => !o.correct).every(o => c.includes(o.code)); });
ok('Every choice item’s wrong options carry the spec’s code', chBad.length === 0, chBad);

const bad = [];
const alt = { 'rev/s': ['rpm', 60], rpm: ['rev/s', 1 / 60], 'N·m': ['kN·m', 1e-3], 'kN·m': ['N·m', 1e3], N: ['kN', 1e-3], kN: ['N', 1e3], kW: ['W', 1e3], J: ['kJ', 1e-3], m: ['cm', 100], s: ['ms', 1000], 'm/s': ['km/h', 3.6] };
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
  if (QK.checkQuantity(spec, f.answer + ' ' + (f.unit === 'kg' ? 's' : 'kg')).code !== 'wrong-unit') bad.push([where, 'wrong unit not caught']);
  if (!near(f.tolerance, win(f.answer), 1e-12)) bad.push([where, 'window not ±1% (at least 0.01)', f.tolerance]);
  if (/N·m$/.test(f.unit) && f.kind !== 'torque') bad.push([where, 'torque not marked as a torque']);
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
  if (!near(q.tolerance, win(q.answer), 1e-12)) bad.push([where, 'window', q.tolerance]);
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
  if (!Array.isArray(q.hints) || q.hints.length !== 3) bad.push([where, 'three hints', (q.hints || []).length]);
  if (!q.solution) bad.push([where, 'no solution']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok('Every lesson item is well formed: accepts its own answer (typed, shown, three figures, another unit of its kind), a bare number isn’t counted, the wrong kind of unit is caught, every trap gets its own code outside the window', bad.length === 0, bad.slice(0, 8));
const unnamed = [...codes].filter(c => !Q.KIT_CODES[c] && !grouped.has(c));
ok('Every misconception code is named and in a slip group (B4)', unnamed.length === 0, unnamed);

// ---- 3. Units (B7.3) ----
const u = (id, raw) => QK.checkQuantity(QQ[id], raw);
ok('ld-bw-torque accepts 150 kN·m, 150 kN m, 150 kNm and 150000 N·m; 150 kJ is wrong-unit', ['150 kN·m', '150 kN m', '150 kNm', '150000 N·m'].every(x => u('ld-bw-torque', x).correct) && u('ld-bw-torque', '150 kJ').code === 'wrong-unit');
ok('sc-rpm accepts 90 rpm and 1.5 rev/s; 9.42 rad/s is wrong-unit', u('sc-rpm', '90 rpm').correct && u('sc-rpm', '1.5 rev/s').correct && u('sc-rpm', '9.42 rad/s').code === 'wrong-unit');
ok('ld-power-check accepts 300 kW and 300000 W', u('ld-power-check', '300 kW').correct && u('ld-power-check', '300000 W').correct);

// ---- 4. Practice spaces and the Drive Sheet, every sheet, recomputed ----
const owns = {
  'p-sc-rate': ([d, t]) => d * RAD / t,
  'p-pp-torque': ([F, r, th]) => r * F * sin(th),
  'p-ld-motor': ([n, v]) => v / 2.5 * 60 / (2 * PI) * n,
  'p-bl-front': ([m, b, L]) => m * g * b / L,
  'p-in-pull': ([I0, I1, f]) => I0 * f / I1
};
const spaces = { spin: M.P_SC, torque: M.P_PP, drive: M.P_LD, balance: M.P_BL, inertia: M.P_IN };
ok('The practice spaces have the spec’s sizes (56, 64, 20, 48, 75) and every balance sheet keeps the center of mass off the middle', M.P_SC.length === 56 && M.P_PP.length === 64 && M.P_LD.length === 20 && M.P_BL.length === 48 && M.P_IN.length === 75 && M.P_BL.every(([, b, L]) => Math.abs(2 * b - L) > 1e-9));
const pBad = [], seen = {};
for (const [key, P] of Object.entries(Q.PRACTICE)) {
  seen[key] = new Set();
  ok(`Practice “${key}” covers its whole space (count = ${spaces[key].length})`, P.count === spaces[key].length);
  for (let n = 0; n < P.count; n++) {
    const sheet = P.questions(n);
    for (const id of P.ids) {
      checkQuestion(`${id}@${key}${n}`, sheet[id]);
      const inputs = Object.values(sheet.sheet)[0];
      seen[key].add(JSON.stringify(inputs));
      if (!near(sheet[id].answer, owns[id](inputs), 1e-9 * Math.max(1, Math.abs(sheet[id].answer)))) pBad.push([key, n, id, sheet[id].answer, owns[id](inputs)]);
    }
  }
  ok(`Practice “${key}”: every sheet is a different one of the space`, seen[key].size === P.count);
}
ok('Every practice sheet’s answer matches this file’s formula', pBad.length === 0, pBad.slice(0, 5));
ok('Every practice sheet is well formed (section 2’s checks)', bad.length === 0, bad.slice(0, 8));
// The Drive Sheet
const dBad = [];
const sheets = [M.DRIVE_FIRST, ...M.DRIVE_SPACE];
ok('The Drive Sheet space: 24 sheets, none the Park Chair’s own 5.0 m/s at 300 kW, and the first is 4.5 m/s at 250 kW', M.DRIVE_SPACE.length === 24 && !M.DRIVE_SPACE.some(s => s.v === 5 && s.P === 300e3) && M.DRIVE_FIRST.v === 4.5 && M.DRIVE_FIRST.P === 250e3);
for (const { v, P } of sheets) for (const n of M.DRIVES) {
  const cells = Q.driveCells(v, P, n), eff = n === 1 ? 1 : 0.95, rpm = v / 2.5 * 60 / (2 * PI) * n, tq = P / v * 2.5 / (n * eff);
  for (const id of Q.DRIVE_CELLS) {
    checkQuestion(`${id}@${v}:${P}:${n}`, { ...cells[id], id });
    // Hints 1 and 2 never state the cell's answer (review F6)
    if (cells[id].hints.slice(0, 2).some(h => nums(h).some(x => inWin(x, cells[id].answer)))) bad.push([`${id}@${v}:${P}:${n}`, 'hint gives the answer']);
  }
  if (!near(cells['drive-rpm'].answer, rpm, 1e-9 * rpm) || !near(cells['drive-torque'].answer, tq, 1e-9 * tq)) dBad.push([v, P, n]);
}
ok('Every Drive Sheet cell (25 sheets × 5 drives × 2) matches this file’s formula, gearless with no gearbox loss', dBad.length === 0, dBad);
ok('Every Drive Sheet cell is well formed', bad.length === 0, bad.slice(0, 8));
ok('On every Drive Sheet a bigger ratio means a faster, lower-torque motor (the trade-off, gear-choice)', sheets.every(({ v, P }) => { const r = M.driveSheet(v, P).filter(x => x.n > 1); return r.every((x, i) => i === 0 || (x.rpm > r[i - 1].rpm && x.torque < r[i - 1].torque)); }));

// ---- 5. The final (A9, A10.2) ----
const a102 = {};
for (const l of SPEC.split('\n')) { const m = /^\| `(f-[a-z-]+)` \| (.*) \|$/.exec(l); if (m && m[2].includes('→') && !/\| \d \|/.test(l)) a102[m[1]] = m[2].split(' | ').map(c => c.split('→').pop().trim()); }
ok('The spec’s A10.2 round table lists all 15 final items', Q.FINAL_IDS.every(id => a102[id] && a102[id].length === 4), Object.keys(a102));
const finBad = [], finOwn = [];
const ownFinal = (id, X) => { const x = X[id]; switch (id) {
  case 'f-sc-rate': return x[0] * RAD / x[1];
  case 'f-sc-omega': return x[1] / (x[0] / 2);
  case 'f-sc-alpha': return x[0] / x[1];
  case 'f-pp-torque': return x[0] * x[1];
  case 'f-pp-angle': return x[0] * x[1] * sin(x[2]);
  case 'f-pp-ma': return x[2] * x[0] / x[1];
  case 'f-ld-rpm': return x[0] / 2.5 * 60 / (2 * PI) * x[1];
  case 'f-ld-torque': return x[0] / x[1] * x[2];
  case 'f-ld-choice': return [50, 60, 75, 90].find(n => x[1] * n * 0.95 >= x[0] * 1000);
  case 'f-bl-front': return x[0] * g * x[1] / x[2];
  case 'f-bl-drive': return (x[0] - x[1]) * x[2];
  case 'f-bl-po': return x[0] / x[1] * cos(x[2]) - sin(x[2]);
  case 'f-in-par': return x[0] * x[1] ** 2 / 12 + x[0] * x[2] ** 2;
  case 'f-in-ke': return 0.5 * x[0] * (2 * PI * x[1]) ** 2;
  case 'f-in-pull': return x[1] * x[0] / x[2];
} };
const choices = [];
for (let r = 1; r <= 4; r++) {
  const F = Q.finalQuestions(r), X = F.round;
  ok(`Round ${X.id}: 15 items, one per final id, 15 distinct skills`, Q.FINAL_IDS.every(id => F[id]) && new Set(Q.FINAL_IDS.map(id => Q.FINAL_SKILLS[id][0])).size === 15);
  for (const id of Q.FINAL_IDS) {
    checkQuestion(`${id}@${X.id}`, F[id]);
    const want = ownFinal(id, X), printed = a102[id] && a102[id][r - 1];
    if (F[id].type === 'choice') {
      const right = F[id].options.find(o => o.correct).text;
      choices.push(want);
      if (right !== `${want} : 1` || !printed.startsWith(`${want} : 1`)) finBad.push([X.id, id, right, want, printed]);
      if (F[id].options.map(o => o.text).join() !== '50 : 1,60 : 1,75 : 1,90 : 1') finBad.push([X.id, id, 'options not in order']);
    } else {
      if (!near(F[id].answer, want, 1e-9 * Math.max(1, Math.abs(want)))) finOwn.push([X.id, id, F[id].answer, want]);
      const p = firstNum(printed);
      if (!(Math.abs(F[id].answer - p) <= Math.max(win(p), Math.abs(p) * 0.006))) finBad.push([X.id, id, F[id].answer, printed]);
    }
  }
}
ok('Every final answer in the four rounds matches this file’s formula', finOwn.length === 0, finOwn);
ok('Every final answer in the four rounds is A10.2’s (to its printed figures)', finBad.length === 0, finBad);
ok('Every final item in every round is well formed', bad.length === 0, bad.slice(0, 8));
ok('f-ld-choice’s answer differs in every round (60, 75, 90, 50)', new Set(choices).size === 4 && choices.join() === '60,75,90,50', choices);
ok('The pass mark is 12 of 15 and the final row in rewards.sql lists the 15 ids', Q.PASS_MARK === 12 && Q.FINAL_IDS.length === 15
  && (r => new RegExp("\\('spin-theory\\.final', 'spin-theory', '[^']*Unit 7 Final', array\\[").test(r) && r.includes(`, array[${Q.FINAL_IDS.map(id => `'spin-theory:${id}'`).join(',')}])`))(rootRead('supabase/rewards.sql')));
const sameKind = [];
for (let r = 1; r <= 4; r++) { const F = Q.finalQuestions(r); const qs = Q.FINAL_IDS.map(id => F[id]).filter(x => x.type !== 'choice');
  for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) if ((qs[i].unit || '') === (qs[j].unit || '') && (inWin(qs[i].answer, qs[j].answer) || inWin(qs[j].answer, qs[i].answer))) sameKind.push([r, qs[i].id, qs[j].id]); }
ok('No two same-kind answers in a round share a window (A9)', sameKind.length === 0, sameKind);

// ---- 6. Drawings, benches, examples, skills, notes ----
const flips = [];
for (const p of M.SPIN_PRESETS) for (const phi of M.strobe(p.deg, p.t)) { const f = M.sideView(phi); if (!(f.head.y > f.feet.y + 1) || f.head.x !== f.feet.x) flips.push([p.label, phi]); }
ok('Every 360-family spin is drawn upright: the head stays above the feet in every frame of every spin preset (B3, B7.7)', flips.length === 0 && M.SPIN_PRESETS.length >= 4, flips.slice(0, 3));
ok('The flip card is labelled “side-to-side axis”, and the spin drawings name the vertical axis', /side-to-side axis/.test(read('components/labs.js')) && /vertical axis/.test(read('components/labs.js')));
// The worked examples are A6's (and differ from the guided keys)
ok('The worked examples’ values are A6’s: 1.25 rev/s, 7.85 rad/s, 75 rpm, 1.82 rad/s, 132 N·m and 93.3 N·m, MA 4, 1389 rpm, 50 kN, 110 kN·m, 1447 N·m, 110 kN·m drive, 252 N, 0.594 and 0.682 kg·m², 22.6 kg·m²/s, 1.8 rev/s',
  sig3(WORKED.rev) === 1.25 && sig3(WORKED.rad) === 7.85 && sig3(WORKED.rpm) === 75 && sig3(WORKED.bw) === 1.82 && sig3(WORKED.t90) === 132 && sig3(WORKED.t45) === 93.3 && WORKED.ma === 4
    && Math.round(WORKED.motor) === 1389 && WORKED.pull === 50e3 && near(WORKED.tau, 110e3, 1e-6) && Math.round(WORKED.mt) === 1447 && near(WORKED.drive, 110) && sig3(WORKED.front) === 252
    && sig3(WORKED.rod) === 0.594 && sig3(WORKED.par) === 0.682 && sig3(WORKED.L) === 22.6 && near(WORKED.f, 1.8, 1e-12), WORKED);
// No answer shows in a worked example, a workbench card, or an expected-kind hint (same value, same unit)
const allKeys = [...Object.values(QQ).filter(q => q.type === 'quantity').map(q => [q.answer, q.unit, q.id]),
  ...[1, 2, 3, 4].flatMap(r => { const X = Q.finalQuestions(r); return Q.FINAL_IDS.filter(id => X[id].type === 'quantity').map(id => [X[id].answer, X[id].unit, id + '@' + X.round.id]); })];
const unitRe = /(−?\d[\d,]*(?:\.\d+)?)\s?(kg·m²\/s|kg·m²|rad\/s²|rad\/s|rev\/s|rpm|kN·m|N·m|kN|kW|N|J)(?![a-zA-Z/²·])/g;
const scan = text => [...text.matchAll(unitRe)].map(m => [Number(m[1].replace(/,/g, '').replace('−', '-')), m[2]]);
const clash = (vals, where) => vals.flatMap(([v, unit]) => allKeys.filter(([a, ua]) => ua === unit && inWin(v, a)).map(([a, , id]) => [where, v, unit, id]));
const wbText = JSON.stringify(WORKBENCH);
const wbLeaks = clash(scan(wbText), 'workbench');
ok('No workbench card (example, place, steps) shows a lesson or final answer with its unit', wbLeaks.length === 0, wbLeaks);
const exLeaks = clash(Object.entries(Q.EXPECT).map(([unit, t]) => [firstNum(t), unit]), 'expect');
ok('No expected-kind hint’s example (e.g. …) is a lesson or final answer', exLeaks.length === 0, exLeaks);
// Hints and solutions belong to their own item: a hint may not show a different item's answer before that item
const order = Object.keys(QQ), hintLeaks = [];
// Given on purpose (A7): the 150 N pole push returns as the pry bar's least push (a different quantity), and ld-power-check gives back the 300 kW demand as its check.
const GIVEN = new Set(['pp-90>pp-ma-in', 'pp-30>pp-ma-in', 'pp-force>pp-ma-in', 'ld-pull>ld-power-check']);
order.forEach((id, i) => { const later = order.slice(i + 1).map(k => QQ[k]).filter(q => q.type === 'quantity'); for (const [v, unit] of scan((QQ[id].hints || []).join(' ') + ' ' + QQ[id].prompt)) for (const L of later) if (L.unit === unit && inWin(v, L.answer) && !L.prompt.includes(String(v)) && !GIVEN.has(id + '>' + L.id)) hintLeaks.push([id, v, unit, L.id]); });
ok('No lesson item’s prompt or hint gives a later item’s answer with its unit (unless that item states it as given), beyond the two listed by design', hintLeaks.length === 0, hintLeaks.slice(0, 6));
// The benches' readouts never name a quantity a question asks for (B3, B7.8)
const labs = read('components/labs.js');
ok('The bench readouts are words and drawings: the drive bench’s and spin bench’s bars are unnumbered, and the balance bench shows “steady” / “tips here” words, not loads',
  /function bars\b[\s\S]*?(unnumbered|no numbers)/i.test(labs) && /tips here/.test(labs) && /steady/.test(labs));

// Skills (B4, B7.5)
const kinds = Q.questionKinds();
const ALL19 = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
const covered = new Set(Object.values(kinds).flat().map(Q.skillOf));
ok('The unit’s 19 skills are all tracked by questionKinds()', ALL19.length === 19 && ALL19.every(s => covered.has(s)), ALL19.filter(s => !covered.has(s)));
const act = ACTIVITIES.find(a => a.id === 'spin-theory');
ok('activities.mjs: spin-theory is a live Ski lab at phys1.rotational-dynamics, maps every kind to its skills, and its five stages open the five routes',
  act && act.sport === 'ski' && act.status === 'live' && act.home === 'phys1.rotational-dynamics' && Object.keys(kinds).every(k => act.tracking.questions[k] && act.tracking.questions[k].length)
    && JSON.stringify(Object.values(act.stages).map(s => s.route)) === JSON.stringify(['spin', 'torque', 'drive', 'balance', 'inertia']) && ALL19.every(s => act.skills.includes(s)));
ok('Question kinds: every lesson item, the Drive Sheet’s two cells, the five practice kinds and the 15 final ids, all lowercase (B4)',
  [...Object.keys(QQ), ...Q.DRIVE_CELLS, 'p-sc-rate', 'p-pp-torque', 'p-ld-motor', 'p-bl-front', 'p-in-pull', ...Q.FINAL_IDS].every(k => kinds[k]) && Object.keys(kinds).every(k => k === k.toLowerCase())
    && kinds['drive-rpm'].join() === 'drivetrain,gear-choice' && kinds['drive-torque'].join() === 'wheel-torque,gear-choice', Object.keys(kinds).length);
// Ski wording (B9)
const st = rootRead('content/classes/sport-text.mjs');
ok('The four Ski skill texts of B9 are in sport-text.mjs', ["'phys1.static-equilibrium.weight-distribution'", "'phys1.static-equilibrium.pitch-over'", "'phys1.rotational-inertia.moment-of-inertia'", "'phys1.rotational-inertia.rotational-energy'"].every(k => st.includes(k)));
// Disclaimers (B6)
const src = plain(['spin-theory.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/drive.js', 'components/sheet.js'].map(read).join('\n'));
const B6 = [...SPEC.split('## B6.')[1].split('**Where:**')[0].matchAll(/^\d\. "(.*)"$/gm)].map(m => plain(m[1]));
ok('The eight disclaimers of B6 are in the lab word for word', B6.length === 8 && B6.every(t => src.includes(t)) && near(M.DISCLAIMERS.length, 8), B6.filter(t => !src.includes(t)));
// "an" before 8, 11 and 18 (B7.10)
const allPrompts = [...Object.values(QQ), ...[1, 2, 3, 4].flatMap(r => { const F = Q.finalQuestions(r); return Q.FINAL_IDS.map(id => F[id]); }),
  ...Object.values(Q.PRACTICE).flatMap(P => Array.from({ length: P.count }, (_, n) => P.questions(n))).flatMap(s => [s.brief, ...Object.values(s).filter(x => x && x.prompt)])].map(x => (typeof x === 'string' ? x : x.prompt + ' ' + (x.solution || '')));
const aBad = allPrompts.filter(t => /\b[Aa] (8|11|18)(?!\d)|\b[Aa] 18\d\d(?!\d)|\b[Aa]n (?!8|11|18)\d/.test(t));
ok('Every prompt uses “an” before 8, 11, 18 and 18xx, and “a” before other numbers', aBad.length === 0, aBad.slice(0, 3));
// Brands (B7.12)
const noRefs = src.replace(/export const REFS = \[[\s\S]*?\n\];/, '').replace(/export const CAREERS = \[[\s\S]*?\n\];/, '');
const brands = /leitner|poma\b|bartholet|doppelmayr|plose|lutsen|garaventa|\bFIS\b|red bull|olympic|x games/i;
ok('No maker, resort, athlete or brand name appears in the lab outside the source list (B7.12)', !brands.test(noRefs) && !brands.test(read('index.html')), (noRefs.match(brands) || [])[0]);
// Video spaces (B10)
const { SPACES } = await import('../learning-lab/video-spaces/spaces.js');
const vs = SPACES.filter(s => s.lab === 'spin-theory' && s.route !== 'start');   // (and, since 2026-12-18, one on the opening page)
ok('Five video spaces, one per lesson, after spt-sc-1, spt-pp-1, spt-ld-1, spt-bl-1, spt-in-1, under rotation-and-torque (B10)',
  vs.length === 5 && vs.map(s => s.id).join() === 'spin-theory.spin.1,spin-theory.torque.1,spin-theory.drive.1,spin-theory.balance.1,spin-theory.inertia.1' && vs.map(s => s.after).join() === 'spt-sc-1,spt-pp-1,spt-ld-1,spt-bl-1,spt-in-1' && vs.every(s => s.unit === 'rotation-and-torque')
    && vs.every(s => read('spin-theory.js').includes(`'${s.after}'`)));
// Missions (A9)
ok('Five missions with the spec’s badges, and the drive mission needs a finished Drive Sheet', Q.MISSIONS.map(m => m.badge).join() === 'Rotational Motion,Torque and Levers,Gearboxes and Lift Drives,Static Equilibrium,Rotational Inertia and Angular Momentum'
  && /requires/.test(read('spin-theory.js')) && /driveDone/.test(read('spin-theory.js')));

// ---- Review fixes (review 2026-12-17; spec addendum 1) ----
const D = await import(new URL('components/drive.js', base));
// Same numbers, different quantities: 90 rpm vs pp-30's 90 N·m and ld-ratio's 90; 150 kN·m vs pp-ma-in's 150 N; ld-write's 19.1 rpm is Lesson 1's, already answered.
// 150 rad/s (ld-motor-omega) vs 150 kN·m; 300 kW is the given demand (ld-power-check gives it back); bl-write's 180 kN rope pull vs pp-90's 180 N·m.
const GIVEN_SAMPLE = new Set(['sc-write>pp-30', 'sc-write>ld-ratio', 'ld-write>pp-ma-in', 'ld-write>sc-bull-rpm', 'ld-write>ld-motor-omega', 'ld-write>ld-power-check', 'bl-write>pp-90']);
const main = read('spin-theory.js'), drv = read('components/drive.js'), benches = read('components/labs.js');
ok('F1: the Lesson 3 “Losses” activity waits for ld-power-check, and Lesson 5’s claims activity waits for in-ke-in',
  /'spt-ld-3'[^\n]*gate\(ctx, \['ld-power-check'\]/.test(main) && /'spt-in-3'[^\n]*gate\(ctx, \['in-ke-in'\]/.test(main));
ok('F2: guided questions are shown one at a time (seq), never as a plain list', !/\bQs\(ctx, \['(sc|pp|ld|bl|in)-/.test(main) && (main.match(/\.\.\.seq\(ctx, \[/g) || []).length >= 9);
const needs = Object.fromEntries([...main.matchAll(/write\(ctx, '([a-z-]+)', \[([^\]]*)\]\)/g)].map(m => [m[1], [...m[2].matchAll(/'([a-z0-9-]+)'/g)].map(x => x[1])]));
const sampleBad = [];
for (const [wid, w] of Object.entries(Q.WRITTEN)) {
  if (!needs[wid]) { sampleBad.push([wid, 'no needs list']); continue; }
  // every number in the sample that is a lesson item's answer belongs to an item the sample waits for (or an item seq puts before the box)
  for (const x of nums(w.sample)) for (const [id, q] of Object.entries(QQ)) if ((q.type === 'quantity' || q.type === 'number') && !id.startsWith('kc-') && inWin(x, q.answer) && x !== 0 && !needs[wid].includes(id) && !GIVEN_SAMPLE.has(wid + '>' + id)) sampleBad.push([wid, x, id]);
}
ok('F3: every written box’s sample waits for the items whose answers it quotes', sampleBad.length === 0, sampleBad.slice(0, 6));
ok('F4, F7: the claims card and the “Weighing claims” workbench come after in-claim and in-f10', /'in-claim', notes\(STUDY_NOTE\), 'in-f10', wb\(ctx, 'claims'\), claimCards\(\)/.test(main));
ok('F5: the balance bench’s slowing slider is in words until bl-po-flat is answered', /flatDone\(\) \? v\.toFixed\(2\) \+ ' g' : slowWord\(v\)/.test(benches) && !/label: 'Slowing \(model\)'[^\n]*unit: 'g'/.test(benches));
const fakeP = rec => ({ question: () => rec });
ok('F6: a Drive Sheet row counts only when its cells are right or their solutions shown (an attempt alone isn’t enough), and the reveal-all button is gone',
  !D.sheetDone(fakeP({ attempts: 1, correct: false }), M.DRIVE_FIRST) && D.sheetDone(fakeP({ attempts: 2, revealed: true }), M.DRIVE_FIRST) && D.sheetDone(fakeP({ attempts: 1, correct: true }), M.DRIVE_FIRST)
    && !/Show the answers I haven/.test(drv) && /tries >= 2 \|\| used >= spec\.hints\.length/.test(drv));
const studentText = [...Object.values(QQ).flatMap(q => [q.prompt, q.solution, ...(q.hints || []), ...(q.options || []).flatMap(o => [o.text, o.feedback])]),
  ...Object.values(Q.WRITTEN).flatMap(w => [w.prompt, w.sample]), JSON.stringify(WORKBENCH), ...allPrompts].filter(Boolean).join('\n');
ok('F11: no spec codes (A1–A10) in anything a student reads', !/\(A\d+\)|, A\d+\)|\bA\d+\)/.test(studentText), (studentText.match(/.{30}\(?A\d+\).{0,10}/) || [])[0]);
const unitOnly = Object.entries(QQ).filter(([, q]) => q.hints && /^(in )?(w, then )?(m\/s²?|rad\/s²?|n·m|kn·m|j|kg·m²|rpm|kw|a fraction of g)\.?$/i.test(q.hints[2].trim())).map(([id]) => id);
ok('F10: no third hint is only a unit', unitOnly.length === 0, unitOnly);
const optFb = Object.entries(QQ).filter(([, q]) => q.type === 'choice').filter(([, q]) => { const f = q.options.filter(o => !o.correct).map(o => o.feedback); return f.some(x => !x) || new Set(f).size !== f.length; }).map(([id]) => id);
ok('F13: every wrong option of every lesson choice item has its own feedback', optFb.length === 0, optFb);
ok('N3, N4: the final shows disclaimer 4, the Spin Sheet’s Spin Lab block disclaimer 5, and the flip card and Drive Sheet disclaimer 8',
  /notes\(COACH_NOTE, LIFT_NOTE, SKI_NOTE\)/.test(main) && /small\(SKI_NOTE\), small\(STUDY_NOTE\)/.test(read('components/sheet.js')) && /notes\(STUDY_NOTE, COACH_NOTE, MODEL_NOTE\)/.test(benches) && /driveSheet\(ctx\), notes\(MODEL_NOTE\)/.test(main));
ok('N6: no lesson item refers to Tabletop 3', !Object.values(QQ).some(q => /Tabletop/.test(q.prompt)));
ok('F12: lesson times 50, 35, 65, 35, 50 minutes', Q.MISSIONS.map(m => m.minutes).join() === '50,35,65,35,50');

console.log(`\nRotation, Torque, and Mechanical Advantage (spin-theory): ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
