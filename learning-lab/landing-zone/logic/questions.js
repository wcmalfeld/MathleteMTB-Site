// Landing Zone: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. The items below are the spec's A10 item
// list (its keys computed from the model, or from the rounded values a prompt
// shows), turned into the kit's question forms further down: quantities typed
// with a unit (lesson-kit/quantity.js; ±1%, at least ±0.01), plain numbers for
// ratios, choices and one tick-all. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8). Levels:
// Explore, Apply, Engineer (stored as beginner, intermediate, advanced). Each
// lesson has an optional Engineer bench, and the unit an optional Engineer
// challenge (Test Run 7); neither counts toward a badge or the final. Practice
// sheets and the final's four rounds are built from the same model with new
// numbers. The tests (scripts/test-landing-zone.mjs) recompute every value.
// Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import * as K from '../../lesson-kit/kinematics.js';
import * as V from '../../lesson-kit/vec.js';
import * as M from './model.js';
const { RUNS, s3, G, RAD } = M;
const r4 = x => Number(x.toFixed(4));            // a trap time as the gates display it (0.0001 s)
const S = x => M.sig3(x);                         // a model value as a prompt shows it (3 s.f.)
const R15 = RUNS[15], R20 = RUNS[20], R25 = RUNS[25], R30 = RUNS[30], R10 = RUNS[10];
const deg = x => x / RAD, sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD), tan = d => Math.tan(d * RAD);
const atand = x => Math.atan(x) * 180 / Math.PI;
export const ITEMS = [];
const q = o => { ITEMS.push({ core: true, ...o }); };
const e = o => { ITEMS.push({ core: false, bench: true, level: 'Engineer', ...o }); };

// ================================================================ Lesson 1: Speed Trap (phys1.kinematics)
const T25 = r4(R25.trapT), T20 = r4(R20.trapT), T15 = r4(R15.trapT);
const avg25 = 1 / T25;
q({ id: 't-trap', L: 1, skill: 'average-velocity', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: `The 25 m pole run crosses the speed trap’s two gates, 1.00 m apart, ${T25} s apart. Average velocity across the trap, positive in the direction of travel?`,
  ans: avg25, exact: R25.trapAvg, traps: [[T25, 'inverted-rate', 'That’s seconds per metre. Divide the distance by the time.']],
  hints: ['Average velocity = displacement ÷ time.', `1.00 m ÷ ${T25} s.`, 'In m/s, positive forward.'], sol: `1.00 m ÷ ${T25} s ≈ ${s3(avg25)} m/s.` });
q({ id: 't-steady', L: 1, skill: 'average-velocity', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'A design paper reports a proposal (F8): the straight part of a takeoff should be at least the design speed times about 0.3 s. The paper’s own worked example has a design speed of 10.2 m/s (F6). How far does something moving at a steady 10.2 m/s go in 0.30 s?',
  ans: 10.2 * 0.3, traps: [[10.2 / 0.3, 'divided', 'Distance = speed × time: multiply.']],
  hints: ['Steady speed: distance = speed × time.', '10.2 × 0.30.', 'In metres.'], sol: '10.2 m/s × 0.30 s = 3.06 m. (A distance = speed × time example, not a design rule for any jump.)' });
const tHalf = T25 / 2, lipFromTrap = avg25 - M.A_RAMP * tHalf;
q({ id: 't-lip', L: 1, skill: 'instantaneous-velocity', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The ramp slows the skier steadily, at 4.0 m/s², all the way across the trap. With a steady slowdown, the trap’s average (from ${T25} s) is the skier’s speed exactly halfway through those ${T25} s, and the skier reaches the lip ${r4(tHalf)} s after that halfway moment. Speed at the lip?`,
  ans: lipFromTrap, exact: R25.vl, traps: [[avg25, 'average-not-instant', 'That’s the trap’s average. The skier keeps slowing for another ' + r4(tHalf) + ' s.'], [avg25 + M.A_RAMP * tHalf, 'sign-flip', 'The skier is slowing down: subtract.']],
  hints: ['Start from the trap’s average speed.', `In ${r4(tHalf)} s at 4.0 m/s², the speed drops by 4.0 × ${r4(tHalf)}.`, `${s3(avg25)} − 4.0 × ${r4(tHalf)}.`],
  sol: `${s3(avg25)} − 4.0 × ${r4(tHalf)} ≈ ${s3(lipFromTrap)} m/s: a little less than the trap’s average.` });
q({ id: 't-acc-inrun', L: 1, skill: 'acceleration', level: 'Explore', type: 'quantity', unit: 'm/s^2',
  prompt: 'From rest at the 20 m pole, the skier reaches the foot of the takeoff ramp at 10.0 m/s, 4.0 s later. Acceleration on the inrun, positive in the direction of travel?',
  ans: 10 / 4, exact: M.A_IN, traps: [[40, 'multiplied', 'Divide the change in velocity by the time.'], [0.4, 'inverted-rate', 'That’s time ÷ velocity. Put the change in velocity on top.']],
  hints: ['a = change in velocity ÷ time.', '(10.0 − 0) ÷ 4.0.', 'In m/s².'], sol: '(10.0 − 0) m/s ÷ 4.0 s = 2.5 m/s².' });
const vb20 = 10.0, vl20s = S(R20.vl), tr20s = S(R20.tRamp), aRampShown = (vl20s - vb20) / tr20s;
q({ id: 't-acc-ramp', L: 1, skill: 'acceleration', level: 'Apply', type: 'quantity', unit: 'm/s^2',
  prompt: `Up the takeoff ramp, that skier slows from 10.0 m/s at the foot to ${vl20s} m/s at the lip in ${tr20s} s. Acceleration, positive in the direction of travel?`,
  ans: aRampShown, exact: -M.A_RAMP, traps: [[-aRampShown, 'sign-dropped', 'The skier is slowing while moving forward: the acceleration is negative.'], [(vl20s - vb20) * tr20s, 'multiplied', 'Divide the change in velocity by the time.']],
  hints: ['a = (v − v₀) ÷ t.', `(${vl20s} − 10.0) ÷ ${tr20s}.`, 'Slowing down while moving forward: the sign is negative.'], sol: `(${vl20s} − 10.0) ÷ ${tr20s} ≈ ${s3(aRampShown)} m/s²: the ramp’s modelled −4.0 m/s², to rounding.` });
q({ id: 't-hike-dist', L: 1, skill: 'distance-displacement', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'Before the run, the test skier hikes 20.0 m up the edge of the inrun, from its foot to the 20 m pole, then skis 20.0 m back down to the foot. Distance travelled?',
  ans: 40, traps: [[0, 'displacement-for-distance', 'That’s the displacement. Distance adds up every metre travelled.']],
  hints: ['Distance counts every metre, whichever way.', 'Up, then down.', '20.0 + 20.0.'], sol: '20.0 m up + 20.0 m down = 40.0 m.' });
q({ id: 't-hike-disp', L: 1, skill: 'distance-displacement', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'And the skier’s displacement, from the foot at the start of the hike to the foot at the end of the run?',
  ans: 0, traps: [[40, 'distance-for-displacement', 'That’s the distance. Displacement is where you ended up minus where you started.']],
  hints: ['Displacement = final position − starting position.', 'Where did they start? Where did they finish?', 'The same place.'], sol: 'They end where they started: displacement 0 m.' });
q({ id: 't-hike-speed', L: 1, skill: 'average-velocity', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: 'The hike took 56.0 s and the run down 4.0 s. Average speed for the whole trip?',
  ans: 40 / 60, traps: [[0, 'velocity-for-speed', 'That’s the average velocity. Average speed = distance ÷ time.'], [5, 'one-piece', 'That’s the run down alone. Use the whole trip: 40.0 m in 60.0 s.']],
  hints: ['Average speed = distance ÷ time.', 'Total time: 56.0 + 4.0 s.', '40.0 ÷ 60.0.'], sol: '40.0 m ÷ 60.0 s ≈ 0.667 m/s.' });
q({ id: 't-hike-vel', L: 1, skill: 'average-velocity', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: 'Average velocity for the whole trip?',
  ans: 0, traps: [[40 / 60, 'speed-for-velocity', 'That’s the average speed. Average velocity = displacement ÷ time.']],
  hints: ['Average velocity = displacement ÷ time.', 'The displacement is 0.', '0 ÷ 60.0.'], sol: '0 m ÷ 60.0 s = 0 m/s.' });
q({ id: 't-frame-pole', L: 1, skill: 'reference-frames', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'Marlo measures positions up the inrun from its foot, positive uphill. The 25 m pole is at +25.0 m and the foot at 0. The skier’s displacement from the pole to the foot?',
  ans: -25, traps: [[25, 'sign-flip', 'In Marlo’s frame uphill is positive, and the skier moves downhill.']],
  hints: ['Displacement = final − start.', '0 − (+25.0).', 'Mind the sign.'], sol: '0 − 25.0 = −25.0 m: downhill, in a frame where uphill is positive.' });
const vb25s = S(R25.vb);
q({ id: 't-frame-vel', L: 1, skill: 'reference-frames', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `In the same uphill-positive frame, the skier reaches the foot at a speed of ${vb25s} m/s. Their velocity there?`,
  ans: -vb25s, exact: -R25.vb, traps: [[vb25s, 'sign-unchanged', 'The speed is the same, but this frame calls downhill negative.']],
  hints: ['Velocity is speed with a sign.', 'Which way is the skier going?', 'Downhill is negative here.'], sol: `−${vb25s} m/s: the same motion, described in a frame with uphill positive.` });
q({ id: 't-filmer', L: 1, skill: 'reference-frames', level: 'Engineer', type: 'quantity', unit: 'm/s',
  prompt: 'On the run-out, the crew’s filmer skis alongside at a steady 9.0 m/s, the same way as the skier. The skier passes them at 12.0 m/s. The skier’s velocity as the filmer sees it, positive forward?',
  ans: 12 - 9, traps: [[21, 'added-velocities', 'Subtract the filmer’s velocity: 12.0 − 9.0.'], [12, 'ground-frame', 'That’s the velocity the crew on the snow sees.']],
  hints: ['Relative velocity = the skier’s − the filmer’s.', '12.0 − 9.0.', 'Positive means the skier pulls ahead.'], sol: '12.0 − 9.0 = +3.0 m/s: the skier pulls ahead of the filmer.' });
q({ id: 't-filmer-later', L: 1, skill: 'reference-frames', level: 'Apply', type: 'choice',
  prompt: 'A few moments later the skier, still slowing, is at 7.5 m/s. The filmer still skis at 9.0 m/s. On the filmer’s camera, the skier…',
  options: [['drifts backward at 1.5 m/s', true], ['moves forward at 7.5 m/s', false, 'ground-frame'], ['moves forward at 1.5 m/s', false, 'sign-flip'], ['stays still', false, 'added-velocities']],
  hints: ['Relative velocity = skier − filmer.', '7.5 − 9.0.', 'A negative answer means backward.'], sol: '7.5 − 9.0 = −1.5 m/s: the filmer pulls ahead, so the skier drifts back in the shot.' });
q({ id: 't-write', L: 1, skill: 'instantaneous-velocity', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “The trap says one number and you say the lip speed is a bit lower. Who’s right?” Explain the difference between the trap’s reading and the speed at the lip. Then reflect: where else have you seen an average speed and a speed at one moment disagree?',
  rubric: 'the trap measures an average over 1 m; the skier slows across it; the lip speed is the speed at one instant, a little lower; both are right answers to different questions' });
// knowledge check
const T15avg = 1 / T15;
q({ id: 'kc-t-1', L: 1, skill: 'average-velocity', level: 'Explore', type: 'quantity', unit: 'm/s', kc: true,
  prompt: `The 15 m pole run crosses the same two gates ${T15} s apart. Average velocity across the trap?`, ans: T15avg, exact: R15.trapAvg,
  traps: [[T15, 'inverted-rate', 'Divide the distance by the time.']], hints: ['Displacement ÷ time.', `1.00 ÷ ${T15}.`, 'm/s.'], sol: `1.00 ÷ ${T15} ≈ ${s3(T15avg)} m/s.` });
q({ id: 'kc-t-2', L: 1, skill: 'distance-displacement', level: 'Explore', type: 'choice', kc: true,
  prompt: 'A skier skates 8 m forward along the flat, then 3 m back. Which is true?',
  options: [['distance 11 m, displacement +5 m', true], ['distance 5 m, displacement +11 m', false, 'distance-for-displacement'], ['distance 11 m, displacement +11 m', false, 'distance-for-displacement'], ['distance 5 m, displacement +5 m', false, 'displacement-for-distance']],
  hints: ['Distance adds every metre.', 'Displacement is end − start.', '8 + 3 and 8 − 3.'], sol: 'Distance 8 + 3 = 11 m; displacement 8 − 3 = +5 m.' });
q({ id: 'kc-t-3', L: 1, skill: 'acceleration', level: 'Apply', type: 'quantity', unit: 'm/s^2', kc: true,
  prompt: 'On a flat run-out, a skier slows from 8.0 m/s to 2.0 m/s in 2.0 s. Acceleration, positive forward?', ans: (2 - 8) / 2,
  traps: [[3, 'sign-dropped', 'Slowing while moving forward: negative.']], hints: ['(v − v₀) ÷ t.', '(2.0 − 8.0) ÷ 2.0.', 'Negative.'], sol: '(2.0 − 8.0) ÷ 2.0 = −3.0 m/s².' });
q({ id: 'kc-t-4', L: 1, skill: 'instantaneous-velocity', level: 'Apply', type: 'choice', kc: true,
  prompt: 'On a different jump, a skier is still speeding up as they cross a two-gate trap. Compared with the trap’s average, the speed at the second gate is…',
  options: [['higher', true], ['lower', false, 'average-not-instant'], ['the same', false, 'average-not-instant'], ['impossible to compare', false, 'average-not-instant']],
  hints: ['Which way is the speed changing?', 'The average sits between the speed at the first gate and the second.', 'Speeding up: the end is the fastest.'], sol: 'Higher: the skier is speeding up, so the last instant is faster than the average.' });

// ================================================================ Lesson 2: Lap Graphs (phys1.motion-graphs)
// inrun from the 20 m pole: s = ½ a t², v = a t (0–4.0 s); ramp 4.0–4.32 s
const sAt = t => 0.5 * M.A_IN * t * t;
q({ id: 'g-xt-shape', L: 2, skill: 'read-xt', level: 'Explore', type: 'choice',
  prompt: 'The x–t graph of the 20 m pole run’s inrun is a curve that gets steeper and steeper. What does that tell you?',
  options: [['the skier is speeding up', true], ['the skier is moving at a steady speed', false, 'wrong-graph'], ['the skier is slowing down', false, 'wrong-graph'], ['the inrun gets steeper', false, 'graph-as-picture']],
  hints: ['Slope of x–t = velocity.', 'Steeper means a bigger slope.', 'The velocity is growing.'], sol: 'The slope is the velocity, and it grows: the skier is speeding up. (The inrun itself is a straight 18° slope; the graph isn’t a picture of it.)' });
q({ id: 'g-xt-read', L: 2, skill: 'read-xt', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'Read the inrun’s x–t graph (positions along the snow, measured from the pole). Where is the skier at t = 3.0 s?',
  ans: sAt(3), traps: [[M.A_IN * 9, 'no-half', 'Read the graph: ½ × 2.5 × 3.0² if you check it by the formula.'], [M.A_IN * 3, 'velocity-for-position', 'That’s the velocity at 3.0 s. Read the position.']],
  hints: ['Go up from 3.0 s to the curve.', 'Then across to the x-axis.', 'Check: x = ½at² = ½ × 2.5 × 3.0².'], sol: '½ × 2.5 × 3.0² = 11.25 m from the pole.' });
q({ id: 'g-chord', L: 2, skill: 'read-xt', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: 'Slope of the chord on that x–t graph from t = 0 to t = 3.0 s?',
  ans: sAt(3) / 3, traps: [[M.A_IN * 3, 'tangent-not-chord', 'That’s the tangent’s slope at 3.0 s. The chord joins the two points.']],
  hints: ['A chord joins two points.', 'Rise ÷ run: (11.25 − 0) ÷ (3.0 − 0).', 'That’s the average velocity.'], sol: '11.25 m ÷ 3.0 s = 3.75 m/s, the average velocity over the first 3.0 s.' });
q({ id: 'g-tangent', L: 2, skill: 'read-xt', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The tangent drawn at t = 3.0 s passes through (2.0 s, ${sAt(3) - 7.5} m) and (4.0 s, ${sAt(3) + 7.5} m). Velocity at 3.0 s?`,
  ans: 15 / 2, exact: M.A_IN * 3, traps: [[sAt(3) / 3, 'chord-not-tangent', 'That’s the chord from 0. Use the tangent’s two points.'], [(sAt(3) + 7.5) / 4, 'position-over-time', 'That’s one point’s x ÷ t. Use rise ÷ run between the two points.']],
  hints: ['Velocity at an instant = the tangent’s slope.', 'Rise: 18.75 − 3.75. Run: 4.0 − 2.0.', '15.0 ÷ 2.0.'], sol: '(18.75 − 3.75) ÷ (4.0 − 2.0) = 7.5 m/s.' });
q({ id: 'g-vt-read', L: 2, skill: 'read-vt', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: 'On the inrun’s v–t graph, what is the skier’s speed at t = 1.6 s?', ans: M.A_IN * 1.6,
  traps: [[1.6, 'read-time-axis', 'That’s the time. Read the velocity axis.']], hints: ['Go up from 1.6 s to the line.', 'Then across to the v-axis.', 'Check: v = 2.5 × 1.6.'], sol: '2.5 × 1.6 = 4.0 m/s.' });
