// Hot Rotor: the model (spec A5). The sequel to Glacier to Valley: Ardoise
// Racing (fictional) at a real glacier-to-valley race, named only as context:
// a start at 3,330 m on a glacier and a finish at Allemond, 700 m (F17). The
// student is the team mechanic; Sacha Vidal (fictional; they/them), the team
// manager, asks the questions; Inès (fictional; she/her) rides. The real
// anchor is one published study of a bicycle disc brake's temperature (F1–F4),
// which stopped its tests at about 550 K "to prevent boiling of the brake
// fluid". The physics is OpenStax's (F5, F6, F8, F10–F16), through the kit's
// thermal.js; the air is NASA's model through the kit's fluids.js (F17). One
// maker's two-part rotor (F7) sets the masses; FMVSS 116 (F9) is context only.
// Model values (spec A4, A5): 100 kg; front 60%; a 0.100 kg steel ring on a
// 0.046 kg aluminium centre; a 20% grade at 10 m/s; cooling coefficients;
// emissivity 0.50; the band and the arms; a 7.0 L tire set to 180 kPa gauge
// in a 20 °C tent. g = 9.8 m/s² (the kit's kinematics.js). Every number below
// is computed; nothing is typed in as an answer. Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { quantityText } from '../../lesson-kit/quantity.js';
import { nasaTemperature, nasaPressure } from '../../lesson-kit/fluids.js';
import { ABS_ZERO_C, SIGMA, R_GAS, SPECIFIC_HEAT, CONDUCTIVITY, cToK, kToC, cToF, fToC, changeCToF, heat, riseFrom, specificHeatFrom, heatCapacity, equilibriumTemp,
  conductionRate, radiationPower, convectionPower, steadyTemp, coolingRate, pressureAtFixedVolume, moles, firstLaw, efficiency, heatFromEfficiency, inputFromEfficiency, entropyChange } from '../../lesson-kit/thermal.js';

export { G, nasaTemperature, nasaPressure, ABS_ZERO_C, SIGMA, R_GAS, SPECIFIC_HEAT, CONDUCTIVITY, cToK, kToC, cToF, fToC, changeCToF, heat, riseFrom, specificHeatFrom, heatCapacity, equilibriumTemp,
  conductionRate, radiationPower, convectionPower, steadyTemp, coolingRate, pressureAtFixedVolume, moles, firstLaw, efficiency, heatFromEfficiency, inputFromEfficiency, entropyChange };

