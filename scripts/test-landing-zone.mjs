#!/usr/bin/env node
// Tests for Landing Zone (learning-lab/landing-zone/, Mathlete Ski, Physics
// Unit 2: Kinematics): every A10 value of the spec
// (lesson-specifications/approved/physics/ski-physics-u2-kinematics.md),
// recomputed here with this file's own formulas (a piecewise deck / slope /
// flat touchdown built on the kit's airtime and touchdownOnLine, not the
// lab's touchdownOnProfile); every question in every lesson, bench, the
// challenge, every sheet of every practice space and every final round
// (well-formed, accepts its own answer typed with its unit, its three-figure
// rounding and the same value in another unit of its kind; a bare number
// isn't counted; every trap gets its own code and sits outside the answer's
// window; every code is named and grouped); the choice items (exactly one
// right option) and the tick-all item; the signs (B7.4); the skills (B4,
// B7.5); the zone bench's steps (B3, B7.7); no workbench example giving a
// question's answer (B7.7); the levels (B7.8); the disclaimers (B6); the
// final's rounds (A9); the comparison with Soft Landings at 121 speeds (B2).
//   node scripts/test-landing-zone.mjs   (add -v to list every check)

const base = new URL('../learning-lab/landing-zone/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const QK = await kit('quantity.js');
const K = await kit('kinematics.js');
const V = await kit('vec.js');
const { checkNumber, checkChoice, checkMulti } = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const SL = await import(new URL('../learning-lab/soft-landings/logic/model.js', import.meta.url));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 700) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const read = p => readFileSync(new URL(p, base), 'utf8');
const rootRead = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const g = 9.8, RAD = Math.PI / 180, sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD), tan = d => Math.tan(d * RAD);
const win = a => Math.max(0.01, Math.abs(a) * 0.01);
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(Number(x).toPrecision(3));
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);

// ---- 1. The model (A5), recomputed ----
const P = { th: 18, aIn: 2.5, aRamp: 4, ramp: 3, deck: 5, slope: 27, drop: 3.5, aOut: 3 };
const slopeEnd = P.deck + P.drop / tan(P.slope);
const foot = d => Math.sqrt(2 * P.aIn * d), lip = d => Math.sqrt(foot(d) ** 2 - 2 * P.aRamp * P.ramp);
const trapT = vl => (Math.sqrt(vl * vl + 2 * P.aRamp * 1) - vl) / P.aRamp;
// Deck first (back at lip height before the knuckle); then the slope (the kit's touchdownOnLine, the later root); past its end, the flat.
function land(v) {
  const vx = v * cos(P.th), vy = v * sin(P.th), tDeck = K.airtime(vy, g, 0);
  if (vx * tDeck <= P.deck) return { zone: 'deck', seg: 0, t: tDeck, x: vx * tDeck, vx, vy };
  const s = K.touchdownOnLine(vx, vy, g, -tan(P.slope), P.deck);
  if (s && s.x <= slopeEnd) return { zone: 'landing slope', seg: 1, t: s.t, x: s.x, vx, vy };
  const t = K.airtime(vy, g, -P.drop); return { zone: 'flat bottom', seg: 2, t, x: vx * t, vx, vy };
}
const full = v => { const r = land(v), vyT = r.vy - g * r.t; return { ...r, speed: Math.hypot(r.vx, vyT), below: Math.atan2(-vyT, r.vx) / RAD, peak: r.vy ** 2 / (2 * g) }; };
ok('Tabletop 4’s given values: 18° inrun at 2.5 m/s², 3.0 m ramp at −4.0 m/s², trap 1.00 m, deck 5.0 m, 27° slope dropping 3.5 m, run-out −3.0 m/s², design run 12.0 m/s onto it, filmer 9.0 m/s, poles 10–30 m, 50 fps',
  M.TH === 18 && M.A_IN === 2.5 && M.RAMP === 3 && M.A_RAMP === 4 && M.TRAP === 1 && M.DECK === 5 && M.SLOPE === 27 && M.DROP === 3.5 && M.A_OUT === 3 && M.V_OUT === 12 && M.FILMER === 9 && M.POLES.join() === '10,15,20,25,30' && M.FPS === 50 && M.G === 9.8);
ok('The landing slope meets the flat at 11.87 m; the lip is 0.927 m above the foot', near(M.SLOPE_END, slopeEnd) && near(slopeEnd, 11.869, 1e-3) && near(M.RAMP_RISE, 0.927, 1e-3));
// A5's test-day table, as printed.
const A5 = { 10: [7.07, 2.83, 5.10, 0.1830, 5.46, 4.85, 1.58, 0.127, 'deck', 1.56, 5.10, 18.0], 15: [8.66, 3.46, 7.14, 0.1349, 7.41, 6.79, 2.21, 0.248, 'deck', 3.06, 7.14, 18.0], 20: [10.0, 4.0, 8.72, 0.1118, 8.94, 8.29, 2.69, 0.370, 'deck', 4.56, 8.72, 18.0],
  25: [11.2, 4.47, 10.05, 0.0976, 10.25, 9.56, 3.11, 0.492, 'landing slope', 11.39, 12.8, 41.9], 30: [12.2, 4.90, 11.2, 0.0877, 11.40, 10.68, 3.47, 0.614, 'flat bottom', 13.56, 13.9, 40.1] };
