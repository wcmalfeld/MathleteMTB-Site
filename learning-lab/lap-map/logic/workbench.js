// Lap Map: Math Workbench content, one card per key idea (simple: the idea,
// plain words, the formula, the symbols, an example, the race-venue context;
// advanced: the full statement, steps, properties and common errors),
// following the spec's A6 explanations. Worked numbers come from the model.
// Shown by the shared Algebra 1 workbench (dream-line-project/components/labs.js).
//
// The cards' examples use the riders' paddock (fictional): stakes C₁–C₄, a
// tent pad V₁V₂V₃ and two spectator paths that no graded item uses, so a card
// never shows the answer to a question that comes after it (review I1). The
// lessons' own worked examples (spec A6) stay on the venue. CARD_RESULTS lists
// every card's results; the tests check none is a graded answer.

import { S, PT, DT, B, REAL0, real, distance, midpoint, endpoint, slopeBetween, perpSlope, lineThrough, lineText, pointSlopeText, perpBisector, placeAtOrigin, dist2, bySides, byAnglesSq, quadName, classifyBySlopes, onLine } from './model.js';

const W = (title, simple, advanced) => ({ title, contextLabel: 'At the venue', simple, advanced });
const rB = real(B);
// The paddock (fictional): a rectangle 290 m by 116 m, heading 21/20.
const C1 = [200, 400], C2 = [400, 610], C3 = [316, 690], C4 = [116, 480], PAD = [C1, C2, C3, C4], PN = ['C₁', 'C₂', 'C₃', 'C₄'];
const V1 = [700, 800], V2 = [1000, 800], V3 = [850, 880];                       // a tent pad (fictional)
const PATH_A = [300, 500], PATH_M = [2, 3];                                    // a spectator path through PATH_A, heading (2, 3): slope 3/2 (fictional)
const TENT1 = [120, 300], TENT2 = [360, 460];                                  // two tents for the bisector
const n = p => p.map(Number), dx = (a, b) => n(b)[0] - n(a)[0], dy = (a, b) => n(b)[1] - n(a)[1], sq = v => S(v * v);
const dC12 = distance(C1, C2), dC13 = distance(C1, C3), dC23 = distance(C2, C3), PER = 2 * (dC12.value + dC23.value);
const MID12 = midpoint(C1, C2), MID13 = midpoint(C1, C3), MID24 = midpoint(C2, C4), END = endpoint(MID12, C1);
const m12 = slopeBetween(C1, C2), m23 = slopeBetween(C2, C3), PAD_SLOPES = PAD.map((p, i) => slopeBetween(p, PAD[(i + 1) % 4]));
const LINE12 = lineThrough(C1, m12), pathM = slopeBetween([0, 0], PATH_M), CROSS = lineThrough(PATH_A, perpSlope(pathM));
const BIS = perpBisector(TENT1, TENT2), BIS_X = 200, BIS_PT = [BIS_X, Number(BIS.m.mul(BIS_X).add(BIS.b))], dBis = distance(BIS_PT, TENT1);
const PLACED = placeAtOrigin(PAD), MIDSEG = distance(MID12, MID13);
const sV = [distance(V1, V2), distance(V2, V3), distance(V3, V1)], TRI = `${bySides(sV[0].value, sV[1].value, sV[2].value)}, ${byAnglesSq(dist2(V1, V2), dist2(V2, V3), dist2(V3, V1))}`;
const big = sV.reduce((a, b) => (b.value > a.value ? b : a)), rest = sV.filter(x => x !== big), restSq = rest.reduce((t, x) => t + x.value ** 2, 0);
const CMP = restSq < big.value ** 2 ? '<' : restSq > big.value ** 2 ? '>' : '=';

// Every card's results (numbers, points, lines and names), for the test that none is a graded answer.
export const CARD_RESULTS = {
  nums: [dC12.value, dC13.value, PER, MIDSEG.value, dBis.value, ...sV.map(x => x.value), Number(m12), Number(m23), Number(perpSlope(m12))],
  points: [MID12, END, MID13, MID24, ...PLACED, BIS_PT].map(n),
  lines: [lineText(LINE12), pointSlopeText(LINE12, C2), lineText(CROSS), lineText(BIS)],
  names: [classifyBySlopes(PAD), quadName(PAD), TRI]
};
// The model's own checks for the paddock (the tests repeat them).
export const CARD_OK = [quadName(PAD) === 'rectangle', m12.mul(m23).eq(-1), MID13.every((v, i) => Number(v) === Number(MID24[i])), onLine(BIS, BIS_PT), distance(BIS_PT, TENT2).value === dBis.value, onLine(CROSS, PATH_A)].every(Boolean);

