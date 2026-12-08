// Center Line: the drawings and the interactives (spec B3, B5). Every truth
// value, mark and conclusion shown comes from the model (logic/model.js) and
// the kit's logic.js and congruence.js, never from a picture. The art is a
// generic frame seen from above (the head-tube, seat-tube and dropout contact
// points as H, S, L and R) and a generic gauge bar labelled "alignment gauge":
// no real frame, tool, brand or logo. Matched parts carry the same tick marks
// or arcs plus a text label, never colour alone; log marks are ✓, ✗ and "—"
// with words. Controls work by keyboard (buttons, selects, radio groups).
// Drawings are not to scale, say so, and come with a text description and a
// table. No animation. Settings are kept in the lab's progress (getData /
// setData) so the report can show which tools were used.

import { el, svg, put, button, id as uid } from '../../lesson-kit/dom.js';
import { segs } from '../../lesson-kit/controls.js';
import { sentence, form, verdict, holdsOver, counterexamples, biconditional } from '../../lesson-kit/logic.js';
import { parseCongruence, congruenceText, correspondence, sameCorrespondence, mismatches, partner } from '../../lesson-kit/congruence.js';
import { say } from '../logic/questions.js';
import { LOG, FIRST, PRED, BUILDER_PRED, RULES, S, side, triOK, passes, cond, conjecture, READING_TEXT, SIDE_TEXT, SL, HL, HS, ANG, MIRROR, SECOND, PARTS, MEASURE, centre, SHOP_RULE } from '../logic/model.js';
import { HALF_HUB_ROWS, TEMPLATE_ROWS, CENTER_ROWS, REASONS } from '../logic/questions.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
export const voice = text => (typeof text === 'string' && say(text) !== text ? sym(text, say(text)) : text);
export const notes = (...ts) => el('div', { class: 'cl-notes' }, ts.map(t => el('p', { class: 'ls-small cl-note' }, voice(t))));
export const facts = (...ts) => el('div', { class: 'cl-facts' }, ts.map(t => el('p', { class: 'ls-small' }, voice(t))));
export const description = text => el('details', { class: 'ms-explain cl-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(text)));
const presets = (label, items) => el('div', { class: 'cl-presets', role: 'group', 'aria-label': label }, items);
const pickBox = (label, options, value, onChange) => {
  const sid = uid('sel'), s = el('select', { id: sid, class: 'cl-select' }, options.map(([v, t]) => el('option', { value: v }, t)));
  s.value = value; s.addEventListener('change', () => onChange(s.value));
  return { node: el('div', { class: 'ls-field cl-field' }, el('label', { for: sid }, label), s), select: s };
};
// Redraw a bench and keep keyboard focus on the same control (review I2): match by tag and name, else by position.
const FOCUSABLE = 'button, select, input, textarea, a[href]';
const nameOf = e => e.tagName + '|' + (e.getAttribute('aria-label') || (e.id && e.ownerDocument.querySelector(`label[for="${e.id}"]`) || {}).textContent || e.textContent.trim());
function reput(box, ...nodes) {
  const a = typeof document !== 'undefined' ? document.activeElement : null, inside = a && a !== box && box.contains(a);
  const before = inside ? [...box.querySelectorAll(FOCUSABLE)] : [], idx = before.indexOf(a), key = inside ? nameOf(a) : null;
  put(box, ...nodes);
  if (!inside) return;
  const after = [...box.querySelectorAll(FOCUSABLE)], hit = after.find(e => nameOf(e) === key) || after[Math.min(Math.max(idx, 0), after.length - 1)];
  if (hit) hit.focus();
}
const MAT = { steel: 'Steel', aluminum: 'Aluminum', carbon: 'Carbon', titanium: 'Titanium' };
const readingCell = f => (f.reading === 'same' ? 'Same three contacts' : `${f.reading === 'seat' ? 'Seat-tube gap' : 'Dropout gap'}, ${S(f.gap)} mm`);
const MARK = { hyp: ['•', 'meets the “every frame that …” part'], fits: ['✓', 'fits'], 'not-applicable': ['—', 'doesn’t apply'], counterexample: ['✗', 'counterexample'] };

// ---------------------------------------------------------------- the log, as a real table (B5)
// o: { mark: f -> 'fits' | 'not-applicable' | 'counterexample' | null, caption, highlight: id }
export function logTable(frames, o = {}) {
  const head = ['Frame', 'Material', 'Hub', 'Gauge reading', 'Dropouts parallel?', 'Rear-triangle check', 'Inspection', ...(o.mark ? [o.markHead || 'This statement'] : [])];
  return el('div', { class: 'ls-table-wrap cl-log' }, el('table', { class: 'ls-table cl-table' },
    el('caption', { class: 'ls-small' }, o.caption || 'The inspection log (fictional). Rear-triangle check: the same contacts, or a gap under 2 mm at the seat tube or the dropout (the shop’s rule, fictional, adapted from Park Tool’s guide for the dropout gap, F8). Inspection: the check and parallel dropouts.'),
    el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, h)))),
    el('tbody', null, frames.map(f => {
      const m = o.mark ? o.mark(f) : null;
      return el('tr', { class: (o.highlight === f.id ? 'is-on ' : '') + (m === 'counterexample' ? 'is-counter' : '') },
        el('th', { scope: 'row' }, 'Frame ' + f.id), el('td', null, MAT[f.material]), el('td', { class: 'ms-mono' }, f.hub + ' mm'), el('td', null, readingCell(f)),
        el('td', null, f.parallel ? 'yes' : 'no'), el('td', null, triOK(f) ? 'pass' : 'out'), el('td', null, el('b', null, passes(f) ? 'pass' : 'fail')),
        o.mark ? el('td', { class: 'cl-mark' }, m ? [el('span', { 'aria-hidden': 'true' }, MARK[m][0] + ' '), MARK[m][1]] : '') : null);
    }))));
}
// The log one tap away on any question that refers to frames (B5).
// Open only where asked (a section's first log); the copies under each question start closed (review N4).
export const logDetails = (frames, label, open) => el('details', { class: 'ms-explain cl-logbox', open: open ? true : null }, el('summary', null, label || `The log: frames ${frames[0].id}–${frames[frames.length - 1].id}`), logTable(frames));

