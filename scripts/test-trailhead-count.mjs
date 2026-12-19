#!/usr/bin/env node
// Tests for Trailhead Count (learning-lab/trailhead-count/, Mathlete MTB,
// Statistics Unit 1: Exploring One-Variable Data), against its approved spec
// (lesson-specifications/approved/statistics/statistics-u1-exploring-one-variable-data.md).
// The spec is read here, not trusted to the model: the A10.2 script output
// (every summary, the season value for value, every practice and final sheet)
// and the A7 tables (every lesson item's answer, window and traps) are parsed
// from it and compared with the lab. Also: every question in every lesson,
// practice sheet and final round (well-formed, accepts its own answer, no
// trap accepted or inside its answer's window, one right option, every code
// named in A8); the benches' presets; the decisions; the disclaimers (B6);
// no "fault" before Lesson 5; no claim about who uses the 1.5 × IQR rule; and
// the curriculum mapping.
//   node scripts/test-trailhead-count.mjs   (add -v to list every check)

const base = new URL('../learning-lab/trailhead-count/', import.meta.url);
const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const V = await kit('validate.js'), K = await kit('stats.js');
const M = await import(new URL('logic/model.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const { LAB } = await import(new URL('trailhead-count.js', base));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const near = (a, b, t = 0.005) => Math.abs(Number(a) - Number(b)) <= t;
const read = p => readFileSync(new URL(p, base), 'utf8');
const plain = t => t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
const SPEC = readFileSync(new URL('../lesson-specifications/approved/statistics/statistics-u1-exploring-one-variable-data.md', import.meta.url), 'utf8');
const QQ = Q.QUESTIONS;
const codes = new Set([...Object.keys(Q.MISCONCEPTIONS), ...Object.keys(Q.KIT_CODES || {})]);
const inWindow = (t, ans, tol) => Math.abs(t - ans) <= Math.max(tol || 0, 1e-9);
const nums = s => (String(s).replace(/Q[13]\b/g, '').replace(/\(8 pm to 5 am\)/, '').replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

// ---- 1. The model against A10.2 (the spec's script output) ----
const out = SPEC.slice(SPEC.indexOf('### A10.2'), SPEC.indexOf('## A11')), line = k => (out.split('\n').find(l => l.startsWith(k)) || '');
ok('The spec’s A10.2 output is found and its checks passed', /Checks: 103 passed, 0 failed/.test(out));
const SUMS = { 'All 28 days:': M.LOG, 'Weekdays:': M.WD, 'Weekdays, web out:': M.WDC, 'Weekends:': M.WE, 'Season, web out:': M.SEASONC };
for (const [k, a] of Object.entries(SUMS)) {
  const l = line(k), want = nums(l.slice(k.length)), s = K.summary(a), f = K.fences(a), w = K.whiskers(a), fl = K.flagged(a);
  const got = [s.n, s.mean, s.median, s.q1, s.q3, s.iqr, s.range, K.sampleSd(a), f.lo, f.hi, ...fl, w.lo, w.hi];
  ok(`${k} n, mean, median, Q1, Q3, IQR, range, SD, fences, flagged and whiskers match A10.2 (${l.slice(k.length, k.length + 60).trim()}…)`, got.length === want.length && got.every((g, i) => near(g, want[i])), { got: got.map(x => +x.toFixed(2)), want });
}
const season = nums(line('Season:').slice(7));
ok('The season matches A10.2 value for value (101 days, seed 21)', season.length === 101 && M.SEASON.length === 101 && M.SEASON.every((x, i) => x === season[i]), M.SEASON.slice(0, 8));
ok('Day 74 is the web day (412) and the 28-day log sits inside the season', M.WEB_DAY === 74 && M.SEASON[73] === 412 && M.LOG.every((x, i) => M.SEASON[M.LOG_START - 1 + i] === x));
const bins = (a, w, hi = 500) => K.histogram(a, 0, hi, w).map(b => b.count);
ok('Season bins of 25 and of 100, and the log’s bins of 50, match A10.2', bins(M.SEASONC, 25).join() === nums(line('Season, bins of 25')).slice(2).join() && bins(M.SEASONC, 100).join() === nums(line('Season, bins of 100')).slice(1).join() && bins(M.LOG, 50).join() === nums(line('Log, bins of 50')).slice(1).join(),
  [bins(M.SEASONC, 25), bins(M.SEASONC, 100), bins(M.LOG, 50)]);
ok('Season days below 50, 100 … 500 match A10.2', M.SEASON_CUM.map(c => c.count).join() === nums(line('Season, days below')).slice(3).join(), M.SEASON_CUM.map(c => c.count));
const nightWant = nums(line('Night share'));
ok('Night shares (8 pm to 5 am) match A10.2: typical 5 of 102, event 1 of 486, web 182 of 412, rain 1 of 41', nightWant.length === 12 && [['typical', 0], ['event', 3], ['web', 6], ['rain', 9]].every(([k, i]) => M.night(M.HOURS[k]) === nightWant[i] && K.sum(M.HOURS[k]) === nightWant[i + 1] && near(M.pct(nightWant[i], nightWant[i + 1]), nightWant[i + 2], 0.05)),
  Object.keys(M.HOURS).map(k => [k, M.night(M.HOURS[k]), K.sum(M.HOURS[k])]));
for (const w of [1, 2, 3, 4]) {
  const want = nums(line(`Week ${w} weekdays:`)).slice(1), a = M.weekdays(w), got = [K.mean(a), K.median(a), M.ss(a), K.sampleSd(a), M.popSd(a)];
  ok(`Week ${w} weekdays: mean, median, SS, SD and ÷n SD match A10.2`, got.every((g, i) => near(g, want[i])), { got, want });
}
ok('Week 4 without the web day: mean 100, median 100.5, SS 150, SD 7.07', (a => [K.mean(a), K.median(a), M.ss(a), K.sampleSd(a)].every((g, i) => near(g, nums(line('Week 4 without'))[i + 1])))(M.without(M.weekdays(4), M.WEB)));
ok('Surveys: North Gate 122, 48, 18, 8, 4 of 200; Mill Creek 28, 30, 16, 4, 2 of 80', M.NORTH.join() === '122,48,18,8,4' && M.CREEK.join() === '28,30,16,4,2' && M.N_TOTAL === 200 && M.C_TOTAL === 80);

// ---- 2. Every lesson item against the A7 tables ----
const A7 = SPEC.slice(SPEC.indexOf('## A7.'), SPEC.indexOf('## A8.'));
const rows = Object.fromEntries(A7.split('\n').filter(l => /^\| `[a-z0-9-]+` \|/.test(l) && !/^\| `[pf]-/.test(l)).map(l => {
  const c = l.split(/(?<!\\)\|/).slice(1, -1).map(x => x.trim().replace(/\\\|/g, '|')), h = c.findIndex((x, i) => i > 4 && /^1\. /.test(x));
  return [c[0].replace(/`/g, ''), { type: c[3], answer: c[h - 1], traps: c[c.length - 1] }];
}));
const trapsOf = cell => (cell || '').split('<br>').map(t => t.trim()).filter(t => /→/.test(t)).map(t => { const [v, code] = t.split('→').map(x => x.trim()); return { v, code: code.replace(/`/g, '') }; });
ok('A7 lists 76 lesson items (71 checked, 5 written), and the lab has exactly those', Object.keys(rows).length === 76 && Object.keys(QQ).length === 71 && Object.keys(Q.WRITTEN).length === 5
  && Object.keys(rows).every(id => QQ[id] || Q.WRITTEN[id]) && Object.entries(rows).every(([id, r]) => (r.type === 'written') === !!Q.WRITTEN[id]), Object.keys(rows).filter(id => !QQ[id] && !Q.WRITTEN[id]));
const typeErrs = [], ansErrs = [], trapErrs = [];
for (const [id, r] of Object.entries(rows)) {
  if (r.type === 'written') continue;
  const x = QQ[id];
  if (!x || x.type !== r.type) { typeErrs.push([id, r.type, x && x.type]); continue; }
  if (x.type === 'number') {
    const want = nums(r.answer)[0], win = nums((r.answer.match(/±\s*([\d.]+)/) || [])[1] || 0)[0] || 0;
    if (!near(x.answer, want, Math.max(win, 1e-9) + 1e-9) || !near(x.tolerance || 0, win, 1e-9)) ansErrs.push([id, x.answer, x.tolerance, r.answer]);
    const want_t = trapsOf(r.traps).map(t => `${+nums(t.v)[0]}:${t.code}`).sort(), got_t = (x.traps || []).map(t => `${+(+t.value).toFixed(2)}:${t.code}`).sort();
    if (want_t.join() !== got_t.join()) trapErrs.push([id, got_t, want_t]);
  } else if (x.type === 'fields') {
    const parts = r.answer.split(';').map(p => p.trim()), want = parts.map(p => { const [lab, v] = [p.slice(0, p.lastIndexOf(':')), p.slice(p.lastIndexOf(':') + 1)]; return [lab.trim(), nums(v)[0], nums((v.match(/±\s*([\d.]+)/) || [])[1] || 0)[0] || 0]; });
    if (want.length !== x.fields.length || !want.every(([lab, v, w], i) => plain(x.fields[i].label) === plain(lab) && near(x.fields[i].answer, v, Math.max(w, 1e-9) + 1e-9))) ansErrs.push([id, x.fields.map(f => [f.label, f.answer]), r.answer]);
    const want_t = trapsOf(r.traps).map(t => { const lab = x.fields.find(f => plain(t.v).startsWith(plain(f.label) + ' ')); return `${lab ? lab.label : '?'} ${+nums(t.v.slice(lab ? lab.label.length : 0))[0]}:${t.code}`; }).sort();
    const got_t = x.fields.flatMap(f => (f.traps || []).map(t => `${f.label} ${+(+t.value).toFixed(2)}:${t.code}`)).sort();
    if (want_t.join() !== got_t.join()) trapErrs.push([id, got_t, want_t]);
  } else {
    const right = x.options.filter(o => o.correct).map(o => plain(o.text)).sort(), want = (x.type === 'multi' ? r.answer.split(' · ') : [r.answer]).map(s => plain(s.trim())).sort();
    if (right.join('|') !== want.join('|')) ansErrs.push([id, right, want]);
  }
}
ok('Every lesson item has A7’s type', typeErrs.length === 0, typeErrs);
ok('Every lesson item’s answer (and window) is A7’s: numbers, fields, the right choice and every right tick', ansErrs.length === 0, ansErrs);
ok('Every lesson item’s traps are A7’s, value and code', trapErrs.length === 0, trapErrs);

// ---- 3. Well-formed: lessons, every practice sheet and every final round ----
function check(id, x, where, needHints = 3) {
  const errs = [];
  if (/NaN|undefined|Infinity|\[object/.test(JSON.stringify(x, (k, w) => (typeof w === 'function' ? 'fn' : w)))) errs.push('NaN or undefined');
  if (!x.prompt || !Array.isArray(x.ideas) || !x.ideas.length || !x.solution) errs.push('prompt, ideas or solution');
  if (needHints && (!Array.isArray(x.hints) || x.hints.length !== needHints)) errs.push('three hints');
  if (!/^[a-z0-9-]+$/.test(id)) errs.push('id not lowercase');
  const numCheck = (spec, label) => {
    if (!V.checkNumber(spec, String(spec.answer)).correct) errs.push(`${label} rejects its answer ${spec.answer}`);
    for (const t of spec.traps || []) {
      const res = V.checkNumber(spec, String(t.value));
      if (res.correct) errs.push(`${label} accepts trap ${t.value}`);
      if (res.code !== t.code) errs.push(`${label} trap ${t.value} → ${res.code}, wants ${t.code}`);
      if (inWindow(t.value, spec.answer, spec.tolerance)) errs.push(`${label} trap ${t.value} inside the answer’s window`);
      if (!codes.has(t.code)) errs.push('unnamed code ' + t.code);
      if (!t.message) errs.push(`${label} trap ${t.value} has no feedback`);
    }
  };
  if (x.type === 'number') numCheck(x, id);
  else if (x.type === 'fields') {
    x.fields.forEach(f => numCheck(f, f.label));
    if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)])), x.comboTraps).correct) errs.push('fields reject their answers');
  } else if (x.type === 'choice' || x.type === 'multi') {
    const right = x.options.filter(o => o.correct), texts = x.options.map(o => o.text);
    if (x.type === 'choice' && right.length !== 1) errs.push('exactly one right option');
    if (x.type === 'multi' && !right.length) errs.push('no right tick');
    if (new Set(texts).size !== texts.length) errs.push('repeated option');
    if (x.options.length < 2) errs.push('fewer than two options');
    for (const o of x.options) if (!o.correct && !codes.has(o.code)) errs.push('unnamed code ' + o.code);
    if (x.type === 'choice' && !V.checkChoice(x.options, right[0]?.id).correct) errs.push('rejects its right option');
    if (x.type === 'multi' && !V.checkMulti(x.options, right.map(o => o.id), x.setTraps).correct) errs.push('rejects its right ticks');
    for (const t of x.setTraps || []) if (!codes.has(t.code)) errs.push('unnamed set-trap code ' + t.code);
  } else errs.push('unknown type ' + x.type);
  ok(`${where} ${id}: well-formed, accepts its own answer, no trap accepted or inside the window, every code named`, errs.length === 0, errs);
}
for (const [id, x] of Object.entries(QQ)) check(id, x, 'Lesson');

const sheetNums = X => Object.entries(X).filter(([k]) => /^[pf]-/.test(k)).flatMap(([, x]) => (x.type === 'number' ? [x.answer] : x.type === 'fields' ? x.fields.map(f => f.answer) : []));
const has = (got, want, t = 0.05) => want.every(w => got.some(g => near(g, w, t)));
for (const [mid, p] of Object.entries(Q.PRACTICE)) {
  ok(`Practice ${mid}: ${p.count} sheets of ${p.ids.join(' and ')}`, p.count === 8 && p.ids.length === 2);
  for (let k = 0; k < p.count; k++) { const X = p.questions(k); for (const id of p.ids) check(id, X[id], `Practice ${mid} #${k + 1}`); }
}
const SHEETS = { 'Practice share:': ['who', 0], 'Practice axis:': ['who', 1], 'Practice stem:': ['shape', 0], 'Practice cum 100 to 200:': ['shape', 1], 'Practice center:': ['typical', 0], 'Practice sd:': ['typical', 1], 'Practice fence:': ['flag', 0] };
for (const [k, [mid, j]] of Object.entries(SHEETS)) {
  const want = line(k).slice(k.length).split('|').map(s => s.replace(/\(drawn[^)]*\)/, '').replace(/IQR [\d.]+/, '').replace(/^.*→/, '→'));
  const bad = want.map((w, i) => { const X = Q.PRACTICE[mid].questions(i), got = sheetNums({ [Q.PRACTICE[mid].ids[j]]: X[Q.PRACTICE[mid].ids[j]] }), ws = nums(w); return has(got, ws) ? null : [i + 1, got, ws]; }).filter(Boolean);
  ok(`${k} the eight sheets’ answers are A10.2’s`, want.length === 8 && bad.length === 0, bad);
}
const decideKeeps = Array.from({ length: 8 }, (_, i) => /^Keep/.test(Q.PRACTICE.flag.questions(i)['p-o-decide'].options.find(o => o.correct).text)).filter(Boolean).length;
ok('Practice decisions: half the eight sheets keep the day, half remove it', decideKeeps === 4, decideKeeps);

ok('Final: 15 items, three per lesson, pass mark 12, first try, four rounds, no hints', Q.FINAL_IDS.length === 15 && Q.PASS_MARK === 12 && LAB.final.passMark === 12 && LAB.final.firstTry === true && LAB.final.sets === 4 && Q.FINAL_SETS.length === 4
  && ['f-l-', 'f-w-', 'f-s-', 'f-t-', 'f-o-'].every(p => Q.FINAL_IDS.filter(id => id.startsWith(p)).length === 3) && [1, 2, 3, 4].every(r => Q.FINAL_IDS.every(id => !(Q.finalQuestions(r)[id].hints || []).length)));
const FIN = { 'Final share:': 'f-w-rel', 'Final bar:': 'f-w-bar', 'Final axis:': 'f-w-axis', 'Final stem:': 'f-s-stem', 'Final cum 100 to 200:': 'f-s-cum', 'Final center:': 'f-t-center', 'Final sd:': 'f-t-sd', 'Final fence:': 'f-o-fence' };
for (let r = 1; r <= 4; r++) {
  const X = Q.finalQuestions(r);
  for (const id of Q.FINAL_IDS) check(id, X[id], `Final round ${'ABCD'[r - 1]}`, 0);
  const bad = Object.entries(FIN).map(([k, id]) => { const w = line(k).slice(k.length).split('|')[r - 1].replace(/\(drawn[^)]*\)/, '').replace(/IQR [\d.]+/, '').replace(/^.*→/, '→'), got = sheetNums({ [id]: X[id] }); return has(got, nums(w)) ? null : [id, got, nums(w)]; }).filter(Boolean);
  ok(`Final round ${'ABCD'[r - 1]}: every number answer is A10.2’s`, bad.length === 0, bad);
  ok(`Final round ${'ABCD'[r - 1]}: the histogram’s shape is computed from its bin counts (${Q.shapeOf(X.round.hist)})`, X['f-s-hist'].options.find(o => o.correct).text === Q.shapeOf(X.round.hist));
}
ok('The four rounds’ histograms cover skewed right, skewed left, two peaks and roughly symmetric', new Set(Q.FINAL_SETS.map(R => Q.shapeOf(R.hist))).size === 4, Q.FINAL_SETS.map(R => Q.shapeOf(R.hist)));

// ---- 4. Kinds, skills, missions, benches ----
const kinds = Q.questionKinds(), allIdeas = new Set(Object.values(kinds).flat()), skills = Object.values(Q.TOPICS).flat();
ok('101 question kinds: 71 lesson items, 5 written, 15 final, 10 practice; all lowercase', Object.keys(kinds).length === 101 && Object.keys(kinds).filter(k => k.startsWith('f-')).length === 15 && Object.keys(kinds).filter(k => k.startsWith('p-')).length === 10 && Object.keys(kinds).every(k => /^[a-z0-9-]+$/.test(k)));
ok('All 21 skills are practised and tracked, and every one is on the final', skills.length === 21 && skills.every(i => allIdeas.has(i)) && skills.every(i => Q.FINAL_IDS.some(id => kinds[id].includes(i))), skills.filter(i => !allIdeas.has(i) || !Q.FINAL_IDS.some(id => kinds[id].includes(i))));
const pageText = read('trailhead-count.js') + (read('components/labs.js').match(/export const BOARD_AFTER = \[[^\]]*\]/) || [''])[0];
ok('Every lesson item is shown on its own lesson page (trailhead-count.js, or the board’s BOARD_AFTER list, names each id once)', Object.keys(QQ).every(id => pageText.split(`'${id}'`).length === 2), Object.keys(QQ).filter(id => pageText.split(`'${id}'`).length !== 2));
ok('Five missions in story order with their badges (the topic names)', LAB.missions.map(m => m.id).join() === 'log,who,shape,typical,flag' && LAB.missions.map(m => m.badge).join() === 'Statistical Questions and Variables,Displaying Categorical Data,Displaying Quantitative Data,Measuring Center and Spread,Box Plots, Outliers and Comparing Groups');
ok('LAB: root class .thc, final “Unit 1 Final”, extension “Unit 1 Report”', /\bthc\b/.test(LAB.rootClass) && LAB.final.title === 'Unit 1 Final' && LAB.extension.title === 'Unit 1 Report');
ok('The workbench has 16 cards, each with a simple and an advanced side', Object.keys(WORKBENCH).length === 16 && Object.values(WORKBENCH).every(w => w.simple && w.advanced && w.title));
ok('Every misconception code in A8 is named with feedback', Object.keys(Q.MISCONCEPTIONS).length === 56 && Object.keys(Q.FIX).every(k => Q.FIX[k] && Q.FIX[k].length > 5));
ok('Counter bench presets each log 100 passes, from 50, 82 and 100 people', M.COUNTER_PRESETS.map(p => M.counter(...p)).map(c => `${c.passes}/${c.people}`).join() === '100/50,100/82,100/100');
ok('Flyer bench: drawn ratio (100 − s) ÷ (80 − s) is 1.25 at 0, 1.5 at 40, 5 at 75; the true ratio is 1.25', near(M.drawnRatio(0), 1.25, 1e-9) && near(M.drawnRatio(40), 1.5, 1e-9) && near(M.drawnRatio(75), 5, 1e-9) && M.TRUE_RATIO === 1.25);
ok('Cumulative reader presets: 34% below 100 and 93% below 200', M.SEASON_CUM.find(c => c.below === 100).percent === 34 && M.SEASON_CUM.find(c => c.below === 200).percent === 93);
ok('Drag a day: past 102 Tuesday no longer moves the median (102), while the mean keeps growing', [120, 300, 500].every(t => K.median([...M.without(M.weekdays(4), M.WEB), t]) === 102) && K.mean([...M.without(M.weekdays(4), M.WEB), 500]) > K.mean([...M.without(M.weekdays(4), M.WEB), 300]));

