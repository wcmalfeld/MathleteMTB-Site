// Panel Point: Lay Out a Trail Bridge (Mathlete MTB, Geometry, Unit 3:
// Triangles). The student is the layout lead for a fictional volunteer trail
// crew replacing a washed-out crossing on a fictional mountain-bike trail
// with a side-truss bridge: classify the truss's triangles and check the cut
// list, find every angle, prove the panels congruent, build a 1:16 scale
// model, size the diagonals with Pythagoras, and compare layouts with the
// special right triangles, then pass the final and print the layout sheet.
//
//   import { mount } from './panel-point.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: panelpoint:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the six Geometry topic pages open their own lesson) and
// shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// exact fractions and triangle facts (frac.js, triangles.js). Works with no
// options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { BRIDGE as B, M0, CREW, WARREN_H, D45, REFS, CAREERS, FOREST_FACTS, FICTION_NOTE, GUIDANCE_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE, READING_NOTE, RT, S, surdText, memberCount } from './logic/model.js';
import { trussFigure, trussTable, endFigure, endTable, outriggerFigure, shadowFigure, triangleBuilder, angleReader, readerTable, panelMatcher, scaleBench, squaringTape, layoutSwitcher, notes, voice } from './components/labs.js';
import { openingArt, layoutSheet } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'panel-point';

let MISSION_LIST = [];
const A = M0.ang;
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
// Each question's figure: the drawing it needs, with the asked-for value shown as "?" (never the answer).
const FIGS = {
  'tc-sides-pratt': () => endFigure({ angles: false }), 'tc-angles-pratt': () => endFigure({ angles: false }),
  'ta-sum-pratt': () => endFigure({ unknown: 'U0' }), 'ta-exterior': () => endFigure({ exterior: true, unknown: 'ext' }),
  'ta-sum-outrigger': () => outriggerFigure({ unknown: 'top' }), 'ta-exterior-outrigger': () => outriggerFigure({ exterior: true, unknown: 'ext' }),
  'tg-sss': () => endFigure({ congruent: true }), 'tg-prove-facts': () => endFigure({ congruent: true }), 'tg-asa': () => outriggerFigure(), 'tg-aas': () => outriggerFigure(),
  'tg-use-angle': () => endFigure(),
  'ts-aa': () => endFigure({ railing: true, angles: false }), 'ts-railing-cut': () => endFigure({ railing: true, angles: false }), 'ts-railing-diag': () => endFigure({ railing: true, angles: false }),
  'ts-shadow': () => shadowFigure({ post: 6, shadow: 8, height: 33, treeShadow: 44, unknown: true }),
  'tp-diagonal': () => endFigure({ angles: false, unknown: 'diag' }), 'tr-outrigger': () => outriggerFigure({ unknown: 'brace' })
};
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id], fig = !o.def && FIGS[id];
  return ctx.q(id, { ...o, def: fig ? { ...def, figure: fig } : def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
}
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids) => act(ctx, id, 'Knowledge check', 'Check your understanding', ctx.para('Three questions on this lesson. Hints are there if you need them.'), Qs(ctx, ids));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Unit 1 recaps link to Drawing Board, the Unit 1 lab (spec A3).
const RECAP = { sum: ['parallel', 'parallel lines and the angles they make'], exterior: ['angles', 'linear pairs and angle relationships'], similar: ['parallel', 'corresponding angles on parallel lines'] };
const wb = (ctx, key) => {
  const box = workbench(ctx, voiceAll(WORKBENCH[key])), r = RECAP[key];
  return r ? el('div', null, box, el('p', { class: 'ls-small pp-recap' }, 'Recap from Unit 1: ', el('a', { href: '../drawing-board/#' + r[0] }, 'Drawing Board, ' + r[1]), '.')) : box;
};
// Worked examples and workbench text: △ ≅ ∠ ~ √ heard as words (B5). contextLabel stays a string (it is joined to text).
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));