// ---------------------------------------------------------------- Lesson 1: the log table
const CONJ = [['triOK', 'parallel'], ['gap', 'fails'], ['carbon', 'passes'], ['h148', 'passes'], ['steel', 'fails'], ['parallel', 'passes']];
export function logBench(ctx) {
  const P = ctx.progress, box = el('div', { class: 'cl-live' });
  const st = () => ({ shown: FIRST, conj: 0, guess: '', ...(P.getData('logBench', null) || {}) });
  const save = x => P.setData('logBench', x, true);
  function draw() {
    const X = st(), frames = LOG.slice(0, X.shown), [p, q2] = CONJ[X.conj], c = cond(p, q2);
    const pick = pickBox('Conjecture', CONJ.map(([a, b], i) => [String(i), conjecture(a, b)]), String(X.conj), v => { save({ ...X, conj: Number(v), guess: '' }); draw(); });
    const cx = counterexamples(c, frames).map(f => f.id), meet = frames.filter(f => PRED[p].test(f)), hyp = meet.length;
    // Ungraded: with a counterexample on the table, the student picks a frame before the bench says which one it is.
    const asking = cx.length > 0 && !X.guess, g = Number(X.guess);
    const guess = cx.length ? pickBox('Which frame breaks it?', [['', 'Choose a frame…'], ...meet.map(f => [String(f.id), 'Frame ' + f.id])], X.guess, v => { save({ ...X, guess: v }); draw(); }) : null;
    const frameBtns = [button('Frames 1–6', () => { save({ ...X, shown: FIRST, guess: '' }); draw(); }, 'ls-btn--quiet'), button('All ten', () => { save({ ...X, shown: LOG.length, guess: '' }); draw(); }, 'ls-btn--quiet'),
      X.shown < LOG.length ? button(`Next frame (${X.shown + 1})`, () => { save({ ...X, shown: X.shown + 1, guess: '' }); draw(); }, 'ls-btn--primary') : null];
    const why = id => `: it ${PRED[p].vp} but ${PRED[q2].negVp}`;
    const verdictText = !hyp ? 'No frame on the table meets the “every frame that …” part yet.'
      : asking ? `${hyp} frame${hyp === 1 ? '' : 's'} on the table meet${hyp === 1 ? 's' : ''} the “every frame that …” part (marked •). Does one of them break the conclusion? Pick the frame you think does.`
        : cx.length ? (cx.includes(g) ? [el('b', null, `✓ Frame ${g} is a counterexample`), why(g) + '. One is enough to disprove the conjecture.']
          : [el('b', null, `Not frame ${g}`), `: it fits the conjecture. `, el('b', null, `Frame ${cx[0]} is the counterexample`), why(cx[0]) + '. One is enough to disprove the conjecture.'])
          : `It fits all ${frames.length} frames on the table (${hyp} meet${hyp === 1 ? 's' : ''} the hypothesis). That makes it believable, not proved.`;
    reput(box,
      presets('Frames on the table', frameBtns),
      el('div', { class: 'cl-pickers' }, pick.node, guess ? guess.node : null),
      logTable(frames, { mark: f => (asking ? (PRED[p].test(f) ? 'hyp' : null) : verdict(c, f)), markHead: 'This conjecture' }),
      el('p', { class: 'ls-p cl-verdict', role: 'status', 'aria-live': 'polite' }, verdictText));
  }
  draw();
  return box;
}
// "Apply a rule": a reading, then the student picks the rule and the conclusion (ungraded).
const READINGS = [{ reading: 'seat', gap: 3 }, { reading: 'drop', gap: 4 }, { reading: 'same', gap: 0 }, { reading: 'seat', gap: 1.5 }, { reading: 'drop', gap: 1 }];
export function ruleBench(ctx) {
  const P = ctx.progress, box = el('div', { class: 'cl-live' });
  const st = () => ({ i: 0, rule: '', concl: '', ...(P.getData('ruleBench', null) || {}) });
  const save = x => P.setData('ruleBench', x, true);
  function draw() {
    const X = st(), r = READINGS[X.i % READINGS.length], s = side(r), want = r.reading === 'same' ? 'R1' : r.reading === 'seat' ? 'R2' : 'R3';
    const concls = [['aligned', 'Aligned'], ['right-in', 'Right of center, within the shop’s 2 mm rule'], ['right-out', 'Right of center, outside the shop’s 2 mm rule'], ['left-in', 'Left of center, within the shop’s 2 mm rule'], ['left-out', 'Left of center, outside the shop’s 2 mm rule']];
    const right = s === 'aligned' ? 'aligned' : s + (triOK(r) ? '-in' : '-out');
    const rp = pickBox('The rule whose “if” matches', [['', 'Choose…'], ['R1', 'R1 (F3): same three contacts → aligned'], ['R2', 'R2 (F4): seat-tube gap → right of center'], ['R3', 'R3 (F5): dropout gap → left of center']], X.rule, v => { save({ ...X, rule: v }); draw(); });
    const cp = pickBox('So the shop concludes', [['', 'Choose…'], ...concls], X.concl, v => { save({ ...X, concl: v }); draw(); });
    const msg = !X.rule ? 'Pick the rule first.' : X.rule !== want ? `Not that one: its “if” doesn’t match this reading. Look for the rule about ${r.reading === 'same' ? 'the same contacts' : r.reading === 'seat' ? 'a seat-tube gap' : 'a dropout gap'}.`
      : !X.concl ? `Right rule: ${want}. Now its “then”, and ${SHOP_RULE}.` : X.concl === right ? `✓ That follows: ${concls.find(c => c[0] === right)[1].toLowerCase()}. That’s deduction: the rule decides, whatever frames come next.`
        : '✗ Not quite. ' + (X.concl.split('-')[0] !== (s === 'aligned' ? 'aligned' : s) ? 'Check which side the rule names.' : `Check the gap against the shop’s rule: under 2 mm at either gap passes.`);
    reput(box, el('p', { class: 'ls-p cl-reading' }, el('b', null, 'The reading: '), `${READINGS[X.i % READINGS.length].reading === 'same' ? 'The gauge shows the same three points of contact on both sides' : r.reading === 'seat' ? `The gauge touches the head tube and the dropout, with a ${S(r.gap)} mm gap at the seat tube` : `The gauge touches the head tube and the seat tube, with a ${S(r.gap)} mm gap at the right dropout`}.`),
      el('div', { class: 'cl-pickers' }, rp.node, cp.node), el('p', { class: 'ls-p', role: 'status', 'aria-live': 'polite' }, msg),
      presets('Readings', [button('Next reading', () => { save({ i: X.i + 1, rule: '', concl: '' }); draw(); }, 'ls-btn--quiet')]));
  }
  draw();
  return box;
}

