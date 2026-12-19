#!/usr/bin/env node
// Tests for Two Bodies (learning-lab/two-bodies/, Mathlete MTB, Physics Unit 5:
// Momentum, Impulse, and Collisions), against the approved spec
// (lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md).
//  - The model (A5) is recomputed here with this file's own formulas on the
//    kit's kinematics.js and vec.js, and compared with the lab's model and with
//    the spec's printed A10.2 output.
//  - Every number key, its unit and every trap are read from A10.2 (the spec
//    script's output, parsed from the spec itself) and compared with the lab's.
//  - Every question in every lesson, every sheet of every practice space and
//    every final round is checked: well formed, accepts its own answer typed
//    with its unit and at three figures, every trap gets its own code and sits
//    outside the window, every code is named (A8) and grouped (B4).
//  - B7: units (3), signs (4), skills and mapping (5), no bench numbers (7),
//    disclaimers (8), the final (9), the report (10), the kit (11); and wiring.
//   node scripts/test-two-bodies.mjs   (add -v to list every check)

const base = new URL('../learning-lab/two-bodies/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const K = await kit('kinematics.js');
const V = await kit('vec.js');
const { checkNumber } = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const rel = (a, b, r) => Math.abs(a - b) <= r * Math.max(1e-12, Math.abs(b));
const read = p => readFileSync(new URL(p, base), 'utf8');
const rootRead = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const g = K.G, DEG = 180 / Math.PI;
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);
const specText = rootRead('lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md');
const out = specText.slice(specText.indexOf('### A10.2'), specText.indexOf('## A11.'));
const section = (a, b) => out.slice(out.indexOf(a), b ? out.indexOf(b) : undefined);

// ---- 1. The model (A5), recomputed with the kit and compared with A10.2's printed model and the lab's ----
const SPEC = {};
for (const x of section('== The model', '== Number keys').matchAll(/(\w+) (\{[^}]*\})/g)) SPEC[x[1]] = JSON.parse(x[2]);
ok('A10.2’s model lines are all read (hop, drops, slope, com, cart, pull, twoD, L1pull)', ['hop', 'drops', 'slope', 'com', 'cart', 'pull', 'twoD', 'L1pull'].every(k => SPEC[k]), Object.keys(SPEC));
const mR = 75, mB = 12, Mt = mR + mB, vx = 4.6, air = 0.48, W = 884.8, H = [0.29, 0.48, 0.67], PEAK = [5442.343, 6799.632, 7877.567], REAR = [3358.254, 3867.732, 4424.670];
const vUp = g * air / 2;
const T = {
  hop: { M: Mt, vUp, tPeak: K.timeToPeak(vUp, g), rise: K.peakHeight(vUp, g), dx: vx * air, pX: Mt * vx, pUp: Mt * vUp, angle: Math.atan2(Mt * vUp, Mt * vx) * DEG },
  drops: (() => { const m = W / g, v = H.map(h => K.fallSpeed(h, g)), dp = v.map(x => m * x); return { m, v, dp, xWeight: PEAK.map(F => F / W), triangle_s: dp.map((p, i) => p / (PEAK[i] / 2 - W)), rearShare: REAR.map((r, i) => r / PEAK[i]) }; })(),
  com: (() => { const y = (mR * 1.0 + mB * 0.45) / Mt; return { ycm: y, tuckBikeUp: 0.25 * mR / Mt, tuckRiderDown: -0.25 * mB / Mt, wheelsPeak: K.peakHeight(vUp, g) + 0.25 * mR / Mt }; })(),
  cart: { vR: -mB * 2.0 / mR, ke: 0.5 * mB * 4 + 0.5 * mR * (mB * 2.0 / mR) ** 2 },
  L1pull: { vB: 30 / mB, vR: -30 / mR, keB: 0.5 * mB * (30 / mB) ** 2, keR: 0.5 * mR * (30 / mR) ** 2 }
};
{ // the slope uses the values a student is shown (90.3 kg, 3.07 m/s), as A7 does
  const vd = sig3(T.drops.v[1]), m = sig3(T.drops.m), a = 25 / DEG, v = V.vec(vx, -vd), n = V.vec(Math.sin(a), Math.cos(a)), al = V.vec(Math.cos(a), -Math.sin(a));
  const perp = -V.dot(v, n);
  T.slope = { vMag: V.mag(v), belowDeg: Math.atan2(vd, vx) * DEG, vPerp: perp, vAlong: V.dot(v, al), dpFlat: m * vd, dpSlope: m * sig3(perp) };
  ok('v⊥ = v sin(path − slope) = v_down cos α − v_fwd sin α', near(perp, V.mag(v) * Math.sin(Math.atan2(vd, vx) - a), 1e-12) && near(perp, vd * Math.cos(a) - vx * Math.sin(a), 1e-12));
}
{ const v0 = sig3(vUp), p = Mt * v0, vR = (p - mB * 5) / mR, keB = 0.5 * mB * 25 + 0.5 * mR * vR * vR, vC = p / Mt, keA = 0.5 * Mt * vC * vC;
  T.pull = { p, vR, keBefore: keB, vTogether: vC, keAfter: keA, lost: keB - keA };
  const r = V.vec((Mt * 4.6 - mB * 5.6) / mR, (Mt * 1.0 - mB * -1.5) / mR);
  T.twoD = { p: [Mt * 4.6, Mt * 1.0], rider: [r.x, r.y], mag: V.mag(r), ang: Math.atan2(r.y, r.x) * DEG }; }
