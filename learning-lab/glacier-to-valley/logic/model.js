// Glacier to Valley: the model (spec A5). Ardoise Racing (fictional) enters a
// real glacier-to-valley race, named only as context: a mass start at
// 3,330 m on a glacier and a finish at Allemond, 700 m (F1, F2). The student
// is the team mechanic; Sacha Vidal (fictional; they/them), the team
// manager, asks the questions; Inès (fictional) rides. The air is NASA's
// metric troposphere model (F3); gauge and absolute pressure follow OpenStax
// (F4); conversions are NIST's (F5); densities NIST's and the USGS's (F6,
// F7). The brake's piston sizes are one maker's published sizes, used as
// numbers (F8, no brand named); rotor sizes F9; the 29er F13; pitch-over
// F14. Model values (spec A5, brief A1–A14): 100 kg and 980 N split 40/60,
// the tire set to 1.80 bar in the valley, a 4 : 1 lever and a 100 N finger,
// μ = 0.4 on two pads at 90 mm, the damper's 16 mm piston and four 1.5 mm
// ports, the model oil, the pit tank, the parts-box bolts. g = 9.8 m/s² (the
// kit's kinematics.js). Every number below is computed from these with the
// kit's fluids.js; nothing is typed in as an answer. Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { quantityText } from '../../lesson-kit/quantity.js';
import { BAR_KPA, PSI_KPA, ATM_KPA, circleArea, pressure, density, contactPatch, toAbsolute, toGauge, gaugeAfterMove, nasaTemperature, nasaPressure,
  pressureAtDepth, buoyantForce, volumeFromWeighing, densityFromWeighing, hydraulicForce, pistonTravel, brakeChain, continuitySpeed, flowRate } from '../../lesson-kit/fluids.js';

export { G, BAR_KPA, PSI_KPA, ATM_KPA, circleArea, pressure, density, contactPatch, toAbsolute, toGauge, gaugeAfterMove, nasaTemperature, nasaPressure,
  pressureAtDepth, buoyantForce, volumeFromWeighing, densityFromWeighing, hydraulicForce, pistonTravel, brakeChain, continuitySpeed, flowRate };

// ---------------------------------------------------------------- the story (fictional; A4)
export const STORY = { team: 'Ardoise Racing', manager: 'Sacha Vidal', first: 'Sacha', rider: 'Inès', report: 'Pressure Sheet' };
// The disclaimers (spec B6, word for word, straight apostrophes).
export const SETUP_NOTE = "Tire pressures, lever forces and damper sizes here are numbers for physics. They aren't recommended settings for any bike.";
export const BRAKE_NOTE = "This lab works out what physics says about braking. It isn't advice on how to brake or ride. Never test how hard a bike can stop.";
export const SERVICE_NOTE = "Never open, bleed or adjust a real brake or damper from this lab; brake and suspension service belongs to a trained mechanic following the maker's instructions.";
export const RACE_NOTE = 'The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race.';
export const MODEL_NOTE = "The tire's contact patch here is a simplified estimate; real patches depend on the tire too. The air pressures are NASA's average-day model.";
export const SIZES_NOTE = "The brake's piston sizes come from one maker's published brake and are used as numbers; the oil, the bolts and the damper are model values.";
export const DISCLAIMERS = [SETUP_NOTE, BRAKE_NOTE, SERVICE_NOTE, RACE_NOTE, MODEL_NOTE, SIZES_NOTE];
// Stated beside the benches (spec B3).
export const MODEL_LINES = {
  patch: 'Model rider and bike 100 kg (980 N), 40% front, 60% rear · patch ≈ load ÷ gauge pressure (a first estimate) · g = 9.8 m/s²',
  brake: 'Sizes from one maker’s published brake (9 mm master piston, 18 mm caliper pistons, two a side) · lever 4 : 1 and finger 100 N are model values · μ = 0.4 (model) · no losses',
  lift: 'NASA’s average-day atmosphere model · the tire sealed, its volume and temperature held fixed · air near the valley 1.15 kg/m³ for ρgh',
  parts: 'Water 1.00 g/cm³ · the bolts are model parts, treated as pure metals · g = 9.8 m/s²',
  damper: 'A model damper: 16 mm piston, four 1.5 mm ports · oil that doesn’t squash · the force bar is illustrative'
};
// What the model leaves out (spec A5), said beside the benches.
export const LEAVES_OUT = 'Left out: the tire’s casing and tread, the summit’s cold (Unit 9), the day’s weather, oil compressing, hoses swelling, seal drag, pad wear, brake heat, the damper’s shims and valves, and how fast a real damper’s force grows with speed.';

