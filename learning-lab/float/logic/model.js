// Float: the model (spec A5). One powder morning at Cinder Peak (fictional),
// before the lifts open: the new snow and what presses on it (a model skier,
// Tavi Okafor's snowcat), the cat's hydraulic blade, the snowmaking line from
// the pump house up to the top hydrant, the pond, a snow gun's nozzles and a
// model damper. Every number here is computed with the kit's fluids rules
// (lesson-kit/fluids.js) from the handful of given values below; nothing is
// typed in as an answer. g = 9.8 m/s². Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { BAR_KPA, PSI_KPA, KGF_CM2_KPA, circleArea, pressure, density, voidFraction, submergedFraction, toAbsolute, nasaTemperature, nasaPressure,
  pressureAtDepth, buoyantForce, hydraulicForce, pistonTravel, holdPressure, hydraulicChain, continuitySpeed, flowRate } from '../../lesson-kit/fluids.js';
import { quantityText } from '../../lesson-kit/quantity.js';

export { G, BAR_KPA, PSI_KPA, KGF_CM2_KPA, circleArea, pressure, density, voidFraction, submergedFraction, toAbsolute, nasaTemperature, nasaPressure,
  pressureAtDepth, buoyantForce, hydraulicForce, pistonTravel, holdPressure, hydraulicChain, continuitySpeed, flowRate, quantityText };

// ---------------------------------------------------------------- the story (fictional; A1, A4)
export const CREW = {
  resort: 'Cinder Peak', tavi: 'Tavi Okafor', juno: 'Juno Arkell', t: 'Tavi', j: 'Juno',
  lab: 'the Snow Lab', Lab: 'The Snow Lab', notebook: 'Snow Lab Notebook', cat: 'Tavi’s snowcat'
};
// The disclaimers (spec B6, word for word; the lab's curly apostrophes are matched as straight ones by check-site).
export const SNOW_NOTE = 'This lab is about the physics of snow, not about whether any slope or snowpack is safe. Deep snow and avalanche terrain need qualified avalanche education; never use a calculation here to judge real snow.';
export const SIZE_NOTE = 'Ski and boot sizes here are model numbers for the physics. They aren’t a recommendation for choosing skis or setting up equipment.';
export const SPEED_NOTE = 'The research’s 20 m/s is the speed a computer model was run at, not a speed to ski.';
export const CREW_NOTE = 'Snowcats and snowmaking systems are run by trained crews. Never go near a working groomer, winch cable, snow gun or pressurized hydrant.';
export const MODEL_NOTE = 'Float research is a computer model (Wu et al.); the percentages are its predictions. The snowcat’s circuit and the water line are simplified models.';
export const SOURCE_NOTE = 'Real resorts and makers are named only as the source of published figures; this lab has no connection to them.';
export const FICTION_NOTE = 'Cinder Peak and its crew are made up for this lesson. The numbers are model values based on published research and makers’ data, not measurements of a real mountain.';
export const DISCLAIMERS = [SNOW_NOTE, SIZE_NOTE, SPEED_NOTE, CREW_NOTE, MODEL_NOTE, SOURCE_NOTE, FICTION_NOTE];