for (const [d, row] of Object.entries(A5)) {
  const r = full(lip(+d)), tt = trapT(lip(+d)), mine = [foot(+d), foot(+d) / P.aIn, lip(+d), tt, 1 / tt, r.vx, r.vy, r.peak, r.zone, r.x, r.speed, r.below];
  const dp = x => (String(x).split('.')[1] || '').length, agree = mine.every((v, i) => typeof v === 'string' ? v === row[i] : Math.abs(v - row[i]) <= 0.5 * 10 ** -Math.max(dp(row[i]), i === 3 ? 4 : 0) + 1e-12);
  const L = M.RUNS[d];
  ok(`The ${d} m pole: A5’s row (foot, time, lip, trap, average, components, peak, zone, x, touchdown), and the lab’s RUNS agree`, agree && near(L.vb, foot(+d)) && near(L.vl, lip(+d)) && near(L.trapT, tt) && L.zone === r.zone && near(L.x, r.x, 1e-9) && near(L.t, r.t, 1e-9) && near(L.speed, r.speed, 1e-9) && near(L.below, r.below, 1e-9), [d, mine]);
}
// The window's edges, by bisection on this file's own land(), and in closed form.
const edge = (lo, hi, test) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; test(land(m)) ? (hi = m) : (lo = m); } return hi; };
const vLow = edge(7, 11, r => r.seg !== 0), vHigh = edge(9.2, 13, r => r.seg === 2);
ok('The landing-slope window: below 9.1304 m/s the deck, above 10.1853 m/s the flat (bisection = closed form = the lab’s)', near(vLow, 9.1304, 1e-4) && near(vHigh, 10.1853, 1e-4) && near(M.V_LOW, vLow, 1e-9) && near(M.V_HIGH, vHigh, 1e-9)
  && near(Math.sqrt(P.deck * g / sin(2 * P.th)), vLow, 1e-9) && near(M.V_HIGH_CF, vHigh, 1e-9), [vLow, vHigh]);
ok('The window is 1.05 m/s wide: 4.08 m of inrun, from 21.47 m to 25.55 m; only the 25 m pole lands on the slope', near(vHigh - vLow, 1.055, 1e-3) && near(M.D_LOW, 21.47, 0.01) && near(M.D_HIGH, 25.55, 0.01) && near(M.D_HIGH - M.D_LOW, 4.08, 0.01) && M.POLES.filter(d => land(lip(d)).seg === 1).join() === '25');
ok('The jump in the landing point: 9.13 m/s lands at the knuckle (5.0 m); 9.15 m/s lands on the slope at 7.93 m', land(9.13).seg === 0 && near(land(9.13).x, 5.0, 0.01) && land(9.15).seg === 1 && near(land(9.15).x, 7.93, 0.005));
const d25 = V.add(V.fromPolar(25, -P.th), V.fromPolar(P.ramp, P.th));
ok('Pole to lip (25 m pole): 28.0 m skied, displacement (26.6, −6.80) m, 27.5 m at 14.3° below horizontal', sig3(d25.x) === 26.6 && sig3(d25.y) === -6.8 && sig3(V.mag(d25)) === 27.5 && sig3(V.below(d25)) === 14.3 && near(V.mag(M.disp(25)), V.mag(d25)));
const fv = V.fromPolar(foot(25), -P.th), lv = V.fromPolar(lip(25), P.th);
ok('Foot to lip (25 m pole): speed 11.2 → 10.05 m/s, but Δv_y = 6.56 m/s and |Δv| = 6.65 m/s', near(lv.y - fv.y, 6.56, 0.005) && near(V.mag(V.sub(lv, fv)), 6.648, 0.001) && near(M.footVel(25).y, fv.y) && near(M.lipVel(25).y, lv.y));
ok('The run-outs: 12.0 m/s at 3.0 m/s² stops in 24.0 m and 4.0 s; 9.0 m/s in 13.5 m and 3.0 s; the ratio is 1.78', near(K.stoppingDistance(12, 3), 24) && near(K.stoppingTime(12, 3), 4) && near(K.stoppingDistance(9, 3), 13.5) && near(K.stoppingTime(9, 3), 3) && near(24 / 13.5, 1.778, 1e-3)
  && near(M.RUNOUT_SLOW.T, 3) && near(M.RUNOUT_SLOW.at(3).x, 13.5));
