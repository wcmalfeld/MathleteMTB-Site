#!/usr/bin/env node
// Tests for the lesson kit's rotation module (learning-lab/lesson-kit/rotation.js),
// on neutral numbers (no lab's data): each formula against its textbook form,
// the identities that tie them together (P = τω = Fv through the gears; MA ×
// distance ratio = 1; the front load and the lift grade from Στ = 0; the
// pitch-over limit reaching 0 at tan θ = l/H; L conserved in a tuck), g as a
// parameter, and that the module stays pure and names no lab. Offline.
//   node scripts/test-rotation.mjs   (add -v to list every check)

const R = await import(new URL('../learning-lab/lesson-kit/rotation.js', import.meta.url));
const { G } = await import(new URL('../learning-lab/lesson-kit/kinematics.js', import.meta.url));
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

// ---- spin rates and angles ----
ok('rpmToRadPerS: 60 rpm is 2π rad/s; 30 rpm is π', near(R.rpmToRadPerS(60), 2 * Math.PI) && near(R.rpmToRadPerS(30), Math.PI));
ok('radPerSToRpm undoes rpmToRadPerS', near(R.radPerSToRpm(R.rpmToRadPerS(83)), 83));
ok('engagementAngle: 24 points is 15°; 360 points is 1°', near(R.engagementAngle(24), 15) && near(R.engagementAngle(360), 1));
ok('angularAccel: 0 to 10 rad/s in 4 s is 2.5 rad/s²', near(R.angularAccel(10, 4), 2.5));

// ---- torque and levers ----
ok('torque: 2 m × 10 N at 90° is 20 N·m; the default angle is 90°', near(R.torque(2, 10, 90), 20) && near(R.torque(2, 10), 20));
ok('torque: zero at 0° and 180° (dead centres), half at 30° and 150°', near(R.torque(1, 10, 0), 0) && near(R.torque(1, 10, 180), 0, 1e-12) && near(R.torque(1, 10, 30), 5, 1e-12) && near(R.torque(1, 10, 150), 5, 1e-12));
ok('leverMA: a 1.2 m effort arm on a 0.3 m load arm multiplies force by 4', near(R.leverMA(1.2, 0.3), 4));
ok('bikeMechanicalAdvantage: (0.2 ÷ 0.4) × (20 ÷ 40) = 0.25', near(R.bikeMechanicalAdvantage(0.2, 0.4, 40, 20), 0.25));

// ---- gears and drivetrains ----
ok('gearRatio: 40 × 20 is 2', near(R.gearRatio(40, 20), 2));
ok('development: ratio × circumference (40 × 20 on 2 m: 4 m)', near(R.development(40, 20, 2), 4));
ok('cadenceSpeed: 4 m per turn at 90 rpm is 6 m/s', near(R.cadenceSpeed(40, 20, 2, 90), 6));
ok('wheelTorque: torque scales by cog ÷ ring (10 N·m in 20 × 40 → 20 N·m)', near(R.wheelTorque(10, 20, 40), 20));
ok('tireForce: 20 N·m on a 0.4 m wheel is 50 N', near(R.tireForce(20, 0.4), 50));
ok('powerFromTorque and torqueFromPower are inverses (P = τω)', near(R.powerFromTorque(12, 5), 60) && near(R.torqueFromPower(60, 5), 12));
// power through the gears: crank torque × crank ω = tire force × bike speed
{ const ring = 34, cog = 21, C = 2.1, rpm = 75, Tc = 40, r = C / (2 * Math.PI);
  const pIn = R.powerFromTorque(Tc, R.rpmToRadPerS(rpm)), pOut = R.tireForce(R.wheelTorque(Tc, ring, cog), r) * R.cadenceSpeed(ring, cog, C, rpm);
  ok('Power through the gears: τ_crank ω_crank = F_tire v', near(pIn, pOut, 1e-9), [pIn, pOut]); }
// MA × (pedal path ÷ tire path) = 1: the tire moves 1/MA times as far as the pedal
{ const crank = 0.17, C = 2.2, r = C / (2 * Math.PI), ring = 32, cog = 24, pedalPath = 2 * Math.PI * crank, tirePath = R.development(ring, cog, C);
  ok('Mechanical advantage × (tire path ÷ pedal path) = 1 (work in = work out)', near(R.bikeMechanicalAdvantage(crank, r, ring, cog) * tirePath / pedalPath, 1, 1e-12)); }
ok('gradeAngle: 100% is 45°; 0% is 0°', near(R.gradeAngle(100), 45) && near(R.gradeAngle(0), 0));
ok('gradeForce: 10 kg on 100% with g = 10 is 100 sin 45°; the default g is the course’s', near(R.gradeForce(10, 100, 10), 100 * Math.SQRT1_2, 1e-12) && near(R.gradeForce(10, 100), 10 * G * Math.SQRT1_2, 1e-12));
ok('gradeForce: a descent gives a negative (downhill) pull; flat gives 0', R.gradeForce(50, -10) < 0 && near(R.gradeForce(50, 0), 0));

// ---- static balance ----
ok('frontLoad: 10 kg, b 0.5, wheelbase 1, g 10 → 50 N; rear the rest', near(R.frontLoad(10, 0.5, 1, 10), 50) && near(R.rearLoad(10, 0.25, 1, 10), 75));
ok('frontLoad + rearLoad = mg (ΣF = 0); the default g is the course’s', near(R.frontLoad(70, 0.4, 1.1) + R.rearLoad(70, 0.4, 1.1), 70 * G, 1e-9));
{ const c = R.centerOfMass([{ m: 3, x: 0, y: 1 }, { m: 1, x: 4, y: 5 }]);
  ok('centerOfMass: mass-weighted average of x and y, total mass', c.m === 4 && near(c.x, 1) && near(c.y, 2), c); }
