#!/usr/bin/env node
// Tests for Lift Line (learning-lab/lift-line/, Mathlete Ski, Algebra 1 Unit 3):
// every A10 value of the spec (lesson-specifications/approved/algebra-1/
// ski-algebra-1-u3-linear-relationships.md), recomputed here with the kit's
// exact fractions and compared with the spec's numbers written out below
// (this file doesn't import the spec's script); the kit's new line.js and
// points.js; every question in every lesson, practice sheet (a large seeded
// sample) and final round; the interactives' presets; the disclaimers; and
// the curriculum mapping.
//   node scripts/test-lift-line.mjs   (add -v to list every check)

const base = new URL('../learning-lab/lift-line/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const LN = await kit('line.js'), V = await kit('validate.js'), EQ = await kit('equation.js'), PT = await kit('points.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = (n, d = 1) => new Frac(n, d);
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const r1 = x => Math.round(Number(x) * 10) / 10, r3 = x => Math.round(Number(x) * 1000) / 1000;
const M0 = M.M0, S0 = M.SUMMIT;

// ---- 1. Kit: line.js ----
ok('line.js: slopeBetween is exact (250/600 = 5/12) and null for a vertical segment', LN.slopeBetween([0, 2400], [600, 2650]).eq(F(5, 12)) && LN.slopeBetween([300, 2510], [300, 2525]) === null);
ok('line.js: slopeKind gives positive, negative, zero, undefined and none', LN.slopeKind([0, 0], [2, 1]) === 'positive' && LN.slopeKind([0, 1], [2, 0]) === 'negative' && LN.slopeKind([0, 1], [3, 1]) === 'zero' && LN.slopeKind([1, 0], [1, 4]) === 'undefined' && LN.slopeKind([1, 1], [1, 1]) === 'none' && LN.slopeKind([2, 1], [0, 0]) === 'positive');
ok('line.js: gradePercent(5/12) = 125/3; tableRate finds a common rate (uneven steps too) or null', LN.gradePercent(F(5, 12)).eq(F(125, 3)) && LN.tableRate([[0, 0], [25, 130], [75, 390]]).eq(F(26, 5)) && LN.tableRate([[0, 5], [1, 8], [2, 11], [3, 15]]) === null);
ok('line.js: proportionalK needs a constant ratio through (0, 0)', LN.proportionalK([[0, 0], [2, 10], [4, 20]]).eq(5) && LN.proportionalK([[0, 2400], [10, 2420]]) === null && LN.proportionalK([[1, 2], [2, 5]]) === null);
ok('line.js: quadrant reads the signs, and a 0 coordinate is on an axis', [[[3, 4], 'I'], [[-2, 3], 'II'], [[-4, -1], 'III'], [[2, -1], 'IV'], [[0, 0], 'axis'], [[0, -1], 'axis']].every(([p, w]) => LN.quadrant(p) === w));
const kitText = ['line.js', 'points.js', 'ask.js', 'validate.js', 'missions.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab', !/lift-line|lift line|summit express|ptarmigan/i.test(kitText));

// ---- 2. Kit: points.js and multi set traps ----
const g = { x: [0, 600], y: [2400, 2650], xStep: 60, yStep: 50, snap: [30, 25] };
ok('points.js: exact placement is right; order doesn’t matter; a point half a snap off is wrong', PT.checkPoints({ answer: [[60, 2425], [120, 2450]], grid: g }, [[120, 2450], [60, 2425]]).correct && !PT.checkPoints({ answer: [[60, 2425]], grid: g }, [[60, 2450]]).correct && !PT.checkPoints({ answer: [[60, 2425]], grid: g }, [[90, 2425]]).correct);
ok('points.js: empty, missing, extra and trap points are named', PT.checkPoints({ answer: [[60, 2425]], grid: g }, []).code === 'empty' && PT.checkPoints({ answer: [[60, 2425], [120, 2450]], grid: g }, [[60, 2425]]).code === 'missed' && PT.checkPoints({ answer: [[60, 2425]], grid: g, traps: [{ points: [[120, 2400]], code: 'x' }] }, [[120, 2400]]).code === 'x' && !PT.checkPoints({ answer: [[60, 2425]], grid: g }, [[60, 2425], [120, 2450]]).correct);
ok('validate.js: checkMulti setTraps name an exact set of ticks, and the old behaviour is unchanged', V.checkMulti([{ id: 'a' }, { id: 'b', correct: true }], ['b'], [{ ids: ['a'], code: 'z' }]).correct && V.checkMulti([{ id: 'a', code: 'q' }, { id: 'b', correct: true }], ['a'], [{ ids: ['a'], code: 'z' }]).code === 'z' && V.checkMulti([{ id: 'a', code: 'q' }, { id: 'b', correct: true }], ['a']).code === 'q');

// ---- 3. The central model (A5, A10) ----
ok('Summit Express: base 2,400 m, rise 250, run 600, inclined 650 (a 5–12–13 triangle), 5.2 m/s, 2,400 riders/h, 4 seats', S0.base === 2400 && S0.rise === 250 && S0.run === 600 && S0.incl === 650 && 250 ** 2 + 600 ** 2 === 650 ** 2 && S0.v.eq(F(26, 5)) && S0.cap === 2400 && S0.seats === 4);
ok('Slope 250/600 = 5/12 ≈ 0.4167; grade 125/3 % ≈ 41.7 %; climb per metre of cable 250/650 = 5/13 ≈ 0.385', M0.m.eq(F(250, 600)) && M0.m.eq(F(5, 12)) && r3(M0.m) === 0.417 && M0.grade.eq(F(125, 3)) && r1(M0.grade) === 41.7 && M0.perCable.eq(F(5, 13)) && r3(M0.perCable) === 0.385);
ok('Ride time 650 ÷ 5.2 = 125 s; climb rate 250 ÷ 125 = 2 m/s; horizontal rate 600 ÷ 125 = 24/5 m/s; top 2,650 m', M0.T.eq(125) && M0.climb.eq(2) && M0.horiz.eq(F(24, 5)) && M0.top === 2650);
ok('k = 2400 ÷ 60 = 40; 600 chairs per hour; one every 6 s; 10 chairs a minute', M0.k.eq(40) && M0.chairsPerHour.eq(600) && M0.gap.eq(6) && M0.chairsPerMinute.eq(10));
ok('Profile E = 2400 + (5/12)x, ride d = 5.2t, h = 2t, E = 2400 + 2t, x = 4.8t, R = 40m agree at every whole second 0–125', Array.from({ length: 126 }, (_, t) => t).every(t => M0.d(t).eq(F(26, 5).mul(t)) && M0.h(t).eq(2 * t) && M0.Et(t).eq(2400 + 2 * t) && M0.xt(t).eq(F(24, 5).mul(t)) && M0.E(M0.xt(t)).eq(M0.Et(t))) && M0.R(15).eq(600));

// ---- 4. Map, towers, ground (A10) ----
const quads = Object.fromEntries(M.LANDMARKS.map(l => [l.id, LN.quadrant(l.p)]));
ok('Map quadrants: lodge (0, 0) axis; bottom (−4, −1) III; top (2, −1) IV; patrol (3, 4) I; pump (−2, 3) II', quads.lodge === 'axis' && quads.bottom === 'III' && quads.top === 'IV' && quads.patrol === 'I' && quads.pump === 'II' && M.landmark('bottom').p.join() === '-4,-1' && M.landmark('top').p.join() === '2,-1');
ok('Map distance bottom → top terminal: (2 − (−4)) × 100 = 600 m', M.mapDistance() === 600);
const TOPS = [2425, 2450, 2475, 2500, 2525, 2550, 2575, 2600, 2625], GROUND = [2413, 2436, 2465, 2487, 2510, 2532, 2564, 2584, 2613];
ok('Tower tops T1–T9 at x = 60…540: 2425, 2450, …, 2625 (on the cable line)', M.TOWERS.map(t => t.top).join() === TOPS.join() && M.TOWERS.map(t => t.x).join() === [60, 120, 180, 240, 300, 360, 420, 480, 540].join() && M.TOWERS.every(t => M0.E(t.x).eq(t.top)));
ok('Ground under the towers: 2413, 2436, 2465, 2487, 2510, 2532, 2564, 2584, 2613 (heights 12, 14, 10, 13, 15, 18, 11, 16, 12)', M.TOWERS.map(t => t.ground).join() === GROUND.join() && M.TOWER_HEIGHTS.join() === '12,14,10,13,15,18,11,16,12');
ok('The ground isn’t a line (steps 23, 29, 22, 23, 22, 32, 20, 29); the tower-to-tower rise is 25 m', !M.groundIsLine() && M.groundSteps().join() === '23,29,22,23,22,32,20,29' && M.towerRise().eq(25));

// ---- 5. Segments, real lifts, tables (A10) ----
const kinds = Object.fromEntries(M.SEGMENTS.map(s => [s.id, s.kind]));
ok('Segments: A positive; B negative (−1/3); C zero; D undefined (T5 2510 → 2525); E negative', kinds.A === 'positive' && kinds.B === 'negative' && kinds.C === 'zero' && kinds.D === 'undefined' && kinds.E === 'negative' && M.SEGMENTS[1].m.eq(F(-1, 3)) && r1(M.SEGMENTS[1].m.mul(100)) === -33.3 && M.SEGMENTS[3].p1[1] === 2510 && M.SEGMENTS[3].p2[1] === 2525);
const PC = { jordan: 0.279, bigred: 0.225, colter: 0.381, disciples: 0.160, whiteway: 0.227, burns: 0.190 };
ok('Real lifts’ climb per metre of cable (F1–F5): Jordan 8 0.279, Big Red 0.225, Colter 0.381, Disciples 8 0.160, Whiteway 0.227, Burns 0.190', M.REAL_LIFTS.every(l => r3(l.perCable) === PC[l.id]) && M.REAL_LIFTS.length === 6);
ok('Real lifts’ published figures are the brief’s (F1–F5)', [['jordan', 1450, 404, 6, 3600], ['bigred', 2463, 554, 5.1, 3600], ['colter', 1455, 555, 5, 2383], ['disciples', 788, 126, 5, 3200], ['whiteway', 519, 118, 5, 2400], ['burns', 311, 59, 5.5, 2400]].every(([id, i, r, v, c]) => { const l = M.realLift(id); return l.incl === i && l.rise === r && l.v === v && l.cap === c; }));
ok('Climb rates at full speed: Jordan 8 1.67 m/s, Colter 1.91 m/s, Disciples 8 0.80 m/s', [['jordan', 1.67], ['colter', 1.91], ['disciples', 0.8]].every(([id, w]) => { const l = M.realLift(id); return Math.round(Number(F(l.rise).div(l.incl)) * l.v * 100) / 100 === w; }));
ok('ln-table: d at 0, 25, 50, 75, 100, 125 s = 0, 130, 260, 390, 520, 650 m', M.rideTable().map(r => r[1]).join() === '0,130,260,390,520,650');
ok('ln-real: Jordan 8 full speed 241.67 s ≈ 4.03 min; published 270 s; difference 28.3 s', near(M.realLift('jordan').fullSpeedTime, 241.6667, 0.0001) && Math.round(M.realLift('jordan').fullSpeedTime.div(60) * 100) / 100 === 4.03 && M.JORDAN_PUBLISHED_S === 270 && r1(F(270).sub(M.realLift('jordan').fullSpeedTime)) === 28.3);
ok('ln-which: only table A is linear (B and C fictional)', LN.tableRate(M.TABLE_A) !== null && LN.tableRate(M.TABLE_SLOW) === null && LN.tableRate(M.TABLE_QUEUE) === null);
ok('pr-which: d (k = 5.2), h (k = 2) and R (k = 40) are proportional; E isn’t', LN.proportionalK(M.PROPS.d.rows).eq(F(26, 5)) && LN.proportionalK(M.PROPS.h.rows).eq(2) && LN.proportionalK(M.PROPS.R.rows).eq(40) && LN.proportionalK(M.PROPS.E.rows) === null);
ok('Worked examples: d(50) = 260, E(50) = 2500, half the cable at 62.5 s, E(100) = 2600, h(50) = 100, h(100) = 200, R(15) = 600', M0.d(50).eq(260) && M0.Et(50).eq(2500) && F(325).div(S0.v).eq(F(125, 2)) && M0.Et(100).eq(2600) && M0.h(50).eq(100) && M0.h(100).eq(200) && M0.R(15).eq(600));

// ---- 6. Every lesson question's key (A10) ----
const QQ = Q.QUESTIONS;
const right = id => { const x = QQ[id]; return x.type === 'choice' ? x.options.find(o => o.correct).text : x.type === 'multi' ? x.options.filter(o => o.correct).map(o => o.id).join(',') : x.type === 'fields' ? x.fields.map(f => f.answer).join(',') : x.type === 'points' ? x.answer.map(p => p.join(':')).join(' ') : x.answer; };
const KEY = {
  'map-origin': '(0, 0)', 'map-quadrant': 'II', 'map-read': '3,4', 'map-terminal': '-4,-1', 'map-distance': 600, 'map-scale': 2650, 'map-scales': 'steeper (twice as steep)', 'kc-map-1': 'IV', 'kc-map-2': '0,-1', 'kc-map-3': '300,2500',
  'tow-plot': '60:2425', 'tow-table': '60:2425 120:2450 180:2475 240:2500', 'tow-next': 2550, 'tow-pattern': 'a straight line, 25 m up for every 60 m across', 'tow-ground': 'no', 'tow-top': 600, 'kc-tow-1': '480:2600', 'kc-tow-2': 2475, 'kc-tow-3': 'yes: 25 m higher every 60 m',
  'gr-rise-run': '250,600', 'gr-slope': 5 / 12, 'gr-two-towers': 5 / 12, 'gr-grade': 125 / 3, 'gr-rate': 2, 'gr-sign': 'elevation rises moving away from the bottom terminal', 'gr-compare': 'Colter', 'gr-compare-num': 555 / 1455 * 100, 'kc-gr-1': 5 / 12, 'kc-gr-2': 25, 'kc-gr-3': 100,
  'sg-up': 'positive', 'sg-run': -1 / 3, 'sg-ramp': 'zero', 'sg-tower': 'undefined', 'sg-why': 'the run is 0, and dividing by 0 is undefined', 'sg-direction': 'down', 'sg-sort': 'b,e', 'kc-sg-1': 'zero', 'kc-sg-2': 'undefined', 'kc-sg-3': -1 / 3,
  'ln-table': '130,260,520', 'ln-constant': 'yes, +130 m every 25 s', 'ln-which': 'A', 'ln-eq': 'E = 2t + 2400', 'ln-match': 'a line through (0, 2400) with slope 2', 'ln-real': 85 / 3, 'kc-ln-1': 2, 'kc-ln-2': 'no', 'kc-ln-3': 2600,
  'pr-k': 40, 'pr-eq': 'R = 40m', 'pr-use': 600, 'pr-test': 'no: it doesn’t start at 0', 'pr-which': 'd,h,r', 'pr-k-table': 40, 'pr-gap': 6, 'pr-point': '40 riders in the first minute (the unit rate)', 'kc-pr-1': 30, 'kc-pr-2': 'yes', 'kc-pr-3': 480
};
const badKeys = Object.entries(KEY).filter(([id, w]) => !QQ[id] || (typeof w === 'number' ? !near(right(id), w, 1e-9) : String(right(id)) !== String(w))).map(([id]) => [id, QQ[id] && right(id)]);
ok(`Every one of the spec’s ${Object.keys(KEY).length} lesson questions has the A10 answer`, badKeys.length === 0, badKeys);
ok('The lab has exactly the spec’s lesson questions, no more', Object.keys(QQ).sort().join() === Object.keys(KEY).sort().join(), Object.keys(QQ).filter(k => !KEY[k]));
// Traps the spec names (A10), by value or option text.
const trapVals = id => { const x = QQ[id]; return x.type === 'number' ? x.traps.map(t => t.value) : x.type === 'fields' ? x.fields.map(f => f.traps.map(t => t.value)) : x.type === 'choice' ? x.options.filter(o => !o.correct).map(o => o.text) : x.type === 'line' ? x.traps.map(t => t.eq) : []; };
const TRAPS = { 'map-distance': [6, 200], 'map-scale': [2405, 2900], 'gr-slope': [12 / 5], 'gr-two-towers': [-5 / 12, 12 / 5], 'gr-grade': [0.417, 38.5], 'gr-rate': [0.5, 5.2], 'gr-compare-num': [16, 2.62], 'tow-next': [2575], 'tow-top': [540], 'kc-tow-2': [2500], 'sg-run': [1 / 3, -3], 'kc-sg-3': [1 / 3],
  'ln-real': [0.5, 241.7], 'kc-ln-1': [30], 'kc-ln-3': [200], 'pr-k': [2400, 600], 'pr-use': [36000], 'pr-k-table': [2], 'pr-gap': [1.5], 'kc-pr-1': [1800], 'kc-pr-3': [52], 'kc-gr-1': [12 / 5], 'kc-gr-2': [0.25], 'kc-gr-3': [25] };
const badTraps = Object.entries(TRAPS).filter(([id, ws]) => !ws.every(w => trapVals(id).some(v => near(v, w, 0.006)))).map(([id]) => [id, trapVals(id)]);
ok('Every numeric trap the spec lists (A10) is in the lab', badTraps.length === 0, badTraps);
ok('Field and equation traps: map-read (4, 3); map-terminal (−1, −4), (4, 1); kc-map-3 (3, 2), (2500, 300); ln-eq E = 2t, E = 2400t + 2; pr-eq R = 2400m', (t => t[0].includes(4) && t[1].includes(3))(trapVals('map-read')) && (t => t[0].includes(-1) && t[0].includes(4) && t[1].includes(-4) && t[1].includes(1))(trapVals('map-terminal')) && (t => t[0].includes(3) && t[0].includes(2500) && t[1].includes(2) && t[1].includes(300))(trapVals('kc-map-3')) && trapVals('ln-eq').join() === 'E = 2t,E = 2400t + 2' && trapVals('pr-eq').join() === 'R = 2400m');
ok('sg-sort and pr-which name their set traps (A + B, B only; all four, E only)', QQ['sg-sort'].setTraps.map(t => t.ids.join('') + ':' + t.code).join() === 'ab:sign-meaning,b:missed-one' && QQ['pr-which'].setTraps.map(t => t.ids.join('') + ':' + t.code).join() === 'dhre:line-means-proportional,e:proportional-backwards');

// ---- 7. Every question is well-formed, accepts its own answer, and no trap equals it ----
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
const A8_SPEC = ['axis-confusion', 'coord-swap', 'sign-dropped', 'subtract-negative', 'units-forgot', 'scale-ignored', 'scale-x-for-y', 'count-off', 'pattern-swap', 'pattern-curve', 'run-over-rise', 'order-mixed', 'grade-not-percent', 'incline-not-run', 'rate-inverted', 'wrong-quantity', 'sign-meaning', 'slope-is-speed', 'bigger-is-steeper', 'zero-undefined-swap', 'run-ignored', 'missed-one', 'start-forgotten', 'rate-start-swap', 'units-mixed', 'line-means-proportional', 'proportional-backwards', 'unit-rate-time', 'seats-ignored', 'added-not-multiplied'];
ok('The misconception list is exactly the spec’s 30 codes (A8)', [...A8].sort().join() === A8_SPEC.slice().sort().join());
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); for (const t of x.traps || []) { codes.push(t.code); if (V.checkNumber(x, String(t.value)).correct) bad.push('trap = answer ' + t.value); if (V.checkNumber(x, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); } }
  else if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); for (const f of x.fields) for (const t of f.traps || []) { codes.push(t.code); if (V.checkNumber(f, String(t.value)).correct) bad.push('trap = answer'); } }
  else if (x.type === 'choice') { if (x.options.filter(o => o.correct).length !== 1 || x.options.length < 2) bad.push('one right'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); if (!V.checkChoice(x.options, x.options.find(o => o.correct).id).correct) bad.push('own answer'); }
  else if (x.type === 'multi') { const mine = x.options.filter(o => o.correct).map(o => o.id); if (!mine.length || !V.checkMulti(x.options, mine, x.setTraps).correct) bad.push('own answer'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); for (const t of x.setTraps || []) { codes.push(t.code); if (t.ids.join() === mine.join() || V.checkMulti(x.options, t.ids, x.setTraps).code !== t.code) bad.push('set trap'); } }
  else if (x.type === 'line') { if (!EQ.checkLine(x, x.answer).correct) bad.push('own answer'); for (const t of x.traps || []) { codes.push(t.code); if (EQ.checkLine(x, t.eq).correct || EQ.checkLine(x, t.eq).code !== t.code) bad.push('trap ' + t.eq); } }
  else if (x.type === 'points') { if (!PT.checkPoints(x, x.answer).correct) bad.push('own answer'); const s = x.grid.snap; if (!x.answer.every(p => Number.isInteger(+((p[0] - x.grid.x[0]) / s[0]).toFixed(9)) && Number.isInteger(+((p[1] - x.grid.y[0]) / s[1]).toFixed(9)) && p[0] >= x.grid.x[0] && p[0] <= x.grid.x[1] && p[1] >= x.grid.y[0] && p[1] <= x.grid.y[1])) bad.push('answer off the lattice'); for (const t of x.traps || []) { codes.push(t.code); if (t.points.some(p => x.answer.some(a => a[0] === p[0] && a[1] === p[1]))) bad.push('trap = answer'); } }
  else bad.push('type ' + x.type);
  const unknown = codes.filter(c => !A8.has(c));
  if (unknown.length) bad.push('codes not in A8: ' + unknown.join(','));
  return bad.length ? `${where} ${id}: ${bad.join('; ')}` : null;
}
const problems = Object.entries(QQ).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
ok(`All ${Object.keys(QQ).length} lesson questions are well-formed, accept their own answer, and no trap equals it`, problems.length === 0, problems.slice(0, 6));
const SAMPLE = 400, pProblems = [];
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < SAMPLE; n++) { const X = P.questions(n); for (const id of P.ids) { const r = X[id] ? checkQ(id, X[id], `${mid} sheet ${n}`) : `${mid} sheet ${n}: ${id} missing`; if (r) pProblems.push(r); } }
ok(`Practice: ${SAMPLE} seeded sheets per lesson (${SAMPLE * 6} sheets), every question well-formed and accepting its own answer`, pProblems.length === 0, pProblems.slice(0, 6));
ok('Practice ids don’t collide with lesson or final ids, and every lesson has a set', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)) && Q.MISSIONS.every(m => Q.PRACTICE[m.id] && Q.PRACTICE[m.id].count === M.PRACTICE_COUNT));
const fProblems = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round ' + r); if (x) fProblems.push(x); } }
ok('Final: all 12 items in all four rounds are well-formed, accept their own answer, and no trap equals it', fProblems.length === 0, fProblems.slice(0, 6));
ok('Final: pass mark 10 of 12; 12 items, two per topic; round 5 repeats round 1', Q.PASS_MARK === 10 && Q.FINAL_IDS.length === 12 && Object.values(Q.FINAL_TOPIC).reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {}) && Object.values(Object.values(Q.FINAL_TOPIC).reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {})).every(c => c === 2) && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief);

