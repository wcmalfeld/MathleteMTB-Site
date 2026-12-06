// Wheel Bench: the drawings and the interactives (spec B3, B5). Every number
// shown comes from the model (logic/model.js) and the kit's circle rules
// (lesson-kit/circles.js), never from the picture: positions use floating
// point to RENDER only, and no graded answer reads a drawn position. The art
// is a generic wheel (a tire, a rim circle, 32 holes, a hub): no real rim,
// tire, brand, logo or sidewall text, and the sidewall graphic is an abstract
// sector. Arcs and lines are told apart by label and line style, never colour
// alone; the right-angle mark is a square plus the words "90°". Controls work
// by keyboard: radio groups, native sliders, selects, and dials that take the
// arrow keys (with − and + buttons for touch). Every drawing has a text
// description and a table of its values. The only motion is the rollout
// bench's roll, which jumps straight to its end when reduced motion is on.
// Settings are kept in the lab's progress (getData / setData) so the report
// can show which tools were used.

import { el, svg, put, button, reducedMotion, id as uid } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { say as speakNotation } from '../logic/questions.js';
import { q, S, R, PT, W29, W27, WHEELS, CHART, CHART_ROWS, ROLLOUT, ROLL, HOLES, GAP, LEDGE, P_DIST, TIRE, circumference, arcLength, circleArea, sectorArea, annulusArea, piText,
  arcBetween, inscribedAt, oppositeInscribed, tangentLength, edgeReach, secantTangent } from '../logic/model.js';

// Notation a screen reader hears in words (spec B5): the symbols are hidden from it.
export const sym = (text, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, text), el('span', { class: 'ls-sr' }, said));
export const voice = text => (typeof text === 'string' && speakNotation(text) !== text ? sym(text, speakNotation(text)) : text);
export const tiles = items => el('div', { class: 'tr-tiles' }, items.map(([k, v, cls]) => el('div', { class: 'tr-tile' + (cls ? ' ' + cls : '') }, el('p', { class: 'tr-tile-k' }, voice(k)), el('p', { class: 'tr-tile-v' }, voice(v)))));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table tr-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
export const notes = (...ts) => el('div', { class: 'tr-notes' }, ts.map(t => el('p', { class: 'ls-small tr-note' }, voice(t))));
export const description = text => el('details', { class: 'ms-explain tr-desc' }, el('summary', null, 'Describe the drawing in words'), el('p', { class: 'ls-p' }, voice(text)));
const presets = (label, items) => el('div', { class: 'tr-presets', role: 'group', 'aria-label': label }, items);
const both = P => `${PT(P)} ≈ ${R(P.value, 1)}`;

// A dial: a focusable slider that takes the arrow keys (one step), Page Up/Down (four), Home/End, with − and + buttons. Values needn't sit on a step (a preset of 120°).
export function dial({ label, min, max, step, value, format, onChange }) {
  let v = value;
  const show = el('span', { class: 'tr-dial-v' });
  const knob = el('div', { class: 'tr-dial-knob', role: 'slider', tabindex: '0', 'aria-label': label, 'aria-valuemin': String(min), 'aria-valuemax': String(max) }, show);
  const set = (x, fire) => { v = Math.min(max, Math.max(min, Math.round(x * 1e6) / 1e6)); show.textContent = format(v); knob.setAttribute('aria-valuenow', String(v)); knob.setAttribute('aria-valuetext', speakNotation(format(v))); if (fire) onChange(v); };
  knob.addEventListener('keydown', e => {
    const k = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: 4 * step, PageDown: -4 * step }[e.key];
    if (k !== undefined) { e.preventDefault(); set(v + k, true); } else if (e.key === 'Home') { e.preventDefault(); set(min, true); } else if (e.key === 'End') { e.preventDefault(); set(max, true); }
  });
  const minus = button('−', () => set(v - step, true), 'tr-dial-btn', { 'aria-label': label + ': one step less' }), plus = button('+', () => set(v + step, true), 'tr-dial-btn', { 'aria-label': label + ': one step more' });
  set(value, false);
  return { node: el('div', { class: 'tr-dial' }, el('span', { class: 'tr-dial-label' }, label), minus, knob, plus), set: x => set(x, false), get: () => v };
}

