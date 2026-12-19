// Assist Mode: the model (spec A5). Torvane Bikes (fictional) tests the TR-1
// (fictional), an e-MTB with a mid-drive motor. The motor's numbers come from
// a published data sheet (R2): 85 N·m maximum torque, 600 W maximum power
// (at 70 rpm), 250 W rated, 340% support. The law caps assistance at 25 km/h
// in the EU (R1) and defines a US low-speed electric bicycle as under 750 W
// and under 20 mph (R3). The parts: cranks 155–175 mm and chainrings 30/32/34
// (F7), a 10–50 cassette (F8), a 29 × 2.3 tire 2.326 m around (F10, A2),
// freehub engagement 360° ÷ points (F11). The grades are the Forest
// Service's bicycle design parameters (F9). The bike's geometry and wheels
// are a published benchmark bicycle's (F3, A5, A8): wheelbase 1.02 m, rider
// and frame 85 kg at 0.30 m ahead of the rear contact and 0.90 m up. Model
// values (spec A5, brief B1–B5): the TR-1 and rider 100 kg (15 kg of motor
// and battery at 0.50 m, 0.30 m), a 150 W rider, the motor adding 3.4 × the
// rider's power at the crank, capped at 85 N·m and 600 W and off above
// 25 km/h, 25 N of rolling and air resistance, a 1.3 m/s walk, 5 s per
// shift, and the three test loops. g = 9.8 m/s² (the kit's kinematics.js).
// Every number below is computed from these with the kit's rotation.js;
// nothing is typed in as an answer. Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { quantityText } from '../../lesson-kit/quantity.js';
import { rpmToRadPerS, radPerSToRpm, engagementAngle, angularAccel, torque, leverMA, bikeMechanicalAdvantage, gearRatio, development, cadenceSpeed, wheelTorque, tireForce,
  powerFromTorque, torqueFromPower, gradeAngle, gradeForce, frontLoad, rearLoad, centerOfMass, liftGrade, pitchOverLimit, ringInertia, discInertia, rotationalKE, angularMomentum, tuckRate } from '../../lesson-kit/rotation.js';

export { G, rpmToRadPerS, radPerSToRpm, engagementAngle, angularAccel, torque, leverMA, bikeMechanicalAdvantage, gearRatio, development, cadenceSpeed, wheelTorque, tireForce,
  powerFromTorque, torqueFromPower, gradeAngle, gradeForce, frontLoad, rearLoad, centerOfMass, liftGrade, pitchOverLimit, ringInertia, discInertia, rotationalKE, angularMomentum, tuckRate };