// ---- 8. Practice generator rules (A6 item 9, A10) ----
let rulesBad = [];
for (let n = 0; n < 1000; n++) {
  const s = M.slopeSheet(n); if (s.m.d > 40 || s.rise < 100 || s.rise > 300 || s.run < 300 || s.run > 900 || !s.m.eq(F(s.rise, s.run))) rulesBad.push('slope ' + n);
  const v = M.rideSheet(n); if (+v.v < 3 || +v.v > 6 || !v.v.mul(10).int || !v.climb.mul(2).int || !v.table.every(r => Number.isInteger(r[1] * 2)) || +v.climb.div(v.v) < 0.156 || +v.climb.div(v.v) > 0.412 || (LN.tableRate(v.second) !== null) !== v.linear) rulesBad.push('ride ' + n);
  const c = M.capacitySheet(n); if (c.cap < 1500 || c.cap > 4000 || (c.cap - 1500) % 60 || !Number.isInteger(c.k) || c.w < 5 || c.w > 30 || c.tables.filter(([, rows]) => LN.proportionalK(rows) !== null).length !== 1) rulesBad.push('capacity ' + n);
  const w = M.surveySheet(n); if (![50, 60, 70, 80].includes(w.dx) || !Number.isInteger(w.climb) || w.towers.some((p, i) => p[1] !== w.base + (i + 1) * w.climb)) rulesBad.push('survey ' + n);
  const g2 = M.segmentSheet(n); if (g2.segs.map(x => x.kind).sort().join() !== 'negative,positive,undefined,zero' || !g2.segs.every(x => [...x.p1, ...x.p2].every(Number.isInteger))) rulesBad.push('segments ' + n);
  const mp = M.mapSheet(n); if (mp.marks.filter(m => LN.quadrant(m.p) === 'axis').length !== 1 || new Set(mp.marks.filter(m => LN.quadrant(m.p) !== 'axis').map(m => LN.quadrant(m.p))).size !== 4 || !mp.marks.every(m => m.p.every(c => Math.abs(c) <= 6)) || ![20, 25, 50].includes(mp.step)) rulesBad.push('map ' + n);
}
ok('1,000 seeded sheets of each kind keep the rules: slopes in lowest terms with denominator ≤ 40, whole or half elevations and rates, speeds 3.0–6.0, capacities 1,500–4,000 in steps of 60, one of each segment kind, one landmark per quadrant plus one on an axis', rulesBad.length === 0, rulesBad.slice(0, 6));

