// Float: the benches (spec B3, B5). Every value comes from the model
// (logic/model.js) through the kit's fluids rules; positions are for drawing
// only, and no graded answer reads a drawn position. No bench prints a number
// a question asks for: bars, dials, arrows and strips carry no values, and the
// snow core's grid (a countable picture of the ice share) opens only once the
// air-share questions are answered. The art is the lab's own line drawing (no
// photos, no brands): footprints on a grid, a generic snowcat's blade circuit,
// the mountain with its snowmaking line, the pond, a snow gun's nozzles, a
// model damper and a ski over a snow cross-section. Cues are words and
// symbols, never colour alone. Controls work by keyboard (buttons, native
// sliders, radio groups) and are built once; only the drawing redraws, so
// focus stays put. Motion plays only when asked, and never under reduced
// motion, where speed arrows stand in. Settings are kept in the lab's progress
// (getData / setData) so the report can show which tools were used. Each
// bench states its model.

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { plot } from '../../lesson-kit/plot.js';
import { say } from '../logic/questions.js';
import { G, PSI_KPA, KGF_CM2_KPA, BAR_KPA, circleArea, pressure, voidFraction, submergedFraction, nasaPressure, pressureAtDepth, holdPressure, hydraulicChain, continuitySpeed,
  RHO, W, FEET, footArea, CAT, CAT_W, CAT_A, CAT_P, F12_PSI, BLADE, LINE, AIR_BASE, PUMP_BAR, SKIER_V, FLOAT_V, GUN, DAMP, buoy, nozzleSpeed,
  MODEL_LINES, LEFT_OUT, SIZE_NOTE, CREW_NOTE, SPEED_NOTE, MODEL_NOTE, SOURCE_NOTE } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'flt-notes' }, ts.map(t => el('p', { class: 'ls-small flt-note' }, voice(t))));
const modelLine = key => el('p', { class: 'ls-small flt-model' }, el('b', null, 'Model: '), voice(MODEL_LINES[key]));
const benchNotes = (key, ...extra) => el('div', null, modelLine(key), extra.length ? notes(...extra) : null, el('details', { class: 'ms-explain flt-desc' }, el('summary', null, 'What the model leaves out'), el('p', { class: 'ls-small' }, LEFT_OUT)));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table flt-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
export const description = t => el('details', { class: 'ms-explain flt-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'flt-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'flt-live ls-sr', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet flt-preset');
export const toggle = (label, on, onChange) => { const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(on); }, 'ls-btn--quiet flt-toggle', { 'aria-pressed': String(!!on) }); return b; };
const txt = (x, y, t, cls = 'flt-svg-small') => svg('text', { x, y, class: cls }, t);
const answered = (P, id) => { const r = P.question(id); return !!(r && (r.correct || r.revealed)); };
// Each drawing sits in a wrapper that scrolls sideways on a phone, so a wide drawing keeps readable labels.
const WIDE = /\bflt-draw--(foot|bars|blade|mountain|nozzle|damper|snow|pond)\b/;
const box = (Wd, H, cls, label, kids) => el('div', { class: 'flt-draw-wrap' + (WIDE.test(cls) ? ' flt-draw-wrap--wide' : '') }, svg('svg', { viewBox: `0 0 ${Wd} ${H}`, class: 'flt-draw ' + cls, role: 'img', 'aria-label': say(label) }, svg('rect', { x: 0, y: 0, width: Wd, height: H, class: 'flt-bg' }), ...kids));
// An SVG arrow from (x1, y1) to (x2, y2), with a drawn head.
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`, h = Math.min(head, L);
  return svg('g', { class: 'flt-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - h * 0.7 * Math.cos(a), y2: y2 - h * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(h, 0.45)} ${p(h, -0.45)}` }));
}
// Unnumbered bars (B3): each scaled to the set's own maximum; the words say what's bigger, never by how much.
function bars(items, label, o = {}) {
  const Wd = o.W || 560, rowH = 34, H = 22 + items.length * rowH + (o.band ? 16 : 0), x0 = 150, wMax = Wd - x0 - 110, max = o.max || Math.max(...items.map(it => it.v));
  const X = v => x0 + Math.max(2, Math.min(1, v / max) * wMax);
  const band = o.band ? [svg('rect', { x: X(o.band[0]), y: 4, width: Math.max(2, X(o.band[1]) - X(o.band[0])), height: H - 34, class: 'flt-band' }), txt(X(o.band[0]), H - 18, '▲ shaded: ' + (o.bandLabel || ''), 'flt-svg-small')] : [];
  const kids = items.map((it, i) => { const y = 14 + i * rowH;
    return svg('g', null, txt(x0 - 8, y + 15, it.name, 'flt-svg-small flt-end'), svg('rect', { x: x0, y: y + 1, width: wMax, height: 20, class: 'flt-bar-track' }), svg('rect', { x: x0, y: y + 1, width: X(it.v) - x0, height: 20, class: 'flt-bar' + (it.cls ? ' ' + it.cls : '') }), it.mark ? txt(X(it.v) + 6, y + 15, it.mark) : null); });
  return box(Wd, H, 'flt-draw--bars', label, [...band, ...kids, o.axis ? txt(x0, H - 2, o.axis) : null]);
}
// Motion that plays only when asked (never under reduced motion).
function animator(step) {
  let raf = 0, last = 0, playing = false, host = null;
  const tick = t => { if (host && !host.isConnected && last) { raf = 0; playing = false; return; } const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; step(dt); raf = playing ? requestAnimationFrame(tick) : 0; };
  const rm = reducedMotion();
  const b = button(rm ? 'Motion is off (reduced motion)' : 'Play the motion', () => { if (rm) return; playing = !playing; b.textContent = playing ? 'Pause the motion' : 'Play the motion'; b.setAttribute('aria-pressed', String(playing)); last = 0; if (playing && !raf) raf = requestAnimationFrame(tick); }, 'ls-btn--quiet flt-toggle', { 'aria-pressed': 'false', ...(rm ? { disabled: 'disabled' } : {}) });
  return { button: b, playing: () => playing, watch: n => { host = n; } };
}

