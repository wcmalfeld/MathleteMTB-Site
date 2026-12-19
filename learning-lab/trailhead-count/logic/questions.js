// Trailhead Count: every graded question (spec A7), computed from the model
// (logic/model.js) with the kit's statistics engine, never typed in. Three
// hints each, a worked solution, and wrong answers tagged with the spec's
// misconception codes (A8) and feedback that names the mistake. Number
// answers with a window (± 0.06) take answers rounded to one decimal place;
// the rest must be exact. Percents are typed as percents ("61", with or
// without "%"). Practice sheets and the final's rounds use the spec's sheets
// (A7), with answers computed here. Choices and ticks get a fixed shuffle.
// Levels: Beginner, Intermediate, Advanced. The tests
// (scripts/test-trailhead-count.mjs) recompute every value. Pure apart from
// the figure functions, which draw only when a question is shown.

import { K, LOG, WD, WE, WDC, WEB, WEEKS, weekdays, without, night, pct, HOURS, NORTH, CREEK, N_TOTAL, C_TOTAL, KINDS, SEASONC, SEASON_CUM, counter, sd, popSd, ss } from './model.js';
import { stemplotTable, dotPlot, cumulativePlot, histogramPlot } from '../../lesson-kit/statplots.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const B = 'beginner', I = 'intermediate', A = 'advanced';
const W1 = weekdays(1), W3 = weekdays(3), W4 = weekdays(4), W4C = without(W4, WEB);
// A number the way the lab writes it: at most d decimals, thousands with commas, "−" for minus.
export const R = (x, d = 2) => { const r = Math.round(Number(x) * 10 ** d) / 10 ** d, [i, f] = String(Math.abs(r)).split('.'); return (r < 0 ? '−' : '') + (i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : i) + (f ? '.' + f : ''); };
const EXACT = 1e-9;

// ---------------------------------------------------------------- builders
const tr = (value, code, message, tolerance) => ({ value, code, message, ...(tolerance !== undefined ? { tolerance } : {}) });
const keepTraps = (answer, tol, traps) => traps.filter(t => Math.abs(t.value - answer) > Math.max(tol, 1e-9) + 1e-9);
// n(skill, level, prompt, answer, window, unit, hints, solution, traps)
function n(skill, level, prompt, answer, win, unit, hints, solution, traps = [], o = {}) {
  const tolerance = win || EXACT;
  return { type: 'number', ideas: [skill], level, prompt, answer, tolerance, unit, traps: keepTraps(answer, tolerance, traps), hints, solution, ...o };
}
// f(skill, level, prompt, [[label, answer, window, unit, traps]], hints, solution)
function f(skill, level, prompt, fields, hints, solution, o = {}) {
  return { type: 'fields', ideas: [skill], level, prompt, hints, solution, ...o,
    fields: fields.map(([label, answer, win, unit, traps], i) => { const tolerance = win || EXACT; return { id: 'f' + i, label, answer, tolerance, unit, traps: keepTraps(answer, tolerance, traps || []) }; }) };
}
const opt = (id, [text, code, feedback]) => ({ id, text, correct: code === 'ok', code: code === 'ok' ? 'correct' : code, feedback: feedback || null });
const opts = list => list.map((x, i) => opt(x[1] === 'ok' ? 'r' + i : 'w' + i, x));
const c = (skill, level, prompt, options, hints, solution, o = {}) => ({ type: 'choice', ideas: [skill], level, prompt, options: opts(options), hints, solution, ...o });
const m = (skill, level, prompt, options, hints, solution, o = {}) => ({ type: 'multi', ideas: [skill], level, prompt, options: opts(options), hints, solution, ...o });
// A fixed shuffle (seeded Fisher–Yates on a hash of the id), so the right answers aren't always first.
// If a shuffle leaves every right option at the top, the next seed is tried.
function shuffled(list, seed) {
  const a = list.slice(); let h = seed || 1;
  for (let i = a.length - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const rightOnTop = o => { const n = o.filter(x => x.correct).length; return n < o.length && o.slice(0, n).every(x => x.correct); };
function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id;
    if ((x.type !== 'choice' && x.type !== 'multi') || x.keepOrder) continue;
    const h = [...(id + salt)].reduce((v, ch) => (v * 31 + ch.charCodeAt(0)) >>> 0, 7);
    let o = shuffled(x.options, h);
    for (let k = 1; k < 8 && rightOnTop(o); k++) o = shuffled(x.options, h + k);
    x.options = o;
  }
  return qs;
}

// ---------------------------------------------------------------- ideas = the unit's 21 skills (spec A2)
export const TOPICS = {
  'stats.questions-and-variables': ['statistical-question', 'individuals-and-variables', 'categorical-or-quantitative', 'data-context'],
  'stats.categorical-displays': ['frequency-tables', 'bar-charts', 'compare-relative-frequency', 'misleading-graphs'],
  'stats.quantitative-displays': ['dot-and-stem-plots', 'histograms', 'cumulative-graphs', 'describe-distribution'],
  'stats.center-and-spread': ['mean-and-median', 'iqr-and-range', 'standard-deviation', 'resistance', 'choose-measures'],
  'stats.comparing-distributions': ['five-number-summary', 'outlier-rule', 'investigate-outliers', 'compare-groups']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'statistical-question': 'Statistical questions', 'individuals-and-variables': 'Individuals and variables', 'categorical-or-quantitative': 'Categorical or quantitative', 'data-context': 'The context of data',
  'frequency-tables': 'Relative frequency tables', 'bar-charts': 'Bar charts', 'compare-relative-frequency': 'Comparing groups with percents', 'misleading-graphs': 'Misleading graphs',
  'dot-and-stem-plots': 'Dot plots and stemplots', histograms: 'Histograms and bin width', 'cumulative-graphs': 'Cumulative relative frequency graphs', 'describe-distribution': 'Describing a distribution',
  'mean-and-median': 'Mean and median', 'iqr-and-range': 'Range and IQR', 'standard-deviation': 'Standard deviation', resistance: 'Resistant measures', 'choose-measures': 'Choosing center and spread',
  'five-number-summary': 'Five-number summary and box plots', 'outlier-rule': 'The 1.5 × IQR rule', 'investigate-outliers': 'Investigating outliers', 'compare-groups': 'Comparing groups'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'log', name: 'Statistical Questions and Variables', ideas: TOPICS['stats.questions-and-variables'] },
  { id: 'who', name: 'Displaying Categorical Data', ideas: TOPICS['stats.categorical-displays'] },
  { id: 'shape', name: 'Displaying Quantitative Data', ideas: TOPICS['stats.quantitative-displays'] },
  { id: 'typical', name: 'Measuring Center and Spread', ideas: TOPICS['stats.center-and-spread'] },
  { id: 'flag', name: 'Box Plots, Outliers and Comparing Groups', ideas: TOPICS['stats.comparing-distributions'] }
];

// ---------------------------------------------------------------- misconceptions (A8): what it is, and the feedback that fixes it
const A8 = [
  ['fixed-answer', 'Any question with a number in its answer is statistical', 'Does the answer vary, or could you look it up once? A statistical question needs data that vary.'],
  ['vague-question', 'A word like “busy” is clear enough to measure', 'Name what you’d measure, where and when, so two people would collect the same data.'],
  ['people-as-individuals', 'The individuals are always people', 'Read one row. Whatever it describes is the individual, and that may be a day or an hour.'],
  ['variable-as-individual', 'A column of the data is what the data describe', 'A column is a variable: something recorded about each individual.'],
  ['context-missing', 'A number means the same in any setting', 'Ask who, what, when, where and how before you compare.'],
  ['number-means-quantitative', 'Anything written in digits is quantitative', 'Would an average mean anything? If not, the number is a label.'],
  ['label-missed', 'Only words can be categories', 'Some categories are written as numbers. Look for codes, IDs and labels.'],
  ['passes-as-people', 'The counter counts people', 'It counts passes. One person out and back makes two.'],
  ['count-not-percent', 'The count is the relative frequency', 'Divide the count by the group’s total.'],
  ['percent-not-count', 'The bar’s percent is the number of people', 'Take that percent of the total to get the count.'],
  ['wrong-whole', 'Any total will do', 'Divide by the total of the group you’re describing.'],
  ['compare-counts', 'The bigger count is the bigger share', 'The totals differ, so compare percents.'],
  ['shape-of-categories', 'A bar chart has a shape such as skewed', 'Categories have no order, so they have no shape. Shape needs a number line.'],
  ['axis-not-zero', 'Bar heights can be trusted on any axis', 'Check where the axis starts. Use the numbers, not the drawn heights.'],
  ['percent-of-new', 'Percent change is out of the new value', 'Divide the change by the starting value.'],
  ['area-doubles', 'Doubling a picture’s height and width doubles it', 'Both directions double, so the area is four times as big.'],
  ['must-be-100', 'Percents always add to 100', 'Only when each individual is in exactly one category.'],
  ['stem-leaf', 'The stem and leaf are added, or read without the key', 'Write the stem, then the leaf, and check the key.'],
  ['side-swap', 'Counting the days on the wrong side of the cutoff', 'Read the question again: “or more” means that value and everything above it.'],
  ['gap-dropped', 'Empty stems and far-off dots can be skipped', 'The scale is a number line. Gaps are part of the picture.'],
  ['bin-edge', 'A value on an edge can go in either bin', 'A value on an edge goes in the bin that starts there.'],
  ['bin-width-truth', 'One bin width shows the true shape', 'The data don’t change, only the picture. Try several widths.'],
  ['tail-side', 'Skew is named for the peak', 'Skew is named for the side with the long tail. Two peaks means two separate high points.'],
  ['cum-as-above', 'The height is the percent above a value', 'The height is the percent of days below it.'],
  ['cum-as-count', 'The number on the axis, or one height, is the answer', 'Read the height at each end of the interval.'],
  ['cum-not-subtracted', 'The height at the upper end is the percent in between', 'Subtract the height at the lower end.'],
  ['description-not-opinion', 'A description can include causes or opinions', 'Say what the data show. These counts can’t say why.'],
  ['mean-median-swap', 'The mean and the median are the same thing', 'The mean is the total ÷ how many. The median is the middle of the sorted list.'],
  ['sum-not-mean', 'The total is the mean', 'Divide the total by how many values there are.'],
  ['unsorted', 'The median is the middle of the list as written', 'Sort the values first.'],
  ['range-as-iqr', 'The range and the IQR are the same', 'The range uses the two ends. The IQR is the width of the middle half.'],
  ['quartile-position', 'A quartile is always one of the values', 'Each quartile is the median of its half, so you may need to average two values.'],
  ['deviation-order', 'Deviation is mean minus value', 'It’s value minus mean, so values above the mean are positive.'],
  ['variance-not-root', 'The variance is the standard deviation', 'Take the square root at the end.'],
  ['divide-by-n', 'A sample’s squared deviations are divided by n', 'For a sample, divide by n − 1.'],
  ['average-deviation', 'Standard deviation is the average distance from the mean', 'Square the deviations first, then take a root at the end.'],
  ['sd-as-range', 'Every value is within one standard deviation', 'It’s a typical distance from the mean, not a limit.'],
  ['left-out-value', 'The value can be left in or out of either step', 'Use the same set of days for the total and for the count.'],
  ['old-n', 'Taking a value out doesn’t change how many there are', 'Count the values again before you divide or find the middle.'],
  ['resist-mean', 'Every measure moves when one value is extreme', 'The median and IQR use position, so one extreme value barely moves them.'],
  ['choose-by-habit', 'The mean, or any mixed pair, always works', 'Look at the shape. Skew or outliers: median and IQR. Otherwise: mean and standard deviation.'],
  ['fence-from-median', 'The fences start at the median', 'Start at Q1 to go down and at Q3 to go up.'],
  ['fence-no-1.5', 'The fences are one IQR away', 'Multiply the IQR by 1.5 first.'],
  ['fence-from-q1', 'The upper fence starts at Q1', 'The upper fence starts at Q3.'],
  ['fence-no-q3', '1.5 × IQR is the fence', 'That’s the distance. Add it to Q3.'],
  ['fence-side', 'A value inside the fences can be flagged', 'Only values below the lower fence or above the upper one are flagged.'],
  ['fence-as-whisker', 'The whisker ends at the fence, or at a flagged value', 'It ends at the farthest real value that isn’t flagged.'],
  ['pooled-hides', 'An outlier is an outlier in any data set', 'The fences depend on the group. Compare like with like.'],
  ['keep-all', 'Data are never removed', 'A count known to be false can go, with a written reason. An unusual true one needs a note.'],
  ['flag-means-delete', 'An outlier should be deleted', 'A flag is a question. Find out why before you decide.'],
  ['flag-means-error', 'An outlier must be a mistake', 'Unusual isn’t the same as wrong. Look for evidence.'],
  ['invent-data', 'A bad value can be replaced by a likely one', 'Never put a guess in the data. Remove the value and say so.'],
  ['box-length-count', 'A longer box holds more data', 'Every box holds the middle half. Longer means more spread out.'],
  ['box-hides-shape', 'A box plot shows the whole shape', 'It shows five numbers and the outliers. Look at a histogram for peaks.'],
  ['compare-center-only', 'Comparing medians is enough', 'Compare the spreads as well.'],
  ['overlap-ignored', 'If the centers differ, every value differs', 'The groups can overlap. Centers describe typical values only.']
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([k, v]) => [k, v]));
export const FIX = Object.fromEntries(A8.map(([k, , v]) => [k, v]));
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec B4).
export const SLIP_GROUPS = {
  data: { label: 'Questions and data', codes: ['fixed-answer', 'vague-question', 'people-as-individuals', 'variable-as-individual', 'context-missing', 'number-means-quantitative', 'label-missed', 'passes-as-people'] },
  percents: { label: 'Percents and graphs', codes: ['count-not-percent', 'percent-not-count', 'wrong-whole', 'compare-counts', 'shape-of-categories', 'axis-not-zero', 'percent-of-new', 'area-doubles', 'must-be-100'] },
  displays: { label: 'Reading displays', codes: ['stem-leaf', 'side-swap', 'gap-dropped', 'bin-edge', 'bin-width-truth', 'tail-side', 'cum-as-above', 'cum-as-count', 'cum-not-subtracted', 'description-not-opinion'] },
  center: { label: 'Center and spread', codes: ['mean-median-swap', 'sum-not-mean', 'unsorted', 'range-as-iqr', 'quartile-position', 'deviation-order', 'variance-not-root', 'divide-by-n', 'average-deviation', 'sd-as-range', 'left-out-value', 'old-n', 'resist-mean', 'choose-by-habit', 'sign'] },
  fences: { label: 'Fences and decisions', codes: ['fence-from-median', 'fence-no-1.5', 'fence-from-q1', 'fence-no-q3', 'fence-side', 'fence-as-whisker', 'pooled-hides', 'keep-all', 'flag-means-delete', 'flag-means-error', 'invent-data', 'box-length-count', 'box-hides-shape', 'compare-center-only', 'overlap-ignored'] }
};