ok('centerOfMass: y defaults to 0', near(R.centerOfMass([{ m: 2, x: 1 }, { m: 2, x: 3 }]).y, 0));
ok('liftGrade: b = H is 100%; b = H/2 is 50%', near(R.liftGrade(1, 1), 100) && near(R.liftGrade(0.4, 0.8), 50));
ok('pitchOverLimit: l/H on the flat', near(R.pitchOverLimit(0.6, 1.2), 0.5));
ok('pitchOverLimit reaches 0 on a descent where tan θ = l/H (grade 100 l/H)', near(R.pitchOverLimit(0.6, 1.2, 50), 0, 1e-12));
ok('pitchOverLimit falls as the descent steepens', R.pitchOverLimit(0.7, 1, 0) > R.pitchOverLimit(0.7, 1, 20) && R.pitchOverLimit(0.7, 1, 20) > R.pitchOverLimit(0.7, 1, 40));
ok('pitchOverLimit on a 100% descent: (l/H − 1) ÷ √2', near(R.pitchOverLimit(1.5, 1, 100), 0.5 * Math.SQRT1_2, 1e-12));

// ---- rotational inertia ----
ok('ringInertia: 2 kg at 0.5 m is 0.5 kg·m²; discInertia is half', near(R.ringInertia(2, 0.5), 0.5) && near(R.discInertia(2, 0.5), 0.25));
ok('rotationalKE: ½ × 2 × 3² = 9 J', near(R.rotationalKE(2, 3), 9));
ok('angularMomentum: 2 × 3 = 6 kg·m²/s', near(R.angularMomentum(2, 3), 6));
ok('tuckRate: L conserved (I₀ω₀ = I₁ω₁)', near(R.tuckRate(2, 9, 6), 3) && near(9 * 2, 6 * R.tuckRate(2, 9, 6)));
ok('A rolling ring has as much spin energy as straight-line energy (½Iω² = ½mv²)', near(R.rotationalKE(R.ringInertia(3, 0.4), 5 / 0.4), 0.5 * 3 * 25, 1e-9));

// ---- purity ----
const src = readFileSync(new URL('../learning-lab/lesson-kit/rotation.js', import.meta.url), 'utf8');
ok('rotation.js is pure: no DOM, no window or document', !/\b(document|window|innerHTML)\b/.test(src.replace(/^\/\/.*$/gm, '')));
// ---- added for spins, rods, pulleys and gearboxes (A10.1's SCRATCH formulas, written out independently) ----
ok('degToRev and degToRad: 1080° = 3 turns = 6π rad; 180° = π', R.degToRev(1080) === 3 && near(R.degToRad(1080), 6 * Math.PI) && near(R.degToRad(180), Math.PI));
ok('spinRate: a 1080 in 2.0 s is 3π ≈ 9.42 rad/s; a 1440 in 2.58 s ≈ 9.74 rad/s', near(R.spinRate(1080, 2), 3 * Math.PI) && near(R.spinRate(1440, 2.58), 4 * 2 * Math.PI / 2.58));
ok('rodInertia: a 2.0 kg, 1.70 m rod about its middle is 2 × 1.7² ÷ 12 ≈ 0.482 kg·m²', near(R.rodInertia(2, 1.7), 2 * 2.89 / 12));
ok('parallelAxis: + m d² (0.15 m off the axis adds 0.045 kg·m²); d = 0 changes nothing', near(R.parallelAxis(R.rodInertia(2, 1.7), 2, 0.15), 2 * 2.89 / 12 + 0.045) && R.parallelAxis(0.3, 2, 0) === 0.3);
ok('pulleyTorque: (180 − 120) kN × 2.5 m = 150 kN·m; equal tensions need no drive torque', near(R.pulleyTorque(180000, 120000, 2.5), 150000) && R.pulleyTorque(5, 5, 2) === 0);
ok('pulleyPull: 300 kW at 5.0 m/s needs a 60 kN difference, and pulleyPull × v gives P back', near(R.pulleyPull(300000, 5), 60000) && near(R.pulleyPull(250000, 4.5) * 4.5, 250000));
ok('gearboxIn: 150 kN·m through 75 : 1 is 2000 N·m ideal and 150000 ÷ 71.25 ≈ 2105 N·m at 95%', near(R.gearboxIn(150000, 75), 2000) && near(R.gearboxIn(150000, 75, 0.95), 150000 / 71.25));
ok('pitchOverLimitDeg equals pitchOverLimit at the same slope (grade = 100 tan θ), and ℓ/H on the flat', [0, 10, 20, 30].every(d => near(R.pitchOverLimitDeg(0.8, 0.94, d), R.pitchOverLimit(0.8, 0.94, 100 * Math.tan(d * Math.PI / 180)), 1e-12)) && near(R.pitchOverLimitDeg(0.8, 0.94), 0.8 / 0.94));
ok('rotation.js imports only the kit (kinematics.js)', [...src.matchAll(/from '([^']+)'/g)].every(m => m[1] === './kinematics.js'));

console.log(`\nrotation.js: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