q({ id: 'g-vt-slope', L: 2, skill: 'read-vt', level: 'Apply', type: 'quantity', unit: 'm/s^2',
  prompt: 'A slower test run’s v–t graph on the run-out falls in a straight line from 9.0 m/s to 0 in 3.0 s. The skier’s acceleration, positive forward?',
  ans: -M.V_OUT_SLOW / M.T_OUT_SLOW, traps: [[3, 'sign-dropped', 'The line slopes down: the slope is negative.'], [13.5, 'area-not-slope', 'That’s the area. The slope is rise ÷ run.']],
  hints: ['Acceleration = slope of v–t.', '(0 − 9.0) ÷ 3.0.', 'Negative.'], sol: '(0 − 9.0) ÷ 3.0 = −3.0 m/s².' });
q({ id: 'g-area-runout', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'How far did that slower run travel on the run-out before it stopped? Use the area under its v–t line.',
  ans: 0.5 * M.V_OUT_SLOW * M.T_OUT_SLOW, traps: [[M.V_OUT_SLOW * M.T_OUT_SLOW, 'rectangle-not-triangle', 'The area is a triangle: half of base × height.'], [-3, 'slope-not-area', 'That’s the slope. The distance is the area.']],
  hints: ['The area is a triangle.', '½ × base × height.', '½ × 3.0 × 9.0.'], sol: '½ × 3.0 s × 9.0 m/s = 13.5 m.' });
q({ id: 'g-area-part', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'How far did the slower run travel in the first 1.0 s of its run-out, while its speed fell from 9.0 m/s to 6.0 m/s?',
  ans: 0.5 * (9 + 6) * 1, traps: [[6, 'one-piece', 'Add the triangle on top of the rectangle.'], [9, 'whole-rectangle', 'The line slopes down: use the average height, (9.0 + 6.0) ÷ 2.']],
  hints: ['The area is a trapezoid: a rectangle with a triangle on top.', '½ × (9.0 + 6.0) × 1.0.', 'In metres.'], sol: '½ × (9.0 + 6.0) × 1.0 = 7.5 m.' });
q({ id: 'g-area-start', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'A test run from a start nobody wrote down: its v–t graph rises in a straight line from 0 to 9.5 m/s in 3.8 s, reaching the foot of the takeoff ramp. How far up the inrun did it start?',
  ans: 0.5 * 9.5 * 3.8, traps: [[9.5 * 3.8, 'rectangle-not-triangle', 'The area is a triangle: ½ × base × height.'], [9.5 / 3.8, 'slope-not-area', 'That’s the slope (the acceleration). The distance is the area.']],
  hints: ['Distance = area under v–t.', 'A triangle.', '½ × 3.8 × 9.5.'], sol: '½ × 3.8 s × 9.5 m/s = 18.05 m: between the 15 m and 20 m poles.' });
q({ id: 'g-at', L: 2, skill: 'sketch-graphs', level: 'Apply', type: 'choice',
  prompt: 'Which a–t graph matches the 20 m pole run from the pole to the lip?',
  options: [['a level line at +2.5 m/s², then a level line at −4.0 m/s²', true], ['a line rising from 0 to 10.0, then falling a little', false, 'wrong-graph'], ['a level line at +2.5 m/s², then a level line at 0', false, 'slowing-is-zero'], ['a curve that gets steeper', false, 'wrong-graph']],
  hints: ['a–t shows the acceleration at each moment.', 'Each stretch has one constant acceleration.', 'Inrun +2.5; ramp −4.0.'], sol: 'Two level lines: +2.5 m/s² on the inrun, −4.0 m/s² on the ramp. The rising-then-falling line is the v–t graph.' });
q({ id: 'g-sketch', L: 2, skill: 'sketch-graphs', level: 'Engineer', type: 'choice',
  prompt: 'Which x–t graph matches the run-out, from the moment the skier rolls onto the flat until they stop?',
  options: [['a curve rising less and less steeply, ending level', true], ['a straight rising line', false, 'wrong-graph'], ['a curve rising more and more steeply', false, 'wrong-graph'], ['a straight line sloping down to zero', false, 'graph-as-picture']],
  hints: ['Slope of x–t = velocity.', 'The velocity falls to zero.', 'So the slope shrinks to zero, but x still grows.'], sol: 'Position keeps growing, but more slowly, and the curve goes level when the skier stops.' });
q({ id: 'g-write', L: 2, skill: 'sketch-graphs', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “Tell me the lap’s story from the v–t graph alone.” Describe each stretch (inrun, ramp, run-out) by its slope and its area. Then reflect: which graph would you rather read as a coach, x–t or v–t, and why?',
  rubric: 'inrun: rising line (speeding up), area = inrun length; ramp: falling line (slowing), small area = ramp length; run-out: falling line to zero, area = stopping distance; slope = acceleration, area = distance' });
q({ id: 'kc-g-1', L: 2, skill: 'read-vt', level: 'Explore', type: 'quantity', unit: 'm/s^2', kc: true,
  prompt: 'A v–t line rises from 2.0 m/s to 9.0 m/s in 2.0 s. Acceleration?', ans: 3.5, traps: [[4.5, 'height-not-slope', 'That’s a height ÷ time. Use the change: (9.0 − 2.0) ÷ 2.0.'], [11, 'area-not-slope', 'That’s the area. The slope is rise ÷ run.']],
  hints: ['Slope = rise ÷ run.', '(9.0 − 2.0) ÷ 2.0.', 'm/s².'], sol: '7.0 ÷ 2.0 = 3.5 m/s².' });
q({ id: 'kc-g-2', L: 2, skill: 'area-displacement', level: 'Apply', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A v–t line falls from 6.0 m/s to 0 in 4.0 s. Distance travelled?', ans: 12, traps: [[24, 'rectangle-not-triangle', 'Half of base × height.']],
  hints: ['Area = displacement.', 'A triangle.', '½ × 4.0 × 6.0.'], sol: '½ × 4.0 × 6.0 = 12 m.' });
q({ id: 'kc-g-3', L: 2, skill: 'sketch-graphs', level: 'Explore', type: 'choice', kc: true,
  prompt: 'A level line on a v–t graph means…', options: [['a steady speed', true], ['standing still', false, 'graph-as-picture'], ['speeding up', false, 'wrong-graph'], ['a flat piece of snow', false, 'graph-as-picture']],
  hints: ['Read the height: the velocity.', 'Level: the velocity isn’t changing.', 'Zero slope: zero acceleration.'], sol: 'A steady speed (it’s only standing still if the line is at 0).' });

// ================================================================ Lesson 3: Inrun to Run-out (phys1.accelerated-motion)
const vb15s = S(R15.vb), vl15fromShown = Math.sqrt(vb15s ** 2 - 2 * M.A_RAMP * M.RAMP), vl15s = S(vl15fromShown);
q({ id: 'c-choose', L: 3, skill: 'kinematic-equations', level: 'Explore', type: 'choice',
  prompt: 'On the inrun you know v₀ = 0, a = 2.5 m/s² and the distance. You want the speed at the foot. No time is given. Which equation?',
  options: [['v² = v₀² + 2aΔx', true], ['v = v₀ + at', false, 'wrong-equation'], ['Δx = v₀t + ½at²', false, 'wrong-equation'], ['Δx = ½(v₀ + v)t', false, 'wrong-equation']],
  hints: ['List what you know and what you want.', 'Which quantity is neither known nor wanted?', 'Pick the equation without t.'], sol: 'v² = v₀² + 2aΔx: it leaves out t, which you neither know nor need.' });
q({ id: 'c-foot', L: 3, skill: 'kinematic-equations', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: 'From rest at the 15 m pole, the skier speeds up at 2.5 m/s² for 15.0 m. Speed at the foot of the takeoff ramp?',
  ans: R15.vb, traps: [[75, 'no-sqrt', 'That’s v². Take the square root.'], [Math.sqrt(2.5 * 15), 'forgot-2a', 'v² = 2aΔx: don’t forget the 2.'], [37.5, 'no-sqrt', 'That’s aΔx. v² = 2aΔx, then the square root.']],
  hints: ['v² = v₀² + 2aΔx.', 'v² = 0 + 2 × 2.5 × 15.0 = 75.', '√75.'], sol: `v = √(2 × 2.5 × 15.0) = √75 ≈ ${s3(R15.vb)} m/s.` });
q({ id: 'c-foot-t', L: 3, skill: 'kinematic-equations', level: 'Apply', type: 'quantity', unit: 's',
  prompt: `How long did that take, from the pole to the foot (${vb15s} m/s at 2.5 m/s²)?`,
  ans: vb15s / 2.5, exact: R15.tIn, traps: [[15 / 2.5, 'wrong-equation', '15.0 ÷ 2.5 divides a distance by an acceleration: that isn’t a time. Use v = v₀ + at.'], [vb15s * 2.5, 'multiplied', 't = v ÷ a.']],
  hints: ['v = v₀ + at.', `t = (${vb15s} − 0) ÷ 2.5.`, 'In seconds.'], sol: `${vb15s} ÷ 2.5 ≈ ${s3(vb15s / 2.5)} s.` });
q({ id: 'c-pole-for', L: 3, skill: 'kinematic-equations', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'Which inrun length, from rest at 2.5 m/s², gives 9.0 m/s at the foot?',
  ans: 81 / 5, traps: [[81 / 2.5, 'forgot-2a', 'Δx = v² ÷ 2a: divide by 2 × 2.5.'], [9 / 2.5, 'time-for-distance', 'That’s the time, v ÷ a.']],
  hints: ['v² = 2aΔx, so Δx = v² ÷ 2a.', '9.0² = 81.', '81 ÷ 5.0.'], sol: '9.0² ÷ (2 × 2.5) = 81 ÷ 5.0 = 16.2 m up the inrun.' });
