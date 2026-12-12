// Speed Without Pedals: the drawings and the interactives (spec B3, B5). Every
// number shown comes from the model (logic/model.js), never from the picture:
// positions are for drawing only, and no graded answer reads a drawn position.
// The art is the lab's own side-on line drawing of a fictional pump track (no
// photos); the rider is a simple figure. Heights are drawn taller than lengths
// so the 0.5 m rollers show, and every drawing says so in words. Signs are
// written with "+" and "−" and words, never shown by colour alone; work in and
// work out differ by position, label and outline (the kit's energybars.js).
// Controls work by keyboard (buttons, native sliders, typed boxes, radio
// groups, arrow keys on the Line 2 view). Controls are built once and only the
// display redraws, so focus stays put. Only the ledger's Run steps on a timer,
// and with reduced motion it jumps straight to the end. Settings are kept in
// the lab's progress (getData / setData) so the report can show which tools
// were used. Each tool states its model beside it (disclaimer 4).

import { el, svg, put, button, reducedMotion } from '../../lesson-kit/dom.js';
import { slider, segs } from '../../lesson-kit/controls.js';
import { energyChart, energyLedgerChart } from '../../lesson-kit/energybars.js';
import { say } from '../logic/questions.js';
import { G, M, MASS, CRR, H, L, NROLL, V0, PUSH, DECK, K, EFF, CLIMB, RACE, XCO, UCI_TALL, RIDERS, FRR, LOSS, MGH, PUMP, CREW, MODEL_LINE, MODEL_NOTE, PUMP_NOTE,
  work, ke, vOf, gpe, springE, rrForce, pumpWork, line2, rollerBars, rollerY, climbWork, climbRate, climbTime, foodEnergy, signOf, N, R } from '../logic/model.js';

// ---------------------------------------------------------------- shared bits
export const sym = (t, said) => el('span', null, el('span', { 'aria-hidden': 'true' }, t), el('span', { class: 'ls-sr' }, said));
export const voice = t => (typeof t === 'string' && say(t) !== t ? sym(t, say(t)) : t);
export const notes = (...ts) => el('div', { class: 'swp-notes' }, ts.map(t => el('p', { class: 'ls-small swp-note' }, voice(t))));
export const modelLine = () => el('p', { class: 'ls-small swp-model' }, el('b', null, 'Model: '), voice(MODEL_LINE));
export const table = (head, rows, caption) => el('div', { class: 'ls-table-wrap' }, el('table', { class: 'ls-table swp-table' }, caption ? el('caption', { class: 'ls-small' }, voice(caption)) : null,
  el('thead', null, el('tr', null, head.map(h => el('th', { scope: 'col' }, voice(h))))), el('tbody', null, rows.map(r => el('tr', null, r.map((c, i) => i ? el('td', { class: 'ms-mono' }, voice(String(c))) : el('th', { scope: 'row' }, voice(String(c)))))))));
