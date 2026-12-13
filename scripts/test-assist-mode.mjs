#!/usr/bin/env node
// Tests for Assist Mode (learning-lab/assist-mode/, Mathlete MTB, Physics
// Unit 7: Rotation, Torque, and Mechanical Advantage), against the approved
// spec (lesson-specifications/approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md).
//  - Part 1 is the spec's A10.1 script: every formula written out here,
//    independently of the kit's rotation.js, with every item's key and traps,
//    the practice sheets, the final's four rounds and the three test loops.
//  - Part 2 compares the lab with it (the lab computes through rotation.js):
//    every lesson item accepts the key typed with a unit and at three figures,
//    and rejects each trap with its code; every sheet of every practice space
//    and every final round likewise; the loops' rival times and best setups;
//    the Test Loop's graded cells; units (B7 #3); the 19 skills and the
//    activity map (B7 #5); misconception codes named and grouped (B4).
//   node scripts/test-assist-mode.mjs   (add -v to list every check)

const base = new URL('../learning-lab/assist-mode/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const KK = await kit('kinematics.js');
const Qk = await kit('quantity.js');
const { checkNumber, checkChoice } = await kit('validate.js');
const Mo = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');
const await_read = f => readFileSync(new URL(f, base), 'utf8');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const g = KK.G;
const RAD = Math.PI / 180, deg = x => x / RAD, sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));

// ================================================================ Part 1: the spec's A10.1 script (independent formulas)
// ---------------- the facts and model values ----------------
const C = 2.326;                       // F10: 29 × 2.3 rolling circumference (m)
const r = C / (2 * Math.PI);           // A2: wheel radius
const CASS = [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 42, 50];   // F8
const RINGS = [30, 32, 34];            // F7
const CRANKS = [0.155, 0.160, 0.165, 0.170, 0.175];               // F7
const TMAX = 85, PMAX = 600, PRATED = 250, SUPPORT = 3.4;          // R2
const EU = 25 / 3.6, US = 20 * 0.44704, USW = 750;                 // R1, R3
const M = 100, PR = 150, REXTRA = 25, WALK = 1.3, SHIFT = 5;       // B1, B3, spec model values
const WB = 1.02, MB = 85, XB = 0.3, HB = 0.9;                       // F3 (benchmark, A5)
const MM = 15, XM = 0.5, HM = 0.3;                                   // B4 (model)
const W = { rear: { m: 2, r: 0.3, I: 0.12 }, front: { m: 3, r: 0.35, I: 0.28 } };   // F3

// ---------------- formulas (A5) ----------------
const rpmToRad = n => n * 2 * Math.PI / 60;
const radToRpm = w => w * 60 / (2 * Math.PI);
const omegaOf = (v, rr = r) => v / rr;
const torque = (rr, F, th = 90) => rr * F * sind(th);
const ratio = (ring, cog) => ring / cog;
const dev = (ring, cog) => C * ring / cog;
const speed = (ring, cog, cad) => dev(ring, cog) * cad / 60;
const wheelT = (tc, ring, cog) => tc * cog / ring;
const tireF = (tc, ring, cog) => wheelT(tc, ring, cog) / r;
const MA = (L, ring, cog) => (L / r) * (cog / ring);
const gradeAngle = p => deg(Math.atan(p / 100));
const slopeF = (m, p) => m * g * sind(gradeAngle(p));
const riderT = cad => PR / rpmToRad(cad);
const motorT = cad => Math.min(TMAX, Math.min(PMAX, SUPPORT * PR) / rpmToRad(cad));
const frontN = (m, b, w) => m * g * b / w;
const comX = (85 * XB + MM * XM) / (MB + MM), comH = (MB * HB + MM * HM) / (MB + MM);
const liftGrade = (b, H) => 100 * b / H;
const pitch = (l, H, p = 0) => { const t = gradeAngle(p); return (l / H) * cosd(t) - sind(t); };
const keRot = (I, v, rr) => 0.5 * I * (v / rr) ** 2;

// ---------------- the loop model (Lesson 3's Test Loop, B3) ----------------
const LOOPS = {
  quarry: { name: 'Quarry Loop', sections: [['Fire-road start', 600, 0, 90], ['Fire-road climb', 1200, 8, 75], ['Quarry pitch', 120, 25, 60], ['Ridge singletrack', 900, 3, 85], ['Flat finish', 500, 0, 90]],
    rival: { name: 'Sol', ring: 32, cogs: [18, 21, 32, 18, 18] } },
  valley: { name: 'Valley Run', sections: [['Bike path', 1500, 0, 95], ['Gravel rollers', 1200, 2, 90], ['Short kicker', 150, 12, 70], ['Valley flats', 1000, 1, 92]],
    rival: { name: 'Juno', ring: 34, cogs: [21, 18, 28, 18] } },
  summit: { name: 'Summit Pitch', sections: [['Valley warm-up', 600, 1, 90], ['Switchback climb', 1500, 10, 70], ['Summit pitch', 80, 30, 55], ['Ridge', 800, 4, 80], ['Descent home', 1200, -8, 90]],
    rival: { name: 'Bram', ring: 30, cogs: [18, 32, 42, 24, 12] } }
};
function section([name, len, grade, cad], ring, cog) {
  const v = speed(ring, cog, cad), motorOn = v <= EU + 1e-12;
  const avail = riderT(cad) + (motorOn ? motorT(cad) : 0);
  const need = Math.max(0, (slopeF(M, grade) + REXTRA) * r * ring / cog);
  const turns = need <= avail + 1e-12;
  const vv = turns ? v : WALK;
  return { name, ratio: ratio(ring, cog), dev: dev(ring, cog), v: vv, motorOn, avail, need, turns, time: len / vv };
}
function runLoop(L, ring, cogs) {
  const rows = L.sections.map((s, i) => section(s, ring, cogs[i]));
  let shifts = 0; for (let i = 1; i < cogs.length; i++) if (cogs[i] !== cogs[i - 1]) shifts++;
  const ride = rows.reduce((a, x) => a + x.time, 0);
  return { rows, shifts, total: ride + shifts * SHIFT, stalled: rows.some(x => !x.turns) };
}
function bestLoop(L) {   // brute force over F7's rings and F8's cogs, shift penalties included
  let best = null; const n = L.sections.length, idx = Array(n).fill(0);
  for (const ring of RINGS) {
    const go = k => { if (k === n) { const cogs = idx.map(i => CASS[i]); const res = runLoop(L, ring, cogs); if (!best || res.total < best.total - 1e-9) best = { ring, cogs, ...res }; return; }
      for (let i = 0; i < CASS.length; i++) { idx[k] = i; go(k + 1); } };
    go(0);
  }
  return best;
}