// ---------------------------------------------------------------- figures (drawn only when the question is shown)
const KEY = [8, 4, '84 passes'];
const weekdayStem = () => stemplotTable(WD, { key: KEY, label: `The ${WD.length} weekdays, with the strange Tuesday listed apart as HI.`, hi: 200 });
const stemOf = (list, label) => () => stemplotTable(list, { key: [Math.floor(list[0] / 10), list[0] % 10, `${list[0]} passes`], label });
const cumOf = (h, label) => () => cumulativePlot([50, 100, 150, 200, 250].map((b, i) => ({ below: b, percent: h[i] })), { lo: 0, hi: 250, step: 50, axis: 'Passes per day', unit: 'passes', label });
const histOf = counts => () => histogramPlot([{ label: 'Days', values: counts.flatMap((k, i) => Array(k).fill(20 * i + 10)) }], { lo: 0, hi: 20 * counts.length, w: 20, axis: 'Passes per day (bins of 20)', countAxis: 'Days', unit: 'passes' });

// ================================================================ Lesson 1: The Log
const P1 = counter(40, 12, 0), SAT1 = WEEKS[0][5];
const L1 = {
  'l-stat': m('statistical-question', B, 'Tick every statistical question: one whose answer comes from data that vary.', [
    ['How many passes does North Gate get on a weekday?', 'ok'], ['Do weekend days get more passes than weekdays?', 'ok'], ['How many passes were logged on the first Monday?', 'fixed-answer', 'That’s one number in the log. It doesn’t vary.'], ['How many days does the log cover?', 'fixed-answer', `Count them once and you’re done: ${LOG.length}.`]],
    ['Would you expect different days to give different answers?', 'A fact you can look up once isn’t statistical.', 'Two of the four ask about many days.'], 'Counts vary from day to day, so the weekday question and the weekend question need a whole set of data. The other two have one fixed answer.'),
  'l-fix': c('statistical-question', I, 'Ines asks, “Is North Gate busy?” Which version is a clear statistical question?', [
    ['How many passes does North Gate get on a typical summer day?', 'ok'], ['Is North Gate really busy?', 'vague-question', 'The word “busy” still isn’t defined, so no data could answer it.'], ['How many passes did North Gate get last Saturday?', 'fixed-answer', 'That has one fixed answer.'], ['Why is North Gate so busy?', 'vague-question', 'It assumes the answer, and counts alone can’t say why.']],
    ['What would you measure?', 'It needs a variable, a place and a time.', '“Passes”, “North Gate”, “a summer day”.'], 'It names the variable (passes), the place and the time, and its answer varies from day to day.'),
  'l-ind': c('individuals-and-variables', B, 'In the counter’s log, each row holds one date, its weather and its count. Who or what are the individuals?', [
    ['The days', 'ok'], ['The riders', 'people-as-individuals', 'No row describes a rider. Each row describes a day.'], ['The counts', 'variable-as-individual', 'The count is a variable: something recorded about each day.'], ['The counter', 'variable-as-individual', 'The counter collected the data. The rows describe days.']],
    ['What does one row describe?', 'A row isn’t a person here.', 'Each row is one date.'], `One row is one day, so the individuals are the ${LOG.length} days.`),
  'l-ind2': c('individuals-and-variables', B, 'In the trailhead survey, each row holds one visitor’s main activity, age and hours on the trail. What are the individuals?', [
    ['The visitors surveyed', 'ok'], ['The activities', 'variable-as-individual', 'Activity is a variable recorded about each visitor.'], ['The days the survey ran', 'context-missing', 'That’s when the data were collected, not what a row describes.'], ['Everyone who uses the trail', 'people-as-individuals', 'Only the visitors who were asked are in the data.']],
    ['Again, read one row.', 'The same trailhead can have data sets with different individuals.', 'One row is one person who was asked.'], 'One row is one surveyed visitor. The same place, but different individuals from the log.'),
  'l-cat': m('categorical-or-quantitative', B, 'The log’s columns are Day of the week, Weather, High temperature (°F), Passes and Site code. Tick every categorical one.', [
    ['Day of the week', 'ok'], ['Weather (dry, showers, heavy rain)', 'ok'], ['High temperature (°F)', 'number-means-quantitative', 'A temperature is a measurement, and an average temperature makes sense.'], ['Passes', 'number-means-quantitative', 'A count is quantitative.'], ['Site code (1 = Mill Creek, 2 = North Gate)', 'ok']],
    ['Would an average of the column mean anything?', 'Numbers can be used as names.', 'Three columns only sort days into groups.'], 'Day, weather and site code put each day in a group. Temperature and passes are amounts you could average.'),
  'l-site': c('categorical-or-quantitative', I, 'Site code is written as a number. Why is it still categorical?', [
    ['The number is a label: an average site code of 1.5 means nothing.', 'ok'], ['It has only two values.', 'number-means-quantitative', 'A count can have only two values and still be quantitative.'], ['It’s a whole number.', 'number-means-quantitative', 'Counts are whole numbers too, and they’re quantitative.'], ['It isn’t categorical: it’s a number.', 'number-means-quantitative', 'Ask whether doing arithmetic with it makes sense.']],
    ['What would “average site code” tell you?', 'A code names a place.', 'Labels can be digits.'], 'The code names a trailhead. Arithmetic with it is meaningless, and that’s the test.'),
  'l-pass': n('data-context', I, 'One morning 40 riders go out and back past the counter, and 12 ride through once. Nobody is missed. How many passes does it log?', P1.passes, 0, 'passes',
    ['Out and back passes the counter twice.', '40 × 2, then the 12.', '80 + 12.'], `40 × 2 + 12 = ${P1.passes} passes by ${P1.people} people. The counter counts passes, not people (F6).`,
    [tr(P1.people, 'passes-as-people', 'That’s people. The 40 riders each pass twice.'), tr(2 * P1.people, 'passes-as-people', 'Only the out-and-back riders pass twice.')]),
  'l-people': n('data-context', A, `The first Saturday logged ${SAT1} passes. If every visitor went out and back, how many visits was that?`, SAT1 / 2, 0, 'visits',
    ['Each visit makes two passes.', `Work backward from ${SAT1}.`, `${SAT1} ÷ 2.`], `${SAT1} ÷ 2 = ${SAT1 / 2} visits. Real trail programs make the same estimate where most traffic is out and back (F12).`,
    [tr(2 * SAT1, 'passes-as-people', 'Doubling goes the wrong way: each visit already made two passes.'), tr(SAT1, 'passes-as-people', 'That’s passes. Each visit made two.')]),
  'l-context': c('data-context', I, 'Someone compares North Gate’s June counts with Mill Creek’s October counts and says North Gate is the busier trail. What part of the context makes that unfair?', [
    ['When the data were collected', 'ok'], ['Who collected the data', 'context-missing', 'The same crew could run both counters and the comparison would still be unfair.'], ['What was counted', 'context-missing', 'Both counters log passes.'], ['Nothing: the bigger number wins', 'context-missing', 'A number without its context can’t be compared.']],
    ['Who, what, when, where, how: which one differs here, and would change the count?', 'June and October aren’t alike.', 'It’s the time of year.'], 'Both count passes, but in different seasons. The gap could be the month and not the trail.'),
  'kc-l-1': c('statistical-question', B, 'Which one is a statistical question?', [
    ['How long do visitors spend on the trail?', 'ok'], ['How long is the trail?', 'fixed-answer', 'The trail has one length.'], ['What time does the gate open?', 'fixed-answer', 'One posted time.'], ['How many counters does the association own?', 'fixed-answer', 'One number, counted once.']],
    ['Which answer varies?', 'Think of asking many visitors.', 'Visits have different lengths.'], 'Visit length varies from visitor to visitor. The others have one answer each.'),
  'kc-l-2': m('categorical-or-quantitative', I, 'A survey records Home ZIP code, Age, First visit (yes or no), Hours on the trail and Main activity. Tick every categorical variable.', [
    ['Home ZIP code', 'ok'], ['Age', 'number-means-quantitative', 'An average age makes sense, so it’s quantitative.'], ['First visit', 'ok'], ['Hours on the trail', 'number-means-quantitative', 'Hours are an amount.'], ['Main activity', 'ok']],
    ['Which could you average?', 'A ZIP code names a place.', 'Three of the five are categories.'], 'ZIP code, first visit and activity sort people into groups. Age and hours are amounts.'),
  'kc-l-3': c('individuals-and-variables', I, 'The counter also makes an hourly log: one row per hour, with the passes in that hour. What are the individuals in that data set?', [
    ['The hours', 'ok'], ['The days', 'variable-as-individual', 'That was the daily log. Here one row is one hour.'], ['The passes', 'variable-as-individual', 'Passes are the variable.'], ['The riders', 'people-as-individuals', 'No row describes a person.']],
    ['Read one row.', 'The same counter, summed differently.', 'One row is one hour.'], 'The individuals are whatever one row describes: here, an hour.')
};

