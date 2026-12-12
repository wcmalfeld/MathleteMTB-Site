#!/usr/bin/env node
// Tests for the lesson kit's circular-motion and gravitation module
// (learning-lab/lesson-kit/circular.js), on neutral numbers (no lab's data):
// each formula against its textbook form, the identities that tie them
// together (lean = matched bank; friction 0 at the design speed; a crest's
// normal force 0 at √(gr); grip needed on a bank = tan(β − θ)), the sign of
// the bank's friction above and below the design speed, g as a parameter,
// and the inverse square. Offline.
//   node scripts/test-circular.mjs   (add -v to list every check)

const C = await import(new URL('../learning-lab/lesson-kit/circular.js', import.meta.url));
const { G } = await import(new URL('../learning-lab/lesson-kit/kinematics.js', import.meta.url));
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const RAD = Math.PI / 180;

ok('centripetalAcc: 4 m/s on 2 m is 8 m/s²', near(C.centripetalAcc(4, 2), 8));
ok('period: 2π m/s on 1 m is 1 s; frequency is its inverse', near(C.period(2 * Math.PI, 1), 1) && near(C.frequency(3, 2) * C.period(3, 2), 1));
ok('angularVelocity: 6 m/s on 3 m is 2 rad/s, and ω = 2πf', near(C.angularVelocity(6, 3), 2) && near(C.angularVelocity(6, 3), 2 * Math.PI * C.frequency(6, 3)));
ok('wheelFrequency: 4 m/s on a 2 m circumference is 2 turns per second', near(C.wheelFrequency(4, 2), 2));
ok('flatGripLimit: μ 0.5, r 10, g 10 → √50; the default g is the course’s 9.8', near(C.flatGripLimit(0.5, 10, 10), Math.sqrt(50)) && near(C.flatGripLimit(0.5, 10), Math.sqrt(0.5 * G * 10)));
ok('leanAngle: v² = rg gives 45°', near(C.leanAngle(Math.sqrt(9.8 * 4), 4, 9.8), 45, 1e-9));
ok('At the flat grip limit, tan(lean) = μ', near(Math.tan(C.leanAngle(C.flatGripLimit(0.6, 3), 3) * RAD), 0.6, 1e-12));
ok('bankAngleOfGrade: 100% is 45°; 0% is 0°', near(C.bankAngleOfGrade(1), 45) && near(C.bankAngleOfGrade(0), 0));
ok('matchedBank equals leanAngle', near(C.matchedBank(5, 7), C.leanAngle(5, 7)));
ok('designSpeed: 45° on r with g gives √(gr)', near(C.designSpeed(5, 45, 10), Math.sqrt(50), 1e-9));
ok('designSpeed at the matched bank gives the speed back', near(C.designSpeed(6, C.matchedBank(4.5, 6)), 4.5, 1e-9));
const bd = C.bankForces(70, C.designSpeed(4, 30), 4, 30);
ok('bankForces: no friction at the design speed; N = mg / cos θ there', near(bd.friction, 0, 1e-9) && near(bd.normal, 70 * G / Math.cos(30 * RAD), 1e-9));
ok('bankForces: above the design speed friction points down the slope (+), below it up the slope (−)', C.bankForces(70, 7, 4, 30).friction > 0 && C.bankForces(70, 2, 4, 30).friction < 0);
ok('bankForces at 0° is the flat turn: friction = mv²/r, N = mg', (b => near(b.friction, 70 * 9 / 3) && near(b.normal, 70 * G))(C.bankForces(70, 3, 3, 0)));
const b2 = C.bankForces(80, 6, 4, 25), beta = Math.atan(C.centripetalAcc(6, 4) / G) / RAD;
ok('Grip needed on a bank is tan(β − θ), with tan β = a/g', near(b2.needed, Math.tan((beta - 25) * RAD), 1e-12));
ok('bankGripLimit at 0° is the flat limit; at the limit the grip needed is μ', near(C.bankGripLimit(0.6, 3, 0), C.flatGripLimit(0.6, 3), 1e-12) && near(C.bankForces(80, C.bankGripLimit(0.5, 4, 30), 4, 30).needed, 0.5, 1e-9));
ok('bankGripLimit is Infinity when μ tan θ ≥ 1', C.bankGripLimit(1, 3, 45) === Infinity);
ok('crestNormal and dipNormal: m(g ∓ v²/r)', near(C.crestNormal(50, 2, 4), 50 * (G - 1)) && near(C.dipNormal(50, 2, 4), 50 * (G + 1)));
ok('crestNormal is 0 at goLightSpeed', near(C.crestNormal(80, C.goLightSpeed(6), 6), 0, 1e-9));
ok('goLightSpeed takes g: √(gr) on any planet', near(C.goLightSpeed(10, 1.6), 4));
ok('GRAV is 6.674 30 × 10⁻¹¹ (CODATA 2022)', C.GRAV === 6.67430e-11);
ok('gravityForce and surfaceGravity: F = m × g at the surface', near(C.gravityForce(6e24, 10, 6.4e6), 10 * C.surfaceGravity(6e24, 6.4e6), 1e-9));
ok('surfaceGravity: a textbook planet (6.0 × 10²⁴ kg, 6.4 × 10⁶ m) ≈ 9.78 m/s²', near(C.surfaceGravity(6.0e24, 6.4e6), 9.776, 1e-3));
ok('inverseSquare: 2 → 1/4, 3 → 1/9, and gravityForce at twice the distance is a quarter', near(C.inverseSquare(2), 0.25) && near(C.inverseSquare(3), 1 / 9) && near(C.gravityForce(1e20, 1, 2e5) / C.gravityForce(1e20, 1, 1e5), 0.25, 1e-12));
const src = readFileSync(new URL('../learning-lab/lesson-kit/circular.js', import.meta.url), 'utf8');
ok('circular.js is pure (no DOM, no eval)', !/document\.|window\.|\beval\(|new Function/.test(src));

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);