// ---------------------------------------------------------------- the story (fictional; A4)
export const STORY = { team: 'Ardoise Racing', manager: 'Sacha Vidal', first: 'Sacha', rider: 'Inès', report: 'Heat Sheet' };
// The disclaimers (spec B6, word for word, straight apostrophes).
export const BRAKE_NOTE = "This lab works out where braking energy goes and how hot parts get. It isn't advice on how to brake or ride, and it never asks you to touch a brake after use.";
export const SERVICE_NOTE = "Never open, bleed or adjust a real brake from this lab; brake service belongs to a trained mechanic following the maker's instructions.";
export const MODEL_NOTE = "Rotor masses, brake splits, cooling rates and tire pressures here are model numbers for physics. They aren't measurements of any product or recommended settings.";
export const STUDY_NOTE = 'The brake temperatures come from one published study on one bike and course. Real brakes, pads and fluids differ.';
export const RACE_NOTE = 'The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race.';
export const BODY_NOTE = "The rider's efficiency here is a textbook's representative value, used for physics. It isn't training or health advice.";
export const DISCLAIMERS = [BRAKE_NOTE, SERVICE_NOTE, MODEL_NOTE, STUDY_NOTE, RACE_NOTE, BODY_NOTE];
// Beside the study note wherever DOT fluids appear (spec B6).
export const DOT_NOTE = "The DOT numbers are a US motor-vehicle standard, used as context. Many mountain-bike brakes use mineral oil, for which it sets no boiling-point minimum.";
// The label students see (brief §7).
export const FICTION_NOTE = 'The team and its people are fictional. Rotor masses, brake splits and cooling numbers are model values for physics, not measurements of any product.';
// Stated beside the benches (spec B3).
export const MODEL_LINES = {
  readout: 'Scales from OpenStax: K = °C + 273.15, °F = 1.8 × °C + 32 · the landmarks are the study’s (about 408 K and 550 K) and NASA’s model air at the start',
  stop: 'Model rider and bike 100 kg · front 60% · steel ring 0.100 kg (c = 452) · all braking heat into the ring at first (an upper estimate) · g = 9.8 m/s²',
  cool: 'Model cooling coefficient 0.8, 2.4, 4.0, 5.6 W/°C for airflow of 0, 5, 10, 15 m/s past the rotor · brake on: the front brake’s 60% of the steep section’s brake power at 10 m/s, held the same at every airflow (a model choice, to show what h does) · emissivity 0.50 · six arms, 60 mm² in all, 15 mm long',
  lift: 'The tire sealed, 7.0 L, set to 180 kPa gauge in a 20 °C tent · absolute pressure ∝ kelvin temperature · NASA’s average-day air (Glacier to Valley)',
  oneway: 'Energy packets hop at random (a model of spreading) · the descent’s strip uses the steep section’s numbers · efficiencies are OpenStax’s representative values'
};
// What the model leaves out (spec A5), said beside the benches.
export const LEAVES_OUT = 'Left out: heat reaching the pads, caliper and fluid, rolling losses, radiation absorbed from the surroundings, how the rotor’s shape changes its cooling, heat moving between ring and centre during a stop, the tire warming from the ground, and weather. The ring’s temperature is not the fluid’s: heat reaches the fluid through the pads, pistons and caliper, and the model doesn’t follow it.';

// Real context (the brief's verified facts, F#; spec A4). The race is context; researchers and agencies are sources; no maker is named.
export const STUDY_FACT = 'The study: researchers measured a bicycle disc brake on a dynamometer and on a real bike. In the field trial, “the 1.6 km course had 80.8 m of elevation decrease from start to finish (5% grade)”; the rider coasted and used the front brake; bicycle and rider were 90.7 kg; a sliding thermocouple measured the rotor (F1). The dynamometer delivered “approximately 350 W” per test, up to 400 W (F2). “Tests were halted at approximately 550 K in order to prevent boiling of the brake fluid.” (F3)';
export const PAD_FACT = 'The study: “All pads showed a peak friction coefficient between 406 K and 410 K”; its friction fits cover 300 K to 550 K (F2).';
export const SCALE_FACT = 'OpenStax: T(°F) = (9/5)T(°C) + 32 and T(K) = T(°C) + 273.15. “Thermal equilibrium is established when two bodies are in contact with each other and can freely exchange energy.” (F6)';
export const DOT_FACT = 'FMVSS 116, a US motor-vehicle standard, sets minimum boiling points for brake fluid: DOT 3 205 °C, DOT 4 230 °C, DOT 5 260 °C; when wet, DOT 3 140 °C, DOT 4 155 °C, DOT 5 180 °C (F9).';
export const HEAT_FACT = 'OpenStax: Q = mcΔT, where c is the specific heat, which “depends on the material and phase”. Table 14.1, in J/(kg·°C): aluminum 900; iron, steel 452; copper 387; water 4186; dry air 721 at constant volume (F5).';
export const ROTOR_FACT = 'One maker’s two-part mountain-bike rotor has an “aluminium centre and stainless steel braking surface”; the maker says the “aluminium centre acts as heat sink keeping disc temperatures lower”. It’s 1.8 mm thick, and the 180 mm size weighs 146 g in all (F7).';
export const BALANCE_FACT = 'The study’s energy balance counted potential, kinetic, rotational, rolling, air-drag and braking terms, with a drag area C_dA of 0.357 m² (F4).';
export const COOL_FACT = 'The study’s thermal model: “the majority of heat dissipation is from the brake disk surfaces, followed next by the disc spokes…, and then followed by the brake pads and caliper”; it matched the field data “within 4.9 K on average” (F4).';
export const TRANSFER_FACT = 'OpenStax: conduction Q/t = kA(T₂ − T₁)/d, with k for aluminum 220, iron and steel 80, stainless steel 14 (F10). “Convection is driven by large-scale flow of matter.” Radiation: Q/t = σeAT⁴, σ = 5.67 × 10⁻⁸ (F11).';
export const GAS_FACT = 'OpenStax: PV = nRT, R = 8.31 J/(mol·K). Its tire example: 7.00 × 10⁵ Pa at 18.0 °C becomes 7.41 × 10⁵ Pa at 35.0 °C, with no leaks or volume change (F8).';
export const FIRST_LAW_FACT = 'OpenStax: ΔE_int = Q − W, where Q is positive for heat into the system and W is positive for work done by the system (F14).';
export const EFF_FACT = 'OpenStax, Table 7.2 (representative values): cycling and climbing 20%; gasoline engine 30%; diesel engine 35%; electric motor 98%. Efficiency = W_out ÷ E_in (F12).';
export const SECOND_LAW_FACT = 'OpenStax: heat transfer “occurs spontaneously from higher- to lower-temperature bodies but never spontaneously in the reverse direction” (F15). “Entropy is a measure of how much energy is not available to do work”; ΔS = Q/T (F16).';
export const RACE_FACT = 'The race: a mass start at 3,330 m on the Sarenne glacier and a finish at Allemond, 700 m; NASA’s model temperature T = 15.04 − 0.00649h (°C, h in m) (F17, as in Glacier to Valley).';