// ---------------------------------------------------------------- the wheel drawing (rendering only)
// In mm, centred. o: { px, holes, numbers, rot (degrees clockwise), sector: { deg, from, ring: 'band' | 'disc' | 'rim' }, valve, label, lines: [[i, j, cls]], marks: [i…], hub }
const polar = (cx, cy, rad, deg) => [cx + rad * Math.sin(deg * Math.PI / 180), cy - rad * Math.cos(deg * Math.PI / 180)];
function ringSector(cx, cy, r0, r1, from, deg) {
  if (deg >= 359.999) return `M ${cx - r1} ${cy} a ${r1} ${r1} 0 1 0 ${2 * r1} 0 a ${r1} ${r1} 0 1 0 ${-2 * r1} 0 Z` + (r0 > 0 ? ` M ${cx - r0} ${cy} a ${r0} ${r0} 0 1 1 ${2 * r0} 0 a ${r0} ${r0} 0 1 1 ${-2 * r0} 0 Z` : '');
  const big = deg > 180 ? 1 : 0, a = polar(cx, cy, r1, from), b = polar(cx, cy, r1, from + deg);
  if (r0 <= 0) return `M ${cx} ${cy} L ${a[0]} ${a[1]} A ${r1} ${r1} 0 ${big} 1 ${b[0]} ${b[1]} Z`;
  const c = polar(cx, cy, r0, from + deg), d = polar(cx, cy, r0, from);
  return `M ${a[0]} ${a[1]} A ${r1} ${r1} 0 ${big} 1 ${b[0]} ${b[1]} L ${c[0]} ${c[1]} A ${r0} ${r0} 0 ${big} 0 ${d[0]} ${d[1]} Z`;
}
export function wheelSvg(w, o = {}) {
  const pad = o.numbers ? 70 : 24, size = w.d + 2 * pad, c = size / 2, Rr = w.d / 2, rr = w.rim / 2, rot = o.rot || 0;
  const kids = [];
  if (o.sector) { const { deg, from = 0, ring = 'band' } = o.sector; kids.push(svg('path', { d: ringSector(c, c, ring === 'disc' ? 0 : ring === 'rim' ? 0 : rr, ring === 'rim' ? rr : Rr, from, deg), class: 'tr-sector', 'fill-rule': 'evenodd' })); }
  kids.push(svg('circle', { cx: c, cy: c, r: Rr, class: 'tr-tire' }), svg('circle', { cx: c, cy: c, r: rr, class: 'tr-rim' }), svg('circle', { cx: c, cy: c, r: 18, class: 'tr-hub' }));
  const g = [];
  if (o.holes !== false) for (let i = 0; i < HOLES; i++) { const p = polar(c, c, rr, i * Number(GAP)); g.push(svg('circle', { cx: p[0], cy: p[1], r: (o.marks || []).includes(i) ? 9 : 5, class: 'tr-hole' + ((o.marks || []).includes(i) ? ' is-on' : '') })); }
  if (o.valve) { const p = polar(c, c, rr - 4, 0); g.push(svg('rect', { x: p[0] - 7, y: p[1] - 2, width: 14, height: 30, class: 'tr-valve' })); }
  kids.push(svg('g', { transform: `rotate(${rot} ${c} ${c})` }, g));
  for (const [i, j, cls] of o.lines || []) { const a = i === 'hub' ? [c, c] : polar(c, c, rr, i * Number(GAP)), b = j === 'hub' ? [c, c] : polar(c, c, rr, j * Number(GAP)); kids.push(svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'tr-chord' + (cls ? ' ' + cls : '') })); }
  if (o.numbers) for (let i = 0; i < HOLES; i++) { const p = polar(c, c, Rr + 34, i * Number(GAP)); kids.push(svg('text', { x: p[0], y: p[1] + 9, class: 'tr-num' + ((o.marks || []).includes(i) ? ' is-on' : '') }, String(i))); }
  return svg('svg', { viewBox: `0 0 ${size} ${size}`, width: o.px || 300, class: 'tr-draw tr-draw--wheel', role: 'img', 'aria-label': speakNotation(o.label || `A wheel ${w.d} mm across, with a ${w.rim} mm rim circle and ${HOLES} spoke holes.`) }, kids);
}

