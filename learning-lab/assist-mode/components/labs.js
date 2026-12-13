// Assist Mode: the benches (spec B3, B5). Every drawing comes from the model
// (logic/model.js, through the kit's rotation.js), and no graded answer reads
// a drawn position. No bench prints a number a question asks for: bars,
// arrows and gauges carry no values, and sliders show only what the student
// sets. The art is the lab's own line drawing (a drivetrain side on, a
// freehub's ratchet, a crank and spindle, the TR-1 side on, two wheels and a
// stick-figure rider; no photos, no logos, no brands). "Motor on" / "motor
// off", "tips here" and the slip in a lever chain are words and symbols, never
// colour alone. Controls work by keyboard (buttons, native sliders with typed
// boxes, radio groups, selects) and are built once; only the drawing redraws,
// so focus stays put. The spin bench and the spin-up bench move, with a pause
// button, and are still under reduced motion (rate arrows or bars instead).
// Settings are kept in the lab's progress (getData / setData) so the report
// can show which tools were used. Each bench states its model beside it.

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { G, MODEL_LINE, LEAVES_OUT, RIDE_NOTE, GEAR_NOTE, PEDAL_NOTE, GRADE_NOTE, LAW_NOTE, LIMIT_NOTE, BENCH_NOTE, C, RW, CASS, RINGS, CRANKS, CRANK, RING, EU, US, ENGAGE,
  WB, MB, XB, HB, MASS, TR1, WHEELS, TUCK, cadenceSpeed, gearRatio, torque, bikeMechanicalAdvantage, engagementAngle, gradeAngle, N1 } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'asm-notes' }, ts.map(t => el('p', { class: 'ls-small asm-note' }, voice(t))));
