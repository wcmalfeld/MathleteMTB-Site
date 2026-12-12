// Two Bodies: the drawings and the interactives (spec B3, B5). Every drawing
// comes from the model (logic/model.js), and no graded answer reads a drawn
// position. No bench prints a number a question asks for (spec B3, after the
// Soft Landings review's I1): bars and arrows carry no values, the drop bench
// shows no Δp, force or v⊥ readouts, and the strobe shows no heights or
// times. Bars are drawn here rather than with the kit's energybars chart,
// because that chart prints every bar's value. The art is the lab's own
// side-on line drawing (a platform drop, a 25° transition, a 33 cm box, a
// stick-figure rider and a simple bike; no photos and no brands). A "+"
// arrow on every drawing shows the positive direction; negative values are
// written with "−" and words, never shown by colour alone; the along and
// into-the-ground arrows differ by line style and label. Controls work by
// keyboard (buttons, native sliders with typed boxes, radio groups).
// Controls are built once and only the display redraws, so focus stays put.
// Nothing animates. Settings are kept in the lab's progress (getData /
// setData) so the report can show which tools were used. Each tool states its
// model beside it.

import { el, svg, put, button } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { say } from '../logic/questions.js';
import { G, MASS, M, VX, BOX, H, STUDY, SLOPE, TRI, CART, AIR_PULL, TWO_D, HOP, YCM, TUCKED, DROPS, SHOWN, FRAMES, MODEL_LINE, MODEL_NOTE, STUDY_NOTE,
  fallSpeed, momentum, ke, com, recoil, riderAfter, together, intoSlope, tuckShare, comRise, N, N1, N2, R, an, An } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'twb-notes' }, ts.map(t => el('p', { class: 'ls-small twb-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small twb-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table twb-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
const details = (summary, ...kids) => el('details', { class: 'ms-explain twb-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'twb-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'twb-live ls-sr', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet twb-preset');
const times = x => N(R(x, 2));
// A slider with a typed box beside it. The box takes exact values; the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input twb-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? ' ' + o.unit : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s ]/g, '')); if (isFinite(raw)) { const v = +Math.min(o.max, Math.max(o.min, raw)).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'twb-sliderbox' }, s.node, box), set: exact };
}
const markSeg = (seg, items, value) => seg.querySelectorAll('[role=radio]').forEach((b, i) => { const on = items[i].value === value; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 2) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'twb-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
export const plusArrow = (x, y, text = '+ forward', dir = 'x') => svg('g', { class: 'twb-plus' }, dir === 'x' ? arrow(x, y, x + 40, y, 'twb-arrow--plus', 8) : arrow(x, y, x, y - 40, 'twb-arrow--plus', 8), svg('text', { x: dir === 'x' ? x : x + 8, y: dir === 'x' ? y - 8 : y - 26, class: 'twb-svg-small' }, text));
export const txt = (x, y, t, cls = 'twb-svg-small', extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, t);
// A simple bike: two wheels whose bottoms sit on y (screen units), centred on x.
export function bikeFig(x, y, o = {}) {
  const r = o.r || 11, w = o.w || 34;
  return svg('g', { class: 'twb-bike' + (o.cls ? ' ' + o.cls : '') }, svg('circle', { cx: x - w / 2, cy: y - r, r }), svg('circle', { cx: x + w / 2, cy: y - r, r }),
    svg('polyline', { points: `${x - w / 2},${y - r} ${x - 4},${y - r - 12} ${x + w / 2},${y - r} ${x + w / 2 - 5},${y - r - 16} ${x - 4},${y - r - 12}`, class: 'twb-frame' }));
}

// ================================================================ Lesson 1: the momentum bench
// Rolling in: one arrow per body and one for the pair, lengths in proportion to momentum. After a pull on the
// carts (from rest): the momentum bars, equal and opposite; the kinetic-energy bars, not equal. No numbers.
function rollingIn(st) {
  const Wd = 640, Ht = 190, x0 = 120, maxP = 90 * 7 + 16 * 7, k = 440 / maxP, pR = momentum(st.rider, st.v), pB = momentum(st.bike, st.v), pM = pR + pB;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--bars', role: 'img', 'aria-label': say(`Rolling in at ${N(st.v)} m/s: three momentum arrows pointing forward. The rider’s is ${times(pR / pB)} times as long as the bike’s, and the pair’s is the two added together.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }),
    txt(12, 40, 'rider', 'twb-svg-label'), arrow(x0, 36, x0 + pR * k, 36, 'twb-arrow--rider'),
    txt(12, 82, 'bike', 'twb-svg-label'), arrow(x0, 78, x0 + pB * k, 78, 'twb-arrow--bike'),
    txt(12, 124, 'pair', 'twb-svg-label'), arrow(x0, 120, x0 + pM * k, 120, 'twb-arrow--pair', 11),
    svg('line', { x1: x0, y1: 20, x2: x0, y2: 140, class: 'twb-axis' }), txt(x0 + 4, 160, 'momentum arrows, drawn to scale: pair = rider + bike'), plusArrow(Wd - 110, 176));
}
function afterPull(st) {
  const Wd = 640, Ht = 250, cx = 320, kP = 260 / 40, pull = st.J, keB = ke(st.bike, pull / st.bike), keR = ke(st.rider, pull / st.rider), kE = 260 / ke(10, 40 / 10);
  const bar = (y, from, len, cls) => svg('rect', { x: Math.min(from, from + len), y, width: Math.max(1, Math.abs(len)), height: 22, class: 'twb-bar ' + cls });
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--bars', role: 'img', 'aria-label': say(pull > 0 ? `After ${an(N(pull))} ${N(pull)} N·s pull on the carts, from rest. Momentum: the bike’s bar points forward (+) and the rider’s points backward (−), the same length, so the total is zero. Kinetic energy: both bars point up from zero, and the bike’s is ${times(keB / keR)} times the rider’s.` : 'No pull yet: nothing moves, so there are no bars.') },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }),
    txt(12, 22, 'Momentum after the pull (total: zero)', 'twb-svg-label'),
    svg('line', { x1: cx, y1: 30, x2: cx, y2: 108, class: 'twb-axis' }), txt(cx, 120, '0', 'twb-svg-small twb-mid'),
    bar(38, cx, pull * kP, 'twb-bar--bike'), txt(cx + pull * kP + 6, 54, 'bike (+)'),
    bar(72, cx, -pull * kP, 'twb-bar--rider'), txt(cx - pull * kP - 6, 88, 'rider (−)', 'twb-svg-small twb-end'),
    txt(12, 148, 'Kinetic energy after the pull (both positive)', 'twb-svg-label'),
    svg('line', { x1: 80, y1: 156, x2: 80, y2: 234, class: 'twb-axis' }),
    bar(164, 80, keB * kE, 'twb-bar--bike'), txt(84 + keB * kE, 180, 'bike'),
    bar(198, 80, keR * kE, 'twb-bar--rider'), txt(84 + keR * kE, 214, 'rider'),
    plusArrow(Wd - 110, 140));
}
export function momentumBench(ctx) {
  const st = recall(ctx, 'momentum', { rider: MASS.rider, bike: MASS.bike, v: VX, J: 30 });
  const out = el('div', { class: 'twb-view' }), msg = live();
  function draw() {
    put(out, rollingIn(st), afterPull(st), el('p', { class: 'ls-small' }, voice(st.J > 0 ? `The momentum bars are the same length, pointing opposite ways. The kinetic-energy bars aren’t: the bike’s is ${times(st.rider / st.bike)} times the rider’s, the rider’s mass ÷ the bike’s.` : 'Give the pull some impulse to see the bars.')));
    msg.textContent = say(st.J > 0 ? `Equal and opposite momentum; the bike has ${times(st.rider / st.bike)} times the rider’s kinetic energy.` : 'No pull.');
    remember(ctx, 'momentum', st);
  }
  const Rs = sliderBox({ label: 'Rider mass', min: 50, max: 90, step: 1, value: st.rider, unit: 'kg', onInput: v => { st.rider = v; draw(); } });
  const Bs = sliderBox({ label: 'Bike mass', min: 10, max: 16, step: 0.5, value: st.bike, unit: 'kg', onInput: v => { st.bike = v; draw(); } });
  const Vs = sliderBox({ label: 'Speed rolling in', min: 3, max: 7, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  const Js = sliderBox({ label: 'Pull between them on the carts (impulse)', min: 0, max: 40, step: 1, value: st.J, unit: 'N·s', onInput: v => { st.J = v; draw(); } });
  const set = o => { Object.assign(st, o); Rs.set(st.rider); Bs.set(st.bike); Vs.set(st.v); Js.set(st.J); draw(); };
  const node = tool('Momentum bench',
    el('div', { class: 'twb-ctl-row' }, preset(`The test pair (${MASS.rider} kg + ${MASS.bike} kg) at ${N1(VX)} m/s`, () => set({ rider: MASS.rider, bike: MASS.bike, v: VX })), preset('A 30 N·s pull', () => set({ J: 30 }))),
    el('div', { class: 'twb-ctl-grid' }, Rs.node, Bs.node, Vs.node, Js.node), out, msg,
    el('p', { class: 'ls-small' }, voice('The carts are the lab’s bench test (fictional): rider and bike sit on two low-friction carts, so a pull between them has no gravity in the way. Cart masses and friction are left out.')),
    modelLine(), notes(STUDY_NOTE));
  draw();
  return node;
}

// ================================================================ Lesson 2: the drop bench
const DROP_ITEMS = STUDY.h.map((h, i) => ({ label: `${Math.round(h * 100)} cm`, value: i }));
function dropView(st) {
  const h = STUDY.h[st.i], v = fallSpeed(h, G), tT = v / G, xT = VX * tT, slope = st.slope ? SLOPE : 0, Wd = 640, Ht = 340, sx = 150, X = x => 150 + x * sx, Y = y => 220 - y * sx, run = 1.3, tan = Math.tan(SLOPE * Math.PI / 180);
  const pts = []; for (let t = 0; t <= tT + 1e-9; t += tT / 30) pts.push(`${X(VX * t)},${Y(h - 0.5 * G * t * t)}`);
  const ground = st.slope ? `${X(-0.9)},${Y(0)} ${X(xT)},${Y(0)} ${X(xT + run)},${Y(-run * tan)}` : `${X(-0.9)},${Y(0)} ${X(xT + run)},${Y(0)}`;
  const k = 22, a = slope * Math.PI / 180, along = { x: Math.cos(a), y: Math.sin(a) }, nIn = { x: -Math.sin(a), y: Math.cos(a) };   // screen units, y down: along the ground and into it
  const S = intoSlope(VX, v, slope), px = X(xT), py = Y(0);
  const aLen = S.along * k, pLen = S.perp * k;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--drop', role: 'img', 'aria-label': say(`${An(Math.round(h * 100))} ${Math.round(h * 100)} cm drop off a platform, side on: the pair falls along a curve and touches down ${st.slope ? `where the ground turns down at ${an(SLOPE)} ${SLOPE}° slope` : 'on flat ground'}. At touchdown the velocity is split into a part along the ground (dashed, kept) and a part into the ground (solid, stopped). ${st.slope ? 'On the slope the part into the ground is much shorter than the part along it.' : 'On flat ground the part into the ground is the whole downward velocity.'}`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }),
    svg('polygon', { points: `${X(-0.9)},${Ht} ${ground} ${X(xT + run)},${Ht}`, class: 'twb-dirt' }), svg('polyline', { points: ground, class: 'twb-ground' }),
    svg('rect', { x: X(-0.85), y: Y(h), width: X(0) - X(-0.85), height: Y(0) - Y(h), class: 'twb-platform' }), txt(X(-0.8), Y(h) + 16, 'platform'), txt(X(-0.8), Y(h) + 30, `${Math.round(h * 100)} cm (F9)`),
    svg('polyline', { points: pts.join(' '), class: 'twb-path' }), bikeFig(X(0) - 6, Y(h), { r: 8, w: 26 }),
    arrow(px, py, px + VX * k, py + v * k, 'twb-arrow--vel'), txt(px + VX * k - 4, py + v * k + 18, 'touchdown velocity', 'twb-svg-small twb-end'),
    arrow(px, py, px + along.x * aLen, py + along.y * aLen, 'twb-arrow--along'), txt(px + along.x * aLen + 4, py + along.y * aLen - 8, 'along the ground: kept (dashed)'),
    arrow(px, py, px + nIn.x * pLen, py + nIn.y * pLen, 'twb-arrow--into'), txt(px + nIn.x * pLen - 6, py + nIn.y * pLen + 16, 'into the ground: stopped (solid)', 'twb-svg-small twb-end'),
    st.slope ? txt(X(xT + run) - 4, Y(-run * tan) + 22, `${SLOPE}° downslope (model)`, 'twb-svg-small twb-end') : null,
    plusArrow(Wd - 110, 28));
}
function forceTrace(st) {
  const h = STUDY.h[st.i], v = fallSpeed(h, G), S = intoSlope(VX, v, st.slope ? SLOPE : 0), dp = DROPS.m * S.perp, area = dp + STUDY.W * st.t, peak = 2 * area / st.t, measured = SHOWN.peaks[st.i];
  const P = plot({ x: [0, 0.21], y: [0, 16000], xStep: 0.05, xDigits: 2, yStep: 2000, xLabel: 'time after touchdown (s)', yLabel: 'ground’s push (N)',
    label: say(`A simulated force–time graph for the ground’s push: a triangle that rises and falls over ${N2(st.t)} s, with the same area whatever the time. A dashed line marks the study’s measured peak at ${Math.round(h * 100)} cm (F11${st.slope ? ', measured landing flat, not on a slope' : ''}); the simulated peak is ${peak > measured ? 'above' : 'below'} it. A dotted line marks the weight.`),
    series: [{ points: [[0, 0], [st.t / 2, peak], [st.t, 0], [0.21, 0]], cls: 'twb-trace' }],
    hlines: [{ y: measured, cls: 'twb-measured', label: `measured peak at ${Math.round(h * 100)} cm${st.slope ? ', flat plates' : ''} (F11)` }, { y: STUDY.W, cls: 'twb-weight', label: 'weight' }] });
  return el('figure', { class: 'twb-fig' }, P.node,
    details('Show the graph as a table', table(['time (s)', 'simulated push'], [[0, 'zero'], [N(R(st.t / 2, 3)), `its peak, ${peak > measured ? 'above' : 'below'} the measured line`], [N2(st.t), 'zero']], `The simulated triangle’s corners (no values: the questions ask for them). The study’s measured peak at ${Math.round(h * 100)} cm: ${N(measured)} N (F11); it published peaks, not curves.`)));
}
export function dropBench(ctx) {
  const st = recall(ctx, 'drop', { i: 1, t: 0.10, slope: false });
  const out = el('div', { class: 'twb-view' }), msg = live();
  function draw() {
    put(out, dropView(st), forceTrace(st));
    msg.textContent = say(`${Math.round(STUDY.h[st.i] * 100)} cm, stopped in ${N2(st.t)} s, ${st.slope ? `${SLOPE}° downslope` : 'flat ground'}.`);
    remember(ctx, 'drop', st);
  }
  const Ts = sliderBox({ label: 'Stop time (a model value)', min: 0.05, max: 0.2, step: 0.01, value: st.t, unit: 's', onInput: v => { st.t = v; draw(); } });
  const dSeg = segs('Drop height (F9)', DROP_ITEMS, st.i, v => { st.i = v; draw(); });
  const SURF = [{ label: 'Flat', value: false }, { label: `${SLOPE}° downslope`, value: true }];
  const sSeg = segs('Landing', SURF, st.slope, v => { st.slope = v; draw(); });
  const set = i => { st.i = i; markSeg(dSeg, DROP_ITEMS, i); draw(); };
  const node = tool('Drop bench',
    el('div', { class: 'twb-ctl-row' }, ...DROP_ITEMS.map(d => preset(`The ${d.label} drop`, () => set(d.value)))),
    el('div', { class: 'twb-ctl-grid' }, el('div', { class: 'twb-field' }, dSeg, sSeg), Ts.node), out, msg,
    el('p', { class: 'ls-small' }, voice('The triangle’s area is always the momentum the ground has to stop plus the weight’s impulse over the stop, so a longer stop means a lower peak. Drawn at once, no animation. The bench shows no Δp, force or v⊥ readouts: the questions ask for them.')),
    modelLine(), notes(MODEL_NOTE, STUDY_NOTE));
  draw();
  return node;
}
// The graph im-area, im-area-net and im-area-avg refer to: a triangle rising to the 48 cm peak and back over 0.11 s.
export function triangleFigure() {
  const peak = SHOWN.peak48;
  const P = plot({ x: [0, 0.14], y: [0, 8000], xStep: 0.02, xDigits: 2, yStep: 1000, xLabel: 'time after touchdown (s)', yLabel: 'ground’s push (N)',
    label: say(`A simulated force–time trace of the ground’s push: a triangle rising from 0 to ${N(peak)} N at ${N(R(TRI / 2, 3))} s and back to 0 at ${N2(TRI)} s. A dotted line marks the ${N(STUDY.W)} N weight.`),
    series: [{ points: [[0, 0], [TRI / 2, peak], [TRI, 0], [0.14, 0]], cls: 'twb-trace' }], hlines: [{ y: STUDY.W, cls: 'twb-weight', label: `weight, ${N(STUDY.W)} N` }] });
  return el('figure', { class: 'twb-fig' }, P.node, details('Show the graph as a table', table(['time (s)', 'push (N)'], [[0, 0], [N(R(TRI / 2, 3)), N(peak)], [N2(TRI), 0]], 'The triangle’s corners (simulated from the model).')));
}
// The drawing im-perp refers to: the touchdown velocity against the 25° downslope, with only the given values labelled.
export function slopeFigure() {
  const Wd = 520, Ht = 240, px = 200, py = 90, k = 26, a = SLOPE * Math.PI / 180, vd = SHOWN.v48, S = intoSlope(VX, vd, SLOPE), L = 200;
  return el('figure', { class: 'twb-fig' }, svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--vec', role: 'img', 'aria-label': say(`The touchdown on the ${SLOPE}° downslope: the velocity is ${N1(VX)} m/s forward and ${N(vd)} m/s down. Its part along the slope is dashed; its part into the ground is solid and much shorter.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }),
    svg('line', { x1: px - 160, y1: py, x2: px, y2: py, class: 'twb-ground' }), svg('line', { x1: px, y1: py, x2: px + L * Math.cos(a), y2: py + L * Math.sin(a), class: 'twb-ground' }),
    txt(px + L * Math.cos(a) - 10, py + L * Math.sin(a) - 12, `${SLOPE}° downslope (model)`, 'twb-svg-small twb-end'),
    arrow(px, py, px + VX * k, py, 'twb-arrow--comp'), txt(px + VX * k + 6, py - 6, `${N1(VX)} m/s forward`),
    arrow(px, py, px, py + vd * k, 'twb-arrow--comp'), txt(px - 6, py + vd * k, `${N(vd)} m/s down`, 'twb-svg-small twb-end'),
    arrow(px, py, px + VX * k, py + vd * k, 'twb-arrow--vel'), txt(px + VX * k + 6, py + vd * k + 4, 'velocity'),
    arrow(px, py, px + S.along * k * Math.cos(a), py + S.along * k * Math.sin(a), 'twb-arrow--along'), txt(px + S.along * k * Math.cos(a) - 4, py + S.along * k * Math.sin(a) + 18, 'along (dashed)', 'twb-svg-small twb-end'),
    arrow(px, py, px - S.perp * k * Math.sin(a), py + S.perp * k * Math.cos(a), 'twb-arrow--into'), txt(px - 10, py + 30, 'into the ground (solid)', 'twb-svg-small twb-end'),
    plusArrow(24, 30)), el('figcaption', { class: 'ls-small' }, voice(`The touchdown velocity against the ${SLOPE}° transition (a model value, not a measurement). Only the given values are labelled.`)));
}

// ================================================================ Lesson 3: the pull table
const MODES = [{ label: 'Carts (from rest)', value: 'carts' }, { label: 'In the air', value: 'air' }, { label: '2-D', value: '2d' }];
// One stage of the strip: the two bodies' momentum arrows from a shared origin, the total, and the center of mass's velocity.
function stageSvg(title, bodies, k, o = {}) {
  const Wd = 200, Ht = 200, ox = 70, oy = o.oy || 120;
  const tot = bodies.reduce((s, b) => ({ x: s.x + b.m * b.v.x, y: s.y + b.m * b.v.y }), { x: 0, y: 0 }), mt = bodies.reduce((s, b) => s + b.m, 0);
  if (o.carts) {
    // The carts, side on: the bike on the left and the rider on the right, each on its own row, so a pull shows them
    // rolling towards each other (+ is the bike's way). The center-of-mass dot sits at the mass-weighted position.
    const pos = [Wd - 40, 40], row = [oy + 18, oy - 18], xc = bodies.reduce((s, b, i) => s + b.m * pos[i], 0) / mt;
    return svg('g', { transform: `translate(${o.dx || 0},0)` }, svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-stage' }), txt(8, 18, title, 'twb-svg-label'),
      ...bodies.map((b, i) => [svg('rect', { x: pos[i] - 9, y: row[i] - 6, width: 18, height: 12, class: 'twb-cart twb-cart--' + b.cls }),
        Math.abs(b.v.x) > 1e-9 ? arrow(pos[i] + Math.sign(b.v.x) * 9, row[i], pos[i] + Math.sign(b.v.x) * 9 + b.m * b.v.x * k, row[i], 'twb-arrow--' + b.cls) : null,
        txt(pos[i], i ? row[i] - 12 : row[i] + 24, b.name, 'twb-svg-small twb-mid')]).flat(),
      svg('circle', { cx: xc, cy: oy, r: 5, class: 'twb-com' }), txt(8, Ht - 10, o.foot || '', 'twb-svg-small'));
  }
  return svg('g', { transform: `translate(${o.dx || 0},0)` }, svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-stage' }), txt(8, 18, title, 'twb-svg-label'),
    ...bodies.map(b => arrow(ox, oy, ox + b.m * b.v.x * k, oy - b.m * b.v.y * k, 'twb-arrow--' + b.cls)),
    ...bodies.map(b => txt(ox + b.m * b.v.x * k + (b.v.x < 0 ? -4 : 4), oy - b.m * b.v.y * k - 6, b.name, 'twb-svg-small' + (b.v.x < 0 ? ' twb-end' : ''))),
    svg('circle', { cx: ox, cy: oy, r: 5, class: 'twb-com' }), Math.hypot(tot.x, tot.y) * k > 2 ? arrow(ox, oy, ox + tot.x / mt * k * 20, oy - tot.y / mt * k * 20, 'twb-arrow--com', 7) : null,
    txt(8, Ht - 10, o.foot || '', 'twb-svg-small'));
}
function totalsSvg(stages) {
  const Wd = 640, Ht = 150, x0 = 140, maxP = Math.max(1, ...stages.map(s => Math.hypot(s.p.x, s.p.y))), maxE = Math.max(1, ...stages.map(s => s.ke)), kp = 300 / maxP, kE = 300 / maxE;
  const rows = stages.map((s, i) => [svg('rect', { x: x0, y: 30 + i * 14, width: Math.max(1, Math.hypot(s.p.x, s.p.y) * kp), height: 10, class: 'twb-bar twb-bar--total' }),
    svg('rect', { x: x0, y: 30 + stages.length * 14 + 22 + i * 14, width: Math.max(1, s.ke * kE), height: 10, class: 'twb-bar twb-bar--ke' }),
    txt(x0 - 6, 39 + i * 14, s.title, 'twb-svg-small twb-end'), txt(x0 - 6, 30 + stages.length * 14 + 31 + i * 14, s.title, 'twb-svg-small twb-end')]).flat();
  return svg('svg', { viewBox: `0 0 ${Wd} ${30 + stages.length * 28 + 40}`, class: 'twb-draw twb-draw--bars', role: 'img', 'aria-label': say(`Totals, no numbers. Total momentum: ${stages.every(s => Math.abs(Math.hypot(s.p.x, s.p.y) - Math.hypot(stages[0].p.x, stages[0].p.y)) < 1e-9) ? 'the same at every stage' : 'it changes'}${Math.hypot(stages[0].p.x, stages[0].p.y) < 1e-9 ? ' (zero)' : ''}. Kinetic energy: ${stages.map(s => s.title + ' ' + (s.ke < 1e-9 ? 'none' : s.ke > stages[0].ke + 1e-9 ? 'more than at the start' : s.ke < stages[0].ke - 1e-9 ? 'less than at the start' : 'the same as at the start')).join('; ')}.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: 30 + stages.length * 28 + 40, class: 'twb-bg' }), txt(12, 20, 'Total momentum (stays level)', 'twb-svg-label'), txt(12, 30 + stages.length * 14 + 14, 'Total kinetic energy', 'twb-svg-label'),
    svg('line', { x1: x0, y1: 26, x2: x0, y2: 30 + stages.length * 28 + 30, class: 'twb-axis' }), ...rows);
}
export function pullTable(ctx) {
  const st = recall(ctx, 'pull', { mode: 'carts', rider: MASS.rider, bike: MASS.bike, u: CART.u, vB: AIR_PULL.vB, bx: TWO_D.bike.x, by: TWO_D.bike.y });
  const out = el('div', { class: 'twb-view' }), msg = live();
  function model() {
    const mR = st.rider, mB = st.bike, Mt = mR + mB;
    if (st.mode === 'carts') {
      const vR = recoil(mR, mB, st.u);
      return { k: 0.9, oy: 110, carts: true, stages: [{ title: 'Before', bodies: [{ name: 'rider', m: mR, v: { x: 0, y: 0 }, cls: 'rider' }, { name: 'bike', m: mB, v: { x: 0, y: 0 }, cls: 'bike' }], foot: 'both at rest' },
        { title: 'After the pull', bodies: [{ name: 'rider', m: mR, v: { x: vR, y: 0 }, cls: 'rider' }, { name: 'bike', m: mB, v: { x: st.u, y: 0 }, cls: 'bike' }], foot: 'pulled towards each other' }],
        said: 'On the carts, total momentum stays zero: the bike rolls towards the rider and the rider rolls back towards the bike, with equal and opposite momentum. Kinetic energy goes up after the pull: the rider’s muscles supplied it (an explosion-type interaction: from rest, the two are set moving in opposite directions).' };
    }
    if (st.mode === 'air') {
      const v0 = SHOWN.vUp, vR = riderAfter(mR, mB, v0, st.vB), vC = together(Mt * v0, Mt);
      return { k: 0.45, oy: 175, stages: [{ title: 'Takeoff', bodies: [{ name: 'rider', m: mR, v: { x: 0, y: v0 }, cls: 'rider' }, { name: 'bike', m: mB, v: { x: 0, y: v0 }, cls: 'bike' }], foot: 'both rising' },
        { title: 'After the pull', bodies: [{ name: 'rider', m: mR, v: { x: 0, y: vR }, cls: 'rider' }, { name: 'bike', m: mB, v: { x: 0, y: st.vB }, cls: 'bike' }], foot: 'bike faster, body slower' },
        { title: 'After the catch', bodies: [{ name: 'rider', m: mR, v: { x: 0, y: vC }, cls: 'rider' }, { name: 'bike', m: mB, v: { x: 0, y: vC }, cls: 'bike' }], foot: 'together again' }],
        said: 'In the air, the total upward momentum is the same at all three stages. The pull gives the bike more and the body less; the catch shares it out again. Kinetic energy rises after the pull (from the muscles) and falls after the catch (into the legs).' };
    }
    const v0 = TWO_D.v0, r = { x: riderAfter(mR, mB, v0.x, st.bx), y: riderAfter(mR, mB, v0.y, st.by) };
    return { k: 0.3, oy: 120, stages: [{ title: 'Before', bodies: [{ name: 'rider', m: mR, v: v0, cls: 'rider' }, { name: 'bike', m: mB, v: v0, cls: 'bike' }], foot: 'moving together' },
      { title: 'After the push', bodies: [{ name: 'rider', m: mR, v: r, cls: 'rider' }, { name: 'bike', m: mB, v: { x: st.bx, y: st.by }, cls: 'bike' }], foot: 'pushed apart' }],
      said: 'In two dimensions, the forward and the up momentum are each conserved: the total arrow is the same before and after. A bike pushed down sends the rider up.' };
  }
  let ctl = el('div', { class: 'twb-ctl-grid' });
  function draw() {
    const Mo = model(), stages = Mo.stages.map(s => ({ title: s.title, p: s.bodies.reduce((a, b) => ({ x: a.x + b.m * b.v.x, y: a.y + b.m * b.v.y }), { x: 0, y: 0 }), ke: s.bodies.reduce((a, b) => a + ke(b.m, Math.hypot(b.v.x, b.v.y)), 0) }));
    const Wd = 210 * Mo.stages.length + 10;
    put(out, svg('svg', { viewBox: `0 0 ${Wd} 200`, class: 'twb-draw twb-draw--strip twb-draw--n' + Mo.stages.length, role: 'img', 'aria-label': say(Mo.carts ? `Before-and-after strip, 2 stages, side on: the bike’s cart on the left and the rider’s on the right, with the center-of-mass dot between them, nearer the heavier rider. After the pull the bike’s momentum arrow points right, towards the rider, and the rider’s points left, towards the bike: the same length, opposite ways. ${Mo.said}` : `Before-and-after strip, ${Mo.stages.length} stages, momentum arrows drawn to scale from each stage’s center-of-mass dot; the small arrow from the dot is the center of mass’s velocity, the same at every stage. ${Mo.said}`) },
      svg('rect', { x: 0, y: 0, width: Wd, height: 200, class: 'twb-bg' }), ...Mo.stages.map((s, i) => stageSvg(s.title, s.bodies, Mo.k, { dx: 5 + i * 210, oy: Mo.oy, carts: Mo.carts, foot: s.foot })),
      st.mode === 'air' ? plusArrow(Wd - 50, 70, '+ up', 'y') : plusArrow(Wd - 60, 190, st.mode === 'carts' ? '+ bike’s way' : '+ forward'), st.mode === '2d' ? plusArrow(Wd - 30, 70, '+ up', 'y') : null),
      totalsSvg(stages), el('p', { class: 'ls-small' }, voice(Mo.said)));
    msg.textContent = say(Mo.said);
    remember(ctx, 'pull', st);
  }
  const Rs = sliderBox({ label: 'Rider mass', min: 50, max: 90, step: 1, value: st.rider, unit: 'kg', onInput: v => { st.rider = v; draw(); } });
  const Bs = sliderBox({ label: 'Bike mass', min: 10, max: 16, step: 0.5, value: st.bike, unit: 'kg', onInput: v => { st.bike = v; draw(); } });
  const Us = sliderBox({ label: 'The bike’s velocity after the pull (carts)', min: 0.5, max: 4, step: 0.1, value: st.u, unit: 'm/s', onInput: v => { st.u = v; draw(); } });
  const VBs = sliderBox({ label: 'The bike’s upward velocity after the pull (in the air)', min: SHOWN.vUp, max: 7, step: 0.05, value: st.vB, unit: 'm/s', onInput: v => { st.vB = v; draw(); } });
  const BXs = sliderBox({ label: 'The bike’s forward velocity after the push (2-D)', min: 3, max: 8, step: 0.1, value: st.bx, unit: 'm/s', onInput: v => { st.bx = v; draw(); } });
  const BYs = sliderBox({ label: 'The bike’s upward velocity after the push (2-D; down is −)', min: -3, max: 3, step: 0.1, value: st.by, unit: 'm/s', onInput: v => { st.by = v; draw(); } });
  const showCtl = () => put(ctl, Rs.node, Bs.node, ...(st.mode === 'carts' ? [Us.node] : st.mode === 'air' ? [VBs.node] : [BXs.node, BYs.node]));
  const mSeg = segs('Mode', MODES, st.mode, v => { st.mode = v; showCtl(); draw(); });
  const set = o => { Object.assign(st, { rider: MASS.rider, bike: MASS.bike }, o); Rs.set(st.rider); Bs.set(st.bike); Us.set(st.u); VBs.set(st.vB); BXs.set(st.bx); BYs.set(st.by); markSeg(mSeg, MODES, st.mode); showCtl(); draw(); };
  showCtl();
  const node = tool('Pull table',
    el('div', { class: 'twb-ctl-row' }, preset(`The cart pull (${N1(CART.u)} m/s)`, () => set({ mode: 'carts', u: CART.u })), preset(`The in-air pull and catch (bike to ${N1(AIR_PULL.vB)} m/s)`, () => set({ mode: 'air', vB: AIR_PULL.vB })),
      preset(`The 2-D push (bike to ${N1(TWO_D.bike.x)} forward, ${N1(-TWO_D.bike.y)} down)`, () => set({ mode: '2d', bx: TWO_D.bike.x, by: TWO_D.bike.y }))),
    el('div', { class: 'twb-field' }, mSeg), ctl, out, msg,
    el('p', { class: 'ls-small' }, voice(`In the air both start rising at ${N(SHOWN.vUp)} m/s, the hop’s own launch speed; gravity is left out over the short push (A7). The totals are bars without numbers. Arrows are drawn to scale within each mode.`)),
    modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}
// The drawing co-2d-x refers to: the velocities before, and the bike's after (the rider's after is the question).
export function twoDFigure() {
  const Wd = 520, Ht = 230, ox = 90, oy = 120, k = 40, v0 = TWO_D.v0, b = TWO_D.bike;
  return el('figure', { class: 'twb-fig' }, svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--vec', role: 'img', 'aria-label': say(`Velocities, drawn to scale. Before: rider and bike together, ${N1(v0.x)} m/s forward and ${N1(v0.y)} m/s up. After: the bike, ${N1(b.x)} m/s forward and ${N1(-b.y)} m/s down. The rider’s velocity after isn’t drawn: that’s the question.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }),
    arrow(ox, oy, ox + v0.x * k, oy - v0.y * k, 'twb-arrow--pair'), txt(ox + v0.x * k + 6, oy - v0.y * k - 4, `before: (${N1(v0.x)}, ${N1(v0.y)}) m/s, both`),
    arrow(ox, oy, ox + b.x * k, oy - b.y * k, 'twb-arrow--bike'), txt(ox + b.x * k - 4, oy - b.y * k + 18, `bike after: (${N1(b.x)}, −${N1(-b.y)}) m/s`, 'twb-svg-small twb-end'),
    txt(ox, Ht - 12, 'rider after: ?'), plusArrow(Wd - 120, 40, '+ forward'), plusArrow(Wd - 40, 80, '+ up', 'y')),
    el('figcaption', { class: 'ls-small' }, voice('(forward, up) in m/s; down is negative.')));
}

// ================================================================ Lesson 4: the hop strobe (with the balance beam above it)
function beamSvg(st) {
  const Wd = 640, Ht = 160, x0 = 60, x1 = 580, by = 96, top = 1.2, X = y => x0 + (y / top) * (x1 - x0), yc = com([[st.rider, st.hR], [st.bike, st.hB]]);
  const box = (y, m, name, cls) => { const s = 12 + m * 0.35; return svg('g', { class: 'twb-mass ' + cls }, svg('rect', { x: X(y) - s / 2, y: by - 2 - s, width: s, height: s }), txt(X(y), by - 8 - s, name, 'twb-svg-small twb-mid')); };
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--beam', role: 'img', 'aria-label': say(`A balance beam laid along the height from the ground (left) upward (right): the bike’s mass sits at its center-of-mass height and the rider’s at theirs. The balance point sits between them, much nearer the rider, the heavier one.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }),
    svg('line', { x1: x0, y1: by, x2: x1, y2: by, class: 'twb-beam' }), txt(x0, by + 18, 'ground', 'twb-svg-small twb-mid'), txt(x1, by + 18, 'higher →', 'twb-svg-small twb-mid'),
    box(st.hB, st.bike, 'bike', 'twb-mass--bike'), box(st.hR, st.rider, 'rider', 'twb-mass--rider'),
    svg('polygon', { points: `${X(yc)},${by + 2} ${X(yc) - 10},${by + 40} ${X(yc) + 10},${by + 40}`, class: 'twb-fulcrum' }), txt(X(yc) - 14, by + 36, 'balance point', 'twb-svg-label twb-end'));
}
// One strobe figure at time t, in metres on one vertical scale: the wheels' lowest point at wheels(t), the bike's frame
// above them, the rider's hips at their center-of-mass height, feet on the pedals (the legs bend as the tuck brings the
// bike closer), hands on the bars. The figure is drawn narrower than life (horizontal positions are stretched instead).
export function figure(x, Y, sy, dyB, dyR, cls) {
  const r = 0.30, hw = 38, bb = Y(dyB + r), hips = { x: x - 8, y: Y(H.rider + dyR) }, sh = { x: x + 10, y: Y(1.45 + dyR) }, bars = { x: x + hw - 8, y: Y(dyB + 0.68) }, seat = { x: x - 12, y: Y(dyB + 0.62) };
  const L = (H.rider - r) * sy * 1.02, d = Math.hypot(x - hips.x, bb - hips.y), out = Math.sqrt(Math.max(0, (L / 2) ** 2 - (d / 2) ** 2)), knee = { x: (x + hips.x) / 2 + out, y: (bb + hips.y) / 2 };
  return svg('g', { class: cls },
    svg('g', { class: 'twb-bike' }, svg('circle', { cx: x - hw, cy: bb, r: r * sy }), svg('circle', { cx: x + hw, cy: bb, r: r * sy }),
      svg('polyline', { points: `${x - hw},${bb} ${x},${bb} ${bars.x},${bars.y} ${seat.x},${seat.y} ${x - hw},${bb}`, class: 'twb-frame' }), svg('line', { x1: x, y1: bb, x2: seat.x, y2: seat.y, class: 'twb-frame' })),
    svg('g', { class: 'twb-rider' }, svg('polyline', { points: `${hips.x},${hips.y} ${knee.x},${knee.y} ${x},${bb}`, class: 'twb-body', fill: 'none' }), svg('line', { x1: hips.x, y1: hips.y, x2: sh.x, y2: sh.y, class: 'twb-body' }),
      svg('line', { x1: sh.x, y1: sh.y, x2: bars.x, y2: bars.y, class: 'twb-body' }), svg('circle', { cx: sh.x + 4, cy: Y(1.58 + dyR), r: 0.08 * sy, class: 'twb-head' })));
}
export function strobeSvg(tuck, o = {}) {
  const sx = o.sx || 380, sy = o.sy || 110, x0 = 80, gy = o.gy || 250, Wd = o.Wd || 1000, Ht = gy + 20, X = x => x0 + x * sx, Y = y => gy - y * sy;
  const boxX = VX * HOP.tPeak, bw = 0.12, half = (38 + 0.30 * sy) / sx;   // the box (F1: 12 cm long, 33 cm high), under the peak; half: the drawn bike's half-length, in metres along the ground
  const wheels = t => comRise(t) + (tuck ? tuckShare(t) * TUCKED.bike : 0), body = t => comRise(t) - (tuck ? tuckShare(t) * TUCKED.body : 0);
  // Drawing-only check: the wheels' lowest height while the drawn bike is over the box.
  let low = Infinity; for (let t = 0; t <= 0.48 + 1e-9; t += 0.002) { const x = VX * t; if (x + half >= boxX - bw / 2 && x - half <= boxX + bw / 2) low = Math.min(low, wheels(t)); }
  const clears = low > BOX;
  const path = []; for (let t = 0; t <= 0.48 + 1e-9; t += 0.01) path.push(`${X(VX * t)},${Y(YCM + comRise(t))}`);
  const kids = [svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'twb-bg' }), svg('line', { x1: 0, y1: gy, x2: Wd, y2: gy, class: 'twb-ground' }),
    svg('rect', { x: X(boxX - bw / 2), y: Y(BOX), width: bw * sx, height: BOX * sy, class: 'twb-obstacle' }), txt(X(boxX + bw / 2) + 6, Y(BOX) + 14, '33 cm box (F1)')];
  FRAMES.forEach((t, i) => { if (i % 2 === 0) kids.push(figure(X(VX * t), Y, sy, wheels(t), body(t), i === 0 || i === 6 || i === FRAMES.length - 1 ? 'twb-key' : 'twb-faint')); });
  kids.push(svg('polyline', { points: path.join(' '), class: 'twb-path' }));
  FRAMES.forEach((t, i) => kids.push(svg('circle', { cx: X(VX * t), cy: Y(YCM + comRise(t)), r: i % 6 === 0 ? 5 : 3.5, class: 'twb-com' })));
  kids.push(txt(12, 22, 'dots: the center of mass, on one parabola', 'twb-svg-small'), txt(X(boxX), 16, clears ? '✓ the wheels clear the box' : '✕ the wheels hit the box', 'twb-svg-label twb-mid'), plusArrow(Wd - 50, 60, '+ up', 'y'));
  const label = `The hop in strobe frames, side on, over the 33 cm box: the center-of-mass dot every 0.04 s, the rider and bike every 0.08 s (spread out sideways so they don’t overlap). The dot follows one parabola. ${tuck ? 'With the tuck, the bike rises relative to the dot before the peak, the rider’s legs bend and the body dips a little; the wheels pass over the box.' : 'With no tuck, the bike keeps its place below the dot, and the wheels don’t get as high as the box.'}`;
  return { node: svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'twb-draw twb-draw--strobe', role: 'img', 'aria-label': say(label) }, kids), clears, label };
}
export function hopStrobe(ctx) {
  const st = recall(ctx, 'strobe', { tuck: false, rider: MASS.rider, bike: MASS.bike, hR: H.rider, hB: H.bike });
  const out = el('div', { class: 'twb-view' }), msg = live();
  function draw() {
    const S = strobeSvg(st.tuck);
    put(out, el('p', { class: 'ls-small twb-cap' }, el('b', null, 'Balance beam: '), voice('the two masses at their center-of-mass heights; the balance point is the pair’s center of mass.')), beamSvg(st),
      el('p', { class: 'ls-small twb-cap' }, el('b', null, 'Hop strobe: '), voice(`the test pair (${MASS.rider} kg + ${MASS.bike} kg), ${st.tuck ? 'with the tuck' : 'no tuck'}: the dot every 0.04 s, the rider and bike every 0.08 s.`)), S.node, description(S.label));
    msg.textContent = say(`${st.tuck ? 'Tuck' : 'No tuck'}: the center of mass follows the same parabola; ${S.clears ? 'the wheels clear the box' : 'the wheels hit the box'}.`);
    remember(ctx, 'strobe', st);
  }
  const TUCK_ITEMS = [{ label: 'No tuck', value: false }, { label: 'Tuck', value: true }];
  const tSeg = segs('The rider in the air', TUCK_ITEMS, st.tuck, v => { st.tuck = v; draw(); });
  const Rs = sliderBox({ label: 'Rider mass', min: 50, max: 90, step: 1, value: st.rider, unit: 'kg', onInput: v => { st.rider = v; draw(); } });
  const Bs = sliderBox({ label: 'Bike mass', min: 10, max: 16, step: 0.5, value: st.bike, unit: 'kg', onInput: v => { st.bike = v; draw(); } });
  const Hr = sliderBox({ label: 'Rider’s center of mass (model)', min: 0.9, max: 1.1, step: 0.01, value: st.hR, unit: 'm', onInput: v => { st.hR = v; draw(); } });
  const Hb = sliderBox({ label: 'Bike’s center of mass (model)', min: 0.3, max: 0.6, step: 0.01, value: st.hB, unit: 'm', onInput: v => { st.hB = v; draw(); } });
  const set = o => { Object.assign(st, o); Rs.set(st.rider); Bs.set(st.bike); Hr.set(st.hR); Hb.set(st.hB); markSeg(tSeg, TUCK_ITEMS, st.tuck); draw(); };
  const node = tool('Hop strobe',
    el('div', { class: 'twb-ctl-row' }, preset(`The test pair (${MASS.rider} kg at ${N2(H.rider)} m, ${MASS.bike} kg at ${N2(H.bike)} m)`, () => set({ rider: MASS.rider, bike: MASS.bike, hR: H.rider, hB: H.bike }))),
    el('div', { class: 'twb-ctl-grid' }, el('div', { class: 'twb-field' }, tSeg), Rs.node, Bs.node, Hr.node, Hb.node), out, msg,
    el('p', { class: 'ls-small' }, voice('Every frame is drawn at once (no animation). The rider’s pose is a drawing only; the dot, the bike’s rise and the body’s dip come from the model. The strobe shows no heights or times: the questions ask for them.')),
    modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}
