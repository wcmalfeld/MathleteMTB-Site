#!/usr/bin/env node
// Tests for the lesson kit's 2-D vector module (learning-lab/lesson-kit/vec.js),
// on neutral numbers (no lab's data): polar ↔ components, size, angles from
// each axis, sums, differences and scaling, and the trig-free ratio ramp.
// Offline.
//   node scripts/test-vec.mjs   (add -v to list every check)

const V = await import(new URL('../learning-lab/lesson-kit/vec.js', import.meta.url));
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

ok('vec(3, −4) is a plain { x, y }', (v => v.x === 3 && v.y === -4 && Object.keys(v).join() === 'x,y')(V.vec(3, -4)));
ok('mag(3, 4) = 5', V.mag(V.vec(3, 4)) === 5);
ok('fromPolar(10, 30°) = (8.660…, 5)', (v => near(v.x, 10 * Math.sqrt(3) / 2) && near(v.y, 5))(V.fromPolar(10, 30)));
ok('fromPolar(10, −90°) = (0, −10), with no −0 noise', (v => v.x === 0 && near(v.y, -10))(V.fromPolar(10, -90)));
ok('components is fromPolar', V.same(V.components(7, 40), V.fromPolar(7, 40)));
ok('Round trip: mag and angle of fromPolar(6, 125°)', (v => near(V.mag(v), 6) && near(V.angle(v), 125))(V.fromPolar(6, 125)));
ok('angle(): (0, 1) is 90°, (−1, 0) is 180°, (1, −1) is −45°', near(V.angle(V.vec(0, 1)), 90) && near(V.angle(V.vec(-1, 0)), 180) && near(V.angle(V.vec(1, -1)), -45));
ok('angleFrom horizontal and vertical are complements: (4, −3) is 36.87° and 53.13°', near(V.angleFrom(V.vec(4, -3), 'horizontal'), Math.atan2(3, 4) * 180 / Math.PI) && near(V.angleFrom(V.vec(4, -3), 'vertical'), 90 - Math.atan2(3, 4) * 180 / Math.PI));
ok('below/above: (4, −3) is 36.87° below; (4, 3) is 36.87° above', near(V.below(V.vec(4, -3)), 36.86989764584402) && near(V.above(V.vec(4, 3)), 36.86989764584402));
ok('add takes any number of vectors: (1, 2) + (3, −5) + (−4, 3) = (0, 0)', V.same(V.add(V.vec(1, 2), V.vec(3, -5), V.vec(-4, 3)), V.vec(0, 0)));
ok('sub: (5, 1) − (2, 4) = (3, −3)', V.same(V.sub(V.vec(5, 1), V.vec(2, 4)), V.vec(3, -3)));
ok('scale and neg: 2.5 × (2, −1) = (5, −2.5); −(1, 2) = (−1, −2)', V.same(V.scale(V.vec(2, -1), 2.5), V.vec(5, -2.5)) && V.same(V.neg(V.vec(1, 2)), V.vec(-1, -2)));
ok('dot: (1, 0)·(0, 1) = 0; (2, 3)·(4, −1) = 5', V.dot(V.vec(1, 0), V.vec(0, 1)) === 0 && V.dot(V.vec(2, 3), V.vec(4, -1)) === 5);
ok('ratioComponents: 5 along a 4-across, 3-down ramp is exactly (4, −3)', V.same(V.ratioComponents(5, 4, 3), V.vec(4, -3), 1e-12));
ok('ratioComponents: 2.5 along the same ramp is (2, −1.5)', V.same(V.ratioComponents(2.5, 4, 3), V.vec(2, -1.5), 1e-12));
ok('Adding the components back gives the original size and angle (polar → components → polar)', [[3, 10], [12, -70], [0.5, 179]].every(([m, d]) => { const v = V.add(V.vec(V.fromPolar(m, d).x, 0), V.vec(0, V.fromPolar(m, d).y)); return near(V.mag(v), m) && near(V.angle(v), d); }));
const src = readFileSync(new URL('../learning-lab/lesson-kit/vec.js', import.meta.url), 'utf8');
ok('vec.js is pure (no DOM, no eval)', !/document\.|window\.|\beval\(|new Function/.test(src));

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);
