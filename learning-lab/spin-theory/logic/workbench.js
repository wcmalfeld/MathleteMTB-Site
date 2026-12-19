// Spin Theory: Math Workbench content, one card per key idea (simple: the
// idea, plain words, the formula, the symbols, an example, the place;
// advanced: the full statement, the steps, properties and common errors),
// following the spec's A6 explanations. The examples use A6's worked-example
// numbers, never a number a question asks for (A10 checks them against the
// guided keys); they come from the kit's rotation rules. Shown by the shared
// Algebra 1 workbench (dream-line-project/components/labs.js).

import { G, EFF, radPerSToRpm, torque, leverMA, frontLoad, pulleyTorque, pulleyPull, gearboxIn, rodInertia, parallelAxis, angularMomentum, tuckRate, spinRate, N, Q } from './model.js';

const W = (title, simple, advanced, contextLabel = 'At Cinder Peak') => ({ title, contextLabel, simple, advanced });
const TAU = 2 * Math.PI;
// A6's worked examples (different numbers from the guided items)
const WE = {
  rev: 2 / 1.6, rad: spinRate(720, 1.6), rpm: 2 / 1.6 * 60, bw: 4.0 / 2.2, bwRpm: radPerSToRpm(4.0 / 2.2),
  t90: torque(1.10, 120, 90), t45: torque(1.10, 120, 45), ma: leverMA(1.0, 0.25),
  motor: radPerSToRpm(4.0 / 2.2) * 80, pull: pulleyPull(200e3, 4.0), tau: pulleyPull(200e3, 4.0) * 2.2, mt: gearboxIn(pulleyPull(200e3, 4.0) * 2.2, 80, EFF),
  drive: pulleyTorque(150, 100, 2.2), front: frontLoad(60, 0.6, 1.4),
  rod: rodInertia(2.2, 1.8), par: parallelAxis(rodInertia(2.2, 1.8), 2.2, 0.2), L: angularMomentum(3.0, TAU * 1.2), f: tuckRate(1.2, 3.0, 2.0)
};
export const WORKED = WE;