// ---------------- items ----------------
const I = [];
// quantity / number items: { id, lesson, skill, kind, key, traps: [[value, code]], shown: [[shownValue, keyFromShown]] }
const q = (id, lesson, skill, kind, key, traps = [], extra = {}) => I.push({ id, lesson, skill, kind, key, traps, ...extra });
const CH = [];
const ch = (id, lesson, skill, right, wrong, check = true) => CH.push({ id, lesson, skill, right, wrong, check });

// Lesson 1: Spin Rates (phys1.rotational-kinematics)
q('sr-engage', 1, 'angle-units', 'angle', 360 / 36, [[36, 'points-for-angle'], [0.1745, 'radians-for-degrees']]);
q('sr-engage-rad', 1, 'angle-units', 'number', 10 * RAD, [[10, 'same-value'], [572.96, 'inverted-conversion']]);
q('sr-engage-54', 1, 'angle-units', 'angle', 360 / 54, [[10, 'same-value'], [54, 'points-for-angle']]);
q('sr-quarter', 1, 'angle-units', 'number', Math.PI / 2, [[90, 'same-value'], [0.25, 'revs-for-radians']]);
q('sr-cad-revs', 1, 'angular-speed', 'number', 70 / 60, [[70, 'same-value'], [4200, 'multiplied-60']]);
q('sr-cad-rad', 1, 'angular-speed', 'angular velocity', rpmToRad(70), [[70 / 60, 'rev-for-rad'], [70 * 2 * Math.PI, 'forgot-60'], [70 * Math.PI / 60, 'pi-not-2pi']]);
q('sr-cut-ms', 1, 'linear-angular', 'number', EU, [[25, 'same-value'], [90, 'inverted-conversion']]);
q('sr-cut-omega', 1, 'linear-angular', 'angular velocity', omegaOf(EU), [[EU * r, 'multiplied'], [EU / C, 'rev-for-rad'], [EU / (2 * r), 'diameter-for-radius']]);
q('sr-cut-rpm', 1, 'angular-speed', 'frequency', radToRpm(omegaOf(EU)) / 60, [[omegaOf(EU) / 60, 'rad-for-rev'], [omegaOf(EU), 'forgot-2pi']], { unitShown: 'rpm', note: 'key in Hz; 179 rpm accepted' });
// wheel rpm at the cut-off, then the crank's in 32 × 14 (crank turns cog/ring as fast as the wheel)
const wheelRpmEU = radToRpm(omegaOf(EU));
q('sr-gear-cad', 1, 'linear-angular', 'frequency', wheelRpmEU * 14 / 32 / 60, [[wheelRpmEU * 32 / 14 / 60, 'ratio-upside-down'], [wheelRpmEU / 60, 'wheel-for-crank']]);
q('sr-gear-50', 1, 'linear-angular', 'velocity', speed(32, 50, 70), [[speed(50, 32, 70), 'ratio-upside-down'], [speed(32, 50, 70) * 60, 'forgot-60']]);
q('sr-us', 1, 'angular-speed', 'frequency', radToRpm(omegaOf(US)) / 60, [[omegaOf(US) / 60, 'rad-for-rev'], [radToRpm(omegaOf(EU)) / 60, 'same-value']]);
q('sr-alpha-crank', 1, 'angular-acceleration', 'angular acceleration', rpmToRad(70) / 2.0, [[rpmToRad(70) * 2.0, 'multiplied'], [2.0 / rpmToRad(70), 'inverted-rate']]);
q('sr-alpha-wheel', 1, 'angular-acceleration', 'angular acceleration', omegaOf(EU) / 6.0, [[omegaOf(EU) * 6.0, 'multiplied'], [EU / 6.0, 'linear-for-angular']]);
q('sr-alpha-a', 1, 'angular-acceleration', 'acceleration', (omegaOf(EU) / 6.0) * r, [[(omegaOf(EU) / 6.0) / r, 'inverted-rate'], [omegaOf(EU) / 6.0, 'angular-for-linear']], { shown: [[3.13 * r]] });
q('kc-sr-1', 1, 'angular-speed', 'angular velocity', rpmToRad(120), [[2, 'rev-for-rad'], [120 * 2 * Math.PI, 'forgot-60']]);
q('kc-sr-2', 1, 'linear-angular', 'velocity', 20 * 0.35, [[20 / 0.35, 'inverted-rate']]);
q('kc-sr-3', 1, 'angular-acceleration', 'angular acceleration', 12 / 4.0, [[48, 'multiplied']]);
ch('kc-sr-4', 1, 'angle-units', '2π rad', ['π rad', '360 rad', '1 rad']);

// Lesson 2: Crank Torque (phys1.torque-and-levers)
q('ct-90', 2, 'torque', 'torque', torque(0.170, 400), [[400 * 170, 'mm-not-m'], [400 / 0.170, 'divided']]);
q('ct-30', 2, 'crank-torque', 'torque', torque(0.170, 400, 30), [[torque(0.170, 400), 'ignored-angle'], [0.170 * 400 * cosd(30), 'cos-for-sin']]);
q('ct-175', 2, 'torque', 'torque', torque(0.175, 400), [[torque(0.170, 400), 'same-value'], [400 * 175, 'mm-not-m']]);
q('ct-155', 2, 'torque', 'force', 68 / 0.155, [[68 * 0.155, 'multiplied'], [68 / 0.170, 'same-crank']]);
q('ct-motor-push', 2, 'torque', 'force', TMAX / 0.170, [[TMAX * 0.170, 'multiplied'], [TMAX, 'torque-for-force']]);
q('ct-ma-low', 2, 'mechanical-advantage', 'number', MA(0.170, 32, 50), [[MA(0.170, 50, 32), 'ratio-upside-down'], [50 / 32, 'forgot-lever'], [0.170 / r, 'forgot-gears']]);
q('ct-ma-high', 2, 'mechanical-advantage', 'number', MA(0.170, 32, 10), [[MA(0.170, 10, 32), 'ratio-upside-down'], [10 / 32, 'forgot-lever']]);
q('ct-tire', 2, 'mechanical-advantage', 'force', 400 * MA(0.170, 32, 50), [[400 / MA(0.170, 32, 50), 'divided'], [400, 'same-value']], { shown: [[400 * 0.718]] });
ch('ct-tdc', 2, 'crank-torque', 'zero: the push points straight through the pivot', ['the most it ever is', 'half the maximum', 'the same as anywhere else']);
ch('ct-shape', 2, 'crank-torque', 'with the crank level and forward (90° past the top)', ['at the top of the stroke', 'at the bottom of the stroke', 'the same all the way round']);
ch('ct-ma-def', 2, 'mechanical-advantage', 'output force ÷ input force', ['input force ÷ output force', 'output force × input force', 'torque ÷ force']);
ch('ct-ma-lt1', 2, 'mechanical-advantage', 'it trades force for distance: the tire moves much farther than the pedal', ['it means the bike is badly designed', 'it multiplies the force at the tire', 'it only matters on descents']);
q('kc-ct-1', 2, 'torque', 'torque', torque(0.165, 250), [[250 * 165, 'mm-not-m']]);
q('kc-ct-2', 2, 'crank-torque', 'torque', torque(0.165, 250, 30), [[torque(0.165, 250), 'ignored-angle']]);
q('kc-ct-3', 2, 'mechanical-advantage', 'number', 0.6 / 0.15, [[0.25, 'ratio-upside-down']]);