// ================================================================ Lesson 1: the footprint bench
const KINDS = ['boot', 'narrow', 'powder'];
const UNIT_WORD = { kPa: 'kPa', psi: 'psi', ksc: 'kgf/cm²' };
export function footprintBench(ctx) {
  const st = recall(ctx, 'foot', { load: 784, foot: 'boot', unit: 'kPa' });
  const out = el('div', { class: 'flt-view' }), msg = live(), grid = el('div'), barBox = el('div');
  const P = k => (k === 'cat' ? CAT_P : pressure(st.load, footArea(k)) / 1000);
  function draw() {
    // Footprints to scale from above on a 10 cm grid (the cat at a smaller, labelled scale).
    if (st.foot === 'cat') {
      const s = 40, Wd = 400, H = 260, x0 = 60, y0 = 40, L = CAT.contact * s, w = CAT.track * s, gap = 0.6 * s, kids = [];
      for (let x = 0; x <= Wd; x += s) kids.push(svg('line', { x1: x, y1: 0, x2: x, y2: H, class: 'flt-grid' }));
      for (let y = 0; y <= H; y += s) kids.push(svg('line', { x1: 0, y1: y, x2: Wd, y2: y, class: 'flt-grid' }));
      kids.push(svg('rect', { x: x0, y: y0, width: L, height: w, class: 'flt-foot flt-foot--cat' }), svg('rect', { x: x0, y: y0 + w + gap, width: L, height: w, class: 'flt-foot flt-foot--cat' }),
        txt(8, 18, 'The snowcat’s two tracks, from above. Grid squares are 1 m (a smaller scale).', 'flt-svg-label'));
      put(grid, box(Wd, H, 'flt-draw--foot', 'From above: the snowcat’s two tracks drawn to scale on a grid of 1 metre squares, a smaller scale than the skis. Each track is much longer and wider than any ski.', kids));
    } else {
      const s = 200, f = FEET[st.foot], Wd = 460, H = 200, x0 = 40, y0 = 60, kids = [];
      for (let x = 0; x <= Wd; x += s / 10) kids.push(svg('line', { x1: x, y1: 30, x2: x, y2: H, class: 'flt-grid' }));
      for (let y = 30; y <= H; y += s / 10) kids.push(svg('line', { x1: 0, y1: y, x2: Wd, y2: y, class: 'flt-grid' }));
      kids.push(svg('rect', { x: x0, y: y0, width: f.L * s, height: f.w * s, rx: 4, class: 'flt-foot' }), svg('rect', { x: x0, y: y0 + f.w * s + 0.1 * s, width: f.L * s, height: f.w * s, rx: 4, class: 'flt-foot' }),
        txt(8, 20, `Two ${f.name} from above. Grid squares are 10 cm.`, 'flt-svg-label'));
      put(grid, box(Wd, H, 'flt-draw--foot', `From above: two ${f.name} drawn to scale on a grid of 10 centimetre squares (model sizes, not any product).`, kids));
    }
    const items = [...KINDS.map(k => ({ name: FEET[k].name, v: P(k), cls: st.foot === k ? 'flt-bar--on' : '', mark: st.foot === k ? '◀ chosen' : '' })), { name: 'the snowcat', v: CAT_P, cls: 'flt-bar--cat' + (st.foot === 'cat' ? ' flt-bar--on' : ''), mark: st.foot === 'cat' ? '◀ chosen' : '' }];
    const order = [...items].sort((a, b) => b.v - a.v).map(i => i.name);
    put(barBox, bars(items, `Pressure on the snow, unnumbered bars on one scale, with typical groomers’ range shaded. From highest to lowest: ${order.join(', ')}.`,
      { max: pressure(1000, footArea('boot')) / 1000, band: F12_PSI.map(p => p * PSI_KPA), bandLabel: 'typical groomers (F12)', axis: `pressure, shown in ${UNIT_WORD[st.unit]} (no numbers: compare the lengths)` }),
    description(`Highest to lowest pressure: ${order.join(', ')}. The shaded strip is the range a groomer-training guide gives for typical grooming tractors (F12). Spreading the same weight over more area lowers the bar.`));
  }
  const sLoad = slider({ label: 'Skier’s load (model)', min: 500, max: 1000, step: 2, value: st.load, unit: 'N', onInput: v => { st.load = v; typed.value = String(v); remember(ctx, 'foot', st); draw(); msg.textContent = `Load ${v} newtons.`; } });
  const typed = el('input', { type: 'number', min: 500, max: 1000, step: 'any', value: String(st.load), class: 'flt-typed', 'aria-label': 'Skier’s load, typed, in newtons (500 to 1,000)' });
  typed.addEventListener('change', () => { const v = Math.min(1000, Math.max(500, Number(typed.value) || st.load)); st.load = v; typed.value = String(v); sLoad.set(v); remember(ctx, 'foot', st); draw(); msg.textContent = `Load ${v} newtons.`; });
  const footSeg = segs('Footprint', [{ label: 'Boots', value: 'boot' }, { label: 'Narrow skis', value: 'narrow' }, { label: 'Powder skis', value: 'powder' }, { label: 'Snowcat', value: 'cat' }], st.foot, v => { st.foot = v; remember(ctx, 'foot', st); draw(); msg.textContent = v === 'cat' ? 'The snowcat.' : `${FEET[v].name}.`; });
  const unitSeg = segs('Scale unit', [{ label: 'kPa', value: 'kPa' }, { label: 'psi', value: 'psi' }, { label: 'kgf/cm²', value: 'ksc' }], st.unit, v => { st.unit = v; remember(ctx, 'foot', st); draw(); });
  const go = (load, foot) => { st.load = load; st.foot = foot; sLoad.set(load); typed.value = String(load); remember(ctx, 'foot', st); draw(); msg.textContent = 'Preset loaded.'; };
  draw();
  put(out, tool('Footprint bench', el('h4', { class: 'flt-h4' }, 'The footprint bench'),
    el('div', { class: 'flt-controls' }, sLoad.node, el('label', { class: 'flt-typed-wrap' }, 'Or type the load (N) ', typed), el('div', null, el('p', { class: 'ls-small' }, 'Footprint'), footSeg), el('div', null, el('p', { class: 'ls-small' }, 'Scale unit (the bars have no numbers)'), unitSeg)),
    el('div', { class: 'ls-actions' }, preset('Model skier in boots', () => go(W, 'boot')), preset('On powder skis', () => go(W, 'powder')), preset('The snowcat', () => go(W, 'cat'))),
    grid, barBox, msg, benchNotes('foot', SIZE_NOTE)));
  return out;
}
// The snow core's 100-square grid (B3): a picture of the ice share, for the new snow and the machine snow side by side.
// It opens only once the air-share questions are answered, because the squares can be counted.
export function snowCore(ctx) {
  const core = (x, rho, name) => { const ice = Math.round(100 * (1 - voidFraction(rho, RHO.ice))), kids = [];
    for (let i = 0; i < 100; i++) kids.push(svg('rect', { x: x + (i % 10) * 18, y: 40 + Math.floor(i / 10) * 18, width: 16, height: 16, class: i < ice ? 'flt-sq flt-sq--ice' : 'flt-sq' }));
    return svg('g', null, txt(x, 28, name, 'flt-svg-label'), ...kids); };
  const view = box(440, 240, 'flt-draw--core', 'Two snow cores as grids of 100 squares; shaded squares are ice, white squares are air. The new snow has only a few shaded squares; the machine snow has a little under half shaded.',
    [core(20, RHO.snow, 'new snow (70 kg/m³)'), core(240, RHO.machine, 'machine snow (420)'), txt(20, 232, '▦ shaded = ice  ·  □ white = air')]);
  return el('div', null, ctx.live(() => (answered(ctx.progress, 'ai-air') && answered(ctx.progress, 'ai-machine-air')
    ? el('div', null, el('h4', { class: 'flt-h4' }, 'The snow cores, as pictures'), view, description('Each core is drawn as 100 squares. In the new snow only about 8 are ice; the rest is air. In the machine snow, a little under half are ice.'))
    : el('p', { class: 'ls-small flt-wait' }, 'Answer both air-share questions above, and a picture of each snow core appears here.'))));
}

