// The ruler, protractor and compass (PRD §5C; Phase 4 of product-specs/whiteboardPlan.md):
// interactive instruments laid over the board, not pictures.
//
// - They sit on an SVG layer above the drawing, in scene units, so they pan and zoom
//   with it (update() after every scroll or zoom). On a member's own board they're
//   that person's tools, not saved. What they draw is ordinary drawing (lines, arcs,
//   circles, labels), saved and shared like any other.
// - In a live session they're shared (setShared): everyone sees the same ruler,
//   protractor and compass, where they are, as they move. Anyone who can draw moves
//   them; with drawing off they can be watched but not moved. Their positions travel
//   in the session's shared document (live-ui.js), checked on arrival (geometry.js
//   cleanInstrument), so someone joining late, or back from a dropped connection,
//   sees them where they are.
// - Ruler: drag it to move; turn it with the round handle (it pivots on 0); drag along
//   the orange strip on its edge to draw a line, its length shown in grid units.
// - Protractor: drag it to move; turn it with its handle; drag the arm's knob to read
//   an angle; "Draw angle" draws it (two rays, an arc and the size).
// - Compass: drag the pin to move it; drag the ↔ handle to set the width (radius) and
//   direction; drag the pencil (orange) round the pin to draw an arc; "Circle" draws
//   a full one.
// - Keyboard: each instrument is focusable. Arrows move it (Shift: further); [ and ]
//   turn it (or swing the compass); - and + change the protractor's angle or the
//   compass's width; Enter draws (the angle, or a circle); Escape puts it away.
// - When drawing is off (view only), they still measure on a board of one's own; they just don't draw.
// The math (edges, readings, arcs, snapping) is in geometry.js.

import { INSTRUMENT_KINDS, cleanInstrument, RULER, PROTRACTOR, onEdge, rulerTicks, protractorTicks, protractorReading, angleOf, polar, dist, snapAngle, snapUnits, arcPoints, sweepTo, fmtNum, DEG, norm360 } from './geometry.js';
import { UNIT } from './paper.js';

const NS = 'http://www.w3.org/2000/svg';
function s(tag, attrs = {}, ...kids) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) if (v !== null && v !== undefined && v !== false) n.setAttribute(k, v === true ? '' : String(v));
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return n;
}
const set = (n, attrs) => { for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v)); };
const r2 = n => Math.round(n * 100) / 100;
export const NAMES = { ruler: 'Ruler', protractor: 'Protractor', compass: 'Compass' };

