// Hot Rotor: the benches (spec B3, B5). Every drawing comes from the model
// (logic/model.js, through the kit's thermal.js and fluids.js), and no graded
// answer reads a drawn position. No bench prints a number a question asks
// for: thermometers, bars, arrows and needles carry no values; the readout
// bench's scales have ticks every 50 K, 50 °C and 100 °F only; the cooling
// trace's gridlines are every 50 °C and 10 s. Sliders show only what the
// student sets. The art is the lab's own line drawing (a two-part rotor,
// three thermometer scales, a slope with a rider, a cable car, a tire's
// gauge, a box of energy packets; no photos, no logos, no brands). "Hotter"
// and "cooler", "in" and "out" are words, arrow directions and sizes, never
// colour alone. Controls work by keyboard (buttons, native sliders with typed
// boxes, radio groups, and a slider role on the readout line) and are built
// once; only the drawing redraws, so focus stays put. Moving benches are
// still under reduced motion (the end state is drawn). Settings are kept in
// the lab's progress (getData / setData) so the report can show which tools
// were used. Each bench states its model beside it.

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { MODEL_LINES, LEAVES_OUT, MODEL_NOTE, STUDY_NOTE, MASS, SPLIT, C, K, M_RING, RING, SECTION, AIR, H_COOL, FIN_BOOST, E_RING, A_ARMS, D_ARMS, T_HALT_K, T_PEAK_K, T_HALT_C, V_SEC,
  H_VAL, H_MID, H_TOP, TIRE, T_TENT, EFF, cToK, kToC, cToF, fToC, equilibriumTemp, riseFrom, conductionRate, radiationPower, convectionPower, pressureAtFixedVolume, nasaPressure, nasaTemperature } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'hr-notes' }, ts.map(t => el('p', { class: 'ls-small hr-note' }, voice(t))));
export const modelLine = key => el('div', null, el('p', { class: 'ls-small hr-model' }, el('b', null, 'Model: '), voice(MODEL_LINES[key])), el('p', { class: 'ls-small hr-leaves' }, voice(LEAVES_OUT)));
const details = (summary, ...kids) => el('details', { class: 'ms-explain hr-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'hr-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'hr-live ls-sr', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet hr-preset');
// A slider with a typed box beside it. The box takes exact values; the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input hr-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? ' ' + o.unit : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s,]/g, '')); if (isFinite(raw)) { const st = o.step || 0.01, v = +(Math.round(Math.min(o.max, Math.max(o.min, raw)) / st) * st).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'hr-sliderbox' }, s.node, box), set: exact, input: s.input };
}
function toggle(label, on, onFlip) {
  const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onFlip(on); }, 'ls-btn--quiet hr-toggle', { 'aria-pressed': String(on) });
  return { node: b, set: v => { on = v; b.setAttribute('aria-pressed', String(on)); } };
}
const remark = (seg, label) => seg.querySelectorAll('[role=radio]').forEach(b => { const on = b.textContent === label; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 2) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'hr-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
export const txt = (x, y, t, cls = 'hr-svg-small', extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, t);
// An unnumbered dial: a half circle and a needle at frac (0..1); an optional ghost needle.
function dial(cx, cy, r, frac, name, ghost) {
  const at = f => { const a = Math.PI * (1 - Math.max(0, Math.min(1, f))); return [cx + (r - 10) * Math.cos(a), cy - (r - 10) * Math.sin(a)]; };
  const [nx, ny] = at(frac);
  return svg('g', { class: 'hr-dial' }, svg('path', { d: `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`, class: 'hr-dial-face' }),
    ghost === undefined ? null : (([gx, gy]) => svg('line', { x1: cx, y1: cy, x2: gx, y2: gy, class: 'hr-needle hr-needle--ghost' }))(at(ghost)),
    svg('line', { x1: cx, y1: cy, x2: nx, y2: ny, class: 'hr-needle' }), svg('circle', { cx, cy, r: 4, class: 'hr-hub' }), txt(cx, cy + 18, name, 'hr-svg-small hr-mid'));
}
// A two-part rotor seen face on: the steel ring, six arms and the aluminium centre. Wavy lines grow with "how hot".
export function rotor(cx, cy, r, hot = 0) {
  const arms = [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + 0.3; return svg('line', { x1: cx + r * 0.34 * Math.cos(a), y1: cy + r * 0.34 * Math.sin(a), x2: cx + r * 0.74 * Math.cos(a + 0.25), y2: cy + r * 0.74 * Math.sin(a + 0.25), class: 'hr-arm' }); });
  const waves = Array.from({ length: Math.round(Math.max(0, Math.min(1, hot)) * 4) }, (_, i) => svg('path', { d: `M ${cx - r - 8 - i * 6} ${cy - 10} q -4 5 0 10 q 4 5 0 10`, class: 'hr-wave' }));
  return svg('g', { class: 'hr-rotor' }, svg('circle', { cx, cy, r, class: 'hr-ring' }), svg('circle', { cx, cy, r: r * 0.78, class: 'hr-ring-in' }), ...arms, svg('circle', { cx, cy, r: r * 0.34, class: 'hr-centre' }), ...waves);
}
// A thermometer: bulb and tube from y0 (cold end) to y1; fill to frac; named marks (no numbers).
function thermometer(x, y0, y1, frac, marks, name) {
  const f = Math.max(0, Math.min(1, frac)), top = y0 - f * (y0 - y1);
  return svg('g', { class: 'hr-thermo' }, svg('rect', { x: x - 7, y: y1 - 4, width: 14, height: y0 - y1 + 8, rx: 7, class: 'hr-tube' }), svg('circle', { cx: x, cy: y0 + 12, r: 13, class: 'hr-bulb' }),
    svg('rect', { x: x - 4, y: top, width: 8, height: y0 - top + 6, class: 'hr-fill' }),
    ...marks.map(([mf, label]) => { const y = y0 - Math.max(0, Math.min(1, mf)) * (y0 - y1); return svg('g', null, svg('line', { x1: x - 14, y1: y, x2: x + 14, y2: y, class: 'hr-mark' }), txt(x - 20, y + 4, label, 'hr-svg-small hr-end')); }),
    frac > 1 ? txt(x, y1 - 10, '↑ off the top', 'hr-svg-small hr-mid') : null, name ? txt(x, y0 + 42, name, 'hr-svg-small hr-mid') : null);
}
// One horizontal bar per row: [label, value, cls]; scaled to max; no numbers.
const bars = (x, y, w, rows, max, gap = 30) => rows.map(([label, v, cls], i) => svg('g', null, txt(x, y + i * gap + 13, label, 'hr-svg-small'),
  svg('rect', { x: x + 150, y: y + i * gap, width: Math.max(1, w * Math.max(0, v) / max), height: 16, class: 'hr-bar ' + (cls || '') })));