// Lesson 3: Test Loop (phys1.rotational-dynamics)
q('tl-ratio', 3, 'gear-ratio', 'number', ratio(32, 21), [[21 / 32, 'ratio-upside-down']]);
q('tl-dev', 3, 'drivetrain', 'length', dev(32, 21), [[ratio(32, 21), 'ratio-for-distance'], [r * ratio(32, 21), 'radius-for-circumference']]);
q('tl-speed', 3, 'drivetrain', 'velocity', speed(32, 21, 80), [[dev(32, 21) * 80, 'forgot-60']], { shown: [[3.545 * 80 / 60]] });
q('tl-omega', 3, 'angular-velocity', 'angular velocity', omegaOf(speed(32, 21, 80)), [[omegaOf(speed(32, 21, 80)) / (2 * Math.PI), 'rev-for-rad'], [speed(32, 21, 80) * r, 'multiplied']], { shown: [[4.73 / r]] });
q('tl-wheel-t', 3, 'wheel-torque', 'torque', wheelT(68, 32, 50), [[wheelT(68, 50, 32), 'ratio-upside-down'], [68, 'same-value']]);
q('tl-tire-f', 3, 'wheel-torque', 'force', wheelT(68, 32, 50) / r, [[wheelT(68, 32, 50) * r, 'multiplied'], [wheelT(68, 32, 50) / C, 'circumference-for-radius']], { shown: [[106.3 / r]] });
q('tl-grade', 3, 'gear-choice', 'force', slopeF(M, 25), [[M * g * 0.25, 'tan-for-sin'], [M * g, 'weight-for-slope'], [M * 0.25, 'mass-for-weight']]);
q('tl-motor-t', 3, 'angular-velocity', 'torque', PMAX / rpmToRad(70), [[PMAX / 70, 'rpm-for-rad'], [PMAX * rpmToRad(70), 'multiplied']]);
q('tl-rated-t', 3, 'angular-velocity', 'torque', PRATED / rpmToRad(70), [[PRATED / 70, 'rpm-for-rad'], [PMAX / rpmToRad(70), 'peak-for-rated']]);
q('tl-assist', 3, 'drivetrain', 'torque', riderT(60) + motorT(60), [[riderT(60), 'forgot-motor'], [motorT(60), 'motor-only'], [(PR + PMAX) / rpmToRad(60), 'peak-for-support']]);
const needQP = (slopeF(M, 25) + REXTRA) * r * 32;            // cog ≥ needQP ÷ τ
const cogMinQP = needQP / (riderT(60) + motorT(60));
const cogQP = CASS.find(c => c >= cogMinQP);
ch('tl-cog', 3, 'gear-choice', String(cogQP) + ' teeth', ['24 teeth', '28 teeth', '36 teeth'].filter(x => x !== String(cogQP) + ' teeth'));
const flatCogOK = c => section(['flat', 1, 0, 90], 32, c).turns;
const fastestFlat = CASS.filter(flatCogOK)[0];
ch('tl-cutoff', 3, 'gear-choice', String(fastestFlat) + ' teeth', ['14 teeth', '16 teeth', '21 teeth']);
ch('tl-trade', 3, 'gear-choice', 'more torque at the wheel, but a slower speed for the same cadence', ['more power and more speed', 'less torque and less speed', 'the same torque, just quieter']);
q('kc-tl-1', 3, 'gear-ratio', 'number', ratio(34, 17), [[0.5, 'ratio-upside-down']]);
q('kc-tl-2', 3, 'drivetrain', 'length', C * 2.0, [[r * 2.0, 'radius-for-circumference']]);
q('kc-tl-3', 3, 'wheel-torque', 'torque', wheelT(50, 32, 40), [[wheelT(50, 40, 32), 'ratio-upside-down']]);

// Lesson 4: Tip Point (phys1.static-equilibrium)
ch('tp-cond', 4, 'equilibrium-conditions', 'the forces add to zero and the torques add to zero', ['only the forces add to zero', 'only the torques add to zero', 'the bike must be moving']);
q('tp-front', 4, 'weight-distribution', 'force', frontN(MB, XB, WB), [[MB * g - frontN(MB, XB, WB), 'swapped-wheels'], [MB * XB / WB, 'mass-for-weight']]);
q('tp-rear', 4, 'weight-distribution', 'force', MB * g - frontN(MB, XB, WB), [[MB * g, 'whole-weight'], [frontN(MB, XB, WB), 'swapped-wheels']], { shown: [[833 - 245]] });
q('tp-ebike-x', 4, 'equilibrium-conditions', 'length', comX, [[(XB + XM) / 2, 'unweighted-average'], [XB + XM, 'added-positions']]);
q('tp-ebike-front', 4, 'weight-distribution', 'force', frontN(M, comX, WB), [[M * g - frontN(M, comX, WB), 'swapped-wheels'], [frontN(MB, XB, WB), 'same-value']]);
q('tp-climb', 4, 'equilibrium-conditions', 'number', liftGrade(XB, HB), [[100 * HB / XB, 'inverted-ratio'], [deg(Math.atan(XB / HB)), 'degrees-for-percent']]);
q('tp-climb-e', 4, 'equilibrium-conditions', 'number', liftGrade(comX, comH), [[liftGrade(XB, HB), 'same-value'], [100 * comH / comX, 'inverted-ratio']], { shown: [[100 * 0.33 / 0.81]] });
q('tp-flat-po', 4, 'pitch-over', 'number', pitch(WB - XB, HB), [[HB / (WB - XB), 'inverted-ratio'], [XB / HB, 'wrong-wheel-distance']]);
q('tp-flat-a', 4, 'pitch-over', 'acceleration', pitch(WB - XB, HB) * g, [[pitch(WB - XB, HB), 'g-for-ms2'], [g / pitch(WB - XB, HB), 'divided']]);
ch('tp-nist', 4, 'pitch-over', 'the bike with the higher center of mass', ['the bike with the lower center of mass', 'the heavier rider, always', 'neither: it only depends on the brakes']);
q('tp-slope', 4, 'pitch-over', 'number', pitch(WB - XB, HB, 35), [[pitch(WB - XB, HB), 'ignored-slope'], [(WB - XB) / HB * cosd(gradeAngle(35)) + sind(gradeAngle(35)), 'slope-added']]);
q('tp-slope-50', 4, 'pitch-over', 'number', pitch(WB - XB, HB, 50), [[pitch(WB - XB, HB), 'ignored-slope'], [(WB - XB) / HB * cosd(gradeAngle(50)) + sind(gradeAngle(50)), 'slope-added']]);
q('tp-ebike-po', 4, 'pitch-over', 'number', pitch(WB - comX, comH), [[pitch(WB - XB, HB), 'same-value'], [comH / (WB - comX), 'inverted-ratio']], { shown: [[0.69 / 0.81]] });
q('kc-tp-1', 4, 'weight-distribution', 'force', frontN(90, 0.4, 1.1), [[90 * g - frontN(90, 0.4, 1.1), 'swapped-wheels']]);
q('kc-tp-2', 4, 'pitch-over', 'number', pitch(0.6, 1.0), [[1 / 0.6, 'inverted-ratio']]);
ch('kc-tp-3', 4, 'pitch-over', 'falls',   // A7's option text (the A10.1 script spelled it out)
   ['the braking limit rises', 'it stays the same', 'pitch-over becomes impossible']);