export const WORKBENCH = {
  // ---------------------------------------------------------------- Lesson 1
  angles: W('Spins are angles',
    { concept: 'A 360 is one full turn about the vertical axis: the skier stays upright and turns round. Spins are named in degrees.', plain: 'Count the turns: every 360° is one more.', formula: '1 turn = 360° = 2π rad', vars: [['°', 'degrees'], ['rad', 'radians'], ['π', 'about 3.14']],
      example: `A 720 is 720 ÷ 360 = 2 turns = 4π ≈ ${N(4 * Math.PI)} rad.`, park: 'Freestyle spins are named 720, 1080, 1440, 1800 (F8, F9).' },
    { full: 'a radian is arc length ÷ radius: the angle whose arc is one radius long', sub: 'that’s why v = ωr needs ω in rad/s', steps: ['Degrees ÷ 360 gives turns.', 'Turns × 2π gives radians.', 'Or degrees × π ÷ 180.'], props: ['A half turn is π rad.', 'Radians have no unit you can see: they’re a ratio of lengths.'], errors: ['Typing the degrees again.', '360 ÷ degrees instead of degrees ÷ 360.', 'Giving turns for radians.', 'Using π for a full turn.'] }),
  rates: W('Spin rates',
    { concept: 'Average spin rate = rotation ÷ airtime (a model assumption: the whole airtime is spent turning).', plain: 'How much turning happens each second, on average.', formula: 'ω = θ ÷ t', vars: [['ω', 'the average spin rate'], ['θ', 'the rotation'], ['t', 'the airtime, in s']],
      example: `A 720 in 1.6 s: 2 ÷ 1.6 = ${Q(WE.rev, 'rev/s')} = ${Q(WE.rad, 'rad/s')} = ${Q(WE.rpm, 'rpm')}.`, park: 'The whole flight is spent turning, so this is the least the skier averages.' },
    { full: 'rev/s × 360 = °/s; rev/s × 2π = rad/s; rev/s × 60 = rpm', sub: 'a real skier spins up off the lip and slows to land, so they turn faster in the middle than the average', steps: ['Turn the rotation into turns.', 'Divide by the time.', 'Convert: × 360, × 2π or × 60.'], props: ['Rate = amount ÷ time.', 'rpm and rev/s are the same kind of rate; rad/s is another.'], errors: ['Leaving out the airtime.', 'Giving degrees for turns or radians.', 'Dividing by 60 for rpm.', 'Flipping the rate: time ÷ turns.'] }),
  rope: W('A spinning wheel moves a rope',
    { concept: 'The rope moves one circumference (πd) for each turn of the bullwheel.', plain: 'A big wheel turning slowly can still move its rim fast.', formula: 'v = ωr', vars: [['v', 'the rope’s speed, in m/s'], ['ω', 'the angular velocity, in rad/s'], ['r', 'the radius, in m']],
      example: `A bullwheel 4.4 m across (r = 2.2 m) with the rope at 4.0 m/s: ω = 4.0 ÷ 2.2 ≈ ${Q(WE.bw, 'rad/s')} ≈ ${Q(WE.bwRpm, 'rpm')}.`, park: 'Drive bullwheels of 4.20–5.30 m are published (F13).' },
    { full: 'ω = v ÷ r; rope per turn = 2πr = πd', sub: 'ω must be in rad/s for v = ωr', steps: ['Halve the diameter for r.', 'Divide the speed by r.', 'For rpm: ÷ 2π, × 60.'], props: ['Same ω, bigger r: faster rim.'], errors: ['Using the diameter for the radius.', 'Multiplying v by r.', 'πr for the circumference.'] }, 'In the Lift Room'),
  alpha: W('Angular acceleration',
    { concept: 'How fast the spin rate changes.', plain: 'A lift starting up turns faster each second until it reaches its speed.', formula: 'α = Δω ÷ Δt', vars: [['α', 'angular acceleration, in rad/s²'], ['Δω', 'the change in ω, in rad/s'], ['Δt', 'the time it takes, in s']],
      example: 'From rest to 1.4 rad/s in 4.0 s: α = 1.4 ÷ 4.0 = 0.350 rad/s².', park: 'The rope’s acceleration is a = αr.' },
    { full: 'a = αr links the wheel’s α to the rope’s a', sub: 'rearranged, Δt = Δω ÷ α', steps: ['Find Δω.', 'Divide by Δt.', 'For the rope, × r.'], props: ['A gentler start-up has a smaller α and takes longer.'], errors: ['Multiplying Δω by Δt.', 'Δt ÷ Δω.', 'Mixing a and α.'] }, 'In the Lift Room'),
  // ---------------------------------------------------------------- Lesson 2
  torque: W('Torque',
    { concept: 'How hard a force turns something about a pivot.', plain: 'A push far from the pivot, at right angles, turns it hardest.', formula: 'τ = rF sin θ', vars: [['τ', 'torque, in N·m'], ['r', 'the lever arm, in m'], ['F', 'the push, in N'], ['θ', 'the angle between the lever and the push']],
      example: `120 N at right angles to a pole, hand 1.10 m from the tip: 1.10 × 120 × sin 90° = ${Q(WE.t90, 'N·m')}.`, park: 'Here the pivot is the pole’s tip in the snow: a model push, never a technique cue.' },
    { full: 'only the part of the push across the lever turns it; the part along it pushes into the pivot', sub: 'lever arms in metres', steps: ['Measure r from the pivot to the push, in m.', 'Find the angle between lever and push.', 'Multiply r × F × sin θ.'], props: ['Double r: double τ.', 'A shorter arm needs more push for the same torque.'], errors: ['Dividing F by r.', 'Lever arm in cm.', 'Forgetting the shorter arm needs more push.'] }),
  angle: W('Torque and the push’s angle',
    { concept: 'Push straight along the pole: no torque. Push across it: the most.', plain: 'sin θ goes from 0 at 0° to 1 at 90°.', formula: 'τ = rF sin θ', vars: [['sin θ', '0 at 0°, ½ at 30°, 1 at 90°']],
      example: `The same 120 N at 45°: 1.10 × 120 × sin 45° ≈ ${Q(WE.t45, 'N·m')}.`, park: 'A vertical pole pushed straight down doesn’t swing.' },
    { full: 'the across part of the push is F sin θ', sub: 'past 90° the across part shrinks again', steps: ['Draw the push split into across and along.', 'Keep the across part, F sin θ.', 'Multiply by r.'], props: ['sin 120° = sin 60°.'], errors: ['Ignoring the angle.', 'Using cos θ for sin θ.'] }),
  ma: W('Mechanical advantage',
    { concept: 'How many times a machine multiplies a force.', plain: 'A long bar lifts a heavy plate with a small push.', formula: 'MA = output force ÷ input force = effort arm ÷ load arm', vars: [['effort arm', 'pivot to the hand'], ['load arm', 'pivot to the load']],
      example: `A 1.00 m effort arm and a 0.25 m load arm: MA = ${WE.ma.toFixed(2)} → a 100 N push lifts 400 N, and the hand moves 4 times as far.`, park: 'Sol lifts a cover plate in the Lift Room with a pry bar.' },
    { full: 'the torques balance: F_in × effort arm = F_out × load arm', sub: 'nothing for nothing: the hand moves MA times as far as the load (the same work, ignoring losses)', steps: ['Divide effort arm by load arm.', 'Output = MA × input; input = output ÷ MA.', 'Distance: × MA for the hand.'], props: ['MA > 1 multiplies force and costs distance.'], errors: ['The ratio upside down.', 'Adding the arms.', 'Dividing where MA multiplies.'] }, 'In the Lift Room'),
  // ---------------------------------------------------------------- Lesson 3
  ratio: W('Gear ratio',
    { concept: 'How many motor turns make one bullwheel turn.', plain: 'The motor is the fast side; the bullwheel the slow side.', formula: 'ratio = motor rpm ÷ bullwheel rpm', vars: [['ratio', 'written like 80 : 1']],
      example: `A bullwheel at ${N(WE.bwRpm)} rpm through 80 : 1: the motor turns at ${N(WE.bwRpm)} × 80 ≈ ${Q(WE.motor, 'rpm')}.`, park: 'One maker’s drive has a 4-stage planetary gearbox (F13).' },
    { full: 'torque goes the other way: τ_out = τ_motor × ratio × efficiency', sub: 'a gearbox trades speed for torque', steps: ['Fast side ÷ slow side.', 'Motor rpm = bullwheel rpm × ratio.', 'Bullwheel rpm = motor rpm ÷ ratio.'], props: ['A bigger ratio: a faster motor with less torque.'], errors: ['The ratio upside down.', 'Subtracting the rates.', 'Leaving the gearbox out.'] }, 'In the Lift Room'),
  power: W('From power to torque',
    { concept: 'The motor’s power reaches the rope as a pull difference between the rope’s tight and slack sides.', plain: 'Power = pull × speed, and torque = pull × radius.', formula: 'P = ΔT × v;  τ = ΔT × r;  P = τω', vars: [['ΔT', 'the pull difference, in N'], ['P', 'power, in W'], ['ω', 'in rad/s']],
      example: `A model 200 kW at 4.0 m/s: ΔT = 200 000 ÷ 4.0 = ${Q(WE.pull / 1000, 'kN')}; on r = 2.2 m, τ = ${Q(WE.tau / 1000, 'kN·m')}.`, park: 'One maker’s geared drive gives at most 440 kN·m (F13).' },
    { full: 'P = τω is P = Fv for something turning', sub: 'ω must be in rad/s, never rpm', steps: ['ΔT = P ÷ v.', 'τ = ΔT × r.', 'Check: τ × ω = P.'], props: ['1 kN·m × 1 rad/s = 1 kW.'], errors: ['Multiplying P by v.', 'Using the diameter.', 'Putting rpm in P = τω.'] }, 'In the Lift Room'),
  losses: W('Losses',
    { concept: 'Only 95% of what goes into the gearbox comes out (F13).', plain: 'The motor must give a little more than the bullwheel needs.', formula: 'τ_motor = τ_out ÷ (ratio × 0.95)', vars: [['0.95', 'the efficiency, 95%']],
      example: `${N(WE.tau / 1000)} kN·m through 80 : 1 at 95%: ${N(WE.tau)} ÷ (80 × 0.95) ≈ ${Q(WE.mt, 'N·m')}.`, park: '“The planetary gearbox achieves an efficiency of 95%” (F13).' },
    { full: 'power in = power out ÷ 0.95', sub: 'the lost 5% turns into heat in the gearbox', steps: ['Divide by the ratio.', 'Then divide by 0.95.', 'The answer is a bit bigger than without losses.'], props: ['Losses always make the motor work harder.'], errors: ['Forgetting the 95%.', 'Multiplying by 0.95.'] }, 'In the Lift Room'),
  choose: W('Choosing a drive',
    { concept: 'A bigger ratio lets a fast, low-torque motor turn the bullwheel; a smaller one needs a slower, stronger motor; no gearbox needs a motor that turns at the bullwheel’s rate.', plain: 'Every drive trades torque for speed.', formula: 'P = τω', vars: [['gearless', 'the motor’s shaft drives the bullwheel directly (F14)']],
      example: `The worked drive at 80 : 1 needs about ${N(WE.mt)} N·m from its motor: about 1/76 of the bullwheel’s ${N(WE.tau / 1000)} kN·m.`, park: 'One maker’s gearless drives range from 144 to 630 kN·m (F15).' },
    { full: 'the power is the same in each case, less the gearbox’s loss', sub: 'the least ratio that works: τ ÷ (τ_motor × 0.95), then the next one up', steps: ['Find the bullwheel’s torque.', 'Divide by each ratio × 0.95.', 'Compare with what the motor can give.'], props: ['Gearless: slow motor, huge torque, no gearbox loss.'], errors: ['Picking a ratio too small to work.', 'Picking a bigger one than needed.'] }, 'In the Lift Room'),
  // ---------------------------------------------------------------- Lesson 4
  equilibrium: W('Equilibrium',
    { concept: 'Something that isn’t speeding up, slowing down or starting to turn has ΣF = 0 and Στ = 0.', plain: 'Every push is balanced, and so is every twist.', formula: 'ΣF = 0;  Στ = 0', vars: [['ΣF', 'the sum of the forces'], ['Στ', 'the sum of the torques']],
      example: `A bullwheel with r = 2.2 m, tight side 150 kN, slack side 100 kN (model): τ_drive = 50 × 2.2 = ${Q(WE.drive, 'kN·m')}; the frame holds 250 kN.`, park: 'A bullwheel turning at a steady rate counts.' },
    { full: 'Στ = 0 gives τ_drive = (T_tight − T_slack) × r; ΣF = 0 means the frame holds T_tight + T_slack', sub: 'both rope runs pull the same way, but turn the wheel opposite ways', steps: ['Draw every force.', 'Torques: subtract the two runs.', 'Forces: add them.'], props: ['Steady turning: no angular acceleration.'], errors: ['Thinking a turning wheel can’t balance.', 'Adding tensions for the torque.', 'Subtracting them for the force.'] }),
  loads: W('Weight on the front and back of the skis',
    { concept: 'A model, not a stance: the skis touch the snow at a front and a tail contact, which share the weight.', plain: 'The contact nearer the center of mass carries more.', formula: 'N_front = W × b ÷ base', vars: [['W', 'the weight, mg, in N'], ['b', 'center of mass ahead of the tail contact, in m'], ['base', 'the distance between the contacts, in m']],
      example: `A lighter model skier: 60 kg, contacts 1.40 m apart, center of mass 0.60 m ahead of the tail contact: N_front = 60 × 9.8 × 0.60 ÷ 1.40 = ${Q(WE.front, 'N')}.`, park: 'The test skier is 75 kg with skis and boots (the Unit 5 lab).' },
    { full: 'torques about the tail contact: N_front × base = W × b; the tail carries the rest', sub: 'lean back and b shrinks, so the front load shrinks; it reaches zero when the center of mass is over the tail contact', steps: ['W = mg.', 'Torques about the tail contact.', 'Tail = W − front.'], props: ['The two loads add to W.'], errors: ['Swapping the ends.', 'Using the mass for the weight.', 'Giving one contact the whole weight.'] }),
  tipping: W('Tipping forward',
    { concept: 'If the skis slow hard, the skier tends to tip forward about the front contact.', plain: 'The higher the center of mass, the easier it tips.', formula: 'a/g = (ℓ/H) cos θ − sin θ', vars: [['ℓ', 'center of mass behind the front contact, in m'], ['H', 'its height, in m'], ['θ', 'the slope, facing downhill']],
      example: `ℓ = 0.80 m, H = 1.00 m on flat snow: a/g = ${(0.8 / 1.0).toFixed(3)}.`, park: 'A model skier, not a stance.' },
    { full: 'torques about the front contact balance until ma × H = mg × ℓ on the flat', sub: 'facing down a slope, gravity’s pull along it adds to the tipping, so the limit falls', steps: ['ℓ ÷ H.', '× cos θ.', '− sin θ.'], props: ['Steeper slope: smaller limit.'], errors: ['H ÷ ℓ.', 'Using the distance to the tail contact.', 'Forgetting the slope, or adding sin θ.'] }),
  // ---------------------------------------------------------------- Lesson 5
  axes: W('Two axes',
    { concept: 'A 360 turns about the vertical axis, head to feet. A flip turns head over heels about the side-to-side axis.', plain: 'A moment of inertia belongs to one axis.', formula: 'I depends on the axis', vars: [['vertical axis', 'spins: 360, 720, 1080'], ['side-to-side axis', 'flips']],
      example: 'From above, a 360 is a line turning about a fixed dot.', park: 'Aerials jumps name both flips and twists (F1).' },
    { full: 'the same body has a different I about each axis', sub: 'this lab keeps to one axis at a time', steps: ['Name the axis.', 'Find the mass far from it.', 'Then find I.'], props: ['Spins and flips never share a number here.'], errors: ['Calling a 360 a flip.'] }),
  inertia: W('Moment of inertia',
    { concept: 'How hard something is to spin up depends on where its mass sits: mass far from the axis counts with r².', plain: 'Long things spin up slowly.', formula: 'rod about its middle: I = mL² ÷ 12;  I = I_middle + md²', vars: [['I', 'moment of inertia, in kg·m²'], ['m', 'mass, in kg'], ['L', 'length, in m'], ['d', 'offset of the axis, in m']],
      example: `A longer, heavier model ski: 2.2 kg, 1.80 m: I_middle ≈ ${Q(WE.rod, 'kg·m²')}; 0.20 m off the axis: + 2.2 × 0.20² → ≈ ${Q(WE.par, 'kg·m²')}.`, park: 'A ski is long, so much of its mass sits far from the spin axis. That skis slow a spin is this lab’s model result; it agrees with what an aerials study found about equipment (F5).' },
    { full: 'moments of inertia of parts add', sub: 'the ski’s I is mostly its length (L² ÷ 12); the offset adds a little', steps: ['Each part’s I.', 'Add md² for an offset axis.', 'Add the parts.'], props: ['Double the length: four times the I.'], errors: ['Forgetting ÷ 12.', 'mL² ÷ 3 (about the end).', 'Not squaring L or d.', 'Counting one ski.'] }),
  momentum: W('Angular momentum',
    { concept: 'In the air nothing outside twists the skier (a model assumption), so L stays the same.', plain: 'Pull in and spin faster; spread out and spin slower.', formula: 'L = Iω;  I₁ω₁ = I₂ω₂', vars: [['L', 'angular momentum, in kg·m²/s'], ['ω', 'in rad/s (or rev/s, both sides the same)']],
      example: `3.0 kg·m² at 1.2 rev/s: L = 3.0 × 2π × 1.2 ≈ ${Q(WE.L, 'kg·m²/s')}; pulling in to 2.0 kg·m²: 1.2 × 3.0 ÷ 2.0 = ${Q(WE.f, 'rev/s')}.`, park: 'An aerials study: “The main limiting factor was the increased whole body frontal moment of inertia due to the equipment” (F5).' },
    { full: 'only an outside torque changes L', sub: 'the same L with skis on (a bigger I) gives a slower spin', steps: ['L = I₁ω₁.', 'Keep L.', 'ω₂ = L ÷ I₂.'], props: ['Smaller I, bigger ω.'], errors: ['Thinking a smaller I slows the spin.', 'Keeping ω instead of L.', 'Using ½Iω² for L.'] }),
  energy: W('Rotational energy',
    { concept: 'A spinning body has kinetic energy KE = ½Iω², with ω in rad/s.', plain: 'Spin rate counts twice.', formula: 'KE = ½Iω²', vars: [['KE', 'in J'], ['ω', 'in rad/s']],
      example: `A body of 1.5 kg·m² at 3.0 rad/s: ½ × 1.5 × 3.0² = ${Q(0.5 * 1.5 * 3 * 3, 'J')}.`, park: 'When the skier pulls in, L stays the same but KE rises.' },
    { full: 'KE = L² ÷ 2I: the same L with a smaller I has more energy', sub: 'the arms do work pulling inward against the spin', steps: ['ω in rad/s.', 'Square it.', '× I × ½.'], props: ['Energy isn’t conserved in a pull-in; L is.'], errors: ['Forgetting the ½.', 'Forgetting to square ω.', 'Using rev/s for ω.'] }),
  claims: W('Weighing claims',
    { concept: 'Test a claim against L = Iω and what can change L.', plain: 'Inside forces can’t change L.', formula: 'L = Iω', vars: [['outside torque', 'the only thing that changes L']],
      example: '“Pulling in pushes you round”: no, the pull is inside the skier.', park: 'One study found a larger I at takeoff for harder tricks (F10).' },
    { full: '“a bigger I always means a slower spin” holds only for the same L', sub: 'a larger I at takeoff can carry more L into the air; pulling in afterwards turns it into a faster spin (one physics explanation; the study measured only the takeoff)', steps: ['What changes: I, ω or L?', 'Is there an outside torque?', 'Compare with L = Iω.'], props: ['Claims are checked against physics and evidence.'], errors: ['Thinking pulling in adds L.', 'Thinking skis make no difference.'] })
};
