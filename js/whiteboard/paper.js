// Whiteboard paper: blank, graph, lined, dot grid and coordinate plane (PRD §5B), one per page.
// The paper is drawn behind the drawing engine's transparent canvas, in scene
// units, so it pans and zooms with the drawing. The same geometry draws it
// on screen (CSS backgrounds) and into a downloaded PNG (canvas), so the two
// always match. No DOM here: unit-tested by scripts/test-whiteboard.mjs.

export const PAPERS = [
  { id: 'blank', label: 'Blank' },
  { id: 'graph', label: 'Graph' },
  { id: 'lined', label: 'Lined' },
  { id: 'dot', label: 'Dots' },
  { id: 'coordinate', label: 'Coordinate plane' }
];
export const isPaper = id => PAPERS.some(p => p.id === id);

// Scene units (1 unit = 1 CSS pixel at 100% zoom).
export const GRID = 20;          // graph paper and dot spacing
export const MAJOR = 5;          // a darker graph line every 5 squares
export const LINE = 32;          // lined paper spacing
export const MARGIN_X = 0;       // lined paper's margin line sits at scene x = 0
export const COLORS = { minor: '#dbe4ee', major: '#b7c6d6', rule: '#c9d6e6', margin: '#f0a3a3', dot: '#a9b8c9', paper: '#ffffff', axis: '#3d4a57', label: '#4a5866' };
// Dark mode (on screen only; downloads stay on light paper so they print cleanly).
export const DARK = { minor: '#26302b', major: '#3a4842', rule: '#2f3b35', margin: '#7a3b32', dot: '#4a5a52', paper: '#121614', axis: '#9fb0a8', label: '#9fb0a8' };

// ---------------------------------------------------------------- the coordinate plane
// Its origin is the scene point (0, 0); one unit is one grid square (GRID scene units),
// and y goes up. Graph paper underneath, the two axes drawn darker, numbers along them.
export const UNIT = GRID;
export const toPlane = (x, y) => ({ x: x / UNIT, y: -y / UNIT });          // scene -> plane
export const toScene = (x, y) => ({ x: x * UNIT, y: -y * UNIT });          // plane -> scene
// How many units between numbers, so they stay at least `minPx` screen pixels apart.
export function labelStep(zoom, minPx = 34) {
  for (const s of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]) if (s * UNIT * zoom >= minPx) return s;
  return 1000;
}
const fmt = n => (n < 0 ? '−' + Math.abs(n) : String(n));
// The numbers to show along the axes inside a scene rectangle:
// [{ text, x, y, axis: 'x' | 'y' }] at the tick's scene point (the origin gets one 0).
export function axisLabels(x0, y0, width, height, zoom = 1) {
  const step = labelStep(zoom), S = step * UNIT, out = [];
  const range = (a, b) => { const r = []; for (let n = Math.ceil(a / S) * step; n <= Math.floor(b / S) * step; n += step) r.push(n); return r; };
  const xAxis = y0 <= 0 && y0 + height >= 0, yAxis = x0 <= 0 && x0 + width >= 0;
  if (xAxis) for (const n of range(x0, x0 + width)) if (n !== 0) out.push({ text: fmt(n), x: n * UNIT, y: 0, axis: 'x' });
  if (yAxis) for (const n of range(-(y0 + height), -y0)) if (n !== 0) out.push({ text: fmt(n), x: 0, y: -n * UNIT, axis: 'y' });
  if (xAxis && yAxis) out.push({ text: '0', x: 0, y: 0, axis: 'o' });
  return out;
}
export const palette = theme => (theme === 'dark' ? DARK : COLORS);

// a mod b, always in [0, b)
export const mod = (a, b) => ((a % b) + b) % b;

// CSS for the paper layer, given the engine's scroll and zoom. Every paper sets the
// same five properties, so switching pages never leaves one paper's settings behind. A scene point x
// is on screen at (x + scrollX) * zoom, so a pattern repeating every S units
// has tiles S * zoom wide starting at (scrollX * zoom) mod (S * zoom).
export function paperCss(type, scrollX = 0, scrollY = 0, zoom = 1, theme = 'light') {
  const C = palette(theme);
  const px = n => +n.toFixed(3) + 'px';
  const at = (s) => `${px(mod(scrollX * zoom, s * zoom))} ${px(mod(scrollY * zoom, s * zoom))}`;
  const size = s => `${px(s * zoom)} ${px(s * zoom)}`;
  const line = (c, dir) => `linear-gradient(${dir}, ${c} 0 1px, transparent 1px)`;
  if (type === 'graph' || type === 'coordinate') {
    const big = GRID * MAJOR;
    if (type === 'coordinate') {
      const ax = (scrollX * zoom), ay = (scrollY * zoom);       // the origin on screen
      return {
        backgroundColor: C.paper,
        backgroundImage: [`linear-gradient(to right, ${C.axis} 0 2px, transparent 2px)`, `linear-gradient(to bottom, ${C.axis} 0 2px, transparent 2px)`,
          line(C.major, 'to right'), line(C.major, 'to bottom'), line(C.minor, 'to right'), line(C.minor, 'to bottom')].join(', '),
        backgroundSize: ['2px 100%', '100% 2px', size(big), size(big), size(GRID), size(GRID)].join(', '),
        backgroundPosition: [`${px(ax - 1)} 0`, `0 ${px(ay - 1)}`, at(big), at(big), at(GRID), at(GRID)].join(', '),
        backgroundRepeat: 'no-repeat, no-repeat, repeat, repeat, repeat, repeat'
      };
    }
    return {
      backgroundColor: C.paper,
      backgroundImage: [line(C.major, 'to right'), line(C.major, 'to bottom'), line(C.minor, 'to right'), line(C.minor, 'to bottom')].join(', '),
      backgroundSize: [size(big), size(big), size(GRID), size(GRID)].join(', '),
      backgroundPosition: [at(big), at(big), at(GRID), at(GRID)].join(', '),
      backgroundRepeat: 'repeat'
    };
  }
  if (type === 'lined') {
    const marginLeft = (MARGIN_X + scrollX) * zoom;
    return {
      backgroundColor: C.paper,
      backgroundImage: [`linear-gradient(to right, ${C.margin} 0 1.5px, transparent 1.5px)`, line(C.rule, 'to bottom')].join(', '),
      backgroundSize: [`2px 100%`, size(LINE)].join(', '),
      backgroundPosition: [`${px(marginLeft)} 0`, at(LINE)].join(', '),
      backgroundRepeat: 'no-repeat, repeat'
    };
  }
  if (type === 'dot') {
    const r = Math.max(1, 1.4 * Math.min(zoom, 2));
    return {
      backgroundColor: C.paper,
      backgroundImage: `radial-gradient(circle at ${px(r)} ${px(r)}, ${C.dot} ${px(r)}, transparent ${px(r + 0.5)})`,
      backgroundSize: size(GRID),
      backgroundPosition: `${px(mod(scrollX * zoom, GRID * zoom) - r)} ${px(mod(scrollY * zoom, GRID * zoom) - r)}`,
      backgroundRepeat: 'repeat'
    };
  }
  return { backgroundColor: C.paper, backgroundImage: 'none', backgroundSize: '', backgroundPosition: '', backgroundRepeat: '' };
}