// Lesson 5: Spinning Mass (phys1.rotational-inertia)
const R = W.rear, F = W.front;
q('sm-ring', 5, 'moment-of-inertia', 'moment of inertia', R.m * R.r ** 2, [[R.m * R.r, 'not-squared'], [0.5 * R.m * R.r ** 2, 'disc-for-ring']]);
q('sm-disc', 5, 'moment-of-inertia', 'moment of inertia', 0.5 * R.m * R.r ** 2, [[R.m * R.r ** 2, 'ring-for-disc'], [0.5 * R.m * R.r, 'not-squared']]);
ch('sm-bench', 5, 'moment-of-inertia', 'between the two: much of its mass is out near the rim', ['more than a ring: impossible for this mass', 'less than a disc: the mass is at the hub', 'exactly a ring']);
ch('sm-rim', 5, 'moment-of-inertia', 'the wheel with the mass near the hub', ['the wheel with the mass at the rim', 'they spin up the same: same mass', 'whichever is bigger']);
q('sm-omega', 5, 'rotational-energy', 'angular velocity', omegaOf(5, R.r), [[5 * R.r, 'multiplied'], [omegaOf(5, R.r) / (2 * Math.PI), 'rev-for-rad']]);
q('sm-ke-rot', 5, 'rotational-energy', 'energy', keRot(R.I, 5, R.r), [[R.I * (5 / R.r) ** 2, 'forgot-half'], [0.5 * R.I * (5 / R.r), 'forgot-square']]);
q('sm-ke-lin', 5, 'rotational-energy', 'energy', 0.5 * R.m * 25, [[R.m * 25, 'forgot-half'], [0.5 * R.m * 5, 'forgot-square']]);
q('sm-ke-front', 5, 'rotational-energy', 'energy', keRot(F.I, 5, F.r), [[keRot(F.I, 5, R.r), 'wrong-radius'], [F.I * (5 / F.r) ** 2, 'forgot-half']]);
const spinBoth = keRot(R.I, 5, R.r) + keRot(F.I, 5, F.r), linBike = 0.5 * M * 25;
q('sm-share', 5, 'rotational-energy', 'number', 100 * spinBoth / linBike, [[spinBoth, 'energy-for-percent'], [100 * keRot(R.I, 5, R.r) / linBike, 'one-wheel']]);
q('sm-l-wheel', 5, 'angular-momentum', 'angular momentum', R.I * omegaOf(5, R.r), [[keRot(R.I, 5, R.r), 'energy-for-L'], [R.m * 5, 'linear-for-angular']]);
q('sm-tuck', 5, 'angular-momentum', 'frequency', 1.0 * 15 / 10, [[1.0 * 10 / 15, 'inverse-flipped'], [1.0, 'same-value']]);
q('sm-tuck-l', 5, 'angular-momentum', 'angular momentum', 15 * 2 * Math.PI * 1.0, [[15 * 1.0, 'rev-for-rad'], [0.5 * 15 * (2 * Math.PI) ** 2, 'energy-for-L']]);
ch('sm-gyro', 5, 'bike-stability', 'not supported: a bike built with no gyroscopic effect still balanced itself', ['proved: the wheels are gyroscopes and nothing else matters', 'proved for heavy bikes only', 'impossible to test']);
ch('sm-heavy', 5, 'bike-stability', 'not supported: stability comes from several design variables working together, not mainly from wheel spin', ['true: more angular momentum always means more stable', 'true, but only above 25 km/h', 'true, because the motor is a gyroscope']);
q('kc-sm-1', 5, 'moment-of-inertia', 'moment of inertia', 1.0 * 0.4 ** 2, [[0.4, 'not-squared']]);
q('kc-sm-2', 5, 'rotational-energy', 'energy', 0.5 * 0.1 * 400, [[0.1 * 400, 'forgot-half']]);
q('kc-sm-3', 5, 'angular-momentum', 'angular momentum', 0.2 * 10, [[0.5 * 0.2 * 100, 'energy-for-L']]);

// ---------------- worked examples (must not be reused as items or final rounds) ----------------
const WE = {
  L1: { rpm90rad: rpmToRad(90), wheel5: 5.0 / 0.370 },
  L2: { t90: torque(0.175, 300), t60: torque(0.175, 300, 60) },
  L3: { ratio: ratio(34, 21), dev: dev(34, 21), v80: speed(34, 21, 80) },
  L4: { front: 90 * g * 0.45 / 1.10, lift: 45, po: 0.65 },
  L5: { I: 1.5 * 0.35 ** 2, w: 6 / 0.35, ke: keRot(1.5 * 0.35 ** 2, 6, 0.35) }
};

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const out = []; for (let x = a; x <= b + 1e-9; x += s) out.push(Math.round(x * 1000) / 1000); return out; };
const SHEETS = {
  'p-sr-wheel': range(2.0, 9.0, 0.5).flatMap(v => [0.30, 0.35, 0.37].map(rr => ({ v, rr, key: v / rr, traps: [v * rr, v / rr / (2 * Math.PI)] }))),
  'p-ct-torque': range(200, 500, 50).flatMap(Fp => CRANKS.flatMap(L => [30, 60, 90, 120].map(th => ({ Fp, L, th, key: torque(L, Fp, th), traps: th === 90 ? [Fp * L * 1000] : [Fp * L, Math.abs(Fp * L * cosd(th))] })))),
  'p-tl-speed': RINGS.flatMap(ring => CASS.flatMap(cog => [60, 70, 80, 90].map(cad => ({ ring, cog, cad, key: speed(ring, cog, cad), traps: ring === cog ? [dev(ring, cog) * cad] : [dev(ring, cog) * cad, speed(cog, ring, cad)] })))),
  'p-tp-front': range(70, 100, 5).flatMap(m => [0.30, 0.35, 0.40, 0.45].flatMap(b => [1.05, 1.10, 1.15, 1.20].map(w => ({ m, b, w, key: frontN(m, b, w), traps: [m * g - frontN(m, b, w), m * b / w] })))),
  'p-sm-ke': [0.08, 0.10, 0.12, 0.14, 0.16].flatMap(Ii => range(10, 25, 2.5).map(w => ({ Ii, w, key: 0.5 * Ii * w * w, traps: [Ii * w * w, 0.5 * Ii * w] })))
};
for (const [name, list] of Object.entries(SHEETS)) {
  ok(name + ' at least 10 sheets', list.length >= 10, list.length);
  for (const s of list) {
    ok(name + ' finite positive', Number.isFinite(s.key) && s.key > 0, s);
    ok(name + ' rounding in window', inWin(sig3(s.key), s.key), s);
    for (const t of s.traps) if (!(name === 'p-ct-torque' && false)) ok(name + ' trap outside', !inWin(t, s.key), { ...s, t });
  }
}