// ================================================================ Lesson 1: the readout bench
// Three scales side by side (K, °C, °F), lined up so one horizontal line crosses all three. The line moves from
// 250 K to 600 K (drag, or the arrow keys in 5 K steps); its value is never printed. Landmarks are named.
const KMIN = 250, KMAX = 600, YK = k => 340 - (k - KMIN) / (KMAX - KMIN) * 300;
const LANDMARKS = [[cToK(AIR.tTop), 'the start’s air'], [cToK(100), 'water boils'], [T_PEAK_K, 'pads grip best (study)'], [T_HALT_K, 'study stopped here']];
const nearestWords = k => { const hit = LANDMARKS.find(([m]) => Math.abs(m - k) < 2.6); if (hit) return 'on the mark: ' + hit[1]; const lo = Math.floor(k / 50) * 50; return k % 50 === 0 ? `on the ${k} kelvin tick` : `between the ${lo} and ${lo + 50} kelvin ticks`; };
function readoutSvg(k) {
  const Wd = 460, Ht = 380, cols = [[220, 'K', [250, 300, 350, 400, 450, 500, 550, 600].map(v => [v, String(v)])], [300, '°C', [0, 50, 100, 150, 200, 250, 300].map(c => [cToK(c), String(c)])],
    [380, '°F', [0, 100, 200, 300, 400, 500, 600].map(f => [cToK(fToC(f)), String(f)])]];
  const y = YK(k);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw hr-draw--readout', 'aria-hidden': 'true' },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
    rotor(52, 36, 20, (k - 280) / 300), txt(80, 32, k > 400 ? 'hotter' : k < 300 ? 'cool' : 'warm', 'hr-svg-small'),
    ...cols.map(([x, name, ticks]) => svg('g', null, svg('line', { x1: x, y1: 36, x2: x, y2: 344, class: 'hr-axis' }), txt(x, 24, name, 'hr-svg-label hr-mid'),
      ...ticks.map(([kk, label]) => svg('g', null, svg('line', { x1: x - 6, y1: YK(kk), x2: x + 6, y2: YK(kk), class: 'hr-tick' }), txt(x + 9, YK(kk) + 4, label, 'hr-svg-tiny'))))),
    ...LANDMARKS.map(([kk, label]) => svg('g', null, svg('line', { x1: 190, y1: YK(kk), x2: 214, y2: YK(kk), class: 'hr-mark' }), txt(186, YK(kk) + 4, label, 'hr-svg-small hr-end'))),
    svg('line', { x1: 196, y1: y, x2: 450, y2: y, class: 'hr-readline' }), svg('circle', { cx: 196, cy: y, r: 9, class: 'hr-handle' }),
    txt(10, 370, 'drag the line, or use the arrow keys', 'hr-svg-small'));
}
// The equilibrium half: a hot ring and a cool partner; bar width = joules per degree (to scale), height = temperature.
const PARTNERS = { centre: { label: 'the centre', C: RING.centre, T: 20 }, air: { label: 'the air', C: 1e5, T: 20 } };
function swapSvg(st, t) {
  const p = PARTNERS[st.partner], Te = equilibriumTemp(RING.C, 150, p.C, p.T), Tr = 150 + (Te - 150) * t, Tp = p.T + (Te - p.T) * t;
  const Wd = 640, Ht = 230, base = 190, hT = T => (T / 160) * 150, wR = RING.C * 2.2, wP = Math.min(330, p.C * 2.2);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': `Two bars: the ring, ${wR > wP ? 'wider' : 'about as wide as'} ${p.label}${st.partner === 'air' ? ', which runs off the edge' : ''}. Width is joules per degree; height is how hot. ${t >= 1 ? 'They have swapped energy and now stand at one level.' : 'The ring stands higher: hotter.'}` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }), svg('line', { x1: 20, y1: base, x2: 620, y2: base, class: 'hr-axis' }),
    svg('rect', { x: 60, y: base - hT(Tr), width: wR, height: hT(Tr), class: 'hr-block hr-block--hot' }), txt(60 + wR / 2, base + 18, 'the ring', 'hr-svg-small hr-mid'),
    svg('rect', { x: 240, y: base - hT(Tp), width: wP, height: hT(Tp), class: 'hr-block' }), txt(240 + Math.min(wP, 300) / 2, base + 18, p.label + (st.partner === 'air' ? ' (runs off the edge)' : ''), 'hr-svg-small hr-mid'),
    t < 1 ? arrow(70 + wR, base - hT(Tr) / 2, 232, base - hT(Tp) / 2 - 4, 'hr-arrow--heat') : null, t < 1 ? txt(70 + wR + 8, base - hT(Tr) / 2 - 12, 'heat: hotter → cooler', 'hr-svg-small') : txt(60, 24, 'one level: thermal equilibrium, no more net heat', 'hr-svg-label'),
    txt(20, 222, 'width = joules per degree · height = how hot · no numbers', 'hr-svg-tiny'));
}
export function readoutBench(ctx) {
  const st = recall(ctx, 'readout', { k: 300, partner: 'centre' }), out = el('div', { class: 'hr-view hr-view--drag' }), swapOut = el('div', { class: 'hr-view' }), msg = live(), still = reducedMotion();
  let swapT = 0, raf = 0;
  const line = el('div', { class: 'hr-line-ctl', role: 'slider', tabindex: '0', 'aria-label': 'The line across the three scales, in kelvin', 'aria-valuemin': String(KMIN), 'aria-valuemax': String(KMAX) });
  const drawLine = () => { put(line, readoutSvg(st.k)); line.setAttribute('aria-valuenow', String(st.k)); line.setAttribute('aria-valuetext', nearestWords(st.k)); };
  const update = () => { drawLine(); remember(ctx, 'readout', st); msg.textContent = 'The line is ' + nearestWords(st.k) + '.'; };
  const move = k => { st.k = Math.min(KMAX, Math.max(KMIN, Math.round(k / 5) * 5)); update(); };
  line.addEventListener('keydown', e => { const d = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5, PageUp: 50, PageDown: -50 }[e.key]; if (e.key === 'Home') { e.preventDefault(); move(KMIN); } else if (e.key === 'End') { e.preventDefault(); move(KMAX); } else if (d !== undefined) { e.preventDefault(); move(st.k + d); } });
  line.addEventListener('pointerdown', e => {
    const s = line.querySelector('svg'); if (!s) return; line.focus();
    const go = ev => { const r = s.getBoundingClientRect(), yy = (ev.clientY - r.top) * 380 / r.height; move(KMIN + (340 - yy) / 300 * (KMAX - KMIN)); };
    go(e); const up = () => { window.removeEventListener('pointermove', go); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', go); window.addEventListener('pointerup', up);
  });
  put(out, line, el('p', { class: 'ls-small hr-scroll-cue', 'aria-hidden': 'true' }, 'Scroll sideways for °C and °F →'));
  const drawSwap = () => put(swapOut, swapSvg(st, swapT));
  const swap = () => {
    if (still) { swapT = 1; drawSwap(); msg.textContent = 'They have swapped energy: one level now.'; return; }
    cancelAnimationFrame(raf); let t0 = 0;
    const step = now => { if (!swapOut.isConnected) return; if (!t0) t0 = now; swapT = Math.min(1, (now - t0) / 1600); drawSwap(); if (swapT < 1) raf = requestAnimationFrame(step); else msg.textContent = 'They have swapped energy: one level now.'; };
    raf = requestAnimationFrame(step);
  };
  const Ps = segs('The ring swaps energy with', Object.entries(PARTNERS).map(([k, p]) => ({ label: p.label, value: k })), st.partner, v => { st.partner = v; swapT = 0; drawSwap(); remember(ctx, 'readout', st); });
  const node = tool('Readout bench',
    el('div', { class: 'hr-ctl-row' }, preset('The study’s halt', () => move(T_HALT_K)), preset('The pads’ best grip', () => move(T_PEAK_K)), preset('The start’s air', () => move(cToK(AIR.tTop)))),
    out, msg,
    el('div', { class: 'hr-ctl-row' }, Ps, button('Let them swap', swap, 'ls-btn--primary'), button('Reset', () => { swapT = 0; drawSwap(); }, 'ls-btn--quiet')), swapOut,
    description('Three thermometer scales stand side by side: kelvin on the left, degrees Celsius in the middle, degrees Fahrenheit on the right, lined up so that one horizontal line crosses all three at the same temperature. Ticks are every 50 kelvin, every 50 °C and every 100 °F. Named marks beside the kelvin scale: the start’s air, water boils, the pads grip best (from the study) and the study stopped here. Move the line by dragging or with the arrow keys; it is never labelled with a number, so read the scales yourself. The Fahrenheit ticks sit closer together: a Fahrenheit degree is smaller, so the same change stretches 1.8 times as far. A small rotor shows wavier lines as the line climbs. Below, two bars: the hot ring and a cool partner (the centre, or the air). Each bar’s width is how many joules it holds per degree, to scale; its height is how hot it is. “Let them swap” moves both heights until they meet: the partner that holds more per degree moves less. With reduced motion the swap shows its end at once.'),
    modelLine('readout'));
  update(); drawSwap();
  return node;
}