// ---------------------------------------------------------------- L1: the rollout bench
const TIRES = [40, 65];
export function rolloutBench(ctx) {
  const P = ctx.progress; let st = { rim: 622, tire: TIRE, turns: 1, rolled: 0, ...(P.getData('bench', {}) || {}) };
  const save = () => P.setData('bench', st, true), root = el('div'), pad = el('div', { class: 'tr-pad' }), out = el('div', { class: 'tr-live', 'aria-live': 'polite' }), chart = el('div'), desc = el('div');
  let anim = null;
  const wheelOf = () => { const d = st.rim + 2 * st.tire; return { d, r: d / 2, rim: st.rim, C: circumference(d) }; };
  function picture(p) {
    const w = wheelOf(), C = w.C.value, r = w.r, L = Math.max(2600, C * 1.12), H = w.d + 150, y0 = H - 90, s = p * C;
    const X = x => x + 40, kids = [svg('rect', { x: 0, y: 0, width: L + 80, height: H, class: 'tr-bg' })];
    kids.push(svg('line', { x1: X(0), y1: y0, x2: X(L), y2: y0, class: 'tr-floor' }));
    for (let m = 0; m <= L; m += 100) kids.push(svg('line', { x1: X(m), y1: y0, x2: X(m), y2: y0 + (m % 500 ? 14 : 28), class: 'tr-tick' }));
    for (let m = 0; m <= L; m += 500) kids.push(svg('text', { x: X(m), y: y0 + 54, class: 'tr-ruler-t' }, m ? S(m) : '0 mm'));
    const trace = []; for (let t = 0; t <= p + 1e-9; t += 0.01) { const sx = t * C, th = sx / r; trace.push(`${X(sx - r * Math.sin(th))},${y0 - (r - r * Math.cos(th))}`); }
    if (trace.length > 1) kids.push(svg('polyline', { points: trace.join(' '), class: 'tr-trace' }));
    const cx = X(s), cy = y0 - r, th = s / r, vx = cx - r * Math.sin(th), vy = cy + r * Math.cos(th);
    kids.push(svg('circle', { cx, cy, r, class: 'tr-tire' }), svg('circle', { cx, cy, r: w.rim / 2, class: 'tr-rim' }), svg('circle', { cx, cy, r: 18, class: 'tr-hub' }), svg('circle', { cx: vx, cy: vy, r: 14, class: 'tr-valvedot' }));
    if (p > 0) kids.push(svg('line', { x1: X(s), y1: y0 - 6, x2: X(s), y2: y0 + 36, class: 'tr-mark' }), svg('text', { x: X(s), y: y0 + 80, class: 'tr-ruler-t tr-ruler-t--mark' }, `${R(s)} mm`));
    return svg('svg', { viewBox: `0 0 ${L + 80} ${H}`, class: 'tr-draw tr-draw--bench', role: 'img', 'aria-label': speakNotation(`A wheel ${w.d} mm across on a ruler along the floor${p > 0 ? `, rolled ${R(s)} mm: one turn, with the valve’s path traced` : ', with its valve at the bottom, ready to roll'}.`) }, kids);
  }
  function draw() {
    const w = wheelOf(), d = w.d, rolledTo = st.rolled ? 1 : 0;
    put(pad, picture(rolledTo));
    put(out, tiles([['Rim (bead seat)', `${st.rim} mm`], ['Tire height', `${st.tire} mm`], ['Diameter d', `${st.rim} + 2 × ${st.tire} = ${d} mm`], ['Radius r', `${S(q(d).div(2))} mm`],
      ['Circumference C = πd', `${both(w.C)} mm`, 'is-on'], ['One turn rolls', `${R(w.C.value)} mm ≈ ${R(w.C.value / 1000, 2)} m`], [`${st.turns} turn${st.turns > 1 ? 's' : ''} roll`, `${st.turns} × ${PT(w.C)} ≈ ${R(st.turns * w.C.value / 1000, 2)} m`]]));
    put(chart, el('div', { class: 'tr-chart' }, el('p', { class: 'ls-kicker' }, 'A speed-sensor chart (Garmin)'),
      table(['Tire', 'Chart (mm)', 'This model (mm)', 'Difference'], CHART_ROWS.map(([t, v]) => [t, S(v), t === '29 × 2.3' && st.rim === 622 && st.tire === TIRE ? R(w.C.value, 1) : '—', t === '29 × 2.3' && st.rim === 622 && st.tire === TIRE ? `${R(v - w.C.value, 1)} mm (${R((v - w.C.value) / v * 100, 1)}%)` : '—']),
        st.rim === 622 && st.tire === TIRE ? 'The 29 × 2.3 row against the model’s 29er.' : 'Pick the 29er preset to compare with the 29 × 2.3 row.')));
    put(desc, description(`The wheel is ${d} mm across: the ${st.rim} mm rim plus ${st.tire} mm of tire at the top and at the bottom. One turn rolls it ${PT(w.C)}, about ${R(w.C.value)} mm, along the ruler. The “29” label is only close to the real diameter: ${d} mm is about ${R(d / 25.4, 1)} in.`),
      table(['Value', 'mm'], [['Diameter', S(d)], ['Radius', S(q(d).div(2))], ['Circumference (π form)', PT(w.C)], ['Circumference', R(w.C.value, 1)]]));
  }
  function roll() {
    if (anim) cancelAnimationFrame(anim);
    st.rolled = 1; save();
    if (reducedMotion() || typeof requestAnimationFrame === 'undefined') { draw(); return; }
    const t0 = performance.now(), D = 1600;
    const step = now => { const p = Math.min(1, (now - t0) / D); put(pad, picture(p)); if (p < 1) anim = requestAnimationFrame(step); else { anim = null; draw(); } };
    anim = requestAnimationFrame(step);
  }
  const rimSegs = segs('Rim', [{ label: '622 mm (29er)', value: 622 }, { label: '584 mm (27.5)', value: 584 }], st.rim, v => { st.rim = v; st.rolled = 0; save(); draw(); });
  const tireS = slider({ label: 'Tire height', min: TIRES[0], max: TIRES[1], step: 1, value: st.tire, unit: 'mm', onInput: v => { st.tire = v; st.rolled = 0; save(); draw(); } });
  const turnsS = slider({ label: 'Roll n turns', min: 1, max: 20, step: 1, value: st.turns, unit: 'turns', onInput: v => { st.turns = v; save(); draw(); } });
  const preset = (label, rim, tire) => button(label, () => { st.rim = rim; st.tire = tire; st.rolled = 0; save(); put(rimBox, segs('Rim', [{ label: '622 mm (29er)', value: 622 }, { label: '584 mm (27.5)', value: 584 }], st.rim, v => { st.rim = v; st.rolled = 0; save(); draw(); })); tireS.set(tire); draw(); }, 'ls-btn--quiet');
  const rimBox = el('div', null, rimSegs);
  put(root, presets('Wheel presets', [preset('The 29er', 622, TIRE), preset('The 27.5', 584, TIRE), preset(`The customer’s rollout (${S(ROLLOUT)} mm)`, 622, ROLL.tire)]), rimBox, tireS.node,
    el('div', { class: 'ls-actions' }, button('Roll one turn', roll, 'ls-btn--primary'), button('Back to the start', () => { st.rolled = 0; save(); draw(); }, 'ls-btn--quiet')), turnsS.node, pad, out, chart, desc,
    el('p', { class: 'ls-small' }, 'Pick a rim and a tire height, then roll the wheel one turn: the valve traces its path and the ruler marks the distance. Every readout is exact, from the model; the picture is drawn to scale but never measured.'));
  draw();
  return root;
}