const flat = (o, pre = '') => Object.entries(o).flatMap(([k, v]) => Array.isArray(v) ? v.map((x, i) => [pre + k + '[' + i + ']', x]) : typeof v === 'object' ? flat(v, pre + k + '.') : [[pre + k, v]]);
const specBad = [];
for (const [k, o] of Object.entries(T)) for (const [f, v] of flat(o)) { const s = flat(SPEC[k]).find(([f2]) => f2 === f); if (!s || !(near(v, s[1], 1e-3) || rel(v, s[1], 1e-4))) specBad.push([k + '.' + f, v, s && s[1]]); }
ok('B7.1: every A5 value recomputed here (kinematics.js, vec.js) matches A10.2’s printed model', specBad.length === 0, specBad);
ok('g is the kit’s 9.8; 75 + 12 = 87 kg at 4.6 m/s; airtime 0.48 s; box 0.33 m; COM heights 1.00 and 0.45 m; tuck 0.25 m; stops 0.12 / 0.06 / 0.11 s; 25° slope',
  g === 9.8 && M.G === 9.8 && M.MASS.rider === 75 && M.MASS.bike === 12 && M.M === 87 && M.VX === 4.6 && M.AIR === 0.48 && M.BOX === 0.33 && M.H.rider === 1 && M.H.bike === 0.45 && M.TUCK === 0.25 && M.STOP === 0.12 && M.STIFF === 0.06 && M.TRI === 0.11 && M.SLOPE === 25);
ok('The study’s values are F9–F13’s: 884.8 N, 29/48/67 cm, peaks 5442 / 6800 / 7878 N, rear + front = summed', M.STUDY.W === W && M.STUDY.h.join() === H.join() && M.STUDY.peak.join() === PEAK.join() && M.STUDY.peak.every((p, i) => near(M.STUDY.rear[i] + M.STUDY.front[i], p, 0.01)));
ok('The lab’s hop, drops, center of mass and tuck are the recomputed ones', ['vUp', 'tPeak', 'rise', 'dx', 'pX', 'pUp', 'angle'].every(f => near(M.HOP[f], T.hop[f], 1e-9)) && near(M.DROPS.m, T.drops.m, 1e-9) && M.DROPS.v.every((v, i) => near(v, T.drops.v[i], 1e-12))
  && near(M.YCM, T.com.ycm, 1e-12) && near(M.TUCKED.bike, T.com.tuckBikeUp, 1e-12) && near(-M.TUCKED.body, T.com.tuckRiderDown, 1e-12) && near(M.WHEELS_PEAK, T.com.wheelsPeak, 1e-12));
ok('The lab’s cart pull, Lesson 1 pull, in-air pull and catch, and 2-D push are the recomputed ones', near(M.CART_PULL.vR, T.cart.vR, 1e-12) && near(M.CART_PULL.ke, T.cart.ke, 1e-9) && near(M.PULL1.vB, T.L1pull.vB) && near(M.PULL1.vR, T.L1pull.vR) && near(M.PULL1.keB, T.L1pull.keB) && near(M.PULL1.keR, T.L1pull.keR)
  && near(M.AIRP.vR, T.pull.vR, 1e-12) && near(M.AIRP.keBefore, T.pull.keBefore, 1e-9) && near(M.AIRP.keAfter, T.pull.keAfter, 1e-9) && near(M.TWO_D_R.r.x, T.twoD.rider[0], 1e-12) && near(M.TWO_D_R.r.y, T.twoD.rider[1], 1e-12) && near(M.TWO_D_R.angle, T.twoD.ang, 1e-9));
ok('The lab’s downslope split (intoSlope) is the recomputed one, at the shown 3.07 m/s and at the exact touchdown speed', near(M.intoSlope(vx, sig3(T.drops.v[1]), 25).perp, T.slope.vPerp, 1e-12) && near(M.intoSlope(vx, sig3(T.drops.v[1]), 25).along, T.slope.vAlong, 1e-12) && near(M.SLOPE_48.perp, T.drops.v[1] * Math.cos(25 / DEG) - vx * Math.sin(25 / DEG), 1e-12));
ok('The question: the COM rises 0.282 m, below the 0.33 m box; with the tuck the wheels peak at 0.498 m, above it; the tuck leaves the COM where it was', sig3(T.hop.rise) === 0.282 && T.hop.rise < 0.33 && sig3(T.com.wheelsPeak) === 0.498 && T.com.wheelsPeak > 0.33 && near(mB * T.com.tuckBikeUp + mR * T.com.tuckRiderDown, 0, 1e-12));
ok('The shown (rounded) values are 2.35 m/s, 400 and 204 kg·m/s, 3.07 m/s, 90.3 kg, 277 N·s, 0.838 m/s, 75.7 N·s, 0.282 m, 6800 N', M.SHOWN.vUp === 2.35 && M.SHOWN.pX === 400 && M.SHOWN.pUp === 204 && M.SHOWN.v48 === 3.07 && M.SHOWN.m === 90.3 && M.SHOWN.dp === 277 && M.SHOWN.perp === 0.838 && M.SHOWN.dpSlope === 75.7 && M.SHOWN.rise === 0.282 && M.SHOWN.peak48 === 6800);
ok('The strobe’s frames are every 0.04 s from 0 to 0.48 s, and its tuck is all in from 0.20 s to 0.30 s (before and after the 0.24 s peak), out by 0.44 s', M.FRAMES.length === 13 && M.FRAMES[0] === 0 && M.FRAMES[12] === 0.48 && M.tuckShare(0) === 0 && M.tuckShare(0.2) === 1 && M.tuckShare(0.24) === 1 && M.tuckShare(0.3) === 1 && M.tuckShare(0.44) === 0 && near(M.comRise(0.24), T.hop.rise, 1e-12));