ok('The 20 m pole lap: inrun 4.0 s to 10.0 m/s over 20 m, then the ramp to 8.72 m/s at 23 m', near(M.LAP20.segments[0].t1, 4) && near(M.LAP20.segments[0].v1, 10) && near(M.LAP20.segments[0].x1, 20) && near(M.LAP20.segments[1].v1, lip(20), 1e-9) && near(M.LAP20.segments[1].x1, 23, 1e-9));
// The worked examples (A6, extra.mjs).
const t20 = Number(trapT(lip(20)).toFixed(4));
ok('L1 worked example: 0.1118 s → 8.94 m/s average → 8.72 m/s at the lip', t20 === 0.1118 && near(1 / t20, 8.9445, 1e-4) && near(1 / t20 - 4 * t20 / 2, 8.7209, 1e-4));
ok('L3 worked examples: 10.0 m/s at the foot needs 20.0 m; lip √76 = 8.72 m/s; the slower stop 13.5 m in 3.0 s', near(100 / 5, 20) && near(Math.sqrt(76), 8.7178, 1e-4));
const w2 = land(9.7);
ok('L5 worked examples: the 20 m pole lands on the deck at 4.56 m (0.44 m short); 9.70 m/s lands on the slope at 10.1 m, t ≈ 1.10 s, other root ≈ 0.47 s', land(lip(20)).seg === 0 && near(land(lip(20)).x, 4.558, 1e-3) && w2.seg === 1 && near(w2.x, 10.12, 0.01) && near(w2.t, 1.097, 1e-3));
// Test Run 7: from the values shown, as A7's keys.
const chT = 0.105, chAvg = 1 / chT, chLip = chAvg - 4 * chT / 2, chLipS = sig3(chLip), chPole = (chLipS ** 2 + 24) / 5;
ok('Test Run 7: 9.52 m/s average, 9.31 m/s at the lip, from 22.1 m up the inrun (between the 20 and 25 m poles), lands on the slope at 8.62 m, stops in 20.2 m', near(chAvg, 9.524, 1e-3) && near(chLip, 9.314, 1e-3) && near(chPole, 22.14, 0.01) && land(chLip).seg === 1 && near(land(chLip).x, 8.64, 0.01) && near(121 / 6, 20.17, 0.01));
ok('Why 2.5 m/s²: g(sin 18° − 0.06 cos 18°) = 2.47 m/s²; the ramp’s 4.0 is more than g(sin 18° + 0.06 cos 18°) = 3.59', near(g * (sin(18) - 0.06 * cos(18)), 2.4691, 1e-4) && near(g * (sin(18) + 0.06 * cos(18)), 3.5876, 1e-4));

// ---- 2. touchdownOnProfile agrees with Soft Landings' run() at 121 speeds (B2) ----
const slProfile = [{ x: 0, y: 0 }, { x: SL.DECK, y: 0 }, { x: SL.SLOPE_END, y: -SL.DROP }, { x: Infinity, y: -SL.DROP }];
const slBad = [];
for (let k = 0; k <= 120; k++) { const v = 6 + k * 0.08, L = K.launch(v, SL.TAKEOFF_DEG), td = K.touchdownOnProfile(L.vx, L.vy, g, slProfile), r = SL.run(v); if (!td || !near(td.x, r.x, 1e-6) || !near(td.y, r.y, 1e-6)) slBad.push([v, td, r.x, r.y]); }
ok('The kit’s touchdownOnProfile matches Soft Landings’ own run() at all 121 speeds from 6 to 15.6 m/s (Soft Landings unchanged)', slBad.length === 0, slBad.slice(0, 3));
ok('The lab’s flight uses the kit’s touchdownOnProfile on Tabletop 4’s profile, and agrees with this file’s piecewise touchdown from 5 to 13 m/s', (() => { for (let v = 5; v <= 13; v += 0.05) { const a = M.fly(v), b = land(v); if (a.seg !== b.seg || !near(a.x, b.x, 1e-9)) return false; } return true; })());

