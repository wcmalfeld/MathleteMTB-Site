// Good Vibrations: the model (spec A5). Halden Test Works (fictional) runs a
// test day on one bike. The student is the test technician; Noor Castell
// (fictional; they/them), the test engineer, asks the questions; Teo
// (fictional; he/him) rides. The fork's front end is a spring and a mass
// (A1, A2), as OpenStax models a car's suspension (F3); the same bike's wheel
// gives the spokes (A5) and the freehub (A6). The physics is OpenStax's (F1–F12),
// through the kit's waves.js. The real bike data is one study's accelerometers
// (F13, F14), used as context; sag is F15's method only (no targets); spoke
// pitch is F16 and F17; engagement points are F18 and F19 (no maker named).
// Model values (spec A4, A5): 40 kg on 10,000 N/m with 160 mm of travel; a
// 30 mm bounce; a damper that keeps 40% of the energy each cycle; bumps 1.0 m
// apart; a spoke 0.29 m long at 1,000 N and 0.0250 kg/m; a 2.30 m wheel; hubs
// of 36 and 54 points; one hub at 1.0 × 10⁻⁶ W/m² at the listener; a pass at
// 10 m/s. Sound at 343 m/s (F10). g = 9.8 m/s² (the kit's kinematics.js).
// Every number below is computed; nothing is typed in as an answer. Pure; no DOM.

import { G } from '../../lesson-kit/kinematics.js';
import { quantityText } from '../../lesson-kit/quantity.js';
import { SPEED_OF_SOUND_20C, I0, springForce, springRate, staticCompression, sagPercent, angularFrequency, period, frequency, positionAt, velocityAt, accelerationAt,
  maxAcceleration, springEnergy, maxSpeed, kineticAt, energyAfterCycles, amplitudeAfterCycles, drivingFrequency, drivingPeriod, resonanceSpeed, drivenAmplitude,
  waveSpeed, stringWaveSpeed, harmonicFrequency, harmonicWavelength, nodeCount, superpose, engagementAngle, turnsPerSecond, clickFrequency, decibels,
  intensityFromDecibels, dopplerSource } from '../../lesson-kit/waves.js';

export { G, SPEED_OF_SOUND_20C, I0, springForce, springRate, staticCompression, sagPercent, angularFrequency, period, frequency, positionAt, velocityAt, accelerationAt,
  maxAcceleration, springEnergy, maxSpeed, kineticAt, energyAfterCycles, amplitudeAfterCycles, drivingFrequency, drivingPeriod, resonanceSpeed, drivenAmplitude,
  waveSpeed, stringWaveSpeed, harmonicFrequency, harmonicWavelength, nodeCount, superpose, engagementAngle, turnsPerSecond, clickFrequency, decibels,
  intensityFromDecibels, dopplerSource };

