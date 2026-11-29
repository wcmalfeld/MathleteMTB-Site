// Pump Track Architect: Lessons 1–4 interactives (the profile designer, the
// graded roller builder, the crest finder, the trail-marker challenge with
// its factoring workspace, and the discriminant explorer with its formula
// workspace). Every number comes from the kit's exact quadratic engine via
// logic/roller.js; graphs are sampled from the function itself. Controls are
// sliders, buttons and typed entry; settings are kept quietly.

import { el, put, button, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs, status } from '../../lesson-kit/controls.js';
import { parseNumber } from '../../lesson-kit/validate.js';
import { tutorOf } from '../../dream-line-project/components/labs.js';
import { Frac, show, quad, solve, BASE, TARGETS, intersections, heightEquation, standardForm, vertexForm, factoredForm, rootsText, round, DOMAIN_NOTE } from '../logic/roller.js';
import { rollerPlot } from './graph.js';

const F = x => Frac.of(x);
const fr = v => { const f = F(v); return f; };
const tiles = rows => el('div', { class: 'pta-tiles' }, rows.filter(Boolean).map(([k, v, cls]) => el('div', { class: 'pta-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'pta-tile-k' }, k), el('p', { class: 'pta-tile-v' }, v))));
const aOf = k => new Frac(k, 48);                 // the a slider counts 48ths: −2 → −1/24
const showA = k => (k === 0 ? '0' : show(aOf(k)).replace('-', '−'));
const nf = v => (Math.abs(v) < 1e-9 ? '0' : String(round(v, 2)).replace('-', '−'));

// One description of any quadratic: direction, steepness, vertex, intercepts.
export function describe(Q, baseA = BASE.a) {
  const S = solve(Q), up = Q.a.n > 0, steep = Math.abs(Number(Q.a)) > Math.abs(Number(baseA)) + 1e-12 ? 'steeper and narrower than' : Math.abs(Number(Q.a)) < Math.abs(Number(baseA)) - 1e-12 ? 'flatter and wider than' : 'exactly as steep as';
  const ints = S.type === 'complex' ? 'It never touches the baseline.' : S.type === 'one' ? `It touches the baseline once, at x = ${nf(S.approx[0])}.` : `It crosses the baseline at x = ${nf(S.approx[0])} and x = ${nf(S.approx[1])}.`;
  return `Opens ${up ? 'upward (a dip)' : 'downward (a roller)'}: |a| = ${show(up ? Q.a : Q.a.neg())}, ${steep} the baseline roller. Its ${up ? 'lowest' : 'highest'} point is (${nf(Number(Q.h))}, ${nf(Number(Q.k))}). ${ints}`;
}
function formsBlock(Q, form) {
  const fac = factoredForm(Q);
  const text = form === 'standard' ? standardForm(Q) : form === 'vertex' ? vertexForm(Q) : fac || `No factored form with rational numbers: the roots are ${rootsText(solve(Q))}.`;
  return el('p', { class: 'ms-live-eq pta-eq' }, text);
}

// ------------------------------------------------------------ the pump track profile designer (Lesson 1)
export function profileDesigner(ctx) {
  const P = ctx.progress;
  let st = { k: -2, b: 0.5, c: 0, form: 'standard', ints: true, vtx: true, ...(P.getData('designer', {}) || {}) }, lastK = st.k, change = '';
  const fig = el('div', { class: 'ms-figure' }), out = el('div', { 'aria-live': 'polite' });
  function draw() {
    if (st.k === 0) { put(fig, el('div', { class: 'pta-warn' }, el('p', null, 'a = 0: with no x² term this is a straight line, not a quadratic. Move a away from 0.'))); put(out); P.setData('designer', st, true); return; }
    const Q = quad(aOf(st.k), fr(st.b), fr(st.c)), S = solve(Q);
    const ints = S.type === 'complex' ? [] : S.approx;
    const hump = Q.a.n < 0 && S.type === 'two';
    put(fig, rollerPlot({ f: Q.value, from: hump ? S.approx[0] : undefined, span: hump ? S.approx[1] : undefined, x: [-4, 16], y: [-2, 3], xStep: 2, yStep: 0.5, vertex: st.vtx ? [round(Number(Q.h), 2), round(Number(Q.k), 2)] : null, axis: st.vtx, ints: st.ints ? ints : [],
      marks: st.ints ? [{ x: 0, y: Number(Q.c), cls: 'pta-yint', r: 5 }] : [], label: `${standardForm(Q)}: ${describe(Q)}` }).node);
    put(out, formsBlock(Q, st.form), el('p', null, describe(Q)), change ? el('p', { class: 'pta-change' }, change) : null,
      Number(Q.c) === 0 && S.type === 'two' && Math.abs(S.approx[1] - 12) < 1e-9 && Q.a.n < 0 && Q.k.eq(new Frac(3, 2)) ? status(true, 'That’s the design brief: 0 to 12 ft, an 18 in crest.', '') : null);
    P.setData('designer', st, true);
  }
  const onA = v => { const was = Math.abs(lastK), now = Math.abs(v); change = v === 0 ? '' : Math.sign(v) !== Math.sign(lastK) && lastK !== 0 ? `a changed sign: the parabola flipped to open ${v > 0 ? 'upward' : 'downward'}.` : now > was ? `|a| grew from ${showA(was)} to ${showA(now)}: a vertical stretch, so the curve got narrower and steeper.` : now < was ? `|a| shrank from ${showA(was)} to ${showA(now)}: a vertical compression, so the curve got wider and flatter.` : ''; lastK = v; st.k = v; draw(); };
  draw();
  return el('div', { class: 'ms-lab' }, el('div', { class: 'ms-lab-visual' }, fig, out, el('p', { class: 'ls-small' }, DOMAIN_NOTE)), el('div', { class: 'ms-lab-panel' },
    slider({ label: 'a (in 48ths)', min: -8, max: 8, step: 1, value: st.k, format: showA, onInput: onA }).node,
    slider({ label: 'b', min: -2, max: 2, step: 0.25, value: st.b, format: nf, onInput: v => { st.b = v; change = 'b moved the parabola sideways and up or down; its shape (a) didn’t change.'; draw(); } }).node,
    slider({ label: 'c (the y-intercept)', min: -1, max: 1, step: 0.25, value: st.c, format: nf, onInput: v => { st.c = v; change = 'c slid the whole curve up or down: it’s the height at x = 0.'; draw(); } }).node,
    segs('Equation form', [{ label: 'Standard', value: 'standard' }, { label: 'Vertex', value: 'vertex' }, { label: 'Factored', value: 'factored' }], st.form, v => { st.form = v; draw(); }),
    segs('Intercepts', [{ label: 'Show', value: true }, { label: 'Hide', value: false }], st.ints, v => { st.ints = v; draw(); }),
    segs('Vertex and axis', [{ label: 'Show', value: true }, { label: 'Hide', value: false }], st.vtx, v => { st.vtx = v; draw(); }),
    button('Reset to the baseline roller', () => { st = { ...st, k: -2, b: 0.5, c: 0 }; lastK = -2; change = ''; ctx.rerender(); }, 'ls-btn--quiet')));
}

// ------------------------------------------------------------ build the roller (Lesson 1, graded: type 'build')
// Graded on the curve's features (start, crest, end), not on how it looks.
export function rollerBuilder(ctx, id, Qd, o = {}) {
  const P = ctx.progress, key = o.key || null, dk = 'build:' + id;
  let st = { k: -4, b: 1, c: 0.5, ...(P.getData(dk, {}) || {}) }, misses = 0;
  const rec = () => P.question(id, key) || { attempts: 0, hints: 0, correct: false, revealed: false };
  const fig = el('div', { class: 'ms-figure' }), live = el('div', { 'aria-live': 'polite' }), fb = el('div', { class: 'ls-fb', role: 'status', 'aria-live': 'polite' }), hintsEl = el('ol', { class: 'ls-hints' }), actions = el('div', { class: 'ls-actions' });
  const say = (tone, ...ps) => { fb.className = 'ls-fb ls-fb--' + tone; put(fb, ps.filter(Boolean).map(p => el('p', null, p))); };
  const features = Q => [['Starts at ground level (0, 0)', Q.c.zero], ['Opens downward', Q.a.n < 0], ['Crest at (6, 1.5)', Q.h.eq(6) && Q.k.eq(new Frac(3, 2))], ['Back at ground level at 12 ft', Q.at(12).zero]];
  const curQ = () => (st.k === 0 ? null : quad(aOf(st.k), fr(st.b), fr(st.c)));
  function draw() {
    const Q = curQ(), done = P.done(id, key);
    put(fig, Q ? rollerPlot({ f: Q.value, span: 12, x: [-2, 14], y: [-1.5, 3], xStep: 2, yStep: 0.5, vertex: [round(Number(Q.h), 2), round(Number(Q.k), 2)], dirt: false, label: standardForm(Q),
      marks: [{ x: 0, y: 0, cls: 'pta-goal', r: 5 }, { x: 6, y: 1.5, cls: 'pta-goal', r: 5, label: 'brief: crest' }, { x: 12, y: 0, cls: 'pta-goal', r: 5 }] }).node : el('p', { class: 'pta-warn' }, 'a = 0 isn’t a quadratic.'));
    put(live, Q ? el('div', null, el('p', { class: 'ms-live-eq' }, standardForm(Q)), el('ul', { class: 'pta-checks' }, features(Q).map(([t, ok]) => el('li', { class: ok ? 'is-ok' : '' }, (ok ? '✓ ' : '○ ') + t)))) : null);
    const T = tutorOf(P), hs = T.hints ? Qd.hints : [], r = rec();
    put(hintsEl, hs.slice(0, r.hints).map((h, i) => el('li', null, el('b', null, `Hint ${i + 1}: `), h)));
    put(actions, done ? null : [button('Check my roller', check, 'ls-btn--primary'), hs.length && r.hints < hs.length ? button(r.hints ? `Next hint (${hs.length - r.hints} left)` : 'Get a hint', () => { P.hint(id, key); draw(); }, 'ls-btn--quiet') : null,
      T.reveal || misses >= 2 || (hs.length && r.hints >= hs.length) ? button('Show the solution', () => { P.reveal(id, key); st = { k: -2, b: 0.5, c: 0 }; P.setData(dk, st, true); ctx.refresh(); say('info', Qd.solution); ctx.rerender(); }, 'ls-btn--quiet') : null]);
    P.setData(dk, st, true);
  }
  function check() {
    const Q = curQ(), ans = Q ? standardForm(Q) : 'a = 0';
    const fails = Q ? features(Q).filter(f => !f[1]).map(f => f[0]) : ['a quadratic (a ≠ 0)'];
    if (!fails.length) { P.attempt(id, key, ans, true, { code: 'correct', prompt: Qd.prompt, correctAnswer: Qd.solution }); ctx.refresh(); say('right', 'Right: every feature of the brief checks out.', Qd.solution); draw(); return; }
    const code = Q && Q.a.n > 0 ? 'direction-sign' : Q && !Q.c.zero ? 'intercept-axis' : 'form-scale';
    misses += 1; P.attempt(id, key, ans, false, { code, prompt: Qd.prompt, correctAnswer: Qd.solution }); ctx.refresh();
    say('wrong', `Not yet. Still to fix: ${fails.join('; ')}.`, Q && !Q.c.zero ? 'c is the height at x = 0: the roller has to start on the ground.' : Q && Q.a.n > 0 ? 'A positive a opens upward: that’s a dip, not a roller.' : 'The crest is at x = −b/2a: try changing b and a together.'); draw();
  }
  if (P.done(id, key)) { if (rec().correct || rec().revealed) st = { k: -2, b: 0.5, c: 0 }; say(rec().correct ? 'right' : 'info', rec().correct ? 'You built the brief.' : 'You looked at the solution.', Qd.solution); }
  draw();
  const sl = [slider({ label: 'a (in 48ths)', min: -8, max: 8, step: 1, value: st.k, format: showA, onInput: v => { st.k = v; draw(); } }).node,
    slider({ label: 'b', min: -2, max: 2, step: 0.25, value: st.b, format: nf, onInput: v => { st.b = v; draw(); } }).node,
    slider({ label: 'c', min: -1, max: 1, step: 0.25, value: st.c, format: nf, onInput: v => { st.c = v; draw(); } }).node];
  return el('div', { class: 'ls-card ms-ask pta-build', 'data-q': id }, el('p', { class: 'ls-kicker' }, o.kicker || 'Build it'), el('p', { class: 'ls-prompt' }, Qd.prompt),
    el('div', { class: 'ms-lab' }, el('div', { class: 'ms-lab-visual' }, fig), el('div', { class: 'ms-lab-panel' }, ...sl, live)), actions, hintsEl, fb);
}

// ------------------------------------------------------------ the crest finder (Lesson 2)
export const CREST_PRESETS = [['−1/24', -1, 24], ['−1/20', -1, 20], ['−1/32', -1, 32], ['−1/16', -1, 16], ['−3/32', -3, 32]];
export function crestFinder(ctx) {
  const P = ctx.progress;
  let st = { ai: 0, b: 0.5, x: 2, found: false, miss: false, ...(P.getData('crest', {}) || {}) };
  const fig = el('div', { class: 'ms-figure' }), out = el('div', { 'aria-live': 'polite' }); let xs;
  function draw() {
    const [, n, d] = CREST_PRESETS[st.ai], Q = quad(new Frac(n, d), fr(st.b), 0), S = solve(Q), end = S.approx[1], h = Number(Q.h), k = Number(Q.k), x = Math.min(st.x, end), y = Q.value(x), mirror = 2 * h - x;
    const at = Math.abs(x - h) < 0.13;
    put(fig, rollerPlot({ f: Q.value, span: end, x: [-1, Math.ceil(end) + 1], y: [-0.5, Math.max(2, Math.ceil(k * 2) / 2 + 0.5)], xStep: Math.ceil(end) > 14 ? 2 : 1, yStep: 0.5, vertex: st.found || at ? [round(h, 2), round(k, 2)] : null, axis: true, axisLabel: round(h, 2),
      marks: [{ x, y, cls: 'pta-marker', r: 8, label: `(${nf(x)}, ${nf(y)})` }, ...(mirror >= 0 && mirror <= end && Math.abs(mirror - x) > 0.1 ? [{ x: mirror, y: Q.value(mirror), cls: 'pta-mirror', r: 6 }] : [])],
      vertexLabel: `crest (${nf(h)}, ${nf(k)})`, label: `${standardForm(Q)} with a marker at (${nf(x)}, ${nf(y)})` }).node);
    put(out, el('p', { class: 'ms-live-eq' }, standardForm(Q)),
      tiles([['a', show(Q.a).replace('-', '−')], ['b', nf(st.b)], ['Vertex x = −b/2a', `${nf(h)} ft`], ['Axis of symmetry', `x = ${nf(h)}`], ['Maximum height', `${nf(k)} ft = ${nf(k * 12)} in`], ['Marker', `(${nf(x)}, ${nf(y)})`]]),
      el('p', { class: 'ls-small' }, Math.abs(mirror - x) > 0.1 && mirror >= 0 ? `Symmetry: x = ${nf(mirror)} is the same distance from the axis, so it has the same height, ${nf(Q.value(mirror))} ft (the hollow marker).` : 'The marker is on the axis.'),
      st.found ? status(true, `Crest found: (${nf(h)}, ${nf(k)}), ${nf(k * 12)} inches tall.`, '') : st.miss ? status(false, '', `Not the crest: the marker is at x = ${nf(x)}. Use x = −b/2a = ${nf(h)}.`) : null);
    P.setData('crest', st, true);
  }
  xs = slider({ label: 'Move the marker along the roller (x, ft)', min: 0, max: 16, step: 0.25, value: st.x, format: nf, onInput: v => { st.x = v; st.miss = false; draw(); } });
  draw();
  return el('div', { class: 'ms-lab' }, el('div', { class: 'ms-lab-visual' }, fig, out), el('div', { class: 'ms-lab-panel' },
    segs('a', CREST_PRESETS.map((p, i) => ({ label: p[0], value: i })), st.ai, v => { st.ai = v; st.found = st.miss = false; draw(); }),
    slider({ label: 'b', min: 0.25, max: 1, step: 0.05, value: st.b, format: nf, onInput: v => { st.b = v; st.found = st.miss = false; draw(); } }).node, xs.node,
    button('Mark the crest here', () => { const [, n, d] = CREST_PRESETS[st.ai], Q = quad(new Frac(n, d), fr(st.b), 0); st.found = Math.abs(Math.min(st.x, solve(Q).approx[1]) - Number(Q.h)) < 0.13; st.miss = !st.found; draw(); }, 'ls-btn--primary')));
}

// ------------------------------------------------------------ the trail marker challenge (Lesson 3)
// Target heights where x² − 12x + 24H = 0 factors over the integers (roots 6 ± d).
export const MARKER_PRESETS = [[0, 'ground'], [new Frac(5, 6), '10 in'], [new Frac(9, 8), '13.5 in'], [new Frac(4, 3), '16 in'], [new Frac(3, 2), 'crest']];
export function trailMarker(ctx) {
  const P = ctx.progress;
  let st = { i: 2, step: 0, typed: null, ...(P.getData('marker', {}) || {}) };
  const fig = el('div', { class: 'ms-figure' }), out = el('div', { 'aria-live': 'polite' });
  const lo = el('input', { class: 'ls-input pta-num', id: uid('m1'), inputmode: 'decimal', 'aria-label': 'First solution' }), hi = el('input', { class: 'ls-input pta-num', id: uid('m2'), inputmode: 'decimal', 'aria-label': 'Second solution' });
  function draw() {
    const H = F(MARKER_PRESETS[st.i][0]), I = intersections(BASE, H), E = I.E, S = I.S, rs = S.type === 'one' ? [S.p, S.p] : S.exact;
    const typedOk = st.typed && st.typed.length === 2 && [...st.typed].sort((a, b) => a - b).every((v, j) => Math.abs(v - Number(rs[j])) < 1e-6);
    put(fig, rollerPlot({ f: BASE.Q.value, span: 12, x: [-1, 13], y: [-0.25, 2], xStep: 1, yStep: 0.25, yDigits: 2, target: Number(H), targetLabel: show(H), hits: typedOk || st.step >= 5 ? S.approx : [], label: `Roller with a target height of ${show(H)} ft` }).node);
    const steps = [
      ['See the target', `Target height: ${show(H)} ft (${MARKER_PRESETS[st.i][1]}).`],
      ['Write the equation', `−(1/24)x² + (1/2)x = ${show(H)}`],
      ['Standard form (× −24, then move everything left)', `${standardForm(E, '').replace('(x) = ', '')} = 0`],
      ['Factor', S.type === 'one' ? `(x − ${show(S.p)})² = 0` : `(x ${rs[0].zero ? '' : '− ' + show(rs[0])})(x − ${show(rs[1])}) = 0`.replace('(x )', 'x')],
      ['Zero-product property', rs[0].eq(rs[1]) ? `x = ${show(rs[0])} (once: the crest)` : `x = ${show(rs[0])} or x = ${show(rs[1])}`],
      ['Mark them on the roller', rs[0].eq(rs[1]) ? 'One marker, at the crest.' : `Markers at ${show(rs[0])} ft and ${show(rs[1])} ft, mirror images about x = 6.`]
    ];
    put(out, el('ol', { class: 'pta-work' }, steps.slice(0, st.step + 1).map(([t, v]) => el('li', null, el('b', null, t + ': '), el('span', { class: 'ms-mono' }, v)))),
      el('div', { class: 'ls-actions' }, st.step < steps.length - 1 ? button('Next step', () => { st.step += 1; draw(); }, 'ls-btn--primary') : null, st.step ? button('Start again', () => { st.step = 0; st.typed = null; draw(); }, 'ls-btn--quiet') : null),
      el('div', { class: 'pta-type' }, el('span', { class: 'ls-small' }, 'Enter both solutions: '), lo, hi, button('Mark them', () => { const a = parseNumber(lo.value), b = parseNumber(hi.value); st.typed = a.ok && b.ok ? [a.value, b.value] : null; draw(); }, 'ls-btn--quiet')),
      st.typed ? status(typedOk, 'Both markers are in the right place: highlighted on the graph.', `Not quite: substitute into ${standardForm(E, '').replace('(x) = ', '')} to check each.`) : null);
    P.setData('marker', st, true);
  }
  draw();
  return el('div', null, segs('Target height', MARKER_PRESETS.map(([v, l], i) => ({ label: `${show(F(v))} ft (${l})`, value: i })), st.i, v => { st = { i: v, step: 0, typed: null }; lo.value = hi.value = ''; draw(); }), fig, out);
}

// ------------------------------------------------------------ the discriminant explorer (Lesson 4)
export function discriminantExplorer(ctx) {
  const P = ctx.progress;
  let st = { H: 1, step: 4, ...(P.getData('disc', {}) || {}) };
  const fig = el('div', { class: 'ms-figure' }), out = el('div', { 'aria-live': 'polite' }); let sl;
  function draw() {
    const H = F(Math.round(st.H * 100) / 100), I = intersections(BASE, H), E = I.E, S = I.S, d = Number(E.disc);
    const count = I.count, word = count === 2 ? 'two real intersections' : count === 1 ? 'one repeated intersection, at the crest' : 'no real intersections: the line is above the roller';
    put(fig, rollerPlot({ f: BASE.Q.value, span: 12, x: [-1, 13], y: [-0.25, 2.25], xStep: 1, yStep: 0.25, yDigits: 2, target: Number(H), targetLabel: show(H), hits: S.type === 'complex' ? [] : S.approx, vertex: [6, 1.5], vertexLabel: 'crest (6, 1.5)', label: `Height line ${show(H)} ft: ${word}` }).node);
    const work = [
      `a = 1, b = −12, c = 24 × ${show(H)} = ${show(E.c)}`,
      `Δ = b² − 4ac = 144 − 96(${show(H)}) = ${show(E.disc)}`,
      d > 0 ? `x = (12 ± √${show(E.disc)}) / 2` : d === 0 ? 'x = 12 / 2 = 6' : '√ of a negative number: no real x',
      S.type === 'complex' ? 'No real solutions.' : `x = ${rootsText(S)}${S.type === 'two' && !S.rational ? ` ≈ ${round(S.approx[0])} and ${round(S.approx[1])}` : ''} ft`
    ];
    put(out, el('p', { class: 'ms-live-eq' }, `${standardForm(E, '').replace('(x) = ', '')} = 0`),
      tiles([['Target height H', `${show(H)} ft = ${show(H.mul(12))} in`], ['Discriminant Δ', show(E.disc).replace('-', '−'), d > 0 ? 'is-pos' : d === 0 ? 'is-zero' : 'is-neg'], ['Real solutions', String(count)]]),
      el('p', null, `Δ ${d > 0 ? '> 0' : d === 0 ? '= 0' : '< 0'}: ${word}.`),
      el('ol', { class: 'pta-work' }, work.slice(0, st.step).map(w => el('li', { class: 'ms-mono' }, w))),
      el('div', { class: 'ls-actions' }, st.step < work.length ? button('Next formula step', () => { st.step += 1; draw(); }, 'ls-btn--quiet') : null, st.step > 1 ? button('Hide the working', () => { st.step = 1; draw(); }, 'ls-btn--quiet') : null));
    P.setData('disc', st, true);
  }
  sl = slider({ label: 'Target height H (ft)', min: 0, max: 2, step: 0.05, value: st.H, format: v => round(v, 2) + '', onInput: v => { st.H = v; draw(); } });
  draw();
  return el('div', { class: 'ms-lab' }, el('div', { class: 'ms-lab-visual' }, fig, out), el('div', { class: 'ms-lab-panel' }, sl.node,
    el('div', { class: 'pta-presets' }, [[1, '1 ft'], [1.5, '1.5 ft'], [1.75, '1.75 ft']].map(([v, l]) => button(l, () => { st.H = v; sl.set(v); draw(); }, 'ls-btn--quiet'))),
    el('p', { class: 'ls-small' }, 'The equation is x² − 12x + 24H = 0, so Δ = 144 − 96H. Watch the number of dots match the sign of Δ.')));
}
export { describe as describeQuadratic, heightEquation, TARGETS };