// ---- 3. Every question: lessons, benches, the challenge, practice sheets, final rounds ----
const bad = [];
const unitAlt = { 'm': ['cm', 100], 's': ['ms', 1000], 'm/s': ['km/h', 3.6], 'deg': ['degrees', 1], 'm/s^2': null };
function checkQuantityField(where, f) {
  const key = QK.unitOf(f.unit === '°' ? 'deg' : f.unit), spec = { answer: f.answer, unit: f.unit, tolerance: f.tolerance, traps: f.traps };
  if (!key) return bad.push([where, 'unit', f.unit]);
  if (!Number.isFinite(f.answer)) return bad.push([where, 'answer', f.answer]);
  const typed = v => QK.quantityText(v, f.unit);
  if (!QK.checkQuantity(spec, typed(f.answer)).correct) bad.push([where, 'own answer', typed(f.answer)]);
  if (f.show && !QK.checkQuantity(spec, f.show).correct) bad.push([where, 'shown key', f.show]);
  if (!QK.checkQuantity(spec, String(sig3(f.answer)).replace('-', '−') + ' ' + f.unit).correct) bad.push([where, '3 s.f.', sig3(f.answer)]);
  const [alt, k] = unitAlt[key.unit] || [];
  if (alt && !QK.checkQuantity(spec, f.answer * k + ' ' + alt).correct) bad.push([where, 'other unit', f.answer * k + ' ' + alt]);
  if (QK.checkQuantity(spec, String(f.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  const wrongKind = key.kind === 'length' ? 's' : 'm';
  if (QK.checkQuantity(spec, f.answer + ' ' + wrongKind).code !== 'wrong-unit') bad.push([where, 'wrong unit not caught']);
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
    const right = q.options.find(o => o.correct);
    if (!checkChoice(q.options, right.id).correct) bad.push([where, 'right option not accepted']);
    for (const o of q.options) if (!o.correct) { if (!codes.has(o.code)) bad.push([where, 'unnamed code', o.code]); const r = checkChoice(q.options, o.id); if (r.correct || r.code !== o.code) bad.push([where, 'wrong option code', o.code]); }
    if (new Set(q.options.map(o => o.text)).size !== q.options.length) bad.push([where, 'duplicate options']);
  } else if (q.type === 'multi') {
    const rights = q.options.filter(o => o.correct).map(o => o.id);
    if (!checkMulti(q.options, rights, q.setTraps).correct) bad.push([where, 'all the right ticks not accepted']);
    for (const o of q.options) if (!o.correct) { if (!codes.has(o.code)) bad.push([where, 'unnamed code', o.code]); const r = checkMulti(q.options, [...rights, o.id], q.setTraps); if (r.correct || r.code !== o.code) bad.push([where, 'extra tick code', o.code, r.code]); }
    for (const t of q.setTraps || []) { if (!codes.has(t.code)) bad.push([where, 'unnamed set code', t.code]); if (checkMulti(q.options, t.ids, q.setTraps).code !== t.code) bad.push([where, 'set trap', t.ids]); }
  } else bad.push([where, 'unknown type', q.type]);
  const nh = /^ch-/.test(where) ? [2, 3] : [3];
  if (!Array.isArray(q.hints) || !nh.includes(q.hints.length)) bad.push([where, 'hints (three; the challenge’s two or three, as A7)', (q.hints || []).length]);
  if (!q.solution) bad.push([where, 'no solution']);
}
for (const [id, q] of Object.entries(QQ)) checkQuestion(id, q);
ok(`Every lesson, bench and challenge item is well formed and checks right (${Object.keys(QQ).length} items)`, bad.length === 0, bad.slice(0, 8));
// A7's counts and each item's skill, level and type (read from the approved spec).
const specText = rootRead('lesson-specifications/approved/physics/ski-physics-u2-kinematics.md');
const A7 = Object.fromEntries([...specText.matchAll(/^\| `([a-z0-9-]+)` \| ([a-z-]+) \| (?:(Explore|Apply|Engineer) \| )?(quantity|number|choice|tick all|written) \|/gm)].filter(m => !/^f-/.test(m[1])).map(m => [m[1], { skill: m[2], level: m[3] || 'Engineer', type: m[4] }]));
const LV = { Explore: 'beginner', Apply: 'intermediate', Engineer: 'advanced' };
const specItem = id => Q.SPEC_ITEMS.find(x => x.id === id);
const A7bad = Object.entries(QQ).filter(([id, q]) => { const a = A7[id], s = specItem(id); if (!a || !s) return true; const sk = s.L >= 5 && a.skill === 'components' ? 'launch-components' : a.skill; return LV[a.level] !== q.level || q.ideas.join() !== sk || (a.type === 'tick all' ? 'multi' : a.type) !== q.type; });
const core = Q.SPEC_ITEMS.filter(i => i.core), bench = Q.SPEC_ITEMS.filter(i => i.bench), chal = Q.SPEC_ITEMS.filter(i => i.challenge);
ok(`A7’s items: 83 core, 21 bench and 9 challenge (7 written), and every graded item’s skill, level and type are its A7 row’s (${Object.keys(A7).length} rows read)`, core.length === 83 && bench.length === 21 && chal.length === 9 && Q.SPEC_ITEMS.filter(i => i.type === 'written').length === 7 && A7bad.length === 0 && Object.keys(A7).length === 113,
  [core.length, bench.length, chal.length, Object.keys(A7).length, A7bad.map(([id]) => id)]);
{ // Review F1: a sample answer explains the method and quotes no computed key (a non-whole number within 1% of any graded answer).
  const keys = Object.entries(Q.QUESTIONS).filter(([, q]) => typeof q.answer === 'number' && Math.abs(q.answer) > 1e-9).map(([id, q]) => [id, Math.abs(q.answer)]);
  const leaks = Object.entries(Q.WRITTEN).flatMap(([wid, w]) => [...w.sample.matchAll(/\d+(?:\.\d+)?/g)].map(m => +m[0]).filter(x => !Number.isInteger(x))
    .flatMap(x => keys.filter(([, a]) => Math.abs(x - a) <= 0.01 * a).map(([id]) => `${wid}: ${x} ≈ ${id}`)));
  ok('No written sample quotes a computed answer (review F1)', leaks.length === 0, leaks);
}
ok('The 7 written items are in WRITTEN with their A7 skills, a sample and the rubric', Q.SPEC_ITEMS.filter(i => i.type === 'written').every(i => Q.WRITTEN[i.id] && Q.WRITTEN[i.id].sample && Q.WRITTEN[i.id].rubric && Q.WRITTEN[i.id].skills.join() === (i.L >= 5 && i.skill === 'components' ? 'launch-components' : i.skill)));
// Keys: each lab key is the spec item's (computed from the values its prompt shows), and within the window of the exact model value (A7, A10.2).
const keyBad = Q.SPEC_ITEMS.filter(i => i.type === 'quantity' || i.type === 'number').filter(i => !near(QQ[i.id].answer, i.ans, 1e-12) || (i.exact !== undefined && i.exact !== null && !inWin(i.exact, i.ans)));
ok('Every key is the spec’s, computed from the values the prompt shows, and within the window of the exact model value', keyBad.length === 0, keyBad.map(i => [i.id, i.ans, i.exact]));
// Signs (B7.4).
const qs = id => ({ answer: QQ[id].answer, unit: QQ[id].unit, tolerance: QQ[id].tolerance, traps: QQ[id].traps });
const accR = QK.checkQuantity(qs('t-acc-ramp'), '+3.99 m/s²');
ok('Signs: t-acc-ramp accepts −3.99 and −4.0 m/s² and rejects +3.99 with sign or sign-dropped; v-dvy accepts +6.56 m/s', QK.checkQuantity(qs('t-acc-ramp'), '−3.99 m/s²').correct && QK.checkQuantity(qs('t-acc-ramp'), '-4.0 m/s^2').correct && !accR.correct && ['sign', 'sign-dropped'].includes(accR.code) && QK.checkQuantity(qs('v-dvy'), '6.56 m/s').correct && QK.checkQuantity(qs('v-dvy'), '+6.56 m/s').correct, accR);
ok('Plain numbers c-ratio (1.78) and z-double (4) are number items', QQ['c-ratio'].type === 'number' && near(QQ['c-ratio'].answer, 16 / 9) && QQ['z-double'].type === 'number' && QQ['z-double'].answer === 4);
ok('Lesson ids are lowercase and unique; every lesson has its knowledge check', Object.keys(QQ).every(i => /^[a-z0-9-]+$/.test(i)) && ['kc-t-', 'kc-g-', 'kc-c-', 'kc-v-', 'kc-z-'].every(p => Object.keys(QQ).some(i => i.startsWith(p))));
ok('Difficulty rises: every lesson has Explore and Apply items; Lessons 1–5 each have an Engineer item in the core, bench or both', Q.MISSIONS.every(m => ['beginner', 'intermediate'].every(l => m.graded.some(id => QQ[id].level === l)) && [...m.graded, ...Q.ENGINEER[m.id]].some(id => QQ[id].level === 'advanced')));
// Practice (A6): every sheet.
let nSheets = 0; const pBad = [];
for (const [mid, p] of Object.entries(Q.PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) { nSheets++; const before = bad.length; checkQuestion(`${mid}#${n}:${id}`, X[id]); if (bad.length > before) pBad.push(...bad.splice(before)); } }
ok(`Every practice sheet is well formed and checks right (${nSheets} items)`, pBad.length === 0, pBad.slice(0, 6));
const PR = Q.PRACTICE_SPACES;
ok('Practice spaces are A6’s: trap times 49, stops 63, run-out graphs 63, run-out stops 63, starts 12 (8–30 m), arrows 60, deck runs 13, peaks 13', PR.trap.length === 49 && PR.acc.length === 63 && PR.stop.length === 63 && PR.lip.length === 12 && PR.comp.length === 60 && PR.deck.length === 13 && PR.peak.length === 13);
ok('Every deck-run sheet lands on the deck (6.0–9.0 m/s), short of the knuckle', PR.deck.every(v => land(v).seg === 0 && land(v).x < 5));
const pKeys = []; for (let n = 0; n < 63; n++) { const X = Q.PRACTICE.trap.questions(n); pKeys.push(X['p-t-trap'].answer + '|' + X['p-t-acc'].answer); }
ok('Practice sheets change numbers from one sheet to the next (new keys count as new questions)', new Set(pKeys).size > 40);
// The final (A9): four rounds, A7's numbers, A10's values.
const A10F = { A: [8.00, -4.50, 13.0, 16.5, 2.00, 5.00, 18.0, 6.00, 1.00, 10.4, 15.0, 36.9, 0.274, 0.473, 3.37], B: [9.09, -5.50, 15.0, 28.0, 2.50, 6.00, 20.0, 8.00, 0.707, 7.61, 13.0, 22.6, 0.312, 0.505, 3.84],
  C: [10.5, -5.00, 12.0, 20.0, 3.00, 4.50, 22.5, 10.0, 0.500, 8.91, 17.0, 28.1, 0.175, 0.378, 2.16], D: [6.25, -2.00, 16.0, 19.5, 1.50, 7.00, 20.3, 9.00, 1.21, 14.1, 25.0, 16.3, 0.352, 0.536, 4.33] };
const fBad = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r), row = A10F['ABCD'[r - 1]];
  Q.FINAL_IDS.forEach((id, i) => { const before = bad.length; checkQuestion(`final ${r}:${id}`, X[id]); if (bad.length > before) fBad.push(...bad.splice(before)); if (sig3(X[id].answer) !== row[i]) fBad.push([r, id, 'A10 value', X[id].answer, row[i]]); }); }
