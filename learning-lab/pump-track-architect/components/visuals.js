// Pump Track Architect: the opening art. An original drawing: a roller's
// side profile sampled from the baseline model, its vertex, axis and
// intercepts, and a sketch of a pump-track loop with rollers and berms.
// No real event's graphics or logos.

import { svg } from '../../lesson-kit/dom.js';
import { BASE } from '../logic/roller.js';

const T = (x, y, text, cls, extra) => svg('text', { x, y, class: cls, ...(extra || {}) }, text);
export function openingArt() {
  const s = svg('svg', { class: 'pta-art', viewBox: '0 0 640 420', role: 'img', 'aria-label': 'A blueprint of a pump-track roller: the curve h(x) = −(1/24)x² + (1/2)x from 0 to 12 feet, with its crest at (6, 1.5) on the axis x = 6, above a sketch of a pump-track loop of rollers and berms' });
  s.append(svg('rect', { class: 'pta-art-bg', x: 0, y: 0, width: 640, height: 420 }));
  for (let i = 0; i <= 640; i += 32) s.append(svg('path', { class: 'pta-art-grid', d: `M${i} 0 V420` }));
  for (let j = 0; j <= 420; j += 32) s.append(svg('path', { class: 'pta-art-grid', d: `M0 ${j} H640` }));
  // the roller profile: x 0..12 → 60..580, h 0..1.5 → 250..90
  const X = x => 60 + x * (520 / 12), Y = h => 250 - h * (160 / 1.5);
  const pts = Array.from({ length: 61 }, (_, i) => { const x = i / 5; return `${X(x).toFixed(1)} ${Y(BASE.Q.value(x)).toFixed(1)}`; });
  s.append(svg('path', { class: 'pta-art-dirt', d: `M${X(0)} ${Y(0)} L${pts.join(' L')} L${X(12)} ${Y(0)} Z` }), svg('path', { class: 'pta-art-curve', d: `M${pts.join(' L')}` }));
  s.append(svg('path', { class: 'pta-art-base', d: `M30 ${Y(0)} H610` }), svg('path', { class: 'pta-art-axis', d: `M${X(6)} ${Y(1.5) - 20} V${Y(0) + 10}` }));
  s.append(svg('circle', { class: 'pta-art-pt', cx: X(6), cy: Y(1.5), r: 7 }), svg('circle', { class: 'pta-art-pt', cx: X(0), cy: Y(0), r: 6 }), svg('circle', { class: 'pta-art-pt', cx: X(12), cy: Y(0), r: 6 }));
  s.append(T(X(6) + 12, Y(1.5) - 8, '(6, 1.5)', 'pta-art-k'), T(X(6) + 6, Y(0) + 26, 'x = 6', 'pta-art-k'), T(X(0), Y(0) + 26, '0 ft', 'pta-art-k', { 'text-anchor': 'middle' }), T(X(12), Y(0) + 26, '12 ft', 'pta-art-k', { 'text-anchor': 'middle' }));
  s.append(T(320, 40, 'h(x) = −(1/24)x² + (1/2)x', 'pta-art-eq', { 'text-anchor': 'middle' }));
  // a pump-track loop sketch: an oval with roller ticks and two berms
  s.append(svg('rect', { class: 'pta-art-loop', x: 110, y: 310, width: 420, height: 84, rx: 42 }));
  for (let i = 0; i < 6; i++) s.append(svg('path', { class: 'pta-art-roll', d: `M${190 + i * 52} 304 V316 M${190 + i * 52} 388 V400` }));
  s.append(T(320, 357, 'rollers · berms · rollers', 'pta-art-k', { 'text-anchor': 'middle' }));
  return s;
}
