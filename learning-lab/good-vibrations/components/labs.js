// Good Vibrations: the benches (spec B3, B5). Every drawing comes from the model
// (logic/model.js, through the kit's waves.js), and no graded answer reads a
// drawn position. No bench prints a number a question asks for: traces, bars,
// rulers, curves and wavefronts carry gridlines or ticks, never value labels;
// sliders show only what the student sets. The kit's plot.js and energybars.js
// print values on their axes and bars, so the benches draw their own unlabelled
// SVG instead (a recorded deviation from B2). The art is the lab's own line
// drawing (a fork on a test stand, a wheel over bumps, a spoke between hub and
// rim, a hub ratchet with pawls, a rider passing a listener); no photos, no
// logos, no brands. Damping types, harmonics and wavefronts are told apart by
// line style and words, never colour alone. Controls work by keyboard
// (buttons, native sliders with typed boxes, radio groups) and are built once;
// only the drawing redraws, so focus stays put. Moving benches run only when a
// button is pressed, for a few seconds; under reduced motion the end state, an
// envelope or side-by-side frames are drawn instead. "Hear it" is optional,
// press-only, one second, quiet, stoppable, at most 2,000 Hz and silent while
// Lock In plays. Settings are kept in the lab's progress (getData / setData).

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { MODEL_LINES, LEAVES_OUT, RIDING_NOTE, SOUND_NOTE, MECHANIC_NOTE, TRUING_NOTE, HEAR_NOTE, M_FRONT, K_FORK, TRAVEL_MM, X_BOUNCE, KEEP, D_BUMP, M_HEAVY, K_STIFF,
  L_SPOKE, T_SPOKE, MU_SPOKE, CIRC, V_COAST, V_FAST, I_HUB, V_SOUND, FORK, period, positionAt, velocityAt, accelerationAt, staticCompression,
  drivingFrequency, drivenAmplitude, stringWaveSpeed, harmonicFrequency, superpose, turnsPerSecond, clickFrequency, decibels } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'gv-notes' }, ts.map(t => el('p', { class: 'ls-small gv-note' }, voice(t))));
export const modelLine = key => el('div', null, el('p', { class: 'ls-small gv-model' }, el('b', null, 'Model: '), voice(MODEL_LINES[key])), el('p', { class: 'ls-small gv-leaves' }, voice(LEAVES_OUT)));
const details = (summary, ...kids) => el('details', { class: 'ms-explain gv-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'gv-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'gv-live ls-sr', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet gv-preset');
const segLabel = t => el('p', { class: 'ls-small gv-seg-label', 'aria-hidden': 'true' }, t);
// A slider with a typed box beside it. The box takes exact values; the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input gv-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? ' ' + o.unit : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s,]/g, '')); if (isFinite(raw)) { const st = o.step || 0.01, v = +(Math.round(Math.min(o.max, Math.max(o.min, raw)) / st) * st).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'gv-sliderbox' }, s.node, box), set: exact, input: s.input };
}
const remark = (seg, label) => seg.querySelectorAll('[role=radio]').forEach(b => { const on = b.textContent === label; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 2) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'gv-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
export const txt = (x, y, t, cls = 'gv-svg-small', extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, t);
const bg = (Wd, Ht) => svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'gv-bg' });
const path = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
// Run a short animation: f goes 0 → 1 over dur ms; under reduced motion the end state is drawn at once.
function runner(out, still) {
  let raf = 0;
  return (dur, draw, done) => {
    cancelAnimationFrame(raf);
    if (still) { draw(1); if (done) done(); return; }
    let t0 = 0;
    const step = now => { if (!out.isConnected) return; if (!t0) t0 = now; const f = Math.min(1, (now - t0) / dur); draw(f); if (f < 1) raf = requestAnimationFrame(step); else if (done) done(); };
    raf = requestAnimationFrame(step);
  };
}
// A zigzag coil from (x, y1) to (x, y2).
function coil(x, y1, y2, turns = 7, w = 14) {
  const pts = [[x, y1]], n = turns * 2;
  for (let i = 1; i < n; i++) pts.push([x + (i % 2 ? w : -w), y1 + (y2 - y1) * i / n]);
  pts.push([x, y2]);
  return svg('path', { d: path(pts), class: 'gv-coil' });
}

// ---------------------------------------------------------------- "Hear it" (B3): optional, press-only, 1 s, quiet, stoppable
export const MAX_HEAR_HZ = 2000;
export const playable = f => isFinite(f) && f >= 20 && f <= MAX_HEAR_HZ;
export const lockInPlaying = () => { try { const s = window.MathleteLockIn && window.MathleteLockIn.state().status; return s === 'playing' || s === 'starting'; } catch (e) { return false; } };
function hearIt(getFreq, wave, what) {
  let ac = null, timer = 0;
  const msg = el('p', { class: 'ls-small gv-hear-msg', 'aria-live': 'polite' });
  const stop = () => { clearTimeout(timer); if (ac) { const c = ac; ac = null; try { c.close(); } catch (e) { /* already closed */ } } b.textContent = 'Hear it'; b.setAttribute('aria-pressed', 'false'); };
  const start = () => {
    const f = getFreq();
    if (lockInPlaying()) { msg.textContent = 'Lock In is playing, so Hear it stays quiet. Stop the music first if you want to listen.'; return; }
    if (!playable(f)) { msg.textContent = f > MAX_HEAR_HZ ? 'That one is above 2,000 hertz, so it isn’t played.' : 'That one is below 20 hertz, too low to hear as a note, so it isn’t played. Try a faster speed.'; return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { msg.textContent = 'This browser can’t play the sound here. Every question works without it.'; return; }
    ac = new AC();
    const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime;
    o.type = wave; o.frequency.value = f;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.04, t0 + 0.03); g.gain.setValueAtTime(0.04, t0 + 0.95); g.gain.linearRampToValueAtTime(0, t0 + 1);
    o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + 1.02);
    b.textContent = 'Stop'; b.setAttribute('aria-pressed', 'true'); msg.textContent = `Playing ${what} for one second.`;
    timer = setTimeout(stop, 1100);
  };
  const b = button('Hear it', () => (ac ? stop() : start()), 'ls-btn--quiet gv-hear', { 'aria-pressed': 'false' });
  return el('div', { class: 'gv-hear-box', role: 'group', 'aria-label': 'Hear it (optional)' }, b, el('div', null, el('p', { class: 'ls-small gv-note' }, HEAR_NOTE), el('p', { class: 'ls-small gv-note' }, SOUND_NOTE), msg));
}

