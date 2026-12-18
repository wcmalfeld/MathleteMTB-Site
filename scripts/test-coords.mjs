#!/usr/bin/env node
// Tests for the lesson kit's coordinate-geometry module
// (learning-lab/lesson-kit/coords.js), on neutral numbers (no lab's data):
// exact distances and roots, endpoints from midpoints, perpendicular slopes
// (including level ↔ vertical), lines through a point and their text in both
// forms (read back by equation.js's own line checker), perpendicular
// bisectors (every point on one is equidistant from the ends), translations,
// placing a figure at the origin, and what slopes alone prove about a
// quadrilateral. Offline.
//   node scripts/test-coords.mjs   (add -v to list every check)

const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const C = await kit('coords.js'), { Frac } = await kit('frac.js'), { checkLine } = await kit('equation.js'), { dist2, quadName } = await kit('polygons.js'), V = await kit('validate.js');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const F = x => Frac.of(x);
const pt = p => p.map(v => String(v).replace('−', '-')).join(',');
const accepts = (answer, typed, form, point) => checkLine({ answer: C.ascii(answer), x: 'x', y: 'y', form, point }, C.ascii(typed)).correct;

// ---- distance ----
ok('distance: (0, 0) → (3, 4) is 5, a whole root', (d => d.value === 5 && d.rad === 1 && d.coef.eq(5))(C.distance([0, 0], [3, 4])));
ok('distance: negative changes square to positive: (10, 10) → (4, 2) is 10', C.distance([10, 10], [4, 2]).value === 10);
ok('distance: (0, 0) → (2, 4) is 2√5 exactly', (d => d.coef.eq(2) && d.rad === 5 && Math.abs(d.value - Math.sqrt(20)) < 1e-12)(C.distance([0, 0], [2, 4])));
ok('distance: one change zero → the other change: (1, 7) → (9, 7) is 8', C.distance([1, 7], [9, 7]).value === 8);
ok('distance agrees with dist2 for 50 neutral pairs', Array.from({ length: 50 }, (_, i) => [[i, 2 * i - 7], [3 - i, i * i % 11]]).every(([a, b]) => Math.abs(C.distance(a, b).value ** 2 - Number(dist2(a, b))) < 1e-6));

// ---- endpoint ----
ok('endpoint: midpoint (5, 5), one end (2, 1) → (8, 9)', pt(C.endpoint([5, 5], [2, 1])) === '8,9');
ok('endpoint: halves stay exact: midpoint (1.5, 0), end (0, 0) → (3, 0)', pt(C.endpoint([1.5, 0], [0, 0])) === '3,0');
ok('endpoint: the midpoint of the end and the answer is the given midpoint', [[[4, -2], [7, 3]], [[0, 0], [-5, 8]], [[2.5, 1], [1, 1]]].every(([M, A]) => { const B = C.endpoint(M, A); return F(A[0]).add(B[0]).div(2).eq(F(M[0])) && F(A[1]).add(B[1]).div(2).eq(F(M[1])); }));

// ---- perpendicular slopes ----
ok('perpSlope: 3/4 → −4/3, −2 → 1/2, 1 → −1', C.perpSlope(new Frac(3, 4)).eq(new Frac(-4, 3)) && C.perpSlope(F(-2)).eq(new Frac(1, 2)) && C.perpSlope(F(1)).eq(-1));
ok('perpSlope: level (0) → vertical (null), and vertical (null) → level (0)', C.perpSlope(F(0)) === null && C.perpSlope(null).eq(0));
ok('perpSlope: the product with the slope is −1', [[1, 2], [-5, 3], [7, 1], [2, 9]].every(([n, d]) => C.perpSlope(new Frac(n, d)).mul(new Frac(n, d)).eq(-1)));