export const WORKBENCH = {
  // ---------------------------------------------------------------- Lesson 1
  grid: W('Reading the map grid',
    { concept: 'A map grid is two sets of perpendicular lines in metres. A point’s coordinates say how far east (x) and how far north (y) it is.', plain: 'East first, then north.', formula: '(x, y) = (metres east, metres north)', vars: [['x', 'the easting: metres east'], ['y', 'the northing: metres north']],
      example: `B is at ${PT(B)} on the venue grid: ${S(B[0])} m east and ${S(B[1])} m north of the venue’s corner.`, park: 'Every stake on the course has a pair of coordinates on the map.' },
    { full: `real coordinates are long: a grid line’s value plus the distance past it. Subtracting the corner’s values (${S(REAL0[0])} E, ${S(REAL0[1])} N) gives the venue’s short grid. That’s a translation, so every distance stays the same`, sub: `B on the real grid is ${S(rB[0])} E, ${S(rB[1])} N`, steps: ['Read the easting, then the northing.', 'Subtract the corner’s values for the venue grid.', 'Every change between two points is the same on both grids.'], props: ['A translation keeps every length and direction.'], errors: ['Dropping digits from the real values.', 'Reading north before east.'] }),
  distance: W('Distance is Pythagoras',
    { concept: 'The change in x and the change in y are the legs of a right triangle, because the grid lines are perpendicular. The distance is its hypotenuse.', plain: 'Square the changes, add, take the root.', formula: 'd = √((x₂ − x₁)² + (y₂ − y₁)²)', vars: [['x₂ − x₁', 'the change east'], ['y₂ − y₁', 'the change north']],
      example: `In the riders’ paddock (fictional), stake C₁ ${PT(C1)} to stake C₂ ${PT(C2)}: ${dx(C1, C2)} m east, ${dy(C1, C2)} m north; √(${dx(C1, C2)}² + ${dy(C1, C2)}²) = √(${sq(dx(C1, C2))} + ${sq(dy(C1, C2))}) = √${S(dist2(C1, C2))} = ${DT(dC12)} m.`, park: 'The map measures every section of the lap the same way.' },
    { full: 'a negative change squares to a positive, so the order of the points doesn’t matter; a root that isn’t whole is simplified or given as a decimal', sub: `C₁ to C₃ ${PT(C3)}: √${S(dist2(C1, C3))} = ${DT(dC13)}`, steps: ['Subtract the x’s and the y’s.', 'Square both and add.', 'Take the square root; simplify it if it isn’t whole.'], props: ['One change zero: the distance is the other change.'], errors: ['Adding the legs.', 'Forgetting the root.', 'Adding the coordinates instead of subtracting.'] }),
  perimeter: W('Perimeter on the grid',
    { concept: 'Add every side’s length, all the way round.', plain: 'A lap of straight sections is a polygon: its perimeter is the sum of its sides.', formula: 'P = side₁ + side₂ + … + the side back to the start', vars: [['side', 'each straight section, from the distance formula']],
      example: `The paddock (fictional), C₁C₂C₃C₄: ${S(dC12.value)} + ${S(dC23.value)} + ${S(dC12.value)} + ${S(dC23.value)} = ${S(PER)} m.`, park: 'The lap’s map length is its perimeter.' },
    { full: 'a map perimeter is a polygon of straight lines; a ridden lap bends and climbs, so it’s longer than any map polygon', sub: 'the map length alone can’t show a ridden length meets a limit', steps: ['List the corners in order.', 'Find each side.', 'Add them, including the side back to the start.'], props: ['A rectangle’s perimeter is 2(length + width).'], errors: ['Missing the side back to the start.', 'Going only halfway round.', 'Giving the area.'] }),
  // ---------------------------------------------------------------- Lesson 2
  midpoint: W('The midpoint',
    { concept: 'Halfway between two points: average the x’s and average the y’s.', plain: 'Add, then halve, for each coordinate.', formula: 'M = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)', vars: [['M', 'the midpoint']],
      example: `Halfway along the paddock’s side C₁C₂ (fictional): ((${C1[0]} + ${C2[0]}) ÷ 2, (${C1[1]} + ${C2[1]}) ÷ 2) = ${PT(MID12)}.`, park: 'On a straight, a junction is halfway between its arrows.' },
    { full: 'the midpoint is the 1 : 1 point of the segment; it’s the junction between its two arrows only on a straight', sub: 'where the route turns, the arrows’ midpoint is off the course', steps: ['Add the x’s and halve.', 'Add the y’s and halve.', 'Write the point, x first.'], props: ['The midpoint is the same distance from both ends.'], errors: ['Halving the difference.', 'Adding without halving.', 'Mixing x’s with y’s.'] }),
  endpoint: W('An endpoint from a midpoint',
    { concept: 'The step from the known end to the middle is the same as the step from the middle to the other end.', plain: 'Take the same step again past the middle.', formula: 'other end = 2 × midpoint − known end', vars: [['midpoint', 'the junction (or the given middle)'], ['known end', 'the arrow you have']],
      example: `In the paddock (fictional), ${PT(MID12)} is halfway between C₁ ${PT(C1)} and a lost stake: 2 × ${PT(MID12)} − ${PT(C1)} = ${PT(END)}.`, park: 'A lost arrow stake is found from its partner and the junction.' },
    { full: 'check the answer: the midpoint of the known end and your answer must be the given midpoint', sub: 'the step works in each coordinate on its own', steps: ['Find the step from the known end to the midpoint.', 'Add the same step to the midpoint.', 'Check with the midpoint formula.'], props: ['Two equal steps in a row make a straight line.'], errors: ['Taking the midpoint again.', 'Adding the midpoint and the end.', 'Stepping back toward the known end.'] }),
  diagonals: W('Using midpoints',
    { concept: 'Halfway points place things fairly, and they test shapes.', plain: 'If two diagonals share a midpoint, they cut each other in half.', formula: 'same midpoint ⇒ the diagonals bisect each other ⇒ a parallelogram', vars: [['diagonal', 'a segment joining opposite corners']],
      example: `The paddock (fictional): C₁C₃ and C₂C₄ both have the midpoint ${PT(MID13)}.`, park: 'A feed zone halfway along a straight is the lab’s rule, not a UCI rule.' },
    { full: 'a quadrilateral whose diagonals bisect each other is a parallelogram (CO.C.11); that alone doesn’t show right angles or equal sides', sub: 'a kite’s diagonals don’t share a midpoint', steps: ['Find both diagonals’ midpoints.', 'Compare them.', 'Claim only a parallelogram.'], props: ['A rectangle’s diagonals bisect each other and are equal.'], errors: ['Claiming a square from midpoints.', 'Using the midpoint rule where the course turns.'] }),
  // ---------------------------------------------------------------- Lesson 3
  slope: W('Slope on a map',
    { concept: 'Slope = change in y ÷ change in x: north over east.', plain: 'How far north a section goes for each metre east.', formula: 'm = (y₂ − y₁) ÷ (x₂ − x₁)', vars: [['m', 'the slope'], ['level line', 'm = 0'], ['north–south line', 'm undefined']],
      example: `The paddock’s side C₁ → C₂ (fictional): ${dy(C1, C2)} ÷ ${dx(C1, C2)} = ${S(m12)}.`, park: 'A section’s slope on the map is its heading.' },
    { full: 'the map slope says nothing about steepness: a section with a big map slope can be flat ground. A grade is a different slope in a side view (Algebra 1, Linear Relationships)', sub: 'two negative changes make a positive slope', steps: ['Subtract the y’s.', 'Subtract the x’s in the same order.', 'Divide and simplify; keep the sign.'], props: ['Swapping the two points gives the same slope.'], errors: ['x over y.', 'Losing a negative sign.', 'Mixing up 0 and undefined.', 'Reading the map slope as steepness.'] }),
  parperp: W('Parallel and perpendicular slopes',
    { concept: 'Parallel sections have equal slopes. Perpendicular sections have slopes that multiply to −1.', plain: 'For perpendicular: flip and change the sign.', formula: 'parallel: m₁ = m₂;  perpendicular: m₁ × m₂ = −1', vars: [['m₁, m₂', 'the two slopes']],
      example: `At the paddock’s corner C₂ (fictional): ${S(m12)} × (${S(m23)}) = ${S(m12.mul(m23))}, so C₁C₂ and C₂C₃ are perpendicular.`, park: 'A right-angle corner on the map can still be a curved turn on the ground: the map is the course’s skeleton.' },
    { full: 'a horizontal and a vertical line are perpendicular too, though their slopes can’t be multiplied', sub: `the perpendicular to ${S(m12)} is ${S(perpSlope(m12))}`, steps: ['Find both slopes.', 'Equal: parallel.', 'Product −1: perpendicular.'], props: ['Perpendicular slopes have opposite signs.'], errors: ['Flipping without changing the sign.', 'Changing the sign without flipping.', 'Calling perpendicular sections parallel.'] }),
  classify: W('Classifying with slopes',
    { concept: 'Count the pairs of parallel sides; check whether adjacent sides are perpendicular.', plain: 'Slopes show parallelograms, rectangles and trapezoids.', formula: 'two parallel pairs: a parallelogram; plus a right angle: a rectangle; one pair: a trapezoid', vars: [['pair', 'two opposite sides']],
      example: `The paddock (fictional): ${PAD_SLOPES.map(S).join(', ')}: two parallel pairs and a right angle, ${classifyBySlopes(PAD) === 'rectangle' ? 'a rectangle' : classifyBySlopes(PAD)}.`, park: 'Dev wants proof, not “it looks right”.' },
    { full: 'slopes alone can’t tell a square from a rectangle or a rhombus from a parallelogram: that needs lengths (Lesson 5)', sub: 'a trapezoid has exactly one pair of parallel sides', steps: ['Find all four slopes, in order round the shape.', 'Compare opposite sides.', 'Multiply adjacent slopes.'], props: ['A parallelogram with a right angle is a rectangle.'], errors: ['Claiming a square from slopes alone.', 'Naming a trapezoid a parallelogram.', 'Missing a right angle.'] }),
  // ---------------------------------------------------------------- Lesson 4
  lines: W('Equations of a line',
    { concept: 'Slope-intercept, y = mx + b: find m, then put a point in to find b. Point-slope, y − y₁ = m(x − x₁), uses a point straight away.', plain: 'Two ways to write the same line.', formula: 'y = mx + b;  y − y₁ = m(x − x₁)', vars: [['m', 'the slope'], ['b', 'the value of y at x = 0'], ['(x₁, y₁)', 'a point on the line']],
      example: `The paddock’s side through C₁ ${PT(C1)}, slope ${S(m12)} (fictional): ${C1[1]} = ${S(m12)} × ${C1[0]} + b = ${S(m12.mul(C1[0]))} + b, so b = ${S(LINE12.b)}: ${lineText(LINE12)}.`, park: 'Every section of the course has an equation on the map.' },
    { full: 'a horizontal line is y = (a number); a vertical line is x = (a number). Both forms describe the same line, and the checker accepts either unless the question asks for one', sub: `the same side through C₂: ${pointSlopeText(LINE12, C2)}, which is ${lineText(LINE12)}`, steps: ['Find the slope.', 'Put a point in and solve for b (or write point-slope at once).', 'Check with a second point.'], props: ['Any point on the line gives the same equation.'], errors: ['Using a point’s y as b.', 'Adding the point’s coordinates in point-slope form.', 'Writing y = for a vertical line.'] }),
  crossings: W('Parallel and perpendicular lines',
    { concept: 'A parallel line keeps the slope and gets a new b. A perpendicular line takes the negative reciprocal slope, then a new b through its point.', plain: 'Slope first, then the point.', formula: 'perpendicular slope = −1 ÷ m', vars: [['m', 'the section’s slope']],
      example: `A spectator path (fictional) with slope ${S(pathM)}, crossed at ${PT(PATH_A)}: slope ${S(CROSS.m)}; ${PATH_A[1]} = ${S(CROSS.m)} × ${PATH_A[0]} + b = ${S(CROSS.m.mul(PATH_A[0]))} + b, so ${lineText(CROSS)}.`, park: 'Crossings are drawn perpendicular to the course because that’s the shortest crossing.' },
    { full: 'the crossing at a level straight is vertical: x = (the point’s x); at a vertical section it’s level', sub: 'two crossings perpendicular to parallel sections are parallel to each other', steps: ['Find the section’s slope.', 'Flip it and change the sign.', 'Put the crossing point in for b.'], props: ['The slopes of a section and its crossing multiply to −1.'], errors: ['Using the section’s own slope.', 'Using the perpendicular slope for a parallel line.', 'Giving the original line again.'] }),
  bisector: W('Perpendicular bisectors',
    { concept: 'The line through the midpoint, perpendicular to the segment. Every point on it is the same distance from both ends (CO.C.9).', plain: 'Midpoint first, then the perpendicular slope.', formula: 'through M, with slope −1 ÷ m', vars: [['M', 'the segment’s midpoint'], ['m', 'the segment’s slope']],
      example: `Two tents (fictional) at ${PT(TENT1)} and ${PT(TENT2)}: midpoint ${PT(midpoint(TENT1, TENT2))}, slope ${S(slopeBetween(TENT1, TENT2))}, so the bisector has slope ${S(BIS.m)}: ${lineText(BIS)}.`, park: 'To place a post the same distance from two points, put it anywhere on their perpendicular bisector.' },
    { full: 'any point P on the bisector makes two right triangles with the ends that share a leg and have equal legs to the midpoint, so P is equidistant from both ends', sub: `the point ${PT(BIS_PT)} on it is ${DT(dBis)} m from both tents`, steps: ['Find the midpoint.', 'Find the perpendicular slope.', 'Write the line through the midpoint.'], props: ['A level segment’s bisector is vertical.'], errors: ['Drawing the perpendicular through an end, not the midpoint.'] }),
  // ---------------------------------------------------------------- Lesson 5
  place: W('Placing a figure',
    { concept: 'Slide the figure so a corner is at the origin: subtract that corner’s coordinates from every corner.', plain: 'A slide keeps every length, slope and angle (Unit 5).', formula: '(x, y) → (x − a, y − b), with (a, b) the chosen corner', vars: [['(a, b)', 'the corner moved to (0, 0)']],
      example: `The paddock (fictional) with C₁ at the origin: ${PLACED.map((p, i) => `${PN[i]} ${PT(p)}`).join(', ')}.`, park: 'Smaller numbers make the proof easier to read on the Unit 9 Report.' },
    { full: 'a rectangle with sides along the grid can go at (0, 0), (a, 0), (a, b), (0, b); a tilted rectangle keeps its tilt', sub: 'anything proved about the slid figure is true of the real one', steps: ['Choose a corner.', 'Subtract its coordinates from every corner.', 'Check one length before and after.'], props: ['A translation keeps size and shape.'], errors: ['Adding instead of subtracting.', 'Shifting one coordinate only.', 'A placement that changes the shape.'] }),
  prove: W('Proving with coordinates',
    { concept: 'Name what has to be true, compute it, then conclude.', plain: 'For a rectangle: both pairs of opposite sides parallel, and a right angle. For its size: the side lengths.', formula: 'equal slopes ⇒ parallel;  product −1 ⇒ perpendicular;  distances ⇒ sizes', vars: [['claim', 'what the rules or the theorem need']],
      example: `The paddock (fictional): slopes ${S(m12)} and ${S(m23)} (product ${S(m12.mul(m23))}), sides ${S(dC12.value)} and ${S(dC23.value)}: a rectangle ${S(dC12.value)} m long and ${S(dC23.value)} m wide.`, park: 'Dev signs off the box only with a proof.' },
    { full: 'another route: a parallelogram whose diagonals are equal is a rectangle (CO.C.11). The midsegment theorem: the segment joining two sides’ midpoints is parallel to the third side and half as long (CO.C.10)', sub: `in triangle C₁C₂C₃, the midpoints of C₁C₂ and C₁C₃ are ${DT(MIDSEG)} m apart: half of C₂C₃ (${DT(dC23)}), with the same slope`, steps: ['Say what you will show.', 'Compute the slopes, lengths or midpoints.', 'Say what each result means, then conclude.'], props: ['A proof names its reasons.'], errors: ['Stopping at “a parallelogram”.', 'Giving the full length for a midsegment.'] }),
  classifyGrid: W('Classifying on the grid',
    { concept: 'Triangles by their sides (equal lengths) and their angles (the longest side squared against the other two). Quadrilaterals by parallel sides, right angles and equal sides.', plain: 'Give the most exact name.', formula: 'c² = a² + b²: right;  c² < a² + b²: acute;  c² > a² + b²: obtuse', vars: [['c', 'the longest side']],
      example: `A tent pad (fictional) V₁ ${PT(V1)}, V₂ ${PT(V2)}, V₃ ${PT(V3)}: sides ${sV.map(x => DT(x)).join(', ')}; ${rest.map(x => `${DT(x)}²`).join(' + ')} ${CMP} ${DT(big)}²: ${TRI}.`, park: 'Grandstand pads (fictional) are named from their stakes.' },
    { full: 'a square is also a rectangle and a rhombus, but “square” is the answer: the most exact name', sub: 'equal sides and right angles: square; equal sides only: rhombus; right angles only: rectangle', steps: ['Find all the side lengths.', 'Find all the slopes.', 'Name it as exactly as you can.'], props: ['No protractor needed: squared lengths decide the angle type.'], errors: ['A less exact name.', 'Calling a rectangle a square from slopes alone.', 'The wrong angle type.'] })
};