const details = (summary, ...kids) => el('details', { class: 'ms-explain swp-desc' }, el('summary', null, summary), ...kids);
export const description = t => details('Describe the drawing in words', el('p', { class: 'ls-p' }, voice(t)));
const readout = items => el('dl', { class: 'swp-readout' }, items.map(([k, v]) => el('div', null, el('dt', null, voice(k)), el('dd', { class: 'ms-mono' }, voice(v)))));
const tool = (name, ...kids) => el('div', { class: 'swp-tool', role: 'group', 'aria-label': name }, ...kids);
const live = () => el('div', { class: 'swp-live ls-sr', 'aria-live': 'polite' });
const S = x => N(x);
const signed = x => (x > 1e-9 ? '+' : '') + S(Math.abs(x) < 1e-9 ? 0 : x);
const word = x => (Math.abs(x) < 1e-9 ? 'zero' : x > 0 ? 'positive' : 'negative');
const remember = (ctx, key, value) => { try { ctx.progress.setData(key, value); } catch (e) { /* storage full: the tool still works */ } };
const recall = (ctx, key, dflt) => { try { const v = ctx.progress.getData(key, null); return v && typeof v === 'object' ? { ...dflt, ...v } : dflt; } catch (e) { return dflt; } };
const preset = (label, onClick) => button(label, onClick, 'ls-btn--quiet swp-preset');
// A slider with a typed box beside it. The box takes exact values (a preset's 15.68 N); the slider shows the nearest step.
function sliderBox(o) {
  const box = el('input', { type: 'text', inputmode: 'decimal', class: 'ls-input swp-box', value: String(o.value), 'aria-label': o.label + ' (type a value)' });
  const s = slider({ ...o, onInput: v => { box.value = String(v); o.onInput(v); } });
  const out = s.node.querySelector('.ls-out');
  const exact = v => { s.set(v); box.value = String(v); out.textContent = String(v) + (o.unit ? ' ' + o.unit : ''); s.input.setAttribute('aria-valuetext', out.textContent); };
  box.addEventListener('change', () => { const raw = Number(String(box.value).replace('−', '-').replace(/[\s ]/g, '')); if (isFinite(raw)) { const v = +Math.min(o.max, Math.max(o.min, raw)).toFixed(4); exact(v); o.onInput(v); } else box.value = s.input.value; });
  return { node: el('div', { class: 'swp-sliderbox' }, s.node, box), set: exact };
}
function arrow(x1, y1, x2, y2, cls, head = 9) {
  const a = Math.atan2(y2 - y1, x2 - x1), Lh = Math.hypot(x2 - x1, y2 - y1);
  if (Lh < 1) return svg('g');
  const p = (r, t) => `${x2 - r * Math.cos(a - t)},${y2 - r * Math.sin(a - t)}`;
  return svg('g', { class: 'swp-arrow ' + (cls || '') }, svg('line', { x1, y1, x2: x2 - head * 0.7 * Math.cos(a), y2: y2 - head * 0.7 * Math.sin(a) }), svg('polygon', { points: `${x2},${y2} ${p(head, 0.45)} ${p(head, -0.45)}` }));
}
const plusArrow = (x, y, text = '+ along the track') => svg('g', { class: 'swp-plus' }, arrow(x, y, x + 46, y, 'swp-arrow--plus', 8), svg('text', { x, y: y - 8, class: 'swp-svg-small' }, text));
// A simple rider and bike, standing on the ground at (X, Y) in screen units.
function riderFig(X, Y, s = 1) {
  const r = 7 * s, w = 13 * s;
  return svg('g', { class: 'swp-rider' },
    svg('circle', { cx: X - w, cy: Y - r, r }), svg('circle', { cx: X + w, cy: Y - r, r }),
    svg('polyline', { points: `${X - w},${Y - r} ${X - 2 * s},${Y - r - 10 * s} ${X + w},${Y - r} ${X + 5 * s},${Y - r - 12 * s} ${X - 2 * s},${Y - r - 10 * s}`, class: 'swp-frame' }),
    svg('line', { x1: X - 2 * s, y1: Y - r - 10 * s, x2: X, y2: Y - r - 26 * s, class: 'swp-body' }), svg('line', { x1: X, y1: Y - r - 26 * s, x2: X + 8 * s, y2: Y - r - 14 * s, class: 'swp-body' }),
    svg('circle', { cx: X + 1 * s, cy: Y - r - 32 * s, r: 5 * s, class: 'swp-head' }));
}