// ================================================================ Lesson 2: Who's Out There
const [NB, NH, ND] = NORTH, [CB, CHK, CD, CR] = CREEK;
const L2 = {
  'w-rel': f('frequency-tables', B, `North Gate’s survey asked ${N_TOTAL} visitors: ${NB} were mountain biking and ${NH} were hiking or walking. Find each relative frequency, as a percent.`,
    [['Mountain biking', pct(NB, N_TOTAL), 0.06, '%', [tr(NB, 'count-not-percent', `That’s the count. Divide by the ${N_TOTAL} asked.`)]], ['Hiking or walking', pct(NH, N_TOTAL), 0.06, '%', [tr(NH, 'count-not-percent', `That’s the count. Divide by the ${N_TOTAL} asked.`)]]],
    ['Relative frequency = count ÷ total.', `The total is ${N_TOTAL}.`, `${NB} ÷ ${N_TOTAL} and ${NH} ÷ ${N_TOTAL}.`], `${NB} ÷ ${N_TOTAL} = ${R(pct(NB, N_TOTAL))}%. ${NH} ÷ ${N_TOTAL} = ${R(pct(NH, N_TOTAL))}%.`),
  'w-creek': n('frequency-tables', B, `At Mill Creek, ${CHK} of the ${C_TOTAL} visitors asked were hiking or walking. What percent is that?`, pct(CHK, C_TOTAL), 0.06, '%',
    ['Use Mill Creek’s own total.', `${CHK} ÷ ${C_TOTAL}.`, `${R(CHK / C_TOTAL, 3)} as a percent.`], `${CHK} ÷ ${C_TOTAL} = ${R(CHK / C_TOTAL, 3)} = ${R(pct(CHK, C_TOTAL))}%.`,
    [tr(CHK, 'count-not-percent', 'That’s the count, not the percent.'), tr(Math.round(10 * pct(CHK, N_TOTAL + C_TOTAL)) / 10, 'wrong-whole', `You divided by both surveys together. Use Mill Creek’s ${C_TOTAL}.`), tr(pct(CHK, N_TOTAL), 'wrong-whole', `You divided by North Gate’s ${N_TOTAL}. Use Mill Creek’s ${C_TOTAL}.`)]),
  'w-table': f('frequency-tables', I, `Complete Mill Creek’s relative frequency table: ${CD} were dog walking and ${CR} were running, out of ${C_TOTAL}.`,
    [['Dog walking', pct(CD, C_TOTAL), 0.06, '%', [tr(CD, 'count-not-percent', 'That’s the count.'), tr(pct(CD, N_TOTAL), 'wrong-whole', `You divided by North Gate’s ${N_TOTAL}.`)]], ['Running', pct(CR, C_TOTAL), 0.06, '%', [tr(CR, 'count-not-percent', 'That’s the count.'), tr(pct(CR, N_TOTAL), 'wrong-whole', `You divided by North Gate’s ${N_TOTAL}.`)]]],
    [`Each count ÷ ${C_TOTAL}.`, `${CD} ÷ ${C_TOTAL} is one fifth.`, `${CR} ÷ ${C_TOTAL} is one twentieth.`], `${CD} ÷ ${C_TOTAL} = ${R(pct(CD, C_TOTAL))}%, and ${CR} ÷ ${C_TOTAL} = ${R(pct(CR, C_TOTAL))}%. With ${R(pct(CB, C_TOTAL))}%, ${R(pct(CHK, C_TOTAL))}% and ${R(pct(CREEK[4], C_TOTAL))}%, the column adds to ${R(K.sum(CREEK.map(x => pct(x, C_TOTAL))))}%.`),
  'w-bar': n('bar-charts', B, `You draw Mill Creek’s relative frequency bar chart. ${CB} of ${C_TOTAL} were mountain biking. How tall is that bar, in percent?`, pct(CB, C_TOTAL), 0.06, '%',
    ['The axis shows percents.', `${CB} ÷ ${C_TOTAL}.`, 'A little over a third.'], `${CB} ÷ ${C_TOTAL} = ${R(pct(CB, C_TOTAL))}%, so the bar reaches ${R(pct(CB, C_TOTAL))} on the percent axis.`,
    [tr(CB, 'count-not-percent', 'A relative frequency axis shows percents, not counts.'), tr(pct(CB, N_TOTAL), 'wrong-whole', `Use Mill Creek’s total, ${C_TOTAL}.`)]),
  'w-compare': c('compare-relative-frequency', I, `North Gate’s survey found ${NH} hikers and Mill Creek’s found ${CHK}. At which trailhead are hikers a bigger share of visitors?`, [
    [`Mill Creek: ${R(pct(CHK, C_TOTAL))}% against ${R(pct(NH, N_TOTAL))}%`, 'ok'], [`North Gate: ${NH} is more than ${CHK}`, 'compare-counts', `North Gate asked ${N_TOTAL} people and Mill Creek ${C_TOTAL}. Compare percents.`], ['They’re the same', 'compare-counts', 'Work out each percent first.'], ['You can’t compare two surveys of different sizes', 'compare-counts', 'You can: that’s what relative frequency is for.']],
    ['The surveys had different totals.', 'Use the two percents you found.', `${NH} ÷ ${N_TOTAL} and ${CHK} ÷ ${C_TOTAL}.`], `${CHK} ÷ ${C_TOTAL} = ${R(pct(CHK, C_TOTAL))}% is more than ${NH} ÷ ${N_TOTAL} = ${R(pct(NH, N_TOTAL))}%. North Gate’s bigger count comes from asking more people.`),
  'w-order': c('bar-charts', I, 'A volunteer says Mill Creek’s bar chart is “skewed to the right”. What’s wrong?', [
    ['The categories have no order, so the bars could be drawn in any order.', 'ok'], ['It’s skewed to the left.', 'shape-of-categories', 'Shape words don’t apply to categories at all.'], ['There are too few bars to tell.', 'shape-of-categories', 'More categories wouldn’t help: they’d still have no order.'], ['Nothing: the tall bars are on the left.', 'shape-of-categories', 'Swap two bars and the “shape” changes, though the data didn’t.']],
    ['Could you swap two bars?', 'Dog walking isn’t “more” than running.', 'Shape needs a number line.'], 'Skew describes data on a number line. Activities can be listed in any order.'),
  'w-axis': n('misleading-graphs', I, 'A flyer shows last summer’s average of 100 passes a day and this summer’s 110. Its axis starts at 90. How many times as tall is the second bar as the first?', (110 - 90) / (100 - 90), 0.02, 'times',
    ['Bars are drawn up from 90.', 'Their heights are 10 and 20.', '20 ÷ 10.'], `110 − 90 = 20 and 100 − 90 = 10, so the second bar is drawn ${(110 - 90) / (100 - 90)} times as tall.`,
    [tr(110 / 100, 'axis-not-zero', 'That’s the true ratio. The flyer draws only the part above 90.'), tr(110 - 100, 'axis-not-zero', 'That’s the difference. Compare the two drawn heights.')]),
  'w-true': n('misleading-graphs', I, 'What was the true percent increase, from 100 passes a day to 110?', pct(110 - 100, 100), 0.06, '%',
    ['Change ÷ the starting value.', '(110 − 100) ÷ 100.', '10 ÷ 100.'], `10 ÷ 100 = ${pct(10, 100)}%. The flyer makes a 10% rise look like a doubling.`,
    [tr(pct(110 - 90 - (100 - 90), 100 - 90), 'axis-not-zero', 'That’s how the picture looks. Use the numbers.'), tr(pct(10, 110), 'percent-of-new', 'Divide by the starting value, 100, not the new one.')]),
  'w-fix': m('misleading-graphs', I, 'Tick every change that makes the flyer’s bar chart honest.', [
    ['Start the axis at 0', 'ok'], ['Label the axis “Average passes a day”', 'ok'], ['Make both bars wider', 'axis-not-zero', 'Width doesn’t change the misleading heights.'], ['Use a brighter color for this year', 'axis-not-zero', 'Color draws the eye, but it doesn’t fix the heights.']],
    ['Which change makes the heights match the numbers?', 'A reader also needs to know what’s measured.', 'Two of the four.'], 'With the axis from 0, the bars are 100 and 110 tall, and they look nearly the same, as they should. The label says what was counted.'),
  'w-picto': n('misleading-graphs', A, 'Another flyer shows “twice as many riders” with a bike icon drawn twice as tall and twice as wide. How many times as much area does the big icon cover?', 2 * 2, 0.02, 'times',
    ['Area grows with height and width.', '2 times one way, 2 times the other.', '2 × 2.'], `2 × 2 = ${2 * 2} times the area, so a doubling looks like four times as many. Repeat the same icon instead.`, [tr(2, 'area-doubles', 'That’s the height. The width doubled too.')]),
  'w-over100': c('frequency-tables', A, 'Another survey question says “tick every activity you did today”. Its percents add to 150%. What’s the best explanation?', [
    ['Some visitors ticked more than one activity.', 'ok'], ['The arithmetic must be wrong.', 'must-be-100', 'Percents add to 100 only when each person is in exactly one category.'], ['More than 100% of visitors answered.', 'must-be-100', 'Nobody answers twice. They can tick twice.'], ['The sample was too big.', 'must-be-100', 'Sample size doesn’t change what percents add to.']],
    ['Can one person be in two categories?', '“Main activity” allowed one answer.', '“Every activity” allows several.'], 'Each percent is out of all visitors, and one visitor can be counted in several rows.'),
  'kc-w-1': n('frequency-tables', B, '18 of 45 visitors surveyed on a rainy day were walking a dog. What percent?', pct(18, 45), 0.06, '%', ['18 ÷ 45.', 'Simplify: 2 ÷ 5.', '0.4.'], `18 ÷ 45 = 0.4 = ${R(pct(18, 45))}%.`,
    [tr(18, 'count-not-percent', 'That’s the count.'), tr(pct(45, 18), 'wrong-whole', 'Upside down: divide the part by the whole.'), tr(Math.round(10 * pct(18, 45 - 18)) / 10, 'wrong-whole', `Divide by everyone asked (45), not by the others (${45 - 18}).`, 0.2)]),
  'kc-w-2': c('compare-relative-frequency', I, `At North Gate ${R(pct(ND, N_TOTAL))}% of visitors were dog walking (${ND} of ${N_TOTAL}). At Mill Creek it was ${R(pct(CD, C_TOTAL))}% (${CD} of ${C_TOTAL}). Which statement is right?`, [
    ['Dog walking is more common among Mill Creek’s visitors surveyed.', 'ok'], [`Dog walking is more common at North Gate, because ${ND} is more than ${CD}.`, 'compare-counts', 'The totals differ. Compare percents.'], ['Mill Creek has more dog walkers in all.', 'compare-counts', 'A share isn’t a total, and the survey didn’t count everyone.'], ['Nothing can be said.', 'compare-counts', 'Relative frequencies can be compared.']],
    ['Counts or percents?', `The totals are ${N_TOTAL} and ${C_TOTAL}.`, `${R(pct(CD, C_TOTAL))}% against ${R(pct(ND, N_TOTAL))}%.`], `${R(pct(CD, C_TOTAL))}% of Mill Creek’s sample against ${R(pct(ND, N_TOTAL))}% of North Gate’s.`),
  'kc-w-3': c('misleading-graphs', I, 'A bar chart of 300 and 330 passes has an axis from 290 to 340. What does a quick reader wrongly see?', [
    [`The second bar looks ${(330 - 290) / (300 - 290)} times as tall, though the rise is ${pct(30, 300)}%.`, 'ok'], ['The second bar looks shorter.', 'axis-not-zero', 'It’s taller. The question is how much.'], ['The bars look equal.', 'axis-not-zero', 'From 290 they’re 10 and 40 tall.'], ['Nothing: the axis has labels, so it’s fair.', 'axis-not-zero', 'Labels help careful readers, but bars are compared by height.']],
    ['Measure each bar from 290.', '10 and 40.', 'The true rise is 30 ÷ 300.'], `Drawn heights 10 and 40 look like ${(330 - 290) / (300 - 290)} times. The true change is 30 ÷ 300 = ${pct(30, 300)}%.`)
};

// ================================================================ Lesson 3: The Shape of a Season
const nineties = WDC.filter(x => x >= 90 && x <= 99), below100 = WD.filter(x => x < 100), logBins = K.histogram(LOG, 0, 500, 50).map(b => b.count);
const SQ = K.quartiles(SEASONC), cumP = SEASON_CUM.map(x => x.percent), cumN = SEASON_CUM.map(x => x.count);
const L3 = {
  's-stem': n('dot-and-stem-plots', B, 'In the weekday stemplot, the key says 8 | 4 means 84 passes. What count is the leaf 6 on the stem 10?', 10 * 10 + 6, 0, 'passes',
    ['Read the stem, then the leaf.', 'Stem 10, leaf 6.', 'Write them side by side.'], `10 | 6 means ${10 * 10 + 6} passes.`,
    [tr(10 + 6, 'stem-leaf', 'The stem is written first, not added.'), tr(60, 'stem-leaf', 'The stem is 10 and the leaf is 6.'), tr(10.6, 'stem-leaf', 'Check the key: 8 | 4 is 84, not 8.4.')], { figure: weekdayStem }),
  's-stem-n': n('dot-and-stem-plots', B, 'How many weekdays had a count in the 90s?', nineties.length, 0, 'days',
    ['Find the stem 9.', 'Each leaf is one day.', `Count the leaves ${nineties.map(x => x % 10).join(', ')}.`], `The stem 9 has ${nineties.length} leaves, so ${nineties.length} days.`, [tr(9, 'stem-leaf', 'That’s the stem, or the last leaf. Count the leaves.')], { figure: weekdayStem }),
  's-dot': n('dot-and-stem-plots', B, 'On the dot plot of all 20 weekdays, how many days had fewer than 100 passes?', below100.length, 0, 'days',
    ['Each dot is one day.', 'Count the dots to the left of 100.', `${Math.min(...WD)}, then the 70s, 80s and 90s.`], `${K.sorted(below100).join(', ')}: ${below100.length} days, half the weekdays.`,
    [tr(below100.length - 1, 'gap-dropped', `Don’t miss the dot far to the left, at ${Math.min(...WD)}.`)],
    { figure: () => dotPlot(WD, { lo: 0, hi: 450, step: 50, axis: 'Passes per weekday', unit: 'passes', label: 'All 20 weekdays in the log.' }) }),
  's-gap': c('dot-and-stem-plots', I, 'The weekday stemplot keeps the stems 5 and 6, though they have no leaves. Why?', [
    [`To show the gap between ${Math.min(...WD)} and the other days`, 'ok'], ['Those days’ data were lost', 'gap-dropped', 'No days are missing. No weekday had a count in the 50s or 60s.'], ['To make the plot look longer', 'gap-dropped', 'Stems are a scale, like a ruler. Leaving some out bends it.'], ['They should be removed', 'gap-dropped', `Without them, ${Math.min(...WD)} would look close to the 70s.`]],
    ['What would the plot look like without them?', 'Stems are a number line.', `Where does ${Math.min(...WD)} sit?`], `Stems are a scale. Keeping empty ones shows how far ${Math.min(...WD)} is from the rest.`),
  's-bins': f('histograms', I, `Sort the ${LOG.length} days into bins of 50. Each bin includes its left edge but not its right. How many days are in each?`,
    [['50 up to 100', logBins[1], 0, 'days', [tr(logBins[1] + 1, 'bin-edge', `${Math.min(...LOG)} is below 50, so it has its own bin.`)]], ['100 up to 150', logBins[2], 0, 'days', [tr(logBins[2] - 1, 'bin-edge', 'Don’t miss 148, a weekend day.')]], ['150 up to 200', logBins[3], 0, 'days', [tr(logBins[3] + 1, 'bin-edge', '148 is below 150.')]], ['200 up to 250', logBins[4], 0, 'days']],
    ['A count of 100 goes in the bin that starts at 100.', 'Use the sorted list.', '148 is a weekend day, and it belongs in 100 up to 150.'], `From the sorted log: ${logBins.slice(1, 5).join(', ')}. The rest are ${Math.min(...LOG)}, ${WEB} and ${Math.max(...LOG)}, so all ${LOG.length} are counted.`),
  's-width': c('histograms', I, 'The season’s histogram shows one tall lump with bins of 100. With bins of 25 it shows two peaks, near 100 and near 190. What should you conclude?', [
    ['There may be two kinds of day, and the wide bins hid it.', 'ok'], ['The narrow bins changed the data.', 'bin-width-truth', 'The same 100 days are in both. Only the picture changed.'], ['The widest bins are always the most accurate.', 'bin-width-truth', 'Wide bins smooth, but they can hide a real gap.'], ['One of the histograms has a mistake.', 'bin-width-truth', 'Both are right. Try several widths before you describe a shape.']],
    ['Did the data change?', 'What do the two peaks have in common with the calendar?', 'Weekdays near 100, weekends near 190.'], 'Same data, two pictures. Two peaks usually mean two groups mixed together: here, weekdays and weekends.'),
  's-shape': c('describe-distribution', I, 'A histogram of one trail’s visit lengths has a tall peak near 1 hour and a long tail out to 6 hours. What’s its shape?', [
    ['Skewed right', 'ok'], ['Skewed left', 'tail-side', 'Skew is named for the side of the long tail, not the peak.'], ['Roughly symmetric', 'tail-side', 'One side stretches much farther.'], ['Two peaks', 'tail-side', 'There’s only one peak.']],
    ['Find the long tail.', 'It stretches toward the big values.', 'Skew is named for the tail.'], 'The tail stretches to the right, toward long visits, so it’s skewed right.'),
  's-cum': n('cumulative-graphs', B, `On the season’s cumulative graph, the height at 100 passes is ${R(cumP[1])}%. The graph covers ${SEASONC.length} days. How many of them had fewer than 100 passes?`, cumN[1], 0, 'days',
    ['The height is the percent of days below that count.', `${R(cumP[1])}% of the days in the graph.`, `The graph covers ${SEASONC.length} days.`], `${R(cumP[1])}% of ${SEASONC.length} days is ${cumN[1]} days.`,
    [tr(SEASONC.length - cumN[1], 'cum-as-above', 'That’s the days with 100 or more.'), tr(100, 'cum-as-count', '100 is the count on the axis. Read the height.')]),
  's-cum2': n('cumulative-graphs', I, `The graph’s height is ${R(cumP[1])}% at 100 passes and ${R(cumP[3])}% at 200. What percent of days had from 100 up to 200 passes?`, cumP[3] - cumP[1], 0.06, '%',
    [`${R(cumP[3])}% of days are below 200.`, `That includes the ${R(cumP[1])}% below 100.`, 'Subtract.'], `${R(cumP[3])}% − ${R(cumP[1])}% = ${R(cumP[3] - cumP[1])}%.`,
    [tr(cumP[3], 'cum-not-subtracted', 'That’s everything below 200, including the days below 100.'), tr(cumP[3] + cumP[1], 'cum-not-subtracted', 'Subtract the two heights. Don’t add them.')]),
  's-cum3': n('cumulative-graphs', A, `Ines calls any day with 200 or more passes a “busy day”. The graph’s height at 200 is ${R(cumP[3])}%. What percent of days were busy?`, 100 - cumP[3], 0.06, '%',
    [`${R(cumP[3])}% are below 200.`, 'The rest are 200 or more.', `100 − ${R(cumP[3])}.`], `100% − ${R(cumP[3])}% = ${R(100 - cumP[3])}%: ${SEASONC.length - cumN[3]} days of the ${SEASONC.length}.`, [tr(cumP[3], 'cum-as-above', 'That’s the days that weren’t busy.')]),
  's-describe': m('describe-distribution', A, `Tick every sentence that belongs in a full description of the season’s ${SEASONC.length} days in the graph (median ${R(SQ.q2)}, middle half from ${R(SQ.q1)} to ${R(SQ.q3)}).`, [
    ['The distribution has two peaks, near 100 and near 190 passes.', 'ok'], [`A typical day had about ${R(SQ.q2)} passes.`, 'ok'], [`The middle half of days had from ${R(SQ.q1)} to ${R(SQ.q3)} passes.`, 'ok'], [`One day, at ${Math.max(...SEASONC)} passes, stands far above the rest.`, 'ok'], ['The trail is too busy.', 'description-not-opinion', 'That’s a judgment. A description says what the data show.'], ['The counts are skewed because of the weather.', 'description-not-opinion', 'The graph can’t tell you why.']],
    ['Shape, center, spread, unusual features.', 'Each with its units, in context.', 'Leave out causes and opinions.'], `Shape (two peaks), center (${R(SQ.q2)}), spread (${R(SQ.q1)} to ${R(SQ.q3)}) and the unusual day (${Math.max(...SEASONC)}), all about passes per day.`),
  'kc-s-1': c('describe-distribution', B, 'Most days at a trailhead have 60 to 80 passes, but a few have as few as 10. What’s the shape?', [
    ['Skewed left', 'ok'], ['Skewed right', 'tail-side', 'The long tail is toward the small counts, on the left.'], ['Roughly symmetric', 'tail-side', 'The low days stretch much farther than the high ones.'], ['Two peaks', 'tail-side', 'A few low days make a tail, not a second peak.']],
    ['Where’s the long tail?', 'Toward 10.', 'Small values are on the left.'], 'The tail stretches left, toward the few quiet days.'),
  'kc-s-2': n('cumulative-graphs', I, 'On another trail’s cumulative graph the height is 22% at 40 passes and 70% at 80. What percent of days had from 40 up to 80 passes?', 70 - 22, 0.06, '%', ['Below 80, less below 40.', '70 − 22.', 'Subtract.'], `70% − 22% = ${70 - 22}%.`,
    [tr(70, 'cum-not-subtracted', 'That includes the days below 40.'), tr(70 + 22, 'cum-not-subtracted', 'Subtract, don’t add.')]),
  'kc-s-3': c('histograms', B, 'Ines wants to read every single day’s exact count from the graph. Which display lets her?', [
    ['A stemplot', 'ok'], ['A histogram', 'bin-width-truth', 'A histogram shows how many days fall in each bin, not their values.'], ['A box plot', 'bin-width-truth', 'A box plot shows five numbers.'], ['A cumulative graph', 'cum-as-count', 'It shows percents below each count.']],
    ['Which one keeps the digits?', 'Bins hide exact values.', 'Stem and leaf.'], 'A stemplot keeps every value: stem and leaf together are the count.')
};

