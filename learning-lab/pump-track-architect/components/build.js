// Pump Track Architect: Lesson 5 interactives (the Trail Builder's Blueprint
// area optimizer, the Roost Trajectory Explorer, the final roller designer),
// the design studio (the mission board's hub) and the Roller Design
// Specification (the printable extension). Numbers come from logic/roller.js.

import { el, svg, put, button, id as uid, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs, status } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { earnedBadges } from '../../dream-line-project/components/park.js';
import { Frac, show, quad, solve, roller, intersections, standardForm, vertexForm, factoredForm, rootsText, round, zone, roost, FENCE, BASE, MODEL_NOTE, DIM_NOTE, ROOST_NOTE, FENCE_NOTE, AFFILIATION_NOTE, CAREERS, REFS } from '../logic/roller.js';
import { rollerPlot, sample } from './graph.js';

const nf = v => (Math.abs(v) < 1e-9 ? '0' : String(round(v, 2)).replace('-', '−'));
const tiles = rows => el('div', { class: 'pta-tiles' }, rows.filter(Boolean).map(([k, v, cls]) => el('div', { class: 'pta-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'pta-tile-k' }, k), el('p', { class: 'pta-tile-v' }, v))));

// ------------------------------------------------------------ the Trail Builder's Blueprint (Lesson 5, Challenge A)
export function blueprintSim(ctx) {
  const P = ctx.progress; let w = P.getData('zone', 10);
  const box = el('div', { 'aria-live': 'polite' }), Z = zone();
  function draw() {
    const len = FENCE - 2 * w, A = w * len;
    // the site: boundary along the top, fence on three sides (drawn to one scale both ways, 1 ft = 6 px)
    const s = svg('svg', { class: 'pta-site', viewBox: '0 0 520 240', role: 'img', 'aria-label': `Construction zone ${w} ft wide and ${len} ft long, area ${A} square feet` });
    const k = 6, W = Math.max(1, len * k), Hh = Math.max(1, w * k), x0 = (520 - Math.max(W, 4)) / 2, y0 = 30;
    s.append(svg('path', { class: 'pta-boundary', d: `M10 ${y0} H510` }), svg('text', { x: 14, y: y0 - 8, class: 'pta-site-t' }, 'existing boundary (no fence needed)'));
    if (len > 0 && w > 0) { s.append(svg('rect', { class: 'pta-zone', x: x0, y: y0, width: W, height: Hh }), svg('path', { class: 'pta-fence', d: `M${x0} ${y0} V${y0 + Hh} H${x0 + W} V${y0}` }),
      svg('text', { x: x0 + W / 2, y: y0 + Hh + 18, 'text-anchor': 'middle', class: 'pta-site-t' }, `length 60 − 2x = ${len} ft`), svg('text', { x: x0 - 6, y: y0 + Hh / 2 + 4, 'text-anchor': 'end', class: 'pta-site-t' }, `x = ${w} ft`)); }
    const p = plot({ x: [0, 30], y: [0, 500], xStep: 5, yStep: 100, xDigits: 0, yDigits: 0, xLabel: 'Width x (ft)', yLabel: 'Area A(x) (ft²)', label: `A(x) = −2x² + 60x; width ${w} ft gives ${A} square feet`,
      series: [{ points: sample(x => x * (FENCE - 2 * x), 0, 30), cls: 'pta-roller' }], marks: [{ x: w, y: Math.max(0, A), cls: 'pta-marker', r: 7 }, { x: Z.width, y: Z.area, cls: 'pta-vertex', r: 6, label: 'vertex (15, 450)' }] });
    put(box, el('div', { class: 'ms-figure' }, s), el('div', { class: 'ms-figure' }, p.node),
      tiles([['Width x', `${w} ft`], ['Length', `${len} ft`], ['Fence used', `${w} + ${w} + ${len} = ${2 * w + len} ft`], ['Area', `${A} ft²`, w === Z.width ? 'is-best' : ''], ['A(x)', '−2x² + 60x'], ['Maximum', `${Z.area} ft² at x = ${Z.width}`]]),
      el('p', null, w < Z.width ? 'The area is still climbing: a little wider adds more than it costs in length.' : w > Z.width ? 'Past the vertex: wider now steals too much length, so the area falls.' : 'The vertex: 15 ft by 30 ft gives the most space, 450 ft².'), el('p', { class: 'ls-small' }, FENCE_NOTE));
    P.setData('zone', w, true);
  }
  draw();
  return el('div', null, slider({ label: 'Width x (ft)', min: 1, max: 29, step: 1, value: w, unit: 'ft', onInput: v => { w = v; draw(); } }).node, box);
}

// ------------------------------------------------------------ the Roost Trajectory Explorer (Lesson 5, Challenge B)
export function roostExplorer(ctx) {
  const P = ctx.progress;
  let st = { h0: 1, v: 8, t: 0, ...(P.getData('roost', {}) || {}) }, raf = null;
  const box = el('div', { 'aria-live': 'polite' }); let ts;
  function model() { return roost(st.h0, st.v); }
  function draw() {
    const R = model(), end = R.land || 1, t = Math.min(st.t, end), y = R.Q.value(t);
    const p = plot({ x: [0, Math.max(0.8, Math.ceil(end * 10) / 10)], y: [0, Math.max(3, Math.ceil(R.peak + 0.5))], xStep: 0.1, yStep: 0.5, xDigits: 1, yDigits: 1, xLabel: 'Time t (s)', yLabel: 'Height r(t) (ft)', label: `${standardForm(R.Q, 'r', 't')}: peak ${nf(R.peak)} ft at ${nf(R.peakT)} s, lands at ${round(R.land, 3)} s`,
      series: [{ points: sample(R.Q.value, 0, end), cls: 'pta-roost' }], marks: [{ x: R.peakT, y: R.peak, cls: 'pta-vertex', r: 6, label: `peak (${nf(R.peakT)}, ${nf(R.peak)})` }, { x: t, y: Math.max(0, y), cls: 'pta-dirtdot', r: 7 }, { x: end, y: 0, cls: 'pta-int', r: 6 }] });
    put(box, el('div', { class: 'ms-figure' }, p.node), el('p', { class: 'ms-live-eq' }, standardForm(R.Q, 'r', 't')),
      tiles([['Peak time t = −b/2a', `${nf(R.peakT)} s`], ['Maximum height', `${nf(R.peak)} ft`], ['Lands (positive root)', `${round(R.land, 3)} s`], ['Discarded root', R.discarded === null ? '—' : `${String(round(R.discarded, 3)).replace('-', '−')} s (before the throw)`], ['Dirt at t', `t = ${nf(t)} s: ${nf(Math.max(0, y))} ft`]]),
      el('p', { class: 'ms-mono' }, `t = ${rootsText(R.S)}`), el('p', { class: 'ls-small' }, ROOST_NOTE));
    P.setData('roost', st, true);
  }
  function play() {
    const R = model(), end = R.land || 1;
    if (reducedMotion() || typeof requestAnimationFrame === 'undefined') { st.t = end; ts.set(st.t); draw(); return; }
    const t0 = performance.now(); cancelAnimationFrame(raf);
    const step = now => { st.t = Math.min(end, (now - t0) / 1000); ts.set(Math.round(st.t * 100) / 100); draw(); if (st.t < end) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  ts = slider({ label: 'Time t (s)', min: 0, max: 1.2, step: 0.01, value: st.t, onInput: v => { st.t = v; draw(); } });
  ctx.cleanup && ctx.cleanup(() => cancelAnimationFrame(raf));
  draw();
  return el('div', { class: 'ms-lab' }, el('div', { class: 'ms-lab-visual' }, box), el('div', { class: 'ms-lab-panel' },
    slider({ label: 'Initial height h₀ (ft)', min: 0.5, max: 3, step: 0.5, value: st.h0, unit: 'ft', onInput: v => { st.h0 = v; draw(); } }).node,
    slider({ label: 'Initial upward speed v (ft/s)', min: 4, max: 16, step: 1, value: st.v, unit: 'ft/s', onInput: v => { st.v = v; draw(); } }).node, ts.node,
    el('div', { class: 'ls-actions' }, button('Play the roost', play, 'ls-btn--primary'), button('Reset to r(t) = −16t² + 8t + 1', () => { st = { h0: 1, v: 8, t: 0 }; ctx.rerender(); }, 'ls-btn--quiet'))));
}

// ------------------------------------------------------------ the final roller designer (Lesson 5, Challenge C and the spec)
export const designOf = P => ({ L: 12, H: 1.5, ...(P.getData('design', {}) || {}) });
export function specRows(L, H) {
  const R = roller(L, Frac.of(H)), Q = R.Q, one = intersections(R, 1);
  const counts = [[R.H.div(2), 'half the crest'], [R.H, 'the crest'], [R.H.add(new Frac(1, 4)), 'above the crest']].map(([y, t]) => { const I = intersections(R, y); return `${show(y)} ft (${t}): Δ = ${show(I.E.disc).replace('-', '−')}, ${I.count} intersection${I.count === 1 ? '' : 's'}`; });
  return { R, rows: [['Standard form', standardForm(Q)], ['Vertex form', vertexForm(Q)], ['Factored form', factoredForm(Q)], ['Vertex (crest)', `(${show(Q.h)}, ${show(Q.k)}): ${show(Q.k.mul(12))} in tall`], ['Axis of symmetry', `x = ${show(Q.h)}`], ['Intercepts', `x = 0 and x = ${L} ft; y-intercept 0`],
    ['Where it’s 1 ft high', one.count === 0 ? 'never: the crest is under 1 ft' : one.count === 1 ? `x = ${rootsText(one.S)} (the crest)` : `x = ${rootsText(one.S)}${one.S.rational ? '' : ` ≈ ${round(one.S.approx[0])} and ${round(one.S.approx[1])}`} ft`], ['Discriminant checks', counts.join('; ')], ['Domain', `0 ≤ x ≤ ${L} ft (the feature itself)`]] };
}
export function finalDesigner(ctx) {
  const P = ctx.progress; let D = designOf(P);
  const box = el('div', { 'aria-live': 'polite' });
  function draw() {
    const { R, rows } = specRows(D.L, D.H);
    put(box, el('div', { class: 'ms-figure' }, rollerPlot({ f: R.Q.value, span: D.L, x: [-1, D.L + 1], y: [-0.25, Math.max(2, D.H + 0.5)], xStep: D.L > 14 ? 2 : 1, yStep: 0.25, yDigits: 2, vertex: [D.L / 2, D.H], axis: true, ints: [0, D.L], target: 1, label: `Your roller: ${standardForm(R.Q)}` }).node),
      el('dl', { class: 'pta-spec' }, rows.map(([k, v]) => el('div', null, el('dt', null, k), el('dd', { class: 'ms-mono' }, v)))),
      D.L === 12 && D.H === 1.5 ? status(true, 'This is the final design brief: 12 ft span, 18 in crest.', '') : el('p', { class: 'ls-small' }, 'Set 12 ft and 1.5 ft to match the brief, or design your own; your spec sheet uses whatever you save here.'));
    P.setData('design', D, true);
  }
  draw();
  return el('div', { class: 'ms-lab' }, el('div', { class: 'ms-lab-visual' }, box), el('div', { class: 'ms-lab-panel' },
    slider({ label: 'Roller span (ft)', min: 6, max: 20, step: 2, value: D.L, unit: 'ft', onInput: v => { D.L = v; draw(); } }).node,
    slider({ label: 'Crest height (ft)', min: 0.75, max: 2.5, step: 0.25, value: D.H, unit: 'ft', describe: v => `${v} ft, ${v * 12} inches`, onInput: v => { D.H = v; draw(); } }).node,
    el('p', { class: 'ls-small' }, DIM_NOTE)));
}

// ------------------------------------------------------------ the design studio (board)
function trackArt() {
  // a short pump-track line: roller, dip, roller, berm marker (drawn from the baseline model)
  const s = svg('svg', { class: 'pta-track', viewBox: '0 0 640 150', role: 'img', 'aria-label': 'A side profile of a pump track line: three rollers modelled on the baseline parabola, separated by flat sections' });
  const f = x => (x % 16 < 12 ? BASE.Q.value(x % 16) : 0), X = x => 20 + x * 12.5, Y = y => 120 - y * 50;
  s.append(svg('path', { class: 'pta-track-dirt', d: 'M20 120 ' + Array.from({ length: 193 }, (_, i) => `L${X(i / 4)} ${Y(f(i / 4))}`).join(' ') + ' L620 120 Z' }), svg('path', { class: 'pta-track-line', d: 'M20 120 H620' }));
  s.append(svg('text', { x: X(6), y: Y(1.5) - 10, 'text-anchor': 'middle', class: 'pta-site-t' }, 'your roller: 12 ft × 18 in'));
  return s;
}
export function designStudio(ctx, missions) {
  const P = ctx.progress, got = earnedBadges(P, missions); let k = P.getData('career', 0) || 0;
  const career = el('div', { 'aria-live': 'polite' });
  const drawC = () => { const C = CAREERS[k % CAREERS.length]; put(career, el('p', { class: 'pta-career-k' }, `Career spotlight ${k % CAREERS.length + 1} of ${CAREERS.length}`), el('p', { class: 'pta-career-n' }, C.name), el('p', null, C.does), el('p', { class: 'ls-small' }, 'Real trail-crew roles: ', el('a', { href: REFS[3][1], target: '_blank', rel: 'noopener' }, 'COMBA jobs'), '.')); P.setData('career', k, true); };
  drawC();
  const D = designOf(P), done = missions.filter(m => got.has(m.id)).length;
  return el('section', { class: 'pta-studio', 'aria-label': 'The design studio' },
    el('p', { class: 'pta-brand' }, 'PUMP TRACK ARCHITECT'), el('p', { class: 'pta-sub' }, 'Build the flow. Design the curves. Master the math.'),
    trackArt(),
    el('div', { class: 'pta-studio-grid' },
      el('div', null, el('p', { class: 'ls-kicker' }, 'The design brief'), el('p', null, 'A raised, symmetric roller for a youth event track inspired by the Crankworx Pump Track Challenge: 12 ft long, 18 in tall, starting and ending at ground level.'),
        el('p', { class: 'ms-live-eq' }, standardForm(BASE.Q)), el('p', { class: 'ls-small' }, DIM_NOTE)),
      el('div', null, el('p', { class: 'ls-kicker' }, `Lessons completed · ${done} of ${missions.length}`), el('ul', { class: 'pta-checklist' }, missions.map(m => el('li', { class: got.has(m.id) ? 'is-done' : '' }, (got.has(m.id) ? '✓ ' : '○ ') + `${m.n}. ${m.title} · ${m.focus}`))),
        el('p', { class: 'ls-small' }, `Your saved design: ${D.L} ft × ${D.H * 12} in.`))),
    el('div', { class: 'pta-career' }, career, button('Next career', () => { k += 1; drawC(); }, 'ls-btn--quiet')),
    el('p', { class: 'ls-small' }, MODEL_NOTE), el('p', { class: 'ls-small' }, AFFILIATION_NOTE));
}

// ------------------------------------------------------------ the Roller Design Specification (extension)
export function designSpec(ctx, missions, cert) {
  const P = ctx.progress, got = earnedBadges(P, missions), D = designOf(P), { R, rows } = specRows(D.L, D.H), nid = uid('dn');
  const name = el('input', { class: 'ls-input', id: nid, maxlength: 50, value: P.getData('designer-name', '') || '', placeholder: 'Your name' }), who = el('span', null, P.getData('designer-name', '') || 'Junior designer');
  name.addEventListener('input', () => { who.textContent = name.value.trim() || 'Junior designer'; });
  name.addEventListener('change', () => P.setData('designer-name', name.value.trim(), true));
  const z = zone(), r = roost(), when = cert && cert.at ? new Date(cert.at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : null;
  return el('div', { class: 'pta-specsheet' },
    el('div', { class: 'pta-spec-head' }, el('p', { class: 'pta-brand' }, 'ROLLER DESIGN SPECIFICATION'), el('p', { class: 'ls-small' }, 'Designer: ', who, ` · ${D.L} ft span, ${D.H * 12} in crest`)),
    el('div', { class: 'ls-field pta-noprint' }, el('label', { for: nid }, 'Designer name (saved on this device only)'), name),
    el('div', { class: 'ms-figure' }, rollerPlot({ f: R.Q.value, span: D.L, x: [-1, D.L + 1], y: [-0.25, Math.max(2, D.H + 0.5)], xStep: D.L > 14 ? 2 : 1, yStep: 0.25, yDigits: 2, vertex: [D.L / 2, D.H], axis: true, ints: [0, D.L], label: `Specified roller ${standardForm(R.Q)}` }).node),
    el('dl', { class: 'pta-spec' }, rows.map(([k, v]) => el('div', null, el('dt', null, k), el('dd', { class: 'ms-mono' }, v)))),
    el('section', { class: 'pta-spec-sec' + (got.has('build') ? '' : ' is-locked') }, el('p', { class: 'ls-kicker' }, 'Site plan and roost check'), got.has('build')
      ? el('p', null, `Construction zone: ${z.width} ft × ${z.length} ft = ${z.area} ft² from 60 ft of fence. Dirt roost r(t) = −16t² + 8t + 1: peak ${r.peak} ft at ${r.peakT} s, lands ≈ ${round(r.land, 3)} s.`) : el('p', { class: 'ls-small' }, 'Complete Lesson 5 to add the site plan.')),
    el('div', { class: 'pta-cert' + (cert ? ' is-on' : '') }, el('p', { class: 'pta-cert-h' }, cert ? 'CERTIFIED PUMP TRACK ARCHITECT' : 'Final Design Challenge not yet passed'),
      when ? el('p', null, el('b', null, 'Completed: '), when) : null, cert ? el('p', null, el('b', null, 'Score: '), `${cert.right} of ${cert.total}`) : null,
      el('ul', { class: 'pta-checklist' }, missions.map(m => el('li', { class: got.has(m.id) ? 'is-done' : '' }, (got.has(m.id) ? '★ ' : '☆ ') + m.badge)))),
    el('div', { class: 'ls-actions pta-noprint' }, button('Print or save as PDF', () => window.print(), 'ls-btn--primary')),
    el('p', { class: 'ls-small' }, MODEL_NOTE));
}
export { segs };
