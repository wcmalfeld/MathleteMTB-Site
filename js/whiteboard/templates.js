// Board templates and MTB drawing shapes (Phase 4 of product-specs/whiteboardPlan.md:
// "Improved board templates" and "Additional MTB-specific drawing tools").
//
// - A template is a new page: a paper and a locked scaffold (headings, boxes, axes, a
//   drawing to measure) that students write on without moving it. Unlock it from the
//   drawing's right-click menu if it has to change.
// - A shape (stamp) is added to the current page, grouped, ready to move or resize.
//
// Plain data in the drawing engine's "skeleton" form (convertToExcalidrawElements),
// in scene units, no DOM: unit-tested by scripts/test-whiteboard.mjs. Drawings are
// simplified and not to scale; no real product's numbers are used.

import { UNIT } from './paper.js';

const INK = '#343a40', SOFT = '#868e96';
const seg = (x1, y1, x2, y2, o = {}) => ({ type: 'line', x: x1, y: y1, points: [[0, 0], [x2 - x1, y2 - y1]], strokeColor: INK, strokeWidth: 2, ...o });
const path = (pts, o = {}) => ({ type: 'line', x: pts[0][0], y: pts[0][1], points: pts.map(([x, y]) => [x - pts[0][0], y - pts[0][1]]), strokeColor: INK, strokeWidth: 2, ...o });
const arrow = (x1, y1, x2, y2, o = {}) => ({ type: 'arrow', x: x1, y: y1, points: [[0, 0], [x2 - x1, y2 - y1]], strokeColor: INK, strokeWidth: 2, endArrowhead: 'arrow', startArrowhead: null, ...o });
const box = (x, y, width, height, o = {}) => ({ type: 'rectangle', x, y, width, height, strokeColor: SOFT, strokeWidth: 1, backgroundColor: 'transparent', ...o });
const circle = (cx, cy, r, o = {}) => ({ type: 'ellipse', x: cx - r, y: cy - r, width: 2 * r, height: 2 * r, strokeColor: INK, strokeWidth: 2, backgroundColor: 'transparent', ...o });
const text = (x, y, t, fontSize = 20, o = {}) => ({ type: 'text', x, y, text: t, fontSize, strokeColor: INK, ...o });

// A bike seen from the side, simplified: rear axle at (x, y), wheels of radius r.
function bike(x = 0, y = 0, r = 70) {
  const R = [x, y], F = [x + 460, y], BB = [x + 185, y + 22], ST = [x + 140, y - 160], HT = [x + 385, y - 150], HB = [x + 400, y - 95];
  return [
    circle(R[0], R[1], r), circle(F[0], F[1], r),
    circle(R[0], R[1], 5, { backgroundColor: INK, fillStyle: 'solid' }), circle(F[0], F[1], 5, { backgroundColor: INK, fillStyle: 'solid' }),
    seg(R[0], R[1], BB[0], BB[1]),                     // chainstay
    seg(R[0], R[1], ST[0] + 8, ST[1] + 35),            // seatstay
    seg(BB[0], BB[1], ST[0], ST[1]),                   // seat tube
    seg(ST[0] + 4, ST[1] + 12, HT[0], HT[1]),          // top tube
    seg(BB[0], BB[1], HB[0], HB[1]),                   // down tube
    seg(HT[0], HT[1], HB[0], HB[1], { strokeWidth: 4 }),   // head tube
    seg(HB[0], HB[1], F[0], F[1]),                     // fork
    seg(ST[0], ST[1], ST[0] - 5, ST[1] - 19, { strokeWidth: 3 }),             // seat post
    seg(ST[0] - 20, ST[1] - 20, ST[0] + 12, ST[1] - 22, { strokeWidth: 4 }),   // saddle
    seg(HT[0], HT[1], HT[0] - 6, HT[1] - 22, { strokeWidth: 3 }),             // stem
    seg(HT[0] - 22, HT[1] - 24, HT[0] + 12, HT[1] - 22, { strokeWidth: 3 })    // bars
  ];
}

