// Frame by Frame: the model (spec A5). Clip 01 is a fictional run down
// Copperline Bike Park's intermediate jump line (a fictional park), filmed
// side-on at 240 frames per second: the drop-in, the run-in with its timing
// gates, the tabletop, the braking run-out and the walk back, plus a glove
// dropped from the start deck. Every number here is computed with the kit's
// kinematics and vector rules (lesson-kit/kinematics.js, vec.js) from the
// handful of given values below; nothing is typed in as an answer. g = 9.8
// m/s². Pure; no DOM.

import { G, motion, solve, launch, timeToPeak, peakHeight, airtime, range, position, velocity, touchdownOnLine, stoppingDistance, stoppingTime, fallTime, gFromDrop, frameTime, timeFrames, equationFor, EQUATIONS } from '../../lesson-kit/kinematics.js';
import { vec, add, sub, mag, below, angleFrom, fromPolar, ratioComponents } from '../../lesson-kit/vec.js';
import { quantityText } from '../../lesson-kit/quantity.js';

export { G, motion, solve, launch, timeToPeak, peakHeight, airtime, range, position, velocity, touchdownOnLine, stoppingDistance, stoppingTime, fallTime, gFromDrop, frameTime, timeFrames, equationFor, EQUATIONS };
export { vec, add, sub, mag, below, angleFrom, fromPolar, ratioComponents, quantityText };