// ---------------------------------------------------------------- the story (fictional; A4)
export const STORY = { team: 'Halden Test Works', engineer: 'Noor Castell', first: 'Noor', rider: 'Teo', report: 'Test Sheet', final: 'Ride Tester' };
// The disclaimers (spec B6, word for word, straight apostrophes).
export const SETUP_NOTE = "Spring rates, sag, masses and hub figures here are model numbers for physics. They aren't recommended settings, and the lab gives no suspension or wheel setup advice.";
export const MECHANIC_NOTE = "Never adjust a real fork, shock or wheel from this lab; that work belongs to a trained mechanic following the maker's instructions.";
export const RIDING_NOTE = 'Riding speeds over bumps are model values for the physics, not riding advice.';
export const SOUND_NOTE = "Sound levels are given for context. This isn't hearing-health advice.";
export const TEAM_NOTE = 'The team and its people are fictional.';
export const DISCLAIMERS = [SETUP_NOTE, MECHANIC_NOTE, RIDING_NOTE, SOUND_NOTE, TEAM_NOTE];
// The truing caution (from F16), on the spoke bench and the Test Sheet (spec B6).
export const TRUING_NOTE = "Spoke pitch here is physics. A wheel isn't trued by matching notes; that's a trained mechanic's job.";
// The label students see (brief §7, spec A4).
export const FICTION_NOTE = 'The team and its people are fictional. Spring rates, masses, bump spacings and hub figures are model values for physics, not measurements of any product or recommended settings.';
// Beside each "Hear it" button (spec B3).
export const HEAR_NOTE = 'Optional. Turn your volume down first.';
// Stated beside the benches (spec B3).
export const MODEL_LINES = {
  bounce: 'Model front 40 kg · spring 10,000 N/m, a model value · travel 160 mm · no damping on this bench · g = 9.8 m/s²',
  bumps: 'Model front 40 kg on 10,000 N/m · bumps evenly spaced (model) · the curve’s shape is the standard driven-oscillator model (“model shape”), drawn for its shape only · damping by type, with the model damper keeping 40% of the energy each cycle',
  spokes: 'Model spoke: a string fixed at both ends, 0.0250 kg per metre (model) · v = √(T ÷ μ) · the drawing swings far slower than a real spoke',
  buzz: 'Model wheel 2.30 m or 2.20 m around · one click per engagement point per turn, coasting · sound at 343 m/s (OpenStax, 20 °C air) · the clicks are slowed down on screen',
  pass: 'A rider passing a listener at rest in still air, in a straight line · sound at 343 m/s · one hub at 1.0 × 10⁻⁶ W/m² at the listener (model) · intensities add'
};
// What the model leaves out (spec A5), said beside the benches.
export const LEAVES_OUT = 'Left out: air springs’ rising rate, the fork’s friction, the tire’s own spring, the rear suspension, the rider’s arms and legs (which damp a lot), uneven bumps, the spoke’s own stiffness and the rim’s flex, pawl phasing in real hubs, wind, and how loudness falls with distance.';

