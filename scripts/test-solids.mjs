#!/usr/bin/env node
// Tests for the lesson kit's area, surface-area and volume module
// (learning-lab/lesson-kit/solids.js), on neutral numbers (no lab's data):
// exact a + bπ values and their text, polygon areas by the shoelace formula
// against the box method, exact slant heights, every surface-area and volume
// rule against its textbook formula, unit conversions, the three 3-D tables,
// and that the kit reads the values' text forms as numbers (validate.js).
// Offline.
//   node scripts/test-solids.mjs   (add -v to list every check)

const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const S = await kit('solids.js'), V = await kit('validate.js');
const { Frac } = await kit('frac.js');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const PI = Math.PI;
const is = (x, a, b) => x.a.eq(Frac.of(a)) && x.b.eq(Frac.of(b));

// ---- exact values ----
ok('val/add/sub/scale keep a + bπ exact: (7 + 3π) − (2 + π) = 5 + 2π; × 1/2 = 2.5 + π', is(S.sub(S.val(7, 3), S.val(2, 1)), 5, 2) && is(S.scale(S.val(5, 2), new Frac(1, 2)), 2.5, 1));
ok('add takes plain numbers and values together: 1 + 2π + 3 = 4 + 2π', is(S.add(1, S.piVal(2), 3), 4, 2));
ok('value(): 10 − π/2 ≈ 8.4292', near(S.value(S.val(10, new Frac(-1, 2))), 10 - PI / 2));
ok('same() and hasPi()', S.same(S.val(1, 1), S.add(1, S.piVal(1))) && !S.same(S.val(1, 1), S.val(1, 2)) && S.hasPi(S.piVal(3)) && !S.hasPi(S.val(3)));
ok('text: 7, 9π, π, π/5, 7π/9, 12 − 3π, 6 + π/8, 2.5π', [S.text(7), S.text(S.piVal(9)), S.text(S.piVal(1)), S.text(S.piVal(new Frac(1, 5))), S.text(S.piVal(new Frac(7, 9))), S.text(S.val(12, -3)), S.text(S.val(6, new Frac(1, 8))), S.text(S.piVal(2.5))].join('|') === '7|9π|π|π/5|7π/9|12 − 3π|6 + π/8|2.5π',
  [S.text(7), S.text(S.piVal(9)), S.text(S.piVal(1)), S.text(S.piVal(new Frac(1, 5))), S.text(S.piVal(new Frac(7, 9))), S.text(S.val(12, -3)), S.text(S.val(6, new Frac(1, 8))), S.text(S.piVal(2.5))]);
ok('typedForm: a plain number or a multiple of π, null for a mix', S.typedForm(S.val(4)) === '4' && S.typedForm(S.piVal(new Frac(7, 9))) === '7π/9' && S.typedForm(S.val(12, -3)) === null);
ok('The kit reads typed π forms as their values (9π, 9 pi, π/5, 7π/9, 2.5π)', [['9π', 9 * PI], ['9 pi', 9 * PI], ['π/5', PI / 5], ['7π/9', 7 * PI / 9], ['2.5π', 2.5 * PI]].every(([t, v]) => near(V.parseNumber(t).value, v)));

// ---- areas ----
ok('triangle ½ · 7 · 4 = 14; parallelogram 7 · 4 = 28; rectangle 2.5 · 4 = 10; trapezoid (3 + 9)/2 · 5 = 30', is(S.triangleArea(7, 4), 14, 0) && is(S.parallelogramArea(7, 4), 28, 0) && is(S.rectangleArea(2.5, 4), 10, 0) && is(S.trapezoidArea(3, 9, 5), 30, 0));
ok('circleAreaD(10) = 25π; semicircleArea(10) = 12.5π; semicircleArea(7) = 49π/8', is(S.circleAreaD(10), 0, 25) && is(S.semicircleArea(10), 0, 12.5) && S.semicircleArea(7).b.eq(new Frac(49, 8)));
const shapes = [[[0, 0], [5, 0], [5, 2], [0, 2]], [[0, 0], [4, 0], [1, 3]], [[2, 0], [6, 1], [5, 5], [0, 4]], [[1, 1], [4, 1], [6, 4], [2, 6], [0, 3]], [[0.5, 0], [3, 0.5], [2, 2.5]]];
// The box method for a shape with one vertex on each side of its box: the box minus the right triangle left at each corner.
const boxMethod = pts => {
  const B = S.boundingBox(pts); let corners = 0;
  for (let i = 0; i < pts.length; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length]; corners += Math.abs(x2 - x1) * Math.abs(y2 - y1) / 2; }
  return { box: B.width * B.height, corners };
};
ok('polygonArea (shoelace): 10, 6, 19.5, 19, 2.75 (worked by hand), whichever way round', shapes.map(p => Number(S.polygonArea(p).a)).join() === '10,6,19.5,19,2.75' && shapes.every(p => S.polygonArea([...p].reverse()).a.eq(S.polygonArea(p).a)),
  shapes.map(p => Number(S.polygonArea(p).a)));
ok('A tilted square (2, 0) (6, 1) (5, 5) (1, 4): box 5 × 5 = 25 minus four corners 4 × 2 = 8 → 17 = shoelace', is(S.polygonArea([[2, 0], [6, 1], [5, 5], [1, 4]]), 17, 0) && (b => b.box - b.corners)(boxMethod([[2, 0], [6, 1], [5, 5], [1, 4]])) === 17);
const B = S.boundingBox([[2, 0], [6, 1], [5, 5], [0, 4]]);
ok('boundingBox: x 0–6, y 0–5, 6 × 5 = 30', B.x0 === 0 && B.x1 === 6 && B.y0 === 0 && B.y1 === 5 && B.width === 6 && B.height === 5 && is(B.area, 30, 0));

