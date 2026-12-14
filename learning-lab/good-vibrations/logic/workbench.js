// Good Vibrations: Math Workbench content, one card per key idea (simple: the
// idea, plain words, the formula, the symbols, an example, the test bike;
// advanced: the full statement, the steps, properties and common errors),
// following the spec's A6 explanations. Worked numbers come from the model,
// and the examples use the worked examples' numbers (A6), never a question's:
// 12,000 N/m squashed 20 mm (240 N, 2.4 J); 30 kg on 12,000 N/m (0.314 s,
// 3.18 Hz); 6.0 m/s over 2.0 m (3.0 Hz); 2.0 Hz over 1.5 m (3.0 m/s); 6.0 J
// keeping 50% (1.5 J); 440 Hz × 0.50 m (220 m/s); 900 N on 0.0100 kg/m
// (300 m/s); 0.25 m at 180 m/s (360 Hz); 686 Hz in air (0.500 m); 24 points
// at 4.0 turns a second (96 Hz); 1.0 × 10⁻⁸ W/m² (40 dB); OpenStax's horn
// (167 and 136 Hz). Shown by the shared Algebra 1 workbench
// (dream-line-project/components/labs.js).

import { WORKED, springForce, springEnergy, period, frequency, drivingFrequency, resonanceSpeed, energyAfterCycles, waveSpeed, stringWaveSpeed, harmonicFrequency,
  V_SOUND, decibels, dopplerSource, N, C0, sci } from './model.js';