// ---------------------------------------------------------------- the story (fictional; A4)
export const CREW = { park: 'Copperline Bike Park', crew: 'the film and coaching crew', coach: 'Avery Lund', clip: 'Clip 01', report: 'Unit 2 Report', line: 'the intermediate jump line' };
export const FICTION_NOTE = 'The bike park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump.';
export const PHYSICS_NOTE = 'This lab is about physics, not riding. It doesn’t teach you how to jump, how fast to go, or how to build or size a jump. Riding jumps takes skill, the right gear and the right place, and every real jump is different.';
export const MODEL_NOTE = 'The model leaves things out: air resistance, the rider’s body moving, and the camera’s perspective. Real motion is messier than the clip.';
export const FILM_NOTE = 'Never film or measure a jump attempt for this lab. If you want to try video analysis yourself, film something safe, like a ball rolling off a table.';
export const DISCLAIMERS = [FICTION_NOTE, PHYSICS_NOTE, MODEL_NOTE, FILM_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'Point rider · constant acceleration on each segment · g = 9.8 m/s² · no air resistance';

// Real context (the brief's verified facts, F#).
export const TRACKER_FACT = 'Video analysis is real physics practice. Tracker is “a free video analysis and modeling tool built on the Open Source Physics (OSP) Java framework”, “designed to be used in physics education” (F1), with “manual and automated object tracking with position, velocity and acceleration overlays and data” (F2). This lab teaches the method; it doesn’t use Tracker.';
export const PHONE_FACT = 'Phones film this fast: a current phone’s rear camera records slow-motion video at 120 or 240 frames per second (F3). Clip 01 is a phone filming at 240 frames per second.';
export const GRAVITY_FACT = 'The standard acceleration of gravity is 9.806 65 m/s² by definition (F4). The course rounds it to 9.8 m/s².';
export const JUMP_FACT = 'Jumps are sized as a set. IMBA Canada’s guide says beginner jumps are “4-7 feet from the lip to the landing” and “2-3 feet” high, and that “jump length must be paired with jump height and takeoff angle so riders will hit the landing” (F5–F7). Clip 01’s jump is several times that length, which is why it’s called intermediate. This lab gives no jump-building advice.';
export const EVENTS_FACT = 'Jumps are at the heart of the sport’s big events: Crankworx slopestyle, where “athletes ride a course built with jumps, drops, and wooden features” (F10), and Red Bull Rampage, which “pits the world’s best freeride mountain bikers against Utah’s brutal desert cliffs” (F11). Mathlete isn’t affiliated with either.';
export const CAREERS = 'Careers: camera operators “operate television, video, or film camera to record images or scenes” (O*NET 27-4031.00); physicists “conduct research into physical phenomena, develop theories on the basis of observation and experiments” (19-2012.00); mechanical engineers plan and design “tools, engines, machines, and other mechanically functioning equipment” (17-2141.00).';
// Sources (spec A11). F3's source is a phone maker's spec page: the lab names no brand, so it's listed without its link.
export const REFS = [
  ['F1, F2: Tracker video analysis and modeling tool, Open Source Physics', 'https://opensourcephysics.github.io/tracker-website/'],
  ['F4: standard acceleration of gravity, NIST CODATA', 'https://physics.nist.gov/cgi-bin/cuu/Value?gn'],
  ['F5–F8: Building A Dirt Jump Or Freeride Park, IMBA Canada', 'https://imbacanada.com/?p=74686'],
  ['F10: Crankworx', 'https://www.crankworx.com/'],
  ['F11: Red Bull Rampage', 'https://www.redbull.com/us-en/events/red-bull-rampage'],
  ['Careers: O*NET OnLine (27-4031.00, 19-2012.00, 17-2141.00)', 'https://www.onetonline.org/'],
  ['OpenStax College Physics 2e, Ch. 2: One-Dimensional Kinematics', 'https://openstax.org/books/college-physics-2e/pages/2-introduction-to-one-dimensional-kinematics'],
  ['OpenStax College Physics 2e, Ch. 3: Two-Dimensional Kinematics', 'https://openstax.org/books/college-physics-2e/pages/3-introduction-to-two-dimensional-kinematics']
];
export const F3_SOURCE = 'F3: a current phone’s published tech specs (slow-motion video at 120 or 240 fps), accessed 2026-12-08; no brand is named in this lab';

// ---------------------------------------------------------------- the given values (A5)
export const FPS = 240;
export const DROP = { a: 2.5, t: 3, across: 4, down: 3 };      // from rest; the ramp drops 3 m for every 4 m across
export const RUN = { t: 1.5 };
export const GATES = { d: 3 };
export const TAKEOFF = { speed: 7.5, deg: 30 };
export const KNUCKLE = 4.5, LAND_SLOPE = -0.5;                   // the landing drops 1 m for every 2 m across, from the knuckle
export const BRAKE = { a: -3.75 };                              // positive forward
export const WALK = { d: 1.5, t: 3 };
export const GLOVE = { h: 1.225, frames: 120 };
export const TOWER = 4.9;
export const AIR_FRAMES = 48;                                   // the air table's step

// ---------------------------------------------------------------- the ground run (s along the path, positive forward)
export const DROPIN = solve({ v0: 0, a: DROP.a, t: DROP.t });   // v 7.5, dx 11.25
export const V_TOP = DROPIN.v;
export const GROUND = motion([{ dur: DROP.t, a: DROP.a, name: 'drop-in' }, { dur: RUN.t, a: 0, name: 'run-in' }]);
export const RUN_IN = GROUND.segments[1].x1 - GROUND.segments[1].x0;   // 11.25
export const S_TAKE = GROUND.segments[1].x1, T_TAKE = GROUND.T;        // 22.5 m, 4.5 s
export const GATE_T = GATES.d / V_TOP, GATE_FRAMES = timeFrames(GATE_T, FPS);   // 0.40 s, 96 frames
export const sAt = t => GROUND.at(t).x;
export const FRAME_TIMES = [0, 0.5, 1, 1.5, 1.9, 2, 2.1, 2.5, 3];
export const FRAME_TABLE = FRAME_TIMES.map(t => ({ t, frame: Math.round(timeFrames(t, FPS)), s: sAt(t) }));

// ---------------------------------------------------------------- the run-out (its own clock, from the brake marker)
export const STOP = solve({ v0: V_TOP, v: 0, a: BRAKE.a });          // t 2, dx 7.5
export const RUNOUT = motion([{ dur: STOP.t, a: BRAKE.a, name: 'braking' }], { v0: V_TOP });
export const RUNOUT_WALK = motion([{ dur: STOP.t, a: BRAKE.a, name: 'braking' }, { dur: WALK.t, a: 0, v: -WALK.d / WALK.t, name: 'walking back' }], { v0: V_TOP });
export const DISTANCE = STOP.dx + WALK.d, DISPLACEMENT = STOP.dx - WALK.d, TRIP_T = STOP.t + WALK.t;

// ---------------------------------------------------------------- vectors (x across, y up)
export const RAMP = ratioComponents(DROPIN.dx, DROP.across, DROP.down);  // (9, −6.75)
export const RUN_VEC = vec(RUN_IN, 0);
export const START_TO_LIP = add(RAMP, RUN_VEC);                         // (20.25, −6.75)
export const RAMP_DEG = angleFrom(RAMP);                                // 36.87°

// ---------------------------------------------------------------- the air (x across, y up, from the lip)
export const V_OUT = launch(TAKEOFF.speed, TAKEOFF.deg);                // vx 6.495, vy 3.75
export const T_UP = timeToPeak(V_OUT.vy), AIR_T = airtime(V_OUT.vy), PEAK = peakHeight(V_OUT.vy), RANGE = range(V_OUT.vx, V_OUT.vy);
export const LAND = touchdownOnLine(V_OUT.vx, V_OUT.vy, G, LAND_SLOPE, KNUCKLE);   // t 0.939, x 6.10, y −0.80
export const V_LIP = velocity(V_OUT.vx, V_OUT.vy, AIR_T);              // (6.495, −3.75)
export const DV = sub(V_LIP, vec(V_OUT.vx, V_OUT.vy));                 // (0, −7.5)
export const V_LAND = velocity(V_OUT.vx, V_OUT.vy, LAND.t);
export const LAND_DEG = below(V_LAND);                                 // 40.0° below horizontal
// The air frames: x moves 1.30 m every 48 frames (measured to the centimetre, as the clip's table shows it).
export const AIR_STEP_T = frameTime(AIR_FRAMES, FPS);
export const AIR_GAP = Math.round(V_OUT.vx * AIR_STEP_T * 100) / 100;
export const airAt = t => position(V_OUT.vx, V_OUT.vy, t);
// The tabletop's ground (rendering and the strobe): the deck at lip height to the knuckle, then the landing slope.
export const groundY = x => (x <= KNUCKLE ? 0 : LAND_SLOPE * (x - KNUCKLE));

// ---------------------------------------------------------------- the glove and the tower (free fall)
export const GLOVE_T = frameTime(GLOVE.frames, FPS);                   // 0.5 s
export const G_CLIP = gFromDrop(GLOVE.h, GLOVE_T);                     // 9.8
export const GLOVE_V = G * GLOVE_T;                                    // 4.9 m/s
export const TOWER_T = fallTime(TOWER);                                // 1.0 s

// ---------------------------------------------------------------- Engineer level (spec addendum 1)
// Plain hypotheticals in the same fictional park, with classroom numbers:
// a slower camera, a cable camera, a camera drone, brakes that take time to
// bite, a reaction time (a classroom number, not a measured one), Clip 02 and
// Clip 03. Every answer below is computed from these givens.
export const FPS_SLOW = 30;                                            // "suppose the same run were filmed at 30 fps"
export const CABLE_V = 5;                                              // the cable camera beside the run-in, forward
export const BITE = { t: 0.5, a: 5 };                                  // a ramps 0 → −5.0 m/s² over 0.50 s, then holds
export const REACT = 0.4;                                              // s before the brakes go on
export const ZONE = 6;                                                 // m: a shorter braking zone
export const CLIP02 = { peakFrames: 96, deg: TAKEOFF.deg };            // the same 30° lip, a different rider
export const CLIP03 = { a: 2, t: 4, deg: 25, frames: [480, 600, 720], roll: 8, brake: 5 };   // the 25° side lip, same landing

// Lesson 1: a frame either way, the slower camera, the forward difference, the cable camera
export const gateSpeed = (frames, fps = FPS) => GATES.d / frameTime(frames, fps);
export const GATE_FAST = gateSpeed(GATE_FRAMES - 1), GATE_SLOW = gateSpeed(GATE_FRAMES + 1);          // 7.58, 7.42 m/s
export const SLOW_FRAMES = Math.round(timeFrames(GATE_T, FPS_SLOW));                                 // 12
export const SLOW_FAST = gateSpeed(SLOW_FRAMES - 1, FPS_SLOW), SLOW_SLOW = gateSpeed(SLOW_FRAMES + 1, FPS_SLOW);
export const SPREAD_240 = GATE_FAST - GATE_SLOW, SPREAD_30 = SLOW_FAST - SLOW_SLOW;                  // 0.156, 1.26 m/s
export const FWD_STEP = frameTime(24, FPS);                                                           // 0.10 s
export const FWD_V = (sAt(2 + FWD_STEP) - sAt(2)) / FWD_STEP;                                         // 5.125 m/s
export const V_480 = GROUND.at(2).v;                                                                  // 5.0 m/s
export const CABLE_REL = V_TOP - CABLE_V;                                                             // +2.5 m/s
// Lesson 2: the instant that equals the average, acceleration from three frames, brakes that bite
export const V_AVG_RUN = S_TAKE / T_TAKE;                                                             // 5.0 m/s
export const T_AVG = V_AVG_RUN / DROP.a;                                                              // 2.0 s
export const DIFF = { frames: [360, 480, 600], dt: frameTime(120, FPS) };
export const DIFF_S = DIFF.frames.map(f => sAt(frameTime(f, FPS)));                                  // 2.8125, 5, 7.8125 m
export const DIFF_A = (DIFF_S[2] - 2 * DIFF_S[1] + DIFF_S[0]) / (DIFF.dt * DIFF.dt);                  // 2.5 m/s²
export const BITE_LOST = 0.5 * BITE.t * BITE.a, BITE_V = V_TOP - BITE_LOST, BITE_T = BITE.t + BITE_V / BITE.a;   // 1.25, 6.25 m/s, 1.75 s
// Lesson 3: reaction distance, a shorter zone, two roots, how sure g is
export const totalStop = (v, a = BRAKE.a, react = REACT) => v * react + stoppingDistance(v, a);
export const REACT_D = totalStop(V_TOP), REACT_D2 = totalStop(2 * V_TOP);                             // 10.5 m, 36 m
export const ZONE_A = V_TOP * V_TOP / (2 * ZONE);                                                    // 4.69 m/s²
export const ZONE_ROOTS = (() => { const A = -BRAKE.a / 2, B = -V_TOP, C = ZONE, d = Math.sqrt(B * B - 4 * A * C); return [(-B - d) / (2 * A), (-B + d) / (2 * A)]; })();   // 1.11 s, 2.89 s
export const G_HIGH = gFromDrop(GLOVE.h, frameTime(GLOVE.frames - 1, FPS)), G_LOW = gFromDrop(GLOVE.h, frameTime(GLOVE.frames + 1, FPS));   // 9.97, 9.64
// Lesson 4: the drone, average acceleration, the touchdown velocity and its part into the slope
export const DRONE_V = vec(V_OUT.vx, 0);
export const REL_DRONE = sub(vec(V_OUT.vx, V_OUT.vy), DRONE_V);                                       // (0, 3.75)
export const AVG_ACC = mag(sub(velocity(V_OUT.vx, V_OUT.vy, AIR_T), vec(V_OUT.vx, V_OUT.vy))) / AIR_T;   // 9.8 m/s²
export const SLOPE_DEG = Math.atan(-LAND_SLOPE) * 180 / Math.PI;                                     // 26.6°
export function slopeParts(v, m = LAND_SLOPE) {
  // the velocity's parts along the landing slope (downhill) and into it
  const k = Math.hypot(1, m), u = vec(1 / k, m / k);
  return { along: v.x * u.x + v.y * u.y, into: Math.abs(v.x * u.y - v.y * u.x) };
}
// Lesson 5: Clip 02 backwards from its peak frame; 60° and 45° in the model
export const C2_TPEAK = frameTime(CLIP02.peakFrames, FPS), C2_VY = G * C2_TPEAK;                     // 0.40 s, 3.92 m/s
export const C2_V = C2_VY / Math.sin(CLIP02.deg * Math.PI / 180);                                   // 7.84 m/s
export const C2_OUT = launch(C2_V, CLIP02.deg);
export const C2_LAND = touchdownOnLine(C2_OUT.vx, C2_OUT.vy, G, LAND_SLOPE, KNUCKLE);                 // x 7.19 m
export const C2_LEVEL = range(C2_OUT.vx, C2_OUT.vy);
export const OUT_60 = launch(TAKEOFF.speed, 60), AIR_60 = airtime(OUT_60.vy), PEAK_60 = peakHeight(OUT_60.vy);   // 1.33 s, 2.15 m
export const OUT_45 = launch(TAKEOFF.speed, 45), RANGE_45 = range(OUT_45.vx, OUT_45.vy);             // 5.74 m
// The Engineer challenge: Clip 03, from its frames to its stop
export const C3_STEP = frameTime(CLIP03.frames[1] - CLIP03.frames[0], FPS);                          // 0.50 s
export const C3_S = CLIP03.frames.map(f => 0.5 * CLIP03.a * frameTime(f, FPS) ** 2);                 // 4.00, 6.25, 9.00 m (the frames show these)
export const C3_A = (C3_S[2] - 2 * C3_S[1] + C3_S[0]) / (C3_STEP * C3_STEP);                          // 2.0 m/s²
export const C3_V = solve({ v0: 0, a: C3_A, t: CLIP03.t }).v;                                         // 8.0 m/s
export const C3_OUT = launch(C3_V, CLIP03.deg);                                                      // 7.25, 3.38 m/s
export const C3_PEAK = peakHeight(C3_OUT.vy);                                                         // 0.583 m
export const C3_LAND = touchdownOnLine(C3_OUT.vx, C3_OUT.vy, G, LAND_SLOPE, KNUCKLE);                 // x 6.84 m
export const C3_V_LAND = velocity(C3_OUT.vx, C3_OUT.vy, C3_LAND.t);
export const C3_STOP = totalStop(CLIP03.roll, -CLIP03.brake);                                         // 9.6 m

// ---------------------------------------------------------------- Jump Lab's settings for Clip 01 (B1)
export const JUMP_LAB = {
  href: '../jump-lab/', units: 'metric', kmh: Math.round(TAKEOFF.speed * 3.6 * 2) / 2, deg: TAKEOFF.deg, takeoffElev: 0,
  landings: [0, Math.round(LAND.y / 0.05) * 0.05],      // level, then the touchdown height on its 0.05 m step
  expect: [RANGE, LAND.x]
};

// ---------------------------------------------------------------- helpers
export const R = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return Object.is(v, -0) ? 0 : v; };
// A number as shown in prompts: exact to four decimals as it is (so a given such as 1.225 m or 14.0625 is never
// rounded, and shown arithmetic adds up), otherwise three significant figures; − for minus. (Review F1, 2026-12-08.)
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return (e ? String(Math.round(v * 1e4) / 1e4) : v.toPrecision(3)).replace('-', '−'); };
export const Q = (x, unit) => quantityText(x, unit);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// A practice sheet: n → one row, stepping through the whole list (a step coprime with its length).
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };

// ---------------------------------------------------------------- practice spaces (spec A6, A10.1: the same rules)
const isWhole = x => Math.abs(Math.round(x * 1e9) / 1e9 - Math.round(x)) < 1e-9;
export const P_GATE = [];   // [d, frames, v]
for (const v of [4, 5, 6, 7.5, 8, 9, 10, 12]) for (const d of [2, 2.5, 3, 4, 5, 6]) { const n = timeFrames(d / v, FPS); if (isWhole(n) && n <= 480) P_GATE.push([d, Math.round(n), v]); }
export const P_ACC = [];    // [v, t, a]
for (const v of [4, 5, 6, 7, 8, 9, 10, 12]) for (const t of [1, 1.5, 2, 2.5, 3, 4]) { const a = solve({ v0: v, v: 0, t }).a; if (Math.abs(Math.round(a * 100) - a * 100) < 1e-9) P_ACC.push([v, t, a]); }
export const P_AREA = [];   // [v, t1, t2, dx]
for (const v of [4, 5, 6, 7, 8, 9, 10]) for (const t1 of [1, 2, 3, 4]) for (const t2 of [1, 2, 3]) P_AREA.push([v, t1, t2, motion([{ dur: t1, a: v / t1 }, { dur: t2, a: 0 }]).at(t1 + t2).x]);
export const P_STOP = [];   // [v, a, d]
for (const v of [4, 5, 6, 7, 8, 9, 10, 12]) for (const a of [2, 2.5, 3, 4, 5, 6]) { const d = stoppingDistance(v, a); if (Math.abs(Math.round(d * 1000) - d * 1000) < 1e-6) P_STOP.push([v, a, d]); }
export const P_FALL = [];   // [h, t]
for (let k = 3; k <= 12; k++) { const t = k / 10; P_FALL.push([R(0.5 * G * t * t, 4), t]); }
export const P_COMP = [];   // [s, deg]
for (const s of [5, 6, 8, 10, 12]) for (const th of [20, 25, 30, 35, 40, 45, 50, 60]) P_COMP.push([s, th]);
export const P_SUM = [];    // [across, down]
for (const [a, b] of [[3, 4], [5, 12], [8, 15], [7, 24], [9, 12], [6, 8], [12, 16], [20, 21]]) for (const k of [0.5, 1, 2]) P_SUM.push([a * k, b * k]);
export const P_FLIGHT = []; // [km/h, deg]
for (let kmh = 18; kmh <= 45; kmh += 4.5) for (const th of [15, 20, 25, 30, 35]) P_FLIGHT.push([kmh, th]);
export const P_DROP = [];   // [h, vx, t]
for (let k = 3; k <= 8; k++) for (let vx = 2; vx <= 8; vx++) { const t = k / 10; P_DROP.push([R(0.5 * G * t * t, 4), vx, t]); }