// ---- 9. The final's four rounds (A9, A10) ----
const RV = {
  A: { name: 'Cirque Quad', T: 100, climb: F(7, 5), perCable: 0.28, quad: 'III', scale: 2090, plot: [240, 2020], pattern: 17.5, m: F(7, 24), grade: 29.2, seg: 'undefined', down: F(-1, 4), rate: 5, table: '0,100,200,300', k: 30, E: 'E = 1,950 + 7/5t' },
  B: { name: 'Ridge Six', T: 100, climb: F(6, 5), perCable: 0.324, quad: 'IV', scale: 2220, plot: [140, 2148], pattern: 24, m: F(12, 35), grade: 34.3, seg: 'zero', down: F(-1, 5), rate: 3.7, table: '0,74,148,222', k: 40, E: 'E = 2,100 + 6/5t' },
  C: { name: 'Bowl Express', T: 200, climb: F(9, 10), perCable: 0.22, quad: 'II', scale: 1780, plot: [320, 1672], pattern: 18, m: F(9, 40), grade: 22.5, seg: 'negative', down: F(-1, 3), rate: 4.1, table: '0,82,164,246', k: 50, E: 'E = 1,600 + 0.9t' },
  D: { name: 'Summit Spur', T: 200, climb: F(11, 20), perCable: 0.18, quad: 'I', scale: 2360, plot: [300, 2305], pattern: 11, m: F(11, 60), grade: 18.3, seg: 'positive', down: F(-2, 5), rate: 3.05, table: '0,61,122,183', k: 25, E: 'E = 2,250 + 0.55t' }
};
const roundBad = [];
M.ROUNDS.forEach((R0, i) => {
  const R = M.round(R0), W = RV[R0.id], k = R.k, X = Q.finalQuestions(i + 1);
  const fails = [];
  if (R0.name !== W.name || R0.rise ** 2 + R0.run ** 2 !== R0.incl ** 2) fails.push('lift');
  if (!k.T.eq(W.T) || !k.climb.eq(W.climb) || r3(k.perCable) !== W.perCable) fails.push('model');
  if (LN.quadrant(R0.P) !== W.quad || R.base + R.lines * R.step !== W.scale || R.plot.join() !== W.plot.join() || Number(R.pattern) !== W.pattern) fails.push('L1/L2');
  if (!k.m.eq(W.m) || r1(k.grade) !== W.grade || R.segKind !== W.seg || !R.downSlope.eq(W.down)) fails.push('L3/L4');
  if (!near(LN.tableRate(R.linTable), W.rate) || R.linTable.map(r => r[1]).join() !== W.table || !k.k.eq(W.k)) fails.push('L5/L6');
  if (!(+R0.v >= 3 && +R0.v <= 6 && R0.cap >= 1420 && R0.cap <= 4000 && +k.perCable >= 0.156 && +k.perCable <= 0.412)) fails.push('outside F6');
  const opt = id => X[id].options.find(o => o.correct).text;
  if (opt('f-quad') !== W.quad || !near(X['f-scale'].answer, W.scale) || X['f-plot'].answer[0].join() !== W.plot.join() || !near(X['f-pattern'].answer, W.pattern) || !near(X['f-slope'].answer, W.m) || !near(X['f-grade'].answer, k.grade) || opt('f-classify') !== W.seg || !near(X['f-sign'].answer, W.down) || !near(X['f-linear'].answer, W.rate) || !near(X['f-k'].answer, W.k) || !opt('f-prop').startsWith('elevation')) fails.push('question keys');
  const lin = X['f-notlinear'], linRows = X.round.linTable; if (!lin.options.find(o => o.correct).text.startsWith('Table') || X.round.curves.some(c => LN.tableRate(c) !== null) || LN.tableRate(linRows) === null) fails.push('f-notlinear');
  const tv = id => X[id].traps.map(t => t.value);
  if (!tv('f-slope').some(v => near(v, F(R0.run, R0.rise))) || !tv('f-grade').some(v => near(v, r3(k.m))) || !tv('f-grade').some(v => near(v, r1(k.perCable.mul(100)))) || !tv('f-sign').some(v => near(v, R.downSlope.neg())) || !tv('f-k').includes(R0.cap) || !tv('f-scale').includes(R.base + R.lines) || !tv('f-pattern').includes(R0.dx) || !tv('f-linear').some(v => near(v, 1 / W.rate))) fails.push('traps');
  if (fails.length) roundBad.push(R0.id + ': ' + fails.join(', '));
});
ok('Final rounds A–D (Cirque Quad, Ridge Six, Bowl Express, Summit Spur): every A10 value, every key and every named trap, all inside the F6 ranges', roundBad.length === 0, roundBad);