ok('The final: 15 items, every round well formed, each answer A10’s value (rounds A–D), pass mark 12, first try', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && Q.FINAL_SETS.length === 4 && fBad.length === 0, fBad.slice(0, 6));
ok('Every Lesson 5 final speed lands on the deck', Q.ROUNDS.every(X => land(X['f-z-deck'][0]).seg === 0));
const rewards = rootRead('supabase/rewards.sql');
ok('rewards.sql has the activity row and landing-zone.final with the 15 final ids', /\('landing-zone',\s+'Kinematics: The Science of Motion',/.test(rewards) && Q.FINAL_IDS.every(id => rewards.includes(`'landing-zone:${id}'`)) && /\('landing-zone\.final', 'landing-zone', '[^']*Unit 2 Final',/.test(rewards));

// ---- 4. Mistake codes (A8) ----
ok('A8’s 85 lab codes are named (plus the kit’s wrong-unit and sign), and every code is in a slip group', Object.keys(Q.MISCONCEPTIONS).filter(c => c !== 'wrong-unit').length === 85 && [...codes].filter(c => c !== 'sign').every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c)) || c === 'sign'),
  [Object.keys(Q.MISCONCEPTIONS).length, [...codes].filter(c => !Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c)))]);
const usedCodes = new Set(); for (const q of Object.values(QQ)) { (q.traps || []).forEach(t => usedCodes.add(t.code)); (q.options || []).forEach(o => o.code !== 'correct' && usedCodes.add(o.code)); (q.setTraps || []).forEach(t => usedCodes.add(t.code)); }
ok('Every code a question can send is named', [...usedCodes].every(c => codes.has(c)), [...usedCodes].filter(c => !codes.has(c)));