// Real context (the brief's verified facts, F#; spec A4). The race is context; agencies and researchers are sources; no maker is named.
export const RACE_FACT = 'The race: “Since 1995, thousands of riders have taken to the Pic Blanc every year, in all weathers! With a Mass Start at 3330 metres above sea level on the Sarenne glacier, and a finish at Allemond 2600 metres below, this DH Marathon is the longest and craziest race in the world.” (F1). “The Pic Blanc cable car runs to the starting point at the mountain station at 3,330 metres and ends in Allemond at an altitude of 700 metres”; the snow section “measures between three and four kilometres” (F2).';
export const GAUGE_FACT = 'OpenStax: “Gauge pressure is the pressure relative to atmospheric pressure.” “Absolute pressure is the sum of gauge pressure and atmospheric pressure.” “If your tire gauge reads 34 psi (pounds per square inch), then the absolute pressure is 34 psi plus 14.7 psi … or 48.7 psi” (F4).';
export const UNITS_FACT = 'NIST: 1 bar = 100 kPa and 1 atm = 101.325 kPa exactly; 1 psi = 6.894 757 kPa; 1 g/cm³ = 1000 kg/m³ (F5).';
export const DENSITY_FACT = 'NIST’s table of densities (g/cm³): aluminium 2.699, titanium 4.540, iron 7.874 (F6). The USGS: “The density of water is roughly 1 gram per milliliter” (F7).';
export const PATCH_FACT = 'A study of bicycle tires found “significant impacts of tire type, width, inflation pressure and vertical load on the contact patch shape” (F12).';
export const BRAKE_FACT = 'One maker’s mountain-bike brake: “a 65 mm lever and a 9 mm floating piston, a configuration developed to efficiently convert lever force into hydraulic pressure”; “The four 18 mm pistons provide high braking force”; rotors “available in 200 mm and 220 mm diameters” (F8). Published rotor sizes run from 140 to 220 mm (F9).';
export const PITCH_FACT = 'NIST’s 1975 braking study: its test bicycles pitched over at about 0.70 g (F14).';
export const AIR_FACT = 'NASA’s Earth Atmosphere Model (metric), troposphere: “T = 15.04 - .00649 * h” and “p = 101.29 * [(T + 273.1)/288.08]^5.256”, with T in °C, p in kPa and h in metres, up to 11,000 m. “The model was developed from atmospheric measurements that were averaged and curve fit” (F3).';
export const DAMPER_FACT = 'A suspension maker: in a fork damper, “the size of the orifice directly affects how much oil can get through at a given pressure”; “As you increase Velocity, you also increase Force” (F10). Another: “High speed and low speed refers to how fast the shaft of the damper inside your fork or shock is moving”; low-speed damping is “usually controlled by using an orifice valve”, and high speed “controls oil flow through shims that block ports on the piston” (F11).';