// ---------------------------------------------------------------- the story (fictional; A4)
export const STORY = { company: 'Torvane Bikes', lead: 'Mika Varela', first: 'Mika', bike: 'the TR-1', Bike: 'The TR-1', report: 'Unit 7 Report' };
// The disclaimers (spec B6, word for word, straight apostrophes).
export const RIDE_NOTE = "This lab works out what physics says about pedalling, climbing and braking. It isn't advice on how to climb, brake or ride any slope. Never test a pitch-over limit.";
export const GEAR_NOTE = "Gear sizes and crank lengths here are numbers for a physics model. This isn't advice on what gearing or crank length to choose, buy or fit.";
export const PEDAL_NOTE = 'The pedal force and cadence are model values, not targets.';
export const GRADE_NOTE = 'The trail grades are published design guidance quoted for their physics, not a guide to building a trail.';
export const LAW_NOTE = "The power and speed limits are quoted to explain their physics. This isn't legal advice about where an e-bike may be ridden; local rules differ.";
export const LIMIT_NOTE = "Never change or get around an e-bike's power or speed limit.";
export const FICTION_NOTE = 'The company and its bike are fictional; the motor numbers come from a published data sheet, and the limits from EU and US law.';
export const BENCH_NOTE = "The test bike's geometry and wheels come from a published benchmark bicycle, not a real model; its mass, the rider's power, the tuck and the loops are model values.";
export const DISCLAIMERS = [RIDE_NOTE, GEAR_NOTE, PEDAL_NOTE, GRADE_NOTE, LAW_NOTE, LIMIT_NOTE, FICTION_NOTE, BENCH_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'Model rider 150 W · motor 3.4 × rider, up to 85 N·m and 600 W, off above 25 km/h · 25 N rolling and air · benchmark geometry · g = 9.8 m/s²';
// What the model leaves out (spec A5), said beside the benches.
export const LEAVES_OUT = 'Left out: the rider shifting their body, suspension, tire slip, the motor’s torque curve (only its peaks are published), the motor’s own spinning parts, drive torque lifting the front wheel, and air drag beyond the 25 N model resistance.';

// Real context (the brief's verified facts and rules, F# and R#; spec A4). Laws, agencies and researchers are sources, never partners; no maker is named.
export const LAW_FACT = 'EU law: assisted cycles stay out of vehicle approval with “an auxiliary electric motor having a maximum continuous rated power of less than or equal to 250 W, where the output of the motor is cut off when the cyclist stops pedalling and is otherwise progressively reduced and finally cut off before the vehicle speed reaches 25 km/h” (R1). US law: a “low-speed electric bicycle” has “fully operable pedals and an electric motor of less than 750 watts (1 h.p.)”, with a top speed on motor power alone “less than 20 mph” (R3).';
export const MOTOR_FACT = 'A published mid-drive motor data sheet: “Maximum possible drive torque | 85 Nm”, “Maximum power | 600 W”, “Rated continuous output | 250 W”, “Maximum support (%) | 340 %”, “Max. power at a cadence of 70 rpm | 600 W”, “Max. supported speed | 20 mph” (R2).';
export const PARTS_FACT = 'Published parts: cranks “Available in 175mm, 170mm, 165mm, 160mm and 155mm lengths” and chainrings of “30T, 32T, 34T” (F7); a 12-speed cassette with cogs “10,12,14,16,18,21,24,28,32,36,42,50” (F8); a 29 × 2.3 tire 2,326 mm around (F10).';
export const ENGAGE_FACT = 'A freehub’s engagement angle “is calculated by dividing 360º by the number of engagement points”: “36 POINTS OF ENGAGEMENT = 10º”, and a 54-tooth kit reduces it “to 6.7°” (F11).';
export const TORQUE_FACT = 'Crank-torque research: “Torque is determined by the effective force applied perpendicular to the crank arm”, and it is “produced in a nearly sinusoidal manner with minimal torque being produced at the top and bottom dead centre points of the crank cycle” (F6).';
export const GRADE_FACT = 'The Forest Service’s bicycle design parameters: target grades from “5% – 20%” (Trail Class 1) to “2% – 5%” (Class 5); short pitch maximums of “30%” (Class 1; “50% on downhill segments only”) and “25%” (Class 2; “35% on downhill segments only”) (F9).';
export const NIST_FACT = 'NIST’s 1975 braking study: pitch-over is when the rear wheel’s load reaches zero, and the limit is a/g < ℓ/H, with ℓ “the distance of the cg … aft of the front wheel axis” and H its height (F1). Its test bicycles pitched over at about 0.70 to 0.88 g (F2).';
export const BENCH_FACT = 'A peer-reviewed benchmark bicycle: wheelbase 1.02 m; rider and frame 85 kg with their center of mass 0.3 m ahead of the rear contact and 0.9 m up; rear wheel 2 kg, radius 0.3 m, I = 0.12 kg·m² about its axle; front wheel 3 kg, 0.35 m, 0.28 kg·m² (F3).';
export const STABILITY_FACT = 'Kooijman and colleagues built “a bicycle with extra counter-rotating wheels (canceling the wheel spin angular momentum)” that still “automatically recovers to upright travel”; “various design variables … contribute to stability in complex interacting ways” (F4). In the university’s news story: “neither gyro nor trail effects are needed for self-stability” (F5).';

// Sources (spec A11). Makers' pages are described, not named (B5, B7: no brand in the lab); their links are in the spec.
export const REFS = [
  ['F1, F2: L. Mordfin, NBSIR 75-786, National Bureau of Standards (now NIST), 1975, §3 and §10.5', 'https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf'],
  ['F3: Meijaard, Papadopoulos, Ruina and Schwab, Proc. R. Soc. A 463 (2007), Table 1 (the benchmark bicycle)', 'https://doi.org/10.1098/rspa.2007.1857'],
  ['F4: Kooijman, Meijaard, Papadopoulos, Ruina and Schwab, “A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects”, Science 332 (2011)', 'https://doi.org/10.1126/science.1201959'],
  ['F5: Cornell Chronicle, “Researchers explain why bicycles balance themselves”, 2011', 'https://news.cornell.edu/index%2Ephp/node/270218'],
  ['F6: Jobson et al., Journal of Sports Science & Medicine 8(3) (2009)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3763294/'],
  ['F9: USDA Forest Service, Trail Fundamentals, Design Parameters (Bicycle), pp. 53–54', 'https://www.fs.usda.gov/recreation/programs/trail-management/documents/trailfundamentals/03-TrailDesignParaHandout_Sec508_01-24-17_150dpi.pdf'],
  ['R1: Regulation (EU) No 168/2013, Article 2(2)(h)', 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0168'],
  ['R3: 15 U.S.C. § 2085(b), “Low-speed electric bicycles”', 'https://www.law.cornell.edu/uscode/text/15/2085'],
  ['OpenStax College Physics 2e, Ch. 9: Statics and Torque', 'https://openstax.org/books/college-physics-2e/pages/9-introduction-to-statics-and-torque'],
  ['OpenStax §9.2 The Second Condition for Equilibrium', 'https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium'],
  ['OpenStax §9.5 Simple Machines', 'https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines'],
  ['OpenStax Ch. 10: Rotational Motion and Angular Momentum', 'https://openstax.org/books/college-physics-2e/pages/10-introduction-to-rotational-motion-and-angular-momentum'],
  ['OpenStax §10.4 Rotational Kinetic Energy', 'https://openstax.org/books/college-physics-2e/pages/10-4-rotational-kinetic-energy-work-and-energy-revisited'],
  ['OpenStax §10.5 Angular Momentum and Its Conservation', 'https://openstax.org/books/college-physics-2e/pages/10-5-angular-momentum-and-its-conservation']
];
// Makers' published pages, described without a name (their links are in the spec, A11).
export const MAKER_REFS = ['F7: a crankset maker’s product page (crank lengths and chainrings)', 'F8: a cassette maker’s product page (12 cogs, 10–50 teeth)', 'F10: a tire maker’s size guide and a speed sensor’s wheel-size chart (2,326 mm)', 'F11: a wheel-parts maker’s page on engagement angles', 'R2: a mid-drive motor maker’s technical data (US page)'];
export const CAREERS = [
  ['Mechanical engineers', '“Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment.”', 'https://www.onetonline.org/link/summary/17-2141.00'],
  ['Bicycle repairers', '“Repair and service bicycles”, including “Install and adjust speed and gear mechanisms.”', 'https://www.onetonline.org/link/summary/49-3091.00']
];

// ---------------------------------------------------------------- the given values (A5)
export const C = 2.326;                                        // F10: a 29 × 2.3 tire's rolling circumference (m)
export const RW = C / (2 * Math.PI);                           // A2: the wheel's radius, 0.370 m
export const CASS = [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 42, 50];   // F8
export const RINGS = [30, 32, 34];                             // F7
export const CRANKS = [0.155, 0.160, 0.165, 0.170, 0.175];     // F7 (m)
export const CRANK = 0.170, RING = 32, PUSH = 400;             // the TR-1's crank and ring; the model push (A3)
export const TMAX = 85, PMAX = 600, PRATED = 250, SUPPORT = 3.4, PEAK_RPM = 70;   // R2
export const EU = 25 / 3.6, US = 20 * 0.44704, USW = 750;     // R1 (m/s), R3 (m/s, W)
export const MASS = 100, PR = 150, REXTRA = 25, WALK = 1.3, SHIFT = 5;   // B1, B3, the spec's model values
export const WB = 1.02, MB = 85, XB = 0.30, HB = 0.90;        // F3, A5: the benchmark's wheelbase, rider and frame
export const MM = 15, XM = 0.50, HM = 0.30;                    // B4: the motor and battery (model)
export const WHEELS = { rear: { m: 2, r: 0.30, I: 0.12 }, front: { m: 3, r: 0.35, I: 0.28 } };   // F3, A8
export const TUCK = { f: 1.0, open: 15, tucked: 10 };          // A9: a model rider in the air
export const V5 = 5.0;                                         // the wheel lesson's speed (A10)
export const ENGAGE = [36, 54];                                // F11
// The TR-1 with its motor and battery: (0.33 m, 0.81 m), 100 kg.
export const TR1 = centerOfMass([{ m: MB, x: XB, y: HB }, { m: MM, x: XM, y: HM }]);
// The worked examples' own numbers (spec A6; different from every question's).
export const WORKED = { L1: { rpm: 90, r: 0.370, v: 5.0 }, L2: { F: 300, L: 0.175, deg: 60 }, L3: { ring: 34, cog: 21, rpm: 80 }, L4: { m: 90, w: 1.10, b: 0.45, H: 1.00 }, L5: { m: 1.5, r: 0.35, v: 6.0 } };

const RAD = Math.PI / 180;
export const deg = r => r / RAD;
export const sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);
export const sig3 = x => Number(x.toPrecision(3));
export const sig4 = x => Number(x.toPrecision(4));

// ---------------------------------------------------------------- the motor rule (brief B2, B3, B5)
// The rider's torque at the crank: 150 W ÷ ω. The motor adds 3.4 × the rider's power, as torque at the crank,
// capped at 600 W and 85 N·m, and gives nothing above 25 km/h (a sharp cut-off, B5).
export const riderTorque = (rpm, p = PR) => torqueFromPower(p, rpmToRadPerS(rpm));
export const motorTorque = (rpm, p = PR) => Math.min(TMAX, torqueFromPower(Math.min(PMAX, SUPPORT * p), rpmToRadPerS(rpm)));
export const motorOn = v => v <= EU + 1e-12;
export const availTorque = (rpm, v) => riderTorque(rpm) + (motorOn(v) ? motorTorque(rpm) : 0);
// The crank torque a section needs: the tire must push gravity's pull down the slope plus 25 N (A5), through the gears.
export const neededTorque = (grade, ring, cog, m = MASS) => Math.max(0, (gradeForce(m, grade) + REXTRA) * RW * ring / cog);
// The smallest cassette cog that turns on a grade with a crank torque (spec A7 tl-cog, f-tl-cog).
export const minCog = (grade, crankT, ring = RING) => (gradeForce(MASS, grade) + REXTRA) * RW * ring / crankT;
export const cogThatTurns = (grade, crankT, ring = RING) => CASS.find(c => c >= minCog(grade, crankT, ring) - 1e-12);

// ---------------------------------------------------------------- the Test Loop (Lesson 3; Gear Ratio Lab's simulate(), ported)
// Each section: [name, length (m), grade (%), cadence (rpm)]. Fictional loops; model values; grades within F9.
export const LOOPS = {
  quarry: { id: 'quarry', name: 'Quarry Loop', blurb: 'Fire road up to an old quarry, a short 25% pitch, then a ridge and a flat finish.',
    sections: [['Fire-road start', 600, 0, 90], ['Fire-road climb', 1200, 8, 75], ['Quarry pitch', 120, 25, 60], ['Ridge singletrack', 900, 3, 85], ['Flat finish', 500, 0, 90]],
    rival: { name: 'Sol', ring: 32, cogs: [18, 21, 32, 18, 18] } },
  valley: { id: 'valley', name: 'Valley Run', blurb: 'A long flat bike path and gravel rollers: here the legal cut-off is the limit.',
    sections: [['Bike path', 1500, 0, 95], ['Gravel rollers', 1200, 2, 90], ['Short kicker', 150, 12, 70], ['Valley flats', 1000, 1, 92]],
    rival: { name: 'Juno', ring: 34, cogs: [21, 18, 28, 18] } },
  summit: { id: 'summit', name: 'Summit Pitch', blurb: 'Switchbacks up to a 30% pitch, the steepest a Class 1 trail allows on a climb (F9), then the descent home.',
    sections: [['Valley warm-up', 600, 1, 90], ['Switchback climb', 1500, 10, 70], ['Summit pitch', 80, 30, 55], ['Ridge', 800, 4, 80], ['Descent home', 1200, -8, 90]],
    rival: { name: 'Bram', ring: 30, cogs: [18, 32, 42, 24, 12] } }
};
export const LOOP_IDS = Object.keys(LOOPS);
// One section in one gear: the pedalled speed; whether the motor is on (≤ 25 km/h); the torque needed and available;
// whether the gear turns; the speed used (the walk if it doesn't turn); the time.
export function runSection([name, len, grade, cad], ring, cog) {
  const v = cadenceSpeed(ring, cog, C, cad), on = motorOn(v), avail = riderTorque(cad) + (on ? motorTorque(cad) : 0), need = neededTorque(grade, ring, cog);
  const turns = need <= avail + 1e-12, vv = turns ? v : WALK;
  return { name, len, grade, cad, ring, cog, ratio: gearRatio(ring, cog), dev: development(ring, cog, C), pedalV: v, v: vv, motorOn: on, avail, need, turns, time: len / vv };
}
export function shiftsOf(cogs) { let n = 0; for (let i = 1; i < cogs.length; i++) if (cogs[i] !== cogs[i - 1]) n++; return n; }
export function runLoop(L, ring, cogs) {
  const rows = L.sections.map((s, i) => runSection(s, ring, cogs[i])), shifts = shiftsOf(cogs), ride = rows.reduce((a, x) => a + x.time, 0);
  return { rows, shifts, ride, total: ride + shifts * SHIFT, walked: rows.some(x => !x.turns) };
}
// The fastest setup (a brute-force search over F7's rings and F8's cogs, shift penalties included).
export function bestLoop(L) {
  let best = null; const n = L.sections.length, idx = Array(n).fill(0);
  for (const ring of RINGS) {
    const go = k => { if (k === n) { const cogs = idx.map(i => CASS[i]), res = runLoop(L, ring, cogs); if (!best || res.total < best.total - 1e-9) best = { ring, cogs, ...res }; return; }
      for (let i = 0; i < CASS.length; i++) { idx[k] = i; go(k + 1); } };
    go(0);
  }
  return best;
}
// The race: where a rider is at time t (shifts are 5 s stops at the section boundary, as in Gear Ratio Lab).
export function timeline(L, ring, cogs) {
  const res = runLoop(L, ring, cogs), ev = []; let t = 0, d = 0;
  res.rows.forEach((r, i) => { if (i > 0 && cogs[i] !== cogs[i - 1]) { ev.push({ t0: t, t1: t + SHIFT, d0: d, d1: d }); t += SHIFT; } ev.push({ t0: t, t1: t + r.time, d0: d, d1: d + r.len }); t += r.time; d += r.len; });
  return { ev, total: t, length: d };
}
export function positionAt(tl, t) { for (const e of tl.ev) if (t <= e.t1) return e.d0 + (e.d1 - e.d0) * ((t - e.t0) / ((e.t1 - e.t0) || 1)); return tl.length; }
// A loop's profile: [distance, height] at each section boundary (height = length × grade, as Gear Ratio Lab drew it).
export function profile(L) { const pts = [[0, 0]]; let d = 0, h = 0; for (const [, len, grade] of L.sections) { d += len; h += len * Math.sin(gradeAngle(grade) * RAD); pts.push([d, h]); } return pts; }
// "Make one change": how many parts differ between two setups.
export function changeCount(a, b) { let n = a.ring !== b.ring ? 1 : 0; a.cogs.forEach((c, i) => { if (c !== b.cogs[i]) n++; }); return n; }
// Gear Ratio Lab's round score, kept (B3): lab cells 35, race 20/10, no walking 10, tune 15/8, the written answer 20.
export function scoreRound({ cellsRight, cells, gap, walked, predErr, mech }) {
  const lab = Math.round(35 * cellsRight / Math.max(1, cells)), race = gap < -1e-9 ? 20 : gap <= 0.5 ? 10 : 0, walk = walked ? 0 : 10;
  const tune = predErr === null || predErr === undefined ? 0 : predErr <= 0.05 ? 15 : predErr <= 0.10 ? 8 : 0, total = lab + race + walk + tune + (mech || 0);
  return { lab, race, walk, tune, mech: mech || 0, total, medal: total >= 90 ? 'gold' : total >= 75 ? 'silver' : total >= 60 ? 'bronze' : 'none' };
}
export const RANKS = [{ name: 'Test Rookie', at: 0 }, { name: 'Bench Tech', at: 150 }, { name: 'Drivetrain Tester', at: 400 }, { name: 'Lead Tester', at: 800 }, { name: 'Chief Test Engineer', at: 1400 }];
export function rankOf(points) { let i = 0; RANKS.forEach((r, k) => { if (points >= r.at) i = k; }); const next = RANKS[i + 1]; return { points, rank: RANKS[i], next, pct: next ? (points - RANKS[i].at) / (next.at - RANKS[i].at) : 1 }; }

// ---------------------------------------------------------------- the test's numbers (A5)
export const OMEGA_EU = EU / RW, OMEGA_US = US / RW;          // 18.76 and 24.15 rad/s
export const RPM_EU = radPerSToRpm(OMEGA_EU), RPM_US = radPerSToRpm(OMEGA_US);   // 179.1 and 230.6 rpm
export const W70 = rpmToRadPerS(PEAK_RPM);                     // 7.33 rad/s
export const TEST = {
  peakT: torqueFromPower(PMAX, W70), ratedT: torqueFromPower(PRATED, W70), capP: powerFromTorque(TMAX, W70),
  assist60: riderTorque(60) + motorTorque(60), assist50: riderTorque(50) + motorTorque(50),
  grade25: gradeForce(MASS, 25), grade30: gradeForce(MASS, 30), ma50: bikeMechanicalAdvantage(CRANK, RW, RING, 50), ma10: bikeMechanicalAdvantage(CRANK, RW, RING, 10),
  bench: { front: frontLoad(MB, XB, WB), rear: rearLoad(MB, XB, WB), lift: liftGrade(XB, HB), po: pitchOverLimit(WB - XB, HB), po35: pitchOverLimit(WB - XB, HB, 35), po50: pitchOverLimit(WB - XB, HB, 50) },
  tr1: { front: frontLoad(MASS, TR1.x, WB), lift: liftGrade(TR1.x, TR1.y), po: pitchOverLimit(WB - TR1.x, TR1.y), po35: pitchOverLimit(WB - TR1.x, TR1.y, 35), po50: pitchOverLimit(WB - TR1.x, TR1.y, 50) },
  wheels: { wRear: V5 / WHEELS.rear.r, keRear: rotationalKE(WHEELS.rear.I, V5 / WHEELS.rear.r), keFront: rotationalKE(WHEELS.front.I, V5 / WHEELS.front.r), linRear: 0.5 * WHEELS.rear.m * V5 * V5, linBike: 0.5 * MASS * V5 * V5 }
};
TEST.wheels.spin = TEST.wheels.keRear + TEST.wheels.keFront;
TEST.wheels.share = 100 * TEST.wheels.spin / TEST.wheels.linBike;

// ---------------------------------------------------------------- values a prompt shows, rounded as the student sees them (A7: keys come from the value shown)
export const SHOWN = {
  alphaW: sig3(OMEGA_EU / 6.0),                               // 3.13 rad/s²
  dev: sig4(development(32, 21, C)),                          // 3.544 m (the spec printed 3.545; see the implementation report)
  v: sig3(sig4(development(32, 21, C)) * 80 / 60),            // 4.73 m/s
  wheelT: sig4(wheelTorque(torque(CRANK, PUSH), RING, 50)),  // 106.3 N·m
  ma50: sig3(bikeMechanicalAdvantage(CRANK, RW, RING, 50)),   // 0.718
  W: Math.round(MB * G), front: Math.round(frontLoad(MB, XB, WB)),   // 833 N, 245 N
  x: sig3(TR1.x), H: sig3(TR1.y), l: sig3(WB - TR1.x),        // 0.33, 0.81, 0.69 m
  wheelRpm: sig4(RPM_EU),                                     // 179.1 rpm
  omegaEU: sig3(OMEGA_EU), rpmEU: Math.round(RPM_EU), vUS: sig3(US), wRear: sig3(TEST.wheels.wRear),   // 18.8 rad/s, 179 rpm, 8.94 m/s, 16.7 rad/s
  spin: sig3(TEST.wheels.spin), assist: Math.round(TEST.assist60), grade25: Math.round(TEST.grade25)   // 45.2 J, 105 N·m, 238 N
};

// ---------------------------------------------------------------- helpers
// "an 80 kg rider", "an 18 T cog", "an 85 N·m torque": the article a number takes when it's read aloud.
export const an = n => (/^8|^1[18](?![\d.])/.test(String(n).replace(/^[−-]/, '').trim()) ? 'an' : 'a');
export const R2 = x => Math.round(x * 100) / 100;
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
// A number as shown: exact to four decimals as it is, otherwise three significant figures; − for minus.
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
export const N3 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(3).replace('-', '−');
// Forces of 1000 N and more show to the whole newton; everything else uses the kit's rule.
export const Q = (x, unit) => group(unit === 'N' && Math.abs(x) >= 1000 ? `${Math.round(x)} N` : quantityText(x, unit));
export const kmh = v => v * 3.6, mph = v => v / 0.44704;
// A time as m:ss (Gear Ratio Lab's clock).
export const mmss = s => { const t = Math.max(0, Math.round(s)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
export const P_SR = range(2.0, 9.0, 0.5).flatMap(v => [0.30, 0.35, 0.37].map(r => [v, r]));                         // p-sr-wheel: 45
export const P_CT = range(200, 500, 50).flatMap(F => CRANKS.flatMap(L => [30, 60, 90, 120].map(th => [F, L, th])));  // p-ct-torque: 140
export const P_TL = RINGS.flatMap(ring => CASS.flatMap(cog => [60, 70, 80, 90].map(cad => [ring, cog, cad])));        // p-tl-speed: 144
export const P_TP = range(70, 100, 5).flatMap(m => [0.30, 0.35, 0.40, 0.45].flatMap(b => [1.05, 1.10, 1.15, 1.20].map(w => [m, b, w])));   // p-tp-front: 112
export const P_SM = [0.08, 0.10, 0.12, 0.14, 0.16].flatMap(I => range(10, 25, 2.5).map(w => [I, w]));                  // p-sm-ke: 35

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-sr-cad': [[80], [65], [95], [55]][i],
  'f-sr-omega': [[6.0, 0.370], [4.5, 0.350], [7.5, 0.370], [3.0, 0.340]][i],
  'f-sr-alpha': [[16, 5.0], [12, 3.0], [20, 8.0], [9.0, 6.0]][i],
  'f-ct-torque': [[350, 0.170], [450, 0.165], [320, 0.175], [380, 0.160]][i],
  'f-ct-crank': [[400, 0.170, 60], [350, 0.175, 50], [300, 0.165, 30], [450, 0.170, 120]][i],
  'f-ct-ma': [[400, 32, 42], [350, 30, 36], [300, 34, 50], [450, 32, 28]][i],
  'f-tl-dev': [[30, 14], [34, 18], [32, 12], [30, 24]][i],
  'f-tl-wheelt': [[90, 32, 42], [80, 30, 36], [100, 34, 50], [75, 32, 24]][i],
  'f-tl-cog': [[20, 105], [15, 90], [30, null], [10, 70]][i],     // null: the rider and motor at 50 rpm (113.6 N·m, capped motor)
  'f-tp-front': [[90, 0.35, 1.10], [80, 0.40, 1.15], [95, 0.38, 1.20], [70, 0.45, 1.05]][i],
  'f-tp-climb': [[0.35, 0.95], [0.40, 1.00], [0.28, 0.85], [0.45, 1.05]][i],
  'f-tp-po': [[0.70, 0.90, 30], [0.75, 1.00, 20], [0.65, 0.85, 40], [0.80, 0.95, 25]][i],
  'f-sm-i': [[1.8, 0.37], [1.6, 0.36], [2.2, 0.33], [1.2, 0.30]][i],
  'f-sm-ke': [[0.15, 6.0, 0.37], [0.10, 4.0, 0.33], [0.20, 7.0, 0.37], [0.12, 3.0, 0.30]][i],
  'f-sm-tuck': [[1.2, 14, 10], [0.8, 16, 12], [1.0, 20, 16], [1.5, 12, 9]][i]
}));
// f-tl-cog's crank torque: given, or the rider and motor at 50 rpm (round C).
export const cogTorque = t => (t === null ? riderTorque(50) + motorTorque(50) : t);