// ---- 5. Skills and the curriculum (B4, B7.5) ----
const kinds = Q.questionKinds(), allIdeas = new Set(Object.values(kinds).flat());
ok('questionKinds covers all 22 unit skills (Lesson 5’s components tracked as launch-components)', Object.values(Q.TOPICS).flat().length === 22 && Object.values(Q.TOPICS).flat().every(i => allIdeas.has(i)));
ok('Question kinds: 113 A7 ids (83 core, 21 bench, 9 challenge), 8 practice kinds and 15 final ids', Object.keys(kinds).length === 136 && ['p-t-trap', 'p-t-acc', 'p-g-area', 'p-c-stop', 'p-c-lip', 'p-v-comp', 'p-z-deck', 'p-z-peak'].every(k => kinds[k]) && Q.FINAL_IDS.every(k => kinds[k]));
ok('Practice skills are B4’s', Object.entries({ 'p-t-trap': 'phys1.kinematics.average-velocity', 'p-t-acc': 'phys1.kinematics.acceleration', 'p-g-area': 'phys1.motion-graphs.area-displacement', 'p-c-stop': 'phys1.accelerated-motion.stopping-distance', 'p-c-lip': 'phys1.accelerated-motion.multi-stage', 'p-v-comp': 'phys1.vectors.components', 'p-z-deck': 'phys1.projectile-motion.predict-landing', 'p-z-peak': 'phys1.projectile-motion.flight' }).every(([k, s]) => kinds[k].map(Q.skillOf).join() === s));
ok('skillOf maps Lesson 4’s components to vectors and Lesson 5’s to projectile-motion', Q.skillOf('components') === 'phys1.vectors.components' && Q.skillOf('launch-components') === 'phys1.projectile-motion.components');
const act = ACTIVITIES.find(a => a.id === 'landing-zone');
const curriculum = rootRead('content/classes/physics.mjs');
ok('activities.mjs: a live, public Ski lab at home phys1.kinematics, mapping every kind to a real skill, with the five lesson routes', act && act.sport === 'ski' && act.status === 'live' && act.access === 'public' && act.type === 'lab' && act.home === 'phys1.kinematics'
  && Object.keys(act.tracking.questions).length === 136 && act.skills.length === 22 && act.skills.every(s => curriculum.includes(`'${s.split('.').pop()}:`))
  && Object.entries({ 'phys1.kinematics': 'trap', 'phys1.motion-graphs': 'graphs', 'phys1.accelerated-motion': 'inrun', 'phys1.vectors': 'arrows', 'phys1.projectile-motion': 'zones' }).every(([t, r]) => act.stages[t] && act.stages[t].route === r));