// ---------------------------------------------------------------- Lesson 2: the statement builder
const FORM_LABELS = [{ label: 'Conditional', value: 'conditional' }, { label: 'Converse', value: 'converse' }, { label: 'Inverse', value: 'inverse' }, { label: 'Contrapositive', value: 'contrapositive' }];
const BUILD_PRESETS = [['S1', 'parallel', 'passes'], ['S2', 'carbon', 'passes'], ['R1 in the log', 'same', 'aligned']];
export function statementBuilder(ctx) {
  const P = ctx.progress, box = el('div', { class: 'cl-live' });
  const st = () => ({ p: 'parallel', q: 'passes', kind: 'conditional', ...(P.getData('builder', null) || {}) });
  const save = x => P.setData('builder', x, true);
  const opts = Object.entries(BUILDER_PRED).map(([k, s]) => [k, 'a frame ' + s.vp]);
  function draw() {
    const X = st(), base = cond(X.p, X.q), c = form(base, X.kind), ok = holdsOver(c, LOG), cx = counterexamples(c, LOG).map(f => f.id);
    const hp = pickBox('Hypothesis (p)', opts, X.p, v => { save({ ...X, p: v }); draw(); }), cp = pickBox('Conclusion (q)', opts, X.q, v => { save({ ...X, q: v }); draw(); });
    const fam = ['conditional', 'converse', 'inverse', 'contrapositive'].map(k => [k, holdsOver(form(base, k), LOG)]);
    reput(box,
      presets('Presets', BUILD_PRESETS.map(([t, a, b]) => button(t, () => { save({ p: a, q: b, kind: 'conditional' }); draw(); }, 'ls-btn--quiet'))),
      el('div', { class: 'cl-pickers' }, hp.node, cp.node),
      segs('Form', FORM_LABELS, X.kind, v => { save({ ...st(), kind: v }); draw(); }),
      el('p', { class: 'cl-sentence' }, el('span', { class: 'cl-tag' }, X.kind), ' ', sentence(c)),
      logTable(LOG, { mark: f => verdict(c, f), markHead: 'This statement' }),
      el('p', { class: 'ls-p cl-verdict', role: 'status', 'aria-live': 'polite' }, ok ? el('b', null, 'True in the log: ') : el('b', null, 'False in the log: '),
        ok ? 'no frame is a counterexample.' : `frame${cx.length > 1 ? 's' : ''} ${cx.join(', ')} ${cx.length > 1 ? 'are counterexamples' : 'is a counterexample'}.`),
      el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table cl-table cl-family' }, el('caption', { class: 'ls-small' }, 'The whole family, checked against the log'),
        el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Form'), el('th', { scope: 'col' }, 'Statement'), el('th', { scope: 'col' }, 'In the log'))),
        el('tbody', null, fam.map(([k, v]) => el('tr', { class: k === X.kind ? 'is-on' : '' }, el('th', { scope: 'row' }, k), el('td', null, sentence(form(base, k))), el('td', null, v ? 'true' : 'false')))))),
      fam[0][1] && fam[1][1] ? el('p', { class: 'ls-small' }, 'Both directions hold in the log, so here it could be a biconditional: ', biconditional(base)) : null);
  }
  draw();
  return box;
}