export const TEMPLATES = [
  { id: 'worked', label: 'Worked problem', paper: 'lined', title: 'Worked problem', build: () => [
    text(0, -100, 'Problem', 22), box(0, -68, 720, 100),
    text(0, 52, 'What I know', 20), box(0, 82, 350, 130), text(370, 52, 'My plan', 20), box(370, 82, 350, 130),
    text(0, 232, 'Work it out', 20), box(0, 262, 720, 260),
    text(0, 542, 'Answer (with units)', 20), box(0, 572, 720, 70)
  ] },
  { id: 'table-graph', label: 'Table and graph', paper: 'coordinate', title: 'Table and graph', build: () => {
    const x0 = -22 * UNIT, y0 = -12 * UNIT, w = 3 * UNIT, rows = 7, rh = 1.6 * UNIT, out = [text(x0, y0 - 2.4 * UNIT, 'y = ________', 22)];
    out.push(box(x0, y0, 2 * w, rows * rh, { strokeColor: INK }), seg(x0 + w, y0, x0 + w, y0 + rows * rh, { strokeWidth: 1 }));
    for (let i = 1; i < rows; i++) out.push(seg(x0, y0 + i * rh, x0 + 2 * w, y0 + i * rh, { strokeWidth: i === 1 ? 2 : 1, strokeColor: i === 1 ? INK : SOFT }));
    out.push(text(x0 + w / 2 - 6, y0 + 4, 'x', 20), text(x0 + w * 1.5 - 6, y0 + 4, 'y', 20));
    return out;
  } },
  { id: 'trail-profile', label: 'Trail profile (MTB)', paper: 'graph', title: 'Trail profile', build: () => [
    text(0, -380, 'Trail profile: elevation along the trail (fictional trail)', 22),
    arrow(0, 0, 680, 0), arrow(0, 0, 0, -340),
    text(470, 14, 'Distance (m)', 18), text(10, -340, 'Elevation (m)', 18),
    text(0, 44, 'Slope of a section = rise ÷ run. Mark a rise and a run on the steepest part.', 16, { strokeColor: SOFT })
  ] },
  { id: 'bike-side', label: 'Bike side view (MTB)', paper: 'blank', title: 'Bike side view', build: () => [
    text(-70, -300, 'A bike from the side (simplified, not to scale)', 22),
    ...bike(0, 0),
    text(-70, 120, 'Measure with the protractor: the head angle (head tube to the ground) and the seat angle.', 16, { strokeColor: SOFT }),
    text(-70, 146, 'Measure with the ruler: the wheelbase (axle to axle).', 16, { strokeColor: SOFT })
  ] },
  { id: 'free-body', label: 'Free-body diagram', paper: 'blank', title: 'Free-body diagram', build: () => [
    text(-200, -260, 'Free-body diagram: label each force', 22),
    box(-60, -40, 120, 80, { strokeColor: INK, strokeWidth: 2 }), text(-38, -12, 'rider', 18),
    arrow(0, -40, 0, -170), arrow(0, 40, 0, 170), arrow(-60, 0, -190, 0), arrow(60, 0, 190, 0),
    text(12, -170, '________', 18), text(12, 150, '________', 18), text(-260, -34, '________', 18), text(150, -34, '________', 18)
  ] },
  { id: 'notice-wonder', label: 'Notice and wonder', paper: 'blank', title: 'Notice and wonder', build: () => [
    text(0, -60, 'I notice…', 24), box(0, -20, 360, 460), text(400, -60, 'I wonder…', 24), box(400, -20, 360, 460)
  ] }
];

export const STAMPS = [
  { id: 'wheel', label: 'Wheel', build: () => [circle(0, 0, 70), circle(0, 0, 58, { strokeWidth: 1 }), circle(0, 0, 5, { backgroundColor: INK, fillStyle: 'solid' })] },
  { id: 'bike', label: 'Bike (side view)', build: () => bike(0, 0) },
  { id: 'ramp', label: 'Jump take-off (side view)', build: () => [path([[0, 0], [180, 0], [180, -70], [0, 0]]), text(40, 10, 'run', 16), text(188, -46, 'rise', 16)] },
  { id: 'berm', label: 'Berm (cross-section)', build: () => [
    path([[0, 0], [90, 0], [130, -6], [170, -22], [205, -48], [235, -86], [255, -126]]),
    seg(90, 0, 280, 0, { strokeColor: SOFT, strokeWidth: 1, strokeStyle: 'dashed' }), text(170, 8, 'bank angle?', 16)
  ] }
];

export const templateById = id => TEMPLATES.find(t => t.id === id) || null;
export const stampById = id => STAMPS.find(s => s.id === id) || null;
