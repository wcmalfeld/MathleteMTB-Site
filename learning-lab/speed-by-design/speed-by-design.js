// Speed by Design (Mathlete MTB, Physics, Unit 6: Circular Motion and
// Gravitation). The student is the physics analyst on a trail team at Wren
// Hollow State Park (fictional). Teo Varga (fictional; they/them), the trail
// planner, has drawn a new descending trail, the Corvid Line, from published
// guidance: switchbacks, a wide turn, a switchberm, a berm, grade reversals
// and dips. The question: the handbooks say these features manage riders'
// speed, so what speed does each one actually allow, and why? Five lessons
// (the turn as a circle, grip limit, inslope and berm, over the reversal, the
// same trail on Mars), then the Line Review.
//
//   import { mount } from './speed-by-design.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: speed-by-design:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the five Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js (through the kit's circular.js and
// kinematics.js); answers are typed with their units (lesson-kit/quantity.js).
// Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, FINAL_LESSON, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { STORY, RIDE_NOTE, GUIDE_NOTE, MODEL_NOTE, FICTION_NOTE, PLANET_NOTE, DISCLAIMERS, SPEED_FACT, RADIUS_FACT, INSLOPE_FACT, DIP_FACT, WHEEL_FACT, GRAVITY_FACT, REFS, CAREERS,
  G, MASS, SWITCHBACK, SWITCHBERM, CREST, ABRUPT, V_TURN, V_CREST, WORKED, BODY, centripetalAcc, period, angularVelocity, flatGripLimit, leanAngle, designSpeed, crestNormal, goLightSpeed,
  surfaceGravity, N, N1, Q as qt, an } from './logic/model.js';
