// Pump Track Architect: the roller profile graph, on the kit's plotter.
// The curve is sampled from the quadratic itself (never a picture); the
// actual feature (0 ≤ x ≤ span) is drawn solid over a dirt fill, and the
// rest of the parabola is dashed so the mathematics and the trail stay
// distinct. Vertex, axis, intercepts and a target-height line are optional.

import { svg } from '../../lesson-kit/dom.js';
import { plot } from '../../lesson-kit/plot.js';

const sample = (f, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });
const M = v => String(v).replace('-', '−');
const T = (x, y, text, cls, extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, text);

// o: { f(x), from (default 0), span, x: [x0, x1], y: [y0, y1], vertex: [h, k] | null, axis: bool, ints: [x…], target: y, hits: [x…], marks: [{x, y, cls, label}], label, xLabel, yLabel, dirt: bool }
export function rollerPlot(o) {
  const [x0, x1] = o.x, [y0, y1] = o.y, span = o.span;
  const lo = Math.max(x0, o.from ?? 0), hi = Math.min(x1, span ?? x1);
  const series = [
    { points: sample(o.f, x0, x1), cls: 'pta-math' },
    ...(span !== undefined && hi > lo ? [{ points: sample(o.f, lo, hi), cls: 'pta-roller' }] : [])
  ];
  const polygons = o.dirt !== false && span !== undefined && hi > lo ? [{ points: [[lo, 0], ...sample(o.f, lo, hi).map(([x, y]) => [x, Math.max(0, y)]), [hi, 0]], cls: 'pta-dirt' }] : [];
  const p = plot({ x: o.x, y: o.y, xStep: o.xStep, yStep: o.yStep, xDigits: 0, yDigits: o.yDigits ?? 1, xLabel: o.xLabel || 'Distance across the roller, x (ft)', yLabel: o.yLabel || 'Height h(x) (ft)', label: o.label || 'Roller profile',
    polygons, series, hlines: [{ y: 0, cls: 'pta-ground' }, ...(o.target !== undefined && o.target !== null ? [{ y: o.target, cls: 'pta-target', label: `target ${o.targetLabel || o.target} ft` }] : [])],
    vlines: o.axis && o.vertex ? [{ x: o.vertex[0], cls: 'pta-axis', label: `axis x = ${M(o.axisLabel ?? o.vertex[0])}` }] : [],
    marks: [
      ...(o.vertex ? [{ x: o.vertex[0], y: o.vertex[1], cls: 'pta-vertex', label: o.vertexLabel || `vertex (${M(o.vertex[0])}, ${M(o.vertex[1])})`, r: 7 }] : []),
      ...(o.ints || []).map(x => ({ x, y: 0, cls: 'pta-int', r: 6 })),
      ...(o.hits || []).map(x => ({ x, y: o.target, cls: 'pta-hit', r: 7 })),
      ...(o.marks || [])
    ] });
  if (o.extra) o.extra(p);
  return p;
}
export { sample, T as svgText };