// ================================================================ Lesson 2: the stop bench
// One stop: the motion's energy becomes heat in the front and rear rings; the ring's thermometer rises (no numbers,
// named marks). The steep section: per-second bars for PE lost, drag and brakes; the ring climbs for 20 s, no cooling.
const MATS = { steel: { label: 'steel', c: C.steel }, aluminum: { label: 'aluminium', c: C.aluminum }, copper: { label: 'copper', c: C.copper } };
const THERMO_MAX = 650, thermoMarks = [[kToC(T_PEAK_K) / THERMO_MAX, 'pads grip best'], [T_HALT_C / THERMO_MAX, 'the study stopped here']];
function stopSvg(st, t) {
  const ke = 0.5 * MASS * st.v ** 2, front = st.share / 100 * ke, rise = riseFrom(front, st.m, MATS[st.mat].c), keMax = 0.5 * MASS * 20 ** 2, Wd = 640, Ht = 320;
  const w = 330 * ke / keMax, wf = w * st.share / 100;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': `One stop from ${st.v} metres per second. The motion’s energy bar ${t > 0 ? 'turns into heat: the front ring’s part is ' + (st.share > 50 ? 'the bigger' : 'half') : 'is full'}. The front ring’s thermometer ${t > 0 ? (AIR.tValley + rise > THERMO_MAX ? 'runs off the top' : AIR.tValley + rise > T_HALT_C ? 'passes the mark where the study stopped' : AIR.tValley + rise > kToC(T_PEAK_K) ? 'passes the pads’ best-grip mark' : 'rises, staying under the pads’ best-grip mark') : 'is at the air’s temperature'}.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
    txt(20, 30, 'before the stop', 'hr-svg-label'), svg('rect', { x: 20, y: 40, width: Math.max(1, w * (1 - t)), height: 20, class: 'hr-bar' }), svg('rect', { x: 20, y: 40, width: w, height: 20, class: 'hr-bar hr-bar--ghost' }), txt(30 + w, 55, 'motion (KE)', 'hr-svg-small'),
    txt(20, 100, 'after: heat in the rings', 'hr-svg-label'), svg('rect', { x: 20, y: 110, width: Math.max(1, wf * t), height: 20, class: 'hr-bar hr-bar--hot' }), svg('rect', { x: 20 + wf, y: 110, width: Math.max(1, (w - wf) * t), height: 20, class: 'hr-bar hr-bar--rear' }),
    txt(20, 150, 'front ring', 'hr-svg-small'), txt(24 + wf, 150, 'rear ring', 'hr-svg-small'),
    rotor(110, 240, 46, t * Math.min(1, (AIR.tValley + rise) / 400)), txt(110, 306, `front ring: ${MATS[st.mat].label}`, 'hr-svg-small hr-mid'),
    thermometer(520, 270, 40, (AIR.tValley + rise * t) / THERMO_MAX, thermoMarks, 'the front ring'),
    txt(250, 220, 'every bit of heat into the ring at first:', 'hr-svg-small'), txt(250, 238, 'an upper estimate', 'hr-svg-small'));
}
function steepSvg(t) {
  const Wd = 640, Ht = 330, perS = Math.max(SECTION.pe, 1), x0 = 30, y0 = 160, run = 240, Tnow = AIR.tValley + SECTION.front * t / RING.C;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': `The steep section: a 20% slope at a steady 10 metres per second. Each second, the potential energy lost is the longest bar; drag takes a short bar and the brakes the rest. The timer is ${t >= 20 ? 'at 20 seconds' : 'running'}; the front ring’s thermometer ${Tnow > T_HALT_C ? 'has passed the mark where the study stopped' : 'is climbing'}. No cooling yet: that’s Lesson 3.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
    svg('polygon', { points: `${x0},${y0 - run * 0.2} ${x0 + run},${y0} ${x0},${y0}`, class: 'hr-slope' }), txt(x0, y0 + 18, '20% grade, steady 10 m/s', 'hr-svg-small'),
    (() => { const rx = x0 + 120, ry = y0 - (run - 120) * 0.2 - 14; return svg('g', { class: 'hr-rider' }, svg('circle', { cx: rx - 14, cy: ry + 3, r: 9 }), svg('circle', { cx: rx + 16, cy: ry + 9, r: 9 }), svg('line', { x1: rx - 14, y1: ry + 3, x2: rx + 2, y2: ry - 10 }), svg('line', { x1: rx + 2, y1: ry - 10, x2: rx + 16, y2: ry + 9 }), svg('circle', { cx: rx + 4, cy: ry - 34, r: 6 }), svg('line', { x1: rx + 2, y1: ry - 28, x2: rx + 2, y2: ry - 10 })); })(),
    txt(20, 200, 'each second', 'hr-svg-label'),
    ...bars(20, 210, 200, [['PE lost', SECTION.pe], ['drag takes', SECTION.drag, 'hr-bar--rear'], ['the brakes take', SECTION.brake, 'hr-bar--hot']], perS, 28),
    thermometer(520, 270, 40, Tnow / THERMO_MAX, thermoMarks, 'the front ring'),
    txt(300, 30, 'timer', 'hr-svg-label'), svg('rect', { x: 300, y: 40, width: 120, height: 12, class: 'hr-bar hr-bar--ghost' }), svg('rect', { x: 300, y: 40, width: Math.max(1, 120 * t / 20), height: 12, class: 'hr-bar' }),
    ...[0, 5, 10, 15, 20].map(s => txt(300 + s * 6, 68, String(s), 'hr-svg-tiny hr-mid')), txt(426, 52, 's', 'hr-svg-tiny'),
    txt(300, 100, 'no cooling yet: Lesson 3', 'hr-svg-small'));
}
export function stopBench(ctx) {
  const st = recall(ctx, 'stop', { tab: 'stop', v: 15, mat: 'steel', m: M_RING, share: SPLIT * 100 }), out = el('div', { class: 'hr-view' }), msg = live(), still = reducedMotion();
  let t = 0, ts = 0, raf = 0;
  const draw = () => put(out, st.tab === 'stop' ? stopSvg(st, t) : steepSvg(ts));
  const update = () => { draw(); remember(ctx, 'stop', st); };
  const animate = (dur, setT, done) => { if (still) { setT(1); draw(); done(); return; } cancelAnimationFrame(raf); let t0 = 0; const step = now => { if (!out.isConnected) return; if (!t0) t0 = now; const f = Math.min(1, (now - t0) / dur); setT(f); draw(); if (f < 1) raf = requestAnimationFrame(step); else done(); }; raf = requestAnimationFrame(step); };
  const stop = () => { if (st.tab !== 'stop') return; const rise = riseFrom(st.share / 100 * 0.5 * MASS * st.v ** 2, st.m, MATS[st.mat].c), T = AIR.tValley + rise;
    animate(1000, f => { t = f; }, () => { msg.textContent = `Stopped from ${st.v} m/s. The front ring ${T > T_HALT_C ? 'passed the mark where the study stopped' : T > kToC(T_PEAK_K) ? 'passed the pads’ best-grip mark' : 'stayed under the pads’ best-grip mark'}.`; }); };
  const runSection = () => { if (st.tab !== 'steep') return; animate(5000, f => { ts = 20 * f; }, () => { msg.textContent = 'Twenty seconds on the steep section with no cooling: the ring has passed the mark where the study stopped.'; }); };
  const Vs = sliderBox({ label: 'Speed before the stop', min: 5, max: 20, step: 1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; t = 0; update(); } });
  const Ms = sliderBox({ label: 'The ring’s mass (model)', min: 0.06, max: 0.15, step: 0.005, value: st.m, unit: 'kg', onInput: v => { st.m = v; t = 0; update(); } });
  const Ss = sliderBox({ label: 'Front share (model value)', min: 50, max: 70, step: 5, value: st.share, unit: '%', onInput: v => { st.share = v; t = 0; update(); } });
  const Mt = segs('The ring’s material (same mass)', Object.entries(MATS).map(([k, m]) => ({ label: m.label, value: k })), st.mat, v => { st.mat = v; t = 0; update(); });
  const stopBtn = button('Stop', stop, 'ls-btn--primary'), runBtn = button('Run 20 seconds', runSection, 'ls-btn--primary');
  const stopCtl = el('div', null, el('div', { class: 'hr-ctl-row' }, preset('15 m/s, steel, 0.100 kg, 60%', () => { Object.assign(st, { v: 15, mat: 'steel', m: M_RING, share: SPLIT * 100 }); Vs.set(st.v); Ms.set(st.m); Ss.set(st.share); remark(Mt, 'steel'); t = 0; update(); }), stopBtn),
    el('div', { class: 'hr-ctl-grid' }, Vs.node, Ms.node, Ss.node), Mt);
  const steepCtl = el('div', { class: 'hr-ctl-row' }, runBtn, button('Reset', () => { ts = 0; draw(); }, 'ls-btn--quiet'));
  const showTab = () => { stopCtl.hidden = st.tab !== 'stop'; steepCtl.hidden = st.tab !== 'steep'; update(); };
  const Tabs = segs('Bench', [{ label: 'One stop', value: 'stop' }, { label: 'The steep section', value: 'steep' }], st.tab, v => { st.tab = v; showTab(); });
  const node = tool('Stop bench', Tabs, stopCtl, steepCtl, out, msg,
    description('One stop: at the top, a bar for the motion’s energy before the stop. Press “Stop” (or Space on the button) and it empties into a second bar, split into the front ring’s heat and the rear ring’s heat by the front share. A rotor and a thermometer show the front ring warming from the valley air. The thermometer has no numbers, only two named marks: where the pads grip best, and where the study stopped its tests. A faster stop, a lighter ring, or a material that needs fewer joules per kilogram per degree, and it climbs higher; double the speed and the rise is four times as big. The steep section: a 20% slope with a rider at a steady speed. Bars show each second’s potential energy lost, the part air drag takes, and the rest, which the brakes take. “Run 20 seconds” runs a timer (sped up), and the ring’s thermometer climbs past the study’s mark with no cooling at all. With reduced motion, the end state is drawn at once.'),
    modelLine('stop'), notes(MODEL_NOTE));
  showTab();
  return node;
}