// ---- 2. Every number key against A10.2 (answer, unit and traps), parsed from the spec ----
const KEYS = {};
for (const line of section('== Number keys', 'practice p-').split('\n')) {
  const x = line.match(/^([a-z0-9-]+)\s+L(\d) ([a-z-]+)\s+(-?[\d.]+) ?(\S+)?\s+exact (\S+)\s+traps: (.*)$/);
  if (x) KEYS[x[1]] = { L: +x[2], skill: x[3], shown: +x[4], unit: x[5] || '', exact: +x[6], traps: x[7].split(', ').map(t => { const [c, v] = t.split('='); return [c, +v]; }) };
}
const labNumbers = Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id]) => id);
ok(`A10.2 has a key for every lesson number item (${Object.keys(KEYS).length})`, labNumbers.sort().join() === Object.keys(KEYS).sort().join(), { notInSpec: labNumbers.filter(i => !KEYS[i]), notInLab: Object.keys(KEYS).filter(i => !QQ[i]) });
const keyBad = [];
for (const [id, k] of Object.entries(KEYS)) {
  const q = QQ[id];
  if (!q) { keyBad.push([id, 'missing']); continue; }
  if (!near(q.answer, k.exact, 1e-5 * Math.max(1, Math.abs(k.exact)))) keyBad.push([id, 'answer', q.answer, k.exact]);
  if ((q.unit || '') !== k.unit) keyBad.push([id, 'unit', q.unit, k.unit]);
  if (sig3(q.answer) !== sig3(k.shown) && Math.abs(sig3(q.answer) - k.shown) > 1e-9) keyBad.push([id, 'printed key', sig3(q.answer), k.shown]);
  if (q.ideas.join() !== k.skill || Q.MISSIONS.findIndex(mi => mi.graded.includes(id)) + 1 !== k.L) keyBad.push([id, 'skill or lesson']);
  for (const [c, v] of k.traps) if (!(q.traps || []).some(t => t.code === c && (rel(t.value, v, 0.006) || near(t.value, v, 1e-9)))) keyBad.push([id, 'trap', c, v, q.traps && q.traps.map(t => [t.code, t.value])]);
  // A10.2 prints the coded traps; A7's "(sign)" cases are the kit's sign check, kept as traps with code sign.
  const row = (specText.match(new RegExp('^\\| `' + id + '` \\|[^\\n]*', 'm')) || [''])[0];
  const extra = (q.traps || []).filter(t => !k.traps.some(([c, v]) => t.code === c && (rel(t.value, v, 0.006) || near(t.value, v, 1e-9))));
  if (extra.some(t => t.code !== 'sign') || (extra.length && !/\(sign\)/.test(row))) keyBad.push([id, 'trap not in A10.2', extra]);
}
ok('Every lesson number item’s answer, unit, lesson, skill and traps are A10.2’s', keyBad.length === 0, keyBad.slice(0, 6));