// ---------------------------------------------------------------- L2: the turning wheel
export function turningWheel(ctx) {
  const P = ctx.progress; let st = { wheel: '29', deg: 90, ...(P.getData('turning', {}) || {}) };
  const save = () => P.setData('turning', st, true), pad = el('div', { class: 'tr-pad' }), out = el('div', { class: 'tr-live', 'aria-live': 'polite' }), desc = el('div');
  const fmt = v => { const g = q(v).div(GAP); return `${S(q(v))}°` + (g.d === 1 ? ` (${S(g)} gap${g.eq(1) ? '' : 's'})` : ''); };
  const dl = dial({ label: 'Turn angle', min: 0, max: 360, step: Number(GAP), value: st.deg, format: fmt, onChange: v => { st.deg = v; save(); draw(); } });
  function draw() {
    const w = WHEELS[st.wheel], deg = q(st.deg), tire = arcLength(w.d, deg), rim = arcLength(w.rim, deg), major = q(360).sub(deg);
    put(pad, wheelSvg(w, { px: 320, valve: true, rot: Number(deg), sector: { deg: Number(deg), ring: 'disc' }, label: `${w.name}, turned ${S(deg)}° clockwise: the valve has moved from the top, and the shaded sector shows the angle.` }));
    put(out, tiles([['Wheel', `${w.name}, d = ${w.d} mm`], ['Angle turned', `${S(deg)}°`], ['Minor / major arc', Number(deg) <= 180 ? `${S(deg)}° / ${S(major)}°` : `${S(major)}° / ${S(deg)}°`],
      ['Arc on the tire (d = ' + w.d + ')', `${both(tire)} mm`, 'is-on'], [`Arc on the rim circle (d = ${w.rim})`, `${both(rim)} mm`], ['The bike rolls', `${R(tire.value)} mm`]]));
    put(desc, description(`${w.name} turns ${S(deg)}°, which is ${S(deg)} ÷ 360 = ${S(deg.div(360))} of a turn. The bike rolls that fraction of the circumference: (${S(deg)} ÷ 360) × ${w.d}π = ${PT(tire)} ≈ ${R(tire.value)} mm.`),
      table(['Value', 'Result'], [['Angle', `${S(deg)}°`], ['Fraction of a turn', S(deg.div(360))], ['Arc length on the tire (π form)', PT(tire)], ['Arc length on the tire', `${R(tire.value, 1)} mm`], ['Arc length on the rim circle', `${R(rim.value, 1)} mm`]]));
  }
  const go = v => () => { st.deg = v; dl.set(v); save(); draw(); };
  const root = el('div', null,
    presets('Turn presets', [button('Quarter turn', go(90), 'ls-btn--quiet'), button('Half turn (valve to the ground)', go(180), 'ls-btn--quiet'), button('120°', go(120), 'ls-btn--quiet'), button('One gap', go(Number(GAP)), 'ls-btn--quiet')]),
    segs('Same angle, other wheel', [{ label: 'The 29er', value: '29' }, { label: 'The 27.5', value: '27' }], st.wheel, v => { st.wheel = v; save(); draw(); }), dl.node, pad, out, desc,
    el('p', { class: 'ls-small' }, `Turn the wheel one gap (${S(GAP)}°) at a time with the arrow keys or the − and + buttons. Switch wheels: the same angle gives a shorter arc on the smaller wheel.`));
  draw();
  return root;
}

