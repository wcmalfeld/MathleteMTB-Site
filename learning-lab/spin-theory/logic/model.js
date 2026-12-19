// Spin Theory: the model (spec A5). Two places on one fictional mountain,
// Cinder Peak: the park's big-air kicker, where the crew films the test
// skier's spins, and the Park Chair's drive station (motor, gearbox,
// bullwheel), the Lift Room. Everything that turns is described by an angle,
// a rate (ω), a torque (τ), a moment of inertia (I) and an angular momentum
// (L). Every number here is computed with the kit's rotation rules
// (lesson-kit/rotation.js) from the handful of given values below; nothing is
// typed in as an answer. g = 9.8 m/s². Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { rpmToRadPerS, radPerSToRpm, angularAccel, torque, leverMA, powerFromTorque, frontLoad, rearLoad, rotationalKE, angularMomentum, tuckRate,
  degToRev, degToRad, spinRate, pitchOverLimitDeg, rodInertia, parallelAxis, pulleyTorque, pulleyPull, gearboxIn } from '../../lesson-kit/rotation.js';
import { quantityText } from '../../lesson-kit/quantity.js';

export { G, rpmToRadPerS, radPerSToRpm, angularAccel, torque, leverMA, powerFromTorque, frontLoad, rearLoad, rotationalKE, angularMomentum, tuckRate,
  degToRev, degToRad, spinRate, pitchOverLimitDeg, rodInertia, parallelAxis, pulleyTorque, pulleyPull, gearboxIn, quantityText };