// Sources (spec A11). The maker's page is described, not named (B7 #11).
export const REFS = [
  ['F1–F4: I. Feier, J. Way, R. Redfield, “Bicycle Disc Brake Thermal Performance: Combining Dynamometer Tests, Bicycle Experiments, and Modeling”, Proceedings 2020, 49(1), 100 (MDPI, CC BY 4.0)', 'https://doi.org/10.3390/proceedings2020049100'],
  ['F5: OpenStax College Physics 2e, §14.2 Temperature Change and Heat Capacity', 'https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity'],
  ['F6: OpenStax College Physics 2e, §13.1 Temperature', 'https://openstax.org/books/college-physics-2e/pages/13-1-temperature'],
  ['F8: OpenStax College Physics 2e, §13.3 The Ideal Gas Law', 'https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law'],
  ['F9: 49 CFR 571.116 (FMVSS No. 116, Motor vehicle brake fluids), 2023 CFR, govinfo', 'https://www.govinfo.gov/content/pkg/CFR-2023-title49-vol6/xml/CFR-2023-title49-vol6-sec571-116.xml'],
  ['F10: OpenStax College Physics 2e, §14.5 Conduction', 'https://openstax.org/books/college-physics-2e/pages/14-5-conduction'],
  ['F11: OpenStax College Physics 2e, §14.6 Convection', 'https://openstax.org/books/college-physics-2e/pages/14-6-convection'],
  ['F11: OpenStax College Physics 2e, §14.7 Radiation', 'https://openstax.org/books/college-physics-2e/pages/14-7-radiation'],
  ['F12: OpenStax College Physics 2e, §7.6 Conservation of Energy', 'https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy'],
  ['F14: OpenStax College Physics 2e, §15.1 The First Law of Thermodynamics', 'https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics'],
  ['F15: OpenStax College Physics 2e, §15.3 Introduction to the Second Law of Thermodynamics', 'https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency'],
  ['F16: OpenStax College Physics 2e, §15.6 Entropy and the Second Law of Thermodynamics', 'https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy'],
  ['F17: the race, Alpe d’Huez tourist office (as context, as in Glacier to Valley)', 'https://www.alpedhuez.com/?p=51626'],
  ['F17: NASA Glenn’s Earth Atmosphere Model', 'https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html']
];
export const MAKER_REFS = ['F7: one maker’s floating 6-bolt rotor page (the two-part rotor, its mass and its “heat sink” claim)'];
export const CAREERS = [
  ['Mechanical engineers', '“Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment”; “Design test control apparatus or equipment or develop procedures for testing products.”', 'https://www.onetonline.org/link/summary/17-2141.00'],
  ['Materials engineers', '“Evaluate materials and develop machinery and processes to manufacture materials for use in products…”, with “recommendations for material selection, based on design objectives such as strength, weight, heat resistance…”', 'https://www.onetonline.org/link/summary/17-2131.00'],
  ['Bicycle repairers', '“Repair and service bicycles”, including “Install and adjust brakes and brake pads.”', 'https://www.onetonline.org/link/summary/49-3091.00']
];