// Sources (spec A11). Makers' pages are described, not named (B7 #11); their links are in the spec.
export const REFS = [
  ['F1: Megavalanche, Alpe d’Huez tourist office (the race, as context)', 'https://www.alpedhuez.com/?p=51626'],
  ['F2: BIKE magazine, Legendary MTB Tours, Part 12: the Mégavalanche route from Alpe d’Huez', 'https://www.bike-magazin.de/en/tours/france/legendary-mtb-tours-part-12-the-megavalanche-route-from-alpe-d-huez/'],
  ['F3: NASA Glenn Research Center, Earth Atmosphere Model, Metric Units', 'https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html'],
  ['F4: OpenStax College Physics 2e, §11.6 Gauge Pressure, Absolute Pressure, and Pressure Measurement', 'https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement'],
  ['F5: NIST Guide to the SI (SP 811), Appendix B.8, conversion factors', 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8'],
  ['F6: NIST, X-Ray Mass Attenuation Coefficients, Table 1 (densities)', 'https://physics.nist.gov/PhysRefData/XrayMassCoef/tab1.html'],
  ['F7: USGS Water Science School, Water Density', 'https://www.usgs.gov/special-topics/water-science-school/science/water-density'],
  ['F12: K.H. Dijkman, Impact of bicycle tire parameter on the total rolling losses, MSc thesis, TU Delft, 2024 (abstract)', 'https://repository.tudelft.nl/record/uuid:7d45c36f-5df4-46bf-a526-b3f28a4a9fab'],
  ['F14: L. Mordfin, NBSIR 75-786, National Bureau of Standards (now NIST), 1975, §10.5', 'https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf'],
  ['OpenStax College Physics 2e, Ch. 11: Fluid Statics', 'https://openstax.org/books/college-physics-2e/pages/11-introduction-to-fluid-statics'],
  ['OpenStax §11.4 Variation of Pressure with Depth in a Fluid', 'https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid'],
  ['OpenStax §11.5 Pascal’s Principle', 'https://openstax.org/books/college-physics-2e/pages/11-5-pascals-principle'],
  ['OpenStax §11.7 Archimedes’ Principle', 'https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle'],
  ['OpenStax Ch. 12: Fluid Dynamics (§12.1 flow rate and continuity, §12.2 Bernoulli)', 'https://openstax.org/books/college-physics-2e/pages/12-introduction-to-fluid-dynamics-and-its-biological-and-medical-applications']
];
export const MAKER_REFS = ['F8: a brake maker’s FAQ (master and caliper piston sizes, rotors)', 'F9: a component maker’s caliper-mounting specifications (rotor sizes)', 'F10, F11: two suspension makers’ damper explainers', 'F13: a tire maker’s size guide and a speed sensor’s wheel-size chart (2,326 mm)'];
export const CAREERS = [
  ['Bicycle repairers', '“Repair and service bicycles”, including “Install and adjust brakes and brake pads.”', 'https://www.onetonline.org/link/summary/49-3091.00'],
  ['Mechanical engineers', '“Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment.”', 'https://www.onetonline.org/link/summary/17-2141.00']
];

// ---------------------------------------------------------------- the given values (A5)
export const MASS = 100, WT = MASS * G, FRONT = 0.4, REAR = 0.6;   // A3 (model): 980 N, 392 / 588 N
export const SET_BAR = 1.80, SET = SET_BAR * BAR_KPA;              // A4 (model): 180 kPa gauge, set in the valley
export const H_VAL = 700, H_TOP = 3330, H_MID = 1860;              // F2, A6; the mid-station is a worked example
export const RHO_AIR = 1.15, RHO_WATER = 1000, RHO_W = 1.00;      // A8 (kg/m³), F7/A9 (kg/m³, g/cm³)
export const RHO = { Al: 2.699, Ti: 4.540, Fe: 7.874 };            // F6 (g/cm³)
export const C29 = 2.326, RW = C29 / (2 * Math.PI);                 // F13, A14: tire radius 0.370 m
export const D_MASTER = 9, D_CALIPER = 18, CALIPERS = 4, PER_SIDE = 2;   // F8 (mm)
export const LEVER = 4, FINGER = 100, MU = 0.4, PADS = 2, R_PAD = 0.090, R_PAD_220 = 0.100;   // A10, A11; the 220 mm rotor's pads (spec model value)
export const ROTORS = [200, 220];                                    // F8
export const D_PISTON = 16, PORTS = 4, D_PORT = 1.5, V_SLOW = 0.20, V_FAST = 2.0;   // A13 (model)
export const OIL = { m: 17.0, V: 20.0 };                             // the model oil (spec A10): 0.850 g/mL
export const SPACER = { m: 54.0, V: 20.0 };                          // the aluminium spacer
export const BOLTS = { ti: { name: 'bolt A', air: 90.80, water: 70.80 }, fe: { name: 'bolt B', air: 157.5, water: 137.5 } };   // the parts box (model)
export const TANK = 0.30;                                            // the pit water tank (m, model)
export const STROKE = 8.0;                                           // master piston stroke for the travel items (mm)

// ---------------------------------------------------------------- the model's numbers (A5, A10)
export const AIR = { valley: nasaPressure(H_VAL), top: nasaPressure(H_TOP), mid: nasaPressure(H_MID), tValley: nasaTemperature(H_VAL), tTop: nasaTemperature(H_TOP), tMid: nasaTemperature(H_MID) };
export const BRAKE = brakeChain({ finger: FINGER, lever: LEVER, dMaster: D_MASTER, dCaliper: D_CALIPER, perSide: PER_SIDE, mu: MU, pads: PADS, rPad: R_PAD, rTire: RW, mass: MASS });
export const TIRE = { abs: toAbsolute(SET, AIR.valley), top: gaugeAfterMove(SET, AIR.valley, AIR.top), rearPatch: contactPatch(WT * REAR, SET), frontPatch: contactPatch(WT * FRONT, SET) };
export const DAMPER = { aPiston: circleArea(D_PISTON), aPorts: PORTS * circleArea(D_PORT) };
DAMPER.ratio = DAMPER.aPiston / DAMPER.aPorts;
// Values a prompt shows rounded (spec A7): the keys after them are computed from these.
export const SHOWN = {
  aMaster: 63.6, torque: 230.4, tire: 622, pValley: 93.28, abs: 273.3, pTop: 67.31, tank: 2.94, ratio: 28.4
};

// ---------------------------------------------------------------- the worked examples (A6): never a question's numbers
export const WORKED = {
  L1: { F: 770, P: 220, bar: 2.2, m: 22.4, V: 8.0 },
  L2: { finger: 80, lever: 5, dm: 10, dc: 25 },
  L3: { h: H_MID, set: 200, clip: { air: 14.0, water: 4.0 } },
  L4: { d: 20, n: 2, dp: 2.0, v: 1.0 }
};

// ---------------------------------------------------------------- helpers
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
// A number as shown: exact to four decimals as it is, otherwise three significant figures; − for minus.
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
export const N3 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(3).replace('-', '−');
// Forces of 1000 N and more show to the whole newton; everything else uses the kit's rule.
export const Q = (x, unit) => group((unit === 'N' || unit === 'kPa') && Math.abs(x) >= 1000 ? `${Math.round(x)} ${unit}` : quantityText(x, unit));
export const sig3 = x => Number(x.toPrecision(3));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1e6) / 1e6); return r; };
export const P_SG = range(400, 700, 50).flatMap(F => range(140, 240, 20).map(P => [F, P]));                                 // p-sg-patch: 42
export const P_SQ = range(60, 140, 20).flatMap(f => [3, 4, 5].flatMap(L => [8, 9, 10].map(d => [f, L, d])));                // p-sq-clamp: 45
export const P_LF = range(1.4, 2.4, 0.2).flatMap(s => [500, 700, 900].flatMap(h1 => [2000, 2500, 3330].map(h2 => [s, h1, h2])));   // p-lf-gauge: 54
export const P_FK = [14, 16, 18].flatMap(d => [3, 4, 5].flatMap(n => range(0.5, 3.0, 0.5).map(v => [d, n, v])));            // p-fk-flow: 54

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-sg-units': [{ bar: 2.00 }, { bar: 1.60 }, { bar: 2.40 }, { bar: 1.20 }][i],
  'f-sg-patch': [{ F: 600, P: 200 }, { F: 450, P: 160 }, { F: 700, P: 220 }, { F: 520, P: 140 }][i],
  'f-sg-density': [{ m: 44.5, V: 5.00 }, { m: 22.7, V: 5.00 }, { m: 39.4, V: 5.00 }, { m: 27.6, V: 30.0 }][i],
  'f-sq-force': [{ F: 300, dm: 10, dc: 20 }, { F: 450, dm: 9, dc: 18 }, { F: 350, dm: 8, dc: 16 }, { F: 200, dm: 10, dc: 25 }][i],
  'f-sq-travel': [{ s: 9.0, dm: 10, n: 4, dc: 15 }, { s: 6.0, dm: 9, n: 4, dc: 18 }, { s: 12, dm: 10, n: 2, dc: 20 }, { s: 10, dm: 8, n: 4, dc: 16 }][i],
  'f-sq-chain': [{ C: 3000, r: 80 }, { C: 2500, r: 90 }, { C: 3500, r: 100 }, { C: 2000, r: 70 }][i],
  'f-lf-gauge': [{ g: 200, p1: 95.0, p2: 70.0 }, { g: 150, p1: 90.0, p2: 75.0 }, { g: 250, p1: 100.0, p2: 80.0 }, { g: 200, p1: 70.0, p2: 93.0 }][i],
  'f-lf-depth': [{ h: 1.50, p0: 93.0 }, { h: 0.80, p0: 101.3 }, { h: 2.50, p0: 80.0 }, { h: 4.00, p0: 67.3 }][i],
  'f-lf-buoy': [{ m: 52.8, m2: 32.8 }, { m: 89.6, m2: 79.6 }, { m: 27.0, m2: 17.0 }, { m: 63.0, m2: 53.0 }][i],
  'f-fk-cont': [{ A1: 5.0, v1: 1.2, A2: 2.0 }, { A1: 3.0, v1: 0.80, A2: 0.50 }, { A1: 8.0, v1: 0.50, A2: 1.0 }, { A1: 6.0, v1: 2.0, A2: 1.5 }][i],
  'f-fk-port': [{ d: 14, v: 1.0, n: 3, dp: 1.2 }, { d: 16, v: 0.50, n: 4, dp: 1.5 }, { d: 18, v: 1.5, n: 5, dp: 1.6 }, { d: 12, v: 2.0, n: 2, dp: 1.0 }][i],
  'f-fk-bern': ['port', 'hose', 'back', 'thumb'][i]
}));