// ================================================================ Lesson 2: the blade bench
export function bladeBench(ctx) {
  const st = recall(ctx, 'blade', { dp: BLADE.dPump, dc: BLADE.dCyl, n: BLADE.n, m: BLADE.m });
  const out = el('div', { class: 'flt-view' }), msg = live(), view = el('div'), strip = el('div');
  let strokes = 0;
  const chain = () => { const Wt = st.m * G, P = holdPressure(Wt, st.dc, st.n); return { Wt, P, ...hydraulicChain({ input: P * circleArea(st.dp), dIn: st.dp, dOut: st.dc, n: st.n, stroke: BLADE.stroke }) }; };
  const maxP = holdPressure(2000 * G, 40, 1);
  function draw() {
    const c = chain(), rise = Math.min(BLADE.lift, strokes * c.travelEach), full = rise >= BLADE.lift - 1e-9, Wd = 640, H = 300;
    const gy = 270, cylX = [420, 520].slice(0, st.n), cylW = 14 + st.dc * 0.45, cylH = 120, bladeY = gy - cylH - 30 - rise * 0.12, pumpW = 8 + st.dp * 0.9;
    const fScale = 90 / (2000 * G), wLen = c.Wt * fScale, pushLen = Math.max(3, (c.Wt / c.advantage) * fScale), pLvl = Math.max(4, c.pressureMPa / maxP * 110);
    const kids = [svg('line', { x1: 0, y1: gy, x2: Wd, y2: gy, class: 'flt-groundline' }),
      // the joystick and the valve
      svg('line', { x1: 40, y1: gy - 40, x2: 58, y2: gy - 110, class: 'flt-lever' }), svg('circle', { cx: 58, cy: gy - 110, r: 7, class: 'flt-knob' }), txt(20, gy - 125, 'joystick'),
      svg('rect', { x: 80, y: gy - 70, width: 50, height: 34, class: 'flt-boxpart' }), txt(84, gy - 76, 'valve'),
      // the pump cylinder and its piston (diameter drawn to scale between settings)
      svg('rect', { x: 170, y: gy - 150, width: pumpW, height: 110, class: 'flt-cyl' }), svg('rect', { x: 170, y: gy - 150, width: pumpW, height: 12, class: 'flt-piston' }), txt(160, gy - 22, 'pump piston', 'flt-svg-small'),
      arrow(170 + pumpW / 2, gy - 150 - pushLen - 8, 170 + pumpW / 2, gy - 152, 'flt-arrow--push'), txt(170 + pumpW / 2 + 8, gy - 150 - pushLen + 4, 'push'),
      // the line, full of oil, to the cylinders
      svg('path', { d: `M130 ${gy - 53} H170 M${170 + pumpW} ${gy - 60} H${cylX[cylX.length - 1]}`, class: 'flt-pipe' }), txt(250, gy - 68, 'line (oil)'),
      // the blade, across both cylinders
      svg('rect', { x: cylX[0] - 40, y: bladeY - 22, width: (cylX[cylX.length - 1] - cylX[0]) + 80 + cylW, height: 22, class: 'flt-bladepart' }), txt(cylX[0] - 40, bladeY - 30, full ? 'blade: fully raised' : 'blade'),
      arrow(cylX[0] + 50, bladeY - 11, cylX[0] + 50, bladeY - 11 + wLen, 'flt-arrow--weight'), txt(cylX[0] + 58, bladeY + wLen - 10, 'weight')];
    for (const x of cylX) kids.push(svg('rect', { x, y: gy - cylH, width: cylW, height: cylH, class: 'flt-cyl' }), svg('line', { x1: x + cylW / 2, y1: gy - cylH, x2: x + cylW / 2, y2: bladeY, class: 'flt-rod' }),
      arrow(x + cylW / 2, gy - cylH - 4, x + cylW / 2, gy - cylH - 4 - wLen / st.n, 'flt-arrow--lift'));
    kids.push(txt(cylX[0], gy + 18, st.n === 2 ? 'two lift cylinders: each pushes up' : 'one lift cylinder: pushes up'));
    // Pascal: one pressure level, drawn as the same bar at the pump, the line and the cylinders.
    for (const [x, word] of [[200 + pumpW, 'pump'], [330, 'line'], [cylX[cylX.length - 1] + cylW + 14, 'cylinder']]) kids.push(svg('rect', { x, y: 30, width: 12, height: 110, class: 'flt-bar-track' }), svg('rect', { x, y: 140 - pLvl, width: 12, height: pLvl, class: 'flt-plevel' }), txt(x - 6, 154, word));
    kids.push(txt(200 + pumpW, 22, 'pressure: the same level everywhere in the oil', 'flt-svg-small'));
    put(view, box(Wd, H, 'flt-draw--blade', `A cut-away of the blade circuit: the joystick and valve, a ${st.dp} millimetre pump piston, the oil line and ${st.n} lift cylinder${st.n > 1 ? 's' : ''} of ${st.dc} millimetres under a ${st.m} kilogram blade. The pressure level is drawn the same at the pump, the line and the cylinders. The push arrow on the pump piston is much shorter than the weight arrow on the blade. ${full ? 'The blade is fully raised.' : ''}`, kids));
    // The travel strip: the pump piston's total travel against the blade's rise, on one scale, unnumbered.
    const needed = BLADE.lift / c.travelEach * BLADE.stroke, s = 520 / needed, pumpT = strokes * BLADE.stroke;
    put(strip, box(640, 90, 'flt-draw--strip', `Travel so far, on one scale: the pump piston’s total travel and the blade’s rise. The pump piston’s bar is always much longer than the blade’s.`,
      [txt(10, 16, 'pump piston, all strokes', 'flt-svg-small'), svg('rect', { x: 10, y: 22, width: 620, height: 16, class: 'flt-bar-track' }), svg('rect', { x: 10, y: 22, width: Math.max(1, Math.min(620, pumpT * s * 620 / 520)), height: 16, class: 'flt-bar' }),
        txt(10, 58, 'blade rise', 'flt-svg-small'), svg('rect', { x: 10, y: 64, width: 620, height: 16, class: 'flt-bar-track' }), svg('rect', { x: 10, y: 64, width: Math.max(1, Math.min(620, rise * s * 620 / 520)), height: 16, class: 'flt-bar flt-bar--blade' })]),
      description('The top strip grows with every stroke of the pump piston; the blade’s strip grows far less for the same strokes. The oil the pump pushes out fills the cylinders, so the bigger the cylinders’ area, the less the blade rises per stroke.'));
  }
  const reset = () => { strokes = 0; };
  const set = (k, v) => { st[k] = v; reset(); remember(ctx, 'blade', st); draw(); };
  const sP = slider({ label: 'Pump piston (model)', min: 16, max: 25, step: 1, value: st.dp, unit: 'mm', onInput: v => set('dp', v) });
  const sC = slider({ label: 'Lift cylinders (model)', min: 40, max: 100, step: 5, value: st.dc, unit: 'mm', onInput: v => set('dc', v) });
  const sM = slider({ label: 'Blade (model)', min: 1000, max: 2000, step: 100, value: st.m, unit: 'kg', onInput: v => set('m', v) });
  const nSeg = segs('Lift cylinders', [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }], st.n, v => set('n', v));
  const pump = button('Pump one stroke', () => { const c = chain(); if (strokes * c.travelEach >= BLADE.lift - 1e-9) { msg.textContent = 'The blade is fully raised.'; return; } strokes++; draw(); msg.textContent = strokes * c.travelEach >= BLADE.lift - 1e-9 ? 'The blade is fully raised.' : 'One stroke: the blade rose a little.'; }, 'flt-pump');
  const lower = button('Lower the blade', () => { reset(); draw(); msg.textContent = 'Blade lowered.'; }, 'ls-btn--quiet flt-preset');
  const go = (dp, dc, n, m) => { Object.assign(st, { dp, dc, n, m }); sP.set(dp); sC.set(dc); sM.set(m); reset(); remember(ctx, 'blade', st); draw(); msg.textContent = 'Preset loaded.'; };
  draw();
  put(out, tool('Blade bench', el('h4', { class: 'flt-h4' }, 'The blade bench'),
    el('div', { class: 'flt-controls' }, sP.node, sC.node, sM.node, el('div', null, el('p', { class: 'ls-small' }, 'Lift cylinders'), nSeg)),
    el('div', { class: 'ls-actions' }, pump, lower, preset('The model circuit (20 / 80 mm, two cylinders, 1,500 kg)', () => go(BLADE.dPump, BLADE.dCyl, 2, BLADE.m)), preset('The predict: two 40 mm cylinders', () => go(BLADE.dPump, 40, 2, BLADE.m))),
    el('p', { class: 'ls-small' }, 'Press “Pump one stroke” (or Space when it has focus) to run one stroke. Changing a setting lowers the blade.'),
    view, strip, msg, benchNotes('blade', CREW_NOTE)));
  return out;
}