// ================================================================ Lesson 1: The Cut List
function classifyPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'pp-c-1', 'Lesson 1 · the cut list', 'Check every triangle', objectives(ctx, ['Classify the truss’s triangles by their sides', 'Classify them by their angles', 'Use the triangle inequality to check the cut list']),
      Pa(`You’re the layout lead for the ${CREW}, replacing the washed-out crossing of ${B.creek} on the ${B.trail} with a side-truss bridge. The crew’s cut list has ${memberCount()} members. Before anyone cuts a timber, check that every triangle on the drawing can exist, and know what kind of triangle it is.`),
      trussFigure({ highlight: 'end' }), trussTable(), notes(GEOMETRY_NOTE), wb(ctx, 'sides'), wb(ctx, 'angles')),
    act(ctx, 'pp-c-2', 'Worked example', 'The end panel’s triangle',
      explain('Worked example: △U0L0L1', [`Its sides are ${B.depth}, ${B.panel} and ${RT(M0.diag)}: none equal, so it’s scalene.`, 'The post is vertical and the chord horizontal, so ∠L0 = 90°: it’s right.', `Check the cut list: ${B.depth} + ${B.panel} = ${B.depth + B.panel} > ${RT(M0.diag)}, ${B.depth} + ${RT(M0.diag)} > ${B.panel} and ${B.panel} + ${RT(M0.diag)} > ${B.depth}, so the three members make a triangle.`], 'Every panel of the truss is two scalene right triangles.'),
      endFigure({ angles: false }), Qs(ctx, ['tc-sides-pratt', 'tc-sides-warren', 'tc-sides-shallow', 'tc-angles-pratt', 'tc-angles-warren', 'tc-angles-shallow', 'tc-both'])),
    act(ctx, 'pp-c-3', 'Activity', 'The triangle builder', wb(ctx, 'inequality'),
      predict(ctx, 'flat', { prompt: 'Can members of 4 ft, 5 ft and 9 ft make a panel?', options: [{ id: 'yes', text: 'Yes', right: false }, { id: 'no', text: 'No', right: true }, { id: 'angles', text: 'Only if the angles are right', right: false }],
        reveal: () => [sim('Triangle builder', triangleBuilder(ctx)), ctx.note('key', 'the longest side decides', 'The two shorter members must add to more than the longest. And the longest side squared, against the other two squared, says acute, right or obtuse.'),
          Qs(ctx, ['tc-ineq-cut', 'tc-ineq-range', 'tc-ineq-algebra'])] })),
    kc(ctx, 'pp-c-4', ['kc-tc-1', 'kc-tc-2', 'kc-tc-3']),
    act(ctx, 'pp-c-5', 'Independent practice', 'New cut list', practiceBox()),
    badgeNote(ctx, 'classify')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Reading the Angles
function anglesPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'pp-a-1', 'Lesson 2 · the angles', 'Every angle the crew cuts', objectives(ctx, ['Use the angle sum of a triangle', 'Find exterior angles from the two remote angles', 'Find the base angles and apex of an isosceles triangle']),
      Pa('The engineer’s drawing shows only some angles. The crew needs them all to cut the joints.'), wb(ctx, 'sum'),
      predict(ctx, 'third', { prompt: `The drawing shows 90° and ${A.L1}° in the end triangle. The third angle is:`, options: [{ id: 'less', text: 'less than 60°', right: true }, { id: 'more', text: 'more than 60°', right: false }, { id: 'equal', text: 'exactly 60°', right: false }],
        reveal: () => [explain('Worked example: the end triangle', [`∠L0 = 90° (the post meets the chord), ∠L1 = ${A.L1}° (drawing).`, `∠U0 = 180 − 90 − ${A.L1} = ${A.U0}°.`, `The exterior angle at L1, between the chord continued toward L2 and the diagonal, is 180 − ${A.L1} = ${M0.exterior}°, and it’s also 90 + ${A.U0} = ${M0.exterior}°.`], `The joint at L1 is cut to ${A.L1}° inside the panel and ${M0.exterior}° on the far side.`),
          endFigure({ exterior: true }), endTable(), Qs(ctx, ['ta-sum-pratt', 'ta-sum-warren', 'ta-sum-outrigger'])] })),
    act(ctx, 'pp-a-2', 'Activity', 'The angle reader', wb(ctx, 'exterior'), sim('Angle reader', angleReader(ctx)), readerTable(),
      ctx.note('key', 'always', 'The three angles always add to 180°, and the exterior angle always equals the far two.'), Qs(ctx, ['ta-exterior', 'ta-exterior-outrigger'])),
    act(ctx, 'pp-a-3', 'Isosceles triangles', 'The shallow Warren', wb(ctx, 'isosceles'), Qs(ctx, ['ta-iso-base', 'ta-iso-apex'])),
    act(ctx, 'pp-a-4', 'Angles as expressions', 'Write it, solve it, substitute', Pa('When the drawing gives angles as expressions, write the relationship as an equation, solve for x, then substitute x back.'),
      Qs(ctx, ['ta-exterior-solve', 'ta-iso-algebra', 'ta-sum-algebra'])),
    kc(ctx, 'pp-a-5', ['kc-ta-1', 'kc-ta-2', 'kc-ta-3']),
    act(ctx, 'pp-a-6', 'Independent practice', 'New angle sheet', practiceBox()),
    badgeNote(ctx, 'angles')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Matching Panels
function congruencePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'pp-g-1', 'Lesson 3 · matching panels', 'Work out one panel, not eight', objectives(ctx, ['Choose the criterion that proves two triangles congruent', 'Prove two truss triangles congruent, with reasons', 'Use congruent triangles to find a length or an angle']),
      Pa('A truss is the same panel, repeated. Prove the panels match, and you only have to work out one.'), wb(ctx, 'congruent'), wb(ctx, 'criteria')),
    act(ctx, 'pp-g-2', 'Activity', 'The panel matcher', wb(ctx, 'rigid'),
      predict(ctx, 'lean', { prompt: 'A rectangle panel with no diagonal: can it change shape if a rider leans on it? With one diagonal?', options: [{ id: 'both', text: 'It can lean either way', right: false }, { id: 'diag', text: 'It leans without the diagonal, not with it', right: true }, { id: 'neither', text: 'It can’t lean either way', right: false }],
        reveal: () => [sim('Panel matcher', panelMatcher(ctx)), Qs(ctx, ['tg-sss', 'tg-sas', 'tg-hl', 'tg-asa', 'tg-aas', 'tg-ssa'])] })),
    act(ctx, 'pp-g-3', 'Worked example', 'Proving the panel’s halves match', wb(ctx, 'proving'),
      explain('Worked example: △U0L0L1 ≅ △L1U1U0', [`L0L1 = U1U0 = ${B.panel} (chords of one panel).`, `U0L0 = L1U1 = ${B.depth} (posts).`, 'U0L1 = L1U0 (the same diagonal: reflexive).', 'So the triangles are congruent by SSS.'], `The diagonal splits the panel into two matching triangles, so ∠U1U0L1 = ∠L0L1U0 = ${A.L1}°, and the crew cuts both joints the same way.`),
      endFigure({ congruent: true, caption: `The panel’s two triangles, shaded. Tick marks show the matching chords and posts; the diagonal is shared. ${READING_NOTE}` }),
      Qs(ctx, ['tg-prove-facts', 'tg-prove-reflexive', 'tg-use-length', 'tg-use-angle', 'tg-use-algebra']),
      writtenResponse(ctx, 'tg-why', { prompt: 'Why does the crew split every panel into triangles instead of leaving rectangles? Use the word “SSS”. (Saved for your tutor and printed on your layout sheet.)', sample: 'By SSS, three sides fix a triangle’s shape, so a panel of triangles can’t lean over while the members keep their length. A rectangle can fold into a parallelogram.' }),
      ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'pp-g-4', ['kc-tg-1', 'kc-tg-2', 'kc-tg-3']),
    act(ctx, 'pp-g-5', 'Independent practice', 'New matching sheet', practiceBox()),
    badgeNote(ctx, 'congruence')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: The Scale Model
function similarPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'pp-s-1', 'Lesson 4 · the scale model', 'A 1:16 model, and the railing', objectives(ctx, ['Show two triangles are similar (AA, SSS~, SAS~)', 'Use scale factors and proportions, in feet and inches', 'Measure something tall with similar triangles']),
      Pa(`The engineer wants a 1:${B.scale} model on the table before anything is cut. And where exactly does the railing cross the diagonal? (The railing is ${B.railIn} in high, the Forest Service’s figure for a mountain-bike bridge, F6.)`), wb(ctx, 'similar'), wb(ctx, 'scale'),
      Qs(ctx, ['ts-scale-model', 'ts-scale-depth', 'ts-scale-back'])),
    act(ctx, 'pp-s-2', 'Worked example', 'Where the railing crosses the diagonal',
      predict(ctx, 'railing', { prompt: `The railing is ${S(M0.rail)} ft up a ${B.depth} ft post. It crosses the diagonal about how far along from the top?`, options: [{ id: 'quarter', text: 'a quarter of the way', right: true }, { id: 'half', text: 'half way', right: false }, { id: 'three', text: 'three-quarters of the way', right: false }],
        reveal: () => [explain('Worked example: the railing crossing', [`The railing R0R1 is parallel to the chord L0L1, so ∠U0R0R1 = ∠U0L0L1 = 90° (corresponding angles), and ∠U0 is shared: △U0R0R1 ~ △U0L0L1 by AA.`, `U0R0 = ${B.depth} − ${S(M0.rail)} = ${S(M0.above)} ft, so the factor is ${S(M0.above)}/${B.depth} = ${S(M0.k)}.`, `R0R1 = ${B.panel} × ${S(M0.k)} = ${S(M0.railCut)} ft and U0R1 = ${RT(M0.diag)} × ${S(M0.k)} = ${S(M0.railDiag)} ft.`], `The railing meets the end diagonal ${S(M0.railCut)} ft in from the end post, which is where the crew fixes it.`),
          Qs(ctx, ['ts-aa', 'ts-sss-check', 'ts-railing-cut', 'ts-railing-diag'])] })),
    act(ctx, 'pp-s-3', 'Activity', 'The scale bench', sim('Scale bench', scaleBench(ctx)), Qs(ctx, ['ts-longer', 'ts-ratio'])),
    act(ctx, 'pp-s-4', 'Indirect measurement', 'How tall is the dead tree?', wb(ctx, 'shadow'), Q(ctx, 'ts-shadow')),
    kc(ctx, 'pp-s-5', ['kc-ts-1', 'kc-ts-2', 'kc-ts-3']),
    act(ctx, 'pp-s-6', 'Independent practice', 'New model sheet', practiceBox()),
    badgeNote(ctx, 'similar')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Sizing the Diagonals
function pythagorasPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'pp-p-1', 'Lesson 5 · the diagonals', 'Work them out, then check it’s square', objectives(ctx, ['Find a side of a right triangle with the Pythagorean theorem', 'Use the converse to tell right, acute and obtuse', 'Use Pythagoras across the deck and in 3-D']),
      Pa('The diagonals aren’t on the engineer’s drawing as numbers. Work them out, then check the crew’s layout is square.'), wb(ctx, 'pythagoras'),
      explain('Worked example: the end diagonal', [`U0L0 = ${B.depth} and L0L1 = ${B.panel} meet at a right angle.`, `U0L1² = ${B.depth}² + ${B.panel}² = ${B.depth ** 2} + ${B.panel ** 2} = ${B.depth ** 2 + B.panel ** 2}, so U0L1 = ${RT(M0.diag)} ft.`, `Check the converse: ${B.depth}² + ${B.panel}² = ${B.depth ** 2 + B.panel ** 2} = ${RT(M0.diag)}², so a ${B.depth}-${B.panel}-${RT(M0.diag)} layout has a right angle.`], `The crew cuts every diagonal to ${RT(M0.diag)} ft, and checks each panel is square by measuring across it.`),
      Qs(ctx, ['tp-diagonal', 'tp-leg'])),
    act(ctx, 'pp-p-2', 'Activity', 'The squaring tape', wb(ctx, 'converse'),
      predict(ctx, 'square', { prompt: 'The crew measures a laid-out corner: 6 ft, 8 ft and 9.8 ft across. The corner is:', options: [{ id: 'square', text: 'square', right: false }, { id: 'tight', text: 'too tight', right: true }, { id: 'open', text: 'too open', right: false }],
        reveal: () => [sim('Squaring tape', squaringTape(ctx)), Qs(ctx, ['tp-converse-right', 'tp-converse-acute', 'tp-converse-obtuse'])] })),
    act(ctx, 'pp-p-3', 'Applications', 'Across the deck, and in 3-D', wb(ctx, 'applications'), Qs(ctx, ['tp-deck-brace', 'tp-exact', 'tp-abutment', 'tp-3d', 'tp-algebra'])),
    kc(ctx, 'pp-p-4', ['kc-tp-1', 'kc-tp-2', 'kc-tp-3']),
    act(ctx, 'pp-p-5', 'Independent practice', 'New tape sheet', practiceBox()),
    badgeNote(ctx, 'pythagoras')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 6: Special Panels
function specialPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'pp-r-1', 'Lesson 6 · special panels', 'How deep would the others be?', objectives(ctx, ['Use 45-45-90 triangles', 'Use 30-60-90 triangles', 'Compare the layouts']),
      Pa(`The engineer asks: with ${B.panel} ft panels, how deep would a 45° truss or a Warren truss be, compared with ours?`), wb(ctx, 'fortyfive'), Qs(ctx, ['tr-45-diag', 'tr-45-exact', 'tr-outrigger', 'tr-45-leg'])),
    act(ctx, 'pp-r-2', 'Worked example', 'The Warren panel', wb(ctx, 'thirtysixty'),
      predict(ctx, 'deepest', { prompt: `With ${B.panel} ft panels, which truss is deepest?`, options: [{ id: 'crew', text: `ours (${B.depth} ft)`, right: false }, { id: 'warren', text: 'a Warren truss of equilateral triangles', right: false }, { id: 'square', text: 'a 45° truss', right: true }],
        reveal: () => [explain('Worked example: the Warren panel', [`An equilateral triangle with ${B.panel} ft sides splits into two 30-60-90 triangles: hypotenuse ${B.panel}, short leg ${B.panel / 2}.`, `The long leg is ${B.panel / 2}√3 = ${RT(WARREN_H)} ft.`, `So a Warren truss with ${B.panel} ft panels is about ${WARREN_H.value.toFixed(2)} ft deep.`], `It’s ${(WARREN_H.value - B.depth).toFixed(2)} ft deeper than the crew’s ${B.depth} ft truss, and its diagonals meet the chords at 60°, not about ${A.L1}°.`),
          Qs(ctx, ['tr-warren-height', 'tr-3060-sides', 'tr-3060-from-long'])] })),
    act(ctx, 'pp-r-3', 'Activity', 'The layout switcher', wb(ctx, 'compare'), sim('Layout switcher', layoutSwitcher(ctx)),
      ctx.note('key', 'the angle fixes the shape', `The 45° panel’s diagonal is ${surdText(D45)}; the Warren’s depth is ${surdText(WARREN_H)}. Double the panel and every length doubles.`), Qs(ctx, ['tr-diagonal-angle', 'tr-compare'])),
    kc(ctx, 'pp-r-4', ['kc-tr-1', 'kc-tr-2', 'kc-tr-3']),
    act(ctx, 'pp-r-5', 'Independent practice', 'New panel sheet', practiceBox()),
    badgeNote(ctx, 'special')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  classify: [['pp-c-1', 'Check every triangle'], ['pp-c-2', 'The end panel’s triangle'], ['pp-c-3', 'Triangle builder'], ['pp-c-4', 'Knowledge check'], ['pp-c-5', 'Independent practice']],
  angles: [['pp-a-1', 'The angle sum'], ['pp-a-2', 'Angle reader'], ['pp-a-3', 'Isosceles triangles'], ['pp-a-4', 'Angle equations'], ['pp-a-5', 'Knowledge check'], ['pp-a-6', 'Independent practice']],
  congruence: [['pp-g-1', 'Congruence criteria'], ['pp-g-2', 'Panel matcher'], ['pp-g-3', 'Proving the halves match'], ['pp-g-4', 'Knowledge check'], ['pp-g-5', 'Independent practice']],
  similar: [['pp-s-1', 'Scale model'], ['pp-s-2', 'The railing crossing'], ['pp-s-3', 'Scale bench'], ['pp-s-4', 'Indirect measurement'], ['pp-s-5', 'Knowledge check'], ['pp-s-6', 'Independent practice']],
  pythagoras: [['pp-p-1', 'The end diagonal'], ['pp-p-2', 'Squaring tape'], ['pp-p-3', 'Deck and 3-D'], ['pp-p-4', 'Knowledge check'], ['pp-p-5', 'Independent practice']],
  special: [['pp-r-1', '45-45-90'], ['pp-r-2', 'The Warren panel'], ['pp-r-3', 'Layout switcher'], ['pp-r-4', 'Knowledge check'], ['pp-r-5', 'Independent practice']]
};
const WRITTEN = { 'tg-why': 'Why every panel is split into triangles (Mission 3)' };
const KINDS = questionKinds();
const HOOKS = {
  classify: `The crew’s cut list has ${memberCount()} members. Before anyone cuts a timber, check that every triangle on the drawing can exist, and know what kind of triangle it is.`,
  angles: 'The engineer’s drawing shows only some angles. The crew needs them all to cut the joints.',
  congruence: 'A truss is the same panel, repeated. Prove the panels match, and you only have to work out one.',
  similar: `The engineer wants a 1:${B.scale} model on the table before anything is cut. And where exactly does the railing cross the diagonal?`,
  pythagoras: 'The diagonals aren’t on the engineer’s drawing as numbers. Work them out, then check the crew’s layout is square.',
  special: `The engineer asks: with ${B.panel} ft panels, how deep would a 45° truss or a Warren truss be, compared with ours?`
};
const PAGES = { classify: classifyPage, angles: anglesPage, congruence: congruencePage, similar: similarPage, pythagoras: pythagorasPage, special: specialPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['builder', 'Triangle builder'], ['reader', 'Angle reader'], ['matcher', 'Panel matcher'], ['bench', 'Scale bench'], ['tape', 'Squaring tape'], ['layout', 'Layout switcher']];
const opening = () => el('div', null, openingArt(), el('p', { class: 'ls-small pp-facts' }, FOREST_FACTS), el('div', { class: 'pp-notes pp-open-notes' }, [FICTION_NOTE, GUIDANCE_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE].map(t => el('p', { class: 'ls-small pp-note' }, t))));
const FINAL_BY_LESSON = [['Lesson 1', 'Classifying and the cut list', ['f-classify', 'f-inequality']], ['Lesson 2', 'Angles', ['f-isosceles', 'f-exterior']], ['Lesson 3', 'Congruence', ['f-criterion', 'f-use']],
  ['Lesson 4', 'Similarity and scale', ['f-scale', 'f-indirect']], ['Lesson 5', 'Pythagoras', ['f-pythagoras', 'f-converse']], ['Lesson 6', 'Special right triangles', ['f-45', 'f-30-60']]];