// ---------------------------------------------------------------- Line 2 (side-on line art, metres; for drawing only)
// x along the track from the first valley; the start deck (1.2 m up) and its roll-in on the left, ten rollers to 80 m,
// a short flat and the start of the climb trail on the right. Heights drawn 6 times taller than lengths.
const X0 = -12, X1 = 94, VEX = 6;
export const groundY = x => (x <= -6 ? DECK : x < 0 ? DECK * (1 - Math.cos(Math.PI * (-x) / 6)) / 2 : x <= NROLL * L ? rollerY(x % L) : x <= 86 ? 0 : (x - 86) * 0.35);
export function lineArt(o = {}) {
  const Wd = 760, Ht = 200, pad = 16, sx = (Wd - 2 * pad) / (X1 - X0), X = x => pad + (x - X0) * sx, Y = y => Ht - 40 - y * sx * VEX;
  const pts = []; for (let x = X0; x <= X1 + 1e-9; x += 0.25) pts.push(`${X(x)},${Y(groundY(x))}`);
  const kids = [svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'swp-bg' }),
    svg('polygon', { points: `${X(X0)},${Ht} ${pts.join(' ')} ${X(X1)},${Ht}`, class: 'swp-dirt' }),
    svg('polyline', { points: pts.join(' '), class: 'swp-ground' }),
    svg('text', { x: X(X0) + 4, y: Y(DECK) - 8, class: 'swp-svg-small' }, `start deck, ${N(DECK)} m up`),
    svg('text', { x: X(40), y: Ht - 12, class: 'swp-svg-small swp-mid' }, `${CREW.line}: ${NROLL} rollers, ${N(H)} m tall, ${L} m crest to crest`),
    svg('text', { x: X(90), y: Y(groundY(92)) - 10, class: 'swp-svg-small swp-end' }, 'climb trail →')];
  for (let i = 1; i <= NROLL; i++) {
    const cx = (i - 1) * L + L / 2;
    kids.push(svg('text', { x: X(cx), y: Y(H) - 6, class: 'swp-svg-tiny swp-mid' + (o.hi === i ? ' swp-hi-text' : '') }, String(i)));
    if (o.hi === i) kids.push(svg('rect', { x: X(cx - L / 2), y: 10, width: L * sx, height: Ht - 50, class: 'swp-hi' }));
    if (o.stall === i) kids.push(svg('text', { x: X(cx), y: Y(H) - 22, class: 'swp-svg-label swp-mid' }, '✕ stalls'));
  }
  if (o.at !== undefined && o.at !== null) kids.push(riderFig(X(o.at), Y(groundY(o.at)), 0.8));
  kids.push(plusArrow(Wd - 150, 24));
  const label = o.label || `${CREW.line} at ${CREW.park}, side on: the start deck ${N(DECK)} m above the valleys with a roll-in, then ${NROLL} rollers, each ${N(H)} m tall and ${L} m crest to crest, then a short flat and the start of the climb trail.${o.at !== undefined && o.at !== null ? ` The rider is ${N(R(o.at, 1))} m along the line.` : ''}${o.stall ? ` The rider stalls on roller ${o.stall}.` : ''} Heights are drawn ${VEX} times taller than lengths.`;
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'swp-draw swp-draw--line', role: 'img', 'aria-label': say(label) }, kids);
}

