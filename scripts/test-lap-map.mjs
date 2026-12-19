#!/usr/bin/env node
// Tests for Lap Map (learning-lab/lap-map/, Mathlete MTB, Geometry Unit 9:
// Coordinate Geometry): every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u9-coordinate-geometry.md),
// written out below and recomputed here with this file's own arithmetic (it
// doesn't import the spec's script or trust the model's numbers); every
// question in every lesson, every sheet of every practice space and every
// final round, through the kit's own checkers (accepts its answer and its
// exact root, lines in the form asked, traps give their own named codes and
// none equals the answer); the choice items (exactly one right option); the
// proof; the disclaimers; and the curriculum mapping.
//   node scripts/test-lap-map.mjs   (add -v to list every check)

const base = new URL('../learning-lab/lap-map/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const V = await kit('validate.js'), EQ = await kit('equation.js'), CG = await kit('congruence.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH, CARD_RESULTS, CARD_OK } = await import(new URL('logic/workbench.js', base));
const { LAB } = await import(new URL('lap-map.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const read = p => readFileSync(new URL(p, base), 'utf8');
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES || {})]);
const WINDOW = v => Math.max(0.01, Math.abs(v) * 0.016);   // a trap is kept outside 1.6% of its answer

// ---- this file's own arithmetic: exact fractions as [n, d], points as [x, y] numbers ----
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(Math.round(n), Math.round(d)) || 1; return [Math.round(n) / g, Math.round(d) / g]; };
const frText = ([n, d]) => (d === 1 ? String(n) : `${n}/${d}`);
const slope = (A, B) => (B[0] === A[0] ? null : fr(B[1] - A[1], B[0] - A[0]));
const perp = m => (m === null ? fr(0) : m[0] === 0 ? null : fr(-m[1], m[0]));
const dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
const mid = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
// y = mx + b through P with slope m (m = [n, d]); b = Py − m·Px, kept exact.
const lineThru = (P, m) => (m === null ? { x: P[0] } : { m, b: fr(P[1] * m[1] - m[0] * P[0], m[1]) });
const lineStr = L => (L.x !== undefined ? `x = ${L.x}` : L.m[0] === 0 ? `y = ${frText(L.b)}` : `y = ${frText(L.m)}x ${L.b[0] < 0 ? '-' : '+'} ${frText([Math.abs(L.b[0]), L.b[1]])}`);
const psStr = (L, P) => `y - ${P[1]} = ${frText(L.m)}(x - ${P[0]})`;
const nums = t => String(t).replace(/−/g, '-').replace(/(\d),(\d{3})/g, '$1$2');
const ptsIn = t => [...nums(t).matchAll(/\((-?\d+(?:\.\d+)?), (-?\d+(?:\.\d+)?)\)/g)].map(m => [Number(m[1]), Number(m[2])]);
const perim = P => P.reduce((s, p, i) => s + dist(p, P[(i + 1) % P.length]), 0);
// Most exact name of a quadrilateral, from its sides, slopes and angles (this file's own rules).
function quadName(P) {
  const v = P.map((p, i) => [P[(i + 1) % 4][0] - p[0], P[(i + 1) % 4][1] - p[1]]), cross = (a, b) => a[0] * b[1] - a[1] * b[0], dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = a => Math.hypot(...a);
  const par = [cross(v[0], v[2]) === 0, cross(v[1], v[3]) === 0], right = dot(v[0], v[1]) === 0, L = v.map(len), eq = (a, b) => near(a, b, 1e-9);
  if (par[0] && par[1]) return right ? (eq(L[0], L[1]) ? 'square' : 'rectangle') : eq(L[0], L[1]) ? 'rhombus' : 'parallelogram';
  if (par[0] || par[1]) return 'trapezoid';
  if ((eq(L[0], L[1]) && eq(L[2], L[3])) || (eq(L[1], L[2]) && eq(L[3], L[0]))) return 'kite';
  return 'none';
}
function slopesOnly(P) {
  const s = P.map((p, i) => slope(p, P[(i + 1) % 4])), same = (a, b) => (a === null || b === null ? a === b : a[0] === b[0] && a[1] === b[1]);
  const pairs = (same(s[0], s[2]) ? 1 : 0) + (same(s[1], s[3]) ? 1 : 0), isPerp = (a, b) => (a === null ? b && b[0] === 0 : b === null ? a[0] === 0 : a[0] * b[0] === -a[1] * b[1]);
  return pairs === 2 ? (isPerp(s[0], s[1]) ? 'rectangle' : 'parallelogram') : pairs === 1 ? 'trapezoid' : 'none';
}
const triName = (A, B, C) => {
  const s = [dist(A, B) ** 2, dist(B, C) ** 2, dist(C, A) ** 2].map(x => Math.round(x)).sort((a, b) => a - b);
  const sides = s[0] === s[2] ? 'equilateral' : s[0] === s[1] || s[1] === s[2] ? 'isosceles' : 'scalene';
  return [sides, s[0] + s[1] === s[2] ? 'right' : s[0] + s[1] > s[2] ? 'acute' : 'obtuse'];
};

// ---- 1. The model (A5), recomputed ----
const B = [150, 100], W1 = [330, 340], W2 = [810, 700], W3 = [1050, 380], W4 = [840, 100], LAPP = [B, W1, W2, W3, W4];
const J = mid(W1, W2), K = [J[0], 100], E = mid(B, W1);
const P_ = [154, 97], Q_ = [244, 217], R_ = [236, 223], S_ = [146, 103];
ok('The venue: B, W1–W4 as the spec gives them; the model agrees', [['B', B], ['W1', W1], ['W2', W2], ['W3', W3], ['W4', W4]].every(([n, p]) => M.PT_OF[n].map(Number).join() === p.join()));
ok('Lap sides 300, 600, 400, 350, 690 m; the map lap 2,340 m (d-lap)', LAPP.map((p, i) => dist(p, LAPP[(i + 1) % 5])).join() === '300,600,400,350,690' && perim(LAPP) === 2340 && M.LAP_LEN === 2340 && M.SIDES.map(s => Number(s.value)).join() === '300,600,400,350,690');
ok('J = midpoint of W1 and W2 = (570, 520); K = (570, 100) below it; E = midpoint of B and W1 = (240, 220)', J.join() === '570,520' && M.J.map(Number).join() === '570,520' && M.K.map(Number).join() === '570,100' && E.join() === '240,220' && M.E.map(Number).join() === '240,220');
ok('The short-track loop B → W1 → J → K → B: 300 + 300 + 420 + 420 = 1,440 m', dist(B, W1) + dist(W1, J) + dist(J, K) + dist(K, B) === 1440 && M.XCC_LEN === 1440 && M.XCC.map(p => p.map(Number).join()).join(' ') === [B, W1, J, K].map(p => p.join()).join(' '));
ok('L and E are 50 m and 150 m from B along the start straight (F10)', dist(B, M.L.map(Number)) === 50 && dist(B, E) === 150);
ok('The start box P (154, 97), Q (244, 217), R (236, 223), S (146, 103): a rectangle 150 m by 10 m, perimeter 320 m, centred on the straight', quadName([P_, Q_, R_, S_]) === 'rectangle' && dist(P_, Q_) === 150 && dist(Q_, R_) === 10 && perim([P_, Q_, R_, S_]) === 320
  && M.BOX_PTS.map(p => p.map(Number).join()).join(' ') === [P_, Q_, R_, S_].map(p => p.join()).join(' ') && M.BOX_PER === 320 && mid(P_, S_).join() === '150,100');