// ================================================================ Lesson 3: the cooling bench
// The steep section with cooling: C dT/dt = P_in − h(T − T_air) (convection only, as the lesson's plateau). A trace,
// gridlines every 50 °C and 10 s, the 550 K halt dashed and named. Three arrows sized to the model's conduction
// (to the centre, taken halfway between the ring and the air: a drawing choice), convection and radiation powers.
const T_END = 120, DT = 0.25;
export function coolTrace(st) {
  const Cr = st.m * C.steel, h = H_COOL[st.v] * (st.fins ? FIN_BOOST : 1), P = st.brake ? SECTION.front : 0, pts = [];
  let T = st.brake ? AIR.tValley : 250;
  for (let s = 0; s <= T_END + 1e-9; s += DT) { pts.push([s, T]); T += (P - convectionPower(h, T, AIR.tValley)) * DT / Cr; }
  return { pts, h, P };
}
function coolSvg(st, f) {
  const Wd = 640, Ht = 340, gx = 60, gy = 30, gw = 420, gh = 254, X = s => gx + s / T_END * gw, Y = T => gy + gh - Math.min(T, 600) / 600 * gh;
  const { pts, h } = coolTrace(st), shown = pts.slice(0, Math.max(2, Math.round(pts.length * f))), T = shown[shown.length - 1][1];
  const grid = []; for (let s = 0; s <= T_END; s += 10) grid.push(svg('line', { x1: X(s), y1: gy, x2: X(s), y2: gy + gh, class: 'hr-grid' }), s % 30 === 0 ? txt(X(s), gy + gh + 16, String(s), 'hr-svg-tiny hr-mid') : null);
  for (let c = 0; c <= 600; c += 50) grid.push(svg('line', { x1: gx, y1: Y(c), x2: gx + gw, y2: Y(c), class: 'hr-grid' }), c % 100 === 0 ? txt(gx - 6, Y(c) + 4, String(c), 'hr-svg-tiny hr-end') : null);
  const kc = st.centre === 'aluminum' ? K.aluminum : K.stainless, cond = conductionRate(kc, A_ARMS, (T - AIR.tValley) / 2, D_ARMS), conv = convectionPower(h, T, AIR.tValley), rad = radiationPower(E_RING, RING.area, cToK(T)) - radiationPower(E_RING, RING.area, cToK(AIR.tValley));
  const len = p => Math.min(110, 8 + 3.2 * Math.sqrt(Math.max(0, p))), cx = 560, cy = 150;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': `A graph of the ring’s temperature against time. ${st.brake ? 'With the brake on, it climbs fast, then flattens to a plateau ' + (AIR.tValley + SECTION.front / h > T_HALT_C ? 'above' : 'below') + ' the dashed line where the study stopped' : 'With the brake off, it falls from hot towards the air’s temperature, fast at first, then slower'}. Beside it, the rotor with three arrows: convection ${conv > cond ? 'the longest' : 'shorter than conduction'}, conduction to the centre, and a short radiation arrow.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }), ...grid,
    svg('line', { x1: gx, y1: gy + gh, x2: gx + gw, y2: gy + gh, class: 'hr-axis' }), svg('line', { x1: gx, y1: gy, x2: gx, y2: gy + gh, class: 'hr-axis' }),
    txt(gx + gw, gy + gh + 32, 'time (s)', 'hr-svg-small hr-end'), txt(6, 14, 'ring (°C)', 'hr-svg-small'),
    svg('line', { x1: gx, y1: Y(T_HALT_C), x2: gx + gw, y2: Y(T_HALT_C), class: 'hr-halt' }), txt(gx + 6, Y(T_HALT_C) - 6, 'the study stopped here (550 K)', 'hr-svg-small'),
    svg('polyline', { points: shown.map(([s, TT]) => `${X(s)},${Y(TT)}`).join(' '), class: 'hr-curve' }), T > 600 ? txt(gx + gw - 4, gy + 14, '↑ off the top', 'hr-svg-small hr-end') : null,
    rotor(cx, cy, 34, Math.min(1, (T - 20) / 400)),
    arrow(cx, cy - 40, cx, cy - 40 - len(conv), 'hr-arrow--heat'), txt(cx + 8, cy - 50 - len(conv) / 2, 'convection', 'hr-svg-small'),
    arrow(cx - 14, cy, cx - 14 - Math.min(40, len(cond) / 2), cy + len(cond) / 2, 'hr-arrow--cond'), txt(cx - 28, cy + 34 + len(cond) / 2, 'conduction to the centre', 'hr-svg-small hr-mid'),
    arrow(cx + 40, cy, cx + 40 + len(rad), cy, 'hr-arrow--rad'), txt(Wd - 8, cy + 24, 'radiation', 'hr-svg-small hr-end'),
    txt(cx, 300, 'arrows: longer = more watts', 'hr-svg-tiny hr-mid'), txt(cx, 316, 'no numbers', 'hr-svg-tiny hr-mid'));
}
export function coolingBench(ctx) {
  const st = recall(ctx, 'cool', { v: 10, centre: 'aluminum', m: M_RING, fins: false, brake: true }); if (!st.v && st.brake) st.brake = false;   // no braking in still air
  const out = el('div', { class: 'hr-view' }), msg = live(), still = reducedMotion();
  let f = still ? 1 : 0, raf = 0;
  const draw = () => put(out, coolSvg(st, f));
  const say2 = () => { const { h, P } = coolTrace(st), plateau = AIR.tValley + P / h; msg.textContent = st.brake ? `Brake on (the section’s brake power), airflow ${st.v} m/s${st.fins ? ', more fin area' : ''}: the trace flattens ${plateau > T_HALT_C ? 'above' : 'below'} the study’s line.` : `Brake off, ${st.v ? `airflow ${st.v} m/s` : 'still air'}: the ring cools towards the air, fast at first.`; };
  const play = () => { if (still) { f = 1; draw(); say2(); return; } cancelAnimationFrame(raf); let t0 = 0; const step = now => { if (!out.isConnected) return; if (!t0) t0 = now; f = Math.min(1, (now - t0) / 3000); draw(); if (f < 1) raf = requestAnimationFrame(step); else say2(); }; raf = requestAnimationFrame(step); };
  const update = () => { remember(ctx, 'cool', st); play(); };
  // Airflow sets h only; the brake power stays at the steep section's 10 m/s value (Addendum 1, B1). No airflow means
  // the bike is stopped, so there is no braking: picking 0 turns the brake off, and turning the brake on picks 10 m/s.
  const Ss = segs('Airflow past the rotor (sets h, a model value)', [0, 5, 10, 15].map(v => ({ label: `${v} m/s`, value: v })), st.v, v => { st.v = v; if (!v && st.brake) { st.brake = false; Bs.set(false); } update(); });
  const Cs = segs('The centre and arms', [{ label: 'aluminium', value: 'aluminum' }, { label: 'stainless steel', value: 'stainless' }], st.centre, v => { st.centre = v; update(); });
  const Ms = sliderBox({ label: 'The ring’s mass (model)', min: 0.06, max: 0.15, step: 0.005, value: st.m, unit: 'kg', onInput: v => { st.m = v; update(); } });
  const Fs = toggle('More fin area', st.fins, on => { st.fins = on; update(); }), Bs = toggle('Brake on', st.brake, on => { st.brake = on; if (on && !st.v) { st.v = V_SEC; remark(Ss, `${st.v} m/s`); } update(); });
  const set = o => { Object.assign(st, o); remark(Ss, `${st.v} m/s`); remark(Cs, st.centre === 'aluminum' ? 'aluminium' : 'stainless steel'); Ms.set(st.m); Fs.set(st.fins); Bs.set(st.brake); update(); };
  const node = tool('Cooling bench',
    el('div', { class: 'hr-ctl-row' }, preset('The steep section at 10 m/s', () => set({ v: 10, centre: 'aluminum', m: M_RING, fins: false, brake: true })), preset('The bigger-area design', () => set({ v: 10, fins: true, brake: true })), Fs.node, Bs.node),
    el('div', { class: 'hr-ctl-grid' }, el('div', null, el('p', { class: 'ls-small hr-seg-label', 'aria-hidden': 'true' }, 'Airflow past the rotor (sets h)'), Ss), el('div', null, el('p', { class: 'ls-small hr-seg-label', 'aria-hidden': 'true' }, 'The centre and arms'), Cs)), el('p', { class: 'ls-small hr-held' }, voice(`Airflow changes only how fast heat leaves (h). With the brake on, the brake power stays at the steep section’s value at ${V_SEC} m/s, so this bench isn’t about how fast to ride: on the real slope, going faster also makes the brakes take more power.`)), Ms.node, out, msg,
    description('A graph of the front ring’s temperature against time, with grid lines every 50 °C and every 10 seconds, and a dashed line where the study stopped its tests (550 kelvin). With the brake on, the trace starts at the valley air’s temperature, climbs steeply, then bends and flattens: the plateau is where heat goes out as fast as the brakes put it in. More airflow past the rotor or more fin area raises h and lowers the plateau, with the brake power held at the steep section’s value (riding faster would also make the brakes take more power, so this isn’t about riding speed); with no airflow the bike is stopped, so the brake is off; a heavier ring climbs more slowly but flattens at the same level. With the brake off, the trace starts hot and falls towards the air, fastest at first. The trace counts convection only, as the lesson’s plateau does. Beside the graph, the rotor with three arrows whose lengths grow with the model’s watts: convection up into the air, conduction through the arms to the centre (longer with aluminium arms than stainless steel), and a short radiation arrow. With reduced motion, the whole trace is drawn at once.'),
    modelLine('cool'), notes(MODEL_NOTE, STUDY_NOTE));
  draw(); if (!still) play(); else say2();
  return node;
}

