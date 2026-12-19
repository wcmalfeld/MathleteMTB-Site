// Landing Zone: the model (spec A5). Tabletop 4 at Cinder Peak Terrain Park
// (fictional): an 18° inrun at a modelled 2.5 m/s² with five start poles, a
// 3.0 m takeoff ramp that slows the skier at a modelled 4.0 m/s², a speed trap
// of two gates 1.00 m apart (the second at the lip), a flat 5.0 m deck at lip
// height, a 27° landing slope dropping 3.5 m, the flat bottom, and a run-out
// that slows the skier at a modelled 3.0 m/s². Every number is computed here
// with the kit's kinematics and vector rules (lesson-kit/kinematics.js,
// vec.js) from the given values below; nothing is typed in as an answer.
// g = 9.8 m/s². The touchdown on the deck, the landing slope or the flat
// comes from the kit's touchdownOnProfile. Pure; no DOM.

import { G, motion, solve, launch, velocity, position, peakHeight, timeToPeak, airtime, stoppingDistance, stoppingTime, fallTime, fallSpeed, touchdownOnProfile, equationFor, EQUATIONS } from '../../lesson-kit/kinematics.js';
import { vec, add, sub, mag, below, fromPolar } from '../../lesson-kit/vec.js';
import { quantityText } from '../../lesson-kit/quantity.js';

export { G, motion, solve, launch, velocity, position, peakHeight, timeToPeak, airtime, stoppingDistance, stoppingTime, fallTime, fallSpeed, touchdownOnProfile, equationFor, EQUATIONS };
export { vec, add, sub, mag, below, fromPolar, quantityText };
export const RAD = Math.PI / 180;

// ---------------------------------------------------------------- the story (fictional; A4)
export const CREW = { park: 'Cinder Peak Terrain Park', mountain: 'Cinder Peak', jump: 'Tabletop 4', lead: 'Marlo Senn', first: 'Marlo', sheet: 'Unit 2 Report', run7: 'Test Run 7' };

// The four disclaimers (spec B6), word for word.
export const SAFETY_NOTE = 'This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.';
export const SPEED_NOTE = 'Speeds in this lab are model outputs, not targets. Real takeoff speeds depend on snow, wind, the skier and the jump. Never choose a start point or a jump because of a calculation here.';
export const FICTION_NOTE = 'Cinder Peak, its park, Tabletop 4 and every run are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump or skier.';
export const MODEL_NOTE = "The model treats the skier as a point, with no air drag and no 'pop' at the lip, and gives the inrun, the takeoff ramp and the run-out each a constant acceleration. Researchers use this model for small and medium jumps; bigger jumps, like ski-jumping hills, need air forces.";
export const DISCLAIMERS = [SAFETY_NOTE, SPEED_NOTE, FICTION_NOTE, MODEL_NOTE];
// Stated beside every interactive (spec B3).
export const MODEL_LINE = 'Point skier · no air drag · no pop · constant acceleration on the snow · g = 9.8 m/s²';
export const LEAVES_OUT = 'What the model leaves out: air drag, the skier’s pop and body motion, the curved transition at the foot of the ramp, snow that changes from run to run, and how hard the landing is (that’s Unit 5, Momentum, Impulse, and Collisions).';