export const modelLine = () => el('div', null, el('p', { class: 'ls-small asm-model' }, el('b', null, 'Model: '), voice(MODEL_LINE)), el('p', { class: 'ls-small asm-leaves' }, voice(LEAVES_OUT)));
const details = (summary, ...kids) => el('details', { class: 'ms-explain asm-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
export const tool = (name, ...kids) => el('div', { class: 'asm-tool', role: 'group', 'aria-label': name }, ...kids);
export const live = () => el('div', { class: 'asm-live ls-sr', 'aria-live': 'polite' });
export const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
export const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
export const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet asm-preset');
// A slider with a typed box beside it. The box takes exact values; the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input asm-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? (o.unit === '°' || o.unit === '%' ? o.unit : ' ' + o.unit) : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s %°]/g, '')); if (isFinite(raw)) { const st = o.step || 0.01, v = +(Math.round(Math.min(o.max, Math.max(o.min, raw)) / st) * st).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'asm-sliderbox' }, s.node, box), set: exact };
}
// A labelled select (the cassette's cogs, the crank lengths).
function pickList(label, items, value, onPick) {
  const sel = el('select', { class: 'asm-select', 'aria-label': label }, items.map(it => el('option', { value: String(it.value), ...(it.value === value ? { selected: 'selected' } : {}) }, it.label)));
  sel.addEventListener('change', () => onPick(Number(sel.value)));
  return { node: el('label', { class: 'asm-field' }, el('span', { class: 'ls-small' }, label), sel), set: v => { sel.value = String(v); } };
}
// A two-state button (aria-pressed).
function toggle(label, on, onFlip) {
  const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onFlip(on); }, 'ls-btn--quiet asm-toggle', { 'aria-pressed': String(on) });
  return { node: b, set: v => { on = v; b.setAttribute('aria-pressed', String(on)); } };
}
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 2) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'asm-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
export const txt = (x, y, t, cls = 'asm-svg-small', extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, t);
const hatch = id => svg('defs', null, svg('pattern', { id, width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, svg('rect', { width: 8, height: 8, class: 'asm-hatch-bg' }), svg('line', { x1: 0, y1: 0, x2: 0, y2: 8, class: 'asm-hatch-line' })));
let uidN = 0; const uid = p => p + '-' + (++uidN);
// A wheel or a sprocket: a circle, optional spokes at angle a, and a mark showing which way is "up" on it.
function wheel(cx, cy, r, a, o = {}) {
  const n = o.spokes || 0, spokes = [];
  for (let i = 0; i < n; i++) { const t = a + i * 2 * Math.PI / n; spokes.push(svg('line', { x1: cx, y1: cy, x2: cx + r * Math.cos(t), y2: cy + r * Math.sin(t), class: 'asm-spoke' })); }
  return svg('g', null, svg('circle', { cx, cy, r, class: o.cls || 'asm-wheel' }), ...spokes,
    svg('line', { x1: cx, y1: cy, x2: cx + r * Math.cos(a), y2: cy + r * Math.sin(a), class: 'asm-mark' }), svg('circle', { cx, cy, r: 3, class: 'asm-hub' }));
}
// A curved arrow round a center, its sweep set by a rate (the still frame's "how fast").
function rateArrow(cx, cy, r, frac, label) {
  const sweep = Math.max(0.15, Math.min(1.8, frac)) * Math.PI, a0 = -Math.PI / 2, a1 = a0 + sweep;
  const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
  return svg('g', { class: 'asm-rate' }, svg('path', { d: `M ${x0} ${y0} A ${r} ${r} 0 ${sweep > Math.PI ? 1 : 0} 1 ${x1} ${y1}`, class: 'asm-rate-arc' }),
    arrow(x1 - 6 * Math.cos(a1 + Math.PI / 2), y1 - 6 * Math.sin(a1 + Math.PI / 2), x1, y1, 'asm-arrow--rate', 8), txt(cx - 26, cy - r - 8, label));
}
const COGS = CASS.map(c => ({ label: `${c} T`, value: c }));
const RING_ITEMS = RINGS.map(r => ({ label: `${r} T`, value: r }));

// ================================================================ Lesson 1: the spin bench
// A drivetrain side on (chainring and crank, chain, cog on the wheel), turning at the computed rates (slowed 4×
// to watch); a speed gauge with the EU and US lines as bands, unnumbered; "motor off" past the EU line; a
// freehub close-up with 36 or 54 points.
const SLOW = 0.25;
function drivetrainSvg(st, crankA, wheelA, still) {
  const Wd = 640, Ht = 300, cx1 = 140, cy1 = 170, cx2 = 420, cy2 = 150, k = 1.7, rR = st.ring * k, rC = st.cog * k, wR = 120;
  const v = cadenceSpeed(st.ring, st.cog, C, st.rpm), off = v > EU + 1e-12, ratio = gearRatio(st.ring, st.cog);
  const crankEnd = [cx1 + (rR + 30) * Math.sin(crankA), cy1 - (rR + 30) * Math.cos(crankA)];
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw', role: 'img', 'aria-label': say(`A drivetrain side on: a ${st.ring} T chainring and crank, the chain, and a ${st.cog} T cog on the wheel, at a cadence of ${st.rpm} rpm. The wheel turns ${ratio > 1 ? 'faster than' : ratio < 1 ? 'slower than' : 'as fast as'} the crank. The motor is ${off ? 'off: the bike is past the EU cut-off' : 'on'}.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    wheel(cx2, cy2, wR, wheelA, { spokes: 8 }), svg('circle', { cx: cx2, cy: cy2, r: wR - 8, class: 'asm-rim' }),
    svg('circle', { cx: cx2, cy: cy2, r: rC, class: 'asm-sprocket' }),
    svg('line', { x1: cx1, y1: cy1 - rR, x2: cx2, y2: cy2 - rC, class: 'asm-chain' }), svg('line', { x1: cx1, y1: cy1 + rR, x2: cx2, y2: cy2 + rC, class: 'asm-chain' }),
    svg('circle', { cx: cx1, cy: cy1, r: rR, class: 'asm-sprocket' }),
    svg('line', { x1: cx1, y1: cy1, x2: crankEnd[0], y2: crankEnd[1], class: 'asm-crank' }), svg('circle', { cx: crankEnd[0], cy: crankEnd[1], r: 6, class: 'asm-pedal' }), svg('circle', { cx: cx1, cy: cy1, r: 5, class: 'asm-hub' }),
    still ? rateArrow(cx1, cy1, rR + 44, st.rpm / 120, 'crank') : null, still ? rateArrow(cx2, cy2, wR + 14, st.rpm * ratio / 300, 'wheel') : null,
    txt(cx1 - 40, Ht - 14, `${st.ring} T chainring, crank`), txt(cx2 - 50, Ht - 14, `${st.cog} T cog on the wheel`),
    off ? svg('g', { class: 'asm-badge asm-badge--off' }, svg('rect', { x: Wd - 150, y: 14, width: 136, height: 30, rx: 6 }), txt(Wd - 140, 34, '⊘ MOTOR OFF', 'asm-svg-label'))
      : svg('g', { class: 'asm-badge asm-badge--on' }, svg('rect', { x: Wd - 150, y: 14, width: 136, height: 30, rx: 6 }), txt(Wd - 140, 34, '⚡ motor on', 'asm-svg-label')));
}
// The gauge: 0 to 12 m/s, with the EU cut-off and the US line as bands. No numbers.
function gaugeSvg(v) {
  const Wd = 640, Ht = 86, x0 = 20, w = 600, top = 12, k = w / 12, x = Math.min(12, v) * k;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw asm-draw--gauge', role: 'img', 'aria-label': say(`A speed gauge with no numbers. The needle is ${v > US ? 'past both lines' : v > EU ? 'past the EU cut-off but below the US line' : 'below the EU cut-off'}.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    svg('rect', { x: x0, y: top + 10, width: w, height: 16, class: 'asm-gauge' }),
    svg('rect', { x: x0 + EU * k - 3, y: top, width: 6, height: 36, class: 'asm-band' }), txt(x0 + EU * k + 2, top + 54, 'EU cut-off (25 km/h)', 'asm-svg-small asm-end'),
    svg('rect', { x: x0 + US * k - 3, y: top, width: 6, height: 36, class: 'asm-band asm-band--us' }), txt(x0 + US * k + 6, top + 54, 'US line (20 mph)'),
    svg('rect', { x: x0, y: top + 10, width: Math.max(1, x), height: 16, class: 'asm-gauge-fill' }), svg('polygon', { points: `${x0 + x},${top + 6} ${x0 + x - 7},${top - 4} ${x0 + x + 7},${top - 4}`, class: 'asm-needle' }),
    txt(x0, top + 74, 'slow'), txt(x0 + w, top + 74, 'fast', 'asm-svg-small asm-end'));
}
// The freehub close-up: the ratchet's points around one turn, one gap shaded.
function freehubSvg(points) {
  const Wd = 300, Ht = 200, cx = 150, cy = 100, R = 76, ticks = [], gap = engagementAngle(points) * Math.PI / 180;
  for (let i = 0; i < points; i++) { const t = i * 2 * Math.PI / points - Math.PI / 2; ticks.push(svg('line', { x1: cx + (R - 10) * Math.cos(t), y1: cy + (R - 10) * Math.sin(t), x2: cx + R * Math.cos(t), y2: cy + R * Math.sin(t), class: 'asm-tick' })); }
  const a0 = -Math.PI / 2, a1 = a0 + gap;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw asm-draw--small', role: 'img', 'aria-label': `A freehub's ratchet with ${points} engagement points around one turn; one gap between points is shaded.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }), svg('circle', { cx, cy, r: R, class: 'asm-ring' }), ...ticks,
    svg('path', { d: `M ${cx} ${cy} L ${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} Z`, class: 'asm-gap' }),
    txt(12, Ht - 10, `${points} points; the shaded wedge is one gap`));
}
export function spinBench(ctx) {
  const st = recall(ctx, 'spin', { rpm: 70, ring: RING, cog: 14, points: ENGAGE[0], line: true }), out = el('div', { class: 'asm-view' }), msg = live();
  const still = reducedMotion();
  let crankA = 0, wheelA = 0, last = 0, playing = !still, raf = 0;
  const draw = () => {
    const v = cadenceSpeed(st.ring, st.cog, C, st.rpm);
    put(out, drivetrainSvg(st, crankA, wheelA, still), st.line ? gaugeSvg(v) : null, el('div', { class: 'asm-row' }, freehubSvg(st.points)));
  };
  const tick = t => { if (!out.isConnected && last) { raf = 0; return; } const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; const w = 2 * Math.PI * st.rpm / 60 * SLOW; crankA += w * dt; wheelA += w * gearRatio(st.ring, st.cog) * dt; draw(); raf = playing ? requestAnimationFrame(tick) : 0; };
  const pause = button(playing ? 'Pause the motion' : 'Play the motion', () => { playing = !playing; pause.textContent = playing ? 'Pause the motion' : 'Play the motion'; pause.setAttribute('aria-pressed', String(!playing)); last = 0; if (playing && !raf) raf = requestAnimationFrame(tick); }, 'ls-btn--quiet asm-toggle');
  const update = () => {
    if (!playing || still) draw();
    remember(ctx, 'spin', st);
    const v = cadenceSpeed(st.ring, st.cog, C, st.rpm);
    msg.textContent = say(`${st.rpm} rpm in ${st.ring} × ${st.cog}. ${v > EU + 1e-12 ? 'Motor off: past the EU cut-off.' : 'Motor on.'}`);
  };
  const Cs = sliderBox({ label: 'Cadence', min: 40, max: 120, step: 5, value: st.rpm, unit: 'rpm', onInput: v => { st.rpm = v; update(); } });
  const Rs = segs('Chainring', RING_ITEMS, st.ring, v => { st.ring = v; update(); });
  const Gs = pickList('Cog (the cassette, F8)', COGS, st.cog, v => { st.cog = v; update(); });
  const Es = segs('Freehub engagement points', ENGAGE.map(n => ({ label: `${n} points`, value: n })), st.points, v => { st.points = v; update(); });
  const Ls = toggle('Show the speed gauge', st.line, on => { st.line = on; draw(); update(); });
  const mark = (seg, val) => seg.querySelectorAll('[role=radio]').forEach(b => { const on = b.textContent === `${val} T`; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  const set = o => { Object.assign(st, o); Cs.set(st.rpm); Gs.set(st.cog); mark(Rs, st.ring); draw(); update(); };
  const node = tool('Spin bench',
    el('div', { class: 'asm-ctl-row' }, preset('70 rpm in 32 × 14', () => set({ rpm: 70, ring: 32, cog: 14 })), preset('70 rpm in 32 × 50', () => set({ rpm: 70, ring: 32, cog: 50 })), still ? null : pause, Ls.node),
    el('div', { class: 'asm-ctl-grid' }, Cs.node, Gs.node), Rs, Es, out, msg,
    description('Left, a chainring with its crank and pedal; a chain runs to a small cog on the rear wheel. The crank turns at the cadence you set (slowed down to watch); the wheel turns chainring ÷ cog times for every crank turn. A badge reads “motor on”, or “motor off” once the bike is past the EU cut-off. Below, a speed gauge with no numbers: a needle and two lines, the EU cut-off (25 km/h) and the US line (20 mph). Last, a freehub’s ratchet with 36 or 54 points around one turn, one gap between points shaded. With reduced motion, curved arrows show how fast the crank and the wheel turn instead.'),
    modelLine(), notes(GEAR_NOTE, LAW_NOTE, LIMIT_NOTE));
  draw(); update();
  if (playing) raf = requestAnimationFrame(tick);
  return node;
}

// ================================================================ Lesson 2: the crank bench
// A crank on its spindle, angle θ measured from straight up; a push straight down split into "turns it"
// (perpendicular) and "along the crank"; an unnumbered torque bar; a torque-vs-angle trace; and the pedal-to-tire
// lever chain with arrows at the pedal and the tire.
const TQ_MAX = 600 * 0.175;
function crankSvg(st) {
  const Wd = 640, Ht = 300, cx = 160, cy = 150, L = 50 + st.len * 420, t = st.deg * Math.PI / 180;
  const px = cx + L * Math.sin(t), py = cy - L * Math.cos(t), fk = 0.18, F = st.push * fk;
  const ux = Math.sin(t), uy = -Math.cos(t), d = F * uy;          // the crank's direction (spindle → pedal); the push (0, F) projected on it
  const along = [d * ux, d * uy], perp = [-d * ux, F - d * uy], perpN = Math.hypot(...perp), alongN = Math.hypot(...along);
  const tq = torque(st.len, st.push, st.deg), tqN = Math.abs(tq) / TQ_MAX;
  const pts = []; for (let d = 0; d <= 360; d += 5) pts.push(`${340 + d * 0.75},${250 - 150 * Math.abs(Math.sin(d * Math.PI / 180)) * st.len * st.push / TQ_MAX}`);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw', role: 'img', 'aria-label': say(`A crank at ${st.deg}° from straight up, ${Math.round(st.len * 1000)} mm long, with a ${st.push} N push straight down. ${perpN < 1e-6 ? 'All of the push is along the crank, so none of it turns it.' : 'Part of the push turns the crank and part is along the crank.'} A trace of torque around one turn has its peaks at the level positions and zeros at the top and bottom.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    svg('circle', { cx, cy, r: 6, class: 'asm-hub' }), svg('line', { x1: cx, y1: cy - L - 20, x2: cx, y2: cy - L + 10, class: 'asm-vertical' }), txt(cx - 10, cy - L - 6, 'straight up', 'asm-svg-small asm-end'),
    svg('line', { x1: cx, y1: cy, x2: px, y2: py, class: 'asm-crank' }), svg('circle', { cx: px, cy: py, r: 7, class: 'asm-pedal' }),
    arrow(px, py, px, py + F, 'asm-arrow--push'), txt(px + 8, py + F, 'push'),
    perpN > 2 ? arrow(px, py, px + perp[0], py + perp[1], 'asm-arrow--turn') : null, perpN > 2 ? txt(px + perp[0] + (perp[0] < 0 ? -6 : 6), py + perp[1] + 14, 'turns it', 'asm-svg-label' + (perp[0] < 0 ? ' asm-end' : '')) : null,
    alongN > 2 ? arrow(px, py, px + along[0], py + along[1], 'asm-arrow--along') : null, alongN > 2 ? txt(px + along[0] + 6, py + along[1] - 6, 'along the crank') : null,
    txt(30, 286, 'torque'), svg('rect', { x: 80, y: 274, width: 200, height: 16, class: 'asm-bar asm-bar--ghost' }), svg('rect', { x: 80, y: 274, width: Math.max(1, 200 * tqN), height: 16, class: 'asm-bar' }),
    svg('line', { x1: 340, y1: 250, x2: 610, y2: 250, class: 'asm-axis' }), txt(340, 268, 'top'), txt(470, 268, 'bottom', 'asm-svg-small asm-mid'), txt(610, 268, 'top', 'asm-svg-small asm-end'),
    txt(340, 80, 'torque through one turn'), svg('polyline', { points: pts.join(' '), class: 'asm-curve' }),
    svg('circle', { cx: 340 + st.deg * 0.75, cy: 250 - 150 * tqN, r: 6, class: 'asm-dot' }));
}
// The lever chain, pedal to tire: the tire's arrow is the pedal's × the bike's MA (always shorter). No numbers.
function chainSvg(st) {
  const Wd = 640, Ht = 150, steps = ['pedal', 'crank', 'chainring', 'chain', 'cog', 'wheel', 'tire'], ma = bikeMechanicalAdvantage(st.len, RW, RING, st.cog), F = 90 * st.push / 600;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw asm-draw--chain', role: 'img', 'aria-label': `The lever chain from pedal to tire in 32 × ${st.cog}: the arrow at the tire is ${ma < 1 ? 'shorter' : 'longer'} than the arrow at the pedal.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    ...steps.map((s, i) => svg('g', null, svg('rect', { x: 14 + i * 88, y: 20, width: 76, height: 30, rx: 6, class: 'asm-node' }), txt(52 + i * 88, 40, s, 'asm-svg-small asm-mid'),
      i < steps.length - 1 ? arrow(90 + i * 88, 35, 102 + i * 88, 35, 'asm-arrow--thin', 6) : null)),
    arrow(52, 72, 52, 72 + F, 'asm-arrow--push'), txt(60, 72 + F, 'force at the pedal'),
    arrow(580, 72, 580, 72 + F * ma, 'asm-arrow--push'), txt(572, Math.max(86, 72 + F * ma), 'force at the tire', 'asm-svg-small asm-end'));
}
export function crankBench(ctx) {
  const st = recall(ctx, 'crank', { deg: 90, push: 400, len: CRANK, cog: 50 }), out = el('div', { class: 'asm-view' }), msg = live();
  const update = () => { put(out, crankSvg(st), chainSvg(st)); remember(ctx, 'crank', st); const s = Math.sin(st.deg * Math.PI / 180); msg.textContent = Math.abs(s) < 1e-9 ? 'Dead centre: the push is all along the crank, no torque.' : Math.abs(s) > 0.999 ? 'Level: all of the push turns the crank.' : 'Part of the push turns the crank.'; };
  const As = sliderBox({ label: 'Crank angle from straight up', min: 0, max: 345, step: 15, value: st.deg, unit: '°', onInput: v => { st.deg = v; update(); } });
  const Ps = sliderBox({ label: 'Push (model value)', min: 100, max: 600, step: 10, value: st.push, unit: 'N', onInput: v => { st.push = v; update(); } });
  const Ls = pickList('Crank length (F7)', CRANKS.map(l => ({ label: `${Math.round(l * 1000)} mm`, value: l })), st.len, v => { st.len = v; update(); });
  const Gs = pickList('Cog, for the lever chain (32 T ring)', COGS, st.cog, v => { st.cog = v; update(); });
  // Drag the crank: the angle snaps to 15° steps.
  out.addEventListener('pointerdown', e => {
    const s = out.querySelector('svg'); if (!s) return;
    const move = ev => { const r = s.getBoundingClientRect(), x = (ev.clientX - r.left) * 640 / r.width - 160, y = (ev.clientY - r.top) * 300 / r.height - 150; if (Math.hypot(x, y) < 20 || x > 200) return;
      const d = (Math.round(((Math.atan2(x, -y) * 180 / Math.PI) + 360) % 360 / 15) * 15) % 360; if (d !== st.deg) { st.deg = d; As.set(d); update(); } };
    const r0 = s.getBoundingClientRect(); if ((e.clientX - r0.left) * 640 / r0.width > 320) return;
    move(e); const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });
  const set = o => { Object.assign(st, o); As.set(st.deg); update(); };
  const node = tool('Crank bench',
    el('div', { class: 'asm-ctl-row' }, preset('Level (90°)', () => set({ deg: 90 })), preset('Top dead centre (0°)', () => set({ deg: 0 }))),
    el('div', { class: 'asm-ctl-grid' }, As.node, Ps.node, Ls.node, Gs.node), out, msg,
    description('A crank on its spindle, its angle measured from straight up. The push arrow points straight down from the pedal. It splits into a “turns it” arrow at right angles to the crank and an “along the crank” arrow that pushes into the spindle. A bar shows the torque with no numbers, and a trace beside it shows the torque all the way round: highest with the crank level, zero at the top and bottom. Below, the lever chain from pedal to tire, with an arrow at the pedal and a shorter arrow at the tire. You can drag the crank, or use the angle slider’s arrow keys in 15° steps.'),
    modelLine(), notes(GEAR_NOTE, PEDAL_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 4: the tip bench
// The TR-1 side on, on a slope; its center of mass; the line of gravity plus braking from it; two wheel-load bars
// (unnumbered); "tips here" when a load reaches zero. Loads: N_front = mg[x cos θ + (b − sin θ)H] ÷ wheelbase.
export function tipLoads(st) {
  const m = st.motor ? MASS : MB, x = st.motor ? TR1.x : XB, th = gradeAngle(st.slope) * Math.PI / 180, b = st.slope > 0 ? 0 : st.brake;
  const front = m * G * (x * Math.cos(th) + (b - Math.sin(th)) * st.H) / WB, rear = m * G * Math.cos(th) - front;
  return { m, x, th, b, front, rear };
}
function tipSvg(st) {
  const Wd = 640, Ht = 340, T = tipLoads(st), k = 240, ox = 170, oy = 230, c = Math.cos(T.th), s = Math.sin(T.th), id = uid('asm-h');
  const P = (u, v) => [ox + k * (u * c - v * s), oy - k * (u * s + v * c)];   // slope coordinates → drawing (u along, v up from the slope)
  const rear = P(0, 0), front = P(WB, 0), com = P(T.x, st.H), rr = 0.36 * k, wr = [P(0, 0.36), P(WB, 0.36)];
  // Gravity (straight down) plus the braking's forward push (b g along the slope, downhill-forward): the line's direction.
  const gx = T.b * c, gy = T.b * s, dir = [gx, 1 - gy], dn = Math.hypot(dir[0], dir[1]), ux = dir[0] / dn, uy = dir[1] / dn;
  const W = T.m * G, barK = 150 / (MASS * G), fOver = T.front <= 1e-6, rOver = T.rear <= 1e-6;
  const bar = (x, y, val, label, over) => svg('g', null, txt(x, y - 6, label, 'asm-svg-label'), svg('rect', { x, y, width: Math.max(2, Math.max(0, val) * barK), height: 18, class: 'asm-bar', ...(over ? { fill: `url(#${id})` } : {}) }), over ? txt(x + 8, y + 32, '✕ tips here: this wheel carries nothing', 'asm-svg-small asm-warn') : null);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw', role: 'img', 'aria-label': say(`The ${st.motor ? 'TR-1 with its motor and battery' : 'benchmark bike without them'} side on, on a ${st.slope}% ${st.slope >= 0 ? 'climb' : 'descent'}${st.slope < 0 ? `, braking at ${st.brake} g` : ''}. ${fOver ? 'The front wheel carries nothing: it tips back here.' : rOver ? 'The rear wheel carries nothing: it pitches over here.' : 'Both wheels carry load.'}`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }), hatch(id),
    svg('line', { x1: P(-0.5, 0)[0], y1: P(-0.5, 0)[1], x2: P(1.6, 0)[0], y2: P(1.6, 0)[1], class: 'asm-ground' }),
    txt(16, 22, st.slope > 0 ? 'climbing: riding to the right, uphill' : st.slope < 0 ? 'descending: riding to the right, downhill' : 'flat ground, riding to the right', 'asm-svg-small'),
    svg('circle', { cx: wr[0][0], cy: wr[0][1], r: rr, class: 'asm-wheel' }), svg('circle', { cx: wr[1][0], cy: wr[1][1], r: rr, class: 'asm-wheel' }),
    svg('polyline', { points: [wr[0], P(0.42, 0.62), P(0.95, 0.78), wr[1]].map(p => p.join(',')).join(' '), class: 'asm-frame' }),
    svg('line', { x1: P(0.42, 0.62)[0], y1: P(0.42, 0.62)[1], x2: P(0.55, 0.32)[0], y2: P(0.55, 0.32)[1], class: 'asm-frame' }), svg('line', { x1: wr[0][0], y1: wr[0][1], x2: P(0.55, 0.32)[0], y2: P(0.55, 0.32)[1], class: 'asm-frame' }),
    st.motor ? svg('rect', { x: P(0.5, 0.3)[0] - 9, y: P(0.5, 0.3)[1] - 9, width: 18, height: 18, class: 'asm-motor' }) : null,
    svg('line', { x1: com[0], y1: com[1], x2: com[0] + ux * 330, y2: com[1] + uy * 330, class: 'asm-drop' }),
    txt(com[0] + 10, com[1] - 10, 'center of mass', 'asm-svg-label'), svg('circle', { cx: com[0], cy: com[1], r: 8, class: 'asm-com' }),
    svg('circle', { cx: rear[0], cy: rear[1], r: 5, class: 'asm-contact' }), svg('circle', { cx: front[0], cy: front[1], r: 5, class: 'asm-contact' }),
    txt(rear[0] - 8, rear[1] + 20, 'rear contact', 'asm-svg-small asm-end'), txt(front[0] + 8, front[1] + 20, 'front contact'),
    txt(Wd - 240, 52, T.b > 0 ? 'dashed: the line of gravity + braking' : 'dashed: straight down from the center of mass', 'asm-svg-small'),
    bar(Wd - 230, 90, T.rear, 'rear wheel load', rOver), bar(Wd - 230, 160, T.front, 'front wheel load', fOver),
    txt(Wd - 230, 222, `weight ${st.motor ? 'with' : 'without'} motor and battery`, 'asm-svg-small'), svg('rect', { x: Wd - 230, y: 228, width: W * barK, height: 6, class: 'asm-bar asm-bar--ghost' }));
}
export function tipBench(ctx) {
  const st = recall(ctx, 'tip', { slope: 0, brake: 0, motor: true, H: Math.round(TR1.y * 100) / 100 }), out = el('div', { class: 'asm-view' }), msg = live();
  const update = () => { put(out, tipSvg(st)); remember(ctx, 'tip', st); const T = tipLoads(st); msg.textContent = T.front <= 1e-6 ? 'Tips here: the front wheel carries nothing.' : T.rear <= 1e-6 ? 'Tips here: the rear wheel carries nothing.' : 'Both wheels carry load.'; };
  const Ss = sliderBox({ label: 'Slope (negative is downhill)', min: -60, max: 45, step: 5, value: st.slope, unit: '%', onInput: v => { st.slope = v; update(); } });
  const Bs = sliderBox({ label: 'Braking on a descent or flat (model)', min: 0, max: 1, step: 0.1, value: st.brake, unit: 'g', onInput: v => { st.brake = v; update(); } });
  const Hs = sliderBox({ label: 'Center-of-mass height', min: 0.7, max: 1.1, step: 0.05, value: st.H, unit: 'm', onInput: v => { st.H = v; update(); } });
  const Ms = toggle('Motor and battery on the bike', st.motor, on => { st.motor = on; st.H = on ? Math.round(TR1.y * 100) / 100 : HB; Hs.set(st.H); update(); });
  const set = o => { Object.assign(st, o); Ss.set(st.slope); Bs.set(st.brake); update(); };
  const node = tool('Tip bench',
    el('div', { class: 'asm-ctl-row' }, preset('Flat', () => set({ slope: 0, brake: 0 })), preset('A 33% climb', () => set({ slope: 33, brake: 0 })), preset('A 35% descent', () => set({ slope: -35, brake: 0 })), preset('A 50% descent', () => set({ slope: -50, brake: 0 })), Ms.node),
    el('div', { class: 'asm-ctl-grid' }, Ss.node, Bs.node, Hs.node), out, msg,
    description('The test bike side on, riding to the right, on a slope you set. Its center of mass is a dot, with a dashed line from it: straight down, or, when braking, tilted forward by the braking. Two bars with no numbers show the load on the rear and front wheels. When a bar reaches zero, it is hatched and says “tips here”, and the dashed line passes through that wheel’s contact point: the bike would tip back about the rear contact on a steep climb, or pitch over the front contact when braking. The motor and battery sit low and forward; turning them off removes them. Braking applies on the flat and on descents.'),
    modelLine(), notes(RIDE_NOTE, GRADE_NOTE, BENCH_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 5: the spin-up bench
// Two 2 kg wheels of radius 0.30 m (the benchmark's rear wheel, F3): yours with I = f m r² (f set by where the mass
// sits, hub 0.1 → rim 1), and the benchmark's I = 0.12 kg·m². The same model torque (1 N·m) spins both up for 2 s:
// α = τ ÷ I. A rider figure spins open or tucked at the model's rates (A9). No numbers.
const SPIN = { m: WHEELS.rear.m, r: WHEELS.rear.r, tq: 1, T: 2 };
const fOf = I => I / (SPIN.m * SPIN.r * SPIN.r);
function spinUpSvg(st, angA, angB, t, still) {
  const Wd = 640, Ht = 250, IA = st.f * SPIN.m * SPIN.r * SPIN.r, IB = WHEELS.rear.I, wA = SPIN.tq / IA * t, wB = SPIN.tq / IB * t, wMax = SPIN.tq / (0.1 * SPIN.m * SPIN.r * SPIN.r) * SPIN.T;
  const dots = (cx, cy, R, f) => { const rr = 12 + (R - 12) * f, out = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; out.push(svg('circle', { cx: cx + rr * Math.cos(a), cy: cy + rr * Math.sin(a), r: 5, class: 'asm-mass' })); } return out; };
  const W = (cx, f, ang, label, w) => svg('g', null, svg('g', { transform: `rotate(${ang * 180 / Math.PI} ${cx} 110)` }, wheel(cx, 110, 80, 0, { spokes: 6 }), ...dots(cx, 110, 80, f)),
    txt(cx, 214, label, 'asm-svg-label asm-mid'), txt(cx - 90, 236, 'spin'), svg('rect', { x: cx - 56, y: 228, width: 140, height: 10, class: 'asm-bar asm-bar--ghost' }), svg('rect', { x: cx - 56, y: 228, width: Math.max(1, 140 * Math.min(1, w / wMax)), height: 10, class: 'asm-bar' }));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw', role: 'img', 'aria-label': `Two wheels of the same mass under the same torque. Your wheel's mass sits ${st.f > 0.7 ? 'near the rim' : st.f < 0.35 ? 'near the hub' : 'between hub and rim'}. ${Math.abs(IA - IB) < 1e-3 ? 'They spin up together.' : IA > IB ? 'Your wheel spins up more slowly than the benchmark wheel.' : 'Your wheel spins up faster than the benchmark wheel.'}` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    W(170, st.f, angA, 'your wheel', wA), W(470, fOf(IB), angB, 'the benchmark wheel (F3)', wB), still ? txt(16, 20, 'the spin bars show each wheel’s spin after the same push') : null);
}
function riderSvg(st, ang) {
  const Wd = 300, Ht = 200, cx = 150, cy = 100, arm = st.tuck ? 26 : 62, rate = st.tuck ? TUCK.open / TUCK.tucked : 1;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'asm-draw asm-draw--small', role: 'img', 'aria-label': `A model rider spinning in the air, ${st.tuck ? 'tucked: spinning faster' : 'open: spinning slower'}.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'asm-bg' }),
    svg('g', { transform: `rotate(${ang * 180 / Math.PI} ${cx} ${cy})`, class: 'asm-rider' }, svg('circle', { cx, cy: cy - 30, r: 10 }), svg('line', { x1: cx, y1: cy - 20, x2: cx, y2: cy + 20 }),
      svg('line', { x1: cx - arm, y1: cy - 6, x2: cx + arm, y2: cy - 6 }), svg('line', { x1: cx, y1: cy + 20, x2: cx - arm * 0.6, y2: cy + 20 + arm * 0.5 }), svg('line', { x1: cx, y1: cy + 20, x2: cx + arm * 0.6, y2: cy + 20 + arm * 0.5 })),
    txt(10, Ht - 22, 'spin'), svg('rect', { x: 50, y: Ht - 30, width: 120, height: 10, class: 'asm-bar asm-bar--ghost' }), svg('rect', { x: 50, y: Ht - 30, width: 120 * rate / 1.6, height: 10, class: 'asm-bar' }),
    txt(10, Ht - 6, st.tuck ? 'tucked (model rider)' : 'open (model rider)'));
}
const CLAIMS = [
  ['“Spinning wheels hold a bike up, like gyroscopes.”', 'Kooijman and colleagues built a bicycle with extra counter-rotating wheels that cancel the wheels’ spin angular momentum. It still recovered to upright travel by itself (F4). The university’s news story: “neither gyro nor trail effects are needed for self-stability” (F5).'],
  ['“A bike needs its trail (the caster effect) to balance itself.”', 'The same team’s bicycle had no caster trail either, and it was still self-stable (F4, F5): no single feature is required.'],
  ['“So what does make a bike stable?”', 'The research: “various design variables … contribute to stability in complex interacting ways” (F4). Wheel spin can contribute, but it isn’t needed. Heavier wheels mostly mean more energy to spin them up.']
];
export function spinUpBench(ctx) {
  const st = recall(ctx, 'spinup', { f: 1, tuck: false }), out = el('div', { class: 'asm-view' }), rid = el('div', { class: 'asm-view' }), msg = live(), still = reducedMotion();
  let t = still ? SPIN.T : 0, angA = 0, angB = 0, ra = 0, last = 0, riderA = 0, raf2 = 0, playing = !still;
  const drawW = () => put(out, spinUpSvg(st, angA, angB, t, still));
  const drawR = () => put(rid, riderSvg(st, riderA));
  const go = () => {   // spin up from rest for 2 s of model time (shown over 4 s)
    if (still) { t = SPIN.T; drawW(); return; }
    cancelAnimationFrame(ra); t = 0; angA = 0; angB = 0; last = 0;
    const IA = st.f * SPIN.m * SPIN.r * SPIN.r, IB = WHEELS.rear.I;
    const step = now => { if (!out.isConnected && last) return; const dt = last ? Math.min(0.05, (now - last) / 1000) / 2 : 0; last = now; t = Math.min(SPIN.T, t + dt); angA = 0.5 * SPIN.tq / IA * t * t * 0.15; angB = 0.5 * SPIN.tq / IB * t * t * 0.15; drawW(); if (t < SPIN.T) ra = requestAnimationFrame(step); };
    ra = requestAnimationFrame(step);
  };
  const spinR = now => { if (!rid.isConnected && last) { raf2 = 0; return; } riderA += (st.tuck ? TUCK.open / TUCK.tucked : 1) * 0.04; drawR(); raf2 = playing ? requestAnimationFrame(spinR) : 0; void now; };
  const pause = button('Pause the rider', () => { playing = !playing; pause.textContent = playing ? 'Pause the rider' : 'Play the rider'; pause.setAttribute('aria-pressed', String(!playing)); if (playing && !raf2) raf2 = requestAnimationFrame(spinR); }, 'ls-btn--quiet asm-toggle');
  const update = () => { remember(ctx, 'spinup', st); t = still ? SPIN.T : 0; angA = 0; angB = 0; drawW(); drawR(); const IA = st.f * SPIN.m * SPIN.r * SPIN.r; msg.textContent = Math.abs(IA - WHEELS.rear.I) < 1e-3 ? 'The same as the benchmark wheel.' : IA > WHEELS.rear.I ? 'Your wheel is harder to spin up than the benchmark wheel.' : 'Your wheel is easier to spin up than the benchmark wheel.'; };
  const Fs = sliderBox({ label: 'Where the mass sits (0.1 near the hub, 1 at the rim)', min: 0.1, max: 1, step: 0.05, value: st.f, onInput: v => { st.f = v; update(); } });
  const Ts = toggle('Tuck the rider', st.tuck, on => { st.tuck = on; update(); });
  const set = f => { st.f = f; Fs.set(f); update(); };
  const node = tool('Spin-up bench',
    el('div', { class: 'asm-ctl-row' }, preset('Ring: all at the rim', () => set(1)), preset('Disc: spread evenly', () => set(0.5)), preset('Like the benchmark wheel', () => set(Math.round(fOf(WHEELS.rear.I) * 100) / 100)), button('Spin up', go, 'ls-btn--primary')),
    Fs.node, out, el('div', { class: 'asm-ctl-row' }, Ts.node, still ? null : pause), rid, msg,
    el('div', { class: 'asm-claims' }, el('p', { class: 'ls-kicker' }, 'Claim cards'), CLAIMS.map(([c, r]) => el('details', { class: 'ms-explain' }, el('summary', null, c), el('p', { class: 'ls-p' }, r)))),
    description('Two wheels with the same mass side by side. On yours, eight weights sit where the slider puts them, from near the hub to out at the rim; the other is the benchmark bicycle’s rear wheel. “Spin up” gives both the same torque for the same time, and a spin bar under each shows how fast it ends up turning, with no numbers: the wheel with its mass farther out lags. Below, a stick-figure model rider spins in the air; tucking pulls the arms and legs in, and the rider spins faster. Last, three claim cards, each with what the research found.'),
    modelLine(), notes(BENCH_NOTE));
  update();
  if (playing) raf2 = requestAnimationFrame(spinR);
  return node;
}
export { N1 };