// ---------------------------------------------------------------- the story (fictional; A1, A4)
export const CREW = {
  park: 'Cinder Peak Terrain Park', resort: 'Cinder Peak', lead: 'Marlo Senn', first: 'Marlo', lift: 'Sol Varga', sol: 'Sol',
  kicker: 'the big-air kicker', chair: 'the Park Chair', Chair: 'The Park Chair', room: 'the Lift Room', sheet: 'Unit 7 Report', skier: 'the crew’s test skier'
};
// The disclaimers (spec B6, word for word; the lab's curly apostrophes are matched as straight ones by check-site).
export const PARK_NOTE = 'This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.';
export const COACH_NOTE = 'This lesson is physics, not coaching. Spin rates and airtimes here are model outputs from published research, never targets. Freestyle tricks are learned with qualified coaches, on features built and inspected by trained park crews; never try a trick because of a calculation here.';
export const LIFT_NOTE = 'A fictional lift. Real lifts are designed, inspected and maintained by trained lift technicians to standards such as ANSI B77. These numbers are typical published values, not any real lift’s settings.';
export const SKI_NOTE = 'This is about how mass far from the axis slows a spin. It isn’t advice about choosing skis, bindings or settings.';
export const STUDY_NOTE = 'The snowboard numbers come from a study on a dry slope with airbag landings; the gymnast and diver ratios aren’t measured on skiers.';
export const FICTION_NOTE = 'Cinder Peak and its park are made up for this lesson. Spin times and rates come from published freestyle research; the skier’s body numbers, the Park Chair’s drive and its rope tensions are model values.';
export const STANCE_NOTE = 'The standing skier here is a model, not a stance. It isn’t advice on how to stand, lean, slow down or stop.';
export const MODEL_NOTE = 'The model treats a spinning skier as rigid while they hold a position, with no air drag and no outside torque in the air, and a lift drive as one motor, one gearbox and one bullwheel. Real spins and real lifts are more complicated.';
export const DISCLAIMERS = [PARK_NOTE, COACH_NOTE, LIFT_NOTE, SKI_NOTE, STUDY_NOTE, FICTION_NOTE, STANCE_NOTE, MODEL_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'Average spin over the whole airtime · rigid between moves · no air drag · one motor, one gearbox, one bullwheel · model skier, not a stance · g = 9.8 m/s²';
// What the model leaves out (A5), said beside the benches.
export const LEFT_OUT = 'Left out: twisting and somersaulting together, the skier changing shape gradually, air drag, the push off the kicker that starts the spin, the rope’s own weight and sag, friction in the bullwheel’s bearings, the gearbox’s stages, the lift’s chairs and riders as separate loads, the skier’s ankles and boots, and how snow and skis really share load along their length.';

// Real context (the brief's verified facts, F#; spec A4). No maker, resort, team or athlete is named.
export const SPIN_FACT = 'Spins are named in degrees. One study measured elite snowboarders’ backside 720°, 1080°, 1440° and 1800° tricks (F8); their mean flight times were 2.33, 2.47, 2.58 and 2.64 s, “measured from takeoff to landing” (F9). The study was “at an outdoor dry slope with airbag landings” (F8).';
export const AIR_FACT = 'On one slopestyle big-air jump with a 14 m kicker-to-knuckle distance, freeskiers’ air time was “just below 2 seconds” (F11).';
export const LIFT_FACT = 'Lift drives are real machines. One ropeway maker’s geared drive has a “4-stage planetary gearbox”, “max. drive torque 440 kNm” and drive bullwheels of “4.20 m to 5.30 m”, and “The planetary gearbox achieves an efficiency of 95%” (F13). Detachable chairlifts run at “up to 6 m/s” (F16); one resort’s four-seat chairlift runs at “5 m/s” (F17).';
export const DIRECT_FACT = 'Some lift drives have no gearbox: the motor’s “output shaft is connected directly to the sheave” (F14), and a second maker’s range of these drives runs “from 144 to 630 kNm” (F15).';
export const FLIP_FACT = 'Aerialists flip and twist: the sport’s jump chart gives every jump a code, with somersault positions (tuck, pike, lay) and twists in the names, like “Back Full-Double Full bFdF” (F1). In a study of 34 divers and gymnasts (F7), “While holding a posture the athlete is quasi-rigid, so H ≈ Iyyω”, and the median moment of inertia relative to a layout was 0.46 for a tuck, 0.49 for a pike and 0.34 for a tight tuck (F6). These are about the somersault axis, without skis.';
export const EQUIP_FACT = 'A simulation study of aerials found: “The main limiting factor was the increased whole body frontal moment of inertia due to the equipment” (F5).';
export const PUZZLE_FACT = 'A puzzle from the snowboard study: “Contrary to conventional expectations, the moment of inertia during the takeoff phase increased as trick difficulty rose” (F10).';
export const SOURCES_NOTE = 'Named studies and organizations are context only: Mathlete isn’t affiliated with them, and no maker, resort or athlete is named in this lab.';
// Careers (spec A4), named once on the completion screen and on the Unit 7 Report.
export const CAREERS = [
  ['Lift technician', '“Diagnose, troubleshoot, and repair mechanical, electrical, hydraulic, control, and structural lift system issues”, working “in accordance with ANSI B77” (a resort’s job listing).'],
  ['Mechanical engineer', '“Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment” (O*NET 17-2141.00).'],
  ['Coach', '“Keep and review paper, computerized, and video records of athlete, team, and opposing team performance” (O*NET 27-2022.00; a general profile).']
];
// Sources (spec A11).
export const REFS = [
  ['F1: FIS, Aerial Jump Code and Degree of Difficulty Chart (23.06.2023)', 'https://assets.fis-ski.com/f/252177/12a2c25de0/aerial-jump-code-and-degree-of-difficulty-chart_062023.pdf'],
  ['F2–F4: FIS, Aerials 101 (context only)', 'https://www.fis-ski.com/freestyle/news/moguls-aerials-2025-26/aerials-101-understanding-aerials-and-aerials-mixed-team'],
  ['F5: Yeadon (2013), J Biomech 46(5):1008–1013 (abstract)', 'https://pubmed.ncbi.nlm.nih.gov/23235111/'],
  ['F6, F7: Mikl (2014), ISBS conference proceedings', 'https://ojs.ub.uni-konstanz.de/cpa/article/view/6056'],
  ['F8–F10: Jiang et al. (2025), Applied Sciences 15(12):6618', 'https://www.mdpi.com/2076-3417/15/12/6618'],
  ['F11: Löfquist & Björklund (2020), Int J Exerc Sci 13(1)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909'],
  ['F13, F14: a ropeway maker’s drive page', 'https://www.leitner.com/en/products/ropeway-components/directdrive/'],
  ['F15: a second maker’s data sheet', 'https://www.poma.net/wp-content/uploads/2023/04/DIRECTDRIVE-EN.pdf'],
  ['F16: a lift maker’s detachable chairlifts page', 'https://bartholet.swiss/en/ropeway-systems/detachable-chairlifts/'],
  ['F17: a resort’s lift page', 'https://www.plose.org/en/lift/sessellift-rossalmpfannspitze/'],
  ['Careers: a resort’s lift technician listing', 'https://www.lutsen.com/employment/lift-technician-1'],
  ['Careers: O*NET 17-2141.00, Mechanical Engineers', 'https://www.onetonline.org/link/summary/17-2141.00'],
  ['Careers: O*NET 27-2022.00, Coaches and Scouts', 'https://www.onetonline.org/link/summary/27-2022.00'],
  ['OpenStax College Physics 2e, 9.2 The Second Condition for Equilibrium', 'https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium'],
  ['OpenStax College Physics 2e, 9.5 Simple Machines', 'https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines'],
  ['OpenStax College Physics 2e, 10.3 Dynamics of Rotational Motion: Rotational Inertia', 'https://openstax.org/books/college-physics-2e/pages/10-3-dynamics-of-rotational-motion-rotational-inertia'],
  ['OpenStax College Physics 2e, 10.4 Rotational Kinetic Energy: Work and Energy Revisited', 'https://openstax.org/books/college-physics-2e/pages/10-4-rotational-kinetic-energy-work-and-energy-revisited'],
  ['OpenStax College Physics 2e, 10.5 Angular Momentum and Its Conservation', 'https://openstax.org/books/college-physics-2e/pages/10-5-angular-momentum-and-its-conservation']
];

// ---------------------------------------------------------------- the given values (A5)
export const M = 75, H = 0.94;                       // the test skier with skis and boots; center of mass height (Soft Landings)
export const WEIGHT = M * G;                         // 735 N
export const BASE = 1.50, B = 0.70;                  // the two ski contacts 1.50 m apart; center of mass 0.70 m ahead of the tail contact (model)
export const ELL = BASE - B;                         // 0.80 m behind the front contact
export const AIR = 2.0;                              // classroom airtime (F11 “just below 2 seconds”; A3)
export const SPIN_DEG = 1080;                        // Marlo's clip
export const D_BW = 5.0, RBW = D_BW / 2, V = 5.0;    // the Park Chair: bullwheel 5.0 m across, rope 5.0 m/s
export const RATIO = 75, EFF = 0.95;                 // model 75 : 1 at 95% (F13)
export const LOAD = 300e3;                           // model demand, W (A6)
export const T_TIGHT = 180e3, T_SLACK = 120e3;       // model rope tensions, N
export const QUIET = { tight: 165, slack: 125 };     // a quieter hour, kN (model)
export const RAMP = 10, RAMP_SOFT = 0.125;           // model start-up time (s); a gentler start-up's α (rad/s²)
export const POLE_R = 1.20, POLE_F = 150;            // the pole: hand 1.20 m from the tip; a 150 N push (model)
export const BAR_E = 1.20, BAR_L = 0.15;             // Sol's pry bar: effort and load arms (model)
export const BODY_WIDE = 2.8, BODY_IN = 1.2;         // the body about the vertical axis, arms wide / in (model)
export const SKI = { m: 2.0, L: 1.70, d: 0.15 };     // one model ski: a uniform rod, its middle 0.15 m from the spin axis
export const F_LAYOUT = 12, TUCK = 0.46, FLIP_RATE = 0.75;   // the aerialist's flip: 12 kg·m² laid out with skis (model), F6's tuck ratio, 0.75 rev/s
export const SPIN0 = 1.0;                            // the 360 leaves the kicker at 1.0 rev/s, arms wide (model)
export const RATIOS = [50, 60, 75, 90];              // the Drive Sheet's gearboxes (model)

const TAU = 2 * Math.PI;
// The spin (vertical axis)
export const SPIN_REV = degToRev(SPIN_DEG), SPIN_RAD = degToRad(SPIN_DEG);
export const RATE_REV = SPIN_REV / AIR, RATE_RAD = spinRate(SPIN_DEG, AIR), RATE_RPM = RATE_REV * 60, RATE_DEG = SPIN_DEG / AIR;
export const SKI_MID = rodInertia(SKI.m, SKI.L), SKI_AXIS = parallelAxis(SKI_MID, SKI.m, SKI.d), SKIS = 2 * SKI_AXIS;
export const I_WIDE = BODY_WIDE + SKIS, I_IN = BODY_IN + SKIS;
export const L_SPIN = angularMomentum(I_WIDE, TAU * SPIN0);
export const F_IN = tuckRate(SPIN0, I_WIDE, I_IN), F_NOSKI = tuckRate(SPIN0, I_WIDE, BODY_IN);
export const KE_WIDE = rotationalKE(I_WIDE, TAU * SPIN0), KE_IN = rotationalKE(I_IN, TAU * F_IN);
// The flip (side-to-side axis)
export const I_TUCK = F_LAYOUT * TUCK, FLIP_TUCK = tuckRate(FLIP_RATE, F_LAYOUT, I_TUCK);
export const FLIP_KE0 = rotationalKE(F_LAYOUT, TAU * FLIP_RATE), FLIP_KE1 = rotationalKE(I_TUCK, TAU * FLIP_TUCK);
// The Park Chair
export const OMEGA_BW = V / RBW, RPM_BW = radPerSToRpm(OMEGA_BW), ROPE_TURN = Math.PI * D_BW;
export const ALPHA = angularAccel(OMEGA_BW, RAMP), ROPE_A = ALPHA * RBW;
export const PULL = pulleyPull(LOAD, V), TAU_BW = PULL * RBW;
export const MOTOR_RPM = RPM_BW * RATIO, MOTOR_W = OMEGA_BW * RATIO, MOTOR_T = gearboxIn(TAU_BW, RATIO, EFF), MOTOR_P = powerFromTorque(MOTOR_T, MOTOR_W);
export const FRAME = T_TIGHT + T_SLACK;
// The standing skier
export const FRONT = frontLoad(M, B, BASE), TAIL = rearLoad(M, B, BASE);
export const PO_FLAT = ELL / H, PO_20 = pitchOverLimitDeg(ELL, H, 20), PO_30 = pitchOverLimitDeg(ELL, H, 30);
// The pry bar
export const MA_BAR = leverMA(BAR_E, BAR_L);

// The least gearbox (of RATIOS) whose motor torque, at most tm N·m through 95%, reaches tauK kN·m (A7 f-ld-choice).
export const minRatio = (tauK, tm, ratios = RATIOS) => ratios.find(n => tm * n * EFF >= tauK * 1000);

// ---------------------------------------------------------------- the Drive Sheet (Lesson 3, graded)
// One row per drive: the motor's rpm and torque for a rope speed v (m/s) and a demand P (W), on the Park Chair's 2.5 m bullwheel.
export const DRIVES = [...RATIOS, 1];                // 1 = gearless (no gearbox, no loss)
export const driveRow = (v, P, n) => ({ n, rpm: radPerSToRpm(v / RBW) * n, torque: gearboxIn(pulleyPull(P, v) * RBW, n, n === 1 ? 1 : EFF), bwRpm: radPerSToRpm(v / RBW), bwTorque: pulleyPull(P, v) * RBW });
export const driveSheet = (v, P) => DRIVES.map(n => driveRow(v, P, n));
export const DRIVE_FIRST = { v: 4.5, P: 250e3 };     // a quieter morning (model), not the guided items' numbers
// "New sheet": 4.0–6.0 m/s (0.5) × 200–400 kW (50), never the guided 5.0 m/s and 300 kW.
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
export const DRIVE_SPACE = [];
for (const v of range(4.0, 6.0, 0.5)) for (const P of range(200e3, 400e3, 50e3)) if (!(v === V && P === LOAD)) DRIVE_SPACE.push({ v, P });
export const driveName = n => (n === 1 ? 'Gearless' : `${n} : 1`);

// ---------------------------------------------------------------- drawing geometry (pure, so the tests can check it)
// The test skier from the side, facing an angle φ (0 = facing the camera's right, along the skis), in figure units with y up and the
// feet at y = 0: the body is upright for every φ (a 360 turns about the vertical axis); the skis foreshorten to cos φ and the nose
// mark moves across with sin φ. The test checks the head stays above the feet in every frame of every spin preset (B3).
export const FIG = { height: 1.75, ski: SKI.L, head: 0.12 };
export function sideView(phiDeg) {
  const c = Math.cos(degToRad(phiDeg)), s = Math.sin(degToRad(phiDeg)), half = FIG.ski / 2;
  return { feet: { x: 0, y: 0 }, hips: { x: 0, y: 0.95 }, shoulders: { x: 0, y: 1.45 }, head: { x: 0, y: FIG.height - FIG.head },
    skiA: { x: -half * c, y: 0 }, skiB: { x: half * c, y: 0 }, nose: { x: 0.09 * s, y: FIG.height - FIG.head }, facingCamera: Math.cos(degToRad(phiDeg - 90)) > 0 };
}
// From above: the body's shoulder line and the skis turn about a fixed dot (the vertical axis).
export function planView(phiDeg, armsIn = false, skis = true) {
  const c = Math.cos(degToRad(phiDeg)), s = Math.sin(degToRad(phiDeg)), arm = armsIn ? 0.25 : 0.8, half = FIG.ski / 2;
  const at = (along, across) => ({ x: along * c - across * s, y: along * s + across * c });
  return { axis: { x: 0, y: 0 }, armA: at(0, arm), armB: at(0, -arm), nose: at(0.18, 0),
    skis: skis ? [[at(-half, SKI.d), at(half, SKI.d)], [at(-half, -SKI.d), at(half, -SKI.d)]] : [] };
}
// Strobe frames every 0.1 s: the skier's facing at each frame of a spin of deg degrees in t s (average rate, A3).
export const strobe = (deg, t, dt = 0.1) => { const n = Math.round(t / dt), out = []; for (let k = 0; k <= n; k++) out.push(deg * k / n); return out; };
export const SPIN_PRESETS = [{ deg: 1080, t: 2.0, label: 'The 1080 in 2.0 s' }, { deg: 720, t: 1.6, label: 'A 720 in 1.6 s' }, { deg: 360, t: 1.0, label: 'A 360 in 1.0 s' }, { deg: 1800, t: 2.8, label: 'An 1800 in 2.8 s' }];

// ---------------------------------------------------------------- helpers
// A number as shown in prompts: exact to four decimals as it is, otherwise three significant figures
// (1430, not toPrecision's 1.43e+3, from 1000 up); − for minus.
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return (e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−'); };
// A whole number with a thousands comma, as the spec's prompts write them (1,432 rpm).
export const C = x => Math.round(x).toLocaleString('en-US');
export const Q = (x, unit) => quantityText(x, unit);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules)
export const P_SC = [];      // [deg, t]
for (const d of range(360, 1440, 180)) for (const t of range(1.2, 2.6, 0.2)) P_SC.push([d, t]);
export const P_PP = [];      // [F, r, θ]
for (const F of range(100, 250, 50)) for (const r of range(1.0, 1.3, 0.1)) for (const th of [30, 60, 90, 120]) P_PP.push([F, r, th]);
export const P_LD = [];      // [ratio, v]
for (const n of RATIOS) for (const v of range(4.0, 6.0, 0.5)) P_LD.push([n, v]);
export const P_BL = [];      // [m, b, base], never b = base ÷ 2
for (const m of range(60, 90, 10)) for (const b of range(0.6, 0.8, 0.05)) for (const L of range(1.4, 1.6, 0.1)) if (Math.abs(2 * b - L) > 1e-9) P_BL.push([m, b, L]);
export const P_IN = [];      // [I0, I1, f]
for (const I0 of range(3.0, 4.0, 0.25)) for (const I1 of range(1.8, 2.6, 0.2)) for (const f of range(0.8, 1.2, 0.2)) P_IN.push([I0, I1, f]);

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = [
  { id: 'A', 'f-sc-rate': [720, 1.8], 'f-sc-omega': [4.4, 5.5], 'f-sc-alpha': [2.4, 8.0], 'f-pp-torque': [160, 1.10], 'f-pp-angle': [150, 1.20, 40], 'f-pp-ma': [1.0, 0.20, 150], 'f-ld-rpm': [5.5, 60], 'f-ld-torque': [250, 5.0, 2.5], 'f-ld-choice': [150, 3000], 'f-bl-front': [70, 0.65, 1.50], 'f-bl-drive': [170, 115, 2.5], 'f-bl-po': [0.75, 0.95, 15], 'f-in-par': [1.8, 1.60, 0.15], 'f-in-ke': [3.0, 1.2], 'f-in-pull': [1.0, 3.6, 2.4] },
  { id: 'B', 'f-sc-rate': [1440, 2.4], 'f-sc-omega': [5.0, 6.0], 'f-sc-alpha': [2.5, 10], 'f-pp-torque': [140, 1.25], 'f-pp-angle': [120, 1.10, 60], 'f-pp-ma': [1.2, 0.30, 200], 'f-ld-rpm': [4.0, 60], 'f-ld-torque': [360, 4.5, 2.2], 'f-ld-choice': [120, 2000], 'f-bl-front': [85, 0.70, 1.60], 'f-bl-drive': [150, 90, 2.2], 'f-bl-po': [0.85, 1.00, 10], 'f-in-par': [2.4, 1.75, 0.12], 'f-in-ke': [2.5, 1.5], 'f-in-pull': [0.9, 4.0, 2.5] },
  { id: 'C', 'f-sc-rate': [900, 1.8], 'f-sc-omega': [4.8, 5.4], 'f-sc-alpha': [1.8, 12], 'f-pp-torque': [180, 1.15], 'f-pp-angle': [160, 1.25, 25], 'f-pp-ma': [0.90, 0.15, 120], 'f-ld-rpm': [5.5, 50], 'f-ld-torque': [200, 4.0, 2.4], 'f-ld-choice': [180, 2200], 'f-bl-front': [65, 0.60, 1.40], 'f-bl-drive': [200, 140, 2.4], 'f-bl-po': [0.70, 0.90, 25], 'f-in-par': [2.0, 1.85, 0.18], 'f-in-ke': [4.0, 0.8], 'f-in-pull': [1.2, 3.2, 2.0] },
  { id: 'D', 'f-sc-rate': [1800, 2.6], 'f-sc-omega': [5.2, 4.5], 'f-sc-alpha': [2.25, 5.0], 'f-pp-torque': [125, 1.20], 'f-pp-angle': [140, 1.00, 50], 'f-pp-ma': [1.5, 0.25, 180], 'f-ld-rpm': [3.5, 90], 'f-ld-torque': [420, 6.0, 2.5], 'f-ld-choice': [110, 2400], 'f-bl-front': [90, 0.65, 1.55], 'f-bl-drive': [140, 105, 2.5], 'f-bl-po': [0.80, 1.00, 20], 'f-in-par': [1.6, 1.70, 0.20], 'f-in-ke': [2.0, 2.0], 'f-in-pull': [0.8, 3.5, 2.0] }
];