// ---- 3. Every question: lessons, practice sheets, final rounds ----
const bad = [];
const unitAlt = { 'kg*m/s': ['N·s', 1], 'n*s': ['kg·m/s', 1], 'm': ['cm', 100], 's': ['ms', 1000], 'm/s': ['km/h', 3.6], 'n': ['kN', 0.001], 'j': ['kJ', 0.001] };
function checkQuantityField(where, f) {
  const key = QK.unitOf(f.unit), spec = { answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer)) return bad.push([where, 'answer', f.answer]);
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (f.show && !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)).replace('-', '−') + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
  const [alt, k] = unitAlt[key.unit] || [];
  if (alt && !QK.checkQuantity(spec, f.answer * key.factor * k + ' ' + alt).correct) bad.push([where, 'other unit', f.answer * k + ' ' + alt]);
  if (QK.checkQuantity(spec, String(f.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  const wrongKind = key.kind === 'length' ? 's' : 'm';
  if (QK.checkQuantity(spec, f.answer + ' ' + wrongKind).code !== 'wrong-unit') bad.push([where, 'wrong unit not caught']);
  // Windows are ±1% (at least ±0.01), except where A7 states one (Addendum 1, review N7: cm-clear ±0.002 m).
  const STATED = { 'cm-clear': 0.002 };
  if (!near(f.tolerance, STATED[where] ?? win(f.answer), 1e-12)) bad.push([where, 'window not ±1% (at least 0.01), or A7’s stated window', f.tolerance]);
  if (!f.expect || !/e\.g\./.test(f.expect)) bad.push([where, 'no expected-kind hint']);
  for (const t of f.traps || []) {
    if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]);
    if (Math.abs(t.value - f.answer) <= f.tolerance + 1e-12) bad.push([where, 'trap in window', t]);
    const r = QK.checkQuantity(spec, typed(t.value));
    if (r.correct || r.code !== t.code) bad.push([where, 'trap code', t.code, r.code, typed(t.value)]);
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
  if (q.type === 'quantity') checkQuantityField(where, q);
  else if (q.type === 'number') checkNumberItem(where, q);
  else if (q.type === 'choice') {
    if (q.options.filter(o => o.correct).length !== 1) bad.push([where, 'not exactly one right option']);
    if (q.options.length !== 4) bad.push([where, 'four options']);
    for (const o of q.options) if (!o.correct && !codes.has(o.code)) bad.push([where, 'unnamed code', o.code]);
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) bad.push([where, 'duplicate options']);
  } else bad.push([where, 'unknown type', q.type]);
  if (!Array.isArray(q.hints) || q.hints.length !== 3) bad.push([where, 'three hints']);
  if (!q.solution) bad.push([where, 'no solution']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok(`B7.2: every lesson item is well formed and checks right (${Object.keys(QQ).length} items)`, bad.length === 0, bad.slice(0, 8));
ok('Lesson ids are lowercase and unique, and each lesson has a knowledge check', Object.keys(QQ).every(i => /^[a-z0-9-]+$/.test(i)) && ['kc-mo-', 'kc-im-', 'kc-co-', 'kc-cm-'].every(p => Object.keys(QQ).some(i => i.startsWith(p))));
// Each item's skill, level and type are its A7 row's (read from the approved spec).
const A7 = Object.fromEntries([...specText.matchAll(/^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (Foundation|Application|Challenge) \| (quantity|number|choice|written) \|/gm)].map(x => [x[1], { skill: x[2], level: x[3], type: x[4] }]));
const LV = { Foundation: 'beginner', Application: 'intermediate', Challenge: 'advanced' };
const lessonA7 = Object.fromEntries(Object.entries(A7).filter(([id]) => !id.startsWith('f-') && !id.startsWith('p-')));
const A7bad = Object.entries(QQ).filter(([id, q]) => !lessonA7[id] || LV[lessonA7[id].level] !== q.level || q.ideas.join() !== lessonA7[id].skill || lessonA7[id].type !== q.type);
ok(`Every lesson item’s skill, level and type are its A7 row’s, and every A7 row is in the lab (${Object.keys(lessonA7).length} rows read)`, A7bad.length === 0 && Object.keys(lessonA7).every(id => QQ[id] || Q.WRITTEN[id]) && Object.entries(lessonA7).filter(([, r]) => r.type === 'written').every(([id, r]) => Q.WRITTEN[id] && Q.WRITTEN[id].skills.join() === r.skill),
  { bad: A7bad.map(([id, q]) => [id, q.level, q.type, q.ideas, lessonA7[id]]), missing: Object.keys(lessonA7).filter(id => !QQ[id] && !Q.WRITTEN[id]) });
ok('Difficulty rises: every lesson has Foundation and Application items', Q.MISSIONS.every(mi => ['beginner', 'intermediate'].every(l => mi.graded.some(id => QQ[id] && QQ[id].level === l))));
ok('Ratios (mo-angle’s degrees aside: im-peak-x, im-stiff-x, im-slope-x) are plain numbers with no unit', ['im-peak-x', 'im-stiff-x', 'im-slope-x'].every(i => QQ[i].type === 'number' && !QQ[i].unit) && QQ['mo-angle'].unit === '°');
// Choice items: the right option is A7's, and the physics behind it (A10.1's choice checks) holds.
const right = id => QQ[id].options.find(o => o.correct).text.toLowerCase();
ok('Choices: mo-dir’s right option points forward and up at about 27°', /27/.test(right('mo-dir')) && sig3(T.hop.angle) === 27.1);
ok('Choices: mo-compare picks the bike (equal momentum, more KE: KE = p²/2m)', /^the bike/.test(right('mo-compare')) && T.L1pull.keB > T.L1pull.keR && near(T.L1pull.keB / T.L1pull.keR, mR / mB, 1e-12));
ok('Choices: the pull is an explosion (KE gained) and the catch inelastic (KE lost)', /explosion/.test(right('co-type-pull')) && /inelastic/.test(right('co-type-catch')) && !/perfectly elastic/.test(right('co-type-catch')) && T.cart.ke > 0 && T.pull.lost > 0);
ok('Choices: every choice item’s right option has a matching A7 key word', Object.entries(QQ).filter(([, q]) => q.type === 'choice').every(([id]) => { const row = specText.match(new RegExp('^\\| `' + id + '` \\|[^\\n]*', 'm')); return row && row[0].toLowerCase().includes(right(id).split(/[:,(]/)[0].trim()); }),
  Object.entries(QQ).filter(([, q]) => q.type === 'choice').filter(([id]) => { const row = specText.match(new RegExp('^\\| `' + id + '` \\|[^\\n]*', 'm')); return !row || !row[0].toLowerCase().includes(right(id).split(/[:,(]/)[0].trim()); }).map(([id]) => [id, right(id)]));
ok('Choices are shuffled: the right answer isn’t always first', Object.values(QQ).filter(q => q.type === 'choice').some(q => !q.options[0].correct));

// Practice sheets: every sheet, every n.
bad.length = 0;
const answers = {};
for (const [mid, Pr] of Object.entries(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); for (const id of Pr.ids) { checkQuestion(`${mid}:${id}:${n}`, X[id]); (answers[id] = answers[id] || []).push(X[id] && X[id].answer); } }
ok('B7.2: every practice sheet is well formed, accepts its answers and catches its traps', bad.length === 0, bad.slice(0, 8));
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = { 'p-mo-p': [], 'p-im-drop': [], 'p-im-force': [], 'p-co-recoil': [], 'p-cm-two': [] };
for (const r of range(50, 90, 5)) for (const b of range(10, 16, 2)) for (const v of range(3, 7, 0.5)) sheets['p-mo-p'].push((r + b) * v);
for (const h of range(0.2, 0.8, 0.05)) sheets['p-im-drop'].push(K.fallSpeed(h, g));
for (const m of range(80, 100, 5)) for (const v of range(2, 4, 0.5)) for (const t of [0.08, 0.1, 0.12, 0.15]) sheets['p-im-force'].push(m * v / t);
for (const r of range(50, 90, 5)) for (const b of range(10, 16, 2)) for (const u of range(1, 3, 0.5)) sheets['p-co-recoil'].push(-b * u / r);
for (const r of range(50, 90, 5)) for (const y of range(0.9, 1.1, 0.05)) for (const b of range(10, 16, 2)) sheets['p-cm-two'].push((r * y + b * 0.45) / (r + b));
const uniq = a => [...new Set(a.map(v => +v.toFixed(9)))].sort((x, y) => x - y);
const sameSet = (a0, b0) => { const a = uniq(a0), b = uniq(b0); return a.length === b.length && a.every((v, i) => near(v, b[i], 1e-6)); };
const counts = { 'p-mo-p': 324, 'p-im-drop': 13, 'p-im-force': 100, 'p-co-recoil': 180, 'p-cm-two': 180 };
ok('Practice spaces are A6’s: 324, 13, 100, 180 and 180 sheets, and each set of keys is recomputed here', Object.entries(sheets).every(([k, list]) => list.length === counts[k] && answers[k] && sameSet(answers[k], list) && new Set(answers[k].map(v => +v.toFixed(9))).size >= Math.min(counts[k], uniq(list).length)),
  Object.fromEntries(Object.entries(answers).map(([k, v]) => [k, [v.length, uniq(v).length, uniq(sheets[k]).length]])));
const exampleLines = [...section('practice p-', '== Final rounds').matchAll(/practice ([a-z-]+): (\d+) sheets; e\.g\. (-?[\d.]+) … (-?[\d.]+)/g)];
ok('A10.2’s practice lines: the counts, and the first and last keys in A6’s order (recomputed here)', exampleLines.length === 5 && exampleLines.every(([, id, n, a, b]) => counts[id] === +n && sig3(sheets[id][0]) === +a && sig3(sheets[id][sheets[id].length - 1]) === +b),
  exampleLines.map(x => x.slice(1)));
ok('Every practice kind is the spec’s (B4)', Object.keys(answers).sort().join() === 'p-cm-two,p-co-recoil,p-im-drop,p-im-force,p-mo-p');

// ---- 4. The final (B7.9): 12 items, four rounds with A10.2's numbers ----
const ROUNDS = Object.fromEntries([...section('== Final rounds', '== Worked').matchAll(/^([A-D]) (.*)$/gm)].map(([, R, s]) => [R, Object.fromEntries(s.split(' | ').map(x => { const [k, v] = x.split('='); return [k, +v]; }))]));
ok('A10.2’s four final rounds are read, 12 values each', 'ABCD'.split('').every(R => ROUNDS[R] && Object.keys(ROUNDS[R]).length === 12));
ok('B7.9: 12 items, 3 per lesson, pass at 10 of 12 first tries, four rounds', Q.FINAL_IDS.length === 12 && Q.PASS_MARK === 10 && Q.FINAL_SETS.length === 4 && [1, 2, 3, 4].every(L => Q.FINAL_IDS.filter(id => Q.FINAL_LESSON[id] === L).length === 3) && Q.FINAL_IDS.join() === Object.keys(ROUNDS.A).join());
const fSkills = Object.values(Q.FINAL_SKILLS).flat();
ok('The final covers 12 of the 13 skills, all but interaction-time (A9)', new Set(fSkills).size === 12 && fSkills.length === 12 && !fSkills.some(s => s.endsWith('interaction-time')), Q.FINAL_SKILLS);
bad.length = 0;
const lessonAns = Object.entries(QQ).filter(([, q]) => q.type !== 'choice').map(([id, q]) => ({ id, L: Q.MISSIONS.findIndex(mi => mi.graded.includes(id)) + 1, unit: q.unit, v: q.answer }));
for (let r = 1; r <= 4; r++) {
  const X = Q.finalQuestions(r), R = 'ABCD'[r - 1];
  if (X.round !== r && X.round !== R) { /* the round label is the shell's; not checked */ }
  Q.FINAL_IDS.forEach(id => {
    checkQuestion(`final ${R}:${id}`, X[id]);
    if (!X[id]) return;
    if (sig3(X[id].answer) !== ROUNDS[R][id]) bad.push([`final ${R}:${id}`, 'A10.2', sig3(X[id].answer), ROUNDS[R][id]]);
    for (const b of lessonAns.filter(b => b.L === Q.FINAL_LESSON[id] && (b.unit || '') === (X[id].unit || ''))) if (inWin(X[id].answer, b.v) || inWin(b.v, X[id].answer)) bad.push([`final ${R}:${id}`, 'in the window of lesson answer', b.id]);
    if ((Q.FINAL_SKILLS[id] || []).join() !== X[id].ideas.join()) bad.push([`final ${R}:${id}`, 'skill']);
  });
  const vals = Q.FINAL_IDS.map(id => [X[id].unit || '', X[id].answer]);
  if (!vals.every(([u, a], i) => vals.every(([u2, b], j) => i === j || u !== u2 || (!inWin(b, a) && !inWin(a, b))))) bad.push([`final ${R}`, 'two same-unit answers share a window']);
}
ok('B7.9: every final round has A10.2’s numbers, every item checks right, and no answer sits in a same-kind window (4 × 12)', bad.length === 0, bad.slice(0, 8));

// ---- 5. Worked examples and predictions (A10.2), recomputed ----
const WX = JSON.parse(section('== Worked examples', 'Checks:').split('\n').find(l => l.startsWith('{')));
const w = M.WORKED, l2m = sig3(W / g), l2v = +K.fallSpeed(0.29, g).toFixed(2), l2dp = l2m * l2v;
ok('Worked examples: 353.6 + 72.8 = 426.4 kg·m/s and 25 ÷ 14 ≈ 1.79 m/s (L1); 2.38 m/s, 215 N·s, 1790 N and 2680 N (L2); −0.24 m/s and 15.66 J (L3); 0.890 m (L4)',
  near(w.rider * w.v, WX.L1.pR, 1e-9) && near(w.bike * w.v, WX.L1.pB, 1e-9) && near((w.rider + w.bike) * w.v, WX.L1.p, 1e-9) && near(w.J / w.bike, WX.L1.pullV, 1e-4)
  && near(K.fallSpeed(0.29, g), WX.L2.v, 1e-4) && Math.round(l2dp) === 215 && Math.round(l2dp / 0.12 / 10) * 10 === 1790 && Math.round((l2dp / 0.12 + W) / 10) * 10 === 2680 && rel(5442 / (WX.L2.net + W), WX.L2.peakOverAvg, 0.01)
  && near(-mB * M.CART.uWorked / mR, WX.L3.vR, 1e-12) && near(0.5 * mB * 1.5 ** 2 + 0.5 * mR * 0.24 ** 2, WX.L3.ke, 1e-9) && near((w.rider * w.hR + w.bike * 0.45) / (w.rider + w.bike), WX.L4.y, 1e-4) && sig3((w.rider * w.hR + w.bike * 0.45) / (w.rider + w.bike)) === 0.89);
ok('Predictions: the 67 cm peak is 1.45 times the 29 cm one, Δp grows √2.3 ≈ 1.52 times; on the carts the bike gets 6.25 times the KE; in the air the body rises slower (1.93 < 2.35 m/s); the tuck lifts the wheels above the COM’s rise',
  sig3(PEAK[2] / PEAK[0]) === 1.45 && near(WX.predictions.peakRatio, PEAK[2] / PEAK[0], 1e-4) && sig3(Math.sqrt(0.67 / 0.29)) === 1.52 && near(mR / mB, 6.25) && T.pull.vR < sig3(vUp) && T.com.wheelsPeak > T.hop.rise);
const lab = read('two-bodies.js');
ok('Each prediction is in the lab with the spec’s right option', [['who-more-ke', "'bike', 'The bike', true"], ['peak-growth', "'x15', 'About 1.5 times', true"], ['rider-after-pull', "'slower', 'Rises slower', true"], ['wheels-higher', "'yes', 'Yes, if the body moves down', true"]].every(([id, o]) => lab.includes("predict(ctx, '" + id + "'") && lab.includes(o)));

// ---- 6. Signs (B7.4) and units (B7.3) on the lab's own items ----
const chk = (id, typed) => { const f = QQ[id]; return QK.checkQuantity({ answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps }, typed); };
ok('B7.3: im-dp accepts 277 N·s and 277 kg·m/s; im-ground accepts 3.19 kN; mo-ke-bike accepts 0.0375 kJ', chk('im-dp', '277 N·s').correct && chk('im-dp', '277 kg·m/s').correct && chk('im-ground', '3.19 kN').correct && chk('mo-ke-bike', '0.0375 kJ').correct);
ok('B7.3: a unit of the wrong kind is wrong-unit (277 J for an impulse); a bare number is no-unit', chk('im-dp', '277 J').code === 'wrong-unit' && chk('im-dp', '277').code === 'no-unit');
ok('B7.4: co-recoil accepts −0.32 m/s (and -0.32) and not +0.32 or 0.32 (sign); mo-pull-rider accepts −0.4 m/s', chk('co-recoil', '−0.32 m/s').correct && chk('co-recoil', '-0.32 m/s').correct && !chk('co-recoil', '+0.32 m/s').correct && !chk('co-recoil', '0.32 m/s').correct && chk('co-recoil', '0.32 m/s').code === 'sign' && chk('mo-pull-rider', '−0.4 m/s').correct && !chk('mo-pull-rider', '0.4 m/s').correct);
ok('B5: each quantity box shows a hint of the expected kind', Object.values(QQ).filter(q => q.type === 'quantity').every(q => /e\.g\./.test(q.expect)));

// ---- 7. Misconceptions, feedback and slips ----
const used = new Set(), silent = [];
const collect = q => { for (const t of q.traps || []) { used.add(t.code); if (!t.message && !Q.FEEDBACK[t.code] && !Q.KIT_CODES[t.code]) silent.push(t.code); } for (const o of q.options || []) if (!o.correct) { used.add(o.code); if (!o.feedback && !Q.FEEDBACK[o.code]) silent.push(o.code); } };
Object.values(QQ).forEach(collect);
for (const Pr of Object.values(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); Pr.ids.forEach(id => collect(X[id])); }
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); Q.FINAL_IDS.forEach(id => collect(X[id])); }
const grouped = c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c));
ok('Every code used is a named misconception (A8) in a slip group (B4), and every trap and wrong option says what went wrong', [...used].every(c => codes.has(c) && grouped(c)) && silent.length === 0, { ungrouped: [...used].filter(c => !grouped(c)), silent: [...new Set(silent)] });
const a8 = specText.slice(specText.indexOf('## A8.'), specText.indexOf('## A9.'));
const A8codes = [...a8.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map(x => x[1]);
const a8Named = c => (Q.MISCONCEPTIONS[c] || Q.KIT_CODES[c]) && grouped(c);
ok(`Every A8 code (${A8codes.length}) is named and grouped (no-unit is the kit’s, not counted)`, A8codes.length > 40 && A8codes.filter(c => c !== 'no-unit').every(a8Named), A8codes.filter(c => c !== 'no-unit' && !a8Named(c)));
const allGrouped = Object.values(Q.SLIP_GROUPS).flatMap(G => G.codes);
ok('Nine slip groups (B4: momentum and energy · impulse · landings and force · graphs · slopes · conservation · energy in interactions · center of mass · units), each code in one', Object.keys(Q.SLIP_GROUPS).join() === 'momentum,impulse,landing,graphs,slopes,conservation,interactions,com,units' && allGrouped.length === new Set(allGrouped).size);

// ---- 8. Curriculum (B7.5): all 13 skills tracked; activities.mjs maps every kind ----
const physics = rootRead('content/classes/physics.mjs');
const topics = ['momentum-and-collisions', 'impulse-and-force', 'conservation-of-momentum', 'center-of-mass'];
const kinds = Q.questionKinds();
const skills = new Set(Object.values(kinds).flat().map(Q.skillOf));
const A = ACTIVITIES.find(a => a.id === 'two-bodies');
ok('The activity is live, public, an MTB lab (no sport field), home phys1.momentum-and-collisions, with four lesson stages and its tracking', A && A.status === 'live' && A.access === 'public' && !A.sport && A.type === 'lab' && A.route === 'learning-lab/two-bodies/' && A.home === 'phys1.momentum-and-collisions' && Object.keys(A.stages).join() === topics.map(t => 'phys1.' + t).join() && Object.values(A.stages).map(s => s.route).join() === 'momentum,landing,pull,box' && A.tracking.gameId === 'two-bodies');
ok('activities.mjs maps every question kind to its skills', A && Object.keys(A.tracking.questions).sort().join() === Object.keys(kinds).sort().join() && Object.entries(kinds).every(([k, ideas]) => A.tracking.questions[k].join() === [...new Set(ideas.map(Q.skillOf))].join()));
const a2 = specText.slice(specText.indexOf('## A2.'), specText.indexOf('## A3.'));
ok('B7.5: all 13 skills of the unit are tracked, each a real phys1 skill named in A2', skills.size === 13 && [...skills].every(s => topics.some(t => s.startsWith('phys1.' + t + '.')) && physics.includes("'" + s.split('.').pop() + ':') && a2.includes(s.split('.').pop())), [...skills]);
ok('88 question kinds (67 lesson items, 4 written, 5 practice, 12 final), all lowercase', Object.keys(kinds).length === 88 && Object.keys(QQ).length === 67 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)) && [...Object.keys(counts), ...Q.FINAL_IDS, ...Object.keys(Q.WRITTEN)].every(k => kinds[k]));
const tq = A.tracking.questions, sk = (t, s) => 'phys1.' + t + '.' + s;
ok('Practice kinds map to the B4 skills', tq['p-mo-p'].join() === sk('momentum-and-collisions', 'momentum') && tq['p-im-drop'].join() === sk('impulse-and-force', 'average-force') && tq['p-im-force'].join() === [sk('impulse-and-force', 'average-force'), sk('impulse-and-force', 'interaction-time')].join() && tq['p-co-recoil'].join() === sk('conservation-of-momentum', 'conservation') && tq['p-cm-two'].join() === sk('center-of-mass', 'find-com'),
  Object.fromEntries(Object.keys(counts).map(k => [k, tq[k]])));