ok('J’s arrows (562, 514) and (578, 526): 10 m either side, midpoint J (F9); the short-track turn makes the arrows’ midpoint (566, 512), not J', dist([562, 514], J) === 10 && dist([578, 526], J) === 10 && mid([562, 514], [578, 526]).join() === '570,520'
  && M.ARROW_BEFORE.map(Number).join() === '562,514' && M.ARROW_AFTER.map(Number).join() === '578,526' && mid([562, 514], M.ARROW_XCC.map(Number)).join() === '566,512');
ok('The right angle at W2 (3/4 × −4/3 = −1), and W3W4 ∥ BW1 (both 4/3)', frText(slope(W1, W2)) === '3/4' && frText(slope(W2, W3)) === '-4/3' && frText(slope(W3, W4)) === '4/3' && frText(slope(B, W1)) === '4/3');
ok('The four crossings are on their sections and perpendicular to them (the model’s CROSSINGS)', M.CROSSINGS.length === 4 && M.CROSSINGS.every(([, p, Ln]) => { const x = Number(p[0]), y = Number(p[1]); return Ln.vertical ? Number(Ln.vertical) === x : near(Number(Ln.m) * x + Number(Ln.b), y); }));
ok('The model checks itself (MODEL_OK)', M.MODEL_OK === true);

// ---- 2. Every lesson item against the A10 table ----
const NUM = {   // A10: number items (and the traps A10 names)
  'd-real': [400], 'd-w1w2': [600], 'd-w3w4': [350, [490, 70]], 'd-w4b': [690], 'd-lap': [2340], 'd-xcc': [1440], 'd-box': [320, [160, 1500]], 'd-w1w3': [200 * Math.sqrt(13), [760]],
  'kc-d-1': [250], 'kc-d-2': [800], 'kc-d-3': [50], 's-bw1': [4 / 3], 's-w2w3': [-4 / 3], 's-perp': [-4 / 3], 'kc-s-1': [-24 / 7], 'kc-s-2': [7 / 24], 'l-med': [340, [460]],
  'c-product': [-1], 'c-diag': [10 * Math.sqrt(226)], 'c-midseg': [100 * Math.sqrt(13)]
};
const PTS = {   // A10: point and pair items (and the traps A10 names)
  'd-legs': [[480, 360]], 'm-arrows': [[570, 520]], 'm-fz': [[495, 100]], 'm-diag': [[195, 160]], 'm-qs': [[195, 160]], 'm-end-1': [[936, 228], [927, 216]], 'm-end-2': [[330, 340], [195, 160]], 'm-end-3': [[176, 143], [182, 138.5]],
  'm-announcer': [[240, 120]], 'kc-m-1': [[930, 540]], 'kc-m-2': [[682, 604], [694, 613]], 'kc-m-3': [[435, 100]], 'c-place-1': [[82, 126]], 'c-slopes': [[4 / 3, -3 / 4]], 'c-sides': [[150, 10]], 'kc-c-1': [[80, 8]]
};
const LINES = {   // A10: line items and their forms (traps A10 names)
  'l-start-si': ['y = 4/3x - 100', 'slope-intercept'], 'l-climb-ps': ['y - 340 = 3/4(x - 330)', 'point-slope'], 'l-w2w3': ['y = -4/3x + 1780', 'slope-intercept'], 'l-flat': ['y = 100'],
  'l-par': ['y = 4/3x - 1020', 'slope-intercept'], 'l-x1': ['y = -3/4x + 400', 'slope-intercept'], 'l-x2': ['y = 3/4x + 30', 'slope-intercept', ['y = -3/4x + 1290']], 'l-x3': ['x = 600'],
  'l-bis-2': ['y = 3x - 600', 'slope-intercept', ['y = -1/3x + 200', 'y = 3x - 400']], 'kc-l-1': ['x = 570'], 'kc-l-2': ['y = -3/4x + 1105', 'slope-intercept'], 'kc-l-3': ['x = 705']
};
const CHOICE = {   // A10: the right option of every choice item (a word or phrase it must contain)
  'd-why': 'perpendicular', 'd-longer': 'longer', 'm-bend': '(566, 512)', 'm-what': 'parallelogram', 's-flat': '0', 's-vert': 'undefined', 's-grade': 'north', 's-par': 'start straight', 's-right': '−1',
  's-class-1': 'trapezoid', 's-class-2': 'parallel', 'kc-s-3': 'right', 'l-bis-1': 'X₁', 'c-place-2': '(80, 8)', 'c-meets': '10 m wide', 'c-tri': 'Isosceles and acute', 'c-tri-2': 'Scalene and right',
  'c-quad': 'Square', 'kc-c-2': 'Rhombus', 'kc-c-3': '−1'
};
ok('Lesson items: 69 (20 number, 16 point or pair, 12 line, 20 choice, 1 proof), each in the A10 table', Object.keys(QQ).length === 69
  && Object.entries(QQ).every(([id, x]) => ({ number: NUM, fields: PTS, line: LINES, choice: CHOICE }[x.type] || { 'c-proof': 1 })[id]), Object.entries(QQ).filter(([id, x]) => !({ number: NUM, fields: PTS, line: LINES, choice: CHOICE }[x.type] || { 'c-proof': 1 })[id]).map(([id, x]) => [id, x.type]));
// The answers recomputed from the venue, not the table:
const RC = {
  'd-w1w2': dist(W1, W2), 'd-w3w4': dist(W3, W4), 'd-w4b': dist(W4, B), 'd-lap': perim(LAPP), 'd-box': perim([P_, Q_, R_, S_]), 'd-w1w3': dist(W1, W3), 's-bw1': 4 / 3, 's-w2w3': -4 / 3,
  'c-diag': dist(P_, R_), 'c-midseg': dist(mid(W2, W1), mid(W2, W3))   // the midsegment joining W2's two sides' midpoints
};
ok('Answers recomputed from the venue (sides, lap, box, W1W3, slopes, diagonal, midsegment) match the A10 table', Object.entries(RC).every(([id, w]) => near(NUM[id][0], w, 1e-9)), Object.entries(RC).filter(([id, w]) => !near(NUM[id][0], w, 1e-9)));
ok('Point answers recomputed: m-arrows J, m-fz midpoint of (345, 100) and (645, 100)?, m-diag mid(P, R), m-qs mid(Q, S), m-end-2 2E − B, c-place-1 R − P, kc-m-1 mid(W2, W3)', mid(P_, R_).join() === '195,160' && mid(Q_, S_).join() === '195,160'
  && [2 * E[0] - B[0], 2 * E[1] - B[1]].join() === '330,340' && [R_[0] - P_[0], R_[1] - P_[1]].join() === '82,126' && mid(W2, W3).join() === '930,540');