// ---------------------------------------------------------------- L3: the rim template
const MODES3 = [{ label: 'Angle at a hole', value: 'angle' }, { label: 'Triangle', value: 'triangle' }, { label: 'Quadrilateral', value: 'quad' }, { label: 'Central angle', value: 'central' }];
const DEFAULT3 = { angle: [16, 0, 8], triangle: [0, 8, 20], quad: [0, 6, 14, 24], central: [0, 4] };
export function rimTemplate(ctx) {
  const P = ctx.progress; let st = { mode: 'angle', pts: { ...DEFAULT3 }, octagon: false, ...(P.getData('template', {}) || {}) };
  const save = () => P.setData('template', st, true), pickers = el('div', { class: 'tr-pickers' }), pad = el('div', { class: 'tr-pad' }), out = el('div', { class: 'tr-live', 'aria-live': 'polite' }), desc = el('div');
  const names = { angle: ['Vertex hole', 'First hole', 'Second hole'], triangle: ['Hole A', 'Hole B', 'Hole C'], quad: ['Hole A', 'Hole B', 'Hole C', 'Hole D'], central: ['First hole', 'Second hole'] };
  const select = (label, value, onPick) => { const sid = uid('h'); const s = el('select', { id: sid, class: 'tr-select' }, Array.from({ length: HOLES }, (_, i) => el('option', { value: String(i) }, 'hole ' + i))); s.value = String(value); s.addEventListener('change', () => onPick(Number(s.value))); return el('div', { class: 'ls-field tr-field' }, el('label', { for: sid }, label), s); };
  function drawPickers() {
    const pts = st.pts[st.mode];
    put(pickers, pts.map((v, i) => select(names[st.mode][i], v, x => { st.pts[st.mode][i] = x; save(); draw(); })),
      st.mode === 'angle' ? button('Slide the vertex', slide, 'ls-btn--quiet') : null);
  }
  // Slide the vertex one hole at a time round the far side of the arc (the side it's on), skipping holes a and b: the angle never changes.
  function slide() {
    const [v, a, b] = st.pts.angle, ab = Number(arcBetween(HOLES, a, b)), inside = x => { const t = Number(arcBetween(HOLES, a, x)); return t > 0 && t < ab; };
    for (let k = 1; k < HOLES; k++) { const c = (v + k) % HOLES; if (c !== a && c !== b && inside(c) === inside(v)) { st.pts.angle[0] = c; break; } }
    save(); drawPickers(); draw();
  }
  const distinct = a => new Set(a).size === a.length;
  function draw() {
    const pts = st.pts[st.mode], kids = [];
    if (!distinct(pts)) { put(pad, wheelSvg(W29, { px: 360, numbers: true, marks: pts })); put(out, el('p', { class: 'ls-p' }, 'Pick different holes.')); put(desc); return; }
    let rows = [], lines = [], summary = '';
    if (st.mode === 'central') {
      const [a, b] = pts, minor = Number(arcBetween(HOLES, a, b)) <= 180 ? arcBetween(HOLES, a, b) : arcBetween(HOLES, b, a);
      lines = [['hub', a], ['hub', b]];
      rows = [['Arc the short way', `${S(minor.div(GAP))} gaps = ${S(minor)}°`], ['Central angle at the hub', `${S(minor)}°`, 'is-on']];
      summary = `The hub sees hole ${a} and hole ${b} ${S(minor)}° apart: the central angle equals its arc.`;
    } else if (st.mode === 'angle') {
      const [v, a, b] = pts, ang = inscribedAt(HOLES, v, a, b), arc = ang.mul(2);
      lines = [[v, a], [v, b]];
      rows = [['Vertex', `hole ${v}`], [`Arc between holes ${a} and ${b} (away from the vertex)`, `${S(arc.div(GAP))} gaps = ${S(arc)}°`], [`Angle at hole ${v}`, `½ × ${S(arc)} = ${S(ang)}°`, 'is-on']];
      summary = `The angle at hole ${v} to holes ${a} and ${b} cuts off an arc of ${S(arc)}° (the arc that doesn’t contain hole ${v}), so it measures half of that: ${S(ang)}°.`;
    } else {
      const k = pts.length, angs = pts.map((v, i) => inscribedAt(HOLES, v, pts[(i + k - 1) % k], pts[(i + 1) % k]));
      lines = pts.map((v, i) => [v, pts[(i + 1) % k]]);
      rows = pts.map((v, i) => [`Angle at hole ${v}`, `${S(angs[i])}°`]);
      if (k === 3) rows.push(['Sum', `${angs.map(S).join(' + ')} = ${S(angs.reduce((s, x) => s.add(x), q(0)))}°`, 'is-on']);
      else rows.push([`Opposite: holes ${pts[0]} and ${pts[2]}`, `${S(angs[0])} + ${S(angs[2])} = ${S(angs[0].add(angs[2]))}°`, 'is-on'], [`Opposite: holes ${pts[1]} and ${pts[3]}`, `${S(angs[1])} + ${S(angs[3])} = ${S(angs[1].add(angs[3]))}°`, 'is-on']);
      summary = `${k === 3 ? 'Triangle' : 'Quadrilateral'} ${pts.join('-')} is inscribed in the rim. Each angle is half the arc opposite it: ${pts.map((v, i) => `${S(angs[i])}° at hole ${v}`).join(', ')}.` + (k === 4 ? ' Opposite angles add to 180° when the corners go round the circle in order.' : '');
    }
    if (st.octagon) lines.push(...[0, 4, 8, 12, 16, 20, 24, 28].map((v, i, a) => [v, a[(i + 1) % 8], 'tr-chord--oct']));
    put(pad, wheelSvg(W29, { px: 380, numbers: true, marks: pts, lines, label: summary }));
    put(out, tiles(rows));
    put(desc, description(summary + (st.octagon ? ` The dotted octagon joins every 4th hole: each side spans a 45° arc, and each interior angle is ${S(inscribedAt(HOLES, 4, 0, 8))}°.` : '')), table(['Value', 'Result'], rows.map(r => [r[0], r[1]])));
  }
  const root = el('div', null,
    presets('Template presets', [button('Hole 16 to holes 0 and 8', () => { st.mode = 'angle'; st.pts.angle = [16, 0, 8]; save(); rebuild(); }, 'ls-btn--quiet'), button('Triangle 0-8-20', () => { st.mode = 'triangle'; st.pts.triangle = [0, 8, 20]; save(); rebuild(); }, 'ls-btn--quiet'),
      button('Quadrilateral 0-6-14-24', () => { st.mode = 'quad'; st.pts.quad = [0, 6, 14, 24]; save(); rebuild(); }, 'ls-btn--quiet'), button('Octagon on/off', () => { st.octagon = !st.octagon; save(); draw(); }, 'ls-btn--quiet', { 'aria-pressed': String(!!st.octagon) })]),
    el('div', { class: 'tr-modebox' }), pickers, pad, out, desc,
    el('p', { class: 'ls-small' }, 'Pick a vertex and two other holes (or three or four corners) with the menus. “Slide the vertex” moves it round the far side of the arc: the angle stays the same. Every value comes from the arcs, not from the picture.'));
  const modeBox = root.querySelector('.tr-modebox');
  function rebuild() { put(modeBox, segs('Template mode', MODES3, st.mode, v => { st.mode = v; save(); drawPickers(); draw(); })); drawPickers(); draw(); }
  rebuild();
  return root;
}