// ---------------------------------------------------------------- Lesson 3: the proof bench
const PROOFS = {
  hub: { label: 'The half-hub proof', given: 'LR = 135 mm; M is the midpoint of LR.', prove: `LM = ${S(centre(135))} mm.`, rows: HALF_HUB_ROWS },
  template: { label: 'The template proof', given: 'SL ≅ T and SR ≅ T.', prove: 'SL ≅ SR.', rows: TEMPLATE_ROWS },
  center: { label: 'The center-line proof', given: 'SL = SR and HL = HR.', prove: 'Line HS is the perpendicular bisector of LR.', rows: CENTER_ROWS }
};
const lower = t => t.charAt(0).toLowerCase() + t.slice(1);
export function proofBench(ctx) {
  const P = ctx.progress, box = el('div', { class: 'cl-live' });
  const st = () => ({ which: 'template', picks: {}, checked: false, para: false, ...(P.getData('bench', null) || {}) });
  const save = x => P.setData('bench', x, true);
  function draw() {
    const X = st(), Pr = PROOFS[X.which];
    const rows = Pr.rows.map((r, i) => {
      const fixed = r[1] === 'Given' || /\(5 into 4\)/.test(r[1]);
      if (fixed) return el('tr', null, el('td', { class: 'ms-mono' }, `${i + 1}. `, voice(r[0])), el('td', null, r[1]), el('td', null, ''));
      const sid = uid('pb'), s = el('select', { id: sid, class: 'cl-select' }, el('option', { value: '' }, 'Choose…'), REASONS.map(x => el('option', { value: x }, x)));
      s.value = X.picks[i] || ''; s.addEventListener('change', () => { save({ ...st(), picks: { ...st().picks, [i]: s.value }, checked: false }); draw(); });
      const right = X.picks[i] === r[1], mark = X.checked && X.picks[i] ? (right ? ['✓', 'right'] : ['✗', 'not yet']) : null;
      return el('tr', null, el('td', { class: 'ms-mono' }, `${i + 1}. `, voice(r[0])), el('td', null, el('label', { for: sid, class: 'ls-sr' }, `Reason for statement ${i + 1}: ${say(r[0])}`), s),
        el('td', { class: 'cl-mark' }, mark ? [el('span', { 'aria-hidden': 'true' }, mark[0] + ' '), mark[1]] : ''));
    });
    const reasonOf = (r, i) => (r[1] === 'Given' || /\(5 into 4\)/.test(r[1]) ? r[1] : X.picks[i] || '[reason?]');
    const para = Pr.rows.map((r, i) => (i === 0 ? `We’re given ${r[0]}` : `${r[0]}, by ${lower(reasonOf(r, i))}`)).join('. ').replace(/by given/g, 'given') + '.';
    reput(box,
      presets('Proofs', Object.entries(PROOFS).map(([k, v]) => button(v.label, () => { save({ which: k, picks: {}, checked: false, para: false }); draw(); }, 'ls-btn--quiet'))),
      el('p', { class: 'ls-small' }, el('b', null, 'Given: '), voice(Pr.given), ' ', el('b', null, 'Prove: '), voice(Pr.prove)),
      el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table cl-table cl-proof' }, el('caption', { class: 'ls-small' }, Pr.label + ': choose a reason for each step'),
        el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Statement'), el('th', { scope: 'col' }, 'Reason'), el('th', { scope: 'col' }, el('span', { class: 'ls-sr' }, 'Mark')))), el('tbody', null, rows))),
      el('div', { class: 'ls-actions' }, button('Check', () => { save({ ...st(), checked: true }); draw(); }, 'ls-btn--primary'), button('Read as a paragraph', () => { save({ ...st(), para: true }); draw(); }, 'ls-btn--quiet')),
      el('p', { class: 'ls-p', role: 'status', 'aria-live': 'polite' }, X.checked ? (Pr.rows.every((r, i) => r[1] === 'Given' || /\(5 into 4\)/.test(r[1]) || X.picks[i] === r[1]) ? '✓ Every step has its reason: the chain runs from the givens to the goal.' : 'Some reasons don’t fit yet. Look at exactly what changed in each step.') : ''),
      X.para ? el('p', { class: 'ls-p cl-paragraph' }, voice(para)) : null);
  }
  draw();
  return box;
}