// Real context (the brief's verified facts, F#; spec A4). The study is a source; no maker is named.
export const SPRING_FACT = 'OpenStax: Hooke’s law, F = −kx, with k in newtons per metre; “the larger the force constant, the greater the restoring force, and the stiffer the system”. The minus sign means the force opposes the displacement (F1). f = 1/T, and 1 Hz is one cycle per second (F2).';
export const SHM_FACT = 'OpenStax: for a mass on a spring, T = 2π√(m/k) and f = (1/2π)√(k/m), whatever the amplitude; x(t) = X cos(2πt/T). Its own example is a car’s suspension: 900 kg on k = 6.53 × 10⁴ N/m bounces at about 1.36 Hz (F3).';
export const ENERGY_FACT = 'OpenStax: ½mv² + ½kx² stays constant, equal to ½kX², so v_max = X√(k/m) (F4).';
export const SAG_FACT = 'A magazine’s method: “Sag is how far your mountain bike sinks into its travel under your weight, while static.” For a fork, divide the sag by the fork’s travel and multiply by 100 (F15). The lab uses the method only, never a target.';
export const DAMP_FACT = 'OpenStax: underdamped motion overshoots and dies away; critically damped motion returns “as quickly as possible to its equilibrium position”; overdamped motion creeps back. Its example of damping is a car’s shock absorbers (F5).';
export const RESONANCE_FACT = 'OpenStax: a driven system responds most at its natural frequency (resonance); “the less the damping, the narrower the resonance”; for small oscillations “such as in a car’s suspension system… you want heavy damping”; “Speed bumps and gravel roads prove that even a car’s suspension system is not immune to resonance.” (F6)';
export const STUDY_FACT = 'The study: researchers put triaxial accelerometers on a mountain bike and its rider, sampling 128 times a second, on a cross-country lap. The vibration differed by where it was measured (F13). The 29-inch bike lapped faster than the 26-inch despite more vibration, with no difference in power or heart rate (F14). It’s named as the source of the data, not as advice on wheels.';
export const WAVE_FACT = 'OpenStax: v = fλ “holds for all types of waves”. In a transverse wave the disturbance is across the wave’s direction; in a longitudinal wave, along it. Amplitude doesn’t change a wave’s speed (F7).';
export const STANDING_FACT = 'OpenStax: waves that meet add (constructive) or cancel (destructive). On a string fixed at both ends, λ₁ = 2L, f₁ = v ÷ 2L, f₂ = 2f₁ and f₃ = 3f₁, with nodes and antinodes; “The greater the tension, the greater v_w is and the higher the frequencies.” (F8)';
export const SPOKE_FACT = 'A spoke as a string: “The resulting musical pitch is higher if a spoke is tighter” (F16). Its fundamental is F₁ = [1/(2L)]√(T/m), so “the fundamental frequency of a spoke increases only as the square root of tension” (F17). The same page warns against truing a wheel by matching pitch (F16).';
export const SOUND_FACT = 'OpenStax: sound is a disturbance of matter; compressions and rarefactions “move out as longitudinal pressure waves” (F9). Sound travels at 343 m/s in 20 °C air (331 m/s at 0 °C); people hear about 20 to 20,000 Hz; “Perception of frequency is called pitch.” (F10)';
export const HUB_FACT = 'Freehubs: the engagement angle is 360° divided by the number of engagement points: “36 POINTS OF ENGAGEMENT = 10º” (F18). One maker’s hubs come “with between 18 and 54 points of engagement”, and the pawls give “the characteristic clicking sound” (F19).';
export const DB_FACT = 'OpenStax: β = 10 log₁₀(I ÷ I₀), with I₀ = 10⁻¹² W/m². Doubling the intensity adds 3.0 dB; ten times adds 10.0 dB. Normal conversation is about 60 dB and busy traffic about 70 dB (F11).';
export const DOPPLER_FACT = 'OpenStax: a moving source is heard at f_obs = f_s × v_w ÷ (v_w ∓ v_s), minus when it approaches. Its worked example: a 150 Hz horn at 35.0 m/s is heard at 167 Hz coming and 136 Hz going away (F12).';

