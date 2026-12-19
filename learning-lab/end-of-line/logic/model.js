// End of Line: the model (spec A4, A5). Tarnwell Cycles (fictional) is building its first e-MTB, the T-36 (fictional).
// The student is the line's electrical test engineer; Dele Okoro (fictional; they/them), the line lead, asks the
// questions; Tomas Ferrand (fictional; he/him) runs the paint booth. One model bike runs through all six lessons:
// a 10S5P pack of model cells (3.6 V, 4.2 Ah, 70 g, 0.020 Ω: a real cell's ratings, F10, with a model resistance),
// a 1.0 m copper main cable (2.5 or 0.5 mm²), a motor rated at 250 W (F27) with a model 600 W peak and 80%
// efficiency, a 100 kg climb at 3.0 m/s up 15%, a 300 m descent, a 2.326 m wheel (F26), a phone link, GPS and a
// headlight. The physics is OpenStax's (F1, F5–F9, F12–F16, F20–F22, F30–F32, F37, F38), through the kit's
// electric.js; the climb uses circular.js's bankAngleOfGrade (θ = tan⁻¹ grade, as Assist Mode) and g = 9.8 m/s²
// from kinematics.js. Every number below is computed; nothing is typed in as an answer. Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { bankAngleOfGrade } from '../../lesson-kit/circular.js';
import { quantityText } from '../../lesson-kit/quantity.js';
import * as E from '../../lesson-kit/electric.js';

export { G, bankAngleOfGrade, E };
export const { K_COULOMB, C_LIGHT, MU_0, E_CHARGE, H_EV, RESISTIVITY, coulombForce, pointChargeField, fieldFromForce, energyFromVoltage, currentFromCharge, ahToCoulombs,
  ohmVoltage, ohmCurrent, ohmResistance, wireResistance, series, parallel, seriesDrops, parallelCurrents, pack, packInternalResistance, terminalVoltage, powerIV, powerI2R,
  powerV2R, whToJoules, joulesToWh, runTimeHours, inputPower, heightEnergy, wireField, wireForce, coilTorque, faradayEmf, generatorPeakEmf, motorCurrent, pulseRate,
  wavelength, frequencyOf, photonEnergyEv } = E;

// ---------------------------------------------------------------- the story (fictional; A4)
// Plain names (owner, 2026-12-18): the lab is named for its unit, each lesson for its topic; the company, its bike and
// its people stay as the setting.
// The lab's student-facing title: the curriculum's Unit 11 title (owner approved the plain title 2026-12-19).
export const TITLE = 'Electricity and Magnetism';
export const STORY = { company: 'Tarnwell Cycles', bike: 'T-36', xl: 'T-36 XL', lead: 'Dele Okoro', first: 'Dele', painter: 'Tomas Ferrand', painterFirst: 'Tomas',
  report: 'Unit 11 Report', final: 'Unit 11 Final', challenge: 'Unit 11 Challenge' };
// The five disclaimers (spec B6, word for word, straight apostrophes).
export const FICTION_NOTE = 'The company, its people and its bike are fictional. Cell, pack, cable, motor and charging figures are model values for physics, not measurements of any product or recommended settings.';
export const BATTERY_NOTE = "Never open, rebuild, rewire or modify an e-bike battery, charger, motor or speed sensor. Lithium-ion packs can cause fires and electric shock. Charging and battery care follow the maker's instructions, and repairs belong to a trained dealer or mechanic.";
export const LIMIT_NOTE = 'E-bike motors are limited by law (for example 250 W and 25 km/h in the EU). This lab explains why the speed signal matters. It gives no information on changing or getting round those limits, and tampering with a speed sensor is against the rules in many places and can be dangerous.';
export const GUN_NOTE = 'The 100 kV powder gun is industrial equipment operated by trained staff. The numbers are physics, not instructions.';
export const MODEL_NOTE = 'Range, climbing and charging numbers are models, not predictions for any bike or ride.';
export const DISCLAIMERS = [FICTION_NOTE, BATTERY_NOTE, LIMIT_NOTE, GUN_NOTE, MODEL_NOTE];