// Real context (the brief's verified facts, F#; the K-facts only in Engineer material).
export const SHAPE_FACT = 'A standard terrain-park tabletop has “a generally horizontal deck (table top) and a constant slope landing area”, the landing area “composed of two straight lines” (F1).';
export const DRAG_FACT = 'Jump designers use this model: “for small to medium-sized jumps (say less than ∼12 m) the drag can also be ignored at about the 10 % level” (F2), giving “the classic parabolic relation for the jumper flight path” (F3), with the takeoff speed taken “ignoring rider ‘pop’” (F4). Tabletop 4 is about 11.9 m from the lip to the bottom of its landing slope.';
export const DESIGN_FACT = '“The maximum takeoff velocity (resulting from the highest start point and minimum snow friction μ and air drag η) is called the design speed” (F5). The same paper’s worked design has an 18° inrun, an 18° takeoff and a design speed of 10.2 m/s, and its uphill takeoff “will reduce this maximum speed by as much as 40 % before reaching the lip” (F6). Tabletop 4’s ramp loss is smaller, and modelled.';
export const GATES_FACT = 'Researchers timed takeoffs with “two … photo-gates spanning 1 m distance, placed at the last portion of the takeoff ramp” (F10), marked start points “from 10 m to 40 m at 5 m intervals up the run-in” (F11), and told jumpers “not to ‘pop’ (jump) or rotate at takeoff” (F12).';
export const CAMERA_FACT = 'The same research team filmed each jump with “a 50 fps video camera, set up approximately 30 m away from the jump providing a good profile view”, with landing marks “at 2 m intervals” (F13). In the U.S., they write, park jumps “are not engineered, but rather sculpted from the snow based largely on the previous experience of the resort staff. Some resorts have used ballistic calculators to predict jump trajectories” (F14; the authors’ view as of their preprint).';
export const LINE_FACT = 'In a jump line, “the terminal point for one jump (and the corresponding velocity there) would become the start point for the next jump” (F9): the same two-stage idea, over and over.';
export const LANDING_FACT = '“Landing just before the knuckle or deep into the landing area can result in unsafe impacts” (F7). How hard a landing is comes in Unit 5, Momentum, Impulse, and Collisions.';
export const SCALE_FACT = 'For scale: a black big-air tabletop “had a distance of 14 m from the kicker to the knuckle”, with “just below 2 seconds” of airtime for slopestyle athletes (F16). Tabletop 4’s deck is 5 m and its design run is in the air about 1.2 s: a medium jump. Slopestyle “tricks are executed at speeds of up to 90 km per hour” (F17): context only, never a target.';
export const FRICTION_FACT = 'Where 2.5 m/s² comes from: on a slope, gravity’s pull along the snow minus snow friction gives a = g(sin θ − μ cos θ). One study used a snow friction of “μ≃0.06” (F15); with 18° that’s about 2.47 m/s², rounded to 2.5. Unit 3 explains why.';
export const K_FACTS = 'Same physics, much bigger: ski-jumping hills time the inrun speed with two photocells 8 m apart (K8); in one World Cup round the average was 91.1 km/h and the jumps went 97.5–132.5 m (K9). Their hills are designed with “air resistance and lift coefficients” (K5), and their outrun rule has the jumper slow “with an average deceleration of 4.8 m/s² … until a speed of 18 m/s is reached”, then a side stop that “still requires 20 m” (K6). Named organizations are context, never affiliation.';
export const CAREERS = 'Careers: terrain park crews “Safely construct and maintain terrain park features and open / close the park” (one employer’s listing); mechanical engineers “Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment” (O*NET 17-2141.00); physicists “Conduct research into physical phenomena, develop theories on the basis of observation and experiments…” (O*NET 19-2012.00). Marlo’s role and yours are fictional.';
export const REFS = [
  ['F1–F9: Levy, Hubbard, McNeil & Swedberg (2015), A design rationale for safer terrain park jumps that limit equivalent fall height, Sports Engineering', 'https://link.springer.com/article/10.1007/s12283-015-0182-6/fulltext.html'],
  ['F10–F15: Petrone, Cognolato, McNeil & Hubbard, Designing, Building, Measuring and Testing a Constant Equivalent Fall Height Terrain Park Jump (arXiv:1611.04448)', 'https://ar5iv.labs.arxiv.org/html/1611.04448'],
  ['F16–F17: Löfquist & Björklund (2020), What Magnitude of Force is a Slopestyle Skier Exposed to When Landing a Big Air Jump?, Int J Exerc Sci 13(1)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909'],
  ['Careers: Terrain Park Crew (one employer’s listing)', 'https://recruiting.paylocity.com/recruiting/jobs/Details/383834'],
  ['Careers: O*NET 17-2141.00, Mechanical Engineers', 'https://www.onetonline.org/link/summary/17-2141.00'],
  ['Careers: O*NET 19-2012.00, Physicists', 'https://www.onetonline.org/link/summary/19-2012.00']
];
export const K_REFS = [
  ['K5, K6: FIS, Jumping Hills Construction Norm 2018 (Engineer material only)', 'https://assets.fis-ski.com/f/252177/5ba64e29f2/construction-norm-2018-2.pdf'],
  ['K8: FIS, Jumping hill inspection report template (Engineer material only)', 'https://assets.fis-ski.com/f/252177/x/8566a20741/ddmmyy_place_hs_inspection-report.docx'],
  ['K9: FIS Official Results, World Cup Bischofshofen, 6 Jan 2018 (Engineer material only)', 'https://assets.fis-ski.com/f/252177/c2d7f6dfe2/2018jp3066rl.pdf']
];