const rewards = rootRead('supabase/rewards.sql');
ok('B7.9: rewards.sql has the activity row (in the Unit 4 lab’s form) and the final row with the 12 ids', /\('two-bodies', +'Momentum, Impulse, and Collisions', +'lab', +'phys1', 'session', 5, 0, 0\)/.test(rewards) && rewards.includes("('two-bodies.final', 'two-bodies', 'Momentum, Impulse, and Collisions: Unit 5 Final', array[" + Q.FINAL_IDS.map(i => "'two-bodies:" + i + "'").join(',') + '])'));

// ---- 9. Disclaimers (B6, B7.8) and no bench numbers (B3, B7.7) ----
const plain = t => t.replace(/[‘’]/g, "'");
const b6 = specText.slice(specText.indexOf('## B6.'), specText.indexOf('## B7.'));
const B6 = [...b6.matchAll(/^\d\. "(.*)"$/gm)].map(x => x[1]);
ok('The five disclaimers are B6 word for word (read from the spec)', B6.length === 5 && M.DISCLAIMERS.map(plain).join('|') === B6.join('|'), B6);
const labs = read('components/labs.js'), sheet = read('components/sheet.js');
ok('B6 placements: 1 on every lesson and the report; 2 beside F15; 3 beside the drop bench, the hop strobe and on the report; 4 beside Lessons 1–2’s facts, the drop bench and the report; 5 on the opening and the report',
  /const opening = [^\n]*notes\(FICTION_NOTE, HOP_NOTE\)/.test(lab) && /const safety = \(\) => notes\(HOP_NOTE\)/.test(lab) && (lab.match(/safety\(\)/g) || []).length >= 4
  && /facts\(BIKE_FACT\), notes\(BIKE_NOTE\)/.test(lab) && /facts\(TWO_BODY_FACT\), notes\(STUDY_NOTE\)/.test(lab) && /facts\(ABSORB_FACT\), notes\(STUDY_NOTE\)/.test(lab)
  && /notes\(MODEL_NOTE, STUDY_NOTE\)/.test(labs) && /export function hopStrobe[\s\S]*notes\(MODEL_NOTE\)/.test(labs) && /small\(HOP_NOTE, FICTION_NOTE\)/.test(sheet) && /small\(MODEL_NOTE, STUDY_NOTE\)/.test(sheet));