ok('Line answers recomputed: the start straight through B, the climb through W1, W2W3, the parallel through W4, X₁ through E, X₃ at (600, 100), the announcer’s line as the perpendicular bisector of L and F',
  lineStr(lineThru(B, slope(B, W1))) === 'y = 4/3x - 100' && lineStr(lineThru(W2, slope(W2, W3))) === 'y = -4/3x + 1780' && lineStr(lineThru(W4, slope(B, W1))) === 'y = 4/3x - 1020' && lineStr(lineThru(E, perp(slope(B, W1)))) === 'y = -3/4x + 400'
  && lineStr(lineThru([600, 100], perp(slope(W4, B)))) === 'x = 600' && lineStr(lineThru(mid(M.L.map(Number), M.FL.map(Number)), perp(slope(M.L.map(Number), M.FL.map(Number))))) === 'y = 3x - 600');

function checkCommon(id, x, where, errs) {
  // "undefined" is a word the lab uses (an undefined slope); as a leaked value it would sit in a point, a sum or a number.
  if (/NaN|Infinity|\[object|\(undefined|undefined[),]|= undefined\b|undefined m\b|\$\{/.test(JSON.stringify(x, (k, w) => (typeof w === 'function' ? 'fn' : w)) + x.prompt)) errs.push('NaN or undefined');
  if (!x.prompt || !Array.isArray(x.ideas) || !x.ideas.length) errs.push('prompt or ideas');
  if (!Array.isArray(x.hints) || x.hints.length !== 3 || !x.solution) errs.push('three hints and a solution');
  if (/\(\d{1,3},\d{3}, /.test(x.prompt)) errs.push('a thousands comma inside a point: ' + x.prompt);
}
function checkNumberItem(id, x, where, want) {
  const errs = []; checkCommon(id, x, where, errs);
  if (want !== undefined && !near(x.answer, want[0], 1e-9)) errs.push(`answer ${x.answer} ≠ ${want[0]}`);
  for (const s of [String(x.answer), x.answer.toFixed(2)]) if (!V.checkNumber(x, s).correct) errs.push('rejects ' + s);
  const exact = String(x.exact || '').split('≈')[0].trim();
  if (/√|\//.test(exact) && !V.checkNumber(x, nums(exact)).correct) errs.push('rejects its exact form ' + exact);
  for (const t of x.traps || []) {
    const r = V.checkNumber(x, String(t.value));
    if (r.correct) errs.push('trap accepted ' + t.value);
    if (r.code !== t.code) errs.push(`trap ${t.value} → ${r.code}, wants ${t.code}`);
    if (!codes.has(t.code)) errs.push('unnamed code ' + t.code);
    if (Math.abs(t.value - x.answer) <= WINDOW(x.answer)) errs.push('trap too close ' + t.value);
  }
  for (const t of (want && want[1]) || []) if (!(x.traps || []).some(u => near(u.value, t, 1e-6))) errs.push('missing A10 trap ' + t);
  ok(`${where} ${id}: well-formed, accepts ${x.answer} (and ${exact || 'its decimal'}); traps give their own named codes`, errs.length === 0, errs);
}
function checkFieldsItem(id, x, where, want) {
  const errs = []; checkCommon(id, x, where, errs);
  const ans = Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]));
  if (want && !x.fields.every((f, i) => near(f.answer, want[0][i], 1e-9))) errs.push(`answer ${x.fields.map(f => f.answer)} ≠ ${want[0]}`);
  if (!V.checkFields(x.fields, ans, x.comboTraps).correct) errs.push('rejects its own answer');
  if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, f.answer.toFixed(2)])), x.comboTraps).correct) errs.push('rejects two places');
  for (const t of x.comboTraps || []) {
    const r = V.checkFields(x.fields, Object.fromEntries(Object.entries(t.values).map(([k, v]) => [k, String(v)])), x.comboTraps);
    if (r.correct || r.code !== t.code) errs.push(`combo ${JSON.stringify(t.values)} → ${r.code}, wants ${t.code}`);
    if (!codes.has(t.code)) errs.push('unnamed code ' + t.code);
    if (x.fields.every(f => near(t.values[f.id], f.answer, WINDOW(f.answer)))) errs.push('combo equals the answer');
  }
  for (const f of x.fields) for (const t of f.traps || []) { if (!codes.has(t.code)) errs.push('unnamed code ' + t.code); if (Math.abs(t.value - f.answer) <= WINDOW(f.answer)) errs.push('trap too close ' + t.value); }
  if (want && want[1] && !(x.comboTraps || []).some(t => x.fields.every((f, i) => near(t.values[f.id], want[1][i], 1e-6)))) errs.push('missing A10 trap ' + want[1]);
  ok(`${where} ${id}: well-formed, accepts (${x.fields.map(f => f.answer).join(', ')}); every combined trap gives its own named code`, errs.length === 0, errs);
}
// A line in a different form from the one asked: slope-intercept ↔ point-slope.
const otherForm = (x, L) => {
  const P = x.point ? x.point.map(Number) : null;
  if (x.form === 'slope-intercept' && L.m) { const px = P || [0, 0]; const Pt = P || [10, (L.m[0] * 10 + L.b[0] * L.m[1] / L.b[1]) / L.m[1]]; return Number.isInteger(Pt[1]) ? psStr(L, Pt) : null; }
  if (x.form === 'point-slope') return lineStr(L);
  return null;
};
function checkLineItem(id, x, where, want) {
  const errs = []; checkCommon(id, x, where, errs);
  if (want && EQ.lineOf && !EQ.checkLine({ ...x, form: undefined }, want[0]).correct) errs.push(`answer ${x.answer} isn’t the A10 line ${want[0]}`);
  if (want && (x.form || undefined) !== want[1]) errs.push(`form ${x.form}, wants ${want[1]}`);
  if (!EQ.checkLine(x, x.answer).correct) errs.push('rejects its own answer ' + x.answer);
  const L = EQ.lineOf(x.answer, 'x', 'y'), mine = L.vertical ? { x: Number(L.vertical) } : { m: fr(L.m.n, L.m.d), b: fr(L.b.n, L.b.d) };
  if (x.form) { const o = otherForm(x, mine); if (o) { const r = EQ.checkLine(x, o); if (r.correct || r.code !== 'unreadable') errs.push(`the other form ${o} → ${r.code} (wants “right line, wrong form”, not counted)`); } }
  else { const swapped = x.answer.replace(/^(\w) = (.*)$/, '$2 = $1'); if (!EQ.checkLine(x, swapped).correct) errs.push('rejects the same line written the other way round: ' + swapped); }
  for (const t of x.traps || []) {
    const r = EQ.checkLine({ ...x, form: undefined }, t.eq);
    if (r.correct) errs.push('trap is the answer ' + t.eq);
    else if (r.code !== t.code) errs.push(`trap ${t.eq} → ${r.code}, wants ${t.code}`);
    if (!codes.has(t.code)) errs.push('unnamed code ' + t.code);
  }
  for (const t of (want && want[2]) || []) if (!(x.traps || []).some(u => EQ.checkLine({ ...x, form: undefined, answer: u.eq }, t).correct)) errs.push('missing A10 trap ' + t);
  ok(`${where} ${id}: accepts ${x.answer}${x.form ? ' in ' + x.form + ' form, and calls the other form the right line in the wrong form' : ' either way round'}; traps give their own named codes`, errs.length === 0, errs);
}
function checkChoiceItem(id, x, where, want) {
  const errs = [], texts = x.options.map(o => o.text); checkCommon(id, x, where, errs);
  if (x.options.filter(o => o.correct).length !== 1) errs.push('exactly one right option');
  if (new Set(texts).size !== texts.length) errs.push('repeated option');
  if (x.options.length < 3) errs.push('fewer than three options');
  for (const o of x.options) { const r = V.checkChoice(x.options, o.id); if (r.correct !== !!o.correct) errs.push('checker disagrees on ' + o.text); if (!o.correct && !codes.has(o.code)) errs.push('unnamed code ' + o.code); }
  const right = x.options.find(o => o.correct)?.text || '';
  if (want !== undefined && !right.toLowerCase().includes(String(want).toLowerCase())) errs.push(`right option “${right}” lacks “${want}”`);
  ok(`${where} ${id}: one right option of ${x.options.length}${want !== undefined ? ' (' + want + ')' : ''}, every wrong one a named misconception`, errs.length === 0, errs);
}
for (const [id, x] of Object.entries(QQ)) {
  if (x.type === 'number') checkNumberItem(id, x, 'Lesson', NUM[id]);
  else if (x.type === 'fields') checkFieldsItem(id, x, 'Lesson', PTS[id]);
  else if (x.type === 'line') checkLineItem(id, x, 'Lesson', LINES[id]);
  else if (x.type === 'choice') checkChoiceItem(id, x, 'Lesson', CHOICE[id]);
}
{ const x = QQ['c-proof'], right = Object.fromEntries(x.rows.map((r, i) => [i, r.blank ? r.reason : null]).filter(([, v]) => v !== null)), blanks = Object.keys(right);
  const wrongPick = x.bank.find(b => !x.rows.some(r => r.blank && (r.reason === b || (r.accept || []).includes(b))));
  const bad = CG.checkProof(x, { ...right, [blanks[0]]: wrongPick });
  const trapCodes = x.rows.flatMap(r => Object.values(r.traps || {}).map(t => t[0]));
  ok('Lesson c-proof: the proof accepts its reasons, refuses a wrong reason with a named code, and every reason in the bank is distinct', CG.checkProof(x, right).correct && !bad.correct && codes.has(bad.code) && trapCodes.every(c => codes.has(c)) && codes.has(x.defaultCode) && new Set(x.bank).size === x.bank.length && x.bank.length === 7 && blanks.length >= 2,
    { right: CG.checkProof(x, right), bad, trapCodes, bank: x.bank }); }