const Wk = (title, simple, advanced) => ({ title, contextLabel: 'On the test bike', simple, advanced });
const { L1, L2, L3, L4 } = WORKED;
const fW = Math.abs(springForce(L1.force.k, L1.force.x)), eW = springEnergy(L1.energy.k, L1.energy.x), tW = period(L1.period.m, L1.period.k), frW = frequency(L1.period.m, L1.period.k);
const dW = drivingFrequency(L2.drive.v, L2.drive.d), rW = resonanceSpeed(L2.res.f, L2.res.d), damW = energyAfterCycles(L2.damp.E, L2.damp.keep, L2.damp.n);
const wvW = waveSpeed(L3.wave.f, L3.wave.lambda), sW = stringWaveSpeed(L3.string.T, L3.string.mu), hW = harmonicFrequency(1, L3.standing.v, L3.standing.L);
const lW = V_SOUND / L4.lambda.f, cW = L4.clicks.points * L4.clicks.rev, dbW = decibels(L4.db.I), dApp = dopplerSource(L4.dop.f, L4.dop.vs, true, L4.dop.vw), dRec = dopplerSource(L4.dop.f, L4.dop.vs, false, L4.dop.vw);
export const WORKBENCH = {
  // ---------------------------------------------------------------- Lesson 1
  hooke: Wk('Hooke’s law',
    { concept: 'Squash a spring and it pushes back. The further you squash it, the harder it pushes: twice the squash, twice the force.', plain: 'Force = spring rate × squash, pointing back.', formula: 'F = −kx', vars: [['F', 'the spring’s force, N'], ['k', 'the spring rate, N/m'], ['x', 'the squash or stretch, m']],
      example: `A ${C0(L1.force.k)} N/m spring squashed 20 mm (0.020 m): ${C0(L1.force.k)} × 0.020 = ${N(fW)} N.`, park: 'The test fork’s spring is 10,000 N/m (a model value).' },
    { full: 'F = −kx (OpenStax, F1); the minus sign: the force opposes the displacement', sub: 'a restoring force always points back toward the rest position', steps: ['Squash in metres.', 'Multiply by k for the size.', 'The direction: back toward rest.'], props: ['Twice the squash, twice the force (a linear spring).', 'A bigger k: a stiffer spring.'], errors: ['Leaving the squash in mm.', 'Dividing k by x.', 'Pointing the force the way it was pushed.'] }),
  sag: Wk('Spring rate and sag',
    { concept: 'A spring rate is the force per metre of squash. Put a weight on a spring and it sinks until the spring holds the weight: kx = mg.', plain: 'Sink = weight ÷ spring rate.', formula: 'k = F ÷ x;  x₀ = mg ÷ k;  sag % = x₀ ÷ travel × 100', vars: [['k', 'spring rate, N/m'], ['m', 'the mass on it, kg'], ['g', '9.8 m/s²'], ['x₀', 'how far it sinks at rest']],
      example: 'A spring that sinks 25 mm (0.025 m) under 250 N: k = 250 ÷ 0.025 = 10,000 N/m.', park: 'Sag is the sink as a share of the travel (F15’s method). The lab’s answer is physics, not a target.' },
    { full: 'at rest the spring force balances the weight: kx₀ = mg', sub: 'sag % = sag ÷ travel × 100 (F15)', steps: ['Weight: m × 9.8.', 'Divide by k.', 'Metres to mm: × 1,000.', 'For a share: ÷ travel, × 100.'], props: ['A stiffer spring sinks less.', 'A heavier load sinks more, in proportion.'], errors: ['Using the mass for the weight.', 'k ÷ mg.', 'Leaving the share as a decimal.'] }),
  period: Wk('Period and frequency',
    { concept: 'A mass on a spring bounces at its own rhythm. Heavier: slower. Stiffer: faster. How far you push it doesn’t change the rhythm.', plain: 'Time per bounce = 2π√(m/k).', formula: 'T = 2π√(m/k);  f = 1/T', vars: [['T', 'the period, s'], ['f', 'the frequency, Hz (bounces per second)'], ['m', 'the mass, kg'], ['k', 'the spring rate, N/m']],
      example: `${L1.period.m} kg on ${C0(L1.period.k)} N/m: T = 2π√(${L1.period.m} ÷ ${C0(L1.period.k)}) = ${N(tW)} s; f = ${N(frW)} Hz.`, park: 'OpenStax works the same model for a car’s suspension (F3).' },
    { full: 'T = 2π√(m/k), f = (1/2π)√(k/m), independent of amplitude (F3)', sub: '√(k/m) is ω, in radians per second; f = ω ÷ 2π', steps: ['m ÷ k.', 'Square root.', '× 2π for T.', 'f = 1 ÷ T.'], props: ['Four times the mass, twice the period.', 'The amplitude isn’t in the formula.'], errors: ['Forgetting the 2π.', 'k on top.', 'Giving √(k/m) as the frequency.'] }),
  graphs: Wk('The graphs of a bounce',
    { concept: 'Position follows a cosine wave. The fork is fastest passing the middle and stops for an instant at each end, where the acceleration is biggest, pointing back.', plain: 'Fast in the middle; pushed hardest at the ends.', formula: 'x = X cos(2πt/T);  a_max = kX ÷ m', vars: [['X', 'the amplitude (how far it swings)'], ['t', 'the time, s'], ['T', 'the period']],
      example: 'A 20 mm bounce with T = 0.50 s, after 0.125 s (a quarter period): 20 × cos(π/2) = 0 mm, passing the middle.', park: 'The bounce bench draws all three traces as the fork moves.' },
    { full: 'x(t) = X cos(2πt/T); v(t) = −v_max sin(2πt/T); a(t) = −(kX/m) cos(2πt/T) (F3)', sub: 'the angle is in radians', steps: ['2πt ÷ T: an angle in radians.', 'cos of it, calculator in radians.', '× X.'], props: ['Speed peaks where x = 0.', 'Acceleration peaks where x = ±X.'], errors: ['Calculator in degrees.', 'Thinking a = 0 where it stops.', 'Giving the force for the acceleration.'] }),
  energy: Wk('Energy in a bounce',
    { concept: 'At the ends all the energy is in the spring; in the middle it’s all motion. In between, it’s shared. With no damping the total stays the same.', plain: 'Spring energy turns into motion and back.', formula: 'E = ½kX²;  v_max = X√(k/m);  KE at x = ½k(X² − x²)', vars: [['E', 'the bounce’s energy, J'], ['X', 'the amplitude, m'], ['v_max', 'the top speed, m/s']],
      example: `${C0(L1.energy.k)} N/m squashed 0.020 m: ½ × ${C0(L1.energy.k)} × 0.020² = ${N(eW)} J.`, park: 'With no damping, the test fork would keep this energy forever.' },
    { full: '½mv² + ½kx² = ½kX² (F4)', sub: 'halfway out, the spring holds a quarter: x is squared', steps: ['E = ½kX².', 'At x: spring ½kx².', 'Motion: the rest.', 'Top speed from ½mv² = E.'], props: ['Twice the amplitude, four times the energy.'], errors: ['Forgetting the ½.', 'Forgetting to square.', 'Giving the spring’s share for the motion’s.'] }),
  // ---------------------------------------------------------------- Lesson 2
  damping: Wk('Damping',
    { concept: 'A damper takes energy out of every bounce, so it dies away. In the model, each bounce keeps a fixed share of its energy.', plain: 'Keep the same share each cycle: multiply, again and again.', formula: 'E after n cycles = E × rⁿ;  X after n = X × √(rⁿ)', vars: [['r', 'the share kept each cycle (model)'], ['n', 'the number of cycles']],
      example: `${N(L2.damp.E)} J keeping ${L2.damp.keep * 100}% a cycle, after two cycles: ${N(L2.damp.E)} × ${L2.damp.keep}² = ${N(damW)} J.`, park: 'The test fork’s model damper keeps 40% of the energy each cycle.' },
    { full: 'damping removes energy each cycle (F5); the share kept is a model value, not a damping coefficient', sub: 'energy goes as X², so the amplitude falls by √r each cycle', steps: ['× r once per cycle.', 'n cycles: × rⁿ.', 'For the amplitude: × √(rⁿ).'], props: ['Energy and amplitude shrink by different factors.'], errors: ['Subtracting the share.', 'Stopping after one cycle.', 'Shrinking the amplitude by the energy’s factor.'] }),
  dampTypes: Wk('Three kinds of damping',
    { concept: 'Underdamped overshoots and wobbles down. Critically damped comes back as fast as possible without overshooting. Overdamped creeps back slowly.', plain: 'Wobbly, just right, sluggish.', formula: 'under · critical · over', vars: [['under', 'overshoots, dies away'], ['critical', 'fastest, no overshoot'], ['over', 'slow, no overshoot']],
      example: 'A door closer that slams and bounces is underdamped; one that creeps shut over a minute is overdamped.', park: 'No real fork is exactly one of these, and the lab picks no setting.' },
    { full: 'critically damped: “returning as quickly as possible to its equilibrium position” (OpenStax, F5)', sub: 'OpenStax’s example of damping is a car’s shock absorbers', steps: ['Does it overshoot? Under.', 'No overshoot, fast? Critical.', 'No overshoot, slow? Over.'], props: ['Critical is the fastest return without overshoot.'], errors: ['Calling the slow one critical.'] }),
  driving: Wk('Driving frequency',
    { concept: 'Evenly spaced bumps hit the wheel at a steady rhythm: the faster you go, or the closer the bumps, the more hits a second.', plain: 'Hits per second = speed ÷ spacing.', formula: 'f_drive = v ÷ d;  time between bumps = d ÷ v', vars: [['v', 'speed, m/s'], ['d', 'the bump spacing, m']],
      example: `Bumps ${N(L2.drive.d)} m apart at ${N(L2.drive.v)} m/s: ${N(L2.drive.v)} ÷ ${N(L2.drive.d)} = ${N(dW)} Hz.`, park: 'The test track’s bumps are 1.0 m apart (a model value).' },
    { full: 'f_drive = v ÷ d (A4, a model of evenly spaced bumps)', sub: 'convert cm to m first', steps: ['Spacing in metres.', 'Speed ÷ spacing.', 'For the time between bumps, flip it.'], props: ['Double the speed, double the driving frequency.'], errors: ['d ÷ v for the frequency.', 'Leaving the spacing in cm.'] }),
  resonance: Wk('Resonance',
    { concept: 'When the bumps arrive at the fork’s own frequency, each one pushes at just the right moment and the bounce builds up.', plain: 'Match the rhythms, and the bounce grows.', formula: 'resonance when f_drive = f_natural:  v = f_natural × d', vars: [['f_natural', 'the fork’s own frequency'], ['d', 'the bump spacing']],
      example: `A fork at ${N(L2.res.f)} Hz over bumps ${N(L2.res.d)} m apart: ${N(L2.res.f)} × ${N(L2.res.d)} = ${N(rW)} m/s.`, park: 'Speeds here are model values for the physics, not riding advice.' },
    { full: '“the less the damping, the narrower the resonance” (OpenStax, F6)', sub: 'a stiffer spring raises f_natural (by a square root), so resonance moves to a higher speed', steps: ['Find f_natural.', '× the spacing.'], props: ['More damping: a lower, wider peak.', 'Faster isn’t always worse: the match matters.'], errors: ['Using √(k/m) for f.', 'Thinking damping removes resonance.'] }),
  // ---------------------------------------------------------------- Lesson 3
  waveWords: Wk('Wave words',
    { concept: 'Wavelength is crest to crest; amplitude is the middle to a crest; frequency is waves per second; the period is the time for one.', plain: 'Length, height, rate and time.', formula: 'T = 1/f', vars: [['λ', 'wavelength, m'], ['A', 'amplitude'], ['f', 'frequency, Hz'], ['T', 'period, s']],
      example: 'A wave at 500 Hz: T = 1 ÷ 500 = 0.002 s = 2 ms.', park: 'A plucked spoke’s wave is far too fast to see: the bench slows it down.' },
    { full: 'a bigger amplitude carries more energy but doesn’t change the wave’s speed (F7)', sub: '1 ms = 0.001 s', steps: ['Name the part.', 'For T: 1 ÷ f.', 'Seconds to ms: × 1,000.'], props: ['Amplitude and wavelength are both lengths, measured different ways.'], errors: ['Calling the amplitude the wavelength.'] }),
  waveTypes: Wk('Transverse and longitudinal',
    { concept: 'In a transverse wave the material moves across the wave’s direction; in a longitudinal wave it moves back and forth along it.', plain: 'Across, or along.', formula: 'transverse ⟂ · longitudinal ∥', vars: [['transverse', 'a plucked spoke'], ['longitudinal', 'sound in air']],
      example: 'A rope flicked up and down: transverse. A spring toy pushed and pulled along its length: longitudinal.', park: 'The spoke swings across; its note reaches you through the air, along.' },
    { full: 'transverse: disturbance perpendicular to the direction of travel; longitudinal: parallel (F7)', sub: 'sound in air is longitudinal (F9)', steps: ['Which way does the material move?', 'Compare with the wave’s direction.'], props: ['Both carry energy, not the material.'], errors: ['Calling sound transverse.'] }),
  waveSpeed: Wk('Wave speed',
    { concept: 'Every wave moves one wavelength each period: speed = frequency × wavelength. On a string, tension and mass per metre set the speed.', plain: 'Tighter or lighter: faster.', formula: 'v = fλ;  on a string v = √(T ÷ μ)', vars: [['v', 'wave speed, m/s'], ['T', 'tension, N'], ['μ', 'mass per metre, kg/m']],
      example: `${L3.wave.f} Hz with λ = ${N(L3.wave.lambda)} m: ${N(wvW)} m/s. ${C0(L3.string.T)} N on ${L3.string.mu.toFixed(4)} kg/m: √${C0(L3.string.T / L3.string.mu)} = ${N(sW)} m/s.`, park: 'The model spoke: 1,000 N on 0.0250 kg/m (model values).' },
    { full: 'v = fλ “holds for all types of waves” (F7); on a string v = √(T/μ) (F17)', sub: 'four times the tension, twice the speed', steps: ['v = fλ: multiply.', 'On a string: T ÷ μ, then the square root.'], props: ['Amplitude doesn’t change v.'], errors: ['f ÷ λ.', 'Forgetting the square root.'] }),
  standing: Wk('Standing waves',
    { concept: 'A wave runs along the spoke, reflects at both ends, and the two overlap into a pattern that stays put. The ends can’t move (nodes); the middle swings most (an antinode).', plain: 'The longest fit is half a wavelength.', formula: 'λₙ = 2L ÷ n;  fₙ = n × v ÷ 2L', vars: [['L', 'the length between the fixed ends'], ['n', 'the harmonic: 1, 2, 3…'], ['v', 'the wave speed']],
      example: `A string ${N(L3.standing.L)} m long, v = ${L3.standing.v} m/s: f₁ = ${L3.standing.v} ÷ ${N(2 * L3.standing.L)} = ${N(hW)} Hz.`, park: 'A tighter spoke rings higher, but only by the square root of the tension (F17).' },
    { full: 'λ₁ = 2L, f₁ = v/2L, f₂ = 2f₁, f₃ = 3f₁ (F8)', sub: 'the n-th harmonic has n + 1 nodes, counting both ends', steps: ['λ₁ = 2L.', 'f₁ = v ÷ λ₁.', 'fₙ = n × f₁.'], props: ['Half the length, twice the note.', 'Four times the tension, an octave up.'], errors: ['λ₁ = L.', 'Dividing by L, not 2L.', 'Forgetting the end nodes.'] }),
  interference: Wk('Interference',
    { concept: 'Where two waves meet, their displacements add. In step, the heights add; out of step, they subtract.', plain: 'Crest on crest: bigger. Crest on trough: smaller.', formula: 'in step: a + b;  out of step: a − b', vars: [['a, b', 'the two pulse heights']],
      example: 'Pulses of 4.0 mm and 1.5 mm: 5.5 mm in step, 2.5 mm out of step.', park: 'The interference strip sends two pulses along a line.' },
    { full: 'constructive and destructive interference (F8)', sub: 'two equal waves out of step cancel completely', steps: ['In step or out?', 'Add or subtract the heights.'], props: ['The pulses pass through each other unchanged.'], errors: ['Adding out-of-step pulses.', 'Subtracting in-step ones.'] }),
  // ---------------------------------------------------------------- Lesson 4
  sound: Wk('Sound',
    { concept: 'Sound is a longitudinal pressure wave: squeezed and stretched air passed along. It needs matter to travel through.', plain: 'A low buzz has a long wavelength.', formula: 'v = fλ;  v = 343 m/s in 20 °C air', vars: [['v', '343 m/s (OpenStax, 20 °C)'], ['f', 'the pitch’s frequency'], ['λ', 'the wavelength in air']],
      example: `A ${L4.lambda.f} Hz tone: ${V_SOUND} ÷ ${L4.lambda.f} = ${N(lW)} m.`, park: 'People hear about 20 to 20,000 Hz (F10).' },
    { full: 'compressions and rarefactions “move out as longitudinal pressure waves” (F9); 343 m/s at 20.0 °C (F10)', sub: '“Perception of frequency is called pitch.” (F10)', steps: ['λ = v ÷ f.'], props: ['No sound in a vacuum.'], errors: ['Multiplying v by f.', 'f ÷ v.'] }),
  clicks: Wk('Pitch from clicks',
    { concept: 'Coasting, the freehub clicks once per engagement point each wheel turn. More points, or more speed, more clicks a second: a higher buzz.', plain: 'Clicks per second = points × turns per second.', formula: 'angle = 360° ÷ points;  turns per second = v ÷ C;  f = points × v ÷ C', vars: [['points', 'engagement points'], ['C', 'the wheel’s circumference, m'], ['v', 'speed, m/s']],
      example: `${L4.clicks.points} points at ${N(L4.clicks.rev)} turns a second: ${N(cW)} Hz.`, park: 'One maker’s hubs come “with between 18 and 54 points of engagement” (F19).' },
    { full: 'engagement angle = 360° ÷ points (F18); f = points × turns per second (A6, a model)', sub: 'a turn moves the bike one circumference', steps: ['Turns per second: v ÷ C.', '× points.'], props: ['Double the speed, double the pitch.'], errors: ['Forgetting the points.', 'v × C.'] }),
  decibels: Wk('Decibels',
    { concept: 'The decibel scale counts powers of ten of intensity. Every ×10 adds 10 dB; doubling adds about 3 dB.', plain: 'Intensities add; decibels don’t.', formula: 'β = 10 log₁₀(I ÷ I₀),  I₀ = 10⁻¹² W/m²', vars: [['β', 'the level, dB'], ['I', 'intensity, W/m²'], ['I₀', 'the threshold of hearing']],
      example: `I = ${sci(L4.db.I)} W/m²: 10 × log₁₀(10⁴) = ${N(dbW)} dB.`, park: 'Sound levels here are context only, not hearing-health advice.' },
    { full: 'β = 10 log₁₀(I/I₀) (F11); ×2 → +3.0 dB, ×10 → +10.0 dB', sub: 'a 20 dB gap is ×100 in intensity, not ×20', steps: ['I ÷ I₀.', 'log₁₀: count the powers of ten.', '× 10.'], props: ['Two equal sources: +3 dB, not double.'], errors: ['Adding decibels.', 'Forgetting the 10.', 'Dividing decibel numbers.'] }),
  doppler: Wk('The Doppler effect',
    { concept: 'A source coming toward you squeezes its waves together, so you hear a higher pitch; going away, they spread out and the pitch drops.', plain: 'Coming: higher. Going: lower.', formula: 'f = f_s × v_w ÷ (v_w − v_s) coming;  ÷ (v_w + v_s) going', vars: [['f_s', 'the source’s own frequency'], ['v_s', 'the source’s speed'], ['v_w', 'the speed of sound']],
      example: `OpenStax’s horn (F12): ${L4.dop.f} Hz at ${N(L4.dop.vs)} m/s, sound at ${L4.dop.vw} m/s: ${Math.round(dApp)} Hz coming, ${Math.round(dRec)} Hz going.`, park: 'The rider hears no change: he moves with his hub.' },
    { full: 'f_obs = f_s × v_w ÷ (v_w ∓ v_s), minus when approaching (F12)', sub: 'only relative motion between source and listener shifts the pitch', steps: ['Coming or going?', 'Coming: subtract v_s below. Going: add.', '× f_s.'], props: ['The shift is bigger at higher speed.'], errors: ['Getting the sign backwards.'] })
};