import { turnBench, gripBench, bankBench, bermLabCard, profileBench, planetSwitch, notes, voice } from './components/labs.js';
import { openingArt, lineReview } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'speed-by-design';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para(`${ids.length} questions on this lesson. Type each number with its unit. Hints are there if you need them.`), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text with units and symbols heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = t => el('p', { class: 'ls-small sbd-facts' }, voice(t));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const units = ctx => ctx.note('info', 'answers have units', 'Type every number with its unit, like 3.75 m/s², 5.03 s, 1.72 Hz, 1.25 rad/s, 319 N or 20.9°. Any unit of the right kind works: Hz and rev/s are the same, and rpm counts too. Ratios and fractions are plain numbers. Directions are chosen in words. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const ride = () => notes(RIDE_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));

// ================================================================ Lesson 1: The Turn as a Circle
function circlePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L1, T = period(W.v, W.r);
  const out = [
    act(ctx, 'sbd-uc-1', 'Lesson 1 · uniform circular motion', 'Uniform Circular Motion', objectives(ctx, ['Find the period and frequency of a turn or a wheel, and switch between them', 'Use v = ωr to relate speed, angular velocity and radius', 'Calculate a rider’s centripetal acceleration with a = v²/r and say which way it points', 'Explain how doubling the speed or the radius changes what a turn demands']),
      Pa(HOOKS.circle), ride(), facts(RADIUS_FACT), notes(GUIDE_NOTE), units(ctx), wb(ctx, 'turning')),
    act(ctx, 'sbd-uc-2', 'Activity', 'The turn bench',
      predict(ctx, 'double-speed', { prompt: `A rider takes ${SWITCHBACK.name.toLowerCase()} at ${N1(V_TURN)} m/s, then at ${N1(2 * V_TURN)} m/s. How does the acceleration change?`,
        options: opts([['twice', 'Twice as big'], ['four', 'Four times as big', true], ['same', 'The same']]),
        reveal: () => [sim('Turn bench', turnBench(ctx)),
          ctx.note('key', 'speed counts twice', 'Double the speed and the dashed arrow grows four times: a = v²/r has the speed squared. Double the radius and it only halves.'),
          explain('Worked example: a different turn', [`Given: a turn of radius ${N1(W.r)} m at ${N(W.v)} m/s.`,
            `Acceleration: a = ${N(W.v)}² ÷ ${N1(W.r)} = ${N(centripetalAcc(W.v, W.r))} ≈ ${qt(centripetalAcc(W.v, W.r), 'm/s²')}, toward the center.`,
            `Period: one full circle would take 2π × ${N1(W.r)} ÷ ${N(W.v)} ≈ ${qt(T, 's')}; the frequency is 1 ÷ ${N(T)} ≈ ${qt(1 / T, 'Hz')}.`,
            `Angular velocity: ω = ${N(W.v)} ÷ ${N1(W.r)} = ${qt(angularVelocity(W.v, W.r), 'rad/s')}.`],
            'The rider never rides the full circle, but the period says how fast the direction is changing.'),
          Qs(ctx, ['uc-dir', 'uc-acc', 'uc-wide', 'uc-x2v', 'uc-biggest', 'uc-g'])] }), wb(ctx, 'speedRadius')),
    act(ctx, 'sbd-uc-3', 'Activity', 'Laps and wheels', wb(ctx, 'rates'), Qs(ctx, ['uc-period', 'uc-freq', 'uc-omega', 'uc-half']), facts(WHEEL_FACT), Qs(ctx, ['uc-wheel-f', 'uc-wheel-w', 'uc-wheel-r']), write(ctx, 'uc-write')),
    kc(ctx, 'sbd-uc-4', ['kc-uc-1', 'kc-uc-2', 'kc-uc-3', 'kc-uc-4']),
    act(ctx, 'sbd-uc-5', 'Independent practice', 'Turn table', practiceBox()),
    badgeNote(ctx, 'circle')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Grip Limit
function gripPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L2, tn = W.v * W.v / (W.r * G);
  const out = [
    act(ctx, 'sbd-ft-1', 'Lesson 2 · flat turns and friction', 'Flat Turns and Friction', objectives(ctx, ['Name what supplies the inward force on a flat turn and calculate how big it must be', 'Find the fastest speed grip allows on a flat turn, v = √(μgr), and explain why mass cancels', 'Find a rider’s lean angle from tan θ = v²/(rg)']),
      Pa(HOOKS.grip), ride(), facts(SPEED_FACT), notes(GUIDE_NOTE), units(ctx), wb(ctx, 'inward'), Qs(ctx, ['ft-source', 'ft-force', 'ft-fmax', 'ft-ok'])),
    act(ctx, 'sbd-ft-2', 'Activity', 'The grip bench', wb(ctx, 'gripLimit'),
      predict(ctx, 'wide-limit', { prompt: `The wide turn’s radius is about twice ${SWITCHBACK.name.toLowerCase()}’s. Its grip limit is…`,
        options: opts([['twice', 'About twice as fast'], ['root2', 'About 1.4 times as fast', true], ['same', 'The same']]),
        reveal: () => [sim('Grip bench', gripBench(ctx)),
          ctx.note('key', 'the square root', 'The bars meet at a higher speed on a bigger radius, but not twice as high: the limit grows with √r, and √2 ≈ 1.41. Change the mass and both bars change together, so the limit doesn’t.'),
          explain('Worked example: a different turn', [`Given: a flat turn of radius ${N1(W.r)} m with a grip of μ = ${W.mu}.`,
            `The limit: v_max = √(${W.mu} × ${N(G)} × ${N1(W.r)}) = √${N(W.mu * G * W.r)} ≈ ${qt(flatGripLimit(W.mu, W.r), 'm/s')}.`,
            `A lean: at ${N1(W.v)} m/s, tan θ = ${N1(W.v)}² ÷ (${N1(W.r)} × ${N(G)}) = ${N(tn)}, so θ ≈ ${qt(leanAngle(W.v, W.r), '°')} from vertical.`],
            `${N1(W.v)} m/s is under the limit, so friction can supply the turn.`),
          Qs(ctx, ['ft-vmax', 'ft-vmax-wide', 'ft-ratio', 'ft-mass', 'ft-wet', 'ft-design'])] })),
    act(ctx, 'sbd-ft-3', 'Activity', 'Leaning into it', wb(ctx, 'lean'), Qs(ctx, ['ft-lean', 'ft-lean-max']), write(ctx, 'ft-write')),
    kc(ctx, 'sbd-ft-4', ['kc-ft-1', 'kc-ft-2', 'kc-ft-3', 'kc-ft-4']),
    act(ctx, 'sbd-ft-5', 'Independent practice', 'Grip table', practiceBox()),
    badgeNote(ctx, 'grip')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Inslope and Berm
function bermPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L3;
  const out = [
    act(ctx, 'sbd-bk-1', 'Lesson 3 · banked turns and berms', 'Banked Turns and Berms', objectives(ctx, ['Turn a published inslope into a bank angle, and find the bank angle that matches a speed', 'Find a bank’s design speed, v = √(gr tan θ), where no friction is needed', 'Say which way friction must act above and below the design speed, and find how much']),
      Pa(HOOKS.berm), ride(), facts(INSLOPE_FACT), notes(GUIDE_NOTE), units(ctx), wb(ctx, 'inslope'), Qs(ctx, ['bk-angle', 'bk-match', 'bk-why'])),
    act(ctx, 'sbd-bk-2', 'Activity', 'The bank cross-section', wb(ctx, 'design'),
      predict(ctx, 'switchberm-design', { prompt: `The switchberm is insloped ${SWITCHBERM.grade}%. Its design speed, where no friction is needed, is…`,
        options: opts([['low', 'Below 2 m/s', true], ['mid', 'About 4 m/s'], ['high', 'Above 6 m/s']]),
        reveal: () => [sim('Bank cross-section', bankBench(ctx)),
          ctx.note('key', 'a gentle inslope does little', 'A 9% inslope is only a few degrees, so its design speed is slower than anyone rides: friction still does most of the work. A steep berm is different: there, at one speed, the friction arrow disappears.'),
          explain('Worked example: a different berm', [`Given: a berm of radius ${N1(W.r)} m banked at ${W.deg}°.`,
            `Design speed: v_d = √(${N(G)} × ${N1(W.r)} × tan ${W.deg}°) = √${N(G * W.r * Math.tan(W.deg * Math.PI / 180))} ≈ ${qt(designSpeed(W.r, W.deg), 'm/s')}.`,
            `Above it: at ${N1(W.v)} m/s the needed inward force is more than the tilted normal force gives, so friction acts down the slope.`],
            'A bigger, steeper berm has a higher design speed: IMBA Canada’s “the faster a rider enters the corner, the taller, longer, and wider the berm should be” (F10).'),
          Qs(ctx, ['bk-design-sb', 'bk-sb-dir', 'bk-design', 'bk-normal']), bermLabCard(ctx)] })),
    act(ctx, 'sbd-bk-3', 'Activity', 'Off the design speed', wb(ctx, 'offDesign'), notes(MODEL_NOTE), Qs(ctx, ['bk-fast-f', 'bk-fast-mu', 'bk-slow-dir', 'bk-slow-f', 'bk-vmax']), write(ctx, 'bk-write')),
    kc(ctx, 'sbd-bk-4', ['kc-bk-1', 'kc-bk-2', 'kc-bk-3', 'kc-bk-4']),
    act(ctx, 'sbd-bk-5', 'Independent practice', 'Bank table', practiceBox()),
    badgeNote(ctx, 'berm')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Over the Reversal
function crestPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), W = WORKED.L4, n = crestNormal(W.m, W.v, W.r);
  const out = [
    act(ctx, 'sbd-cr-1', 'Lesson 4 · crests and compressions', 'Crests and Compressions', objectives(ctx, ['Find the normal force at the top of a crest, N = m(g − v²/r)', 'Find the normal force at the bottom of a dip, N = m(g + v²/r)', 'Find the speed at which a rider’s wheels go light over a crest, v = √(gr)']),
      Pa(HOOKS.crest), ride(), facts(DIP_FACT), notes(GUIDE_NOTE), units(ctx), wb(ctx, 'crest'), Qs(ctx, ['cr-weight'])),
    act(ctx, 'sbd-cr-2', 'Activity', 'The profile bench',
      predict(ctx, 'tight-crest', { prompt: `At the same ${N1(V_CREST)} m/s, over a ${N1(CREST.r)} m crest and over a ${N1(ABRUPT.r)} m crest. Where is the rider lighter?`,
        options: opts([['tight', `The ${N1(ABRUPT.r)} m crest`, true], ['wide', `The ${N1(CREST.r)} m crest`], ['same', 'The same']]),
        reveal: () => [sim('Profile bench', profileBench(ctx)),
          ctx.note('key', 'tighter is lighter', 'The tighter crest bends the path more, so more of gravity goes into bending it and the ground pushes less. A tight crest goes light at a lower speed.'),
          explain('Worked example: a different rider', [`Given: a ${W.m} kg rider and bike over a crest of radius ${N1(W.r)} m at ${N1(W.v)} m/s.`,
            `Normal force: N = ${W.m} × (${N(G)} − ${N1(W.v)}² ÷ ${N1(W.r)}) = ${W.m} × ${N(G - W.v * W.v / W.r)} ≈ ${N(Math.round(n))} N, against a weight of ${N(W.m * G)} N.`,
            `Going light: v = √(${N(G)} × ${N1(W.r)}) ≈ ${qt(goLightSpeed(W.r), 'm/s')}.`],
            `At ${N1(W.v)} m/s the wheels still press down with about two thirds of the weight.`),
          Qs(ctx, ['cr-crest', 'cr-crest-x', 'cr-why'])] })),
    act(ctx, 'sbd-cr-3', 'Activity', 'Dips and going light', wb(ctx, 'dip'), Qs(ctx, ['cr-dip', 'cr-dip-x', 'cr-dip-2']), wb(ctx, 'goLight'), Qs(ctx, ['cr-leave', 'cr-abrupt', 'cr-abrupt-n']), write(ctx, 'cr-write')),
    kc(ctx, 'sbd-cr-4', ['kc-cr-1', 'kc-cr-2', 'kc-cr-3', 'kc-cr-4']),
    act(ctx, 'sbd-cr-5', 'Independent practice', 'Crest table', practiceBox()),
    badgeNote(ctx, 'crest')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: The Same Trail on Mars
const careers = () => el('div', { class: 'sbd-careers' }, el('p', { class: 'ls-small' }, el('b', null, 'Careers that use this: ')),
  el('ul', { class: 'ls-small' }, CAREERS.map(([t, d, u]) => el('li', null, el('b', null, t), ' ', voice(d), ' ', el('a', { href: u, rel: 'noopener', target: '_blank' }, 'O*NET OnLine (opens in a new tab)')))));
function marsPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx), M = BODY.Moon, gM = surfaceGravity(M.M, M.R);
  const out = [
    act(ctx, 'sbd-gv-1', 'Lesson 5 · universal gravitation', 'Universal Gravitation', objectives(ctx, ['Use F = Gm₁m₂/r² to find the pull between a planet and a rider', 'Find g on Earth, Mars and the Moon from g = GM/R², and use it in the trail’s speed limits', 'Explain and calculate how the pull changes with distance from a planet’s center']),
      Pa(HOOKS.mars), ride(), notes(PLANET_NOTE), facts(GRAVITY_FACT), units(ctx), wb(ctx, 'gravitation'),
      explain('Worked example: the Moon', [`Given: the Moon’s mass ${M.Mtext} and radius ${M.Rtext} (F16).`,
        `g: 6.6743 × 10⁻¹¹ × ${M.Mtext.replace(' kg', '')} ÷ (${M.Rtext.replace(' m', '')})² ≈ ${qt(gM, 'm/s²')}, matching NASA’s ${M.gNASA}.`,
        `Weight: ${an(MASS)} ${MASS} kg rider and bike there weigh ${MASS} × ${M.g} ≈ ${N(Math.round(MASS * M.g))} N.`],
        `The same ${MASS} kg, one sixth of the weight.`),
      Qs(ctx, ['gv-earth', 'gv-mars', 'gv-moon', 'gv-force'])),
    act(ctx, 'sbd-gv-2', 'Activity', 'The planet switch', wb(ctx, 'surfaceG'),
      predict(ctx, 'mars-limit', { prompt: `On Mars, gravity is 0.38 of Earth’s. ${SWITCHBACK.name}’s grip limit on Mars is…`,
        options: opts([['g', '0.38 of Earth’s'], ['root', 'Well over half of Earth’s', true], ['same', 'The same']]),
        reveal: () => [sim('Planet switch', planetSwitch(ctx)),
          ctx.note('key', '√g, not g', 'Every speed limit has √g in it, so on Mars it falls by the square root of 0.38, not by 0.38: the grip bars meet at a lower speed, and the crest goes light sooner, but not as much lower as gravity is.'),
          Qs(ctx, ['gv-same-mass', 'gv-weight-mars', 'gv-mars-vmax', 'gv-mars-ratio', 'gv-mars-crest'])] })),
    act(ctx, 'sbd-gv-3', 'Activity', 'Farther away', wb(ctx, 'inverseSq'), Qs(ctx, ['gv-inv-2', 'gv-inv-3']), write(ctx, 'gv-write')),
    kc(ctx, 'sbd-gv-4', ['kc-gv-1', 'kc-gv-2', 'kc-gv-3']),
    act(ctx, 'sbd-gv-5', 'Independent practice', 'Far away', practiceBox()),
    badgeNote(ctx, 'mars'), careers()
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  circle: [['sbd-uc-1', 'Uniform Circular Motion'], ['sbd-uc-2', 'Turn bench'], ['sbd-uc-3', 'Laps and wheels'], ['sbd-uc-4', 'Knowledge check'], ['sbd-uc-5', 'Independent practice']],
  grip: [['sbd-ft-1', 'Flat Turns and Friction'], ['sbd-ft-2', 'Grip bench'], ['sbd-ft-3', 'Leaning into it'], ['sbd-ft-4', 'Knowledge check'], ['sbd-ft-5', 'Independent practice']],
  berm: [['sbd-bk-1', 'Banked Turns and Berms'], ['sbd-bk-2', 'Bank cross-section'], ['sbd-bk-3', 'Off the design speed'], ['sbd-bk-4', 'Knowledge check'], ['sbd-bk-5', 'Independent practice']],
  crest: [['sbd-cr-1', 'Crests and Compressions'], ['sbd-cr-2', 'Profile bench'], ['sbd-cr-3', 'Dips and going light'], ['sbd-cr-4', 'Knowledge check'], ['sbd-cr-5', 'Independent practice']],
  mars: [['sbd-gv-1', 'Universal Gravitation'], ['sbd-gv-2', 'Planet switch'], ['sbd-gv-3', 'Farther away'], ['sbd-gv-4', 'Knowledge check'], ['sbd-gv-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6).
const T = STORY.first;
const HOOKS = {
  circle: `${T} spreads the plan on the table. “${SWITCHBACK.name} has an 8 ft radius, the minimum the handbook allows. A rider rolls through it at a steady ${N(V_TURN)} m/s. Steady speed, so no acceleration, right?” Your first job: show it isn’t.`,
  grip: `${T} points at the handbook: riders who come into a curve too fast “apply their brakes hard”, skid, and build “a berm on the outside edge” (F2). “On a flat turn, what’s holding a rider on the circle at all? And how fast is too fast?”`,
  berm: `IMBA Canada says insloped turns “help riders carry momentum through corners” (F10). ${T}’s plan has two: a switchberm insloped ${SWITCHBERM.grade}%, and a bike-park berm with a 22 ft diameter. “How much does tilting the ground actually help?”`,
  crest: `${STORY.Trail} rolls over grade reversals and through rolling dips (F7, F8). “Riders say they go light over the top and get squashed in the dips. Is that real? And the handbook says avoid abrupt grade changes (F9). What does abrupt do to a rider?”`,
  mars: `Every speed limit in the review has g in it. ${T} grins: “So where does g come from? And what if we built ${STORY.trail} on Mars?”`
};
const PAGES = { circle: circlePage, grip: gripPage, berm: bermPage, crest: crestPage, mars: marsPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['turn', 'Turn bench'], ['grip', 'Grip bench'], ['bank', 'Bank cross-section'], ['profile', 'Profile bench'], ['planet', 'Planet switch'], ['bermlab', 'Banked Turns Lab']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, RIDE_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Uniform Circular Motion'], ['Lesson 2', 'Flat Turns and Friction'], ['Lesson 3', 'Banked Turns and Berms'], ['Lesson 4', 'Crests and Compressions'], ['Lesson 5', 'Universal Gravitation']]
  .map(([k, t], i) => [k, t, FINAL_IDS.filter(id => FINAL_LESSON[id] === i + 1)]);

export const LAB = {
  id: ID, title: 'Circular Motion and Gravitation', eventPrefix: 'speed-by-design', rootClass: 'sbd mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Physics · Unit 6 · Circular Motion and Gravitation',
    lines: ['Circular Motion'], accent: 'and Gravitation',
    lede: 'Read the turn. Find the grip. Check the berm. Roll the crest. Move it to Mars.',
    body: `You’re the physics analyst on the trail team at ${STORY.park}. ${STORY.lead}, the trail planner, has drawn a new descending trail, ${STORY.trail}, from published guidance: switchbacks, a wide turn, a switchberm, a berm, grade reversals and dips. The handbooks say these features manage riders’ speed. ${T} wants the physics: what speed does each one actually allow, and why? Five lessons, from the turn as a circle to the same trail on Mars, and you finish with the ${STORY.report}.`,
    enter: 'Open the plan →', back: 'Back to the plan →',
    meta: 'Five lessons (about 3 hours with the final and the Unit 6 Report) · a final with four rounds · the Unit 6 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The plan table', hook: 'Five lessons, one trail. Each lesson earns a badge; all five unlock the Unit 6 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: 'Unit 6 Report', blurb: 'One printable page from your saved work: the question, the turn table, the inslope and berm, crests and dips, gravity, and your notes for the team.', hook: `The review ${T} files with the plan.`, page: ctx => [ctx.card(null, null, lineReview(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 6 Final', blurb: 'New turns, berms, crests and worlds on your own: fifteen questions across the five lessons. Every number answer needs its unit.',
    hook: `${T} hands over a new set of numbers. Turns, grip, berms, crests and gravity: fifteen questions, three from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all five lessons to unlock the Unit 6 Final.',
    doneShort: 'Unit 6 Final passed', doneTitle: 'Unit 6 Final passed',
    doneLede: 'You read the turns, found the grip, checked the berms, rolled the crests and moved the trail to Mars.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 6 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(RIDE_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your Unit 6 Report →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Physics: Rotation, Torque, and Mechanical Advantage.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 6 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`]]   // slips appear once, grouped, in the report's "Slips by kind" card
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.SpeedByDesign = { mount, VERSION };
