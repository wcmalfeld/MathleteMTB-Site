// Glacier to Valley: the benches (spec B3, B5). Every drawing comes from the
// model (logic/model.js, through the kit's fluids.js), and no graded answer
// reads a drawn position. No bench prints a number a question asks for:
// dials, bars and arrows carry no values, the lift graph's ticks are every
// 20 kPa and 500 m only, the patch grid has no total, and the parts box shows
// only the masses the items give. Sliders show only what the student sets.
// The art is the lab's own line drawing (a tire and its footprint, a brake
// lever, hose and caliper cut-away, a mountain with a cable car, a spring
// scale and a beaker, a damper cut-away; no photos, no logos, no brands).
// "Higher" / "lower", "gauge" / "absolute" and the oil's speed are words and
// arrows, never colour alone. Controls work by keyboard (buttons, native
// sliders with typed boxes, radio groups) and are built once; only the
// drawing redraws, so focus stays put. The brake bench and the damper bench
// move, and are still under reduced motion (arrows instead). Settings are
// kept in the lab's progress (getData / setData) so the report can show which
// tools were used. Each bench states its model beside it.

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { MODEL_LINES, LEAVES_OUT, SETUP_NOTE, MODEL_NOTE, SIZES_NOTE, BAR_KPA, PSI_KPA, AIR, H_VAL, H_TOP, H_MID, RHO_AIR, G, WT, FRONT, REAR, SET, BOLTS, SPACER, D_PORT,
  circleArea, contactPatch, nasaPressure, gaugeAfterMove, pistonTravel, hydraulicForce } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'gtv-notes' }, ts.map(t => el('p', { class: 'ls-small gtv-note' }, voice(t))));
