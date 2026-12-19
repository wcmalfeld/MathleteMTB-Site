// Speed Without Pedals: every graded question (spec A7), computed from the
// model (logic/model.js), never typed in. Three hints each, a worked solution,
// and wrong answers tagged with the spec's misconception codes (A8) with
// feedback that names the mistake. Number answers are quantities (the kit's
// quantity ask type, lesson-kit/quantity.js): typed with a unit ("1630 J",
// "157 W", "2.38 W/kg", "70 000 N/m"), accepted within ±1% (at least ±0.01) in
// any unit of the right kind (196 kJ and 196 000 J are the same); a bare
// number is explained and not counted, a unit of the wrong kind is marked
// wrong. Three ratios are plain numbers and the efficiencies are percents (a
// number box marked %). Where a prompt shows a rounded model value, the key is
// computed from the value shown (A7). Practice sheets and the final's rounds
// are built from the same model functions with new numbers. Levels:
// Foundation, Application, Challenge (stored as beginner, intermediate,
// advanced). The tests (scripts/test-speed-without-pedals.mjs) recompute every
// value. Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import { G, CREW, MASS, M, CRR, H, L, V0, PUSH, DECK, K, K_MM, EFF, CLIMB, RACE, XCO, UCI_TALL, ROLL_T, RIDERS, WEIGHT, FRR, LOSS, LOSS_HALF, MGH, PUMP, COAST, CLIMB_W, CLIMB_P, SHOWN,
  work, ke, vOf, gpe, springE, climbWork, climbRate, climbTime, foodEnergy, signOf, N, Q, pick, P_WK, P_KE, P_SPRING, P_CO_V, P_CL, ROUNDS } from './model.js';
// “an 80 kg rider”, “an 11 N push”: the article goes with how the number is said.
const an = x => (/^(8|1[18](?!\d))/.test(N(x)) ? 'an' : 'a'), An = x => (an(x) === 'an' ? 'An' : 'A');

// ---------------------------------------------------------------- spoken notation (spec B5)
const WORDS = [['W/kg', ' watts per kilogram'], ['N/mm', ' newtons per millimetre'], ['N/m', ' newtons per metre'], ['m/s²', ' metres per second squared'], ['m/s', ' metres per second'], ['km/h', ' kilometres per hour'],
  ['C_rr', 'C r r'], ['v_up', 'v up'], ['W_net', 'W net'], ['F_valley', 'F valley'], ['F_crest', 'F crest'], ['F_rr', 'F r r'], ['ΔKE', 'change in KE'], ['ΔGPE', 'change in GPE'], ['v₀', 'v nought'], ['v₁', 'v 1'], ['v₂', 'v 2'], ['h₁', 'h 1'], ['h₂', 'h 2'],
  ['θ', 'theta'], ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['½', 'one half '], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['%', ' percent'], [' ', '']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t))
  .replace(/(\d)\s?kg\b/g, '$1 kilograms').replace(/(\d)\s?kJ\b/g, '$1 kilojoules').replace(/(\d)\s?kW\b/g, '$1 kilowatts').replace(/(\d)\s?mm\b/g, '$1 millimetres').replace(/(\d)\s?cm\b/g, '$1 centimetres')
  .replace(/(\d)\s?m\b(?![/²])/g, '$1 metres').replace(/(\d)\s?s\b/g, '$1 seconds').replace(/(\d)\s?N\b/g, '$1 newtons').replace(/(\d)\s?J\b/g, '$1 joules').replace(/(\d)\s?W\b/g, '$1 watts').replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Foundation', intermediate: 'Application', advanced: 'Challenge' };