// ================================================================ Lesson 4: the lift bench
// The cable car with a thermometer. Bars: the tire's absolute pressure and the air outside; the gauge dial shows the
// gap (no numbers), with a ghost needle for Unit 8's answer (no cold). The first-law ledger: Q, W and ΔE_int as
// arrows with direction words (illustrative sizes, not a question's numbers).
const ALTS = { valley: { label: 'valley', h: H_VAL }, mid: { label: 'mid-station', h: H_MID }, top: { label: 'start (glacier)', h: H_TOP } };
function liftSvg(st) {
  const h = ALTS[st.alt].h, outside = nasaPressure(h), abs = pressureAtFixedVolume(TIRE.abs, T_TENT, st.T), gauge = abs - outside, ghost = TIRE.abs - outside;
  const Wd = 640, Ht = 300, k = 1.6, x0 = 30, y0 = 250, Xh = hh => x0 + (hh - H_VAL) / (H_TOP - H_VAL) * 200, Yh = hh => y0 - (hh - H_VAL) / (H_TOP - H_VAL) * 170;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': `The cable car ${st.alt === 'valley' ? 'in the valley' : 'at the ' + ALTS[st.alt].label}, the tire’s air at the temperature you set. The absolute bar is ${st.T < T_TENT ? 'shorter than in the tent' : st.T > T_TENT ? 'longer than in the tent' : 'as in the tent'}; the outside-air bar is ${st.alt === 'valley' ? 'at its valley length' : 'shorter than in the valley'}. The gauge needle shows the gap${Math.abs(gauge - ghost) > 1 ? ', ' + (gauge < ghost ? 'below' : 'above') + ' the ghost needle for Unit 8’s answer with no cold' : ', on the ghost needle'}.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
    svg('polygon', { points: `${x0 - 10},${y0 + 20} ${x0},${y0} ${Xh(H_MID)},${Yh(H_MID)} ${Xh(H_TOP)},${Yh(H_TOP)} ${Xh(H_TOP) + 20},${y0 + 20}`, class: 'hr-mountain' }),
    svg('line', { x1: Xh(H_VAL), y1: Yh(H_VAL) - 26, x2: Xh(H_TOP), y2: Yh(H_TOP) - 26, class: 'hr-cable' }), svg('rect', { x: Xh(h) - 14, y: Yh(h) - 40, width: 28, height: 20, rx: 4, class: 'hr-car' }),
    txt(Xh(H_VAL), y0 + 16, 'valley', 'hr-svg-small hr-mid'), txt(Xh(H_TOP), Yh(H_TOP) - 46, 'start', 'hr-svg-small hr-mid'),
    thermometer(270, 200, 60, (st.T + 10) / 55, [[(T_TENT + 10) / 55, 'tent'], [(nasaTemperature(H_TOP) + 10) / 55, 'start’s air']], 'tire’s air'),
    txt(330, 40, 'absolute, inside', 'hr-svg-label'), svg('rect', { x: 330, y: 48, width: abs * k * 0.6, height: 18, class: 'hr-bar' }),
    txt(330, 96, 'the air outside', 'hr-svg-label'), svg('rect', { x: 330, y: 104, width: outside * k * 0.6, height: 18, class: 'hr-bar hr-bar--rear' }),
    svg('line', { x1: 330 + outside * k * 0.6, y1: 70, x2: 330 + outside * k * 0.6, y2: 100, class: 'hr-dim' }), svg('line', { x1: 330 + abs * k * 0.6, y1: 70, x2: 330 + abs * k * 0.6, y2: 100, class: 'hr-dim' }),
    txt(330, 140, 'the gauge reads the gap', 'hr-svg-small'),
    dial(470, 250, 70, (gauge - 120) / 120, 'tire gauge (no numbers)', (ghost - 120) / 120), txt(560, 210, 'ghost: Unit 8’s', 'hr-svg-tiny'), txt(560, 224, 'answer, no cold', 'hr-svg-tiny'));
}
const LEDGERS = {
  ring: { label: 'the brake ring', rows: [['Q: heat in from the pads', 3, 'in'], ['W: no work', 0, 'none'], ['ΔE_int: up', 3, 'up']] },
  spring: { label: 'the fork’s air spring, squeezed fast', rows: [['Q: heat leaks out', 1, 'out'], ['W: work done on the air (W negative)', 3, 'in'], ['ΔE_int: up', 2, 'up']] }
};
function ledgerSvg(which) {
  const L = LEDGERS[which], Wd = 640, Ht = 150;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw hr-draw--short', role: 'img', 'aria-label': `The first-law ledger for ${L.label}: ${L.rows.map(r => r[0]).join('; ')}. Sizes are illustrative.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }), txt(20, 22, `${L.label} (illustrative sizes)`, 'hr-svg-label'),
    ...L.rows.map(([label, size, dir], i) => { const y = 50 + i * 36, w = size * 50; return svg('g', null, txt(20, y + 4, label, 'hr-svg-small'),
      dir === 'none' ? txt(380, y + 4, '—', 'hr-svg-small') : dir === 'out' ? arrow(380 + w, y, 380, y, 'hr-arrow--out') : dir === 'up' ? svg('rect', { x: 380, y: y - 8, width: w, height: 16, class: 'hr-bar hr-bar--hot' }) : arrow(380, y, 380 + w, y, 'hr-arrow--heat'),
      txt(390 + Math.max(w, 10), y + 4, dir === 'in' ? 'in →' : dir === 'out' ? '← out' : dir === 'up' ? 'up' : '', 'hr-svg-tiny')); }));
}
export function liftBench(ctx) {
  const st = recall(ctx, 'lift', { alt: 'valley', T: T_TENT, ledger: 'ring' }), out = el('div', { class: 'hr-view' }), led = el('div', { class: 'hr-view' }), msg = live();
  const update = () => { put(out, liftSvg(st)); put(led, ledgerSvg(st.ledger)); remember(ctx, 'lift', st); const gauge = pressureAtFixedVolume(TIRE.abs, T_TENT, st.T) - nasaPressure(ALTS[st.alt].h), ghost = TIRE.abs - nasaPressure(ALTS[st.alt].h);
    msg.textContent = say(`At the ${ALTS[st.alt].label}, the tire’s air at ${st.T} °C: the gauge needle is ${Math.abs(gauge - ghost) < 1 ? 'on' : gauge < ghost ? 'below' : 'above'} the ghost needle for Unit 8’s answer.`); };
  const As = segs('Where the cable car is', Object.entries(ALTS).map(([k, a]) => ({ label: a.label, value: k })), st.alt, v => { st.alt = v; update(); });
  const Ts = sliderBox({ label: 'The tire’s air temperature', min: -10, max: 45, step: 0.1, value: st.T, unit: '°C', onInput: v => { st.T = v; update(); } });
  const Ls = segs('First-law ledger for', [{ label: 'the brake ring', value: 'ring' }, { label: 'the air spring', value: 'spring' }], st.ledger, v => { st.ledger = v; update(); });
  const set = (alt, T) => { st.alt = alt; st.T = T; remark(As, ALTS[alt].label); Ts.set(T); update(); };
  const node = tool('Lift bench',
    el('div', { class: 'hr-ctl-row' }, preset('In the tent', () => set('valley', T_TENT)), preset('At the start, cold', () => set('top', Math.round(nasaTemperature(H_TOP) * 10) / 10)), preset('Back in the valley, warm', () => set('valley', 35))),
    As, Ts.node, out, msg, Ls, led,
    description('Left, a mountain with the cable car at the valley, the mid-station or the start; pick one (the arrow keys move between them). A thermometer shows the tire’s air temperature, with marks for the tent and the start’s air. Right, two bars: the tire’s absolute pressure inside, and the air outside. The gauge reads the gap between them, shown by an unnumbered gauge needle; a fainter ghost needle shows Unit 8’s answer, which counted the thin air but not the cold. Cold shortens the absolute bar; climbing shortens the outside bar; the gauge is the gap. Below, the first-law ledger: for the brake ring, heat comes in, no work is done, and its internal energy goes up; for a fork’s air spring squeezed fast, work is done on the air, a little heat leaks out, and its internal energy still goes up. Sizes there are illustrative.'),
    modelLine('lift'), notes(MODEL_NOTE));
  update();
  return node;
}