// ---- 3. Practice: every sheet of every space, recomputed from its own prompt ----
const SIZES = { lap: 28, arrows: 24, headings: 15, crossings: 56, 'start-box': 20 };
const SPACE = { lap: [28, 12], arrows: [15, 24], headings: [15, 15], crossings: [56, 56], 'start-box': [20] };   // A10: the nine spaces
const expectP = {
  'p-d-dist': x => { const [a, b] = ptsIn(x.prompt); return dist(a, b); },
  'p-d-perim': x => perim(ptsIn(x.prompt)),
  'p-m-mid': x => { const [a, b] = ptsIn(x.prompt); return mid(a, b); },
  'p-m-end': x => { const [j, a] = ptsIn(x.prompt); return [2 * j[0] - a[0], 2 * j[1] - a[1]]; },
  'p-s-slope': x => { const [a, b] = ptsIn(x.prompt); const m = slope(a, b); return m[0] / m[1]; },
  'p-s-perp': x => { const [a, b] = ptsIn(x.prompt); const m = perp(slope(a, b)); return m[0] / m[1]; },
  'p-l-line': x => { const m = nums(x.prompt).match(/slope (-?\d+(?:\/\d+)?)/)[1].split('/').map(Number), [P] = ptsIn(x.prompt); return lineStr(lineThru(P, fr(m[0], m[1] || 1))); },
  'p-l-perp': x => { const L = EQ.lineOf(nums(x.prompt).match(/equation (y = [^.]+?)\. /)[1], 'x', 'y'), [P] = ptsIn(x.prompt); return lineStr(lineThru(P, perp(L.vertical ? null : fr(L.m.n, L.m.d)))); },
  'p-c-class': x => quadName(ptsIn(x.prompt))
};
for (const [mid_, p] of Object.entries(Q.PRACTICE)) {
  const errs = [], seen = new Set();
  for (let n = 0; n < p.count; n++) {
    const X = p.questions(n);
    for (const id of p.ids) {
      const x = X[id], want = expectP[id](x);
      seen.add(id + ':' + x.prompt);
      if (x.hints?.length !== 3 || !x.solution || /NaN|undefined/.test(x.prompt + x.solution)) errs.push(`#${n} ${id} text`);
      if (x.type === 'number') { if (!near(x.answer, want, 1e-9)) errs.push(`#${n} ${id} ${x.answer} ≠ ${want}`); if (!V.checkNumber(x, String(x.answer)).correct || !V.checkNumber(x, x.answer.toFixed(2)).correct) errs.push(`#${n} ${id} rejects its answer`);
        for (const t of x.traps || []) { const r = V.checkNumber(x, String(t.value)); if (r.correct || r.code !== t.code || !codes.has(t.code) || Math.abs(t.value - x.answer) <= WINDOW(x.answer)) errs.push(`#${n} ${id} trap ${t.value} ${t.code} → ${r.code}`); } }
      else if (x.type === 'fields') { if (!x.fields.every((f, i) => near(f.answer, want[i], 1e-9)) || !want.every(Number.isInteger)) errs.push(`#${n} ${id} (${x.fields.map(f => f.answer)}) ≠ (${want}) or not whole`);
        if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)])), x.comboTraps).correct) errs.push(`#${n} ${id} rejects its answer`);
        for (const t of x.comboTraps || []) { const r = V.checkFields(x.fields, Object.fromEntries(Object.entries(t.values).map(([k, v]) => [k, String(v)])), x.comboTraps); if (r.correct || r.code !== t.code || !codes.has(t.code)) errs.push(`#${n} ${id} combo ${JSON.stringify(t.values)} → ${r.code}`); }
        if (id === 'p-m-end') { const [j, a] = ptsIn(x.prompt); if (dist(j, a) !== 10) errs.push(`#${n} arrow not 10 m`); } }
      else if (x.type === 'line') { if (!EQ.checkLine(x, want).correct) errs.push(`#${n} ${id} rejects this file’s ${want} (answer ${x.answer})`); if (!EQ.checkLine(x, x.answer).correct) errs.push(`#${n} ${id} rejects its own answer`);
        for (const t of x.traps || []) { const r = EQ.checkLine({ ...x, form: undefined }, t.eq); if (r.correct || r.code !== t.code || !codes.has(t.code)) errs.push(`#${n} ${id} trap ${t.eq} → ${r.code}`); }
        const L = EQ.lineOf(x.answer, 'x', 'y'); if (!L.vertical && L.b.d !== 1) errs.push(`#${n} ${id} intercept not whole`); }
      else if (x.type === 'choice') { const r = x.options.filter(o => o.correct); if (r.length !== 1 || new Set(x.options.map(o => o.text)).size !== x.options.length) errs.push(`#${n} ${id} options`);
        if (!r[0] || !r[0].text.toLowerCase().includes(want)) errs.push(`#${n} ${id} right “${r[0] && r[0].text}”, this file says ${want}`); if (x.options.some(o => !o.correct && !codes.has(o.code))) errs.push(`#${n} ${id} unnamed code`); }
    }
  }
  ok(`Practice “${p.button || mid_}”: all ${p.count} sheets are right by this file’s arithmetic, accept their answer, and every trap gives its own named code`, errs.length === 0, errs.slice(0, 8));
  // A lesson's two spaces differ in size (28 distances, 12 loops): the smaller one repeats, so count distinct items per space.
  const distinct = p.ids.map(id => [...seen].filter(k => k.startsWith(id + ':')).length);
  ok(`Practice “${p.button || mid_}”: ${SIZES[mid_]} sheets; each space’s items are distinct (${p.ids.map((id, j) => id + ' ' + distinct[j]).join(', ')})`, p.count === SIZES[mid_] && distinct.join() === SPACE[mid_].join(), [p.count, distinct]);
}
ok('The practice spaces have the spec’s sizes (28, 12, 15, 24, 15, 15, 56, 56, 20)', M.P_DIST.length === 28 && M.P_PERIM.length === 12 && M.P_PAIRS.length === 15 && M.P_END.length === 24 && M.P_LINE.length === 56 && M.P_PERP.length === 56 && M.P_CLASS.length === 20,
  [M.P_DIST.length, M.P_PERIM.length, M.P_PAIRS.length, M.P_END.length, M.P_LINE.length, M.P_PERP.length, M.P_CLASS.length]);
