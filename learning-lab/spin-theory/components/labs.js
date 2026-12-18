// Spin Theory: the drawings and the benches (spec B3, B5). Every value comes
// from the model (logic/model.js) through the kit's rotation rules; positions
// are for drawing only, and no graded answer reads a drawn position. No bench
// prints a number a question asks for: bars and arrows carry no values, and
// the predict reveals name a result only once its items are answered. The art
// is the lab's own line drawing (no photos, no brands): the test skier as a
// stick figure from above and from the side (upright in every frame of a
// spin: a 360 turns about the vertical axis), a pole in the snow, Sol's pry
// bar, the Park Chair's drive chain, a bullwheel free-body drawing, a skier on
// skis with two contacts, and the flip card (the only figure drawn upside
// down). Every spin drawing names its axis in words and draws it dashed (or as
// a dot, seen end-on). Cues are words and symbols, never colour alone.
// Controls work by keyboard (buttons, native sliders, radio groups) and are
// built once; only the drawing redraws, so focus stays put. The bullwheel's
// motion plays only when asked, and never under reduced motion, where a rate
// arrow stands in. Settings are kept in the lab's progress (getData / setData)
// so the report can show which tools were used. Each bench states its model.

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say } from '../logic/questions.js';
import { G, M, H, BASE, B, RBW, V, RATIO, EFF, LOAD, T_TIGHT, T_SLACK, POLE_R, POLE_F, BAR_E, BAR_L, BODY_WIDE, BODY_IN, SKIS, F_LAYOUT, TUCK, FLIP_RATE, SPIN0, RATIOS, DRIVES,
  MODEL_LINE, MODEL_NOTE, LEFT_OUT, COACH_NOTE, LIFT_NOTE, SKI_NOTE, STUDY_NOTE, STANCE_NOTE, FLIP_FACT, EQUIP_FACT, PUZZLE_FACT, CREW,
  torque, leverMA, radPerSToRpm, angularMomentum, rotationalKE, driveRow, driveName, sideView, planView, strobe, SPIN_PRESETS, degToRad } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'spt-notes' }, ts.map(t => el('p', { class: 'ls-small spt-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small spt-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
const benchNotes = (...extra) => el('div', null, modelLine(), notes(MODEL_NOTE, ...extra), el('details', { class: 'ms-explain spt-desc' }, el('summary', null, 'What the model leaves out'), el('p', { class: 'ls-small' }, LEFT_OUT)));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table spt-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
export const description = t => el('details', { class: 'ms-explain spt-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(t)));
const tool = (name, ...kids) => el('div', { class: 'spt-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'spt-live ls-sr', 'aria-live': 'polite' });
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet spt-preset');
export const toggle = (label, on, onChange) => { const b = button(label, () => { on = !on; b.setAttribute('aria-pressed', String(on)); onChange(on); }, 'ls-btn--quiet spt-toggle', { 'aria-pressed': String(!!on) }); return b; };
const txt = (x, y, t, cls = 'spt-svg-small') => svg('text', { x, y, class: cls }, t);
// Each drawing sits in a wrapper that scrolls sideways on a phone, so a wide drawing keeps readable labels (review F9).
const WIDE = /\bspt-draw--(wheel|bar|bars|balance|chain|side|fbd|flip)\b/;   // the drawings given a minimum width on a phone (CSS)
const box = (W, H, cls, label, kids) => el('div', { class: 'spt-draw-wrap' + (WIDE.test(cls) ? ' spt-draw-wrap--wide' : '') }, svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'spt-draw ' + cls, role: 'img', 'aria-label': say(label) }, svg('rect', { x: 0, y: 0, width: W, height: H, class: 'spt-bg' }), ...kids));
// An SVG arrow from (x1, y1) to (x2, y2) in screen units, with a drawn head.
export function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'spt-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
// Unnumbered bars (B3): each scaled to its own maximum; the words say what's bigger, never by how much.
function bars(items, label, W = 560) {
  const rowH = 34, H = 14 + items.length * rowH, x0 = 150, wMax = W - x0 - (items.some(it => it.mark) ? 120 : 24);   // room for a mark after a full bar
  const kids = items.map((it, i) => { const w = Math.max(2, Math.min(1, it.frac) * wMax), y = 10 + i * rowH;
    return svg('g', null, txt(x0 - 8, y + 19, it.name, 'spt-svg-small spt-end'), svg('rect', { x: x0, y: y + 5, width: wMax, height: 20, class: 'spt-bar-track' }), svg('rect', { x: x0, y: y + 5, width: w, height: 20, class: 'spt-bar' + (it.cls ? ' ' + it.cls : '') }), it.mark ? txt(x0 + w + 6, y + 19, it.mark) : null); });
  return box(W, H, 'spt-draw--bars', label, kids);
}
// The bullwheel's motion: plays only when asked (never under reduced motion).
function animator(out, step) {
  let raf = 0, last = 0, playing = false;
  const tick = t => { if (!out.isConnected && last) { raf = 0; playing = false; return; } const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; step(dt); raf = playing ? requestAnimationFrame(tick) : 0; };
  const rm = reducedMotion();
  const b = button(rm ? 'Motion is off (reduced motion)' : 'Play the motion', () => { if (rm) return; playing = !playing; b.textContent = playing ? 'Pause the motion' : 'Play the motion'; b.setAttribute('aria-pressed', String(playing)); last = 0; if (playing && !raf) raf = requestAnimationFrame(tick); }, 'ls-btn--quiet spt-toggle', { 'aria-pressed': 'false', ...(rm ? { disabled: 'disabled' } : {}) });
  return { button: b, playing: () => playing };
}

// ---------------------------------------------------------------- the test skier (stick figure)
// From the side, upright, facing φ (B3: a 360 turns about the vertical axis). s: pixels per metre; (x, y): the feet.
export function sideSkier(x, y, phi, s = 60, cls = '') {
  const f = sideView(phi), X = p => x + p.x * s, Y = p => y - p.y * s;
  return svg('g', { class: 'spt-skier ' + cls },
    svg('line', { x1: X(f.skiA), y1: Y(f.skiA), x2: X(f.skiB), y2: Y(f.skiB), class: 'spt-ski' }),
    svg('line', { x1: X(f.feet) - 0.08 * s, y1: Y(f.feet), x2: X(f.hips), y2: Y(f.hips), class: 'spt-limb' }), svg('line', { x1: X(f.feet) + 0.08 * s, y1: Y(f.feet), x2: X(f.hips), y2: Y(f.hips), class: 'spt-limb' }),
    svg('line', { x1: X(f.hips), y1: Y(f.hips), x2: X(f.shoulders), y2: Y(f.shoulders), class: 'spt-limb' }),
    svg('line', { x1: X(f.shoulders) - 0.32 * s * Math.abs(Math.sin(degToRad(phi))), y1: Y(f.shoulders) + 0.1 * s, x2: X(f.shoulders) + 0.32 * s * Math.abs(Math.sin(degToRad(phi))), y2: Y(f.shoulders) + 0.1 * s, class: 'spt-limb spt-arms' }),
    svg('circle', { cx: X(f.head), cy: Y(f.head), r: 0.12 * s, class: 'spt-head' }),
    f.facingCamera ? svg('circle', { cx: X(f.nose), cy: Y(f.nose), r: 0.035 * s, class: 'spt-nose' }) : null);
}
// From above: the axis as a dot, the shoulders (and arms) and the skis turning about it, a nose mark for the facing.
export function planSkier(cx, cy, phi, s = 70, o = {}) {
  const p = planView(phi, o.armsIn, o.skis !== false), X = q => cx + q.x * s, Y = q => cy - q.y * s;
  return svg('g', { class: 'spt-plan ' + (o.cls || '') },
    ...p.skis.map(([a, b]) => svg('line', { x1: X(a), y1: Y(a), x2: X(b), y2: Y(b), class: 'spt-ski' })),
    svg('line', { x1: X(p.armA), y1: Y(p.armA), x2: X(p.armB), y2: Y(p.armB), class: 'spt-limb spt-arms' }),
    svg('circle', { cx, cy, r: 0.15 * s, class: 'spt-head' }), svg('line', { x1: cx, y1: cy, x2: X(p.nose), y2: Y(p.nose), class: 'spt-nose-line' }));
}
const axisDot = (cx, cy, label) => svg('g', { class: 'spt-axis' }, svg('circle', { cx, cy, r: 4, class: 'spt-axis-dot' }), label ? txt(cx + 10, cy + 4, label) : null);

// ---------------------------------------------------------------- the bullwheel (shared by Lessons 1, 3 and 4)
function bullwheel(cx, cy, R, angle, o = {}) {
  const sp = a => [cx + R * Math.cos(a), cy + R * Math.sin(a)], [sx, sy] = sp(angle);
  return svg('g', { class: 'spt-wheel' },
    svg('line', { x1: cx, y1: cy - R, x2: o.ropeTo || cx + 3 * R, y2: cy - R, class: 'spt-rope' }), svg('line', { x1: cx, y1: cy + R, x2: o.ropeTo || cx + 3 * R, y2: cy + R, class: 'spt-rope' }),
    svg('circle', { cx, cy, r: R, class: 'spt-wheel-rim' }), svg('circle', { cx, cy, r: 4, class: 'spt-axis-dot' }),
    svg('line', { x1: cx, y1: cy, x2: sx, y2: sy, class: 'spt-spoke' }), svg('circle', { cx: sx, cy: sy, r: 5, class: 'spt-spoke-end' }),
    o.label ? txt(cx - R, cy + R + 22, o.label) : null);
}

// ================================================================ Lesson 1: the spin counter
export function spinCounter(ctx, extra) {
  const st = recall(ctx, 'spin', { deg: 1080, t: 2.0, v: V, ramp: 10 });
  const out = el('div', { class: 'spt-view' }), msg = live(), plan = el('div'), side = el('div'), wheel = el('div');
  let ang = 0, w = 0, startT = null;
  function drawSpin() {
    const frames = strobe(st.deg, st.t), n = frames.length - 1, W = 340, Hh = 300, cx = W / 2, cy = Hh / 2 + 6;
    put(plan, box(W, Hh, 'spt-draw--plan', `From above: the test skier spinning ${an0(st.deg)} ${st.deg} in ${st.t.toFixed(1)} s, drawn every 0.1 s (${n + 1} frames) about a fixed dot, the vertical axis. The frames are equally spaced in angle: a steady average rate.`,
      [...frames.map((f, k) => planSkier(cx, cy, f, 112, { cls: k === n ? 'spt-plan--last' : 'spt-plan--ghost' })), axisDot(cx, cy), txt(10, 20, 'From above: the vertical axis is the dot', 'spt-svg-label'), txt(10, Hh - 10, 'nose line: the way the skier faces')]),
      description(`Seen from above, the skier turns round a fixed dot: the vertical axis, running from head to feet. Each faint frame is 0.1 s after the one before; the last frame is bold. The frames are equally spaced, because this is the average rate over the whole airtime (a model; real skiers turn faster mid-air).`));
    const pick = Math.min(9, n + 1), W2 = 660, H2 = 190, sideFrames = Array.from({ length: pick }, (_, i) => frames[Math.round(i * n / Math.max(1, pick - 1))]);
    put(side, box(W2, H2, 'spt-draw--side', `From the side: ${pick} frames of the same spin. The skier stays upright in every frame; the skis look shorter as they turn toward the camera, and a dot marks the face when it points this way.`,
      [txt(10, 20, 'From the side: upright, turning about the vertical axis (dashed)', 'spt-svg-label'),
        ...sideFrames.map((f, i) => { const x = 50 + i * (W2 - 100) / Math.max(1, pick - 1); return svg('g', null, svg('line', { x1: x, y1: 36, x2: x, y2: H2 - 16, class: 'spt-axis-line' }), sideSkier(x, H2 - 24, f, 70)); })]));
  }
  function drawWheel() {
    const R = 70, cx = 110, cy = 110, W = 520, Hh = 230, wMax = st.v / RBW;
    const kids = [bullwheel(cx, cy, R, ang, { ropeTo: W - 20, label: `${CREW.Chair}’s bullwheel` }), svg('circle', { cx: 170 + ((ang * RBW / (2 * Math.PI * RBW)) % 1) * (W - 200), cy: cy - R, r: 7, class: 'spt-marker' }), txt(170, cy - R - 12, 'rope marker: one circumference per turn')];
    if (reducedMotion() || !anim.playing()) kids.push(arrow(cx + R + 14, cy + 30, cx + R + 14, cy - 30, 'spt-arrow--rate'), txt(cx + R + 22, cy + 4, 'turning this way'));
    put(wheel, box(W, Hh, 'spt-draw--wheel', `The Park Chair’s bullwheel, 5.0 m across, with a marked spoke; the rope leaves its top and bottom. The rope runs at ${st.v.toFixed(1)} m/s (a model setting). ${startT !== null && w < wMax - 1e-9 ? 'It is starting up.' : ''}`, kids));
  }
  const anim = animator(out, dt => {
    const wMax = st.v / RBW;
    if (startT !== null) { startT += dt; w = Math.min(wMax, wMax / st.ramp * startT); if (w >= wMax) startT = null; } else w = wMax;
    ang += w * dt; drawWheel();
  });
  const sDeg = slider({ label: 'Rotation', min: 180, max: 1800, step: 180, value: st.deg, unit: '°', onInput: v => { st.deg = v; remember(ctx, 'spin', st); drawSpin(); msg.textContent = `${st.deg}° in ${st.t.toFixed(1)} s.`; } });
  const sT = slider({ label: 'Airtime', min: 1.0, max: 2.8, step: 0.1, value: st.t, unit: 's', format: v => v.toFixed(1), onInput: v => { st.t = v; remember(ctx, 'spin', st); drawSpin(); msg.textContent = `${st.deg}° in ${st.t.toFixed(1)} s.`; } });
  const sV = slider({ label: 'Rope speed (model)', min: 4.0, max: 6.0, step: 0.1, value: st.v, unit: 'm/s', format: v => v.toFixed(1), onInput: v => { st.v = v; remember(ctx, 'spin', st); drawWheel(); } });
  const sR = slider({ label: 'Start-up time (model)', min: 6, max: 16, step: 1, value: st.ramp, unit: 's', onInput: v => { st.ramp = v; remember(ctx, 'spin', st); } });
  const presets = el('div', { class: 'ls-actions' }, SPIN_PRESETS.map(p => preset(p.label, () => { st.deg = p.deg; st.t = p.t; sDeg.set(p.deg); sT.set(p.t); remember(ctx, 'spin', st); drawSpin(); msg.textContent = `${p.label}.`; })),
    preset('The Park Chair at 5.0 m/s', () => { st.v = V; sV.set(V); remember(ctx, 'spin', st); drawWheel(); }));
  const startBtn = button('Start up', () => { startT = 0; w = 0; ang = 0; if (!anim.playing() && !reducedMotion()) anim.button.click(); msg.textContent = reducedMotion() ? 'Reduced motion: the bullwheel is shown at its full rate.' : 'Starting up from rest.'; }, 'ls-btn--quiet');
  drawSpin(); drawWheel();
  put(out, tool('Spin counter', el('h4', { class: 'spt-h4' }, 'The spin'), el('div', { class: 'spt-controls' }, sDeg.node, sT.node), presets, el('div', { class: 'spt-two' }, plan, side), notes(COACH_NOTE)),
    tool('Bullwheel', el('h4', { class: 'spt-h4' }, `${CREW.Chair}’s bullwheel`), el('div', { class: 'spt-controls' }, sV.node, sR.node), el('div', { class: 'ls-actions' }, startBtn, anim.button), wheel, notes(LIFT_NOTE)),
    extra || null, benchNotes(), msg);
  return out;
}
const an0 = d => (/^(8|1[18](?!\d)|18\d\d)/.test(String(d)) ? 'an' : 'a');

// ================================================================ Lesson 2: the pole bench and the pry bar
// A pole planted in the snow, leaning lean° from vertical, a straight-down push at the hand (r m up the pole).
export function poleDrawing(lean, o = {}) {
  const W = 420, Hh = 330, px = 120, py = 280, s = 160, r = o.r ?? POLE_R, F = o.F ?? POLE_F, u = [Math.sin(degToRad(lean)), Math.cos(degToRad(lean))];
  const hx = px + u[0] * r * s, hy = py - u[1] * r * s, k = 0.42, across = F * Math.sin(degToRad(lean)), along = F * Math.cos(degToRad(lean));
  const kids = [svg('line', { x1: 10, y1: py, x2: W - 10, y2: py, class: 'spt-snowline' }), txt(14, py + 18, 'snow'),
    svg('line', { x1: px, y1: py, x2: px + u[0] * 1.45 * s, y2: py - u[1] * 1.45 * s, class: 'spt-pole' }), svg('circle', { cx: px, cy: py, r: 5, class: 'spt-axis-dot' }), txt(px - 34, py + 18, 'tip (pivot)'),
    svg('line', { x1: px, y1: py, x2: px, y2: py - 1.45 * s, class: 'spt-axis-line' }), svg('circle', { cx: hx, cy: hy, r: 7, class: 'spt-hand' }), txt(hx - 12, hy - 6, 'hand', 'spt-svg-small spt-end'),
    arrow(hx, hy - F * k - 6, hx, hy - 6, 'spt-arrow--push'), txt(hx - 6, hy - F * k - 12, o.pushLabel || 'push', 'spt-svg-small spt-end')];
  if (o.split !== false && lean > 0.5) kids.push(arrow(hx, hy, hx + u[1] * across * k, hy + u[0] * across * k, 'spt-arrow--across'), arrow(hx - u[1] * 9, hy - u[0] * 9, hx - u[1] * 9 - u[0] * along * k, hy - u[0] * 9 + u[1] * along * k, 'spt-arrow--along'),   // drawn 9 px beside the pole, so the pole doesn't hide it
    txt(hx + u[1] * across * k + 6, hy + u[0] * across * k + 14, 'across the pole (turns it)'), txt(hx - u[1] * 9 - u[0] * along * k - 8, hy - u[0] * 9 + u[1] * along * k + 4, 'along (no turning)', 'spt-svg-small spt-end'));
  if (o.angleLabel) kids.push(txt(px + 8, py - 0.55 * s, o.angleLabel));
  return box(W, Hh, 'spt-draw--pole', o.label || `A pole planted in the snow, leaning ${lean}° from vertical, with a straight-down push at the hand. The push splits into a part across the pole (solid, which turns it) and a part along it (dashed, which doesn’t).`, kids);
}
export function poleBench(ctx) {
  const st = recall(ctx, 'pole', { lean: 30, F: POLE_F, r: POLE_R });
  const out = el('div', { class: 'spt-view' }), pic = el('div'), barBox = el('div'), trace = el('div'), msg = live();
  const maxT = torque(1.30, 250, 90);
  function draw() {
    const t = torque(st.r, st.F, st.lean);
    put(pic, poleDrawing(st.lean, { r: st.r, F: st.F }));
    put(barBox, bars([{ name: 'Torque about the tip', frac: t / maxT }], 'The torque about the tip, as a bar with no number: longer means more turning.'));
    const W = 420, Hh = 200, x0 = 40, x1 = W - 20, y0 = Hh - 34, y1 = 24, X = a => x0 + a / 90 * (x1 - x0), Y = v => y0 - v * (y0 - y1);
    const pts = []; for (let a = 0; a <= 90; a += 3) pts.push(`${X(a)},${Y(Math.sin(degToRad(a)))}`);
    put(trace, box(W, Hh, 'spt-draw--trace', `Torque against the pole’s lean, for this push and hand height: zero when upright, rising to its most when the pole is at right angles to the push. The dot marks ${st.lean}°.`,
      [svg('line', { x1: x0, y1: y0, x2: x1, y2: y0, class: 'spt-axis-line' }), svg('line', { x1: x0, y1: y0, x2: x0, y2: y1 - 6, class: 'spt-axis-line' }), svg('polyline', { points: pts.join(' '), class: 'spt-curve' }),
        svg('circle', { cx: X(st.lean), cy: Y(Math.sin(degToRad(st.lean))), r: 6, class: 'spt-marker' }), txt(x0, y0 + 18, '0° (upright)'), txt(x1, y0 + 18, '90°', 'spt-svg-small spt-end'), txt(x0 + 6, y1 - 8, 'torque (no scale)')]));
  }
  const sLean = slider({ label: 'Pole’s lean from vertical', min: 0, max: 90, step: 15, value: st.lean, unit: '°', onInput: v => { st.lean = v; remember(ctx, 'pole', st); draw(); msg.textContent = `Lean ${v}°.`; } });
  const sF = slider({ label: 'Push (model value)', min: 50, max: 250, step: 10, value: st.F, unit: 'N', onInput: v => { st.F = v; remember(ctx, 'pole', st); draw(); } });
  const sR = slider({ label: 'Hand height on the pole', min: 0.90, max: 1.30, step: 0.05, value: st.r, unit: 'm', format: v => v.toFixed(2), onInput: v => { st.r = v; remember(ctx, 'pole', st); draw(); } });
  const set = (lean, txtMsg) => { st.lean = lean; sLean.set(lean); remember(ctx, 'pole', st); draw(); msg.textContent = txtMsg; };
  draw();
  put(out, tool('Pole bench', el('h4', { class: 'spt-h4' }, 'The pole bench'), el('div', { class: 'spt-controls' }, sLean.node, sF.node, sR.node),
    el('div', { class: 'ls-actions' }, preset('Pole upright', () => set(0, 'Pole upright: the push runs along it.')), preset('Pole level', () => set(90, 'Pole at right angles to the push.'))),
    el('div', { class: 'spt-two' }, pic, el('div', null, barBox, trace)), notes('A model push on a pole, never a technique cue.')), prybar(ctx), benchNotes(), msg);
  return out;
}
// Sol's pry bar: a 1.35 m bar on a pivot, the plate on the short side.
function prybar(ctx) {
  const st = recall(ctx, 'bar', { load: BAR_L, F: 160 }), TOTAL = BAR_E + BAR_L;
  const pic = el('div'), msg = live();
  function draw() {
    const eff = TOTAL - st.load, ma = leverMA(eff, st.load), W = 640, Hh = 300, s = 300, x0 = 150, y0 = 150, piv = x0 + st.load * s, end = x0 + TOTAL * s;
    const kF = 0.3, out = Math.min(st.F * ma, 2000), dLoad = 10, dHand = Math.min(dLoad * ma, 110), lift = Math.min(out * kF * 0.25, 90);
    put(pic, box(W, Hh, 'spt-draw--bar', `${CREW.sol}’s pry bar on a pivot, with the cover plate on the short side and the hand on the long side. The push down at the hand is short; the push up on the plate is longer, as many times as the long arm is longer than the short one. The hand moves that many times as far as the plate.`,
      [svg('rect', { x: x0 - 30, y: y0 - 22, width: 60, height: 16, class: 'spt-plate' }), txt(x0, y0 - 30, 'cover plate', 'spt-svg-small spt-mid'),
        svg('line', { x1: x0, y1: y0, x2: end, y2: y0, class: 'spt-barline' }), svg('polygon', { points: `${piv},${y0 + 2} ${piv - 14},${y0 + 30} ${piv + 14},${y0 + 30}`, class: 'spt-pivot' }), txt(piv, y0 + 46, 'pivot', 'spt-svg-small spt-mid'),
        arrow(end, y0 - st.F * kF - 8, end, y0 - 6, 'spt-arrow--push'), txt(end - 8, y0 - st.F * kF - 4, 'push (hand)', 'spt-svg-small spt-end'),
        arrow(x0, y0 + 6 + lift, x0, y0 + 6, 'spt-arrow--lift'), txt(x0 - 8, y0 + 12 + lift, 'push on the plate', 'spt-svg-small spt-end'),
        svg('g', { class: 'spt-travel' }, arrow(x0 - 44, y0 - 8, x0 - 44, y0 - 8 - dLoad, 'spt-arrow--move', 6), arrow(end + 22, y0, end + 22, y0 + dHand, 'spt-arrow--move', 6)),
        txt(end + 30, y0 + dHand / 2 + 4, 'hand', 'spt-svg-small'), txt(end + 30, y0 + dHand / 2 + 18, 'moves', 'spt-svg-small'), txt(x0 - 50, y0 - 10, 'plate moves', 'spt-svg-small spt-end')]));
  }
  const sP = slider({ label: 'Pivot: distance to the plate', min: 0.10, max: 0.60, step: 0.05, value: st.load, unit: 'm', format: v => v.toFixed(2), onInput: v => { st.load = v; remember(ctx, 'bar', st); draw(); msg.textContent = `Pivot ${v.toFixed(2)} m from the plate.`; } });
  const sF = slider({ label: 'Push at the hand (model)', min: 50, max: 250, step: 10, value: st.F, unit: 'N', onInput: v => { st.F = v; remember(ctx, 'bar', st); draw(); } });
  draw();
  return tool('Pry bar', el('h4', { class: 'spt-h4' }, `${CREW.sol}’s pry bar`), el('div', { class: 'spt-controls' }, sP.node, sF.node),
    el('div', { class: 'ls-actions' }, preset(`${CREW.sol}’s bar`, () => { st.load = BAR_L; sP.set(BAR_L); remember(ctx, 'bar', st); draw(); msg.textContent = `${CREW.sol}’s bar: 1.20 m and 0.15 m arms.`; })), pic,
    notes('A pry bar in a drawing: not a lift procedure.', LIFT_NOTE), msg);
}

// ================================================================ Lesson 3: the drive bench
// Motor → gearbox → bullwheel → rope, with unnumbered rpm and torque bars (log scale: the gearless motor's torque is far bigger).
export function driveChain(n, o = {}) {
  const W = 640, Hh = 200, cy = 100;
  const kids = [svg('rect', { x: 20, y: cy - 30, width: 90, height: 60, rx: 6, class: 'spt-box' }), txt(65, cy + 4, 'motor', 'spt-svg-small spt-mid')];
  if (n > 1) kids.push(svg('line', { x1: 110, y1: cy, x2: 170, y2: cy, class: 'spt-shaft' }), txt(140, cy - 10, 'fast', 'spt-svg-small spt-mid'), svg('rect', { x: 170, y: cy - 40, width: 110, height: 80, rx: 6, class: 'spt-box spt-box--gear' }), txt(225, cy + 4, `gearbox ${n} : 1`, 'spt-svg-small spt-mid'), svg('line', { x1: 280, y1: cy, x2: 380, y2: cy, class: 'spt-shaft spt-shaft--slow' }), txt(330, cy - 10, 'slow', 'spt-svg-small spt-mid'));
  else kids.push(svg('line', { x1: 110, y1: cy, x2: 380, y2: cy, class: 'spt-shaft spt-shaft--slow' }), txt(245, cy - 10, 'no gearbox: the shaft drives the bullwheel', 'spt-svg-small spt-mid'));
  kids.push(bullwheel(440, cy, 60, o.angle || 0, { ropeTo: W - 10 }), txt(440, cy + 84, 'bullwheel', 'spt-svg-small spt-mid'), txt(W - 14, cy - 68, 'rope →', 'spt-svg-small spt-end'));
  return box(W, Hh, 'spt-draw--chain', o.label || `The drive chain: motor, ${n > 1 ? `a ${n} : 1 gearbox` : 'no gearbox'}, the bullwheel, then the rope.`, kids);
}
const LOGMIN = Math.log(500), LOGMAX = Math.log(300e3), RPMMAX = radPerSToRpm(6 / RBW) * 90;
export const logFrac = t => (Math.log(t) - LOGMIN) / (LOGMAX - LOGMIN);
export function driveBench(ctx) {
  const st = recall(ctx, 'drive', { n: RATIO, v: V, P: LOAD / 1000 });
  const out = el('div', { class: 'spt-view' }), pic = el('div'), barBox = el('div'), msg = live();
  let ang = 0;
  function draw() {
    const row = driveRow(st.v, st.P * 1000, st.n);
    put(pic, driveChain(st.n, { angle: ang }));
    put(barBox, bars([{ name: 'Motor’s rpm', frac: row.rpm / RPMMAX }, { name: 'Motor’s torque', frac: logFrac(row.torque), cls: 'spt-bar--torque', mark: '(log scale)' }],
      `${driveName(st.n)}: the motor’s rpm and torque as bars with no numbers. More reduction: a faster motor with less torque. No gearbox: a slow motor with a huge torque (the torque bar is on a log scale).`));
  }
  const anim = animator(out, dt => { ang += st.v / RBW * dt; put(pic, driveChain(st.n, { angle: ang })); });
  const seg = segs('Drive', DRIVES.map(n => ({ label: driveName(n), value: n })), st.n, n => { st.n = n; remember(ctx, 'drive', st); draw(); msg.textContent = `${driveName(n)}.`; });
  const sV = slider({ label: 'Rope speed (model)', min: 4.0, max: 6.0, step: 0.5, value: st.v, unit: 'm/s', format: v => v.toFixed(1), onInput: v => { st.v = v; remember(ctx, 'drive', st); draw(); } });
  const sP = slider({ label: 'Demand (model)', min: 200, max: 400, step: 50, value: st.P, unit: 'kW', onInput: v => { st.P = v; remember(ctx, 'drive', st); draw(); } });
  draw();
  put(out, tool('Drive bench', el('h4', { class: 'spt-h4' }, 'The drive bench'), seg, el('div', { class: 'spt-controls' }, sV.node, sP.node), el('div', { class: 'ls-actions' }, anim.button), pic, barBox, notes(LIFT_NOTE)), benchNotes(), msg);
  return out;
}

// ================================================================ Lesson 4: the balance bench
// The bullwheel's free-body drawing: tight and slack arrows, the drive torque, the frame's push.
export function wheelFBD(state = 'steady') {
  const W = 560, Hh = 250, cx = 160, cy = 125, R = 70, kT = 0.0011;
  return box(W, Hh, 'spt-draw--fbd', `The bullwheel’s free-body drawing: the rope’s tight side pulls right along the top, the slack side right along the bottom (a shorter arrow), the frame pushes left at the axle, and the drive torque turns the wheel. ${STATE_WORD[state]}.`,
    [svg('circle', { cx, cy, r: R, class: 'spt-wheel-rim' }), svg('circle', { cx, cy, r: 4, class: 'spt-axis-dot' }),
      arrow(cx, cy - R, cx + T_TIGHT * kT, cy - R, 'spt-arrow--tight'), txt(cx + T_TIGHT * kT + 6, cy - R + 4, 'tight side'),
      arrow(cx, cy + R, cx + T_SLACK * kT, cy + R, 'spt-arrow--slack'), txt(cx + T_SLACK * kT + 6, cy + R + 4, 'slack side'),
      arrow(cx, cy, cx - 110, cy, 'spt-arrow--frame'), txt(cx - 112, cy - 8, 'frame', 'spt-svg-small'),
      svg('path', { d: `M ${cx - 30} ${cy - 40} A 50 50 0 0 0 ${cx - 30} ${cy + 40}`, class: 'spt-torque-arc' }), svg('polygon', { points: `${cx - 22},${cy + 46} ${cx - 40},${cy + 40} ${cx - 30},${cy + 28}`, class: 'spt-torque-head' }), txt(cx - 92, cy + 62, 'drive torque (turning this way)'),
      txt(W - 16, 30, STATE_WORD[state], 'spt-svg-label spt-end')]);
}
const STATE_WORD = { steady: '= steady: Στ = 0', up: '↑ speeding up: Στ > 0', down: '↓ slowing down: Στ < 0' };
// The model skier on skis on a slope (A8): front and tail contacts base m apart, the center of mass b m ahead of the tail
// contact and H m up, facing downhill. Loads from Στ = 0 about the center of mass and ΣF = 0 (slowing a, in g): the line of the
// combined pull (gravity plus slowing) meets the skis ahead of the center of mass; a load reaches zero when it passes a contact.
export function skierLoads(b, deg, aG, m = M, base = BASE, h = H) {
  const th = degToRad(deg), g = G, front = m * (b * g * Math.cos(th) + h * g * (Math.sin(th) + aG)) / base, normal = m * g * Math.cos(th);
  return { front, tail: normal - front, reach: h * (Math.sin(th) + aG) / Math.cos(th) };
}
export function balanceSkier(b, deg, aG, o = {}) {
  const W = 640, Hh = 380, s = 170, th = degToRad(deg), d = [Math.cos(th), -Math.sin(th)], n = [Math.sin(th), Math.cos(th)];
  const L = skierLoads(b, deg, aG), sc = (p, k) => [p[0] * k, p[1] * k], add = (a, c) => [a[0] + c[0], a[1] + c[1]];
  const P = q => [150 + q[0] * s, 210 - q[1] * s];
  // world points in metres (x right, y up) with the tail contact at (0, 0)
  const tail = [0, 0], front = sc(d, BASE), com = add(sc(d, b), sc(n, H)), slopeA = sc(d, -0.8), slopeB = sc(d, BASE + 0.6);
  const hit = add(sc(d, b), sc(d, L.reach));   // where the line of the combined pull meets the skis
  const [ax, ay] = P(slopeA), [bx, by] = P(slopeB), [tx, ty] = P(tail), [fx, fy] = P(front), [cxp, cyp] = P(com);
  let [hx, hy] = P(hit);
  if (hy > Hh - 8) { const f = (Hh - 8 - cyp) / (hy - cyp); hx = cxp + (hx - cxp) * f; hy = cyp + (hy - cyp) * f; }   // keep the line inside the drawing
  const tipsF = L.tail <= 1e-9, tipsB = L.front <= 1e-9;
  return box(W, Hh, 'spt-draw--balance', o.label || `A model skier, not a stance, on skis on ${deg ? `a ${deg}° slope, facing downhill` : 'flat snow'}: two contact marks under the skis, the center of mass above them, and a line from it ${aG > 0 ? 'along the combined pull of gravity and the slowing' : 'straight down'}. ${tipsF ? 'The line passes the front contact: tips here, forward.' : tipsB ? 'The line passes the tail contact: tips here, backward.' : 'The line meets the skis between the contacts: balanced.'}`,
    [svg('line', { x1: ax, y1: ay, x2: bx, y2: by, class: 'spt-snowline' }), svg('line', { x1: tx - 20 * d[0], y1: ty + 20 * d[1] - 4, x2: fx + 30 * d[0], y2: fy - 30 * d[1] - 4, class: 'spt-ski' }),
      svg('polygon', { points: `${tx},${ty} ${tx - 8},${ty + 12} ${tx + 8},${ty + 12}`, class: 'spt-contact' }), svg('polygon', { points: `${fx},${fy} ${fx - 8},${fy + 12} ${fx + 8},${fy + 12}`, class: 'spt-contact' }),
      txt(tx - 4, ty + 28, 'tail contact', 'spt-svg-small spt-end'), txt(fx + 4, fy + 28, 'front contact'),
      svg('line', { x1: (tx + fx) / 2, y1: (ty + fy) / 2 - 4, x2: cxp, y2: cyp, class: 'spt-limb' }), svg('circle', { cx: cxp, cy: cyp, r: 9, class: 'spt-com' }), txt(cxp + 12, cyp - 8, 'center of mass'),
      svg('line', { x1: cxp, y1: cyp, x2: hx, y2: hy, class: 'spt-dropline' }),
      tipsF || tipsB ? svg('g', { class: 'spt-tips' }, svg('circle', { cx: tipsF ? fx : tx, cy: tipsF ? fy : ty, r: 16, class: 'spt-tips-ring' }), txt(tipsF ? fx : tx, (tipsF ? fy : ty) - 24, '⚠ tips here', 'spt-svg-label spt-mid')) : null,
      txt(10, 22, deg ? `facing down a ${deg}° slope →` : 'flat snow, facing right →', 'spt-svg-label')]);
}
export function balanceBench(ctx) {
  const st = recall(ctx, 'balance', { drive: 1, b: B, deg: 0, a: 0 });
  const out = el('div', { class: 'spt-view' }), fbd = el('div'), pic = el('div'), barBox = el('div'), msg = live();
  const stateOf = k => (Math.abs(k - 1) < 0.025 ? 'steady' : k > 1 ? 'up' : 'down');
  function draw() {
    put(fbd, wheelFBD(stateOf(st.drive)));
    const L = skierLoads(st.b, st.deg, st.a), W0 = M * G;
    put(pic, balanceSkier(st.b, st.deg, st.a));
    put(barBox, bars([{ name: 'Front contact', frac: Math.max(0, L.front) / W0, mark: L.front <= 1e-9 ? '0: tips here' : '' }, { name: 'Tail contact', frac: Math.max(0, L.tail) / W0, mark: L.tail <= 1e-9 ? '0: tips here' : '' }],
      `The two contacts’ loads as bars with no numbers. ${L.tail <= 1e-9 ? 'The tail’s load is zero: the skier tips forward.' : L.front <= 1e-9 ? 'The front’s load is zero: the skier tips back.' : 'Both carry some of the weight.'}`));
  }
  const sD = slider({ label: 'Drive torque (no numbers)', min: 0.5, max: 1.5, step: 0.05, value: st.drive, format: v => (Math.abs(v - 1) < 0.025 ? 'balances the rope' : v > 1 ? 'more than the rope’s' : 'less than the rope’s'), onInput: v => { st.drive = v; remember(ctx, 'balance', st); draw(); msg.textContent = STATE_WORD[stateOf(v)]; } });
  const sB = slider({ label: 'Lean: center of mass ahead of the tail contact', min: -0.2, max: 1.6, step: 0.05, value: st.b, unit: 'm', format: v => v.toFixed(2), onInput: v => { st.b = v; remember(ctx, 'balance', st); draw(); } });
  const sS = slider({ label: 'Slope, facing downhill', min: 0, max: 30, step: 5, value: st.deg, unit: '°', onInput: v => { st.deg = v; remember(ctx, 'balance', st); draw(); } });
  // In words until bl-po-flat is answered, so the slider can't be read for that answer (B3; review F5).
  const flatDone = () => { const r = ctx.progress.question('bl-po-flat'); return !!(r && (r.correct || r.revealed)); };
  const slowWord = v => (v <= 0 ? 'none' : v < 0.35 ? 'gentle' : v < 0.7 ? 'firm' : 'hard');
  const sA = slider({ label: 'Slowing (model)', min: 0, max: 1, step: 0.05, value: st.a, format: v => (flatDone() ? v.toFixed(2) + ' g' : slowWord(v)), onInput: v => { st.a = v; remember(ctx, 'balance', st); draw(); } });
  const go = (b, deg, a, m2) => { st.b = b; st.deg = deg; st.a = a; sB.set(b); sS.set(deg); sA.set(a); remember(ctx, 'balance', st); draw(); msg.textContent = m2; };
  draw();
  put(out, tool('Bullwheel balance', el('h4', { class: 'spt-h4' }, 'The bullwheel'), el('p', { class: 'ls-small' }, voice('The Park Chair’s rope: tight side 180 kN, slack side 120 kN (model values; Lesson 3 found the torque they need).')), sD.node,
    el('div', { class: 'ls-actions' }, preset('The Park Chair: balanced', () => { st.drive = 1; sD.set(1); remember(ctx, 'balance', st); draw(); msg.textContent = STATE_WORD.steady; })), fbd, notes(LIFT_NOTE)),
    tool('Skier balance', el('h4', { class: 'spt-h4' }, 'The model skier'), el('div', { class: 'spt-controls' }, sB.node, sS.node, sA.node),
      el('div', { class: 'ls-actions' }, preset('Standing on the flat', () => go(B, 0, 0, 'Standing still on flat snow.')), preset('Facing down 20°', () => go(B, 20, 0, 'Facing down a 20° slope.')), preset('Facing down 30°', () => go(B, 30, 0, 'Facing down a 30° slope.'))),
      el('div', { class: 'spt-two' }, pic, barBox), notes(STANCE_NOTE)), benchNotes(), msg);
  return out;
}

// ================================================================ Lesson 5: the spin bench, the flip card, the claim cards
export const SPIN_SETS = { wide: { arms: false, skis: true }, inSkis: { arms: true, skis: true }, inNoSkis: { arms: true, skis: false } };
export const spinState = (armsIn, skisOn) => { const I = (armsIn ? BODY_IN : BODY_WIDE) + (skisOn ? SKIS : 0), L = angularMomentum(BODY_WIDE + SKIS, 2 * Math.PI * SPIN0), w = L / I; return { I, w, L, KE: rotationalKE(I, w) }; };
export function spinBench(ctx) {
  const st = recall(ctx, 'spinbench', { armsIn: false, skis: true });
  const out = el('div', { class: 'spt-view' }), pic = el('div'), barBox = el('div'), msg = live();
  const all = [[false, true], [true, true], [false, false], [true, false]].map(([a, s]) => spinState(a, s));
  const max = k => Math.max(...all.map(x => x[k]));
  function draw() {
    const S = spinState(st.armsIn, st.skis), W = 360, Hh = 320, cx = W / 2, cy = Hh / 2 + 10, turns = S.w / (2 * Math.PI), frames = [0, 0.1, 0.2, 0.3].map(t => 360 * turns * t);
    put(pic, box(W, Hh, 'spt-draw--plan', `From above: the test skier ${st.armsIn ? 'with arms in' : 'with arms wide'}, ${st.skis ? 'skis on' : 'no skis'}, spinning about a fixed dot (the vertical axis). Four frames 0.1 s apart: the further apart they are, the faster the spin.`,
      [...frames.map((f, k) => planSkier(cx, cy, f, 115, { armsIn: st.armsIn, skis: st.skis, cls: k === frames.length - 1 ? 'spt-plan--last' : 'spt-plan--ghost' })), axisDot(cx, cy), txt(10, 20, 'From above: the vertical axis is the dot', 'spt-svg-label'),
        txt(10, Hh - 12, `${st.armsIn ? '▸◂ arms in' : '◂▸ arms wide'} · ${st.skis ? 'skis on' : 'no skis'}`)]));
    put(barBox, bars([{ name: 'Moment of inertia I', frac: S.I / max('I') }, { name: 'Spin rate ω', frac: S.w / max('w') }, { name: 'Angular momentum L', frac: S.L / max('L'), mark: 'never changes' }, { name: 'Spin energy KE', frac: S.KE / max('KE'), cls: 'spt-bar--torque' }],
      `Four bars with no numbers. Angular momentum stays the same in every setting. ${st.armsIn ? 'Arms in: I is smaller, so ω is bigger, and the spin energy is bigger too.' : 'Arms wide: I is bigger, so ω is smaller.'} ${st.skis ? '' : 'With no skis, I is smaller still.'}`));
  }
  const mark = () => { tArms.setAttribute('aria-pressed', String(st.armsIn)); tSkis.setAttribute('aria-pressed', String(st.skis)); };
  const tArms = button('Arms in', () => { st.armsIn = !st.armsIn; mark(); remember(ctx, 'spinbench', st); draw(); msg.textContent = st.armsIn ? 'Arms in.' : 'Arms wide.'; }, 'ls-btn--quiet spt-toggle');
  const tSkis = button('Skis on', () => { st.skis = !st.skis; mark(); remember(ctx, 'spinbench', st); draw(); msg.textContent = st.skis ? 'Skis on.' : 'No skis.'; }, 'ls-btn--quiet spt-toggle');
  mark();
  const go = (k, m2) => { const s2 = SPIN_SETS[k]; st.armsIn = s2.arms; st.skis = s2.skis; mark(); remember(ctx, 'spinbench', st); draw(); msg.textContent = m2; };
  const render = () => { draw(); return [tool('Spin bench', el('h4', { class: 'spt-h4' }, 'The spin bench'), el('div', { class: 'ls-actions' }, tArms, tSkis),
    el('div', { class: 'ls-actions' }, preset('Arms wide, skis on', () => go('wide', 'Arms wide, skis on.')), preset('Arms in, skis on', () => go('inSkis', 'Arms in, skis on.')), preset('Arms in, no skis', () => go('inNoSkis', 'Arms in, no skis.'))),
    el('div', { class: 'spt-two' }, pic, barBox), notes(COACH_NOTE, SKI_NOTE)), benchNotes(), msg]; };
  put(out, ...render());
  return out;
}
// The flip card: an aerialist about the side-to-side axis, in layout and in tuck (the only figure drawn upside down).
export function flipCard(ctx) {
  const st = recall(ctx, 'flip', { tuck: false });
  const pic = el('div'), msg = live();
  function draw() {
    const W = 560, Hh = 260, cx = 280, cy = 130, R = st.tuck ? 0 : 0;
    const fig = (a, k) => { const c = Math.cos(a), s2 = Math.sin(a), half = st.tuck ? 22 : 62, at = t => [cx + R + t * s2 + (k - 1.5) * 0, cy - t * c];
      const [x1, y1] = at(-half), [x2, y2] = at(half);
      return svg('g', { class: k === 3 ? 'spt-plan--last' : 'spt-plan--ghost' }, st.tuck ? svg('circle', { cx: (x1 + x2) / 2 + 0, cy: (y1 + y2) / 2, r: 30, class: 'spt-tuckball' }) : null,
        svg('line', { x1, y1, x2, y2, class: 'spt-limb' }), svg('circle', { cx: x2, cy: y2, r: 10, class: 'spt-head' }), svg('line', { x1: x1 - 26 * c, y1: y1 - 26 * s2, x2: x1 + 26 * c, y2: y1 + 26 * s2, class: 'spt-ski' })); };
    const step = (st.tuck ? FLIP_RATE / TUCK : FLIP_RATE) * 0.25 * 2 * Math.PI;   // frames 0.25 s apart
    put(pic, box(W, Hh, 'spt-draw--flip', `A flip: the side-to-side axis, seen end-on as a dot. An aerialist ${st.tuck ? 'in a tuck' : 'laid out'}, drawn every 0.25 s; the further apart the frames, the faster the flip. Upside down in one frame: this is a flip, not a spin.`,
      [txt(10, 22, 'a flip: the side-to-side axis (the dot)', 'spt-svg-label'), ...[0, 1, 2, 3].map(k => fig(k * step, k)), axisDot(cx, cy), txt(10, Hh - 12, st.tuck ? 'tuck' : 'layout')]));
  }
  const t = toggle('Tuck', st.tuck, on => { st.tuck = on; remember(ctx, 'flip', st); draw(); msg.textContent = on ? 'Tuck.' : 'Layout.'; });
  draw();
  return tool('Flip card', el('h4', { class: 'spt-h4' }, 'The flip card'), el('p', { class: 'ls-small' }, voice(FLIP_FACT)), el('div', { class: 'ls-actions' }, t), pic,
    el('p', { class: 'ls-small' }, voice(`Model aerialist: ${F_LAYOUT} kg·m² laid out with skis, flipping at ${FLIP_RATE} rev/s; a tuck is about ${TUCK} of the layout’s moment of inertia (F6).`)), notes(STUDY_NOTE, COACH_NOTE, MODEL_NOTE), msg);
}
export function claimCards() {
  const card = (claim, said) => el('details', { class: 'ms-explain spt-claim' }, el('summary', null, voice(claim)), ...said.map(s => el('p', { class: 'ls-small' }, voice(s))));
  return el('div', { class: 'spt-claims' },
    card('Claim: “Pulling in pushes you round.”', ['The physics: the pull is inside the skier, so there’s no outside torque and L can’t change. The spin speeds up because I gets smaller while L = Iω stays the same.']),
    card('Claim: “Skis make no difference to a spin.”', [EQUIP_FACT, 'The physics: a ski is long and sits out from the axis, so it adds moment of inertia; the same L then gives a slower spin.', SKI_NOTE]),
    card('Claim: “A bigger moment of inertia always means a slower spin.”', [PUZZLE_FACT, 'The physics: only for the same L. Turning with a larger I at takeoff can carry more angular momentum into the air. (One physics explanation consistent with L = Iω; the study measured only the takeoff.)', STUDY_NOTE]));
}

// ================================================================ question figures
export const FIGS = { pole: def => el('figure', { class: 'spt-fig' }, poleDrawing(def.lean, { angleLabel: `${def.lean}°`, pushLabel: '150 N, straight down', label: `A pole leaning ${def.lean}° from vertical, hand 1.20 m up from the tip, with a 150 N push straight down. The angle between the pole and the push is ${def.lean}°.` })) };