// Sources (spec A11). The maker's page is described, not named or linked (B7 #12).
export const REFS = [
  ['F1: OpenStax College Physics 2e, §16.1 Hooke’s Law: Stress and Strain Revisited', 'https://openstax.org/books/college-physics-2e/pages/16-1-hookes-law-stress-and-strain-revisited'],
  ['F2: OpenStax College Physics 2e, §16.2 Period and Frequency in Oscillations', 'https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations'],
  ['F3: OpenStax College Physics 2e, §16.3 Simple Harmonic Motion: A Special Periodic Motion', 'https://openstax.org/books/college-physics-2e/pages/16-3-simple-harmonic-motion-a-special-periodic-motion'],
  ['F4: OpenStax College Physics 2e, §16.5 Energy and the Simple Harmonic Oscillator', 'https://openstax.org/books/college-physics-2e/pages/16-5-energy-and-the-simple-harmonic-oscillator'],
  ['F5: OpenStax College Physics 2e, §16.7 Damped Harmonic Motion', 'https://openstax.org/books/college-physics-2e/pages/16-7-damped-harmonic-motion'],
  ['F6: OpenStax College Physics 2e, §16.8 Forced Oscillations and Resonance', 'https://openstax.org/books/college-physics-2e/pages/16-8-forced-oscillations-and-resonance'],
  ['F7: OpenStax College Physics 2e, §16.9 Waves', 'https://openstax.org/books/college-physics-2e/pages/16-9-waves'],
  ['F8: OpenStax College Physics 2e, §16.10 Superposition and Interference', 'https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference'],
  ['F9: OpenStax College Physics 2e, §17.1 Sound', 'https://openstax.org/books/college-physics-2e/pages/17-1-sound'],
  ['F10: OpenStax College Physics 2e, §17.2 Speed of Sound, Frequency, and Wavelength', 'https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength'],
  ['F11: OpenStax College Physics 2e, §17.3 Sound Intensity and Sound Level', 'https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level'],
  ['F12: OpenStax College Physics 2e, §17.4 Doppler Effect and Sonic Booms', 'https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms'],
  ['F13, F14: P. W. Macdermid, P. W. Fink, S. R. Stannard, “Transference of 3D accelerations during cross country mountain biking”, Journal of Biomechanics 47(8):1829–1837 (2014), abstract on PubMed', 'https://pubmed.ncbi.nlm.nih.gov/24735505/'],
  ['F15: F. Anderson, “How to set your suspension sag…”, BikeRadar, 20 Nov 2024 (the method only)', 'https://www.bikeradar.com/advice/workshop/how-to-set-your-suspension-sag'],
  ['F16: J. Allen, “Check Spoke Tension by Ear”, Sheldon Brown', 'https://www.sheldonbrown.com/spoke-pitch.html'],
  ['F17: J. Allen, “Spoke pitch equation”', 'https://bikexprt.com/bicycle/pitcheqn.htm'],
  ['F19: P. Norman, “Freehubs: everything you need to know”, BikeRadar, 4 Aug 2023', 'https://www.bikeradar.com/advice/buyers-guides/freehubs']
];
export const MAKER_REFS = ['F18: one maker’s engagement-angle page (360° ÷ the engagement points; “36 points of engagement = 10°”)'];
export const CAREERS = [
  ['Mechanical engineering technologists and technicians', '“Test machines, components, materials, or products to determine characteristics such as performance”; “Analyze test results in relation to design or rated specifications and test objectives”.', 'https://www.onetonline.org/link/summary/17-3027.00'],
  ['Mechanical engineers', '“Conduct research that tests or analyzes the feasibility, design, operation, or performance of equipment”.', 'https://www.onetonline.org/link/summary/17-2141.00'],
  ['Bicycle repairers', '“Repair and service bicycles”.', 'https://www.onetonline.org/link/summary/49-3091.00']
];

// ---------------------------------------------------------------- the given values (A5)
export const M_FRONT = 40, K_FORK = 10000, TRAVEL_MM = 160;          // kg, N/m, mm (A1, A2)
export const X_BOUNCE = 0.030;                                        // m: a 30 mm bounce (spec model value)
export const KEEP = 0.40;                                             // share of the energy a bounce keeps each cycle (A3)
export const D_BUMP = 1.0;                                            // m (A4)
export const M_HEAVY = 60, K_STIFF = 15000;                           // kg, N/m: the "what if" items (spec model values)
export const L_SPOKE = 0.29, T_SPOKE = 1000, MU_SPOKE = 0.0250;       // m, N, kg/m (A5)
export const CIRC = 2.30, POINTS = [36, 54];                          // m (A6); engagement points (F18, F19)
export const V_COAST = 5.0, V_FAST = 10;                              // m/s: coasting past the bench, and the pass
export const I_HUB = 1.0e-6;                                          // W/m²: one hub at the listener (model)
export const V_SOUND = SPEED_OF_SOUND_20C;                            // 343 m/s (F10)

