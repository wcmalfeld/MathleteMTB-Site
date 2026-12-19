#!/usr/bin/env node
// Tests for Halfturn (learning-lab/halfturn/, Mathlete MTB, Geometry Unit 5:
// Transformations): every A10 value of the spec
// (lesson-specifications/approved/geometry/geometry-u5-transformations.md),
// recomputed here with the kit's exact fractions and transformation rules
// written out independently, and compared with the spec's numbers written out
// below (this file doesn't import the spec's script); the kit's new
// transforms.js, the speakNotation additions and checkFields' combination
// traps; every question in every lesson, practice sheet (a large seeded
// sample) and final round; symmetry counted from the feature positions; the
// disclaimers; and the curriculum mapping.
//   node scripts/test-halfturn.mjs   (add -v to list every check)

const base = new URL('../learning-lab/halfturn/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const { Frac } = await kit('frac.js');
const T = await kit('transforms.js'), TR = await kit('triangles.js'), V = await kit('validate.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = (n, d = 1) => (n instanceof Frac ? n : typeof n === 'number' && !Number.isInteger(n) ? Frac.of(n) : new Frac(n, d));
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const eqP = (a, b) => a.length === b.length && a.every((v, i) => near(v, b[i]));
const r2 = v => Math.round(Number(v) * 100) / 100;
const read = p => readFileSync(new URL(p, base), 'utf8');
const labsSrc = read('components/labs.js'), sheetSrc = read('components/sheet.js'), labSrc = read('halfturn.js');

// The rules, written out here independently (exact): reflections over the four lines, counterclockwise quarter turns, dilation.
const REF = { 'x-axis': ([x, y]) => [F(x), F(y).neg()], 'y-axis': ([x, y]) => [F(x).neg(), F(y)], 'y=x': ([x, y]) => [F(y), F(x)], 'y=-x': ([x, y]) => [F(y).neg(), F(x).neg()] };
const ROT = (p, deg) => { let [x, y] = p.map(v => F(v)); for (let i = 0; i < ((deg / 90) % 4 + 4) % 4; i++) [x, y] = [y.neg(), x]; return [x, y]; };
const DIL = (p, k, c = [0, 0]) => [F(c[0]).add(F(p[0]).sub(F(c[0])).mul(F(k))), F(c[1]).add(F(p[1]).sub(F(c[1])).mul(F(k)))];
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// ---- 1. Kit: transforms.js, speakNotation, comboTraps ----
ok('transforms.js: translate, vectorBetween, vectorLength2 exact ((90, 37) + ⟨10, 0⟩ = (100, 37); (12, 5) → (30, −7) is ⟨18, −12⟩; |⟨6, 8⟩|² = 100; fractions kept)', eqP(T.translate([90, 37], [10, 0]), [100, 37]) && eqP(T.vectorBetween([12, 5], [30, -7]), [18, -12]) && T.vectorLength2([6, 8]).eq(100)
  && T.translate([F(1, 2), 0], [F(1, 3), 0])[0].eq(F(5, 6)));
ok('transforms.js: reflect over the x-axis, y-axis, y = x and y = −x equals the rules written out here for 200 points; any other line throws', (() => { for (let n = 0; n < 200; n++) { const p = [(n * 7) % 81 - 40, (n * 13) % 81 - 40]; for (const L of Object.keys(REF)) if (!eqP(T.reflect(p, L), REF[L](p))) return false; } try { T.reflect([1, 2], 'y=2x'); return false; } catch { return true; } })());
ok('transforms.js: rotate by 0, 90, 180, 270, 360 and −90 equals the quarter-turn rule (counterclockwise); 45° throws', (() => { for (let n = 0; n < 200; n++) { const p = [(n * 11) % 81 - 40, (n * 5) % 81 - 40]; for (const a of [0, 90, 180, 270, 360, -90]) if (!eqP(T.rotate(p, a), ROT(p, a))) return false; } try { T.rotate([1, 2], 45); return false; } catch { return true; } })() && eqP(T.rotate([30, 4], 90), [-4, 30]));
ok('transforms.js: dilate from the origin and from another centre ((16, 40) × 9/8 → (18, 45); P(14, 13) from C(10, 10) × 2 → (18, 16)), reflectX / reflectY over x = a and y = b', eqP(T.dilate([16, 40], F(9, 8)), [18, 45]) && eqP(T.dilate([14, 13], 2, [10, 10]), [18, 16]) && eqP(T.dilate([14, 13], 2, [10, 10]), DIL([14, 13], 2, [10, 10]))
  && eqP(T.reflectX([3, 5], 10), [17, 5]) && eqP(T.reflectY([3, 5], 10), [3, 15]));
ok('transforms.js: composeReflections(a, b) = 2(b − a) mod 360, checked against the coordinate rules for every ordered pair of the four lines and 50 points', (() => { for (const a of Object.keys(REF)) for (const b of Object.keys(REF)) if (a !== b) for (let n = 0; n < 50; n++) { const p = [n - 25, 2 * n - 31]; if (!eqP(REF[b](REF[a](p)), ROT(p, T.composeReflections(T.LINE_ANGLES[a], T.LINE_ANGLES[b])))) return false; } return true; })()
  && T.composeReflections(0, 30) === 60 && T.composeReflections(30, 0) === 300 && T.composeReflections(0, 90) === 180);
ok('transforms.js: gcd, rotationalOrder (12 slots and 6 bolts → 6; 8 and 6 → 2; 24 → 24), smallestTurn (6 → 60, 7 → 360/7)', T.gcd(12, 6) === 6 && T.rotationalOrder(12, 6) === 6 && T.rotationalOrder(8, 6) === 2 && T.rotationalOrder(24) === 24 && T.smallestTurn(6).eq(60) && T.smallestTurn(7).eq(F(360, 7)));
ok('speakNotation (triangles.js): ⟨10, 0⟩ → “the vector 10, 0”, “ → ” → “ goes to ”, U′ → “U prime”, and √ still read as “root”', (s => /the vector 10, 0/.test(s(' ⟨10, 0⟩')) && / goes to /.test(s('(x, y) → (x + 10, y)')) && /U prime/.test(s('U′(100, 37)')) && /S1 prime/.test(s('S1′')) && !/[⟨⟩→′]/.test(s('⟨1, 2⟩ (x, y) → (y, x) A′')))(TR.speakNotation) && /root/.test(TR.speakNotation('11√3')));
const fx = [{ id: 'x', label: 'x', answer: 100 }, { id: 'y', label: 'y', answer: 37 }], combos = [{ values: { x: 90, y: 47 }, code: 'translate-wrong-axis', message: 'm1' }, { values: { x: 80, y: 37 }, code: 'translate-sign', message: 'm2' }];
ok('validate.js checkFields comboTraps: a whole wrong point is named by its code; the right point, a half-empty point or a different wrong point isn’t; without combos nothing changes', V.checkFields(fx, { x: '90', y: '47' }, combos).code === 'translate-wrong-axis' && V.checkFields(fx, { x: '80', y: '37' }, combos).code === 'translate-sign'
  && V.checkFields(fx, { x: '100', y: '37' }, combos).correct && V.checkFields(fx, { x: '90', y: '' }, combos).code !== 'translate-wrong-axis' && !['translate-wrong-axis', 'translate-sign'].includes(V.checkFields(fx, { x: '80', y: '47' }, combos).code) && V.checkFields(fx, { x: '90', y: '47' }).code !== 'translate-wrong-axis'
  && /q\.comboTraps/.test(readFileSync(new URL('../learning-lab/lesson-kit/ask.js', import.meta.url), 'utf8')));
const kitText = ['transforms.js', 'triangles.js', 'ask.js', 'validate.js', 'missions.js', 'frac.js', 'polygons.js'].map(f => readFileSync(new URL('../learning-lab/lesson-kit/' + f, import.meta.url), 'utf8')).join('\n');
ok('The kit doesn’t mention this lab, and transforms.js has no trigonometry, eval or DOM', !/halfturn|\bH6\b/i.test(kitText) && !/Math\.(sin|cos|tan)|\beval\(|new Function|document\./.test(readFileSync(new URL('../learning-lab/lesson-kit/transforms.js', import.meta.url), 'utf8')));

// ---- 2. The central model (A5, A10), recomputed here ----
ok('Radii 80, 90, 101.5; k 9/8 (160 → 180), 203/160 ≈ 1.27, 203/180 ≈ 1.13, 8/9 ≈ 0.89', M.RADIUS[160].eq(80) && M.RADIUS[180].eq(90) && M.RADIUS[203].eq(F(203, 2)) && M.K180.eq(F(9, 8)) && M.K203.eq(F(203, 160)) && r2(M.K203) === 1.27 && M.K203_180.eq(F(203, 180)) && r2(M.K203_180) === 1.13 && M.KBACK.eq(F(8, 9)) && r2(M.KBACK) === 0.89);
ok('Bolts: radius 22 at 0°, 60°, …, 300°; B2 = (11, 11√3 ≈ 19.05) by the 30-60-90 triangle; B4 = (−22, 0)', M.BOLT_R === 22 && M.BOLT_ANGLES.join() === '0,60,120,180,240,300' && Number(M.B2.x) === 11 && TR.surdText(M.B2.y) === '11√3' && r2(M.B2.y.value) === 19.05 && TR.special3060(11).hyp.eq(22)
  && near(Number(M.B2.x) ** 2 + M.B2.y.value ** 2, 484) && M.BOLTS[3].text.includes('−22'));
const shoelace = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const KP = [[0, 40], [8, 48], [0, 64], [-8, 48]], SP = [[30, 4], [50, 12], [52, 18], [32, 10]];
ok('The Classic cutout: K1–K4 (0, 40), (8, 48), (0, 64), (−8, 48); sides 8√2 and 8√5 ≈ 17.89; area 192 (shoelace and ½ × 24 × 16)', M.KITE_PTS.map(p => p.join()).join(';') === KP.map(p => p.join()).join(';') && TR.surdText(M.CLASSIC.side1) === '8√2' && TR.surdText(M.CLASSIC.side2) === '8√5' && r2(M.CLASSIC.side2.value) === 17.89
  && M.CLASSIC.area.eq(192) && shoelace(KP) === 192 && 24 * 16 / 2 === 192);
ok('At 180: (0, 45), (9, 54), (0, 72), (−9, 54); side 9√5 ≈ 20.12; area 243 = 192 × (9/8)²; at 203: 192 × (203/160)² ≈ 309.07', M.CLASSIC180.pts.every((p, i) => eqP(p, DIL(KP[i], F(9, 8)))) && eqP(M.CLASSIC180.pts[1], [9, 54]) && TR.surdText(M.CLASSIC180.side2) === '9√5' && r2(M.CLASSIC180.side2.value) === 20.12
  && M.CLASSIC180.area.eq(243) && shoelace(M.CLASSIC180.pts.map(p => p.map(Number))) === 243 && r2(M.CLASSIC203.area) === 309.07);
ok('The Sweep slot S1–S4 (30, 4), (50, 12), (52, 18), (32, 10): a parallelogram (opposite edges equal vectors), slope 0.4, area 104', M.SLOT_PTS.map(p => p.join()).join(';') === SP.map(p => p.join()).join(';') && eqP(T.vectorBetween(SP[0], SP[1]), T.vectorBetween(SP[3], SP[2])) && eqP(T.vectorBetween(SP[0], SP[3]), T.vectorBetween(SP[1], SP[2]))
  && near(M.SWEEP.slope, 0.4) && near(M.SWEEP.area, 104) && shoelace(SP) === 104);
ok('Caliper moves 10, 21.5, 11.5 (half the diameter change); front bolts (90, ±37), 74 apart; at 180 → ⟨10, 0⟩, U′ (100, 37); at 203 U′ (111.5, 37)', M.move(160, 180).eq(10) && M.move(160, 203).eq(F(43, 2)) && M.move(180, 203).eq(F(23, 2)) && M.FRONT_GAP.coef.eq(74) && M.FRONT_GAP.rad === 1
  && eqP(M.frontAt(180).v, [10, 0]) && eqP(M.frontAt(180).U, [100, 37]) && eqP(M.frontAt(203).U, [111.5, 37]) && eqP(M.frontAt(203).L, [111.5, -37]));
ok('Rear pad R(64, −48) on radius 80, direction ⟨4/5, −3/5⟩; at 180 (72, −54), at 203 (81.2, −60.9); each equals the dilation of R from the hub by 9/8 and 203/160', 64 ** 2 + 48 ** 2 === 80 ** 2 && eqP(M.rearAt(180).R, [72, -54]) && eqP(M.rearAt(203).R, [81.2, -60.9])
  && eqP(M.rearAt(180).R, DIL([64, -48], F(9, 8))) && eqP(M.rearAt(203).R, DIL([64, -48], F(203, 160))) && M.REAR_LEN.coef.eq(10) && M.REAR_LEN.rad === 1);
ok('The badge: C(10, 10), P(14, 13), k = 2 → (18, 16) (from the origin (28, 26)); 2 lines, order 2', eqP(DIL(M.BADGE.P, 2, M.BADGE.C), [18, 16]) && eqP(M.BADGE.image, [18, 16]) && eqP(M.BADGE.fromOrigin, [28, 26]) && M.BADGE.lines === 2 && M.BADGE.order === 2);

// Symmetry counted from the feature positions (A10): a turn or a line counts only if it carries every feature (slots, cutouts, bolts) onto one of the same kind.
const mod = a => ((a % 360) + 360) % 360;
const sameSet = (A, B) => A.length === B.length && A.every(a => B.some(b => near(mod(a), mod(b), 1e-7) || near(Math.abs(mod(a) - mod(b)), 360, 1e-7)));
function countOrder(sets) { let n = 0; for (let t = 0; t < 360; t += 0.5) if (sets.every(S => sameSet(S.map(a => a + t), S))) n++; return n; }
// A line through the hub at θ maps the angle a to 2θ − a; a slanted feature (the Sweep's slot) never matches its own mirror image.
function countLines(sets, slanted) { if (slanted) return 0; let n = 0; for (let th = 0; th < 180; th += 0.5) if (sets.every(S => sameSet(S.map(a => 2 * th - a), S))) n++; return n; }
const ring = (k, off = 0) => Array.from({ length: k }, (_, i) => off + i * 360 / k);
const bolts = ring(6), slotsSlanted = !sameSet([0], [0]) || !eqP(REF['x-axis'](SP[0]), SP[0]);   // the slot isn't its own mirror image across its radial line
ok('Symmetry from the positions: bolts 6 lines and order 6; the Classic 6 and 6; the Sweep 0 lines, slots order 12, whole rotor order 6; the model agrees', countOrder([bolts]) === 6 && countLines([bolts]) === 6 && countOrder([M.CLASSIC_ANGLES, bolts]) === 6 && countLines([M.CLASSIC_ANGLES, bolts]) === 6
  && countOrder([M.SWEEP_ANGLES]) === 12 && countLines([M.SWEEP_ANGLES, bolts], slotsSlanted) === 0 && countOrder([M.SWEEP_ANGLES, bolts]) === 6
  && M.orderOf('bolts') === 6 && M.linesOf('bolts') === 6 && M.orderOf('classic') === 6 && M.linesOf('classic') === 6 && M.orderOf('sweep') === 6 && M.linesOf('sweep') === 0);
ok('The kite is its own mirror image across its radial line (so the Classic’s lines are real), and the slot isn’t (so the Sweep has none)', KP.every(p => KP.some(q => eqP(REF['y-axis'](p), q))) && !SP.every(p => SP.some(q => eqP(REF['x-axis'](p), q))));
ok('Order with six bolts = gcd(slots, 6), counted from the positions for every slot count 4–24 (A10)', Array.from({ length: 21 }, (_, i) => i + 4).every(s => countOrder([ring(s), bolts]) === gcd(s, 6) && M.patternFacts(s, true, true).order === gcd(s, 6) && M.patternFacts(s, true, true).lines === 0));

// ---- 3. Every lesson question's key (A7, printed by the spec's script A10.2) ----
const QQ = Q.QUESTIONS;
const right = x => x.type === 'choice' ? x.options.find(o => o.correct).text : x.type === 'multi' ? x.options.filter(o => o.correct).map(o => o.text).join(' | ') : x.type === 'fields' ? x.fields.map(f => +Number(f.answer).toFixed(4)).join(',') : +Number(x.answer).toFixed(4);
const KEY = {
  'tr-slide-point': '100,37', 'tr-same-length': 74, 'tr-vector-read': '10,0', 'tr-203': '111.5,37', 'tr-chain': '21.5,0', 'tr-back': '-10,0', 'tr-rear': '72,-54', 'tr-rear-length': 10, 'tr-rear-203': '81.2,-60.9', 'tr-slot-move': '18,9,40,23',
  'tr-rule-write': '(x, y) → (x − 12, y + 5)', 'kc-tr-1': '-14,6', 'kc-tr-2': '-8,0',
  'rf-seen-other-side': '-50,12', 'rf-rule-x': '52,-18', 'rf-rule-yx': '4,30', 'rf-rule-ynx': '-12,-50', 'rf-slope-flip': -0.4, 'rf-compose-180': '-30,-4', 'rf-compose-90': 90, 'rf-classic-lines': 60,
  'rf-order-matters': '90° clockwise (270° counterclockwise)', 'rf-line-other': '90,63', 'kc-rf-1': '-7,-18', 'kc-rf-2': '-5,12', 'kc-rf-3': 90,
  'ro-bolt-angle': 60, 'ro-b4': '-22,0', 'ro-quarter': '0,22', 'ro-b2': '11,19.0526', 'ro-rule-90': '-4,30', 'ro-rule-180': '-50,-12', 'ro-rule-270': '18,-52', 'ro-classic': '-48,8', 'ro-star': 120, 'ro-maps-onto': '60° | 120° | 180° | 240°',
  'ro-sym-angle': 60, 'ro-sweep-angle': 30, 'ro-turns': '-22,0', 'ro-quarter-bolt': 'no', 'kc-ro-1': '14,9', 'kc-ro-2': '6,-25', 'kc-ro-3': 40,
  'di-k-180': 1.125, 'di-k-203': 1.2688, 'di-k-back': 0.8889, 'di-cutout': '9,54,0,72', 'di-side': 20.1246, 'di-area': 243, 'di-bolt': '24.75,0', 'di-half': 40, 'di-line': 'the same line', 'di-centre-other': '18,16', 'di-pad-link': 1.125,
  'kc-di-1': '18,-30', 'kc-di-2': 1.25, 'kc-di-3': 900,
  'sy-classic-lines': 6, 'sy-classic-order': 6, 'sy-sweep-lines': 0, 'sy-sweep-order-slots': 12, 'sy-sweep-order-rotor': 6, 'sy-badge': '2,2', 'sy-design-tick': '6 | 12 | 18', 'sy-design-8': 2, 'sy-bolts-lines': 6, 'sy-which': 'the Classic', 'kc-sy-1': 5, 'kc-sy-2': 10
};
const keyBad = Object.entries(KEY).filter(([id, v]) => !QQ[id] || String(right(QQ[id])) !== String(v)).map(([id]) => id + ' = ' + (QQ[id] ? right(QQ[id]) : 'missing'));
ok(`The ${Object.keys(KEY).length} lesson answers with a value match the spec’s A10.2 output`, keyBad.length === 0, keyBad);
// Spec traps (A10.2) for the point items: each whole wrong point is reached with a code.
const PT_TRAPS = { 'tr-slide-point': ['90,47', '80,37'], 'tr-203': ['133,37'], 'tr-chain': ['1.5,0'], 'tr-rear': ['56,-42'], 'tr-rear-203': ['85.5,-69.5'], 'rf-seen-other-side': ['50,-12'], 'rf-rule-x': ['-52,18'], 'rf-rule-yx': ['-4,30'], 'rf-rule-ynx': ['12,50'],
  'rf-compose-180': ['30,-4'], 'rf-line-other': ['90,-37'], 'ro-b4': ['0,-22'], 'ro-quarter': ['0,-22'], 'ro-rule-90': ['4,-30', '4,30'], 'ro-rule-180': ['-50,12'], 'ro-rule-270': ['-18,52'], 'ro-classic': ['48,-8'], 'ro-turns': ['22,0'], 'di-bolt': ['22,0'], 'di-centre-other': ['28,26'], 'kc-di-1': ['18,-20'] };
const ptBad = [];
for (const [id, list] of Object.entries(PT_TRAPS)) for (const t of list) { const x = QQ[id], vals = t.split(',').map(Number), r = V.checkFields(x.fields, Object.fromEntries(x.fields.map((f, i) => [f.id, String(vals[i])])), x.comboTraps); if (r.correct || !Q.MISCONCEPTIONS[r.code]) ptBad.push(id + ' ' + t + ' → ' + r.code); }
ok('Every point trap in A10.2 is reached as a whole point with an A8 code', ptBad.length === 0, ptBad);
const NUM_TRAPS = { 'tr-same-length': [84], 'tr-rear-length': [14, 2], 'rf-slope-flip': [0.4], 'rf-compose-90': [45], 'rf-classic-lines': [30], 'ro-bolt-angle': [6], 'ro-star': [60], 'ro-sym-angle': [6], 'ro-sweep-angle': [12], 'kc-ro-3': [9], 'di-k-180': [10], 'di-k-203': [21.5, 43],
  'di-k-back': [1.125], 'di-side': [17.89], 'di-area': [216], 'di-half': [160], 'di-pad-link': [10], 'kc-di-2': [15, 0.8], 'kc-di-3': [300], 'sy-classic-lines': [12], 'sy-classic-order': [12], 'sy-sweep-lines': [12], 'sy-sweep-order-slots': [6], 'sy-sweep-order-rotor': [12],
  'sy-design-8': [8], 'sy-bolts-lines': [3], 'kc-sy-1': [10], 'kc-sy-2': [20], 'kc-rf-3': [45] };
const numBad = [];
for (const [id, list] of Object.entries(NUM_TRAPS)) for (const t of list) { const r = V.checkNumber(QQ[id], String(t)); if (r.correct || !Q.MISCONCEPTIONS[r.code]) numBad.push(id + ' ' + t + ' → ' + r.code); }
ok('Every number trap in A10.2 is reached with an A8 code', numBad.length === 0, numBad);
ok('Exact forms are accepted where the spec allows them: ro-b2 y as 11√3, di-side as 9√5, the scale factors as 9/8, 203/160 and 8/9', V.checkFields(QQ['ro-b2'].fields, { x: '11', y: '11√3' }).correct && V.checkNumber(QQ['di-side'], '9√5').correct && V.checkNumber(QQ['di-k-180'], '9/8').correct && V.checkNumber(QQ['di-k-203'], '203/160').correct && V.checkNumber(QQ['di-k-back'], '8/9').correct
  && V.checkFields(QQ['ro-b2'].fields, { x: '11√3', y: '11' }, QQ['ro-b2'].comboTraps).code === 'special-swap');
ok('Rotation and reflection items equal the rules written out here (ro-rule-90/180/270, ro-classic, ro-b4, rf-rule-x/yx/ynx, rf-seen-other-side, rf-compose-180)', eqP(ROT([30, 4], 90), [-4, 30]) && eqP(ROT([50, 12], 180), [-50, -12]) && eqP(ROT([52, 18], 270), [18, -52]) && eqP(ROT([8, 48], 90), [-48, 8]) && eqP(ROT([22, 0], 180), [-22, 0])
  && eqP(REF['x-axis']([52, 18]), [52, -18]) && eqP(REF['y=x']([30, 4]), [4, 30]) && eqP(REF['y=-x']([50, 12]), [-12, -50]) && eqP(REF['y-axis']([50, 12]), [-50, 12]) && eqP(REF['y-axis'](REF['x-axis']([30, 4])), [-30, -4])
  && right(QQ['ro-rule-90']) === '-4,30' && right(QQ['ro-classic']) === '-48,8' && right(QQ['rf-rule-ynx']) === '-12,-50');

// ---- 4. Every question is well-formed, accepts its own answer, and no trap equals it ----
const A8_SPEC = ['translate-sign', 'translate-wrong-axis', 'translate-stretches', 'translate-coords-same', 'rule-not-translation', 'vector-reversed', 'vector-add-parts', 'vector-not-scaled', 'diameter-not-radius', 'compose-subtract', 'missed-one', 'reflect-wrong-axis', 'reflect-as-rotate', 'reflect-keeps-slant',
  'reflect-keeps-turn', 'compose-step', 'compose-not-double', 'compose-order', 'order-vs-angle', 'rotate-wrong-angle', 'rotate-direction', 'rotate-as-reflect', 'special-swap', 'star-every-bolt', 'rot-sym-90', 'rot-full-turns', 'scale-difference', 'scale-inverted', 'dilate-one-coord', 'dilate-length-same',
  'dilate-angle-scaled', 'area-k-not-k2', 'dilate-everything', 'dilate-line-moves', 'dilate-wrong-centre', 'lines-double', 'lines-vs-order', 'lines-through-only', 'extra-lines', 'order-ignores-bolts', 'order-bolts-only', 'order-not-multiple', 'arrow-reason'];
const A8 = new Set(Object.keys(Q.MISCONCEPTIONS));
ok('The misconception list is exactly the spec’s 43 codes (A8)', [...A8].sort().join() === A8_SPEC.slice().sort().join() && A8_SPEC.length === 43);
ok('Every A8 code is in one of the report’s eight slip groups (B4), and every group code is an A8 or kit code', A8_SPEC.every(c => Object.values(Q.SLIP_GROUPS).some(G => G.codes.includes(c))) && Object.keys(Q.SLIP_GROUPS).length === 8 && Object.values(Q.SLIP_GROUPS).flatMap(G => G.codes).every(c => A8.has(c) || Q.KIT_CODES[c]));
function checkQ(id, x, where) {
  const bad = [], codes = [];
  if (!x || !x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('prompt/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.hints.every(Boolean) || !x.solution) bad.push('hints/solution');
  if (!['beginner', 'intermediate', 'advanced'].includes(x.level)) bad.push('level');
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  if (/undefined|NaN|\[object|Infinity|\bnull\b/.test(x.prompt + x.solution + x.hints.join() + (x.options || []).map(o => o.text + (o.feedback || '')).join() + (x.fields || []).map(f => f.label + (f.traps || []).map(t => t.message).join()).join() + (x.comboTraps || []).map(c => c.message).join())) bad.push('text has undefined/NaN/null');
  if (typeof x.speak !== 'function') bad.push('speak');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); for (const t of x.traps || []) { codes.push(t.code); if (V.checkNumber(x, String(t.value)).correct) bad.push('trap = answer ' + t.value); if (V.checkNumber(x, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); } }
  else if (x.type === 'fields') {
    if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)])), x.comboTraps).correct) bad.push('own answer');
    for (const f of x.fields) for (const t of f.traps || []) { codes.push(t.code); if (V.checkNumber(f, String(t.value)).correct) bad.push('trap = answer'); if (V.checkNumber(f, String(t.value)).code !== t.code) bad.push('trap not reached ' + t.value); }
    for (const c of x.comboTraps || []) { codes.push(c.code); const inp = Object.fromEntries(x.fields.map(f => [f.id, String(c.values[f.id] ?? f.answer)])), r = V.checkFields(x.fields, inp, x.comboTraps); if (r.correct) bad.push('combo = answer ' + JSON.stringify(c.values)); else if (r.code !== c.code) bad.push('combo not reached ' + JSON.stringify(c.values)); }
  }
  else if (x.type === 'choice') { if (x.options.filter(o => o.correct).length !== 1 || x.options.length < 2) bad.push('one right'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); if (!V.checkChoice(x.options, x.options.find(o => o.correct).id).correct) bad.push('own answer'); }
  else if (x.type === 'multi') { const mine = x.options.filter(o => o.correct).map(o => o.id); if (!mine.length || !V.checkMulti(x.options, mine, x.setTraps).correct) bad.push('own answer'); if (new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options'); x.options.filter(o => !o.correct).forEach(o => codes.push(o.code)); for (const t of x.setTraps || []) { codes.push(t.code); if (t.ids.slice().sort().join() === mine.slice().sort().join() || V.checkMulti(x.options, t.ids, x.setTraps).code !== t.code) bad.push('set trap'); } }
  else bad.push('type ' + x.type);
  const unknown = codes.filter(c => c && !A8.has(c) && !Q.KIT_CODES[c]);
  if (unknown.length) bad.push('codes not in A8: ' + unknown.join(','));
  return bad.length ? `${where} ${id}: ${bad.join('; ')}` : null;
}
const problems = Object.entries(QQ).map(([id, x]) => checkQ(id, x, 'lesson')).filter(Boolean);
ok(`All ${Object.keys(QQ).length} lesson questions are well-formed, accept their own answer, every trap and combination trap is reached with its code, and every code is in A8`, problems.length === 0, problems.slice(0, 6));
const usedCodes = new Set(); const collect = x => { for (const o of x.options || []) if (!o.correct && o.code) usedCodes.add(o.code); for (const f of x.fields || []) for (const t of f.traps || []) usedCodes.add(t.code); for (const t of [...(x.traps || []), ...(x.comboTraps || []), ...(x.setTraps || [])]) usedCodes.add(t.code); };
Object.values(QQ).forEach(collect); for (let r = 1; r <= 4; r++) Object.values(Q.finalQuestions(r)).forEach(x => x && typeof x === 'object' && collect(x));
for (const P of Object.values(Q.PRACTICE)) for (let n = 0; n < 50; n++) { const X = P.questions(n); P.ids.forEach(id => collect(X[id])); }
ok('Every A8 code is used by at least one trap somewhere in the lab', A8_SPEC.every(c => usedCodes.has(c)), A8_SPEC.filter(c => !usedCodes.has(c)));
ok('sy-write is a written response, saved and printed, not a graded question kind', !QQ['sy-write'] && !Q.questionKinds()['sy-write'] && /writtenResponse\(ctx, 'sy-write'/.test(labSrc) && /P\.written\('sy-write'\)/.test(sheetSrc));
const SAMPLE = 400, pProblems = [];
for (const [mid, P] of Object.entries(Q.PRACTICE)) for (let n = 0; n < SAMPLE; n++) { const X = P.questions(n); for (const id of P.ids) { const r = X[id] ? checkQ(id, X[id], `${mid} sheet ${n}`) : `${mid} sheet ${n}: ${id} missing`; if (r) pProblems.push(r); } }
ok(`Practice: ${SAMPLE} seeded sheets per lesson (${SAMPLE * 5} sheets), every question well-formed and accepting its own answer, every trap reached`, pProblems.length === 0, pProblems.slice(0, 6));
ok('Practice ids don’t collide with lesson or final ids, every lesson has a set of 24, and the ten practice kinds are the spec’s', Object.values(Q.PRACTICE).flatMap(p => p.ids).every(id => !QQ[id] && !Q.FINAL_IDS.includes(id)) && Q.MISSIONS.every(m => Q.PRACTICE[m.id] && Q.PRACTICE[m.id].count === 24) && M.PRACTICE_COUNT === 24
  && Object.values(Q.PRACTICE).flatMap(p => p.ids).sort().join() === ['p-tr-image', 'p-tr-vector', 'p-rf-image', 'p-rf-compose', 'p-ro-image', 'p-ro-angle', 'p-di-image', 'p-di-area', 'p-sy-order', 'p-sy-lines'].sort().join());
const fProblems = [];
for (let r = 1; r <= 4; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round ' + r); if (x) fProblems.push(x); } }
ok('Final: all 10 items in all four rounds are well-formed, accept their own answer, and no trap equals it', fProblems.length === 0, fProblems.slice(0, 6));

// ---- 5. Practice answers recomputed from each sheet with the rules written out here (A6 item 9, A10) ----
const ans = x => x.type === 'fields' ? x.fields.map(f => Number(f.answer)) : Number(x.answer);
const LINES_OF = { square: 4, rectangle: 2, rhombus: 2, kite: 1, isoTrap: 1, parallelogram: 0, triangle: 3, pentagon: 5, hexagon: 6 };
const pBad = [];
for (let n = 0; n < 1000; n++) {
  const s = Q.PRACTICE.translate.questions(n), sh = s.sheet;
  if (!eqP(ans(s['p-tr-image']), [sh.P[0] + sh.v[0], sh.P[1] + sh.v[1]]) || !eqP(ans(s['p-tr-vector']), [sh.to[0] - sh.from[0], sh.to[1] - sh.from[1]]) || (!sh.v[0] && !sh.v[1])) pBad.push('translate ' + n);
  const m = Q.PRACTICE.reflect.questions(n), mh = m.sheet;
  if (!eqP(ans(m['p-rf-image']), REF[mh.line](mh.P)) || eqP(REF[mh.line](mh.P), mh.P) || !near(ans(m['p-rf-compose']), mod(2 * (T.LINE_ANGLES[mh.second] - T.LINE_ANGLES[mh.first]))) || !mh.P[0] || !mh.P[1] || Math.abs(mh.P[0]) === Math.abs(mh.P[1])) pBad.push('reflect ' + n);
  const t = Q.PRACTICE.rotate.questions(n), th = t.sheet;
  if (!eqP(ans(t['p-ro-image']), ROT(th.P, th.angle)) || !near(ans(t['p-ro-angle']), 360 / th.count) || !Number.isInteger(360 / th.count) || 360 / th.count === th.count) pBad.push('rotate ' + n);
  const d = Q.PRACTICE.dilate.questions(n), dh = d.sheet, k = F(dh.radii[1], dh.radii[0]);
  if (!eqP(ans(d['p-di-image']), DIL(dh.P, F(dh.k.n, dh.k.d))) || !DIL(dh.P, F(dh.k.n, dh.k.d)).every(v => v.mul(8).d === 1) || !near(ans(d['p-di-area']), F(dh.area).mul(k).mul(k)) || near(ans(d['p-di-area']), F(dh.area).mul(k))) pBad.push('dilate ' + n);
  const y = Q.PRACTICE.symmetry.questions(n), yh = y.sheet;
  if (ans(y['p-sy-order']) !== countOrder([ring(yh.slots), bolts]) || ans(y['p-sy-lines']) !== LINES_OF[yh.shape]) pBad.push('symmetry ' + n);
}
ok('1,000 seeded sheets of each kind: every answer recomputed here (rules, the composition angle, k² area, order from the positions, lines of the shape); no fixed reflections, |x| ≠ |y|, whole 360 ÷ n ≠ n, dilations on eighths', pBad.length === 0, pBad.slice(0, 6));
ok('The shapes’ lines of symmetry (practice and final) match the standard counts', Object.entries(LINES_OF).every(([k, v]) => M.SHAPES[k] && M.SHAPES[k].lines === v) && M.SHAPE_KEYS.length === Object.keys(LINES_OF).length);
ok('Practice ranges (A10): rotational counts {3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24}, k from {9/8, 5/4, 3/2, 1/2, 3/4}, six radius pairs', M.SYM_COUNTS.join() === '3,4,5,6,8,9,10,12,15,18,20,24' && M.DIL_KS.map(String).join() === '9/8,5/4,3/2,1/2,3/4' && M.RADIUS_PAIRS.length === 6);

// ---- 6. The final's four rounds (A9, A10) ----
const RV = {
  A: { tr: [[3, 17], [-27, 33]], vec: [[18, -12], [-18, 12]], rf: [[-24, -9], [24, 9]], comp: [30, 15], rot: [[5, 14], [-5, -14]], sym: [45, 8], dil: [[18, 45], [18, 40]], scale: [162, 144], lines: [2, 4], order: [6, 24] },
  B: { tr: [[15, 12], [65, -48]], vec: [[24, 0], [-24, 0]], rf: [[32, -15], [-32, 15]], comp: [80, 40], rot: [[9, -26], [9, 26]], sym: [72, 5], dil: [[27, -63], [27, -56]], scale: [337.5, 225], lines: [2, 4], order: [3, 9] },
  C: { tr: [[-12, -5], [-48, -23]], vec: [[-16, 12], [16, -12]], rf: [[18, -27], [-18, 27]], comp: [100, 50], rot: [[8, -31], [-8, 31]], sym: [36, 10], dil: [[-24, 36], [-24, 45]], scale: [250, 200], lines: [1, 2], order: [2, 10] },
  D: { tr: [[-13, -8], [27, 74]], vec: [[0, 21], [0, -21]], rf: [[-6, 21], [6, -21]], comp: [150, 75], rot: [[22, -16], [-22, 16]], sym: [18, 20], dil: [[-50, 80], [-50, 64]], scale: [144, 216], lines: [0, 2], order: [3, 15] }
};
const comboCode = (x, vals) => V.checkFields(x.fields, Object.fromEntries(x.fields.map((f, i) => [f.id, String(vals[i])])), x.comboTraps);
const roundBad = [];
M.ROUNDS.forEach((R, i) => {
  const W = RV[R.id], X = Q.finalQuestions(i + 1), fails = [], numTrap = (id, v) => { const r = V.checkNumber(X[id], String(v)); return !r.correct && A8.has(r.code); }, ptTrap = (id, v) => { const r = comboCode(X[id], v); return !r.correct && A8.has(r.code); };
  if (!(eqP(ans(X['f-translate']), W.tr[0]) && eqP(T.translate(...R.tr), W.tr[0]) && ptTrap('f-translate', W.tr[1]))) fails.push('f-translate');
  if (!(eqP(ans(X['f-vector']), W.vec[0]) && eqP(T.vectorBetween(...R.vec), W.vec[0]) && ptTrap('f-vector', W.vec[1]))) fails.push('f-vector');
  if (!(eqP(ans(X['f-reflect']), W.rf[0]) && eqP(REF[R.rf[1]](R.rf[0]), W.rf[0]) && ptTrap('f-reflect', W.rf[1]))) fails.push('f-reflect');
  if (!(near(ans(X['f-compose']), W.comp[0]) && W.comp[0] === 2 * R.comp && numTrap('f-compose', W.comp[1]))) fails.push('f-compose');
  if (!(eqP(ans(X['f-rotate']), W.rot[0]) && eqP(ROT(...R.rot), W.rot[0]) && ptTrap('f-rotate', W.rot[1]))) fails.push('f-rotate');
  if (!(near(ans(X['f-rot-sym']), W.sym[0]) && W.sym[0] * R.sym === 360 && numTrap('f-rot-sym', W.sym[1]))) fails.push('f-rot-sym');
  if (!(eqP(ans(X['f-dilate']), W.dil[0]) && eqP(DIL(R.dil[0], F(R.dil[1].n, R.dil[1].d)), W.dil[0]) && ptTrap('f-dilate', W.dil[1]))) fails.push('f-dilate');
  if (!(near(ans(X['f-scale']), W.scale[0]) && near(F(R.area[0]).mul(F(R.area[2], R.area[1])).mul(F(R.area[2], R.area[1])), W.scale[0]) && numTrap('f-scale', W.scale[1]))) fails.push('f-scale');
  if (!(near(ans(X['f-line-sym']), W.lines[0]) && LINES_OF[R.shape] === W.lines[0] && numTrap('f-line-sym', W.lines[1]))) fails.push('f-line-sym');
  if (!(near(ans(X['f-order']), W.order[0]) && countOrder([ring(R.order), bolts]) === W.order[0] && numTrap('f-order', W.order[1]))) fails.push('f-order');
  if (fails.length) roundBad.push(R.id + ': ' + fails.join(', '));
});
ok('Final rounds A–D: every A10 value and named trap, each recomputed here (rules, 2 × angle, 360 ÷ n, k² area, lines of the shape, order from the positions)', roundBad.length === 0, roundBad);
// No final value repeats a lesson item of the same kind (A9, B7).
const lessonPts = Object.values(QQ).filter(x => x.type === 'fields').map(x => ans(x).slice(0, 2).join());
// Points compare by answer; the counting kinds compare by their input (the spec's rule, A10): mirror angles 30° and 45°, rotational counts 6, 9 and 12, slot counts 8 and 12 are the lesson's.
const LESSON = { comp: [30, 45], sym: [6, 9, 12], order: [8, 12], scale: [QQ['di-area'].answer, QQ['kc-di-3'].answer] };
const repeats = [];
M.ROUNDS.forEach((R, i) => { const r = i + 1, X = Q.finalQuestions(r);
  for (const id of ['f-translate', 'f-vector', 'f-reflect', 'f-rotate', 'f-dilate']) if (lessonPts.includes(ans(X[id]).join())) repeats.push(r + ' ' + id);
  if (LESSON.comp.includes(R.comp)) repeats.push(r + ' f-compose'); if (LESSON.sym.includes(R.sym)) repeats.push(r + ' f-rot-sym'); if (LESSON.order.includes(R.order)) repeats.push(r + ' f-order');
  if (LESSON.scale.some(v => near(v, ans(X['f-scale'])))) repeats.push(r + ' f-scale'); });
ok('No final value repeats a lesson item of the same kind', repeats.length === 0, repeats);
ok('Final: pass mark 8 of 10 on the first try; 10 items, two per lesson; round 5 repeats round 1; the title is “Unit 5 Final”', Q.PASS_MARK === 8 && Q.FINAL_IDS.length === 10 && Q.finalQuestions(5).brief === Q.finalQuestions(1).brief && /firstTry: true/.test(labSrc) && /title: 'Unit 5 Final'/.test(labSrc)
  && Object.values(Q.TOPICS).every(ids => Q.FINAL_IDS.filter(f => Q.FINAL_SKILLS[f].some(s => ids.includes(s))).length === 2));
ok('Final items map to the skills in their A7 rows in every round', Q.FINAL_IDS.every(id => [1, 2, 3, 4].every(r => Q.finalQuestions(r)[id].ideas.join() === Q.FINAL_SKILLS[id].join())) && Q.FINAL_SKILLS['f-scale'].join() === 'scale-factor,dilation-properties' && Q.FINAL_SKILLS['f-order'].join() === 'rotational-order,symmetry-in-design');
ok('No final choice item keeps its right option in the same position in all four rounds', Q.FINAL_IDS.every(id => Q.finalQuestions(1)[id].type !== 'choice' || new Set([1, 2, 3, 4].map(r => Q.finalQuestions(r)[id].options.findIndex(o => o.correct))).size > 1));

// ---- 7. Interactives (B3) and the workbench ----
ok('The six tools save their state under their own keys (slide, mover, bench, turntable, sizes, designer), and the report counts them', ['slide', 'mover', 'bench', 'turntable', 'sizes', 'designer'].every(k => new RegExp(`P\\.setData\\('${k}'`).test(labsSrc) && labSrc.includes(`['${k}', `)));
ok('Keyboard: the slot mover moves by the arrow keys (Shift for 5), the turntable turns by the arrows in 30° steps, and the flip button reports its state', /ArrowLeft|ArrowRight/.test(labsSrc) && /shiftKey/.test(labsSrc) && /'aria-pressed'/.test(labsSrc) && /turn the rotor 30/.test(labsSrc));
ok('Drawing positions are for rendering only: no question, model or sheet code uses trigonometry or reads a drawn position', !/Math\.(sin|cos|tan|atan)/.test(read('logic/model.js') + read('logic/questions.js') + sheetSrc) && !/getBoundingClientRect/.test(labsSrc + sheetSrc));
ok('Every workbench card has its simple and advanced parts (15 cards)', Object.keys(WORKBENCH).length === 15 && Object.values(WORKBENCH).every(w => w.title && w.simple.concept && w.simple.formula && w.simple.vars.length && w.simple.example && w.simple.park && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length) && !/undefined|NaN/.test(JSON.stringify(WORKBENCH)));

// ---- 8. Disclaimers (A4, B6) ----
const B6 = ["Halfturn Components, its rotors and its drawings are fictional, a classroom example. The mount spacing and rotor sizes follow published manufacturer documents; the rotor designs and the bolt circle are the lesson's own.",
  "This isn't brake setup advice. Choosing a rotor size, adapters, bolts or torque for a real bike follows the brake and frame makers' instructions, and brake work belongs with a qualified mechanic.",
  "The drawing is geometry only: no braking force, heat or strength is calculated, and the caliper's move is modelled as a simple translation.",
  "Real companies are mentioned as context only. Mathlete isn't affiliated with them."];
ok('The four B6 disclaimer strings are the model’s, word for word (typographic apostrophes), and the design sheet prints all four', B6.map(t => t.replace(/'/g, '’')).join('|') === M.DISCLAIMERS.join('|') && /DISCLAIMERS\.map/.test(sheetSrc));
ok('B6 placement: all four on the opening; strings 2 and 3 beside the caliper slide; string 2 beside the star pattern; string 1 beside the size bench', /const opening = [^\n]*\[FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE\]/.test(labSrc) && /caliperSlide\(ctx\)\), notes\(SETUP_NOTE, GEOMETRY_NOTE\)/.test(labSrc)
  && /turntable\(ctx\)\), notes\(STAR_FACT, SETUP_NOTE\)/.test(labSrc) && /sizeBench\(ctx\)\), notes\(FICTION_NOTE\)/.test(labSrc));
ok('No real rotor or brand is drawn as Halfturn’s (B8): no brand names in the drawings or the sheet', !/Shimano|SRAM|Magura|Hope|TRP|Hayes|Formula|Galfer|Avid/.test(labsSrc + sheetSrc));

// ---- 9. The curriculum mapping (B1, B4, B7) ----
const act = ACTIVITIES.find(a => a.id === 'halfturn');
const SKILLS = Object.entries(Q.TOPICS).flatMap(([t, ids]) => ids.map(i => t + '.' + i));
ok('Activity: an MTB lab at learning-lab/halfturn/, home Translations, gameId halfturn, replaces nothing', act && !act.sport && act.type === 'lab' && act.route === 'learning-lab/halfturn/' && act.home === 'geo.translations' && act.tracking.gameId === 'halfturn' && act.status === 'live' && act.listed !== false && !ACTIVITIES.some(a => a.listed === false && a.replacedBy === 'halfturn'));
ok('All 15 of the unit’s skills are practised and tracked', SKILLS.length === 15 && SKILLS.every(s => act.skills.includes(s)) && act.skills.length === 15);
ok('Every question kind (80 lesson, 10 practice, 10 final = 100; sy-write is written work) is mapped to skills', Object.entries(Q.questionKinds()).every(([id, ideas]) => (act.tracking.questions[id] || []).length === ideas.length) && Object.keys(act.tracking.questions).length === Object.keys(Q.questionKinds()).length && Object.keys(Q.questionKinds()).length === 100 && Object.keys(QQ).length === 80);
ok('Each lesson’s questions practise only that lesson’s skills', Q.MISSIONS.every((m, i) => { const topic = Object.keys(Q.TOPICS)[i]; return m.graded.every(id => QQ[id].ideas.every(x => Q.TOPICS[topic].includes(x))) && Q.PRACTICE[m.id].ids.every(id => Q.PRACTICE[m.id].questions(0)[id].ideas.every(x => Q.TOPICS[topic].includes(x))); }));
ok('Mission routes (B1): #translate #reflect #rotate #dilate #symmetry, one per topic', Object.entries(act.stages).map(([t, s]) => t + '#' + s.route).join() === Object.keys(Q.TOPICS).map((t, i) => t + '#' + ['translate', 'reflect', 'rotate', 'dilate', 'symmetry'][i]).join() && Q.MISSIONS.map(m => m.id).join() === 'translate,reflect,rotate,dilate,symmetry');
ok('Badges and lesson titles are the topic names: Translations, Reflections, Rotations, Dilations, Symmetry', Q.MISSIONS.map(m => m.badge).join() === 'Translations,Reflections,Rotations,Dilations,Symmetry' && Q.MISSIONS.every(m => m.title === m.badge && m.short === m.badge));
ok('Question ids are lowercase and unique across lessons, practice and the final', (all => all.every(id => /^[a-z0-9-]+$/.test(id)) && new Set(all).size === all.length)([...Object.keys(QQ), ...Object.values(Q.PRACTICE).flatMap(p => p.ids), ...Q.FINAL_IDS]));
const rw = readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8');
ok('rewards.sql: the halfturn lab row (geo, session) and halfturn.final with the 10 final ids', /\('halfturn',\s+'Transformations',\s+'lab',\s+'geo',\s+'session'/.test(rw) && Q.FINAL_IDS.every(id => rw.includes(`'halfturn:${id}'`)) && rw.includes("('halfturn.final', 'halfturn'"));
const main = read('main.js');
ok('main.js: questionId is "halfturn:<id>", Exit goes back to ?from= (classes, ski/classes, teacher-curriculum) or Translations', /questionId: GAME \+ ':' \+ r\.questionId/.test(main) && /const GAME = 'halfturn'/.test(main) && /\(classes\|ski\\\/classes\|teacher-curriculum\)/.test(main) && main.includes("'../../classes/geometry/translations/'"));
const css = read('styles/halfturn.css');
ok('Print: Letter, the design sheet in black, sections kept whole, the page wrapper’s padding and min-height reset (the Panel Point fix)', /@page \{ size: letter/.test(css) && /\.half \.ht-sheet h2[^{]*\{ color: #000 !important/.test(css) && /break-inside: avoid/.test(css) && /\.half \.ls-wrap, \.half \.ls-main, \.half \.ms-mission \{ min-height: 0; padding: 0/.test(css));
ok('The symbol font covers √ ⟨ ⟩ → ≈ ′ ″ ² (B2)', /unicode-range: U\+221A, U\+27E8, U\+27E9, U\+2192, U\+2248, U\+2032, U\+2033, U\+00B2/.test(css));

console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