// ================================================================ Lesson 1: the work bench
// A roller's face as a straight slope, valley to crest: its length and gravity's angle to the motion (for the presets).
const FACE = (() => { const d = Math.hypot(L / 2, H), a = Math.atan2(H, L / 2) * 180 / Math.PI; return { d: R(d, 3), up: R(90 + a, 2), down: R(90 - a, 2) }; })();
function rollerArrows(st) {
  const Wd = 520, Ht = 230, ox = 200, oy = 170, len = 150;
  const a = st.th * Math.PI / 180, fl = 50 + 100 * Math.sqrt(Math.min(1000, Math.max(0, st.F)) / 1000), fx = ox + fl * Math.cos(a), fy = oy - fl * Math.sin(a), shadow = fl * Math.cos(a);
  const pts = []; for (let x = -4; x <= 12; x += 0.25) pts.push(`${ox - 180 + (x + 4) * 22},${oy + 20 - rollerY(x < 0 ? x + L : x % L) * 60}`);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'swp-draw swp-draw--vec', role: 'img', 'aria-label': say(`A force of ${S(st.F)} N at ${st.th}° to the motion. The motion arrow points along the track (+). The force’s part along the motion, F cos θ, is ${S(st.F * Math.cos(a))} N${Math.abs(Math.cos(a)) < 1e-9 ? ', zero' : Math.cos(a) < 0 ? ', pointing backward' : ', pointing forward'}.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'swp-bg' }), svg('polyline', { points: pts.join(' '), class: 'swp-ground swp-ground--light' }),
    arrow(ox, oy, ox + len, oy, 'swp-arrow--motion'), svg('text', { x: ox + len, y: oy + 18, class: 'swp-svg-small swp-end' }, 'motion (+), d = ' + S(st.d) + ' m'),
    svg('line', { x1: ox, y1: oy - 4, x2: ox + shadow, y2: oy - 4, class: 'swp-shadow' }),
    arrow(ox, oy, fx, fy, 'swp-arrow--force'), svg('text', { x: fx + (Math.cos(a) >= 0 ? 6 : -6), y: fy - 6, class: 'swp-svg-label ' + (Math.cos(a) >= 0 ? '' : 'swp-end') }, `F = ${S(st.F)} N`),
    svg('text', { x: 16, y: 26, class: 'swp-svg-label' }, `θ = ${st.th}° between F and the motion`),
    svg('text', { x: ox + shadow / 2, y: oy + 36, class: 'swp-svg-small swp-mid' }, `F cos θ = ${S(st.F * Math.cos(a))} N (dashed)`),
    svg('circle', { cx: ox, cy: oy, r: 6, class: 'swp-dot' }));
}
export function workBench(ctx) {
  const st = recall(ctx, 'work', { F: 60, d: 30, th: 25 });
  const out = el('div', { class: 'swp-view' }), msg = live();
  let Fs, Ds, Ts;
  function draw() {
    const W = work(st.F, st.d, st.th), w = word(W);
    put(out, rollerArrows(st), readout([['W = F d cos θ', `${S(st.F)} × ${S(st.d)} × cos ${st.th}°`], ['Work', `${signed(W)} J`], ['Sign', w === 'zero' ? 'zero: the force is sideways to the motion' : w === 'positive' ? 'positive (+): the force helps the motion' : 'negative (−): the force works against the motion']]));
    msg.textContent = say(`Work ${signed(W)} J, ${w}.`);
    remember(ctx, 'work', st);
  }
  Fs = sliderBox({ label: 'Force F', min: 0, max: 1000, step: 5, value: st.F, unit: 'N', onInput: v => { st.F = v; draw(); } });
  Ds = sliderBox({ label: 'Distance d', min: 0, max: 30, step: 5, value: st.d, unit: 'm', onInput: v => { st.d = v; draw(); } });
  Ts = sliderBox({ label: 'Angle θ between the force and the motion', min: 0, max: 180, step: 5, value: st.th, unit: '°', onInput: v => { st.th = v; draw(); } });
  const set = (F, d, th) => { st.F = F; st.d = d; st.th = th; Fs.set(F); Ds.set(d); Ts.set(th); draw(); };
  const node = tool('Work bench',
    el('div', { class: 'swp-ctl-row' }, preset(`Rolling resistance (${S(FRR)} N, 10 m, 180°)`, () => set(R(FRR, 2), 10, 180)), preset(`Normal force (${S(M * G)} N, 90°)`, () => set(M * G, 10, 90)),
      preset(`Gravity up the face (${S(M * G)} N, ${S(FACE.d)} m, ${S(FACE.up)}°)`, () => set(M * G, FACE.d, FACE.up)), preset(`Gravity down the back (${S(FACE.down)}°)`, () => set(M * G, FACE.d, FACE.down)), preset('The 60 N push at 25°', () => set(60, 30, 25))),
    el('div', { class: 'swp-ctl-grid' }, Fs.node, Ds.node, Ts.node), out, msg,
    el('p', { class: 'ls-small' }, voice(`The gravity presets treat a face as a straight slope from valley to crest: ${S(FACE.d)} m long, rising ${N(H)} m, so gravity is at ${S(FACE.up)}° to the motion going up and ${S(FACE.down)}° coming down. That gives about ∓${S(MGH)} J, the same as ∓mgh: gravity’s work depends only on the height, whatever the shape.`)),
    modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}

// ================================================================ Lesson 2: the energy bench
const ZERO = { valley: 0, deck: DECK, crest: null };
function twoRollers(st) {
  const Wd = 640, Ht = 220, pad = 24, sx = (Wd - 2 * pad) / (2 * L + 2), VX = 10, X = x => pad + (x + 1) * sx, Y = y => Ht - 50 - y * sx * VX / 4;
  const hz = st.zero === 'crest' ? st.h : ZERO[st.zero], pts = []; for (let x = -1; x <= 2 * L + 1 + 1e-9; x += 0.1) pts.push(`${X(x)},${Y(rollerY(((x % L) + L) % L, st.h))}`);
  const hy = rollerY(st.x % L, st.h);
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'swp-draw swp-draw--two', role: 'img', 'aria-label': say(`Two ${N(st.h)} m rollers, side on. The rider is ${N(st.x)} m along, ${N(R(hy, 2))} m above the valley. The zero level is at the ${st.zero === 'deck' ? 'start deck, ' + N(DECK) + ' m above the valleys' : st.zero}. Heights are drawn ${N(VX / 4)} times taller than lengths.`) },
    svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'swp-bg' }), svg('polygon', { points: `${X(-1)},${Ht} ${pts.join(' ')} ${X(2 * L + 1)},${Ht}`, class: 'swp-dirt' }), svg('polyline', { points: pts.join(' '), class: 'swp-ground' }),
    svg('line', { x1: pad, y1: Y(hz), x2: Wd - pad, y2: Y(hz), class: 'swp-zero' }), svg('text', { x: pad + 4, y: Y(hz) + 16, class: 'swp-svg-label' }, `zero level (${st.zero}), h = 0`),
    riderFig(X(st.x), Y(hy), 1));
}
export function energyBench(ctx) {
  const st = recall(ctx, 'energy', { x: 4, v: V0, zero: 'valley', mm: 20, h: H });
  const out = el('div', { class: 'swp-view' }), msg = live();
  let Xs, Vs, Cs, zSeg, hSeg;
  function draw() {
    const hy = rollerY(st.x % L, st.h), hz = st.zero === 'crest' ? st.h : ZERO[st.zero], K1 = ke(M, st.v), U = gpe(M, hy - hz), E = springE(K, st.mm / 1000);
    put(out, twoRollers(st), readout([['Height above the valley', `${S(R(hy, 3))} m`], ['Height above the zero', `${signed(R(hy - hz, 3))} m`], ['KE = ½mv²', `${S(K1)} J`], ['GPE = mgh', `${signed(U)} J`], ['Spring ½kx²', `${S(E)} J`]]),
      energyChart([{ title: 'Now', bars: [{ label: 'KE', J: K1, kind: 'before' }, { label: 'GPE', J: U, kind: 'before' }, { label: 'spring', J: E, kind: 'before' }] }], { title: 'Energy now (J)', label: `The rider at ${S(st.v)} m/s, ${S(R(hy - hz, 2))} m from the zero level, spring squeezed ${st.mm} mm.` }));
    msg.textContent = say(`KE ${S(K1)} J, GPE ${signed(U)} J, spring ${S(E)} J.`);
    remember(ctx, 'energy', st);
  }
  Xs = sliderBox({ label: 'The rider’s position along two rollers', min: 0, max: 2 * L, step: 0.5, value: st.x, unit: 'm', onInput: v => { st.x = v; draw(); } });
  Vs = sliderBox({ label: 'Speed', min: 0, max: 12, step: 0.1, value: st.v, unit: 'm/s', onInput: v => { st.v = v; draw(); } });
  Cs = sliderBox({ label: 'Spring compression', min: 0, max: 40, step: 1, value: st.mm, unit: 'mm', onInput: v => { st.mm = v; draw(); } });
  zSeg = segs('Zero level', [{ label: 'Valley', value: 'valley' }, { label: `Start deck (${N(DECK)} m)`, value: 'deck' }, { label: 'Crest', value: 'crest' }], st.zero, v => { st.zero = v; draw(); });
  hSeg = segs('Roller height', [{ label: `${N(H)} m (Line 2)`, value: H }, { label: `${N(UCI_TALL)} m (UCI: rollers up to at least 80 cm, F4)`, value: UCI_TALL }], st.h, v => { st.h = v; draw(); });
  const set = (o) => { Object.assign(st, o); Xs.set(st.x); Vs.set(st.v); Cs.set(st.mm); hSeg.querySelectorAll('[role=radio]').forEach((b, i) => b.setAttribute('aria-checked', String((i === 0) === (st.h === H)))); draw(); };
  const node = tool('Energy bench',
    el('div', { class: 'swp-ctl-row' }, preset(`The 2024 race speed (${S(RACE.d / RACE.men)} m/s)`, () => set({ v: R(RACE.d / RACE.men, 1) })), preset('The test rider at 6.0 m/s', () => set({ v: V0, h: H })), preset(`A ${N(UCI_TALL)} m UCI roller, on its crest`, () => set({ h: UCI_TALL, x: L / 2 }))),
    el('div', { class: 'swp-ctl-grid' }, Xs.node, Vs.node, Cs.node, el('div', { class: 'swp-field' }, zSeg, hSeg)), out, msg,
    el('p', { class: 'ls-small' }, voice('Speed and position are separate controls here, so you can look at each form of energy on its own. Lesson 3 links them.')),
    modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}

// ================================================================ Lesson 3: the Line 2 ledger
export function ledgerBench(ctx) {
  const st = recall(ctx, 'ledger', { pump: false, v0: V0, crr: CRR, valley: PUSH.valley, crest: PUSH.crest, stroke: PUSH.stroke, at: 1 });
  const out = el('div', { class: 'swp-view' }), msg = live();
  let timer = null;
  const model = () => line2({ v0: st.v0, crr: st.crr, pumpJ: st.pump ? Math.max(0, pumpWork(st.valley, st.crest, st.stroke)) : 0 });
  function draw() {
    const Lg = model(), n = Lg.rows.length, last = Lg.stopped ? n + 1 : n;
    st.at = Math.max(1, Math.min(st.at, Math.max(1, last)));
    const row = Lg.rows[st.at - 1], stalledHere = !row && Lg.stopped === st.at, pumpJ = st.pump ? pumpWork(st.valley, st.crest, st.stroke) : 0;
    const status = Lg.stopped ? `Stalls on roller ${Lg.stopped}: it clears ${n} crest${n === 1 ? '' : 's'}.` : `Clears all ${NROLL} rollers and leaves at ${S(Lg.rows[n - 1].vValley)} m/s (entered at ${S(st.v0)} m/s).`;
    const atX = row ? st.at * L : (st.at - 1) * L + L / 4;
    put(out, lineArt({ at: Math.min(atX, NROLL * L), hi: st.at, stall: Lg.stopped }),
      el('p', { class: 'swp-status' }, el('b', null, voice(status))),
      readout([['Pump work per roller', st.pump ? `(${S(st.valley)} − ${S(st.crest)}) × ${S(st.stroke)} = ${signed(pumpJ)} J` : 'coasting: 0 J'], ['Loss per roller', `${S(st.crr)} × ${M} × ${N(G)} × ${L} = ${S(Lg.loss)} J`],
        ['Roller', `${st.at} of ${NROLL}`], ['Heat so far', row ? `${S(row.heat)} J` : '—'], ['Legs so far', row ? `${S(row.legs)} J` : '—']]),
      row ? energyLedgerChart(rollerBars(row), { title: `Roller ${st.at}: valley to valley (J)`, label: `Roller ${st.at}.`, scaleTo: Lg.start + 200 })
        : el('p', { class: 'ls-p' }, voice(stalledHere ? `Roller ${st.at}: the rider reaches the face with ${S(Lg.rows.length ? Lg.rows[n - 1].keValley : Lg.start)} J of KE, but the crest needs ${S(Lg.rise + Lg.half)} J (GPE ${S(Lg.rise)} J + ${S(Lg.half)} J lost on the way up). They stall and roll back.` : '')),
      row ? el('p', { class: 'ls-small' }, voice(`Before ${S(row.keBefore)} J (${S(row.vBefore)} m/s) ${row.pump > 0 ? `+ ${S(row.pump)} J legs ` : ''}− ${S(row.loss)} J heat = after ${S(row.keValley)} J (${S(row.vValley)} m/s). At the crest: ${S(row.vCrest)} m/s. Gravity takes ${S(MGH)} J up the face and gives it back down the back.`)) : null,
      details('Show every roller as a table', table(['Roller', 'Crest speed', 'Valley speed after', 'Heat so far', 'Legs so far'], [...Lg.rows.map(r => [r.roller, `${S(r.vCrest)} m/s`, `${S(r.vValley)} m/s`, `${S(r.heat)} J`, `${S(r.legs)} J`]), ...(Lg.stopped ? [[Lg.stopped, 'stalls', '—', '—', '—']] : [])], 'Line 2, roller by roller, from the model')));
    msg.textContent = say(`Roller ${st.at}. ${status}`);
    remember(ctx, 'ledger', st);
  }
  const stop = () => { if (timer) { clearTimeout(timer); timer = null; runB.textContent = 'Run'; } };
  const step = d => { stop(); st.at += d; draw(); };
  const run = () => {
    if (timer) { stop(); return; }
    const Lg = model(), last = Lg.stopped || Lg.rows.length;
    if (reducedMotion()) { st.at = last; draw(); return; }
    st.at = 1; draw(); runB.textContent = 'Stop';
    const tick = () => { if (!node.isConnected || st.at >= last) { stop(); return; } st.at++; draw(); timer = setTimeout(tick, 700); };
    timer = setTimeout(tick, 700);
  };
  const pumpSeg = segs('Pump', [{ label: 'Coast', value: false }, { label: 'Pump', value: true }], st.pump, v => { stop(); st.pump = v; st.at = 1; draw(); });
  const V = sliderBox({ label: 'Entry speed', min: 4, max: 8, step: 0.1, value: st.v0, unit: 'm/s', onInput: v => { stop(); st.v0 = v; draw(); } });
  const C = sliderBox({ label: 'C_rr (0.02 is about the measured off-road value, F13)', min: 0.01, max: 0.03, step: 0.001, value: st.crr, unit: '', onInput: v => { stop(); st.crr = v; draw(); } });
  const Pv = sliderBox({ label: 'Valley push (fictional)', min: 400, max: 1500, step: 1, value: st.valley, unit: 'N', onInput: v => { stop(); st.valley = v; draw(); } });
  const Pc = sliderBox({ label: 'Crest push (fictional)', min: 400, max: 1500, step: 1, value: st.crest, unit: 'N', onInput: v => { stop(); st.crest = v; draw(); } });
  const Ps = sliderBox({ label: 'Stroke', min: 0.1, max: 0.4, step: 0.01, value: st.stroke, unit: 'm', onInput: v => { stop(); st.stroke = v; draw(); } });
  const markPump = on => pumpSeg.querySelectorAll('[role=radio]').forEach((b, i) => { b.setAttribute('aria-checked', String((i === 1) === on)); b.tabIndex = (i === 1) === on ? 0 : -1; });
  const set = o => { stop(); Object.assign(st, { at: 1 }, o); V.set(st.v0); C.set(st.crr); Pv.set(st.valley); Pc.set(st.crest); Ps.set(st.stroke); markPump(st.pump); draw(); };
  const runB = button('Run', run, 'ls-btn--primary swp-preset');
  const view = el('div', { class: 'swp-stepper', tabindex: '0', role: 'group', 'aria-label': 'Line 2: use the left and right arrow keys to step through the rollers' });
  view.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  view.appendChild(out);
  const node = tool('Line 2 ledger',
    el('div', { class: 'swp-ctl-row' }, preset(`Coast at ${N(V0)}.0 m/s`, () => set({ pump: false, v0: V0, crr: CRR })), preset(`Pump ${N(PUMP)} J per roller`, () => set({ pump: true, v0: V0, crr: CRR, valley: PUSH.valley, crest: PUSH.crest, stroke: PUSH.stroke })),
      preset(`Break-even (${S(LOSS)} J per roller)`, () => set({ pump: true, v0: V0, crr: CRR, valley: PUSH.crest + Math.round(LOSS / 0.32), crest: PUSH.crest, stroke: 0.32 }))),
    el('div', { class: 'swp-ctl-grid' }, el('div', { class: 'swp-field' }, pumpSeg), V.node, C.node, Pv.node, Pc.node, Ps.node),
    el('div', { class: 'swp-ctl-row' }, button('← Previous roller', () => step(-1), 'ls-btn--quiet swp-preset'), button('Next roller →', () => step(1), 'ls-btn--quiet swp-preset'), runB),
    view, msg, modelLine(), notes(MODEL_NOTE, PUMP_NOTE));
  draw();
  return node;
}

// ================================================================ Lesson 4: the climb bench
function wkgBar(wkg) {
  const Wd = 640, Ht = 110, x0 = 20, max = 6, X = v => x0 + Math.min(v, max) / max * (Wd - 2 * x0);
  const kids = [svg('rect', { x: 0, y: 0, width: Wd, height: Ht, class: 'swp-bg' }), svg('rect', { x: X(0), y: 50, width: Math.max(1, X(wkg) - X(0)), height: 22, class: 'swp-bar' }),
    svg('text', { x: Math.min(X(wkg) + 6, Wd - 130), y: 66, class: 'swp-svg-label' }, `${S(wkg)} W/kg`)];
  for (let v = 0; v <= max; v++) kids.push(svg('line', { x1: X(v), y1: 76, x2: X(v), y2: 82, class: 'swp-tick' }), svg('text', { x: X(v), y: 96, class: 'swp-svg-small swp-mid' }, `${v}`));
  kids.push(svg('line', { x1: X(XCO.wkg), y1: 18, x2: X(XCO.wkg), y2: 82, class: 'swp-ref' }), svg('text', { x: X(XCO.wkg) + 4, y: 16, class: 'swp-svg-small' }, `${XCO.wkg} W/kg: a race average from one study (F9)`));
  return svg('svg', { viewBox: `0 0 ${Wd} ${Ht}`, class: 'swp-draw swp-draw--bars', role: 'img', 'aria-label': say(`Power-to-weight: ${S(wkg)} W/kg, on a scale from 0 to ${max}. A dashed line marks ${XCO.wkg} W/kg, a race average from one study (F9).`) }, kids);
}
export function climbBench(ctx) {
  const st = recall(ctx, 'climb', { rider: MASS.rider, bike: MASS.bike, P: 156.8, h: CLIMB.h, eff: EFF * 100 });
  const out = el('div', { class: 'swp-view' }), msg = live();
  function draw() {
    const m = st.rider + st.bike, W = climbWork(m, st.h), rate = climbRate(st.P, m), t = climbTime(m, st.h, st.P), wkg = st.P / st.rider, food = foodEnergy(W, st.eff / 100);
    put(out, readout([['Rider + bike', `${S(m)} kg`], ['Work mgh', `${S(W)} J`], ['Climbing rate P ÷ (mg)', `${S(rate)} m/s up`], ['Time to the top', `${S(t)} s (${S(t / 60)} min)`], ['Power-to-weight', `${S(wkg)} W/kg`], ['Food energy (work ÷ efficiency)', `${S(food / 1000)} kJ`]]),
      wkgBar(wkg));
    msg.textContent = say(`${S(st.P)} W lifts ${S(m)} kg at ${S(rate)} m/s: ${S(t)} s for ${S(st.h)} m; ${S(wkg)} W/kg.`);
    remember(ctx, 'climb', st);
  }
  const Rm = sliderBox({ label: 'Rider mass', min: 45, max: 100, step: 0.5, value: st.rider, unit: 'kg', onInput: v => { st.rider = v; draw(); } });
  const Bm = sliderBox({ label: 'Bike mass (fictional)', min: 8, max: 20, step: 0.5, value: st.bike, unit: 'kg', onInput: v => { st.bike = v; draw(); } });
  const Pw = sliderBox({ label: 'Power', min: 50, max: 400, step: 0.1, value: st.P, unit: 'W', onInput: v => { st.P = v; draw(); } });
  const Hc = sliderBox({ label: 'Climb height', min: 10, max: 150, step: 1, value: st.h, unit: 'm', onInput: v => { st.h = v; draw(); } });
  const Ef = sliderBox({ label: 'Efficiency (20% is the textbook’s value for cycling, F11)', min: 15, max: 25, step: 1, value: st.eff, unit: '%', onInput: v => { st.eff = v; draw(); } });
  const set = o => { Object.assign(st, o); Rm.set(st.rider); Bm.set(st.bike); Pw.set(st.P); Hc.set(st.h); Ef.set(st.eff); draw(); };
  const node = tool('Climb bench',
    el('div', { class: 'swp-ctl-row' }, preset(`The test rider (${MASS.rider} + ${MASS.bike} kg, 156.8 W, ${CLIMB.h} m)`, () => set({ rider: MASS.rider, bike: MASS.bike, P: 156.8, h: CLIMB.h })),
      preset(`Rider A (${RIDERS.A.rider} kg, ${RIDERS.A.P} W)`, () => set({ rider: RIDERS.A.rider, bike: RIDERS.A.bike, P: RIDERS.A.P })), preset(`Rider B (${RIDERS.B.rider} kg, ${RIDERS.B.P} W)`, () => set({ rider: RIDERS.B.rider, bike: RIDERS.B.bike, P: RIDERS.B.P })),
      preset(`The XCO lap’s ${XCO.climb} m climb (F9: ${XCO.mass} kg, ${XCO.P} W)`, () => set({ rider: XCO.mass, P: XCO.P, h: XCO.climb }))),
    el('div', { class: 'swp-ctl-grid' }, Rm.node, Bm.node, Pw.node, Hc.node, Ef.node), out, msg,
    el('p', { class: 'ls-small' }, voice('The XCO preset uses F9’s average power and body mass; its bike mass is the lab’s fictional 14 kg. The climb ignores rolling resistance and drag, so real climbs take more.')),
    modelLine(), notes(MODEL_NOTE));
  draw();
  return node;
}