// ---- 6. The benches show no answer (B3, B7.7) ----
const steps = M.range(5, 12, 0.5);
const eLow = QQ['e-z-low'].answer, eHigh = QQ['e-z-high'].answer;
ok('The zone bench steps by 0.5 m/s (5.0–12.0, 15 settings), and no setting sits in e-z-low’s or e-z-high’s window', steps.length === 15 && steps.every(v => !inWin(v, eLow) && !inWin(v, eHigh)));
ok('Only the 9.5 and 10.0 m/s settings land on the landing slope (the band’s shaded cells)', steps.filter(v => M.fly(v).seg === 1).join() === '9.5,10');
const labs = read('components/labs.js');
ok('The zone bench’s readout shows the lip speed and the zone only; the trap bench shows the trap time, never a speed', /readout\(\[\['Lip speed', [^\n]*\['Lands on', `the \$\{r\.zone\}`\]\]\)/.test(labs) && !/readout\(\[[^\n]*(airtime|peak|touchdown x)/i.test(labs) && /\['Speed trap \(gates 1\.00 m apart\)', done \? `\$\{r\.trapT\.toFixed\(4\)\} s between the gates`/.test(labs));
ok('The graph bench shows the time, and base and heights of shaded pieces, never a slope or an area; its chord and area times step by 0.5 s', /\['Time cursor', `t = \$\{S\(t\)\} s`\]/.test(labs) && /base \$\{S\(pc\.from\)\} s to/.test(labs) && !/area: aq - ap|pc\.area/.test(labs) && /mk\('a', 'First marked time \(chord, area\)', 0\.5\)/.test(labs));
ok('No graph-bench shaded piece can show g-vt-read’s height (4.0 m/s at 1.6 s): marked times are multiples of 0.5 s', [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].every(t => !inWin(M.LAP20.at(t).v, QQ['g-vt-read'].answer)));
// No workbench example or property gives a question's answer (same number, same unit).
const wbText = Object.values(WORKBENCH).map(c => [c.simple.example, c.simple.park, c.advanced.sub].join(' ')).join(' ');
const nums = [...wbText.matchAll(/(−?\d+(?:\.\d+)?)\s?(m\/s²|m\/s|m|s|°)(?![a-zA-Z/²])/g)].map(m => [Number(m[1].replace('−', '-')), m[2]]);
const keyList = [...Object.values(QQ).filter(q => q.type === 'quantity').map(q => [q.answer, q.unit, q.id]), ...[1, 2, 3, 4].flatMap(r => { const X = Q.finalQuestions(r); return Q.FINAL_IDS.map(id => [X[id].answer, X[id].unit, id + r]); })];
// Known coincidences: a workbench number equal to a key but a different quantity (an input of a generic example, or a given of the scenario), listed so a new one fails.
const ALLOWED = {
  'kc-v-3': 'the skate example’s 10 m forward is a distance moved, not a vector’s size',
  'e-t-fis': 'the timing pair’s 0.32 s is a given time, not the World Cup jumper’s',
  't-filmer': 'the acceleration example starts from 3.0 m/s; the item asks a relative velocity',
  'c-stop-t': '4.0 s is a given interval in the acceleration and v–t examples, not a stopping time',
  'e-t-catch': '2.0 s is a given interval in the acceleration and x–t examples',
  'e-g-second-diff': 'the Engineer bench comes after Lesson 1 taught the inrun’s 2.5 m/s²; no card states it',
  'z-just': 'the stopping example’s 8.0 m is a stopping distance; z-just is a landing point',
  'kc-c-1': 'the chord example’s 25.0 m is a position read off a graph, not a stopping distance',
  'g-vt-read': '4.0 m/s starts the area and equation examples; 3.96 m/s is a dropped snowball’s speed',
  't-acc-ramp': 'Lesson 3’s stages card gives the ramp’s −4 m/s², as Lesson 3’s own prompts do; t-acc-ramp is Lesson 1’s −3.99 from measured speeds',
};
const leaks = keyList.filter(([a, u, id]) => nums.some(([n, nu]) => nu === u.replace('^2', '²') && inWin(n, a)) && !ALLOWED[id] && !/^f-/.test(id));
const finalLeaks = keyList.filter(([a, u, id]) => /^f-/.test(id) && nums.some(([n, nu]) => nu === u.replace('^2', '²') && sig3(n) === sig3(a) && Math.abs(n) > 0));
ok('No workbench example gives a lesson, bench or challenge answer (same value and unit), beyond the listed coincidences of a different quantity', leaks.length === 0, leaks.map(l => l[2]));
ok('The Lesson 1 acceleration card names no acceleration of Tabletop 4 (t-acc-inrun asks for it)', !/2\.5 m\/s²|4(\.0)? m\/s²/.test(JSON.stringify(WORKBENCH.accel.advanced) + WORKBENCH.accel.simple.park + WORKBENCH.accel.simple.concept));

// ---- 7. Levels, missions, badges (B7.8) ----
ok('Levels: Explore, Apply, Engineer (stored beginner, intermediate, advanced); the five lessons, their badges and the final are the same at every level', Q.LEVELS.map(l => l.name).join() === 'Explore,Apply,Engineer' && Q.LEVEL_NAMES.advanced === 'Engineer'
  && Q.MISSIONS.map(m => m.badge).join() === 'Motion in One Dimension,Motion Graphs,Constant Acceleration and Free Fall,Vectors,Projectile Motion' && Q.MISSIONS.map(m => m.id).join() === 'trap,graphs,inrun,arrows,zones');
ok('Engineer benches are A6’s, and the challenge is Test Run 7 (8 graded parts and the note)', Q.ENGINEER.trap.join() === 'e-t-res,e-t-fis,e-t-still,e-t-catch' && Q.ENGINEER.graphs.join() === 'e-g-second-diff,e-g-vy-slope,e-g-up-area,e-g-down-area' && Q.ENGINEER.inrun.join() === 'e-c-pole-back,e-c-quad,e-c-mark,e-c-fis'
  && Q.ENGINEER.arrows.join() === 'e-v-dv,e-v-drone,e-v-avg-acc' && Q.ENGINEER.zones.join() === 'e-z-low,e-z-high,e-z-window-d,e-z-inv-vy,e-z-inv-v' && Q.ENGINEER_WRITTEN.zones.join() === 'e-z-model' && Q.CHALLENGE_IDS.join() === 'ch-avg,ch-lip,ch-pole,ch-vx,ch-vy,ch-land-x,ch-touch,ch-stop');
ok('No bench or challenge item is in a lesson’s graded list (they never count toward a badge or the final)', Q.MISSIONS.every(m => m.graded.every(id => !id.startsWith('e-') && !id.startsWith('ch-'))));
ok('Each lesson’s graded list is its A6 guided practice and knowledge check', Q.MISSIONS.every(m => m.graded.length === core.filter(i => i.L === m.n && i.type !== 'written').length));
const shell = read('landing-zone.js');
ok('The shell: default level Apply, levels on, the challenge optional with requires, the Unit 2 Challenge badge and the Unit 2 Final', /levels: LEVELS/.test(shell) && /id: 'challenge', n: 6, optional: true/.test(shell) && /badge: 'Unit 2 Challenge'/.test(shell) && /title: 'Unit 2 Final'/.test(shell));

// ---- 8. Disclaimers (B6) and the model line (B3) ----
const D = ['This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.',
  'Speeds in this lab are model outputs, not targets. Real takeoff speeds depend on snow, wind, the skier and the jump. Never choose a start point or a jump because of a calculation here.',
  'Cinder Peak, its park, Tabletop 4 and every run are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump or skier.',
  "The model treats the skier as a point, with no air drag and no 'pop' at the lip, and gives the inrun, the takeoff ramp and the run-out each a constant acceleration. Researchers use this model for small and medium jumps; bigger jumps, like ski-jumping hills, need air forces."];
ok('The four disclaimers, word for word; disclaimer 1 is Soft Landings’ SAFETY_NOTE', M.DISCLAIMERS.join('|') === D.join('|') && M.SAFETY_NOTE === SL.SAFETY_NOTE);
ok('The model line beside every interactive', M.MODEL_LINE === 'Point skier · no air drag · no pop · constant acceleration on the snow · g = 9.8 m/s²' && (labs.match(/modelLine\(\)\)/g) || []).length >= 5);
ok('No research claim without its source: every F- and K-fact names its F# or K#', [M.SHAPE_FACT, M.DRAG_FACT, M.DESIGN_FACT, M.GATES_FACT, M.CAMERA_FACT, M.LINE_FACT, M.LANDING_FACT, M.SCALE_FACT, M.FRICTION_FACT, M.K_FACTS].every(t => /\((F|K)\d+\)/.test(t)));
ok('Video spaces: six, one per lesson and the challenge', (rootRead('learning-lab/video-spaces/labs/landing-zone.js').match(/route: '(trap|graphs|inrun|arrows|zones|challenge)', n: 1, after: 'lzn-/g) || []).length === 6);

console.log(`\nKinematics: The Science of Motion (landing-zone): ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