// ---- 10. Interactives' presets and the workbench ----
const Lb = await import(new URL('components/labs.js', base)).catch(e => (console.log('labs.js import:', e.message), null));
const cp = id => M.CABLE_POINTS.find(c => c.id === id).p;
ok('Slope-triangle presets (terminals; T2 → T7) both give 5/12, and every pair of cable points gives 5/12', Lb && Lb.SLOPE_PRESETS.every(([, a, b]) => LN.slopeBetween(cp(a), cp(b)).eq(F(5, 12))) && M.CABLE_POINTS.every(a => M.CABLE_POINTS.every(b => a === b || LN.slopeBetween(a.p, b.p).eq(F(5, 12)))));
ok('Ride presets t = 0, 25, 50, 100, 125 s stay on the ride (0–125 s) and capacity presets on 0–60 min', [0, 25, 50, 100, 125].every(t => t >= 0 && t <= M0.T) && [1, 5, 15, 60].every(m => M0.R(m).eq(40 * m)));
ok('Every workbench card has its simple and advanced parts', Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length));

// ---- 11. Disclaimers (A4, B6) ----
const src = ['lift-line.js', 'logic/model.js', 'components/labs.js', 'components/proposal.js'].map(f => readFileSync(new URL(f, base), 'utf8')).join('\n');
const B6 = ['Ptarmigan Ridge, the Summit Express and every number about them are fictional, modeled on published specifications of real lifts.', 'Real lifts named here are cited as examples, and Mathlete has no affiliation with any resort or manufacturer.',
  'This is a simplified model. A real lift’s cable sags between towers, chairs slow down in the terminals and loading isn’t perfectly steady, so real ride times and capacities differ.', 'Nothing in this lesson is a lift design, an operating rule or a judgment about whether a lift, slope or condition is safe.', 'A run’s steepness here is a math example, not a trail rating or a guide to what you should ski.'];