// ---------------- final rounds ----------------
const R4 = ['A', 'B', 'C', 'D'];
const FIN = {
  'f-sr-cad':   { L: 1, skill: 'angular-speed', kind: 'angular velocity', P: [80, 65, 95, 55], key: n => rpmToRad(n), traps: n => [[n / 60, 'rev-for-rad'], [n * 2 * Math.PI, 'forgot-60']] },
  'f-sr-omega': { L: 1, skill: 'linear-angular', kind: 'angular velocity', P: [[6.0, 0.370], [4.5, 0.350], [7.5, 0.370], [3.0, 0.340]], key: ([v, rr]) => v / rr, traps: ([v, rr]) => [[v * rr, 'multiplied'], [rr / v, 'inverted-rate']] },
  'f-sr-alpha': { L: 1, skill: 'angular-acceleration', kind: 'angular acceleration', P: [[16, 5.0], [12, 3.0], [20, 8.0], [9.0, 6.0]], key: ([w, t]) => w / t, traps: ([w, t]) => [[w * t, 'multiplied'], [t / w, 'inverted-rate']] },
  'f-ct-torque':{ L: 2, skill: 'torque', kind: 'torque', P: [[350, 0.170], [450, 0.165], [320, 0.175], [380, 0.160]], key: ([Fp, L]) => torque(L, Fp), traps: ([Fp, L]) => [[Fp * L * 1000, 'mm-not-m'], [Fp / L, 'divided']] },
  'f-ct-crank': { L: 2, skill: 'crank-torque', kind: 'torque', P: [[400, 0.170, 60], [350, 0.175, 50], [300, 0.165, 30], [450, 0.170, 120]], key: ([Fp, L, th]) => torque(L, Fp, th), traps: ([Fp, L, th]) => [[Fp * L, 'ignored-angle'], [Math.abs(Fp * L * cosd(th)), 'cos-for-sin']] },
  'f-ct-ma':    { L: 2, skill: 'mechanical-advantage', kind: 'force', P: [[400, 32, 42], [350, 30, 36], [300, 34, 50], [450, 32, 28]], key: ([Fp, ring, cog]) => Fp * MA(0.170, ring, cog), traps: ([Fp, ring, cog]) => [[Fp / MA(0.170, ring, cog), 'divided'], [Fp * MA(0.170, cog, ring), 'ratio-upside-down']] },
  'f-tl-dev':   { L: 3, skill: 'drivetrain', kind: 'length', P: [[30, 14], [34, 18], [32, 12], [30, 24]], key: ([ring, cog]) => dev(ring, cog), traps: ([ring, cog]) => [[ratio(ring, cog), 'ratio-for-distance'], [r * ratio(ring, cog), 'radius-for-circumference']] },
  'f-tl-wheelt':{ L: 3, skill: 'wheel-torque', kind: 'torque', P: [[90, 32, 42], [80, 30, 36], [100, 34, 50], [75, 32, 24]], key: ([tc, ring, cog]) => wheelT(tc, ring, cog), traps: ([tc, ring, cog]) => [[wheelT(tc, cog, ring), 'ratio-upside-down'], [tc, 'same-value']] },
  'f-tl-cog':   { L: 3, skill: 'gear-choice', kind: 'choice', P: [[20, 105], [15, 90], [30, riderT(50) + motorT(50)], [10, 70]], key: ([p, tc]) => CASS.find(c => c >= (slopeF(M, p) + REXTRA) * r * 32 / tc), traps: () => [] },
  'f-tp-front': { L: 4, skill: 'weight-distribution', kind: 'force', P: [[90, 0.35, 1.10], [80, 0.40, 1.15], [95, 0.38, 1.20], [70, 0.45, 1.05]], key: ([m, b, w]) => frontN(m, b, w), traps: ([m, b, w]) => [[m * g - frontN(m, b, w), 'swapped-wheels'], [m * b / w, 'mass-for-weight']] },
  'f-tp-climb': { L: 4, skill: 'equilibrium-conditions', kind: 'number', P: [[0.35, 0.95], [0.40, 1.00], [0.28, 0.85], [0.45, 1.05]], key: ([b, H]) => liftGrade(b, H), traps: ([b, H]) => [[100 * H / b, 'inverted-ratio'], [deg(Math.atan(b / H)), 'degrees-for-percent']] },
  'f-tp-po':    { L: 4, skill: 'pitch-over', kind: 'number', P: [[0.70, 0.90, 30], [0.75, 1.00, 20], [0.65, 0.85, 40], [0.80, 0.95, 25]], key: ([l, H, p]) => pitch(l, H, p), traps: ([l, H, p]) => [[l / H, 'ignored-slope'], [(l / H) * cosd(gradeAngle(p)) + sind(gradeAngle(p)), 'slope-added']] },
  'f-sm-i':     { L: 5, skill: 'moment-of-inertia', kind: 'moment of inertia', P: [[1.8, 0.37], [1.6, 0.36], [2.2, 0.33], [1.2, 0.30]], key: ([m, rr]) => m * rr * rr, traps: ([m, rr]) => [[m * rr, 'not-squared'], [0.5 * m * rr * rr, 'disc-for-ring']] },
  'f-sm-ke':    { L: 5, skill: 'rotational-energy', kind: 'energy', P: [[0.15, 6.0, 0.37], [0.10, 4.0, 0.33], [0.20, 7.0, 0.37], [0.12, 3.0, 0.30]], key: ([Ii, v, rr]) => keRot(Ii, v, rr), traps: ([Ii, v, rr]) => [[Ii * (v / rr) ** 2, 'forgot-half'], [0.5 * Ii * v * v, 'linear-for-angular']] },
  'f-sm-tuck':  { L: 5, skill: 'angular-momentum', kind: 'frequency', P: [[1.2, 14, 10], [0.8, 16, 12], [1.0, 20, 16], [1.5, 12, 9]], key: ([f, I0, I1]) => f * I0 / I1, traps: ([f, I0, I1]) => [[f * I1 / I0, 'inverse-flipped'], [f, 'same-value']] }
};
const ROUNDS = R4.map((_, i) => Object.fromEntries(Object.entries(FIN).map(([id, d]) => [id, { key: d.key(d.P[i]), traps: d.traps(d.P[i]), kind: d.kind, L: d.L }])));

