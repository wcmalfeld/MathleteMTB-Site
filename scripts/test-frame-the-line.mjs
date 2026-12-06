#!/usr/bin/env node
// Tests for Frame the Line (learning-lab/frame-the-line/): the PRD's section
// 30 calculations, the misconception list (section 31), the kit's new line
// and interval checkers, every question in every practice set and
// certification round, and the curriculum mapping.
//   node scripts/test-frame-the-line.mjs   (add -v to list every check)

const base = new URL('../learning-lab/frame-the-line/', import.meta.url);
const F = await import(new URL('logic/film.js', base));
const Q = await import(new URL('logic/questions.js', base));
const { WORKBENCH } = await import(new URL('logic/workbench.js', base));
const E = await import(new URL('../learning-lab/lesson-kit/expr.js', import.meta.url));
const EQ = await import(new URL('../learning-lab/lesson-kit/equation.js', import.meta.url));
const IV = await import(new URL('../learning-lab/lesson-kit/interval.js', import.meta.url));
const V = await import(new URL('../learning-lab/lesson-kit/validate.js', import.meta.url));
const { ACTIVITIES } = await import('../content/classes/activities.mjs');
const { loadClasses } = await import('../content/classes/model.mjs');

const fs = await import('node:fs');
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const mb = (eq, x, y) => { const L = EQ.lineOf(eq, x, y); return L && !L.vertical ? [Number(L.m), Number(L.b)] : L; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- 1. Writing linear equations ----
ok('C = 420d + 1800: C(3) = 3060', F.C(3) === 3060 && Number(E.value('420d + 1800', { d: 3 })) === 3060);
ok('Slope 420 and point (3, 3060) → b = 1800 → C = 420d + 1800', 3060 - 420 * 3 === 1800 && E.checkExpression(Q.QUESTIONS['w-sp-eq'], '420d + 1800').correct);
ok('Two points (1, 2220), (5, 3900): slope 420, intercept 1800', (3900 - 2220) / (5 - 1) === 420 && 2220 - 420 === 1800 && Q.QUESTIONS['w-2p-m'].answer === 420 && Q.QUESTIONS['w-2p-b'].answer === 1800);
ok('Table: 0 → 1800, 1 → 2220, 2 → 2640, 3 → 3060, 4 → 3480, 5 → 3900', F.BUDGET_TABLE.map(r => r.join('→')).join(' ') === '0→1800 1→2220 2→2640 3→3060 4→3480 5→3900');
ok('Description challenges: 95d + 350, 140n + 600, 65h + 250, 310d + 900', [['w-ch-camera', '95d + 350'], ['w-ch-travel', '140n + 600'], ['w-ch-edit', '65h + 250'], ['w-ch-location', '310d + 900']].every(([id, a]) => E.checkExpression(Q.QUESTIONS[id], a).correct));

// ---- 2. Slope-intercept form ----
ok('C = 420d + 1800: slope 420, intercept 1800', same(mb('C = 420d + 1800', 'd', 'c'), [420, 1800]));
ok('C = 300d + 2000: slope 300, intercept 2000', same(mb('C = 300d + 2000', 'd', 'c'), [300, 2000]));
ok('2C − 840d = 3600 converts to C = 420d + 1800', same(mb('2C - 840d = 3600', 'd', 'c'), [420, 1800]) && E.checkExpression(Q.QUESTIONS['si-rewrite'], '420d + 1800').correct);
ok('S + 40h = 600 → S = −40h + 600; 3E − 270h = 360 → E = 90h + 120', same(mb('S + 40h = 600', 'h', 's'), [-40, 600]) && same(mb('3E - 270h = 360', 'h', 'e'), [90, 120]));

// ---- 3. Point-slope form ----
ok('C − 3060 = 420(d − 3) ≡ C = 420d + 1800', same(mb('C - 3060 = 420(d - 3)', 'd', 'c'), [420, 1800]));
ok('E − 1200 = 150(h − 4) ≡ E = 150h + 600', same(mb('E - 1200 = 150(h - 4)', 'h', 'e'), [150, 600]));
ok('S − 400 = −40(h − 5) ≡ S = −40h + 600; M − 60 = 15(h − 0) ≡ M = 15h + 60', same(mb('S - 400 = -40(h - 5)', 'h', 's'), [-40, 600]) && same(mb('M - 60 = 15(h - 0)', 'h', 'm'), [15, 60]));
const psq = Q.QUESTIONS['ps-eq'];
ok('Point-slope answers must be in point-slope form (slope-intercept is the right line, wrong form)', EQ.checkLine(psq, 'C - 3060 = 420(d - 3)').correct && (r => !r.correct && r.code === 'unreadable')(EQ.checkLine(psq, 'C = 420d + 1800')));
ok('Point-slope accepts the equivalent arrangement y − y₁ = m(x − x₁) with spaces or no spaces', EQ.checkLine(psq, 'c-3060=420(d-3)').correct);

// ---- 4. Graphing ----
ok('C = 420d + 1800: y-intercept (0, 1800), slope 420', F.C(0) === 1800 && F.C(1) - F.C(0) === 420);
ok('S = 600 − 40h: y-intercept (0, 600), x-intercept (15, 0)', F.Sf(0) === 600 && F.Sf(15) === 0);
ok('2h + S = 600 has the intercept (300, 0) — the correct point the PRD text calls incorrect', 2 * 300 + 0 === 600 && Q.QUESTIONS['gr-std-x'].answer === 300);
ok('3x + 4y = 24: (8, 0) and (0, 6)', (t => t.some(p => p.x === 8 && p.y === 0) && t.some(p => p.x === 0 && p.y === 6))(Q.QUESTIONS['gr-std2'].targets));
ok('y = 700 is horizontal (slope 0); x = 4 is vertical (undefined slope, not a function)', same(mb('y = 700', 'x', 'y'), [0, 700]) && Number(EQ.lineOf('x = 4', 'x', 'y').vertical) === 4 && Q.QUESTIONS['gr-v-func'].options.find(o => o.correct).text.startsWith('No'));

// ---- 5. Domain and range ----
const civ = (id, raw) => IV.checkInterval(Q.QUESTIONS[id], raw);
ok('C(d), 0 ≤ d ≤ 8: domain [0, 8], range [1800, 5160]', civ('dr-domain', '[0, 8]').correct && civ('dr-range', '[1800, 5160]').correct && F.C(8) === 5160 && F.APPROVED === 5160);
ok('S(h), 0 ≤ h ≤ 15: domain [0, 15], range [0, 600]', civ('dr-s-domain', '[0, 15]').correct && civ('dr-s-range', '[0, 600]').correct);
ok('Interval answers also accept inequalities (0 ≤ d ≤ 8, 0 <= d <= 8)', civ('dr-domain', '0 ≤ d ≤ 8').correct && civ('dr-domain', '0 <= d <= 8').correct);
ok('Open and closed endpoints: (1, 6] right; [1, 6] caught as open-closed', civ('dr-g-dom', '(1, 6]').correct && civ('dr-g-dom', '[1, 6]').code === 'open-closed');
ok('Backwards intervals and “all real numbers” are caught', civ('dr-range', '[5160, 1800]').code === 'reversed-interval' && civ('dr-domain', 'all real numbers').code === 'all-reals');
ok('Discrete vs continuous: whole days give {0…8} and the nine costs; [0, 8] is caught', (x => x.options.find(o => o.correct).text === '{0, 1, 2, 3, 4, 5, 6, 7, 8}' && x.options.some(o => o.code === 'discrete-continuous'))(Q.QUESTIONS['dr-whole']) && Q.QUESTIONS['dr-whole-range'].options.find(o => o.correct).text === '{' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(F.C).join(', ') + '}');

// ---- 6. Function notation ----
ok('C(0) = 1800, C(2) = 2640, C(5) = 3900, C(8) = 5160', [[0, 1800], [2, 2640], [5, 3900], [8, 5160]].every(([d, c]) => F.C(d) === c) && V.checkFields(Q.QUESTIONS['fn-evals'].fields, { c0: '1800', c2: '2640', c5: '3900', c8: '5160' }).correct);
ok('S(5) = 400; E(5) = 570', F.Sf(5) === 400 && F.Ef(5) === 570 && Q.QUESTIONS['fn-s5'].answer === 400 && Q.QUESTIONS['fn-e5'].answer === 570);
ok('One input, one output: function. One input, several outputs: not. Shared outputs: still a function', Q.isFunctionPairs([[1, 2], [2, 4]]) && !Q.isFunctionPairs([[1, 12], [1, 18], [1, 24], [2, 15]]) && Q.isFunctionPairs([[1, 6], [2, 9], [3, 6], [4, 12]]));
ok('The director’s dashboard functions match the models', F.FUNCTIONS.every(f => [0, 1, 5].every(x => f.b + f.m * x === ({ C: F.C, S: F.Sf, E: F.Ef })[f.id](x))));

// ---- 7. Misconceptions (section 31) ----
const q = id => Q.QUESTIONS[id], code = (x, raw) => V.checkNumber(x, raw).code, ecode = (id, raw) => E.checkExpression(q(id), raw).code, opts = (id, c) => q(id).options.some(o => !o.correct && o.code === c);
ok('Confusing slope with y-intercept (1800d + 420; m = 1800)', ecode('w-desc', '1800d + 420') === 'm-b-swap' && code(q('si-m'), '1800') === 'm-b-swap');
ok('Interpreting the slope as the starting cost', opts('si-m-mean', 'slope-as-start') && opts('w-fixed', 'slope-as-start'));
ok('Writing the slope as a reciprocal (4/1680)', code(q('w-2p-m'), String(4 / 1680)) === 'reciprocal');
ok('Substituting into a two-point calculation incorrectly', code(q('w-sp-b'), '1260') === 'two-point-sub' && code(q('w-2p-m'), '1680') === 'two-point-sub');
ok('Sign errors in point-slope form (C + 3060 = 420(d + 3))', EQ.checkLine(psq, 'C + 3060 = 420(d + 3)').code === 'ps-sign');
ok('Distributing incorrectly when converting', ecode('ps-e-si', '150h + 1200') === 'distribute-error' && code(q('ps-step'), '3') === 'distribute-error');
ok('Graphing slope in the wrong direction (+150 for a falling line)', code(q('gr-c-m'), '150') === 'slope-direction');
ok('Confusing x- and y-intercepts', code(q('gr-s-xint'), '600') === 'intercept-swap' && code(q('gr-s-yint'), '15') === 'intercept-swap');
ok('Treating a vertical line as a function of x', opts('gr-v-func', 'vertical-function') && opts('fn-vlt', 'vertical-function'));
ok('Assuming domain and range are always all real numbers', opts('dr-all', 'all-reals') && civ('dr-s-domain', 'all real numbers').code === 'all-reals');
ok('Ignoring practical input constraints', opts('dr-all', 'ignore-constraints') && opts('dr-whole', 'ignore-constraints'));
ok('Treating discrete schedules as continuous without saying so', opts('dr-whole', 'discrete-continuous') && opts('dr-dots', 'discrete-continuous'));
ok('Treating function notation as multiplication', code(q('fn-c3'), String(1800 * 420 * 3)) === 'fn-multiply' && opts('fn-mult', 'fn-multiply'));
ok('Thinking every relation is a function', opts('fn-c', 'every-relation'));
ok('Assuming multiple inputs can’t share an output', opts('dr-share', 'shared-output') && opts('dr-dots', 'shared-output'));
ok('Every misconception code a question uses is named', (() => { const codes = new Set(); const add = x => { for (const o of x.options || []) if (!o.correct) codes.add(o.code); for (const t of x.traps || []) codes.add(t.code); for (const f of x.fields || []) for (const t of f.traps || []) codes.add(t.code); }; Object.values(Q.QUESTIONS).forEach(add); for (let r = 1; r <= 4; r++) Object.values(Q.finalQuestions(r)).forEach(x => x && x.type && add(x)); codes.delete('wrong'); const missing = [...codes].filter(c => !Q.MISCONCEPTIONS[c]); return missing.length === 0 || console.log(missing); })());

// ---- 8. Every question ----
function checkQ(id, x, where) {
  const bad = [];
  if (!x || !x.prompt || typeof x.prompt !== 'string' || !Array.isArray(x.ideas) || !x.ideas.length || !x.ideas.every(i => Q.IDEAS[i])) bad.push('fields/ideas');
  if (!x.hints || x.hints.length !== 3 || !x.solution) bad.push('hints/solution');
  if (x.type === 'number') { if (!V.checkNumber(x, String(x.answer)).correct) bad.push('own answer'); if ((x.traps || []).some(t => V.checkNumber(x, String(t.value)).correct)) bad.push('trap = answer'); }
  if (x.type === 'fields') { if (!V.checkFields(x.fields, Object.fromEntries(x.fields.map(f => [f.id, String(f.answer)]))).correct) bad.push('own answer'); }
  if (x.type === 'expression') { if (!E.checkExpression(x, x.answer).correct) bad.push('own answer'); if ((x.traps || []).some(t => E.checkExpression(x, t.expr).correct)) bad.push('trap = answer'); }
  if (x.type === 'line') { if (!EQ.checkLine(x, x.answer).correct) bad.push('own answer'); if ((x.traps || []).some(t => EQ.checkLine(x, t.eq).correct)) bad.push('trap = answer'); }
  if (x.type === 'interval') { if (!IV.checkInterval(x, x.answer).correct) bad.push('own answer'); if ((x.traps || []).some(t => IV.checkInterval(x, t.text).correct || IV.checkInterval(x, t.text).code !== t.code)) bad.push('interval trap'); }
  if (x.type === 'choice' && x.options.filter(o => o.correct).length !== 1) bad.push('one right');
  if ((x.type === 'choice' || x.type === 'multi') && new Set(x.options.map(o => o.text)).size !== x.options.length) bad.push('dup options');
  if (x.type === 'multi' && !x.options.some(o => o.correct)) bad.push('none right');
  if (x.type === 'plot') { const G = x.grid; if (!x.targets.every(t => t.x >= G.x[0] && t.x <= G.x[1] && t.y >= G.y[0] && t.y <= G.y[1] && (!G.profile || ((t.x - G.x[0]) % (G.sx || 1) === 0 && (t.y - G.y[0]) % (G.sy || 1) === 0)))) bad.push('targets off-grid'); if (!G.profile) bad.push('plot grids use profile mode (no map art, no answer table)'); }
  if (x.type === 'lineplot') { const G = x.grid, L = x.line; const pts = L.vertical !== undefined ? [G.y[0], G.y[1]].map(y => [L.vertical, y]) : [G.x[0], G.x[1]].map(v => [v, L.m * v + L.b]); if (!pts.some(([a, b]) => b >= G.y[0] && b <= G.y[1] && a >= G.x[0] && a <= G.x[1])) bad.push('line off-grid'); }
  if (id !== id.toLowerCase() || !/^[a-z0-9-]+$/.test(id)) bad.push('id');
  return bad.length ? `${where} ${id}: ${bad.join(', ')}` : null;
}
const problems = Object.entries(Q.QUESTIONS).map(([id, x]) => checkQ(id, x, 'stage')).filter(Boolean);
for (const [list, fn, ids, name] of [[Q.TWO_POINT_PRACTICE, Q.twoPointPractice, Q.TWO_POINT_IDS, 'two-point'], [Q.SI_PRACTICE, Q.siPractice, Q.SI_PRACTICE_IDS, 'si'], [Q.PS_PRACTICE, Q.psPractice, Q.PS_PRACTICE_IDS, 'ps'], [Q.DOMAIN_PRACTICE, Q.domainPractice, Q.DOMAIN_PRACTICE_IDS, 'domain'], [Q.FN_PRACTICE, Q.fnPractice, Q.FN_PRACTICE_IDS, 'fn'], [Q.GRAPH_PRACTICE, Q.graphPractice, Q.GRAPH_PRACTICE_IDS, 'graph']])
  for (let n = 0; n < list.length; n++) { const S_ = fn(n); for (const id of ids) { const r = checkQ(id, S_[id], name + n); if (r) problems.push(r); } }
for (let r = 1; r <= Q.FINAL_SETS.length; r++) { const X = Q.finalQuestions(r); for (const id of Q.FINAL_IDS) { const x = checkQ(id, X[id], 'round' + r); if (x) problems.push(x); } }
ok('Every stage, practice and certification question is well-formed and accepts its own answer (traps never do)', problems.length === 0, problems.slice(0, 6));
ok('Practice relations include both functions and non-functions', (s => s.has(true) && s.has(false))(new Set([0, 1, 2, 3, 4, 5].map(n => Q.fnPractice(n)['fx-func'].options.find(o => o.correct).id === 'y'))));
ok('Certification: 12 questions, two per topic, pass mark 10, four rounds with different numbers', Q.FINAL_IDS.length === 12 && Q.PASS_MARK === 10 && Q.FINAL_SETS.length === 4 && new Set([1, 2, 3, 4].map(r => Q.finalQuestions(r)['fa-2pt'].answer)).size === 4
  && Q.OBJECTIVES.every(o => Q.FINAL_IDS.filter(id => Q.finalQuestions(1)[id].ideas.some(i => o.ideas.includes(i))).length >= 2));
ok('Certification rounds include both a vertical and a horizontal line, and both function answers', (s => s.has('v') && s.has('h'))(new Set(Q.FINAL_SETS.map(x => (x.hv.vertical !== undefined ? 'v' : 'h')))) && (s => s.size === 2)(new Set(Q.FINAL_SETS.map(x => Q.isFunctionPairs(x.rel)))));
ok('Certification intercepts are whole grid points', [1, 2, 3, 4].every(r => Q.finalQuestions(r)['fd-ints'].targets.every(t => Number.isInteger(t.x) && Number.isInteger(t.y) && t.x <= 10 && t.y <= 10)));
ok('Workbench: simple and advanced content for every entry', Object.values(WORKBENCH).every(w => w.simple.concept && w.simple.formula && w.advanced.full && w.advanced.steps.length && w.advanced.errors.length));
ok('Three fictional film concepts with their own art text; the money and storage notes are present', F.CONCEPTS.length === 3 && new Set(F.CONCEPTS.map(c => c.blurb)).size === 3 && /fictional/.test(F.MONEY_NOTE) && /simplified/.test(F.STORAGE_NOTE));
ok('The fixed-cost breakdown adds up to $1,800', F.FIXED_PARTS.reduce((a, [, v]) => a + v, 0) === F.BUDGET.fixed);
ok('The timeline has a phase for every stage', F.TIMELINE.length === 6 && F.TIMELINE.every(t => Q.MISSIONS.some(m => m.id === t.mission)));

// ---- 9. Curriculum ----
const act = ACTIVITIES.find(a => a.id === 'frame-the-line'), model = loadClasses(), skillIds = new Set(model.skills.map(s => s.id)), K = Q.questionKinds();
ok('Activity registered at its own route', act && act.route === 'learning-lab/frame-the-line/' && act.tracking.gameId === 'frame-the-line' && act.home === 'alg1.writing-linear-equations');
ok('Every question kind maps to real skills', Object.keys(K).every(k => (act.tracking.questions[k] || []).length && act.tracking.questions[k].every(s => skillIds.has(s))));
ok('It covers all six topics and every skill of Unit 4', (m => m.length === 18 && m.every(s => act.skills.includes(s.id)))(model.skills.filter(s => s.topic.unit.title === 'Linear Equations and Functions' && s.topic.course.id === 'alg1')), model.skills.filter(s => s.topic.unit.title === 'Linear Equations and Functions' && s.topic.course.id === 'alg1' && !act.skills.includes(s.id)).map(s => s.id));
ok('Each topic opens its own stage', Object.keys(act.stages).length === 6 && Object.values(act.stages).every(s => Q.MISSIONS.some(m => m.id === s.route)));
ok('Graded ids are unique across stages, and no id clashes with practice or certification ids', (() => { const seen = new Set(); const stage = Q.MISSIONS.every(m => m.graded.every(id => Q.QUESTIONS[id] && !seen.has(id) && seen.add(id))); const other = [...Q.TWO_POINT_IDS, ...Q.SI_PRACTICE_IDS, ...Q.PS_PRACTICE_IDS, ...Q.DOMAIN_PRACTICE_IDS, ...Q.FN_PRACTICE_IDS, ...Q.FINAL_IDS]; return stage && other.every(id => !seen.has(id)) && new Set(other).size === other.length; })());

// ---- 10. Review fixes (reports/frame-the-line-review.md, 2026-12-05) ----
const LABSRC = fs.readFileSync(new URL('frame-the-line.js', base), 'utf8');
ok('F1: the certification counts only answers right on the first try', /passMark: PASS_MARK, firstTry: true/.test(LABSRC) && /right on the first try this round/.test(LABSRC));
const fbPos = [1, 2, 3, 4].map(r => Q.finalQuestions(r)['fb-mean'].options.findIndex(o => o.correct));
ok('F2: the final\'s fb-mean right answer moves between rounds', new Set(fbPos).size > 1, fbPos);
ok('F2: ff-func keeps its Function / Not a function order', [1, 2, 3, 4].every(r => Q.finalQuestions(r)['ff-func'].options.map(o => o.id).join('') === 'yn'));
const g = Q.QUESTIONS['fn-ctx-graph'];
ok('F6: fn-ctx-graph has traps (E(1), and 90(2) with no intercept)', g.traps.length === 2 && g.traps.every(t => V.checkNumber(g, String(t.value)).code === t.code && Q.MISCONCEPTIONS[t.code]));
ok('F7: practice evaluation solutions use a real minus, never "+ -"', Q.FN_PRACTICE.every((_, n) => !/\+ -|\+ \(-/.test(Q.fnPractice(n)['fx-eval'].solution + Q.fnPractice(n)['fx-eval'].hints.join(' '))));
ok('F8: gr-s-yint and gr-std-y hints 1–2 don\'t state the answer', ['gr-s-yint', 'gr-std-y'].every(id => Q.QUESTIONS[id].hints.slice(0, 2).every(h => !/^S = 600\.?$|^600\.?$/.test(h))));
ok('F9: Stage 1 "From a graph" is a different line (U = 350d + 1200), checked against its own marked points', Q.QUESTIONS['w-graph-eq'].answer === '350d + 1200' && E.checkExpression(Q.QUESTIONS['w-graph-eq'], '1200 + 350d').correct && Q.QUESTIONS['w-graph-eq'].fig.points.every(p => p.y === 1200 + 350 * p.x));
ok('F10: gr-std-x solution has no leftover note', !/correct intercept/.test(Q.QUESTIONS['gr-std-x'].solution));
ok('F11: no final round evaluates the stage model C(d) = 1800 + 420d', [1, 2, 3, 4].every(r => !/1800 \+ 420/.test(Q.finalQuestions(r)['ff-eval'].prompt)));

// ---- 11. Spec addendum 1 (lesson-specifications/approved/algebra-1/frame-the-line-addendum-1.md) ----
const KCS = Q.KNOWLEDGE_CHECKS, QQ = id => Q.QUESTIONS[id];
const exprTrap = (id, t, c) => (r => !r.correct && r.code === c)(E.checkExpression(QQ(id), t));
ok('A2: six stages, three objectives each (18), and three knowledge-check questions per stage', Object.keys(Q.STAGE_OBJECTIVES).length === 6 && Object.values(Q.STAGE_OBJECTIVES).every(o => o.length === 3) && Q.MISSIONS.every(m => KCS[m.id].length === 3 && KCS[m.id].every(id => m.graded.includes(id) && QQ(id))));
ok('A10 kc-wr-1: b = 1030 − 780 = 250; R = 260d + 250, with its three traps', QQ('kc-wr-1').answer === '260d + 250' && E.checkExpression(QQ('kc-wr-1'), '250 + 260d').correct && exprTrap('kc-wr-1', '250d + 260', 'm-b-swap') && exprTrap('kc-wr-1', '260d', 'missing-intercept') && exprTrap('kc-wr-1', '260d + 1030', 'two-point-sub'));
ok('A10 kc-wr-2: m = 1950 ÷ 3 = 650, b = 400; trap 730w = 3650 ÷ 5', QQ('kc-wr-2').answer === '650w + 400' && E.checkExpression(QQ('kc-wr-2'), '400 + 650w').correct && exprTrap('kc-wr-2', '730w', 'two-point-sub') && exprTrap('kc-wr-2', '400w + 650', 'm-b-swap'));
ok('A10 kc-wr-3: M = 45s + 900', QQ('kc-wr-3').answer === '45s + 900' && exprTrap('kc-wr-3', '900s + 45', 'm-b-swap') && exprTrap('kc-wr-3', '45s', 'missing-intercept'));
ok('A10 kc-si-1: m = −35, b = 1400; swapped and sign traps', (F => F.correct)(V.checkFields(QQ('kc-si-1').fields, { m: '-35', b: '1400' })) && V.checkFields(QQ('kc-si-1').fields, { m: '1400', b: '-35' }).fields.every(f => f.code === 'm-b-swap') && V.checkFields(QQ('kc-si-1').fields, { m: '35', b: '1400' }).fields[0].code === 'slope-direction');
ok('A10 kc-si-2: −150 per flight; the budget runs out after 16 flights', QQ('kc-si-2').options.find(o => o.correct).text === 'The budget goes down by $150 for each flight' && /16 flights/.test(QQ('kc-si-2').solution) && 2400 - 150 * 16 === 0);
ok('A10 kc-si-3: 5C − 2000d = 7500 → C = 400d + 1500 (lineOf); not dividing → distribute-error', (L => L.m.eq(400) && L.b.eq(1500))(EQ.lineOf('5C - 2000d = 7500', 'd', 'c')) && QQ('kc-si-3').answer === '400d + 1500' && exprTrap('kc-si-3', '2000d + 7500', 'distribute-error'));
ok('A10 kc-ps-1: C − 980 = 75(d − 4) and an equivalent ordering; ps-sign and swap-xy traps; slope-intercept form refused', EQ.checkLine(QQ('kc-ps-1'), 'C - 980 = 75(d - 4)').correct && EQ.checkLine(QQ('kc-ps-1'), 'C - 980 = 75(-4 + d)').correct && EQ.checkLine(QQ('kc-ps-1'), 'C + 980 = 75(d + 4)').code === 'ps-sign' && EQ.checkLine(QQ('kc-ps-1'), 'C - 4 = 75(d - 980)').code === 'swap-xy' && !EQ.checkLine(QQ('kc-ps-1'), 'C = 75d + 680').correct);
ok('A10 kc-ps-2: C = 75d + 680; traps 75d + 976 and 75d − 1280', QQ('kc-ps-2').answer === '75d + 680' && exprTrap('kc-ps-2', '75d + 976', 'distribute-error') && exprTrap('kc-ps-2', '75d - 1280', 'ps-sign'));
ok('A10 kc-ps-3: point-slope is the one right form', QQ('kc-ps-3').options.find(o => o.correct).text === 'Point-slope form' && QQ('kc-ps-3').options.filter(o => !o.correct).every(o => o.code === 'form-choice'));
ok('A10 kc-gr-1: (0, 2), (1, 5), (2, 8) on y = 3x + 2', JSON.stringify(QQ('kc-gr-1').targets.map(t => [t.x, t.y])) === '[[0,2],[1,5],[2,8]]');
ok('A10 kc-gr-2: 3x + 5y = 30 → (10, 0), (0, 6); swapped → intercept-swap', V.checkFields(QQ('kc-gr-2').fields, { x: '10', y: '6' }).correct && V.checkFields(QQ('kc-gr-2').fields, { x: '6', y: '10' }).fields.every(f => f.code === 'intercept-swap'));
ok('A10 kc-gr-3: d = 6, undefined slope; both wrong options hv-swap', QQ('kc-gr-3').options.find(o => o.correct).text === 'd = 6, undefined slope' && QQ('kc-gr-3').options.filter(o => !o.correct).every(o => o.code === 'hv-swap'));
ok('A10 kc-dr-1: range [20, 100] (or 20 ≤ B ≤ 100); [0, 4] → swap-xy, (20, 100) → open-closed', IV.checkInterval(QQ('kc-dr-1'), '[20, 100]').correct && IV.checkInterval(QQ('kc-dr-1'), '20 <= B <= 100').correct && IV.checkInterval(QQ('kc-dr-1'), '[0, 4]').code === 'swap-xy' && IV.checkInterval(QQ('kc-dr-1'), '(20, 100)').code === 'open-closed');
ok('A10 kc-dr-2: whole numbers 0 to 12; codes all-reals, discrete-continuous, ignore-constraints', QQ('kc-dr-2').options.find(o => o.correct).text === 'Whole numbers from 0 to 12' && ['all-reals', 'discrete-continuous', 'ignore-constraints'].every(c => QQ('kc-dr-2').options.some(o => o.code === c)));
ok('A10 kc-dr-3: L(2) = 110, L(10) = 350; [2, 10] → swap-xy, [50, 350] → ignore-constraints, (110, 350) → open-closed', QQ('kc-dr-3').answer === '[110, 350]' && IV.checkInterval(QQ('kc-dr-3'), '110 <= L <= 350').correct && IV.checkInterval(QQ('kc-dr-3'), '[2, 10]').code === 'swap-xy' && IV.checkInterval(QQ('kc-dr-3'), '[50, 350]').code === 'ignore-constraints' && IV.checkInterval(QQ('kc-dr-3'), '(110, 350)').code === 'open-closed');
ok('A10 kc-fn-1: a function (fixed order, "Not a function" → shared-output)', QQ('kc-fn-1').options.map(o => o.id).join('') === 'yn' && QQ('kc-fn-1').options[0].correct && QQ('kc-fn-1').options[1].code === 'shared-output');
ok('A10 kc-fn-2: P(6) = 1250 − 450 = 800; traps 7050 (fn-multiply) and 1700 (slope-direction)', QQ('kc-fn-2').answer === 800 && V.checkNumber(QQ('kc-fn-2'), '7050').code === 'fn-multiply' && V.checkNumber(QQ('kc-fn-2'), '1700').code === 'slope-direction');
ok('A10 kc-fn-3: A(5) = 42 means after 5 days, 42 clips', QQ('kc-fn-3').options.find(o => o.correct).text === 'After 5 days, 42 clips have been approved');
const GXV = [[10, 4], [6, 8], [8, 4], [2, 5], [3, 9], [6, 4]];
ok('A10 Stage 4 practice: six equations with the spec\'s intercepts, all within 0–10, none repeating a stage, check or final equation', Q.GRAPH_PRACTICE.length === 6 && GXV.every(([X, Y], n) => { const P = Q.graphPractice(n); return V.checkFields(P['gx-ints'].fields, { x: String(X), y: String(Y) }).correct && JSON.stringify(P['gx-plot'].targets.map(t => [t.x, t.y])) === JSON.stringify([[X, 0], [0, Y]]); }) && !Q.GRAPH_PRACTICE.some(e => ['3x + 4y = 24', '3x + 5y = 30', ...Q.FINAL_SETS.map(s => s.ints)].includes(e)));
const LABSRC2 = fs.readFileSync(new URL('frame-the-line.js', base), 'utf8');
ok('A6: predictions in Stages 1, 3, 4, 5 and 6 (Stage 2 keeps its own), and their answers stay hidden until the reveal', ['per-day', 'same-line', 'full-card', 'neg-days', 'repeat-out', 'faster'].every(p => LABSRC2.includes("predict(ctx, '" + p + "'")) && (LABSRC2.match(/note\('key', 'one line, two forms'/g) || []).length === 1 && /reveal: reveal\(ctx, 'outputs may repeat'[^\n]*note\('key', 'function'/.test(LABSRC2));
ok('A7 fb-explain: a written box after Part B, saved per round, listed for the tutor, not one of the 12 marked questions', /card\('Part B', 'Slope-intercept form', A\('fb-mb'\), A\('fb-mean'\), explainBox\(ctx, F, key\)\)/.test(LABSRC2) && /'fb-explain:' \+ key/.test(LABSRC2) && !Q.FINAL_IDS.includes('fb-explain') && Q.FINAL_IDS.length === 12 && Q.PASS_MARK === 10);
ok('A10 fb-explain samples: each round\'s note states its b and m', Q.FINAL_SETS.every(s => s.desc.note.includes('$' + s.desc.b) && s.desc.note.includes('$' + s.desc.m)));
ok('B4: 126 question kinds (106 + 18 knowledge checks + 2 practice), each mapped to skills', Object.keys(Q.questionKinds()).length === 126 && Object.keys(Q.questionKinds()).every(k => (act.tracking.questions[k] || []).length));
ok('B4: kc-wr-1, kc-wr-2 and kc-ps-3 also map their finer skills', act.tracking.questions['kc-wr-1'].includes('alg1.writing-linear-equations.from-slope-and-point') && act.tracking.questions['kc-wr-2'].includes('alg1.writing-linear-equations.from-two-points') && act.tracking.questions['kc-ps-3'].includes('alg1.point-slope-form.choose-a-form'));
// Option (a): badges earned under the old question lists are kept.
{
  const { LAB, keepEarlierBadges } = await import(new URL('frame-the-line.js', base)).catch(() => ({}));
  const { createProgress } = await import(new URL('../learning-lab/lesson-kit/progress.js', import.meta.url));
  const { earnedBadges } = await import(new URL('../learning-lab/dream-line-project/components/park.js', import.meta.url));
  const mem = () => { const m = {}; return { load: k => m[k] || null, save: (k, v) => { m[k] = v; }, remove: k => { delete m[k]; } }; };
  if (LAB) {
    const mk = () => createProgress({ lesson: { id: 'frame-the-line', sections: LAB.missions.map(m => ({ id: m.id, graded: m.graded })), questions: Q.QUESTIONS }, storage: mem() });
    const old = mk();   // a returning student: every old question and practice sheet done, before the addendum
    for (const [mid, L] of Object.entries(Q.LEGACY_STAGES)) { for (const id of L.graded) old.attempt(id, null, 'x', true, {}); const PR = LAB.missions.find(m => m.id === mid).practice; if (PR && mid !== 'graph') for (const id of PR.ids) old.attempt(id, 'v0', 'x', true, {}); }
    keepEarlierBadges(old);
    ok('Option (a): a returning student keeps all six badges without the new questions', earnedBadges(old, LAB.missions).size === 6);
    // a new student (the migration runs before any answer): the old questions alone aren't enough
    const newer = mk(); keepEarlierBadges(newer); for (const L of Object.values(Q.LEGACY_STAGES)) for (const id of L.graded) newer.attempt(id, null, 'x', true, {});
    ok('Option (a): a new student needs the knowledge check (and, in Stage 4, the practice) for each badge', earnedBadges(newer, LAB.missions).size === 0);
    for (const m of LAB.missions) { for (const id of KCS[m.id]) newer.attempt(id, null, 'x', true, {}); if (m.practice) for (const id of m.practice.ids) newer.attempt(id, 'v0', 'x', true, {}); }
    ok('Option (a): with the knowledge checks and practice done, a new student earns all six', earnedBadges(newer, LAB.missions).size === 6);
  } else ok('frame-the-line.js imports in Node for the badge test', false);
}

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