// ================================================================ Lesson 5: the one-way bench
// 40 energy packets start in the ring (16 cells); "run" lets them hop at random into the air (144 cells) and they
// spread. "Run backwards" (after a guess) deals random arrangements and counts the tries; none puts all 40 back.
// The descent's strip and the efficiency strips are drawn by width, labelled with words, never values.
const RING_CELLS = 16, AIR_CELLS = 144, PACKETS = 40;
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const startPackets = () => Array.from({ length: PACKETS }, (_, i) => i % RING_CELLS);
export function hop(cells, rand, n) { const c = cells.slice(); for (let i = 0; i < n; i++) c[Math.floor(rand() * c.length)] = Math.floor(rand() * (RING_CELLS + AIR_CELLS)); return c; }
export const inRing = cells => cells.filter(c => c < RING_CELLS).length;
function packetsSvg(cells) {
  const Wd = 640, Ht = 230, cell = i => i < RING_CELLS ? [40 + (i % 4) * 30, 50 + Math.floor(i / 4) * 30] : (j => [200 + (j % 16) * 26, 40 + Math.floor(j / 16) * 19])(i - RING_CELLS);
  const count = {}; cells.forEach(c => { count[c] = (count[c] || 0) + 1; });
  const n = inRing(cells);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': `Energy packets: ${n === PACKETS ? 'all in the hot ring' : n > PACKETS / 2 ? 'most still in the ring' : n > 6 ? 'spreading into the air' : 'spread out through the air, few left in the ring'}.` },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
    svg('rect', { x: 28, y: 36, width: 124, height: 124, rx: 8, class: 'hr-zone hr-zone--hot' }), txt(90, 26, 'the hot ring', 'hr-svg-label hr-mid'),
    svg('rect', { x: 188, y: 26, width: 424, height: 180, rx: 8, class: 'hr-zone' }), txt(400, 220, 'the cool air', 'hr-svg-label hr-mid'),
    ...Object.entries(count).flatMap(([c, k]) => { const [x, y] = cell(+c); return Array.from({ length: k }, (_, j) => svg('circle', { cx: x + 6 + (j % 3) * 5, cy: y + 6 + Math.floor(j / 3) * 5, r: 3.4, class: 'hr-packet' })); }),
    txt(28, 186, 'packets in the ring:', 'hr-svg-small'), svg('rect', { x: 28, y: 194, width: 124, height: 10, class: 'hr-bar hr-bar--ghost' }), svg('rect', { x: 28, y: 194, width: Math.max(1, 124 * n / PACKETS), height: 10, class: 'hr-bar hr-bar--hot' }));
}
function stripsSvg() {
  const Wd = 640, Ht = 250, W = 420, pe = SECTION.pe, drag = SECTION.drag / pe * W, brake = W - drag;
  const strip = (y, title, parts) => svg('g', null, txt(20, y - 8, title, 'hr-svg-label'), ...parts.reduce((acc, [w, label, cls]) => { const x = acc.x; acc.out.push(svg('rect', { x: 20 + x, y, width: w, height: 22, class: 'hr-bar ' + cls }), w > 60 ? txt(26 + x, y + 16, label, 'hr-svg-tiny hr-on-bar') : txt(24 + x + w, y + 36, label, 'hr-svg-tiny')); acc.x += w; return acc; }, { x: 0, out: [] }).out);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'hr-draw', role: 'img', 'aria-label': 'Three energy strips, by width only. The descent: potential energy at the top becomes a thin share of drag and a wide share of braking, and all of it ends as heat in the air. Pedalling back up: food energy becomes a fifth as work and four fifths as heat. A motor: almost all work, a sliver of heat.' },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'hr-bg' }),
    strip(30, 'the descent: PE at the top →', [[drag, 'drag', 'hr-bar--rear'], [brake, 'the brakes', 'hr-bar--hot']]), arrow(20 + W + 10, 41, 20 + W + 60, 41, 'hr-arrow--heat'), txt(20 + W + 66, 46, 'heat in the air', 'hr-svg-small'),
    strip(110, 'pedalling it back up: food energy →', [[W * EFF.rider, 'work', 'hr-bar'], [W * (1 - EFF.rider), 'heat (the body)', 'hr-bar--hot']]),
    strip(190, 'an electric motor: energy in →', [[W * EFF.motor, 'work', 'hr-bar'], [W * (1 - EFF.motor), 'heat', 'hr-bar--hot']]));
}
export function onewayBench(ctx) {
  const st = recall(ctx, 'oneway', { runs: 0, guess: null }), out = el('div', { class: 'hr-view' }), back = el('div', { class: 'hr-back', 'aria-live': 'polite' }), msg = live(), still = reducedMotion();
  let cells = startPackets(), raf = 0, rand = rng(20261214 + st.runs);
  const draw = () => put(out, packetsSvg(cells));
  const run = () => {
    st.runs++; remember(ctx, 'oneway', st); rand = rng(20261214 + st.runs);
    if (still) { cells = hop(startPackets(), rand, 600); draw(); msg.textContent = 'Before: all 40 packets in the ring. After: spread through the air.'; return; }
    cancelAnimationFrame(raf); let steps = 0;
    const step = () => { if (!out.isConnected) return; cells = hop(cells, rand, 8); steps++; draw(); if (steps < 75) raf = requestAnimationFrame(step); else msg.textContent = 'The packets have spread into the air, and they stay spread.'; };
    raf = requestAnimationFrame(step);
  };
  const backBtn = button('Run backwards', () => {
    const r = rng(777 + st.runs); let tries = 0, hits = 0;
    for (; tries < 10000; tries++) { let all = true; for (let i = 0; i < PACKETS; i++) if (r() * (RING_CELLS + AIR_CELLS) >= RING_CELLS) { all = false; break; } if (all) hits++; }
    put(back, el('p', { class: 'ls-p' }, el('b', null, `${tries.toLocaleString('en-US')} random shuffles, ${hits} with every packet back in the ring.`), ' Each packet lands in the ring one time in ten, so all 40 at once is one chance in 10⁴⁰: more tries than there have been seconds since the universe began. Spread-out energy doesn’t gather itself back.'));
    remember(ctx, 'oneway', st);
  }, 'ls-btn--quiet');
  backBtn.disabled = !st.guess;
  const Gs = segs('Your guess first: running it backwards, how often will chance put all 40 packets back in the ring?', [{ label: 'often', value: 'often' }, { label: 'now and then', value: 'sometimes' }, { label: 'practically never', value: 'never' }], st.guess, v => { st.guess = v; backBtn.disabled = false; remember(ctx, 'oneway', st); });
  const node = tool('One-way bench',
    el('div', { class: 'hr-ctl-row' }, preset('40 packets in the ring', () => { cancelAnimationFrame(raf); cells = startPackets(); draw(); msg.textContent = 'All 40 packets back in the hot ring.'; }), button('Run', run, 'ls-btn--primary')),
    out, msg, Gs, backBtn, back, el('div', { class: 'hr-view' }, stripsSvg()),
    description('Left, a small box for the hot ring holding 40 energy packets (dots); right, a much bigger box for the cool air. “Run” lets packets hop at random from cell to cell; they spread into the air, and a bar shows how many are left in the ring. Make a guess, then “run backwards” deals ten thousand random arrangements and counts how many put all 40 back in the ring: none. Below, three strips drawn by width only. The descent: the potential energy at the top splits into a thin share for air drag and a wide share for the brakes, and all of it ends as heat in the air. Pedalling back up: a fifth of the food energy becomes work and four fifths heat. An electric motor: nearly all work, a sliver of heat. With reduced motion, “run” shows the before and after at once.'),
    modelLine('oneway'));
  draw();
  return node;
}