// ---- lines ----
const L1 = C.lineThrough([2, 3], new Frac(1, 2));
ok('lineThrough: slope 1/2 through (2, 3) → y = 1/2x + 2', L1.m.eq(new Frac(1, 2)) && L1.b.eq(2) && C.lineText(L1) === 'y = 1/2x + 2');
ok('lineThrough: vertical through (6, 1) → x = 6', C.lineText(C.lineThrough([6, 1], null)) === 'x = 6');
ok('lineText: level, negative intercept, slope ±1, through the origin', [C.lineText(C.lineThrough([4, 7], F(0))), C.lineText(C.lineThrough([1, -4], F(2))), C.lineText(C.lineThrough([2, 2], F(-1))), C.lineText(C.lineThrough([3, 3], F(1)))].join('|') === 'y = 7|y = 2x − 6|y = −x + 4|y = x', [C.lineText(C.lineThrough([4, 7], F(0))), C.lineText(C.lineThrough([1, -4], F(2))), C.lineText(C.lineThrough([2, 2], F(-1))), C.lineText(C.lineThrough([3, 3], F(1)))]);
ok('pointSlopeText: slope −2/3 through (6, −1) → y + 1 = −2/3(x − 6)', C.pointSlopeText(C.lineThrough([6, -1], new Frac(-2, 3)), [6, -1]) === 'y + 1 = −2/3(x − 6)', C.pointSlopeText(C.lineThrough([6, -1], new Frac(-2, 3)), [6, -1]));
ok('pointSlopeText of a level or vertical line is its plain equation', C.pointSlopeText(C.lineThrough([1, 5], F(0)), [1, 5]) === 'y = 5' && C.pointSlopeText(C.lineThrough([1, 5], null), [1, 5]) === 'x = 1');
// Read back by the kit's own line checker, in the form each text is written in.
const cases = [[[2, 3], new Frac(1, 2)], [[6, -1], new Frac(-2, 3)], [[-4, 0], F(5)], [[3, 3], F(-1)], [[10, 20], new Frac(7, 4)]];
ok('lineText is read by equation.js as the same line, in slope-intercept form', cases.every(([p, m]) => { const L = C.lineThrough(p, m); return accepts(C.lineText(L), C.lineText(L), 'slope-intercept'); }));
ok('pointSlopeText is read by equation.js as the same line, in point-slope form at its point', cases.every(([p, m]) => { const L = C.lineThrough(p, m); return accepts(C.lineText(L), C.pointSlopeText(L, p), 'point-slope', p.map(F)); }));
ok('ascii swaps the kit’s minus sign for a hyphen only', C.ascii('y = −3/4x − 2') === 'y = -3/4x - 2');
ok('onLine and sameLine', C.onLine(L1, [4, 4]) && !C.onLine(L1, [4, 5]) && C.onLine(C.lineThrough([6, 1], null), [6, 99]) && C.sameLine(L1, C.lineThrough([0, 2], new Frac(1, 2))) && !C.sameLine(L1, C.lineThrough([0, 3], new Frac(1, 2))) && !C.sameLine(C.lineThrough([1, 1], null), L1));

// ---- perpendicular bisectors ----
const pb = C.perpBisector([0, 0], [4, 2]);
ok('perpBisector: (0, 0) and (4, 2) → slope −2 through (2, 1): y = −2x + 5', C.lineText(pb) === 'y = −2x + 5');
ok('perpBisector: every point on it is equidistant from the ends (x = −5 … 5)', Array.from({ length: 11 }, (_, i) => i - 5).every(x => { const P = [F(x), pb.m.mul(x).add(pb.b)]; return dist2(P, [0, 0]).eq(dist2(P, [4, 2])); }));
ok('perpBisector: a level segment gives a vertical line, a vertical one a level line', C.lineText(C.perpBisector([1, 3], [9, 3])) === 'x = 5' && C.lineText(C.perpBisector([2, 0], [2, 8])) === 'y = 4');