ok('Every generated pad has the name it was built as (this file’s classifier)', M.P_CLASS.every(([name, quad]) => quadName(quad.map(p => p.map(Number))) === name), M.P_CLASS.filter(([name, quad]) => quadName(quad.map(p => p.map(Number))) !== name));

// ---- 4. The final, rounds A–D (A10 table, written out) ----
const SPEC = {
  A: { dist: [[120, 60], [600, 260], 520], perim: [[[400, 100], [481, 208], [337, 316]], 540], pyth: [[200, 150], [520, 390], '√(320² + 240²)'], mid: [[230, 470], [610, 90], [420, 280]], end: [[450, 300], [456, 308], [444, 292]],
    centre: [[[300, 200], [360, 280], [328, 304], [268, 224]], [314, 252]], slope: [[100, 300], [580, 500], '5/12'], perp: [[80, 150], '-8/15'], cls: [[[100, 100], [220, 260], [140, 320], [20, 160]], 'rectangle'],
    si: [[200, 50], [3, 4], 'y = 3/4x - 100'], lperp: [[2, 1], [100, 300], 'y = -1/2x + 350'], bis: [[100, 200], [300, 300], 'y = -2x + 650'], place: [[[230, 140], [350, 300], [310, 330], [190, 170]], [80, 190]],
    prove: [[100, 600], [200, 100], [680, 300], 260], classify: [[[300, 100], [420, 260], [300, 500], [180, 260]], 'kite'] },
  B: { dist: [[90, 610], [390, 210], 500], perim: [[[400, 100], [508, 244], [316, 388]], 720], pyth: [[640, 90], [160, 290], '√((−480)² + 200²)'], mid: [[150, 620], [470, 300], [310, 460]], end: [[630, 410], [638, 416], [622, 404]],
    centre: [[[500, 320], [740, 140], [800, 220], [560, 400]], [650, 270]], slope: [[90, 600], [330, 150], '-15/8'], perp: [[210, 200], '-21/20'], cls: [[[100, 100], [400, 100], [500, 300], [200, 300]], 'parallelogram'],
    si: [[120, 300], [-5, 4], 'y = -5/4x + 450'], lperp: [[-3, 5], [300, 600], 'y = 5/3x + 100'], bis: [[40, 80], [200, 200], 'y = -4/3x + 300'], place: [[[500, 220], [740, 40], [800, 120], [560, 300]], [300, -100]],
    prove: [[400, 50], [150, 150], [0, 510], 195], classify: [[[200, 100], [440, 280], [260, 520], [20, 340]], 'square'] },
  C: { dist: [[700, 150], [400, 870], 780], perim: [[[400, 100], [535, 280], [295, 460]], 900], pyth: [[110, 520], [380, 160], '√(270² + (−360)²)'], mid: [[90, 140], [530, 360], [310, 250]], end: [[300, 520], [294, 528], [306, 512]],
    centre: [[[200, 500], [200, 620], [260, 620], [260, 500]], [230, 560]], slope: [[400, 100], [470, 340], '24/7'], perp: [[-120, 50], '12/5'], cls: [[[100, 100], [500, 100], [400, 300], [200, 300]], 'trapezoid'],
    si: [[90, 10], [2, 3], 'y = 2/3x - 50'], lperp: [[4, 1], [80, 200], 'y = -1/4x + 220'], bis: [[500, 100], [300, 500], 'y = 1/2x + 100'], place: [[[620, 380], [620, 470], [608, 470], [608, 380]], [-12, 90]],
    prove: [[50, 50], [100, 500], [340, 950], 255], classify: [[[100, 100], [400, 100], [580, 340], [280, 340]], 'rhombus'] },
  D: { dist: [[60, 90], [510, 330], 510], perim: [[[400, 100], [550, 300], [70, 660]], 1500], pyth: [[300, 700], [1020, 400], '√(720² + (−300)²)'], mid: [[700, 80], [260, 540], [480, 310]], end: [[720, 260], [728, 254], [712, 266]],
    centre: [[[700, 300], [820, 390], [760, 470], [640, 380]], [730, 385]], slope: [[100, 500], [600, 380], '-6/25'], perp: [[200, -90], '20/9'], cls: [[[100, 100], [400, 150], [350, 400], [50, 250]], 'none'],
    si: [[400, 700], [-3, 2], 'y = -3/2x + 1300'], lperp: [[-2, 7], [140, 100], 'y = 7/2x - 390'], bis: [[100, 100], [100, 400], 'y = 250'], place: [[[150, 610], [90, 530], [250, 410], [310, 490]], [100, -200]],
    prove: [[600, 100], [500, 150], [290, 870], 375], classify: [[[100, 200], [260, 80], [350, 200], [190, 320]], 'rectangle'] }
};
ok('Final: 15 items, three per lesson, pass mark 12, first try, four rounds', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && LAB.final.passMark === 12 && LAB.final.firstTry === true && LAB.final.sets === 4 && Q.FINAL_SETS.length === 4
  && ['f-d-', 'f-m-', 'f-s-', 'f-l-', 'f-c-'].every(p => Q.FINAL_IDS.filter(id => id.startsWith(p)).length === 3));