// ---------------------------------------------------------------- the given values (A5)
export const MASS = 100, SPLIT = 0.6;                               // model; front share (A3)
export const C = SPECIFIC_HEAT, K = CONDUCTIVITY;                  // F5, F10
export const M_RING = 0.100, M_CTR = 0.046, ROTOR_G = 146;          // kg (A2); the centre = F7's 146 g less the ring (spec model value)
export const V_STOP = 15;                                           // m/s
export const GRADE = 0.20, V_SEC = 10, T_SEC = 20;                  // the steep section (A4)
export const RHO_AIR = 1.15, CDA = 0.357;                           // kg/m³ (Glacier to Valley); m² (F4)
export const H_COOL = { 0: 0.8, 5: 2.4, 10: 4.0, 15: 5.6 };         // W/°C, the model cooling coefficient (A5)
export const FIN_BOOST = 1.25;                                      // "more fin area" on the cooling bench (model)
export const E_RING = 0.50, R_OUT = 0.090, R_IN = 0.070;            // emissivity and the braking band (model)
export const A_ARMS = 60e-6, D_ARMS = 0.015;                        // m², m: the conduction path to the centre (model)
export const T_HALT_K = 550, T_PEAK_K = 408, PEAK_LOW = 406, PEAK_HIGH = 410;   // F3, F2
export const DOT = { dry: { 3: 205, 4: 230, 5: 260 }, wet: { 3: 140, 4: 155, 5: 180 } };   // °C (F9)
export const DOT_F = { dry: { 3: 401, 4: 446, 5: 500 }, wet: { 3: 284, 4: 311, 5: 356 } };  // °F, as F9 prints them
export const H_VAL = 700, H_TOP = 3330, H_MID = 1860;               // m (F17)
export const T_TENT = 20, SET = 180, V_TIRE = 0.0070, T_WARM = 35;  // °C, kPa gauge, m³, °C (A6, model)
export const EFF = { rider: 0.20, gasoline: 0.30, diesel: 0.35, motor: 0.98 };   // F12
export const CRANK = 250;                                           // W at the cranks
export const Q_ENTROPY = 1000, T_RING_HOT = 250;                    // J and °C for the entropy items