// ---------------------------------------------------------------- L4: the graphic planner
export function graphicPlanner(ctx) {
  const P = ctx.progress; let st = { wheel: '29', deg: 90, strips: false, ...(P.getData('planner', {}) || {}) };
  const save = () => P.setData('planner', st, true), pad = el('div', { class: 'tr-pad' }), out = el('div', { class: 'tr-live', 'aria-live': 'polite' }), desc = el('div');
  const dl = dial({ label: 'Graphic angle', min: 15, max: 360, step: 15, value: st.deg, format: v => `${v}°`, onChange: v => { st.deg = v; save(); draw(); } });
  function strips(w) {
    const n = 16, Rr = Number(w.rcm) * 10, half = Math.PI * Rr, wd = half + Rr * 0.4, ht = Rr * 1.3, kids = [];
    const sw = half / (n / 2);
    for (let i = 0; i < n; i++) { const up = i % 2 === 0, x = (i >> 1) * sw + (up ? 0 : sw / 2) + 20, yTop = 20, yBot = 20 + Rr; kids.push(svg('polygon', { points: up ? `${x},${yBot} ${x + sw / 2},${yTop} ${x + sw},${yBot}` : `${x},${yTop} ${x + sw / 2},${yBot} ${x + sw},${yTop}`, class: 'tr-strip' })); }
    kids.push(svg('text', { x: 20 + half / 2, y: 20 + Rr + 40, class: 'tr-num' }, `about ½C = πr long`), svg('text', { x: 6, y: 20 + Rr / 2, class: 'tr-num tr-num--start' }, 'r'));
    return svg('svg', { viewBox: `0 0 ${wd + 40} ${ht + 30}`, class: 'tr-draw tr-draw--strips', role: 'img', 'aria-label': speakNotation(`The disc cut into ${n} thin sectors and laid head to tail: a near-rectangle about πr long and r tall, so its area is about πr × r = πr².`) }, kids);
  }
  function draw() {
    const w = WHEELS[st.wheel], deg = q(st.deg), sec = { coef: w.band.coef.mul(deg).div(360), value: w.band.value * Number(deg) / 360 };
    put(pad, st.strips ? strips(w) : wheelSvg(w, { px: 320, holes: false, sector: { deg: Number(deg), ring: 'band' }, label: `${w.name} from the side: the band between the rim circle and the tire is the sidewall, and the shaded ${S(deg)}° sector of it is the graphic.` }));
    put(out, tiles([['Outer radius R', `${S(w.rcm)} cm`], ['Rim radius r', `${S(w.rimRcm)} cm`], ['Disc πR²', `${both(w.disc)} cm²`], ['Rim circle πr²', `${both(w.rimDisc)} cm²`],
      ['Band π(R² − r²)', `${both(w.band)} cm²`, 'is-on'], ['Graphic sector', `${S(deg)} ÷ 360 = ${S(deg.div(360))} of the band: ${both(sec)} cm²`, 'is-on']]));
    put(desc, description(`The band is the big circle minus the small one: π(${S(w.rcm)}² − ${S(w.rimRcm)}²) = ${PT(w.band)} ≈ ${R(w.band.value, 1)} cm². A ${S(deg)}° sector of it is ${S(deg)} ÷ 360 of that: ${PT(sec)} ≈ ${R(sec.value, 1)} cm².`),
      table(['Value', 'π form', 'cm²'], [['Disc', PT(w.disc), R(w.disc.value, 1)], ['Rim circle', PT(w.rimDisc), R(w.rimDisc.value, 1)], ['Band', PT(w.band), R(w.band.value, 1)], [`${S(deg)}° sector of the band`, PT(sec), R(sec.value, 1)]]));
  }
  const go = v => () => { st.deg = v; st.strips = false; dl.set(v); save(); draw(); };
  const root = el('div', null,
    presets('Graphic presets', [button('90° on the 29er', () => { st.wheel = '29'; go(90)(); rebuildSegs(); }, 'ls-btn--quiet'), button('45°', go(45), 'ls-btn--quiet'), button('Sector strips on/off', () => { st.strips = !st.strips; save(); draw(); }, 'ls-btn--quiet')]),
    el('div', { class: 'tr-segbox' }), dl.node, pad, out, desc,
    el('p', { class: 'ls-small' }, 'Pick a wheel and sweep the graphic’s sector in 15° steps with the arrow keys or the − and + buttons. “Sector strips” unrolls the disc into its near-rectangle. Every area is exact, from the model.'));
  const segBox = root.querySelector('.tr-segbox');
  function rebuildSegs() { put(segBox, segs('Wheel', [{ label: 'The 29er', value: '29' }, { label: 'The 27.5', value: '27' }], st.wheel, v => { st.wheel = v; save(); draw(); })); }
  rebuildSegs(); draw();
  return root;
}