// ---------------------------------------------------------------- drawings (not to scale)
// The rear triangle from above: S at the seat tube, H at the head tube (compressed), L and R at the dropouts, set by the 111° angle at S.
const K = { H: [0, -250], S: [0, 0], L: [-Math.round(SL * Math.sin(ANG.S * Math.PI / 180)), Math.round(-SL * Math.cos(ANG.S * Math.PI / 180))] };
K.R = [-K.L[0], K.L[1]]; K.M = [0, K.L[1]];
const P2 = v => K[v];
const line = (a, b, cls) => svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: cls });
const label = (v, dx, dy, text) => svg('text', { x: P2(v)[0] + dx, y: P2(v)[1] + dy, class: 'cl-lbl' }, text || v);
// n tick marks across the middle of a segment, or n arcs at a vertex.
function ticks(a, b, n, cls) {
  const [x1, y1] = a, [x2, y2] = b, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 7; return line([mx + ux * o - uy * 9, my + uy * o + ux * 9], [mx + ux * o + uy * 9, my + uy * o - ux * 9], 'cl-tick ' + (cls || '')); });
}
function arcs(v, a, b, n, cls) {
  const [cx, cy] = v, ang = p => Math.atan2(p[1] - cy, p[0] - cx); let a1 = ang(a), a2 = ang(b);
  let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  return Array.from({ length: n }, (_, i) => { const r = 20 + i * 6, s = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)], e = [cx + r * Math.cos(a1 + d), cy + r * Math.sin(a1 + d)];
    return svg('path', { d: `M ${s[0]} ${s[1]} A ${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${e[0]} ${e[1]}`, class: 'cl-arc ' + (cls || '') }); });
}
// Tick and arc counts for each matched part (sides: SL/SR 1, HL/HR 2, HS 3; angles at S 1, H 2, L/R 3).
const MARKS = { SL: ['S', 'L', 1], HL: ['H', 'L', 2], HS: ['H', 'S', 3], '∠HSL': ['S', 1, 'H', 'L'], '∠SHL': ['H', 2, 'S', 'L'], '∠HLS': ['L', 3, 'H', 'S'] };
const mirrorPart = part => part.replace(/L/g, 'R');
export function frameSvg(o = {}) {
  const on = o.part, kids = [svg('rect', { x: -230, y: -300, width: 460, height: 420, class: 'cl-bg' }),
    line([0, -290], [0, K.M[1] + 50], 'cl-centre'), svg('text', { x: 8, y: -276, class: 'cl-lbl cl-lbl--small' }, 'center line'),
    svg('polygon', { points: ['H', 'S', 'L'].map(v => P2(v).join(',')).join(' '), class: 'cl-tri' + (on ? ' is-dim' : '') }),
    svg('polygon', { points: ['H', 'S', 'R'].map(v => P2(v).join(',')).join(' '), class: 'cl-tri cl-tri--r' + (on ? ' is-dim' : '') }),
    o.axle ? line(P2('L'), P2('R'), 'cl-axle') : null, o.axle ? svg('circle', { cx: K.M[0], cy: K.M[1], r: 5, class: 'cl-pt' }) : null, o.axle ? label('M', 8, 22) : null];
  if (o.gauge) kids.push(svg('rect', { x: -40, y: -255, width: 14, height: 250, rx: 4, class: 'cl-gauge' }), line([-33, -5], [K.L[0] + 6, K.L[1] - 4], 'cl-gauge-arm'), svg('text', { x: -54, y: -150, class: 'cl-lbl cl-lbl--small cl-lbl--end' }, 'alignment gauge'));
  if (on && MARKS[on]) {
    const m = MARKS[on], twin = mirrorPart(on);
    if (!on.startsWith('∠')) { for (const [a, b] of [[m[0], m[1]], [mirrorPart(m[0]), mirrorPart(m[1])]]) kids.push(line(P2(a), P2(b), 'cl-hi'), ...ticks(P2(a), P2(b), m[2])); }
    else { const [v, n, a, b] = m; kids.push(...arcs(P2(v), P2(a), P2(b), n, 'cl-hi-arc')); const mv = mirrorPart(v); kids.push(...arcs(P2(mv), P2(mirrorPart(a)), P2(mirrorPart(b)), n, 'cl-hi-arc')); }
    kids.push(svg('text', { x: 0, y: 108, class: 'cl-lbl cl-lbl--mid' }, `${on} matches ${twin}`));
  }
  kids.push(...['H', 'S', 'L', 'R'].map(v => svg('circle', { cx: P2(v)[0], cy: P2(v)[1], r: 6, class: 'cl-pt' })), label('H', 12, 4), label('S', 12, -8), label('L', -26, 6), label('R', 12, 6));
  return svg('svg', { viewBox: '-230 -300 460 420', class: 'cl-draw', role: 'img', 'aria-label': o.label || 'The rear triangle from above, not to scale: H at the head tube, S at the seat tube, L and R at the dropouts, with the center line through H and S.' }, kids);
}
// The hub between the dropout faces, with the center line at its midpoint M.
export function hubSvg(w) {
  const half = S(centre(w));
  return svg('svg', { viewBox: '0 0 420 130', class: 'cl-draw cl-draw--hub', role: 'img', 'aria-label': `A hub ${w} mm wide between the dropout faces L and R, with the center line through its midpoint M, ${half} mm from each face. Not to scale.` },
    svg('rect', { x: 0, y: 0, width: 420, height: 130, class: 'cl-bg' }), svg('rect', { x: 40, y: 52, width: 340, height: 26, rx: 6, class: 'cl-hub' }),
    line([40, 30], [40, 100], 'cl-face'), line([380, 30], [380, 100], 'cl-face'), line([210, 18], [210, 106], 'cl-centre'),
    svg('text', { x: 40, y: 122, class: 'cl-lbl cl-lbl--mid' }, 'L'), svg('text', { x: 380, y: 122, class: 'cl-lbl cl-lbl--mid' }, 'R'), svg('text', { x: 222, y: 30, class: 'cl-lbl cl-lbl--small' }, 'M, center line'),
    svg('text', { x: 125, y: 44, class: 'cl-lbl cl-lbl--mid' }, half + ' mm'), svg('text', { x: 295, y: 44, class: 'cl-lbl cl-lbl--mid' }, half + ' mm'), svg('text', { x: 210, y: 124, class: 'cl-lbl cl-lbl--mid cl-lbl--small' }, `${w} mm over the locknuts`));
}

