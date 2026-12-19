// Lesson kit: the mission-board shell for Mathlete labs built as missions
// (Race-Day Workshop, Ride Systems Lab, …). A lab is config plus its own
// mission pages; the shell draws the opening screen, the mission board, the
// mission pages' header and footer, an optional extension, the locked /
// unlocked final challenge with rounds and a pass mark, the completion
// panel and the report, and keeps progress (progress.js) and routing.
//
//   import { mountMissions } from '../lesson-kit/missions.js';
//   mountMissions(element, LAB, { studentId, storage, routing: 'hash' | 'memory',
//     backLink: { href, label },     // "Exit": where the student came from
//     courseLink: { href, label },   // "← Algebra 2"
//     onAttempt(record), onProgress(summary), onComplete(summary),
//     onReset(),                   // after a Fresh start (fresh-start.js): the host starts a new session
//     onPage({ route, main }) })   // after each page is drawn: the host may add its own elements to it
//   With hash routing, each page shown is announced on document as 'mathlete:place'
//   { lab, title, route, label } (route null after a Fresh start), so a host page can
//   offer "continue where you left off". The kit itself stores nothing for it.
//
// LAB = {
//   id, title, eventPrefix, rootClass, noun,            // noun: 'workshop', 'lab' (used in words)
//   stageWord?,                                         // what a mission is called on screen: 'mission' (default), 'lesson', …
//   brand?,                                             // the logo's second word: 'MTB' (default), 'Ski', …
//   questions, kinds: { id: [ideas] }, ideas: { idea: label }, reportIdeas: [...], misconceptions: { code: label },
//   open: { kicker, lines: [..], accent, lede, body, enter, back, meta, art: () => element },
//   (Routing: a route in the address opens that page; with none, a returning student
//   goes straight to the board and a first visit gets the opening screen.)
//   board: { title, hook, refsNote, refs: [[title, url]], credits?: [[what, credit, url|null]] },   // credits: photo credits, listed under References
//   missions: [{ id, n, title, short, minutes, focus, blurb, hook, graded: [ids], practice?: true | { …same shape as LAB.practice }, page: ctx => [elements],
//               optional?: true, label?: string,   // optional: listed on the board (in order) but never needed to unlock the final or counted
//                                                  // as a mission (summary.optionalMissions has its state); label replaces "Mission n" (e.g. 'Engineer challenge')
//               kept?(progress) -> bool,      // kept: the mission also counts as complete (e.g. a badge earned before questions were added)
//               requires?(progress) -> bool, requiresNote?: string }],   // requires: one more thing a mission needs besides its questions (e.g. an activity run to the end); requiresNote says what
//   levels?: [{ id: 'explore' | 'apply' | 'engineer', name, text }]   a level switch: a Level control in the top bar and "Pick your
//            level" on the opening screen. The level (progress.js, default 'apply') only decides which level blocks start open.
//   migrate?(progress)                        // run once per mount, right after saved progress loads and before anything is drawn
//   practice?: { ids, count, questions(n) -> { brief, [id]: question }, button, note, kicker },   // used by missions with practice: true
//   extension?: { kicker, title, blurb, hook, page: ctx => [elements] },
//   final: { ids, passMark, firstTry?, sets, questions(round) -> { [id]: question }, title, blurb, hook, lockedHook,   // firstTry: count only answers right on the first attempt
//            doneShort, doneTitle, doneLede, notYet(state) -> text, page: (ctx, F, key) => [elements] },
//   report: { kicker },
//   summaryExtra?(progress) -> { … }   extra fields merged into the summary (e.g. row operations performed)
//   stats?(summary) -> [[label, value]] extra tiles on the completion and report stats
// }
//   board.extra?(ctx, summary) -> element   shown on the board above the mission cards (e.g. the lab's own workspace)
//   report.extra?(ctx, summary) -> element  shown on the report under the stats
//   tutor?(progress) -> { adapt(def, id) -> def, reveal }   a lab's tutor settings, applied to every question
// ctx (passed to pages): { progress, cleanup, rerender, refresh, q(id, { def, key, kicker }), card, eq, explain, note, sim, para, h3,
//   practiceBox(missionId?)   the current mission's practice set, with a "new numbers" button
//   live(draw)                an element redrawn after every answer (e.g. reveal a graph once a question is done)
//   level()                   the student's level id (LAB.levels)
//   levelBlock(level, title, ...kids)   a <details> panel tagged with that level, open when it's the student's level }
// Pass mark: a round passes when every question is answered and at least
// passMark are right without the solution shown (with final.firstTry: right
// on the first attempt, so a retry doesn't count). Passing once records the
// certification (and fires onComplete); it is never a mastery claim.

import { el, clear, put, button } from './dom.js';
import { ask } from './ask.js';
import { createProgress } from './progress.js';
import { FRESH_START, FRESH_ICON, confirmFreshStart } from './fresh-start.js';
import { segs } from './controls.js';

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const word = n => WORDS[n] || String(n);