// ---------------------------------------------------------------- the model's numbers (A5, A10)
export const AIR = { valley: nasaPressure(H_VAL), top: nasaPressure(H_TOP), tValley: nasaTemperature(H_VAL), tTop: nasaTemperature(H_TOP), tMid: nasaTemperature(H_MID), mid: nasaPressure(H_MID) };
export const T_HALT_C = kToC(T_HALT_K);
export const RING = { C: heatCapacity(M_RING, C.steel), centre: heatCapacity(M_CTR, C.aluminum), area: 2 * Math.PI * (R_OUT ** 2 - R_IN ** 2) };
const ke = (m, v) => 0.5 * m * v * v;
export const STOP = { ke: ke(MASS, V_STOP) };
STOP.front = SPLIT * STOP.ke; STOP.rear = (1 - SPLIT) * STOP.ke; STOP.rise = riseFrom(STOP.front, M_RING, C.steel); STOP.rearRise = riseFrom(STOP.rear, M_RING, C.steel);
export const SECTION = { sin: GRADE / Math.sqrt(1 + GRADE * GRADE) };
SECTION.drop = V_SEC * SECTION.sin; SECTION.pe = MASS * G * SECTION.drop; SECTION.drag = 0.5 * RHO_AIR * CDA * V_SEC ** 3;
SECTION.brake = SECTION.pe - SECTION.drag; SECTION.front = SPLIT * SECTION.brake; SECTION.rise = SECTION.front * T_SEC / RING.C;
SECTION.steady = steadyTemp(SECTION.front, H_COOL[10], AIR.tValley);
SECTION.toHalt = (T_HALT_C - AIR.tValley) * RING.C / SECTION.front;   // seconds to the halt with no cooling
export const TIRE = { abs: SET + AIR.valley };
TIRE.n = moles(TIRE.abs, V_TIRE, T_TENT); TIRE.topAbs = pressureAtFixedVolume(TIRE.abs, T_TENT, AIR.tTop); TIRE.topGauge = TIRE.topAbs - AIR.top;
TIRE.warmGauge = pressureAtFixedVolume(TIRE.abs, T_TENT, T_WARM) - AIR.valley; TIRE.unit8 = SET + AIR.valley - AIR.top;
export const DESCENT = { pe: MASS * G * (H_TOP - H_VAL) };
DESCENT.food = inputFromEfficiency(DESCENT.pe, EFF.rider); DESCENT.heat = DESCENT.food - DESCENT.pe;
// Values a prompt shows rounded (spec A7): the keys after them are computed from these.
export const SHOWN = { tValley: 10.5, tTop: -6.57, ringC: 45.2, centreC: 41.4, halt: 276.85, toHaltJ: 12000, drop: 1.96, pe: 1922, drag: 205, brake: 1717, front: 1030, cool250: 958, abs: 273.3, topAbs: 248.5, pValley: 93.28, pTop: 67.31, descent: 2.577e6, stopFront: 6750 };

// ---------------------------------------------------------------- the worked examples (A6): never a question's numbers
export const WORKED = {
  L1: { k: 350, c: 25, eq1: [50, 100, 50, 20], eq2: [30, 100, 10, 20] },
  L2: { v: 13, cFind: { m: 0.050, Q: 1350, dT: 30 }, vDrag: 8 },
  L3: { cond: { k: 220, A: 1.0e-4, dT: 50, d: 0.010 }, conv: { h: 2.0, T: 160, Tair: 10 }, steady: { P: 600, h: 3.0, Tair: 15 } },
  L4: { fixed: { P: 250, T1: 10, T2: 30 }, moles: { P: 200, V: 0.0050, T: 27 }, first: { Q: 200, W: 50 } },
  L5: { eff: { E: 1000, e: 0.30 }, entropy: { Q: 500, Th: 400, Tc: 300 } }
};