// ---------------------------------------------------------------- Lesson 4: the mirror
// A plain pair of triangles for △ABC ≅ △EFD (not to scale): the same shape, slid along.
const Q = { A: [-200, 50], B: [-150, -100], C: [-40, 50] };
Q.E = [Q.A[0] + 240, Q.A[1]]; Q.F = [Q.B[0] + 240, Q.B[1]]; Q.D = [Q.C[0] + 240, Q.C[1]];
const SEC_PARTS = ['AB', 'BC', 'AC', '∠A', '∠B', '∠C'];
const SEC_TICKS = { AB: 1, BC: 2, AC: 3, '∠A': 1, '∠B': 2, '∠C': 3 };
const OTHERS = { A: ['B', 'C'], B: ['A', 'C'], C: ['A', 'B'], E: ['F', 'D'], F: ['E', 'D'], D: ['E', 'F'] };
export function pairSvg(part) {
  const twin = partner(SECOND, part), kids = [svg('rect', { x: -230, y: -140, width: 460, height: 240, class: 'cl-bg' }),
    svg('polygon', { points: ['A', 'B', 'C'].map(v => Q[v].join(',')).join(' '), class: 'cl-tri is-dim' }), svg('polygon', { points: ['E', 'F', 'D'].map(v => Q[v].join(',')).join(' '), class: 'cl-tri cl-tri--r is-dim' })];
  for (const p of [part, twin]) {
    if (p.startsWith('∠')) { const v = p.slice(1), [a, b] = OTHERS[v]; kids.push(...arcs(Q[v], Q[a], Q[b], SEC_TICKS[part], 'cl-hi-arc')); }
    else kids.push(line(Q[p[0]], Q[p[1]], 'cl-hi'), ...ticks(Q[p[0]], Q[p[1]], SEC_TICKS[part]));
  }
  const lbl = (v, dx, dy) => svg('text', { x: Q[v][0] + dx, y: Q[v][1] + dy, class: 'cl-lbl' }, v);
  kids.push(...Object.keys(Q).map(v => svg('circle', { cx: Q[v][0], cy: Q[v][1], r: 6, class: 'cl-pt' })),
    lbl('A', -24, 20), lbl('B', -8, -14), lbl('C', 8, 20), lbl('E', -24, 20), lbl('F', -8, -14), lbl('D', 8, 20),
    svg('text', { x: 0, y: 90, class: 'cl-lbl cl-lbl--mid' }, `${part} matches ${twin}`));
  return svg('svg', { viewBox: '-230 -140 460 240', class: 'cl-draw', role: 'img', 'aria-label': `Two triangles, not to scale: △ABC on the left and △EFD on the right, the same shape. ${say(part)} and its partner ${say(twin)} are marked the same way.` }, kids);
}
const PAIRS = {
  frame: { label: '△HSL ≅ △HSR (the frame)', stmt: MIRROR, parts: PARTS.map(([p]) => p), left: '△HSL', right: '△HSR', letters: 'HSLR', example: '△HSL ≅ △HSR', matching: 'H with H, S with S, L with R', own: 'H, S, L and H, S, R' },
  second: { label: '△ABC ≅ △EFD', stmt: SECOND, parts: SEC_PARTS, left: '△ABC', right: '△EFD', letters: 'ABCDEF', example: '△ABC ≅ △EFD', matching: 'A with E, B with F, C with D', own: 'A, B, C and E, F, D' }
};
export function mirror(ctx) {
  const P = ctx.progress, box = el('div', { class: 'cl-live' });
  const st = () => ({ pair: 'frame', part: 'SL', typed: '', ...(P.getData('mirror', null) || {}) });
  const save = x => P.setData('mirror', x, true);
  const iid = uid('mx'), input = el('input', { id: iid, type: 'text', class: 'ls-input cl-input', autocomplete: 'off', spellcheck: 'false' });
  const out = el('div', { role: 'status', 'aria-live': 'polite' });
  function readTyped() {
    const Pa = PAIRS[st().pair] || PAIRS.frame, v = parseCongruence(input.value);
    if (!input.value.trim()) return put(out, el('p', { class: 'ls-small' }, `Type a congruence for ${Pa.left} and ${Pa.right} to see the matching it says.`));
    if (!v.ok) return put(out, el('p', { class: 'ls-small' }, `Write it like ${Pa.example}: three letters each side of ≅ (or =~).`));
    const m = correspondence(v), good = sameCorrespondence(v, Pa.stmt), bad = good ? [] : mismatches(v, Pa.stmt);
    put(out, el('p', { class: 'ls-p' }, voice(congruenceText(v)), ' says: ', Object.entries(m).map(([a, b]) => `${a} ↔ ${b}`).join(', '), '.'),
      el('p', { class: 'ls-p' }, good ? `✓ That’s the right matching: ${Pa.matching}.` : bad.length && [...v.left, ...v.right].every(x => Pa.letters.includes(x)) ? `✗ That pairs ${bad.join(' and ')}. The matching is ${Pa.matching}.` : `✗ Use the two triangles’ letters: ${Pa.own}.`));
  }
  input.addEventListener('input', () => { save({ ...st(), typed: input.value }); readTyped(); });
  function draw() {
    const X = st(), Pa = PAIRS[X.pair] || PAIRS.frame, part = Pa.parts.includes(X.part) ? X.part : Pa.parts[0], twin = partner(Pa.stmt, part), frame = Pa === PAIRS.frame;
    input.value = X.typed || ''; input.placeholder = frame ? 'e.g. △SHL ≅ △SHR' : 'e.g. △BAC ≅ △FED';
    reput(box,
      presets('Pairs', Object.entries(PAIRS).map(([k, v]) => { const b = button(v.label, () => { save({ pair: k, part: v.parts[0], typed: '' }); draw(); }, 'ls-btn--quiet'); b.setAttribute('aria-pressed', String(k === X.pair)); return b; })),
      segs('Match a part', Pa.parts.map(p => ({ label: p, value: p })), part, v => { save({ ...st(), part: v }); draw(); }),
      el('div', { class: 'cl-pair' }, frame ? frameSvg({ part, label: `The rear triangle from above, not to scale, with ${part} and its partner ${twin} marked the same way.` }) : pairSvg(part),
        el('div', null, el('p', { class: 'ls-p cl-match' }, voice(`${part} matches ${twin}`), frame ? [': ', MEASURE[part], ' each.'] : ': same position in the statement, so the same size.'),
          el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table cl-table' }, el('caption', { class: 'ls-small' }, voice(`${Pa.left} ≅ ${Pa.right}`), frame ? ': every part and its partner (fictional measurements)' : ': every part and its partner'),
            el('thead', null, el('tr', null, [`Left (${Pa.left})`, `Right (${Pa.right})`, ...(frame ? ['Measure'] : [])].map(h => el('th', { scope: 'col' }, voice(h))))),
            el('tbody', null, Pa.parts.map(p => el('tr', { class: p === part ? 'is-on' : '' }, el('th', { scope: 'row' }, voice(p)), el('td', null, voice(partner(Pa.stmt, p))), frame ? el('td', { class: 'ms-mono' }, MEASURE[p]) : null))))))),
      description(frame ? `Two triangles share the side HS, which lies on the center line. △HSL is on the left, △HSR on the right, mirror images across the center line. SL = SR = ${SL} mm, HL = HR = ${HL} mm, HS = ${HS} mm; the angles are ${ANG.S}° at S, ${ANG.H}° at H and ${ANG.L}° at L and at R. The drawing isn’t to scale.`
        : 'Two triangles of the same shape side by side: △ABC on the left and △EFD on the right. A sits where E sits, B where F sits and C where D sits. Matching parts carry the same number of tick marks or arcs. The drawing isn’t to scale.'),
      el('div', { class: 'ls-field ls-field--wide' }, el('label', { for: iid }, 'Write the statement'), input), out);
    readTyped();
  }
  draw();
  return box;
}