// Facts the lessons cite (the brief's F-numbers; A4). No maker is named.
export const FACTS = {
  charge: 'OpenStax: “like charges repel, unlike charges attract” (F1). A powder-coating gun charges the powder, and grounded parts on the conveyor create the field that pulls it on (F2); one gun manual’s start-up step checks that conductive parts within 5 m are grounded (F3).',
  gun: 'One manual gun’s output rating is 100 kV, 100 µA, from a negative supply (F4): a maximum rating, not a typical setting.',
  coulomb: 'OpenStax: F = k|q₁q₂| ÷ r², with k = 8.99 × 10⁹ N·m²/C²; charge comes in lumps of e = 1.60 × 10⁻¹⁹ C (F5).',
  field: 'OpenStax: E = F ÷ q, in N/C, and E = kQ ÷ r² around a point charge. Field lines point away from + and toward −, crowd together where the field is strong, and never cross (F6, F7).',
  volt: 'OpenStax: 1 V = 1 J/C: “Voltage is the energy per unit charge.” Two 12 V batteries can move very different amounts of charge. 1 eV = 1.60 × 10⁻¹⁹ J (F8).',
  current: 'OpenStax: I = ΔQ ÷ Δt; “an ampere is one coulomb per second” (F9).',
  ohm: 'OpenStax: V = IR. Materials that obey it are ohmic (F12). R = ρL ÷ A, and a metal’s resistivity rises as it heats up; copper 1.72 × 10⁻⁸ Ω·m, aluminum 2.65 × 10⁻⁸ Ω·m (F13).',
  circuits: 'OpenStax: in series R_s = R₁ + R₂ + …; in parallel 1/R_p = 1/R₁ + 1/R₂ + …, and R_p is below the smallest branch (F14). Terminal voltage = emf − Ir; in series internal resistances add, identical cells in parallel keep their emf and lower it (F15).',
  packs: 'One real cell is rated 3.6 V nominal, 4.2 Ah, 70 g at most (F10). One pack maker’s data sheet: 10S4P, 36 V, 13.4 Ah, 480 Wh, 18 A maximum continuous (F11). Integrated e-bike batteries hold about 360–800 Wh (F17).',
  ul: 'UL 2849 tests a pack by charging and discharging it while watching its voltage, current and temperature, and by overcharging it to 110% of its maximum voltage; fire, rupture, leakage or a shock hazard is a fail (F29).',
  power: 'OpenStax: P = IV = I²R = V²/R; 1 kW·h = 3.6 × 10⁶ J (F16). The EU’s pedal-assist line is a motor of at most 250 W maximum continuous rated power, cut off before 25 km/h (F27).',
  charging: 'One maker’s 750 Wh battery takes about 6 hours on its 4 A charger (F17). A trail-centre station filled a 500 Wh battery in 3 hours, and half of it in the first hour (F19). One trail centre installed 16 free charging points (F18), and E-Enduro races schedule battery changes (F41).',
  wire: 'OpenStax: B = μ₀I ÷ (2πr), μ₀ = 4π × 10⁻⁷ T·m/A. Point your right thumb along the current: your fingers curl the way the field goes (F22).',
  signal: 'The EU rule cuts the motor’s assistance off before 25 km/h (F27). One maker’s system, when it detects a manipulated speed signal, drops into a limp-home mode with reduced output (F25). A speed sensor’s wheel chart lists 2,326 mm for a 29 × 2.3 tire (F26).',
  motor: 'OpenStax: F = IlB sin θ; 1 T = 1 N/(A·m) (F20). τ = NIAB sin θ, and a DC motor reverses its current so the torque keeps one direction (F21). In an e-MTB’s brushless mid-drive, permanent magnets sit in the centre, electromagnets surround them, and transistors switch their polarity (F23).',
  induction: 'OpenStax: emf = −N ΔΦ ÷ Δt, Φ = BA cos θ; Lenz’s law: the induced emf opposes the change (F30). A motor’s back emf is proportional to its angular velocity, so a motor draws more current when it first comes on (F32).',
  generator: 'OpenStax: a generator’s peak emf is NABω, and “a motor becomes a generator when its shaft rotates” (F31). One maker’s hub dynamos for thru-axles are rated 6 V, 3 W (F34). A magazine says “Mid-drive motors aren’t dynamos” and puts a hub motor’s recharging potential “in single digit percentages” (F24).',
  spectrum: 'OpenStax: c = fλ with c = 3.00 × 10⁸ m/s. In order of rising frequency: radio, microwaves, infrared, visible light (400 to 750 nm), ultraviolet, X-rays, gamma rays. Microwave ovens use 2.45 GHz; mobile phones about 1.9 GHz (F37).',
  photon: 'OpenStax: E = hf, h = 4.14 × 10⁻¹⁵ eV·s; visible photons carry 1.63 to 3.26 eV (F38).',
  radios: 'Bluetooth LE uses 40 channels 2 MHz apart from 2.402 to 2.480 GHz, and hops between them (F35). GPS satellites transmit at 1575.42 MHz (F36).'
};