// ---- 5. Decisions change the data (the board and the brief read applyDecisions) ----
const L = d => ({ wd: M.applyDecisions(r => !r.weekend, d), we: M.applyDecisions(r => r.weekend, d) });
ok('No decisions: 20 weekdays and 8 weekends (nothing is removed by default)', L({}).wd.length === 20 && L({}).we.length === 8);
ok('Removing the web day leaves the 19 clean weekdays (median 99, IQR 17); keeping it leaves 20', L({ web: 'remove' }).wd.join() === M.WDC.join() && K.median(L({ web: 'remove' }).wd) === 99 && K.iqr(L({ web: 'remove' }).wd) === 17 && L({ web: 'keep' }).wd.length === 20);
ok('Removing the event day changes the weekends (7 days, 486 gone); removing the rain day takes 41 from the weekdays', L({ event: 'remove' }).we.length === 7 && !L({ event: 'remove' }).we.includes(486) && !L({ rain: 'remove' }).wd.includes(41));
ok('The lesson’s answers: remove the web day, keep the event and the rain day', M.CASES.map(c => `${c.id}:${c.truth}`).join() === 'web:remove,event:keep,rain:keep');
ok('Decisions are saved with a reason and survive a reload (stored in progress data, written with save = true)', /P\.setData\('decisions', \{ \.\.\.decisionsOf\(P\), \[C\.id\]: \{ choice: c\.value, reason: why\.value\.trim\(\) \} \}, true\)/.test(read('components/labs.js')) && /words? .*3|3 .*words?|split\(\/\\s\+\/\)/.test(read('components/labs.js')));
ok('The brief draws its box plots and summaries from the decisions, and flags a decision that differs from the lesson’s', (t => /decidedLists\(P\)/.test(t) && /Check this decision against the hourly log/.test(t) && /d\.choice !== c\.truth/.test(t))(read('components/brief.js')));