// ---------------------------------------------------------------- the final's rounds (spec A7, A10)
export const ROUNDS = ['A', 'B', 'C', 'D'].map((id, i) => ({
  id,
  'f-m-gate': [[4, 120], [5, 120], [2.75, 60], [4.5, 90]][i],
  'f-m-acc': [[8, 2.5], [10, 2], [9, 3], [12, 2.5]][i],
  'f-m-disp': [[9, 2], [12, 2.5], [8, 2.5], [10, 3.5]][i],
  'f-g-slope': [[1, 4, 3, 16], [2, 5, 5, 29], [1, 2, 3, 14], [2, 8, 4, 30]][i],
  'f-g-area': [[6, 2, 3], [8, 4, 2], [5, 2, 4], [9, 2, 2]][i],
  'f-g-vt': [[2, 7], [4, 6], [2.5, 10], [5, 7]][i],
  'f-c-stop': [[10, 5], [6, 3], [12, 4], [8, 2]][i],
  'f-c-fall': [[1.764], [3.136], [2.401], [3.969]][i],
  'f-c-multi': [[2, 3, 4], [3, 2, 3], [2.5, 2, 2.5], [1.5, 4, 3]][i],
  'f-v-comp': [[10, 35], [8, 60], [12, 40], [6, 25]][i],
  'f-v-res': [[5, 12], [8, 15], [9, 12], [7, 24]][i],
  'f-v-dir': [[12, 5], [15, 8], [12, 9], [24, 7]][i],
  'f-p-air': [[4.9], [2.94], [3.92], [3.43]][i],
  'f-p-range': [[5.5, 4.9], [7, 2.94], [6, 3.92], [8, 3.43]][i],
  'f-p-drop': [[1.225, 4], [0.784, 6], [1.764, 3], [0.441, 7]][i]
}));