// ---- translations ----
ok('translate: by (3, −2)', C.translate([[0, 0], [1, 5]], [3, -2]).map(pt).join(' ') === '3,-2 4,3');
const quad = [[5, 4], [9, 7], [6, 11], [2, 8]], placed = C.placeAtOrigin(quad);
ok('placeAtOrigin: the first corner goes to (0, 0) and the others move by the same step', placed.map(pt).join(' ') === '0,0 4,3 1,7 -3,4');
ok('placeAtOrigin: any corner can be chosen', pt(C.placeAtOrigin(quad, 2)[2]) === '0,0' && pt(C.placeAtOrigin(quad, 2)[0]) === '-1,-7');
ok('placeAtOrigin keeps every side length and the shape’s name', placed.every((p, i) => dist2(p, placed[(i + 1) % 4]).eq(dist2(quad[i], quad[(i + 1) % 4]))) && quadName(placed) === quadName(quad));

// ---- what slopes alone prove ----
ok('classifyBySlopes: a tilted square or rectangle → rectangle (slopes can’t see equal sides)', C.classifyBySlopes(quad) === 'rectangle' && C.classifyBySlopes([[0, 0], [8, 0], [8, 3], [0, 3]]) === 'rectangle');
ok('classifyBySlopes: an axis-aligned rectangle (level and vertical sides) → rectangle', C.classifyBySlopes([[0, 0], [0, 5], [2, 5], [2, 0]]) === 'rectangle');
ok('classifyBySlopes: a rhombus that isn’t a square → parallelogram', C.classifyBySlopes([[0, 0], [3, 4], [8, 4], [5, 0]]) === 'parallelogram');
ok('classifyBySlopes: one pair → trapezoid; none → none', C.classifyBySlopes([[0, 0], [10, 0], [7, 4], [2, 4]]) === 'trapezoid' && C.classifyBySlopes([[0, 0], [6, 1], [5, 5], [1, 3]]) === 'none');

ok('quadProblem: a true four-sided figure → null (a tilted square, a trapezoid, a kite, a concave dart)', [quad, [[0, 0], [10, 0], [7, 4], [2, 4]], [[0, 0], [3, 4], [0, 10], [-3, 4]], [[0, 0], [4, 8], [0, 3], [-4, 8]]].every(q => C.quadProblem(q) === null));
ok('quadProblem: four identical points or a repeated corner → repeated', C.quadProblem([[1, 1], [1, 1], [1, 1], [1, 1]]) === 'repeated' && C.quadProblem([[0, 0], [4, 0], [4, 3], [4, 0]]) === 'repeated');
ok('quadProblem: three corners on one line → collinear (also all four on a line)', C.quadProblem([[0, 0], [2, 0], [4, 0], [2, 3]]) === 'collinear' && C.quadProblem([[0, 0], [1, 1], [2, 2], [3, 3]]) === 'collinear');
ok('quadProblem: a bowtie order → crossed, either way round', C.quadProblem([[0, 0], [4, 0], [0, 3], [4, 3]]) === 'crossed' && C.quadProblem([[0, 0], [4, 3], [4, 0], [0, 3]]) === 'crossed');
ok('quadProblem: exact with fractions and decimals', C.quadProblem([[new Frac(1, 2), 0], [4.5, 0], [4.5, 3], [new Frac(1, 2), 3]]) === null);

// ---- the kit reads root answers ----
ok('validate.js reads an exact root typed as 2√5, 2sqrt(5) or sqrt(20)', ['2√5', '2sqrt(5)', 'sqrt(20)'].every(t => Math.abs(V.parseNumber(t).value - Math.sqrt(20)) < 1e-12));

// ---- the module stays pure and names no lab ----
const src = readFileSync(new URL('../learning-lab/lesson-kit/coords.js', import.meta.url), 'utf8');
ok('coords.js is pure: no DOM, no eval, no lab named', !/document\.|window\.|\beval\(|new Function/.test(src) && !/lap-map|lap map|fallow|quint|halloran/i.test(src));

console.log(`\ncoords.js: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