q({ id: 'c-lip', L: 3, skill: 'multi-stage', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The 15 m pole run reaches the foot at ${vb15s} m/s, then climbs the 3.0 m takeoff ramp slowing at 4.0 m/s². Speed at the lip?`,
  ans: vl15fromShown, exact: R15.vl, traps: [[vb15s, 'one-stage', 'That’s the speed at the foot. Carry it up the ramp.'], [Math.sqrt(vb15s ** 2 + 24), 'sign-flip', 'The ramp slows the skier: a = −4.0 m/s².'], [vb15s - 4, 'v-minus-a', 'Speed and acceleration can’t be subtracted. Use v² = v₀² + 2aΔx.']],
  hints: ['Stage 2 starts with stage 1’s final speed.', 'v² = v₀² + 2aΔx with a = −4.0, Δx = 3.0.', `v² = ${vb15s}² − 24.`], sol: `v² = ${vb15s}² − 2 × 4.0 × 3.0 ≈ ${s3(vl15fromShown ** 2)}, so v ≈ ${s3(vl15fromShown)} m/s.` });
const tTot15 = vb15s / 2.5 + (vb15s - vl15s) / 4;
q({ id: 'c-multi-t', L: 3, skill: 'multi-stage', level: 'Engineer', type: 'quantity', unit: 's',
  prompt: `Total time from the 15 m pole to the lip? (Foot: ${vb15s} m/s; lip: ${vl15s} m/s.)`,
  ans: tTot15, exact: R15.tIn + R15.tRamp, traps: [[vb15s / 2.5, 'one-stage', 'Add the time on the ramp.'], [(vb15s - vl15s) / 4, 'one-stage', 'Add the time on the inrun.']],
  hints: ['Two stages, two times.', `Inrun: ${vb15s} ÷ 2.5. Ramp: (${vb15s} − ${vl15s}) ÷ 4.0.`, 'Add them.'], sol: `${s3(vb15s / 2.5)} + ${s3((vb15s - vl15s) / 4)} ≈ ${s3(tTot15)} s.` });
q({ id: 'c-stop', L: 3, skill: 'stopping-distance', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'The design run (the 25 m pole) rolls onto the flat run-out at 12.0 m/s and slows steadily at 3.0 m/s² (modelled). Stopping distance?',
  ans: K.stoppingDistance(12, 3), traps: [[48, 'forgot-2a', 'd = v² ÷ 2a: divide by 2 × 3.0.'], [4, 'time-for-distance', 'That’s the time to stop, v ÷ a.']],
  hints: ['v² = v₀² + 2aΔx, with v = 0.', 'Δx = v₀² ÷ 2a.', '144 ÷ 6.0.'], sol: '12.0² ÷ (2 × 3.0) = 144 ÷ 6.0 = 24.0 m.' });
q({ id: 'c-stop-t', L: 3, skill: 'kinematic-equations', level: 'Explore', type: 'quantity', unit: 's',
  prompt: 'How long does that stop take?', ans: K.stoppingTime(12, 3), traps: [[36, 'multiplied', 't = v ÷ a.'], [0.25, 'inverted-rate', 'That’s a ÷ v.']],
  hints: ['v = v₀ + at, with v = 0.', 't = 12.0 ÷ 3.0.', 'In seconds.'], sol: '12.0 ÷ 3.0 = 4.0 s.' });
q({ id: 'c-ratio', L: 3, skill: 'stopping-distance', level: 'Apply', type: 'number',
  prompt: 'The slower run reached the run-out at 9.0 m/s and stopped in 13.5 m (Lesson 2). The design run reaches it at 12.0 m/s with the same slowdown. How many times as far does it need? (A plain number.)',
  ans: (12 / 9) ** 2, traps: [[12 / 9, 'linear-in-v', 'Stopping distance grows with v², not v.'], [24 - 13.5, 'difference-for-ratio', '“How many times” divides.']],
  hints: ['d ∝ v².', 'Speed ratio 12.0 ÷ 9.0.', 'Square it.'], sol: '(12.0 ÷ 9.0)² = 16/9 ≈ 1.78: 13.5 × 1.78 = 24.0 m.' });
q({ id: 'c-why', L: 3, skill: 'stopping-distance', level: 'Apply', type: 'choice',
  prompt: 'Why does the stopping distance grow faster than the speed?',
  options: [['a faster skier needs more time to stop and covers more ground each second', true], ['a faster skier has a smaller deceleration', false, 'decel-changes'], ['the run-out is steeper at speed', false, 'decel-changes'], ['it doesn’t: double the speed, double the distance', false, 'linear-in-v']],
  hints: ['Time to stop = v ÷ a.', 'Average speed while stopping = v ÷ 2.', 'Distance = (v ÷ 2) × (v ÷ a).'], sol: 'Twice the speed takes twice as long to stop, at twice the average speed: four times the distance.' });
const tFall = K.fallTime(M.SIDE_H), vFall = K.fallSpeed(M.SIDE_H);
q({ id: 'c-fall-t', L: 3, skill: 'free-fall', level: 'Explore', type: 'quantity', unit: 's',
  prompt: 'Marlo drops a snowball from the side of Tabletop 4’s deck, 3.5 m above the run-out snow. Ignoring air, how long does it fall?',
  ans: tFall, traps: [[Math.sqrt(3.5 / 9.8), 'no-two', 't = √(2h ÷ g).'], [3.5 / 9.8, 'no-sqrt', 'Take the square root.']],
  hints: ['From rest: h = ½gt².', 't = √(2h ÷ g).', '√(7.0 ÷ 9.8).'], sol: `√(2 × 3.5 ÷ 9.8) ≈ ${s3(tFall)} s.` });
q({ id: 'c-fall-v', L: 3, skill: 'free-fall', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `How fast is it falling when it reaches the snow (${s3(tFall)} s later)?`, ans: 9.8 * S(tFall), exact: vFall,
  traps: [[9.8 * S(tFall) / 2, 'average-speed', 'That’s the average speed of the fall. The final speed is g × t.'], [9.8 * 3.5, 'no-sqrt', 'v = √(2gh), or g × t.'], [9.8, 'g-is-speed', 'g is an acceleration. Multiply by the time.']],
  hints: ['v = v₀ + gt, from rest.', `9.8 × ${s3(tFall)}.`, 'Or √(2gh).'], sol: `9.8 × ${s3(tFall)} ≈ ${s3(9.8 * S(tFall))} m/s.` });
q({ id: 'c-write', L: 3, skill: 'multi-stage', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “If we moved the start 5 m higher, would the skier reach the lip 5 m/s faster?” Use the two stages (inrun, ramp) to explain why not. Then reflect: which stage was easiest to get wrong, and why?',
  rubric: 'speed depends on √(distance), not distance; v² grows by 2a × 5 = 25 m²/s² on the inrun; the ramp then takes 24 m²/s² off v²; e.g. 20 m → 8.72 m/s, 25 m → 10.05 m/s: about 1.3 m/s more' });
q({ id: 'kc-c-1', L: 3, skill: 'stopping-distance', level: 'Explore', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A skier at 10.0 m/s slows steadily at 2.0 m/s². Stopping distance?', ans: 25, traps: [[50, 'forgot-2a', 'Divide by 2a.'], [5, 'time-for-distance', 'That’s the time.']],
  hints: ['d = v² ÷ 2a.', '100 ÷ 4.0.', 'm.'], sol: '100 ÷ 4.0 = 25 m.' });
q({ id: 'kc-c-2', L: 3, skill: 'free-fall', level: 'Apply', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A dropped glove falls for 0.60 s. How far?', ans: 0.5 * 9.8 * 0.36, traps: [[9.8 * 0.36, 'no-half', 'h = ½gt².'], [9.8 * 0.6, 'velocity-for-distance', 'That’s its speed, g × t.']],
  hints: ['h = ½gt².', '½ × 9.8 × 0.60².', 'm.'], sol: '½ × 9.8 × 0.36 ≈ 1.76 m.' });
q({ id: 'kc-c-3', L: 3, skill: 'multi-stage', level: 'Apply', type: 'choice', kc: true,
  prompt: 'In a two-stage problem, what links the stages?',
  options: [['the speed at the end of stage 1 is the starting speed of stage 2', true], ['both stages have the same acceleration', false, 'one-stage'], ['both stages take the same time', false, 'one-stage'], ['the distances are equal', false, 'one-stage']],
  hints: ['Where do the stages meet?', 'What does the skier carry across?', 'Their speed.'], sol: 'The speed where they meet: stage 1’s final speed is stage 2’s v₀.' });

// ================================================================ Lesson 4: Arrows at the Lip (phys1.vectors)
const inr = V.fromPolar(25, -M.TH), rmp = V.fromPolar(M.RAMP, M.TH), D25 = M.disp(25);
const inxS = S(inr.x), inyS = S(inr.y), rxS = S(rmp.x), ryS = S(rmp.y), sumx = inxS + rxS, sumy = inyS + ryS;
q({ id: 'v-scalar', L: 4, skill: 'scalars-vectors', level: 'Explore', type: 'multi',
  prompt: 'Tick every vector.',
  options: [['the displacement from the 25 m pole to the lip', true], ['the skier’s velocity at the lip', true], ['the acceleration on the run-out', true], ['the trap time, 0.0976 s', false, 'scalar-for-vector'], ['the 28.0 m skied along the snow', false, 'scalar-for-vector'], ['a speed of 12.0 m/s', false, 'scalar-for-vector']],
  hints: ['Does it have a direction?', 'Time, distance and speed are sizes only.', 'Three are vectors.'], sol: 'Displacement, velocity and acceleration have directions. Time, distance and speed don’t.' });
q({ id: 'v-in-x', L: 4, skill: 'components', level: 'Explore', type: 'quantity', unit: 'm',
  prompt: 'The inrun from the 25 m pole is 25.0 m along the snow, 18° below horizontal. Its across component?', ans: inr.x,
  traps: [[-inr.y, 'sin-cos-swap', 'That’s the up-down part. Across goes with cos.'], [25, 'magnitude-for-component', 'That’s the whole arrow.']],
  hints: ['Across is next to the 18° angle.', 'cos goes with the side next to the angle.', '25.0 cos 18°.'], sol: `25.0 cos 18° ≈ ${s3(inr.x)} m.` });
q({ id: 'v-in-y', L: 4, skill: 'components', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'Its vertical component, positive up?', ans: inr.y,
  traps: [[-inr.y, 'sign-dropped', 'The inrun goes down: negative when up is positive.'], [-inr.x, 'sin-cos-swap', 'Up-down goes with sin.']],
  hints: ['Opposite the angle: sin.', '25.0 sin 18°.', 'Down is negative.'], sol: `−25.0 sin 18° ≈ ${s3(inr.y)} m.` });
q({ id: 'v-sum-x', L: 4, skill: 'add-vectors', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `Add the inrun (${inxS}, ${inyS}) m and the ramp (${rxS}, ${ryS}) m. Across component of the displacement from the pole to the lip?`, ans: sumx, exact: D25.x,
  traps: [[inxS - rxS, 'subtracted', 'Both go forward: add the across parts.']],
  hints: ['Tip to tail: add the components.', `${inxS} + ${rxS}.`, 'm.'], sol: `${inxS} + ${rxS} = ${s3(sumx)} m.` });
q({ id: 'v-sum-y', L: 4, skill: 'add-vectors', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'And its vertical component, positive up?', ans: sumy, exact: D25.y,
  traps: [[inyS - ryS, 'sign-dropped', 'The ramp’s part is up (+' + ryS + '): add it.'], [-inyS + ryS, 'sign-flip', 'The inrun’s part is down: negative.']],
  hints: ['Add the up parts, with signs.', `${inyS} + ${ryS}.`, 'Negative: the lip is below the pole.'], sol: `${inyS} + ${ryS} = ${s3(sumy)} m.` });
const sxS = S(D25.x), syS = S(D25.y), magS = Math.hypot(sxS, syS), angS = atand(-syS / sxS);
q({ id: 'v-sum-mag', L: 4, skill: 'resultant', level: 'Engineer', type: 'quantity', unit: 'm',
  prompt: `The displacement is (${sxS}, ${syS}) m. Its size?`, ans: magS, exact: V.mag(D25),
  traps: [[sxS - syS, 'added-components', 'Use Pythagoras, not a sum.'], [28, 'distance-for-displacement', 'That’s the distance along the snow. Displacement is the straight line.']],
  hints: ['√(across² + up²).', `√(${sxS}² + ${(-syS)}²).`, 'm.'], sol: `√(${sxS}² + ${-syS}²) ≈ ${s3(magS)} m: shorter than the 28.0 m skied.` });
q({ id: 'v-sum-angle', L: 4, skill: 'resultant', level: 'Engineer', type: 'quantity', unit: 'deg',
  prompt: 'Its direction, in degrees below horizontal?', ans: angS, exact: atand(-D25.y / D25.x),
  traps: [[90 - angS, 'angle-from-vertical', 'Measure from the horizontal.'], [18, 'one-piece', '18° is the inrun alone. The ramp bends the total.']],
  hints: ['tan θ = down ÷ across.', `tan⁻¹(${-syS} ÷ ${sxS}).`, 'Below horizontal.'], sol: `tan⁻¹(${-syS} ÷ ${sxS}) ≈ ${s3(angS)}° below horizontal.` });
const vf = V.fromPolar(R25.vb, -M.TH), vlip = V.fromPolar(R25.vl, M.TH);
const vfyS = S(vf.y), vlyS = S(vlip.y), vfxS = S(vf.x), vlxS = S(vlip.x);
const dSpeed = Math.hypot(vfxS, vfyS) - Math.hypot(vlxS, vlyS);
q({ id: 'v-dvy', L: 4, skill: 'add-vectors', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `At the foot, the design run moves at (${vfxS}, ${vfyS}) m/s; at the lip, at (${vlxS}, ${vlyS}) m/s (the curve at the foot turns the skier upward). Change in the vertical velocity, positive up?`,
  ans: vlyS - vfyS, exact: vlip.y - vf.y, traps: [[vlyS + vfyS, 'sign-dropped', 'Subtract the starting value: ' + vlyS + ' − (' + vfyS + ').'], [-dSpeed, 'speed-not-velocity', 'That’s the change in speed. The velocity also turned.'], [R25.vl - R25.vb, 'speed-not-velocity', 'That’s the change in speed. The velocity also turned.']],
  hints: ['Change = final − starting.', `${vlyS} − (${vfyS}).`, 'Minus a negative is plus.'], sol: `${vlyS} − (${vfyS}) = +${s3(vlyS - vfyS)} m/s, though the speed fell by only ${s3(dSpeed)} m/s.` });
const tvx = S(R25.vx), tvy = S(R25.vT.y), tsp = Math.hypot(tvx, tvy), tang = atand(-tvy / tvx);
q({ id: 'v-touch', L: 4, skill: 'resultant', level: 'Apply', type: 'quantity', unit: 'm/s',
  prompt: `The crew’s camera shows the design run touching down with velocity components (${tvx}, ${tvy}) m/s. Touchdown speed?`, ans: tsp, exact: R25.speed,
  traps: [[tvx - tvy, 'added-components', 'Use Pythagoras.'], [S(R25.vl), 'same-speed', 'That’s the lip speed. The skier fell and sped up.']],
  hints: ['√(across² + up²).', `√(${tvx}² + ${-tvy}²).`, 'm/s.'], sol: `√(${tvx}² + ${-tvy}²) ≈ ${s3(tsp)} m/s.` });
q({ id: 'v-touch-angle', L: 4, skill: 'resultant', level: 'Apply', type: 'quantity', unit: 'deg',
  prompt: 'Its direction, in degrees below horizontal?', ans: tang, exact: R25.below,
  traps: [[90 - tang, 'angle-from-vertical', 'Measure from the horizontal.'], [18, 'same-angle', 'It leaves at 18° but lands lower, so it comes down steeper.']],
  hints: ['tan θ = down ÷ across.', `tan⁻¹(${-tvy} ÷ ${tvx}).`, 'Below horizontal.'], sol: `tan⁻¹(${-tvy} ÷ ${tvx}) ≈ ${s3(tang)}° below horizontal.` });
q({ id: 'v-write', L: 4, skill: 'scalars-vectors', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “Between the foot and the lip the skier lost about a metre per second. Did their velocity change by about a metre per second?” Explain with the arrows. Then reflect: where in skiing does direction matter as much as speed?',
  rubric: 'the speed fell a little but the direction turned from 18° down to 18° up; the vertical velocity changed by about 6.6 m/s; velocity is a vector, so a turn is a change' });
q({ id: 'kc-v-1', L: 4, skill: 'scalars-vectors', level: 'Explore', type: 'choice', kc: true,
  prompt: 'Which is a vector?', options: [['12.0 m/s forward', true], ['12.0 m/s', false, 'vector-for-scalar'], ['24.0 m', false, 'vector-for-scalar'], ['4.0 s', false, 'vector-for-scalar']],
  hints: ['Look for a direction.', 'Only one has one.', '“Forward”.'], sol: '12.0 m/s forward: a speed with a direction is a velocity.' });
q({ id: 'kc-v-2', L: 4, skill: 'components', level: 'Apply', type: 'quantity', unit: 'm/s', kc: true,
  prompt: 'A velocity of 10.0 m/s at 30° above horizontal. Across component?', ans: 10 * cos(30),
  traps: [[5, 'sin-cos-swap', 'Across goes with cos.'], [10, 'magnitude-for-component', 'That’s the whole arrow.']], hints: ['Next to the angle: cos.', '10.0 cos 30°.', 'm/s.'], sol: '10.0 cos 30° ≈ 8.66 m/s.' });
q({ id: 'kc-v-3', L: 4, skill: 'resultant', level: 'Apply', type: 'quantity', unit: 'm', kc: true,
  prompt: 'A displacement of 6.0 m across and 8.0 m down. Its size?', ans: 10, traps: [[14, 'added-components', 'Use Pythagoras.']],
  hints: ['√(6.0² + 8.0²).', '√100.', 'm.'], sol: '√(36 + 64) = 10 m.' });

// ================================================================ Lesson 5: Landing Zones (phys1.projectile-motion)
const vl15S = S(R15.vl), L15 = K.launch(vl15S, M.TH), vx15 = S(L15.vx), vy15 = S(L15.vy);
q({ id: 'z-indep', L: 5, skill: 'independence', level: 'Explore', type: 'choice',
  prompt: 'The crew films the air side-on at 50 frames per second. Every 5 frames (0.10 s), they mark the skier’s x. The gaps between those marks…',
  options: [['stay the same', true], ['shrink, because the skier slows in the air', false, 'motion-needs-force'], ['grow, because gravity speeds the skier up', false, 'gravity-across'], ['shrink on the way up and grow on the way down', false, 'horizontal-sets-time']],
  hints: ['What acts on the skier in the air, in the model?', 'Only g, straight down.', 'Nothing changes the across speed.'], sol: 'They stay the same: nothing pushes across in the model, so vₓ is constant.' });
q({ id: 'z-comp-x', L: 5, skill: 'components', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: `The 15 m pole run leaves the lip at ${vl15S} m/s, 18° above horizontal (no pop: along the ramp). Across component?`, ans: L15.vx, exact: R15.vx,
  traps: [[L15.vy, 'sin-cos-swap', 'That’s the up part. Across goes with cos.'], [vl15S, 'magnitude-for-component', 'That’s the whole speed.']],
  hints: ['Across: cos.', `${vl15S} cos 18°.`, 'm/s.'], sol: `${vl15S} cos 18° ≈ ${s3(L15.vx)} m/s.` });
q({ id: 'z-comp-y', L: 5, skill: 'components', level: 'Explore', type: 'quantity', unit: 'm/s',
  prompt: 'Its up component?', ans: L15.vy, exact: R15.vy, traps: [[L15.vx, 'sin-cos-swap', 'Up goes with sin.']],
  hints: ['Up: sin.', `${vl15S} sin 18°.`, 'm/s.'], sol: `${vl15S} sin 18° ≈ ${s3(L15.vy)} m/s.` });
q({ id: 'z-strobe', L: 5, skill: 'independence', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `So how far apart are the x marks, every 0.10 s (vₓ = ${vx15} m/s)?`, ans: vx15 * 0.1, exact: R15.vx * 0.1,
  traps: [[vx15, 'per-second', 'That’s the distance in 1 s. The marks are 0.10 s apart.']], hints: ['Across is steady.', 'Distance = vₓ × t.', `${vx15} × 0.10.`], sol: `${vx15} × 0.10 ≈ ${s3(vx15 * 0.1)} m, every gap.` });
const tup15 = vy15 / 9.8, pk15 = vy15 ** 2 / 19.6, air15 = 2 * vy15 / 9.8, x15 = vx15 * air15;
q({ id: 'z-tup', L: 5, skill: 'flight', level: 'Apply', type: 'quantity', unit: 's',
  prompt: `With v_y = ${vy15} m/s at takeoff, how long until the peak?`, ans: tup15, exact: R15.tUp,
  traps: [[2 * tup15, 'full-flight', 'That’s the whole flight back to lip height. The peak is halfway.'], [vl15S / 9.8, 'speed-not-component', 'Use the up component, not the speed.']],
  hints: ['At the peak, v_y = 0.', 't = v_y ÷ g.', `${vy15} ÷ 9.8.`], sol: `${vy15} ÷ 9.8 ≈ ${s3(tup15)} s.` });
q({ id: 'z-peak', L: 5, skill: 'flight', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: 'How high above the lip is the peak?', ans: pk15, exact: R15.peak,
  traps: [[vy15 ** 2 / 9.8, 'no-two', 'Divide by 2g.'], [vl15S ** 2 / 19.6, 'speed-not-component', 'Use v_y, not the speed.']],
  hints: ['h = v_y² ÷ 2g.', `${vy15}² ÷ 19.6.`, 'm.'], sol: `${vy15}² ÷ 19.6 ≈ ${s3(pk15)} m.` });
q({ id: 'z-airtime', L: 5, skill: 'flight', level: 'Apply', type: 'quantity', unit: 's',
  prompt: 'The deck is at lip height. How long until the skier is back at lip height?', ans: air15, exact: R15.tLip,
  traps: [[tup15, 'half-flight', 'That’s only up to the peak. Down takes as long again.']],
  hints: ['Up and down to the same height take equal times.', '2 × t_up.', `2 × ${vy15} ÷ 9.8.`], sol: `2 × ${vy15} ÷ 9.8 ≈ ${s3(air15)} s.` });
q({ id: 'z-deck-x', L: 5, skill: 'predict-landing', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `Where does the 15 m pole run land: how far from the lip? (vₓ = ${vx15} m/s; the deck is 5.0 m long.)`, ans: x15, exact: R15.x,
  traps: [[vx15 * tup15, 'half-flight', 'That’s where the peak is. Use the whole airtime.'], [5, 'knuckle-not-landing', 'The knuckle is where the deck ends, not where this skier lands.']],
  hints: ['Lip height again after the airtime.', 'x = vₓ × airtime.', 'Is it less than 5.0 m? Then it’s on the deck.'], sol: `${vx15} × ${s3(air15)} ≈ ${s3(x15)} m: on the deck, short of the knuckle.` });
const vx25 = S(R25.vx), vy25 = S(R25.vy), xLip25 = vx25 * 2 * vy25 / 9.8;
q({ id: 'z-clear', L: 5, skill: 'predict-landing', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `The design run leaves the lip at (${vx25}, ${vy25}) m/s. If the deck went on for ever, how far out would it come back to lip height?`, ans: xLip25, exact: R25.xLip,
  traps: [[vx25 * vy25 / 9.8, 'half-flight', 'Use the whole airtime, 2v_y ÷ g.']],
  hints: ['Airtime to lip height: 2v_y ÷ g.', 'x = vₓ × airtime.', `${vx25} × 2 × ${vy25} ÷ 9.8.`], sol: `${vx25} × ${s3(2 * vy25 / 9.8)} ≈ ${s3(xLip25)} m: past the 5.0 m knuckle, so the skier clears the deck and comes down on the landing slope.` });
// slope touchdown from shown values: (g/2)t² + (m vx − vy)t − m·DECK... with m = −tan27, line y = −tan27 (x − 5)
const mS = -Math.tan(M.SLOPE * RAD), tdS = M.touchdownOnProfile(vx25, vy25, 9.8, M.PROFILE);
q({ id: 'z-slope-t', L: 5, skill: 'predict-landing', level: 'Engineer', type: 'quantity', unit: 's',
  prompt: `The landing slope starts at the knuckle (5.0 m out, at lip height) and drops at 27°: y = −tan 27° × (x − 5.0). With x = ${vx25}t and y = ${vy25}t − 4.9t², when does the design run touch down?`,
  ans: tdS.t, exact: R25.t, traps: [[2 * vy25 / 9.8, 'level-landing', 'That’s when it’s back at lip height. The slope is lower, so it flies longer.'], [K.airtime(vy25, 9.8, -M.DROP), 'flat-not-slope', 'That’s the time to the flat bottom. It meets the slope first.'], [2.548 / (4.9 * tdS.t), 'earlier-root', 'That root is where the path crosses the slope’s line extended back over the deck, before the knuckle. Take the later one.']],
  hints: ['Set the skier’s y equal to the slope’s y.', `${vy25}t − 4.9t² = −0.5095 × (${vx25}t − 5.0).`, 'Solve the quadratic. Both roots are positive: the earlier one is over the deck, where there is no slope, so take the later one.'], sol: `4.9t² − (${vy25} + 0.5095 × ${vx25})t − 2.548 = 0 → t ≈ ${s3(tdS.t)} s.` });
q({ id: 'z-slope-x', L: 5, skill: 'predict-landing', level: 'Engineer', type: 'quantity', unit: 'm',
  prompt: `So how far from the lip does it touch down (vₓ = ${vx25} m/s)?`, ans: vx25 * S(tdS.t), exact: R25.x,
  traps: [[xLip25, 'level-landing', 'That’s at lip height. Use the touchdown time.'], [M.SLOPE_END, 'slope-end', 'That’s the bottom of the slope. Use x = vₓt.']],
  hints: ['x = vₓ × t.', `${vx25} × ${s3(tdS.t)}.`, 'Check it’s between 5.0 and 11.9 m.'], sol: `${vx25} × ${s3(tdS.t)} ≈ ${s3(vx25 * S(tdS.t))} m: on the landing slope, before it meets the flat at 11.9 m.` });
const vx30 = S(R30.vx), vy30 = S(R30.vy), tf30 = (vy30 + Math.sqrt(vy30 ** 2 + 2 * 9.8 * 3.5)) / 9.8;
q({ id: 'z-flat-t', L: 5, skill: 'predict-landing', level: 'Engineer', type: 'quantity', unit: 's',
  prompt: `The 30 m pole run leaves at (${vx30}, ${vy30}) m/s and flies past the end of the slope. How long until it reaches the flat bottom, 3.5 m below the lip?`, ans: tf30, exact: R30.t,
  traps: [[2 * vy30 / 9.8, 'level-landing', 'The flat bottom is 3.5 m below the lip.'], [Math.sqrt(7 / 9.8), 'no-launch', 'That’s a drop from rest. The skier starts moving up.']],
  hints: [`${vy30}t − 4.9t² = −3.5.`, '4.9t² − ' + vy30 + 't − 3.5 = 0.', 'The positive root.'], sol: `t = (${vy30} + √(${vy30}² + 68.6)) ÷ 9.8 ≈ ${s3(tf30)} s.` });
q({ id: 'z-flat-x', L: 5, skill: 'predict-landing', level: 'Apply', type: 'quantity', unit: 'm',
  prompt: `How far from the lip does it land (vₓ = ${vx30} m/s, ${s3(tf30)} s)?`, ans: vx30 * S(tf30), exact: R30.x,
  traps: [[M.SLOPE_END, 'slope-end', 'That’s where the slope meets the flat.']],
  hints: ['x = vₓ × t.', `${vx30} × ${s3(tf30)}.`, 'More than 11.9 m: the flat.'], sol: `${vx30} × ${s3(tf30)} ≈ ${s3(vx30 * S(tf30))} m, on the flat bottom past the slope.` });
q({ id: 'z-window', L: 5, skill: 'launch-variables', level: 'Apply', type: 'choice',
  prompt: 'The zone bench shows the five start poles. On how many does the model put the skier on the landing slope?',
  options: [['one', true], ['two', false, 'window-wide'], ['three', false, 'window-wide'], ['all five', false, 'window-wide']],
  hints: ['Drag through the poles on the zone bench.', 'Watch which zone the bench names for each pole.', 'Only the 25 m pole is in that window.'], sol: 'One: only the 25 m pole. 10, 15 and 20 m land on the deck; 30 m lands on the flat. The window is narrow.' });
const R1 = vx15 * air15, v2 = 2 * vl15S;
q({ id: 'z-double', L: 5, skill: 'launch-variables', level: 'Apply', type: 'number',
  prompt: 'On a long enough deck, how many times as far does a skier go (back to lip height) if they leave the same 18° lip at twice the speed? (A plain number.)',
  ans: 4, traps: [[2, 'range-linear-in-v', 'Twice vₓ and twice the airtime: 2 × 2.']],
  hints: ['vₓ doubles.', 'v_y doubles, so the airtime doubles too.', '2 × 2.'], sol: 'Twice the across speed for twice as long: 4 times as far (range ∝ v²).' });
const just = M.fly(9.15);
q({ id: 'z-just', L: 5, skill: 'launch-variables', level: 'Engineer', type: 'quantity', unit: 'm',
  prompt: `A run at 9.15 m/s only just clears the knuckle, 5.0 m out. Where does it land? (It touches down ${s3(just.t)} s after takeoff; vₓ = ${s3(just.vx)} m/s.)`,
  ans: S(just.vx) * S(just.t), exact: just.x, traps: [[5, 'knuckle-not-landing', 'It clears the knuckle and flies on over the slope.']],
  hints: ['x = vₓ × t.', `${s3(just.vx)} × ${s3(just.t)}.`, 'Compare with 5.0 m.'], sol: `${s3(just.vx)} × ${s3(just.t)} ≈ ${s3(S(just.vx) * S(just.t))} m: about 3 m past the knuckle, though it only just cleared it. The slope falls away faster than the path.` });
q({ id: 'z-write', L: 5, skill: 'launch-variables', level: 'Apply', type: 'written',
  prompt: 'Marlo asks: “Why does only one start pole land on the slope?” Explain with the window of lip speeds and how the landing point moves with speed. End with the touchdown speed and angle you found, the numbers Unit 5 starts from. Then reflect: what surprised you about the air?',
  rubric: 'the slope only takes a narrow window of lip speeds, about 1 m/s wide (the 25 m pole’s 10.05 m/s is inside it; the 20 m pole’s 8.72 and the 30 m pole’s 11.22 are outside); poles are 5 m apart and each changes the lip speed by more than 1 m/s; range grows with v²; just past the knuckle the landing jumps ~3 m; the design run touches down about 12.8 m/s at about 42° below horizontal' });
q({ id: 'kc-z-1', L: 5, skill: 'flight', level: 'Explore', type: 'quantity', unit: 's', kc: true,
  prompt: 'A skier leaves a lip with v_y = 4.9 m/s. Time back to lip height?', ans: 1, traps: [[0.5, 'half-flight', 'That’s only up to the peak.']],
  hints: ['2v_y ÷ g.', '2 × 4.9 ÷ 9.8.', 's.'], sol: '9.8 ÷ 9.8 = 1.0 s.' });
q({ id: 'kc-z-2', L: 5, skill: 'independence', level: 'Explore', type: 'choice', kc: true,
  prompt: 'In the model, a skier’s across speed in the air…', options: [['stays the same', true], ['falls to zero at the peak', false, 'motion-needs-force'], ['grows on the way down', false, 'gravity-across'], ['depends on the airtime', false, 'horizontal-sets-time']],
  hints: ['What acts across?', 'Nothing in the model.', 'So vₓ is constant.'], sol: 'It stays the same: only g acts, and it’s vertical.' });
q({ id: 'kc-z-3', L: 5, skill: 'predict-landing', level: 'Apply', type: 'choice', kc: true,
  prompt: 'A skier’s path comes back to lip height 6.0 m out, but the deck ends at 5.0 m and the landing slopes down. Where do they touch down?',
  options: [['on the landing slope, further than 6.0 m', true], ['at 6.0 m', false, 'level-landing'], ['at the knuckle, 5.0 m', false, 'knuckle-not-landing'], ['on the deck', false, 'level-landing']],
  hints: ['At 6.0 m the path is at lip height.', 'The slope is below lip height there.', 'So the skier keeps falling.'], sol: 'Further down the landing slope: the snow there is below lip height, so the skier flies on.' });

// ================================================================ Engineer benches
// L1
const lo = 1 / 0.099, hi = 1 / 0.097;
e({ id: 'e-t-res', L: 1, skill: 'average-velocity', type: 'quantity', unit: 'm/s',
  prompt: 'A cheaper timer shows the design run’s trap time as 0.098 s, so the real time is somewhere from 0.097 s to 0.099 s. How wide is the range of possible average speeds over the 1.00 m?',
  ans: hi - lo, traps: [[1 / 0.098, 'nominal-only', 'That’s the reading itself. Find the speed at both ends of the range.'], [hi - 1 / 0.098, 'one-side', 'Subtract the smallest speed from the largest.']],
  hints: ['Speed = 1.00 ÷ time, at each end.', '1.00 ÷ 0.097 and 1.00 ÷ 0.099.', 'Subtract.'], sol: `${s3(hi)} − ${s3(lo)} ≈ ${s3(hi - lo)} m/s.` });
const fis = 91.1 / 3.6;
e({ id: 'e-t-fis', L: 1, skill: 'average-velocity', type: 'quantity', unit: 's',
  prompt: 'Ski jumping times inrun speed with two photocells 8 m apart (K8). In one World Cup round the average speed was 91.1 km/h (K9). How long does a jumper at that speed take between the photocells?',
  ans: 8 / fis, traps: [[8 / 91.1, 'units-mixed', 'Convert 91.1 km/h to m/s first (÷ 3.6).'], [fis / 8, 'inverted-rate', 'Time = distance ÷ speed.']],
  hints: ['91.1 km/h ÷ 3.6 = m/s.', 'Time = distance ÷ speed.', `8 ÷ ${s3(fis)}.`], sol: `91.1 ÷ 3.6 ≈ ${s3(fis)} m/s; 8 ÷ ${s3(fis)} ≈ ${s3(8 / fis)} s. A longer baseline gives a longer time to measure, so the same timer error matters less.` });
e({ id: 'e-t-still', L: 1, skill: 'reference-frames', type: 'quantity', unit: 's',
  prompt: 'On the run-out the skier rolls past the filmer at 12.0 m/s and slows at 3.0 m/s²; the filmer holds a steady 9.0 m/s. How long until the skier looks still on the filmer’s camera?',
  ans: (12 - 9) / 3, traps: [[4, 'stop-time', 'That’s when the skier stops on the snow. To the filmer, still means the same speed as the filmer.'], [3, 'velocity-for-time', 'That’s the relative velocity at the start.']],
  hints: ['Still to the filmer: the same velocity as the filmer.', '12.0 − 3.0t = 9.0.', 't = 3.0 ÷ 3.0.'], sol: '12.0 − 3.0t = 9.0 → t = 1.0 s.' });
e({ id: 'e-t-catch', L: 1, skill: 'reference-frames', type: 'quantity', unit: 's',
  prompt: 'They were level at t = 0. In the filmer’s frame the skier’s position is x = 3.0t − 1.5t² (m). When are they level again?',
  ans: 2, traps: [[1, 'still-not-level', 'At 1.0 s the skier is still to the filmer, but 1.5 m ahead.']],
  hints: ['Level again: x = 0.', '3.0t − 1.5t² = 0.', 't(3.0 − 1.5t) = 0: the non-zero root.'], sol: 't = 3.0 ÷ 1.5 = 2.0 s. (At 1.0 s the skier is still to the filmer, 1.5 m ahead.)' });
// L2
const tA = [2.0, 2.4, 2.8], sA = tA.map(sAt), sd = (sA[2] - 2 * sA[1] + sA[0]) / 0.16;
e({ id: 'e-g-second-diff', L: 2, skill: 'read-xt', type: 'quantity', unit: 'm/s^2',
  prompt: `The camera’s inrun data: at ${tA.join(', ')} s the skier is ${sA.map(x => x.toFixed(2)).join(', ')} m from the pole. Find the acceleration from these three positions alone.`,
  ans: sd, exact: M.A_IN, traps: [[sA[2] - 2 * sA[1] + sA[0], 'no-divide-dt', 'Divide by Δt².'], [(sA[2] - 2 * sA[1] + sA[0]) / 0.4, 'dt-not-squared', 'Divide by Δt², 0.4² = 0.16.'], [(sA[2] - sA[1]) / 0.4, 'velocity-for-acceleration', 'That’s an average velocity.']],
  hints: ['Change in the changes ÷ Δt².', `(${sA[2].toFixed(2)} − 2 × ${sA[1].toFixed(2)} + ${sA[0].toFixed(2)}) ÷ 0.4².`, '0.40 ÷ 0.16.'], sol: `(${sA[2].toFixed(2)} − ${(2 * sA[1]).toFixed(2)} + ${sA[0].toFixed(2)}) ÷ 0.16 = ${s3(sd)} m/s²: the inrun’s modelled 2.5.` });
e({ id: 'e-g-vy-slope', L: 2, skill: 'read-vt', type: 'quantity', unit: 'm/s^2',
  prompt: 'In the model, the v_y–t graph of every flight off Tabletop 4 is a straight line. Its slope, positive up?', ans: -9.8,
  traps: [[9.8, 'sign-dropped', 'v_y falls: the slope is negative.'], [0, 'peak-zero', 'v_y is zero at the peak, but the slope is the same all the way.']],
  hints: ['Slope of v_y–t = vertical acceleration.', 'Only gravity acts.', 'Downward.'], sol: '−9.8 m/s²: the same at every instant, peak included.' });
const up30 = 0.5 * vy30 * (vy30 / 9.8);
e({ id: 'e-g-up-area', L: 2, skill: 'area-displacement', type: 'quantity', unit: 'm',
  prompt: `The 30 m pole run’s v_y–t line starts at ${vy30} m/s and reaches 0 at ${s3(vy30 / 9.8)} s. Area under it up to that moment?`, ans: 0.5 * vy30 * S(vy30 / 9.8), exact: R30.peak,
  traps: [[vy30 * S(vy30 / 9.8), 'no-half', 'A triangle: ½ × base × height.']], hints: ['A triangle.', `½ × ${s3(vy30 / 9.8)} × ${vy30}.`, 'It’s the rise to the peak.'], sol: `½ × ${s3(vy30 / 9.8)} × ${vy30} ≈ ${s3(0.5 * vy30 * S(vy30 / 9.8))} m: the peak above the lip.` });
const upS = S(0.5 * vy30 * S(vy30 / 9.8));
e({ id: 'e-g-down-area', L: 2, skill: 'area-displacement', type: 'quantity', unit: 'm',
  prompt: `After the peak, the line goes below the axis until the skier lands on the flat bottom, 3.5 m below the lip. The area above the axis was ${upS} m. How big is the area below it?`,
  ans: 3.5 + upS, exact: 3.5 + R30.peak, traps: [[3.5, 'drop-only', 'The skier fell from the peak, ' + upS + ' m above the lip.'], [3.5 - upS, 'subtracted', 'Signed areas: +' + upS + ' − (area below) = −3.5.']],
  hints: ['Total signed area = change in height = −3.5 m.', `+${upS} − (area below) = −3.5.`, 'Solve.'], sol: `${upS} + 3.5 = ${s3(3.5 + upS)} m: the fall from the peak.` });
// L3
const dBack = (9.5 ** 2 + 24) / 5;
e({ id: 'e-c-pole-back', L: 3, skill: 'multi-stage', type: 'quantity', unit: 'm',
  prompt: 'Work backwards through both stages: which inrun length, from rest, gives a lip speed of 9.50 m/s?', ans: dBack,
  traps: [[9.5 ** 2 / 5, 'one-stage', 'The ramp takes speed off: add its 2 × 4.0 × 3.0 = 24 to v² first.'], [(9.5 ** 2 - 24) / 5, 'sign-flip', 'Going backwards up the ramp, v² at the foot is bigger.']],
  hints: ['At the foot: v_b² = 9.50² + 2 × 4.0 × 3.0.', 'Then d = v_b² ÷ (2 × 2.5).', `(90.25 + 24) ÷ 5.0.`], sol: `(90.25 + 24) ÷ 5.0 ≈ ${s3(dBack)} m.` });
const a2 = 2, b2 = -vb25s, c2 = 3, qr = [(-b2 - Math.sqrt(b2 * b2 - 4 * a2 * c2)) / (2 * a2), (-b2 + Math.sqrt(b2 * b2 - 4 * a2 * c2)) / (2 * a2)];
e({ id: 'e-c-quad', L: 3, skill: 'kinematic-equations', type: 'quantity', unit: 's',
  prompt: `The design run enters the 3.0 m ramp at ${vb25s} m/s and slows at 4.0 m/s². Solve 3.0 = ${vb25s}t − 2.0t² for the time to reach the lip.`,
  ans: qr[0], exact: R25.tRamp, traps: [[qr[1], 'later-root', 'That root would have the skier stop, slide back and pass the lip again. Keep the one that fits.']],
  hints: [`2.0t² − ${vb25s}t + 3.0 = 0.`, 'Quadratic formula: two roots.', 'The smaller one fits the motion.'], sol: `t = (${vb25s} − √(${vb25s}² − 24)) ÷ 4.0 ≈ ${s3(qr[0])} s.` });
const vmark = Math.sqrt(144 - 2 * 3 * 20);
e({ id: 'e-c-mark', L: 3, skill: 'stopping-distance', type: 'quantity', unit: 'm/s',
  prompt: 'On the design run’s 24.0 m stop (12.0 m/s at 3.0 m/s²), how fast is the skier moving as they pass a marker 20.0 m along the run-out?', ans: vmark,
  traps: [[12 * (4 / 24), 'linear-in-d', 'Speed doesn’t fall in step with distance. Use v² = v₀² + 2aΔx.'], [24, 'no-sqrt', 'That’s v². Take the root.']],
  hints: ['v² = v₀² + 2aΔx.', 'v² = 144 − 2 × 3.0 × 20.0.', '√24.'], sol: `√(144 − 120) = √24 ≈ ${s3(vmark)} m/s: with only a sixth of the distance left, a good part of the speed is still there.` });
const fisD = (24 ** 2 - 18 ** 2) / (2 * 4.8) + 20;
e({ id: 'e-c-fis', L: 3, skill: 'multi-stage', type: 'quantity', unit: 'm',
  prompt: 'Ski-jumping outruns are sized with a published rule (K6): after the first second, the jumper “continues with an average deceleration of 4.8 m/s² … until a speed of 18 m/s is reached”, then “still requires 20 m” for a side (hockey) stop. Suppose a jumper starts this part at 24.0 m/s (a classroom number). Distance for both parts?',
  ans: fisD, traps: [[fisD - 20, 'one-stage', 'Add the 20 m for the stop.'], [24 ** 2 / 9.6, 'to-zero', 'The 4.8 m/s² part only runs down to 18 m/s.']],
  hints: ['Stage 1: from 24.0 to 18 m/s at 4.8 m/s².', 'Δx = (24.0² − 18²) ÷ (2 × 4.8).', 'Then add 20 m.'], sol: `(576 − 324) ÷ 9.6 = 26.25 m, + 20 m ≈ ${s3(fisD)} m.` });
// L4
const dvx = vlxS - vfxS, dvy = vlyS - vfyS, dvm = Math.hypot(dvx, dvy);
e({ id: 'e-v-dv', L: 4, skill: 'add-vectors', type: 'quantity', unit: 'm/s',
  prompt: `Foot (${vfxS}, ${vfyS}) m/s; lip (${vlxS}, ${vlyS}) m/s. Size of the change in velocity?`, ans: dvm, exact: V.mag(V.sub(vlip, vf)),
  traps: [[dSpeed, 'speed-not-velocity', 'That’s the change in speed. Subtract the vectors.'], [R25.vb - R25.vl, 'speed-not-velocity', 'That’s the change in speed. Subtract the vectors.'], [Math.hypot(vlxS + vfxS, vlyS + vfyS), 'added-velocities', 'Subtract: final − starting.']],
  hints: ['Δv = v_lip − v_foot, by components.', `(${vlxS} − ${vfxS}, ${vlyS} − (${vfyS})).`, 'Then Pythagoras.'], sol: `Δv ≈ (${s3(dvx)}, ${s3(dvy)}) m/s, size ≈ ${s3(dvm)} m/s, about six times the change in speed.` });
e({ id: 'e-v-drone', L: 4, skill: 'add-vectors', type: 'choice',
  prompt: 'A camera drone flies level beside the jump at exactly the design run’s vₓ. What does the drone’s camera see the skier do in the air?',
  options: [['go straight up, stop, and come straight down', true], ['follow the same parabola the crew sees', false, 'ground-frame'], ['move backward along a parabola', false, 'added-velocities'], ['hover still', false, 'ground-frame']],
  hints: ['Subtract the drone’s velocity.', 'The across parts cancel.', 'Only v_y is left.'], sol: 'Straight up and down: relative to the drone, vₓ is 0 and only the free-fall part is left.' });
const L10 = K.launch(S(R10.vl), M.TH), vy10 = S(L10.vy), t10 = S(2 * L10.vy / 9.8), aavg = (-vy10 - vy10) / t10;
e({ id: 'e-v-avg-acc', L: 4, skill: 'add-vectors', type: 'quantity', unit: 'm/s^2',
  prompt: `The 10 m pole run leaves the lip at (${S(L10.vx)}, ${vy10}) m/s and lands on the deck ${t10} s later at (${S(L10.vx)}, −${vy10}) m/s. Average acceleration, positive up?`, ans: aavg, exact: -9.8,
  traps: [[0, 'speed-not-velocity', 'The speed is the same, but the velocity changed: Δv = −' + s3(2 * vy10) + ' m/s.'], [aavg / 2, 'half-change', 'v_y goes from +' + vy10 + ' to −' + vy10 + ': a change of ' + s3(2 * vy10) + '.']],
  hints: ['a_avg = Δv ÷ Δt.', `Δv_y = −${vy10} − ${vy10}.`, `÷ ${t10}.`], sol: `−${s3(2 * vy10)} ÷ ${t10} ≈ ${s3(aavg)} m/s²: g, downward.` });
// L5
e({ id: 'e-z-low', L: 5, skill: 'launch-variables', type: 'quantity', unit: 'm/s',
  prompt: 'At what lip speed does the path come back to lip height exactly at the knuckle, 5.0 m out? (Range at lip height = v² sin 36° ÷ g.)', ans: M.V_LOW_CF, exact: M.V_LOW,
  traps: [[Math.sqrt(5 * 9.8), 'no-angle', 'Include sin(2 × 18°).'], [5 * 9.8 / Math.sin(36 * RAD), 'no-sqrt', 'That’s v². Take the root.']],
  hints: ['5.0 = v² sin 36° ÷ 9.8.', 'v² = 49 ÷ sin 36°.', 'Square root.'], sol: `v = √(49 ÷ sin 36°) ≈ ${s3(M.V_LOW_CF)} m/s. Slower lands on the deck.` });
e({ id: 'e-z-high', L: 5, skill: 'launch-variables', type: 'quantity', unit: 'm/s',
  prompt: `At what lip speed does the path pass exactly through the bottom of the landing slope, ${s3(M.SLOPE_END)} m out and 3.50 m below the lip? Use y = x tan 18° − g x² ÷ (2v² cos² 18°) (F3).`, ans: M.V_HIGH_CF, exact: M.V_HIGH,
  traps: [[Math.sqrt(M.SLOPE_END * 9.8 / Math.sin(36 * RAD)), 'level-landing', 'That lands 11.9 m out at lip height. The slope’s bottom is 3.50 m lower.']],
  hints: ['Put x = 11.87 and y = −3.50 into F3’s equation.', 'v² = g x² ÷ (2 cos² 18° (x tan 18° + 3.50)).', 'Square root.'], sol: `v ≈ ${s3(M.V_HIGH_CF)} m/s. Faster lands on the flat bottom.` });
const lowS = +M.V_LOW.toFixed(2), highS = +M.V_HIGH.toFixed(2), wd = ((highS ** 2 + 24) - (lowS ** 2 + 24)) / 5;
e({ id: 'e-z-window-d', L: 5, skill: 'launch-variables', type: 'quantity', unit: 'm',
  prompt: `The slope takes lip speeds from ${lowS} to ${highS} m/s. How many metres of inrun is that window? (Inrun length = (v_lip² + 24) ÷ 5.0.)`, ans: wd, exact: M.D_HIGH - M.D_LOW,
  traps: [[highS - lowS, 'speed-for-distance', 'That’s the window in m/s. Convert both ends to inrun lengths.'], [(highS - lowS) ** 2 / 5, 'difference-squared', 'Square each speed, then subtract.']],
  hints: ['Turn each speed into an inrun length.', `(${highS}² + 24) ÷ 5.0 and (${lowS}² + 24) ÷ 5.0.`, 'Subtract.'], sol: `${s3((highS ** 2 + 24) / 5)} − ${s3((lowS ** 2 + 24) / 5)} ≈ ${s3(wd)} m: less than the 5 m between poles.` });
const tpk = 15 / 50, vyInv = 9.8 * tpk, vInv = vyInv / Math.sin(18 * RAD);
e({ id: 'e-z-inv-vy', L: 5, skill: 'components', type: 'quantity', unit: 'm/s',
  prompt: 'Another run, no trap reading: the 50 frames-per-second camera shows the skier peaking 15 frames after leaving the lip. Their v_y at takeoff?', ans: vyInv,
  traps: [[15 * 9.8, 'frames-as-seconds', 'Turn frames into seconds: 15 ÷ 50.'], [vyInv * 2, 'full-flight', '15 frames is the time to the peak, not the whole flight.']],
  hints: ['At the peak v_y = 0, so v_y(takeoff) = g × t_peak.', 't_peak = 15 ÷ 50 s.', '9.8 × 0.30.'], sol: `9.8 × 0.30 ≈ ${s3(vyInv)} m/s.` });
e({ id: 'e-z-inv-v', L: 5, skill: 'components', type: 'quantity', unit: 'm/s',
  prompt: `With no pop, the takeoff is along the 18° ramp. Their lip speed (v_y = ${s3(vyInv)} m/s)?`, ans: S(vyInv) / Math.sin(18 * RAD), exact: vInv,
  traps: [[S(vyInv) * Math.sin(18 * RAD), 'multiplied', 'v_y = v sin 18°, so v = v_y ÷ sin 18°.'], [S(vyInv) / Math.cos(18 * RAD), 'sin-cos-swap', 'v_y goes with sin.']],
  hints: ['v_y = v sin 18°.', `v = ${s3(vyInv)} ÷ sin 18°.`, 'Which zone is that?'], sol: `${s3(vyInv)} ÷ sin 18° ≈ ${s3(S(vyInv) / Math.sin(18 * RAD))} m/s: inside the slope window.` });
e({ id: 'e-z-model', L: 5, skill: 'independence', type: 'written',
  prompt: 'Researchers say drag can be ignored “at about the 10 % level” for jumps under about 12 m (F2), but ski-jumping hills are designed with air resistance and lift (K5). A drag-free check of a World Cup takeoff lands about 54 m down the hill (brief A9: our arithmetic, not a measurement); that round’s real jumps went 97.5–132.5 m (K9). Why does Marlo’s model work for Tabletop 4 and fail for a large hill? Which way does air push, and what would it do to the parabola?',
  rubric: 'Tabletop 4 is small and slow (under ~12 m, ~10 m/s), so drag is a small correction (F2); ski jumpers fly at ~25 m/s for much longer, and their skis and body give lift as well as drag, so the drag-free parabola is far off; drag opposes the velocity: it slows vₓ, lowers the peak and steepens the way down; lift holds a jumper up, which is why real jumps go further than the drag-free 54 m' });

// ================================================================ Engineer challenge: Test Run 7
const chT = 0.105, chAvg = 1 / chT, chLip = chAvg - 4 * chT / 2, chLipS = S(chLip);
const chPole = (chLipS ** 2 + 24) / 5, chL = K.launch(chLipS, M.TH), chvx = S(chL.vx), chvy = S(chL.vy);
const chTd = M.touchdownOnProfile(chvx, chvy, 9.8, M.PROFILE), chTdExact = M.fly(chLip);
const chVt = K.velocity(chvx, chvy, chTd.t), chSp = Math.hypot(chVt.x, chVt.y);
export const CH = { chT, chAvg, chLip, chPole, chTd, chTdExact, chSp };
const ch = o => ITEMS.push({ core: false, challenge: true, level: 'Engineer', ...o });
ch({ id: 'ch-avg', L: 6, skill: 'average-velocity', type: 'quantity', unit: 'm/s', prompt: 'Test Run 7: nobody wrote down the start. The trap reads 0.1050 s over its 1.00 m. Average velocity across the trap?', ans: chAvg,
  traps: [[chT, 'inverted-rate', 'Distance ÷ time.']], hints: ['1.00 ÷ 0.1050.', 'm/s.', '—'], sol: `1.00 ÷ 0.1050 ≈ ${s3(chAvg)} m/s.` });
ch({ id: 'ch-lip', L: 6, skill: 'instantaneous-velocity', type: 'quantity', unit: 'm/s', prompt: 'The ramp slows the skier at 4.0 m/s² across the trap. Speed at the lip?', ans: S(chAvg) - 4 * 0.0525, exact: chLip,
  traps: [[chAvg, 'average-not-instant', 'The average is the speed halfway through the time. The lip comes 0.0525 s later.'], [chAvg + 0.21, 'sign-flip', 'Slowing: subtract.']], hints: ['The average is the speed at the middle time.', 'The lip is 0.0525 s later.', `${s3(chAvg)} − 4.0 × 0.0525.`], sol: `${s3(chAvg)} − 0.21 ≈ ${s3(chLip)} m/s.` });
ch({ id: 'ch-pole', L: 6, skill: 'multi-stage', type: 'quantity', unit: 'm', prompt: `Where on the inrun did Run 7 start, from rest? (Lip ${chLipS} m/s; ramp 3.0 m at −4.0 m/s²; inrun 2.5 m/s².)`, ans: chPole, exact: M.inrunForLip(chLip),
  traps: [[chLipS ** 2 / 5, 'one-stage', 'Add the ramp’s 24 to v² first.']], hints: ['Back down the ramp: v_b² = v_lip² + 24.', 'd = v_b² ÷ 5.0.', `(${chLipS}² + 24) ÷ 5.0.`], sol: `(${chLipS}² + 24) ÷ 5.0 ≈ ${s3(chPole)} m: between the 20 m and 25 m poles.` });
ch({ id: 'ch-vx', L: 6, skill: 'components', type: 'quantity', unit: 'm/s', prompt: 'Its takeoff components: across?', ans: chL.vx, exact: chTdExact.vx, traps: [[chL.vy, 'sin-cos-swap', 'Across: cos.']], hints: ['cos 18°.', `${chLipS} cos 18°.`, '—'], sol: `${s3(chL.vx)} m/s.` });
ch({ id: 'ch-vy', L: 6, skill: 'components', type: 'quantity', unit: 'm/s', prompt: 'And up?', ans: chL.vy, exact: chTdExact.vy, traps: [[chL.vx, 'sin-cos-swap', 'Up: sin.']], hints: ['sin 18°.', `${chLipS} sin 18°.`, '—'], sol: `${s3(chL.vy)} m/s.` });
ch({ id: 'ch-land-x', L: 6, skill: 'predict-landing', type: 'quantity', unit: 'm', prompt: `Where does Run 7 touch down, measured across from the lip? (vₓ = ${chvx}, v_y = ${chvy} m/s.) First decide which part of the jump it lands on.`, ans: chTd.x, exact: chTdExact.x,
  traps: [[chvx * 2 * chvy / 9.8, 'level-landing', 'It clears the knuckle, so it lands on the slope, below lip height: further.'], [5, 'knuckle-not-landing', 'It passes over the knuckle.']], hints: ['Back at lip height after 2v_y ÷ g: past 5.0 m?', 'Yes: solve against the slope, y = −tan 27° (x − 5.0).', 'Take the later root (the earlier one is over the deck), then x = vₓt.'], sol: `Lip-height range ${s3(chvx * 2 * chvy / 9.8)} m > 5.0 m, so the slope: t ≈ ${s3(chTd.t)} s, x ≈ ${s3(chTd.x)} m.` });
ch({ id: 'ch-touch', L: 6, skill: 'resultant', type: 'quantity', unit: 'm/s', prompt: `Touchdown speed? (t = ${s3(chTd.t)} s.)`, ans: Math.hypot(chvx, chvy - 9.8 * S(chTd.t)), exact: chTdExact.speed,
  traps: [[chLipS, 'same-speed', 'It lands lower than the lip, so faster.']], hints: ['v_y = v_y0 − 9.8t.', 'Then Pythagoras with vₓ.', '—'], sol: `v_y ≈ ${s3(chvy - 9.8 * S(chTd.t))} m/s; speed ≈ ${s3(Math.hypot(chvx, chvy - 9.8 * S(chTd.t)))} m/s.` });
ch({ id: 'ch-stop', L: 6, skill: 'stopping-distance', type: 'quantity', unit: 'm', prompt: 'Run 7 rolls onto the run-out at 11.0 m/s (the second timing pair) and slows at 3.0 m/s². Stopping distance?', ans: 121 / 6,
  traps: [[121 / 3, 'forgot-2a', 'Divide by 2a.'], [11 / 3, 'time-for-distance', 'That’s the time.']], hints: ['v² ÷ 2a.', '121 ÷ 6.0.', '—'], sol: '121 ÷ 6.0 ≈ 20.2 m.' });
ch({ id: 'ch-write', L: 6, skill: 'predict-landing', type: 'written', prompt: 'Write Marlo a three-sentence note on Run 7: where it started, where it landed, and one thing the model leaves out that could move the real landing.', rubric: 'started about 22.1 m up the inrun; landed on the landing slope about 8.6 m out; e.g. pop, drag, the curved transition, a different snow speed' });

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  "distance-for-displacement": "Gives the distance for the displacement",
  "displacement-for-distance": "Gives the displacement for the distance",
  "speed-for-velocity": "Gives the average speed for the average velocity",
  "velocity-for-speed": "Gives the average velocity for the average speed",
  "average-not-instant": "Gives the trap's average for the speed at one instant",
  "inverted-rate": "Divides the wrong way round (time ÷ distance)",
  "divided": "Divides where the rule multiplies",
  "multiplied": "Multiplies where the rule divides",
  "sign-dropped": "Drops a negative sign",
  "sign-flip": "Flips a sign the wrong way",
  "sign-unchanged": "Keeps the old sign in a new frame",
  "one-piece": "Leaves a piece out (of a trip, an area or a sum)",
  "added-velocities": "Adds the watcher's velocity",
  "ground-frame": "Gives the ground's view when asked for a moving watcher's",
  "graph-as-picture": "Reads a graph as a picture of the snow",
  "wrong-graph": "Picks a graph of the wrong shape",
  "slowing-is-zero": "Thinks slowing down means zero acceleration",
  "no-half": "Leaves out a ½",
  "velocity-for-position": "Gives a velocity for a position",
  "tangent-not-chord": "Gives the tangent's slope for the chord's",
  "chord-not-tangent": "Gives the chord's slope for the tangent's",
  "position-over-time": "Divides one point's position by its time",
  "read-time-axis": "Reads the time axis",
  "height-not-slope": "Gives a height ÷ time for a slope",
  "area-not-slope": "Gives an area for a slope",
  "slope-not-area": "Gives a slope for an area",
  "rectangle-not-triangle": "Uses the whole rectangle under a triangle",
  "whole-rectangle": "Uses the starting height under a sloping line",
  "wrong-equation": "Uses an equation that doesn't fit",
  "no-sqrt": "Forgets a square root",
  "forgot-2a": "Leaves out the 2 in v² = 2aΔx",
  "time-for-distance": "Gives the time for the distance",
  "one-stage": "Stops after one stage",
  "v-minus-a": "Subtracts an acceleration from a speed",
  "linear-in-v": "Thinks stopping distance grows in step with speed",
  "difference-for-ratio": "Subtracts for \"how many times\"",
  "decel-changes": "Explains v² by a changing deceleration",
  "no-two": "Leaves out a 2 (2h/g, v²/2g)",
  "average-speed": "Gives a fall's average speed for its final speed",
  "g-is-speed": "Treats g as a speed",
  "velocity-for-distance": "Gives a speed for a distance",
  "scalar-for-vector": "Calls a scalar a vector",
  "vector-for-scalar": "Calls a vector a scalar, or misses one",
  "sin-cos-swap": "Swaps sine and cosine",
  "magnitude-for-component": "Gives the whole for a component",
  "subtracted": "Subtracts where the parts add",
  "added-components": "Adds components for a size",
  "angle-from-vertical": "Measures the angle from the vertical",
  "speed-not-velocity": "Uses a change in speed for a change in velocity",
  "same-speed": "Thinks the touchdown speed is the lip speed",
  "same-angle": "Thinks the touchdown angle is the takeoff angle",
  "motion-needs-force": "Thinks the across speed falls in the air",
  "gravity-across": "Thinks gravity changes the across speed",
  "horizontal-sets-time": "Thinks the across motion sets the time",
  "per-second": "Gives the distance in 1 s for a shorter interval",
  "half-flight": "Stops at the peak",
  "full-flight": "Gives the whole flight for the time up",
  "speed-not-component": "Uses the speed for v_y",
  "level-landing": "Assumes the landing is at lip height",
  "knuckle-not-landing": "Gives the knuckle for the touchdown",
  "flat-not-slope": "Solves for the flat when the skier meets the slope first",
  "earlier-root": "Keeps the root that lies over the deck",
  "slope-end": "Gives the slope's end for the touchdown",
  "no-launch": "Treats a jump as a drop from rest",
  "window-wide": "Thinks several poles reach the slope",
  "range-linear-in-v": "Thinks the range grows in step with speed",
  "nominal-only": "Gives a reading when asked for its range",
  "one-side": "Gives one side of a range",
  "units-mixed": "Mixes km/h and m/s",
  "stop-time": "Gives the time to stop on the snow for another time",
  "velocity-for-time": "Gives a velocity for a time",
  "still-not-level": "Thinks \"still to the filmer\" means \"level with the filmer\"",
  "no-divide-dt": "Stops before dividing by Δt²",
  "dt-not-squared": "Divides a second difference by Δt",
  "velocity-for-acceleration": "Gives a velocity for an acceleration",
  "peak-zero": "Thinks the acceleration is zero at the peak",
  "drop-only": "Uses only the drop below the lip",
  "later-root": "Keeps the root the model doesn't cover",
  "linear-in-d": "Thinks speed falls in step with distance",
  "to-zero": "Runs a stage past its end",
  "half-change": "Halves a change",
  "no-angle": "Leaves the angle out of the range formula",
  "speed-for-distance": "Gives a window in m/s for one in metres",
  "difference-squared": "Squares a difference instead of subtracting squares",
  "frames-as-seconds": "Treats frames as seconds",
  "wrong-unit": "Types a unit of the wrong kind"
};
// The A8 feedback, used where A7 gives a trap only its code.
export const FEEDBACK = {
  "distance-for-displacement": "Displacement is where you ended up minus where you started.",
  "displacement-for-distance": "Distance adds up every metre travelled.",
  "speed-for-velocity": "Average velocity = displacement ÷ time.",
  "velocity-for-speed": "Average speed = distance ÷ time.",
  "average-not-instant": "The skier keeps slowing after the middle of the trap.",
  "inverted-rate": "Check which quantity goes on top.",
  "divided": "Distance = speed × time.",
  "multiplied": "a = Δv ÷ t; t = v ÷ a; v = v_y ÷ sin θ.",
  "sign-dropped": "Slowing while moving forward, or moving down with up positive: negative.",
  "sign-flip": "Check which way is positive, and which way the skier is going.",
  "sign-unchanged": "A new positive direction flips every sign.",
  "one-piece": "Add every piece.",
  "added-velocities": "Relative velocity = the skier's − the watcher's.",
  "ground-frame": "Subtract the watcher's velocity.",
  "graph-as-picture": "The graph shows a quantity against time, not the slope's shape.",
  "wrong-graph": "Slope of one graph = height of the next.",
  "slowing-is-zero": "Slowing is a negative acceleration.",
  "no-half": "½at², ½ × base × height.",
  "velocity-for-position": "Read the position axis.",
  "tangent-not-chord": "A chord joins the two points.",
  "chord-not-tangent": "The tangent touches at one instant.",
  "position-over-time": "Slope = rise ÷ run between two points.",
  "read-time-axis": "Read the velocity axis.",
  "height-not-slope": "Use the change in height.",
  "area-not-slope": "Slope = rise ÷ run.",
  "slope-not-area": "Distance is the area.",
  "rectangle-not-triangle": "A triangle is half the rectangle.",
  "whole-rectangle": "Use the average height: a trapezoid.",
  "wrong-equation": "List what you know and want; leave out the fifth.",
  "no-sqrt": "That's v² (or t²). Take the root.",
  "forgot-2a": "Divide by 2a.",
  "time-for-distance": "v ÷ a is a time.",
  "one-stage": "Carry the speed into the next stage.",
  "v-minus-a": "Use v² = v₀² + 2aΔx.",
  "linear-in-v": "It grows with v².",
  "difference-for-ratio": "'How many times' divides.",
  "decel-changes": "The deceleration is the same; time and average speed both grow.",
  "no-two": "t = √(2h ÷ g); h = v_y² ÷ 2g.",
  "average-speed": "Final speed = g × t.",
  "g-is-speed": "g is an acceleration: multiply by the time.",
  "velocity-for-distance": "h = ½gt².",
  "scalar-for-vector": "Does it have a direction?",
  "vector-for-scalar": "A direction makes it a vector.",
  "sin-cos-swap": "cos goes with the side next to the angle.",
  "magnitude-for-component": "A component is one leg of the triangle.",
  "subtracted": "Add the components (with their signs).",
  "added-components": "Use Pythagoras.",
  "angle-from-vertical": "Measure from the horizontal.",
  "speed-not-velocity": "A turn changes the velocity too.",
  "same-speed": "They land lower than the lip, so faster.",
  "same-angle": "Only true back at lip height.",
  "motion-needs-force": "Nothing pushes across in the model.",
  "gravity-across": "Gravity pulls straight down.",
  "horizontal-sets-time": "The up-down motion sets the time.",
  "per-second": "Multiply by the interval.",
  "half-flight": "Down takes as long as up.",
  "full-flight": "At the peak v_y = 0: halfway.",
  "speed-not-component": "v_y = v sin 18°.",
  "level-landing": "Past the knuckle the snow is lower.",
  "knuckle-not-landing": "The knuckle is where the deck ends.",
  "flat-not-slope": "Check which piece of ground the path meets first.",
  "earlier-root": "On the slope, take the later root.",
  "slope-end": "Use x = vₓt.",
  "no-launch": "The skier starts moving up.",
  "window-wide": "The window is narrower than the gap between poles.",
  "range-linear-in-v": "Twice vₓ for twice as long: × 4.",
  "nominal-only": "Use both ends of the timer's range.",
  "one-side": "Largest − smallest.",
  "units-mixed": "÷ 3.6 first.",
  "stop-time": "Still to the filmer means the filmer's speed.",
  "velocity-for-time": "When does it happen?",
  "still-not-level": "At that moment the skier is ahead.",
  "no-divide-dt": "Divide by Δt².",
  "dt-not-squared": "Divide by Δt².",
  "velocity-for-acceleration": "That's an average velocity.",
  "peak-zero": "v_y is zero there; its slope isn't.",
  "drop-only": "Add the rise to the peak.",
  "later-root": "Take the root that fits the motion.",
  "linear-in-d": "Use v² = v₀² + 2aΔx.",
  "to-zero": "That stage ends at 18 m/s.",
  "half-change": "From +v_y to −v_y is 2v_y.",
  "no-angle": "R = v² sin 2θ ÷ g.",
  "speed-for-distance": "Convert each end to an inrun length.",
  "difference-squared": "Square each, then subtract.",
  "frames-as-seconds": "Frames ÷ 50 = seconds."
};
// Codes that show up only on the Engineer benches (A8: E1–E5).
export const ENGINEER_CODES = ["nominal-only", "one-side", "units-mixed", "stop-time", "velocity-for-time", "still-not-level", "no-divide-dt", "dt-not-squared", "velocity-for-acceleration", "peak-zero", "drop-only", "later-root", "linear-in-d", "to-zero", "half-change", "no-angle", "speed-for-distance", "difference-squared", "frames-as-seconds"];

// Values the written samples quote (A7 rubrics), from the model.
const R25T = r4(RUNS[25].trapT), footVelS = M.footVel(25), lipVelS = M.lipVel(25);

// ================================================================ from the spec's items to the kit's questions
// Spoken notation (spec B5): units and symbols a screen reader hears as words; the symbols stay on screen.
const WORDS = [['m/s²', ' metres per second squared'], ['m/s^2', ' metres per second squared'], ['km/h', ' kilometres per hour'], ['m/s', ' metres per second'],
  ['v₀', 'v nought'], ['vₓ', 'v x'], ['v_y', 'v y'], ['v_b', 'v b'], ['t_up', 't up'], ['t_peak', 't peak'], ['v_lip', 'v lip'], ['v_foot', 'v foot'], ['a_avg', 'a average'], ['Δx', 'change in x'], ['Δs', 'change in s'], ['Δt', 'change in t'], ['Δv', 'change in v'], ['Δy', 'change in y'],
  ['tan⁻¹', 'inverse tan'], ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['∝', ' is proportional to ']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Explore', intermediate: 'Apply', advanced: 'Engineer' };
const LEVEL_OF = { Explore: 'beginner', Apply: 'intermediate', Engineer: 'advanced' };
// The level switch (spec A1): the student's level only decides which panels start open.
export const LEVELS = [
  { id: 'explore', name: 'Explore', text: 'New to physics? “In plain words” and the key words open in every lesson.' },
  { id: 'apply', name: 'Apply', text: 'The standard lesson. The extra panels stay folded; open any of them.' },
  { id: 'engineer', name: 'Engineer', text: 'More mathematical depth: “Go deeper” and the Engineer bench open in every lesson, then the Engineer challenge.' }
];
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4: grouped as A8).
export const SLIP_GROUPS = {
  rates: { label: 'Rates and averages', codes: ['inverted-rate', 'divided', 'multiplied', 'average-not-instant', 'speed-for-velocity', 'velocity-for-speed', 'one-piece'] },
  signs: { label: 'Signs and frames', codes: ['sign', 'sign-dropped', 'sign-flip', 'sign-unchanged', 'distance-for-displacement', 'displacement-for-distance', 'added-velocities', 'ground-frame'] },
  graphs: { label: 'Graphs', codes: ['graph-as-picture', 'wrong-graph', 'slowing-is-zero', 'no-half', 'velocity-for-position', 'tangent-not-chord', 'chord-not-tangent', 'position-over-time', 'read-time-axis', 'height-not-slope', 'area-not-slope', 'slope-not-area', 'rectangle-not-triangle', 'whole-rectangle'] },
  equations: { label: 'Equations and stages', codes: ['wrong-equation', 'no-sqrt', 'forgot-2a', 'time-for-distance', 'one-stage', 'v-minus-a', 'linear-in-v', 'difference-for-ratio', 'decel-changes', 'no-two', 'average-speed', 'g-is-speed', 'velocity-for-distance'] },
  vectors: { label: 'Vectors', codes: ['scalar-for-vector', 'vector-for-scalar', 'sin-cos-swap', 'magnitude-for-component', 'subtracted', 'added-components', 'angle-from-vertical', 'speed-not-velocity', 'same-speed', 'same-angle'] },
  projectiles: { label: 'The air and the landing', codes: ['motion-needs-force', 'gravity-across', 'horizontal-sets-time', 'per-second', 'half-flight', 'full-flight', 'speed-not-component', 'level-landing', 'knuckle-not-landing', 'flat-not-slope', 'earlier-root', 'slope-end', 'no-launch', 'window-wide', 'range-linear-in-v'] },
  units: { label: 'Units', codes: ['wrong-unit'] },
  engineer: { label: 'Engineer bench', codes: ENGINEER_CODES }
};

// ---------------------------------------------------------------- ideas = the unit's 22 skills (spec A2)
// Two topics share the skill name "components", so the projectile one is tracked as launch-components.
export const TOPICS = {
  'phys1.kinematics': ['distance-displacement', 'average-velocity', 'instantaneous-velocity', 'acceleration', 'reference-frames'],
  'phys1.motion-graphs': ['read-xt', 'read-vt', 'area-displacement', 'sketch-graphs'],
  'phys1.accelerated-motion': ['kinematic-equations', 'stopping-distance', 'free-fall', 'multi-stage'],
  'phys1.vectors': ['scalars-vectors', 'components', 'add-vectors', 'resultant'],
  'phys1.projectile-motion': ['launch-components', 'independence', 'flight', 'predict-landing', 'launch-variables']
};
const SKILL_NAME = { 'launch-components': 'components' };
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + (SKILL_NAME[idea] || idea))[0];
export const IDEAS = {
  'distance-displacement': 'Distance and displacement', 'average-velocity': 'Average velocity', 'instantaneous-velocity': 'Instantaneous velocity', acceleration: 'Acceleration', 'reference-frames': 'Reference frames and signs',
  'read-xt': 'Reading x–t graphs', 'read-vt': 'Reading v–t graphs', 'area-displacement': 'Area under v–t', 'sketch-graphs': 'Matching motion graphs',
  'kinematic-equations': 'The constant-acceleration equations', 'stopping-distance': 'Stopping distance', 'free-fall': 'Free fall', 'multi-stage': 'Two-stage motion',
  'scalars-vectors': 'Scalars and vectors', components: 'Vector components', 'add-vectors': 'Adding and subtracting vectors', resultant: 'Resultants',
  'launch-components': 'Takeoff components', independence: 'Independence of across and up', flight: 'Time to the peak, peak and airtime', 'predict-landing': 'Predicting the landing', 'launch-variables': 'Takeoff speed and the landing window'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const MISSION_IDS = ['trap', 'graphs', 'inrun', 'arrows', 'zones'];
export const OBJECTIVES = [
  { id: 'trap', name: 'Motion in One Dimension', ideas: TOPICS['phys1.kinematics'] },
  { id: 'graphs', name: 'Motion Graphs', ideas: TOPICS['phys1.motion-graphs'] },
  { id: 'inrun', name: 'Constant Acceleration and Free Fall', ideas: TOPICS['phys1.accelerated-motion'] },
  { id: 'arrows', name: 'Vectors', ideas: TOPICS['phys1.vectors'] },
  { id: 'zones', name: 'Projectile Motion', ideas: TOPICS['phys1.projectile-motion'] }
];
// The spec's skill names, with Lesson 5's "components" tracked as launch-components.
const ideaOf = it => (it.skill === 'components' && it.L >= 5 ? 'launch-components' : it.skill);

// ---------------------------------------------------------------- the question builders
const EXPECT = { 's': 'a time, e.g. 0.40 s', 'm': 'a length, e.g. 6.10 m', 'm/s': 'a speed, e.g. 7.5 m/s', 'm/s²': 'an acceleration, e.g. 2.5 m/s²', '°': 'an angle, e.g. 18.4°' };
const UNIT = { 'm/s^2': 'm/s²', deg: '°' };
const kitUnit = u => UNIT[u] || u;
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// Three significant figures are asked for wherever the answer isn't exact at three figures (A7).
const exact3 = v => Math.abs(v - M.sig3(v)) < 1e-9;
const sf = (prompt, v) => (exact3(v) ? prompt : prompt + ' (three significant figures)');
export function qty(v, unit, o) {
  const u = kitUnit(unit), { traps = [], prompt, ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, prompt: sf(prompt, v), answer: v, unit: u, tolerance: windowOf(v), show: M.Q(v, u), expect: EXPECT[u], traps: trapsFor(v, traps) };
}
function num(v, o) {
  const { traps = [], prompt, ...rest } = o;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, prompt: sf(prompt, v), answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
const hintsOf = hs => (hs || []).filter(h => h && h !== '—');
// Figures that go with a question (components/labs.js FIGS): the graph, drawing or table it refers to (A7).
const FIG = {
  't-trap': 'trap', 't-lip': 'trap', 'kc-t-1': 'trap', 'ch-avg': 'trap', 'ch-lip': 'trap',
  't-frame-pole': 'frame', 't-frame-vel': 'frame',
  'g-xt-shape': 'xt', 'g-xt-read': 'xt', 'g-chord': 'xt', 'g-tangent': 'xt-tangent', 'g-vt-read': 'vt',
  'g-vt-slope': 'vt-runout', 'g-area-runout': 'vt-runout', 'g-area-part': 'vt-runout', 'g-area-start': 'vt-start',
  'v-in-x': 'inrun-arrow', 'v-in-y': 'inrun-arrow', 'v-sum-x': 'pole-lip', 'v-sum-y': 'pole-lip', 'v-sum-mag': 'pole-lip', 'v-sum-angle': 'pole-lip',
  'v-dvy': 'foot-lip', 'e-v-dv': 'foot-lip', 'v-touch': 'touch', 'v-touch-angle': 'touch',
  'z-deck-x': 'jump', 'z-clear': 'jump', 'z-slope-t': 'jump', 'z-slope-x': 'jump', 'z-flat-t': 'jump', 'z-flat-x': 'jump', 'z-just': 'jump', 'kc-z-3': 'jump',
  'e-z-low': 'jump', 'e-z-high': 'jump', 'ch-land-x': 'jump', 'c-fall-t': 'drop'
};
// One spec item (A7, built above from the model) → the kit's question.
function toKit(it) {
  const base = { ideas: [ideaOf(it)], level: LEVEL_OF[it.level] || 'advanced', hints: hintsOf(it.hints), solution: it.sol, fig: FIG[it.id] };
  if (it.type === 'quantity') return qty(it.ans, it.unit, { ...base, prompt: it.prompt, traps: it.traps || [] });
  if (it.type === 'number') return num(it.ans, { ...base, prompt: it.prompt, traps: it.traps || [] });
  if (it.type === 'choice') {
    const right = it.options.find(o => o[1]);
    return { type: 'choice', ...base, prompt: it.prompt, options: [opt('a', right[0], true), ...it.options.filter(o => !o[1]).map((o, i) => opt('w' + i, o[0], false, o[2], o[3]))] };
  }
  if (it.type === 'multi') {
    const options = it.options.map((o, i) => opt('o' + i, o[0], o[1], o[2], o[3]));
    const rights = options.filter(o => o.correct).map(o => o.id);
    // Ticking only some of the vectors misses one: vector-for-scalar (A8: "calls a vector a scalar, or misses one").
    const setTraps = [];
    for (let mask = 1; mask < (1 << rights.length) - 1; mask++) { const ids = rights.filter((_, k) => mask & (1 << k)); setTraps.push({ ids, code: 'vector-for-scalar', message: 'Something you left out has a direction too: it’s a vector.' }); }
    return { type: 'multi', ...base, prompt: it.prompt, options, setTraps, keepOrder: true };
  }
  throw new Error('landing-zone: no kit form for ' + it.id + ' (' + it.type + ')');
}
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if ((x.type !== 'choice' && x.type !== 'multi') || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ================================================================ the bank: lessons, benches, the challenge
const graded = ITEMS.filter(it => it.type !== 'written');
const byLesson = (L, f) => Object.fromEntries(graded.filter(it => it.L === L && f(it)).map(it => [it.id, toKit(it)]));
const CORE = [1, 2, 3, 4, 5].map(L => byLesson(L, it => it.core));
const BENCH = [1, 2, 3, 4, 5].map(L => byLesson(L, it => it.bench));
const CHAL = byLesson(6, it => it.challenge);
export const QUESTIONS = Object.assign({}, ...CORE.map(x => arrange(x)), ...BENCH.map(x => arrange(x)), arrange(CHAL));
export const SPEC_ITEMS = ITEMS;   // for the tests: the spec's own fields (ans, exact, traps, prompt)

// The benches, by lesson, and the challenge (graded parts in order).
export const ENGINEER = Object.fromEntries(MISSION_IDS.map((m, i) => [m, Object.keys(BENCH[i])]));
export const ENGINEER_WRITTEN = { zones: ['e-z-model'] };
export const CHALLENGE_IDS = Object.keys(CHAL);
export const ENGINEER_MINUTES = { trap: 12, graphs: 12, inrun: 15, arrows: 10, zones: 18, challenge: 25 };

// ================================================================ written answers (A7), saved for the Line Sheet
const rubricOf = id => (ITEMS.find(it => it.id === id) || {}).rubric || '';
const W = (id, label, sample) => { const it = ITEMS.find(x => x.id === id); return [id, { skills: [ideaOf(it)], label, prompt: it.prompt + ' (Saved for your tutor and printed on the Line Sheet.)', sample, rubric: rubricOf(id), engineer: !it.core }]; };
export const WRITTEN = Object.fromEntries([
  W('t-write', 'Trap or lip? (Lesson 1)', `Both are right, about different things. The trap measures an average: 1.00 m ÷ ${R25T} s ≈ ${s3(1 / R25T)} m/s over the last metre of the ramp. The ramp keeps slowing the skier all the way across that metre, so at the lip itself, the instant at the end of it, they’re a little slower: about ${s3(RUNS[25].vl)} m/s. One answer is an average over a stretch; the other is the speed at one moment. A car’s trip average and its speedometer disagree the same way.`),
  W('g-write', 'The lap’s story (Lesson 2)', 'Inrun: the v–t line rises in a straight line from 0 to 10.0 m/s over 4.0 s, so the skier speeds up at a steady 2.5 m/s² (the slope), and the triangle under it, 20 m, is the inrun’s length. Ramp: the line falls a little, so the slope is negative (the ramp slows the skier) and the small area under it is the ramp’s 3.0 m. Run-out: the line falls to zero; its slope is the run-out’s deceleration and the triangle under it is the stopping distance. Slope is acceleration; area is distance. As a coach I’d rather read v–t, because the speed, the acceleration and the distance are all on one graph.'),
  W('c-write', 'Five metres higher (Lesson 3)', `No. Speed grows with the square root of the inrun’s length, not in step with it. Moving the start 5 m higher adds 2 × 2.5 × 5 = 25 m²/s² to v² at the foot, and the ramp takes its 24 m²/s² off v² either way. From the 20 m pole the lip speed is √76 ≈ ${s3(RUNS[20].vl)} m/s; from the 25 m pole it’s √101 ≈ ${s3(RUNS[25].vl)} m/s: only about ${s3(RUNS[25].vl - RUNS[20].vl)} m/s more. The ramp stage was the easiest to get wrong: you have to carry the foot speed into it, and give the ramp its negative acceleration.`),
  W('v-write', 'Speed or velocity? (Lesson 4)', `No. The speed fell only from about ${s3(RUNS[25].vb)} to ${s3(RUNS[25].vl)} m/s, but velocity is a vector, and its direction turned from 18° down the inrun to 18° up the ramp. The vertical part went from about −${s3(-footVelS.y)} to +${s3(lipVelS.y)} m/s, a change of about ${s3(lipVelS.y - footVelS.y)} m/s, so the whole velocity changed by about six times the change in speed. In skiing, direction matters as much as speed in every turn: a turn at a steady speed still changes the velocity.`),
  W('z-write', 'Why one pole (Lesson 5)', `The landing slope only takes a narrow window of lip speeds, from about ${s3(M.V_LOW)} to ${s3(M.V_HIGH)} m/s: about 1 m/s wide. The start poles are 5 m apart, and each step changes the lip speed by more than 1 m/s, so only the 25 m pole’s ${s3(RUNS[25].vl)} m/s is inside it: the 20 m pole’s ${s3(RUNS[20].vl)} m/s lands on the deck, and the 30 m pole’s ${s3(RUNS[30].vl)} m/s flies past the slope onto the flat. The range grows with v², and just past the knuckle the landing jumps about 3 m down the slope, because the slope falls away faster than the path. The design run touches down at about ${s3(RUNS[25].speed)} m/s, about ${s3(RUNS[25].below)}° below horizontal: where Unit 5 starts. What surprised me is how far a small change in speed moves the landing. (That’s physics, not a speed to ski.)`),
  W('e-z-model', 'When the model breaks (Engineer, Lesson 5)', 'Tabletop 4 is small and slow: under about 12 m, at about 10 m/s, so drag is only a small correction (F2). Ski jumpers fly at about 25 m/s for much longer, and their skis and body make lift as well as drag, so a drag-free parabola is far off (K5). Drag pushes against the velocity: it slows vₓ, lowers the peak and makes the way down steeper than the way up. Lift holds a jumper up, which is why the real jumps went much further than the drag-free 54 m.'),
  W('ch-write', 'Your note on Test Run 7 (Engineer challenge)', `Run 7 started about ${s3(CH.chPole)} m up the inrun, between the 20 m and 25 m poles. It cleared the knuckle and landed on the landing slope about ${s3(CH.chTd.x)} m out from the lip. The model leaves out the skier’s pop: even a small push off the lip would change the takeoff speed and angle, and move the real landing.`)
]);
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions
const gradedIds = L => Object.keys(CORE[L - 1]);
export const MISSIONS = [
  { id: 'trap', n: 1, title: 'Speed Trap', short: 'Speed Trap', minutes: '35', focus: 'Motion in One Dimension', badge: 'Trap Reader', blurb: 'Read the speed trap at the lip, find the speed at the lip itself, and keep the signs straight up and down the inrun.', graded: gradedIds(1) },
  { id: 'graphs', n: 2, title: 'Lap Graphs', short: 'Lap Graphs', minutes: '35', focus: 'Motion Graphs', badge: 'Lap Reader', blurb: 'Read the lap’s x–t, v–t and a–t graphs: chords, tangents, slopes and the area that says how far.', graded: gradedIds(2) },
  { id: 'inrun', n: 3, title: 'Inrun to Run-out', short: 'Inrun to Run-out', minutes: '35', focus: 'Constant Acceleration and Free Fall', badge: 'Two-Stage Solver', blurb: 'Pick the right equation, carry the speed from the inrun up the takeoff ramp, size the run-out stop, and drop a snowball.', graded: gradedIds(3) },
  { id: 'arrows', n: 4, title: 'Arrows at the Lip', short: 'Arrows at the Lip', minutes: '35', focus: 'Vectors', badge: 'Vector Builder', blurb: 'Split the inrun into components, add the inrun and the ramp, and see how much the velocity turns at the foot.', graded: gradedIds(4) },
  { id: 'zones', n: 5, title: 'Landing Zones', short: 'Landing Zones', minutes: '35', focus: 'Projectile Motion', badge: 'Zone Finder', blurb: 'Predict where each start pole lands, on the deck, the landing slope or the flat bottom, and why the slope’s window is so narrow.', graded: gradedIds(5) }
];

// ================================================================ independent practice (A6): new numbers, keys from the model
const PR = {
  trap: M.range(0.08, 0.2, 0.0025),
  acc: M.range(6, 14, 1).flatMap(v => M.range(2, 5, 0.5).map(t => [v, t])),
  stop: M.range(6, 14, 1).flatMap(v => M.range(2, 5, 0.5).map(a => [v, a])),
  lip: M.range(8, 30, 2),
  comp: M.range(5, 14, 1).flatMap(v => [15, 18, 20, 25, 27, 30].map(th => [v, th])),
  deck: M.range(6, 9, 0.25),
  peak: M.range(6, 12, 0.5)
};
export const PRACTICE_SPACES = PR;
const H3 = (a, b, c) => [a, b, c];
const fixed = (v, d) => String(Number(v.toFixed(d))).replace('-', '−');
const P_IDEA = { 'p-t-trap': 'average-velocity', 'p-t-acc': 'acceleration', 'p-g-area': 'area-displacement', 'p-c-stop': 'stopping-distance', 'p-c-lip': 'multi-stage', 'p-v-comp': 'components', 'p-z-deck': 'predict-landing', 'p-z-peak': 'flight' };
const P = (id, v, unit, o) => qty(v, unit, { ideas: [P_IDEA[id]], level: 'intermediate', ...o });
function trapPractice(n) {
  const t = M.pick(PR.trap, n, 7), [v, tt] = M.pick(PR.acc, n, 11), a = -v / tt;
  return arrange({
    brief: `New readings: a skier crosses the speed trap’s gates (1.00 m apart) ${fixed(t, 4)} s apart; and a skier on a flat run-out slows from ${fixed(v, 1)} m/s to rest in ${fixed(tt, 1)} s.`,
    sheet: { trap: t, acc: [v, tt] },
    'p-t-trap': P('p-t-trap', 1 / t, 'm/s', { prompt: `The speed trap’s gates are 1.00 m apart, and a skier crosses them ${fixed(t, 4)} s apart. Average velocity across the trap, positive in the direction of travel?`,
      traps: [[t, 'inverted-rate', 'That’s seconds per metre. Divide the distance by the time.']], hints: H3('Average velocity = displacement ÷ time.', `1.00 m ÷ ${fixed(t, 4)} s.`, 'In m/s, positive forward.'), solution: `1.00 ÷ ${fixed(t, 4)} ≈ ${M.Q(1 / t, 'm/s')}.` }),
    'p-t-acc': P('p-t-acc', a, 'm/s^2', { prompt: `On a flat run-out a skier slows steadily from ${fixed(v, 1)} m/s to rest in ${fixed(tt, 1)} s. Acceleration, positive forward?`,
      traps: [[-a, 'sign-dropped', 'Slowing while moving forward: the acceleration is negative.'], [-v * tt, 'multiplied', 'Divide the change in velocity by the time.']], hints: H3('a = (v − v₀) ÷ t.', `(0 − ${fixed(v, 1)}) ÷ ${fixed(tt, 1)}.`, 'Slowing while moving forward: negative.'), solution: `(0 − ${fixed(v, 1)}) ÷ ${fixed(tt, 1)} = ${M.Q(a, 'm/s²')}.` })
  }, 'p' + n);
}
function graphsPractice(n) {
  const [v, t] = M.pick(PR.acc, n, 13), d = v * t / 2;
  return arrange({
    brief: `A new run-out graph: a skier rolls onto the flat at ${fixed(v, 1)} m/s and stops steadily in ${fixed(t, 1)} s.`, sheet: { area: [v, t] },
    'p-g-area': { ...P('p-g-area', d, 'm', { prompt: `A skier’s v–t line on the run-out falls in a straight line from ${fixed(v, 1)} m/s to 0 in ${fixed(t, 1)} s. How far does the skier travel before stopping? Use the area under the line.`,
      traps: [[v * t, 'rectangle-not-triangle', 'The area is a triangle: half of base × height.'], [-v / t, 'slope-not-area', 'That’s the slope. The distance is the area.']], hints: H3('Distance = area under v–t.', 'A triangle: ½ × base × height.', `½ × ${fixed(t, 1)} × ${fixed(v, 1)}.`), solution: `½ × ${fixed(t, 1)} s × ${fixed(v, 1)} m/s = ${M.Q(d, 'm')}.` }), fig: 'vt-sheet', sheetVals: { v, t } }
  }, 'p' + n);
}
function inrunPractice(n) {
  const [v, a] = M.pick(PR.stop, n, 17), d = v * v / (2 * a), L = M.pick(PR.lip, n, 5), vb = M.footSpeed(L), vl = M.lipSpeed(L);
  return arrange({
    brief: `New numbers: a skier rolls onto a run-out at ${fixed(v, 1)} m/s and slows at ${fixed(a, 1)} m/s²; and a start ${fixed(L, 0)} m up Tabletop 4’s inrun.`, sheet: { stop: [v, a], lip: L },
    'p-c-stop': P('p-c-stop', d, 'm', { prompt: `A skier rolls onto a flat run-out at ${fixed(v, 1)} m/s and slows steadily at ${fixed(a, 1)} m/s². Stopping distance?`,
      traps: [[v * v / a, 'forgot-2a', 'd = v² ÷ 2a: divide by 2a.'], [v / a, 'time-for-distance', 'That’s the time to stop, v ÷ a.']], hints: H3('No time is given: v² = v₀² + 2aΔx, with v = 0.', 'd = v² ÷ 2a.', `${fixed(v * v, 2)} ÷ ${fixed(2 * a, 1)}.`), solution: `${fixed(v * v, 2)} ÷ ${fixed(2 * a, 1)} = ${M.Q(d, 'm')}.` }),
    'p-c-lip': P('p-c-lip', vl, 'm/s', { prompt: `A skier starts from rest ${fixed(L, 0)} m up Tabletop 4’s inrun (2.5 m/s²), then climbs the 3.0 m takeoff ramp, slowing at 4.0 m/s². Speed at the lip?`,
      traps: [[vb, 'one-stage', 'That’s the speed at the foot. Carry it up the ramp.'], [Math.sqrt(vb * vb + 24), 'sign-flip', 'The ramp slows the skier: a = −4.0 m/s².']], hints: H3(`Stage 1: v² = 2 × 2.5 × ${fixed(L, 0)} at the foot.`, 'Stage 2: v² = v_foot² − 2 × 4.0 × 3.0.', 'Then the square root.'), solution: `v_foot² = ${fixed(5 * L, 1)}; v_lip² = ${fixed(5 * L, 1)} − 24 = ${fixed(5 * L - 24, 1)}; v ≈ ${M.Q(vl, 'm/s')}.` })
  }, 'p' + n);
}
function arrowsPractice(n) {
  const [v, th] = M.pick(PR.comp, n, 7), x = v * Math.cos(th * M.RAD);
  return arrange({
    brief: `A new arrow: ${fixed(v, 1)} m/s at ${th}° above horizontal.`, sheet: { comp: [v, th] },
    'p-v-comp': P('p-v-comp', x, 'm/s', { prompt: `A velocity of ${fixed(v, 1)} m/s at ${th}° above horizontal. Its across (horizontal) component?`,
      traps: [[v * Math.sin(th * M.RAD), 'sin-cos-swap', 'That’s the up part. Across goes with cos.'], [v, 'magnitude-for-component', 'That’s the whole arrow.']], hints: H3('Across is next to the angle.', 'cos goes with the side next to the angle.', `${fixed(v, 1)} cos ${th}°.`), solution: `${fixed(v, 1)} cos ${th}° ≈ ${M.Q(x, 'm/s')}.` })
  }, 'p' + n);
}
function zonesPractice(n) {
  const v = M.pick(PR.deck, n, 5), f = M.fly(v), vp = M.pick(PR.peak, n, 3), fp = M.fly(vp);
  return arrange({
    brief: `New runs off Tabletop 4’s 18° lip (no pop): one at ${fixed(v, 2)} m/s, short of the knuckle; and one at ${fixed(vp, 1)} m/s.`, sheet: { deck: v, peak: vp },
    'p-z-deck': { ...P('p-z-deck', f.x, 'm', { prompt: `A skier leaves Tabletop 4’s 18° lip at ${fixed(v, 2)} m/s (no pop) and lands on the deck, at lip height. How far from the lip?`,
      traps: [[f.x / 2, 'half-flight', 'That’s where the peak is. Use the whole airtime.'], [v * v / M.G, 'no-angle', 'Split the speed into components first.']], hints: H3(`vₓ = ${fixed(v, 2)} cos 18°; v_y = ${fixed(v, 2)} sin 18°.`, 'Back at lip height after 2v_y ÷ g.', 'x = vₓ × that time.'), solution: `vₓ ≈ ${s3(f.vx)} m/s, v_y ≈ ${s3(f.vy)} m/s; airtime ${s3(f.tLip)} s; x ≈ ${M.Q(f.x, 'm')}: short of the 5.0 m knuckle, on the deck.` }), fig: 'jump' },
    'p-z-peak': P('p-z-peak', fp.peak, 'm', { prompt: `A skier leaves Tabletop 4’s 18° lip at ${fixed(vp, 1)} m/s (no pop). How high above the lip is the peak?`,
      traps: [[2 * fp.peak, 'no-two', 'h = v_y² ÷ 2g: divide by 2g.'], [vp * vp / (2 * M.G), 'speed-not-component', 'Use v_y, not the whole speed.']], hints: H3(`v_y = ${fixed(vp, 1)} sin 18°.`, 'h = v_y² ÷ 2g.', `(${fixed(vp, 1)} sin 18°)² ÷ 19.6.`), solution: `v_y ≈ ${s3(fp.vy)} m/s; ${s3(fp.vy)}² ÷ 19.6 ≈ ${M.Q(fp.peak, 'm')}.` })
  }, 'p' + n);
}
export const PRACTICE = {
  trap: { ids: ['p-t-trap', 'p-t-acc'], questions: trapPractice, count: Math.max(PR.trap.length, PR.acc.length), button: 'New trap reading and stop', note: 'A new trap time, and a new stop on the flat.' },
  graphs: { ids: ['p-g-area'], questions: graphsPractice, count: PR.acc.length, button: 'New run-out graph', note: 'A new entry speed and stopping time.' },
  inrun: { ids: ['p-c-stop', 'p-c-lip'], questions: inrunPractice, count: Math.max(PR.stop.length, PR.lip.length), button: 'New stop and new start', note: 'A new run-out stop, and a new start on the inrun.' },
  arrows: { ids: ['p-v-comp'], questions: arrowsPractice, count: PR.comp.length, button: 'New arrow', note: 'A new velocity to split.' },
  zones: { ids: ['p-z-deck', 'p-z-peak'], questions: zonesPractice, count: Math.max(PR.deck.length, PR.peak.length), button: 'New deck run and peak', note: 'A new run that lands on the deck, and a new peak.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_IDS = ['f-t-trap', 'f-t-acc', 'f-t-disp', 'f-g-area', 'f-g-slope', 'f-g-chord', 'f-c-stop', 'f-c-multi', 'f-c-fall', 'f-v-comp', 'f-v-mag', 'f-v-angle', 'f-z-peak', 'f-z-air', 'f-z-deck'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-t-trap': ['average-velocity'], 'f-t-acc': ['acceleration'], 'f-t-disp': ['distance-displacement'],
  'f-g-area': ['area-displacement'], 'f-g-slope': ['read-vt'], 'f-g-chord': ['read-xt'],
  'f-c-stop': ['stopping-distance'], 'f-c-multi': ['multi-stage'], 'f-c-fall': ['free-fall'],
  'f-v-comp': ['components'], 'f-v-mag': ['resultant'], 'f-v-angle': ['resultant'],
  'f-z-peak': ['flight'], 'f-z-air': ['flight'], 'f-z-deck': ['predict-landing']
};
// The rounds (A7's table): the given numbers of each item.
export const ROUNDS = [
  { id: 'A', 'f-t-trap': [0.125], 'f-t-acc': [9, 2], 'f-t-disp': [18, 5], 'f-g-area': [11, 3], 'f-g-slope': [9, 4.5], 'f-g-chord': [20, 4], 'f-c-stop': [12, 4], 'f-c-multi': [12], 'f-c-fall': [4.9], 'f-v-comp': [12, 30], 'f-v-mag': [12, 9], 'f-v-angle': [12, 9], 'f-z-peak': [7.5], 'f-z-air': [7.5], 'f-z-deck': [7.5] },
  { id: 'B', 'f-t-trap': [0.11], 'f-t-acc': [11, 2], 'f-t-disp': [22, 7], 'f-g-area': [14, 4], 'f-g-slope': [7.5, 3], 'f-g-chord': [18, 3], 'f-c-stop': [10, 2.5], 'f-c-multi': [17.6], 'f-c-fall': [2.45], 'f-v-comp': [8, 18], 'f-v-mag': [12, 5], 'f-v-angle': [12, 5], 'f-z-peak': [8], 'f-z-air': [8], 'f-z-deck': [8] },
  { id: 'C', 'f-t-trap': [0.095], 'f-t-acc': [12, 2.4], 'f-t-disp': [16, 4], 'f-g-area': [8, 5], 'f-g-slope': [12, 4], 'f-g-chord': [14.4, 3.2], 'f-c-stop': [15, 5], 'f-c-multi': [24.8], 'f-c-fall': [1.225], 'f-v-comp': [10, 27], 'f-v-mag': [15, 8], 'f-v-angle': [15, 8], 'f-z-peak': [6], 'f-z-air': [6], 'f-z-deck': [6] },
  { id: 'D', 'f-t-trap': [0.16], 'f-t-acc': [7, 3.5], 'f-t-disp': [25, 9], 'f-g-area': [13, 3], 'f-g-slope': [6, 4], 'f-g-chord': [24.5, 3.5], 'f-c-stop': [9, 2], 'f-c-multi': [21], 'f-c-fall': [7.2], 'f-v-comp': [15, 20], 'f-v-mag': [24, 7], 'f-v-angle': [24, 7], 'f-z-peak': [8.5], 'f-z-air': [8.5], 'f-z-deck': [8.5] }
];
export const FINAL_SETS = ROUNDS;
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
const sinD = d => Math.sin(d * M.RAD), cosD = d => Math.cos(d * M.RAD);
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]], as in the spec's A10.
export function finalKeys(X) {
  const f = id => X[id];
  return {
    'f-t-trap': (([t]) => [1 / t, 'm/s', [[t, 'inverted-rate']]])(f('f-t-trap')),
    'f-t-acc': (([v, t]) => [-v / t, 'm/s^2', [[v / t, 'sign-dropped'], [-v * t, 'multiplied']]])(f('f-t-acc')),
    'f-t-disp': (([a, b]) => [a - b, 'm', [[a + b, 'distance-for-displacement']]])(f('f-t-disp')),
    'f-g-area': (([v, t]) => [v * t / 2, 'm', [[v * t, 'rectangle-not-triangle'], [-v / t, 'slope-not-area']]])(f('f-g-area')),
    'f-g-slope': (([v, t]) => [v / t, 'm/s^2', [[v * t / 2, 'area-not-slope']]])(f('f-g-slope')),
    'f-g-chord': (([s, t]) => [s / t, 'm/s', [[2 * s / t, 'tangent-not-chord']]])(f('f-g-chord')),
    'f-c-stop': (([v, a]) => [v * v / (2 * a), 'm', [[v * v / a, 'forgot-2a'], [v / a, 'time-for-distance']]])(f('f-c-stop')),
    'f-c-multi': (([d]) => [M.lipSpeed(d), 'm/s', [[M.footSpeed(d), 'one-stage']]])(f('f-c-multi')),
    'f-c-fall': (([h]) => [Math.sqrt(2 * h / M.G), 's', [[Math.sqrt(h / M.G), 'no-two'], [h / M.G, 'no-sqrt']]])(f('f-c-fall')),
    'f-v-comp': (([v, th]) => [v * cosD(th), 'm/s', [[v * sinD(th), 'sin-cos-swap'], [v, 'magnitude-for-component']]])(f('f-v-comp')),
    'f-v-mag': (([a, b]) => [Math.hypot(a, b), 'm', [[a + b, 'added-components']]])(f('f-v-mag')),
    'f-v-angle': (([a, b]) => [Math.atan(b / a) / M.RAD, 'deg', [[90 - Math.atan(b / a) / M.RAD, 'angle-from-vertical']]])(f('f-v-angle')),
    'f-z-peak': (([v]) => [M.fly(v).peak, 'm', [[v * v / (2 * M.G), 'speed-not-component'], [2 * M.fly(v).peak, 'no-two']]])(f('f-z-peak')),
    'f-z-air': (([v]) => [M.fly(v).tLip, 's', [[M.fly(v).tUp, 'half-flight']]])(f('f-z-air')),
    'f-z-deck': (([v]) => [M.fly(v).x, 'm', [[v * v / M.G, 'no-angle'], [M.fly(v).x / 2, 'half-flight']]])(f('f-z-deck'))
  };
}
const FINAL_LEVEL = { 'f-t-trap': 'beginner', 'f-g-slope': 'beginner', 'f-c-stop': 'beginner', 'f-v-comp': 'beginner' };
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), g = id => X[id], n1 = x => fixed(x, 4);
  const F = (id, prompt, hints, solution) => { const [v, unit, traps] = K[id]; return qty(v, unit, { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id] || 'intermediate', prompt, hints, solution, traps: traps.map(([t, code]) => [t, code]) }); };
  const U = id => M.Q(K[id][0], kitUnit(K[id][1]));
  const [tt] = g('f-t-trap'), [av, at] = g('f-t-acc'), [d1, d2] = g('f-t-disp'), [gv, gt] = g('f-g-area'), [sv, st] = g('f-g-slope'), [cs, ct] = g('f-g-chord');
  const [ov, oa] = g('f-c-stop'), [md] = g('f-c-multi'), [fh] = g('f-c-fall'), [vv, vth] = g('f-v-comp'), [ma, mb] = g('f-v-mag'), [pv] = g('f-z-peak');
  return arrange({
    brief: `Round ${X.id}: new skiers and new numbers at ${'Cinder Peak'}. Type each answer with its unit, to three significant figures where it isn’t exact. Positive is forward (or up) unless a question says otherwise.`,
    round: X,
    'f-t-trap': F('f-t-trap', `A speed trap’s gates are 1.00 m apart; a skier crosses them ${n1(tt)} s apart. Average velocity?`, H3('Average velocity = displacement ÷ time.', `1.00 ÷ ${n1(tt)}.`, 'In m/s.'), `1.00 m ÷ ${n1(tt)} s = ${U('f-t-trap')}.`),
    'f-t-acc': F('f-t-acc', `On a flat run-out a skier slows from ${n1(av)} m/s to rest in ${n1(at)} s. Acceleration, positive forward?`, H3('a = (v − v₀) ÷ t.', `(0 − ${n1(av)}) ÷ ${n1(at)}.`, 'Slowing while moving forward: negative.'), `(0 − ${n1(av)}) ÷ ${n1(at)} = ${U('f-t-acc')}.`),
    'f-t-disp': F('f-t-disp', `A skier skates ${n1(d1)} m forward along the flat, then ${n1(d2)} m back. Displacement, positive forward?`, H3('Displacement = final − start.', `${n1(d1)} − ${n1(d2)}.`, 'Which side of the start do they end on?'), `${n1(d1)} − ${n1(d2)} = +${U('f-t-disp')}.`),
    'f-g-area': F('f-g-area', `A v–t line falls from ${n1(gv)} m/s to 0 in ${n1(gt)} s. Distance travelled?`, H3('Distance = area under v–t.', 'A triangle: ½ × base × height.', `½ × ${n1(gt)} × ${n1(gv)}.`), `½ × ${n1(gt)} × ${n1(gv)} = ${U('f-g-area')}.`),
    'f-g-slope': F('f-g-slope', `A v–t line rises from 0 to ${n1(sv)} m/s in ${n1(st)} s. Acceleration?`, H3('Acceleration = slope of v–t.', 'Rise ÷ run.', `${n1(sv)} ÷ ${n1(st)}.`), `${n1(sv)} ÷ ${n1(st)} = ${U('f-g-slope')}.`),
    'f-g-chord': F('f-g-chord', `From rest, the x–t curve reaches ${n1(cs)} m at ${n1(ct)} s. Slope of the chord from 0 to ${n1(ct)} s?`, H3('A chord joins two points on the curve.', `Rise ÷ run: (${n1(cs)} − 0) ÷ (${n1(ct)} − 0).`, 'That’s the average velocity.'), `${n1(cs)} ÷ ${n1(ct)} = ${U('f-g-chord')}.`),
    'f-c-stop': F('f-c-stop', `A skier rolls onto a run-out at ${n1(ov)} m/s and slows steadily at ${n1(oa)} m/s². Stopping distance?`, H3('No time given: v² = v₀² + 2aΔx, with v = 0.', 'd = v² ÷ 2a.', `${n1(ov * ov)} ÷ ${n1(2 * oa)}.`), `${n1(ov * ov)} ÷ ${n1(2 * oa)} = ${U('f-c-stop')}.`),
    'f-c-multi': F('f-c-multi', `From rest ${n1(md)} m up Tabletop 4’s inrun (2.5 m/s²), then the 3.0 m takeoff ramp (−4.0 m/s²). Speed at the lip?`, H3(`Stage 1: v² = 2 × 2.5 × ${n1(md)} at the foot.`, 'Stage 2: take 2 × 4.0 × 3.0 = 24 off v².', 'Square root.'), `v² = ${n1(5 * md)} − 24 = ${n1(5 * md - 24)}, so v = ${U('f-c-multi')}.`),
    'f-c-fall': F('f-c-fall', `A snowball falls ${n1(fh)} m from rest. How long?`, H3('From rest: h = ½gt².', 't = √(2h ÷ g).', `√(${n1(2 * fh)} ÷ 9.8).`), `√(${n1(2 * fh)} ÷ 9.8) = ${U('f-c-fall')}.`),
    'f-v-comp': F('f-v-comp', `A velocity of ${n1(vv)} m/s at ${vth}° above horizontal. Across component?`, H3('Across is next to the angle.', 'cos goes with the side next to the angle.', `${n1(vv)} cos ${vth}°.`), `${n1(vv)} cos ${vth}° ≈ ${U('f-v-comp')}.`),
    'f-v-mag': F('f-v-mag', `A displacement of ${n1(ma)} m across and ${n1(mb)} m down. Its size?`, H3('Pythagoras.', `√(${n1(ma)}² + ${n1(mb)}²).`, 'm.'), `√(${n1(ma * ma)} + ${n1(mb * mb)}) = ${U('f-v-mag')}.`),
    'f-v-angle': F('f-v-angle', `The same displacement (${n1(ma)} m across, ${n1(mb)} m down): its direction, in degrees below horizontal?`, H3('tan θ = down ÷ across.', `tan⁻¹(${n1(mb)} ÷ ${n1(ma)}).`, 'Measured from the horizontal.'), `tan⁻¹(${n1(mb)} ÷ ${n1(ma)}) ≈ ${U('f-v-angle')} below horizontal.`),
    'f-z-peak': F('f-z-peak', `A skier leaves Tabletop 4’s 18° lip at ${n1(pv)} m/s (no pop). Peak above the lip?`, H3(`v_y = ${n1(pv)} sin 18°.`, 'h = v_y² ÷ 2g.', '÷ 19.6.'), `v_y ≈ ${s3(M.fly(pv).vy)} m/s; h ≈ ${U('f-z-peak')}.`),
    'f-z-air': F('f-z-air', `The same run (${n1(pv)} m/s off the 18° lip): time until it’s back at lip height?`, H3('Up and back down: 2v_y ÷ g.', `v_y = ${n1(pv)} sin 18°.`, '× 2 ÷ 9.8.'), `2 × ${s3(M.fly(pv).vy)} ÷ 9.8 ≈ ${U('f-z-air')}.`),
    'f-z-deck': F('f-z-deck', `The same run lands on the deck. How far from the lip?`, H3(`vₓ = ${n1(pv)} cos 18°.`, 'x = vₓ × the time back at lip height.', 'Less than 5.0 m: on the deck.'), `${s3(M.fly(pv).vx)} × ${s3(M.fly(pv).tLip)} ≈ ${U('f-z-deck')}: short of the knuckle.`)
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}