// ================================================================ Part 2: the lab against the script
const QQ = Q.QUESTIONS, codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES)]);
const grouped = new Set(Object.values(Q.SLIP_GROUPS).flatMap(x => x.codes));
const UNIT = { angle: '°', 'angular velocity': 'rad/s', frequency: 'Hz', velocity: 'm/s', acceleration: 'm/s²', torque: 'N·m', force: 'N', length: 'm', energy: 'J', 'moment of inertia': 'kg·m²', 'angular momentum': 'kg·m²/s', 'angular acceleration': 'rad/s²' };
// Grade a typed value against a lab question: quantity (with the kind's SI-style unit) or plain number.
function grade(q, value, kind) {
  if (q.type === 'quantity') return Qk.checkQuantity(q, `${value} ${UNIT[kind]}`);
  return checkNumber(q, String(value));
}
function checkItem(where, q, key, traps, kind) {
  const bad = [];
  if (!q) return [[where, 'missing']];
  if (kind === 'number' ? q.type !== 'number' : q.type !== 'quantity') bad.push([where, 'type', q.type, kind]);
  if (!grade(q, key, kind).correct) bad.push([where, 'key', key, q.answer, q.unit]);
  if (!grade(q, sig3(key), kind).correct) bad.push([where, '3 s.f.', sig3(key)]);
  if (q.type === 'quantity' && Qk.checkQuantity(q, String(q.answer)).code !== 'no-unit') bad.push([where, 'bare number counted']);
  for (const [t, code] of traps) { const r = grade(q, t, kind); if (r.correct || r.code !== code) bad.push([where, 'trap', code, t, r.code]); }
  for (const t of q.traps || []) { if (!codes.has(t.code)) bad.push([where, 'unnamed code', t.code]); if (!grouped.has(t.code)) bad.push([where, 'ungrouped code', t.code]); if (inWin(t.value, q.answer)) bad.push([where, 'trap in window', t.value]); }
  if (!(q.hints || []).length === 3) bad.push([where, 'hints']);
  return bad;
}
// ---- lesson items
const badItems = I.flatMap(it => checkItem(it.id, QQ[it.id], it.key, it.traps, it.kind));
ok(`Every lesson quantity and number item (${I.length}) has the script’s key, accepts it with a unit and at three figures, and rejects each trap with its code`, badItems.length === 0, badItems);
const badCh = CH.flatMap(c => { const q = QQ[c.id]; if (!q || q.type !== 'choice') return [[c.id, 'not a choice']]; const right = q.options.filter(o => o.correct);
  const out = []; if (right.length !== 1 || right[0].text !== c.right) out.push([c.id, 'right option', right.map(o => o.text)]); if (q.options.length !== 4) out.push([c.id, 'four options']);
  if (!checkChoice(q.options, right[0] && right[0].id).correct) out.push([c.id, 'check']); for (const o of q.options) if (!o.correct && !o.feedback) out.push([c.id, 'no feedback', o.text]); return out; });
ok(`Every choice item (${CH.length}) has exactly one right option, the script’s, with feedback on the others`, badCh.length === 0, badCh);
const labIds = Object.keys(QQ), scriptIds = [...I, ...CH].map(x => x.id);
ok('The lab’s question bank is exactly the spec’s A7 items (lowercase, unique)', labIds.length === scriptIds.length && scriptIds.every(id => labIds.includes(id)) && labIds.every(id => id === id.toLowerCase()), { extra: labIds.filter(x => !scriptIds.includes(x)), missing: scriptIds.filter(x => !labIds.includes(x)) });
ok('Every item has three hints and a solution', Object.values(QQ).every(q => (q.hints || []).length === 3 || q.id.startsWith('kc-')) && Object.values(QQ).every(q => q.solution || q.id.startsWith('kc-') || q.type === 'choice'), Object.values(QQ).filter(q => (q.hints || []).length !== 3 && !q.id.startsWith('kc-')).map(q => q.id));
ok('Every item’s skill is the spec’s', [...I, ...CH].every(x => (QQ[x.id].ideas || []).includes(x.skill)), [...I, ...CH].filter(x => !(QQ[x.id].ideas || []).includes(x.skill)).map(x => x.id));

// ---- practice sheets: every sheet
const SHEET_OF = { 'p-sr-wheel': ['spin', 'angular velocity'], 'p-ct-torque': ['torque', 'torque'], 'p-tl-speed': ['loop', 'velocity'], 'p-tp-front': ['balance', 'force'], 'p-sm-ke': ['inertia', 'energy'] };
for (const [id, [mid, kind]] of Object.entries(SHEET_OF)) {
  const P = Q.PRACTICE[mid], list = SHEETS[id], bad = [];
  if (P.count !== list.length) bad.push(['count', P.count, list.length]);
  list.forEach((s, n) => { const q = P.questions(n)[id]; if (!q) { bad.push([n, 'missing']); return; } if (!list.some(x => Math.abs(x.key - q.answer) < 1e-9)) bad.push([n, 'not in the space', q.answer]);
    if (!grade(q, q.answer, kind).correct || !grade(q, sig3(q.answer), kind).correct) bad.push([n, 'own answer']); for (const t of q.traps) if (!codes.has(t.code) || inWin(t.value, q.answer)) bad.push([n, 'trap', t]); });
  const seen = new Set(list.map((_, n) => P.questions(n)[id].answer.toFixed(9)));
  ok(`Practice ${id}: all ${list.length} sheets come from the spec’s space, accept their own answer, and their traps are named and outside the window`, bad.length === 0, bad.slice(0, 5));
  ok(`Practice ${id}: stepping through the sheets visits the whole space`, seen.size === new Set(list.map(x => x.key.toFixed(9))).size, [seen.size, list.length]);
}

// ---- the final: every round
const badFinal = [];
ROUNDS.forEach((rd, i) => {
  const F = Q.finalQuestions(i + 1);
  for (const [id, x] of Object.entries(rd)) {
    const q = F[id];
    if (x.kind === 'choice') { const right = q.options.filter(o => o.correct); if (q.type !== 'choice' || right.length !== 1 || right[0].text !== `${x.key} teeth` || q.options.length !== 4) badFinal.push([R4[i], id, 'cog', x.key, right.map(o => o.text)]); continue; }
    badFinal.push(...checkItem(`${R4[i]} ${id}`, q, x.key, x.traps, x.kind));
  }
});
ok('All four final rounds (A–D): 15 items each with the script’s keys, accepted with a unit and at three figures, every trap rejected with its code; f-tl-cog has one right cog of four', badFinal.length === 0, badFinal);
ok('The final: 15 ids, pass mark 12, four rounds, 3 per lesson', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && Q.FINAL_SETS.length === 4 && [1, 2, 3, 4, 5].every(L => Q.FINAL_IDS.filter(id => Q.FINAL_LESSON[id] === L).length === 3));
ok('Round 5 is round A again (rounds cycle)', Q.finalQuestions(5)['f-sr-cad'].answer === Q.finalQuestions(1)['f-sr-cad'].answer);

