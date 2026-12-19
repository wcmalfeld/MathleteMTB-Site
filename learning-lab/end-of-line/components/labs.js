// End of Line: the benches and the drawings (spec B3, B5). Every drawing comes from the model (logic/model.js,
// through the kit's electric.js) and no drawing decides a result. A bench shows a value only when no unanswered
// question of its lesson asks for it (logic/unlock.js: "answer the question to unlock this reading"), and presets
// never get round that rule. Controls are built once and only the display redraws (so focus stays put); each bench
// redraws after every answer through an empty ctx.live hook, so a reading unlocks as soon as its question is done.
// Every bench states its model and has a text description; attract/repel, series/parallel and information/energy are
// always written in words. The wheel bench draws a plain box labelled "speed sensor" and has no control that changes
// the signal: its pulses come only from the true model speed. Settings are kept in the lab's progress (getData /
// setData) so the report can show which tools were used. Only lines, circles and text: no photos, no real product's
// shape or markings.

import { el, svg, put, button, id as uid, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { say } from '../logic/questions.js';
import { reading, LOCKED } from '../logic/unlock.js';
import { STORY, MODEL_LINES, BATTERY_NOTE, LIMIT_NOTE, GUN_NOTE, MODEL_NOTE, K_COULOMB, RESISTIVITY, CELL, PACK, S as S_CELLS, P as P_STR, RATED_W, PEAK_W, CUT_KMH, CIRC,
  M_RIDE, EFF, DESCENT, COIL, GEN, TEST_COIL, GPS_L1, BLE, LED_NM, G, XL, M_XL, STATION_W, WH_PER_KM, V_CLIMB, GRADE,
  coulombForce, pointChargeField, wireResistance, series, parallel, packOf, terminalVoltage, powerI2R, inputPower, climbPower, wireField, wireForce, coilTorque, faradayEmf,
  generatorPeakEmf, heightEnergy, joulesToWh, pulseRate, wavelength, photonEnergyEv, kmh, N, Q, sci, R_THICK, R_THIN } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'eol-notes' }, ts.map(t => el('p', { class: 'ls-small eol-note' }, voice(t))));
export const modelLine = key => el('p', { class: 'ls-small eol-model' }, el('b', null, 'Model: '), voice(MODEL_LINES[key]));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table eol-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
const details = (summary, ...kids) => el('details', { class: 'ms-explain eol-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const readout = items => el('dl', { class: 'eol-readout' }, items.filter(Boolean).map(([k, v]) => el('div', { class: v === LOCKED ? 'is-locked' : null }, el('dt', null, voice(k)), el('dd', { class: 'ms-mono' }, v === LOCKED ? el('span', { class: 'eol-lock' }, '🔒 ' + LOCKED) : voice(v)))));
const tool = (name, ...kids) => el('div', { class: 'eol-tool', role: 'group', 'aria-label': name }, ...kids);
const liveMsg = () => el('p', { class: 'ls-small eol-live', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const toggle = (label, on, onChange) => { const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(on); }, 'ls-btn--quiet eol-toggle', { 'aria-pressed': String(!!on) }); return b; };
const preset = (label, fn) => button(label, fn, 'ls-btn--quiet eol-preset');
const row = (...kids) => el('div', { class: 'eol-ctl-row' }, ...kids);
// A bench redraws after every answer (so a reading unlocks): an empty live box whose draw calls the bench's redraw.
const onRefresh = (ctx, fn) => { let ready = false; const box = ctx.live(() => { if (ready) fn(); return null; }); ready = true; box.className = 'eol-hook'; box.setAttribute('aria-hidden', 'true'); return box; };
// A drawing's frame: on a phone the drawing keeps a minimum width and the frame scrolls sideways (focusable only while it overflows).
export function frame(drawing) {
  const f = el('div', { class: 'eol-draw-frame' }, drawing);
  const fit = () => { const over = f.scrollWidth > f.clientWidth + 1;
    if (over) { f.tabIndex = 0; f.setAttribute('role', 'region'); f.setAttribute('aria-label', 'Drawing: scroll sideways to see all of it'); }
    else { f.removeAttribute('tabindex'); f.removeAttribute('role'); f.removeAttribute('aria-label'); } };
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(f);
  return f;
}
function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return svg('g');
  const h = Math.min(head, L * 0.8), p = t => `${x2 - h * Math.cos(a - t)},${y2 - h * Math.sin(a - t)}`;
  return svg('g', { class: 'eol-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - h * 0.7 * Math.cos(a), y2: y2 - h * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(0.45)} ${p(-0.45)}` }));
}
const T = (x, y, text, cls, extra) => svg('text', { x, y, class: cls || 'eol-svg-label', ...(extra || {}) }, text);
const paper = (W, H, label, cls, ...kids) => svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'eol-draw ' + (cls || ''), role: 'img', 'aria-label': label }, svg('rect', { x: 0, y: 0, width: W, height: H, class: 'eol-bg' }), ...kids);
const F3 = x => N(x);
const pc = x => `${x > 0 ? '+' : '−'}${Math.abs(x)} pC`;

// ================================================================ Lesson 1: the paint bench (two grains and the booth)
export function paintBench(ctx) {
  const P = ctx.progress, st = recall(ctx, 'paint', { a: 2, b: 3, r: 1.0, px: 250, py: 90 });
  const grains = el('div', { class: 'eol-view' }), booth = el('div', { class: 'eol-view' }), msg = liveMsg();
  const F_SCALE = coulombForce(2e-12, 3e-12, 1.0e-3) / 34;   // px per newton: the 2 & 3 pC pair at 1.0 mm draws 34 px
  function drawGrains() {
    const q1 = st.a * 1e-12, q2 = st.b * 1e-12, r = st.r * 1e-3, F = Math.abs(coulombForce(q1, q2, r)), attract = st.a * st.b < 0, E2 = Math.abs(pointChargeField(q2, r));
    const x1 = 260 - st.r * 60, x2 = 260 + st.r * 60, y = 70, L = Math.min(150, Math.max(4, F / F_SCALE)), capped = F / F_SCALE > 150;
    const word = attract ? 'attract' : 'repel', d1 = attract ? 1 : -1;
    const fig = paper(520, 150, `Two powder grains, ${pc(st.a)} and ${pc(st.b)}, ${st.r} mm apart. They ${word}: each arrow points ${attract ? 'toward' : 'away from'} the other grain${capped ? '; the arrows are too long to draw at this scale, so they are cut off' : ''}.`, 'eol-draw--grains',
      svg('line', { x1: x1, y1: y + 34, x2: x2, y2: y + 34, class: 'eol-dim' }), T((x1 + x2) / 2, y + 50, `${st.r} mm`, 'eol-svg-small eol-mid'),
      arrow(x1 + d1 * 14, y, x1 + d1 * (14 + L), y, 'eol-arrow--f'), arrow(x2 - d1 * 14, y, x2 - d1 * (14 + L), y, 'eol-arrow--f'),
      ...[[x1, st.a], [x2, st.b]].map(([x, q]) => svg('g', null, svg('circle', { cx: x, cy: y, r: 12, class: 'eol-grain' + (q < 0 ? ' is-neg' : '') }), T(x, y + 5, q < 0 ? '−' : '+', 'eol-svg-label eol-mid'), T(x, y - 20, pc(q), 'eol-svg-small eol-mid'))),
      T(260, 22, `They ${word}${capped ? ' (arrows cut off)' : ''}`, 'eol-svg-label eol-mid'), T(260, 140, 'Arrow length is drawn to scale: twice the force, twice the arrow.', 'eol-svg-small eol-mid'));
    put(grains, frame(fig), readout([['Force between them', reading(P, 'paint', F, 'N', Q(F * 1e9, 'nN') + ' (' + word + ')')], ['Field of the right-hand grain, at the left-hand grain', reading(P, 'paint', E2, 'N/C', Q(E2 / 1000, 'kN/C'))]]));
    msg.textContent = `${pc(st.a)} and ${pc(st.b)}, ${st.r} millimetres apart: they ${word}.`;
    remember(ctx, 'paint', st);
  }
  // The booth: the gun tip (−) and the grounded frame tube (its near side +, modelled as one + charge); lines traced from the model.
  const TIP = { x: 70, y: 120, q: -1 }, TUBE = { x: 440, y: 120, q: 1, R: 30 };
  const fieldAt = (x, y) => [TIP, TUBE].reduce((s, c) => { const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy, r = Math.sqrt(r2), k = c.q / (r2 * r); return { x: s.x + k * dx, y: s.y + k * dy }; }, { x: 0, y: 0 });
  const LINES = (() => {
    const out = [];
    for (let i = 0; i < 14; i++) {
      const a = Math.PI * 2 * (i + 0.5) / 14; let x = TUBE.x + (TUBE.R + 1) * Math.cos(a), y = TUBE.y + (TUBE.R + 1) * Math.sin(a); const pts = [[x, y]];
      for (let s = 0; s < 900; s++) { const E = fieldAt(x, y), m = Math.hypot(E.x, E.y); x += 3 * E.x / m; y += 3 * E.y / m; pts.push([x, y]); if (Math.hypot(x - TIP.x, y - TIP.y) < 8 || x < 0 || x > 520 || y < 0 || y > 240) break; }
      out.push(pts);
    }
    return out;
  })();
  function drawBooth() {
    const E = fieldAt(st.px, st.py), m = Math.hypot(E.x, E.y), len = Math.min(70, 14 + 9 * Math.log10(1 + m * 3e6));
    const lines = LINES.map(pts => { const mid = pts[Math.floor(pts.length / 2)], nxt = pts[Math.min(pts.length - 1, Math.floor(pts.length / 2) + 3)];
      return svg('g', null, svg('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L '), class: 'eol-fieldline' }), arrow(mid[0], mid[1], nxt[0], nxt[1], 'eol-arrow--line', 8)); });
    const fig = paper(520, 240, `The booth from above: the gun tip on the left is negative; the grounded frame tube on the right has its near side positive. Field lines run from the tube to the tip and crowd together near the tip. The probe is at ${Math.round(st.px)}, ${Math.round(st.py)}; its arrow points along the field there, toward the tip's side.`, 'eol-draw--booth',
      ...lines, svg('polygon', { points: `${TIP.x - 52},${TIP.y - 12} ${TIP.x - 6},${TIP.y - 4} ${TIP.x - 6},${TIP.y + 4} ${TIP.x - 52},${TIP.y + 12}`, class: 'eol-gun' }), svg('circle', { cx: TIP.x, cy: TIP.y, r: 6, class: 'eol-grain is-neg' }),
      T(TIP.x - 30, TIP.y + 32, 'gun tip (−)', 'eol-svg-small eol-mid'), svg('circle', { cx: TUBE.x, cy: TUBE.y, r: TUBE.R, class: 'eol-tube' }), T(TUBE.x, TUBE.y + 5, '+', 'eol-svg-label eol-mid'),
      T(TUBE.x, TUBE.y + TUBE.R + 18, 'frame tube (grounded)', 'eol-svg-small eol-mid'), svg('line', { x1: TUBE.x, y1: TUBE.y + TUBE.R + 22, x2: TUBE.x, y2: 236, class: 'eol-wire' }), T(TUBE.x + 6, 234, '⏚ ground', 'eol-svg-small'),
      svg('circle', { cx: st.px, cy: st.py, r: 7, class: 'eol-probe' }), arrow(st.px, st.py, st.px + len * E.x / m, st.py + len * E.y / m, 'eol-arrow--probe', 9), T(st.px + 10, st.py - 10, 'probe', 'eol-svg-small'));
    fig.addEventListener('pointerdown', e => { const b = fig.getBoundingClientRect(); const mv = ev => { st.px = Math.max(10, Math.min(510, (ev.clientX - b.left) / b.width * 520)); st.py = Math.max(10, Math.min(230, (ev.clientY - b.top) / b.height * 240)); drawBooth(); };
      mv(e); const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); });
    put(booth, frame(fig));
    remember(ctx, 'paint', st);
  }
  const sA = slider({ label: 'Left grain', min: 1, max: 5, step: 1, value: Math.abs(st.a), unit: 'pC', onInput: v => { st.a = Math.sign(st.a) * v; drawGrains(); } });
  const sB = slider({ label: 'Right grain', min: 1, max: 5, step: 1, value: Math.abs(st.b), unit: 'pC', onInput: v => { st.b = Math.sign(st.b) * v; drawGrains(); } });
  const sR = slider({ label: 'Distance apart', min: 0.5, max: 3.0, step: 0.5, value: st.r, unit: 'mm', onInput: v => { st.r = v; drawGrains(); } });
  const signA = segs('Left grain’s sign', [{ label: '+', value: 1 }, { label: '−', value: -1 }], Math.sign(st.a), v => { st.a = v * Math.abs(st.a); drawGrains(); });
  const signB = segs('Right grain’s sign', [{ label: '+', value: 1 }, { label: '−', value: -1 }], Math.sign(st.b), v => { st.b = v * Math.abs(st.b); drawGrains(); });
  const set = (a, b, r) => { st.a = a; st.b = b; st.r = r; sA.set(Math.abs(a)); sB.set(Math.abs(b)); sR.set(r); drawGrains(); };
  const probeKeys = button('Probe: focus here and use the arrow keys', null, 'ls-btn--quiet eol-probe-btn');
  probeKeys.addEventListener('keydown', e => { const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (!d) return; e.preventDefault();
    st.px = Math.max(10, Math.min(510, st.px + d[0])); st.py = Math.max(10, Math.min(230, st.py + d[1])); drawBooth(); msg.textContent = 'Probe moved. Its arrow points along the field, toward the gun tip’s side.'; });
  const node = tool('Paint bench',
    el('div', { class: 'eol-ctl-grid' }, el('div', null, sA.node, signA), el('div', null, sB.node, signB), sR.node),
    row(preset('2 & 3 pC at 1.0 mm', () => set(2, 3, 1.0)), preset('at 2.0 mm', () => set(2, 3, 2.0)), preset('Opposite signs', () => set(2, -3, 1.0))),
    grains, el('h3', { class: 'ls-h3' }, 'The booth view'), row(probeKeys), booth, msg, notes(GUN_NOTE), modelLine('paint'),
    description('Two grains sit on a line with an arrow on each: the arrows point apart when the grains repel and toward each other when they attract, and their length is drawn to scale with the force, so doubling the distance makes them a quarter as long. Below, the booth from above: the negative gun tip on the left, the grounded frame tube on the right, and field lines from the tube to the tip, crowded together near the tip. Move the probe with the arrow keys or by dragging; its arrow shows the field’s direction there.'));
  drawGrains(); drawBooth();
  node.append(onRefresh(ctx, drawGrains));
  return node;
}