// ================================================================ Lesson 4: A Typical Day
const WEs = K.sorted(WE), qWE = K.quartiles(WE), W3m = K.mean(W3), W3dev = W3.map(x => x - W3m);
const six = [64, 70, 71, 77, 82, 98], five = [90, 95, 100, 105, 110];
const L4 = {
  't-mean': n('mean-and-median', B, `Week 3’s weekday counts were ${W3.join(', ')}. Find the mean.`, W3m, 0.06, 'passes', ['Add the five counts.', `The total is ${K.sum(W3)}.`, `${K.sum(W3)} ÷ 5.`], `${K.sum(W3)} ÷ 5 = ${R(W3m)} passes a day.`,
    [tr(K.median(W3), 'mean-median-swap', 'That’s the median, the middle value.'), tr(K.sum(W3), 'sum-not-mean', 'That’s the total. Divide by 5.')]),
  't-median': n('mean-and-median', B, `Week 1’s weekday counts, Monday to Friday, were ${W1.join(', ')}. Find the median.`, K.median(W1), 0, 'passes', ['Put them in order first.', `${K.sorted(W1).join(', ')}.`, 'The third of five.'], `In order: ${K.sorted(W1).join(', ')}. The middle one is ${K.median(W1)}.`,
    [tr(W1[2], 'unsorted', 'That’s Wednesday, the middle of the week. Sort the counts first.'), tr(K.mean(W1), 'mean-median-swap', 'That’s the mean.')]),
  't-spread': f('iqr-and-range', I, `The 8 weekend counts in order: ${WEs.join(', ')}. Find the range and the IQR (median of halves).`,
    [['Range', K.range(WE), 0, 'passes', [tr(qWE.iqr, 'range-as-iqr', 'That’s the IQR.')]], ['IQR', qWE.iqr, 0.06, 'passes', [tr(K.range(WE), 'range-as-iqr', 'That’s the range. The IQR is the width of the middle half.'), tr(WEs[6] - WEs[2], 'quartile-position', 'Q1 and Q3 are medians of each half, so average the two middle values.')]]],
    ['Range = maximum − minimum.', `Q1 is the median of ${WEs.slice(0, 4).join(', ')}, and Q3 of the upper four.`, `Q1 = ${R(qWE.q1)} and Q3 = ${R(qWE.q3)}.`], `${WEs[7]} − ${WEs[0]} = ${K.range(WE)}. Q3 − Q1 = ${R(qWE.q3)} − ${R(qWE.q1)} = ${R(qWE.iqr)}. One event day sets the range but hardly touches the IQR.`),
  't-iqr': c('iqr-and-range', B, `The weekdays have an IQR of ${R(K.iqr(WD))} passes. What does that say?`, [
    [`The middle half of the weekday counts spans ${R(K.iqr(WD))} passes.`, 'ok'], [`Every weekday was within ${R(K.iqr(WD))} passes of the median.`, 'range-as-iqr', `Only the middle half is inside the box. The quietest weekday had ${Math.min(...WD)}.`], [`The busiest weekday had ${R(K.iqr(WD))} more passes than the quietest.`, 'range-as-iqr', 'That would be the range.'], [`Half of the weekdays had ${R(K.iqr(WD))} passes.`, 'range-as-iqr', 'It’s a width, not a count of passes on a day.']],
    ['IQR = Q3 − Q1.', 'How much of the data is between Q1 and Q3?', 'Half of it: the middle half.'], 'Q1 and Q3 cut off the lowest and highest quarters. The IQR is the width of the half between them.'),
  't-dev': n('standard-deviation', B, `Week 3’s mean was ${R(W3m)}. What is Friday’s deviation from the mean? (Friday had ${W3[4]} passes.)`, W3[4] - W3m, 0, 'passes', ['Deviation = value − mean.', `${W3[4]} − ${R(W3m)}.`, 'It’s above the mean, so it’s positive.'], `${W3[4]} − ${R(W3m)} = ${R(W3[4] - W3m)} passes above the mean.`,
    [tr(W3m - W3[4], 'deviation-order', 'Value minus mean, so a day above the mean is positive.')]),
  't-sd': n('standard-deviation', I, `Week 3’s deviations are ${W3dev.map(x => R(x)).join(', ')}. Find the sample standard deviation, to 1 decimal place.`, sd(W3), 0.06, 'passes',
    [`Square each deviation and add: ${W3dev.map(x => R(x * x)).join(' + ')}.`, `Divide ${R(ss(W3))} by n − 1 = 4.`, `Take the square root of ${R(ss(W3) / 4)}.`], `${R(ss(W3))} ÷ 4 = ${R(ss(W3) / 4)}, and √${R(ss(W3) / 4)} ≈ ${R(sd(W3), 1)} passes.`,
    [tr(ss(W3) / 4, 'variance-not-root', 'That’s the variance. Take its square root.'), tr(popSd(W3), 'divide-by-n', 'You divided by 5. For a sample, divide by n − 1 = 4.'), tr(K.mean(W3dev.map(Math.abs)), 'average-deviation', 'That’s the mean distance from the mean. Standard deviation squares first, then takes a root.')]),
  't-sd4': n('standard-deviation', I, `Leave out week 4’s strange Tuesday for a moment. The other four weekdays were ${W4C.join(', ')}. Their mean is ${R(K.mean(W4C))}. Find the sample standard deviation, to 2 decimal places.`, sd(W4C), 0.06, 'passes',
    [`Deviations: ${W4C.map(x => R(x - K.mean(W4C))).join(', ')}.`, `Squares add to ${R(ss(W4C))}.`, `${R(ss(W4C))} ÷ 3, then the square root.`], `${W4C.map(x => R((x - K.mean(W4C)) ** 2)).join(' + ')} = ${R(ss(W4C))}. ${R(ss(W4C))} ÷ 3 = ${R(ss(W4C) / 3)}, and √${R(ss(W4C) / 3)} ≈ ${R(sd(W4C))}.`,
    [tr(ss(W4C) / 3, 'variance-not-root', 'That’s the variance. Take its square root.'), tr(popSd(W4C), 'divide-by-n', 'Divide by n − 1 = 3, not 4.')]),
  't-sd-mean': c('standard-deviation', I, `Week 3’s standard deviation was about ${R(sd(W3), 1)} passes. What does that say?`, [
    [`Weekday counts that week were typically about ${R(sd(W3), 0)} passes away from the mean.`, 'ok'], [`Every day was within ${R(sd(W3), 0)} passes of the mean.`, 'sd-as-range', `Monday was ${R(-W3dev[0])} below. It’s a typical distance, not a limit.`], [`The busiest day had ${R(sd(W3), 0)} more passes than the quietest.`, 'sd-as-range', `That would be the range, which was ${K.range(W3)}.`], [`Counts went up by ${R(sd(W3), 0)} a day.`, 'sd-as-range', 'It measures spread, not a trend.']],
    ['It’s a kind of average distance.', 'Distance from what?', 'From the mean.'], 'The standard deviation is a typical distance from the mean, in the data’s own units.'),
  't-resist': f('resistance', I, `Now put Tuesday back into week 4: ${W4.join(', ')}. Find the mean and the median.`,
    [['Mean', K.mean(W4), 0.06, 'passes', [tr(K.mean(W4C), 'left-out-value', `That’s without Tuesday. Include ${WEB}.`), tr(K.median(W4), 'mean-median-swap', 'That’s the median.')]], ['Median', K.median(W4), 0, 'passes', [tr(K.mean(W4), 'mean-median-swap', 'That’s the mean.'), tr(W4[3], 'unsorted', 'Check the order: sort all five first.')]]],
    [`Total: ${K.sum(W4)}.`, `Sort: ${K.sorted(W4).join(', ')}.`, `${K.sum(W4)} ÷ 5, and the third value.`], `Mean ${K.sum(W4)} ÷ 5 = ${R(K.mean(W4))}. Median ${K.median(W4)}. Without Tuesday they were ${R(K.mean(W4C))} and ${R(K.median(W4C))}: the mean jumped by ${R(K.mean(W4) - K.mean(W4C))} and the median by ${R(K.median(W4) - K.median(W4C))}.`),
  't-which': m('resistance', I, `One day of ${WEB} joins a week of ordinary days. Tick every measure it can change a lot.`, [
    ['Mean', 'ok'], ['Standard deviation', 'ok'], ['Range', 'ok'], ['Median', 'resist-mean', `The median only cares about order. It moved by ${R(K.median(W4) - K.median(W4C))}.`], ['IQR of the 20 weekdays', 'resist-mean', `It’s the width of the middle half: ${R(K.iqr(WD))} with the day, ${R(K.iqr(WDC))} without.`]],
    ['Which are calculated from every value’s size?', 'Which use only the order?', 'Three aren’t resistant.'], 'Mean, standard deviation and range use the extreme value itself. Median and IQR depend on position, so they’re resistant.'),
  't-skew': c('mean-and-median', I, 'A trail’s daily counts are strongly skewed right. Which is true?', [
    ['The mean is larger than the median.', 'ok'], ['The median is larger than the mean.', 'mean-median-swap', 'The long right tail pulls the mean up.'], ['They’re equal.', 'mean-median-swap', 'That’s for symmetric data.'], ['You can’t tell without the data.', 'mean-median-swap', 'For a strong skew, the tail pulls the mean toward it.']],
    ['Which one follows the tail?', 'The tail is on the right.', 'Large values pull the mean.'], 'The mean is pulled toward the long tail, so it sits above the median.'),
  't-choose': c('choose-measures', I, 'Ines wants one center and one spread for the whole season, with the event day included. Which pair?', [
    ['Median and IQR', 'ok'], ['Mean and standard deviation', 'choose-by-habit', `One day of ${Math.max(...SEASONC)} and a long right side pull both.`], ['Mean and range', 'choose-by-habit', 'Both depend on the extreme day.'], ['Median and standard deviation', 'choose-by-habit', 'Use a matching pair: the standard deviation measures distance from the mean.']],
    ['Is the distribution symmetric?', 'Which measures are resistant?', 'Choose a matching pair.'], `The season isn’t symmetric and has an extreme day, so use the resistant pair: median ${R(SQ.q2)}, IQR ${R(SQ.iqr)}. For roughly symmetric data without outliers, use the mean and standard deviation.`),
  't-total': n('resistance', A, `The 20 weekdays average ${R(K.mean(WD), 1)} passes. Take out the ${WEB}. What’s the mean of the other 19, to 1 decimal place?`, K.mean(WDC), 0.06, 'passes',
    ['Total = mean × number of days.', `${R(K.mean(WD), 1)} × 20 = ${R(K.sum(WD))}.`, `(${R(K.sum(WD))} − ${WEB}) ÷ 19.`], `${R(K.sum(WD))} − ${WEB} = ${R(K.sum(WDC))}. ${R(K.sum(WDC))} ÷ 19 ≈ ${R(K.mean(WDC), 1)} passes.`,
    [tr(K.sum(WDC) / 20, 'old-n', 'There are 19 days left, not 20.'), tr(K.sum(WD) / 19, 'left-out-value', `Take the ${WEB} out of the total as well.`)]),
  'kc-t-1': n('mean-and-median', B, `Six days: ${six.slice(0, 5).join(', ')} and ${six[5]} passes. Find the median.`, K.median(six), 0.06, 'passes', ['Six values: there are two in the middle.', `${six[2]} and ${six[3]}.`, 'Average them.'], `(${six[2]} + ${six[3]}) ÷ 2 = ${K.median(six)}.`,
    [tr(K.mean(six), 'mean-median-swap', `That’s the mean, and one of the two middle values. Average ${six[2]} and ${six[3]}.`), tr(six[2], 'quartile-position', 'With six values, average the third and fourth.')]),
  'kc-t-2': n('standard-deviation', I, `Five days: ${five.slice(0, 4).join(', ')} and ${five[4]} passes. Find the sample standard deviation, to 1 decimal place.`, sd(five), 0.06, 'passes',
    [`The mean is ${K.mean(five)}.`, `Squares: ${five.map(x => (x - K.mean(five)) ** 2).join(' + ')} = ${ss(five)}.`, `√(${ss(five)} ÷ 4).`], `${ss(five)} ÷ 4 = ${ss(five) / 4}, and √${ss(five) / 4} ≈ ${R(sd(five), 1)}.`,
    [tr(ss(five) / 4, 'variance-not-root', 'Take the square root.'), tr(popSd(five), 'divide-by-n', 'Divide by n − 1 = 4.'), tr(K.mean(five.map(x => Math.abs(x - K.mean(five)))), 'average-deviation', 'That’s the mean distance. Square first.')]),
  'kc-t-3': c('choose-measures', I, 'A trailhead’s counts are roughly symmetric with no outliers. Which pair describes them best?', [
    ['Mean and standard deviation', 'ok'], ['Mean and IQR', 'choose-by-habit', 'Use a matching pair.'], ['Median and range', 'choose-by-habit', 'The range uses only two days.'], ['Only the median', 'choose-by-habit', 'A center without a spread is half an answer.']],
    ['Is anything pulling the mean?', 'The mean and standard deviation use every value.', 'They go together.'], 'With no skew or outliers, the mean and standard deviation use all of the data and work well.')
};

