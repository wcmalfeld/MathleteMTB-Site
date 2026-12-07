// Whiteboard paper: blank, graph, lined and dot grid (PRD §5B), one per page.
// The paper is drawn behind the drawing engine's transparent canvas, in scene
// units, so it pans and zooms with the drawing. The same geometry draws it
// on screen (CSS backgrounds) and into a downloaded PNG (canvas), so the two
// always match. No DOM here: unit-tested by scripts/test-whiteboard.mjs.

export const PAPERS = [
  { id: 'blank', label: 'Blank' },
  { id: 'graph', label: 'Graph' },
  { id: 'lined', label: 'Lined' },
  { id: 'dot', label: 'Dots' }
];
export const isPaper = id => PAPERS.some(p => p.id === id);

// Scene units (1 unit = 1 CSS pixel at 100% zoom).
export const GRID = 20;          // graph paper and dot spacing
export const MAJOR = 5;          // a darker graph line every 5 squares
export const LINE = 32;          // lined paper spacing
export const MARGIN_X = 0;       // lined paper's margin line sits at scene x = 0
export const COLORS = { minor: '#dbe4ee', major: '#b7c6d6', rule: '#c9d6e6', margin: '#f0a3a3', dot: '#a9b8c9', paper: '#ffffff' };
// Dark mode (on screen only; downloads stay on light paper so they print cleanly).
export const DARK = { minor: '#26302b', major: '#3a4842', rule: '#2f3b35', margin: '#7a3b32', dot: '#4a5a52', paper: '#121614' };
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
  if (type === 'graph') {
    const big = GRID * MAJOR;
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
  if (type === 'graph') {
    for (let x = first(x0, GRID); x <= x1; x += GRID) lines.push({ x1: x, y1: y0, x2: x, y2: y1, color: mod(x, GRID * MAJOR) === 0 ? COLORS.major : COLORS.minor, width: 1 });
    for (let y = first(y0, GRID); y <= y1; y += GRID) lines.push({ x1: x0, y1: y, x2: x1, y2: y, color: mod(y, GRID * MAJOR) === 0 ? COLORS.major : COLORS.minor, width: 1 });
  } else if (type === 'lined') {
    for (let y = first(y0, LINE); y <= y1; y += LINE) lines.push({ x1: x0, y1: y, x2: x1, y2: y, color: COLORS.rule, width: 1 });
    if (MARGIN_X >= x0 && MARGIN_X <= x1) lines.push({ x1: MARGIN_X, y1: y0, x2: MARGIN_X, y2: y1, color: COLORS.margin, width: 1.5 });
  } else if (type === 'dot') {
    for (let x = first(x0, GRID); x <= x1; x += GRID) for (let y = first(y0, GRID); y <= y1; y += GRID) dots.push({ x, y, r: 1.4, color: COLORS.dot });
  }
  return { lines, dots };
}

// Draw the paper onto a 2D canvas context whose top-left corner is the scene
// point (x0, y0), at `scale` pixels per scene unit.
export function drawPaper(ctx, type, { x0, y0, scale, width, height }) {
  ctx.save();
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, width, height);
  const { lines, dots } = paperMarks(type, x0, y0, width / scale, height / scale);
  for (const l of lines) {
    ctx.strokeStyle = l.color; ctx.lineWidth = l.width * scale;
    ctx.beginPath(); ctx.moveTo((l.x1 - x0) * scale, (l.y1 - y0) * scale); ctx.lineTo((l.x2 - x0) * scale, (l.y2 - y0) * scale); ctx.stroke();
  }
  for (const d of dots) {
    ctx.fillStyle = d.color;
    ctx.beginPath(); ctx.arc((d.x - x0) * scale, (d.y - y0) * scale, d.r * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