// ---- slants ----
ok('slant(5, 12) = 13; slant(0.6, 0.8) = 1; slant(1, 1) = √2 (exact root); slantVal null for √2', S.slant(5, 12).coef.eq(13) && S.slant(5, 12).rad === 1 && S.slant(0.6, 0.8).coef.eq(1) && S.slant(1, 1).rad === 2 && S.slantVal(1, 1) === null && is(S.slantVal(8, 15), 17, 0));

// ---- surface areas ----
const bx = S.boxFaces(5, 4, 2);
ok('boxFaces 5 × 4 × 2: bottom/top 20, front/back 10, left/right 8; closed 76, open top 56', is(bx.bottom, 20, 0) && is(bx.front, 10, 0) && is(bx.left, 8, 0) && is(S.prismSurface(bx), 76, 0) && is(S.prismSurface(bx, ['top']), 56, 0));
ok('cylinderLateral(d 4, L 9) = 36π; cylinderSurface(4, 9) = 36π + 2 · 4π = 44π', is(S.cylinderLateral(4, 9), 0, 36) && is(S.cylinderSurface(4, 9), 0, 44));
ok('squarePyramidLateral(s 6, l 5) = 4 · ½ · 6 · 5 = 60; coneLateral(r 5, l 13) = 65π', is(S.squarePyramidLateral(6, 5), 60, 0) && is(S.coneLateral(5, 13), 0, 65));
ok('sphereSurface(d 10) = 4π · 5² = 100π, for every d: πd² = 4π(d/2)²', is(S.sphereSurface(10), 0, 100) && [1, 3, 7.5, 20].every(d => near(S.value(S.sphereSurface(d)), 4 * PI * (d / 2) ** 2, 1e-9)));

// ---- volumes ----
ok('prismVolume(14, 10) = 140; cylinderVolume(d 4, L 9) = 36π; pyramidVolume(36, 5) = 60; coneVolume(r 3, h 7) = 21π', is(S.prismVolume(S.val(14), 10), 140, 0) && is(S.cylinderVolume(4, 9), 0, 36) && is(S.pyramidVolume(S.val(36), 5), 60, 0) && is(S.coneVolume(3, 7), 0, 21));
ok('sphereVolume(d 6) = 36π, for every d: πd³/6 = (4/3)π(d/2)³', is(S.sphereVolume(6), 0, 36) && [1, 3, 7.5, 20].every(d => near(S.value(S.sphereVolume(d)), 4 / 3 * PI * (d / 2) ** 3, 1e-7)));
ok('A cone is a third of the cylinder with the same base and height (r 2, h 9)', S.same(S.scale(S.coneVolume(2, 9), 3), S.cylinderVolume(4, 9)));
ok('A pipe’s hollow: cylinderVolume(10, 3) − cylinderVolume(8, 3) = 27π', is(S.sub(S.cylinderVolume(10, 3), S.cylinderVolume(8, 3)), 0, 27));

// ---- units ----
ok('54 ft³ = 2 yd³; 3,456 in³ = 2 ft³; 288 in² = 2 ft²; π-values convert exactly (27π ft³ = π yd³)', is(S.toCubicYards(54), 2, 0) && is(S.cubicInchesToFeet(3456), 2, 0) && is(S.squareInchesToFeet(288), 2, 0) && is(S.toCubicYards(S.piVal(27)), 0, 1));

// ---- the 3-D tables ----
ok('11 cross-sections, 9 nets, 6 solids of revolution', Object.keys(S.CROSS_SECTIONS).length === 11 && Object.keys(S.NETS).length === 9 && Object.keys(S.REVOLUTIONS).length === 6);
ok('crossSection: cylinder across → circle, along → rectangle, slanted → ellipse; cone through the tip → triangle; unknown → null', S.crossSection('cylinder', 'across') === 'circle' && S.crossSection('cylinder', 'along') === 'rectangle' && S.crossSection('cylinder', 'slanted') === 'ellipse' && S.crossSection('cone', 'through the tip') === 'triangle' && S.crossSection('cube', 'across') === null);
ok('netOf: open pipe → 1 rectangle; closed box → 6 rectangles; open liner → 4 triangles', S.netOf('cylinder (open pipe)') === '1 rectangle' && S.netOf('closed box') === '6 rectangles' && S.netOf('square pyramid (open liner)') === '4 triangles');
ok('revolve: rectangle about a side → cylinder; right triangle about a leg → cone; semicircle → sphere; circle beside a line → torus', S.revolve('rectangle', 'about a side') === 'cylinder' && S.revolve('right triangle', 'about a leg') === 'cone' && S.revolve('semicircle', 'about its diameter') === 'sphere' && S.revolve('circle', 'about a line beside it') === 'torus');
ok('isSolidOfRevolution: cylinder, cone, sphere, torus yes; square pyramid and box no', ['cylinder', 'cone', 'sphere', 'torus'].every(S.isSolidOfRevolution) && !S.isSolidOfRevolution('square pyramid') && !S.isSolidOfRevolution('closed box'));
ok('othersIn: distinct, never the right one', (o => o.length === new Set(o).size && !o.includes('circle'))(S.othersIn(S.CROSS_SECTIONS, 'circle')));

// ---- purity ----
const src = readFileSync(new URL('../learning-lab/lesson-kit/solids.js', import.meta.url), 'utf8');
ok('solids.js is pure: no DOM, no eval, no lab named', !/document\.|window\.|\beval\(|new Function/.test(src) && !/runoff|kestrel|hollow line|marchetti/i.test(src));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