// ================================================================ Lesson 3: the line bench
// The line's water, absolute: the pump house gauge for 20 bar at the top (still water), plus the air there, less ρgh going up.
const waterAbs = h => PUMP_BAR * BAR_KPA + AIR_BASE - pressureAtDepth(0, RHO.water, h - LINE.base);
// NASA's curve's data table: heights no question asks about (the tests check no value sits in an answer's window).
export const AIR_TABLE_H = [0, 500, 1000, 3500, 4000];
export function lineBench(ctx) {
  const st = recall(ctx, 'line', { h: LINE.base });
  const out = el('div', { class: 'flt-view' }), msg = live(), mtn = el('div'), meters = el('div'), graph = el('div');
  function draw() {
    const Wd = 640, H = 280, X = h => 60 + (h - LINE.base) / 500 * 520, Y = h => 250 - (h - LINE.base) / 500 * 190, mx = X(st.h), my = Y(st.h);
    put(mtn, box(Wd, H, 'flt-draw--mountain', `A side view of the mountain: the pond and pump house at the bottom, the snowmaking line up the slope, a hydrant partway up, the booster halfway and the top hydrant. A marker on the line is at ${st.h} metres.`,
      [svg('polygon', { points: `0,${H} 0,262 ${X(LINE.base)},${Y(LINE.base) + 8} ${X(LINE.top)},${Y(LINE.top) - 8} ${Wd},40 ${Wd},${H}`, class: 'flt-snow' }),
        svg('ellipse', { cx: 30, cy: 262, rx: 30, ry: 8, class: 'flt-water' }), txt(4, 254, 'pond'),
        svg('rect', { x: X(LINE.base) - 14, y: Y(LINE.base) - 18, width: 28, height: 18, class: 'flt-boxpart' }), txt(X(LINE.base) - 30, Y(LINE.base) + 24, 'pump house'),
        svg('line', { x1: X(LINE.base), y1: Y(LINE.base) - 6, x2: X(LINE.top), y2: Y(LINE.top) - 6, class: 'flt-pipe' }),
        ...[[LINE.hydrant, 'hydrant'], [LINE.booster, 'booster'], [LINE.top, 'top hydrant']].map(([h, w]) => svg('g', null, svg('rect', { x: X(h) - 4, y: Y(h) - 18, width: 8, height: 12, class: 'flt-hydrant' }), txt(X(h) - 20, Y(h) - 24, w))),
        svg('circle', { cx: mx, cy: my - 6, r: 8, class: 'flt-marker' }), txt(mx + 12, my - 14, 'marker', 'flt-svg-label')]));
    // Two bars on their own scales, unnumbered, and a gauge dial (their difference), unnumbered.
    const wv = waterAbs(st.h), av = nasaPressure(st.h), g = wv - av, gMax = waterAbs(LINE.base) - AIR_BASE, ang = -120 + 240 * Math.max(0, g / gMax);
    const rad = a => (a - 90) * Math.PI / 180, cx = 520, cy = 110, R = 60;
    put(meters, box(640, 200, 'flt-draw--meters', `At the marker: the water’s pressure in the line, the air’s pressure outside, each on its own scale, and a gauge dial showing their difference. Moving up the line, the water bar falls steeply while the air bar barely moves.`,
      [txt(20, 24, 'water in the line (own scale)'), svg('rect', { x: 20, y: 34, width: 360, height: 22, class: 'flt-bar-track' }), svg('rect', { x: 20, y: 34, width: Math.max(2, 360 * wv / waterAbs(LINE.base)), height: 22, class: 'flt-bar' }),
        txt(20, 94, 'air outside (own scale)'), svg('rect', { x: 20, y: 104, width: 360, height: 22, class: 'flt-bar-track' }), svg('rect', { x: 20, y: 104, width: Math.max(2, 360 * av / AIR_BASE), height: 22, class: 'flt-bar flt-bar--air' }),
        txt(20, 160, 'each bar is scaled to its own value at the pump house: no numbers'),
        svg('path', { d: `M${cx + R * Math.cos(rad(-120))} ${cy + R * Math.sin(rad(-120))} A${R} ${R} 0 1 1 ${cx + R * Math.cos(rad(120))} ${cy + R * Math.sin(rad(120))}`, class: 'flt-dial' }),
        svg('line', { x1: cx, y1: cy, x2: cx + (R - 8) * Math.cos(rad(ang)), y2: cy + (R - 8) * Math.sin(rad(ang)), class: 'flt-needle' }), svg('circle', { cx, cy, r: 5, class: 'flt-axis-dot' }),
        txt(cx - 40, cy + R + 22, 'gauge: water − air')]));
    // NASA's curve (F14), ticks only, with the marker's height marked.
    const pts = []; for (let h = 0; h <= 4000; h += 100) pts.push([h, nasaPressure(h)]);
    const pl = plot({ x: [0, 4000], y: [60, 105], xStep: 500, yStep: 5, xDigits: 0, xLabel: 'height (m)', yLabel: 'air pressure (kPa)', series: [{ points: pts, cls: 'flt-curve' }], bands: [{ axis: 'x', from: LINE.base, to: LINE.top, cls: 'flt-band' }], marks: [{ x: st.h, y: av, cls: 'flt-mark' }],
      label: 'NASA’s average-day air pressure against height, from sea level to 4,000 metres, falling steadily. The shaded strip is the snowmaking line, 1,800 to 2,300 metres; a dot marks the marker’s height.' });
    for (let h = 0; h <= 4000; h += 100) pl.node.append(svg('line', { x1: pl.X(h), y1: pl.Y(60), x2: pl.X(h), y2: pl.Y(60) - (h % 500 ? 4 : 8), class: 'ms-axis' }));
    put(graph, el('div', { class: 'flt-plot' }, pl.node), description('The curve falls steadily with height: less air above, less pressure. Over the shaded 500 m of the line it drops only a little.'),
      table(['Height', 'Air pressure (NASA, F14)'], AIR_TABLE_H.map(h => [`${h.toLocaleString('en-US')} m`, `${nasaPressure(h).toFixed(1)} kPa`]), 'Points on NASA’s curve away from the line (the line’s heights are yours to work out).'));
  }
  const sH = slider({ label: 'Marker height on the line', min: LINE.base, max: LINE.top, step: 50, value: st.h, unit: 'm', onInput: v => { st.h = v; remember(ctx, 'line', st); draw(); msg.textContent = `Marker at ${v} metres.`; } });
  const go = h => { st.h = h; sH.set(h); remember(ctx, 'line', st); draw(); msg.textContent = `Marker at ${h} metres.`; };
  draw();
  put(out, tool('Line bench', el('h4', { class: 'flt-h4' }, 'The line bench'), el('div', { class: 'flt-controls' }, sH.node),
    el('div', { class: 'ls-actions' }, preset('Pump house', () => go(LINE.base)), preset('Halfway', () => go(LINE.booster)), preset('Top hydrant', () => go(LINE.top))),
    el('p', { class: 'ls-small' }, 'Arrow keys move the marker 50 m at a time.'), mtn, meters, graph, msg, benchNotes('line', CREW_NOTE)));
  return out;
}
// The pond: the ice block at its waterline, the intake float held under, and the "buried skier" thought experiment in powder.
export function pondView() {
  const Wd = 640, H = 260, wl = 90, iceH = 80, under = submergedFraction(RHO.ice, RHO.water) * iceH, fScale = 110 / W, wLen = W * fScale, bLen = buoy(SKIER_V, RHO.snow) * fScale;
  return el('div', null, box(Wd, H, 'flt-draw--pond', 'The pond and a powder slope, side on. Left: a block of ice floats with almost all of it below the waterline, and the plastic intake float is held under on a line. Right: a thought experiment, a skier-sized outline buried in powder, with a long weight arrow down and a very short buoyancy arrow up.',
    [svg('rect', { x: 0, y: wl, width: 330, height: H - wl, class: 'flt-water' }), svg('line', { x1: 0, y1: wl, x2: 330, y2: wl, class: 'flt-waterline' }), txt(8, wl - 8, 'waterline'),
      svg('rect', { x: 60, y: wl - (iceH - under), width: 70, height: iceH, class: 'flt-ice' }), txt(60, wl - (iceH - under) - 8, 'ice block'),
      svg('circle', { cx: 230, cy: wl + 60, r: 22, class: 'flt-float' }), svg('line', { x1: 230, y1: wl + 82, x2: 230, y2: H - 10, class: 'flt-tether' }), txt(256, wl + 64, 'intake float, held under'),
      arrow(230, wl + 36, 230, wl + 6, 'flt-arrow--lift'),
      svg('rect', { x: 360, y: 40, width: 280, height: H - 40, class: 'flt-snow' }), txt(366, 32, 'powder, as if it were a fluid (a thought experiment)', 'flt-svg-small'),
      svg('rect', { x: 470, y: 100, width: 36, height: 110, rx: 14, class: 'flt-outline' }), txt(512, 160, 'buried skier'),
      arrow(488, 150, 488, 150 + wLen * 0.8, 'flt-arrow--weight'), txt(398, 150 + wLen * 0.8, 'weight ↓'), arrow(470, 150, 470, 150 - Math.max(4, bLen * 0.8), 'flt-arrow--lift'), txt(380, 140, 'buoyancy ↑ (tiny)')]),
  description('The ice floats with most of its height under water and a thin slice above. The float is pushed up and held down by its line. In the powder thought experiment the buoyancy arrow is a small fraction of the weight arrow: buoyancy can’t be what holds a skier up.'));
}