const lessonNums = Object.values(NUM).map(v => v[0]);
['A', 'B', 'C', 'D'].forEach((k, i) => {
  const X = Q.finalQuestions(i + 1), R = SPEC[k], errs = [];
  // This file's own recomputation of the A10 row from the round's inputs:
  if (dist(R.dist[0], R.dist[1]) !== R.dist[2]) errs.push('dist');
  if (perim(R.perim[0]) !== R.perim[1]) errs.push('perim');
  if (mid(R.mid[0], R.mid[1]).join() !== R.mid[2].join()) errs.push('mid');
  if ([2 * R.end[0][0] - R.end[1][0], 2 * R.end[0][1] - R.end[1][1]].join() !== R.end[2].join() || dist(R.end[0], R.end[1]) !== 10) errs.push('end');
  if (mid(R.centre[0][0], R.centre[0][2]).join() !== R.centre[1].join() || quadName(R.centre[0]) !== 'rectangle') errs.push('centre');
  if (frText(slope(R.slope[0], R.slope[1])) !== R.slope[2]) errs.push('slope');
  if (frText(perp(fr(R.perp[0][1], R.perp[0][0]))) !== R.perp[1]) errs.push('perp');
  if (slopesOnly(R.cls[0]) !== R.cls[1]) errs.push('class ' + slopesOnly(R.cls[0]));
  if (lineStr(lineThru(R.si[0], fr(...R.si[1]))) !== R.si[2]) errs.push('si ' + lineStr(lineThru(R.si[0], fr(...R.si[1]))));
  if (lineStr(lineThru(R.lperp[1], perp(fr(...R.lperp[0])))) !== R.lperp[2]) errs.push('lperp ' + lineStr(lineThru(R.lperp[1], perp(fr(...R.lperp[0])))));
  if (lineStr(lineThru(mid(R.bis[0], R.bis[1]), perp(slope(R.bis[0], R.bis[1])))) !== R.bis[2]) errs.push('bis ' + lineStr(lineThru(mid(R.bis[0], R.bis[1]), perp(slope(R.bis[0], R.bis[1])))));
  if ([R.place[0][2][0] - R.place[0][0][0], R.place[0][2][1] - R.place[0][0][1]].join() !== R.place[1].join() || quadName(R.place[0]) !== 'rectangle') errs.push('place');
  if (dist(mid(R.prove[0], R.prove[1]), mid(R.prove[0], R.prove[2])) !== R.prove[3] || dist(R.prove[1], R.prove[2]) !== 2 * R.prove[3]) errs.push('prove');
  if (quadName(R.classify[0]) !== R.classify[1]) errs.push('classify ' + quadName(R.classify[0]));
  ok(`Final round ${k}: every A10 value recomputed by this file from the round’s numbers`, errs.length === 0, errs);
  // The lab's round against the A10 row:
  const got = [], want = [];
  const cmp = (id, g, w) => { got.push([id, g]); want.push([id, w]); return String(g) === String(w); };
  const right = id => X[id].options.find(o => o.correct).text;
  const lab = [
    cmp('f-d-dist', X['f-d-dist'].answer, R.dist[2]) && ptsIn(X['f-d-dist'].prompt).flat().join() === [R.dist[0], R.dist[1]].flat().join(),
    cmp('f-d-perim', X['f-d-perim'].answer, R.perim[1]),
    cmp('f-d-pyth', right('f-d-pyth'), R.pyth[2]),
    cmp('f-m-mid', X['f-m-mid'].fields.map(f => f.answer).join(), R.mid[2].join()),
    cmp('f-m-end', X['f-m-end'].fields.map(f => f.answer).join(), R.end[2].join()),
    cmp('f-m-centre', X['f-m-centre'].fields.map(f => f.answer).join(), R.centre[1].join()),
    near(X['f-s-slope'].answer, eval(R.slope[2].replace(/(-?\d+)\/(\d+)/, '$1/$2'))) && cmp('f-s-slope', nums(X['f-s-slope'].exact), R.slope[2]),
    cmp('f-s-perp', nums(X['f-s-perp'].exact), R.perp[1]),
    R.cls[1] === 'none' ? /no parallel|neither|none/i.test(right('f-s-class')) : right('f-s-class').toLowerCase().includes(R.cls[1]),
    EQ.checkLine(X['f-l-si'], R.si[2]).correct, EQ.checkLine(X['f-l-perp'], R.lperp[2]).correct, EQ.checkLine({ ...X['f-l-bis'], form: undefined }, R.bis[2]).correct,
    cmp('f-c-place', X['f-c-place'].fields.map(f => f.answer).join(), R.place[1].join()),
    cmp('f-c-prove', X['f-c-prove'].answer, R.prove[3]),
    right('f-c-classify').toLowerCase().includes(R.classify[1])
  ];
  ok(`Final round ${k}: the lab’s fifteen answers are the A10 row`, lab.every(Boolean), { failing: lab.map((b, j) => (b ? null : Q.FINAL_IDS[j])).filter(Boolean), got, want });
  for (const id of Q.FINAL_IDS) {
    const x = X[id];
    if (x.type === 'number') checkNumberItem(id, x, `Final ${k}`);
    else if (x.type === 'fields') checkFieldsItem(id, x, `Final ${k}`);
    else if (x.type === 'line') checkLineItem(id, x, `Final ${k}`);
    else if (x.type === 'choice') checkChoiceItem(id, x, `Final ${k}`);
  }
  const fl = X['f-l-perp'];
  ok(`Final round ${k}: f-l-perp traps are the parallel line through the point, the reciprocal slope and the negated slope`, (fl.traps || []).length >= 3 && ['par-for-perp', 'reciprocal-only', 'negative-only'].every(c => fl.traps.some(t => t.code === c)), fl.traps);
  const fnums = Q.FINAL_IDS.filter(id => X[id].type === 'number').map(id => X[id].answer);
  ok(`Final round ${k}: no number answer repeats a lesson answer`, fnums.every(a => !lessonNums.some(l => near(l, a, 1e-9))), fnums);
});
ok('Across the rounds, f-s-class and f-c-classify each have four different answers', new Set(['A', 'B', 'C', 'D'].map(k => SPEC[k].cls[1])).size === 4 && new Set(['A', 'B', 'C', 'D'].map(k => SPEC[k].classify[1])).size === 4);