export const LAB = {
  id: ID, title: 'Panel Point', eventPrefix: 'panelpoint', rootClass: 'panel mtl dlp', noun: 'lab',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Geometry · Unit 3 · Triangles',
    lines: ['Panel Point:'], accent: 'Lay Out a Trail Bridge',
    lede: 'Check the cut list. Read the angles. Match the panels. Size the diagonals.',
    body: `You’re the layout lead for the ${CREW}, replacing the washed-out crossing of ${B.creek} on the ${B.trail} with a ${M0.span} ft side-truss bridge. Six lessons take you from classifying its triangles to comparing truss layouts with special right triangles, and you finish with a printable layout sheet for the engineer.`,
    enter: 'Open the layout →', back: 'Back to the layout →',
    meta: 'Six lessons (about 3½ hours in all) · a final with four rounds · the Fernback Creek bridge layout sheet · progress saves on this device',
    art: opening
  },
  board: { title: 'The layout', hook: 'Six lessons, one bridge. Each lesson earns a badge; all six unlock the final, Truss Layout Certification.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN, questions: QUESTIONS, stageWord: 'Mission' }), refsNote: FICTION_NOTE + ' ' + AFFILIATION_NOTE, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your layout sheet', title: 'Fernback Creek bridge layout sheet', blurb: 'One printable page from your saved work: the truss, the end panel’s angles, why the panels match, the railing and the model, and the layout comparison.', hook: 'The page you hand to the engineer.', page: ctx => [ctx.card(null, null, layoutSheet(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Truss Layout Certification', blurb: 'A new truss on your own: twelve questions, two from each lesson.',
    hook: 'The engineer hands you another truss to check. Triangles, angles, congruence, scale, diagonals and special panels: two questions from each lesson.',
    lockedHook: 'Complete all six lessons to unlock the Truss Layout Certification.',
    doneShort: 'Truss Layout Certified', doneTitle: 'Truss Layout Certified',
    doneLede: 'You classified the truss’s triangles and checked the cut list, found every angle, proved the panels congruent, built the scale model, sized the diagonals and compared the layouts.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next truss.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Truss Layout Certification' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, 'See your layout sheet →'))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'Why every panel is split into triangles', el('p', { class: 'ls-p' }, ctx.progress.written('tg-why') || 'Not written yet.')),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The six lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Mission',
      nextUnit: 'Next in Geometry: Quadrilaterals and Polygons.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a mission' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Mission ${m.n}: ${m.short}`))),
      revisitLabel: 'Mission board', retryLabel: 'Retry the certification', buttons: { view: ['View my layout sheet', '#extension'] } })) },
  tutor: P => { const T = tutorOf(P); return { reveal: T.reveal, adapt: T.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 6`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.PanelPoint = { mount, VERSION };