// ---------------------------------------------------------------- L5: ground, wall and ledge
export function scenes(ctx) {
  const P = ctx.progress; let st = { scene: 'ground', wheel: '29', h: LEDGE, showP: false, ...(P.getData('scenes', {}) || {}) };
  const save = () => P.setData('scenes', st, true), pad = el('div', { class: 'tr-pad' }), out = el('div', { class: 'tr-live', 'aria-live': 'polite' }), desc = el('div'), ctl = el('div');
  const hS = slider({ label: 'Ledge height h', min: 20, max: 200, step: 10, value: st.h, unit: 'mm', onInput: v => { st.h = v; save(); draw(); } });
  const right = (x, y, dx, dy) => [svg('polyline', { points: `${x + 26 * dx},${y} ${x + 26 * dx},${y + 26 * dy} ${x},${y + 26 * dy}`, class: 'tr-right' }), svg('text', { x: x + 34 * dx, y: y + 48 * dy + (dy < 0 ? 0 : 10), class: 'tr-num tr-num--start' }, '90°')];
  function picture() {
    const w = st.scene === 'wall' || st.showP ? W27 : WHEELS[st.wheel], r = w.r, kids = [];
    if (st.scene === 'ground') {
      const ext = st.showP ? P_DIST + 120 : r + 160, L = 2 * ext, H = w.d + 120, cx = ext, fy = H - 60, cy = fy - r;
      kids.push(svg('line', { x1: 0, y1: fy, x2: L, y2: fy, class: 'tr-floor' }), svg('circle', { cx, cy, r, class: 'tr-tire' }), svg('circle', { cx, cy, r: w.rim / 2, class: 'tr-rim' }), svg('circle', { cx, cy, r: 18, class: 'tr-hub' }),
        svg('line', { x1: cx, y1: cy, x2: cx, y2: fy, class: 'tr-radius' }), svg('text', { x: cx + 16, y: cy + r / 2, class: 'tr-num tr-num--start' }, `r = ${r}`), svg('text', { x: cx - 10, y: fy + 40, class: 'tr-num' }, 'C'), svg('text', { x: cx - 30, y: cy - 10, class: 'tr-num' }, 'O'), ...right(cx, fy, 1, -1));
      if (st.showP) {   // P on the floor line, 370 from the hub: the tangent touches the tire at T
        const d = P_DIST, px = cx + Math.sqrt(d * d - (fy - cy) ** 2), py = fy, ang = Math.atan2(py - cy, px - cx), t = Math.acos(r / d), tx = cx + r * Math.cos(ang - t), ty = cy + r * Math.sin(ang - t);
        kids.push(svg('line', { x1: px, y1: py, x2: tx, y2: ty, class: 'tr-chord' }), svg('line', { x1: px, y1: py, x2: cx, y2: cy, class: 'tr-chord tr-chord--dash' }), svg('circle', { cx: px, cy: py, r: 10, class: 'tr-pt' }), svg('text', { x: px + 14, y: py - 14, class: 'tr-num tr-num--start' }, 'P'), svg('text', { x: tx + 10, y: ty - 10, class: 'tr-num tr-num--start' }, 'T'));
      }
      return svg('svg', { viewBox: `0 0 ${L} ${H}`, class: 'tr-draw tr-draw--scene', role: 'img', 'aria-label': speakNotation(`${w.name} on the floor: the floor is tangent to the tire at C, and the radius OC ⊥ floor, ${r} mm long.${st.showP ? ` P is ${P_DIST} mm from the hub, and its tangent PT is ${S(tangentLength(P_DIST, W27.r).coef)} mm.` : ''}`) }, kids);
    }
    if (st.scene === 'wall') {
      const L = w.d + 220, H = w.d + 160, wx = 60, fy = H - 60, cx = wx + r, cy = fy - r;
      kids.push(svg('line', { x1: 0, y1: fy, x2: L, y2: fy, class: 'tr-floor' }), svg('line', { x1: wx, y1: 0, x2: wx, y2: fy, class: 'tr-floor' }), svg('circle', { cx, cy, r, class: 'tr-tire' }), svg('circle', { cx, cy, r: w.rim / 2, class: 'tr-rim' }),
        svg('rect', { x: wx, y: cy, width: r, height: r, class: 'tr-square' }), ...right(cx, fy, -1, -1), ...right(wx, cy, 1, 1), svg('text', { x: wx + r / 2, y: fy + 40, class: 'tr-num' }, `${r} mm`), svg('text', { x: wx - 12, y: cy + r / 2, class: 'tr-num tr-num--end' }, `${r}`));
      return svg('svg', { viewBox: `0 0 ${L} ${H}`, class: 'tr-draw tr-draw--scene', role: 'img', 'aria-label': speakNotation(`The 27.5 against the shop wall, touching the floor and the wall. The two radii to the contact points and the two tangent segments from the corner make a square with ${r} mm sides.`) }, kids);
    }
    const h = st.h, x = edgeReach(r, h).value, L = w.d + 2 * 200, H = w.d + 140, cx = L / 2 - 80, fy = H - 60, cy = fy - r, ex = cx + x, ey = fy - h;
    kids.push(svg('line', { x1: 0, y1: fy, x2: L, y2: fy, class: 'tr-floor' }), svg('rect', { x: ex, y: ey, width: L - ex, height: h, class: 'tr-ledge' }), svg('circle', { cx, cy, r, class: 'tr-tire' }), svg('circle', { cx, cy, r: w.rim / 2, class: 'tr-rim' }),
      svg('line', { x1: cx, y1: cy - r, x2: cx, y2: fy, class: 'tr-chord tr-chord--dash' }), svg('line', { x1: cx - x, y1: ey, x2: ex, y2: ey, class: 'tr-chord' }), svg('circle', { cx: ex, cy: ey, r: 10, class: 'tr-pt' }),
      svg('text', { x: ex + 14, y: ey - 14, class: 'tr-num tr-num--start' }, 'E'), svg('text', { x: cx + x / 2, y: ey - 14, class: 'tr-num' }, `x ≈ ${R(x)}`), svg('text', { x: cx - 14, y: fy - h / 2, class: 'tr-num tr-num--end' }, `h = ${h}`), svg('text', { x: cx - 14, y: cy - r / 3, class: 'tr-num tr-num--end' }, `2r − h = ${w.d - h}`));
    return svg('svg', { viewBox: `0 0 ${L} ${H}`, class: 'tr-draw tr-draw--scene', role: 'img', 'aria-label': speakNotation(`${w.name} touching the floor at C and the top edge E of a ${h} mm square step. The vertical diameter through C is cut into ${h} and ${w.d - h}; the chord through E is cut in half, x each side: x² = ${h} × ${w.d - h}, so x ≈ ${R(x, 1)} mm.`) }, kids);
  }
  // The scene's controls are built only when the scene changes, so a pressed control stays in the page and keeps keyboard focus.
  const pText = () => (st.showP ? 'Hide point P' : `Show point P (${P_DIST} mm from the 27.5’s hub)`);
  const pBtn = button(pText(), () => { st.showP = !st.showP; save(); draw(); }, 'ls-btn--quiet');
  let ctlScene = null;
  function drawCtl() {
    pBtn.textContent = pText();
    if (ctlScene === st.scene) return;
    ctlScene = st.scene;
    put(ctl, st.scene === 'ledge' ? [segs('Wheel', [{ label: 'The 29er', value: '29' }, { label: 'The 27.5', value: '27' }], st.wheel, v => { st.wheel = v; save(); draw(); }), hS.node]
      : st.scene === 'ground' ? [segs('Wheel', [{ label: 'The 29er', value: '29' }, { label: 'The 27.5', value: '27' }], st.wheel, v => { st.wheel = v; st.showP = false; save(); draw(); }), pBtn] : null);
  }
  function draw() {
    drawCtl();
    put(pad, picture());
    let rows, text;
    if (st.scene === 'ground') {
      const w = st.showP ? W27 : WHEELS[st.wheel], t = tangentLength(P_DIST, W27.r);
      rows = [['Radius OC', `${w.r} mm`], ['OC and the floor', 'OC ⊥ floor: 90°', 'is-on'], ['Hub height', `${w.r} mm (one radius)`]];
      if (st.showP) rows.push(['P to the hub', `${P_DIST} mm`], ['Tangent PT = √(370² − 350²)', `${S(t.coef)} mm`, 'is-on'], ['Secant through the hub', `PA = ${P_DIST - W27.r}, PB = ${P_DIST + W27.r}: √(${P_DIST - W27.r} × ${P_DIST + W27.r}) = ${S(secantTangent(P_DIST - W27.r, P_DIST + W27.r).coef)}`]);
      text = `The floor is tangent to the tire at C, so the radius OC is perpendicular to it and the hub is ${w.r} mm up.` + (st.showP ? ` From P, ${P_DIST} mm from the hub, the radius to T meets the tangent at 90°, so PT = √(${P_DIST}² − ${W27.r}²) = ${S(t.coef)} mm.` : '');
    } else if (st.scene === 'wall') {
      rows = [['Radius', `${W27.r} mm`], ['Angles', 'at both contact points and the corner: 90°'], ['Tangent segments from the corner', `${W27.r} mm each (a square)`, 'is-on']];
      text = `Against the wall there are right angles at both contact points and at the corner, so the radii and the tangent segments make a square: both tangent segments are ${W27.r} mm.`;
    } else {
      const w = WHEELS[st.wheel], h = st.h, x = edgeReach(w.r, h), o = WHEELS[st.wheel === '29' ? '27' : '29'], xo = edgeReach(o.r, h);
      rows = [['r', `${w.r} mm`], ['h', `${h} mm`], ['2r − h', `${w.d - h} mm`], ['h(2r − h) = x²', S(h * (w.d - h))], ['x', `≈ ${R(x.value, 1)} mm`, 'is-on'], [`Both wheels at h = ${h}`, `29er ${R(edgeReach(W29.r, h).value, 1)} mm · 27.5 ${R(edgeReach(W27.r, h).value, 1)} mm`, 'is-on']];
      text = `${w.name} at a ${h} mm square step: x² = ${h} × ${w.d - h} = ${S(h * (w.d - h))}, so x ≈ ${R(x.value, 1)} mm; ${o.name} gives ≈ ${R(xo.value, 1)} mm. The bigger wheel meets the edge farther ahead of its contact point, so its path up the edge is less steep.`;
    }
    put(out, tiles(rows));
    put(desc, description(text), table(['Value', 'Result'], rows.map(r => [r[0], r[1]])));
  }
  const sceneBox = el('div');
  const root = el('div', null, sceneBox,
    presets('Scene presets', [button('Ledge h = 100', () => { st.scene = 'ledge'; st.h = LEDGE; hS.set(LEDGE); save(); rebuild(); }, 'ls-btn--quiet'), button(`P at ${P_DIST} mm`, () => { st.scene = 'ground'; st.showP = true; save(); rebuild(); }, 'ls-btn--quiet')]),
    ctl, pad, out, desc,
    el('p', { class: 'ls-small' }, 'Switch scenes with the tabs. On the ledge, step the height in 10 mm steps: x grows with the wheel’s radius. Every value comes from the model.'));
  function rebuild() { put(sceneBox, segs('Scene', [{ label: 'Ground', value: 'ground' }, { label: 'Wall', value: 'wall' }, { label: 'Ledge', value: 'ledge' }], st.scene, v => { st.scene = v; save(); draw(); })); draw(); }
  rebuild();
  return root;
}