export const modelLine = key => el('div', null, el('p', { class: 'ls-small gtv-model' }, el('b', null, 'Model: '), voice(MODEL_LINES[key])), el('p', { class: 'ls-small gtv-leaves' }, voice(LEAVES_OUT)));
const details = (summary, ...kids) => el('details', { class: 'ms-explain gtv-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'gtv-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'gtv-live ls-sr', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet gtv-preset');
// A slider with a typed box beside it. The box takes exact values; the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input gtv-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? ' ' + o.unit : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s,]/g, '')); if (isFinite(raw)) { const st = o.step || 0.01, v = +(Math.round(Math.min(o.max, Math.max(o.min, raw)) / st) * st).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'gtv-sliderbox' }, s.node, box), set: exact, input: s.input };
}
function toggle(label, on, onFlip) {
  const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onFlip(on); }, 'ls-btn--quiet gtv-toggle', { 'aria-pressed': String(on) });
  return { node: b, set: v => { on = v; b.setAttribute('aria-pressed', String(on)); } };
}
const remark = (seg, label) => seg.querySelectorAll('[role=radio]').forEach(b => { const on = b.textContent === label; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 2) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'gtv-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
export const txt = (x, y, t, cls = 'gtv-svg-small', extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, t);
// An unnumbered dial: a half circle, a needle at frac (0..1), a name, and optional round-number ticks.
function dial(cx, cy, r, frac, name, ticks) {
  const a = Math.PI * (1 - Math.max(0, Math.min(1, frac))), nx = cx + (r - 10) * Math.cos(a), ny = cy - (r - 10) * Math.sin(a);
  return svg('g', { class: 'gtv-dial' }, svg('path', { d: `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`, class: 'gtv-dial-face' }),
    ...(ticks || []).map(([f, label]) => { const t = Math.PI * (1 - f); return svg('g', null, svg('line', { x1: cx + r * Math.cos(t), y1: cy - r * Math.sin(t), x2: cx + (r - 8) * Math.cos(t), y2: cy - (r - 8) * Math.sin(t), class: 'gtv-tick' }),
      label ? txt(cx + (r + 12) * Math.cos(t), cy - (r + 12) * Math.sin(t) + 4, label, 'gtv-svg-tiny gtv-mid') : null); }),
    svg('line', { x1: cx, y1: cy, x2: nx, y2: ny, class: 'gtv-needle' }), svg('circle', { cx, cy, r: 4, class: 'gtv-hub' }), txt(cx, cy + 18, name, 'gtv-svg-small gtv-mid'));
}

// ================================================================ Lesson 1: the patch bench
// A tire side on, flattened along its patch, and the footprint from above on a 1 cm grid, drawn to scale. The
// footprint is an ellipse of fixed width 5.0 cm (a drawing choice) whose area is the model's load ÷ gauge pressure.
// A gauge dial whose scale reads kPa, bar or psi (round-number ticks only); gauge and absolute bars.
const PX = 13, FOOT_W = 5.0;
const SCALES = { kpa: { name: 'kPa', max: 300, step: 50, f: 1 }, bar: { name: 'bar', max: 3, step: 0.5, f: BAR_KPA }, psi: { name: 'psi', max: 40, step: 10, f: PSI_KPA } };
function patchSvg(st) {
  const Wd = 640, Ht = 330, kpa = st.bar * BAR_KPA, A = contactPatch(st.load, kpa), len = 4 * A / (Math.PI * FOOT_W);
  const gx = 330, gy = 40, gw = 290, gh = 230, cx = gx + gw / 2, cy = gy + gh / 2, a = len * PX / 2, b = FOOT_W * PX / 2;
  const grid = []; for (let x = gx; x <= gx + gw + 0.1; x += PX) grid.push(svg('line', { x1: x, y1: gy, x2: x, y2: gy + gh, class: 'gtv-grid' }));
  for (let y = gy; y <= gy + gh + 0.1; y += PX) grid.push(svg('line', { x1: gx, y1: y, x2: gx + gw, y2: y, class: 'gtv-grid' }));
  const R = 110, tx = 160, ground = 250, flat = Math.min(R - 4, a * 0.9), sag = R - Math.sqrt(R * R - flat * flat), tcy = ground - R + sag;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw', role: 'img', 'aria-label': `A tire side on, flattened where it touches the ground, and its footprint from above on a 1 centimetre grid, drawn to scale. ${st.load} newtons at ${st.bar} bar gauge.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
    txt(20, 24, 'side on', 'gtv-svg-label'), svg('line', { x1: 10, y1: ground, x2: 310, y2: ground, class: 'gtv-ground' }),
    svg('path', { d: `M ${tx - flat} ${ground} A ${R} ${R} 0 1 1 ${tx + flat} ${ground} Z`, class: 'gtv-tire' }), svg('circle', { cx: tx, cy: tcy, r: R - 26, class: 'gtv-rim' }), svg('circle', { cx: tx, cy: tcy, r: 5, class: 'gtv-hub' }),
    arrow(tx, tcy - R - 40 + sag, tx, tcy - 12, 'gtv-arrow--load'), txt(tx + 8, tcy - R - 26 + sag, 'load'),
    svg('line', { x1: tx - flat, y1: ground + 10, x2: tx + flat, y2: ground + 10, class: 'gtv-dim' }), txt(tx, ground + 28, 'the patch, side on', 'gtv-svg-small gtv-mid'),
    txt(gx, gy - 12, 'from above: the footprint on a 1 cm grid', 'gtv-svg-label'), ...grid,
    svg('ellipse', { cx, cy, rx: Math.min(a, gw / 2 - 2), ry: b, class: 'gtv-foot' }), txt(gx, gy + gh + 22, 'each square is 1 cm × 1 cm', 'gtv-svg-small'));
}
function barsSvg(st) {
  const Wd = 640, Ht = 170, sc = SCALES[st.scale], kpa = st.bar * BAR_KPA, atm = AIR.valley, k = 300 / (260 + 100);   // the longest absolute bar (2.6 bar + the valley's air) ends at 625 of 640
  const ticks = []; for (let v = 0; v <= sc.max + 1e-9; v += sc.step) ticks.push([v * sc.f / (sc.max * sc.f), String(+v.toFixed(1))]);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw gtv-draw--bars', role: 'img', 'aria-label': `A pressure gauge with its scale in ${sc.name}, the needle on the tire's gauge pressure.${st.abs ? ' Beside it, a gauge bar and a longer absolute bar: the absolute adds the air outside.' : ' Beside it, the gauge bar.'}` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
    dial(110, 110, 80, kpa / (sc.max * sc.f), `gauge (${sc.name})`, ticks),
    txt(240, 40, 'gauge', 'gtv-svg-label'), svg('rect', { x: 330, y: 28, width: kpa * k, height: 18, class: 'gtv-bar' }),
    st.abs ? svg('g', null, txt(240, 90, 'absolute', 'gtv-svg-label'), svg('rect', { x: 330, y: 78, width: kpa * k, height: 18, class: 'gtv-bar' }), svg('rect', { x: 330 + kpa * k, y: 78, width: atm * k, height: 18, class: 'gtv-bar gtv-bar--air' }),
      txt(330, 118, 'the extra length: + the air outside (the valley)', 'gtv-svg-small')) : txt(240, 90, 'turn on “absolute” to add the air outside', 'gtv-svg-small'),
    txt(240, 150, 'bars have no numbers: compare their lengths', 'gtv-svg-small'));
}
export function patchBench(ctx) {
  const st = recall(ctx, 'patch', { load: Math.round(WT * REAR), bar: 1.8, scale: 'bar', abs: false }), out = el('div', { class: 'gtv-view' }), msg = live();
  const update = () => { put(out, patchSvg(st), barsSvg(st)); remember(ctx, 'patch', st); msg.textContent = say(`${st.load} N at ${st.bar} bar.${st.abs ? ' Absolute shown: the gauge plus the air outside.' : ''}`); };
  const Ls = sliderBox({ label: 'Load on the wheel (model value)', min: 300, max: 800, step: 1, value: st.load, unit: 'N', onInput: v => { st.load = v; update(); } });
  const Ps = sliderBox({ label: 'Gauge pressure (a number for the physics)', min: 1.2, max: 2.6, step: 0.05, value: st.bar, unit: 'bar', onInput: v => { st.bar = v; update(); } });
  const Ss = segs('The dial’s scale', Object.entries(SCALES).map(([k, s]) => ({ label: s.name, value: k })), st.scale, v => { st.scale = v; update(); });
  const As = toggle('Show absolute pressure', st.abs, on => { st.abs = on; update(); });
  const set = o => { Object.assign(st, o); Ls.set(st.load); Ps.set(st.bar); update(); };
  const node = tool('Patch bench',
    el('div', { class: 'gtv-ctl-row' }, preset(`Rear wheel: ${Math.round(WT * REAR)} N at 1.80 bar`, () => set({ load: Math.round(WT * REAR), bar: 1.8 })), preset(`Front wheel: ${Math.round(WT * FRONT)} N at 1.80 bar`, () => set({ load: Math.round(WT * FRONT), bar: 1.8 })), As.node),
    el('div', { class: 'gtv-ctl-grid' }, Ls.node, Ps.node), Ss, out, msg,
    description('Left, a tire side on: its bottom is flattened where it touches the ground, and a load arrow presses down on the hub. Right, the footprint seen from above, an oval drawn to scale on a grid of 1 centimetre squares: count the squares to estimate its area. The oval keeps the same width and grows longer as the patch grows. Below, a pressure gauge whose scale you can switch between kPa, bar and psi (round numbers only on the scale), and a gauge bar. Turn on “absolute” and a second bar adds the air outside to the gauge pressure. Lower the pressure or add load, and the footprint grows.'),
    modelLine('patch'), notes(SETUP_NOTE, MODEL_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 2: the brake bench
// A lever, the master piston, the hose and a caliper cut-away with two pistons a side. "Squeeze" moves the
// lever, the oil and the pistons (the pad's movement magnified 10 × on a travel strip). Arrow lengths grow with
// the square root of each force, so the finger and the pistons fit on one drawing; the hose's pressure bar is
// one height all along (Pascal). No numbers.
const STROKE_MM = 8;
function brakeSvg(st, t) {
  const Wd = 780, Ht = 320, push = st.finger * st.lever, pc = hydraulicForce(push, st.dm, st.dc), P = push / circleArea(st.dm);
  const fk = f => 2.2 * Math.sqrt(f), mw = 10 + st.dm * 1.6, cw = 10 + st.dc * 1.6, mx = 150, hoseY = 120, cx = 520;
  const leverA = -0.35 + 0.3 * t, lx = 70, ly = 80, LL = 120, ex = lx + LL * Math.cos(leverA + Math.PI / 2), ey = ly + LL * Math.sin(leverA + Math.PI / 2);
  const mShift = t * STROKE_MM * 3, pShift = t * pistonTravel(STROKE_MM, st.dm, st.dc, 4) * 3 * 10;
  const pBar = Math.min(90, 6 * Math.sqrt(P));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw', role: 'img', 'aria-label': say(`A brake cut-away: a lever with a ${st.lever} : 1 ratio and a ${st.finger} N squeeze, a ${st.dm} mm master piston, a hose, and a caliper with two ${st.dc} mm pistons on each side of the rotor. The pressure bar along the hose is the same height everywhere. The caliper pistons' arrows are ${pc > push ? 'longer' : 'shorter'} than the master piston's.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
    // lever and finger
    svg('line', { x1: lx, y1: ly, x2: ex, y2: ey, class: 'gtv-lever' }), svg('circle', { cx: lx, cy: ly, r: 5, class: 'gtv-hub' }), txt(lx - 10, ly - 12, 'pivot', 'gtv-svg-small gtv-end'),
    arrow(ex - fk(st.finger) - 6, ey, ex - 6, ey, 'gtv-arrow--push'), txt(ex - fk(st.finger) - 10, ey - 8, 'finger', 'gtv-svg-small gtv-end'),
    // master cylinder
    svg('rect', { x: mx, y: hoseY - mw / 2 - 4, width: 90, height: mw + 8, class: 'gtv-cyl' }), svg('rect', { x: mx + 4 + mShift, y: hoseY - mw / 2, width: 82 - mShift, height: mw, class: 'gtv-oil' }),
    svg('rect', { x: mx + mShift - 4, y: hoseY - mw / 2, width: 10, height: mw, class: 'gtv-piston' }), arrow(mx + mShift - 4 - fk(push), hoseY, mx + mShift - 6, hoseY, 'gtv-arrow--push'),
    txt(mx + 45, hoseY + mw / 2 + 22, 'master piston', 'gtv-svg-small gtv-mid'),
    // hose with the pressure bar
    svg('line', { x1: mx + 90, y1: hoseY, x2: cx - 40, y2: hoseY, class: 'gtv-hose' }),
    svg('rect', { x: mx + 96, y: hoseY - 14 - pBar, width: cx - 40 - mx - 102, height: pBar, class: 'gtv-pbar' }), txt(mx + 100, hoseY - 20 - pBar, 'oil pressure: the same height all along the hose', 'gtv-svg-small'),
    // caliper: rotor in the middle, two pistons each side
    svg('rect', { x: cx - 6, y: 150, width: 12, height: 120, class: 'gtv-rotor' }), txt(cx, 290, 'rotor', 'gtv-svg-small gtv-mid'),
    svg('line', { x1: cx - 40, y1: hoseY, x2: cx - 40, y2: 160, class: 'gtv-hose' }),
    ...[-1, 1].flatMap(side => [175, 235].map(y => { const px = cx + side * (24 + cw / 2 + 12 - pShift), padX = cx + side * (12 - pShift + 4);
      return svg('g', null, svg('rect', { x: cx + side * (30 + cw) - (side > 0 ? cw + 12 : 0) + (side > 0 ? 6 : -6), y: y - cw / 2 - 4, width: cw + 12, height: cw + 8, class: 'gtv-cyl' }),
        svg('rect', { x: px - cw / 2, y: y - cw / 2, width: cw, height: cw, class: 'gtv-piston' }),
        svg('rect', { x: side > 0 ? padX : padX - 8, y: y - 26, width: 8, height: 52, class: 'gtv-pad' }),
        arrow(px + side * (cw / 2 + fk(pc)), y, px + side * cw / 2, y, 'gtv-arrow--push')); })),
    txt(cx - 30, 140, 'caliper: two pistons a side', 'gtv-svg-small'),
    // travel strip
    txt(20, 236, 'travel (pads × 10)', 'gtv-svg-label'), txt(20, 258, 'master stroke', 'gtv-svg-small'), svg('rect', { x: 130, y: 248, width: STROKE_MM * 12, height: 12, class: 'gtv-bar gtv-bar--ghost' }), svg('rect', { x: 130, y: 248, width: Math.max(1, t * STROKE_MM * 12), height: 12, class: 'gtv-bar' }),
    txt(20, 284, 'each pad', 'gtv-svg-small'), svg('rect', { x: 130, y: 274, width: STROKE_MM * 12, height: 12, class: 'gtv-bar gtv-bar--ghost' }), svg('rect', { x: 130, y: 274, width: Math.max(1, t * pistonTravel(STROKE_MM, st.dm, st.dc, 4) * 10 * 12), height: 12, class: 'gtv-bar' }));
}
export function brakeBench(ctx) {
  const st = recall(ctx, 'brake', { finger: 100, lever: 4, dm: 9, dc: 18 }), out = el('div', { class: 'gtv-view' }), msg = live(), still = reducedMotion();
  let t = still ? 1 : 0, raf = 0;
  const draw = () => put(out, brakeSvg(st, t));
  const update = () => { draw(); remember(ctx, 'brake', st); const r = (st.dc / st.dm) ** 2; msg.textContent = say(`Finger ${st.finger} N, lever ${st.lever} : 1, master ${st.dm} mm, caliper ${st.dc} mm. Each caliper piston pushes ${r > 1 ? 'harder than' : 'no harder than'} the master piston, and moves ${r > 1 ? 'less' : 'no less'}.`); };
  const squeeze = () => {
    if (still) { t = 1; draw(); return; }
    cancelAnimationFrame(raf); let t0 = 0;
    const step = now => { if (!out.isConnected) return; if (!t0) t0 = now; const s = (now - t0) / 700; t = s < 1 ? s : s < 1.6 ? 1 : Math.max(0, 2.6 - s); draw(); if (s < 2.6) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  const Fs = sliderBox({ label: 'Finger force (model value)', min: 50, max: 150, step: 5, value: st.finger, unit: 'N', onInput: v => { st.finger = v; update(); } });
  const Ls = segs('Lever ratio', [3, 4, 5].map(n => ({ label: `${n} : 1`, value: n })), st.lever, v => { st.lever = v; update(); });
  const Ms = sliderBox({ label: 'Master piston', min: 8, max: 12, step: 1, value: st.dm, unit: 'mm', onInput: v => { st.dm = v; update(); } });
  const Cs = sliderBox({ label: 'Caliper piston', min: 14, max: 22, step: 1, value: st.dc, unit: 'mm', onInput: v => { st.dc = v; update(); } });
  const set = o => { Object.assign(st, o); Fs.set(st.finger); Ms.set(st.dm); Cs.set(st.dc); remark(Ls, `${st.lever} : 1`); update(); };
  const node = tool('Brake bench',
    el('div', { class: 'gtv-ctl-row' }, preset('The published sizes: 9 mm and 18 mm, lever 4 : 1, 100 N', () => set({ finger: 100, lever: 4, dm: 9, dc: 18 })), button('Squeeze', squeeze, 'ls-btn--primary')),
    el('div', { class: 'gtv-ctl-grid' }, Fs.node, Ms.node, Cs.node), Ls, out, msg,
    description('A brake cut away. Top left, the lever turns about its pivot; the finger’s arrow pushes it. The lever pushes the master piston into its cylinder of oil. A hose carries the oil to the caliper; above the hose, a bar shows the oil’s pressure, the same height all along (Pascal). In the caliper, two pistons on each side push the pads onto the rotor in the middle. Arrow lengths grow with each force (on a square-root scale, so all fit): the caliper pistons’ arrows are longer than the master piston’s when their pistons are bigger. “Squeeze” moves the lever, the oil and the pistons. Below, the travel strip: the master piston’s stroke, and each pad’s movement magnified ten times. Bigger caliper pistons or a smaller master piston mean more force and less pad travel. With reduced motion, the drawing shows the squeezed position.'),
    modelLine('brake'), notes(SETUP_NOTE, SIZES_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 3: the lift ride
// A mountain profile from the valley to the start, the cable car at the altitude set. Two unnumbered dials: the
// air outside and the tire's gauge (set in the valley to the model's setting). The absolute bar stays the same.
// A graph of NASA's model and the ρgh straight line from the valley; ticks every 20 kPa and 500 m only.
const pRho = h => AIR.valley - RHO_AIR * G * (h - H_VAL) / 1000;
function liftSvg(h) {
  const Wd = 640, Ht = 320, x0 = 30, y0 = 280, k = 230 / (H_TOP - H_VAL + 300), X = hh => x0 + (hh - H_VAL) / (H_TOP - H_VAL) * 330, Y = hh => y0 - (hh - H_VAL + 50) * k;
  const ridge = [[H_VAL, 0], [1200, 0.18], [H_MID, 0.45], [2600, 0.75], [H_TOP, 1]].map(([hh, f]) => [x0 + f * 330, Y(hh)]);
  const car = [X(h), Y(h) - 10], pOut = nasaPressure(h), gauge = gaugeAfterMove(SET, AIR.valley, pOut);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw', role: 'img', 'aria-label': `A mountain from the valley to the glacier start, with the cable car ${h <= H_VAL + 1 ? 'in the valley' : h >= H_TOP - 1 ? 'at the start' : 'part way up'}. The outside-air dial is ${h > H_VAL + 1 ? 'lower' : 'at its valley reading'}; the tire gauge dial is ${h > H_VAL + 1 ? 'higher than its valley setting' : 'at its valley setting'}; the absolute bar stays the same.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
    svg('polygon', { points: [[x0 - 10, y0 + 20], ...ridge, [x0 + 350, Y(H_TOP)], [x0 + 350, y0 + 20]].map(p => p.join(',')).join(' '), class: 'gtv-mountain' }),
    svg('polygon', { points: `${x0 + 300},${Y(H_TOP) + 6} ${x0 + 330},${Y(H_TOP)} ${x0 + 350},${Y(H_TOP) + 4} ${x0 + 350},${Y(H_TOP) + 26} ${x0 + 290},${Y(H_TOP) + 30}`, class: 'gtv-glacier' }),
    svg('line', { x1: X(H_VAL), y1: Y(H_VAL) - 30, x2: X(H_TOP), y2: Y(H_TOP) - 30, class: 'gtv-cable' }),
    svg('rect', { x: car[0] - 14, y: Y(h) - 30 - 4 + (car[1] - Y(h) + 10) * 0, width: 28, height: 20, rx: 4, class: 'gtv-car' }),
    txt(X(H_VAL), y0 + 16, 'valley', 'gtv-svg-small gtv-mid'), txt(X(H_MID), Y(H_MID) + 24, 'mid-station', 'gtv-svg-small gtv-mid'), txt(X(H_TOP) - 10, Y(H_TOP) - 40, 'start (glacier)', 'gtv-svg-small gtv-end'),
    dial(450, 90, 60, (pOut - 60) / 50, 'air outside'), dial(570, 90, 60, (gauge - 150) / 90, 'tire gauge'),
    txt(450, 130, h > H_VAL + 1 ? '↓ lower than in the valley' : 'as in the valley', 'gtv-svg-small gtv-mid'), txt(570, 130, h > H_VAL + 1 ? '↑ higher than set' : 'as set', 'gtv-svg-small gtv-mid'),
    txt(400, 178, 'absolute, inside the tire', 'gtv-svg-label'), svg('rect', { x: 400, y: 186, width: 210, height: 16, class: 'gtv-bar' }), txt(400, 220, 'stays the same: the tire is sealed', 'gtv-svg-small'));
}
function graphSvg(h) {
  const Wd = 640, Ht = 230, gx = 60, gy = 20, gw = 540, gh = 160, hx = hh => gx + (hh - 500) / 3000 * gw, py = p => gy + gh - (p - 60) / 50 * gh;
  const curve = [], line = []; for (let hh = H_VAL; hh <= H_TOP + 1; hh += 30) { curve.push(`${hx(hh)},${py(nasaPressure(hh))}`); line.push(`${hx(hh)},${py(pRho(hh))}`); }
  const ticksX = [500, 1000, 1500, 2000, 2500, 3000, 3500].map(hh => svg('g', null, svg('line', { x1: hx(hh), y1: gy + gh, x2: hx(hh), y2: gy + gh + 5, class: 'gtv-axis' }), txt(hx(hh), gy + gh + 18, String(hh), 'gtv-svg-tiny gtv-mid')));
  const ticksY = [60, 80, 100].map(p => svg('g', null, svg('line', { x1: gx, y1: py(p), x2: gx + gw, y2: py(p), class: 'gtv-grid' }), txt(gx - 8, py(p) + 4, String(p), 'gtv-svg-tiny gtv-end')));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw gtv-draw--graph', role: 'img', 'aria-label': 'A graph of air pressure against altitude: NASA’s model curves gently down; the ρgh straight line from the valley starts on it and falls more steeply, parting from it as the altitude grows. A marker shows the cable car’s altitude on both.' },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }), ...ticksY, ...ticksX,
    svg('line', { x1: gx, y1: gy + gh, x2: gx + gw, y2: gy + gh, class: 'gtv-axis' }), svg('line', { x1: gx, y1: gy, x2: gx, y2: gy + gh, class: 'gtv-axis' }),
    txt(gx + gw, gy + gh + 34, 'altitude (m)', 'gtv-svg-small gtv-end'), txt(10, 14, 'air pressure (kPa)', 'gtv-svg-small'),
    svg('polyline', { points: curve.join(' '), class: 'gtv-curve' }), svg('polyline', { points: line.join(' '), class: 'gtv-curve gtv-curve--rho' }),
    txt(hx(2800), py(nasaPressure(2800)) - 10, 'NASA’s model', 'gtv-svg-label'), txt(hx(1000), py(pRho(1000)) + 46, 'ρgh line (dashed)', 'gtv-svg-label'),
    svg('line', { x1: hx(h), y1: gy, x2: hx(h), y2: gy + gh, class: 'gtv-marker' }), svg('circle', { cx: hx(h), cy: py(nasaPressure(h)), r: 5, class: 'gtv-dot' }), svg('rect', { x: hx(h) - 4, y: py(pRho(h)) - 4, width: 8, height: 8, class: 'gtv-dot' }));
}
export function liftRide(ctx) {
  const st = recall(ctx, 'lift', { h: H_VAL }), out = el('div', { class: 'gtv-view gtv-view--drag' }), msg = live();
  const update = () => { put(out, liftSvg(st.h), graphSvg(st.h)); remember(ctx, 'lift', st); msg.textContent = st.h <= H_VAL ? 'In the valley: the gauge reads its setting.' : `At ${st.h} metres: the air outside is lower, so the gauge reads higher.`; };
  const Hs = sliderBox({ label: 'Cable car altitude', min: H_VAL, max: H_TOP, step: 10, value: st.h, unit: 'm', onInput: v => { st.h = v; update(); } });
  // Arrow keys move the car 100 m at a time (B3).
  Hs.input.addEventListener('keydown', e => { const d = { ArrowRight: 100, ArrowUp: 100, ArrowLeft: -100, ArrowDown: -100 }[e.key]; if (d === undefined) return; e.preventDefault(); st.h = Math.min(H_TOP, Math.max(H_VAL, st.h + d)); Hs.set(st.h); update(); });
  // Drag on the mountain: the car follows.
  out.addEventListener('pointerdown', e => {
    const s = out.querySelector('svg'); if (!s) return;
    const move = ev => { const r = s.getBoundingClientRect(), x = (ev.clientX - r.left) * 640 / r.width; if (x > 380) return; const hh = Math.round((H_VAL + (x - 30) / 330 * (H_TOP - H_VAL)) / 10) * 10; st.h = Math.min(H_TOP, Math.max(H_VAL, hh)); Hs.set(st.h); update(); };
    move(e); const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });
  const set = h => { st.h = h; Hs.set(h); update(); };
  const node = tool('Lift ride',
    el('div', { class: 'gtv-ctl-row' }, preset('Valley', () => set(H_VAL)), preset('Mid-station', () => set(H_MID)), preset('Start', () => set(H_TOP))),
    Hs.node, out, msg,
    description('A mountain side on, from the valley at the bottom left to the glacier start at the top right, with the mid-station between. A cable car rides the cable to the altitude you set (drag on the mountain, or use the slider: the arrow keys move it 100 metres). Two dials with no numbers: the air outside, which goes lower as the car climbs, and the tire’s gauge, set in the valley, which goes higher. Under them, the absolute pressure inside the tire is a bar that stays the same. Below, a graph of air pressure against altitude, with grid lines every 20 kPa and every 500 metres: NASA’s model is a gentle curve; the ρgh line, a straight dashed line from the valley, falls more steeply and parts from the curve as the car climbs, because the air thins.'),
    modelLine('lift'), notes(SETUP_NOTE, MODEL_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 3: the parts box
// Pick a part; weigh it in air, then lowered into water: the spring scale shows the reading (the given data).
const PARTS = { a: { label: 'Bolt A', air: BOLTS.ti.air, water: BOLTS.ti.water }, b: { label: 'Bolt B', air: BOLTS.fe.air, water: BOLTS.fe.water }, s: { label: 'Spacer', air: SPACER.m, water: SPACER.m - SPACER.V } };
const grams = v => `${v.toFixed(2)} g`;
function scaleSvg(st) {
  const p = PARTS[st.part], wet = st.where === 'water', Wd = 640, Ht = 280, cx = 220, hook = 40, stretch = (wet ? p.water : p.air) / 160 * 60, py = hook + 70 + stretch, reading = st.where ? grams(wet ? p.water : p.air) : '—';
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw', role: 'img', 'aria-label': `A spring scale holding ${p.label.toLowerCase()} ${wet ? 'lowered into a beaker of water' : st.where ? 'in air' : 'not yet weighed'}. The scale reads ${st.where ? reading : 'nothing yet'}.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
    svg('line', { x1: cx - 60, y1: hook - 20, x2: cx + 60, y2: hook - 20, class: 'gtv-ground' }), svg('rect', { x: cx - 18, y: hook - 20, width: 36, height: 60, rx: 6, class: 'gtv-cyl' }),
    svg('polyline', { points: Array.from({ length: 9 }, (_, i) => `${cx + (i % 2 ? 8 : -8)},${hook + 40 + i * (20 + stretch) / 8}`).join(' '), class: 'gtv-spring' }),
    svg('line', { x1: cx, y1: hook + 60 + stretch, x2: cx, y2: py, class: 'gtv-spring' }),
    svg('rect', { x: cx - 12, y: py, width: 24, height: 40, rx: 3, class: 'gtv-part' }), txt(cx + 22, py + 24, p.label.toLowerCase()),
    svg('path', { d: `M ${cx - 70} 150 L ${cx - 70} 260 L ${cx + 70} 260 L ${cx + 70} 150`, class: 'gtv-beaker' }),
    svg('rect', { x: cx - 68, y: wet ? 170 : 200, width: 136, height: wet ? 88 : 58, class: 'gtv-water' }), txt(cx + 76, 250, 'water'),
    svg('rect', { x: 380, y: 60, width: 220, height: 70, rx: 8, class: 'gtv-readout' }), txt(394, 84, 'the scale reads', 'gtv-svg-small'), txt(394, 116, reading, 'gtv-svg-big'),
    txt(380, 160, st.where === 'water' ? 'hanging in water' : st.where === 'air' ? 'in air' : 'weigh it first', 'gtv-svg-label'));
}
export function partsBox(ctx) {
  const st = recall(ctx, 'parts', { part: 'a', where: null }), out = el('div', { class: 'gtv-view' }), msg = live();
  const update = () => { put(out, scaleSvg(st)); remember(ctx, 'parts', st); const p = PARTS[st.part]; msg.textContent = st.where ? `${p.label}, ${st.where === 'water' ? 'in water' : 'in air'}: the scale reads ${grams(st.where === 'water' ? p.water : p.air)}.` : `${p.label}: not weighed yet.`; };
  const Ps = segs('Pick a part', Object.entries(PARTS).map(([k, p]) => ({ label: p.label, value: k })), st.part, v => { st.part = v; st.where = null; update(); });
  const node = tool('Parts box',
    Ps, el('div', { class: 'gtv-ctl-row' }, button('Weigh in air', () => { st.where = 'air'; update(); }, 'ls-btn--quiet'), button('Lower into water', () => { st.where = 'water'; update(); }, 'ls-btn--quiet')), out, msg,
    description('A spring scale hangs from a bar, holding the part you pick. Below it, a beaker of water. “Weigh in air” shows the scale’s reading with the part in air; “lower into water” lowers it into the beaker, the water rises, and the scale reads less, because the water pushes up on the part. The two readings are the given data; the volume and the density are yours to work out.'),
    modelLine('parts'), notes(SIZES_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 4: the damper bench
// A damper cut away: the piston and its ports, oil moving slowly above the piston and fast through the ports
// (slowed for the screen, not to scale); an illustrative force bar; a pipe that narrows, with two pressure tubes.
const D_PIST = 16;
const portRatio = n => circleArea(D_PIST) / (n * circleArea(D_PORT));
// The illustrative force bar, 0–1: longer for a faster shaft, thicker oil and FEWER open ports (F10: the smaller the
// way through, the harder it resists). Its shape is not a measurement.
export const damperForce = st => Math.min(1, (st.thick ? 1.6 : 1) * (st.v / 3) * Math.sqrt(portRatio(st.ports) / portRatio(4)) * 0.42 + 0.04);
function damperSvg(st, phase, still) {
  const Wd = 640, Ht = 320, cx = 150, top = 30, bot = 290, pw = 170, py = 170, r = portRatio(st.ports), slow = Math.min(1, st.v / 3);
  const ports = [-60, -20, 20, 60].map((dx, i) => ({ x: cx + dx, open: i < st.ports }));
  const dots = []; for (let i = 0; i < 12; i++) { const yy = top + 20 + ((i * 11 + phase * 10 * slow) % 120); dots.push(svg('circle', { cx: cx - 70 + (i % 6) * 28, cy: yy, r: 3, class: 'gtv-oil-dot' })); }
  const jets = ports.filter(p => p.open).flatMap(p => [0, 1, 2].map(j => svg('circle', { cx: p.x, cy: py + 4 + ((j * 30 + phase * Math.min(120, 10 * slow * r / 4)) % 90), r: 3, class: 'gtv-oil-dot gtv-oil-dot--fast' })));
  const force = damperForce(st), sp = 1 / Math.max(1, 1 + st.v * 2);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gtv-draw', role: 'img', 'aria-label': say(`A damper cut away, its piston pushed down at ${st.v} m/s with ${st.ports} of its 4 ports open and ${st.thick ? 'thick' : 'thin'} oil. The oil above the piston moves slowly; in the open ports it moves much faster. An illustrative force bar, and a pipe that narrows: the pressure tube over the narrow part is lower.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gtv-bg' }),
    svg('rect', { x: cx - pw / 2 - 6, y: top, width: pw + 12, height: bot - top, class: 'gtv-cyl' }), svg('rect', { x: cx - pw / 2, y: top + 4, width: pw, height: bot - top - 8, class: st.thick ? 'gtv-oil gtv-oil--thick' : 'gtv-oil' }),
    ...dots,
    svg('rect', { x: cx - pw / 2, y: py - 12, width: pw, height: 24, class: 'gtv-piston' }), svg('rect', { x: cx - 8, y: 4, width: 16, height: py - 16, class: 'gtv-shaft' }),
    ...ports.map(p => p.open ? svg('rect', { x: p.x - 3, y: py - 12, width: 6, height: 24, class: 'gtv-port' }) : txt(p.x, py + 5, '✕', 'gtv-svg-small gtv-mid')), ...jets,
    arrow(cx + pw / 2 + 24, py - 40, cx + pw / 2 + 24, py - 40 + 12 + 30 * slow, 'gtv-arrow--push'), txt(cx + pw / 2 + 30, py - 44, 'shaft', 'gtv-svg-small'),
    still ? arrow(cx - 60, py + 30, cx - 60, py + 30 + Math.min(110, 12 + 30 * slow * r / 28), 'gtv-arrow--fast') : null, still ? txt(cx - 52, py + 60, 'oil in the ports: fast', 'gtv-svg-small') : null,
    txt(cx - pw / 2, bot + 20, `${st.ports} of 4 ports open (✕ closed)`, 'gtv-svg-small'),
    // force bar (illustrative)
    txt(330, 40, 'damping force (illustrative)', 'gtv-svg-label'), svg('rect', { x: 330, y: 50, width: 280, height: 16, class: 'gtv-bar gtv-bar--ghost' }), svg('rect', { x: 330, y: 50, width: Math.max(2, 280 * force), height: 16, class: 'gtv-bar' }),
    txt(330, 84, 'F10 says the force rises with speed; the bar’s shape is not measured', 'gtv-svg-tiny'),
    // Bernoulli panel
    txt(330, 130, 'a pipe that narrows (Bernoulli)', 'gtv-svg-label'),
    svg('path', { d: 'M 330 200 L 430 200 L 470 214 L 540 214 L 580 200 L 620 200 L 620 260 L 580 260 L 540 246 L 470 246 L 430 260 L 330 260 Z', class: 'gtv-pipe' }),
    svg('rect', { x: 370, y: 140, width: 14, height: 60, class: 'gtv-tube' }), svg('rect', { x: 498, y: 140, width: 14, height: 74, class: 'gtv-tube' }),
    svg('rect', { x: 372, y: 200 - 50, width: 10, height: 50, class: 'gtv-water' }), svg('rect', { x: 500, y: 214 - 64 * sp * 0.8, width: 10, height: 64 * sp * 0.8, class: 'gtv-water' }),
    arrow(340, 230, 400, 230, 'gtv-arrow--thin', 7), arrow(470, 230, 470 + 40 + 40 * slow, 230, 'gtv-arrow--fast', 7),
    txt(340, 284, 'slower flow: higher', 'gtv-svg-small'), txt(470, 284, 'faster flow: lower', 'gtv-svg-small'));
}
export function damperBench(ctx) {
  const st = recall(ctx, 'damper', { v: 0.2, ports: 4, thick: false }), out = el('div', { class: 'gtv-view' }), msg = live(), still = reducedMotion();
  let phase = 0, raf = 0, last = 0, playing = !still;
  const draw = () => put(out, damperSvg(st, phase, still));
  const tick = now => { if (!out.isConnected && last) { raf = 0; return; } const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; phase += dt * 4; draw(); raf = playing ? requestAnimationFrame(tick) : 0; };
  const pause = button('Pause the motion', () => { playing = !playing; pause.textContent = playing ? 'Pause the motion' : 'Play the motion'; pause.setAttribute('aria-pressed', String(!playing)); last = 0; if (playing && !raf) raf = requestAnimationFrame(tick); }, 'ls-btn--quiet gtv-toggle');
  const update = () => { if (!playing || still) draw(); remember(ctx, 'damper', st); msg.textContent = say(`Shaft ${st.v} m/s, ${st.ports} port${st.ports > 1 ? 's' : ''} open, ${st.thick ? 'thick' : 'thin'} oil. ${st.ports < 4 ? 'Fewer ports: the oil goes faster through the rest.' : 'All four ports share the flow.'}`); };
  const Vs = sliderBox({ label: 'Shaft speed (model)', min: 0.1, max: 3.0, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const Ps = segs('Ports open', [1, 2, 3, 4].map(n => ({ label: String(n), value: n })), st.ports, v => { st.ports = v; update(); });
  const Os = segs('Oil', [{ label: 'thin', value: false }, { label: 'thick', value: true }], st.thick, v => { st.thick = v; update(); });
  const set = o => { Object.assign(st, o); Vs.set(st.v); remark(Ps, String(st.ports)); update(); };
  const node = tool('Damper bench',
    el('div', { class: 'gtv-ctl-row' }, preset('Slow push: 0.2 m/s', () => set({ v: 0.2, ports: 4 })), preset('Hard hit: 2 m/s', () => set({ v: 2.0, ports: 4 })), still ? null : pause),
    Vs.node, el('div', { class: 'gtv-ctl-grid' }, Ps, Os), out, msg,
    description('A damper cut away: a cylinder of oil, a shaft pushing a piston down, and four small ports through the piston; closed ports are marked with a cross. Dots in the oil move slowly above the piston and much faster through the open ports (slowed for the screen, not to scale). Fewer ports or a faster shaft make the port dots faster. To the right, a damping-force bar, which is illustrative: the source says the force rises with speed, not by how much. A faster shaft, fewer open ports or thicker oil make it longer. Last, a pipe that narrows, with two pressure tubes: the water stands lower over the narrow part, where the flow is faster (Bernoulli). With reduced motion the dots are still and arrows show the speeds.'),
    modelLine('damper'), notes(SETUP_NOTE, SIZES_NOTE));
  draw(); update();
  if (playing) raf = requestAnimationFrame(tick);
  return node;
}