// ---- 6. Disclaimers (B6), what's said before Lesson 5, and the 1.5 × IQR rule ----
const B6 = ['This trail association and its data are fictional. The numbers are in the range real trail studies report.', 'A trail counter counts passes, not people. Real programs also check each counter against counts made in person.', 'A classroom report, not advice on managing a real trail.'];
ok('The three B6 strings, word for word, in DISCLAIMERS, and the fault note', M.DISCLAIMERS.length === 3 && B6.every((t, i) => plain(M.DISCLAIMERS[i]) === t) && plain(M.FAULT_NOTE) === 'The hour-by-hour pattern of this fault is invented for the lesson.');
const labSrc = read('trailhead-count.js');
ok('String 1 on the opening and beside the log; string 2 inside the counter bench; all three in the brief’s footer; the fault note on the evidence board', /const opening = [^\n]*FICTION_NOTE/.test(labSrc) && /notes\(FICTION_NOTE\), sim\('The counter’s log', logTable\(\)\)/.test(labSrc)
  && /export function counterBench[\s\S]*?PASSES_NOTE[\s\S]*?export function surveyBench/.test(read('components/labs.js')) && /footer[^\n]*DISCLAIMERS/.test(read('components/brief.js')) && /export function evidenceBoard[\s\S]*FAULT_NOTE/.test(read('components/labs.js')));