// ---------------------------------------------------------------- the given values (A5; Cinder Peak's shared numbers for Tabletop 4)
export const TH = 18;                          // the inrun and the takeoff ramp (°)
export const A_IN = 2.5;                       // inrun acceleration (m/s², modelled)
export const POLES = [10, 15, 20, 25, 30];     // start poles: metres up the inrun from its foot (30 m is the top)
export const RAMP = 3.0, A_RAMP = 4.0;         // takeoff ramp: 3.0 m along the snow; slows the skier at 4.0 m/s² (modelled)
export const TRAP = 1.0;                       // speed trap: two gates 1.00 m apart, the second at the lip
export const DECK = 5.0, SLOPE = 27, DROP = 3.5;
export const SLOPE_END = DECK + DROP / Math.tan(SLOPE * RAD);   // ≈ 11.87 m
export const PROFILE = [{ x: 0, y: 0 }, { x: DECK, y: 0 }, { x: SLOPE_END, y: -DROP }, { x: Infinity, y: -DROP }];
export const ZONES = ['deck', 'landing slope', 'flat bottom'];
export const A_OUT = 3.0;                      // run-out slowdown (m/s², modelled)
export const V_OUT = 12.0;                     // the design run's speed onto the run-out (the second timing pair; fictional)
export const V_OUT_SLOW = 9.0, T_OUT_SLOW = 3.0;   // a slower run's run-out (Lesson 2's graph)
export const FILMER = 9.0;                     // the filmer's steady speed on the run-out (A7)
export const SIDE_H = DROP;                    // the deck's side: 3.5 m above the run-out snow
export const FPS = 50;                         // the crew's side-on camera (F13's research camera filmed at 50 fps)
export const DESIGN_POLE = 25;
export const RAMP_RISE = RAMP * Math.sin(TH * RAD);   // the lip above the foot: ≈ 0.927 m