const Hn = (a, b, c) => [a, b, c];
const tr = (v, code, message) => [v, code, message];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
const A8 = [
  ['no-cos', 'Leaves out cos θ', 'Only the part of the force along the motion counts.'],
  ['sin-cos-swap', 'Uses sin for cos', 'Along the motion is the side next to the angle: cos.'],
  ['forgot-g', 'Uses the mass where the weight (mg) is needed', 'Weight is m × g, with g = 9.8 m/s².'],
  ['weight-not-friction', 'Uses the whole weight for rolling resistance', 'Rolling resistance is only 0.02 × the weight here.'],
  ['sign-dropped', 'Drops the sign of work', 'Against the motion is negative.'],
  ['path-not-height', 'Uses the path length for gravity’s work', 'Gravity’s work depends only on the height change.'],
  ['big-force-does-work', 'Thinks a large perpendicular force does work', 'At 90°, cos θ = 0: no work, however big.'],
  ['linear-in-v', 'Takes W ÷ m off the speed', 'Work changes KE; then find v from KE.'],
  ['no-sqrt', 'Forgets the square root for a speed', 'v = √(2 KE ÷ m).'],
  ['no-half', 'Leaves out a ½ (in ½mv², ½kx², or v = √(2KE/m))', 'Keep the ½ (and the 2).'],
  ['work-for-force', 'Gives the work for a force', 'Divide the work by the distance.'],
  ['no-square', 'Forgets to square (speeds, compressions)', 'Square first, then subtract or multiply.'],
  ['one-force', 'Counts one force in the net work', 'Add every force’s work, with signs.'],
  ['loss-added', 'Adds a loss instead of subtracting it', 'Rolling resistance takes energy out.'],
  ['gravity-not-cancelled', 'Doesn’t let gravity’s work cancel over a roller', 'Up is −mgh, down is +mgh.'],
  ['pump-ignored', 'Leaves out the legs’ work', 'Include the work the legs put in.'],
  ['momentum-for-energy', 'Computes mv for KE', 'KE is ½mv².'],
  ['linear-ke', 'Thinks KE doubles when speed doubles', 'Speed is squared: 4 times.'],
  ['inverted-rate', 'Divides the wrong way round', 'Check which goes on top.'],
  ['half-mgh', 'Puts a ½ in mgh', 'GPE is mgh, no ½.'],
  ['cm-not-m', 'Uses centimetres in mgh', 'Heights in metres.'],
  ['old-zero', 'Keeps the old zero level', 'Measure from the new zero.'],
  ['added-heights', 'Adds heights instead of subtracting', 'How far above (or below) the zero?'],
  ['level-not-change', 'Gives a GPE level for a change', 'Change = after − before.'],
  ['mm-not-m', 'Uses millimetres with N/m (or gives N/mm for N/m)', 'Compressions in metres, k in N/m.'],
  ['linear-spring', 'Thinks spring energy doubles with x', 'x is squared: 4 times.'],
  ['multiplied', 'Multiplies where the rule divides', 'k = F ÷ x; P = W ÷ t.'],
  ['added-gpe', 'Adds GPE when it comes out of KE', 'Going up, KE turns into GPE.'],
  ['gpe-for-ke', 'Gives the GPE for the KE', 'KE is what’s left.'],
  ['subtracted-speeds', 'Subtracts speeds', 'Energies subtract; speeds don’t.'],
  ['added-speeds', 'Adds speeds', 'Add v², not v.'],
  ['fall-speed-only', 'Uses only the fall’s speed', 'The rider already had speed.'],
  ['force-not-work', 'Gives the force for the energy lost', 'Work = force × distance.'],
  ['half-roller', 'Uses half a roller’s distance for a whole', 'Valley to valley is 8 m.'],
  ['whole-roller', 'Uses a whole roller’s loss to the crest', 'Valley to crest is 4 m.'],
  ['ignored-loss', 'Ignores rolling resistance', 'Take off the loss.'],
  ['ignored-height', 'Ignores the crest’s height', 'The rider must still climb each crest.'],
  ['height-each-time', 'Subtracts mgh every roller', 'Gravity gives it back on the way down.'],
  ['energy-destroyed', 'Thinks lost energy is destroyed', 'It changes form: heat and sound.'],
  ['added-strokes', 'Adds the valley and crest pushes', 'Drawing in is negative work: subtract.'],
  ['valley-only', 'Counts only the valley push', 'Subtract the crest’s push too.'],
  ['energy-from-nowhere', 'Thinks the energy comes from the track or nothing', 'It comes from the rider’s legs.'],
  ['divided', 'Divides where the rule multiplies', 'P = F × v.'],
  ['minutes-not-seconds', 'Uses minutes as seconds', '× 60 for seconds.'],
  ['j-not-kj', 'Gives joules for kilojoules', '÷ 1000 for kJ.'],
  ['forgot-bike', 'Leaves out the bike’s mass in a climb', 'The bike climbs too.'],
  ['total-mass', 'Divides by rider + bike for W/kg', 'W/kg uses the rider’s body mass.'],
  ['watts-not-wkg', 'Thinks more watts always climbs faster', 'Watts per total kilogram decides the climb.'],
  ['decimal-not-percent', 'Gives a decimal for a percent', '× 100.'],
  ['output-not-heat', 'Gives the useful output for the heat', 'Heat = in − out.'],
  ['input-not-heat', 'Gives the input for the heat', 'Subtract the useful output.'],
  ['multiplied-eff', 'Multiplies by the efficiency for the input', 'In = out ÷ efficiency.'],
  ['ignored-eff', 'Ignores the efficiency', 'The body uses more than it delivers.'],
  ['wrong-unit', 'Types a unit of the wrong kind', 'That’s a unit of the wrong kind.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'A unit of the wrong kind' };
// The report's slip groups (spec B4): every A8 code is in exactly one.
export const SLIP_GROUPS = {
  work: { label: 'Work and its sign', codes: ['no-cos', 'sin-cos-swap', 'forgot-g', 'weight-not-friction', 'sign-dropped', 'path-not-height', 'big-force-does-work', 'work-for-force', 'one-force', 'gravity-not-cancelled', 'sign'] },
  speeds: { label: 'Speeds from energy', codes: ['linear-in-v', 'no-sqrt', 'subtracted-speeds', 'added-speeds', 'fall-speed-only'] },
  forms: { label: 'Energy forms and zero levels', codes: ['momentum-for-energy', 'no-half', 'linear-ke', 'half-mgh', 'cm-not-m', 'old-zero', 'added-heights', 'level-not-change'] },
  springs: { label: 'Springs', codes: ['mm-not-m', 'linear-spring', 'no-square'] },
  ledger: { label: 'Bar charts and losses', codes: ['added-gpe', 'gpe-for-ke', 'loss-added', 'force-not-work', 'half-roller', 'whole-roller', 'ignored-loss', 'ignored-height', 'height-each-time', 'energy-destroyed'] },
  pumping: { label: 'Pumping', codes: ['pump-ignored', 'added-strokes', 'valley-only', 'energy-from-nowhere'] },
  power: { label: 'Power and W/kg', codes: ['multiplied', 'divided', 'inverted-rate', 'minutes-not-seconds', 'j-not-kj', 'forgot-bike', 'total-mass', 'watts-not-wkg'] },
  efficiency: { label: 'Efficiency', codes: ['decimal-not-percent', 'output-not-heat', 'input-not-heat', 'multiplied-eff', 'ignored-eff'] },
  units: { label: 'Units', codes: ['wrong-unit'] }
};

// ---------------------------------------------------------------- question builders
const EXPECT = { J: 'an energy, e.g. 392 J', kJ: 'an energy, e.g. 196 kJ (or J)', N: 'a force, e.g. 15.7 N', 'm/s': 'a speed, e.g. 5.66 m/s', s: 'a time, e.g. 196 s', W: 'a power, e.g. 157 W', 'W/kg': 'a power per kilogram, e.g. 2.38 W/kg', 'N/m': 'a stiffness, e.g. 70 000 N/m' };
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// qty(value, unit, { prompt, ideas, level, traps: [[value, code, message?]], hints, solution })
function qty(v, unit, o) {
  const { traps = [], ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, answer: v, unit, tolerance: windowOf(v), show: Q(v, unit), expect: EXPECT[unit], traps: trapsFor(v, traps) };
}
// A plain number (a ratio or a count), with the same window.
function num(v, o) {
  const { traps = [], ...rest } = o;
  return { type: 'number', level: 'intermediate', label: 'Your answer (a number)', ...rest, answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
// A percent: a number box marked % (spec B2, B5).
const pct = (v, o) => ({ ...num(v, o), label: 'Your answer (a percent)', unit: '%' });
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// A choice: the right text, then [text, code, feedback] wrongs.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder,
  options: [opt('a', right, true), ...wrongs.filter(w => w[0] !== right).map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
// Choices get a fixed shuffle: the right answer isn't always first.
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 14 skills (spec A2)
export const TOPICS = {
  'phys1.work-energy-theorem': ['work', 'sign-of-work', 'work-energy'],
  'phys1.energy-and-gravitation': ['kinetic-energy', 'potential-energy', 'elastic-energy'],
  'phys1.conservation-of-energy': ['bar-charts', 'conservation', 'energy-losses', 'pumping'],
  'phys1.work-and-power': ['power', 'climbing-power', 'power-to-weight', 'efficiency']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  work: 'Work, W = Fd cos θ', 'sign-of-work': 'Positive, negative and zero work', 'work-energy': 'Net work and kinetic energy',
  'kinetic-energy': 'Kinetic energy', 'potential-energy': 'Gravitational potential energy and zero levels', 'elastic-energy': 'Spring energy',
  'bar-charts': 'Energy bar charts', conservation: 'Conservation of mechanical energy', 'energy-losses': 'Energy losses', pumping: 'Pumping as work',
  power: 'Power', 'climbing-power': 'Climbing power', 'power-to-weight': 'Power-to-weight', efficiency: 'Efficiency'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'work', name: 'Work and the Work–Energy Theorem', ideas: TOPICS['phys1.work-energy-theorem'] },
  { id: 'energy', name: 'Forms of Energy', ideas: TOPICS['phys1.energy-and-gravitation'] },
  { id: 'ledger', name: 'Conservation of Energy', ideas: TOPICS['phys1.conservation-of-energy'] },
  { id: 'climb', name: 'Power and Efficiency', ideas: TOPICS['phys1.work-and-power'] }
];

// ================================================================ Lesson 1: Forces on a Roller
const RAD = Math.PI / 180, sind = d => Math.sin(d * RAD);
const KE0 = ke(M, V0), RR10 = FRR * 10, NET = -MGH + MGH - LOSS + PUMP;
const L1 = {
  'wk-push': qty(work(60, 30, 25), 'J', { ideas: ['work'], level: 'beginner', prompt: 'After a run the rider walks their bike 30 m back to the start, pushing on the bars with 60 N at 25° below horizontal. Work done by the push?',
    traps: [tr(60 * 30, 'no-cos', 'Only the part of the push along the motion counts: × cos 25°.'), tr(60 * 30 * sind(25), 'sin-cos-swap')],
    hints: Hn('W = Fd cos θ.', 'θ is between the push and the motion: 25°.', '60 × 30 × cos 25°.'), solution: `60 × 30 × cos 25° ≈ ${Q(work(60, 30, 25), 'J')}.` }),
  'wk-rr-force': qty(FRR, 'N', { ideas: ['work'], level: 'beginner', prompt: `Rolling resistance is C_rr × m × g, with C_rr = ${CRR} (about the value measured off-road, F13). For the ${M} kg rider and bike, how big is it?`,
    traps: [tr(CRR * M, 'forgot-g', 'Use the weight, m × g.'), tr(WEIGHT, 'weight-not-friction', `That’s the whole weight; multiply by ${CRR}.`)],
    hints: Hn('Multiply all three.', `g = ${N(G)}.`, `${CRR} × ${M} × ${N(G)}.`), solution: `${CRR} × ${M} × ${N(G)} = ${Q(FRR, 'N')}.` }),
  'wk-rr': qty(-RR10, 'J', { ideas: ['work'], prompt: 'The rider rolls 10 m along a level stretch. Work done by rolling resistance, with its sign?',
    traps: [tr(RR10, 'sign-dropped', 'It points against the motion: negative.'), tr(-CRR * M * 10, 'forgot-g')],
    hints: Hn('The force points backward.', 'θ = 180°, cos = −1.', `${N(FRR)} × 10 × (−1).`), solution: `${N(FRR)} × 10 × cos 180° = ${Q(-RR10, 'J')}.` }),
  'wk-normal': choice(`On that level stretch, the ground’s normal force (${N(WEIGHT)} N, straight up) does how much work?`, 'zero: it’s perpendicular to the motion',
    [['positive: it holds the rider up', 'big-force-does-work', 'A big force at 90° does no work.'], ['negative: it pushes against the tyres', 'big-force-does-work'], ['it depends on the speed', 'big-force-does-work']],
    { ideas: ['sign-of-work'], level: 'beginner', hints: Hn('Angle between up and forward?', '90°.', 'cos 90° = 0.'), solution: `W = ${N(WEIGHT)} × 10 × cos 90° = 0.` }),
  'wk-face': qty(-MGH, 'J', { ideas: ['sign-of-work'], prompt: `Rolling up a roller’s face, the rider rises ${N(H)} m. Work done by gravity, with its sign?`,
    traps: [tr(MGH, 'sign-dropped', 'Gravity is against an upward motion: negative.'), tr(-WEIGHT * L / 2, 'path-not-height', `Gravity’s work depends on the height, ${N(H)} m, not the ${N(L / 2)} m path.`)],
    hints: Hn('Gravity points down; the rider goes up.', 'W = −mgh.', `${M} × ${N(G)} × ${N(H)}.`), solution: `−${M} × ${N(G)} × ${N(H)} = ${Q(-MGH, 'J')}.` }),
  'wk-back': qty(MGH, 'J', { ideas: ['sign-of-work'], prompt: `Rolling down the back of the same roller, ${N(H)} m down. Work done by gravity?`,
    traps: [tr(-MGH, 'sign-dropped'), tr(M * H, 'forgot-g')],
    hints: Hn('Now gravity is along the drop.', '+mgh.', `${N(MGH)} J.`), solution: `+${M} × ${N(G)} × ${N(H)} = +${Q(MGH, 'J')}.` }),
  'wk-sign': choice('On a roller’s back side, which force does positive work on the rider?', 'gravity',
    [['rolling resistance', 'sign-dropped', 'It always points backward.'], ['the ground’s normal force', 'big-force-does-work'], ['none of them', 'sign-dropped']],
    { ideas: ['sign-of-work'], level: 'beginner', hints: Hn('Which has a part along the motion?', 'Down the back, the motion slopes down.', 'Which force points down?'), solution: 'Gravity has a component down the slope, along the motion.' }),
  'wk-rr-sign': choice('Rolling resistance’s work is…', 'negative, always: it points against the motion',
    [['positive going downhill', 'sign-dropped'], ['zero on a level track', 'sign-dropped'], ['positive, because it’s a push', 'sign-dropped']],
    { ideas: ['sign-of-work'], level: 'beginner', hints: Hn('Which way does it point?', 'Backward.', 'θ = 180°.'), solution: 'Always negative: cos 180° = −1.' }),
  'we-coast': qty(vOf(M, KE0 - RR10), 'm/s', { ideas: ['work-energy'], prompt: 'The rider enters that 10 m level stretch at 6.0 m/s and coasts. Speed at the end?',
    traps: [tr(V0 - RR10 / M, 'linear-in-v', 'Work changes the energy, not the speed directly.'), tr(2 * (KE0 - RR10) / M, 'no-sqrt', 'Take the square root.')],
    hints: Hn(`KE before = ½ × ${M} × 6.0².`, `Add the work: −${N(RR10)} J.`, 'v = √(2 KE ÷ m).'), solution: `√(2 × ${N(KE0 - RR10)} ÷ ${M}) ≈ ${Q(vOf(M, KE0 - RR10), 'm/s')}.` }),
  'we-brake': qty((ke(M, 6) - ke(M, 2)) / 8, 'N', { ideas: ['work-energy'], prompt: 'At the end of Line 2 the rider slows from 6.0 to 2.0 m/s over 8.0 m. Average backward force (brakes and rolling resistance together)?',
    traps: [tr(0.5 * M * (6 - 2) / 8, 'no-square', 'Square the speeds before subtracting.'), tr(ke(M, 6) - ke(M, 2), 'work-for-force', 'That’s the work in J. Divide by the distance.')],
    hints: Hn(`ΔKE = ½ × ${M} × (2² − 6²).`, `That’s −${N(ke(M, 6) - ke(M, 2))} J.`, `F = ${N(ke(M, 6) - ke(M, 2))} ÷ 8.`), solution: `${N(ke(M, 6) - ke(M, 2))} J ÷ 8.0 m = ${Q((ke(M, 6) - ke(M, 2)) / 8, 'N')}.` }),
  'we-net': qty(NET, 'J', { ideas: ['work-energy'], level: 'advanced', prompt: `Over one roller (valley to valley): gravity −${N(MGH)} J up the face and +${N(MGH)} J down the back; rolling resistance −${N(LOSS)} J; the rider’s legs +${N(PUMP)} J. Net work?`,
    traps: [tr(PUMP, 'one-force', 'Add every force’s work.'), tr(PUMP + LOSS, 'loss-added', 'Rolling resistance takes energy: subtract it.'), tr(MGH + MGH + PUMP - LOSS, 'gravity-not-cancelled', `Up the face gravity’s work is −${N(MGH)}.`)],
    hints: Hn('Add all four with signs.', 'Gravity’s two cancel.', `${N(PUMP)} − ${N(LOSS)}.`), solution: `−${N(MGH)} + ${N(MGH)} − ${N(LOSS)} + ${N(PUMP)} = +${Q(NET, 'J')}.` }),
  'we-net-v': qty(vOf(M, KE0 + NET), 'm/s', { ideas: ['work-energy'], level: 'advanced', prompt: 'The rider entered that roller at 6.0 m/s. Speed in the next valley?',
    traps: [tr(vOf(M, KE0 - LOSS), 'pump-ignored', `Include the legs’ ${N(PUMP)} J.`), tr(V0 + NET / M, 'linear-in-v')],
    hints: Hn(`KE before ${N(KE0)} J.`, `+ ${N(NET)} J.`, `√(2 KE ÷ ${M}).`), solution: `√(2 × ${N(KE0 + NET)} ÷ ${M}) ≈ ${Q(vOf(M, KE0 + NET), 'm/s')}.` }),
  'kc-wk-1': qty(work(200, 5, 60), 'J', { ideas: ['work'], level: 'beginner', prompt: 'A 200 N force at 60° to the motion, over 5 m. Work?',
    traps: [tr(1000, 'no-cos'), tr(200 * 5 * sind(60), 'sin-cos-swap')], hints: Hn('Fd cos θ.', 'cos 60° = 0.5.', '200 × 5 × 0.5.'), solution: `${Q(work(200, 5, 60), 'J')}.` }),
  'kc-wk-2': choice('Which force does zero work on a rider rolling along level ground?', 'the ground’s normal force',
    [['rolling resistance', 'big-force-does-work'], ['the rider’s push on the pedals', 'big-force-does-work'], ['air drag', 'big-force-does-work']],
    { ideas: ['sign-of-work'], level: 'beginner', hints: Hn('Which is at 90° to the motion?', 'The ground pushes straight up.', 'cos 90° = 0.'), solution: 'The normal force is perpendicular to the motion.' }),
  'kc-wk-3': qty(vOf(M, ke(M, 5) - 400), 'm/s', { ideas: ['work-energy'], prompt: `${An(M)} ${M} kg rider and bike at 5.0 m/s have −400 J of net work done on them. New speed?`,
    traps: [tr(2 * (ke(M, 5) - 400) / M, 'no-sqrt'), tr(Math.sqrt((ke(M, 5) - 400) / M), 'no-half', 'v = √(2 KE ÷ m): keep the 2.')],
    hints: Hn(`KE = ${N(ke(M, 5))} J.`, `${N(ke(M, 5))} − 400.`, `√(2 × ${N(ke(M, 5) - 400)} ÷ ${M}).`), solution: `≈ ${Q(vOf(M, ke(M, 5) - 400), 'm/s')}.` })
};
export const WK_IDS = ['p-wk'];
export function workPractice(n) {
  const [F, d, th] = pick(P_WK, n, 7), W = work(F, d, th);
  return arrange({
    brief: `A new force: ${N(F)} N at ${th}° to the motion, over ${N(d)} m.`,
    sheet: { force: [F, d, th] },
    'p-wk': qty(W, 'J', { ideas: ['work', 'sign-of-work'], prompt: `${An(F)} ${N(F)} N force acts at ${th}° to the motion while the rider moves ${N(d)} m. Work done by the force, with its sign?`,
      traps: [tr(F * d, 'no-cos'), tr(F * d * sind(th), 'sin-cos-swap')], hints: Hn('W = Fd cos θ.', `cos ${th}° ${th > 90 ? 'is negative: the force is against the motion' : th < 90 ? 'is positive' : 'is 0'}.`, `${N(F)} × ${N(d)} × cos ${th}°.`),
      solution: `${N(F)} × ${N(d)} × cos ${th}° = ${Q(W, 'J')} (${signOf(th)}).` })
  }, 'v' + n);
}

// ================================================================ Lesson 2: Energy on the Line
const vR = SHOWN.vRace;
const L2 = {
  'en-race-v': qty(RACE.d / RACE.men, 'm/s', { ideas: ['kinetic-energy'], level: 'beginner', prompt: `The 2024 men’s world-championship final: ${RACE.d} m in ${RACE.men} s (F7). Average speed?`,
    traps: [tr(RACE.men / RACE.d, 'inverted-rate', 'Distance ÷ time.')], hints: Hn('Speed = distance ÷ time.', `${RACE.d} ÷ ${RACE.men}.`, 'm/s.'), solution: `${RACE.d} ÷ ${RACE.men} ≈ ${Q(RACE.d / RACE.men, 'm/s')}.` }),
  'en-race-ke': qty(ke(M, vR), 'J', { ideas: ['kinetic-energy'], prompt: `${An(M)} ${M} kg rider and bike at ${N(vR)} m/s. Kinetic energy?`,
    traps: [tr(M * vR, 'momentum-for-energy', 'That’s mv. KE is ½mv².'), tr(M * vR * vR, 'no-half')],
    hints: Hn('½mv².', `${N(vR)}² = ${N(vR * vR)}.`, `½ × ${M} × ${N(vR * vR)}.`), solution: `½ × ${M} × ${N(vR)}² ≈ ${Q(ke(M, vR), 'J')}.` }),
  'en-ke': qty(KE0, 'J', { ideas: ['kinetic-energy'], level: 'beginner', prompt: `The test rider rolls in at 6.0 m/s (${M} kg). Kinetic energy?`,
    traps: [tr(M * V0, 'momentum-for-energy'), tr(M * V0 * V0, 'no-half')], hints: Hn('½mv².', '6.0² = 36.', `½ × ${M} × 36.`), solution: `${Q(KE0, 'J')}.` }),
  'en-ke-x': num(ke(M, 12) / KE0, { ideas: ['kinetic-energy'], prompt: 'If the test rider went twice as fast, 12 m/s, how many times their kinetic energy?',
    traps: [tr(2, 'linear-ke', 'Speed is squared in KE.')], hints: Hn('v is squared.', '2² = 4.', `Check: ${N(ke(M, 12))} ÷ ${N(KE0)}.`), solution: `${N(ke(M, 12) / KE0)} times.` }),
  'en-gpe': qty(MGH, 'J', { ideas: ['potential-energy'], level: 'beginner', prompt: `The rider on top of a ${N(H)} m crest, zero at the valley. GPE?`,
    traps: [tr(M * H, 'forgot-g'), tr(MGH / 2, 'half-mgh', 'GPE has no ½.')], hints: Hn('mgh.', `${M} × ${N(G)} × ${N(H)}.`, 'J.'), solution: `${Q(MGH, 'J')}.` }),
  'en-gpe-uci': qty(gpe(M, UCI_TALL), 'J', { ideas: ['potential-energy'], level: 'beginner', prompt: `The UCI’s racing tracks have rollers up to at least 80 cm (F4). The rider on top of a ${N(UCI_TALL)} m roller?`,
    traps: [tr(M * UCI_TALL, 'forgot-g'), tr(gpe(M, UCI_TALL * 100), 'cm-not-m', 'Use metres: 80 cm = 0.8 m.')], hints: Hn('mgh.', `h in metres: ${N(UCI_TALL)}.`, `${M} × ${N(G)} × ${N(UCI_TALL)}.`), solution: `≈ ${Q(gpe(M, UCI_TALL), 'J')}.` }),
  'en-zero': qty(gpe(M, H - DECK), 'J', { ideas: ['potential-energy'], level: 'advanced', prompt: `Now put the zero at the start deck, ${N(DECK)} m above the valleys. GPE at the top of a ${N(H)} m crest?`,
    traps: [tr(-gpe(M, H - DECK), 'sign-dropped', 'Below the zero, GPE is negative.'), tr(MGH, 'old-zero', 'Measure from the new zero.'), tr(gpe(M, H + DECK), 'added-heights')],
    hints: Hn('How high is the crest above the deck?', `${N(H)} − ${N(DECK)} = ${N(H - DECK)} m.`, `${M} × ${N(G)} × (${N(H - DECK)}).`), solution: `${M} × ${N(G)} × (${N(H - DECK)}) ≈ ${Q(gpe(M, H - DECK), 'J')}.` }),
  'en-zero-d': qty(-MGH, 'J', { ideas: ['potential-energy'], level: 'advanced', prompt: 'With the zero still at the deck: the change in GPE from the crest down to the valley?',
    traps: [tr(gpe(M, -DECK), 'level-not-change', 'That’s the valley’s GPE. Subtract the crest’s.'), tr(MGH, 'sign-dropped')],
    hints: Hn('After − before.', `Valley: ${M} × ${N(G)} × (−${N(DECK)}) = ${N(gpe(M, -DECK))}.`, `${N(gpe(M, -DECK))} − (${N(gpe(M, H - DECK))}).`), solution: `${Q(-MGH, 'J')}, the same as with the zero at the valley.` }),
  'en-zero-c': choice('So does the choice of zero change how much GPE the rider loses from crest to valley?', `the change is ${N(-MGH)} J whichever level is zero`,
    [['the change depends on where zero is', 'old-zero'], ['it’s 0 J if the zero is at the valley', 'level-not-change'], [`it’s ${N(gpe(M, -DECK))} J with the zero at the deck`, 'level-not-change']],
    { ideas: ['potential-energy'], level: 'beginner', hints: Hn('Compare your last two answers.', `With the zero at the valley: 0 − ${N(MGH)}.`, `With the zero at the deck: ${N(gpe(M, -DECK))} − (${N(gpe(M, H - DECK))}).`), solution: 'Only changes in GPE matter, and they don’t depend on the zero.' }),
  'en-spring': qty(springE(K, 0.02), 'J', { ideas: ['elastic-energy'], prompt: `Landing off a roller, the bike’s fictional coil spring (${K_MM} N/mm = ${N(K)} N/m) compresses 20 mm. Energy stored?`,
    traps: [tr(springE(K_MM, 20), 'mm-not-m', 'Use metres: 20 mm = 0.020 m, with k in N/m.'), tr(K * 0.02 ** 2, 'no-half'), tr(0.5 * K * 0.02, 'no-square')],
    hints: Hn('½kx².', 'x in metres: 0.020.', `½ × ${N(K)} × 0.020².`), solution: `${Q(springE(K, 0.02), 'J')}.` }),
  'en-spring-x': num(springE(K, 0.04) / springE(K, 0.02), { ideas: ['elastic-energy'], prompt: 'If it compressed 40 mm instead, how many times the energy?',
    traps: [tr(2, 'linear-spring')], hints: Hn('x is squared.', '2² = 4.', `${N(springE(K, 0.04))} J ÷ ${N(springE(K, 0.02))} J.`), solution: `${N(springE(K, 0.04) / springE(K, 0.02))} times.` }),
  'en-spring-k': qty(2800 / 0.04, 'N/m', { ideas: ['elastic-energy'], level: 'advanced', prompt: 'Another (fictional) spring pushes back with 2800 N when compressed 40 mm. Its stiffness k, in N/m?',
    traps: [tr(2800 / 40, 'mm-not-m', 'That’s N/mm. In N/m, divide by 0.040 m.'), tr(2800 * 0.04, 'multiplied')], hints: Hn('F = kx.', 'k = F ÷ x.', '2800 ÷ 0.040.'), solution: `${Q(2800 / 0.04, 'N/m')} (${N(2800 / 40)} N/mm).` }),
  'kc-en-1': qty(ke(70, 5), 'J', { ideas: ['kinetic-energy'], level: 'beginner', prompt: '70 kg at 5.0 m/s. KE?',
    traps: [tr(350, 'momentum-for-energy'), tr(1750, 'no-half')], hints: Hn('½mv².', '25.', '½ × 70 × 25.'), solution: `${Q(ke(70, 5), 'J')}.` }),
  'kc-en-2': qty(gpe(M, 0.3), 'J', { ideas: ['potential-energy'], level: 'beginner', prompt: `${M} kg, 0.3 m above the zero. GPE?`,
    traps: [tr(M * 0.3, 'forgot-g')], hints: Hn('mgh.', `${M} × ${N(G)} × 0.3.`, 'J.'), solution: `${Q(gpe(M, 0.3), 'J')}.` }),
  'kc-en-3': qty(springE(50000, 0.03), 'J', { ideas: ['elastic-energy'], level: 'beginner', prompt: `k = ${N(50000)} N/m, compressed 30 mm. Energy?`,
    traps: [tr(50000 * 0.03 ** 2, 'no-half'), tr(0.5 * 50000 * 0.03, 'no-square')], hints: Hn('½kx².', '0.030 m.', `½ × ${N(50000)} × 0.0009.`), solution: `${Q(springE(50000, 0.03), 'J')}.` })
};
export const EN_IDS = ['p-ke', 'p-spring'];
export function energyPractice(n) {
  const [m, v] = pick(P_KE, n, 7), [k, x] = pick(P_SPRING, n, 11), E = ke(m, v), S = springE(k, x), mm = Math.round(x * 1000);
  return arrange({
    brief: `A new rider: ${N(m)} kg (with the bike) at ${N(v)} m/s. And a new spring: k = ${N(k)} N/m, compressed ${mm} mm.`,
    sheet: { rider: [m, v], spring: [k, x] },
    'p-ke': qty(E, 'J', { ideas: ['kinetic-energy'], prompt: `${An(m)} ${N(m)} kg rider and bike at ${N(v)} m/s. Kinetic energy?`,
      traps: [tr(m * v, 'momentum-for-energy'), tr(m * v * v, 'no-half')], hints: Hn('KE = ½mv².', `${N(v)}² = ${N(v * v)}.`, `½ × ${N(m)} × ${N(v * v)}.`), solution: `½ × ${N(m)} × ${N(v)}² = ${Q(E, 'J')}.` }),
    'p-spring': qty(S, 'J', { ideas: ['elastic-energy'], prompt: `A (fictional) spring with k = ${N(k)} N/m is compressed ${mm} mm. Energy stored?`,
      traps: [tr(0.5 * k * x, 'no-square'), tr(k * x * x, 'no-half'), tr(0.5 * (k / 1000) * mm * mm, 'mm-not-m')], hints: Hn('½kx².', `x in metres: ${N(x)} m.`, `½ × ${N(k)} × ${N(x)}².`), solution: `½ × ${N(k)} × ${N(x)}² = ${Q(S, 'J')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 3: The Ledger
const KE_CREST = KE0 - MGH, AFTER_PUMP = KE0 + PUMP - LOSS;
const L3 = {
  'co-total': qty(KE0, 'J', { ideas: ['bar-charts'], level: 'beginner', prompt: 'In the first valley (h = 0) at 6.0 m/s: the rider’s total mechanical energy, KE + GPE?',
    traps: [tr(M * V0, 'momentum-for-energy'), tr(KE0 + MGH, 'added-gpe', 'In the valley GPE is 0.')], hints: Hn('KE = ½mv².', 'GPE = 0 here.', 'Add.'), solution: `${N(KE0)} + 0 = ${Q(KE0, 'J')}.` }),
  'co-crest-ke': qty(KE_CREST, 'J', { ideas: ['bar-charts'], prompt: `With no losses, the bar chart at the next crest (${N(H)} m up): KE?`,
    traps: [tr(KE0 + MGH, 'added-gpe', 'GPE comes out of the KE.'), tr(MGH, 'gpe-for-ke')], hints: Hn(`The total stays ${N(KE0)} J.`, `GPE at the crest: ${N(MGH)} J.`, 'KE = total − GPE.'), solution: `${N(KE0)} − ${N(MGH)} = ${Q(KE_CREST, 'J')}.` }),
  'co-crest-v': qty(vOf(M, KE_CREST), 'm/s', { ideas: ['conservation'], prompt: 'So the rider’s speed at that crest (no losses)?',
    traps: [tr(V0 - Math.sqrt(2 * G * H), 'subtracted-speeds', 'Energies add and subtract; speeds don’t.'), tr(Math.sqrt(2 * G * H), 'fall-speed-only')],
    hints: Hn(`KE = ${N(KE_CREST)} J.`, 'v = √(2 KE ÷ m).', `√(2 × ${N(KE_CREST)} ÷ ${M}).`), solution: `≈ ${Q(vOf(M, KE_CREST), 'm/s')}.` }),
  'co-drop-v': qty(Math.sqrt(4 ** 2 + 2 * G * UCI_TALL), 'm/s', { ideas: ['conservation'], prompt: `On a ${N(UCI_TALL)} m roller, a rider crosses the crest at 4.0 m/s and rolls down to the valley (no losses). Speed at the bottom?`,
    traps: [tr(4 + Math.sqrt(2 * G * UCI_TALL), 'added-speeds', 'Add v², not v.'), tr(Math.sqrt(2 * G * UCI_TALL), 'fall-speed-only', 'The rider already had 4.0 m/s.')],
    hints: Hn('v² = v₀² + 2gh.', `16 + 2 × ${N(G)} × ${N(UCI_TALL)}.`, `√${N(16 + 2 * G * UCI_TALL)}.`), solution: `≈ ${Q(Math.sqrt(16 + 2 * G * UCI_TALL), 'm/s')}.` }),
  'co-loss': qty(LOSS, 'J', { ideas: ['energy-losses'], level: 'beginner', prompt: `Rolling resistance (${N(FRR)} N) over one roller, ${L} m. Energy turned into heat?`,
    traps: [tr(FRR, 'force-not-work', `That’s the force. × ${L} m.`), tr(LOSS_HALF, 'half-roller', `A roller is ${L} m, valley to valley.`)], hints: Hn('Work = force × distance.', `${N(FRR)} × ${L}.`, 'J.'), solution: `${Q(LOSS, 'J')}.` }),
  'co-crest-loss': qty(vOf(M, KE_CREST - LOSS_HALF), 'm/s', { ideas: ['energy-losses'], prompt: `Now with losses: from the first valley at 6.0 m/s to the first crest, ${N(L / 2)} m along. Speed at the crest?`,
    traps: [tr(vOf(M, KE_CREST), 'ignored-loss', `Take off the ${N(LOSS_HALF)} J.`), tr(vOf(M, KE_CREST - LOSS), 'whole-roller', `Only ${N(L / 2)} m to the crest.`)],
    hints: Hn(`Loss over ${N(L / 2)} m: ${N(LOSS_HALF)} J.`, `KE = ${N(KE0)} − ${N(MGH)} − ${N(LOSS_HALF)}.`, `√(2 KE ÷ ${M}).`), solution: `≈ ${Q(vOf(M, KE_CREST - LOSS_HALF), 'm/s')}.` }),
  'co-after': qty(vOf(M, KE0 - LOSS), 'm/s', { ideas: ['energy-losses'], prompt: 'Coasting on, the rider reaches the next valley. Speed there?',
    traps: [tr(V0, 'ignored-loss'), tr(V0 - LOSS / M, 'linear-in-v')], hints: Hn('Gravity’s work cancels over the roller.', `KE = ${N(KE0)} − ${N(LOSS)}.`, `√(2 KE ÷ ${M}).`), solution: `≈ ${Q(vOf(M, KE0 - LOSS), 'm/s')}.` }),
  'co-where': choice(`Where did that ${Math.round(LOSS)} J go?`, 'into heat and sound, through rolling resistance',
    [['it’s destroyed', 'energy-destroyed', 'Energy changes form; it’s never destroyed.'], ['into gravitational energy at the next crest', 'gpe-for-ke'], ['into the rider’s momentum', 'momentum-for-energy']],
    { ideas: ['energy-losses'], level: 'beginner', hints: Hn('Energy isn’t destroyed.', 'What does rubbing and squashing do?', 'Think warm tyres.'), solution: 'It leaves the mechanical bars as heat and sound.' }),
  'co-count': num(COAST.rows.length, { ideas: ['energy-losses'], level: 'advanced', prompt: `Coasting from 6.0 m/s, each roller costs ${N(LOSS)} J, and each crest needs ${N(MGH)} J + ${N(LOSS_HALF)} J more than the valley. How many crests does the rider clear before stalling?`,
    traps: [tr(Math.floor(KE0 / LOSS), 'ignored-height', 'The rider must still climb each crest.'), tr(Math.floor(KE0 / MGH), 'height-each-time', `Gravity gives the ${N(MGH)} J back on the way down.`)],
    hints: Hn(`KE in valley n: ${N(KE0)} − ${N(LOSS)}(n − 1).`, `It must beat ${N(MGH + LOSS_HALF)} J.`, 'Try n = 8 and 9.'),
    solution: `Valley 8: ${N(KE0 - 7 * LOSS)} J > ${N(MGH + LOSS_HALF)}; valley 9: ${N(KE0 - 8 * LOSS)} J < ${N(MGH + LOSS_HALF)}. ${COAST.rows.length} crests.` }),
  'co-bars': qty(AFTER_PUMP, 'J', { ideas: ['bar-charts'], prompt: `The bar chart for one pumped roller: before KE ${N(KE0)} J, GPE 0; work in (legs) ${N(PUMP)} J; work out (rolling resistance) ${N(LOSS)} J; after GPE 0. After KE?`,
    traps: [tr(KE0 - LOSS, 'pump-ignored'), tr(KE0 + PUMP + LOSS, 'loss-added')], hints: Hn('Before + in − out.', `${N(KE0)} + ${N(PUMP)} − ${N(LOSS)}.`, 'J.'), solution: `${Q(AFTER_PUMP, 'J')}.` }),
  'pu-net': qty(PUMP, 'J', { ideas: ['pumping'], prompt: `Through each valley the rider pushes the bike away with ${PUSH.valley} N over a ${N(PUSH.stroke)} m stroke; over each crest they let it come back up while holding ${PUSH.crest} N (fictional classroom numbers). Net work by the legs per roller?`,
    traps: [tr((PUSH.valley + PUSH.crest) * PUSH.stroke, 'added-strokes', 'Drawing the bike back in is negative work.'), tr(PUSH.valley * PUSH.stroke, 'valley-only')],
    hints: Hn(`Valley: +${PUSH.valley} × ${N(PUSH.stroke)}.`, `Crest: −${PUSH.crest} × ${N(PUSH.stroke)}.`, 'Add.'), solution: `${N(PUSH.valley * PUSH.stroke)} − ${N(PUSH.crest * PUSH.stroke)} = ${Q(PUMP, 'J')}.` }),
  'pu-when': choice('In this model, when should the legs push hardest to add energy?', 'push hardest through the valleys, where the ground pushes back hardest; ease off over the crests',
    [['push hardest over the crests, where the ground pushes least', 'valley-only', 'Then the legs would do net negative work.'], ['push the same everywhere: it’s the total push that counts', 'added-strokes', 'Equal pushes cancel: out and in.'], ['push only on the faces, to climb them', 'energy-from-nowhere']],
    { ideas: ['pumping'], level: 'beginner', hints: Hn('Extending = positive work.', 'Drawing in = negative work.', 'Big push out, small push in.'), solution: '(F_valley − F_crest) × stroke is positive only if the valley push is bigger.' }),
  'pu-enough': choice(`Is ${N(PUMP)} J per roller enough to keep the rider’s speed?`, `yes: ${N(PUMP)} J in and ${N(Math.round(LOSS))} J out, so the rider gains about ${N(Math.round(PUMP - LOSS))} J each roller`,
    [['no: the rider still slows down', 'pump-ignored'], ['exactly: the speed stays the same', 'loss-added'], ['it can’t be told without the speed', 'energy-from-nowhere']],
    { ideas: ['pumping'], hints: Hn('Compare in and out.', `${N(PUMP)} vs ${N(LOSS)}.`, 'Which is bigger?'), solution: `+${N(PUMP - LOSS)} J per roller.` }),
  'pu-v': qty(vOf(M, AFTER_PUMP), 'm/s', { ideas: ['pumping'], level: 'advanced', prompt: `Pumping ${N(PUMP)} J per roller from 6.0 m/s: the speed in the next valley?`,
    traps: [tr(vOf(M, KE0 - LOSS), 'pump-ignored'), tr(vOf(M, KE0 + PUMP), 'ignored-loss')], hints: Hn(`${N(KE0)} + ${N(PUMP)} − ${N(LOSS)}.`, `${N(AFTER_PUMP)} J.`, `√(2 KE ÷ ${M}).`), solution: `≈ ${Q(vOf(M, AFTER_PUMP), 'm/s')}.` }),
  'kc-co-1': qty(500 - gpe(M, 0.4), 'J', { ideas: ['conservation'], level: 'beginner', prompt: `500 J of KE in a valley; the next crest is 0.4 m up (${M} kg, no losses). KE at the crest?`,
    traps: [tr(500 + gpe(M, 0.4), 'added-gpe'), tr(gpe(M, 0.4), 'gpe-for-ke')], hints: Hn(`GPE gained: ${M} × ${N(G)} × 0.4.`, `${N(gpe(M, 0.4))} J.`, `500 − ${N(gpe(M, 0.4))}.`), solution: `${Q(500 - gpe(M, 0.4), 'J')}.` }),
  'kc-co-2': qty(FRR * 20, 'J', { ideas: ['energy-losses'], level: 'beginner', prompt: `Rolling resistance ${N(FRR)} N over 20 m. Energy turned into heat?`,
    traps: [tr(FRR, 'force-not-work'), tr(CRR * M * 20, 'forgot-g')], hints: Hn('F × d.', `${N(FRR)} × 20.`, 'J.'), solution: `${Q(FRR * 20, 'J')}.` }),
  'kc-co-3': choice('On a flat pump track with no pedaling, where does the energy that beats rolling resistance come from?', 'the rider’s legs, doing work on the bike',
    [['gravity, from a hidden drop', 'energy-from-nowhere', 'The rules forbid a drop (F3), and rollers give back what they take.'], ['the rollers, which store energy', 'energy-from-nowhere'], ['nowhere: energy is created by the motion', 'energy-from-nowhere']],
    { ideas: ['pumping'], level: 'beginner', hints: Hn('What’s in the “in” column?', 'Not gravity: the rollers give back what they take.', 'Who is pushing?'), solution: 'The legs’ work (F2: “not by pedalling and not by gravity”).' })
};
export const CO_IDS = ['p-co-v'];
export function ledgerPractice(n) {
  const [v0, h] = pick(P_CO_V, n, 7), v = Math.sqrt(v0 * v0 + 2 * G * h);
  return arrange({
    brief: `A new drop: a rider crosses a crest at ${N(v0)} m/s and rolls ${N(h)} m down to the valley, with no losses.`,
    sheet: { drop: [v0, h] },
    'p-co-v': qty(v, 'm/s', { ideas: ['conservation'], prompt: `A rider crosses a crest at ${N(v0)} m/s and rolls ${N(h)} m down to the valley (no losses). Speed at the bottom?`,
      traps: [tr(v0 + Math.sqrt(2 * G * h), 'added-speeds'), tr(Math.sqrt(2 * G * h), 'fall-speed-only'), tr(v0 * v0 + 2 * G * h, 'no-sqrt')],
      hints: Hn('v² = v₀² + 2gh.', `${N(v0 * v0)} + 2 × ${N(G)} × ${N(h)}.`, 'Take the square root.'), solution: `√(${N(v0 * v0)} + ${N(2 * G * h)}) ≈ ${Q(v, 'm/s')}.` })
  }, 'v' + n);
}

// ================================================================ Lesson 4: The Climb
const RA = RIDERS.A, RB = RIDERS.B, rateA = climbRate(RA.P, RA.rider + RA.bike), rateB = climbRate(RB.P, RB.rider + RB.bike);
const RACE_KJ = XCO.P * XCO.minutes * 60 / 1000;
const L4 = {
  'pw-roller': qty(PUMP / ROLL_T, 'W', { ideas: ['power'], level: 'beginner', prompt: `The legs put in ${N(PUMP)} J per roller, and a roller takes ${N(ROLL_T)} s. Average pumping power?`,
    traps: [tr(PUMP * ROLL_T, 'multiplied', 'Divide the work by the time.'), tr(ROLL_T / PUMP, 'inverted-rate')], hints: Hn('P = W ÷ t.', `${N(PUMP)} ÷ ${N(ROLL_T)}.`, 'W.'), solution: `${Q(PUMP / ROLL_T, 'W')}.` }),
  'pw-fv': qty(FRR * V0, 'W', { ideas: ['power'], prompt: `Rolling resistance is ${N(FRR)} N. Power needed just to hold 6.0 m/s against it?`,
    traps: [tr(FRR / V0, 'divided'), tr(WEIGHT * V0, 'weight-not-friction')], hints: Hn('P = F × v.', `${N(FRR)} × 6.0.`, 'W.'), solution: `${Q(FRR * V0, 'W')}.` }),
  'pw-race': qty(RACE_KJ, 'kJ', { ideas: ['power'], prompt: `National-level XCO riders averaged ${XCO.P} W for ${XCO.minutes} minutes (F9). Work done in the race, in kJ?`,
    traps: [tr(XCO.P * XCO.minutes / 1000, 'minutes-not-seconds', 'Convert minutes to seconds.'), tr(XCO.P * XCO.minutes * 60, 'j-not-kj', 'That’s joules; the question asks for kJ.')],
    hints: Hn('W = P × t.', `t in seconds: ${XCO.minutes} × 60.`, '÷ 1000 for kJ.'), solution: `${XCO.P} × ${N(XCO.minutes * 60)} = ${N(XCO.P * XCO.minutes * 60)} J ≈ ${Q(RACE_KJ, 'kJ')}.` }),
  'cl-work': qty(CLIMB_W, 'J', { ideas: ['climbing-power'], level: 'beginner', prompt: `The climb trail back to the trailhead rises ${CLIMB.h} m. Work against gravity for the rider and bike (${M} kg)?`,
    traps: [tr(M * CLIMB.h, 'forgot-g'), tr(climbWork(MASS.rider, CLIMB.h), 'forgot-bike', `The bike climbs too: ${M} kg.`)], hints: Hn('W = mgh.', `${M} × ${N(G)} × ${CLIMB.h}.`, 'J.'), solution: `${Q(CLIMB_W, 'J')}.` }),
  'cl-power': qty(CLIMB_P, 'W', { ideas: ['climbing-power'], prompt: `The test rider takes ${CLIMB.t} s. Average climbing power?`,
    traps: [tr(CLIMB_W * CLIMB.t, 'multiplied'), tr(M * CLIMB.h / CLIMB.t, 'forgot-g')], hints: Hn('P = W ÷ t.', `${N(CLIMB_W)} ÷ ${CLIMB.t}.`, 'W.'), solution: `${N(CLIMB_W)} ÷ ${CLIMB.t} = ${Q(CLIMB_P, 'W')}.` }),
  'cl-rate': qty(M * G * 0.25, 'W', { ideas: ['climbing-power'], prompt: 'Another day they climb at a steady 0.25 m/s upward. Power needed?',
    traps: [tr(M * 0.25, 'forgot-g'), tr(MASS.rider * G * 0.25, 'forgot-bike')], hints: Hn('P = m g v_up.', `${M} × ${N(G)} × 0.25.`, 'W.'), solution: `${Q(M * G * 0.25, 'W')}.` }),
  'cl-time': qty(climbTime(M, CLIMB.h, 200), 's', { ideas: ['climbing-power'], level: 'advanced', prompt: `At 200 W, how long does the ${CLIMB.h} m climb take (${M} kg, no losses)?`,
    traps: [tr(200 / CLIMB_W, 'inverted-rate'), tr(M * CLIMB.h / 200, 'forgot-g')], hints: Hn('t = W ÷ P.', `W = ${N(CLIMB_W)} J.`, `${N(CLIMB_W)} ÷ 200.`), solution: `${Q(climbTime(M, CLIMB.h, 200), 's')}.` }),
  'pw-wkg': qty(CLIMB_P / MASS.rider, 'W/kg', { ideas: ['power-to-weight'], level: 'beginner', prompt: `The test rider climbed at ${N(CLIMB_P)} W, and their body mass is ${MASS.rider} kg. Power-to-weight?`,
    traps: [tr(CLIMB_P / M, 'total-mass', 'By convention, W/kg uses the rider’s body mass.'), tr(MASS.rider / CLIMB_P, 'inverted-rate')], hints: Hn('P ÷ rider mass.', `${N(CLIMB_P)} ÷ ${MASS.rider}.`, 'W/kg.'), solution: `≈ ${Q(CLIMB_P / MASS.rider, 'W/kg')}.` }),
  'pw-naess': qty(XCO.wkg * XCO.mass, 'W', { ideas: ['power-to-weight'], prompt: `In F9’s race the riders averaged ${XCO.wkg} W/kg, with a mean body mass of ${XCO.mass} kg. What average power is that?`,
    traps: [tr(XCO.wkg / XCO.mass, 'divided'), tr(XCO.mass / XCO.wkg, 'inverted-rate')], hints: Hn('P = (W/kg) × kg.', `${XCO.wkg} × ${XCO.mass}.`, 'W.'), solution: `≈ ${Q(XCO.wkg * XCO.mass, 'W')}, close to the reported ${XCO.P} W (group averages).` }),
  'pw-a-wkg': qty(RA.P / RA.rider, 'W/kg', { ideas: ['power-to-weight'], prompt: `Rider A: ${RA.rider} kg, ${RA.P} W. Power-to-weight?`,
    traps: [tr(RA.P / (RA.rider + RA.bike), 'total-mass')], hints: Hn('P ÷ m.', `${RA.P} ÷ ${RA.rider}.`, 'W/kg.'), solution: `≈ ${Q(RA.P / RA.rider, 'W/kg')}.` }),
  'pw-b-wkg': qty(RB.P / RB.rider, 'W/kg', { ideas: ['power-to-weight'], prompt: `Rider B: ${RB.rider} kg, ${RB.P} W. Power-to-weight?`,
    traps: [tr(RB.P / (RB.rider + RB.bike), 'total-mass')], hints: Hn('P ÷ m.', `${RB.P} ÷ ${RB.rider}.`, 'W/kg.'), solution: `≈ ${Q(RB.P / RB.rider, 'W/kg')}.` }),
  'pw-compare': choice(`Each rides a ${RA.bike} kg bike up the same climb at full power. Who climbs faster?`, 'Rider A: more watts per kilogram',
    [['Rider B: more watts', 'watts-not-wkg', 'More watts, but more mass to lift.'], ['they climb at the same speed', 'watts-not-wkg'], ['it can’t be told without the climb’s length', 'watts-not-wkg']],
    { ideas: ['power-to-weight'], hints: Hn('Climbing rate = P ÷ (m_total g).', `A: ${RA.P} ÷ (${RA.rider + RA.bike} × ${N(G)}).`, `B: ${RB.P} ÷ (${RB.rider + RB.bike} × ${N(G)}).`), solution: `A climbs at ${N(rateA)} m/s up, B at ${N(rateB)} m/s.` }),
  'ef-calc': pct(140 / 700 * 100, { ideas: ['efficiency'], level: 'beginner', prompt: 'Riding at 21 km/h a body uses about 700 W (F12). If it delivers 140 W to the pedals, its efficiency?',
    traps: [tr(700 / 140, 'inverted-rate'), tr(140 / 700, 'decimal-not-percent', '× 100 for a percent.')], hints: Hn('Out ÷ in × 100.', '140 ÷ 700.', '× 100.'), solution: `${N(140 / 700 * 100)}%, the textbook’s value for cycling (F11).` }),
  'ef-heat': qty(700 - 140, 'W', { ideas: ['efficiency'], prompt: 'Where does the rest go? Power turned into heat in the body?',
    traps: [tr(140, 'output-not-heat'), tr(700, 'input-not-heat')], hints: Hn('In − useful out.', '700 − 140.', 'W.'), solution: `${Q(560, 'W')}, as body heat.` }),
  'ef-food': qty(foodEnergy(CLIMB_W) / 1000, 'kJ', { ideas: ['efficiency'], prompt: `The ${CLIMB.h} m climb took ${N(CLIMB_W)} J of work. At ${N(EFF * 100)}% efficiency, how much food energy did the body use, in kJ?`,
    traps: [tr(CLIMB_W * EFF / 1000, 'multiplied-eff', 'Divide by the efficiency: the body uses more than it delivers.'), tr(CLIMB_W / 1000, 'ignored-eff')], hints: Hn('In = out ÷ efficiency.', `${N(CLIMB_W)} ÷ ${N(EFF)}.`, '÷ 1000.'), solution: `${N(CLIMB_W)} ÷ ${N(EFF)} = ${N(foodEnergy(CLIMB_W))} J = ${Q(foodEnergy(CLIMB_W) / 1000, 'kJ')}.` }),
  'kc-pw-1': qty(3000 / 20, 'W', { ideas: ['power'], level: 'beginner', prompt: '3000 J in 20 s. Power?', traps: [tr(60000, 'multiplied')], hints: Hn('W ÷ t.', '3000 ÷ 20.', 'W.'), solution: `${Q(150, 'W')}.` }),
  'kc-pw-2': qty(70 * G * 0.3, 'W', { ideas: ['climbing-power'], level: 'beginner', prompt: '70 kg climbing at 0.30 m/s up. Power?', traps: [tr(21, 'forgot-g')], hints: Hn('m g v_up.', `70 × ${N(G)} × 0.30.`, 'W.'), solution: `${Q(70 * G * 0.3, 'W')}.` }),
  'kc-pw-3': pct(90 / 450 * 100, { ideas: ['efficiency'], level: 'beginner', prompt: '90 J out for 450 J in. Efficiency?', traps: [tr(5, 'inverted-rate'), tr(0.2, 'decimal-not-percent')], hints: Hn('Out ÷ in.', '0.2.', '× 100.'), solution: '20%.' })
};
export const CL_IDS = ['p-cl'];
export function climbPractice(n) {
  const [m, h, t] = pick(P_CL, n, 11), P = m * G * h / t;
  return arrange({
    brief: `A new climb: ${N(m)} kg of rider and bike, ${N(h)} m up, in ${N(t)} s.`,
    sheet: { climb: [m, h, t] },
    'p-cl': qty(P, 'W', { ideas: ['climbing-power'], prompt: `${An(m)} ${N(m)} kg rider and bike climb ${N(h)} m in ${N(t)} s. Average climbing power?`,
      traps: [tr(m * h / t, 'forgot-g'), tr(m * G * h * t, 'multiplied')], hints: Hn('W = mgh, then P = W ÷ t.', `${N(m)} × ${N(G)} × ${N(h)} = ${N(m * G * h)} J.`, `÷ ${N(t)}.`), solution: `${N(m * G * h)} ÷ ${N(t)} = ${Q(P, 'W')}.` })
  }, 'v' + n);
}

// ================================================================ written answers (A7), saved for the Energy Ledger
export const WRITTEN = {
  'wk-write': { skills: ['work-energy'], label: 'Why gravity doesn’t speed them up (Lesson 1)', prompt: `${CREW.first} asks: “Gravity pushes on the rider the whole time. Why doesn’t it speed them up over a whole roller, and why does rolling resistance always slow them down?” Explain with the sign of work. Then reflect: where else on a ride does a force do zero work? (Saved for your tutor and printed on the ${CREW.report}.)`,
    sample: `Up a roller’s face the rider rises, against gravity, so gravity does −mgh = −${N(MGH)} J. Down the back it’s along the drop: +${N(MGH)} J. Over the whole roller they cancel, so gravity adds nothing. Rolling resistance always points backward, at 180° to the motion, so its work is always negative: −${N(LOSS)} J a roller. W_net = ΔKE, so with only those two the rider slows. The ground’s push on a level path does zero work, because it’s at 90° to the motion.` },
  'en-write': { skills: ['potential-energy'], label: 'What the start deck gives (Lesson 2)', prompt: `${CREW.first} asks: “A visitor says the start deck gives riders ‘free energy’. The rules say speed can’t come from a drop (F3). Using GPE and a zero level, explain what the deck height does and doesn’t give a rider on Line 2.” Then reflect: where on a trail have you felt height turn into speed? (Saved for your tutor and printed on the ${CREW.report}.)`,
    sample: `With the zero at the valleys, the deck is ${N(DECK)} m up, so a rider starting there has ${N(gpe(M, DECK))} J of GPE. Rolling off, that turns into KE once. After that, every roller takes ${N(MGH)} J on the way up and gives it back on the way down, so the rollers themselves add nothing. Moving the zero changes every GPE number but never a change in GPE, so the only thing that matters is how far the rider drops. A one-off drop can’t keep a rider going round a lap; only work from outside can.` },
  'pu-write': { skills: ['pumping'], label: 'Where the energy comes from (Lesson 3)', prompt: `${CREW.first} asks: “A visitor says, ‘You can’t go faster without pedaling or a hill. Energy has to come from somewhere.’ They’re right about that. So where does it come from on Line 2?” Explain with the ledger. Then reflect: what makes this model simpler than the research models (F5, F6)? (Saved for your tutor and printed on the ${CREW.report}.)`,
    sample: `It comes from the rider’s legs. In the ledger, the “in” column is the legs’ work on the bike: a big push (${PUSH.valley} N) while extending through the valley and a smaller one (${PUSH.crest} N) while drawing the bike back up over the crest, so the legs do ${N(PUMP)} J more positive work than negative each roller. That beats the ${N(LOSS)} J rolling resistance takes, so the rider speeds up. The energy really comes from food, through the body. The model only counts the work; real riders move their whole body, time it carefully and ride berms, which the research models include.` },
  'pw-write': { skills: ['power-to-weight'], label: 'When light riders climb well (Lesson 4)', prompt: `${CREW.first} asks: “Light riders are said to climb well. Using watts, kilograms and the climbing rate, explain when that’s true and when a heavier rider would win.” Then reflect: why might racers care about W/kg on a climb but watts on the flat? (Saved for your tutor and printed on the ${CREW.report}.)`,
    sample: `Climbing, the power goes into lifting the rider and bike: the climbing rate is P ÷ (m_total g). A lighter rider climbs faster when their watts per kilogram are higher: Rider A’s ${RA.P} W lifts ${RA.rider + RA.bike} kg at ${N(rateA)} m/s, Rider B’s ${RB.P} W lifts ${RB.rider + RB.bike} kg at ${N(rateB)} m/s. A heavier rider wins if they make enough extra watts to beat that ratio, and the bike’s mass counts for both. On the flat, almost nothing is lifted, so it’s rolling resistance and drag that the watts fight, and total watts matter more.` }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'work', n: 1, title: 'Work and the Work–Energy Theorem', short: 'Work and the Work–Energy Theorem', minutes: '35', focus: 'Work and the Work–Energy Theorem', badge: 'Work and the Work–Energy Theorem', blurb: 'The work each force does on the test rider over one roller, its sign, and how the net work changes their speed.', graded: Object.keys(L1) },
  { id: 'energy', n: 2, title: 'Forms of Energy', short: 'Forms of Energy', minutes: '35', focus: 'Forms of Energy', badge: 'Forms of Energy', blurb: 'A real world-championship speed, kinetic energy, height energy from a zero you choose, and the energy in the bike’s spring.', graded: Object.keys(L2) },
  { id: 'ledger', n: 3, title: 'Conservation of Energy', short: 'Conservation of Energy', minutes: '35', focus: 'Conservation of Energy', badge: 'Conservation of Energy', blurb: 'Energy bar charts, conservation, rolling resistance’s losses, and how pumping adds energy with no pedals and no drop: Line 2 roller by roller.', graded: Object.keys(L3) },
  { id: 'climb', n: 4, title: 'Power and Efficiency', short: 'Power and Efficiency', minutes: '35', focus: 'Power and Efficiency', badge: 'Power and Efficiency', blurb: 'Watts as work per second, the climb back to the trailhead, watts per kilogram against real racers, and what the climb costs the body in food energy.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  work: { ids: WK_IDS, questions: workPractice, count: P_WK.length, button: 'New force', note: 'A new force, distance and angle.' },
  energy: { ids: EN_IDS, questions: energyPractice, count: Math.max(P_KE.length, P_SPRING.length), button: 'New rider and spring', note: 'A new rider and speed, and a new spring.' },
  ledger: { ids: CO_IDS, questions: ledgerPractice, count: P_CO_V.length, button: 'New drop', note: 'A new crest speed and a new drop.' },
  climb: { ids: CL_IDS, questions: climbPractice, count: P_CL.length, button: 'New climb', note: 'A new rider, climb and time.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): sixteen items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-wk-work', 'f-wk-sign', 'f-wk-we', 'f-en-ke', 'f-en-gpe', 'f-en-spring', 'f-co-bars', 'f-co-cons', 'f-co-loss', 'f-co-pump', 'f-pw-p', 'f-pw-fv', 'f-cl-power', 'f-pw-wkg', 'f-pw-eff', 'f-pw-food'];
export const PASS_MARK = 13;   // of 16, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-wk-work': ['work'], 'f-wk-sign': ['sign-of-work'], 'f-wk-we': ['work-energy'],
  'f-en-ke': ['kinetic-energy'], 'f-en-gpe': ['potential-energy'], 'f-en-spring': ['elastic-energy'],
  'f-co-bars': ['bar-charts'], 'f-co-cons': ['conservation'], 'f-co-loss': ['energy-losses'], 'f-co-pump': ['pumping'],
  'f-pw-p': ['power'], 'f-pw-fv': ['power'], 'f-cl-power': ['climbing-power'], 'f-pw-wkg': ['power-to-weight'], 'f-pw-eff': ['efficiency'], 'f-pw-food': ['efficiency']
};
export const FINAL_LESSON = Object.fromEntries(FINAL_IDS.map(id => [id, { wk: 1, en: 2, co: 3, pw: 4, cl: 4 }[id.split('-')[1]]]));
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's number keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]].
export function finalKeys(X) {
  const [F, d, th] = X['f-wk-work'], [wv, wW] = X['f-wk-we'], [km, kv] = X['f-en-ke'], [gm, gh] = X['f-en-gpe'], [sk, sx] = X['f-en-spring'], [bE, bIn, bOut] = X['f-co-bars'];
  const [cv, ch] = X['f-co-cons'], [lm, ld] = X['f-co-loss'], [pa, pb, ps] = X['f-co-pump'], [pW, pt] = X['f-pw-p'], [fF, fv] = X['f-pw-fv'], [cm, chh, ct] = X['f-cl-power'], [wP, wm] = X['f-pw-wkg'], [eo, ei] = X['f-pw-eff'], [fW, fe] = X['f-pw-food'];
  return {
    'f-wk-work': [work(F, d, th), 'J', [[F * d, 'no-cos'], [F * d * sind(th), 'sin-cos-swap']]],
    'f-wk-we': [vOf(M, ke(M, wv) + wW), 'm/s', [[wv + wW / M, 'linear-in-v'], [2 * (ke(M, wv) + wW) / M, 'no-sqrt']]],
    'f-en-ke': [ke(km, kv), 'J', [[km * kv, 'momentum-for-energy'], [km * kv * kv, 'no-half']]],
    'f-en-gpe': [gpe(gm, gh), 'J', [[gm * gh, 'forgot-g'], [gpe(gm, gh) / 2, 'half-mgh']]],
    'f-en-spring': [springE(sk, sx), 'J', [[sk * sx * sx, 'no-half'], [0.5 * sk * sx, 'no-square']]],
    'f-co-bars': [bE + bIn - bOut, 'J', [[bE - bOut, 'pump-ignored'], [bE + bIn + bOut, 'loss-added']]],
    'f-co-cons': [Math.sqrt(cv * cv + 2 * G * ch), 'm/s', [[cv + Math.sqrt(2 * G * ch), 'added-speeds'], [Math.sqrt(2 * G * ch), 'fall-speed-only']]],
    'f-co-loss': [CRR * lm * G * ld, 'J', [[CRR * lm * G, 'force-not-work'], [CRR * lm * ld, 'forgot-g']]],
    'f-co-pump': [(pa - pb) * ps, 'J', [[(pa + pb) * ps, 'added-strokes'], [pa * ps, 'valley-only']]],
    'f-pw-p': [pW / pt, 'W', [[pW * pt, 'multiplied']]],
    'f-pw-fv': [fF * fv, 'W', [[fF / fv, 'divided']]],
    'f-cl-power': [cm * G * chh / ct, 'W', [[cm * chh / ct, 'forgot-g'], [cm * G * chh * ct, 'multiplied']]],
    'f-pw-wkg': [wP / wm, 'W/kg', [[wm / wP, 'inverted-rate']]],
    'f-pw-eff': [eo / ei * 100, '%', [[ei / eo, 'inverted-rate'], [eo / ei, 'decimal-not-percent']]],
    'f-pw-food': [fW / fe, 'kJ', [[fW * fe, 'multiplied-eff'], [fW, 'ignored-eff']]]
  };
}
const SIGN_WRONG = { positive: 'sign-dropped', negative: 'sign-dropped', zero: 'big-force-does-work' };
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), ideas = id => FINAL_SKILLS[id];
  const F = (id, level, prompt, hints, solution) => { const [v, unit, traps] = K[id], o = { ideas: ideas(id), level, prompt, hints, solution, traps: traps.map(([t, code]) => tr(t, code)) }; return unit === '%' ? pct(v, o) : qty(v, unit, o); };
  const [Fw, d, th] = X['f-wk-work'], [wv, wW] = X['f-wk-we'], [km, kv] = X['f-en-ke'], [gm, gh] = X['f-en-gpe'], [sk, sx] = X['f-en-spring'], [bE, bIn, bOut] = X['f-co-bars'];
  const [cv, ch] = X['f-co-cons'], [lm, ld] = X['f-co-loss'], [pa, pb, ps] = X['f-co-pump'], [pW, pt] = X['f-pw-p'], [fF, fv] = X['f-pw-fv'], [cm, chh, ct] = X['f-cl-power'], [wP, wm] = X['f-pw-wkg'], [eo, ei] = X['f-pw-eff'], [fW, fe] = X['f-pw-food'];
  const S = X['f-wk-sign'], U = id => (K[id][1] === '%' ? N(K[id][0]) + '%' : Q(K[id][0], K[id][1])), wSign = wW > 0 ? '+' : '';
  const signQ = choice(`The work done by ${S.force}, ${S.situation}, is…`, S.right, ['positive', 'negative', 'zero'].filter(w => w !== S.right).map(w => [w, w === 'zero' ? 'sign-dropped' : SIGN_WRONG[S.right], S.right === 'zero' ? 'At 90° the force has no part along the motion.' : w === 'zero' ? 'This force has a part along (or against) the motion.' : 'Check whether the force points along the motion or against it.']),
    { ideas: ideas('f-wk-sign'), level: 'beginner', keepOrder: true, hints: Hn('Which way does the force point?', 'Which way is the rider moving?', 'Along: positive. Against: negative. At 90°: zero.'), solution: `The angle between them is about ${S.deg}°, so cos θ is ${S.right === 'zero' ? '0' : S.right}: the work is ${S.right}.` });
  signQ.options = ['positive', 'negative', 'zero'].map(w => signQ.options.find(o => o.text === w));
  return arrange({
    brief: `Round ${X.id}: new riders and new numbers at ${CREW.park}. Type each answer with its unit, to three significant figures where it isn’t exact. Work and changes in energy carry their sign.`,
    round: X,
    'f-wk-work': F('f-wk-work', 'beginner', `${An(Fw)} ${N(Fw)} N force at ${th}° to the motion, over ${N(d)} m. Work?`, Hn('W = Fd cos θ.', `cos ${th}°.`, `${N(Fw)} × ${N(d)} × cos ${th}°.`), `${N(Fw)} × ${N(d)} × cos ${th}° ≈ ${U('f-wk-work')}.`),
    'f-wk-sign': signQ,
    'f-wk-we': F('f-wk-we', 'intermediate', `${An(M)} ${M} kg rider and bike at ${N(wv)} m/s have ${wSign}${N(wW)} J of net work done on them. New speed?`, Hn(`KE before = ½ × ${M} × ${N(wv)}² = ${N(ke(M, wv))} J.`, `Add ${wSign}${N(wW)} J.`, 'v = √(2 KE ÷ m).'), `√(2 × ${N(ke(M, wv) + wW)} ÷ ${M}) ≈ ${U('f-wk-we')}.`),
    'f-en-ke': F('f-en-ke', 'beginner', `${An(km)} ${N(km)} kg rider and bike at ${N(kv)} m/s. KE?`, Hn('KE = ½mv².', `${N(kv)}² = ${N(kv * kv)}.`, `½ × ${N(km)} × ${N(kv * kv)}.`), `½ × ${N(km)} × ${N(kv)}² ≈ ${U('f-en-ke')}.`),
    'f-en-gpe': F('f-en-gpe', 'beginner', `${An(gm)} ${N(gm)} kg rider and bike, ${N(gh)} m above the zero. GPE?`, Hn('GPE = mgh.', `${N(gm)} × ${N(G)} × ${N(gh)}.`, 'J.'), `${N(gm)} × ${N(G)} × ${N(gh)} ≈ ${U('f-en-gpe')}.`),
    'f-en-spring': F('f-en-spring', 'intermediate', `A spring with k = ${N(sk)} N/m compressed ${N(sx)} m. Energy?`, Hn('½kx².', `${N(sx)}² = ${N(sx * sx)}.`, `½ × ${N(sk)} × ${N(sx * sx)}.`), `½ × ${N(sk)} × ${N(sx)}² ≈ ${U('f-en-spring')}.`),
    'f-co-bars': F('f-co-bars', 'intermediate', `Bar chart: KE before ${N(bE)} J; work in ${N(bIn)} J; work out ${N(bOut)} J; GPE the same before and after. KE after?`, Hn('Before + in − out = after.', `${N(bE)} + ${N(bIn)} − ${N(bOut)}.`, 'J.'), `${N(bE)} + ${N(bIn)} − ${N(bOut)} = ${U('f-co-bars')}.`),
    'f-co-cons': F('f-co-cons', 'intermediate', `A rider crosses a crest at ${N(cv)} m/s and rolls ${N(ch)} m down, no losses. Speed at the bottom?`, Hn('v² = v₀² + 2gh.', `${N(cv * cv)} + 2 × ${N(G)} × ${N(ch)}.`, 'Square root.'), `√(${N(cv * cv)} + ${N(2 * G * ch)}) ≈ ${U('f-co-cons')}.`),
    'f-co-loss': F('f-co-loss', 'intermediate', `C_rr = ${CRR}, ${N(lm)} kg, over ${N(ld)} m. Energy turned into heat?`, Hn('Force = C_rr × m × g.', `${CRR} × ${N(lm)} × ${N(G)} = ${N(CRR * lm * G)} N.`, `× ${N(ld)} m.`), `${N(CRR * lm * G)} × ${N(ld)} ≈ ${U('f-co-loss')}.`),
    'f-co-pump': F('f-co-pump', 'intermediate', `Valley push ${N(pa)} N, crest push ${N(pb)} N, stroke ${N(ps)} m. Net leg work per roller?`, Hn('Valley: positive work.', 'Crest: negative work.', `(${N(pa)} − ${N(pb)}) × ${N(ps)}.`), `(${N(pa)} − ${N(pb)}) × ${N(ps)} = ${U('f-co-pump')}.`),
    'f-pw-p': F('f-pw-p', 'beginner', `${N(pW)} J in ${N(pt)} s. Power?`, Hn('P = W ÷ t.', `${N(pW)} ÷ ${N(pt)}.`, 'W.'), `${N(pW)} ÷ ${N(pt)} = ${U('f-pw-p')}.`),
    'f-pw-fv': F('f-pw-fv', 'intermediate', `A steady ${N(fF)} N force at ${N(fv)} m/s. Power?`, Hn('P = F × v.', `${N(fF)} × ${N(fv)}.`, 'W.'), `${N(fF)} × ${N(fv)} = ${U('f-pw-fv')}.`),
    'f-cl-power': F('f-cl-power', 'intermediate', `${N(cm)} kg (rider and bike) climbs ${N(chh)} m in ${N(ct)} s. Power?`, Hn('W = mgh.', `${N(cm)} × ${N(G)} × ${N(chh)} = ${N(cm * G * chh)} J.`, `÷ ${N(ct)} s.`), `${N(cm * G * chh)} ÷ ${N(ct)} ≈ ${U('f-cl-power')}.`),
    'f-pw-wkg': F('f-pw-wkg', 'beginner', `${N(wP)} W from ${an(wm)} ${N(wm)} kg rider. Power-to-weight?`, Hn('P ÷ m.', `${N(wP)} ÷ ${N(wm)}.`, 'W/kg.'), `${N(wP)} ÷ ${N(wm)} ≈ ${U('f-pw-wkg')}.`),
    'f-pw-eff': F('f-pw-eff', 'beginner', `${N(eo)} W out for ${N(ei)} W in. Efficiency, in %?`, Hn('Out ÷ in.', `${N(eo)} ÷ ${N(ei)}.`, '× 100.'), `${N(eo)} ÷ ${N(ei)} × 100 = ${U('f-pw-eff')}.`),
    'f-pw-food': F('f-pw-food', 'intermediate', `${N(fW)} kJ of work at ${N(fe * 100)}% efficiency. Energy the body uses, in kJ?`, Hn('In = out ÷ efficiency.', `${N(fW)} ÷ ${N(fe)}.`, 'kJ.'), `${N(fW)} ÷ ${N(fe)} = ${U('f-pw-food')}.`)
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