// ================================================================ Lesson 4: the nozzle, damper and snow bench
const K_SCREEN = 2;   // px per (m/s): the particles keep the continuity ratio, slowed for the screen
export function flowBench(ctx) {
  const st = recall(ctx, 'flow', { lpm: GUN.lpm, open: GUN.n, d: GUN.dNoz });
  const out = el('div', { class: 'flt-view' }), msg = live(), view = el('div');
  let phase = 0;
  const speeds = () => { const vh = (st.lpm / 60000) / (circleArea(GUN.dHose) * 1e-6), vn = nozzleSpeed(st.lpm, st.open, st.d); return { vh, vn }; };
  const anim = animator(dt => { phase += dt; draw(); });
  function draw() {
    const { vh, vn } = speeds(), Wd = 640, H = 230, hy = 120, hoseH = 50, headX = 380, still = reducedMotion() || !anim.playing(), kids = [];
    kids.push(svg('rect', { x: 20, y: hy - hoseH / 2, width: headX - 20, height: hoseH, class: 'flt-hose' }), txt(24, hy - hoseH / 2 - 8, 'feed hose (wide, slow)'),
      svg('rect', { x: headX, y: hy - 45, width: 60, height: 90, class: 'flt-gunhead' }), txt(headX, hy - 52, 'gun head'));
    const ys = [hy - 30, hy, hy + 30];
    ys.forEach((y, i) => { const open = i < st.open; kids.push(svg('rect', { x: headX + 60, y: y - 3, width: 50, height: 6, class: open ? 'flt-nozzle' : 'flt-nozzle flt-nozzle--shut' }), open ? null : txt(headX + 116, y + 4, 'iced shut ✕')); }); kids.push(txt(headX + 64, ys[0] - 12, st.open === 1 ? 'nozzles (1 open)' : `nozzles (${st.open} open)`));
    // particles: in the hose at vh, out of the open nozzles at vn, both × K_SCREEN
    for (let i = 0; i < 12; i++) { const x = 20 + ((i * 30 + phase * vh * K_SCREEN) % (headX - 20)); kids.push(svg('circle', { cx: x, cy: hy + ((i % 3) - 1) * 12, r: 3, class: 'flt-drop' })); }
    ys.slice(0, st.open).forEach((y, j) => { for (let i = 0; i < 4; i++) { const x = headX + 110 + ((i * 40 + j * 13 + phase * vn * K_SCREEN) % 150); kids.push(svg('circle', { cx: x, cy: y, r: 2.5, class: 'flt-drop' })); } });
    if (still) kids.push(arrow(60, hy + hoseH / 2 + 18, 90, hy + hoseH / 2 + 18, 'flt-arrow--slow'), txt(96, hy + hoseH / 2 + 22, 'slow'), arrow(headX + 110, H - 14, headX + 230, H - 14, 'flt-arrow--fast'), txt(headX + 150, H - 22, 'fast'));
    // Bernoulli: two pressure tubes, higher over the slow hose, lower where the water is fast (qualitative)
    const drop = Math.min(60, 12 + 8 * Math.log10(Math.max(1, vn / vh)));
    kids.push(svg('rect', { x: 200, y: 10, width: 14, height: hy - hoseH / 2 - 10, class: 'flt-tube' }), svg('rect', { x: 200, y: 14, width: 14, height: hy - hoseH / 2 - 14, class: 'flt-tube-water' }), txt(218, 26, 'higher pressure'),
      svg('rect', { x: headX + 70, y: 10, width: 14, height: 62, class: 'flt-tube' }), svg('rect', { x: headX + 70, y: 10 + drop, width: 14, height: 62 - drop, class: 'flt-tube-water' }), txt(headX + 90, 26, 'lower pressure'));
    put(view, box(Wd, H, 'flt-draw--nozzle', `A snow gun cut away: a wide feed hose into the gun head and ${st.open} open nozzle${st.open > 1 ? 's' : ''}. ${still ? 'Arrows mark slow water in the hose and fast water out of the nozzles.' : 'Drops crawl along the hose and streak out of the nozzles.'} A pressure tube over the hose stands higher than the tube at the nozzles.`, kids));
  }
  const sQ = slider({ label: 'Flow (model)', min: 60, max: 200, step: 20, value: st.lpm, unit: 'L/min', onInput: v => { st.lpm = v; remember(ctx, 'flow', st); draw(); } });
  const sD = slider({ label: 'Nozzle size (model)', min: 2.0, max: 3.0, step: 0.1, value: st.d, unit: 'mm', format: v => v.toFixed(1), onInput: v => { st.d = v; remember(ctx, 'flow', st); draw(); } });
  const nSeg = segs('Nozzles open', [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }, { label: 'Three', value: 3 }], st.open, v => { st.open = v; remember(ctx, 'flow', st); draw(); msg.textContent = `${v} nozzle${v > 1 ? 's' : ''} open: the water in ${v > 1 ? 'them' : 'it'} goes ${v < 3 ? 'faster' : 'as in the model gun'}.`; });
  const go = (lpm, open, d) => { Object.assign(st, { lpm, open, d }); sQ.set(lpm); sD.set(d); remember(ctx, 'flow', st); draw(); msg.textContent = 'Preset loaded.'; };
  anim.watch(view);
  draw();
  put(out, tool('Nozzle bench', el('h4', { class: 'flt-h4' }, 'The nozzle bench'), el('div', { class: 'flt-controls' }, sQ.node, sD.node, el('div', null, el('p', { class: 'ls-small' }, 'Nozzles open'), nSeg)),
    el('div', { class: 'ls-actions' }, anim.button, preset('The model gun (100 L/min, three 2.5 mm nozzles)', () => go(GUN.lpm, 3, GUN.dNoz)), preset('One nozzle iced up', () => go(GUN.lpm, 2, GUN.dNoz))),
    view, description('A wide feed hose on the left carries water slowly into the gun head; it leaves through small nozzles on the right much faster. Each open nozzle has a stream of drops; an iced nozzle is marked ✕ and carries none, so the others go faster. Two thin tubes show the pressure: the one over the slow hose stands higher, the one where the water is fast stands lower.'), msg, benchNotes('flow')));
  return out;
}
export function damperBench(ctx) {
  const st = recall(ctx, 'damper', { v: DAMP.slow, ports: DAMP.n, thick: false });
  const out = el('div', { class: 'flt-view' }), msg = live(), view = el('div');
  let phase = 0;
  const anim = animator(dt => { phase += dt; draw(); });
  const oil = () => st.v * circleArea(DAMP.d) / (st.ports * circleArea(DAMP.dPort));
  const force = () => oil() ** 2 * (st.thick ? 1.6 : 1);          // illustrative only: grows with the oil's speed
  const fMax = (2.0 * circleArea(DAMP.d) / circleArea(DAMP.dPort)) ** 2 * 1.6;
  function draw() {
    const Wd = 640, H = 220, still = reducedMotion() || !anim.playing(), px = 200 + 30 * Math.sin(phase * 2), kids = [];
    kids.push(svg('rect', { x: 60, y: 40, width: 300, height: 120, class: 'flt-cyl' }), txt(60, 32, 'damper body, full of oil' + (st.thick ? ' (thick)' : ' (thin)')),
      svg('rect', { x: px, y: 40, width: 18, height: 120, class: 'flt-piston' }), svg('line', { x1: px + 18, y1: 100, x2: 460, y2: 100, class: 'flt-rod' }), txt(400, 90, 'shaft'));
    for (let i = 0; i < 3; i++) { const y = 62 + i * 38, open = i < st.ports; kids.push(svg('rect', { x: px + 4, y: y - 3, width: 10, height: 6, class: open ? 'flt-port' : 'flt-port flt-port--shut' })); }
    if (still) kids.push(arrow(px - 60, 196, px - 10, 196, 'flt-arrow--slow'), txt(px - 120, 200, 'shaft'), arrow(px + 30, 196, px + 30 + Math.min(130, 20 + oil()), 196, 'flt-arrow--fast'), txt(px + 40, 188, 'oil in the ports: faster'));
    else for (let i = 0; i < st.ports; i++) for (let k = 0; k < 3; k++) kids.push(svg('circle', { cx: px - 10 - ((k * 25 + phase * oil() * K_SCREEN * 3) % 120), cy: 62 + i * 38, r: 3, class: 'flt-oil' }));
    kids.push(txt(480, 30, 'push back (illustrative)'), svg('rect', { x: 480, y: 40, width: 30, height: 150, class: 'flt-bar-track' }), svg('rect', { x: 480, y: 190 - Math.max(3, 150 * force() / fMax), width: 30, height: Math.max(3, 150 * force() / fMax), class: 'flt-bar flt-bar--force' }));
    put(view, box(Wd, H, 'flt-draw--damper', `A model damper cut away: a piston with ${st.ports} open port${st.ports > 1 ? 's' : ''} moves through ${st.thick ? 'thick' : 'thin'} oil. The oil goes faster through the ports than the shaft moves; the push-back bar is illustrative and grows when the oil must go faster.`, kids));
  }
  const sV = slider({ label: 'Shaft speed (model)', min: 0.1, max: 2.0, step: 0.05, value: st.v, unit: 'm/s', format: v => v.toFixed(2), onInput: v => { st.v = v; remember(ctx, 'damper', st); draw(); } });
  const pSeg = segs('Ports open', [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }, { label: 'Three', value: 3 }], st.ports, v => { st.ports = v; remember(ctx, 'damper', st); draw(); msg.textContent = `${v} port${v > 1 ? 's' : ''} open.`; });
  const thick = toggle('Thick (cold) oil', st.thick, on => { st.thick = on; remember(ctx, 'damper', st); draw(); msg.textContent = on ? 'Thick oil: more push back at the same speed.' : 'Thin oil.'; });
  const go = v => { st.v = v; sV.set(v); remember(ctx, 'damper', st); draw(); msg.textContent = v > 1 ? 'A sharp jolt: the push-back bar jumps.' : 'A slow push.'; };
  anim.watch(view);
  draw();
  put(out, tool('Damper bench', el('h4', { class: 'flt-h4' }, 'The damper bench'), el('div', { class: 'flt-controls' }, sV.node, el('div', null, el('p', { class: 'ls-small' }, 'Ports open'), pSeg), thick),
    el('div', { class: 'ls-actions' }, anim.button, preset('Slow push', () => go(DAMP.slow)), preset('Sharp jolt', () => go(DAMP.fast))), view, description('A damper cut away: a piston with small ports moves through a cylinder full of oil, and its shaft sticks out to the right. The oil has to squeeze through the ports, so it moves much faster than the shaft. The push-back bar on the right grows when the shaft moves faster, when fewer ports are open, or when the oil is thick.'), msg, benchNotes('flow')));
  return out;
}
// The snow view: pore air escaping from under a ski, by snow type only (no speed control: disclaimer 3).
export function snowView(ctx) {
  const st = recall(ctx, 'snow', { kind: 'packed' });
  const out = el('div', { class: 'flt-view' }), msg = live(), view = el('div');
  let phase = 0;
  const anim = animator(dt => { phase += dt; draw(); });
  function draw() {
    const Wd = 640, H = 220, powder = st.kind === 'powder', still = reducedMotion() || !anim.playing(), kids = [];
    kids.push(svg('rect', { x: 0, y: 90, width: Wd, height: H - 90, class: 'flt-snow' }), svg('rect', { x: 180, y: 78, width: 280, height: 12, rx: 6, class: 'flt-skipart' }), txt(186, 70, 'ski (moving, side on)'),
      txt(8, 110, powder ? 'fresh powder: open pores' : 'wind-packed snow: fine, tight pores'));
    const n = 22, escape = powder ? 1 : 0.25;
    for (let i = 0; i < n; i++) {
      const x = 190 + (i * 12.3) % 260, t = (phase * escape + i * 0.13) % 1, rise = still ? 0 : t * (powder ? 100 : 25), y = 150 - rise;
      kids.push(svg('circle', { cx: x + (powder ? (i % 2 ? 1 : -1) * rise * 0.8 : 0), cy: Math.max(94, y), r: 3, class: 'flt-pore' }));
    }
    if (still || !powder) kids.push(arrow(320, 140, 320, 96, 'flt-arrow--lift'), txt(326, 130, powder ? 'small push up' : 'trapped air pushes up'));
    if (still) kids.push(...(powder ? [arrow(200, 130, 150, 100, 'flt-arrow--slow'), arrow(440, 130, 490, 100, 'flt-arrow--slow'), txt(500, 104, 'air escapes easily')] : [txt(470, 140, 'air escapes slowly')]));
    kids.push(txt(8, H - 8, 'after Wu et al.’s model; not to scale', 'flt-svg-small'));
    put(view, box(Wd, H, 'flt-draw--snow', `A ski over a snow cross-section, with pore air drawn as dots. In ${powder ? 'fresh powder the air escapes easily around the ski, so it pushes up only a little' : 'wind-packed snow the air can’t escape fast, so it stays under the ski and pushes up'}. After Wu et al.’s model; not to scale.`, kids));
  }
  const kSeg = segs('Snow', [{ label: 'Wind-packed', value: 'packed' }, { label: 'Fresh powder', value: 'powder' }], st.kind, v => { st.kind = v; remember(ctx, 'snow', st); draw(); msg.textContent = v === 'powder' ? 'Fresh powder: the air escapes easily.' : 'Wind-packed: the air escapes slowly.'; });
  anim.watch(view);
  draw();
  put(out, tool('Snow view', el('h4', { class: 'flt-h4' }, 'The snow view'), el('div', { class: 'flt-controls' }, el('div', null, el('p', { class: 'ls-small' }, 'Snow'), kSeg)),
    el('div', { class: 'ls-actions' }, anim.button), view, description('A ski seen side on moves along the top of the snow. Under it, the snow’s pores hold air. In wind-packed snow the pores are small and tight, so the squeezed air escapes slowly and an arrow shows it pushing up under the ski. In fresh powder the pores are open, the air escapes easily, and the push is smaller.'), msg, notes(SPEED_NOTE, MODEL_NOTE, SOURCE_NOTE)));
  return out;
}