// ---------------------------------------------------------------- helpers
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
// A number as shown: exact to four decimals as it is, otherwise three significant figures; − for minus.
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
// Thousands with a comma in prose ("11,250 J"), as the spec writes them.
export const C0 = x => Math.round(x).toLocaleString('en-US').replace('-', '−');
// A quantity as shown: energies and powers of 1000 and more to the whole unit with a comma; everything else the kit's rule.
export const Q = (x, unit) => ((unit === 'J' || unit === 'W') && Math.abs(x) >= 1000 ? `${C0(x)} ${unit}` : group(quantityText(x, unit)));
export const sig3 = x => Number(x.toPrecision(3));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1e6) / 1e6); return r; };
export const P_RD = [...range(0, 300, 20).map(t => ['c-k', t]), ...range(300, 600, 20).map(t => ['k-c', t]), ...range(0, 300, 20).map(t => ['c-f', t])];   // p-rd-convert: 48
export const P_SP = range(8, 18, 2).flatMap(v => [0.080, 0.100, 0.120].flatMap(m => [0.5, 0.6, 0.7].map(s => [v, m, s])));                                    // p-sp-stop: 54
export const P_HT = range(400, 1200, 100).flatMap(P => [2.4, 3.2, 4.0, 4.8].flatMap(h => [0, 10, 20].map(Ta => [P, h, Ta])));                                  // p-ht-steady: 108
export const P_GL = range(150, 230, 20).flatMap(s => [15, 20, 25].flatMap(T1 => [-10, -5, 0, 35, 45].map(T2 => [s, T1, T2])));                                 // p-gl-gauge: 75
export const P_EN = range(200, 1000, 200).flatMap(q => [400, 450, 500, 550].flatMap(Th => [270, 280, 290].map(Tc => [q, Th, Tc])));                           // p-en-entropy: 60

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-rd-kelvin': [{ K: 520 }, { K: 480 }, { K: 600 }, { K: 450 }][i],
  'f-rd-fahr': [{ c: 180 }, { c: 120 }, { c: 250 }, { c: 95 }][i],
  'f-rd-equil': [{ C1: 45.2, T1: 180, C2: 41.4, T2: 20 }, { C1: 36.2, T1: 160, C2: 27.6, T2: 15 }, { C1: 54.2, T1: 130, C2: 45.0, T2: 25 }, { C1: 40.0, T1: 200, C2: 60.0, T2: 20 }][i],
  'f-sp-c': [{ m: 0.150, Q: 3390, dT: 50 }, { m: 0.080, Q: 2160, dT: 30 }, { m: 0.200, Q: 1935, dT: 25 }, { m: 0.050, Q: 4186, dT: 20 }][i],
  'f-sp-dt': [{ Q: 5000, m: 0.090, mat: 'steel' }, { Q: 8000, m: 0.120, mat: 'steel' }, { Q: 4000, m: 0.080, mat: 'aluminum' }, { Q: 6000, m: 0.110, mat: 'copper' }][i],
  'f-sp-stop': [{ v: 14, s: 0.6, m: 0.100 }, { v: 16, s: 0.6, m: 0.120 }, { v: 10, s: 0.7, m: 0.080 }, { v: 18, s: 0.5, m: 0.110 }][i],
  'f-ht-cond': [{ mat: 'aluminum', A: 50, dT: 80, d: 20 }, { mat: 'steel', A: 100, dT: 120, d: 15 }, { mat: 'aluminum', A: 40, dT: 150, d: 25 }, { mat: 'stainless', A: 200, dT: 100, d: 10 }][i],
  'f-ht-rad': [{ e: 0.5, A: 0.020, T: 500 }, { e: 0.6, A: 0.015, T: 600 }, { e: 0.4, A: 0.025, T: 450 }, { e: 0.5, A: 0.018, T: 550 }][i],
  'f-ht-steady': [{ P: 900, h: 4.0, Ta: 10 }, { P: 700, h: 3.2, Ta: 5 }, { P: 1200, h: 4.8, Ta: 15 }, { P: 600, h: 2.4, Ta: 0 }][i],
  'f-gl-press': [{ s: 210, T1: 20, T2: -5 }, { s: 160, T1: 25, T2: 40 }, { s: 220, T1: 18, T2: 35 }, { s: 180, T1: 22, T2: 45 }][i],
  'f-gl-moles': [{ P: 250, L: 6.0, T: 20 }, { P: 280, L: 7.5, T: 10 }, { P: 300, L: 5.0, T: 25 }, { P: 260, L: 8.0, T: 0 }][i],
  'f-gl-first': [{ Q: -120, W: -300 }, { Q: 500, W: 150 }, { Q: -200, W: -50 }, { Q: 60, W: -110 }][i],
  'f-en-input': [{ W: 220 }, { W: 300 }, { W: 170 }, { W: 260 }][i],
  'f-en-heat': [{ d: 'gasoline', E: 5000 }, { d: 'diesel', E: 4000 }, { d: 'motor', E: 2000 }, { d: 'rider', E: 3000 }][i],
  'f-en-entropy': [{ Q: 800, Th: 500, Tc: 290 }, { Q: 600, Th: 450, Tc: 280 }, { Q: 1200, Th: 550, Tc: 285 }, { Q: 400, Th: 400, Tc: 270 }][i]
}));
export const P_VALLEY_SHOWN = 93.28;   // the final's f-gl-press "same place" air (kPa, shown)