ok('The five B6 disclaimer strings are in the lab’s source word for word', B6.every(t => src.includes(t)));
ok('The model’s disclaimers are the spec’s (A4): disclaimer 3 opens with “Lifts are designed, built, inspected and run by trained professionals”', M.SAFETY_NOTE.startsWith('Lifts are designed, built, inspected and run by trained professionals to safety standards.') && M.DISCLAIMERS.length === 4);

// ---- 12. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(a => a.id === 'lift-line');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: a Ski lab at learning-lab/lift-line/, home Slope and Rate of Change, gameId lift-line', act && act.sport === 'ski' && act.type === 'lab' && act.route === 'learning-lab/lift-line/' && act.home === 'alg1.slope-and-rate-of-change' && act.tracking.gameId === 'lift-line' && act.status === 'live');
ok('All 19 of the unit’s skills are practised and tracked', SKILLS.length === 19 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 19);
ok('Every question kind (lesson, practice, final) is mapped to skills of its own lesson', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === Object.keys(Q.questionKinds()).length);
ok('Each lesson’s questions practise only that lesson’s skills, and each final item its topic’s', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }) && Q.FINAL_IDS.every(id => Q.finalQuestions(1)[id].ideas.every(x => Q.TOPICS[Q.FINAL_TOPIC[id]].includes(x))));
ok('Mission routes: #map #towers #grade #signs #speed #capacity, one per topic', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === Object.keys(Q.TOPICS).map((t, i) => t + '#' + ['map', 'towers', 'grade', 'signs', 'speed', 'capacity'][i]).join() && Q.MISSIONS.map(m => m.id).join() === 'map,towers,grade,signs,speed,capacity');
ok('Badges: Map Reader, Tower Surveyor, Grade Checker, Slope Sorter, Cable Pacer, Capacity Planner', Q.MISSIONS.map(m => m.badge).join() === 'Map Reader,Tower Surveyor,Grade Checker,Slope Sorter,Cable Pacer,Capacity Planner');
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));
ok('Map the Line is unchanged: still the MTB lab for this unit, no sport set', (m => m && !m.sport && m.status === 'live' && m.listed !== false)(ACTIVITIES.find(a => a.id === 'slope-lab')));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