// ================================================================ Lesson 2: the harness bench and the V–I tester
const CURRENTS = [2, 5, 10, 16.67, 20];
export function harnessBench(ctx) {
  const P = ctx.progress, st = recall(ctx, 'harness', { mat: 'copper', L: 1.0, A: 2.5, I: 10 });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const R = wireResistance(RESISTIVITY[st.mat], st.L, st.A * 1e-6), V = R * st.I, heat = st.I * st.I * R / st.L;   // heat per metre, for the glow only
    const glow = Math.min(1, heat / 6), w = 40 + st.L * 180, th = 4 + Math.sqrt(st.A) * 7, needle = -80 + 160 * Math.min(1, V / 2.5);
    const nx = 430 + 46 * Math.sin(needle * Math.PI / 180), ny = 120 - 46 * Math.cos(needle * Math.PI / 180);
    const fig = paper(520, 170, `A ${st.mat} cable on the test rig, ${st.L} m long and ${st.A} mm² across, carrying ${N(st.I)} A. The heat glow is ${glow > 0.66 ? 'strong' : glow > 0.25 ? 'moderate' : 'faint'}; the voltmeter needle across the cable sits ${needle < -40 ? 'near zero' : needle < 20 ? 'low on its scale' : 'well up its scale'}.`, 'eol-draw--cable',
      svg('rect', { x: 30, y: 80 - th / 2 - 6, width: w, height: th + 12, rx: (th + 12) / 2, class: 'eol-glow', style: { opacity: (0.08 + 0.8 * glow).toFixed(2) } }),
      svg('rect', { x: 30, y: 80 - th / 2, width: w, height: th, rx: th / 2, class: 'eol-cable' + (st.mat === 'aluminum' ? ' is-al' : '') }),
      T(30, 40, `${st.mat}, ${st.L} m, ${st.A} mm²`, 'eol-svg-label'), T(30 + w / 2, 122, `heat glow: ${glow > 0.66 ? 'strong' : glow > 0.25 ? 'moderate' : 'faint'}`, 'eol-svg-small eol-mid'),
      svg('path', { d: 'M384 120 A46 46 0 0 1 476 120', class: 'eol-meter' }), svg('line', { x1: 430, y1: 120, x2: nx, y2: ny, class: 'eol-needle' }), T(430, 140, 'voltmeter across the cable', 'eol-svg-small eol-mid'),
      svg('line', { x1: 30, y1: 80, x2: 30, y2: 150, class: 'eol-wire' }), svg('line', { x1: 30 + w, y1: 80, x2: 30 + w, y2: 150, class: 'eol-wire' }), svg('line', { x1: 30, y1: 150, x2: 384, y2: 150, class: 'eol-wire' }));
    put(out, frame(fig), readout([['Resistance', reading(P, 'harness', R, 'Ω', Q(R * 1000, 'mΩ'))], ['Voltage drop across the cable', reading(P, 'harness', V, 'V', Q(V * 1000, 'mV'))]]));
    msg.textContent = `${st.mat} cable, ${st.L} metres, ${st.A} square millimetres, ${N(st.I)} amps.`;
    remember(ctx, 'harness', st);
  }
  const mat = segs('Material', [{ label: 'Copper', value: 'copper' }, { label: 'Aluminum', value: 'aluminum' }], st.mat, v => { st.mat = v; draw(); });
  const sL = slider({ label: 'Length', min: 0.5, max: 2.0, step: 0.5, value: st.L, unit: 'm', onInput: v => { st.L = v; draw(); } });
  const sA = slider({ label: 'Area', min: 0.5, max: 4.0, step: 0.5, value: st.A, unit: 'mm²', onInput: v => { st.A = v; draw(); } });
  const cur = segs('Current', CURRENTS.map(I => ({ label: I === 16.67 ? '16.7 A (the 600 W peak)' : I + ' A', value: I })), st.I, v => { st.I = v; draw(); });
  const set = (m, L, A) => { st.mat = m; st.L = L; st.A = A; sL.set(L); sA.set(A); put(matBox, segs('Material', [{ label: 'Copper', value: 'copper' }, { label: 'Aluminum', value: 'aluminum' }], m, v => { st.mat = v; draw(); })); draw(); };
  const matBox = el('div', null, mat);
  const node = tool('Harness bench', el('div', { class: 'eol-ctl-grid' }, matBox, sL.node, sA.node), el('div', null, el('p', { class: 'ls-small' }, 'Current'), cur),
    row(preset('Thick cable', () => set('copper', 1.0, 2.5)), preset('Thin cable', () => set('copper', 1.0, 0.5)), preset('Aluminum', () => set('aluminum', 1.0, 2.5))),
    out, msg, modelLine('harness'),
    description('A cable on a test rig, drawn as thick as its area and as long as its length, with a glow along it for the heat and a voltmeter needle across it. Longer cable: more resistance and a bigger drop. A fifth of the area: five times the resistance. Aluminum resists more than copper.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}
// The V–I tester: readings on a model resistor (5.0 Ω, the worked example's) and a mystery part (a lamp-like part whose resistance rises as it warms).
const PARTS = { res: { name: 'model resistor', V: I => 5.0 * I }, lamp: { name: 'mystery part', V: I => 1.2 * I + 0.9 * I * I } };
export function viTester(ctx) {
  const st = recall(ctx, 'vi', { part: 'res', res: 0, lamp: 0 });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  const pts = k => Array.from({ length: st[k] }, (_, i) => [0.5 * (i + 1), PARTS[k].V(0.5 * (i + 1))]);
  function draw() {
    const marks = [...pts('res').map(([x, y]) => ({ x, y, cls: 'eol-m-res' })), ...pts('lamp').map(([x, y]) => ({ x, y, cls: 'eol-m-lamp', r: 5 }))];
    const p = plot({ x: [0, 3.5], y: [0, 16], xStep: 0.5, yStep: 2, xLabel: 'current I (A)', yLabel: 'voltage V (V)', marks, label: `V–I plot: ${st.res} readings on the model resistor (circles) and ${st.lamp} on the mystery part (small dots).` });
    const rows = [...pts('res').map(([I, V]) => ['model resistor', N(I) + ' A', N(V) + ' V']), ...pts('lamp').map(([I, V]) => ['mystery part', N(I) + ' A', N(V) + ' V'])];
    put(out, frame(p.node), el('p', { class: 'ls-small' }, 'Circles: the model resistor. Small dots: the mystery part.'),
      rows.length ? table(['Part', 'Current', 'Voltage'], rows, 'The readings so far') : el('p', { class: 'ls-small' }, 'No readings yet.'));
    remember(ctx, 'vi', st);
  }
  const part = segs('Part on the tester', [{ label: 'Model resistor', value: 'res' }, { label: 'Mystery part', value: 'lamp' }], st.part, v => { st.part = v; });
  const take = button('Take a reading', () => { if (st[st.part] >= 6) { msg.textContent = 'Six readings is the most for one part.'; return; } st[st.part]++; const I = 0.5 * st[st.part]; msg.textContent = `${PARTS[st.part].name}: ${N(I)} amps, ${N(PARTS[st.part].V(I))} volts.`; draw(); }, 'ls-btn--primary');
  const clr = button('Clear readings', () => { st.res = 0; st.lamp = 0; msg.textContent = 'Readings cleared.'; draw(); }, 'ls-btn--quiet');
  const node = tool('V–I tester', part, row(take, clr), out, msg, description('A V–I plot. Each reading adds a point at the next half amp. The model resistor’s points lie on a straight line through the origin; the mystery part’s points curve upward, because its resistance rises as it warms.'));
  draw();
  return node;
}

// ================================================================ Lesson 3: the pack builder and the network board
const LOADS = { off: 0, rated: RATED_W, peak: PEAK_W };
export function packBuilder(ctx) {
  const P = ctx.progress, st = recall(ctx, 'pack', { s: 4, p: 2, load: 'off' });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const pk = packOf(st.s, st.p), I = LOADS[st.load] / pk.V, Vt = terminalVoltage(pk.V, I, pk.r), cw = 30, ch = 18;
    const W = Math.max(300, 40 + st.s * (cw + 6)), H = 60 + st.p * (ch + 10) + 70;
    const cells = []; for (let j = 0; j < st.p; j++) for (let i = 0; i < st.s; i++) cells.push(svg('g', null, svg('rect', { x: 30 + i * (cw + 6), y: 40 + j * (ch + 10), width: cw, height: ch, rx: 4, class: 'eol-cell' }), svg('rect', { x: 30 + i * (cw + 6) + cw, y: 40 + j * (ch + 10) + 5, width: 3, height: ch - 10, class: 'eol-cell-cap' })));
    const sag = pk.V > 0 ? (pk.V - Vt) / pk.V : 0, nAng = -70 + 140 * (1 - Math.min(1, sag * 20)), cx = 30 + 60, cy = H - 18;
    const fig = paper(W, H, `A tray of ${st.s * st.p} model cells: ${st.s} in series across each row, ${st.p} rows side by side in parallel. Load: ${st.load === 'off' ? 'off' : st.load + ' draw'}; the terminal-voltage needle ${st.load === 'off' ? 'sits at the full emf' : 'has dropped a little'}.`, 'eol-draw--pack',
      T(30, 26, `${st.s}S${st.p}P: ${st.s} in series (across) × ${st.p} strings in parallel (down)`, 'eol-svg-label'), ...cells,
      svg('path', { d: `M${cx - 40} ${cy} A40 40 0 0 1 ${cx + 40} ${cy}`, class: 'eol-meter' }), svg('line', { x1: cx, y1: cy, x2: cx + 36 * Math.sin(nAng * Math.PI / 180), y2: cy - 36 * Math.cos(nAng * Math.PI / 180), class: 'eol-needle' }),
      T(cx + 52, cy - 4, 'terminal voltage (the needle drops as the pack sags)', 'eol-svg-small'));
    put(out, frame(fig), readout([['Voltage', reading(P, 'pack', pk.V, 'V', Q(pk.V, 'V'))], ['Capacity', reading(P, 'pack', pk.Ah, 'Ah', Q(pk.Ah, 'Ah'))], ['Energy', reading(P, 'pack', pk.Wh, 'Wh', Q(pk.Wh, 'Wh'))],
      ['Mass of the cells', reading(P, 'pack', pk.kg, 'kg', Q(pk.kg, 'kg'))], ['Internal resistance', reading(P, 'pack', pk.r, 'Ω', Q(pk.r * 1000, 'mΩ'))],
      st.load === 'off' ? ['Terminal voltage (no load)', reading(P, 'pack', pk.V, 'V', Q(pk.V, 'V'))] : ['Terminal voltage at ' + st.load, reading(P, 'pack', Vt, 'V', Q(Vt, 'V'))],
      st.load === 'off' ? null : ['Current in each string', reading(P, 'pack', I / st.p, 'A', Q(I / st.p, 'A'))]]));
    msg.textContent = `${st.s} S ${st.p} P, load ${st.load}.`;
    remember(ctx, 'pack', st);
  }
  const sS = slider({ label: 'S: cells in series', min: 1, max: 14, step: 1, value: st.s, onInput: v => { st.s = v; draw(); } });
  const sP = slider({ label: 'P: strings in parallel', min: 1, max: 6, step: 1, value: st.p, onInput: v => { st.p = v; draw(); } });
  const loadBox = el('div', null);
  const loadSegs = () => put(loadBox, segs('Load', [{ label: 'Off', value: 'off' }, { label: 'Rated (250 W)', value: 'rated' }, { label: 'Peak (600 W)', value: 'peak' }], st.load, v => { st.load = v; draw(); }));
  const set = (s, p) => { st.s = s; st.p = p; sS.set(s); sP.set(p); draw(); };
  loadSegs();
  const node = tool('Pack builder', el('div', { class: 'eol-ctl-grid' }, sS.node, sP.node), el('div', null, el('p', { class: 'ls-small' }, 'Load'), loadBox),
    row(preset(`${S_CELLS}S${P_STR}P`, () => set(S_CELLS, P_STR)), preset(`${S_CELLS}S4P`, () => set(S_CELLS, 4))), out, msg, notes(BATTERY_NOTE), modelLine('pack'),
    description('A tray of model cells drawn as plain cylinders: S across each row in series, P rows side by side in parallel. More S raises the voltage; more P raises the amp-hours and lowers the internal resistance, so the terminal-voltage needle drops less under load.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}
export function networkBoard(ctx) {
  const P = ctx.progress, st = recall(ctx, 'network', { mode: 'series', n: 2, R: [10, 20, 30] }), V = 36;
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function solve() {
    const [a, b, c] = st.R, mode = st.mode, n = mode === 'mixed' ? 3 : st.n, Rs = st.R.slice(0, n);
    if (mode === 'series') { const Req = series(...Rs), I = V / Req; return { Req, I, parts: Rs.map(r => ({ r, V: I * r, I })) }; }
    if (mode === 'parallel') { const Req = parallel(...Rs); return { Req, I: V / Req, parts: Rs.map(r => ({ r, V, I: V / r })) }; }
    const top = a + b, Req = parallel(top, c), It = V / top;
    return { Req, I: V / Req, parts: [{ r: a, V: It * a, I: It }, { r: b, V: It * b, I: It }, { r: c, V, I: V / c }] };
  }
  function draw() {
    const s = solve(), branchLock = st.mode !== 'series' && !P.done('pk-par-i');   // branch currents wait for the first parallel question (B3: the 6.0 A branch)
    const parts = s.parts.map((p, i) => ({ ...p, label: `R${i + 1} = ${p.r} Ω` }));
    const maxV = V, bars = parts.map((p, i) => svg('g', null, svg('rect', { x: 40 + i * 150, y: 150 - 90 * p.V / maxV, width: 30, height: 90 * p.V / maxV, class: 'eol-vbar' }), T(55 + i * 150, 168, p.label, 'eol-svg-small eol-mid'),
      arrow(80 + i * 150, 120, 80 + i * 150 + 20 + Math.min(50, 6 * p.I), 120, 'eol-arrow--i', 7)));
    const how = st.mode === 'series' ? 'in series: one path, the same current through each' : st.mode === 'parallel' ? 'in parallel: side by side, the full 36 V across each' : 'mixed: R1 and R2 in series, that pair in parallel with R3';
    const fig = paper(480, 180, `A 36 V supply with ${parts.length} resistors ${how}. Each bar is the voltage across that resistor and each arrow its current.`, 'eol-draw--net', T(20, 22, `36 V supply · ${how}`, 'eol-svg-label'), T(20, 40, 'bars: voltage across each part · arrows: current through it', 'eol-svg-small'), ...bars);
    put(out, frame(fig), readout([['Equivalent resistance', reading(P, 'network', s.Req, 'Ω', Q(s.Req, 'Ω'))], ['Current from the supply', reading(P, 'network', s.I, 'A', Q(s.I, 'A'))],
      ...parts.flatMap((p, i) => [[`Across R${i + 1}`, reading(P, 'network', p.V, 'V', Q(p.V, 'V'))], [`Through R${i + 1}`, branchLock ? LOCKED : reading(P, 'network', p.I, 'A', Q(p.I, 'A'))]])]));
    msg.textContent = `${parts.length} resistors, ${how}.`;
    remember(ctx, 'network', st);
  }
  const sl = st.R.map((r, i) => slider({ label: `R${i + 1}`, min: 2, max: 40, step: 1, value: r, unit: 'Ω', onInput: v => { st.R[i] = v; draw(); } }));
  const r3 = el('div', null, sl[2].node), showR3 = () => { r3.hidden = !(st.mode === 'mixed' || st.n === 3); };
  const modeBox = el('div', null), countBox = el('div', null);
  const drawSegs = () => { put(modeBox, segs('Connection', [{ label: 'Series', value: 'series' }, { label: 'Parallel', value: 'parallel' }, { label: 'Mixed', value: 'mixed' }], st.mode, v => { st.mode = v; showR3(); draw(); }));
    put(countBox, segs('Resistors', [{ label: 'Two', value: 2 }, { label: 'Three', value: 3 }], st.n, v => { st.n = v; showR3(); draw(); })); };
  const set = (mode, R) => { st.mode = mode; st.n = R.length; R.forEach((r, i) => { st.R[i] = r; sl[i].set(r); }); drawSegs(); showR3(); draw(); };
  drawSegs(); showR3();
  const node = tool('Network board', el('div', { class: 'eol-ctl-grid' }, el('div', null, el('p', { class: 'ls-small' }, 'Connection'), modeBox), el('div', null, el('p', { class: 'ls-small' }, 'How many (series or parallel)'), countBox)),
    el('div', { class: 'eol-ctl-grid' }, sl[0].node, sl[1].node, r3), row(preset('4 + 8 Ω', () => set('series', [4, 8])), preset('12 ∥ 6 Ω', () => set('parallel', [12, 6]))), out, msg, modelLine('pack'),
    description('Two or three resistors on a 36 V supply. Each resistor has a bar for the voltage across it and an arrow for the current through it. In series the bars share the 36 V and the arrows are equal; in parallel every bar is the full 36 V and the arrows add up to the supply’s current.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}

// ================================================================ Lesson 4: the power board (flow bar, climb strip, battery gauge)
export function powerBoard(ctx) {
  const P = ctx.progress, st = recall(ctx, 'power', { draw: 'rated', cable: 'thick', grade: 10, v: 2.0, share: 200, use: 25 });
  const flow = el('div', { class: 'eol-view' }), climb = el('div', { class: 'eol-view' }), gauge = el('div', { class: 'eol-view' }), msg = liveMsg();
  function drawFlow() {
    const W = st.draw === 'rated' ? RATED_W : PEAK_W, I = W / PACK.V, hp = powerI2R(I, PACK.r), hc = powerI2R(I, st.cable === 'thick' ? R_THICK : R_THIN), tot = W + hp + hc, sc = 440 / (PEAK_W + 30);
    const seg = (x, w, cls, label) => svg('g', null, svg('rect', { x, y: 40, width: Math.max(2, w), height: 34, class: cls }), T(x + 2, 96, label, 'eol-svg-small'));
    const fig = paper(480, 120, `The pack’s power split three ways at the ${st.draw} draw with the ${st.cable} cable: almost all goes to the motor, a sliver heats the pack and a sliver heats the cable.`, 'eol-draw--flow',
      T(20, 24, `The pack’s power at the ${st.draw} draw (${st.cable} cable)`, 'eol-svg-label'), seg(20, W * sc, 'eol-flow-motor', 'to the motor'), seg(20 + W * sc, hp * sc * 4, 'eol-flow-pack', ''), seg(20 + W * sc + hp * sc * 4, hc * sc * 4, 'eol-flow-cable', ''),
      T(20 + W * sc + 4, 112, 'heat in the pack, then heat in the cable (drawn 4× wider)', 'eol-svg-small'));
    put(flow, frame(fig), readout([['Current from the pack', reading(P, 'power', I, 'A', Q(I, 'A'))], ['To the motor', `${W} W (given)`], ['Heat in the pack', reading(P, 'power', hp, 'W', Q(hp, 'W'))],
      ['Heat in the cable', reading(P, 'power', hc, 'W', Q(hc, 'W'))], ['Total from the pack', reading(P, 'power', tot, 'W', Q(tot, 'W'))]]));
  }
  function drawClimb() {
    const need = climbPower(M_RIDE, st.v, st.grade / 100), motor = Math.min(st.share, need), rider = need - motor, elec = inputPower(motor, EFF), I = elec / PACK.V;
    const th = Math.atan(st.grade / 100), sc = 0.28, x0 = 60, y0 = 160, L = 320;
    const fig = paper(480, 200, `The ${STORY.bike} on a ${st.grade}% grade at ${st.v} m/s. Three arrows up the slope: the climb’s total power, split into the rider’s share and the motor’s, with a longer arrow for the electrical power going into the motor, because it is 80% efficient.`, 'eol-draw--climb',
      svg('line', { x1: x0, y1: y0, x2: x0 + L * Math.cos(th), y2: y0 - L * Math.sin(th), class: 'eol-ground' }), T(x0, y0 + 22, `${st.grade}% grade`, 'eol-svg-small'),
      svg('circle', { cx: x0 + 120 * Math.cos(th), cy: y0 - 120 * Math.sin(th) - 14, r: 13, class: 'eol-wheel' }), svg('circle', { cx: x0 + 170 * Math.cos(th), cy: y0 - 170 * Math.sin(th) - 14, r: 13, class: 'eol-wheel' }),
      ...[['climb (total)', need, 'eol-arrow--tot', 30], ['rider', rider, 'eol-arrow--rider', 58], ['motor out', motor, 'eol-arrow--motor', 86], ['electrical in (80% efficient, model)', elec, 'eol-arrow--elec', 114]].map(([lab, w, cls, y]) =>
        svg('g', null, arrow(250, y, 250 + Math.max(2, w * sc), y, cls, 8), T(250 + Math.max(2, w * sc) + 6, y + 4, lab, 'eol-svg-small'))));
    put(climb, frame(fig), readout([['Power to lift rider and bike', reading(P, 'power', need, 'W', Q(need, 'W'))], ['The rider’s share', reading(P, 'power', rider, 'W', Q(rider, 'W'))], ['The motor’s share', `${N(motor)} W (set)`],
      ['Electrical power into the motor', reading(P, 'power', elec, 'W', Q(elec, 'W'))], ['Current for it from the pack', reading(P, 'power', I, 'A', Q(I, 'A'))]]));
  }
  function drawGauge() {
    const km = PACK.Wh / st.use, hrs = st.share > 0 ? PACK.Wh / st.share : null, X = d => 30 + d * 5.5;
    const ticks = []; for (let d = 0; d <= 80; d += 10) ticks.push(svg('line', { x1: X(d), y1: 78, x2: X(d), y2: 86, class: 'eol-tick' }), T(X(d), 102, String(d), 'eol-svg-small eol-mid'));
    const fig = paper(480, 130, `The battery gauge on a distance axis from 0 to 80 km, draining at ${st.use} Wh/km. Model estimate.`, 'eol-draw--gauge',
      T(30, 22, `Battery gauge at ${st.use} Wh/km (model estimate)`, 'eol-svg-label'), svg('polygon', { points: `${X(0)},40 ${X(Math.min(80, km))},${km > 80 ? 40 + 34 * 80 / km : 74} ${X(Math.min(80, km))},74 ${X(0)},74`, class: 'eol-gauge' }),
      svg('line', { x1: X(0), y1: 74, x2: X(80), y2: 74, class: 'eol-axis' }), ...ticks, T(X(40), 122, 'distance (km)', 'eol-svg-small eol-mid'));
    put(gauge, frame(fig), readout([['Range (model estimate)', reading(P, 'power', km * 1000, 'm', Q(km, 'km'))], ['Run time at the motor’s share', hrs === null ? 'no draw' : reading(P, 'power', hrs * 3600, 's', Q(hrs, 'h'))]]), notes(MODEL_NOTE));
  }
  const all = () => { drawFlow(); drawClimb(); drawGauge(); msg.textContent = `${st.draw} draw, ${st.cable} cable; climb ${st.grade} percent at ${st.v} metres per second, motor share ${st.share} watts; use ${st.use} watt-hours per kilometre.`; remember(ctx, 'power', st); };
  const drawBox = el('div', null), cableBox = el('div', null);
  const segsAll = () => { put(drawBox, segs('Draw', [{ label: 'Rated (250 W)', value: 'rated' }, { label: 'Peak (600 W)', value: 'peak' }], st.draw, v => { st.draw = v; all(); }));
    put(cableBox, segs('Cable', [{ label: 'Thick', value: 'thick' }, { label: 'Thin', value: 'thin' }], st.cable, v => { st.cable = v; all(); })); };
  const sG = slider({ label: 'Grade', min: 5, max: 20, step: 1, value: st.grade, unit: '%', onInput: v => { st.grade = v; all(); } });
  const sV = slider({ label: 'Speed', min: 1.0, max: 4.0, step: 0.5, value: st.v, unit: 'm/s', onInput: v => { st.v = v; all(); } });
  const sM = slider({ label: 'Motor share', min: 0, max: 250, step: 10, value: st.share, unit: 'W', onInput: v => { st.share = v; all(); } });
  const sU = slider({ label: 'Use (model)', min: 10, max: 30, step: 1, value: st.use, unit: 'Wh/km', onInput: v => { st.use = v; all(); } });
  const set = (o) => { Object.assign(st, o); sG.set(st.grade); sV.set(st.v); sM.set(st.share); sU.set(st.use); segsAll(); all(); };
  segsAll();
  const node = tool('Power board', el('div', { class: 'eol-ctl-grid' }, el('div', null, el('p', { class: 'ls-small' }, 'Draw'), drawBox), el('div', null, el('p', { class: 'ls-small' }, 'Cable'), cableBox)), flow,
    el('h3', { class: 'ls-h3' }, 'The climb strip'), el('div', { class: 'eol-ctl-grid' }, sG.node, sV.node, sM.node), climb,
    el('h3', { class: 'ls-h3' }, 'The battery gauge'), sU.node, gauge,
    row(preset(`The ${STORY.bike}’s climb`, () => set({ grade: GRADE * 100, v: V_CLIMB, share: RATED_W, use: WH_PER_KM })), preset('Flat', () => set({ grade: 5, v: 4.0, share: 100 }))), msg, notes(MODEL_NOTE), modelLine('power'),
    description('Three parts. A power bar splits the pack’s power into the motor’s share, the heat in the pack and the heat in the cable; the heat grows with the current squared. A climb strip draws the bike on a grade with arrows for the climb’s total power, the rider’s share, the motor’s share and the larger electrical input. A battery gauge drains along a distance axis at the chosen use rate: a model estimate.'));
  all();
  node.append(onRefresh(ctx, all));
  return node;
}

// ================================================================ Lesson 5: the cable, wheel, motor, coil and generator benches, and the descent board
const CABLE_I = [0, 5, 10, 16.67, 20];
export function cableBench(ctx) {
  const P = ctx.progress, st = recall(ctx, 'cable', { I: 10, r: 1.5 });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const B = st.I > 0 ? wireField(st.I, st.r / 100) : 0, cx = 150, cy = 130, px = 30;   // 30 px per cm
    const rings = st.I > 0 ? [1, 2, 4, 8].map(k => wireField(st.I, 0.005) / k).map(b => MU_0x(st.I) / b * 100 * px).filter(r => r < 125)
      .map(r => svg('g', null, svg('circle', { cx, cy, r, class: 'eol-ring' }), arrow(cx + 1, cy - r, cx - 8, cy - r, 'eol-arrow--ring', 7))) : [];
    const nx = cx + st.r * px, nl = 18;
    const fig = paper(320, 260, st.I > 0 ? `The cable seen end-on, current coming out of the page. Field circles round it, closer together near the cable; the arrows on them go anticlockwise. The compass ${st.r} cm away points along the circle, upward on the right-hand side.` : 'The cable end-on with no current: no field circles, and the compass points along the Earth’s field only.', 'eol-draw--cablefield',
      ...rings, svg('circle', { cx, cy, r: 8, class: 'eol-cable-end' }), svg('circle', { cx, cy, r: 2.5, class: 'eol-dot' }), T(cx, cy + 26, 'current out of the page', 'eol-svg-small eol-mid'),
      svg('line', { x1: nx, y1: cy + 30, x2: nx, y2: cy + 50, class: 'eol-dim' }), svg('circle', { cx: nx, cy, r: 13, class: 'eol-compass' }),
      st.I > 0 ? arrow(nx, cy + nl, nx, cy - nl, 'eol-arrow--needle', 8) : arrow(nx - nl, cy, nx + nl, cy, 'eol-arrow--needle', 8), T(nx, cy + 62, `compass at ${st.r} cm`, 'eol-svg-small eol-mid'));
    put(out, frame(fig), readout([['Field at the compass', st.I > 0 ? reading(P, 'motor', B, 'T', Q(B * 1e6, 'μT')) : '0 μT']]));
    msg.textContent = `${N(st.I)} amps, compass ${st.r} centimetres away.`;
    remember(ctx, 'cable', st);
  }
  const cur = segs('Current', CABLE_I.map(I => ({ label: I === 16.67 ? '16.7 A (peak)' : I + ' A', value: I })), st.I, v => { st.I = v; draw(); });
  const sR = slider({ label: 'Distance from the cable', min: 0.5, max: 4.0, step: 0.5, value: st.r, unit: 'cm', onInput: v => { st.r = v; draw(); } });
  const node = tool('Cable bench', el('div', null, el('p', { class: 'ls-small' }, 'Current'), cur), sR.node, out, msg, modelLine('motor'),
    description('The main cable seen end-on with its current coming out of the page. The magnetic field makes circles round it, going anticlockwise (right-hand rule: thumb along the current, fingers curl with the field). The circles are drawn where the field has fallen to a half, a quarter and an eighth: twice as far, half the field. A compass needle points along the circle.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}
const MU_0x = I => 2e-7 * I;   // μ₀I ÷ 2π, for spacing the drawn rings
export function wheelBench(ctx) {
  const P = ctx.progress, st = recall(ctx, 'wheel', { kmh: 15 });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const f = pulseRate(kmh(st.kmh), CIRC), T0 = 1 / f, ticks = [];
    for (let t = 0; t <= 3 + 1e-9; t += T0) ticks.push(svg('line', { x1: 40 + t * 130, y1: 200, x2: 40 + t * 130, y2: 222, class: 'eol-pulse' }));
    const sx = v => 40 + (v - 5) * 15.6;
    const fig = paper(480, 300, `The ${STORY.bike}’s back wheel with a magnet dot on a spoke and a plain box labelled speed sensor. Below, a pulse strip over 3 seconds with one tick for each wheel turn: ${ticks.length} ticks at ${st.kmh} km/h. Then a speed scale from 5 to 30 km/h with a line at 25 km/h.`, 'eol-draw--wheel',
      svg('circle', { cx: 120, cy: 90, r: 70, class: 'eol-wheel-big' }), svg('circle', { cx: 120, cy: 90, r: 6, class: 'eol-hub' }), svg('line', { x1: 120, y1: 90, x2: 120 + 66 * Math.cos(-0.6), y2: 90 + 66 * Math.sin(-0.6), class: 'eol-spoke' }),
      svg('circle', { cx: 120 + 50 * Math.cos(-0.6), cy: 90 + 50 * Math.sin(-0.6), r: 5, class: 'eol-magnet-dot' }), T(196, 50, 'magnet dot', 'eol-svg-small'),
      svg('rect', { x: 250, y: 70, width: 110, height: 36, rx: 4, class: 'eol-sensor' }), T(305, 93, 'speed sensor', 'eol-svg-small eol-mid'),
      T(40, 188, 'Pulse strip: one tick per wheel turn (3 seconds)', 'eol-svg-small'), svg('line', { x1: 40, y1: 222, x2: 430, y2: 222, class: 'eol-axis' }), ...ticks,
      svg('line', { x1: sx(5), y1: 262, x2: sx(30), y2: 262, class: 'eol-axis' }), svg('circle', { cx: sx(st.kmh), cy: 262, r: 6, class: 'eol-pointer' }), T(sx(5), 282, '5 km/h', 'eol-svg-small'), T(sx(30), 282, '30 km/h', 'eol-svg-small eol-end'),
      svg('line', { x1: sx(CUT_KMH), y1: 244, x2: sx(CUT_KMH), y2: 270, class: 'eol-limit' }), T(sx(CUT_KMH) - 4, 240, 'assistance must be cut off before here (EU, F27)', 'eol-svg-small eol-end'));
    put(out, frame(fig), readout([['Wheel speed', `${st.kmh} km/h (set)`], ['Pulses per second', reading(P, 'motor', f, 'Hz', Q(f, 'Hz'))], ['Time between pulses', reading(P, 'motor', T0, 's', Q(T0 * 1000, 'ms'))]]));
    msg.textContent = `${st.kmh} kilometres per hour: ${ticks.length} ticks in 3 seconds.`;
    remember(ctx, 'wheel', st);
  }
  const sv = slider({ label: 'Wheel speed', min: 5, max: 30, step: 1, value: st.kmh, unit: 'km/h', onInput: v => { st.kmh = v; draw(); } });
  const node = tool('Wheel bench', sv.node, row(preset('25 km/h', () => { st.kmh = 25; sv.set(25); draw(); })), out, msg, notes(LIMIT_NOTE), modelLine('motor'),
    description('A wheel with a magnet dot on one spoke passes a plain box labelled speed sensor once per turn. The pulse strip ticks once per turn, so a faster wheel gives more ticks each second. The pulses come only from the wheel’s true speed; the speed scale marks where the EU rule says assistance must be cut off.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}
export function motorBench(ctx) {
  const P = ctx.progress, st = recall(ctx, 'coil', { I: 10, sw: false });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  let ang = 0.3, w = 0, raf = null, last = 0;
  const torqueAt = a => { const t = coilTorque(COIL.N, st.I, COIL.A, COIL.B, 90) * Math.sin(a); return st.sw ? Math.abs(t) : -t; };
  function scene(a) {
    const cx = 200, cy = 100, L = 60, dx = L * Math.cos(a), dy = L * Math.sin(a), F = st.I > 0 ? 22 + st.I * 1.6 : 0, up = st.sw ? 1 : Math.sign(Math.cos(a)) || 1;
    return paper(400, 200, `A model coil seen from its end, between a north magnet on the left and a south magnet on the right. Switching is ${st.sw ? 'on: the current reverses each half turn, so the coil keeps turning' : 'off: the coil rocks and comes to rest across the field'}. Force arrows push one side up and the other down.`, 'eol-draw--coil',
      svg('rect', { x: 20, y: 40, width: 60, height: 120, class: 'eol-magnet' }), T(50, 106, 'N', 'eol-svg-big eol-mid'), svg('rect', { x: 320, y: 40, width: 60, height: 120, class: 'eol-magnet is-s' }), T(350, 106, 'S', 'eol-svg-big eol-mid'),
      svg('line', { x1: 90, y1: 182, x2: 310, y2: 182, class: 'eol-axis' }), arrow(280, 182, 310, 182, 'eol-arrow--line', 7), T(200, 196, 'field B, from N to S', 'eol-svg-small eol-mid'),
      svg('line', { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, class: 'eol-coil' }), svg('circle', { cx: cx - dx, cy: cy - dy, r: 6, class: 'eol-coil-end' }), svg('circle', { cx: cx + dx, cy: cy + dy, r: 6, class: 'eol-coil-end' }),
      F ? arrow(cx - dx, cy - dy, cx - dx, cy - dy - up * F, 'eol-arrow--f', 8) : null, F ? arrow(cx + dx, cy + dy, cx + dx, cy + dy + up * F, 'eol-arrow--f', 8) : null);
  }
  function show() {
    const Fs = wireForce(st.I, COIL.side, COIL.B, 90), tau = coilTorque(COIL.N, st.I, COIL.A, COIL.B, 90);
    put(out, frame(scene(ang)), readout([['Force on one side (wire across the field)', reading(P, 'motor', Fs, 'N', Q(Fs * 1000, 'mN'))], ['Torque at its best angle', reading(P, 'motor', tau, 'N·m', Q(tau, 'N·m'))]]));
  }
  function stepAnim(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const acc = torqueAt(ang) * 9 - (st.sw ? 1.2 : 2.2) * w;
    w = Math.max(-14, Math.min(14, w + acc * dt)); ang += w * dt;
    put(out.firstChild || out, scene(ang)); raf = requestAnimationFrame(stepAnim);
  }
  function draw() {
    if (raf) cancelAnimationFrame(raf); raf = null;
    show();
    const still = reducedMotion() || typeof requestAnimationFrame === 'undefined' || st.I === 0;
    if (still) {   // reduced motion: the coil at two positions
      if (st.I > 0) out.insertBefore(el('p', { class: 'ls-small' }, st.sw ? 'Switching on: drawn at a quarter turn and at three quarters, the torque the same way at both, so it keeps turning.' : 'Switching off: drawn at rest, lying across the field, where the forces pull the sides apart along a line and give no turn.'), out.firstChild);
    } else { last = performance.now(); raf = requestAnimationFrame(stepAnim); }
    msg.textContent = `${N(st.I)} amps, switching ${st.sw ? 'on' : 'off'}.`;
    remember(ctx, 'coil', st);
  }
  ctx.cleanup(() => { if (raf) cancelAnimationFrame(raf); });
  const sI = slider({ label: 'Coil current', min: 0, max: 20, step: 1, value: st.I, unit: 'A', onInput: v => { st.I = v; draw(); } });
  const sw = toggle('Switch the current each half turn', st.sw, on => { st.sw = on; w = 0; draw(); });
  const node = tool('Motor bench', sI.node, row(sw, preset('Switching off', () => { st.sw = false; sw.setAttribute('aria-pressed', 'false'); w = 0; draw(); })), out, msg, modelLine('motor'),
    description('One model coil between a north and a south magnet, seen from its end. The current in the coil’s two sides runs opposite ways, so one side is pushed up and the other down: a torque. With switching off the coil rocks and settles across the field; with switching on the current reverses each half turn and the coil keeps turning one way.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}
const SPEEDS = { slow: 0.040, medium: 0.020, fast: 0.010 };   // s for the magnet's push (model)
export function coilBench(ctx) {
  const P = ctx.progress, st = recall(ctx, 'induct', { move: 'in', N: 200, speed: 'medium', w: 20 });
  const out = el('div', { class: 'eol-view' }), gen = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const dPhi = st.move === 'in' ? TEST_COIL.dPhi : st.move === 'out' ? -TEST_COIL.dPhi : 0, emf = st.move === 'still' ? 0 : faradayEmf(st.N, dPhi, SPEEDS[st.speed]);
    const defl = Math.max(-80, Math.min(80, emf / 1.6 * 80)), cx = 330, cy = 120;
    const loops = []; for (let i = 0; i < Math.min(16, st.N / 25); i++) loops.push(svg('ellipse', { cx: 120 + i * 6, cy: 100, rx: 8, ry: 34, class: 'eol-loop' }));
    const fig = paper(440, 160, `A test coil of ${st.N} turns and a magnet ${st.move === 'in' ? 'pushed in' : st.move === 'out' ? 'pulled out' : 'held still inside'}, ${st.move === 'still' ? '' : st.speed + ', '}with a centre-zero meter whose needle ${emf === 0 ? 'stays at zero' : emf < 0 ? 'swings to the left' : 'swings to the right'}.`, 'eol-draw--induct',
      ...loops, svg('rect', { x: st.move === 'out' ? 10 : st.move === 'in' ? 70 : 120, y: 88, width: 56, height: 24, class: 'eol-magnet' }), T(st.move === 'out' ? 38 : st.move === 'in' ? 98 : 148, 105, 'N  S', 'eol-svg-small eol-mid'),
      st.move === 'still' ? null : st.move === 'in' ? arrow(40, 70, 90, 70, 'eol-arrow--line', 8) : arrow(90, 70, 40, 70, 'eol-arrow--line', 8), T(30, 56, st.move === 'in' ? 'pushed in' : st.move === 'out' ? 'pulled out' : 'held still', 'eol-svg-small'),
      svg('path', { d: `M${cx - 60} ${cy} A60 60 0 0 1 ${cx + 60} ${cy}`, class: 'eol-meter' }), svg('line', { x1: cx, y1: cy - 62, x2: cx, y2: cy - 54, class: 'eol-tick' }), T(cx, cy - 66, '0', 'eol-svg-small eol-mid'),
      svg('line', { x1: cx, y1: cy, x2: cx + 54 * Math.sin(defl * Math.PI / 180), y2: cy - 54 * Math.cos(defl * Math.PI / 180), class: 'eol-needle' }), T(cx, cy + 20, 'centre-zero meter', 'eol-svg-small eol-mid'));
    put(out, frame(fig), readout([['Size of the emf', reading(P, 'motor', Math.abs(emf), 'V', Q(Math.abs(emf) * 1000, 'mV'))]]));
    msg.textContent = `${st.N} turns, magnet ${st.move === 'still' ? 'held still' : (st.move === 'in' ? 'pushed in ' : 'pulled out ') + st.speed}.`;
    remember(ctx, 'induct', st);
  }
  function drawGen() {
    const peak = generatorPeakEmf(GEN.N, GEN.A, GEN.B, st.w), Ymax = generatorPeakEmf(GEN.N, GEN.A, GEN.B, 80), pts = [];
    for (let i = 0; i <= 200; i++) { const t = i / 200 * 0.6; pts.push(`${30 + i * 2},${90 - 70 * peak / Ymax * Math.sin(st.w * t)}`); }
    const grid = []; for (let k = -2; k <= 2; k++) grid.push(svg('line', { x1: 30, y1: 90 + k * 35, x2: 430, y2: 90 + k * 35, class: 'eol-gridline' })); for (let k = 0; k <= 8; k++) grid.push(svg('line', { x1: 30 + k * 50, y1: 20, x2: 30 + k * 50, y2: 160, class: 'eol-gridline' }));
    const fig = paper(460, 190, `The generator coil’s emf against time over 0.6 seconds, a sine wave. At ${st.w} rad/s its peaks are ${st.w >= 60 ? 'tall' : st.w >= 30 ? 'medium' : 'short'} and ${st.w >= 60 ? 'close together' : 'spread out'}; the gridlines are the same at every speed, with no values.`, 'eol-draw--gen',
      ...grid, svg('polyline', { points: pts.join(' '), class: 'eol-trace' }), T(30, 182, 'time →', 'eol-svg-small'), T(36, 16, 'emf (gridlines, no values)', 'eol-svg-small'));
    put(gen, frame(fig), readout([['Peak emf', reading(P, 'motor', peak, 'V', Q(peak, 'V'))]]));
    remember(ctx, 'induct', st);
  }
  const moveBox = el('div', null), speedBox = el('div', null);
  const segsAll = () => { put(moveBox, segs('Magnet', [{ label: 'Push it in', value: 'in' }, { label: 'Hold it still', value: 'still' }, { label: 'Pull it out', value: 'out' }], st.move, v => { st.move = v; draw(); }));
    put(speedBox, segs('How fast', [{ label: 'Slow', value: 'slow' }, { label: 'Medium', value: 'medium' }, { label: 'Fast', value: 'fast' }], st.speed, v => { st.speed = v; draw(); })); };
  const sN = slider({ label: 'Turns', min: 50, max: 400, step: 50, value: st.N, onInput: v => { st.N = v; draw(); } });
  const sW = slider({ label: 'Generator ω', min: 10, max: 80, step: 5, value: st.w, unit: 'rad/s', onInput: v => { st.w = v; drawGen(); } });
  segsAll();
  const node = tool('Coil bench and generator', el('div', { class: 'eol-ctl-grid' }, el('div', null, el('p', { class: 'ls-small' }, 'Magnet'), moveBox), el('div', null, el('p', { class: 'ls-small' }, 'How fast'), speedBox), sN.node),
    row(preset('200 turns, fast', () => { st.N = 200; st.speed = 'fast'; st.move = 'in'; sN.set(200); segsAll(); draw(); })), out,
    el('h3', { class: 'ls-h3' }, 'The generator'), sW.node, gen, msg, modelLine('motor'),
    description('A magnet and a test coil with a centre-zero meter. Pushing the magnet in swings the needle one way, pulling it out swings it the other way, and holding it still leaves it at zero; more turns or a faster push swing it further. Below, a coil spun in a field makes a sine-shaped emf: spin it faster and the peaks grow taller and come closer together.'));
  draw(); drawGen();
  node.append(onRefresh(ctx, () => { draw(); drawGen(); }));
  return node;
}
// The descent board: only the ceiling, m·g·h, is computed; the loss shapes are illustrative.
export function descentBoard(ctx) {
  const P = ctx.progress, st = recall(ctx, 'descent', { peel: false });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const Wh = joulesToWh(heightEnergy(M_RIDE, DESCENT)), share = Wh / PACK.Wh * 100, X = 30, W = 400 * Wh / PACK.Wh * 3;
    const losses = [['brakes', 0.38], ['air', 0.2], ['rolling', 0.14], ['motor and battery', 0.16]];
    let x = X + W; const shapes = st.peel ? losses.map(([lab, f]) => { const w = W * f; x -= w; return svg('g', null, svg('rect', { x, y: 70, width: w, height: 40, class: 'eol-loss' }), T(x + w / 2, 130 + (losses.findIndex(l => l[0] === lab) % 2) * 14, lab, 'eol-svg-small eol-mid')); }) : [];
    const fig = paper(480, 170, `A bar for the descent’s height energy, the most it could give back with no losses at all${st.peel ? ', with four illustrative loss shapes peeled off its end: brakes, air, rolling, and motor and battery' : ''}, next to the pack’s energy drawn as a longer outline.`, 'eol-draw--descent',
      T(30, 24, `The ${DESCENT} m descent: the ceiling (no losses)`, 'eol-svg-label'), svg('rect', { x: X, y: 34, width: 420, height: 18, class: 'eol-pack-outline' }), T(X + 424, 48, 'pack', 'eol-svg-small'),
      svg('rect', { x: X, y: 70, width: W, height: 40, class: 'eol-ceiling' }), ...shapes, T(X, 160, st.peel ? 'Loss shapes are illustrative, not computed.' : 'Only the ceiling is computed: m·g·h.', 'eol-svg-small'));
    put(out, frame(fig), readout([['Ceiling: height energy', reading(P, 'motor', Wh * 3600, 'J', Q(Wh, 'Wh'))], ['Ceiling as a share of the pack', reading(P, 'motor', share, null, N(share) + '%')]]));
    remember(ctx, 'descent', st);
  }
  const peel = toggle('Peel off the losses (illustrative)', st.peel, on => { st.peel = on; msg.textContent = on ? 'Losses peeled off: brakes, air, rolling, motor and battery. Their sizes are illustrative.' : 'Losses put back.'; draw(); });
  const node = tool('Descent board', row(peel), out, msg, modelLine('descent'),
    description(`The descent’s height energy, m·g·h for ${M_RIDE} kg and ${DESCENT} m, as a bar beside the pack’s energy (the bar is drawn three times wider than the pack’s scale so it shows). It is the most the descent could ever give back. The loss shapes peeled off its end are illustrative only.`));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}

// ================================================================ Lesson 6: the spectrum strip and the radio check
const BANDS = [[3, 9, 'radio'], [9, 11.48, 'microwaves'], [11.48, 14.6, 'infrared'], [14.6, 14.88, 'visible light'], [14.88, 16.48, 'ultraviolet'], [16.48, 19.5, 'X-rays']];
const bandOf = lf => (BANDS.find(([a, b]) => lf >= a && lf < b) || BANDS[BANDS.length - 1])[2];
const MARKERS = [['100 MHz radio', 1e8], ['GPS L1', GPS_L1], ['phone, about 1.9 GHz', 1.9e9], ['Bluetooth (2.44 GHz model)', BLE.mid], ['microwave oven', 2.45e9], ['red light, 700 nm', 3e8 / 700e-9], [`blue LED, ${LED_NM} nm`, 3e8 / (LED_NM * 1e-9)], ['1,000 THz', 1e15]];
const fText = f => (f >= 1e12 ? Q(f / 1e12, 'THz') : f >= 1e9 ? Q(f / 1e9, 'GHz') : Q(f / 1e6, 'MHz'));
const lText = l => (l >= 1 ? Q(l, 'm') : l >= 0.01 ? Q(l * 100, 'cm') : l >= 1e-3 ? Q(l * 1000, 'mm') : l >= 1e-6 ? Q(l * 1e6, 'μm') : Q(l * 1e9, 'nm'));
const eText = e => (e >= 0.01 ? Q(e, 'eV') : Q(e * 1e6, 'μeV'));
export function spectrumStrip(ctx) {
  const P = ctx.progress, st = recall(ctx, 'spectrum', { lf: 9.0 });
  const out = el('div', { class: 'eol-view' }), msg = liveMsg();
  function draw() {
    const f = 10 ** st.lf, lam = wavelength(f), e = photonEnergyEv(f), band = bandOf(st.lf);
    const p = plot({ x: [8, 15], y: [0, 1], xStep: 1, yStep: 2, xDigits: 0, xLabel: 'frequency, 10ⁿ Hz (each step is ten times)', yLabel: '',
      bands: BANDS.map(([a, b], i) => ({ axis: 'x', from: a, to: b, cls: 'eol-band eol-band--' + i })), vlines: [{ x: st.lf, cls: 'eol-cursor', label: band }],
      marks: MARKERS.map(([lab, fm], i) => ({ x: Math.log10(fm), y: 0.15 + 0.11 * (i % 7), r: 4, cls: 'eol-m-marker', label: lab.split(',')[0] })),
      label: `The spectrum on a log axis from 100 MHz to 1,000 THz, with the bands radio, microwaves, infrared, visible light and ultraviolet, markers for GPS, the phone, Bluetooth, the microwave oven, red light and the blue LED, and the slider at ${band}.` });
    const cyc = 2 + (st.lf - 8) * 2.6, pts = []; for (let i = 0; i <= 240; i++) pts.push(`${20 + i * 1.8},${40 - 22 * Math.sin(i / 240 * cyc * 2 * Math.PI)}`);
    const wave = paper(480, 80, `A drawn wave for ${band}: ${cyc < 6 ? 'long, few crests' : cyc < 14 ? 'medium' : 'short, many crests'}. Not to scale.`, 'eol-draw--wave', svg('polyline', { points: pts.join(' '), class: 'eol-trace' }), T(20, 76, `${band} (wave not to scale: shorter wavelength, more crests)`, 'eol-svg-small'));
    put(out, frame(p.node), frame(wave), readout([['Band', band], ['Frequency', reading(P, 'radio', f, 'Hz', fText(f))], ['Wavelength', reading(P, 'radio', lam, 'm', lText(lam))], ['Energy of one photon', reading(P, 'radio', e * 1.60e-19, 'J', eText(e))]]),
      table(['Marker', 'Frequency'], MARKERS.map(([lab, fm]) => [lab, reading(P, 'radio', fm, 'Hz', fText(fm))]), 'The markers on the strip'));
    msg.textContent = `${band}.`;
    remember(ctx, 'spectrum', st);
  }
  const s = slider({ label: 'Frequency (log scale)', min: 8, max: 15, step: 0.01, value: st.lf, format: v => bandOf(v), describe: v => bandOf(v), onInput: v => { st.lf = v; draw(); } });
  // The arrow keys jump between the markers (B3); the slider still drags smoothly.
  s.input.addEventListener('keydown', e => {
    const dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!dir) return; e.preventDefault();
    const logs = MARKERS.map(m => Math.log10(m[1])).sort((a, b) => a - b), nxt = dir > 0 ? logs.find(x => x > st.lf + 1e-6) : [...logs].reverse().find(x => x < st.lf - 1e-6);
    if (nxt === undefined) return; st.lf = Number(nxt.toFixed(4)); s.set(st.lf); draw();
  });
  const go = f => () => { st.lf = Number(Math.log10(f).toFixed(4)); s.set(st.lf); draw(); };
  const node = tool('Spectrum strip', s.node, row(preset('GPS', go(GPS_L1)), preset('Bluetooth', go(BLE.mid)), preset('Blue LED', go(3e8 / (LED_NM * 1e-9)))), out, msg, modelLine('radio'),
    description('A strip of the electromagnetic spectrum on a log axis: each step along it is ten times the frequency. The bands run radio, microwaves, infrared, visible light and ultraviolet. Moving up the strip, the drawn wave gets more crests (shorter wavelength) and each photon carries more energy. The arrow keys jump from marker to marker.'));
  draw();
  node.append(onRefresh(ctx, draw));
  return node;
}
const TILES = [['phone', 'The phone link', 'info', 'microwaves'], ['gps', 'GPS', 'info', 'radio'], ['light', 'The headlight', 'energy', 'visible']];
export function radioCheck(ctx) {
  const st = recall(ctx, 'radio', {});
  const tiles = TILES.map(([id, name, job, band]) => {
    const res = el('p', { class: 'ls-small eol-tile-res', 'aria-live': 'polite' });
    const show = () => { const s = st[id] || {}; if (!s.job || !s.band) { res.textContent = 'Pick both.'; return; } const ok = s.job === job && s.band === band;
      res.textContent = ok ? '✓ Right: ' + (job === 'info' ? 'it carries information' : 'it carries energy as light') + ', in ' + (band === 'visible' ? 'visible light' : band === 'radio' ? 'the radio band (GPS L1, 1575.42 MHz)' : 'the microwave band (2.4 GHz)') + '.' : '✗ Not quite: think about what the signal is for, and where its frequency sits on the strip.'; };
    const pick = (k, v) => { st[id] = { ...(st[id] || {}), [k]: v }; ctx.progress.setData('radio', st); show(); };
    const s0 = st[id] || {};
    const node = el('div', { class: 'eol-tile' }, el('p', { class: 'eol-tile-h' }, name),
      segs(name + ': what it carries', [{ label: 'Carries information', value: 'info' }, { label: 'Carries energy', value: 'energy' }], s0.job, v => pick('job', v)),
      segs(name + ': band', [{ label: 'Radio', value: 'radio' }, { label: 'Microwaves', value: 'microwaves' }, { label: 'Visible light', value: 'visible' }], s0.band, v => pick('band', v)), res);
    show(); return node;
  });
  return tool('Radio check', el('p', { class: 'ls-small' }, 'For each of the three, pick what it mainly carries and its band. (Not graded.)'), el('div', { class: 'eol-tiles' }, tiles));
}

// ================================================================ the challenge: the T-36 / XL table, filling as parts are answered
const XL_ROWS = [['Energy', 'pk-wh', 'ch-wh', PACK.Wh, XL.Wh, 'Wh'], ['Internal resistance', 'pk-int-r', 'ch-r', PACK.r * 1000, XL.r * 1000, 'mΩ'], ['Sag at the peak', 'pk-sag', 'ch-sag', null, null, 'mV'],
  ['Heat in the pack at the peak', 'pw-pack-heat', 'ch-heat', null, null, 'W'], ['Rider’s share on the climb', 'pw-rider', 'ch-rider', null, null, 'W'], ['Range at 20 Wh/km', 'pw-range', 'ch-range', null, null, 'km'],
  ['Time to charge at the station’s average', null, 'ch-charge', null, null, 'h'], ['Descent ceiling, share of the pack', 'mt-regen-pct', 'ch-regen', null, null, '%']];
export function xlTable(ctx, questions) {
  const P = ctx.progress;
  const val = id => { const q = questions[id]; if (!q) return null; return q.type === 'number' ? N(q.answer) + '%' : q.show; };
  const sag36 = (PACK.V - terminalVoltage(PACK.V, PEAK_W / PACK.V, PACK.r)) * 1000;
  const t36 = (core, i) => { if (!core) return `${N(PACK.Wh / STATION_W)} h`; if (i === 2) return P.done('pk-sag') ? Q(sag36, 'mV') : 'answer Lesson 3’s question'; return P.done(core) ? val(core) : `answer it in Lesson ${core.startsWith('pk') ? 3 : core.startsWith('pw') ? 4 : 5}`; };
  return table([STORY.bike + ' and ' + STORY.xl, `${STORY.bike} (10S5P)`, `${STORY.xl} (10S6P)`], XL_ROWS.map(([lab, core, part], i) => [lab, t36(core, i), P.done(part) ? val(part) : 'not answered yet']),
    `Side by side (model values; fills as the parts are answered). The ${STORY.xl}: ${N(M_XL)} kg with rider.`);
}