// A photo figure (src resolved by the lab, e.g. with import.meta.url).
export function photoFigure({ src, alt, width, height, hero, caption, cls }) {
  return el('figure', { class: 'ms-photo' + (hero ? ' ms-photo--hero' : '') + (cls ? ' ' + cls : '') },
    el('img', { src, alt, width, height, loading: hero ? 'eager' : 'lazy', decoding: 'async' }),
    caption ? el('figcaption', { class: 'ls-small' }, caption) : null);
}

export function mountMissions(target, L, opts = {}) {
  if (!target) throw new Error(L.id + ': mount() needs an element');
  const MISSIONS = L.missions, CORE = MISSIONS.filter(m => !m.optional), QUESTIONS = L.questions, KINDS = L.kinds, FINAL = L.final, NOUN = L.noun || 'lab';
  const SW = L.stageWord || 'mission', SWC = SW[0].toUpperCase() + SW.slice(1), BOARD = SWC + ' board', FINAL_K = L.stageWord ? 'Final challenge' : 'Final mission';
  const ROUTES = ['start', 'board', ...MISSIONS.map(m => m.id), 'final', ...(L.extension ? ['extension'] : []), 'report'];
  const routing = opts.routing === 'memory' ? 'memory' : 'hash';
  const fire = (n, d) => { try { target.dispatchEvent(new CustomEvent((L.eventPrefix || L.id) + ':' + n, { detail: d })); } catch (e) { /* old browsers */ } };
  const call = (fn, a) => { try { if (typeof fn === 'function') fn(a); } catch (e) { if (typeof console !== 'undefined') console.warn('[' + L.id + ']', e); } };
  // The kit's progress, with the missions as its sections (their fixed
  // questions). Keyed questions (practice variants and final rounds) are
  // tracked here, in missionState() and finalState().
  var P = createProgress({
    lesson: { id: L.id, sections: CORE.map(m => ({ id: m.id, graded: m.graded })), questions: QUESTIONS },
    studentId: opts.studentId, storage: opts.storage,
    onAttempt: r => {
      // Keep every misconception a question produced (the kit stores only the
      // latest). This runs just before the kit saves the attempt.
      const stored = P && P.state.questions[r.key || r.questionId];
      if (stored && r.code && !['correct', 'wrong', 'sign', 'missed'].includes(r.code)) stored.codes = [...new Set([...(stored.codes || []), r.code])];
      const rec = { ...r, ideas: KINDS[r.questionId] || [] }; fire('attempt', rec); call(opts.onAttempt, rec);
    },
    onProgress: () => { const s = summary(); fire('progress', s); call(opts.onProgress, s); }
  });
  // A lab can bring older saved progress up to date (for example, record the
  // missions a student had already completed before new questions were added).
  if (L.migrate) call(L.migrate, P);

  // ---------- state ----------
  // A mission's practice set: practice: true (or a list of ids, as the
  // Race-Day Workshop writes it) uses LAB.practice, stored as 'variant' as
  // the first lab did; an object with its own ids/questions is the
  // mission's own set, stored per mission.
  const usesLabSet = m => m.practice === true || Array.isArray(m.practice);
  const practiceOf = m => (usesLabSet(m) ? (L.practice ? { ...L.practice, store: 'variant' } : null) : m.practice && m.practice.ids ? { ...m.practice, store: 'variant:' + m.id } : null);
  const variantOf = PR => P.getData(PR.store, 0);
  const finalRound = () => P.getData('finalRound', 1);
  function missionState(m) {
    const PR = practiceOf(m);
    const items = m.graded.map(id => [id, null]).concat(PR ? PR.ids.map(id => [id, 'v' + variantOf(PR)]) : []);
    const done = items.filter(([id, k]) => P.done(id, k)).length;
    const needs = !!(m.requires && !m.requires(P));
    return { done, total: items.length, needs, complete: (done === items.length && !needs) || !!(m.kept && m.kept(P)), started: done > 0 || !!P.state.visited[m.id] };
  }
  function finalState(roundNo) {
    const r = roundNo || finalRound(), key = 'r' + r;
    const recs = FINAL.ids.map(id => P.question(id, key));
    const done = FINAL.ids.filter(id => P.done(id, key)).length;
    const right = FINAL.ids.filter(id => P.earned(id, key)).length;
    const firstTry = recs.filter(x => x && x.correct && !x.revealed && x.attempts === 1 && !x.hints).length;
    const firstAttempt = recs.filter(x => x && x.correct && !x.revealed && x.attempts === 1).length;   // hints allowed, one attempt
    const counted = FINAL.firstTry ? firstAttempt : right;
    return { round: r, key, done, total: FINAL.ids.length, right: counted, firstTry, firstAttempt, complete: done === FINAL.ids.length, passed: done === FINAL.ids.length && counted >= FINAL.passMark };
  }
  const unlocked = () => CORE.every(m => missionState(m).complete);

  function summary() {
    const missions = CORE.map(m => ({ id: m.id, title: m.short, ...missionState(m) }));
    const optionalMissions = MISSIONS.filter(m => m.optional).map(m => ({ id: m.id, title: m.short, ...missionState(m) }));
    const recs = Object.entries(P.state.questions);
    const ideas = {};
    for (const [k, r] of recs) {
      const id = k.split('|')[0];
      for (const idea of KINDS[id] || []) {
        const x = ideas[idea] = ideas[idea] || { answered: 0, firstTry: 0, right: 0, hints: 0, revealed: 0, attempts: 0 };
        if (r.attempts > 0 || r.revealed) x.answered += 1;
        if (r.firstTry) x.firstTry += 1;
        if (r.correct && !r.revealed) x.right += 1;
        x.hints += r.hints; x.attempts += r.attempts; if (r.revealed) x.revealed += 1;
      }
    }
    // "Worth more practice": a solution was needed, or fewer than half were right first try.
    const practice = Object.keys(L.ideas).filter(i => ideas[i] && ideas[i].answered && (ideas[i].revealed > 0 || ideas[i].firstTry / ideas[i].answered < 0.5));
    const codes = {};
    for (const [, r] of recs) if (r.codes) for (const c of r.codes) codes[c] = (codes[c] || 0) + 1;
    const cert = P.getData('certified', null);
    const answered = recs.filter(([, r]) => r.attempts > 0).map(([, r]) => r);
    return {
      missions, missionsDone: missions.filter(m => m.complete).length, missionsTotal: missions.length, optionalMissions, level: P.level,
      unlocked: unlocked(), final: finalState(), certified: !!cert, certification: cert, complete: !!cert,
      questionsAnswered: answered.length, attempts: answered.reduce((n, r) => n + r.attempts, 0),
      correct: recs.filter(([, r]) => r.correct && !r.revealed).length, firstTryRight: answered.filter(r => r.firstTry).length,
      hintsUsed: recs.reduce((n, [, r]) => n + r.hints, 0), solutionsShown: recs.filter(([, r]) => r.revealed).length,
      activeMinutes: Math.round(P.state.activeMs / 60000), startedAt: P.state.startedAt,
      ideas, practice, misconceptions: Object.entries(codes).sort((a, b) => b[1] - a[1]).map(([code, count]) => ({ code, label: L.misconceptions[code] || code, count })),
      ...(L.summaryExtra ? L.summaryExtra(P) : {})
    };
  }

  // Certification: once, the first time a round is passed.
  function checkCertified() {
    if (P.getData('certified', null)) return;
    const f = finalState();
    if (!f.passed) return;
    P.setData('certified', { at: new Date().toISOString(), round: f.round, right: f.right, firstTry: f.firstTry, total: f.total });
    const s = summary(); fire('complete', s); call(opts.onComplete, s);
  }

  // ---------- shell ----------
  const N = CORE.length;
  const LEVELS = L.levels || null;
  const levelName = id => ((LEVELS || []).find(l => l.id === id) || { name: id }).name;
  // The Level switch is the kit's segmented control: one Tab stop, arrow keys to move, and its
  // buttons are built once, so the one in use keeps keyboard focus when the page redraws.
  const setLevel = id => {
    if (P.level === id) return;
    const a = typeof document !== 'undefined' ? document.activeElement : null;
    const fromCard = !!(a && a.closest && a.closest('.ms-levels'));
    P.setLevel(id); rerender();
    // The start page's "Pick your level" buttons are redrawn: put focus back on the one chosen.
    if (fromCard) { const b = main.querySelector(`.ms-levels [data-level="${id}"]`); if (b) b.focus({ preventScroll: true }); }
  };
  const levelSeg = LEVELS ? segs('Level', LEVELS.map(l => ({ label: l.name, value: l.id })), P.level, setLevel) : null;
  if (levelSeg) { levelSeg.classList.add('ls-level', 'ms-level'); [...levelSeg.children].forEach((b, i) => { b.title = LEVELS[i].text; }); }
  function drawLevel() {   // re-mark only (after a Fresh start, say), never rebuild
    if (!levelSeg) return;
    const on = Math.max(0, LEVELS.findIndex(l => l.id === P.level));
    [...levelSeg.children].forEach((b, i) => { b.setAttribute('aria-checked', String(LEVELS[i].id === P.level)); b.tabIndex = i === on ? 0 : -1; });
  }
  const meter = el('div', { class: 'ms-meter' });
  const main = el('main', { class: 'ls-main ms-main', tabindex: '-1', id: 'ms-main' });
  // Fresh start: in the top bar on every page (and on the report).
  // Where the student is, for the host page (see the header). Not the opening screen.
  const place = r => {
    if (routing !== 'hash' || r === 'start') return;
    const m = MISSIONS.find(x => x.id === r);
    const label = r === null ? null : m ? m.title : r === 'board' ? BOARD : r === 'final' ? 'Final challenge' : r === 'report' ? 'Your report' : r === 'extension' && L.extension ? L.extension.title : r;
    try { document.dispatchEvent(new CustomEvent('mathlete:place', { detail: { lab: L.id, title: L.title, route: r, label } })); } catch (e) { /* old browsers */ }
  };
  const freshStart = () => { if (!confirmFreshStart({ name: L.title, ask: opts.confirm })) return; P.reset(); fire('reset', null); call(opts.onReset); place(null); go('start'); };
  const freshBtn = button([el('span', { class: 'ls-fresh-ico', 'aria-hidden': 'true' }, FRESH_ICON), FRESH_START], freshStart, 'ls-fresh ms-fresh', { title: 'Clear your answers, hints and saved work in this ' + NOUN + ' and start again' });
  const link = (o, cls, arrow) => (o && o.href ? el('a', { class: cls, href: o.href }, arrow ? el('span', { 'aria-hidden': 'true' }, '← ') : null, o.label) : null);
  const root = el('div', { class: 'lsn ' + (L.rootClass || '') },
    el('a', { class: 'ls-skip', href: '#ms-main', onclick: e => { e.preventDefault(); main.focus(); } }, 'Skip to the ' + NOUN),
    el('header', { class: 'ls-top' }, el('div', { class: 'ls-wrap ls-top-row' },
      el('div', { class: 'ls-top-left' }, el('p', { class: 'ls-logo' }, 'Mathlete', el('span', { 'aria-hidden': 'true' }, '.'), L.brand || 'MTB'), link(opts.courseLink, 'ls-back', true)),
      el('a', { class: 'ls-titlebar ms-titlebar', href: '#board' }, L.title),
      el('div', { class: 'ls-top-right' + (levelSeg ? ' ms-has-level' : '') }, levelSeg ? el('span', { class: 'ls-mini-label ms-level-label' }, 'Level') : null, levelSeg, meter, freshBtn, link(opts.backLink ? { ...opts.backLink, label: 'Exit' } : null, 'ls-back ms-exit')))),
    el('div', { class: 'ls-wrap' }, opts.breadcrumb ? el('nav', { class: 'ms-crumbs', 'aria-label': 'Breadcrumb' }, el('ol', null, opts.breadcrumb.map((c, i, a) => el('li', null,
      c.href && i < a.length - 1 ? el('a', { href: c.href }, c.label) : el('span', { 'aria-current': i === a.length - 1 ? 'page' : null }, c.label))))) : null, main));
  clear(target).appendChild(root);

  let route = 'start', first = true, cleanups = [], refreshers = [];
  const refresh = () => { checkCertified(); drawMeter(); refreshers.forEach(fn => { try { fn(); } catch (e) { /* keep going */ } }); };

  function drawMeter() {
    const s = summary();
    put(meter, el('ol', { class: 'ms-pips', 'aria-hidden': 'true' },
      s.missions.map(m => el('li', { class: m.complete ? 'is-done' : m.done ? 'is-part' : '' })),
      el('li', { class: 'ms-pip-flag ' + (s.certified ? 'is-done' : s.unlocked ? 'is-part' : '') }, '⚑')),
      el('span', { class: 'ls-status' }, s.certified ? FINAL.doneShort : `${s.missionsDone}/${N} ${SW}s`));
    meter.setAttribute('role', 'img');
    meter.setAttribute('aria-label', `Progress: ${s.missionsDone} of ${N} ${SW}s complete; final challenge ${s.certified ? 'passed' : s.unlocked ? 'unlocked' : 'locked'}.`);
  }

  // ---------- building blocks (also handed to the lab's pages) ----------
  const para = text => el('p', { class: 'ls-p' }, text);
  const card = (kicker, title, ...kids) => el('section', { class: 'ls-card ms-module' }, kicker ? el('p', { class: 'ls-kicker' }, kicker) : null, title ? el('h2', { class: 'ls-h2 ms-h2' }, title) : null, ...kids);
  const eq = (main_, where) => el('div', { class: 'ls-eq' }, el('p', { class: 'ls-eq-main' }, main_), where ? el('dl', { class: 'ls-where' }, where.map(([s, m]) => el('div', null, el('dt', null, s), el('dd', null, m)))) : null);
  const explain = (title, steps, meaning) => el('details', { class: 'ms-explain' }, el('summary', null, title),
    el('ol', { class: 'ls-steps' }, steps.map(s => el('li', null, el('span', { class: 'ls-mono' }, s)))), meaning ? el('p', { class: 'ls-meaning' }, meaning) : null);
  const note = (kind, title, text) => el('aside', { class: 'ls-note ls-note--' + kind }, el('p', { class: 'ls-note-h' }, (kind === 'myth' ? 'Watch out: ' : 'Key idea: ') + title), el('p', null, text));
  const sim = (title, node) => el('figure', { class: 'ms-sim' }, el('figcaption', { class: 'ms-sim-h' }, el('span', { class: 'ms-sim-dot', 'aria-hidden': 'true' }), title), node);
  const h3 = text => el('h3', { class: 'ls-h3 ms-h3' }, text);
  function q(id, o = {}) {
    // L.tutor(progress) -> { adapt(def) -> def, reveal: bool }: a lab's tutor settings (e.g. hide hints, allow the solution any time).
    const T = L.tutor ? L.tutor(P) || {} : {};
    let def = o.def || QUESTIONS[id];
    if (T.adapt) def = T.adapt(def, id);
    return el('div', { class: 'ls-card ls-ask-card ms-ask' }, el('p', { class: 'ls-kicker' }, o.kicker || 'Your turn'),
      ask({ ...def, id }, { progress: P, key: o.key || null, onDone: refresh, revealAnytime: !!T.reveal }));
  }
  let currentMission = null;
  function practiceBox(mid) {
    const PR = practiceOf(MISSIONS.find(m => m.id === (mid || currentMission)) || {}), n = variantOf(PR), PQ = PR.questions(n), key = 'v' + n;
    return el('div', null, el('p', { class: 'ms-brief' }, PQ.brief), PR.ids.map(id => q(id, { def: PQ[id], key, kicker: PR.kicker || 'Independent challenge' })),
      el('div', { class: 'ls-actions' }, button(PR.button || 'New numbers', () => { P.setData(PR.store, (n + 1) % PR.count); rerender(); }, 'ls-btn--quiet'),
        PR.note ? el('span', { class: 'ls-small' }, PR.note) : null));
  }
  const levelBlock = (level, title, ...kids) => el('details', { class: 'ls-level-block ms-level-block ls-level-block--' + level, open: P.level === level ? true : null },
    el('summary', null, el('span', { class: 'ls-level-tag' }, levelName(level)), ' ', title), ...kids);
  const live = draw => { const box = el('div', { class: 'ms-live' }); const r = () => put(box, draw()); r(); refreshers.push(r); return box; };
  const ctx = { progress: P, cleanup: fn => cleanups.push(fn), rerender: () => rerender(), refresh: () => refresh(), q, card, eq, explain, note, sim, para, h3, practiceBox, live, level: () => P.level, levelBlock };

  const missionLabel = m => (m.optional ? m.label || 'Optional' : SWC + ' ' + m.n);
  function missionHead(m) {
    return el('header', { class: 'ls-section-head ms-mission-head' },
      // A lesson named after its topic has the same short name, title and focus: show the name once.
      el('p', { class: 'ls-kicker' }, `${missionLabel(m)} · ${m.short && m.short !== m.title ? m.short + ' · ' : ''}about ${m.minutes} min`),
      el('h1', { class: 'ls-h1' }, m.title), m.focus && m.focus !== m.title ? el('p', { class: 'ms-focus' }, m.focus) : null, el('p', { class: 'ls-hook ms-brief' }, m.hook));
  }
  function missionFoot(m) {
    const st = el('p', { class: 'ls-section-status', 'aria-live': 'polite' });
    const draw = () => { const s = missionState(m); st.textContent = s.complete ? `✓ ${missionLabel(m)} complete.` : s.done === s.total && s.needs && m.requiresNote ? `${s.done} of ${s.total} answered. ${m.requiresNote}` : `${s.done} of ${s.total} answered in this ${SW}.`; st.classList.toggle('is-done', s.complete); };
    refreshers.push(draw); draw();
    const next = m.optional ? null : CORE[CORE.indexOf(m) + 1];
    return el('footer', { class: 'ls-section-foot' }, st, el('nav', { class: 'ls-pager', 'aria-label': SWC + 's' },
      el('a', { href: '#board' }, el('span', null, 'Back to'), BOARD),
      next ? el('a', { href: '#' + next.id }, el('span', null, 'Next'), `${SWC} ${next.n}: ${next.short}`) : el('a', { href: '#final' }, el('span', null, 'Then'), FINAL.title)));
  }
  const backToBoard = () => el('a', { href: '#board' }, el('span', null, 'Back to'), BOARD);

  // ---------- pages ----------
  function startPage() {
    const s = summary(), O = L.open, begun = s.questionsAnswered > 0 || Object.keys(P.state.visited).length > 0;
    const lines = O.lines.flatMap(t => [t, el('br')]);
    return el('article', { class: 'ms-open' },
      el('div', { class: 'ms-open-grid' },
        el('div', null,
          el('p', { class: 'ls-kicker' }, O.kicker),
          el('h1', { class: 'ls-h1 ls-h1--big ms-open-h' }, ...lines, el('span', null, O.accent)),
          el('p', { class: 'ls-lede' }, O.lede),
          O.body ? el('p', { class: 'ls-p' }, O.body) : null,
          el('a', { class: 'ls-btn ls-btn--primary ms-enter', href: '#board' }, begun ? O.back : O.enter),
          el('p', { class: 'ls-small' }, O.meta, s.certified ? ' · ✓ ' + FINAL.doneShort.toLowerCase() : '')),
        el('div', { class: 'ms-open-art' }, O.art ? O.art() : null)),
      LEVELS ? el('section', { class: 'ls-card ms-levels', 'aria-labelledby': 'ms-lv-h' }, el('h2', { class: 'ls-h2', id: 'ms-lv-h' }, 'Pick your level'),
        el('p', { class: 'ls-p' }, L.levelsNote || 'The lessons are the same at every level. The level only changes which extra explanations start open. Switch any time with the Level buttons at the top.'),
        el('ul', { class: 'ls-levels' }, LEVELS.map(l => el('li', { class: P.level === l.id ? 'is-on' : '' },
          button(l.name + (P.level === l.id ? ' ✓' : ''), () => setLevel(l.id), P.level === l.id ? 'ls-btn--primary' : 'ls-btn--quiet', { 'aria-pressed': String(P.level === l.id), 'data-level': l.id }), el('span', null, l.text))))) : null);
  }

  function boardPage() {
    const s = summary(), B = L.board;
    const pct = Math.round(100 * (s.missionsDone + (s.certified ? 1 : 0)) / (N + 1));
    const missionCard = m => {
      const st = missionState(m);
      return el('li', { class: 'ms-mcard' + (m.optional ? ' ms-mcard--optional' : '') + (st.complete ? ' is-done' : '') },
        el('p', { class: 'ms-mcard-n' }, m.optional ? missionLabel(m) + ' · optional' : SWC + ' ' + m.n), el('h2', { class: 'ms-mcard-h' }, m.short), el('p', { class: 'ms-mcard-t' }, m.blurb),
        el('p', { class: 'ls-small' }, (m.focus && m.focus !== m.short ? m.focus + ' · ' : '') + m.minutes + ' min'),
        el('p', { class: 'ms-mcard-status' }, st.complete ? '✓ Complete' : st.done ? `${st.done} of ${st.total} answered` : 'Not started'),
        el('a', { class: 'ls-btn ' + (st.complete ? 'ls-btn--quiet' : 'ls-btn--primary'), href: '#' + m.id }, st.complete ? 'Revisit' : st.done ? 'Continue' : 'Start', el('span', { class: 'ls-sr' }, ' ' + (m.optional ? missionLabel(m) : SW + ' ' + m.n))));
    };
    return el('article', { class: 'ms-board' },
      el('header', { class: 'ls-section-head' }, el('p', { class: 'ls-kicker' }, BOARD), el('h1', { class: 'ls-h1' }, B.title),
        el('p', { class: 'ls-hook' }, B.hook)),
      el('div', { class: 'ms-overall' }, el('div', { class: 'ms-overall-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct, 'aria-label': NOUN[0].toUpperCase() + NOUN.slice(1) + ' progress' }, el('span', { style: { width: pct + '%' } })),
        el('p', { class: 'ls-small' }, `${s.missionsDone} of ${N} ${SW}s · ${s.certified ? 'certified' : s.unlocked ? 'final unlocked' : 'final locked'} · ${s.questionsAnswered} questions answered, ${s.firstTryRight} right first try`)),
      B.extra ? B.extra(ctx, s) : null,
      el('ol', { class: 'ms-missions' + (N === 4 ? ' ms-missions--five' : '') }, MISSIONS.map(missionCard),
        el('li', { class: 'ms-mcard ms-mcard--final' + (s.unlocked ? '' : ' is-locked') + (s.certified ? ' is-done' : '') },
          el('p', { class: 'ms-mcard-n' }, 'Final'), el('h2', { class: 'ms-mcard-h' }, FINAL.title),
          el('p', { class: 'ms-mcard-t' }, FINAL.blurb),
          el('p', { class: 'ms-mcard-status' }, s.certified ? '✓ ' + FINAL.doneShort : s.unlocked ? `Unlocked · ${s.final.done} of ${s.final.total}` : `🔒 Finish all ${word(N)} ${SW}s`),
          el('a', { class: 'ls-btn ' + (s.unlocked && !s.certified ? 'ls-btn--primary' : 'ls-btn--quiet'), href: '#final' }, s.certified ? 'Review' : s.unlocked ? 'Take the challenge' : 'See what’s left'))),
      L.extension ? el('section', { class: 'ls-card ms-extra' },
        el('div', null, el('p', { class: 'ls-kicker' }, 'Optional extension'), el('h2', { class: 'ls-h3' }, L.extension.title),
          el('p', { class: 'ls-small' }, L.extension.blurb)),
        el('a', { class: 'ls-btn ls-btn--quiet', href: '#extension' }, 'Open the extension')) : null,
      el('section', { class: 'ls-card ms-extra' },
        el('div', null, el('p', { class: 'ls-kicker' }, 'Your report'), el('p', { class: 'ls-small' }, 'Attempts, hints and the ideas worth more practice, so far.')),
        el('a', { class: 'ls-btn ls-btn--quiet', href: '#report' }, 'See your report')),
      B.refs ? el('details', { class: 'ms-refs' }, el('summary', null, 'References'),
        B.refsNote ? el('p', { class: 'ls-small' }, B.refsNote) : null,
        el('ul', null, B.refs.map(([t, u]) => el('li', null, el('a', { href: u, target: '_blank', rel: 'noopener' }, t, el('span', { class: 'ls-sr' }, ' (opens in a new tab)'))))),
        B.credits && B.credits.length ? el('div', { class: 'ms-credits' }, el('p', { class: 'ls-kicker' }, 'Photo credits'),
          el('ul', null, B.credits.map(([what, by, u]) => el('li', null, el('b', null, what + ': '), u ? el('a', { href: u, target: '_blank', rel: 'noopener' }, by, el('span', { class: 'ls-sr' }, ' (opens in a new tab)')) : by)))) : null) : null);
  }

  function missionPage(m) {
    currentMission = m.id;
    return el('article', { class: 'ms-mission' }, missionHead(m), m.page(ctx), missionFoot(m));
  }

  function extensionPage() {
    const X = L.extension;
    return el('article', { class: 'ms-mission' },
      el('header', { class: 'ls-section-head' }, el('p', { class: 'ls-kicker' }, X.kicker || 'Optional extension'), el('h1', { class: 'ls-h1' }, X.title),
        el('p', { class: 'ls-hook' }, X.hook)),
      X.page(ctx),
      el('footer', { class: 'ls-section-foot' }, el('nav', { class: 'ls-pager', 'aria-label': L.title }, backToBoard())));
  }

  function finalPage() {
    if (!unlocked()) {
      const s = summary();
      return el('article', { class: 'ms-mission' },
        el('header', { class: 'ls-section-head' }, el('p', { class: 'ls-kicker' }, FINAL_K + ' · locked'), el('h1', { class: 'ls-h1' }, FINAL.title),
          el('p', { class: 'ls-hook' }, FINAL.lockedHook || `Finish all ${word(N)} ${SW}s to unlock the final challenge.`)),
        el('ul', { class: 'ms-left' }, s.missions.map((x, i) => el('li', { class: x.complete ? 'is-done' : '' }, x.complete ? '✓ ' : '○ ', el('a', { href: '#' + x.id }, `${SWC} ${i + 1}: ${x.title}`), x.complete ? '' : ` · ${x.done} of ${x.total} answered`))),
        el('nav', { class: 'ls-pager', 'aria-label': L.title }, backToBoard()));
    }
    const f = finalState(), F = FINAL.questions(f.round), key = f.key;
    const score = el('div', { class: 'ms-score', 'aria-live': 'polite' }), done = el('div');
    const drawScore = () => {
      const x = finalState(), cert = P.getData('certified', null);
      put(score, el('p', { class: 'ms-score-n' }, `${x.right} / ${x.total}`), el('p', { class: 'ls-small' }, `Round ${x.round} · ${x.done} of ${x.total} answered · ${x.firstAttempt} right on the first try · pass mark ${FINAL.passMark} of ${x.total} right ${FINAL.firstTry ? 'on the first try' : 'without the solution'}`));
      put(done, x.passed || cert ? completion(cert) : x.complete ? el('div', { class: 'ms-retry' },
        el('p', null, FINAL.notYet ? FINAL.notYet(x) : `${x.right} of ${x.total} right this round. Look back at the solutions, then try a fresh round with new numbers.`),
        button('Start a new round', () => { P.setData('finalRound', x.round + 1); rerender(); }, 'ls-btn--primary')) : null);
    };
    refreshers.push(drawScore); drawScore();
    return el('article', { class: 'ms-mission ms-final' },
      el('header', { class: 'ls-section-head' }, el('p', { class: 'ls-kicker' }, `${FINAL_K} · round ${f.round}`), el('h1', { class: 'ls-h1' }, FINAL.title),
        el('p', { class: 'ls-hook' }, FINAL.hook), score),
      FINAL.page(ctx, F, key),
      done,
      el('p', { class: 'ls-small' }, `Each new round uses a different checked set of numbers (${FINAL.sets} sets, then they repeat).`),
      el('nav', { class: 'ls-pager', 'aria-label': L.title }, backToBoard(), el('a', { href: '#report' }, el('span', null, 'See'), 'Your report')));
  }

  function completion(cert) {
    const s = summary();
    return el('section', { class: 'ms-ready', 'aria-labelledby': 'ms-ready-h' },
      el('p', { class: 'ls-kicker' }, 'Certified'),
      el('h2', { class: 'ls-h1 ms-ready-h', id: 'ms-ready-h', tabindex: '-1' }, FINAL.doneTitle),
      el('p', { class: 'ls-lede' }, FINAL.doneLede),
      stats(s, cert),
      el('div', { class: 'ls-actions' }, el('a', { class: 'ls-btn ls-btn--primary', href: '#report' }, 'Your full report'),
        button('Practice a new round', () => { P.setData('finalRound', finalRound() + 1); rerender(); }, 'ls-btn--quiet')));
  }
  function stats(s, cert) {
    const items = [[SWC + 's completed', `${s.missionsDone} of ${N}`], ['Final challenge', cert ? `${cert.right} of ${cert.total} (round ${cert.round})` : `${s.final.right} of ${s.final.total} so far`],
      ['Correct answers', String(s.correct)], ['Attempts', String(s.attempts)], ['Right first try', String(s.firstTryRight)], ['Hints used', String(s.hintsUsed)], ['Time', s.activeMinutes < 1 ? 'under a minute' : `about ${s.activeMinutes} min`], ...(L.stats ? L.stats(s) : [])];
    return el('dl', { class: 'ms-stats' }, items.map(([k, v]) => el('div', null, el('dt', null, k), el('dd', null, v))));
  }

  function reportPage() {
    const s = summary(), IDEAS = L.ideas, REPORT = L.reportIdeas || Object.keys(IDEAS);
    const rows = REPORT.concat(Object.keys(IDEAS).filter(i => !REPORT.includes(i))).map(i => {
      const x = s.ideas[i];
      return el('tr', null, el('th', { scope: 'row' }, IDEAS[i]),
        el('td', { class: 'ms-mono' }, x ? String(x.answered) : '0'), el('td', { class: 'ms-mono' }, x ? String(x.firstTry) : '—'),
        el('td', { class: 'ms-mono' }, x ? String(x.hints) : '—'), el('td', { class: 'ms-mono' }, x ? String(x.revealed) : '—'),
        el('td', null, !x || !x.answered ? el('span', { class: 'ls-small' }, 'not practiced yet') : s.practice.includes(i) ? el('span', { class: 'ms-status ms-status--warn' }, 'worth more practice') : el('span', { class: 'ms-status ms-status--ok' }, 'going well')));
    });
    return el('article', { class: 'ms-mission' },
      el('header', { class: 'ls-section-head' }, el('p', { class: 'ls-kicker' }, (L.report && L.report.kicker) || 'Report'), el('h1', { class: 'ls-h1' }, s.certified ? FINAL.doneTitle : 'Your progress'),
        el('p', { class: 'ls-hook' }, `What you’ve practiced so far. This shows practice, not mastery: one ${NOUN} is a start, not a finish.`)),
      card(null, null, stats(s, s.certification)),
      L.report && L.report.extra ? L.report.extra(ctx, s) : null,
      card('By idea', 'Skills practiced',
        el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table ms-report' },
          el('thead', null, el('tr', null, ['Idea', 'Answered', 'First try', 'Hints', 'Solutions shown', ''].map(h => el('th', { scope: 'col' }, h)))), el('tbody', null, rows))),
        el('p', { class: 'ls-small' }, '“Worth more practice” means a solution was needed, or fewer than half were right on the first try.')),
      s.misconceptions.length ? card('Patterns to watch', 'Mistakes that came up',
        el('ul', { class: 'ms-miscon' }, s.misconceptions.map(m => el('li', null, m.label, el('span', { class: 'ls-small' }, ` · ${m.count} question${m.count === 1 ? '' : 's'}`))))) : null,
      el('div', { class: 'ls-actions ms-report-actions' }, el('a', { class: 'ls-btn ls-btn--quiet', href: '#board' }, BOARD),
        button([el('span', { class: 'ls-fresh-ico', 'aria-hidden': 'true' }, FRESH_ICON), FRESH_START], freshStart, 'ls-fresh')));
  }

  function page(r) {
    if (r === 'start') return startPage();
    if (r === 'board') return boardPage();
    if (r === 'final') return finalPage();
    if (r === 'extension') return extensionPage();
    if (r === 'report') return reportPage();
    return missionPage(MISSIONS.find(m => m.id === r));
  }
  function show(r, focus) {
    cleanups.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } }); cleanups = []; refreshers = [];
    route = r;
    if (r !== 'start') P.visit(r);
    place(r);
    root.classList.toggle('ms-is-open', r === 'start');
    clear(main).appendChild(page(r));
    drawMeter(); drawLevel();
    call(opts.onPage, { route: r, main });
    if (focus) { const h = main.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } root.scrollIntoView({ block: 'start' }); }
  }
  function rerender() { const y = typeof window !== 'undefined' ? window.scrollY : 0; show(route, false); if (typeof window !== 'undefined') window.scrollTo(0, y); }
  const parse = h => { const a = String(h || '').replace(/^#/, ''); return ROUTES.includes(a) ? a : 'start'; };
  function go(r) { if (routing === 'hash') { if (location.hash === '#' + r) show(r, true); else location.hash = '#' + r; } else show(r, true); }
  root.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('ls-skip')) return;
    const r = parse(a.getAttribute('href'));
    if (routing === 'memory' || location.hash === a.getAttribute('href')) { e.preventDefault(); show(r, true); }
  });
  // Opened with no route in the address (the lab's plain link, e.g. "Launch lab"): a first
  // visit gets the opening screen (the story); a returning student goes straight to the
  // board. A route in the address (a topic's stage) always opens that page directly.
  const begun = () => { const s = summary(); return s.questionsAnswered > 0 || Object.keys(P.state.visited).length > 0; };
  const onHash = () => {
    let r = parse(location.hash);
    if (first && r === 'start' && !location.hash && begun()) { r = 'board'; history.replaceState(history.state, '', location.pathname + location.search + '#board'); }
    show(r, !first); first = false;
  };
  if (routing === 'hash') { window.addEventListener('hashchange', onHash); onHash(); }
  else { show('start', false); first = false; }
  checkCertified();
  return { summary, progress: P, go, destroy: () => { cleanups.forEach(fn => fn()); if (routing === 'hash') window.removeEventListener('hashchange', onHash); clear(target); } };
}
