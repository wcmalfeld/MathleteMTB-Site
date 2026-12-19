// Trailhead Count (Mathlete MTB, Statistics, Unit 1: Exploring One-Variable
// Data). The student is the data volunteer for the Switchgrass Trail
// Association (fictional), whose land manager, Ines Calloway (fictional;
// they/them), wants to answer one question with data: how busy is the North
// Gate trailhead of the Ledger Loop on a typical day? Five lessons (the log,
// who's out there, the shape of a season, a typical day, flag it then find
// out), then the Trail Use Brief.
//
//   import { mount } from './trailhead-count.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete })
// Events also fire on the element: trailhead-count:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with
// its own route, so the five Statistics topic pages open their own lesson)
// and shares the Algebra 1 workbench, prediction-first steps, tutor panel and
// report. Every number comes from logic/model.js, computed with the kit's
// statistics engine (lesson-kit/stats.js) and drawn with its graphs
// (lesson-kit/statplots.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN, R } from './logic/questions.js';
import { WORKBENCH } from './logic/workbench.js';
import { K, STORY, FICTION_NOTE, PASSES_NOTE, REPORT_NOTE, DISCLAIMERS, QUARTILE_NOTE, FACTS, CAREERS, REFS, STANDARDS_NOTE, NORTH, CREEK, N_TOTAL, C_TOTAL, pct,
  LOG, WD, WE, WEB, EVENT, CASES, weekdays, ss, sd, SEASON_CUM } from './logic/model.js';