// The bench code: each lesson's section of labs.js, without its static question figures (which show only given values).
const cut = (a, b) => labs.slice(labs.indexOf(a), labs.indexOf(b));
const benches = [cut('// ===', 'export function dropBench') + cut('export function dropBench', 'export function triangleFigure'), cut('// ================================================================ Lesson 3', 'export function twoDFigure'), cut('// ================================================================ Lesson 4', 'export function hopStrobe') + labs.slice(labs.indexOf('export function hopStrobe'))].join('\n');
ok('B7.7: the benches print no number a question asks for (no readouts, no value-labelled bar charts, no simulated force in the drop table)', benches.length > 10000 && !/readout\(/.test(labs) && !/energyChart|energyLedgerChart/.test(labs) && !/N\((p|pR|pB|pM|keB|keR|dp|area|peak|measured \* 0|yc|tot\.x|vR|vC)\)/.test(benches) && !/Math\.round\(peak\)/.test(benches));
ok('No real brand is presented as one of the lab’s', !/\b(Trek|Specialized|Santa Cruz|Giant|Canyon|Fox|RockShox|SRAM|Shimano|Red Bull|Ellsworth|Kenda)\b/.test(read('logic/model.js') + read('logic/questions.js') + lab + labs + sheet));

// ---- 10. Wiring, the report (B7.10) and the kit (B7.11) ----
ok('Four missions: momentum, landing, pull, box, with the spec’s badges', Q.MISSIONS.map(mi => mi.id).join() === 'momentum,landing,pull,box' && Q.MISSIONS.map(mi => mi.badge).join() === 'Momentum and Impulse,Impact Time and Force,Conservation of Momentum,Center of Mass');
ok('Four written answers with samples, one per lesson', ['mo-write', 'im-write', 'co-write', 'cm-write'].every(k => Q.WRITTEN[k] && Q.WRITTEN[k].sample && Q.WRITTEN[k].label && Q.WRITTEN[k].prompt && lab.includes("write(ctx, '" + k + "')")));
const wbKeys = [...lab.matchAll(/wb\(ctx, '([a-zA-Z-]+)'\)/g)].map(x => x[1]);
ok('Every workbench card exists and the lessons open all 13', wbKeys.length === 13 && new Set(wbKeys).size === 13 && wbKeys.every(k => WORKBENCH[k] && WORKBENCH[k].simple && WORKBENCH[k].advanced) && Object.keys(WORKBENCH).every(k => wbKeys.includes(k)), wbKeys.filter(k => !WORKBENCH[k]));
ok('Every lesson item appears once on its lesson page (and in its mission’s graded list)', Q.MISSIONS.every(mi => mi.graded.every(id => (lab.match(new RegExp("'" + id + "'", 'g')) || []).length === 1)) && Object.keys(QQ).every(id => Q.MISSIONS.some(mi => mi.graded.includes(id))));
const reportIds = [...sheet.matchAll(/A\('([a-z0-9-]+)'\)/g)].map(x => x[1]);
const A9_IDS = ['cm-rise', 'cm-clear', 'mo-p-rider', 'mo-p-bike', 'mo-p-total', 'mo-ke-bike', 'mo-ke-rider', 'im-dp', 'im-favg', 'im-ground', 'im-peak-x', 'im-perp', 'im-slope-x', 'co-rider-up', 'co-catch', 'co-ke-lost', 'co-2d-mag', 'co-2d-angle', 'cm-height', 'cm-tuck'];
ok('B7.10: the Unit 5 Report reads only saved answers (P.question / P.written), exactly A9’s 20 items, and prints on one Letter page', [...reportIds].sort().join() === [...A9_IDS].sort().join() && reportIds.every(id => QQ[id]) && !/QUESTIONS|logic\/model\.js'[^\n]*\b(momentum|ke|com|recoil)\b/.test(sheet) && /@page \{ size: letter/.test(read('styles/two-bodies.css')), reportIds);
ok('The kit modules this lab uses name no lab, and the kit is unchanged by it', ['quantity.js', 'kinematics.js', 'vec.js', 'plot.js', 'controls.js', 'missions.js'].every(f => !/two-bodies|two bodies|larch hill|tamsin|hop report/i.test(rootRead('learning-lab/lesson-kit/' + f))));
ok('Only main.js talks to the site', !/MathleteProgress|MathleteAuth|supabase/.test(lab + labs + sheet + read('logic/model.js') + read('logic/questions.js')) && /MathleteProgress/.test(read('main.js')));
ok('The back link accepts classes/…, ski/classes/… and teacher-curriculum/…, and defaults to Momentum and Impulse', /\^\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(read('main.js')) && read('main.js').includes("'../../classes/physics/momentum-and-collisions/'"));
ok('The benches’ ranges match B3 (rider 50–90 kg, bike 10–16 kg, speed 3–7 m/s, pull 0–40 N·s; stop 0.05–0.20 s step 0.01; 29 / 48 / 67 cm; flat / 25°; No tuck / Tuck)',
  /min: 50, max: 90/.test(labs) && /min: 10, max: 16/.test(labs) && /min: 3, max: 7/.test(labs) && /min: 0, max: 40/.test(labs) && /min: 0\.05, max: 0\.2, step: 0\.01/.test(labs) && /STUDY\.h\.map/.test(labs) && /SLOPE\}° downslope/.test(labs) && /'No tuck'/.test(labs) && /'Tuck'/.test(labs));
ok('Every drawing has a “+” direction arrow, and the along / into arrows differ by line style and label', (labs.match(/plusArrow\(/g) || []).length >= 8 && /along the ground: kept \(dashed\)/.test(labs) && /into the ground: stopped \(solid\)/.test(labs) && /twb-arrow--along line \{[^}]*stroke-dasharray/.test(read('styles/two-bodies.css')));
ok('Nothing animates (B3: static), and graphs have a description and a table', !/requestAnimationFrame|setInterval|setTimeout/.test(labs) && (labs.match(/Show the graph as a table/g) || []).length === 2);
ok('Spoken notation (B5) keeps the spaces between words and reads units aloud; grouped numbers use a narrow no-break space', Q.say('67 cm, stopped in 0.10 s, 25° downslope.') === '67 centimetres, stopped in 0.10 seconds, 25 degrees downslope.' && Q.say('277 N·s') === '277 newton seconds' && M.N(17700) === '17\u202f700');
ok('Numbers shown never use e-notation', !/e/.test(M.N(0.000441)) && !/e/.test(QK.quantityText(17700, 'm/s')));

// ---------------------------------------------------------------- review fixes (Addendum 1, approved 2026-12-12)
{
  // B1: a pull from rest sets rider and bike moving towards each other; nothing calls it pushing apart, and the carts are drawn facing.
  const pullText = [QQ['co-type-pull'].options.map(o => o.text + ' ' + (o.feedback || '')).join(' '), Q.FEEDBACK['moving-together'], Q.MISCONCEPTIONS['moving-together'], read('logic/workbench.js')].join(' ');
  ok('B1: the cart pull is never described as pushing apart', !/push(ed)? apart|moved apart|push-apart/i.test(pullText) && /opposite directions/.test(right('co-type-pull')));
  const L = await import(new URL('components/labs.js', base));
  ok('B1: the pull table draws the carts facing (bike left, rider right) with "pulled towards each other"', /carts: true/.test(labs) && /pulled towards each other/.test(labs) && !/'pushed apart' \}\],\n\s*said: 'On the carts/.test(labs) && typeof L.pullTable === 'function');
  // I1: answers not on screen before their questions.
  const box = lab.slice(lab.indexOf('function boxPage'), lab.indexOf('// ================================================================ config'));
  ok('I1: im-mass is asked before the Lesson 2 worked example, and the workbench card doesn’t give the mass', lab.indexOf("wb(ctx, 'landing'), Q(ctx, 'im-mass')") > 0 && !/'im-v', 'im-mass'/.test(lab) && !/DROPS\.m\)\} kg/.test(read('logic/workbench.js')));
  ok('I1: Lesson 4 shows the rise only in cm-rise (hook, prediction, cm-clear and cm-write don’t)', !/SHOWN\.rise/.test(box) && ![QQ['cm-clear'].prompt, Q.WRITTEN['cm-write'].prompt].some(t => t.includes(M.N(M.SHOWN.rise))) && /doesn’t rise as high as/.test(lab));
  ok('I1: im-peak-x checks the study’s rounded 7.6, to three figures', /rounds this ratio to 7\.6 \(F13\)/.test(QQ['im-peak-x'].prompt));
  // N1: articles.
  const texts = [];
  for (const Pr of Object.values(Q.PRACTICE)) for (let n = 0; n < Pr.count; n++) { const X = Pr.questions(n); texts.push(X.brief, ...Pr.ids.map(id => X[id].prompt)); }
  for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); texts.push(...Q.FINAL_IDS.map(id => X[id].prompt)); }
  texts.push(...Object.values(QQ).map(q => q.prompt));
  ok('N1: “an 80 kg”, “an 18 kg”: no “a” before a number read with a vowel sound', !texts.some(t => /\b[Aa] (8\d*|1[18])\b/.test(t)) && M.an(80) === 'an' && M.an(18) === 'an' && M.an(75) === 'a' && M.an(12) === 'a');
  ok('N2–N4, N7: the Unit 5 Report cites F13 for the weight; the downslope graph labels the flat plates; the tuck can’t move the center of mass; cm-clear’s window is ±0.002 m',
    /Study weight \(F13\)/.test(sheet) && /flat plates/.test(labs) && /The tuck can’t move the center of mass/.test(QQ['cm-tuck'].prompt) && QQ['cm-clear'].tolerance === 0.002);
  ok('N5: the prediction about the wheels comes before the strobe card’s answer, and the workbench doesn’t give it', !/bike can still rise higher/.test(read('logic/workbench.js')) && box.indexOf("'The hop strobe'") < box.indexOf("predict(ctx, 'wheels-higher'"));
  // N6: no second hint that is the whole calculation with only a unit left for the third.
  const lazy = Object.entries(QQ).filter(([, q]) => q.hints && q.hints[2].length < 16 && /\d/.test(q.hints[1]) && /[×÷]/.test(q.hints[1]) && /^(in )?(N|J|m|s|kg|m\/s|N·s|kg·m\/s|°)\.?$/.test(q.hints[2].trim()));
  ok('N6: no second hint is the full arithmetic with only the unit left', lazy.length === 0, lazy.map(([id]) => id));
}

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);