// ---- 5. Kinds, missions, workbench, speech, tools ----
const kinds = Q.questionKinds();
ok('98 question kinds: 69 checked lesson items, 5 written answers, 15 final, 9 practice; all lowercase', Object.keys(kinds).length === 98 && Object.keys(Q.WRITTEN).length === 5 && Object.keys(Q.WRITTEN).every(id => kinds[id])
  && Object.keys(kinds).filter(k => k.startsWith('f-')).length === 15 && Object.keys(kinds).filter(k => k.startsWith('p-')).length === 9 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)), Object.keys(kinds).length);
const allIdeas = new Set(Object.values(kinds).flat()), skills = Object.values(Q.TOPICS).flat();
ok('Every one of the 15 skills is practised, and each lesson’s skills are on the final', skills.length === 15 && skills.every(i => allIdeas.has(i)) && Object.values(Q.TOPICS).every(ids => Q.FINAL_IDS.some(f => kinds[f].some(i => ids.includes(i)))));
ok('Five missions in story order with their badges (the topic names); graded ids are real items; every lesson item graded once',
  LAB.missions.map(m => m.id).join() === 'lap,arrows,headings,crossings,start-box' && LAB.missions.map(m => m.badge).join() === 'Distance Formula,Midpoint Formula,Slope Review,Equations of Lines,Coordinate Proofs'
  && LAB.missions.every(m => m.graded.every(id => QQ[id])) && LAB.missions.flatMap(m => m.graded).length === 69 && new Set(LAB.missions.flatMap(m => m.graded)).size === 69, LAB.missions.map(m => [m.id, m.badge, m.graded.length]));
ok('Every lesson item and written answer is shown on its lesson page (lap-map.js names each id)', (t => [...Object.keys(QQ), ...Object.keys(Q.WRITTEN)].every(id => t.includes(`'${id}'`)))(read('lap-map.js')));
ok('The workbench has 15 cards, each with a simple and an advanced side', Object.keys(WORKBENCH).length === 15 && Object.values(WORKBENCH).every(w => w.simple && w.advanced));
// Review I1: a card's example never shows a graded answer. Every graded answer (lessons, every practice sheet, every final round) against every card result.
const gNums = [], gPts = new Set(), gLines = new Set(), gNames = new Set();
const takeG = x => { if (!x || !x.type) return;
  if (x.type === 'number') gNums.push(Number(x.answer));
  if (x.type === 'fields') { if (x.fields.length === 2 && x.fields[0].id === 'x') gPts.add(x.answer.map(Number).join()); else x.fields.forEach(f => gNums.push(Number(f.answer))); }
  if (x.type === 'line') gLines.add(x.exact);
  if (x.type === 'choice') gNames.add(x.options.find(o => o.correct).text.toLowerCase()); };
Object.values(QQ).forEach(takeG);
for (const p of Object.values(Q.PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); p.ids.forEach(id => takeG(X[id])); }
for (let r = 1; r <= Q.FINAL_SETS.length; r++) { const X = Q.finalQuestions(r); Q.FINAL_IDS.forEach(id => takeG(X[id])); }
const cardHits = [...CARD_RESULTS.nums.filter(v => gNums.some(g => near(g, v, 0.005))), ...CARD_RESULTS.points.filter(p => gPts.has(p.join())), ...CARD_RESULTS.lines.filter(l => gLines.has(l)),
  // a single shape name ("rectangle") is every classifying card's vocabulary, so names are compared as whole verdicts (the triangle's "isosceles and obtuse"); the figures themselves are new (their points above)
  ...CARD_RESULTS.names.filter(t => t.includes(',')).map(t => t.replace(', ', ' and ')).filter(t => gNames.has(t))];
ok(`No workbench card’s result is a graded answer (${CARD_RESULTS.nums.length + CARD_RESULTS.points.length + CARD_RESULTS.lines.length + CARD_RESULTS.names.length} card results against ${gNums.length + gPts.size + gLines.size + gNames.size} graded answers)`, cardHits.length === 0 && gNums.length > 50 && gPts.size > 50, cardHits);
ok('The cards’ paddock checks out: a rectangle, a right angle at C₂, shared diagonal midpoints, an equidistant bisector point, the crossing through its point', CARD_OK);
ok('No card example uses a venue section, stake or crossing that a graded item asks about (the cards work in the fictional paddock)', Object.values(WORKBENCH).filter(w => w !== WORKBENCH.grid).every(w => /fictional/.test(w.simple.example) && !/\b(W[1-4]|E|J|K|M|P|Q|R|S|X₁)\b/.test(w.simple.example + ' ' + w.advanced.sub)),
  Object.entries(WORKBENCH).filter(([k, w]) => k !== 'grid' && !/fictional/.test(w.simple.example)).map(([k]) => k));
ok('LAB: root class lapmap, final “Unit 9 Final”, extension Unit 9 Report', /\blapmap\b/.test(LAB.rootClass) && LAB.final.title === 'Unit 9 Final' && LAB.extension.title === 'Unit 9 Report');
ok('Speech: √ is read as words, ⟂ as “perpendicular to”, and no symbol is left for a screen reader', (s => !/[√⟂]/.test(s) && /square root/.test(s) && /perpendicular/.test(s))(Q.say('200√13 m, X₁ ⟂ the straight')), Q.say('200√13 m, X₁ ⟂ the straight'));
ok('Every misconception code in A8 is named (61; real-grid-digits dropped, review N7), and every slip group’s codes are real codes', Object.keys(Q.MISCONCEPTIONS).length >= 61 && !('real-grid-digits' in Q.MISCONCEPTIONS) && Object.values(Q.MISCONCEPTIONS).every(m => typeof m === 'string' ? m.length > 5 : !!(m && (m.label || m.text || m.message)))
  && Object.values(Q.SLIP_GROUPS).every(g => g.codes.every(c => codes.has(c))), Object.keys(Q.MISCONCEPTIONS).length);