// ---------------------------------------------------------------- the model's numbers (A5, A10)
export const FORK = { x0: staticCompression(M_FRONT, K_FORK), T: period(M_FRONT, K_FORK), f: frequency(M_FRONT, K_FORK), w: angularFrequency(M_FRONT, K_FORK) };
FORK.sagMm = FORK.x0 * 1000; FORK.sagPct = sagPercent(FORK.sagMm, TRAVEL_MM);
FORK.force = Math.abs(springForce(K_FORK, X_BOUNCE)); FORK.E = springEnergy(K_FORK, X_BOUNCE); FORK.vmax = maxSpeed(X_BOUNCE, K_FORK, M_FRONT); FORK.amax = maxAcceleration(K_FORK, X_BOUNCE, M_FRONT);
FORK.heavyT = period(M_HEAVY, K_FORK);
export const BUMPS = { vRes: resonanceSpeed(FORK.f, D_BUMP), vResStiff: resonanceSpeed(frequency(M_FRONT, K_STIFF), D_BUMP), E2: energyAfterCycles(FORK.E, KEEP, 2), X2mm: amplitudeAfterCycles(X_BOUNCE * 1000, KEEP, 2) };
export const SPOKE = { v: stringWaveSpeed(T_SPOKE, MU_SPOKE), lambda1: harmonicWavelength(1, L_SPOKE) };
SPOKE.f1 = harmonicFrequency(1, SPOKE.v, L_SPOKE); SPOKE.f3 = harmonicFrequency(3, SPOKE.v, L_SPOKE); SPOKE.tight = harmonicFrequency(1, stringWaveSpeed(4 * T_SPOKE, MU_SPOKE), L_SPOKE);
export const HUB = { rev: turnsPerSecond(V_COAST, CIRC), c54: clickFrequency(54, V_COAST, CIRC), c36: clickFrequency(36, V_COAST, CIRC), c54fast: clickFrequency(54, V_FAST, CIRC), angle54: engagementAngle(54) };
HUB.lambda = V_SOUND / HUB.c54; HUB.db1 = decibels(I_HUB); HUB.db2 = decibels(2 * I_HUB); HUB.db10 = decibels(10 * I_HUB);
HUB.dopApp = dopplerSource(HUB.c54fast, V_FAST, true); HUB.dopRec = dopplerSource(HUB.c54fast, V_FAST, false);
// Values a prompt shows rounded (spec A7): the keys after them are computed from these.
export const SHOWN = { T: 0.3974, f: 2.52, f1: 344.8, rev: 2.174, c54: 117.4, c54fast: 234.8, sag: 39.2, lambda1: 0.58, E: 4.5 };

// ---------------------------------------------------------------- the worked examples (A6): never a question's numbers
export const WORKED = {
  L1: { force: { k: 12000, x: 0.020 }, period: { m: 30, k: 12000 }, energy: { k: 12000, x: 0.020 } },
  L2: { drive: { v: 6.0, d: 2.0 }, res: { f: 2.0, d: 1.5 }, damp: { E: 6.0, keep: 0.50, n: 2 } },
  L3: { wave: { f: 440, lambda: 0.50 }, string: { T: 900, mu: 0.0100 }, standing: { L: 0.25, v: 180 } },
  L4: { lambda: { f: 686 }, clicks: { points: 24, rev: 4.0 }, db: { I: 1.0e-8 }, dop: { f: 150, vs: 35.0, vw: 340 } }
};

