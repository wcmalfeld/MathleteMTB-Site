// Speed by Design: the drawings and the interactives (spec B3, B5). Every
// drawing comes from the model (logic/model.js, through the kit's circular.js),
// and no graded answer reads a drawn position. No bench prints a number a
// question asks for (B3): bars and arrows carry no values, and no speed limit,
// design speed, angle or force is written as a number. Sliders show only what
// the student sets. The bank slider moves in whole degrees, so the
// switchberm preset sits at the nearest degree and never shows its exact bank
// angle (a question asks for it). The art is the lab's own line drawing (a
// turn from above, a rider from behind, a tread cross-section, a crest and a
// dip side on, a planet disc; no photos and no brands). Directions are words
// on the arrows ("down the slope", "up the slope", "none needed"), never
// colour alone; "past the grip" is a hatched bar and a dashed path, with
// text. Controls work by keyboard (buttons, native sliders with typed boxes,
// radio groups) and are built once; only the display redraws, so focus stays
// put. Only the turn bench moves (a dot on the arc and a spinning wheel), with
// a pause button, and it is still under reduced motion. Settings are kept in
// the lab's progress (getData / setData) so the report can show which tools
// were used. Each tool states its model beside it.

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { G, MASS, MU, SWITCHBACK, WIDE, SWITCHBERM, BERM, CREST, DIP, ABRUPT, V_TURN, V_CREST, WHEEL, BODY, BODY_NAME, MODEL_LINE, MODEL_NOTE, GUIDE_NOTE, PLANET_NOTE,
  centripetalAcc, leanAngle, bankAngleOfGrade, bankForces, crestNormal, dipNormal, inverseSquare, N, N1 } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'sbd-notes' }, ts.map(t => el('p', { class: 'ls-small sbd-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small sbd-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
const details = (summary, ...kids) => el('details', { class: 'ms-explain sbd-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'sbd-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'sbd-live ls-sr', 'aria-live': 'polite' });
export const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet sbd-preset');
// A slider with a typed box beside it. The box takes exact values; the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input sbd-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? (o.unit === '°' ? '°' : ' ' + o.unit) : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s ]/g, '')); if (isFinite(raw)) { const st = o.step || 0.01, v = +(Math.round(Math.min(o.max, Math.max(o.min, raw)) / st) * st).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'sbd-sliderbox' }, s.node, box), set: exact };
}
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 2) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'sbd-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
export const txt = (x, y, t, cls = 'sbd-svg-small', extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, t);
const hatch = id => svg('defs', null, svg('pattern', { id, width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, svg('rect', { width: 8, height: 8, class: 'sbd-hatch-bg' }), svg('line', { x1: 0, y1: 0, x2: 0, y2: 8, class: 'sbd-hatch-line' })));
let uidN = 0; const uid = p => p + '-' + (++uidN);
// Two bars, "needed" and "available", with no numbers; past the limit the needed bar is hatched.
function twoBars(x, y, w, needed, avail, nameNeed, nameAvail) {
  const top = Math.max(needed, avail) * 1.08 || 1, k = w / top, over = needed > avail + 1e-9, id = uid('sbd-h');
  return svg('g', null, hatch(id),
    txt(x, y - 6, nameNeed, 'sbd-svg-label'), svg('rect', { x, y, width: Math.max(1, needed * k), height: 22, class: 'sbd-bar sbd-bar--need', ...(over ? { fill: `url(#${id})` } : {}) }),
    txt(x, y + 52, nameAvail, 'sbd-svg-label'), svg('rect', { x, y: y + 58, width: Math.max(1, avail * k), height: 22, class: 'sbd-bar sbd-bar--avail' }),
    svg('line', { x1: x + avail * k, y1: y - 4, x2: x + avail * k, y2: y + 84, class: 'sbd-limit' }),
    txt(x, y + 102, over ? '✕ needed is past what’s available: the tires slide' : '✓ needed is within what’s available', 'sbd-svg-small ' + (over ? 'sbd-warn' : 'sbd-ok')));
}

// ================================================================ Lesson 1: the turn bench
// Top view: a dot on the arc, its velocity (along the path) and acceleration (to the center) arrows to scale,
// unlabelled by value; a 29er wheel beside it turning at v ÷ 2.326. The dot and wheel move unless paused or reduced.
const KV = 20, KA = 12;
function turnSvg(st, phase, spin) {
  const Wd = 640, Ht = 330, cx = 210, cy = 170, k = 19, R = st.r * k, x = cx + R * Math.cos(phase), y = cy + R * Math.sin(phase);
  const tx = -Math.sin(phase), ty = Math.cos(phase), a = centripetalAcc(st.v, st.r), aLen = Math.min(a * KA, 2 * R), capped = a * KA > 2 * R;
  const wx = 525, wy = 165, wr = 58, spokes = [0, 1, 2, 3, 4, 5].map(i => { const t = spin + i * Math.PI / 3; return svg('line', { x1: wx, y1: wy, x2: wx + wr * Math.cos(t), y2: wy + wr * Math.sin(t), class: 'sbd-spoke' }); });
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'sbd-draw', role: 'img', 'aria-label': say(`A turn of radius ${N1(st.r)} m seen from above, ridden at ${N1(st.v)} m/s. The velocity arrow points along the path; the acceleration arrow points to the center${capped ? ', drawn off scale because it is very long' : ''}. A wheel beside it spins at the matching rate.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'sbd-bg' }),
    svg('circle', { cx, cy, r: R, class: 'sbd-path' }), svg('circle', { cx, cy, r: 3, class: 'sbd-center' }), txt(cx + 6, cy - 6, 'center'),
    svg('g', { class: 'sbd-moving' }, arrow(x, y, x + tx * st.v * KV, y + ty * st.v * KV, 'sbd-arrow--v'), arrow(x, y, x - Math.cos(phase) * aLen, y - Math.sin(phase) * aLen, 'sbd-arrow--a' + (capped ? ' sbd-arrow--capped' : '')),
      svg('circle', { cx: x, cy: y, r: 7, class: 'sbd-dot' })),
    txt(16, 22, 'velocity: along the path (solid)', 'sbd-svg-small'), txt(16, 40, `acceleration: to the center (dashed)${capped ? ', off scale' : ''}`, 'sbd-svg-small'),
    svg('circle', { cx: wx, cy: wy, r: wr, class: 'sbd-wheel' }), svg('circle', { cx: wx, cy: wy, r: wr - 7, class: 'sbd-rim' }), ...spokes, txt(wx - 40, wy + wr + 22, '29er wheel (F13)'));
}
export function turnBench(ctx) {
  const st = recall(ctx, 'turn', { v: V_TURN, r: SWITCHBACK.r }), out = el('div', { class: 'sbd-view' }), msg = live();
  let phase = -Math.PI / 2, spin = 0, last = 0, playing = !reducedMotion(), raf = 0;
  const still = reducedMotion();
  const draw = () => put(out, turnSvg(st, phase, spin));
  const tick = t => { if (!out.isConnected && last) { raf = 0; return; } const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; phase += (st.v / st.r) * dt * 0.35; spin += 2 * Math.PI * (st.v / WHEEL.C) * dt * 0.35; draw(); raf = playing ? requestAnimationFrame(tick) : 0; };
  const pause = button(playing ? 'Pause the motion' : 'Play the motion', () => { playing = !playing; pause.textContent = playing ? 'Pause the motion' : 'Play the motion'; pause.setAttribute('aria-pressed', String(!playing)); last = 0; if (playing && !raf) raf = requestAnimationFrame(tick); }, 'ls-btn--quiet sbd-toggle');
  const update = () => { draw(); remember(ctx, 'turn', { v: st.v, r: st.r }); msg.textContent = say(`${N1(st.v)} m/s on a ${N1(st.r)} m radius.`); };
  const Vs = sliderBox({ label: 'Speed', min: 2, max: 8, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const Rs = sliderBox({ label: 'Radius', min: 1.5, max: 8, step: 0.1, value: st.r, unit: 'm', onInput: v => { st.r = v; update(); } });
  const set = o => { Object.assign(st, o); Vs.set(st.v); Rs.set(st.r); update(); };
  const node = tool('Turn bench',
    el('div', { class: 'sbd-ctl-row' }, preset(`${SWITCHBACK.name} (${N1(SWITCHBACK.r)} m) at ${N1(V_TURN)} m/s`, () => set({ r: SWITCHBACK.r, v: V_TURN })), preset(`The wide turn (${N1(WIDE.r)} m) at ${N1(V_TURN)} m/s`, () => set({ r: WIDE.r, v: V_TURN })), still ? null : pause),
    el('div', { class: 'sbd-ctl-grid' }, Vs.node, Rs.node), out, msg,
    description('A circle seen from above with its center marked. A dot rides the circle. A solid arrow from the dot points along the path (the velocity); a dashed arrow points to the center (the acceleration). Both are drawn to scale, with no numbers: double the speed and the dashed arrow grows four times; double the radius and it halves. Beside it, a wheel spins at the rate it would roll at that speed.'),
    modelLine(), notes(GUIDE_NOTE));
  update();
  if (playing) raf = requestAnimationFrame(tick);
  return node;
}

// ================================================================ Lesson 2: the grip bench (also the planet switch's grip bars)
function riderFromBehind(x, y, leanDeg, over) {
  const t = leanDeg * Math.PI / 180, L = 110, hx = x - L * Math.sin(t), hy = y - L * Math.cos(t);
  return svg('g', { class: 'sbd-rider' + (over ? ' is-over' : '') }, svg('line', { x1: x - 60, y1: y, x2: x + 60, y2: y, class: 'sbd-ground' }),
    svg('line', { x1: x, y1: y, x2: hx, y2: hy, class: 'sbd-body' }), svg('circle', { cx: hx - 9 * Math.sin(t), cy: hy - 9 * Math.cos(t), r: 9, class: 'sbd-head' }),
    svg('line', { x1: x, y1: y, x2: x, y2: y - 60, class: 'sbd-vertical' }), txt(x + 6, y - 64, 'vertical'), txt(x + 60, y + 15, 'from behind', 'sbd-svg-small sbd-end'), txt(x + 60, y + 29, 'the turn’s center is to the left', 'sbd-svg-small sbd-end'));
}
function gripSvg(st, g = G, title) {
  const Wd = 640, Ht = 300, needed = st.m * st.v * st.v / st.r, avail = st.mu * st.m * g, over = needed > avail + 1e-9, lean = leanAngle(st.v, st.r, g);
  const cx = 120, cy = 170, k = 14, R = st.r * k, ex = cx, ey = cy - R;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'sbd-draw', role: 'img', 'aria-label': say(`${title ? title + ': ' : ''}a flat turn of radius ${N1(st.r)} m at ${N1(st.v)} m/s with grip ${st.mu}. The friction-needed bar is ${over ? 'longer than' : 'shorter than'} the friction-available bar${over ? ', so the path runs straight off the turn' : ''}. The rider leans ${over ? 'past what grip allows' : 'into the turn'}.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'sbd-bg' }),
    svg('path', { d: `M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`, class: 'sbd-path' }), svg('circle', { cx, cy, r: 3, class: 'sbd-center' }),
    over ? svg('line', { x1: ex, y1: ey, x2: ex + 140, y2: ey, class: 'sbd-off' }) : null, over ? txt(ex + 40, ey - 8, 'straight off the turn', 'sbd-svg-small sbd-warn') : null,
    svg('circle', { cx: ex, cy: ey, r: 6, class: 'sbd-dot' }), txt(cx - 30, cy + 18, 'from above'),
    twoBars(270, 40, 200, needed, avail, 'friction needed', 'friction available (model grip)'),
    riderFromBehind(560, 255, Math.min(lean, 75), over));
}
const RADII = [{ label: `${SWITCHBACK.name} (${N1(SWITCHBACK.r)} m)`, value: SWITCHBACK.r }, { label: `The wide turn (${N1(WIDE.r)} m)`, value: WIDE.r }, { label: `The berm’s radius on flat ground (${N1(BERM.r)} m)`, value: BERM.r }];
export function gripBench(ctx) {
  const st = recall(ctx, 'grip', { r: SWITCHBACK.r, mu: MU, v: V_TURN, m: MASS }), out = el('div', { class: 'sbd-view' }), msg = live();
  const update = () => { put(out, gripSvg(st)); remember(ctx, 'grip', st); const over = st.m * st.v * st.v / st.r > st.mu * st.m * G; msg.textContent = over ? 'Needed is past available: the tires slide.' : 'Needed is within available.'; };
  const seg = segs('Turn', RADII, st.r, v => { st.r = v; update(); });
  const Us = sliderBox({ label: 'Grip μ (model value)', min: 0.2, max: 0.8, step: 0.05, value: st.mu, onInput: v => { st.mu = v; update(); } });
  const Vs = sliderBox({ label: 'Speed', min: 2, max: 8, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const Ms = sliderBox({ label: 'Rider and bike mass', min: 60, max: 100, step: 1, value: st.m, unit: 'kg', onInput: v => { st.m = v; update(); } });
  const node = tool('Grip bench',
    el('div', { class: 'sbd-ctl-row' }, preset(`${SWITCHBACK.name} at ${N1(V_TURN)} m/s, μ ${MU}`, () => { Object.assign(st, { r: SWITCHBACK.r, v: V_TURN, mu: MU, m: MASS }); Us.set(st.mu); Vs.set(st.v); Ms.set(st.m); seg.querySelectorAll('[role=radio]').forEach((b, i) => { const on = RADII[i].value === st.r; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; }); update(); })),
    seg, el('div', { class: 'sbd-ctl-grid' }, Us.node, Vs.node, Ms.node), out, msg,
    description('Left: the turn from above, with the rider on it; when the tires can’t give enough friction, a dashed line runs straight off the turn. Middle: two bars with no numbers, friction needed (m v² ÷ r) and friction available (μ m g), with a line at the available length; past it the needed bar is hatched and a cross says the tires slide. Right: the rider seen from behind, leaning from vertical. Changing the mass changes both bars by the same factor.'),
    modelLine(), notes(MODEL_NOTE, GUIDE_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 3: the bank cross-section
// The tread in cross-section, tilted by the bank; the turn's center is to the left. Weight, normal and friction
// arrows to scale (no values); friction's label in words; a grip-needed bar against the model μ line.
function bankSvg(st) {
  const Wd = 640, Ht = 320, th = st.deg, F = bankForces(MASS, st.v, st.r, th), t = th * Math.PI / 180, x0 = 250, y0 = 185;
  const k = Math.min(0.12, 150 / Math.max(MASS * G, F.normal, Math.abs(F.friction)));   // one scale for all three arrows; the longest fits
  const ux = Math.cos(t), uy = -Math.sin(t), nx = Math.sin(t), ny = Math.cos(t);   // along the slope (up, to the right); the normal (up, tilted left)
  const W = MASS * G, way = Math.abs(F.friction) < 1 ? 'none' : F.friction > 0 ? 'down' : 'up', need = Math.abs(F.needed), over = need > MU;
  const fx = -ux * F.friction * k, fy = -uy * F.friction * k, barK = 300 / 1.2, id = uid('sbd-h');
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'sbd-draw', role: 'img', 'aria-label': say(`A cross-section of the tread banked ${th}°, radius ${N1(st.r)} m, at ${N1(st.v)} m/s. Weight points down; the normal force points out of the slope; friction ${way === 'none' ? 'is not needed' : 'points ' + way + ' the slope'}. The grip-needed bar is ${over ? 'past' : 'inside'} the model grip line.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'sbd-bg' }), hatch(id),
    svg('line', { x1: x0 - 200 * ux, y1: y0 - 200 * uy, x2: x0 + 200 * ux, y2: y0 + 200 * uy, class: 'sbd-tread' }),
    svg('line', { x1: x0 - 200, y1: y0, x2: x0 + 200, y2: y0, class: 'sbd-level' }), txt(x0 + 120, y0 + 16, 'level'),
    txt(16, 22, '← inside of the turn (its center)', 'sbd-svg-small'), txt(Wd - 150, 22, 'outside →', 'sbd-svg-small'),
    svg('circle', { cx: x0, cy: y0, r: 6, class: 'sbd-dot' }),
    arrow(x0, y0, x0, y0 + W * k, 'sbd-arrow--w'), txt(x0 + 6, y0 + W * k - 4, 'weight'),
    arrow(x0, y0, x0 - nx * F.normal * k, y0 - ny * F.normal * k, 'sbd-arrow--n'), txt(x0 - nx * F.normal * k - 10, y0 - ny * F.normal * k - 8, 'normal', 'sbd-svg-small sbd-end'),
    way === 'none' ? txt(x0 + 14, y0 - 16, 'friction: none needed', 'sbd-svg-label') : svg('g', null, arrow(x0 - nx * 9, y0 - ny * 9, x0 - nx * 9 + fx, y0 - ny * 9 + fy, 'sbd-arrow--f'), txt(x0 + fx + (fx < 0 ? -8 : 8), y0 + fy + (fx < 0 ? 20 : -10), `friction: ${way} the slope`, 'sbd-svg-label' + (fx < 0 ? ' sbd-end' : ''))),
    txt(320, 262, 'grip needed', 'sbd-svg-label'), svg('rect', { x: 320, y: 270, width: Math.max(1, Math.min(need, 1.2) * barK), height: 20, class: 'sbd-bar sbd-bar--need', ...(over ? { fill: `url(#${id})` } : {}) }),
    svg('line', { x1: 320 + MU * barK, y1: 262, x2: 320 + MU * barK, y2: 298, class: 'sbd-limit' }), txt(320 + MU * barK + 4, 312, `model grip μ = ${MU}`),
    txt(16, 312, over ? '✕ needs more grip than the model gives' : '✓ within the model grip', 'sbd-svg-small ' + (over ? 'sbd-warn' : 'sbd-ok')));
}
const BANK_R = [{ label: `The switchberm (${N1(SWITCHBERM.r)} m)`, value: SWITCHBERM.r }, { label: `The berm (${N1(BERM.r)} m)`, value: BERM.r }];
const SB_DEG = Math.round(bankAngleOfGrade(SWITCHBERM.grade / 100));   // the nearest whole degree, so the exact angle stays a question
export function bankBench(ctx) {
  const st = recall(ctx, 'bank', { r: BERM.r, deg: BERM.deg, v: 6 }), out = el('div', { class: 'sbd-view' }), msg = live();
  const update = () => { put(out, bankSvg(st)); remember(ctx, 'bank', st); const f = bankForces(MASS, st.v, st.r, st.deg).friction; msg.textContent = Math.abs(f) < 1 ? 'Friction: none needed.' : `Friction: ${f > 0 ? 'down' : 'up'} the slope.`; };
  const seg = segs('Radius', BANK_R, st.r, v => { st.r = v; update(); });
  const Ds = sliderBox({ label: 'Bank angle', min: 0, max: 45, step: 1, value: st.deg, unit: '°', onInput: v => { st.deg = v; update(); } });
  const Vs = sliderBox({ label: 'Speed', min: 1, max: 9, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const mark = () => seg.querySelectorAll('[role=radio]').forEach((b, i) => { const on = BANK_R[i].value === st.r; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  const set = o => { Object.assign(st, o); Ds.set(st.deg); Vs.set(st.v); mark(); update(); };
  const node = tool('Bank cross-section',
    el('div', { class: 'sbd-ctl-row' }, preset(`The switchberm (${SWITCHBERM.grade}% inslope, to the nearest degree)`, () => set({ r: SWITCHBERM.r, deg: SB_DEG })), preset(`The berm (${BERM.deg}°)`, () => set({ r: BERM.r, deg: BERM.deg }))),
    seg, el('div', { class: 'sbd-ctl-grid' }, Ds.node, Vs.node), out, msg,
    description('A cross-section of the tread, tilted by the bank angle, with level ground drawn under it; the turn’s center is to the left. From the rider (a dot) three arrows are drawn to scale with no numbers: the weight straight down, the normal force out of the slope at right angles to it, and friction along the slope, labelled “down the slope” (toward the inside) or “up the slope” (toward the outside). At one speed friction isn’t needed and the label says “none needed”. Below, a grip-needed bar is drawn against a line at the model grip of 0.6; past it, the bar is hatched.'),
    modelLine(), notes(MODEL_NOTE, GUIDE_NOTE));
  update();
  return node;
}
// "Open Berm Lab" (spec B3): the full simulator in a new tab, with the review's berm settings beside the link.
export function bermLabCard(ctx) {
  const mark = () => remember(ctx, 'bermlab', { opened: true });
  return el('div', { class: 'sbd-bermlab', role: 'group', 'aria-label': 'Open the Banked Turns Lab' },
    el('p', { class: 'ls-kicker' }, 'The berm in the Banked Turns Lab'),
    el('dl', { class: 'sbd-readout' }, [['Radius', `${N1(BERM.r)} m`], ['Bank', `${BERM.deg}°`], ['Grip', `${MU} (a model value)`]].map(([k2, v]) => el('div', null, el('dt', null, k2), el('dd', { class: 'ms-mono' }, voice(v))))),
    el('p', { class: 'ls-small' }, voice('The Banked Turns Lab is the site’s full berm simulator. It uses g = 9.81 m/s² and speeds in km/h, so its readings differ slightly from this lab’s. Set the radius and bank above, then try speeds on both sides of the design speed.')),
    el('p', null, el('a', { class: 'ls-btn ls-btn--primary', href: '../berm-lab/', target: '_blank', rel: 'noopener', onclick: mark }, 'Open the Banked Turns Lab', el('span', { class: 'ls-sr' }, ' (opens in a new tab)'), el('span', { 'aria-hidden': 'true' }, ' (opens in a new tab) ↗'))));
}

// ================================================================ Lesson 4: the profile bench (also the planet switch's crest)
// Side on: the top of a crest and the bottom of a dip, each an arc of its radius. Weight and normal arrows to
// scale; an unnumbered "× weight" bar with a 1 × weight mark. When N would go below 0, "wheels light" and a dashed
// leave path (drawn only).
function arcPanel(x, y, r, kind, k) {
  const R = Math.min(r * k, 190), span = Math.min(1.1, 120 / R), sgn = kind === 'crest' ? 1 : -1, cy = y + sgn * R;
  const p = a => `${x + R * Math.sin(a)},${cy - sgn * R * Math.cos(a)}`;
  return svg('path', { d: `M ${p(-span)} A ${R} ${R} 0 0 ${kind === 'crest' ? 1 : 0} ${p(span)}`, class: 'sbd-profile' });
}
function profileSvg(st, g = G, title) {
  const Wd = 640, Ht = 330, k = 14, fk = 0.07, W = MASS * g, nC = crestNormal(MASS, st.v, st.cr, g), nD = dipNormal(MASS, st.v, st.dr, g), light = nC <= 0, xC = 160, yC = 120, xD = 470, yD = 200;
  const bar = (x, y, ratio, label) => svg('g', null, txt(x, y - 6, label, 'sbd-svg-label'), svg('rect', { x, y, width: Math.max(1, Math.min(ratio, 2.5) * 80), height: 18, class: 'sbd-bar sbd-bar--need' }),
    svg('line', { x1: x + 80, y1: y - 4, x2: x + 80, y2: y + 22, class: 'sbd-limit' }), txt(x + 84, y + 34, '1 × weight'));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'sbd-draw', role: 'img', 'aria-label': say(`${title ? title + ': ' : ''}side on, the top of a ${N1(st.cr)} m crest and the bottom of a ${N1(st.dr)} m dip at ${N1(st.v)} m/s. Over the crest the ground pushes ${light ? 'not at all: the wheels go light' : 'less than the weight'}; in the dip it pushes more than the weight.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'sbd-bg' }),
    txt(xC - 60, 24, 'top of the crest', 'sbd-svg-label'), arcPanel(xC, yC, st.cr, 'crest', k), svg('circle', { cx: xC, cy: yC - 7, r: 7, class: 'sbd-dot' }),
    arrow(xC + 14, yC - 7, xC + 14, yC - 7 + W * fk, 'sbd-arrow--w'), txt(xC + 20, yC - 7 + W * fk, 'weight'),
    light ? svg('g', null, svg('path', { d: `M ${xC} ${yC - 7} Q ${xC + 90} ${yC - 30} ${xC + 150} ${yC + 20}`, class: 'sbd-off' }), txt(xC - 30, yC - 30, '✕ wheels light: leaves the ground', 'sbd-svg-small sbd-warn'))
      : svg('g', null, arrow(xC - 14, yC - 7, xC - 14, yC - 7 - nC * fk, 'sbd-arrow--n'), txt(xC - 20, yC - 12 - nC * fk, 'normal', 'sbd-svg-small sbd-end')),
    txt(xD - 60, 24, 'bottom of the dip', 'sbd-svg-label'), arcPanel(xD, yD, st.dr, 'dip', k), svg('circle', { cx: xD, cy: yD - 7, r: 7, class: 'sbd-dot' }),
    arrow(xD + 14, yD - 7, xD + 14, yD - 7 + W * fk, 'sbd-arrow--w'), txt(xD + 20, yD - 7 + W * fk, 'weight'),
    arrow(xD - 14, yD - 7, xD - 14, Math.max(10, yD - 7 - nD * fk), 'sbd-arrow--n'), txt(xD - 20, Math.max(22, yD - 12 - nD * fk), 'normal', 'sbd-svg-small sbd-end'),
    bar(40, 262, Math.max(0, nC) / W, 'crest: × weight'), bar(360, 262, nD / W, 'dip: × weight'));
}
export function profileBench(ctx) {
  const st = recall(ctx, 'profile', { cr: CREST.r, dr: DIP.r, v: V_CREST }), out = el('div', { class: 'sbd-view' }), msg = live();
  const update = () => { put(out, profileSvg(st)); remember(ctx, 'profile', st); msg.textContent = crestNormal(MASS, st.v, st.cr) <= 0 ? 'Wheels light over the crest.' : 'Lighter over the crest, heavier in the dip.'; };
  const Cs = sliderBox({ label: 'Crest radius', min: 1.5, max: 10, step: 0.1, value: st.cr, unit: 'm', onInput: v => { st.cr = v; update(); } });
  const Ds = sliderBox({ label: 'Dip radius', min: 1.5, max: 10, step: 0.1, value: st.dr, unit: 'm', onInput: v => { st.dr = v; update(); } });
  const Vs = sliderBox({ label: 'Speed', min: 1, max: 9, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const set = o => { Object.assign(st, o); Cs.set(st.cr); Ds.set(st.dr); Vs.set(st.v); update(); };
  const node = tool('Profile bench',
    el('div', { class: 'sbd-ctl-row' }, preset(`The Corvid crest (${N1(CREST.r)} m) and dip (${N1(DIP.r)} m)`, () => set({ cr: CREST.r, dr: DIP.r })), preset(`The abrupt crest (${N1(ABRUPT.r)} m)`, () => set({ cr: ABRUPT.r }))),
    el('div', { class: 'sbd-ctl-grid' }, Cs.node, Ds.node, Vs.node), out, msg,
    description('Side on: left, the top of a crest; right, the bottom of a dip, each drawn as an arc of its radius. At each, the weight arrow points down and the normal-force arrow up, to scale with no numbers. Below, two bars show the ground’s push as “× weight”, each against a 1 × weight line. When the crest’s push would go below zero, the normal arrow disappears, a cross says “wheels light”, and a dashed path leaves the crest.'),
    modelLine(), notes(MODEL_NOTE, GUIDE_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 5: the planet switch
// Earth / Mars / the Moon re-draw the grip bars (switchback 1, μ 0.6) and the crest (6 m) with that world's g;
// a distance slider (1–5 R) shrinks a weight arrow by 1/d², beside an unnumbered 1/d² curve.
const WORLDS = ['Earth', 'Mars', 'Moon'].map(b => ({ label: b === 'Moon' ? 'The Moon' : b, value: b }));
function distanceSvg(d, body) {
  const Wd = 640, Ht = 220, x0 = 330, y0 = 190, sx = 70, sy = 150, P = [];
  for (let x = 1; x <= 5.001; x += 0.05) P.push(`${x0 + (x - 1) * sx},${y0 - sy * inverseSquare(x)}`);
  const len = 140 * inverseSquare(d), R = 42;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'sbd-draw', role: 'img', 'aria-label': say(`${BODY_NAME[body]} and a rider ${N(d)} radii from its center. The weight arrow is drawn 1/d² as long as at the surface; beside it, the 1/d² curve with the current distance marked.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'sbd-bg' }),
    svg('circle', { cx: 60, cy: 110, r: R, class: 'sbd-planet' }), txt(30, 170, BODY_NAME[body]),
    svg('circle', { cx: 60 + R * d * 0.9 + 10, cy: 40, r: 5, class: 'sbd-dot' }), arrow(60 + R * d * 0.9 + 10, 40, 60 + R * d * 0.9 + 10, 40 + Math.max(2, len * 0.9), 'sbd-arrow--w'), txt(60 + R * d * 0.9 + 18, 54, 'weight'),
    svg('line', { x1: x0, y1: y0, x2: x0 + 4 * sx, y2: y0, class: 'sbd-axis' }), svg('line', { x1: x0, y1: y0, x2: x0, y2: y0 - sy - 10, class: 'sbd-axis' }),
    svg('polyline', { points: P.join(' '), class: 'sbd-curve' }), svg('circle', { cx: x0 + (d - 1) * sx, cy: y0 - sy * inverseSquare(d), r: 6, class: 'sbd-dot' }),
    txt(x0, y0 + 20, 'distance from the center: 1 R → 5 R'), txt(x0 + 6, y0 - sy - 14, 'pull, as 1/d²'));
}
export function planetSwitch(ctx) {
  const st = recall(ctx, 'planet', { body: 'Mars', v: V_TURN, d: 1 }), out = el('div', { class: 'sbd-view' }), msg = live();
  const update = () => {
    const g = BODY[st.body].g, name = BODY_NAME[st.body];
    put(out, gripSvg({ r: SWITCHBACK.r, mu: MU, v: st.v, m: MASS }, g, `${SWITCHBACK.name} on ${name}`), profileSvg({ cr: CREST.r, dr: DIP.r, v: st.v }, g, `The Corvid crest and dip on ${name}`), distanceSvg(st.d, st.body));
    remember(ctx, 'planet', st); msg.textContent = say(`${name}, ${N1(st.v)} m/s, ${N(st.d)} ${st.d === 1 ? "radius" : "radii"} from the center.`);
  };
  const seg = segs('World', WORLDS, st.body, v => { st.body = v; update(); });
  const Vs = sliderBox({ label: 'Speed', min: 1, max: 8, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const Ds = sliderBox({ label: 'Distance from the center', min: 1, max: 5, step: 0.1, value: st.d, unit: 'R', onInput: v => { st.d = v; update(); } });
  const node = tool('Planet switch', seg, el('div', { class: 'sbd-ctl-grid' }, Vs.node, Ds.node), out, msg,
    description(`Pick Earth, Mars or the Moon. The grip bars for ${SWITCHBACK.name.toLowerCase()} (grip 0.6) and the crest and dip are drawn again with that world’s g: on Mars the needed bar passes the available one at a lower speed, and the crest goes light sooner. Last, a planet and a rider at a chosen distance from its center: the weight arrow shrinks as 1/d², and the 1/d² curve beside it marks the distance. No numbers are shown.`),
    modelLine(), notes(PLANET_NOTE));
  update();
  return node;
}