const before5 = JSON.stringify([Object.entries(QQ).filter(([id]) => !/^(o-|kc-o-)/.test(id)), Object.entries(Q.WRITTEN).filter(([id]) => id !== 'o-write'), Object.entries(WORKBENCH).filter(([k]) => !['box', 'fences', 'investigate'].includes(k)),
  [1, 2, 3, 4, 5, 6, 7, 8].map(i => [Q.PRACTICE.log.questions(i - 1), Q.PRACTICE.who.questions(i - 1), Q.PRACTICE.shape.questions(i - 1), Q.PRACTICE.typical.questions(i - 1)]), labSrc.slice(0, labSrc.indexOf('function flagPage')), M.SEASON_NOTE]);
ok('Before Lesson 5 nothing calls the strange Tuesday a fault (lessons 1–4: items, written prompts, workbench cards, practice, pages, the season note)', !/fault|broken|malfunction|spider|web over|cobweb/i.test(before5), (before5.match(/.{40}(fault|broken|malfunction|spider|cobweb).{40}/i) || [])[0]);
const allSrc = plain(['trailhead-count.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/brief.js'].map(read).join('\n'));
ok('The lab never says trail managers (or any program) use the 1.5 × IQR rule', !/(manager|association|program|agenc|park|cit(y|ies))[^.]{0,80}\b(use|uses|apply|applies|follow|follows)\b[^.]{0,40}1\.5/i.test(allSrc));
ok('No real counter brand or model is named', !/\b(eco-?counter|trafx|trail ?master|pyro-?box|ZELT|diamond traffic)\b/i.test(allSrc));
ok('Sources: seven, all https', M.REFS.length === 7 && M.REFS.every(([t, u]) => t && /^https:\/\//.test(u)));

// ---- 7. Curriculum mapping ----
const act = ACTIVITIES.find(a => a.id === 'trailhead-count');
ok('Activity: lab, live, MTB, home stats.questions-and-variables, route learning-lab/trailhead-count/', act && act.type === 'lab' && act.status === 'live' && !act.sport && act.home === 'stats.questions-and-variables' && act.route === 'learning-lab/trailhead-count/');
ok('Stages: the five topics open their lessons, labelled with the topic names', act && JSON.stringify(Object.fromEntries(Object.entries(act.stages).map(([k, s]) => [k, [s.route, s.label]]))) === JSON.stringify({
  'stats.questions-and-variables': ['log', 'Lesson 1: Statistical Questions and Variables'], 'stats.categorical-displays': ['who', 'Lesson 2: Displaying Categorical Data'], 'stats.quantitative-displays': ['shape', 'Lesson 3: Displaying Quantitative Data'],
  'stats.center-and-spread': ['typical', 'Lesson 4: Measuring Center and Spread'], 'stats.comparing-distributions': ['flag', 'Lesson 5: Box Plots, Outliers and Comparing Groups'] }), act && act.stages);
const statsText = readFileSync(new URL('../content/classes/statistics.mjs', import.meta.url), 'utf8');
ok('Tracking: gameId trailhead-count, all 101 kinds mapped, the 21 skills each under its own topic and listed in the course', act && act.tracking.gameId === 'trailhead-count' && Object.keys(act.tracking.questions).length === 101 && act.skills.length === 21
  && act.skills.every(s => { const [course, topic, idea] = s.split('.'); return course === 'stats' && Q.TOPICS['stats.' + topic]?.includes(idea) && statsText.includes(`'${idea}`); }), act && act.skills);

// ---- Review fixes (spec Addendum 1) ----
{
  const K = M.K, tue = M.WD.indexOf(M.WEEKS[3][1]), labs = read('components/labs.js'), page = read('trailhead-count.js');
  const iqr20 = [], iqr5 = [];
  for (let t = 60; t <= 500; t += 20) { const a = M.WD.slice(); a[tue] = t; iqr20.push(K.iqr(a)); const w = M.weekdays(4).slice(); w[1] = t; iqr5.push(K.iqr(w)); }
  ok('I1: the drag bench’s IQR is of all 20 weekdays: it stays between 15.5 and 18 over the whole slider (five days alone: up to 209)', Math.min(...iqr20) >= 15.5 && Math.max(...iqr20) <= 18 && Math.max(...iqr5) > 150 && /WD\.map\(\(v, i\) => \(i === tue \? t : v\)\)/.test(labs), [Math.min(...iqr20), Math.max(...iqr20), Math.max(...iqr5)]);
  ok('N1: the evidence board stays closed until o-five, o-fence, o-flags and o-whisker are answered, and those come before it on the page', /export const BOARD_AFTER = \['o-five', 'o-fence', 'o-flags', 'o-whisker'\]/.test(labs) && /if \(!done\(ctx\.progress, BOARD_AFTER\)\) return/.test(labs) && page.indexOf('Qs(ctx, BOARD_AFTER)') > -1 && page.indexOf('Qs(ctx, BOARD_AFTER)') < page.indexOf("sim('Evidence board'"));
  const st = K.stemplot(M.WD, { unit: 10, hi: 200 });
  ok('N3: the weekday stemplot is built from all 20 weekdays, with 412 listed apart as HI and stems 4 to 12', st.hi.join() === '412' && st.stems[0].stem === 4 && st.stems.at(-1).stem === 12 && /stemplotTable\(WD, \{ key: KEY/.test(read('logic/questions.js')));
  const multis = Object.values(QQ).filter(q => q.type === 'multi' || q.type === 'choice'), onTop = multis.filter(q => { const k = q.options.filter(o => o.correct).length; return k < q.options.length && q.options.slice(0, k).every(o => o.correct); });
  ok(`N6: no choice or tick-all item (${multis.length}) has its right option(s) on top`, multis.length > 30 && !onTop.length, onTop.map(q => q.id));
  const wbText = JSON.stringify(WORKBENCH);
  ok('N7: the resistance example’s numbers come from the model (SD with and without the web day, the two medians)', wbText.includes(`from ${Q.R(M.sd(M.WD))} to ${Q.R(M.sd(M.WDC))}, and the median only from ${Q.R(K.median(M.WD))} to ${Q.R(K.median(M.WDC))}`) && !/72\.49|17\.54/.test(read('logic/workbench.js')));
  ok('N5: the shell calls the parts “lessons”', LAB.stageWord === 'lesson');
  ok('N8: the brief promises the survey tables, not survey answers', /the survey tables/.test(read('components/brief.js')) && !/your survey answers/.test(read('components/brief.js')));
  const V = await kit('validate.js'), spec = { answer: 102, tolerance: 0, unit: 'passes' };
  ok('N10: “102 passes” reads as 102; an unreadable answer only mentions π when π was typed', V.checkNumber(spec, '102 passes').correct && V.checkNumber(spec, '102passes').correct && !/π/.test(V.checkNumber(spec, 'lots').message) && /π/.test(V.checkNumber(spec, 'pi pi').message));
}

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