// ---- the loops
const LOOPOUT = Object.fromEntries(Object.entries(LOOPS).map(([id, L]) => [id, { riv: runLoop(L, L.rival.ring, L.rival.cogs), best: bestLoop(L) }]));
for (const [id, L] of Object.entries(LOOPS)) {
  const { riv, best } = LOOPOUT[id], LL = Mo.LOOPS[id], mr = Mo.runLoop(LL, LL.rival.ring, LL.rival.cogs), mb = Mo.bestLoop(LL);
  ok(`${L.name}: the lab’s sections and rival are the spec’s`, JSON.stringify(LL.sections) === JSON.stringify(L.sections) && JSON.stringify(LL.rival) === JSON.stringify(L.rival));
  ok(`${L.name}: the rival’s time matches (${riv.total.toFixed(1)} s)`, Math.abs(mr.total - riv.total) < 1e-9, [mr.total, riv.total]);
  ok(`${L.name}: the best setup matches (${best.ring} × [${best.cogs}], ${best.total.toFixed(1)} s) and beats the rival`, mb.ring === best.ring && JSON.stringify(mb.cogs) === JSON.stringify(best.cogs) && Math.abs(mb.total - best.total) < 1e-9 && mb.total < mr.total);
  ok(`${L.name}: walking and “motor off” land exactly where the script says, section by section, for the rival and the best`, [[mr, riv], [mb, best]].every(([a, b]) => a.rows.every((x, k) => x.turns === b.rows[k].turns && x.motorOn === b.rows[k].motorOn && Math.abs(x.time - b.rows[k].time) < 1e-9)));
}
ok('Summit: 32 × 21 throughout walks the 30% pitch; Valley: 32 × 16 at 95 rpm cuts the motor and walks', !Mo.runLoop(Mo.LOOPS.summit, 32, [21, 21, 21, 21, 21]).rows[2].turns && (s => !s.motorOn && !s.turns)(Mo.runSection(Mo.LOOPS.valley.sections[0], 32, 16)));
// The Test Loop's graded cells, on every section of every loop in the rival's and the best setups.
const badCells = [];
for (const L of Object.values(Mo.LOOPS)) for (const setup of [L.rival, Mo.bestLoop(L)]) Mo.runLoop(L, setup.ring, setup.cogs).rows.forEach(row => {
  const c = Q.loopCells(row);
  if (!checkNumber(c['loop-ratio'], String(sig3(row.ratio))).correct || (row.ring !== row.cog && checkNumber(c['loop-ratio'], String(1 / row.ratio)).correct)) badCells.push([row.name, 'ratio']);
  if (!Qk.checkQuantity(c['loop-dev'], sig3(row.dev) + ' m').correct) badCells.push([row.name, 'dev']);
  if (!Qk.checkQuantity(c['loop-speed'], sig3(row.pedalV) + ' m/s').correct || !Qk.checkQuantity(c['loop-speed'], sig3(row.pedalV * 3.6) + ' km/h').correct || !Qk.checkQuantity(c['loop-speed'], sig3(row.pedalV / 0.44704) + ' mph').correct) badCells.push([row.name, 'speed']);
  if (!Qk.checkQuantity(c['loop-time'], sig3(row.time) + ' s').correct || !Qk.checkQuantity(c['loop-time'], sig3(row.time / 60) + ' min').correct) badCells.push([row.name, 'time']);
  if (Math.abs(row.time - row.len / (row.turns ? row.pedalV : 1.3)) > 1e-9) badCells.push([row.name, 'walk time']);
});
ok('The Test Loop’s cells (loop-ratio, loop-dev, loop-speed, loop-time) accept their keys (speed in m/s, km/h or mph; time in s or min), with the walking pace when a gear doesn’t turn', badCells.length === 0, badCells);
ok('Gear Ratio Lab’s round score is kept: 35 lab, 20/10 race, 10 no walking, 15/8 tune at 5%/10%, 20 written; gold 90, silver 75, bronze 60',
  (s => s.total === 100 && s.medal === 'gold')(Mo.scoreRound({ cellsRight: 20, cells: 20, gap: -1, walked: false, predErr: 0.04, mech: 20 }))
  && (s => s.lab === 18 && s.race === 10 && s.walk === 0 && s.tune === 8 && s.total === 36 && s.medal === 'none')(Mo.scoreRound({ cellsRight: 10, cells: 20, gap: 0.3, walked: true, predErr: 0.08, mech: 0 }))
  && Mo.changeCount({ ring: 32, cogs: [18, 21] }, { ring: 32, cogs: [18, 24] }) === 1 && Mo.changeCount({ ring: 34, cogs: [18, 21] }, { ring: 32, cogs: [18, 24] }) === 2);

// ---- units (B7 #3)
const U = (id, t) => Qk.checkQuantity(QQ[id], t);
ok('ct-90 accepts 68 N·m, 68 N m and 68 Nm; 68 J is wrong-unit ("Torque is in N·m, not joules.")', ['68 N·m', '68 N m', '68 Nm'].every(t => U('ct-90', t).correct) && U('ct-90', '68 J').code === 'wrong-unit' && /not joules/.test(U('ct-90', '68 J').message));
ok('sr-cut-rpm accepts 179 rpm and 2.99 rev/s; 18.8 rad/s is wrong-unit', U('sr-cut-rpm', '179 rpm').correct && U('sr-cut-rpm', '2.99 rev/s').correct && U('sr-cut-rpm', '18.8 rad/s').code === 'wrong-unit');
ok('tl-speed accepts 4.73 m/s, 17.0 km/h and 10.6 mph', ['4.73 m/s', '17.0 km/h', '10.6 mph'].every(t => U('tl-speed', t).correct));
ok('An energy answer in N·m is still accepted (sm-ke-rot: 16.7 N·m)', U('sm-ke-rot', '16.7 N·m').correct && U('sm-ke-rot', '16.7 J').correct);
ok('Every quantity box shows a hint of its kind (a torque box says “a torque, e.g. 92.0 N·m”)', Object.values(QQ).filter(q => q.type === 'quantity').every(q => q.expect) && /a torque, e\.g\. 92\.0 N·m/.test(QQ['ct-90'].expect));
// Review I1: nothing shown before a try may be an answer. Every unit example (under each answer box) and every value in
// the "answers have units" note is typed into every quantity key (lessons, every practice sheet, every final round):
// none may be accepted.
{
  const keys = [...Object.values(QQ)];
  for (const P of Object.values(Q.PRACTICE)) for (let n = 1; n <= P.count; n++) keys.push(...Object.values(P.questions(n)));
  for (let r = 1; r <= 4; r++) keys.push(...Object.values(Q.finalQuestions(r)));
  const qk = keys.filter(q => q && q.type === 'quantity');
  const exampleOf = q => (q.expect || '').replace(/^[^,]*, e\.g\. /, '').replace(/ \(.*\)$/, '').replace(/(\d) (\d{3})/, '$1$2');
  const noteSrc = await_read('assist-mode.js').match(/'answers have units', '([^']*)'/)[1];
  const noteVals = noteSrc.slice(0, noteSrc.indexOf('. ')).replace(/^.*like /, '').split(/, | or /);
  const shownOk = qk.filter(q => q.expect && Qk.checkQuantity(q, exampleOf(q)).correct).map(q => [q.id, q.expect]);
  ok('No unit example under an answer box is accepted as that box’s answer (review I1)', qk.length > 550 && shownOk.length === 0, [qk.length, ...shownOk.slice(0, 5)]);
  const noteHits = qk.flatMap(q => noteVals.filter(v => Qk.checkQuantity(q, v).correct).map(v => [q.id, v]));
  ok('No value in the “answers have units” note is accepted as any answer (review I1)', noteVals.length === 7 && noteHits.length === 0, noteHits.slice(0, 5));
}
ok('The prompts show the computed 3.544 m for 32 × 21 (the spec printed 3.545; the answer 4.73 m/s is the same)', Mo.SHOWN.dev === 3.544 && /3\.544/.test(QQ['tl-speed'].prompt) && inWin(3.545 * 80 / 60, QQ['tl-speed'].answer));