import { notes, decisionsOf, openingArt, logTable, counterBench, surveyBench, flyerBench, binBench, cumulativeReader, dragDay, evidenceBoard, BOARD_AFTER } from './components/labs.js';
import { trailUseBrief } from './components/brief.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'trailhead-count';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
function Q(ctx, id, o = {}) {
  const def = o.def || QUESTIONS[id];
  return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' });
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
const wb = (ctx, key) => workbench(ctx, WORKBENCH[key]);
const facts = (...keys) => el('div', { class: 'thc-facts' }, keys.map(k => el('p', { class: 'ls-small thc-fact' }, FACTS[k])));
const write = (ctx, id) => writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
const opt = (id, text, right) => ({ id, text, right });
const list = a => a.join(', ');

// Worked-example numbers, all computed (A6).
const W1 = weekdays(1), W1_MEAN = K.mean(W1), W1_DEV = W1.map(x => x - W1_MEAN), W1_SS = ss(W1), W1_VAR = W1_SS / (W1.length - 1);
const W13 = K.sorted([...weekdays(1), ...weekdays(3)]), W13_S = K.summary(W13);
const STEM = K.stemplot(WD, { unit: 10, hi: 200 }), CUM150 = SEASON_CUM.find(c => c.below === 150);
const WE_SORTED = K.sorted(WE), WE_S = K.summary(WE), WE_F = K.fences(WE), WE_W = K.whiskers(WE);
const signed = x => (x < 0 ? '−' + R(-x) : R(x));

// ================================================================ Lesson 1: The Log
function logPage(ctx) {
  const { sim, para: Pa, practiceBox, explain } = ctx;
  const out = [
    act(ctx, 'thc-l-1', 'Lesson 1 · statistical questions and variables', 'Statistical Questions and Variables', objectives(ctx, ['Tell a statistical question from a question with one fixed answer', 'Name the individuals and the variables in a data set', 'Sort variables into categorical and quantitative, even when the values are digits', 'Say who, what, when, where and how the data were collected, and what a count can’t tell you']),
      Pa(HOOKS.log), notes(FICTION_NOTE), sim('The counter’s log', logTable()), wb(ctx, 'questions')),
    act(ctx, 'thc-l-2', 'Activity', 'The counter bench', facts('visits', 'undercount', 'census', 'calibrate'),
      predict(ctx, 'people', { prompt: `The first Saturday logged ${LOG[5]} passes. How many people was that?`, options: [opt('same', String(LOG[5]), false), opt('fewer', `Fewer than ${LOG[5]}`, true), opt('more', `More than ${LOG[5]}`, false), opt('cant', 'Can’t tell from the count alone', true)],
        reveal: () => [ctx.para(`Can’t tell is the fullest answer. Fewer is likely: anyone who rides out and back passes the counter twice. But two riders side by side may count as one, so the count alone can’t say.`),
          sim('Counter bench', counterBench(ctx)),
          explain('Worked example: from a hunch to a question', ['The hunch: “People stay longer on weekends.”', 'The variable: time on the trail, in hours.', 'The group, place and time: visitors surveyed at North Gate this summer.',
            'The question: “How do weekend visitors’ hours on the trail compare with weekday visitors’?”', 'The data: the individuals are visitors. Hours is quantitative. Weekend or weekday is categorical.'],
            'The counter can’t answer this one: it never sees how long anyone stays.'),
          ctx.note('key', 'read one row', 'Whatever one row describes is an individual; each column is a variable. Would an average mean anything? Then it’s quantitative.'),
          Qs(ctx, ['l-stat', 'l-fix', 'l-ind', 'l-ind2', 'l-cat'])] })),
    act(ctx, 'thc-l-3', 'Activity', 'Codes, passes and context', wb(ctx, 'variables'), wb(ctx, 'context'), Qs(ctx, ['l-site', 'l-pass', 'l-people', 'l-context']), write(ctx, 'l-write')),
    kc(ctx, 'thc-l-4', ['kc-l-1', 'kc-l-2', 'kc-l-3']),
    act(ctx, 'thc-l-5', 'Independent practice', 'New columns, new questions', practiceBox()),
    badgeNote(ctx, 'log')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Who's Out There
function whoPage(ctx) {
  const { sim, para: Pa, practiceBox, explain } = ctx;
  const out = [
    act(ctx, 'thc-w-1', 'Lesson 2 · displaying categorical data', 'Displaying Categorical Data', objectives(ctx, ['Make frequency and relative frequency tables', 'Draw and read bar charts of counts or percents', 'Compare two groups of different sizes with percents', 'Spot a misleading graph and find the true change']),
      Pa(HOOKS.who), facts('study'), wb(ctx, 'relative')),
    act(ctx, 'thc-w-2', 'Activity', 'Count or percent',
      predict(ctx, 'share', { prompt: `${NORTH[1]} of ${N_TOTAL} visitors at ${STORY.site} were hiking, and ${CREEK[1]} of ${C_TOTAL} at ${STORY.other}. At which trailhead are hikers a bigger share?`, options: [opt('north', STORY.site, false), opt('creek', STORY.other, true), opt('same', 'The same', false)],
        reveal: () => [ctx.para(`Switch the bench to percents: the taller hiking bar changes trailhead. ${STORY.site} had more hikers, but out of many more visitors.`),
          sim('Count or percent', ctx.live(() => surveyBench(ctx))),
          explain(`Worked example: the rest of ${STORY.site}’s table`, [`Dog walking: ${NORTH[2]} ÷ ${N_TOTAL} = ${R(pct(NORTH[2], N_TOTAL))}%.`, `Running: ${NORTH[3]} ÷ ${N_TOTAL} = ${R(pct(NORTH[3], N_TOTAL))}%. Other: ${NORTH[4]} ÷ ${N_TOTAL} = ${R(pct(NORTH[4], N_TOTAL))}%.`,
            'Check: with the two you find yourself, the column must add to 100%.'], `About 1 visitor in ${Math.round(N_TOTAL / NORTH[2])} surveyed came mainly to walk a dog.`),
          ctx.note('key', 'divide by the group’s own total', 'Relative frequency = count ÷ that group’s total. When totals differ, compare percents.'),
          Qs(ctx, ['w-rel', 'w-creek', 'w-table', 'w-bar', 'w-compare', 'w-order'])] })),
    act(ctx, 'thc-w-3', 'Activity', 'The flyer', wb(ctx, 'bars'), sim('The flyer', flyerBench(ctx)), Qs(ctx, ['w-axis', 'w-true', 'w-fix', 'w-picto', 'w-over100']), write(ctx, 'w-write')),
    kc(ctx, 'thc-w-4', ['kc-w-1', 'kc-w-2', 'kc-w-3']),
    act(ctx, 'thc-w-5', 'Independent practice', 'New surveys, new flyer', practiceBox()),
    badgeNote(ctx, 'who')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: The Shape of a Season
function shapePage(ctx) {
  const { sim, para: Pa, practiceBox, explain } = ctx;
  const leaves = STEM.stems.map(s => `${s.stem} | ${s.leaves.join(' ')}`).join(' · ');
  const out = [
    act(ctx, 'thc-s-1', 'Lesson 3 · displaying quantitative data', 'Displaying Quantitative Data', objectives(ctx, ['Make and read dot plots and stemplots, with a key', 'Make histograms with equal bins, and try more than one bin width', 'Read a cumulative relative frequency graph', 'Describe a distribution: shape, center, spread and unusual features, in context']),
      Pa(HOOKS.shape), facts('traffic'), wb(ctx, 'plots')),
    act(ctx, 'thc-s-2', 'Activity', 'The bin bench',
      predict(ctx, 'bins', { prompt: 'If the bins get narrower, what could happen to the single lump?', options: [opt('stays', 'It stays one lump', false), opt('splits', 'It could split into two', true), opt('data', 'The data change', false), opt('gone', 'It disappears', false)],
        reveal: () => [ctx.para('Narrower bins can split one lump into two peaks. The data are the same; only the picture changes, so try more than one width.'),
          sim('Bin bench', ctx.live(() => binBench(ctx))),
          explain('Worked example: the weekday stemplot', [`The data: the ${WD.length} weekdays. The strange Tuesday is far above the rest, so it is listed apart as “HI: ${STEM.hi.join(', ')}”.`,
            `The stems: ${STEM.stems[0].stem} to ${STEM.stems[STEM.stems.length - 1].stem}. Empty stems stay. Key: 8 | 4 means 84 passes.`, `The leaves, in order: ${leaves}.`],
            'Most weekdays sit from the 80s to the 110s, and one very quiet day sits alone.'),
          ctx.note('key', 'equal bins, left edge in', 'A value on an edge goes in the bin that starts there. Bin width is a choice: try several.'),
          Qs(ctx, ['s-stem', 's-stem-n', 's-dot', 's-gap', 's-bins', 's-width', 's-shape'])] })),
    act(ctx, 'thc-s-3', 'Activity', 'The cumulative graph', wb(ctx, 'histograms'), wb(ctx, 'cumulative'),
      explain('Worked example: one reading', [`The season graph’s height at 150 is ${CUM150.percent}%.`, `So ${CUM150.count} of the 100 days had fewer than 150 passes.`], 'The height is the percent of days below that value.'),
      sim('Cumulative reader', cumulativeReader(ctx)), Qs(ctx, ['s-cum', 's-cum2', 's-cum3']), wb(ctx, 'describe'), Qs(ctx, ['s-describe']), write(ctx, 's-write')),
    kc(ctx, 'thc-s-4', ['kc-s-1', 'kc-s-2', 'kc-s-3']),
    act(ctx, 'thc-s-5', 'Independent practice', 'New stemplot, new graph', practiceBox()),
    badgeNote(ctx, 'shape')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: A Typical Day
function typicalPage(ctx) {
  const { sim, para: Pa, practiceBox, explain } = ctx;
  const out = [
    act(ctx, 'thc-t-1', 'Lesson 4 · measuring center and spread', 'Measuring Center and Spread', objectives(ctx, ['Find the mean and the median, and say what each one means', 'Find the range and the IQR', 'Find and explain a standard deviation', 'Say which measures one extreme day moves', 'Choose a center and spread that fit the data']),
      Pa(HOOKS.typical), facts('flags'), wb(ctx, 'center')),
    act(ctx, 'thc-t-2', 'Activity', 'Drag a day',
      predict(ctx, 'resist', { prompt: `One day of ${WEB} joins a week of ordinary days near 100. What happens to the mean and to the median?`, options: [opt('both', 'Both jump', false), opt('mean', 'The mean jumps and the median barely moves', true), opt('median', 'The median jumps', false), opt('neither', 'Neither', false)],
        reveal: () => [ctx.para('The mean shares the total, so one big day pulls it up. The median is a position, so once a day is above the middle it can grow without moving it.'),
          sim('Drag a day', dragDay(ctx)), wb(ctx, 'resistance'),
          ctx.note('key', 'position resists, size doesn’t', 'The median and IQR use positions; the mean, standard deviation and range use sizes.'),
          Qs(ctx, ['t-mean', 't-median', 't-spread', 't-iqr'])] })),
    act(ctx, 'thc-t-3', 'Activity', 'Standard deviation', wb(ctx, 'spread'), wb(ctx, 'sd'), notes(QUARTILE_NOTE),
      explain(`Worked example: week 1’s standard deviation (${list(W1)})`, [`The mean: ${K.sum(W1)} ÷ ${W1.length} = ${R(W1_MEAN)}.`, `The deviations: ${list(W1_DEV.map(signed))}.`, `The squares add to ${R(W1_SS)}.`, `${R(W1_SS)} ÷ ${W1.length - 1} = ${R(W1_VAR)}, and √${R(W1_VAR)} ≈ ${R(sd(W1))} passes.`],
        `That week’s weekdays were typically about ${Math.round(sd(W1))} passes from the mean.`),
      explain(`Worked example: the IQR of weeks 1 and 3’s ten weekdays (${list(W13)})`, [`The halves have ${W13.length / 2} days each, so Q1 = ${R(W13_S.q1)} and Q3 = ${R(W13_S.q3)}.`, `IQR = ${R(W13_S.iqr)}, and the range is ${W13_S.max} − ${W13_S.min} = ${R(W13_S.range)}.`],
        `The middle half of those days spans only ${R(W13_S.iqr)} passes.`),
      Qs(ctx, ['t-dev', 't-sd', 't-sd4', 't-sd-mean', 't-resist', 't-which', 't-skew', 't-choose', 't-total']), write(ctx, 't-write')),
    kc(ctx, 'thc-t-4', ['kc-t-1', 'kc-t-2', 'kc-t-3']),
    act(ctx, 'thc-t-5', 'Independent practice', 'New weeks', practiceBox()),
    badgeNote(ctx, 'typical')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 5: Flag It, Then Find Out
function flagPage(ctx) {
  const { sim, para: Pa, practiceBox, explain } = ctx;
  const out = [
    act(ctx, 'thc-o-1', 'Lesson 5 · box plots, outliers and comparing groups', 'Box Plots, Outliers and Comparing Groups', objectives(ctx, ['Find a five-number summary and draw a box plot', 'Use the 1.5 × IQR rule to flag unusual values', 'Investigate a flagged value, then keep it or remove it with a written reason', 'Compare two groups: center, spread and outliers, in context']),
      Pa(HOOKS.flag), facts('spiders', 'flags', 'census'), wb(ctx, 'box')),
    act(ctx, 'thc-o-2', 'Activity', 'The evidence board', wb(ctx, 'fences'),
      explain('Worked example: the weekend box plot', [`The data, in order: ${list(WE_SORTED)}.`, `The five numbers: ${list([WE_S.min, WE_S.q1, WE_S.median, WE_S.q3, WE_S.max].map(x => R(x)))}.`,
        `The fences: IQR = ${R(WE_S.iqr)}, and 1.5 × ${R(WE_S.iqr)} = ${R(1.5 * WE_S.iqr)}. So ${R(WE_S.q1)} − ${R(1.5 * WE_S.iqr)} = ${R(WE_F.lo)} and ${R(WE_S.q3)} + ${R(1.5 * WE_S.iqr)} = ${R(WE_F.hi)}.`,
        `The flag: ${EVENT} is above ${R(WE_F.hi)}. The right whisker ends at ${R(WE_W.hi)}.`], 'One weekend day is unusual for a weekend. The rule can’t say why.'),
      predict(ctx, 'flags', { prompt: `Two days stand far above the rest: ${WEB} and ${EVENT}. What should we do?`, options: [opt('delete', 'Delete both', false), opt('keep', 'Keep both', false), opt('look', 'Look into each one first', true), opt('small', 'Keep only the smaller', false)],
        reveal: () => [ctx.para('A flag is a question, and evidence answers it. First find the weekday flags by hand. Then the board opens: look at each flagged day’s hourly log, the weather, the calendar and the technician’s notes.'),
          Qs(ctx, BOARD_AFTER),
          sim('Evidence board', ctx.live(() => evidenceBoard(ctx))),
          ctx.note('key', 'a flag is a question', 'A true value stays, with a note. A false one goes, with a written reason. Nothing is replaced by a guess.'),
          Qs(ctx, ['o-pooled'])] })),
    act(ctx, 'thc-o-3', 'Activity', 'Decide, then compare', wb(ctx, 'investigate'), Qs(ctx, ['o-night', 'o-web', 'o-event', 'o-rain', 'o-clean', 'o-compare', 'o-box']), write(ctx, 'o-write'),
      ctx.note('key', 'careers', CAREERS)),
    kc(ctx, 'thc-o-4', ['kc-o-1', 'kc-o-2', 'kc-o-3']),
    act(ctx, 'thc-o-5', 'Independent practice', 'New fences, new case', practiceBox()),
    badgeNote(ctx, 'flag')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  log: [['thc-l-1', 'Statistical Questions and Variables'], ['thc-l-2', 'Counter bench'], ['thc-l-3', 'Codes, passes and context'], ['thc-l-4', 'Knowledge check'], ['thc-l-5', 'Independent practice']],
  who: [['thc-w-1', 'Displaying Categorical Data'], ['thc-w-2', 'Count or percent'], ['thc-w-3', 'The flyer'], ['thc-w-4', 'Knowledge check'], ['thc-w-5', 'Independent practice']],
  shape: [['thc-s-1', 'Displaying Quantitative Data'], ['thc-s-2', 'Bin bench'], ['thc-s-3', 'The cumulative graph'], ['thc-s-4', 'Knowledge check'], ['thc-s-5', 'Independent practice']],
  typical: [['thc-t-1', 'Measuring Center and Spread'], ['thc-t-2', 'Drag a day'], ['thc-t-3', 'Standard deviation'], ['thc-t-4', 'Knowledge check'], ['thc-t-5', 'Independent practice']],
  flag: [['thc-o-1', 'Box Plots, Outliers and Comparing Groups'], ['thc-o-2', 'Evidence board'], ['thc-o-3', 'Decide, then compare'], ['thc-o-4', 'Knowledge check'], ['thc-o-5', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  log: 'Ines: “People keep asking me if North Gate is busy. I’d like to answer with data. Here’s the counter’s log. Before you calculate anything, tell me what’s actually in it.”',
  who: 'Ines: “Volunteers asked visitors at both trailheads what they came to do. North Gate has more hikers, so the hiking map should go there. Right?”',
  shape: 'Ines: “Last year’s report had one graph with one big lump, so we planned for one kind of day. Our volunteers say Saturdays feel like a different trail.”',
  typical: 'Ines: “I averaged the weekdays and got 113. But 18 of our 20 weekdays were below 120, and most were near 100. What went wrong?”',
  flag: 'Ines: “Two days over 400. Last year someone just deleted anything that big. I don’t want to throw away a good Saturday. How do we decide?”'
};
const PAGES = { log: logPage, who: whoPage, shape: shapePage, typical: typicalPage, flag: flagPage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G] of Object.entries(SLIP_GROUPS)) if (G.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['counter', 'Counter bench'], ['survey', 'Count or percent'], ['flyer', 'The flyer'], ['bins', 'Bin bench'], ['cum', 'Cumulative reader'], ['drag', 'Drag a day'], ['board', 'Evidence board']];
const DISCLAIMER_LIST = DISCLAIMERS;
const opening = () => el('div', null, openingArt(), el('div', { class: 'thc-notes thc-open-notes' }, el('p', { class: 'ls-small thc-note' }, FICTION_NOTE)));
const FINAL_BY_LESSON = [['Lesson 1', 'Statistical Questions and Variables', ['f-l-stat', 'f-l-vars', 'f-l-ind']], ['Lesson 2', 'Displaying Categorical Data', ['f-w-rel', 'f-w-bar', 'f-w-axis']], ['Lesson 3', 'Displaying Quantitative Data', ['f-s-stem', 'f-s-hist', 'f-s-cum']],
  ['Lesson 4', 'Measuring Center and Spread', ['f-t-center', 'f-t-sd', 'f-t-choose']], ['Lesson 5', 'Box Plots, Outliers and Comparing Groups', ['f-o-fence', 'f-o-decide', 'f-o-compare']]];

export const LAB = {
  id: ID, title: 'Exploring One-Variable Data', eventPrefix: 'trailhead-count', rootClass: 'thc mtl dlp', noun: 'lab', stageWord: 'lesson',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete MTB · Statistics · Unit 1 · Exploring One-Variable Data',
    lines: ['Exploring'], accent: 'One-Variable Data',
    lede: 'Read the log. Compare the visitors. See the season’s shape. Find a typical day. Flag it, then find out.',
    body: `You’re the data volunteer for the ${STORY.org}. ${STORY.manager}, the land manager, wants to answer one question with data: how busy is the ${STORY.site} trailhead of the ${STORY.trail} on a typical day? A counter on a post has logged every pass for a summer. Five lessons take you from reading its log to deciding what to do with the days that look wrong, and you finish with the ${STORY.brief}, a trail use brief for ${STORY.manager}.`,
    enter: 'Open the counter’s log →', back: 'Back to the trailhead →',
    meta: 'Five lessons (about 3½ hours with the final and the report) · the Unit 1 Final, with four rounds · the Unit 1 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The trailhead', hook: `Five lessons, one counter. Each lesson earns a badge; all five unlock the ${STORY.final}.`,
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Lesson' }), refsNote: `${FICTION_NOTE} ${STANDARDS_NOTE}`, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: STORY.brief, blurb: 'One printable page from your saved work: your question, who visits, the season’s shape, a typical weekday, and your decisions on the flagged days.', hook: `The one page ${STORY.manager} needs before the planning meeting.`,
    page: ctx => [ctx.card(null, null, trailUseBrief(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: STORY.final, blurb: 'New data on your own: fifteen questions, three from each lesson.',
    hook: `${STORY.manager} hands you data from other trailheads. Questions, percents, displays, center and spread, and flagged days: three questions from each lesson.`,
    lockedHook: `Complete all five lessons to unlock the ${STORY.final}.`,
    doneShort: STORY.final, doneTitle: STORY.final,
    doneLede: 'You read the log, compared the visitors fairly, described the season’s shape, found a typical day and investigated the days that looked wrong.',
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at what each wrong answer said to check, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: STORY.final }); return [
      el('p', { class: 'ms-brief' }, Fq.brief),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${STORY.brief} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G]) => el('div', null, el('dt', null, G.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Flagged days', 'Decisions and reasons', el('ul', { class: 'ls-small thc-decisions' }, CASES.map(c => { const d = decisionsOf(ctx.progress)[c.id];
      return el('li', null, el('b', null, `Week ${c.row.week}, ${c.row.day} (${c.row.passes} passes): `), d ? `${d.choice === 'keep' ? 'kept' : 'removed'}. ${d.reason}` : 'no decision yet.'); }))),
    ctx.card('Written work', 'The brief’s paragraphs', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The five lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Lesson',
      nextUnit: 'Next in Statistics: Exploring Two-Variable Data.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a lesson' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Lesson ${m.n}: ${m.short}`))),
      revisitLabel: 'The trailhead', retryLabel: 'Retry the final', buttons: { view: [`View the ${STORY.brief}`, '#extension'] } }),
    el('div', { class: 'thc-notes' }, [PASSES_NOTE, REPORT_NOTE].map(t => el('p', { class: 'ls-small thc-note' }, t)))) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => P.getData(k, null) !== null).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 5`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G]) => [G.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export { DISCLAIMER_LIST };

export function mount(target, opts = {}) { return mountMissions(target, LAB, opts); }
if (typeof window !== 'undefined') window.TrailheadCount = { mount, VERSION };