// ---------------------------------------------------------------- the two stages, the trap and the flight
export const footSpeed = d => Math.sqrt(2 * A_IN * d);
export const lipSpeedFromFoot = vb => Math.sqrt(vb * vb - 2 * A_RAMP * RAMP);
export const lipSpeed = d => lipSpeedFromFoot(footSpeed(d));
export const trapEntry = vl => Math.sqrt(vl * vl + 2 * A_RAMP * TRAP);
export const trapTime = vl => (trapEntry(vl) - vl) / A_RAMP;
export const inrunForLip = vl => (vl * vl + 2 * A_RAMP * RAMP) / (2 * A_IN);
// A drag-free flight off the 18° lip with no pop, onto Tabletop 4's profile.
export function fly(v) {
  const L = launch(v, TH), td = touchdownOnProfile(L.vx, L.vy, G, PROFILE), vel = velocity(L.vx, L.vy, td.t);
  return { v, vx: L.vx, vy: L.vy, ...td, zone: ZONES[td.seg], vT: vec(vel.x, vel.y), speed: Math.hypot(vel.x, vel.y), below: Math.atan2(-vel.y, vel.x) / RAD,
    peak: peakHeight(L.vy), tUp: timeToPeak(L.vy), tLip: airtime(L.vy, G, 0), xLip: L.vx * airtime(L.vy, G, 0) };
}
export function pole(d) {
  const vb = footSpeed(d), vl = lipSpeedFromFoot(vb), tt = trapTime(vl);
  return { d, vb, tIn: vb / A_IN, vl, tRamp: (vb - vl) / A_RAMP, vIn: trapEntry(vl), trapT: tt, trapAvg: TRAP / tt, ...fly(vl) };
}
export const RUNS = Object.fromEntries(POLES.map(d => [d, pole(d)]));
const edge = (lo, hi, test) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (test(fly(m))) hi = m; else lo = m; } return hi; };
export const V_LOW = edge(7, 11, r => r.seg !== 0);      // ≈ 9.13 m/s: slower lands on the deck
export const V_HIGH = edge(9.2, 13, r => r.seg === 2);   // ≈ 10.19 m/s: faster lands on the flat bottom
export const V_LOW_CF = Math.sqrt(DECK * G / Math.sin(2 * TH * RAD));
export const V_HIGH_CF = Math.sqrt(G * SLOPE_END ** 2 / (2 * Math.cos(TH * RAD) ** 2 * (SLOPE_END * Math.tan(TH * RAD) + DROP)));
export const D_LOW = inrunForLip(V_LOW), D_HIGH = inrunForLip(V_HIGH);
export const zoneOf = v => fly(v).seg;
// The pole-to-lip displacement (Lesson 4): down the inrun, then up the ramp.
export const disp = d => add(fromPolar(d, -TH), fromPolar(RAMP, TH));
// The velocity at the foot (down the inrun) and at the lip (up the ramp).
export const footVel = d => fromPolar(footSpeed(d), -TH), lipVel = d => fromPolar(lipSpeed(d), TH);

// ---------------------------------------------------------------- the lap's motions (Lesson 2's graphs; the benches)
// The 20 m pole run on the snow: the inrun from rest at 2.5 m/s² for 4.0 s, then the ramp at −4.0 m/s² to the lip.
export const LAP20 = motion([{ dur: RUNS[20].tIn, a: A_IN, name: 'inrun' }, { dur: RUNS[20].tRamp, a: -A_RAMP, name: 'ramp' }]);
// The slower run's run-out: 9.0 m/s to rest in 3.0 s.
export const RUNOUT_SLOW = motion([{ dur: T_OUT_SLOW, a: -V_OUT_SLOW / T_OUT_SLOW, name: 'run-out' }], { v0: V_OUT_SLOW });
// The inrun alone, from the 20 m pole (positions from the pole).
export const INRUN20 = motion([{ dur: RUNS[20].tIn, a: A_IN, name: 'inrun' }]);
export const sAt = t => 0.5 * A_IN * t * t;

// ---------------------------------------------------------------- Test Run 7 (the Engineer challenge; fictional)
export const RUN7 = { trap: 0.105, outSpeed: 11.0 };

// ---------------------------------------------------------------- numbers as shown
export const R = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return Object.is(v, -0) ? 0 : v; };
export const sig3 = x => Number(Number(x).toPrecision(3));
// Three significant figures with a true minus, e.g. "10.2", "0.0976" stays as given elsewhere.
export const s3 = x => { const v = Math.abs(x) < 1e-12 ? 0 : x; return (Math.abs(v) >= 1000 ? String(sig3(v)) : v.toPrecision(3)).replace('-', '−'); };
// Exact values to four decimal places, else three significant figures.
export const N = x => { const v = Math.abs(x) < 1e-12 ? 0 : x, e = Math.abs(v * 1e4 - Math.round(v * 1e4)) < 1e-6; return (e ? String(Math.round(v * 1e4) / 1e4) : v.toPrecision(3)).replace('-', '−'); };
export const Q = (x, unit) => quantityText(x, unit);
export const r4 = x => Number(x.toFixed(4));   // a trap time as the gates display it (0.0001 s)
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const pick = (list, n, step = 7) => { let s = step; while (gcd(s, list.length) !== 1) s += 2; return list[((n * s) % list.length + list.length) % list.length]; };
export const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