// ---- skills and the activity map (B7 #5)
const kinds = Q.questionKinds(), skillsOf = Object.values(kinds).flat();
ok('questionKinds covers all 19 skills of the unit', Object.values(Q.TOPICS).flat().every(s => skillsOf.includes(s)) && Object.values(Q.TOPICS).flat().length === 19);
const A = ACTIVITIES.find(a => a.id === 'assist-mode');
ok('activities.mjs maps every kind to its full skill id (114 kinds, 19 skills, lowercase)', A && Object.keys(A.tracking.questions).length === Object.keys(kinds).length && Object.entries(kinds).every(([k, ideas]) => k === k.toLowerCase() && ideas.every(i => A.tracking.questions[k].includes(Q.skillOf(i)))) && A.skills.length === 19, A && [Object.keys(A.tracking.questions).length, A.skills.length]);
ok('The activity: lab, live, public, home phys1.rotational-dynamics, five stages to #spin, #torque, #loop, #balance, #inertia', A.type === 'lab' && A.status === 'live' && A.access === 'public' && A.home === 'phys1.rotational-dynamics'
  && JSON.stringify(Object.values(A.stages).map(s => s.route)) === JSON.stringify(['spin', 'torque', 'loop', 'balance', 'inertia']));
ok('Gear Ratio Lab is unlisted after Gate C, and still live', (g2 => g2 && g2.listed === false && g2.status === 'live')(ACTIVITIES.find(a => a.id === 'gear-ratio-lab')));
ok('The kinds include the Test Loop’s cells, tl-mech, the five practice kinds and the 15 final ids', ['loop-ratio', 'loop-dev', 'loop-speed', 'loop-time', 'loop-predict', 'tl-mech', 'p-sr-wheel', 'p-ct-torque', 'p-tl-speed', 'p-tp-front', 'p-sm-ke', ...Q.FINAL_IDS].every(k => kinds[k]));
ok('Every A8 code is named and in exactly one slip group', Object.keys(Q.MISCONCEPTIONS).every(c => Object.values(Q.SLIP_GROUPS).filter(G => G.codes.includes(c)).length === 1));

// ---- the model's numbers (A5, A10)
ok('The model: wheel 0.370 m; motor 85 N·m, 600 W at 70 rpm, 250 W, 340%; 25 km/h; 20 mph; 100 kg; 150 W; 25 N; 1.3 m/s; 5 s; benchmark 1.02 m, 85 kg at (0.30, 0.90); TR-1 at (0.33, 0.81)',
  Math.abs(Mo.RW - r) < 1e-12 && Mo.TMAX === 85 && Mo.PMAX === 600 && Mo.PEAK_RPM === 70 && Mo.PRATED === 250 && Mo.SUPPORT === 3.4 && Math.abs(Mo.EU - EU) < 1e-12 && Math.abs(Mo.US - US) < 1e-12
  && Mo.MASS === 100 && Mo.PR === 150 && Mo.REXTRA === 25 && Mo.WALK === 1.3 && Mo.SHIFT === 5 && Mo.WB === 1.02 && Mo.MB === 85 && Math.abs(Mo.TR1.x - 0.33) < 1e-12 && Math.abs(Mo.TR1.y - 0.81) < 1e-12);
ok('The model’s test numbers match the script (peak 81.85, rated 34.1, assist 105.04, capped motor at 50 rpm, benchmark 245/588 N, lift 33.3%, pitch-over 0.80/0.425/0.268 g; TR-1 40.7%; spin 45.2 J, 3.6%)',
  Math.abs(Mo.TEST.peakT - PMAX / rpmToRad(70)) < 1e-9 && Math.abs(Mo.TEST.assist60 - (riderT(60) + motorT(60))) < 1e-9 && Mo.motorTorque(50) === 85 && Math.abs(Mo.TEST.bench.front - frontN(MB, XB, WB)) < 1e-9
  && Math.abs(Mo.TEST.bench.po35 - pitch(WB - XB, HB, 35)) < 1e-9 && Math.abs(Mo.TEST.bench.po50 - pitch(WB - XB, HB, 50)) < 1e-9 && Math.abs(Mo.TEST.tr1.lift - liftGrade(comX, comH)) < 1e-9 && Math.abs(Mo.TEST.wheels.spin - spinBoth) < 1e-9);
// A9's rule: no final round repeats a worked example. (kc-sr-1 used Lesson 1's worked-example cadence, 90 rpm; Spec Addendum 1 moved it to 120 rpm.)
const finalAnswers = [1, 2, 3, 4].flatMap(n => { const F = Q.finalQuestions(n); return Q.FINAL_IDS.map(id => F[id].answer).filter(x => x !== undefined); });
ok('No final round repeats a worked example’s answer (A9)', Object.values(WE).flatMap(o => Object.values(o)).every(w => !finalAnswers.some(a => Math.abs(a - w) < 1e-9)));
ok('Workbench: 19 cards, each with simple and advanced views and a context label', Object.keys(WORKBENCH).length === 19 && Object.values(WORKBENCH).every(w => w.simple && w.advanced && w.contextLabel));
ok('The model stays clear of the DOM and any brand', (src => !/document\.\w|window\.\w|innerHTML/.test(src) && !/\b(sram|shimano|bosch|dt ?swiss|michelin|garmin)\b/i.test(src))(Object.values({ a: 'logic/model.js', b: 'logic/questions.js', c: 'logic/workbench.js' }).map(f => (await_read(f))).join('\n')));

console.log(`\nAssist Mode: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