// ================================================================ Lesson 5: Flag It, Then Find Out
const qWD = K.quartiles(WD), fWD = K.fences(WD), fAll = K.fences(LOG), qC = K.quartiles(WDC), dayHours = WEB - night(HOURS.web);
const kq1 = 60, kq3 = 84, kiqr = kq3 - kq1;
const L5 = {
  'o-five': f('five-number-summary', B, `The 20 weekdays in order: ${K.sorted(WD).join(', ')}. Find Q1, the median and Q3.`,
    [['Q1', qWD.q1, 0.06, 'passes', [tr(K.sorted(WD)[4], 'quartile-position', 'Ten values in the lower half: average the fifth and sixth.')]], ['Median', qWD.q2, 0.06, 'passes'], ['Q3', qWD.q3, 0.06, 'passes', [tr(K.sorted(WD)[14], 'quartile-position', 'Average the fifth and sixth values of the upper half.')]]],
    ['Twenty values: ten in each half.', 'The median is between 99 and 101.', 'Q1 is between 91 and 92, and Q3 between 108 and 110.'], `Q1 = (91 + 92) ÷ 2 = ${R(qWD.q1)}. Median = (99 + 101) ÷ 2 = ${R(qWD.q2)}. Q3 = (108 + 110) ÷ 2 = ${R(qWD.q3)}. With ${qWD.min} and ${qWD.max}, that’s the five-number summary.`),
  'o-fence': f('outlier-rule', I, `Q1 = ${R(qWD.q1)}, Q3 = ${R(qWD.q3)} and IQR = ${R(qWD.iqr)}. Find the lower and upper fences.`,
    [['Lower fence', fWD.lo, 0.06, 'passes', [tr(qWD.q2 - 1.5 * qWD.iqr, 'fence-from-median', 'Start from Q1, not the median.', 0.1), tr(qWD.q1 - qWD.iqr, 'fence-no-1.5', 'Multiply the IQR by 1.5 first.', 0.1)]],
     ['Upper fence', fWD.hi, 0.06, 'passes', [tr(qWD.q2 + 1.5 * qWD.iqr, 'fence-from-median', 'Start from Q3, not the median.', 0.1), tr(qWD.q3 + qWD.iqr, 'fence-no-1.5', 'Multiply the IQR by 1.5 first.', 0.1)]]],
    [`1.5 × ${R(qWD.iqr)} = ${R(1.5 * qWD.iqr)}.`, 'Go down from Q1 and up from Q3.', `${R(qWD.q1)} − ${R(1.5 * qWD.iqr)} and ${R(qWD.q3)} + ${R(1.5 * qWD.iqr)}.`], `${R(qWD.q1)} − ${R(1.5 * qWD.iqr)} = ${R(fWD.lo)}, and ${R(qWD.q3)} + ${R(1.5 * qWD.iqr)} = ${R(fWD.hi)}.`),
  'o-flags': m('outlier-rule', I, `Which weekday counts does the 1.5 × IQR rule flag? The fences are ${R(fWD.lo)} and ${R(fWD.hi)}.`,
    [41, 78, 121, 412].map(v => [String(v), K.flagged(WD).includes(v) ? 'ok' : 'fence-side', `${v} is inside the fences.`]),
    ['Flagged means outside the fences.', `Below ${R(fWD.lo)} or above ${R(fWD.hi)}.`, 'One at each end.'], `${K.flagged(WD)[0]} is below ${R(fWD.lo)}, and ${K.flagged(WD)[1]} is above ${R(fWD.hi)}. The rest are inside.`),
  'o-whisker': n('five-number-summary', I, 'On a box plot that marks outliers as points, where does the weekdays’ right whisker end?', K.whiskers(WD).hi, 0, 'passes',
    [`${WEB} is drawn as a point.`, 'A whisker ends at a real day.', 'The largest count inside the fence.'], `The whisker reaches the largest day that isn’t flagged: ${K.whiskers(WD).hi}.`,
    [tr(fWD.hi, 'fence-as-whisker', `The fence isn’t drawn, and no day had ${R(fWD.hi)} passes.`), tr(WEB, 'fence-as-whisker', `${WEB} is flagged, so it’s a separate point.`)]),
  'o-pooled': c('outlier-rule', A, `Judge all ${LOG.length} days together and the fences are ${R(fAll.lo)} and ${R(fAll.hi)}. The ${Math.min(...WD)} isn’t flagged any more. Why?`, [
    ['Mixing in the weekends spreads out the middle half, so the fences move far apart.', 'ok'], [`${Math.min(...WD)} is normal for a weekday.`, 'pooled-hides', 'Among weekdays it’s flagged. The mixing hid it.'], ['The rule only finds high values.', 'pooled-hides', 'It has a lower fence too.'], [`${LOG.length} days is too many for the rule.`, 'pooled-hides', 'The number of days isn’t the problem. Two groups are.']],
    [`Compare the IQRs: ${R(qWD.iqr)} for weekdays, ${R(K.iqr(LOG))} for all days.`, 'A wider box means wider fences.', 'Two kinds of day are mixed.'], 'Two groups in one data set give a wide box, and unusual days can hide. Compare like with like.'),
  'o-night': n('investigate-outliers', I, `Open the hourly log for the ${WEB} day. From 8 pm to 5 am it logged ${night(HOURS.web)} passes. What percent of the day is that, to 1 decimal place?`, pct(night(HOURS.web), WEB), 0.06, '%',
    ['Part ÷ whole.', `${night(HOURS.web)} ÷ ${WEB}.`, `≈ ${R(night(HOURS.web) / WEB, 4)}.`], `${night(HOURS.web)} ÷ ${WEB} ≈ ${R(pct(night(HOURS.web), WEB), 1)}%. On an ordinary weekday it was ${night(HOURS.typical)} of ${K.sum(HOURS.typical)}, about ${R(pct(night(HOURS.typical), K.sum(HOURS.typical)), 1)}%.`,
    [tr(night(HOURS.web), 'count-not-percent', 'That’s the count.'), tr(pct(night(HOURS.web), dayHours), 'wrong-whole', `Divide by the whole day, ${WEB}.`)]),
  'o-web': c('investigate-outliers', I, `The ${WEB} day has hits all night, and the technician’s note says “spider web across the sensor, cleaned”. What should you do?`, [
    ['Remove the day, and write down why.', 'ok'], ['Keep it: never remove data.', 'keep-all', 'These aren’t passes by people. A known fault has a reason to be removed.'], ['Remove it because it’s an outlier.', 'flag-means-delete', 'Right action, wrong reason. The fault is the reason, not the flag.'], ['Change it to 100, like the other days.', 'invent-data', 'Never replace a value with a guess and call it data.']],
    ['Is it a count of people?', 'What’s the evidence?', 'Say what you removed, and why.'], 'The hourly log and the note show the counter was at fault. Take the day out and report it. Webs have made a real counter give false numbers (F8).'),
  'o-event': c('investigate-outliers', I, `The ${Math.max(...LOG)} day’s hourly log is quiet at night and full from 8 am to 2 pm. The calendar says “Skills fair at North Gate”. What should you do?`, [
    ['Keep it, and mention the event in the report.', 'ok'], ['Remove it: it’s an outlier.', 'flag-means-delete', 'A flag asks a question. Here the answer is that people really came.'], ['Remove it: the counter was broken.', 'flag-means-error', 'Nothing points to a fault. The hours look like a real day.'], ['Keep it and say nothing.', 'keep-all', 'A reader would wonder, so explain it.']],
    ['Did people really pass?', 'Look at the night hours.', 'True data stay, with a note.'], 'Those passes happened, so the day stays. Use the median so it doesn’t distort “typical”, and tell Ines about the fair.'),
  'o-rain': c('investigate-outliers', I, `The ${Math.min(...LOG)} day had heavy rain and an ordinary-looking, quiet hourly log. What should you do?`, [
    ['Keep it: a rainy day is a real day.', 'ok'], ['Remove it: it’s flagged.', 'flag-means-delete', 'Flagged isn’t wrong.'], ['Remove it: rain isn’t typical.', 'flag-means-delete', 'Removing days you don’t like makes the season look better than it was.'], ['Move it to the weekend data.', 'invent-data', 'It was a Wednesday.']],
    ['Was the counter working?', 'Does it rain in real summers?', 'A true value stays.'], 'The counter worked and the count is true. Weather is part of what “varies from day to day” means.'),
  'o-clean': f('five-number-summary', I, 'With the web day out, 19 weekdays are left. The middle one is the 10th. Find the new median and IQR.',
    [['Median', qC.q2, 0, 'passes', [tr(qWD.q2, 'old-n', 'That’s with all 20 days. Now the 10th of 19 is the middle.')]], ['IQR', qC.iqr, 0, 'passes', [tr(qWD.iqr, 'old-n', 'That’s with all 20 days.')]]],
    ['The 10th value is the median.', 'Nine values on each side: Q1 and Q3 are the 5th of each nine.', `Q1 = ${R(qC.q1)} and Q3 = ${R(qC.q3)}.`], `Median ${R(qC.q2)}. Q3 − Q1 = ${R(qC.q3)} − ${R(qC.q1)} = ${R(qC.iqr)}. Before, they were ${R(qWD.q2)} and ${R(qWD.iqr)}.`),
  'o-compare': m('compare-groups', A, `Weekdays (web day out): median ${R(qC.q2)}, IQR ${R(qC.iqr)}, one low outlier. Weekends: median ${R(qWE.q2)}, IQR ${R(qWE.iqr)}, one high outlier. Tick every statement the numbers support.`, [
    ['A typical weekend day had nearly twice the passes of a typical weekday.', 'ok'], ['Weekend counts vary more from day to day.', 'ok'], ['Every weekend day was busier than every weekday.', 'ok'], ['Weekends are busier because people work on weekdays.', 'description-not-opinion', 'Perhaps, but these counts don’t say why.'], ['Weekdays had more variation, because there are more of them.', 'box-length-count', 'A wider box means more spread, not more days. The weekday IQR is smaller.']],
    [`Compare the medians: ${R(qWE.q2)} ÷ ${R(qC.q2)}.`, 'Compare the IQRs.', `The quietest weekend day had ${Math.min(...WE)}, and the busiest weekday left has ${Math.max(...WDC)}.`], `${R(qWE.q2)} ÷ ${R(qC.q2)} ≈ ${R(qWE.q2 / qC.q2, 1)}. The IQR is ${R(qWE.iqr)} against ${R(qC.iqr)}. The lowest weekend day (${Math.min(...WE)}) beats the highest weekday left (${Math.max(...WDC)}).`),
  'o-box': c('compare-groups', A, 'A box plot of the whole season shows no sign of its two peaks. Why?', [
    ['A box plot shows only five numbers and the outliers, so it can’t show peaks.', 'ok'], ['The box plot was drawn wrong.', 'box-hides-shape', 'It can be right and still hide this.'], ['There are too many days.', 'box-hides-shape', 'The number of days doesn’t matter.'], ['Box plots only work for symmetric data.', 'box-hides-shape', 'They work for skewed data too. They just can’t show peaks.']],
    ['What goes into a box plot?', 'Five numbers.', 'None says “two humps”.'], 'Look at a histogram or dot plot before you trust a box plot’s simple picture.'),
  'kc-o-1': n('outlier-rule', I, `A trailhead’s counts have Q1 = ${kq1} and Q3 = ${kq3}. Above what count would a day be flagged?`, kq3 + 1.5 * kiqr, 0.06, 'passes', [`IQR = ${kiqr}.`, `1.5 × ${kiqr} = ${1.5 * kiqr}.`, `${kq3} + ${1.5 * kiqr}.`], `${kq3} + 1.5 × ${kiqr} = ${kq3 + 1.5 * kiqr}.`,
    [tr(kq3 + kiqr, 'fence-no-1.5', 'Multiply the IQR by 1.5 before you add it.'), tr(kq1 + 1.5 * kiqr, 'fence-from-q1', 'Go up from Q3, not Q1.'), tr(1.5 * kiqr, 'fence-no-q3', 'That’s 1.5 × IQR. Add it to Q3.')]),
  'kc-o-2': c('investigate-outliers', B, 'The 1.5 × IQR rule flags a day. What do you know for certain?', [
    ['The day is unusual for this data set, and worth investigating.', 'ok'], ['The day’s count is wrong.', 'flag-means-error', 'Unusual isn’t the same as wrong.'], ['The day must be removed.', 'flag-means-delete', 'Find out first.'], ['Something special happened that day.', 'flag-means-error', 'Perhaps. The rule can’t say.']],
    ['The rule only uses the numbers.', 'It doesn’t know why.', 'A flag is a question.'], 'The rule finds unusual values. Only evidence says why.'),
  'kc-o-3': c('compare-groups', I, 'Trail A: median 80, IQR 12. Trail B: median 82, IQR 45. Which is the best comparison?', [
    ['Typical days are about as busy on both, but Trail B’s days vary much more.', 'ok'], ['Trail B is much busier.', 'compare-center-only', 'The medians differ by only 2.'], ['Trail B has more days of data.', 'box-length-count', 'A wide box shows spread, not how many days.'], ['The trails are the same.', 'compare-center-only', 'Compare spread as well as center.']],
    ['Compare centers.', 'Then spreads.', 'One is alike and one isn’t.'], 'Nearly equal medians, very different IQRs. A full comparison says both.')
};

