// Introduction to Physics: the pictures. One photo (Find the Physics); the
// rest SVG, drawn from data. Every picture has a text alternative, and every clickable spot is an HTML
// button laid over the picture (so it works with a keyboard and a screen
// reader, and is big enough to tap).

import { svg, el } from '../../lesson-kit/dom.js';
import { riderSide, arrow } from '../../lesson-kit/draw.js';

// ---------- Find the Physics: the trail photo (1600 × 900) ----------
// A rider on a forest trail. The hotspot positions in logic/lesson.js (HOTSPOTS, as % of the photo)
// match it; the mountain and the jump aren't in it, so they're listed beside it.
export function findPhoto() {
  return el('img', { class: 'ip-photo', src: 'assets/find-the-physics.jpg', width: 1600, height: 900, decoding: 'async',
    alt: 'A mountain biker rides a dirt trail through a pine forest, hands on the bars and eyes ahead, on a full-suspension bike with a front suspension fork and disc brakes; a raised bank of dirt runs beside the trail.' });
}

// ---------- the investigation loop ----------
export function workflow() {
  const steps = ['Ask a question', 'Form a hypothesis', 'Make a prediction', 'Design an experiment', 'Collect evidence', 'Analyze results', 'Draw a conclusion'];
  const W = 720, H = 250, n = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-pic ip-workflow', role: 'img' });
  n.append(svg('title', null, 'The investigation process: ask a question, form a hypothesis, make a prediction, design an experiment, collect evidence, analyze results, draw a conclusion, and loop back to improve.'));
  const pos = i => (i < 4 ? { x: 20 + i * 175, y: 30 } : { x: 20 + (6 - i) * 175 + 87, y: 150 });
  steps.forEach((s, i) => {
    const p = pos(i);
    n.append(svg('rect', { class: 'ip-step', x: p.x, y: p.y, width: 150, height: 64, rx: 8 }),
      svg('text', { class: 'ip-step-n', x: p.x + 12, y: p.y + 22 }, String(i + 1)),
      svg('text', { class: 'ip-step-t', x: p.x + 12, y: p.y + 46 }, s));
    if (i < steps.length - 1) {
      const q = pos(i + 1);
      if (i < 3) n.append(arrow(p.x + 152, p.y + 32, [1, 0], 20, 'flow'));
      else if (i === 3) n.append(arrow(p.x + 75, p.y + 66, [0, 1], 50, 'flow'));
      else n.append(arrow(p.x - 2, p.y + 32, [-1, 0], 20, 'flow'));
      void q;
    }
  });
  n.append(svg('path', { class: 'ip-loop', d: 'M 105 180 C 40 180 10 140 30 100' }), svg('text', { class: 'ls-small', x: 30, y: 236 }, '↺ results often send you back to a better question'));
  return n;
}

// ---------- real world vs. physics model ----------
// The owner's photo of a real jump (assets/real-jump.jpg, 1200 × 800: a rider mid-air at a dirt jump contest, the bike
// thrown sideways), with what the model leaves out labelled over it. The overlay uses the same 360 × 240 box as the
// model picture beside it. The upper wheel is the back one; the fork is on the lower, front wheel.
export function realJump() {
  const t = (x, y, s, a = 'start') => svg('text', { class: 'ip-real-t', x, y, 'text-anchor': a }, s);
  return el('div', { class: 'ip-real' },
    el('img', { class: 'ip-real-img', src: 'assets/real-jump.jpg', width: 1200, height: 800, loading: 'lazy', decoding: 'async',
      alt: 'The real jump: a mountain biker high in the air over a dirt jump, twisting the bike sideways with one wheel above the other, in front of a dark pine forest, with spectators below.' }),
    svg('svg', { viewBox: '0 0 360 240', class: 'ip-real-overlay', 'aria-hidden': 'true' },
      svg('path', { class: 'ip-wind', d: 'M58 62 h32 M48 74 h38 M60 86 h26' }), t(52, 54, 'drag'),
      t(40, 22, 'body moves'), svg('path', { class: 'ip-spin', d: 'M100 26 q 22 -10 44 0' }),
      svg('path', { class: 'ip-spin', d: 'M249 30 a 27 27 0 0 1 -2 28' }), t(254, 47, 'wheels spin'),
      svg('path', { class: 'ip-spin', d: 'M216 116 q 14 -10 12 -30' }), t(214, 130, 'bike changes angle'),
      svg('path', { class: 'ip-spin', d: 'M150 126 L 180 96' }), t(146, 136, 'suspension', 'end')));
}
export function modelJump() {
  const n = svg('svg', { viewBox: '0 0 360 240', class: 'ls-pic ip-model-pic', role: 'img' });
  n.append(svg('title', null, 'The simplified model: a single point launched with an initial velocity, following a curved path under gravity, with its horizontal and vertical motion.'),
    svg('rect', { x: 0, y: 0, width: 360, height: 240, class: 'ip-profile-sky' }),
    svg('line', { class: 'ip-axis', x1: 30, y1: 200, x2: 340, y2: 200 }), svg('line', { class: 'ip-axis', x1: 30, y1: 200, x2: 30, y2: 20 }),
    svg('path', { class: 'ip-arc', d: 'M 60 180 Q 180 20 300 190' }),
    svg('circle', { class: 'ip-dot', cx: 120, cy: 120, r: 7 }),
    arrow(60, 180, [0.6, -0.8], 40, 'v', 'v₀'),
    arrow(120, 120, [0, 1], 40, 'g', 'g'),
    arrow(120, 120, [1, 0], 44, 'r', 'horizontal'),
    svg('text', { class: 'ls-small', x: 40, y: 228 }, 'a point, gravity only: no drag, no body, no spin'));
  return n;
}

// ---------- the branches of physics ----------
export function branchMap(count) {
  const n = svg('svg', { viewBox: '0 0 600 600', class: 'ls-scene-svg ip-branch-svg', role: 'img' });
  n.append(svg('title', null, 'Physics of the Ride at the centre, with seven branches of physics around it.'));
  for (let i = 0; i < count; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / count, x = 300 + Math.cos(a) * 186, y = 300 + Math.sin(a) * 228;
    n.append(svg('line', { class: 'ip-branch-line', x1: 300, y1: 300, x2: x, y2: y }));
  }
  n.append(svg('circle', { class: 'ip-hub', cx: 300, cy: 300, r: 92 }),
    svg('text', { class: 'ip-hub-t', x: 300, y: 292, 'text-anchor': 'middle' }, 'PHYSICS'), svg('text', { class: 'ip-hub-t', x: 300, y: 322, 'text-anchor': 'middle' }, 'OF THE RIDE'));
  return n;
}
// Button centres (% of the map): an ellipse, narrower across so side labels stay inside.
export const branchPos = (i, count) => { const a = -Math.PI / 2 + i * 2 * Math.PI / count; return { x: 50 + Math.cos(a) * 31, y: 50 + Math.sin(a) * 38 }; };

export function visual(id) {
  if (id === 'workflow') return workflow();
  return svg('svg', { viewBox: '0 0 10 10' });
}