const toolSrc = read('components/labs.js');
ok('The five tools save their settings under grid, arrows, probe, cross and bench (the report’s “tools used”)', ['grid', 'arrows', 'probe', 'cross', 'bench'].every(k => toolSrc.includes(`P.getData('${k}'`) && toolSrc.includes(`P.setData('${k}'`)));
ok('The crossing tool’s 10 m steps are whole on every lap section (so every crossing point it shows is exact)', ['start', 'climb', 'desc1', 'desc2', 'bottom'].every(id => { const s = M.SECTION_OF[id], a = M.PT_OF[s.a].map(Number), b = M.PT_OF[s.b].map(Number), d = dist(a, b); return Number.isInteger(d / 10) && Number.isInteger((b[0] - a[0]) / d * 10) && Number.isInteger((b[1] - a[1]) / d * 10); }));
ok('No point is written with a thousands comma inside it, anywhere a student sees one', !/\(\d{1,3},\d{3}, /.test(JSON.stringify(QQ) + JSON.stringify(Q.finalQuestions(1)) + JSON.stringify(Q.finalQuestions(3))) && M.PT([1050, 380]) === '(1050, 380)');

// ---- 6. Disclaimers (B6) and the sport's limits ----
const plain = t => t.replace(/[‘’]/g, "'");
const B6 = ["The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI's real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn't affiliated with the UCI or any event.",
  'Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map.',
  "This lab practises coordinate geometry. It isn't guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules.",
  "This placement rule is the lab's model, not a UCI rule."];
ok('The four B6 disclaimers, word for word; DISCLAIMERS is strings 1–3', plain(M.FICTION_NOTE) === B6[0] && plain(M.MAP_NOTE) === B6[1] && plain(M.SAFETY_NOTE) === B6[2] && plain(M.MODEL_NOTE) === B6[3] && M.DISCLAIMERS.length === 3 && M.DISCLAIMERS.every((t, i) => plain(t) === B6[i]));
ok('The officials note, word for word', M.OFFICIALS_NOTE === 'Every placement on this map is checked by the race officials before race day.');
const labSrc = read('lap-map.js'), sheetSrc = read('components/sheet.js');
ok('Strings 1–3 on the opening; all four and the officials note on the Unit 9 Report (review N2); string 2 beside the lap total; string 4 beside the feed zone, the crossing tool, and the medical post and announcer’s line',
  /const opening = [^\n]*\[FICTION_NOTE, MAP_NOTE, SAFETY_NOTE\]/.test(labSrc) && /\[\.\.\.DISCLAIMERS, MODEL_NOTE, OFFICIALS_NOTE\]/.test(sheetSrc) && /Qs\(ctx, \['d-lap'\]\), notes\(MAP_NOTE\)/.test(labSrc)
  && /Qs\(ctx, \['m-fz'\]\), notes\(MODEL_NOTE\)/.test(labSrc) && /crossingTool\(ctx\)\), notes\(MODEL_NOTE\)/.test(labSrc) && /'l-med', 'l-bis-2'\]\), notes\(MODEL_NOTE\)/.test(labSrc) && /notes\(MODEL_NOTE\)/.test(toolSrc));
ok('No course-safety or course-design instructions in the questions (you should mark, how to lay out, we recommend)', !/\b(you should (mark|lay out|build|place)|how to (lay out|mark|build) a (real )?course|we recommend)\b/i.test(JSON.stringify(QQ)));
ok('Sources: six references, all https', M.REFS.length === 6 && M.REFS.every(([t, u]) => t && /^https:\/\//.test(u)), M.REFS.map(r => r[1]));
ok('The crew is fictional and named as such: Fallow Ridge Racing, Marisol Quint, Dev Halloran', M.CREW.org === 'Fallow Ridge Racing' && M.CREW.designer === 'Marisol Quint' && M.CREW.lead === 'Dev Halloran' && /fictional/i.test(read('lap-map.js').slice(0, 800)));

// ---- 7. Curriculum mapping ----
const act = ACTIVITIES.find(a => a.id === 'lap-map');
ok('Activity: lab, live, home geo.distance-formula, route learning-lab/lap-map/, MTB, leads on the other four Unit 9 topics', act && act.type === 'lab' && act.status === 'live' && act.home === 'geo.distance-formula' && act.route === 'learning-lab/lap-map/' && (act.sport || 'mtb') === 'mtb'
  && JSON.stringify(act.leadsOn) === JSON.stringify(['geo.midpoint-formula', 'geo.slope-review', 'geo.equations-of-lines', 'geo.coordinate-proofs']));
ok('Stages: the five topics open their lessons (#lap, #arrows, #headings, #crossings, #start-box) with their topic names', act && JSON.stringify(Object.fromEntries(Object.entries(act.stages).map(([k, s]) => [k, [s.route, s.label]]))) === JSON.stringify({ 'geo.distance-formula': ['lap', 'Lesson 1: Distance Formula'], 'geo.midpoint-formula': ['arrows', 'Lesson 2: Midpoint Formula'], 'geo.slope-review': ['headings', 'Lesson 3: Slope Review'], 'geo.equations-of-lines': ['crossings', 'Lesson 4: Equations of Lines'], 'geo.coordinate-proofs': ['start-box', 'Lesson 5: Coordinate Proofs'] }));
const curText = readFileSync(new URL('../content/classes/curriculum.mjs', import.meta.url), 'utf8');
ok('Tracking: gameId lap-map, all 98 kinds mapped, the 15 skills each under its own topic and listed in the curriculum', act && act.tracking.gameId === 'lap-map' && Object.keys(act.tracking.questions).length === 98 && act.skills.length === 15
  && act.skills.every(s => { const [course, topic, idea] = s.split('.'); return course === 'geo' && Q.TOPICS['geo.' + topic]?.includes(idea) && curText.includes(`'${idea}:`); }), act && act.skills);
const mapTheLine = ACTIVITIES.find(a => a.id === 'slope-lab');
ok('The slope-lab (Linear Relationships) keeps its geo.slope-review stage and is still listed (this lab replaces nothing)', mapTheLine && mapTheLine.stages['geo.slope-review'] && mapTheLine.listed !== false);
const HOOKS = ['Straight-line distance between two points on a trail map grid.', 'Race rules put an arrow 10 m before and 10 m after each junction, so on a straight the junction is their midpoint.', 'Trail grade is slope: rise over run.',
  'A spectator crossing drawn straight across a race course is a perpendicular line, and it has an equation on the map.', "Four stakes mark a race's start box. Their coordinates can prove it's a rectangle big enough for the rules."];
ok('The B1 hooks are on the Unit 9 topics, word for word (two kept, three new)', HOOKS.every(h => plain(curText).includes(h)) && !curText.includes('Where to put an aid station halfway'));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