// board: the element the layer covers; getApi(): the drawing engine; canDraw(): may this person draw now?
// draw(skeletons, label): add drawing to the page; say(text, tone): a status message; onChange(): the set of instruments changed.
export function createInstruments({ board, getApi, canDraw, draw, say, onChange = () => {} }) {
  const svg = s('svg', { class: 'mwb-inst', 'data-mwb-own-escape': '' });
  const world = s('g');
  svg.appendChild(world);
  board.appendChild(svg);
  const open = new Map();                 // kind -> { g, state, render(), focus() }
  // Live sharing (setShared): adapter = { read() -> { kind: state }, write(kind, state | null), subscribe(fn) -> unsubscribe, canMove() }.
  let shared = null, unsubscribe = null, dragging = null;
  const movable = () => !shared || shared.canMove();
  const lockedSay = () => say('Drawing is off for now, so the instruments can be watched but not moved.', 'warn');
  const sendAt = new Map(), sendTimers = new Map(), sentSig = new Map();
  // Tell the others where an instrument is now: at most every 50 ms while it moves, and its last position always.
  function publish(kind, now = false) {
    if (!shared || !movable() || !open.has(kind)) return;
    clearTimeout(sendTimers.get(kind));
    const go = () => {
      sendTimers.delete(kind); sendAt.set(kind, Date.now());
      const inst = open.get(kind), st = inst && cleanInstrument(kind, inst.state), sig = JSON.stringify(st);
      if (inst && shared && sig !== sentSig.get(kind)) { sentSig.set(kind, sig); shared.write(kind, st); }      // unchanged (drawing along the ruler): nothing to send
    };
    const wait = (sendAt.get(kind) || 0) + 50 - Date.now();
    if (now || wait <= 0) go(); else sendTimers.set(kind, setTimeout(go, wait));
  }
  const kindOf = el => { const k = el.closest('[data-kind]'); return k ? k.getAttribute('data-kind') : null; };

  const view = () => { const a = getApi().getAppState(); return { z: a.zoom.value, sx: a.scrollX, sy: a.scrollY, w: a.width, h: a.height }; };
  const toScene = e => { const r = svg.getBoundingClientRect(), v = view(); return { x: (e.clientX - r.left) / v.z - v.sx, y: (e.clientY - r.top) / v.z - v.sy }; };
  const centre = () => { const v = view(); return { x: -v.sx + v.w / 2 / v.z, y: -v.sy + v.h / 2 / v.z }; };
  function update() {
    if (!getApi()) return;
    const v = view();
    set(world, { transform: `scale(${v.z}) translate(${r2(v.sx)} ${r2(v.sy)})` });
  }
  // Drag helper: start/move/end get scene points; the element keeps the pointer until it's let go.
  function drag(el, { start, move, end }) {
    el.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault(); e.stopPropagation();
      if (!movable()) { lockedSay(); return; }
      const kind = kindOf(el);
      el.setPointerCapture(e.pointerId);
      dragging = kind;
      const ctx = start(toScene(e), e) || {};
      const mv = ev => { ev.preventDefault(); move && move(toScene(ev), ctx, ev); publish(kind); };
      const up = ev => {
        el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        dragging = null;
        end && end(toScene(ev), ctx, ev.type === 'pointercancel');
        publish(kind, true);
      };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }
  const noDraw = () => { say('Drawing is off here, so the instruments only measure.', 'warn'); };
  const closeBtn = (x, y, kind) => {
    const b = s('g', { class: 'mwb-inst-btn', transform: `translate(${x} ${y})`, role: 'button', 'aria-label': 'Put the ' + NAMES[kind].toLowerCase() + ' away' },
      s('circle', { r: 11 }), s('path', { d: 'M-4-4L4 4M4-4L-4 4', class: 'mwb-inst-x' }));
    b.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); });
    b.addEventListener('click', e => { e.stopPropagation(); if (!movable()) { lockedSay(); return; } toggle(kind, false); });
    return b;
  };
  const pill = (x, y, w, label, onClick) => {
    const b = s('g', { class: 'mwb-inst-btn mwb-inst-pill', transform: `translate(${x} ${y})`, role: 'button', 'aria-label': label },
      s('rect', { x: 0, y: 0, width: w, height: 22, rx: 11 }), s('text', { x: w / 2, y: 15, 'text-anchor': 'middle' }, label));
    b.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); });
    b.addEventListener('click', e => { e.stopPropagation(); onClick(); });
    return b;
  };
  // Arrow-key moves in screen directions; Shift moves five grid squares.
  const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  function baseKeys(e, st, kind, extra) {
    const d = ARROWS[e.key], step = e.shiftKey ? 5 * UNIT : UNIT / 2;
    if (d) { st.x += d[0] * step; st.y += d[1] * step; return true; }
    if (e.key === 'Escape' || e.key === 'Delete' || e.key === 'Backspace') { toggle(kind, false); return 'gone'; }
    return extra(e, e.shiftKey ? 15 : 1);
  }
  function focusable(g, kind, st, render, extra) {
    g.setAttribute('tabindex', '0');
    const SHIFTED = { '{': '[', '}': ']', '_': '-', '+': '=' };     // with Shift held, [ ] - = arrive as { } _ +
    g.addEventListener('keydown', ev => {
      const e = SHIFTED[ev.key] ? { key: SHIFTED[ev.key], shiftKey: ev.shiftKey } : ev;
      if (!movable()) { if (ARROWS[e.key] || /^(Escape|Delete|Backspace|Enter|\[|\]|-|=)$/.test(e.key)) { ev.preventDefault(); ev.stopPropagation(); lockedSay(); } return; }
      const r = baseKeys(e, st, kind, extra);
      if (!r) return;
      ev.preventDefault(); ev.stopPropagation();
      if (r !== 'gone') { render(); publish(kind); }
    });
  }

  // ------------------------------------------------------------ ruler
  function makeRuler(init) {
    const c = centre(), L = RULER.length, D = RULER.depth;
    const st = { x: c.x - L / 2, y: c.y, angle: 0, ...init, length: L };
    const g = s('g', { class: 'mwb-inst-ruler', role: 'group', 'aria-label': 'Ruler, 15 units. Arrow keys move it; [ and ] turn it; Escape puts it away.' });
    const body = s('rect', { class: 'mwb-inst-body', x: 0, y: 0, width: L, height: D, rx: 4 });
    const strip = s('rect', { class: 'mwb-inst-strip', x: 0, y: -16, width: L, height: 16 });
    const ticks = rulerTicks(L).map(t => [s('line', { class: 'mwb-inst-tick', x1: t.at, y1: 0, x2: t.at, y2: t.whole ? 14 : 8 }),
      t.label !== null ? s('text', { class: 'mwb-inst-num', x: t.at, y: 27, 'text-anchor': 'middle' }, t.label) : null]);
    const unitTag = s('text', { class: 'mwb-inst-unit', x: 8, y: D - 9 }, 'grid units');
    const knob = s('g', { class: 'mwb-inst-knob', transform: `translate(${L + 18} ${D / 2})` }, s('circle', { r: 12 }), s('path', { d: 'M-5 2a5 5 0 1 0 2-6M-3-4h-3v-3', class: 'mwb-inst-x' }));
    const readout = s('text', { class: 'mwb-inst-read', x: L / 2, y: D + 22, 'text-anchor': 'middle' });
    const preview = s('line', { class: 'mwb-inst-preview', visibility: 'hidden' });
    const outer = s('g', null, preview);
    g.append(body, strip, ...ticks.flat().filter(Boolean), unitTag, knob, readout, closeBtn(-18, D / 2, 'ruler'));
    const wrap = s('g', { 'data-kind': 'ruler' }, g, outer);
    function render() {
      st.angle = norm360(st.angle);
      set(g, { transform: `translate(${r2(st.x)} ${r2(st.y)}) rotate(${-st.angle})` });
    }
    drag(body, { start: p => ({ dx: st.x - p.x, dy: st.y - p.y }), move: (p, k) => { st.x = p.x + k.dx; st.y = p.y + k.dy; render(); } });
    const handleAt = -Math.atan2(D / 2, L + 18) / DEG;
    drag(knob, {
      start: () => ({}),
      move: p => { st.angle = snapAngle(angleOf(st, p) - handleAt); readout.textContent = fmtNum(st.angle) + '°'; render(); },
      end: () => { readout.textContent = ''; }
    });
    const along = p => { const e = onEdge(st, p), t = Math.min(L, snapUnits(e.t) * UNIT); return { t, ...polar(st, t, st.angle) }; };
    drag(strip, {
      start: p => ({ a: along(p) }),
      move: (p, k) => {
        k.b = along(p);
        set(preview, { x1: r2(k.a.x), y1: r2(k.a.y), x2: r2(k.b.x), y2: r2(k.b.y), visibility: 'visible' });
        readout.textContent = fmtNum(Math.abs(k.b.t - k.a.t) / UNIT) + ' units';
      },
      end: (p, k, cancelled) => {
        set(preview, { visibility: 'hidden' }); readout.textContent = '';
        if (cancelled || !k.b || Math.abs(k.b.t - k.a.t) < UNIT / 4) return;
        if (!canDraw()) { noDraw(); return; }
        const len = Math.abs(k.b.t - k.a.t) / UNIT;
        draw([{ type: 'line', x: k.a.x, y: k.a.y, points: [[0, 0], [k.b.x - k.a.x, k.b.y - k.a.y]] }], `Drew a line ${fmtNum(len)} units long.`);
      }
    });
    focusable(g, 'ruler', st, render, (e, step) => {
      if (e.key === '[') { st.angle += step; return true; }
      if (e.key === ']') { st.angle -= step; return true; }
      return false;
    });
    render();
    return { g: wrap, focus: () => g.focus(), state: st, render };
  }

  // ------------------------------------------------------------ protractor
  function makeProtractor(init) {
    const c = centre(), R = PROTRACTOR.r;
    const st = { x: c.x, y: c.y + R / 2, angle: 0, arm: 45, ...init };
    const g = s('g', { 'data-kind': 'protractor', class: 'mwb-inst-protractor', role: 'group', 'aria-label': 'Protractor. Arrow keys move it; [ and ] turn it; - and + change the angle; Enter draws it; Escape puts it away.' });
    const body = s('path', { class: 'mwb-inst-body', d: `M${-R} 14L${-R} 0A${R} ${R} 0 0 1 ${R} 0L${R} 14Z` });
    const marks = protractorTicks().map(t => {
      const a = t.deg * DEG, len = t.size === 3 ? 12 : t.size === 2 ? 8 : 5;
      const out = [s('line', { class: 'mwb-inst-tick', x1: r2(R * Math.cos(a)), y1: r2(-R * Math.sin(a)), x2: r2((R - len) * Math.cos(a)), y2: r2(-(R - len) * Math.sin(a)) })];
      if (t.inner) {
        const lift = t.deg === 0 || t.deg === 180 ? -7 : 4;              // the end numbers sit just above the baseline
        out.push(s('text', { class: 'mwb-inst-num', x: r2((R - 22) * Math.cos(a)), y: r2(-(R - 22) * Math.sin(a) + lift), 'text-anchor': 'middle' }, t.outer));
        out.push(s('text', { class: 'mwb-inst-num mwb-inst-num2', x: r2((R - 38) * Math.cos(a)), y: r2(-(R - 38) * Math.sin(a) + lift), 'text-anchor': 'middle' }, t.inner));
      }
      return out;
    }).flat();
    const base = s('line', { class: 'mwb-inst-tick', x1: -R, y1: 0, x2: R, y2: 0 });
    const hole = s('circle', { class: 'mwb-inst-hole', r: 3 });
    const arm = s('line', { class: 'mwb-inst-arm', x1: 0, y1: 0 });
    const armKnob = s('circle', { class: 'mwb-inst-pencil', r: 10 });
    const reading = s('text', { class: 'mwb-inst-read', x: 0, y: -26, 'text-anchor': 'middle' });
    const knob = s('g', { class: 'mwb-inst-knob', transform: `translate(${R + 20} 7)` }, s('circle', { r: 12 }), s('path', { d: 'M-5 2a5 5 0 1 0 2-6M-3-4h-3v-3', class: 'mwb-inst-x' }));
    g.append(body, ...marks, base, hole, arm, reading, armKnob, knob, closeBtn(-R - 20, 7, 'protractor'), pill(-44, 22, 88, 'Draw angle', () => drawAngle()));
    function render() {
      st.angle = norm360(st.angle);
      st.arm = Math.max(0, Math.min(180, st.arm));
      set(g, { transform: `translate(${r2(st.x)} ${r2(st.y)}) rotate(${-st.angle})` });
      const a = st.arm * DEG, k = R + 26;
      set(arm, { x2: r2(k * Math.cos(a)), y2: r2(-k * Math.sin(a)) });
      set(armKnob, { cx: r2(k * Math.cos(a)), cy: r2(-k * Math.sin(a)) });
      reading.textContent = fmtNum(st.arm) + '°';
      g.setAttribute('aria-valuetext', fmtNum(st.arm) + ' degrees');
    }
    function drawAngle() {
      if (!canDraw()) { noDraw(); return; }
      if (st.arm < 1) { say('Turn the arm first: the angle is 0°.', 'warn'); return; }
      const C = { x: st.x, y: st.y }, B = polar(C, R, st.angle), A = polar(C, R, st.angle + st.arm);
      const arc = arcPoints(C, 30, st.angle, st.angle + st.arm), mid = polar(C, 58, st.angle + st.arm / 2);
      const rel = pts => pts.map(p => [p.x - pts[0].x, p.y - pts[0].y]);
      draw([
        { type: 'line', x: B.x, y: B.y, points: rel([B, C, A]) },
        { type: 'line', x: arc[0].x, y: arc[0].y, points: rel(arc), strokeWidth: 1 },
        { type: 'text', x: mid.x - 16, y: mid.y - 12, text: fmtNum(st.arm) + '°', fontSize: 20 }
      ], `Drew a ${fmtNum(st.arm)}° angle.`, { group: true });
    }
    drag(body, { start: p => ({ dx: st.x - p.x, dy: st.y - p.y }), move: (p, k) => { st.x = p.x + k.dx; st.y = p.y + k.dy; render(); } });
    const handleAt = -Math.atan2(7, R + 20) / DEG;
    drag(knob, { start: () => ({}), move: p => { st.angle = snapAngle(angleOf(st, p) - handleAt); render(); } });
    drag(armKnob, { start: () => ({}), move: p => { st.arm = snapAngle(protractorReading(st, p), 1); if (st.arm > 180) st.arm = 0; render(); } });
    focusable(g, 'protractor', st, render, (e, step) => {
      if (e.key === '[') { st.angle += step; return true; }
      if (e.key === ']') { st.angle -= step; return true; }
      if (e.key === '+' || e.key === '=') { st.arm += step; return true; }
      if (e.key === '-' || e.key === '_') { st.arm -= step; return true; }
      if (e.key === 'Enter') { drawAngle(); return true; }
      return false;
    });
    render();
    return { g, focus: () => g.focus(), state: st, render };
  }

  // ------------------------------------------------------------ compass
  function makeCompass(init) {
    const c = centre();
    const st = { x: c.x - 2 * UNIT, y: c.y, r: 4 * UNIT, a: 0, ...init };
    const g = s('g', { 'data-kind': 'compass', class: 'mwb-inst-compass', role: 'group', 'aria-label': 'Compass. Arrow keys move the pin; - and + change the width; [ and ] swing the pencil; Enter draws a circle; Escape puts it away.' });
    const ring = s('circle', { class: 'mwb-inst-ring', fill: 'none' });
    const arcPrev = s('path', { class: 'mwb-inst-preview', fill: 'none', visibility: 'hidden' });
    const legs = s('path', { class: 'mwb-inst-legs', fill: 'none' });
    const pinHit = s('circle', { class: 'mwb-inst-pinhit', r: 16 });
    const pin = s('circle', { class: 'mwb-inst-hole', r: 5 });
    const pencil = s('circle', { class: 'mwb-inst-pencil', r: 11 });
    const width = s('g', { class: 'mwb-inst-knob' }, s('circle', { r: 11 }), s('path', { d: 'M-6 0h12M-6 0l3-3M-6 0l3 3M6 0l-3-3M6 0l-3 3', class: 'mwb-inst-x' }));
    const readout = s('text', { class: 'mwb-inst-read', 'text-anchor': 'middle' });
    const close = closeBtn(0, 0, 'compass'), circleBtn = pill(0, 0, 64, 'Circle', () => drawCircle());
    g.append(ring, arcPrev, legs, pinHit, pin, pencil, width, readout, close, circleBtn);
    let swing = null;
    function render() {
      st.a = norm360(st.a);
      st.r = Math.max(UNIT / 2, Math.min(40 * UNIT, st.r));
      const P = polar(st, st.r, st.a), W = polar(st, st.r + 28, st.a);
      const M = { x: (st.x + P.x) / 2, y: (st.y + P.y) / 2 }, up = Math.sin((st.a + 90) * DEG) >= 0 ? 90 : -90;   // the hinge bends upwards, as a real compass stands
      const H = polar(M, Math.max(36, st.r * 0.45), st.a + up);
      set(ring, { cx: r2(st.x), cy: r2(st.y), r: r2(st.r) });
      set(legs, { d: `M${r2(st.x)} ${r2(st.y)}L${r2(H.x)} ${r2(H.y)}L${r2(P.x)} ${r2(P.y)}` });
      for (const n of [pinHit, pin]) set(n, { cx: r2(st.x), cy: r2(st.y) });
      set(pencil, { cx: r2(P.x), cy: r2(P.y) });
      set(width, { transform: `translate(${r2(W.x)} ${r2(W.y)})` });
      set(readout, { x: r2(H.x), y: r2(H.y - 12) });
      readout.textContent = 'r = ' + fmtNum(st.r / UNIT) + (st.r === UNIT ? ' unit' : ' units');
      const below = polar(st, 30, st.a + 180 + (Math.abs(Math.sin(st.a * DEG)) < 0.5 ? 40 * Math.sign(Math.cos(st.a * DEG) || 1) : 0));
      set(close, { transform: `translate(${r2(below.x)} ${r2(below.y)})` });
      set(circleBtn, { transform: `translate(${r2(st.x - 32)} ${r2(st.y + 22)})` });
      g.setAttribute('aria-valuetext', readout.textContent);
    }
    function drawCircle() {
      if (!canDraw()) { noDraw(); return; }
      draw([{ type: 'ellipse', x: st.x - st.r, y: st.y - st.r, width: 2 * st.r, height: 2 * st.r, backgroundColor: 'transparent' }], `Drew a circle of radius ${fmtNum(st.r / UNIT)} units.`);
    }
    const move = { start: p => ({ dx: st.x - p.x, dy: st.y - p.y }), move: (p, k) => { st.x = p.x + k.dx; st.y = p.y + k.dy; render(); } };
    drag(pinHit, move);
    drag(width, { start: () => ({}), move: p => { st.r = Math.max(UNIT / 2, snapUnits(Math.max(0, dist(st, p) - 28)) * UNIT); st.a = angleOf(st, p); render(); } });
    drag(pencil, {
      start: () => { swing = { from: st.a, prev: st.a, total: 0 }; return {}; },
      move: p => {
        const a = angleOf(st, p);
        swing.total = sweepTo(swing.total, swing.prev, a); swing.prev = a;
        st.a = swing.from + swing.total;
        const pts = arcPoints(st, st.r, swing.from, swing.from + swing.total, 4);
        set(arcPrev, { d: 'M' + pts.map(q => r2(q.x) + ' ' + r2(q.y)).join('L'), visibility: 'visible' });
        render();
      },
      end: (p, k, cancelled) => {
        const sw = swing; swing = null;
        set(arcPrev, { visibility: 'hidden' });
        if (cancelled || !sw || Math.abs(sw.total) < 2) return;
        if (!canDraw()) { noDraw(); return; }
        if (Math.abs(sw.total) >= 359) { drawCircle(); return; }
        const pts = arcPoints(st, st.r, sw.from, sw.from + sw.total);
        draw([{ type: 'line', x: pts[0].x, y: pts[0].y, points: pts.map(q => [q.x - pts[0].x, q.y - pts[0].y]) }], `Drew an arc of radius ${fmtNum(st.r / UNIT)} units.`);
      }
    });
    focusable(g, 'compass', st, render, (e, step) => {
      if (e.key === '+' || e.key === '=') { st.r += (e.shiftKey ? 1 : 0.5) * UNIT; return true; }
      if (e.key === '-' || e.key === '_') { st.r -= (e.shiftKey ? 1 : 0.5) * UNIT; return true; }
      if (e.key === '[') { st.a += step; return true; }
      if (e.key === ']') { st.a -= step; return true; }
      if (e.key === 'Enter') { drawCircle(); return true; }
      return false;
    });
    render();
    return { g, focus: () => g.focus(), state: st, render };
  }

  const MAKERS = { ruler: makeRuler, protractor: makeProtractor, compass: makeCompass };
  // Show or put away an instrument (on = undefined: the other way round).
  // remote: the change came from the shared document (nothing is sent back, nothing is announced).
  function toggle(kind, on, { remote = false, state = null } = {}) {
    const has = open.has(kind);
    const want = on === undefined ? !has : !!on;
    if (want === has || !getApi()) return has;
    if (!remote && !movable()) { lockedSay(); return has; }
    if (want) {
      const inst = MAKERS[kind](state || undefined);
      open.set(kind, inst);
      world.appendChild(inst.g);
      update();
      svg.classList.add('has-any');
      if (remote) { onChange(); return true; }
      publish(kind, true);
      requestAnimationFrame(() => inst.focus());
      say(NAMES[kind] + ' out. ' + ({
        ruler: 'Drag it to move it, the round handle to turn it, and along the orange edge to draw.',
        protractor: 'Put its centre on the angle’s corner; drag the orange knob to read the angle.',
        compass: 'Drag the ↔ handle to set the width, then drag the orange pencil round the pin.'
      })[kind], 'ok');
    } else {
      open.get(kind).g.remove();
      open.delete(kind);
      clearTimeout(sendTimers.get(kind)); sendTimers.delete(kind);
      sentSig.delete(kind);
      if (!remote && shared) shared.write(kind, null);
    }
    svg.classList.toggle('has-any', open.size > 0);
    onChange();
    return want;
  }
  // The shared document changed: show the instruments where the others put them.
  function applyShared() {
    if (!shared || !getApi()) return;
    const all = shared.read() || {};
    for (const kind of INSTRUMENT_KINDS) {
      const st = cleanInstrument(kind, all[kind]);
      if (!st) { if (open.has(kind)) toggle(kind, false, { remote: true }); continue; }
      if (!open.has(kind)) { toggle(kind, true, { remote: true, state: st }); continue; }
      if (dragging === kind) continue;                 // this person is moving it right now
      const inst = open.get(kind);
      Object.assign(inst.state, st);
      sentSig.set(kind, JSON.stringify(st));
      inst.render();
    }
    refresh();
  }
  function refresh() { svg.classList.toggle('is-locked', !movable()); }
  // Share the instruments in a live session (adapter), or go back to this person's own (null).
  // Either way, the instruments that were out are put away first: they belong to the board being left.
  function setShared(adapter) {
    if (unsubscribe) { unsubscribe(); unsubscribe = null; }
    for (const t of sendTimers.values()) clearTimeout(t);
    sendTimers.clear(); sentSig.clear(); dragging = null;
    shared = null;
    for (const k of [...open.keys()]) toggle(k, false, { remote: true });
    shared = adapter || null;
    if (shared) { unsubscribe = shared.subscribe(applyShared); applyShared(); }
    refresh();
  }
  return {
    update, toggle, setShared, refresh,
    has: kind => open.has(kind),
    get locked() { return !movable(); },
    get shared() { return !!shared; },
    closeAll() { for (const k of [...open.keys()]) toggle(k, false); },
    get element() { return svg; }
  };
}