// ================================================================ written answers (A7), saved for the tutor and the brief
const SAVED = ' (Saved for your tutor and printed on your Unit 1 Report. Not marked.)';
export const WRITTEN = {
  'l-write': { skills: ['statistical-question'], label: 'The question (Lesson 1)', prompt: 'Write Ines’s question as a statistical question, then name the individuals, the variable and its type.' + SAVED, sample: '“How many passes does North Gate get on a typical summer day?” The individuals are days. The variable is passes logged, which is quantitative.' },
  'w-write': { skills: ['compare-relative-frequency'], label: 'Who visits (Lesson 2)', prompt: 'In two sentences, tell Ines how the visitors at the two trailheads differ. Use percents.' + SAVED, sample: 'Most visitors surveyed at North Gate were mountain biking (61%), but at Mill Creek biking (35%) and hiking (37.5%) were about even. Dog walkers were also a larger share at Mill Creek, 20% against 9%.' },
  's-write': { skills: ['describe-distribution'], label: 'The season’s shape (Lesson 3)', prompt: 'Describe the season’s daily counts for Ines: shape, center, spread and anything unusual, in context.' + SAVED, sample: 'Daily passes at North Gate have two peaks, near 100 and near 190, because weekdays and weekends differ. The median is 108, and the middle half of days had from 91.5 to 168.5. One day had 486 passes, far above every other.' },
  't-write': { skills: ['choose-measures'], label: 'A typical weekday (Lesson 4)', prompt: 'Ines asks, “So how busy is a typical weekday?” Answer with one center and one spread, and say why you chose them.' + SAVED, sample: 'A typical weekday has about 100 passes (the median), and the middle half of weekdays range over 17.5 passes. I used the median and IQR because one weekday of 412 would pull the mean up to 112.7.' },
  'o-write': { skills: ['compare-groups'], label: 'Weekdays and weekends (Lesson 5)', prompt: 'Write the key paragraph of the brief: compare weekdays with weekends (center, spread, outliers), in context, and say what you did with each flagged day.' + SAVED, sample: 'A typical weekend day at North Gate has about 190 passes, nearly twice a typical weekday’s 99, and weekends vary more (IQR 59.5 against 17). I removed one Tuesday, when a web over the sensor logged passes all night. I kept a rainy Wednesday (41) and the skills fair Saturday (486), because those counts were real.' }
};
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ independent practice (A7): eight sheets of each kind
const H3 = (a, b, cc) => [a, b, cc];
export const SHEETS = {
  vars: [[['Bike type', 'Trailhead code'], ['Group size', 'Miles ridden', 'Age']], [['Weather', 'Day of the week', 'Trail name'], ['Wind speed', 'Rainfall (inches)']], [['Volunteer ID number', 'Favorite job'], ['Hours worked', 'Days volunteered', 'Miles driven']], [['Home county', 'Has a trail pass (yes or no)', 'Locker number'], ['Visits this year', 'Minutes on the trail']],
    [['Surface (dirt, gravel, paved)', 'Highway number'], ['Length (miles)', 'Elevation gain (feet)', 'Number of signs']], [['Helmet color', 'Wave number', 'First race (yes or no)'], ['Age', 'Practice rides']], [['Vehicle type', 'Parking space number'], ['Minutes parked', 'People in the vehicle', 'Miles from home']], [['Bird species', 'Tag number', 'Season'], ['Wingspan (inches)', 'Eggs in the nest']]],
  stat: [['How many people are in a group that stops at the kiosk?', ['How many maps are on the kiosk?', 'fixed-answer'], ['What color is the kiosk?', 'fixed-answer'], ['Is the kiosk useful?', 'vague-question']],
    ['How many miles do riders cover in a visit?', ['How many miles long is the loop?', 'fixed-answer'], ['Who drew the trail map?', 'fixed-answer'], ['Is the loop too long?', 'vague-question']],
    ['How much rain falls on a June day here?', ['How much rain fell yesterday?', 'fixed-answer'], ['Is it raining now?', 'fixed-answer'], ['Is June rainy?', 'vague-question']],
    ['How many hours do volunteers give in a season?', ['How many hours did the longest-serving volunteer give last season?', 'fixed-answer'], ['When does the season start?', 'fixed-answer'], ['Are the volunteers hardworking?', 'vague-question']],
    ['How long do cars stay in the trailhead lot?', ['How many spaces are in the lot?', 'fixed-answer'], ['When was the lot paved?', 'fixed-answer'], ['Is the lot full a lot?', 'vague-question']],
    ['How old are the bikes ridden on this trail?', ['How old is the newest bridge?', 'fixed-answer'], ['How many bridges are there?', 'fixed-answer'], ['Are the bikes here old?', 'vague-question']],
    ['How often do riders visit in a month?', ['How many days are in this month?', 'fixed-answer'], ['Which day is the trail closed?', 'fixed-answer'], ['Do riders love this trail?', 'vague-question']],
    ['How warm is it at noon on a summer day here?', ['What was the highest temperature ever recorded here?', 'fixed-answer'], ['Where is the thermometer?', 'fixed-answer'], ['Is summer too hot?', 'vague-question']]],
  share: [[33, 150, 24, 60], [46, 200, 27, 75], [57, 190, 18, 40], [28, 160, 14, 50], [60, 240, 34, 80], [39, 130, 26, 65], [72, 180, 33, 60], [35, 140, 22, 55]],
  axis: [[150, 165, 145], [200, 250, 190], [125, 150, 120], [80, 92, 76], [160, 200, 150], [300, 330, 290], [240, 252, 238], [75, 90, 70]],
  stem: [[[82, 85, 91, 94, 97, 103, 106, 118], 90, 99], [[71, 73, 78, 84, 86, 90, 95, 99, 112], 70, 79], [[104, 107, 109, 111, 115, 116, 118, 123], 110, 119], [[66, 81, 83, 88, 89, 92, 97, 105], 80, 89], [[95, 98, 101, 102, 105, 108, 113, 126], 100, 109], [[58, 62, 64, 67, 70, 71, 83, 85], 60, 69], [[120, 122, 127, 131, 134, 136, 139, 150], 130, 139], [[87, 88, 92, 93, 95, 96, 99, 104, 107], 90, 99]],
  cum: [[6, 38, 70, 92, 100], [10, 44, 66, 90, 100], [4, 30, 75, 95, 100], [12, 41, 62, 85, 100], [8, 33, 58, 88, 100], [3, 27, 64, 91, 100], [15, 52, 71, 94, 100], [9, 36, 81, 97, 100]],
  center: [[96, 88, 300, 92, 104], [70, 81, 66, 250, 78], [115, 109, 121, 390, 110], [90, 84, 99, 93, 274], [140, 510, 128, 133, 139], [77, 85, 230, 80, 88], [101, 97, 94, 380, 108], [63, 59, 208, 72, 68]],
  // [mean, the five deviations]; the days are dealt out of order (sheetDays)
  sd: [[84, [-4, -4, 0, 4, 4]], [110, [-14, -2, 0, 2, 14]], [95, [-8, -8, 0, 8, 8]], [76, [-7, -1, 0, 1, 7]], [130, [-21, -3, 0, 3, 21]], [102, [-3, -3, 0, 3, 3]], [88, [-12, -12, 0, 12, 12]], [115, [-9, -9, 0, 9, 9]]],
  fence: [[70, 74, 78, 81, 85, 88, 92, 160], [93, 97, 99, 104, 108, 110, 114, 175], [52, 58, 60, 63, 66, 70, 74, 120], [120, 126, 130, 137, 141, 146, 150, 230], [84, 88, 90, 95, 99, 103, 105, 170], [101, 105, 111, 114, 118, 121, 127, 210], [66, 70, 76, 79, 83, 86, 90, 150], [150, 157, 161, 168, 172, 179, 185, 290]],
  decide: [['A Friday count is very low. The log shows no passes at all after 10 am, and the battery was found flat that evening.', false], ['A Sunday count is very high. The calendar shows a guided ride, and the hourly log is quiet overnight.', true],
    ['A Monday count is very high. The calendar says it was a holiday, and the busy hours were 10 am to 4 pm.', true], ['A Wednesday count is very high. There are 15 to 25 hits in every hour of the night, and a tall weed was found in front of the sensor.', false],
    ['A Saturday count is very low. It snowed, and the hourly log has a small, ordinary daytime bump.', true], ['A Tuesday count is very high. A note says the sensor was knocked to face the road, so it counted cars.', false],
    ['A Thursday count is very low. The trail was closed for repairs, and the counter was working.', true], ['A Sunday count is exactly 0. A note says the crew turned the counter off to change its battery and forgot to turn it on.', false]]
};
export const sheetDays = ([mean, d]) => d.map((_, i) => mean + [d[3], d[0], d[4], d[2], d[1]][i]);
const isCode = t => /(number|code)$/i.test(t);
const sheet = (list, k) => list[((k % list.length) + list.length) % list.length];