// What's real (A4), as the lab says it on screen, each naming its source.
export const SNOW_FACT = 'Freshly fallen snow measured at six sites in Colorado and Wyoming ranged from 10 to 257 kg/m³, and 72% of the daily densities fell between 50 and 100 kg/m³ (Colorado Climate Center, F4). A university snow course gives a shortcut: divide the density in kg/m³ by 10 for the % water content, and notes that in very light snow skis tend to push through rather than float on top (F5).';
export const ICE_FACT = 'Water is about 1 gram per millilitre (USGS, F6); ice is about 9% less dense, 0.92 kg/L for freshwater ice (F6, F7). This lab uses 917 kg/m³.';
export const GROOM_FACT = 'A groomer-training guide says ground pressure is “most often expressed in pounds per square inch (psi) or kilogram-force per square centimeter (ksc)”, and gives typical grooming tractors’ ground pressures from 0.8 to 1.2 psi (F12; snowmobile-trail groomers). One maker publishes a large groomer’s working weight as 10,780 kg and its tracks as 1,648 mm wide (F13), but no ground pressure.';
export const UNIT_FACT = '1 psi = 6.894 757 kPa; 1 bar = 100 kPa; 1 kgf/cm² = 98.0665 kPa; 1 atm = 101.325 kPa (NIST SP 811, F15). “Gauge pressure is the pressure relative to atmospheric pressure”; “absolute pressure is the sum of gauge pressure and atmospheric pressure” (OpenStax, F16).';
export const GUN_FACT = 'One snow-gun maker lists a working pressure of 20–60 bar, a water flow of 30 to 461 L/min, snow of 400–450 kg/m³ and 3 water nozzles (F8); a second maker lists 20–60 bar for a smaller snowmaker (F9).';
export const LINE_FACT = 'Cypress Mountain lists “4 Booster Pumps with capacity of 11,356 LPM @720psi” (F10). At Sipapu, pumps in the base area move water up the mountain, and “two mid-mountain pumps … boost water pressure to the upper mountain” (F11).';
export const AIR_FACT = 'NASA’s atmosphere model (F14): T = 15.04 − 0.00649h and p = 101.29 × [(T + 273.1) ÷ 288.08]^5.256, with T in °C, p in kPa and h in metres, up to 11,000 m. It is built from measurements “averaged and curve fit”: an average day, not today’s weather.';
export const FLOAT_FACT = 'A peer-reviewed model of “the lift mechanics of downhill skiing and snowboarding” finds lift from “both the transiently trapped air and the compressed solid phase (snow crystals)”, for straight running with no turns (F1). For fine-grained wind-packed snow at 20 m/s, about 40% of a ski’s lift comes from the trapped air; “for highly permeable fresh powder snow, the lift contribution from the pore air pressure drops substantially” (F2), to under 20% (F3). The researchers are Wu, Igci, Andreopoulos and Weinbaum (Villanova, Princeton and the City College of New York). These are a computer model’s predictions, not measurements.';
export const PREHEAT_FACT = 'One groomer maker lists a “hydraulic oil preheater” as an option (F13). The lab doesn’t say why any machine has one: it’s a viscosity question to think about.';
export const SOURCES_NOTE = 'Named studies, resorts and organizations are context only: Mathlete isn’t affiliated with them. Makers aren’t named in the lab’s text: their published figures are cited as “a maker’s data”.';