// ---------------------------------------------------------------- helpers
const group = t => t.replace(/(^|[^\d.])(\d{5,})(?!\d)/g, (mm, a, d) => a + d.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
const sf3 = v => (Math.abs(v) >= 1000 ? String(Number(v.toPrecision(3))) : v.toPrecision(3));
// A number as shown: exact to four decimals as it is, otherwise three significant figures; − for minus.
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return group((e ? String(Math.round(v * 1e4) / 1e4) : sf3(v)).replace('-', '−')); };
export const N1 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(1).replace('-', '−');
export const N2 = x => (Math.abs(x) < 1e-12 ? 0 : x).toFixed(2).replace('-', '−');
// Thousands with a comma in prose ("10,000 N/m"), as the spec writes them.
export const C0 = x => Math.round(x).toLocaleString('en-US').replace('-', '−');
// A quantity as shown: 1000 and more to the whole unit with a comma; everything else the kit's rule.
export const Q = (x, unit) => (Math.abs(x) >= 1000 ? `${C0(x)} ${unit}` : group(quantityText(x, unit)));
export const sig3 = x => Number(x.toPrecision(3));
// A small intensity in scientific notation: 3.2e-6 → "3.2 × 10⁻⁶".
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = x => { const e = Math.floor(Math.log10(x) + 1e-9), m = x / 10 ** e; return `${Number(m.toPrecision(3))} × 10${String(e).split('').map(c => SUP[c]).join('')}`; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A7, A10.1: the same rules and order)
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
export const P_BN = range(30, 60, 5).flatMap(m => range(6000, 16000, 2000).map(k => [m, k]));                                          // p-bn-period: 42
export const P_BM = range(0.5, 2.0, 0.25).flatMap(d => range(2, 8, 1).map(v => [d, v]));                                              // p-bm-drive: 49
export const P_SW = range(0.24, 0.32, 0.02).flatMap(L => range(800, 1400, 200).flatMap(T => [0.020, 0.025].map(mu => [L, T, mu])));  // p-sw-f1: 40
export const P_FH = [18, 24, 36, 54].flatMap(p => range(2, 12, 2).flatMap(v => [2.20, 2.30].map(C => [p, v, C])));                    // p-fh-clicks: 48

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-bn-k': [{ F: 450, x: 0.030 }, { F: 720, x: 0.060 }, { F: 400, x: 0.025 }, { F: 990, x: 0.055 }][i],
  'f-bn-period': [{ m: 45, k: 12000 }, { m: 25, k: 8000 }, { m: 60, k: 12000 }, { m: 50, k: 18000 }][i],
  'f-bn-energy': [{ k: 12000, X: 0.025 }, { k: 8000, X: 0.040 }, { k: 15000, X: 0.022 }, { k: 10000, X: 0.035 }][i],
  'f-bm-drive': [{ d: 1.2, v: 4.2 }, { d: 0.75, v: 4.5 }, { d: 1.5, v: 3.3 }, { d: 0.90, v: 6.3 }][i],
  'f-bm-res': [{ m: 40, k: 12000, d: 1.2 }, { m: 50, k: 10000, d: 0.80 }, { m: 30, k: 14000, d: 1.1 }, { m: 45, k: 9000, d: 1.5 }][i],
  'f-bm-damp': [{ E: 8.0, r: 0.5, n: 3 }, { E: 5.0, r: 0.3, n: 2 }, { E: 10, r: 0.7, n: 2 }, { E: 4.0, r: 0.25, n: 2 }][i],
  'f-sw-speed': [{ f: 320, lambda: 0.50 }, { f: 275, lambda: 0.60 }, { f: 450, lambda: 0.40 }, { f: 360, lambda: 0.75 }][i],
  'f-sw-f1': [{ L: 0.28, T: 900, mu: 0.0250 }, { L: 0.30, T: 1100, mu: 0.0250 }, { L: 0.26, T: 1000, mu: 0.0220 }, { L: 0.32, T: 1200, mu: 0.0270 }][i],
  'f-sw-interf': [{ a: 4.0, b: 2.5, inStep: true }, { a: 3.5, b: 1.5, inStep: false }, { a: 2.2, b: 1.8, inStep: true }, { a: 5.0, b: 3.0, inStep: false }][i],
  'f-fh-clicks': [{ p: 36, v: 6.0, C: 2.30 }, { p: 54, v: 4.0, C: 2.20 }, { p: 24, v: 8.0, C: 2.30 }, { p: 40, v: 5.5, C: 2.25 }][i],
  'f-fh-db': [{ I: 3.2e-6 }, { I: 2.5e-7 }, { I: 5.0e-8 }, { I: 4.0e-5 }][i],
  'f-fh-dop': [{ f: 200, vs: 12, app: true }, { f: 180, vs: 8.0, app: false }, { f: 250, vs: 15, app: true }, { f: 150, vs: 10, app: false }][i]
}));