// The building blocks shared by practice and the final, so both behave the same.
function varsQ(skill, level, prompt, [cats, quants], o = {}) {
  const q = m(skill, level, prompt, [...cats.map(t => [t, 'ok']), ...quants.map(t => [t, 'number-means-quantitative', `${t.replace(/ \(.*\)$/, '')} is an amount: an average of it makes sense.`])], o.hints || [], o.solution || `Categorical: ${cats.join(', ')}. Quantitative: ${quants.join(', ')}.`, o);
  const words = q.options.filter(x => x.correct && !isCode(x.text));
  if (words.length < cats.length) q.setTraps = [{ ids: words.map(x => x.id), code: 'label-missed', message: FIX['label-missed'] }];
  return q;
}
function shareQ(skill, level, [a, t, b, u], o = {}) {
  return f(skill, level, `One trailhead surveyed ${t} visitors and ${a} were hiking. Another surveyed ${u} and ${b} were hiking. Find each percent.`,
    [['First trailhead', pct(a, t), 0.06, '%', [tr(a, 'count-not-percent', o.fb || 'That’s the count. Divide by that trailhead’s total.')]], ['Second trailhead', pct(b, u), 0.06, '%', [tr(b, 'count-not-percent', o.fb || 'That’s the count. Divide by that trailhead’s total.')]]],
    o.hints || [], `${a} ÷ ${t} = ${R(pct(a, t))}% and ${b} ÷ ${u} = ${R(pct(b, u))}%. The first has more hikers but the smaller share.`, o);
}
function axisQ(skill, level, [a, b, s], o = {}) {
  return n(skill, level, `A bar chart shows ${a} passes last year and ${b} this year, on an axis starting at ${s}. What’s the true percent increase?`, pct(b - a, a), 0.06, '%', o.hints || [],
    `(${b} − ${a}) ÷ ${a} = ${R(pct(b - a, a))}%. The bars, drawn from ${s}, look ${R((b - s) / (a - s))} times as tall.`,
    [tr(pct(b - a, b), 'percent-of-new', o.fbNew || 'Divide by the starting value, not the new one.'), tr(pct(b - a, a - s), 'axis-not-zero', o.fbAxis || 'That’s how the bars look. Use the numbers.')], o);
}
function cumQ(skill, level, h, o = {}) {
  return n(skill, level, `A cumulative graph’s heights at 50, 100, 150, 200 and 250 passes are ${h.join('%, ')}%. What percent of days had from 100 up to 200 passes?`, h[3] - h[1], 0.06, '%', o.hints || [],
    `${h[3]}% are below 200 and ${h[1]}% below 100: ${h[3]} − ${h[1]} = ${h[3] - h[1]}%.`, [tr(h[3], 'cum-not-subtracted', o.fbSub || 'That’s everything below 200. Subtract the days below 100.'), tr(h[2], 'cum-as-count', o.fbCount || 'That’s one height. Read the heights at both ends.')], { figure: cumOf(h, 'Percent of days below each count.'), ...o });
}
function centerQ(skill, level, l, o = {}) {
  return f(skill, level, `Five days’ counts, in date order: ${l.join(', ')}. Find the mean and the median.`,
    [['Mean', K.mean(l), 0.06, 'passes', [tr(K.median(l), 'mean-median-swap', o.fbMed || 'That’s the median.')]], ['Median', K.median(l), 0, 'passes', [tr(K.mean(l), 'mean-median-swap', o.fbMean || 'That’s the mean.'), tr(l[2], 'unsorted', o.fbSort || 'That’s the middle of the list as written. Sort first.')]]],
    o.hints || [], `Total ${K.sum(l)}, so the mean is ${K.sum(l)} ÷ 5 = ${R(K.mean(l))}. Sorted: ${K.sorted(l).join(', ')}, so the median is ${K.median(l)}. One busy day pulls the mean far above it.`, o);
}
function sdQ(skill, level, s, o = {}) {
  const l = sheetDays(s);
  return n(skill, level, `Five days’ counts: ${l.join(', ')}. Find the sample standard deviation.`, sd(l), 0.06, 'passes', o.hints || [],
    `The mean is ${K.mean(l)}. The squared deviations add to ${ss(l)}. ${ss(l)} ÷ 4 = ${R(ss(l) / 4)}, and √${R(ss(l) / 4)} = ${R(sd(l))}.`,
    [tr(popSd(l), 'divide-by-n', o.fbN || 'You divided by 5. For a sample, divide by n − 1 = 4.'), tr(sd(l) ** 2, 'variance-not-root', o.fbRoot || 'That’s the variance. Take its square root.')], o);
}
// The two fence mistakes can land close together, or on the same number (when Q3 − median = IQR ÷ 2).
// Close: each keeps a 0.1 window, as o-fence's do (A10). The same number: one trap that names both checks.
function fenceTraps(q, o) {
  const no15 = q.q3 + q.iqr, med = q.q2 + 1.5 * q.iqr, m15 = o.fb15 || 'Multiply the IQR by 1.5 first.', mMed = o.fbMed || 'Start from Q3, not the median.';
  if (Math.abs(no15 - med) < 1e-9) return [tr(no15, 'fence-no-1.5', `${m15} ${mMed}`)];
  const close = Math.abs(no15 - med) <= Math.max(0.01, 0.015 * Math.max(no15, med)) ? 0.1 : undefined;
  return [tr(no15, 'fence-no-1.5', m15, close), tr(med, 'fence-from-median', mMed, close)];
}
function fenceQ(skill, level, l, o = {}) {
  const q = K.quartiles(l), fe = K.fences(l);
  return f(skill, level, `Eight days’ counts, in order: ${l.join(', ')}. Find Q1, Q3 and the upper fence.`,
    [['Q1', q.q1, 0.06, 'passes', []], ['Q3', q.q3, 0.06, 'passes', []], ['Upper fence', fe.hi, 0.06, 'passes', fenceTraps(q, o)]],
    o.hints || [], `Q1 = ${R(q.q1)} and Q3 = ${R(q.q3)}, so IQR = ${R(q.iqr)}. Upper fence = ${R(q.q3)} + 1.5 × ${R(q.iqr)} = ${R(fe.hi)}. Only ${l[7]} is above it.`, o);
}
function stemQ(skill, level, l, x, y, o = {}) {
  const inRange = l.filter(v => v >= x && v <= (y ?? Infinity)).length, out = l.length - inRange, inner = l.filter(v => v > x && v <= (y ?? Infinity)).length;
  const what = y === undefined ? `${x} passes or more` : `from ${x} to ${y} passes`;
  return n(skill, level, `The stemplot shows ${l.length} days. How many had ${what}?`, inRange, 0, 'days', o.hints || [],
    `${l.filter(v => v >= x && v <= (y ?? Infinity)).join(', ')}: ${inRange} days.`,
    [tr(out, 'side-swap', o.fbSide || 'That’s the days on the other side. Count the ones the question asks for.'), ...(l.includes(x) ? [tr(inner, 'bin-edge', o.fbEdge || `A day of exactly ${x} counts too.`)] : [])], { figure: stemOf(l, `${l.length} days.`), ...o });
}
function decideQ(skill, level, situation, keep, o = {}) {
  const prompt = (o.prefix || 'The rule flags this day. What should you do? ') + situation;
  return c(skill, level, prompt, [
    ['Keep it, with a note', keep ? 'ok' : 'keep-all', keep ? null : 'The evidence says the count is false. It can go, with a written reason.'],
    ['Remove it, and write down why', keep ? 'flag-means-error' : 'ok', keep ? 'Nothing points to a fault. People really came, or really stayed away.' : null],
    ['Remove it, because it’s flagged', 'flag-means-delete', 'A flag is a question, not a reason.'], ['Replace it with the median', 'invent-data', 'Never put a guess in the data.']],
    o.hints || [], keep ? 'The counter was working and the count is true, so it stays, with a note saying what happened.' : 'The evidence shows the count isn’t passes by people, so it comes out, with the reason written down.', { keepOrder: false, ...o });
}

function logPractice(k) {
  const V = sheet(SHEETS.vars, k), S = sheet(SHEETS.stat, k);
  return arrange({
    brief: 'New columns and new questions, from other data sets the association keeps.',
    'p-l-vars': varsQ('categorical-or-quantitative', I, `A data set’s columns: ${[...V[0], ...V[1]].join(', ')}. Tick every categorical variable.`, V, { hints: H3('Would an average of the column mean anything?', 'Codes and ID numbers name things.', `${V[0].length} of the 5 are categorical.`) }),
    'p-l-stat': c('statistical-question', B, 'Which one is a statistical question?', [[S[0], 'ok'], ...S.slice(1).map(([t, code]) => [t, code, code === 'fixed-answer' ? 'That has one fixed answer.' : 'A word like that isn’t defined, so no data could answer it.'])],
      H3('Which answer varies?', 'A fact you can look up once isn’t statistical.', 'Opinions need a defined measure first.'), `“${S[0]}” has an answer that varies, so it needs data. The others have one answer or no measure.`)
  }, 'p' + k);
}
function whoPractice(k) {
  return arrange({ brief: 'A new pair of surveys and a new flyer.',
    'p-w-share': shareQ('compare-relative-frequency', I, sheet(SHEETS.share, k), { hints: H3('Count ÷ that trailhead’s own total.', 'Do the two divisions separately.', 'Write each as a percent.') }),
    'p-w-axis': axisQ('misleading-graphs', I, sheet(SHEETS.axis, k), { hints: H3('Ignore where the axis starts.', 'Change ÷ last year.', 'Write it as a percent.') }) }, 'p' + k);
}
function shapePractice(k) {
  const [l, x, y] = sheet(SHEETS.stem, k);
  return arrange({ brief: 'A new stemplot and a new cumulative graph.',
    'p-s-stem': stemQ('dot-and-stem-plots', B, l, x, y, { hints: H3('Find the stem.', 'Each leaf is one day.', 'Count the leaves in range.') }),
    'p-s-cum': cumQ('cumulative-graphs', I, sheet(SHEETS.cum, k), { hints: H3('Read the height at 200.', 'Read the height at 100.', 'Subtract.') }) }, 'p' + k);
}
function typicalPractice(k) {
  return arrange({ brief: 'A new week of counts.',
    'p-t-center': centerQ('mean-and-median', B, sheet(SHEETS.center, k), { hints: H3('Mean: total ÷ 5.', 'Median: sort first.', 'The middle of five is the third.') }),
    'p-t-sd': sdQ('standard-deviation', I, sheet(SHEETS.sd, k), { hints: H3('Find the mean and each deviation.', 'Square them and add.', 'Divide by n − 1 = 4, then take the square root.') }) }, 'p' + k);
}
function flagPractice(k) {
  const [s, keep] = sheet(SHEETS.decide, k);
  return arrange({ brief: 'New counts to fence, and a new flagged day.',
    'p-o-fence': fenceQ('outlier-rule', I, sheet(SHEETS.fence, k), { hints: H3('Eight values: four in each half.', 'Each quartile averages the two middle values of its half.', 'Upper fence = Q3 + 1.5 × IQR.') }),
    'p-o-decide': decideQ('investigate-outliers', I, s, keep, { hints: H3('Was the counter working?', 'Did people really pass, or not?', 'A true count stays with a note; a false one goes with a reason.') }) }, 'p' + k);
}

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'log', n: 1, title: 'Statistical Questions and Variables', short: 'Statistical Questions and Variables', minutes: '35', focus: 'Statistical Questions and Variables', badge: 'Statistical Questions and Variables', blurb: 'Read the counter’s log: ask a question data can answer, name the individuals and variables, and see why passes aren’t people.', graded: Object.keys(L1) },
  { id: 'who', n: 2, title: 'Displaying Categorical Data', short: 'Displaying Categorical Data', minutes: '35', focus: 'Displaying Categorical Data', badge: 'Displaying Categorical Data', blurb: 'Two surveys of different sizes: relative frequency tables, bar charts, fair comparisons and a misleading flyer.', graded: Object.keys(L2) },
  { id: 'shape', n: 3, title: 'Displaying Quantitative Data', short: 'Displaying Quantitative Data', minutes: '35', focus: 'Displaying Quantitative Data', badge: 'Displaying Quantitative Data', blurb: 'Stemplots, dot plots, histograms at three bin widths and a cumulative graph, and what a season looks like.', graded: Object.keys(L3) },
  { id: 'typical', n: 4, title: 'Measuring Center and Spread', short: 'Measuring Center and Spread', minutes: '35', focus: 'Measuring Center and Spread', badge: 'Measuring Center and Spread', blurb: 'Mean, median, range, IQR and standard deviation, and which ones one strange day can move.', graded: Object.keys(L4) },
  { id: 'flag', n: 5, title: 'Box Plots, Outliers and Comparing Groups', short: 'Box Plots, Outliers and Comparing Groups', minutes: '35', focus: 'Box Plots, Outliers and Comparing Groups', badge: 'Box Plots, Outliers and Comparing Groups', blurb: 'Box plots, the 1.5 × IQR rule, and the evidence that decides what happens to each flagged day.', graded: Object.keys(L5) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4), ...arrange(L5) };