// The lines and dots of the paper inside a scene rectangle, as plain data:
// { lines: [{ x1, y1, x2, y2, color, width }], dots: [{ x, y, r, color }] }.
// Used to draw the paper into an exported image.
export function paperMarks(type, x0, y0, width, height) {
  const lines = [], dots = [];
  const x1 = x0 + width, y1 = y0 + height;
  const first = (a, s) => Math.ceil(a / s) * s;
  const labels = [];
  if (type === 'graph' || type === 'coordinate') {
    for (let x = first(x0, GRID); x <= x1; x += GRID) lines.push({ x1: x, y1: y0, x2: x, y2: y1, color: mod(x, GRID * MAJOR) === 0 ? COLORS.major : COLORS.minor, width: 1 });
    for (let y = first(y0, GRID); y <= y1; y += GRID) lines.push({ x1: x0, y1: y, x2: x1, y2: y, color: mod(y, GRID * MAJOR) === 0 ? COLORS.major : COLORS.minor, width: 1 });
    if (type === 'coordinate') {
      if (0 >= x0 && 0 <= x1) lines.push({ x1: 0, y1: y0, x2: 0, y2: y1, color: COLORS.axis, width: 2 });
      if (0 >= y0 && 0 <= y1) lines.push({ x1: x0, y1: 0, x2: x1, y2: 0, color: COLORS.axis, width: 2 });
      labels.push(...axisLabels(x0, y0, width, height, 1));
    }
  } else if (type === 'lined') {
    for (let y = first(y0, LINE); y <= y1; y += LINE) lines.push({ x1: x0, y1: y, x2: x1, y2: y, color: COLORS.rule, width: 1 });
    if (MARGIN_X >= x0 && MARGIN_X <= x1) lines.push({ x1: MARGIN_X, y1: y0, x2: MARGIN_X, y2: y1, color: COLORS.margin, width: 1.5 });
  } else if (type === 'dot') {
    for (let x = first(x0, GRID); x <= x1; x += GRID) for (let y = first(y0, GRID); y <= y1; y += GRID) dots.push({ x, y, r: 1.4, color: COLORS.dot });
  }
  return { lines, dots, labels };
}

// Draw the paper onto a 2D canvas context whose top-left corner is the scene
// point (x0, y0), at `scale` pixels per scene unit.
export function drawPaper(ctx, type, { x0, y0, scale, width, height }) {
  ctx.save();
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, width, height);
  const { lines, dots, labels } = paperMarks(type, x0, y0, width / scale, height / scale);
  for (const l of lines) {
    ctx.strokeStyle = l.color; ctx.lineWidth = l.width * scale;
    ctx.beginPath(); ctx.moveTo((l.x1 - x0) * scale, (l.y1 - y0) * scale); ctx.lineTo((l.x2 - x0) * scale, (l.y2 - y0) * scale); ctx.stroke();
  }
  for (const d of dots) {
    ctx.fillStyle = d.color;
    ctx.beginPath(); ctx.arc((d.x - x0) * scale, (d.y - y0) * scale, d.r * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = COLORS.label;
  ctx.font = `600 ${11 * scale}px 'Arimo', 'Helvetica Neue', Helvetica, Arial, -apple-system, 'Segoe UI', sans-serif`;
  for (const l of labels) {
    const p = labelOffset(l);
    ctx.textAlign = p.align; ctx.textBaseline = p.base;
    ctx.fillText(l.text, (l.x - x0 + p.dx) * scale, (l.y - y0 + p.dy) * scale);
  }
  ctx.restore();
}

// Where a number sits beside its tick (scene units), shared by the screen and downloads.
export function labelOffset(l) {
  if (l.axis === 'x') return { dx: 0, dy: 5, align: 'center', base: 'top' };
  if (l.axis === 'y') return { dx: -6, dy: 0, align: 'right', base: 'middle' };
  return { dx: -5, dy: 5, align: 'right', base: 'top' };
}