// Careers (spec A4; job listings), named on the completion screen and in the Notebook.
export const CAREERS = [
  ['Snowmaker', '“Set up and move snow guns, hoses, and other snowmaking equipment as conditions change”; “Work safely around pressurized water systems”; overnight shifts, “typically 6:00 PM to 6:00 AM” (a resort’s job listing).'],
  ['Groomer / mechanic', '“Operate snow cat equipment for grooming trails/runs to produce quality snow surface for guests”; “Perform mechanical work on vehicle fleet”; “Work at night in cold, wintry conditions” (a resort’s job listing).']
];
// Sources (spec A11).
export const REFS = [
  ['F1, F2: Wu, Igci, Andreopoulos & Weinbaum (2006), Med Sci Sports Exerc 38(6) (abstract)', 'https://pubmed.ncbi.nlm.nih.gov/16775556/'],
  ['F3: APS Division of Fluid Dynamics 2005 abstract', 'https://meetings-archive.aps.org/dfd/2005/am/11'],
  ['F4: Judson & Doesken (1999), Colorado Climate Center', 'https://mountainscholar.org/handle/10217/169849'],
  ['F5: UBC ATSC 113, newly fallen snow density', 'https://www.eoas.ubc.ca/courses/atsc113/snow/met_concepts/07-met_concepts/07b-newly-fallen-snow-density/'],
  ['F6: USGS, Water Density', 'https://www.usgs.gov/special-topics/water-science-school/science/water-density'],
  ['F7: FAO T0713E', 'https://www.fao.org/4/T0713E/T0713E0c.htm'],
  ['F8: a snow-gun maker’s technical data', 'https://www.bachler.ch/en/Snowmaking/SnoTek'],
  ['F9: a second maker’s info sheet', 'https://www.technoalpin.com/fileadmin/user_upload/Pdf/SnowRamp_Info.pdf'],
  ['F10: Cypress Mountain, Snowmaking', 'https://www.cypressmountain.com/snowmaking'],
  ['F11: Sipapu, Snowmaking at Sipapu', 'https://www.sipapu.ski/snowmaking-at-sipapu/'],
  ['F12: Guidelines for Snowmobile Trail Groomer Operator Training (IASA, FHWA; NYS Parks)', 'https://www.parks.ny.gov/documents/recreation/snowmobiles/SnowmobileTrailGroomerOperatorTraining.pdf'],
  ['F13: a groomer maker’s data sheet', 'https://www.pistenbully.com/_Resources/Persistent/a/8/9/7/a89723a64173f56b81bc6583094a1aa75e5ff8ab/Datenblatt_PistenBully_600_EN_AWB.pdf'],
  ['F14: NASA Glenn, Earth Atmosphere Model (metric)', 'https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html'],
  ['F15: NIST SP 811, Appendix B.8', 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8'],
  ['F16: OpenStax College Physics 2e, 11.6 Gauge Pressure, Absolute Pressure, and Pressure Measurement', 'https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement'],
  ['Careers: a resort’s snowmaker listing', 'https://www.coolworks.com/red-lodge-mountain/job-details/2067-snowmaker'],
  ['Careers: a resort’s groomer / mechanic listing', 'https://coolworks.com/red-lodge-mountain/job-details/2054-groomer-mechanic'],
  ['OpenStax College Physics 2e, Ch. 11: Fluid Statics', 'https://openstax.org/books/college-physics-2e/pages/11-introduction-to-fluid-statics'],
  ['OpenStax §11.4 Variation of Pressure with Depth in a Fluid', 'https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid'],
  ['OpenStax §11.5 Pascal’s Principle', 'https://openstax.org/books/college-physics-2e/pages/11-5-pascals-principle'],
  ['OpenStax §11.7 Archimedes’ Principle', 'https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle'],
  ['OpenStax Ch. 12: Fluid Dynamics (§12.1 continuity, §12.2 Bernoulli, §12.4 viscosity)', 'https://openstax.org/books/college-physics-2e/pages/12-introduction-to-fluid-dynamics-and-its-biological-and-medical-applications']
];

// ---------------------------------------------------------------- the given values (A5)
export const RHO = { snow: 70, machine: 420, ice: 917, water: 1000 };   // kg/m³ (A4, A5, A10)
export const CORE_V = 0.00250;                       // the Snow Lab's core tube, m³ (2.50 L, model)
export const CORE_M = { snow: 0.175, machine: 1.05 };   // the cores' masses, kg (model)
export const SKIER = 80, W = SKIER * G;              // the model skier with gear (A2): 784 N
export const FEET = {                                // each footprint: one boot or ski, length × width, m (A3; model sizes)
  boot: { name: 'ski boots', one: 'boot', L: 0.32, w: 0.10 },
  narrow: { name: 'narrow skis', one: 'ski', L: 1.70, w: 0.070 },
  powder: { name: 'powder skis', one: 'ski', L: 1.85, w: 0.115 }
};
export const footArea = k => 2 * FEET[k].L * FEET[k].w;                 // two of each, m²
export const CAT = { m: 10780, track: 1.648, contact: 4.5 };            // F13's working weight and track width; A7's contact length
export const CAT_W = CAT.m * G, CAT_A = 2 * CAT.track * CAT.contact, CAT_P = pressure(CAT_W, CAT_A) / 1000;   // N, m², kPa
export const F12_PSI = [0.8, 1.2];                                      // groomers' typical ground pressure (F12)
export const BLADE = { dPump: 20, dCyl: 80, n: 2, m: 1500, stroke: 25, lift: 300, pLift: 1.80 };   // the model blade circuit (A8; mm, kg, MPa)
export const BLADE_W = BLADE.m * G;                                     // 14,700 N
export const HOLD_P = holdPressure(BLADE_W, BLADE.dCyl, BLADE.n);        // MPa
export const PUMP_F = HOLD_P * circleArea(BLADE.dPump);                 // the pump-piston push that holds the blade, N
export const CHAIN = hydraulicChain({ input: PUMP_F, dIn: BLADE.dPump, dOut: BLADE.dCyl, n: BLADE.n, stroke: BLADE.stroke });   // its forceTotal is the blade's weight
export const OIL = BLADE.n * circleArea(BLADE.dCyl) * BLADE.lift;      // mm³
export const STROKES = OIL / (circleArea(BLADE.dPump) * BLADE.stroke);
export const LINE = { base: 1800, top: 2300, hydrant: 2100, booster: 2050, pond: 4.0, gunMin: 20, pumpWE: 45, baro: 85.0 };   // m, bar, kPa (A9; model values)
export const COLUMN = pressureAtDepth(0, RHO.water, LINE.top - LINE.base);    // kPa
export const AIR_BASE = nasaPressure(LINE.base), AIR_TOP = nasaPressure(LINE.top);
export const PUMP_BAR = LINE.gunMin + COLUMN / BAR_KPA;                // the pump house gauge for 20 bar at the top (still water, air ignored)
export const SKIER_V = 0.080, FLOAT_V = 0.030;                          // m³ (A11; the intake float, model)
export const GUN = { lpm: 100, dHose: 50, dNoz: 2.5, n: 3 };            // A13
export const Q_M3S = GUN.lpm / 60000;
export const A_HOSE = circleArea(GUN.dHose), A_NOZ = GUN.n * circleArea(GUN.dNoz);   // mm²
export const V_HOSE = Q_M3S / (A_HOSE * 1e-6), V_NOZ = continuitySpeed(A_HOSE, V_HOSE, A_NOZ);
export const DAMP = { d: 24, dPort: 2.0, n: 3, slow: 0.25, fast: 1.5 };   // the model damper (mm, m/s)
export const DAMP_RATIO = circleArea(DAMP.d) / (DAMP.n * circleArea(DAMP.dPort));
// Buoyancy in m³ and kg/m³, through the kit's buoyantForce (cm³ and g/cm³).
export const buoy = (Vm3, rho) => buoyantForce(Vm3 * 1e6, rho / 1000);
// A water line's gauge at the top: the pump's gauge less the column (still water; the air's change ignored), in bar.
export const topGauge = (pumpBar, h) => pumpBar - pressureAtDepth(0, RHO.water, h) / BAR_KPA;

// Stated beside every bench (spec B3), and what the model leaves out (A5).
export const MODEL_LINES = {
  foot: 'Model skier 80 kg with gear · model footprints, not any product · standing still · weight spread evenly · g = 9.8 m/s²',
  blade: 'Model circuit · incompressible oil · no losses · cylinders push straight up · g = 9.8 m/s²',
  line: 'Still water · no pipe friction · NASA’s average-day air · g = 9.8 m/s²',
  flow: 'Model gun and model damper · water and oil don’t compress · particle speeds slowed for the screen · damper force illustrative'
};
export const LEFT_OUT = 'Left out: the snow’s own strength and how it packs; motion and turning; pipe friction and flow losses (why real resorts add boosters, F11); the blade’s linkage; oil compressibility and leaks; the real shape of a nozzle; how a damper’s force actually grows with speed.';

// ---------------------------------------------------------------- helpers
// A number as shown in prompts: exact to four decimals as it is, otherwise three significant figures; − for minus.
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return (e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−'); };
// A whole number with a thousands comma, as the spec's prompts write them (14,700 N).
export const C = x => Math.round(x).toLocaleString('en-US');
// Quantities as typed text, with thousands commas (the checker reads them).
export const Q = (x, unit) => quantityText(x, unit).replace(/^(−?)(\d{4,})(?=[.\s])/, (_, s, d) => s + Number(d).toLocaleString('en-US'));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };
const range = (a, b, s) => { const out = []; for (let i = 0; a + i * s <= b + 1e-9; i++) out.push(Number((a + i * s).toFixed(6))); return out; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules)
export const P_AI = [];      // [load N, footprint]
for (const F of range(500, 1000, 50)) for (const k of ['boot', 'narrow', 'powder']) P_AI.push([F, k]);
export const P_BL = [];      // [input N, d1, d2]
for (const F of range(200, 600, 100)) for (const d1 of [16, 20, 25]) for (const d2 of [63, 80, 100]) P_BL.push([F, d1, d2]);
export const P_LN = [];      // [height m, top bar]
for (const h of range(100, 600, 50)) for (const top of [10, 20, 30]) P_LN.push([h, top]);
export const P_SQ = [];      // [L/min, nozzles]
for (const q of range(60, 200, 20)) for (const n of [2, 3, 4]) P_SQ.push([q, n]);
export const nozzleSpeed = (lpm, n, d = GUN.dNoz) => (lpm / 60000) / (n * circleArea(d) * 1e-6);

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = [
  { id: 'A', 'f-ai-density': [0.240, 0.00300], 'f-ai-pressure': [700, 0.350], 'f-ai-units': [20.0], 'f-bl-force': [350, 20, 60], 'f-bl-travel': [20, 160, 2, 80], 'f-bl-chain': [1200, 80, 20],
    'f-ln-column': [60, 300], 'f-ln-air': [2000], 'f-ln-buoy': [0.050, 1000], 'f-sq-cont': [20.0, 0.80, 0.50], 'f-sq-port': [24, 0.50, 3, 2.0], 'f-sq-bern': ['gun'] },
  { id: 'B', 'f-ai-density': [1.10, 0.00250], 'f-ai-pressure': [900, 0.0600], 'f-ai-units': [6.00], 'f-bl-force': [250, 16, 64], 'f-bl-travel': [16, 200, 2, 40], 'f-bl-chain': [1800, 100, 25],
    'f-ln-column': [55, 400], 'f-ln-air': [2500], 'f-ln-buoy': [0.060, 80], 'f-sq-cont': [12.0, 1.5, 1.0], 'f-sq-port': [20, 1.0, 4, 2.5], 'f-sq-bern': ['fitting'] },
  { id: 'C', 'f-ai-density': [0.300, 0.00500], 'f-ai-pressure': [850, 0.250], 'f-ai-units': [9.00], 'f-bl-force': [400, 25, 50], 'f-bl-travel': [20, 150, 2, 50], 'f-bl-chain': [1000, 63, 20],
    'f-ln-column': [45, 200], 'f-ln-air': [1500], 'f-ln-buoy': [0.025, 1000], 'f-sq-cont': [30.0, 0.60, 2.5], 'f-sq-port': [30, 0.40, 5, 1.5], 'f-sq-bern': ['port'] },
  { id: 'D', 'f-ai-density': [0.425, 0.00500], 'f-ai-pressure': [640, 0.400], 'f-ai-units': [15.0], 'f-bl-force': [150, 20, 100], 'f-bl-travel': [25, 100, 2, 100], 'f-bl-chain': [2000, 90, 30],
    'f-ln-column': [70, 450], 'f-ln-air': [2200], 'f-ln-buoy': [0.090, 60], 'f-sq-cont': [8.0, 2.5, 0.40], 'f-sq-port': [16, 2.0, 2, 2.0], 'f-sq-bern': ['thumb'] }
];