// ================================================================ Lesson 1: the bounce bench
// The front of the test bike on a stand: a mass on a coil. "Let go" releases it from the push (no damping). Three
// stacked traces (position, velocity, acceleration) draw as it moves over a fixed 2-second window, with gridlines every
// 0.25 s and no values; each trace's scale is fixed across the sliders' ranges, so a deeper push draws a taller trace.
// An energy strip splits spring and motion shares. The sag view: the bike at rest, a ruler ticked every 20 mm.
export const TRACE_SPAN = 2.0, SLOW = 3;                         // seconds of model time shown; drawn 3 times slower
const XMAX = 0.040, VMAX = XMAX * Math.sqrt(16000 / 30), AMAX = 16000 * XMAX / 30;
export function bounceAt(k, m, pushMm, t) {
  const X = pushMm / 1000, T = period(m, k), x = positionAt(X, T, t);
  return { x, v: velocityAt(X, T, t), a: accelerationAt(X, T, t), spring: X ? (x * x) / (X * X) : 0, T };
}
function bounceSvg(st, f) {
  const Wd = 640, Ht = 380, tNow = f * TRACE_SPAN, now = bounceAt(st.k, st.m, st.push, tNow), gx = 230, gw = 390;
  const rows = [['position', 70, s => -s.x / XMAX], ['velocity', 170, s => -s.v / VMAX], ['acceleration', 270, s => -s.a / AMAX]];
  const grid = [];
  for (let s = 0; s <= TRACE_SPAN + 1e-9; s += 0.25) grid.push(svg('line', { x1: gx + s / TRACE_SPAN * gw, y1: 30, x2: gx + s / TRACE_SPAN * gw, y2: 310, class: 'gv-grid' }));
  const traces = rows.map(([name, yc, val]) => {
    const pts = []; for (let i = 0; i <= 240 * f; i++) { const t = i / 240 * TRACE_SPAN; pts.push([gx + t / TRACE_SPAN * gw, yc - 36 * val(bounceAt(st.k, st.m, st.push, t))]); }
    return svg('g', null, svg('line', { x1: gx, y1: yc, x2: gx + gw, y2: yc, class: 'gv-axis' }), svg('line', { x1: gx, y1: yc - 40, x2: gx + gw, y2: yc - 40, class: 'gv-grid' }), svg('line', { x1: gx, y1: yc + 40, x2: gx + gw, y2: yc + 40, class: 'gv-grid' }),
      txt(gx + 4, yc - 44, name, 'gv-svg-small'), pts.length > 1 ? svg('path', { d: path(pts), class: 'gv-curve' }) : null);
  });
  const yMass = 120 + now.x * 1000 * 1.4, spring = now.spring, W = 390;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': `The fork on its stand, ${f === 0 ? 'pushed down and held' : f < 1 ? 'bouncing' : 'still bouncing at the end of the window'}. Three traces: position, velocity and acceleration, each a wave. Velocity peaks where position crosses the middle; acceleration is biggest at the ends and points back toward the middle. The energy strip is ${spring > 0.9 ? 'nearly all spring' : spring < 0.1 ? 'nearly all motion' : 'part spring, part motion'}. No values are printed.` },
    bg(Wd, Ht),
    svg('rect', { x: 40, y: 318, width: 140, height: 10, class: 'gv-stand' }), svg('rect', { x: 92, y: 230, width: 36, height: 88, rx: 4, class: 'gv-leg' }),
    svg('line', { x1: 30, y1: 120, x2: 190, y2: 120, class: 'gv-rest' }), txt(30, 112, 'rest', 'gv-svg-tiny'),
    coil(110, yMass + 30, 232), svg('rect', { x: 70, y: yMass - 22, width: 80, height: 52, rx: 6, class: 'gv-mass' }), txt(110, yMass + 9, 'front', 'gv-svg-small gv-mid gv-on-mass'),
    txt(110, 350, 'the test bike’s front', 'gv-svg-small gv-mid'), txt(110, 366, 'on a stand (no damping)', 'gv-svg-tiny gv-mid'),
    ...grid, ...traces, txt(gx + gw, 326, 'time →', 'gv-svg-small gv-end'),
    txt(gx, 344, 'energy:', 'gv-svg-small'), svg('rect', { x: gx, y: 352, width: Math.max(1, W * spring), height: 16, class: 'gv-bar gv-bar--spring' }), svg('rect', { x: gx + W * spring, y: 352, width: Math.max(1, W * (1 - spring)), height: 16, class: 'gv-bar gv-bar--motion' }),
    txt(gx + 60, 344, 'spring (outlined)', 'gv-svg-tiny'), txt(gx + gw, 344, 'motion (solid)', 'gv-svg-tiny gv-end'));
}
function sagSvg(st) {
  const Wd = 640, Ht = 300, sag = staticCompression(st.m, st.k) * 1000, px = 1.5, top = 40, rx = 360;
  const ticks = []; for (let mm = 0; mm <= TRAVEL_MM; mm += 20) ticks.push(svg('line', { x1: rx, y1: top + mm * px, x2: rx + (mm % 80 === 0 ? 22 : 14), y2: top + mm * px, class: 'gv-tick' }));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': `The bike at rest under the front mass. The fork has sunk into its travel; a ruler beside the travel has a tick every 20 millimetres and no numbers. The sag mark sits ${sag < TRAVEL_MM / 4 ? 'in the first quarter' : sag < TRAVEL_MM / 2 ? 'in the second quarter' : 'past halfway'} of the travel.` },
    bg(Wd, Ht),
    svg('rect', { x: 200, y: top, width: 40, height: TRAVEL_MM * px, rx: 4, class: 'gv-leg gv-leg--ghost' }), svg('rect', { x: 205, y: top + sag * px, width: 30, height: (TRAVEL_MM - sag) * px, rx: 4, class: 'gv-leg' }),
    svg('rect', { x: 180, y: top + sag * px - 34, width: 80, height: 30, rx: 6, class: 'gv-mass' }), txt(220, top + sag * px - 14, 'front', 'gv-svg-small gv-mid gv-on-mass'),
    svg('line', { x1: rx, y1: top, x2: rx, y2: top + TRAVEL_MM * px, class: 'gv-axis' }), ...ticks,
    txt(rx + 28, top + 4, 'top of the travel', 'gv-svg-small'), txt(rx + 28, top + TRAVEL_MM * px + 4, 'bottom of the travel', 'gv-svg-small'),
    svg('line', { x1: 250, y1: top + sag * px, x2: rx + 30, y2: top + sag * px, class: 'gv-mark' }), txt(rx + 28, top + sag * px + 18, '← sag: sunk this far at rest', 'gv-svg-small'),
    txt(20, Ht - 12, 'ruler: a tick every 20 mm · no numbers', 'gv-svg-tiny'));
}
export function bounceBench(ctx) {
  const st = recall(ctx, 'bounce', { k: K_FORK, m: M_FRONT, push: X_BOUNCE * 1000, view: 'bounce' }), out = el('div', { class: 'gv-view' }), msg = live(), still = reducedMotion(), run = runner(out, still);
  let f = 0;
  const draw = () => put(out, st.view === 'sag' ? sagSvg(st) : bounceSvg(st, f));
  const update = () => { f = still ? 1 : 0; draw(); remember(ctx, 'bounce', st); };
  const letGo = () => { if (st.view !== 'bounce') return; run(TRACE_SPAN * SLOW * 1000, ff => { f = ff; draw(); }, () => { msg.textContent = 'Let go: the traces show two seconds of the bounce. Compare their spacing and height as you change the sliders.'; }); };
  const Ks = sliderBox({ label: 'Spring rate (model)', min: 6000, max: 16000, step: 500, value: st.k, unit: 'N/m', onInput: v => { st.k = v; update(); } });
  const Ms = sliderBox({ label: 'Front mass (model value)', min: 30, max: 60, step: 1, value: st.m, unit: 'kg', onInput: v => { st.m = v; update(); } });
  const Ps = sliderBox({ label: 'How far to push down', min: 10, max: 40, step: 1, value: st.push, unit: 'mm', onInput: v => { st.push = v; update(); } });
  const set = o => { Object.assign(st, o); Ks.set(st.k); Ms.set(st.m); Ps.set(st.push); update(); };
  const goBtn = button('Let go', letGo, 'ls-btn--primary');
  const Vs = segs('View', [{ label: 'Bounce', value: 'bounce' }, { label: 'Sag at rest', value: 'sag' }], st.view, v => { st.view = v; goBtn.disabled = v !== 'bounce'; update(); });
  goBtn.disabled = st.view !== 'bounce';
  const node = tool('Bounce bench',
    el('div', { class: 'gv-ctl-row' }, preset('The test bike', () => set({ k: K_FORK, m: M_FRONT, push: X_BOUNCE * 1000 })), preset('Heavier front', () => set({ m: M_HEAVY })), preset('Stiffer spring', () => set({ k: K_STIFF }))),
    el('div', { class: 'gv-ctl-grid' }, Ks.node, Ms.node, Ps.node), el('div', { class: 'gv-ctl-row' }, Vs, goBtn), out, msg,
    description('Left, the front of the test bike on a stand: a block for the front’s mass sitting on a coil spring, with a dashed line at its rest position. Press “Let go” (or Space on the button) and it bounces with no damping, drawn three times slower than real. Right, three stacked traces over the same two seconds, with gridlines every quarter second and no values: position, velocity and acceleration. Each is a smooth wave. Velocity is biggest where position crosses the middle line; acceleration is biggest at the top and bottom of the position trace, on the opposite side, pointing back toward the middle. Below, an energy strip: outlined for the spring’s share, solid for the motion’s; it is all spring at the ends and all motion in the middle. A deeper push makes taller traces with the same spacing; more mass spreads the waves out; a stiffer spring squeezes them together. The “Sag at rest” view shows the bike standing still: the fork has sunk part way into its travel, and a ruler beside it has a tick every 20 millimetres and no numbers. With reduced motion, the full traces are drawn at once.'),
    modelLine('bounce'), notes(MECHANIC_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 2: the bump bench
// A wheel rolling over evenly spaced bumps; the fork's steady bounce; the resonance curve (bounce size against speed,
// from drivenAmplitude, labelled "model shape") with a dot at the current speed. Damping: none / light (the model
// damper, keeping 40% of the energy each cycle) / critical / heavy. The three-dampers view: traces A, B, C after one
// push (underdamped, critically damped, overdamped), told apart by line style and letter.
export const zetaFromKeep = keep => { const delta = -Math.log(Math.sqrt(keep)); return delta / Math.sqrt(4 * Math.PI ** 2 + delta ** 2); };
export const ZETA = { none: 0.01, light: zetaFromKeep(KEEP), critical: 1, heavy: 2 };
export const bumpResponse = (v, d, zeta, f0 = FORK.f) => drivenAmplitude(drivingFrequency(v, d) / f0, zeta);
export function dampedResponse(zeta, w, t) {
  if (zeta < 1) { const wd = w * Math.sqrt(1 - zeta * zeta); return Math.exp(-zeta * w * t) * (Math.cos(wd * t) + zeta / Math.sqrt(1 - zeta * zeta) * Math.sin(wd * t)); }
  if (zeta === 1) return Math.exp(-w * t) * (1 + w * t);
  const r = Math.sqrt(zeta * zeta - 1), s1 = -w * (zeta - r), s2 = -w * (zeta + r);
  return (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t)) / (s2 - s1);
}
const VMAX_BUMP = 8, AMP_TOP = 8, DAMPS = [['none', 'none'], ['light', 'light (the model damper)'], ['critical', 'critical'], ['heavy', 'heavy']];
function bumpSvg(st, f) {
  const Wd = 640, Ht = 340, zeta = ZETA[st.damp], fd = drivingFrequency(st.v, st.d), A = bumpResponse(st.v, st.d, zeta), tt = f * 4;   // 4 s of model time
  const pxm = 90, shift = (st.v * tt * pxm) % (st.d * pxm), groundY = 168, bumps = [];
  for (let x = -st.d * pxm; x < 320 + st.d * pxm; x += st.d * pxm) { const bx = x - shift; bumps.push(svg('path', { d: `M ${bx - 14} ${groundY} Q ${bx} ${groundY - 16} ${bx + 14} ${groundY}`, class: 'gv-bump' })); }
  const bob = Math.min(A, AMP_TOP) / AMP_TOP * 26 * Math.sin(2 * Math.PI * fd * tt), wx = 120;
  // the bounce trace: the last 2 s of model time (steady state)
  const tr = []; for (let i = 0; i <= 200; i++) { const s = tt - 2 + i / 100; tr.push([20 + i * 1.4, 270 - Math.min(A, AMP_TOP) / AMP_TOP * 42 * Math.sin(2 * Math.PI * fd * s)]); }
  // the resonance curve
  const cx = 340, cw = 280, cy = 300, ch = 250, X = v => cx + v / VMAX_BUMP * cw, Y = a => cy - Math.min(a, AMP_TOP) / AMP_TOP * ch;
  const curve = []; for (let i = 1; i <= 320; i++) { const v = i / 320 * VMAX_BUMP; curve.push([X(v), Y(bumpResponse(v, st.d, zeta))]); }
  const grid = []; for (let v = 0; v <= VMAX_BUMP; v++) grid.push(svg('line', { x1: X(v), y1: cy - ch, x2: X(v), y2: cy, class: 'gv-grid' })); for (let a = 0; a <= AMP_TOP; a += 2) grid.push(svg('line', { x1: cx, y1: Y(a), x2: cx + cw, y2: Y(a), class: 'gv-grid' }));
  const peakV = FORK.f * st.d, where = Math.abs(st.v - peakV) < 0.15 ? 'on the peak' : st.v < peakV ? 'left of the peak (slower)' : 'right of the peak (faster)';
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': `A front wheel rolling over evenly spaced bumps, the fork bouncing ${A > 4 ? 'hard' : A > 1.5 ? 'noticeably' : 'gently'}. Right, the resonance curve for ${st.damp} damping (model shape): ${st.damp === 'none' ? 'a tall spike that runs off the top' : st.damp === 'light' ? 'a tall, narrow peak' : 'low and wide, with no sharp peak'}. The dot for your speed is ${where}. No values are printed.` },
    bg(Wd, Ht),
    svg('line', { x1: 0, y1: groundY, x2: 320, y2: groundY, class: 'gv-axis' }), ...bumps,
    svg('circle', { cx: wx, cy: groundY - 34, r: 32, class: 'gv-wheel' }), svg('circle', { cx: wx, cy: groundY - 34, r: 4, class: 'gv-hub' }),
    svg('line', { x1: wx, y1: groundY - 34, x2: wx, y2: groundY - 70 + bob, class: 'gv-leg-line' }), coil(wx, groundY - 70 + bob, groundY - 96 + bob, 4, 8),
    svg('rect', { x: wx - 30, y: groundY - 120 + bob, width: 60, height: 24, rx: 5, class: 'gv-mass' }), txt(wx + 40, groundY - 104 + bob, 'front', 'gv-svg-small'),
    arrow(230, 40, 290, 40, 'gv-arrow--go'), txt(230, 32, 'riding →', 'gv-svg-small'),
    txt(20, 212, 'the fork’s bounce (last two seconds)', 'gv-svg-small'), svg('line', { x1: 20, y1: 270, x2: 300, y2: 270, class: 'gv-axis' }), svg('line', { x1: 20, y1: 226, x2: 300, y2: 226, class: 'gv-grid' }), svg('line', { x1: 20, y1: 314, x2: 300, y2: 314, class: 'gv-grid' }),
    f > 0 ? svg('path', { d: path(tr), class: 'gv-curve' }) : txt(160, 275, 'press “Ride”', 'gv-svg-small gv-mid'),
    ...grid, svg('line', { x1: cx, y1: cy, x2: cx + cw, y2: cy, class: 'gv-axis' }), svg('line', { x1: cx, y1: cy - ch, x2: cx, y2: cy, class: 'gv-axis' }),
    svg('path', { d: path(curve), class: 'gv-curve gv-curve--' + st.damp }), A > AMP_TOP ? txt(Math.min(X(st.v), cx + cw - 4), cy - ch - 6, '↑ off the top', 'gv-svg-small gv-mid') : null,
    svg('circle', { cx: X(st.v), cy: Y(A), r: 7, class: 'gv-dot' }),
    txt(cx + cw, cy + 18, 'speed →', 'gv-svg-small gv-end'), txt(cx, cy - ch - 8, 'bounce size ↑', 'gv-svg-small'), txt(cx + cw, cy - ch - 8, 'model shape', 'gv-svg-small gv-end'),
    txt(20, Ht - 8, 'gridlines only · no values', 'gv-svg-tiny'));
}
const THREE = [['A', 'light', 'gv-curve--a'], ['B', 'critical', 'gv-curve--b'], ['C', 'heavy', 'gv-curve--c']];
function threeSvg(f) {
  const Wd = 640, Ht = 220, w = FORK.w, span = 2 * FORK.T * 1.6, x0 = 40, gw = 560, y0 = 110, amp = 80;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': 'Three traces after one push, all starting at the same height. Trace A, solid, overshoots the middle line again and again, each swing smaller. Trace B, dashed, comes back to the middle quickly and does not cross it. Trace C, dotted, creeps back slowly and does not cross it.' },
    bg(Wd, Ht), svg('line', { x1: x0, y1: y0, x2: x0 + gw, y2: y0, class: 'gv-axis' }), txt(x0 + gw, y0 - 6, 'rest', 'gv-svg-tiny gv-end'), txt(x0 + gw, Ht - 10, 'time →', 'gv-svg-small gv-end'),
    ...THREE.map(([name, k, cls], j) => {
      const pts = []; for (let i = 0; i <= 300 * f; i++) { const t = i / 300 * span; pts.push([x0 + i / 300 * gw, y0 - amp * dampedResponse(ZETA[k], w, t)]); }
      const li = [60, 40, 210][j], ly = y0 - amp * dampedResponse(ZETA[k], w, li / 300 * span);   // each letter sits on its own trace, where the three have separated
      return svg('g', null, pts.length > 1 ? svg('path', { d: path(pts), class: 'gv-curve ' + cls }) : null, pts.length > li ? txt(x0 + li / 300 * gw + 6, ly + (j === 0 ? 18 : -8), name, 'gv-svg-label') : null);
    }),
    txt(x0 + 6, 20, 'all three start the same distance from rest', 'gv-svg-tiny'), txt(x0 + 6, Ht - 10, 'A solid · B dashed · C dotted', 'gv-svg-tiny'));
}
export function bumpBench(ctx) {
  const st = recall(ctx, 'bumps', { v: 2.5, d: D_BUMP, damp: 'light' }), out = el('div', { class: 'gv-view' }), three = el('div', { class: 'gv-view' }), msg = live(), still = reducedMotion();
  const run = runner(out, still), run3 = runner(three, still);
  let f = still ? 1 : 0, f3 = 1;   // the three traces show from the start; the button replays them
  const draw = () => put(out, bumpSvg(st, f)), draw3 = () => put(three, threeSvg(f3));
  const tell = () => { const A = bumpResponse(st.v, st.d, ZETA[st.damp]), peakV = FORK.f * st.d; msg.textContent = `${st.v} m/s over bumps ${st.d} m apart, ${st.damp} damping: the dot is ${Math.abs(st.v - peakV) < 0.15 ? 'on the peak' : st.v < peakV ? 'left of the peak' : 'right of the peak'}, and the bounce is ${A > 4 ? 'big' : A > 1.5 ? 'noticeable' : 'small'}.`; };
  const update = () => { draw(); remember(ctx, 'bumps', st); tell(); };
  const ride = () => run(4000 * 2, ff => { f = ff; draw(); }, tell);
  const Vs = sliderBox({ label: 'Speed (model value)', min: 1, max: 8, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const Ds = sliderBox({ label: 'Bump spacing', min: 0.5, max: 2.0, step: 0.05, value: st.d, unit: 'm', onInput: v => { st.d = v; update(); } });
  const Dm = segs('Damping (model)', DAMPS.map(([v, label]) => ({ label, value: v })), st.damp, v => { st.damp = v; update(); });
  const set = o => { Object.assign(st, o); Vs.set(st.v); Ds.set(st.d); remark(Dm, DAMPS.find(([v]) => v === st.damp)[1]); update(); };
  const node = tool('Bump bench',
    el('div', { class: 'gv-ctl-row' }, preset('1.0 m bumps at 2.5 m/s', () => set({ d: D_BUMP, v: 2.5 })), preset('At 5.0 m/s', () => set({ d: D_BUMP, v: 5.0 })), button('Ride', ride, 'ls-btn--primary')),
    el('div', { class: 'gv-ctl-grid' }, Vs.node, Ds.node), el('div', null, segLabel('Damping (model)'), Dm), out, msg,
    el('div', { class: 'gv-ctl-row' }, el('p', { class: 'ls-small gv-held' }, 'Three dampers, one push each:'), button('Push and let go', () => run3(3000, ff => { f3 = ff; draw3(); }), 'ls-btn--quiet')), three,
    description('Top left, a front wheel rolling to the right over a row of evenly spaced bumps, with the front’s mass on a spring above it. Press “Ride” and it rolls for a few seconds; below it, a trace of the fork’s bounce once it has settled into the bumps’ rhythm. Right, the resonance curve: bounce size going up, speed going right, gridlines only. Its shape is the standard model for a driven oscillator (“model shape”). With no damping it is a spike that runs off the top; the model damper gives a tall, narrow peak; critical and heavy damping give low, wide curves with no sharp peak. A dot marks your speed. The peak sits where the bumps arrive as often as the fork bounces by itself; wider spacing slides it to a higher speed. Below, three traces after one push, all starting at the same height: A (solid) overshoots again and again, each swing smaller; B (dashed) returns as fast as possible without overshooting; C (dotted) creeps back slowly. With reduced motion, everything is drawn still.'),
    modelLine('bumps'), notes(RIDING_NOTE));
  draw(); draw3(); tell();
  return node;
}

// ================================================================ Lesson 3: the spoke bench
// One spoke between hub and rim, as a string fixed at both ends: the n-th standing wave swings slowly (or its envelope
// is drawn still), node dots and antinode rings. No frequency is printed. "Hear it" plays the model's f1.
// The interference strip: two pulses (1-4 mm, crest or trough) pass through each other; the sum is drawn solid.
export const spokeF1 = (T, L, mu = MU_SPOKE) => harmonicFrequency(1, stringWaveSpeed(T, mu), L);
export const nodePositions = n => Array.from({ length: n + 1 }, (_, j) => j / n);
export const antinodePositions = n => Array.from({ length: n }, (_, j) => (j + 0.5) / n);
function spokeSvg(st, phase, envelope) {
  const Wd = 640, Ht = 200, x0 = 70, len = st.L * 1600, y0 = 100, A = 40, n = st.n;
  const at = (s, c) => [x0 + s * len, y0 - A * Math.sin(n * Math.PI * s) * c];
  const line = c => { const pts = []; for (let i = 0; i <= 160; i++) pts.push(at(i / 160, c)); return path(pts); };
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': `A spoke between the hub and the rim, swinging in its ${['first', 'second', 'third'][n - 1]} pattern: ${n + 1} nodes counting both ends (dots) and ${n} antinode${n > 1 ? 's' : ''} (rings). ${n === 1 ? 'Half a wavelength fits along the spoke.' : n === 2 ? 'One whole wavelength fits along it.' : 'One and a half wavelengths fit along it.'} No frequency is printed.` },
    bg(Wd, Ht), svg('circle', { cx: x0 - 30, cy: y0, r: 24, class: 'gv-hubshell' }), txt(x0 - 30, y0 + 44, 'hub', 'gv-svg-small gv-mid'),
    svg('rect', { x: x0 + len, y: y0 - 70, width: 18, height: 140, rx: 6, class: 'gv-rim' }), txt(x0 + len + 9, y0 - 78, 'rim', 'gv-svg-small gv-mid'),
    envelope ? svg('path', { d: line(1), class: 'gv-curve gv-curve--ghost' }) : null, envelope ? svg('path', { d: line(-1), class: 'gv-curve gv-curve--ghost' }) : null,
    svg('path', { d: line(envelope ? 0 : Math.cos(phase)), class: 'gv-spoke' }),
    ...nodePositions(n).map(s => svg('circle', { cx: x0 + s * len, cy: y0, r: 6, class: 'gv-node' })),
    ...antinodePositions(n).map(s => svg('circle', { cx: x0 + s * len, cy: y0, r: A + 4, class: 'gv-antinode' })),
    txt(x0 + len / (2 * n), 18, 'antinode (ring)', 'gv-svg-tiny gv-mid'), txt(x0 + 10, Ht - 10, 'node (dot): no movement', 'gv-svg-tiny'), txt(Wd - 10, Ht - 10, 'swing slowed hugely', 'gv-svg-tiny gv-end'));
}
const pulse = (x, c, h) => h * Math.exp(-(((x - c) / 26) ** 2));
function pulsesSvg(st, t, Wd = 640, small = false) {
  const Ht = 200, x0 = 30, x1 = Wd - 30, y0 = 100, mmPx = 10, a = (st.aCrest ? 1 : -1) * st.a, b = (st.bCrest ? 1 : -1) * st.b;
  const ca = x0 + 40 + (x1 - x0 - 80) * t, cb = x1 - 40 - (x1 - x0 - 80) * t;
  const ys = (fn) => { const pts = []; for (let x = x0; x <= x1; x += 2) pts.push([x, y0 - mmPx * fn(x)]); return path(pts); };
  const grid = []; for (let mm = -8; mm <= 8; mm++) grid.push(svg('line', { x1: x0, y1: y0 - mm * mmPx, x2: x1, y2: y0 - mm * mmPx, class: mm ? 'gv-grid' : 'gv-axis' }));
  const overlap = Math.abs(ca - cb) < 20;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw' + (small ? ' gv-draw--small' : ''), role: 'img', 'aria-label': `Two pulses on a line: one ${a > 0 ? 'crest' : 'trough'} moving right, one ${b > 0 ? 'crest' : 'trough'} moving left. ${overlap ? (a * b > 0 ? 'Where they overlap, the sum is bigger than either.' : a + b === 0 ? 'Where they overlap, they cancel to a flat line.' : 'Where they overlap, the sum is smaller than the bigger pulse.') : t < 0.5 ? 'They have not met yet.' : 'They have passed through each other unchanged.'} Gridlines every millimetre, no values.` },
    bg(Wd, Ht), ...grid,
    svg('path', { d: ys(x => pulse(x, ca, a)), class: 'gv-curve gv-curve--ghost' }), svg('path', { d: ys(x => pulse(x, cb, b)), class: 'gv-curve gv-curve--ghost gv-curve--b' }),
    svg('path', { d: ys(x => superpose(pulse(x, ca, a), pulse(x, cb, b))), class: 'gv-curve gv-curve--sum' }),
    small ? txt(Wd / 2, Ht - 6, t < 0.4 ? 'before' : t > 0.6 ? 'after' : 'overlapping', 'gv-svg-label gv-mid') : txt(x0, Ht - 6, 'thin: each pulse · thick: the sum · gridlines a millimetre apart', 'gv-svg-tiny'));
}
export function spokeBench(ctx) {
  const st = recall(ctx, 'spokes', { T: T_SPOKE, L: L_SPOKE, n: 1, a: 2, aCrest: true, b: 1, bCrest: false }), out = el('div', { class: 'gv-view' }), strip = el('div', { class: 'gv-view gv-strip' + (reducedMotion() ? ' gv-view--frames' : '') }), msg = live(), still = reducedMotion();
  const run = runner(out, still), runP = runner(strip, still);
  let phase = 0, tp = 0;
  const draw = () => put(out, spokeSvg(st, phase, still));
  const drawP = () => (still ? put(strip, ...[0.15, 0.5, 0.85].map(t => pulsesSvg(st, t, 320, true))) : put(strip, pulsesSvg(st, tp)));
  const update = () => { draw(); drawP(); remember(ctx, 'spokes', st); };
  const pluck = () => run(5000, ff => { phase = ff * 2 * Math.PI * 5; draw(); }, () => { phase = 0; draw(); msg.textContent = 'The spoke has settled back to its widest swing in the drawing.'; });
  const Ts = sliderBox({ label: 'Spoke tension (model)', min: 500, max: 2000, step: 50, value: st.T, unit: 'N', onInput: v => { st.T = v; update(); } });
  const Ls = sliderBox({ label: 'Spoke length', min: 0.24, max: 0.32, step: 0.005, value: st.L, unit: 'm', onInput: v => { st.L = v; update(); } });
  const Hs = segs('Harmonic', [1, 2, 3].map(n => ({ label: ['1st', '2nd', '3rd'][n - 1], value: n })), st.n, v => { st.n = v; update(); msg.textContent = `The ${['first', 'second', 'third'][v - 1]} pattern: ${v + 1} nodes counting the ends.`; });
  const hgt = (k, label) => segs(label, [1, 2, 3, 4].map(h => ({ label: `${h} mm`, value: h })), st[k], v => { st[k] = v; tp = 0; drawP(); remember(ctx, 'spokes', st); });
  const way = (k, label) => segs(label, [{ label: 'crest', value: true }, { label: 'trough', value: false }], st[k], v => { st[k] = v; tp = 0; drawP(); remember(ctx, 'spokes', st); });
  const send = () => runP(3000, ff => { tp = ff; drawP(); }, () => { msg.textContent = 'The pulses met, added where they overlapped, and passed through each other unchanged.'; });
  const set = o => { Object.assign(st, o); Ts.set(st.T); Ls.set(st.L); update(); };
  const node = tool('Spoke bench',
    el('div', { class: 'gv-ctl-row' }, preset('The model spoke', () => set({ T: T_SPOKE, L: L_SPOKE })), preset('A slack spoke (500 N)', () => set({ T: 500 })), preset('Four times as tight (2,000 N)', () => set({ T: 2000 })), button('Pluck', pluck, 'ls-btn--primary')),
    el('div', { class: 'gv-ctl-grid' }, Ts.node, Ls.node), el('div', null, segLabel('Harmonic'), Hs), out, msg,
    hearIt(() => spokeF1(st.T, st.L), 'sine', 'the spoke’s first note'),
    el('h4', { class: 'gv-sub' }, 'Interference strip'),
    el('div', { class: 'gv-ctl-grid' }, el('div', null, segLabel('Left pulse: height'), hgt('a', 'Left pulse: height'), way('aCrest', 'Left pulse: crest or trough')), el('div', null, segLabel('Right pulse: height'), hgt('b', 'Right pulse: height'), way('bCrest', 'Right pulse: crest or trough'))),
    el('div', { class: 'gv-ctl-row' }, button('Send', send, 'ls-btn--primary')), strip,
    description('A spoke stretched between the hub on the left and the rim on the right, drawn as a string fixed at both ends. It swings in a standing wave: the first pattern is one hump (half a wavelength), the second two humps (a whole wavelength), the third three. Dots mark the nodes, where the spoke never moves (the two ends always count); rings mark the antinodes, where it swings most. “Pluck” swings it for a few seconds, enormously slower than a real spoke; with reduced motion, the outline of the swing is drawn still. Tension and length change the note (try “Hear it”, optional): four times the tension, or half the length, sounds an octave higher; no frequency is printed. Below, the interference strip: two pulses, each 1 to 4 millimetres high, a crest (up) or a trough (down). “Send” moves them toward each other; where they overlap, the thick line is their sum: crest on crest makes a taller pulse, crest on trough a smaller one, and two equal pulses of opposite kind cancel to flat for a moment. Then each carries on unchanged. Gridlines are every millimetre with no values. With reduced motion, before, overlapping and after are drawn side by side.'),
    modelLine('spokes'), notes(TRUING_NOTE, MECHANIC_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 4: the freehub bench and sound meter
// The rear hub opened up: a ring of teeth (the engagement points) and three pawls. Coasting turns the ring; a click
// mark flashes as each tooth passes a pawl, twenty times slower than real. "Hear it" plays a buzz at the click rate.
// The sound meter: 1-10 equal hubs; a dB bar with ticks every 10 dB and no numbers, and a dashed mark for one hub.
export const HUB_SLOW = 20;
export const meterLevel = hubs => decibels(hubs * I_HUB);
function hubSvg(st, turn, flash) {
  const Wd = 640, Ht = 300, cx = 170, cy = 150, R = 110, p = st.p, rot = turn * 2 * Math.PI;
  const teeth = Array.from({ length: p }, (_, i) => { const a = rot + i * 2 * Math.PI / p, a2 = a + Math.PI / p * 0.8; return svg('path', { d: `M ${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)} L ${cx + (R - 14) * Math.cos(a)} ${cy + (R - 14) * Math.sin(a)} L ${cx + R * Math.cos(a2)} ${cy + R * Math.sin(a2)}`, class: 'gv-tooth' }); });
  const pawls = [0, 1, 2].map(j => { const a = -Math.PI / 2 + j * 2 * Math.PI / 3; return svg('line', { x1: cx + 50 * Math.cos(a), y1: cy + 50 * Math.sin(a), x2: cx + (R - 12) * Math.cos(a + 0.18), y2: cy + (R - 12) * Math.sin(a + 0.18), class: 'gv-pawl' }); });
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': `The hub opened up: a ring of ${p} teeth around three pawls. ${flash ? 'Coasting: a click mark flashes each time a tooth passes a pawl, slowed twenty times.' : 'Each tooth that passes a pawl is one click.'} No frequency is printed.` },
    bg(Wd, Ht), svg('circle', { cx, cy, r: R + 6, class: 'gv-hubshell' }), ...teeth, svg('circle', { cx, cy, r: 48, class: 'gv-hubcore' }), ...pawls, svg('circle', { cx, cy, r: 6, class: 'gv-hub' }),
    flash ? svg('g', { class: 'gv-click' }, txt(cx, cy - R - 14, 'click!', 'gv-svg-label gv-mid')) : null,
    arrow(cx + R + 20, cy - 40, cx + R + 20, cy + 40, 'gv-arrow--go'), txt(cx + R + 30, cy + 4, 'coasting: the ring turns', 'gv-svg-small'),
    txt(360, 60, `${p} teeth: one click per tooth per turn`, 'gv-svg-small'), txt(360, 84, 'faster wheel → more clicks each second', 'gv-svg-small'), txt(360, 108, 'more teeth → more clicks each second', 'gv-svg-small'),
    txt(20, Ht - 10, turn ? 'drawn twenty times slower than real' : 'a still diagram: each tooth is one click', 'gv-svg-tiny'));
}
function meterSvg(hubs) {
  const Wd = 320, Ht = 300, x = 120, y0 = 270, h = 240, Y = db => y0 - db / 100 * h, lvl = meterLevel(hubs), one = meterLevel(1);
  const ticks = []; for (let db = 0; db <= 100; db += 10) ticks.push(svg('line', { x1: x - 10, y1: Y(db), x2: x + 60, y2: Y(db), class: 'gv-tick' }));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw gv-draw--meter', role: 'img', 'aria-label': `A sound meter, ticks every 10 decibels and no numbers. With ${hubs} hub${hubs > 1 ? 's' : ''}, the bar is ${hubs === 1 ? 'at the dashed one-hub mark' : hubs === 10 ? 'exactly one tick above the dashed one-hub mark' : hubs === 2 ? 'a little above the dashed one-hub mark, under a third of a tick' : 'above the one-hub mark, less than one tick'}.` },
    bg(Wd, Ht), svg('rect', { x, y: Y(100), width: 50, height: h, class: 'gv-bar gv-bar--ghost' }), svg('rect', { x, y: Y(lvl), width: 50, height: y0 - Y(lvl), class: 'gv-bar' }), ...ticks,
    svg('line', { x1: x - 40, y1: Y(one), x2: x + 80, y2: Y(one), class: 'gv-mark' }), txt(x - 44, Y(one) + 4, 'one hub', 'gv-svg-small gv-end'),
    txt(x + 25, Y(100) - 10, 'louder ↑', 'gv-svg-small gv-mid'), txt(x + 25, y0 + 20, 'ticks every 10 dB', 'gv-svg-tiny gv-mid'));
}
export function freehubBench(ctx) {
  const st = recall(ctx, 'buzz', { p: 54, v: V_COAST, C: CIRC, hubs: 1 }), out = el('div', { class: 'gv-view' }), meter = el('div', { class: 'gv-view gv-view--meter' }), msg = live(), still = reducedMotion(), run = runner(out, still);
  let turn = 0, flash = false;
  const draw = () => put(out, hubSvg(st, turn, flash));
  const drawM = () => put(meter, meterSvg(st.hubs));
  const update = () => { turn = 0; flash = false; draw(); drawM(); remember(ctx, 'buzz', st); };
  const coast = () => { const revs = turnsPerSecond(st.v, st.C) / HUB_SLOW * 4; let last = 0;
    run(4000, ff => { turn = ff * revs; const c = Math.floor(turn * st.p); flash = c !== last; last = c; draw(); }, () => { flash = false; draw(); msg.textContent = `Coasted at ${st.v} m/s with ${st.p} points: one click for each tooth that passes, so more points or more speed means more clicks each second.`; }); };
  const Ps = segs('Engagement points', [18, 24, 36, 54].map(p => ({ label: String(p), value: p })), st.p, v => { st.p = v; update(); });
  const Vs = sliderBox({ label: 'Speed (model value)', min: 1, max: 12, step: 0.5, value: st.v, unit: 'm/s', onInput: v => { st.v = v; update(); } });
  const Cs = segs('Wheel circumference (model)', [2.20, 2.30].map(c => ({ label: `${c.toFixed(2)} m`, value: c })), st.C, v => { st.C = v; update(); });
  const Hs = sliderBox({ label: 'Equal hubs at the listener', min: 1, max: 10, step: 1, value: st.hubs, unit: '', onInput: v => { st.hubs = v; drawM(); remember(ctx, 'buzz', st); msg.textContent = `${v} hub${v > 1 ? 's' : ''}: the bar is ${v === 1 ? 'at the one-hub mark' : v === 10 ? 'one tick above the one-hub mark' : 'above the one-hub mark by less than a tick'}.`; } });
  const set = o => { Object.assign(st, o); remark(Ps, String(st.p)); Vs.set(st.v); remark(Cs, `${st.C.toFixed(2)} m`); update(); };
  const node = tool('Freehub bench',
    el('div', { class: 'gv-ctl-row' }, preset('54 points at 5 m/s', () => set({ p: 54, v: V_COAST, C: CIRC })), preset('36 points', () => set({ p: 36 })), button('Coast', coast, 'ls-btn--primary')),
    el('div', null, segLabel('Engagement points'), Ps), Vs.node, el('div', null, segLabel('Wheel circumference (model)'), Cs), out, msg,
    hearIt(() => clickFrequency(st.p, st.v, st.C), 'sawtooth', 'the hub’s buzz'),
    el('h4', { class: 'gv-sub' }, 'Sound meter'), Hs.node, meter, notes(SOUND_NOTE),
    description('The rear hub opened up as a diagram: an outer ring of teeth, one per engagement point, and three pawls inside that catch on the teeth. Coasting, the ring turns past the pawls and each tooth makes a click; “Coast” turns it for a few seconds, twenty times slower than real, and a “click!” mark flashes as teeth pass. More points or more speed make more clicks each second, which you hear as a higher buzz (“Hear it”, optional). With reduced motion, a still diagram shows the teeth. The sound meter: choose 1 to 10 equal hubs at the listener. The bar has ticks every 10 decibels and no numbers, and a dashed mark shows one hub’s level. Two hubs lift the bar only a little, under a third of a tick; ten hubs lift it exactly one tick.'),
    modelLine('buzz'));
  update();
  return node;
}

// ================================================================ Lesson 4: the pass bench
// A top view of Teo riding past a listener at rest. Wavefronts spread from the hub as circles, bunched ahead and spread
// behind. The drawing shows the rider ten times faster against sound than the model so the bunching can be seen; the
// pitch line underneath uses the model's own ratio (v ÷ 343), with a dashed line at the hub's own pitch. No values.
export const PASS_EXAG = 10, PASS_DUR = 6;
export const heardRatio = (v, cosA, vw = V_SOUND) => vw / (vw - v * cosA);   // drawing only: the listener's pitch over the hub's
function passSvg(st, f, lineF = f) {
  const Wd = 640, Ht = 380, roadY = 80, lx = 320, ly = 200, c = 90, u = c * Math.min(0.9, st.v * PASS_EXAG / V_SOUND), t = f * PASS_DUR;
  const xr = s => lx + u * (s - PASS_DUR / 2), fronts = [];
  for (let te = 0; te <= t; te += 0.4) { const r = c * (t - te); if (r > 2 && r < 520) fronts.push(svg('circle', { cx: xr(te), cy: roadY, r, class: 'gv-front' })); }
  const gx = 40, gw = 560, gy = 320, amp = 45 / 0.08, pts = [];
  for (let i = 0; i <= 240 * lineF; i++) { const s = i / 240 * PASS_DUR, dx = lx - xr(s), dy = ly - roadY, cosA = st.v ? dx / Math.hypot(dx, dy) : 0; pts.push([gx + i / 240 * gw, gy - amp * (heardRatio(st.v, cosA) - 1)]); }
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'gv-draw', role: 'img', 'aria-label': `Top view: the rider ${st.v ? 'coasting along the trail past a listener' : 'standing still on the trail above a listener'}. ${st.v ? 'The wavefronts bunch up ahead of the rider and spread out behind.' : 'The wavefronts are evenly spaced circles.'} Below, the pitch line: ${st.v ? 'above the dashed line (the hub’s own pitch) while the rider comes, dropping below it as he goes away.' : 'flat on the dashed line.'} No values are printed.` },
    bg(Wd, Ht), svg('line', { x1: 0, y1: roadY, x2: Wd, y2: roadY, class: 'gv-road' }), txt(10, roadY - 10, 'trail', 'gv-svg-tiny'), ...fronts,
    svg('circle', { cx: xr(t), cy: roadY, r: 8, class: 'gv-rider' }), st.v ? arrow(xr(t) + 12, roadY, xr(t) + 40, roadY, 'gv-arrow--go') : null, txt(xr(t), roadY - 14, 'Teo', 'gv-svg-small gv-mid'),
    svg('circle', { cx: lx, cy: ly, r: 8, class: 'gv-listener' }), txt(lx + 14, ly + 4, 'listener (at rest)', 'gv-svg-small'),
    svg('line', { x1: gx, y1: gy, x2: gx + gw, y2: gy, class: 'gv-mark' }), txt(gx + gw, gy + 16, 'the hub’s own pitch', 'gv-svg-tiny gv-end'), txt(gx, 260, 'pitch the listener hears ↑', 'gv-svg-small'),
    pts.length > 1 ? svg('path', { d: path(pts), class: 'gv-curve' }) : null, txt(gx + gw, Ht - 6, 'time →', 'gv-svg-small gv-end'),
    txt(Wd - 10, 230, 'drawing: rider sped up 10× against sound', 'gv-svg-tiny gv-end'));
}
export function passBench(ctx) {
  const st = recall(ctx, 'pass', { v: V_FAST }), out = el('div', { class: 'gv-view' }), msg = live(), still = reducedMotion(), run = runner(out, still);
  let f = still ? 0.5 : 0;
  const draw = () => put(out, passSvg(st, f, still ? 1 : f));
  const ride = () => run(PASS_DUR * 1000, ff => { f = still ? 0.5 : ff; draw(); }, () => { msg.textContent = st.v ? 'Teo rode past: the pitch was higher as he came and dropped as he went away.' : 'Standing still: the pitch never changed.'; });
  const Vs = sliderBox({ label: 'Pass speed (model value)', min: 0, max: 15, step: 0.5, value: st.v, unit: 'm/s', onInput: v => { st.v = v; f = still ? 0.5 : 0; draw(); remember(ctx, 'pass', st); } });
  const node = tool('Pass bench',
    el('div', { class: 'gv-ctl-row' }, preset('10 m/s pass', () => { st.v = V_FAST; Vs.set(st.v); f = still ? 0.5 : 0; draw(); remember(ctx, 'pass', st); }), button('Ride past', ride, 'ls-btn--primary')),
    Vs.node, out, msg,
    description('A view from above: Teo coasts left to right along the trail, and a listener stands still below it. Press “Ride past” (or Space on the button). Each circle is a wavefront from the hub, spreading at the speed of sound. Ahead of the rider the circles bunch together; behind him they spread apart; standing still, they are evenly spaced. The drawing speeds the rider up ten times against sound so the bunching can be seen. Below, the pitch line: what the listener hears, against a dashed line at the hub’s own pitch. It sits above the dashed line while Teo approaches and drops below it as he rides away, and the faster he rides, the bigger the drop. No values are printed. With reduced motion, the wavefronts are drawn once, mid-pass.'),
    modelLine('pass'));
  draw();
  return node;
}

// The opening art and the sheet share the fork drawing.
export function forkArt() {
  return svg('svg', { viewBox: '0 0 220 200', class: 'gv-art', 'aria-hidden': 'true' },
    svg('rect', { x: 30, y: 180, width: 160, height: 8, class: 'gv-stand' }), svg('rect', { x: 92, y: 120, width: 36, height: 60, rx: 4, class: 'gv-leg' }),
    coil(110, 70, 122), svg('rect', { x: 70, y: 30, width: 80, height: 42, rx: 6, class: 'gv-mass' }),
    svg('path', { d: 'M 170 40 q 10 10 0 20 q -10 10 0 20 q 10 10 0 20', class: 'gv-wavy' }), svg('path', { d: 'M 50 40 q -10 10 0 20 q 10 10 0 20 q -10 10 0 20', class: 'gv-wavy' }));
}
export const MODEL = { TRACE_SPAN, SLOW, HUB_SLOW, PASS_EXAG };