// Sources (spec A11). Maker pages are listed here with their links, never named in prompts or graded text (B6).
export const REFS = [
  ['F1, F5: OpenStax College Physics 2e, §18.3 Coulomb’s Law', 'https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law'],
  ['F2: “Powder Application”, PPG', 'https://www.ppg.com/en-US/industrial-powder/about-powder/powder-application'],
  ['F3: Gema PG 2-A manual', 'https://www.gemapowdercoating.com/fileadmin/documents/User_Manuals/English/Guns/Automatic_Guns/PG2-AX-en.pdf'],
  ['F4: Nordson Encore LT manual', 'https://emanuals.nordson.com/finishing/files/Powder/1626659.pdf'],
  ['F6: OpenStax §18.4 Electric Field: Concept of a Field Revisited', 'https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited'],
  ['F7: OpenStax §18.5 Electric Field Lines: Multiple Charges', 'https://openstax.org/books/college-physics-2e/pages/18-5-electric-field-lines-multiple-charges'],
  ['F8: OpenStax §19.1 Electric Potential Energy: Potential Difference', 'https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference'],
  ['F9: OpenStax §20.1 Current', 'https://openstax.org/books/college-physics-2e/pages/20-1-current'],
  ['F10: Molicel INR-21700-P42A', 'https://www.molicel.com/product/inr-21700-p42a/'],
  ['F11: BMZ CONGER data sheet', 'https://bmz-group.com/media/attachments/2025/06/23/bmz-conger-data-sheet_en.pdf'],
  ['F12: OpenStax §20.2 Ohm’s Law: Resistance and Simple Circuits', 'https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits'],
  ['F13: OpenStax §20.3 Resistance and Resistivity', 'https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity'],
  ['F14: OpenStax §21.1 Resistors in Series and Parallel', 'https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel'],
  ['F15: OpenStax §21.2 Electromotive Force: Terminal Voltage', 'https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage'],
  ['F16: OpenStax §20.4 Electric Power and Energy', 'https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy'],
  ['F17: Bosch eBike Systems, batteries', 'https://www.bosch-ebike.com/en/products/batteries/powertube-compacttube'],
  ['F18: mbr, 19 July 2023', 'https://www.mbr.co.uk/news/electric-bike-charging-points-installed-at-coed-y-brenin-trail-centre-428346'],
  ['F19: E-MOUNTAINBIKE, 24 Feb 2019', 'https://ebike-mtb.com/en/bosch-powerstation-uk/'],
  ['F20: OpenStax §22.7 Magnetic Force on a Current-Carrying Conductor', 'https://openstax.org/books/college-physics-2e/pages/22-7-magnetic-force-on-a-current-carrying-conductor'],
  ['F21: OpenStax §22.8 Torque on a Current Loop: Motors and Meters', 'https://openstax.org/books/college-physics-2e/pages/22-8-torque-on-a-current-loop-motors-and-meters'],
  ['F22: OpenStax §22.9 Magnetic Fields Produced by Currents: Ampere’s Law', 'https://openstax.org/books/college-physics-2e/pages/22-9-magnetic-fields-produced-by-currents-amperes-law'],
  ['F23: Cyclingnews, 14 June 2021', 'https://www.cyclingnews.com/features/how-do-electric-bikes-work'],
  ['F24: Cyclingnews, updated 27 June 2022', 'https://www.cyclingnews.com/features/do-electric-bikes-charge-when-you-pedal'],
  ['F25: Bosch eBike Systems Help Center, error 524001', 'https://www.bosch-ebike.com/en/help-center/error/524001'],
  ['F26: Garmin Edge 830 manual, wheel size chart', 'https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html'],
  ['F27: Regulation (EU) No 168/2013, Art. 2(2)(h)', 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0168'],
  ['F28: 15 U.S.C. § 2085(b)', 'https://www.law.cornell.edu/uscode/text/15/2085'],
  ['F29: UL Standards & Engagement, UL 2849', 'https://ulse.org/news/ul-standards-engagement-e-scooter-e-bike-battery-fires-how-ul-2849-addresses-risk-electrical-shock/'],
  ['F30: OpenStax §23.2 Faraday’s Law of Induction: Lenz’s Law', 'https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law'],
  ['F31: OpenStax §23.5 Electric Generators', 'https://openstax.org/books/college-physics-2e/pages/23-5-electric-generators'],
  ['F32: OpenStax §23.6 Back Emf', 'https://openstax.org/books/college-physics-2e/pages/23-6-back-emf'],
  ['F33: O*NET 51-9124.00, coating, painting and spraying machine operators', 'https://www.onetonline.org/link/summary/51-9124.00'],
  ['F34: SON hub dynamos for thru-axles', 'https://nabendynamo.de/en/products/hub-dynamos/for-thru-axles/'],
  ['F35: Bluetooth SIG, technology overview', 'https://www.bluetooth.com/learn-about-bluetooth/tech-overview/'],
  ['F36: GPS SPS Performance Standard, 5th ed.', 'https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf'],
  ['F37: OpenStax §24.3 The Electromagnetic Spectrum', 'https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum'],
  ['F38: OpenStax §29.3 Photon Energies and the Electromagnetic Spectrum', 'https://openstax.org/books/college-physics-2e/pages/29-3-photon-energies-and-the-electromagnetic-spectrum'],
  ['F41: UCI MTB World Series, what is E-Enduro', 'https://www.ucimtbworldseries.com/news/what-is-e-enduro'],
  ['OpenStax College Physics 2e, chapters 18–24 and 29 (CC BY-NC-SA 4.0), cited only: no text or figures copied', 'https://openstax.org/details/books/college-physics-2e']
];
export const CAREERS = [
  ['Electrical engineers', 'design and test electrical equipment, including other makers’ products (F42). This is your role here.', 'https://www.onetonline.org/link/summary/17-2071.00'],
  ['Electrical and electronic engineering technologists and technicians', 'set up test equipment and test circuitry to engineering instructions (F43).', 'https://www.onetonline.org/link/summary/17-3023.00'],
  ['Coating, painting and spraying machine operators', 'including the “Electrostatic Powder Coating Tech” (F33). This is Tomas’s job.', 'https://www.onetonline.org/link/summary/51-9124.00'],
  ['Bicycle repairers', '“Repair and service bicycles” (F44): the people a rider goes to with an electrical fault.', 'https://www.onetonline.org/link/summary/49-3091.00']
];

// ---------------------------------------------------------------- facts used as numbers (the brief's F#)
export const GUN_V = 100e3, GUN_I = 100e-6;                 // the gun's output rating (F4)
export const CELL = { V: 3.6, Ah: 4.2, g: 70, r: 0.020 };     // a real cell's ratings (F10) with a model internal resistance (A4)
export const REAL = { V: 36, Ah: 13.4, Wh: 480, S: 10, P: 4 };   // a real 10S4P pack (F11)
export const RATED_W = 250, CUT_KMH = 25, US_MPH = 20;      // the EU line (F27); the US definition (F28)
export const CIRC = 2.326;                                  // m, a 29 × 2.3 tire (F26)
export const DYN = { V: 6, W: 3 };                          // a hub dynamo's rating (F34)
export const BLE = { lo: 2.402e9, hi: 2.480e9, step: 2e6, mid: 2.44e9 };   // (F35); the model mid-band (A12)
export const GPS_L1 = 1575.42e6;                            // Hz (F36)
export const VISIBLE_EV = [1.63, 3.26];                     // (F38)

// ---------------------------------------------------------------- model values (A1–A13 and this spec)
export const S = 10, P = 5;                                 // 10S5P (A3)
export const L_CABLE = 1.0, A_THICK = 2.5e-6, A_THIN = 0.5e-6;   // m, m² (A5)
export const PEAK_W = 600;                                  // W (A6)
export const M_RIDE = 100, V_CLIMB = 3.0, GRADE = 0.15, EFF = 0.80;   // (A7, A8)
export const WH_PER_KM = 20;                                // (A9)
export const DESCENT = 300;                                 // m (A10)
export const Q1 = 2.0e-12, Q2 = 3.0e-12, R_GRAIN = 1.0e-3;   // the grains (A1)
export const E_TIP = 2.0e5;                                 // N/C near the gun tip (A1)
export const COIL = { N: 50, A: 20e-4, B: 0.80, side: 0.050, I: 15 };   // the model motor coil
export const GEN = { N: 200, A: 2.0e-3, B: 0.25, w: 40 };   // the model generator coil
export const BACK = { V: 36, emf: 32, R: 0.50 };            // the model back-emf case
export const TEST_COIL = { N: 100, dPhi: 4.0e-5, dt: 0.010 };   // the test coil
export const LED_NM = 450;                                  // the model blue LED (A12)
export const XL_P = 6;                                      // the T-36 XL: 10S6P (challenge)

// ---------------------------------------------------------------- the model's numbers (A5, A10)
const kmh = x => x / 3.6, mph = x => x * 0.44704;
export const sinGrade = grade => Math.sin(bankAngleOfGrade(grade) * Math.PI / 180);
export const climbPower = (m, v, grade, g = G) => m * g * v * sinGrade(grade);      // P = m·g·v·sin θ, θ = tan⁻¹ grade (Units 4 and 7)
export const packOf = (s, p) => ({ ...pack(CELL.V, CELL.Ah, s, p, CELL.r), cells: s * p, kg: s * p * CELL.g / 1000 });
export const PACK = packOf(S, P);
PACK.C = ahToCoulombs(PACK.Ah); PACK.J = whToJoules(PACK.Wh);
const currentOf = (W, V) => W / V;                          // P = IV → I = P ÷ V
export const I_PEAK = currentOf(PEAK_W, PACK.V), I_RATED = currentOf(RATED_W, PACK.V);
export const V_TERM = terminalVoltage(PACK.V, I_PEAK, PACK.r);
export const R_THICK = wireResistance(RESISTIVITY.copper, L_CABLE, A_THICK), R_THIN = wireResistance(RESISTIVITY.copper, L_CABLE, A_THIN);
export const P_CLIMB = climbPower(M_RIDE, V_CLIMB, GRADE), P_ELEC = inputPower(RATED_W, EFF), I_CLIMB = P_ELEC / PACK.V;
export const E_DESC_J = heightEnergy(M_RIDE, DESCENT), E_DESC_WH = joulesToWh(E_DESC_J);
export const F_PULSE = pulseRate(kmh(CUT_KMH), CIRC), F_US = pulseRate(mph(US_MPH), CIRC);
export const F_LED = frequencyOf(LED_NM * 1e-9), EV_LED = photonEnergyEv(F_LED);
export const B_CABLE = wireField(I_PEAK, 0.010);
export const CLIMB_H = 300, SLOPE_LEN = CLIMB_H / sinGrade(GRADE), CLIMB_T = SLOPE_LEN / V_CLIMB, CLIMB_WH = P_ELEC * CLIMB_T / 3600;   // the Engineer climb
export const XL = packOf(10, XL_P), M_XL = M_RIDE + (XL.kg - PACK.kg);
export const XL_CLIMB = climbPower(M_XL, V_CLIMB, GRADE), XL_DESC_WH = joulesToWh(heightEnergy(M_XL, DESCENT));
export const STATION_W = 500 / 3;                           // the trail-centre station's average (F19)
export const CHANNELS = Math.round((BLE.hi - BLE.lo) / BLE.step) + 1;
export { kmh, mph };

// ---------------------------------------------------------------- the worked examples (A6): never a question's numbers
export const WORKED = {
  L1: { coulomb: { q: E_CHARGE, r: 0.530e-10 }, field: { q: 2.0e-12, r: 2.0e-3 }, energy: { q: 5.0, V: 3.6 } },
  L2: { current: { Q: 720, t: 4.00 }, ohm: { V: 24, R: 5.0 }, res: { L: 2.0, A: 1.0e-6 } },
  L3: { net: { V: 12.0, R: [1.00, 6.00, 13.0] }, pack: { s: 13, p: 3 }, term: { emf: 12, I: 10, r: 0.10 } },
  L4: { current: { P: 500, V: 48 }, heat: { I: 10, R: 0.050 }, energy: { Wh: 500 }, range: { Wh: 500, use: 25 }, eff: { out: 220, e: 0.80 } },
  L5: { force: { I: 20.0, L: 0.0500, B: 1.50 }, wire: { I: 10, r: 0.020 }, faraday: { r: 0.0600, B0: 0.0500, B1: 0.250, dt: 0.100 }, gen: { N: 200, r: 0.0500, B: 1.25, w: 104.7 } },
  L6: { phone: { f: 1.9e9 }, light: { nm: 600 } }
};

// ---------------------------------------------------------------- what each bench states beside it (B3), and what the model leaves out (A5)
export const MODEL_LINES = {
  paint: 'grains are point charges (model) · k = 8.99 × 10⁹ N·m²/C² · the frame is a grounded conductor · lines drawn from the model',
  harness: 'copper ρ = 1.72 × 10⁻⁸ Ω·m, aluminum 2.65 × 10⁻⁸ Ω·m at 20 °C · DC · connectors left out',
  pack: 'Model cell 3.6 V, 4.2 Ah, 70 g, 0.020 Ω · DC circuit · connectors and controller left out',
  power: 'Model cell 3.6 V, 4.2 Ah, 0.020 Ω · 80% efficient motor (model) · drag and rolling left out · g = 9.8 m/s² · 10–30 Wh/km is a model use rate',
  motor: 'model coil · one magnet pulse per wheel turn · a straight wire’s field, B = μ₀I ÷ 2πr',
  descent: 'Ceiling only: m·g·h. The loss shapes are illustrative, not computed.',
  radio: 'c = 3.00 × 10⁸ m/s · h = 4.14 × 10⁻¹⁵ eV·s · each step on the axis is ten times'
};
export const LEAVES_OUT = 'Left out: cell voltage changing with charge, temperature and age; the controller and its current limits; real motors’ many coils; drag and rolling on the climb; every loss on the descent; the sensor’s electronics; air’s effect on c; real LED spectra.';

// ---------------------------------------------------------------- "no number before its question" (B3)
// Each bench's readings are checked against these items (logic/unlock.js): a reading that would give an unanswered
// item's answer shows "answer the question to unlock this reading" until that item is answered (or revealed).
export const UNLOCK = {
  paint: ['pt-force', 'pt-double', 'pt-field-calc', 'pt-field-force', 'kc-pt-1', 'kc-pt-3'],
  harness: ['hn-res-thick', 'hn-res-thin', 'hn-res-al', 'hn-res-long', 'hn-ohm-v'],
  pack: ['pk-v', 'pk-ah', 'pk-wh', 'pk-mass', 'pk-int-r', 'pk-sag', 'pk-cell-i', 'pk-real-wh', 'pk-real-cell', 'kc-pk-3'],
  network: ['pk-ser-req', 'pk-ser-i', 'pk-ser-v', 'pk-par-req', 'pk-par-i', 'pk-par-total', 'kc-pk-1', 'kc-pk-2'],
  power: ['pw-rated-i', 'pw-peak-i', 'pw-pack-heat', 'pw-cable-thick', 'pw-cable-thin', 'pw-climb-mech', 'pw-rider', 'pw-motor-elec', 'pw-motor-i', 'pw-range', 'pw-runtime', 'kc-pw-3', 'kc-pw-4'],
  motor: ['mt-cable-b', 'mt-cable-2cm', 'mt-sensor-hz', 'mt-sensor-t', 'mt-force', 'mt-force-angle', 'mt-torque', 'mt-faraday', 'mt-backemf', 'mt-gen-peak', 'mt-regen-wh', 'mt-regen-pct', 'kc-mt-1', 'kc-mt-2'],
  radio: ['rd-ble-lambda', 'rd-gps-lambda', 'rd-led-f', 'rd-photon', 'rd-ble-photon', 'kc-rd-1', 'kc-rd-3']
};

// ---------------------------------------------------------------- helpers
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
// A number as shown: exact to four decimals as it is, otherwise three significant figures; − for minus.
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
export const C0 = x => Math.round(x).toLocaleString('en-US').replace('-', '−');
// A quantity as shown: 1000 and more with a comma; everything else the kit's rule (three figures, or exact to two decimals).
export const Q = (x, unit) => (Math.abs(x) >= 1000 ? `${Number(x.toPrecision(3)).toLocaleString('en-US')} ${unit}` : quantityText(x, unit));
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
// 3.2e-6 → "3.2 × 10⁻⁶"
export const sci = (x, fig = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${Number(m.toPrecision(fig))} × 10${String(e).split('').map(c => SUP[c]).join('')}`; };
// "an" before 8, 11, 18 and 80 (B7 #11): any number read aloud starting "eight", "eleven" or "eighteen".
export const an = x => (/^(8|11(?![\d])|11\.|18(?![\d])|18\.)/.test(String(x).replace(/^[^\d]*/, '')) ? 'an' : 'a');
export const An = x => (an(x) === 'an' ? 'An' : 'A');
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7; A10.1's rules and order)
export const P_PT = [1, 2, 3].flatMap(a => [1, 2, 4].flatMap(b => [0.5, 1.0, 1.5, 2.0].map(r => [a, b, r])));              // pC, pC, mm: 36
export const P_HN = [12, 24, 36, 48].flatMap(V => [2, 3, 4, 6, 8, 12].map(R => [V, R]));                                 // V, Ω: 24
export const P_PK = [7, 10, 13, 14].flatMap(s => [2, 3, 4, 5, 6].map(p => [s, p]));                                       // S, P: 20
export const P_PW = [150, 250, 350, 500, 600, 750].flatMap(W => [24, 36, 48].map(V => [W, V]));                          // W, V: 18
export const P_MT = [5, 10, 15, 20].flatMap(I => [0.5, 1, 2, 4].map(r => [I, r]));                                       // A, cm: 16
export const P_RD = [0.5, 0.9, 1.2, 1.5, 1.8, 2.0, 2.4, 2.5, 3.0, 5.0, 5.8].map(f => [f]);                                 // GHz: 11

// ---------------------------------------------------------------- the final's rounds (spec A7)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-pt-force': [{ a: 4, b: 3, r: 1.5 }, { a: 2, b: 5, r: 2.5 }, { a: 6, b: 1, r: 1.2 }, { a: 3, b: 3, r: 2.0 }][i],
  'f-pt-energy': [{ q: 3.0, V: 36 }, { q: 5.0, V: 48 }, { q: 12, V: 3.6 }, { q: 2.0, V: 42 }][i],
  'f-hn-ohm': [{ V: 36, R: 9.0 }, { V: 48, R: 16 }, { V: 24, R: 3.2 }, { V: 12, R: 1.5 }][i],
  'f-hn-res': [{ L: 2.0, A: 1.5 }, { L: 0.80, A: 4.0 }, { L: 1.2, A: 0.75 }, { L: 3.0, A: 2.5 }][i],
  'f-pk-eq': [{ a: 10, b: 40 }, { a: 12, b: 4.0 }, { a: 45, b: 30 }, { a: 14, b: 35 }][i],
  'f-pk-pack': [{ s: 13, p: 4 }, { s: 7, p: 3 }, { s: 14, p: 5 }, { s: 10, p: 3 }][i],
  'f-pw-current': [{ W: 500, V: 36 }, { W: 350, V: 48 }, { W: 720, V: 36 }, { W: 450, V: 24 }][i],
  'f-pw-climb': [{ out: 300, e: 0.80 }, { out: 240, e: 0.75 }, { out: 180, e: 0.90 }, { out: 270, e: 0.85 }][i],
  'f-mt-field': [{ I: 12, r: 1.5 }, { I: 25, r: 2.0 }, { I: 8.0, r: 0.80 }, { I: 30, r: 4.0 }][i],
  'f-mt-emf': [{ N: 50, phi: 60, ms: 20 }, { N: 200, phi: 15, ms: 10 }, { N: 120, phi: 25, ms: 15 }, { N: 80, phi: 45, ms: 30 }][i],
  'f-rd-lambda': [{ f: 868e6, label: '868 MHz' }, { f: 5.8e9, label: '5.8 GHz' }, { f: 1.2e9, label: '1.2 GHz' }, { f: 3.5e9, label: '3.5 GHz' }][i],
  'f-rd-photon': [{ nm: 620 }, { nm: 410 }, { nm: 530 }, { nm: 700 }][i]
}));