const count = 8;
export const PRACTICE = {
  log: { ids: ['p-l-vars', 'p-l-stat'], questions: logPractice, count, button: 'New columns and questions', note: 'New columns to sort and new questions to judge.' },
  who: { ids: ['p-w-share', 'p-w-axis'], questions: whoPractice, count, button: 'New surveys and flyer', note: 'Two new surveys and a new misleading flyer.' },
  shape: { ids: ['p-s-stem', 'p-s-cum'], questions: shapePractice, count, button: 'New stemplot and graph', note: 'A new stemplot and a new cumulative graph.' },
  typical: { ids: ['p-t-center', 'p-t-sd'], questions: typicalPractice, count, button: 'New week', note: 'A new week for the center and another for the standard deviation.' },
  flag: { ids: ['p-o-fence', 'p-o-decide'], questions: flagPractice, count, button: 'New fences and case', note: 'New counts to fence and a new flagged day to decide.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): fifteen items, four rounds
export const FINAL_IDS = ['f-l-stat', 'f-l-vars', 'f-l-ind', 'f-w-rel', 'f-w-bar', 'f-w-axis', 'f-s-stem', 'f-s-hist', 'f-s-cum', 'f-t-center', 'f-t-sd', 'f-t-choose', 'f-o-fence', 'f-o-decide', 'f-o-compare'];
export const PASS_MARK = 12;   // of 15, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-l-stat': ['statistical-question'], 'f-l-vars': ['categorical-or-quantitative'], 'f-l-ind': ['individuals-and-variables', 'data-context'],
  'f-w-rel': ['frequency-tables', 'compare-relative-frequency'], 'f-w-bar': ['bar-charts'], 'f-w-axis': ['misleading-graphs'],
  'f-s-stem': ['dot-and-stem-plots'], 'f-s-hist': ['histograms', 'describe-distribution'], 'f-s-cum': ['cumulative-graphs'],
  'f-t-center': ['mean-and-median', 'resistance'], 'f-t-sd': ['standard-deviation'], 'f-t-choose': ['choose-measures'],
  'f-o-fence': ['five-number-summary', 'iqr-and-range', 'outlier-rule'], 'f-o-decide': ['investigate-outliers'], 'f-o-compare': ['compare-groups']
};
const CH = (right, ...wrongs) => [[right, 'ok'], ...wrongs.map(([t, code]) => [t, code, FIX[code]])];
export const ROUNDS = [
  { id: 'A', stat: CH('How many dogs does a trailhead see on a summer day?', ['How many trailheads does the park have?', 'fixed-answer'], ['What year was the park opened?', 'fixed-answer'], ['Is the park nice?', 'vague-question']),
    vars: [['Trail name', 'Parking lot number', 'Weather'], ['Trail length', 'Passes']],
    ind: ['one trail bridge, its length, material and year built', CH('The bridges', ['The materials', 'variable-as-individual'], ['The hikers who cross them', 'people-as-individuals'], ['The years', 'variable-as-individual'])],
    rel: [36, 150, 27, 60], bar: [15, 240], axis: [120, 150, 110], stem: [[73, 79, 80, 85, 86, 88, 91, 94, 102, 115], 90], hist: [2, 14, 9, 5, 3, 1], cum: [5, 42, 68, 89, 100], center: [88, 95, 90, 312, 105], sd: [90, [-7, -1, 0, 1, 7]],
    choose: ['Visit lengths, strongly skewed right.', CH('Median and IQR', ['Mean and standard deviation', 'choose-by-habit'], ['Mean and range', 'choose-by-habit'], ['Median and standard deviation', 'choose-by-habit'])],
    fence: [82, 86, 90, 94, 97, 100, 104, 190],
    decide: ['A very high Sunday. The calendar shows a club race, and the night hours are quiet.', CH('Keep it, with a note', ['Remove it, because it’s an outlier', 'flag-means-delete'], ['Remove it, because the counter failed', 'flag-means-error'], ['Change it to the median', 'invent-data'])],
    compare: ['Trailhead A: median 60, IQR 10. Trailhead B: median 61, IQR 38.', CH('Typical days are alike, but B varies more', ['B is much busier', 'compare-center-only'], ['B has more days of data', 'box-length-count'], ['A and B are the same', 'compare-center-only'])] },
  { id: 'B', stat: CH('How far do visitors drive to reach the trail?', ['How far is the trail from City Hall?', 'fixed-answer'], ['How many parking spaces are there?', 'fixed-answer'], ['Is parking bad?', 'vague-question']),
    vars: [['Home state', 'Bib number'], ['Age', 'Miles ridden', 'Number of visits']],
    ind: ['one volunteer, hours worked and favorite job', CH('The volunteers', ['The hours', 'variable-as-individual'], ['The trails they worked on', 'context-missing'], ['The jobs', 'variable-as-individual'])],
    rel: [44, 200, 18, 50], bar: [35, 160], axis: [200, 230, 190], stem: [[62, 64, 68, 75, 77, 81, 83, 89, 90, 96], 75], hist: [1, 3, 6, 10, 13, 4], cum: [11, 35, 74, 93, 100], center: [74, 80, 260, 71, 85], sd: [120, [-14, -2, 0, 2, 14]],
    choose: ['Daily high temperatures, roughly symmetric, no outliers.', CH('Mean and standard deviation', ['Median and range', 'choose-by-habit'], ['Mean and IQR', 'choose-by-habit'], ['Range and IQR', 'choose-by-habit'])],
    fence: [61, 65, 67, 68, 70, 77, 79, 160],
    decide: ['A count of 0 on a busy Saturday. The battery was found dead on Sunday.', CH('Remove it, with the reason', ['Keep it, because data are never removed', 'keep-all'], ['Remove it, because it’s an outlier', 'flag-means-delete'], ['Change it to last Saturday’s count', 'invent-data'])],
    compare: ['Trailhead A: median 75, IQR 20. Trailhead B: median 140, IQR 21.', CH('B is typically busier, and the two vary about the same', ['B varies much more', 'compare-center-only'], ['A has fewer days of data', 'box-length-count'], ['Every day at B beat every day at A', 'overlap-ignored'])] },
  { id: 'C', stat: CH('How old are the riders who use the skills area?', ['How old is the skills area?', 'fixed-answer'], ['Who built the skills area?', 'fixed-answer'], ['Is the skills area good?', 'vague-question']),
    vars: [['Skill level (beginner to expert)', 'Phone area code', 'Owns a bike (yes or no)'], ['Height', 'Hours on the trail']],
    ind: ['one week, its total passes and its rainfall', CH('The weeks', ['The passes', 'variable-as-individual'], ['The riders', 'people-as-individuals'], ['The rainy days', 'variable-as-individual'])],
    rel: [63, 180, 32, 80], bar: [12, 250], axis: [150, 180, 140], stem: [[91, 93, 97, 100, 104, 108, 112, 119, 125, 131], 100], hist: [4, 12, 3, 2, 11, 5], cum: [7, 48, 73, 96, 100], center: [130, 126, 118, 402, 124], sd: [104, [-6, -6, 0, 6, 6]],
    choose: ['Daily counts with two real event days far above the rest.', CH('Median and IQR', ['Mean and standard deviation', 'choose-by-habit'], ['Mean and IQR', 'choose-by-habit'], ['Range and standard deviation', 'choose-by-habit'])],
    fence: [140, 148, 152, 155, 160, 164, 172, 300],
    decide: ['A very low Monday during a thunderstorm. The hourly log looks ordinary but quiet.', CH('Keep it, with a note', ['Remove it, because storms aren’t typical', 'flag-means-delete'], ['Remove it, because the counter failed', 'flag-means-error'], ['Move it to another week', 'invent-data'])],
    compare: ['Trailhead A: median 150, IQR 18. Trailhead B: median 90, IQR 52.', CH('A is typically busier, but B varies more', ['A is busier and varies more', 'compare-center-only'], ['B has more days of data', 'box-length-count'], ['Every day at A beat every day at B', 'overlap-ignored'])] },
  { id: 'D', stat: CH('How long do groups stop at the overlook?', ['How high is the overlook?', 'fixed-answer'], ['How many benches are at the overlook?', 'fixed-answer'], ['Is the overlook popular?', 'vague-question']),
    vars: [['Trail surface', 'Route number'], ['Elevation gain', 'Speed limit (mph)', 'Number of bridges']],
    ind: ['one trail, its length, difficulty and average passes a day', CH('The trails', ['The difficulty ratings', 'variable-as-individual'], ['The riders', 'people-as-individuals'], ['The days', 'context-missing'])],
    rel: [54, 120, 42, 75], bar: [45, 140], axis: [250, 275, 245], stem: [[55, 60, 66, 69, 72, 74, 78, 80, 87, 99], 70], hist: [2, 7, 12, 7, 2], cum: [2, 24, 59, 87, 100], center: [99, 92, 104, 95, 290], sd: [150, [-21, -3, 0, 3, 21]],
    choose: ['Sunday counts, symmetric with one peak and no outliers.', CH('Mean and standard deviation', ['Median and standard deviation', 'choose-by-habit'], ['Mean and range', 'choose-by-habit'], ['Range and IQR', 'choose-by-habit'])],
    fence: [105, 111, 113, 118, 121, 125, 131, 240],
    decide: ['A very high Thursday with 20 to 30 hits every hour of the night. A branch was found hanging in front of the sensor.', CH('Remove it, with the reason', ['Keep it, because data are never removed', 'keep-all'], ['Remove it, because it’s an outlier', 'flag-means-delete'], ['Cut the count in half', 'invent-data'])],
    compare: ['Trailhead A: median 112, IQR 47. Trailhead B: median 110, IQR 15.', CH('Typical days are alike, but A varies more', ['A is much busier', 'compare-center-only'], ['A has more days of data', 'box-length-count'], ['A and B are the same', 'compare-center-only'])] }
];
export const FINAL_SETS = ROUNDS;
// A histogram's shape from its bin counts, in order (the final's f-s-hist): two peaks, or the side of the long tail.
export function shapeOf(h) {
  const peaks = h.filter((x, i) => x > (h[i - 1] ?? -1) && x > (h[i + 1] ?? -1)).length;
  if (peaks > 1) return 'Two peaks';
  const top = h.indexOf(Math.max(...h)), left = top, right = h.length - 1 - top;
  return left === right ? 'Roughly symmetric' : right > left ? 'Skewed right' : 'Skewed left';
}
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), sk = id => ({ ideas: FINAL_SKILLS[id] }), none = [];
  const [bq, bn] = X.bar, shape = shapeOf(X.hist), shapes = ['Skewed right', 'Skewed left', 'Two peaks', 'Roughly symmetric'];
  const qs = {
    brief: `Round ${X.id}: new data from other trailheads. No hints in the final; a wrong answer shows what to check. Give percents as percents (like 37.5), and other answers to 1 decimal place where they aren’t whole.`,
    round: X,
    'f-l-stat': c('statistical-question', B, 'Which one is a statistical question?', X.stat, none, `“${X.stat[0][0]}” has an answer that varies, so it needs data.`, sk('f-l-stat')),
    'f-l-vars': varsQ('categorical-or-quantitative', B, `Five variables: ${[...X.vars[0], ...X.vars[1]].join(', ')}. Tick every categorical one.`, X.vars, { ...sk('f-l-vars'), hints: none }),
    'f-l-ind': c('individuals-and-variables', I, `A data set has one row for each ${X.ind[0]}. What are its individuals?`, X.ind[1], none, `One row describes one ${X.ind[0].split(',')[0].replace(/^one /, '')}, so the individuals are ${X.ind[1][0][0].toLowerCase()}.`, sk('f-l-ind')),
    'f-w-rel': { ...shareQ('frequency-tables', B, X.rel, { fb: FIX['count-not-percent'] }), prompt: `${X.rel[0]} of ${X.rel[1]} visitors surveyed at one trailhead were hiking, and ${X.rel[2]} of ${X.rel[3]} at another. Find each percent.`, ...sk('f-w-rel'), hints: none },
    'f-w-bar': n('bar-charts', B, `A relative frequency bar chart of ${bn} visitors has a bar of height ${bq}% for running. How many visitors is that?`, bq * bn / 100, 0, 'visitors', none, `${bq}% of ${bn} = ${bq / 100} × ${bn} = ${bq * bn / 100} visitors.`, [tr(bq, 'percent-not-count', FIX['percent-not-count'])], sk('f-w-bar')),
    'f-w-axis': { ...axisQ('misleading-graphs', I, X.axis, { fbNew: FIX['percent-of-new'], fbAxis: FIX['axis-not-zero'] }), prompt: `A bar chart of ${X.axis[0]} and ${X.axis[1]} passes has an axis starting at ${X.axis[2]}. What is the true percent increase?`, ...sk('f-w-axis'), hints: none },
    'f-s-stem': { ...stemQ('dot-and-stem-plots', B, X.stem[0], X.stem[1], undefined, { fbSide: FIX['side-swap'], fbEdge: FIX['bin-edge'] }), ...sk('f-s-stem'), hints: none },
    'f-s-hist': c('histograms', I, `A histogram uses bins of 20 from 0, and its day counts, in order, are ${X.hist.join(', ')}. What’s the shape?`, [[shape, 'ok'], ...shapes.filter(s => s !== shape).map(s => [s, 'tail-side', FIX['tail-side']])], none,
      `The counts ${X.hist.join(', ')}: ${shape === 'Two peaks' ? 'two separate high points' : shape === 'Roughly symmetric' ? 'the two sides match' : `the long tail is on the ${shape === 'Skewed right' ? 'right' : 'left'}`}, so it’s ${shape.toLowerCase()}.`, { ...sk('f-s-hist'), figure: histOf(X.hist) }),
    'f-s-cum': { ...cumQ('cumulative-graphs', I, X.cum, { fbSub: FIX['cum-not-subtracted'], fbCount: FIX['cum-as-count'] }), ...sk('f-s-cum'), hints: none },
    'f-t-center': { ...centerQ('mean-and-median', B, X.center, { fbMed: FIX['mean-median-swap'], fbMean: FIX['mean-median-swap'], fbSort: FIX.unsorted }), ...sk('f-t-center'), hints: none },
    'f-t-sd': { ...sdQ('standard-deviation', I, X.sd, { fbN: FIX['divide-by-n'], fbRoot: FIX['variance-not-root'] }), ...sk('f-t-sd'), hints: none },
    'f-t-choose': c('choose-measures', I, `${X.choose[0]} Which center and spread describe the data best?`, X.choose[1], none, `${X.choose[1][0][0]}: ${/Median/.test(X.choose[1][0][0]) ? 'skew or outliers call for the resistant pair' : 'roughly symmetric data without outliers suit the mean and standard deviation'}.`, sk('f-t-choose')),
    'f-o-fence': { ...fenceQ('outlier-rule', I, X.fence, { fb15: FIX['fence-no-1.5'], fbMed: FIX['fence-from-median'] }), ...sk('f-o-fence'), hints: none },
    'f-o-decide': c('investigate-outliers', I, `The rule flags a day. What should you do? ${X.decide[0]}`, X.decide[1], none, /Keep/.test(X.decide[1][0][0]) ? 'The counter worked and people really came (or stayed away), so the day stays, with a note.' : 'The evidence shows the count isn’t passes by people, so it comes out, with the reason written down.', sk('f-o-decide')),
    'f-o-compare': c('compare-groups', A, `${X.compare[0]} Which comparison is best?`, X.compare[1], none, `${X.compare[1][0][0]}: compare the medians, then the IQRs.`, sk('f-o-compare'))
  };
  for (const id of FINAL_IDS) qs[id].ideas = FINAL_SKILLS[id];
  return arrange(qs, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let k = 0; k < p.count; k++) { const X = p.questions(k); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}
