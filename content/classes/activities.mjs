// ============================================================
// CLASSES: learning activities (data only).
//
// An activity lives at its own route and is linked to curriculum SKILLS,
// not to a course page. A topic page lists every activity that teaches one
// of its skills, so one activity can appear in several topics or courses.
// `home` is the topic it belongs to first (shown first, used for the
// "back to topic" link).
//
// type: 'lab' | 'guided' | 'game' | 'practice'
// status: 'live' (shown) | 'draft' (hidden everywhere)
// sport: an id from content/sports.mjs (optional; 'mtb' when left out).
//        The sport whose course pages list it first. Its skills are the
//        shared ones, so its answers count the same for every sport.
//
// cover: a photo for the unit card on the course page (optional; one the lab
//        already shows). Without one, the card shows the lab's name.
// coverCredit: [text, url], shown on the card when the photo's licence asks for credit.
//
// tracking: how the activity reports student attempts (optional).
//   gameId:    the game id used with js/progress.js
//   questions: question kind ids (without the "<gameId>:" prefix) mapped
//              to the curriculum skill ids each one practices. These are
//              written into supabase/curriculum.sql by build-classes.mjs,
//              so every attempt counts toward those skills' progress.
//
// After editing, run  node scripts/build-classes.mjs
// ============================================================

// Slope Lab question objectives -> curriculum skills.
const S = 'alg1.slope-and-rate-of-change.';
const SLOPE_OBJECTIVES = {
  'rise-run':      [S + 'slope-as-rate'],
  'rise-over-run': [S + 'slope-as-rate', S + 'calculate-two-points'],
  'slope-types':   [S + 'interpret-sign', 'alg1.positive-and-negative-slope.classify-slope'],
  'grade':         [S + 'real-world-slope'],
  'two-points':    [S + 'calculate-two-points', 'geo.slope-review.calculate-slope'],
  'table':         ['alg1.linear-relationships.constant-rate', 'alg1.linear-relationships.linear-from-table'],
  'graph':         ['alg1.linear-relationships.compare-representations', 'alg1.graphing-linear-equations.graph-slope-intercept'],
  'equation':      ['alg1.slope-intercept-form.identify-m-and-b', 'alg1.slope-intercept-form.interpret-m-and-b'],
  'rate':          [S + 'real-world-slope', 'alg1.slope-intercept-form.interpret-m-and-b']
};
// Questions that practice something more specific than their objective.
const SLOPE_EXTRA = {
  F2: ['alg1.positive-and-negative-slope.direction'],
  F6: ['alg1.positive-and-negative-slope.classify-slope'],
  T6: ['alg1.positive-and-negative-slope.undefined-slope'],
  C1: ['alg1.writing-linear-equations.from-context'],
  C5: ['alg1.writing-linear-equations.from-two-points'],
  C7: ['alg1.writing-linear-equations.from-slope-and-point'],
  T8: ['alg1.writing-linear-equations.from-two-points'],
  T5: ['alg1.graphing-linear-equations.graph-slope-intercept'],
  A6: [S + 'real-world-slope'],
  C3: [S + 'real-world-slope'],
  C8: ['alg1.writing-linear-equations.from-context']
};
// Each Slope Lab question's objective (kept in step with
// learning-lab/slope-lab/content/questions.js; check-site.mjs verifies it).
const SLOPE_QUESTIONS = {
  F1: 'rise-run', F2: 'slope-types', F3: 'rise-over-run', F4: 'grade', F5: 'grade', F6: 'slope-types', F7: 'rise-run', F8: 'grade',
  A1: 'two-points', A2: 'two-points', A3: 'table', A4: 'table', A5: 'graph', A6: 'rise-over-run', A7: 'equation', A8: 'equation',
  C1: 'equation', C2: 'rate', C3: 'grade', C4: 'rate', C5: 'graph', C6: 'table', C7: 'equation', C8: 'rate',
  T1: 'two-points', T2: 'equation', T3: 'table', T4: 'table', T5: 'graph', T6: 'slope-types', T7: 'rate', T8: 'equation'
};
const slopeQuestionSkills = Object.fromEntries(Object.entries(SLOPE_QUESTIONS).map(([q, obj]) =>
  [q, [...new Set([...(SLOPE_OBJECTIVES[obj] || []), ...(SLOPE_EXTRA[q] || [])])]]));

// Map the Line (the Slope Lab, extended to all of Unit 3): its own question
// kinds and ideas (learning-lab/slope-lab/logic/questions.js). The original
// 32 questions keep the finer mapping above; ids are lower case, as recorded.
import { questionKinds as mapKinds } from '../../learning-lab/slope-lab/logic/questions.js';
const CP = 'alg1.coordinate-plane.', GOP = 'alg1.graphing-ordered-pairs.', PNS = 'alg1.positive-and-negative-slope.', LR = 'alg1.linear-relationships.', PR = 'alg1.proportional-relationships.';
const MAP_IDEAS = {
  axes:              [CP + 'read-axes'],
  quadrants:         [CP + 'read-axes'],
  'read-points':     [CP + 'name-points'],
  scales:            [CP + 'scales'],
  plot:              [GOP + 'plot-points', GOP + 'table-to-graph'],
  'read-graph':      [GOP + 'table-to-graph', CP + 'name-points'],
  patterns:          [GOP + 'describe-patterns'],
  slope:             [S + 'slope-as-rate', S + 'calculate-two-points'],
  grade:             [S + 'real-world-slope'],
  'slope-sign':      [S + 'interpret-sign', PNS + 'classify-slope', PNS + 'direction'],
  'constant-rate':   [LR + 'constant-rate'],
  linear:            [LR + 'linear-from-table'],
  representations:   [LR + 'compare-representations'],
  proportional:      [PR + 'proportional-or-not', PR + 'write-y-equals-kx'],
  'k-value':         [PR + 'constant-of-proportionality']
};
const legacySlope = Object.fromEntries(Object.entries(slopeQuestionSkills).map(([q, ss]) => [q.toLowerCase(), ss]));
const mapQuestionSkills = Object.fromEntries(Object.entries(mapKinds()).map(([q, ideas]) => [q, legacySlope[q] || [...new Set([...ideas.flatMap(i => MAP_IDEAS[i] || []), ...(/^(tr-und|fc-und|kc-tr-3|tx-kind)$/.test(q) ? [PNS + 'undefined-slope'] : [])])]]));

// Jump Trajectory Lab: the lab lists its own question kinds and the ideas
// each practices; here those ideas become curriculum skills.
import { questionKinds as jumpKinds } from '../../learning-lab/jump-trajectory-lab/logic/problems.js';
const G = 'alg1.graphing-quadratics.', VX = 'alg1.vertex-and-axis-of-symmetry.';
const JUMP_IDEAS = {
  recognize:   [G + 'recognize-parabola', G + 'graph-parabola'],
  vertex:      [G + 'read-features', VX + 'find-vertex'],
  max:         [G + 'read-features', VX + 'interpret-vertex'],
  zeros:       [G + 'read-features', 'alg1.solving-quadratics-by-factoring.interpret-roots'],
  axis:        [VX + 'axis-of-symmetry'],
  coefficient: [G + 'effect-of-a'],
  forms:       [G + 'equation-forms'],
  interpret:   [VX + 'interpret-vertex', 'alg1.applications-of-quadratic-functions.reasonable-answers']
};
const jumpQuestionSkills = Object.fromEntries(Object.entries(jumpKinds()).map(([q, ideas]) =>
  [q, [...new Set(ideas.flatMap(i => JUMP_IDEAS[i] || []))]]));

// Physics: Lab tools' question kinds (from supabase/progress.sql)
// -> physics skills. Kinds that don't practice physics are left out.
const PM = 'phys1.projectile-motion.', CM = 'phys1.uniform-circular-motion.', RD = 'phys1.rotational-dynamics.';
const FT = 'phys1.flat-turns.', BT = 'phys1.banked-turns.';
const FR = 'phys1.applications-of-newtons-laws.friction', UNITS = 'phys1.scientific-measurement.unit-conversions', TRIG = 'phys1.mathematics-review.trig-ratios';
const JUMP_LAB = {
  'clear-the-gap':         [PM + 'launch-variables', PM + 'predict-landing'],
  'minimum-speed':         [PM + 'launch-variables', PM + 'predict-landing'],
  'perfect-trajectory':    [PM + 'launch-variables', PM + 'flight'],
  'same-distance':         [PM + 'launch-variables'],
  'solve-before-jump':     [PM + 'components', PM + 'flight', PM + 'predict-landing'],
  'mission-prediction':    [PM + 'predict-landing'],
  'predict-speed-plus-20': [PM + 'launch-variables'],
  'predict-double-speed':  [PM + 'launch-variables', PM + 'flight'],
  'predict-angle-up-5':    [PM + 'launch-variables'],
  'predict-drop-landing':  [PM + 'flight', PM + 'independence']
};
const BERM_LAB = {
  'c1-predict': [CM + 'speed-and-radius'],
  'c1-accel':   [CM + 'centripetal-acceleration'],
  'c1-ratio':   [CM + 'speed-and-radius'],
  'c2-predict': [CM + 'speed-and-radius'],
  'c2-convert': [UNITS],
  'c2-accel':   [CM + 'centripetal-acceleration', CM + 'speed-and-radius'],
  'c3-predict': [BT + 'banking'],
  'c3-angle':   [BT + 'banking', TRIG],
  'c3-sim':     [BT + 'banking'],
  'c4-predict': [BT + 'banking', FR],
  'c4-flat':    [CM + 'centripetal-acceleration', FR],
  'c4-source':  [FT + 'centripetal-force'],
  'c5-predict': [FT + 'centripetal-force'],
  'c5-force':   [FT + 'centripetal-force'],
  'c5-grip':    [FT + 'centripetal-force', FR],
  'c6-predict': [BT + 'banking'],
  'c6-design':  [BT + 'banking'],
  'c6-math':    [BT + 'banking', FR],
  'c6-min':     [BT + 'banking', TRIG]
};
const GEAR_LAB = {
  'sheet-ratio':           [RD + 'gear-ratio'],
  'geo-gear-inches':       [RD + 'gear-ratio'],
  'sheet-development':     [RD + 'drivetrain'],
  'sheet-speed':           [RD + 'drivetrain'],
  'geo-circumference':     [RD + 'drivetrain'],
  'tune-prediction':       [RD + 'drivetrain'],
  'precalc-angular-speed': [RD + 'angular-velocity']
};

// Newton's Laws lesson: the lesson lists its own questions and the ideas each
// practices (learning-lab/newtons-laws/logic/lesson.js); here those ideas
// become curriculum skills.
import { questionKinds as newtonKinds } from '../../learning-lab/newtons-laws/logic/lesson.js';
const N7 = 'phys1.newtons-laws.', FB = 'phys1.free-body-diagrams.';
const NEWTON_IDEAS = {
  'force-types': [FB + 'free-body'], vector: ['phys1.vectors.scalars-vectors'], weight: [N7 + 'force-and-weight'], net: [FB + 'net-force'],
  balanced: [N7 + 'balanced-forces'], inertia: [N7 + 'inertia'], 'first-law': [N7 + 'inertia', N7 + 'balanced-forces'], 'second-law': [N7 + 'second-law'],
  'third-law': [N7 + 'third-law'], pairs: [N7 + 'third-law'], fbd: [FB + 'free-body'], incline: ['phys1.inclines.incline-components'], reasoning: [N7 + 'second-law']
};
const newtonQuestionSkills = Object.fromEntries(Object.entries(newtonKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => NEWTON_IDEAS[i] || []))]]));

// Introduction to Physics lesson: same pattern (learning-lab/intro-to-physics/logic/lesson.js).
import { questionKinds as introKinds } from '../../learning-lab/intro-to-physics/logic/lesson.js';
const M1 = 'phys1.introduction-to-physics.';
const INTRO_IDEAS = {
  'what-physics': [M1 + 'what-physics-studies'], phenomena: [M1 + 'phenomena'], 'physics-of-the-bike': [M1 + 'physics-of-the-bike'], 'matter-energy': [M1 + 'matter-energy'],
  systems: [M1 + 'systems'], models: [M1 + 'models-and-laws'], 'observation-explanation': [M1 + 'observation-explanation'], investigation: [M1 + 'investigation'], branches: [M1 + 'branches']
};
const introQuestionSkills = Object.fromEntries(Object.entries(introKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => INTRO_IDEAS[i] || []))]]));

// Race-Day Workshop (Algebra 2, Unit 1): the workshop lists its own question
// ids and the ideas each practices (learning-lab/race-day-workshop/logic/questions.js);
// here those ideas become curriculum skills.
import { questionKinds as raceDayKinds } from '../../learning-lab/race-day-workshop/logic/questions.js';
const EI = 'alg2.solving-equations-and-modeling-constraints.';
const RACE_DAY_IDEAS = {
  formula:         ['alg2.linear-equations-review.rearrange-formulas', 'alg2.linear-equations-review.solve-linear'],
  model:           [EI + 'model-with-equations'],
  'abs-eq':        ['alg2.absolute-value-equations.solve-abs-equations', 'alg2.absolute-value-equations.tolerance-problems'],
  'abs-ineq':      ['alg2.absolute-value-equations.solve-abs-inequalities', 'alg2.absolute-value-equations.tolerance-problems'],
  compound:        [EI + 'compound-inequalities'],
  'rational-eq':   ['alg2.rational-equations.clear-denominators', 'alg2.rational-equations-applications.average-speed'],
  'rational-ineq': [EI + 'rational-inequalities'],
  'radical-eq':    ['alg2.radical-equations.isolate-and-square'],
  verify:          [EI + 'check-solutions', 'alg2.radical-equations.extraneous'],
  domain:          [EI + 'domain-restrictions', 'alg2.rational-equations.excluded-values'],
  interpret:       [EI + 'interpret-solutions'],
  complex:         [EI + 'no-real-solution', 'alg2.complex-numbers.define-i', 'alg2.complex-solutions.graph-meaning']
};
const raceDayQuestionSkills = Object.fromEntries(Object.entries(raceDayKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => RACE_DAY_IDEAS[i] || []))]]));

// Ride Systems Lab (Algebra 2, Unit 2: Functions): same pattern
// (learning-lab/ride-systems-lab/logic/questions.js).
import { questionKinds as rideKinds } from '../../learning-lab/ride-systems-lab/logic/questions.js';
const FN = 'alg2.function-notation.', DR = 'alg2.domain-and-range.', CF = 'alg2.composite-functions.', TF = 'alg2.transformations-of-functions.', IF = 'alg2.inverse-functions.';
const RIDE_IDEAS = {
  notation:       [FN + 'interpret-notation'],
  evaluate:       [FN + 'evaluate-functions', FN + 'read-graphs-tables'],
  'input-output': [FN + 'input-output'],
  'domain-range': [DR + 'range-from-graph', DR + 'domain-in-context'],
  graph:          [FN + 'increasing-decreasing', FN + 'read-graphs-tables'],
  compose:        [CF + 'compose', CF + 'decompose'],
  order:          [CF + 'composition-order'],
  transform:      [TF + 'describe-transformations'],
  'transform-v':  [TF + 'shifts', TF + 'stretches-reflections'],
  'transform-h':  [TF + 'shifts', TF + 'stretches-reflections'],
  inverse:        [IF + 'find-inverse', IF + 'verify-inverse'],
  'one-to-one':   [IF + 'one-to-one', IF + 'horizontal-line-test'],
  restrict:       [IF + 'restrict-domain', DR + 'domain-restrictions'],
  operations:     [CF + 'operations-on-functions']
};
const rideQuestionSkills = Object.fromEntries(Object.entries(rideKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => RIDE_IDEAS[i] || []))]]));

// Bike Park Blueprint Lab (Algebra 2, Unit 3: Linear Systems and Matrices):
// same pattern (learning-lab/bike-park-blueprint-lab/logic/questions.js).
import { questionKinds as parkKinds } from '../../learning-lab/bike-park-blueprint-lab/logic/questions.js';
const SE = 'alg2.systems-of-equations.', TV = 'alg2.three-variable-systems.', MO = 'alg2.matrix-operations.', AM = 'alg2.applications-of-matrices.';
const PARK_IDEAS = {
  graphing:          [SE + 'graph-systems', SE + 'solve-two-variable'],
  substitution:      [SE + 'substitution', SE + 'solve-two-variable'],
  elimination:       [SE + 'elimination', SE + 'solve-two-variable'],
  classify:          [SE + 'classify-systems'],
  'three-var':       [TV + 'solve-three', TV + 'eliminate-to-two'],
  gaussian:          [TV + 'row-operations'],
  augmented:         [TV + 'augmented-matrix'],
  'add-sub':         [MO + 'add-scale'],
  scalar:            [MO + 'add-scale'],
  multiply:          [MO + 'multiply-matrices'],
  dimensions:        [MO + 'dimensions'],
  'matrix-equation': [AM + 'matrix-equations'],
  inverse:           [MO + 'determinant-inverse', AM + 'matrix-equations'],
  applications:      [AM + 'organize-data'],
  model:             [SE + 'model-systems', TV + 'model-three'],
  interpret:         [SE + 'interpret-solution'],
  verify:            [SE + 'interpret-solution'],
  optimize:          [SE + 'systems-of-inequalities']
};
const parkQuestionSkills = Object.fromEntries(Object.entries(parkKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => PARK_IDEAS[i] || []))]]));

// Trail Dynamics Lab (Algebra 2, Unit 4: Quadratic Functions): same pattern
// (learning-lab/trail-dynamics-lab/logic/questions.js).
import { questionKinds as trailKinds } from '../../learning-lab/trail-dynamics-lab/logic/questions.js';
const QG = 'alg2.quadratic-graphs.', VF = 'alg2.vertex-form.', CTS = 'alg2.completing-the-square.', QF = 'alg2.quadratic-formula.', CS = 'alg2.complex-solutions.';
const TRAIL_IDEAS = {
  recognize:         [QG + 'recognize-quadratic'],
  features:          [QG + 'key-features'],
  standard:          [QG + 'graph-forms', QG + 'convert-forms'],
  vertex:            [VF + 'read-vertex-form', VF + 'write-vertex-form'],
  factored:          [QG + 'graph-forms', QG + 'convert-forms'],
  transform:         [QG + 'transformations'],
  factoring:         [QG + 'factor-zeros'],
  'complete-square': [CTS + 'complete-square', CTS + 'convert-to-vertex'],
  'square-root':     [CTS + 'square-root-property'],
  formula:           [QF + 'use-formula', QF + 'derive-formula'],
  discriminant:      [QF + 'discriminant'],
  complex:           [CS + 'complex-roots', CS + 'conjugate-pairs', CS + 'graph-meaning'],
  model:             [QG + 'quadratic-models'],
  interpret:         [QF + 'interpret-solutions'],
  'domain-range':    [QG + 'domain-range'],
  system:            ['alg2.systems-of-equations.linear-quadratic'],
  'complex-arith':   ['alg2.complex-numbers.complex-arithmetic', 'alg2.complex-numbers.define-i']
};
const trailQuestionSkills = Object.fromEntries(Object.entries(trailKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => TRAIL_IDEAS[i] || []))]]));

// Pump Track Profile Lab question skills, from the lab's own idea tags
// (learning-lab/pump-track-lab/logic/questions.js).
import { questionKinds as pumpKinds } from '../../learning-lab/pump-track-lab/logic/questions.js';
const PG = 'alg2.polynomial-graphs.', PO = 'alg2.polynomial-operations.', RZ = 'alg2.roots-and-zeros.', RF = 'alg2.remainder-and-factor-theorems.', FH = 'alg2.factoring-higher-degree-polynomials.';
const PUMP_IDEAS = {
  recognize:       [PG + 'identify-polynomial'],
  degree:          [PG + 'degree-leading'],
  leading:         [PG + 'degree-leading'],
  'end-behavior':  [PG + 'end-behavior'],
  turning:         [PG + 'turning-points'],
  add:             [PO + 'operate'],
  subtract:        [PO + 'operate'],
  multiply:        [PO + 'operate'],
  expand:          [PO + 'expand-factored'],
  zeros:           [RZ + 'zeros-factors', RF + 'build-polynomials'],
  factoring:       [FH + 'factor-with-known-root'],
  multiplicity:    [PG + 'zeros-multiplicity'],
  graphing:        [PG + 'zeros-multiplicity', PG + 'sign-intervals'],
  'rational-zero': [RZ + 'rational-root-theorem', RZ + 'find-all-zeros'],
  synthetic:       [PO + 'synthetic-division'],
  'long-division': [PO + 'long-division'],
  remainder:       [RF + 'remainder-theorem'],
  'factor-theorem':[RF + 'factor-theorem'],
  interpret:       [PG + 'polynomial-models'],
  complex:         [RZ + 'fundamental-theorem', 'alg2.complex-solutions.conjugate-pairs']
};
const pumpQuestionSkills = Object.fromEntries(Object.entries(pumpKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => PUMP_IDEAS[i] || []))]]));

// Enduro Route Intelligence Lab question skills, from the lab's own idea tags
// (learning-lab/enduro-route-lab/logic/questions.js).
import { questionKinds as enduroKinds } from '../../learning-lab/enduro-route-lab/logic/questions.js';
const GRF = 'alg2.graphing-rational-functions.', REX = 'alg2.rational-expressions.', RQA = 'alg2.rational-equations-applications.', RAF = 'alg2.radical-functions.', ASY = 'alg2.asymptotes.', RDE = 'alg2.radical-equations.', RE1 = 'alg2.rational-equations.';
const ENDURO_IDEAS = {
  evaluate:            [GRF + 'evaluate-rational'],
  domain:              [GRF + 'rational-domain', RE1 + 'excluded-values'],
  simplify:            [REX + 'simplify-rational'],
  add:                 [REX + 'add-subtract'],
  subtract:            [REX + 'add-subtract'],
  multiply:            [REX + 'multiply-divide'],
  divide:              [REX + 'multiply-divide'],
  vertical:            [ASY + 'vertical-asymptotes'],
  horizontal:          [ASY + 'horizontal-asymptotes'],
  hole:                [GRF + 'intercepts-holes'],
  transform:           [GRF + 'reciprocal-transformations'],
  'rational-eq':       [RQA + 'solve-rational-eq', RE1 + 'clear-denominators'],
  context:             [RQA + 'rational-models', RQA + 'average-speed'],
  inverse:             [RQA + 'inverse-variation'],
  'radical-eval':      [RAF + 'evaluate-radicals'],
  'radical-domain':    [RAF + 'radical-domain'],
  'sqrt-graph':        [RAF + 'graph-radicals'],
  'cube-root':         [RAF + 'graph-radicals'],
  'radical-transform': [RAF + 'radical-transformations'],
  exponents:           [RAF + 'rational-exponent-form', RDE + 'rational-exponents'],
  'radical-simplify':  [RAF + 'simplify-radicals'],
  'radical-eq':        [RDE + 'isolate-and-square'],
  extraneous:          [RDE + 'extraneous'],
  'radical-model':     [RAF + 'radical-models'],
  slant:               [ASY + 'slant-asymptotes']
};
const enduroQuestionSkills = Object.fromEntries(Object.entries(enduroKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => ENDURO_IDEAS[i] || []))]]));

// Suspension & Systems Lab question skills, from the lab's own idea tags
// (learning-lab/suspension-systems-lab/logic/questions.js).
import { questionKinds as suspensionKinds } from '../../learning-lab/suspension-systems-lab/logic/questions.js';
const EXF = 'alg2.exponential-functions.', EGD = 'alg2.exponential-growth-and-decay.', LOG = 'alg2.logarithms.', LPR = 'alg2.logarithmic-properties.', APP = 'alg2.applications.', GSQ = 'alg2.geometric-sequences.';
const SUSPENSION_IDEAS = {
  recognize:      [EGD + 'compare-models', GSQ + 'arith-or-geom'],
  factors:        [EGD + 'growth-factor'],
  growth:         [EGD + 'growth-decay-models'],
  decay:          [EGD + 'growth-decay-models'],
  geometric:      [GSQ + 'common-ratio'],
  recursive:      [GSQ + 'recursive-geometric'],
  explicit:       [GSQ + 'geometric-rule'],
  'exp-graph':    [EXF + 'graph-exponentials', EXF + 'exp-domain-asymptote'],
  'exp-transform':[EXF + 'exponential-transformations'],
  compare:        [EGD + 'compare-models'],
  'base-e':       [EXF + 'base-e'],
  continuous:     [EXF + 'continuous-models'],
  'solve-exp':    [LPR + 'solve-exp-log'],
  'log-notation': [LOG + 'evaluate-logs'],
  conversion:     [LOG + 'log-exponential-forms'],
  'common-log':   [LOG + 'natural-common-logs'],
  'natural-log':  [LOG + 'natural-common-logs'],
  'log-graph':    [LOG + 'graph-logs', LOG + 'log-domain'],
  product:        [LPR + 'expand-condense'],
  quotient:       [LPR + 'expand-condense'],
  power:          [LPR + 'expand-condense'],
  'change-base':  [LPR + 'change-of-base'],
  'solve-log':    [LPR + 'solve-exp-log'],
  inverse:        [LOG + 'log-inverse'],
  suspension:     [EGD + 'growth-decay-models', APP + 'model-data'],
  event:          [EGD + 'growth-decay-models'],
  sound:          [APP + 'sound-level', APP + 'log-scales'],
  time:           [EGD + 'solve-for-time', APP + 'doubling-half-life'],
  series:         ['alg2.series.geometric-series']
};
const suspensionQuestionSkills = Object.fromEntries(Object.entries(suspensionKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => SUSPENSION_IDEAS[i] || []))]]));

// Enduro Race Intelligence Lab question skills, from the lab's own idea tags
// (learning-lab/race-intelligence-lab/logic/questions.js).
import { questionKinds as raceKinds } from '../../learning-lab/race-intelligence-lab/logic/questions.js';
const PRB = 'alg2.probability.', CPR = 'alg2.conditional-probability.', CMB = 'alg2.combinations-and-permutations.', STA = 'alg2.statistical-analysis.';
const RACE_IDEAS = {
  'sample-space':       [PRB + 'sample-spaces'],
  'mutually-exclusive': [PRB + 'mutually-exclusive'],
  'not-exclusive':      [PRB + 'addition-rule', PRB + 'compound-events'],
  addition:             [PRB + 'addition-rule'],
  multiplication:       [PRB + 'multiplication-rule', PRB + 'compound-events'],
  conditional:          [CPR + 'conditional-formula'],
  independent:          [PRB + 'independent-events'],
  dependent:            [PRB + 'independent-events'],
  'two-way':            [CPR + 'two-way-tables'],
  joint:                [CPR + 'joint-marginal'],
  marginal:             [CPR + 'joint-marginal'],
  'conditional-rf':     [CPR + 'interpret-conditional'],
  mean:                 [STA + 'center-spread'],
  median:               [STA + 'center-spread'],
  range:                [STA + 'center-spread'],
  sd:                   [STA + 'center-spread'],
  histogram:            [STA + 'center-spread'],
  normal:               [STA + 'normal-distribution'],
  empirical:            [STA + 'empirical-rule'],
  'z-score':            [STA + 'normal-distribution'],
  percentile:           [STA + 'percentiles'],
  'pop-sample':         [STA + 'populations-samples'],
  'random-sampling':    [STA + 'sampling-methods'],
  proportion:           [STA + 'populations-samples'],
  'sampling-dist':      [STA + 'sampling-distributions'],
  'standard-error':     [STA + 'sampling-distributions'],
  moe:                  [STA + 'margin-of-error'],
  'study-design':       [STA + 'study-design'],
  randomized:           [STA + 'study-design'],
  significance:         [STA + 'randomization-tests'],
  claims:               [STA + 'evaluate-claims'],
  counting:             [CMB + 'permutations', CMB + 'combinations']
};
const raceQuestionSkills = Object.fromEntries(Object.entries(raceKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => RACE_IDEAS[i] || []))]]));

// The Dream Line Project: tracked ideas -> curriculum skills
// (learning-lab/dream-line-project/logic/questions.js).
import { questionKinds as dreamKinds } from '../../learning-lab/dream-line-project/logic/questions.js';
const VAE = 'alg1.variables-and-expressions.', EVE = 'alg1.evaluating-expressions.', OOO = 'alg1.order-of-operations.', PRN = 'alg1.properties-of-real-numbers.';
const DREAM_IDEAS = {
  'write-expr':         [VAE + 'write-expressions'],
  parts:                [VAE + 'identify-parts'],
  interpret:            [VAE + 'interpret-expressions'],
  substitute:           [EVE + 'substitute-values'],
  negatives:            [EVE + 'evaluate-with-negatives'],
  'fractions-decimals': [EVE + 'evaluate-with-negatives'],
  formulas:             [EVE + 'evaluate-formulas'],
  order:                [OOO + 'apply-order'],
  grouping:             [OOO + 'grouping-symbols'],
  errors:               [OOO + 'spot-errors'],
  'number-sets':        [PRN + 'classify-numbers'],
  properties:           [PRN + 'name-properties'],
  distributive:         [PRN + 'distributive-property'],
  'like-terms':         [PRN + 'distributive-property']
};
const dreamQuestionSkills = Object.fromEntries(Object.entries(dreamKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => DREAM_IDEAS[i] || []))]]));

// The Dream Line Goes Pro: tracked ideas -> curriculum skills
// (learning-lab/dream-line-goes-pro/logic/questions.js).
import { questionKinds as proKinds } from '../../learning-lab/dream-line-goes-pro/logic/questions.js';
const OSE = 'alg1.one-step-equations.', MSE = 'alg1.multi-step-equations.', VBS = 'alg1.variables-on-both-sides.', LIT = 'alg1.literal-equations.', INQ = 'alg1.inequalities.';
const PRO_IDEAS = {
  inverse:            [OSE + 'inverse-operations'],
  check:              [OSE + 'check-solutions'],
  'write-one':        [OSE + 'write-one-step'],
  'multi-step':       [MSE + 'solve-multi-step'],
  distribute:         [MSE + 'distribute-and-combine'],
  'write-multi':      [MSE + 'model-and-solve'],
  'both-sides':       [VBS + 'collect-variables'],
  special:            [VBS + 'special-cases'],
  'when-equal':       [VBS + 'catch-up-problems'],
  rearrange:          [LIT + 'solve-for-variable', LIT + 'rearrange-formulas'],
  'use-formula':      [LIT + 'use-rearranged'],
  inequality:         [INQ + 'solve-inequalities'],
  flip:               [INQ + 'solve-inequalities'],
  'graph-inequality': [INQ + 'graph-inequalities'],
  compound:           [INQ + 'compound-inequalities'],
  constraints:        [INQ + 'model-constraints']
};
const proQuestionSkills = Object.fromEntries(Object.entries(proKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => PRO_IDEAS[i] || []))]]));

// Frame the Line: tracked ideas -> curriculum skills
// (learning-lab/frame-the-line/logic/questions.js), plus a few questions that
// practice a more specific skill than their idea.
import { questionKinds as filmKinds } from '../../learning-lab/frame-the-line/logic/questions.js';
const WLE = 'alg1.writing-linear-equations.', SIF = 'alg1.slope-intercept-form.', PSF = 'alg1.point-slope-form.', GLE = 'alg1.graphing-linear-equations.', DRA = 'alg1.domain-and-range.', FNO = 'alg1.function-notation.';
const FILM_IDEAS = {
  'write-eq':    [WLE + 'from-context'],
  'slope-int':   [SIF + 'identify-m-and-b'],
  'context-mb':  [SIF + 'interpret-m-and-b'],
  rearrange:     [SIF + 'rewrite-to-slope-intercept'],
  'point-slope': [PSF + 'write-point-slope'],
  convert:       [PSF + 'convert-forms'],
  graph:         [GLE + 'graph-slope-intercept'],
  intercepts:    [GLE + 'graph-intercepts'],
  'hv-lines':    [GLE + 'horizontal-vertical'],
  domain:        [DRA + 'reasonable-domain'],
  range:         [DRA + 'find-domain-range'],
  interval:      [DRA + 'interval-notation'],
  'is-function': [FNO + 'is-it-a-function'],
  evaluate:      [FNO + 'evaluate-f-of-x'],
  'fn-context':  [FNO + 'interpret-notation']
};
const FILM_EXTRA = {
  'w-sp-b': [WLE + 'from-slope-and-point'], 'w-sp-eq': [WLE + 'from-slope-and-point'],
  'w-2p-m': [WLE + 'from-two-points'], 'w-2p-b': [WLE + 'from-two-points'], 'w-2p-eq': [WLE + 'from-two-points'], 'wx-m': [WLE + 'from-two-points'], 'wx-eq': [WLE + 'from-two-points'], 'fa-2pt': [WLE + 'from-two-points'],
  'ps-choose-a': [PSF + 'choose-a-form'], 'ps-choose-b': [PSF + 'choose-a-form'],
  'kc-wr-1': [WLE + 'from-slope-and-point'], 'kc-wr-2': [WLE + 'from-two-points'], 'kc-ps-3': [PSF + 'choose-a-form'],   // spec addendum 1
  'dr-g-dom': [DRA + 'find-domain-range'], 'dr-dots': [DRA + 'find-domain-range'], 'dr-table': [DRA + 'find-domain-range']
};
const filmQuestionSkills = Object.fromEntries(Object.entries(filmKinds()).map(([q, ideas]) => [q, [...new Set([...ideas.flatMap(i => FILM_IDEAS[i] || []), ...(FILM_EXTRA[q] || [])])]]));

// Uplift: tracked ideas -> curriculum skills (learning-lab/uplift/logic/questions.js).
import { questionKinds as upliftKinds } from '../../learning-lab/uplift/logic/questions.js';
const GSY = 'alg1.graphing-systems.', SUB = 'alg1.substitution.', ELI = 'alg1.elimination.', APS = 'alg1.applications-of-systems.';
const UPLIFT_IDEAS = {
  'graph-solve':   [GSY + 'solve-by-graphing'],
  'num-solutions': [GSY + 'number-of-solutions'],
  interpret:       [GSY + 'interpret-intersection'],
  substitute:      [SUB + 'solve-by-substitution'],
  'choose-var':    [SUB + 'choose-variable'],
  verify:          [SUB + 'check-system-solution'],
  eliminate:       [ELI + 'solve-by-elimination'],
  scale:           [ELI + 'scale-equations'],
  method:          [ELI + 'choose-method'],
  model:           [APS + 'model-with-systems'],
  'break-even':    [APS + 'break-even'],
  mixture:         [APS + 'mixture-and-rate'],
  rate:            [APS + 'mixture-and-rate']
};
const upliftQuestionSkills = Object.fromEntries(Object.entries(upliftKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => UPLIFT_IDEAS[i] || []))]]));

// Project Evolve: tracked ideas -> curriculum skills (learning-lab/project-evolve/logic/questions.js).
import { questionKinds as evolveKinds } from '../../learning-lab/project-evolve/logic/questions.js';
const EXR = 'alg1.exponent-rules.', SCN = 'alg1.scientific-notation.', EXG = 'alg1.exponential-growth.', EXD = 'alg1.exponential-decay.';
const EVOLVE_IDEAS = {
  repeated: [EXR + 'product-quotient-rules'], product: [EXR + 'product-quotient-rules'], quotient: [EXR + 'product-quotient-rules'],
  'power-power': [EXR + 'power-rules'], 'power-product': [EXR + 'power-rules'],
  zero: [EXR + 'zero-negative-exponents'], negative: [EXR + 'zero-negative-exponents'],
  'to-sci': [SCN + 'convert-notation'], 'to-standard': [SCN + 'convert-notation'],
  'sci-multiply': [SCN + 'compute-scientific'], 'sci-divide': [SCN + 'compute-scientific'],
  compare: [SCN + 'compare-magnitudes'], units: [SCN + 'compare-magnitudes'],
  'growth-identify': [EXG + 'identify-growth'], 'growth-factor': [EXG + 'identify-growth'],
  'growth-model': [EXG + 'write-growth-model'], 'growth-evaluate': [EXG + 'write-growth-model'],
  'lin-vs-exp': [EXG + 'linear-vs-exponential'],
  'decay-identify': [EXD + 'identify-decay'], 'decay-factor': [EXD + 'identify-decay'], 'decay-compare': [EXD + 'identify-decay'], limits: [EXD + 'identify-decay'],
  'decay-model': [EXD + 'write-decay-model'], 'decay-evaluate': [EXD + 'write-decay-model'],
  target: [EXD + 'half-life-style']
};
const evolveQuestionSkills = Object.fromEntries(Object.entries(evolveKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => EVOLVE_IDEAS[i] || []))]]));

// Wrap Lab: tracked ideas -> curriculum skills (learning-lab/wrap-lab/logic/questions.js).
import { questionKinds as wrapKinds } from '../../learning-lab/wrap-lab/logic/questions.js';
const ASP = 'alg1.adding-and-subtracting-polynomials.', MUP = 'alg1.multiplying-polynomials.', FEX = 'alg1.factoring-expressions.', FQD = 'alg1.factoring-quadratics.';
const WRAP_IDEAS = {
  classify: [ASP + 'classify-polynomials'], 'like-terms': [ASP + 'add-polynomials'], add: [ASP + 'add-polynomials'], subtract: [ASP + 'subtract-polynomials'],
  'mono-mult': [MUP + 'multiply-polynomials'], binomial: [MUP + 'multiply-binomials'], 'square-sum': [MUP + 'special-products'], 'diff-squares-x': [MUP + 'special-products'], 'poly-mult': [MUP + 'multiply-polynomials'],
  gcf: [FEX + 'gcf'], grouping: [FEX + 'grouping'], verify: [FEX + 'check-factoring'],
  monic: [FQD + 'factor-x2-bx-c'], 'non-monic': [FQD + 'factor-ax2-bx-c'], 'perfect-square': [FQD + 'special-patterns'], 'diff-squares': [FQD + 'special-patterns'], prime: [FQD + 'factor-x2-bx-c']
};
const wrapQuestionSkills = Object.fromEntries(Object.entries(wrapKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => WRAP_IDEAS[i] || []))]]));

// The Split Report: tracked ideas -> curriculum skills (learning-lab/split-report/logic/questions.js).
import { questionKinds as splitKinds } from '../../learning-lab/split-report/logic/questions.js';
const DRP = 'alg1.data-representation.', SCP = 'alg1.scatter-plots.', COR = 'alg1.correlation.', LBF = 'alg1.lines-of-best-fit.';
const SPLIT_IDEAS = {
  'choose-display': [DRP + 'choose-display'], 'dot-plot': [DRP + 'choose-display'], histogram: [DRP + 'choose-display'], 'box-plot': [DRP + 'center-and-spread'],
  center: [DRP + 'center-and-spread'], spread: [DRP + 'center-and-spread'], compare: [DRP + 'compare-distributions'],
  'plot-pairs': [SCP + 'make-scatter'], association: [SCP + 'describe-association'], form: [SCP + 'describe-association'], outliers: [SCP + 'outliers'],
  'direction-strength': [COR + 'strength-direction'], 'r-meaning': [COR + 'correlation-coefficient'], 'r-outlier': [COR + 'correlation-coefficient'], causation: [COR + 'not-causation'],
  'fit-line': [LBF + 'fit-line'], 'slope-meaning': [LBF + 'interpret-fit'], 'intercept-meaning': [LBF + 'interpret-fit'], predict: [LBF + 'predict-and-residuals'], residuals: [LBF + 'predict-and-residuals'], extrapolation: [LBF + 'predict-and-residuals']
};
const splitQuestionSkills = Object.fromEntries(Object.entries(splitKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => SPLIT_IDEAS[i] || []))]]));

// Pump Track Architect: tracked ideas -> curriculum skills (learning-lab/pump-track-architect/logic/questions.js).
import { questionKinds as ptaKinds } from '../../learning-lab/pump-track-architect/logic/questions.js';
const GQ = 'alg1.graphing-quadratics.', VAS = 'alg1.vertex-and-axis-of-symmetry.', SQF = 'alg1.solving-quadratics-by-factoring.', QFM = 'alg1.quadratic-formula.', AQF = 'alg1.applications-of-quadratic-functions.';
const PTA_IDEAS = {
  recognize: [GQ + 'recognize-parabola'], direction: [GQ + 'graph-parabola'], 'effect-of-a': [GQ + 'effect-of-a'], intercepts: [GQ + 'read-features'], forms: [GQ + 'equation-forms', GQ + 'graph-parabola'],
  'vertex-formula': [VAS + 'find-vertex'], axis: [VAS + 'axis-of-symmetry'], 'max-min': [VAS + 'interpret-vertex'], 'interpret-vertex': [VAS + 'interpret-vertex'],
  'zero-product': [SQF + 'zero-product'], 'standard-first': [SQF + 'standard-form-first'], 'factor-solve': [SQF + 'zero-product'], 'interpret-roots': [SQF + 'interpret-roots'],
  formula: [QFM + 'use-formula'], discriminant: [QFM + 'discriminant'], 'choose-method': [QFM + 'choose-method'],
  optimize: [AQF + 'maximize-minimize'], projectile: [AQF + 'projectile-motion'], reasonable: [AQF + 'reasonable-answers']
};
const ptaQuestionSkills = Object.fromEntries(Object.entries(ptaKinds()).map(([q, ideas]) => [q, [...new Set(ideas.flatMap(i => PTA_IDEAS[i] || []))]]));

// Lift Line (Mathlete Ski): tracked ideas are the unit's skill ids themselves (learning-lab/lift-line/logic/questions.js).
import { questionKinds as liftKinds, skillOf as liftSkill } from '../../learning-lab/lift-line/logic/questions.js';
const liftQuestionSkills = Object.fromEntries(Object.entries(liftKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(liftSkill))]]));
// Drawing Board (Geometry Unit 1): tracked ideas are the unit's skill ids themselves (learning-lab/drawing-board/logic/questions.js).
import { questionKinds as boardKinds, skillOf as boardSkill } from '../../learning-lab/drawing-board/logic/questions.js';
const boardQuestionSkills = Object.fromEntries(Object.entries(boardKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(boardSkill))]]));
// Panel Point (Geometry Unit 3): tracked ideas are the unit's skill ids themselves (learning-lab/panel-point/logic/questions.js).
import { questionKinds as panelKinds, skillOf as panelSkill } from '../../learning-lab/panel-point/logic/questions.js';
const panelQuestionSkills = Object.fromEntries(Object.entries(panelKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(panelSkill))]]));
// Wayfinder (Geometry Unit 4): tracked ideas are the unit's skill ids themselves (learning-lab/wayfinder/logic/questions.js).
import { questionKinds as wayKinds, skillOf as waySkill } from '../../learning-lab/wayfinder/logic/questions.js';
const wayQuestionSkills = Object.fromEntries(Object.entries(wayKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(waySkill))]]));
// Halfturn (Geometry Unit 5): tracked ideas are the unit's skill ids themselves (learning-lab/halfturn/logic/questions.js).
import { questionKinds as halfKinds, skillOf as halfSkill } from '../../learning-lab/halfturn/logic/questions.js';
const halfQuestionSkills = Object.fromEntries(Object.entries(halfKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(halfSkill))]]));
// Quad Sheet (Geometry Unit 6): tracked ideas are the unit's skill ids themselves (learning-lab/quad-sheet/logic/questions.js).
import { questionKinds as quadKinds, skillOf as quadSkill } from '../../learning-lab/quad-sheet/logic/questions.js';
const quadQuestionSkills = Object.fromEntries(Object.entries(quadKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(quadSkill))]]));
// Center Line (Geometry Unit 2): tracked ideas are the unit's skill ids themselves (learning-lab/center-line/logic/questions.js).
import { questionKinds as centerLineKinds, skillOf as centerLineSkill } from '../../learning-lab/center-line/logic/questions.js';
const centerLineQuestionSkills = Object.fromEntries(Object.entries(centerLineKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(centerLineSkill))]]));
// Wheel Bench (Geometry Unit 7): tracked ideas are the unit's skill ids themselves (learning-lab/wheel-bench/logic/questions.js).
import { questionKinds as wheelBenchKinds, skillOf as wheelBenchSkill } from '../../learning-lab/wheel-bench/logic/questions.js';
const wheelBenchQuestionSkills = Object.fromEntries(Object.entries(wheelBenchKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(wheelBenchSkill))]]));
// Cycle Count (Algebra 2 Unit 8): tracked ideas are the unit's skill ids themselves (learning-lab/cycle-count/logic/questions.js).
import { questionKinds as cycleKinds, skillOf as cycleSkill } from '../../learning-lab/cycle-count/logic/questions.js';
const cycleQuestionSkills = Object.fromEntries(Object.entries(cycleKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(cycleSkill))]]));

// Runoff (Geometry Unit 8): tracked ideas are the unit's skill ids themselves (learning-lab/runoff/logic/questions.js).
import { questionKinds as runoffKinds, skillOf as runoffSkill } from '../../learning-lab/runoff/logic/questions.js';
const runoffQuestionSkills = Object.fromEntries(Object.entries(runoffKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(runoffSkill))]]));

// Lap Map (Geometry Unit 9): tracked ideas are the unit's skill ids themselves (learning-lab/lap-map/logic/questions.js).
import { questionKinds as lapMapKinds, skillOf as lapMapSkill } from '../../learning-lab/lap-map/logic/questions.js';
const lapMapQuestionSkills = Object.fromEntries(Object.entries(lapMapKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(lapMapSkill))]]));

// Frame by Frame (Physics Unit 2, Kinematics): tracked ideas map to phys1.<topic>.<skill> (learning-lab/frame-by-frame/logic/questions.js).
import { questionKinds as fbfKinds, skillOf as fbfSkill } from '../../learning-lab/frame-by-frame/logic/questions.js';
const FRAME_BY_FRAME = Object.fromEntries(Object.entries(fbfKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(fbfSkill))]]));
// Speed Without Pedals (Physics Unit 4, Work, Energy, and Power): tracked ideas map to phys1.<topic>.<skill> (learning-lab/speed-without-pedals/logic/questions.js).
import { questionKinds as swpKinds, skillOf as swpSkill } from '../../learning-lab/speed-without-pedals/logic/questions.js';
const SPEED_WITHOUT_PEDALS = Object.fromEntries(Object.entries(swpKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(swpSkill))]]));
// Two Bodies (Physics Unit 5, Momentum, Impulse, and Collisions): tracked ideas map to phys1.<topic>.<skill> (learning-lab/two-bodies/logic/questions.js).
import { questionKinds as twbKinds, skillOf as twbSkill } from '../../learning-lab/two-bodies/logic/questions.js';
const TWO_BODIES = Object.fromEntries(Object.entries(twbKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(twbSkill))]]));
// Speed by Design (Physics Unit 6, Circular Motion and Gravitation): tracked ideas map to phys1.<topic>.<skill> (learning-lab/speed-by-design/logic/questions.js).
import { questionKinds as sbdKinds, skillOf as sbdSkill } from '../../learning-lab/speed-by-design/logic/questions.js';
const SPEED_BY_DESIGN = Object.fromEntries(Object.entries(sbdKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(sbdSkill))]]));
// Assist Mode (Physics Unit 7, Rotation, Torque, and Mechanical Advantage): tracked ideas map to phys1.<topic>.<skill> (learning-lab/assist-mode/logic/questions.js).
import { questionKinds as asmKinds, skillOf as asmSkill } from '../../learning-lab/assist-mode/logic/questions.js';
const ASSIST_MODE = Object.fromEntries(Object.entries(asmKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(asmSkill))]]));
// Glacier to Valley (Physics Unit 8, Fluids, Pressure, and Hydraulics): tracked ideas map to phys1.<topic>.<skill> (learning-lab/glacier-to-valley/logic/questions.js).
import { questionKinds as gtvKinds, skillOf as gtvSkill } from '../../learning-lab/glacier-to-valley/logic/questions.js';
const GLACIER_TO_VALLEY = Object.fromEntries(Object.entries(gtvKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(gtvSkill))]]));
// Hot Rotor (Physics Unit 9, Thermal Physics): tracked ideas map to phys1.<topic>.<skill> (learning-lab/hot-rotor/logic/questions.js).
import { questionKinds as hrKinds, skillOf as hrSkill } from '../../learning-lab/hot-rotor/logic/questions.js';
const HOT_ROTOR = Object.fromEntries(Object.entries(hrKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(hrSkill))]]));
// Good Vibrations (Physics Unit 10, Oscillations, Waves, and Sound): tracked ideas map to phys1.<topic>.<skill> (learning-lab/good-vibrations/logic/questions.js).
import { questionKinds as gvKinds, skillOf as gvSkill } from '../../learning-lab/good-vibrations/logic/questions.js';
const GOOD_VIBRATIONS = Object.fromEntries(Object.entries(gvKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(gvSkill))]]));
// Electricity and Magnetism (End of Line, Physics Unit 11): tracked ideas map to phys1.<topic>.<skill> (learning-lab/end-of-line/logic/questions.js).
import { questionKinds as eolKinds, skillOf as eolSkill } from '../../learning-lab/end-of-line/logic/questions.js';
const END_OF_LINE = Object.fromEntries(Object.entries(eolKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(eolSkill))]]));

// Soft Landings (Mathlete Ski, Physics Unit 5, Momentum and Collisions): tracked ideas map to phys1.<topic>.<skill> (learning-lab/soft-landings/logic/questions.js).
import { questionKinds as sflKinds, skillOf as sflSkill } from '../../learning-lab/soft-landings/logic/questions.js';
const SOFT_LANDINGS = Object.fromEntries(Object.entries(sflKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(sflSkill))]]));
// Landing Zone (Mathlete Ski, Physics Unit 2, Kinematics): tracked ideas map to phys1.<topic>.<skill> (learning-lab/landing-zone/logic/questions.js).
import { questionKinds as lznKinds, skillOf as lznSkill } from '../../learning-lab/landing-zone/logic/questions.js';
const LANDING_ZONE = Object.fromEntries(Object.entries(lznKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(lznSkill))]]));
// Spin Theory (Mathlete Ski, Physics Unit 7, Rotation, Torque, and Mechanical Advantage): tracked ideas map to phys1.<topic>.<skill> (learning-lab/spin-theory/logic/questions.js).
import { questionKinds as sptKinds, skillOf as sptSkill } from '../../learning-lab/spin-theory/logic/questions.js';
const SPIN_THEORY = Object.fromEntries(Object.entries(sptKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(sptSkill))]]));
// Float (Mathlete Ski, Physics Unit 8, Fluids, Pressure, and Hydraulics): tracked ideas map to phys1.<topic>.<skill> (learning-lab/float/logic/questions.js).
import { questionKinds as fltKinds, skillOf as fltSkill } from '../../learning-lab/float/logic/questions.js';
const FLOAT = Object.fromEntries(Object.entries(fltKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(fltSkill))]]));

// Trailhead Count (Statistics Unit 1): tracked ideas are the unit's skill ids themselves (learning-lab/trailhead-count/logic/questions.js).
import { questionKinds as thcKinds, skillOf as thcSkill } from '../../learning-lab/trailhead-count/logic/questions.js';
const thcQuestionSkills = Object.fromEntries(Object.entries(thcKinds()).map(([q, ideas]) => [q, [...new Set(ideas.map(thcSkill))]]));

export const ACTIVITIES = [
  {
    id: 'slope-lab',
    title: 'Linear Relationships',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/slope-lab/',
    image: null,
    home: 'alg1.slope-and-rate-of-change',
    summary: 'Map a trail network on the coordinate plane, plot GPS and elevation data, measure slope and grade with the rise-over-run visualizer, read climbs, descents and flats, tell linear from nonlinear data, and discover y = kx at a steady pace. Includes the original slope practice bank and transfer challenge.',
    objectives: [
      'Read and plot coordinates in all four quadrants, including maps with different axis scales',
      'Plot tables of values, read elevation profiles, and describe patterns',
      'Calculate slope and percentage grade from points, tables, graphs and words',
      'Interpret positive, negative, zero and undefined slope',
      'Recognize constant rates of change and connect words, tables, graphs and equations',
      'Identify proportional relationships, find k, and tell proportional from linear'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '40-55 min',
    parts: ['6 stages', 'Mountain map and GPS plotting', 'Linked map and elevation profile', 'Rise-over-run visualizer', 'Trail profile designer', 'Ride data dashboard', 'Unit 3 Final (14)', 'Original practice bank (32)'],
    skills: [...new Set(Object.values(mapQuestionSkills).flat())],
    stages: {
      'alg1.coordinate-plane': { route: 'scout', label: 'Stage 1: Coordinate Plane' },
      'alg1.graphing-ordered-pairs': { route: 'plot', label: 'Stage 2: Graphing Ordered Pairs' },
      'alg1.slope-and-rate-of-change': { route: 'grade', label: 'Stage 3: Slope and Rate of Change' },
      'geo.slope-review': { route: 'grade', label: 'Stage 3: Slope and Rate of Change' },
      'alg1.positive-and-negative-slope': { route: 'terrain', label: 'Stage 4: Positive and Negative Slope' },
      'alg1.linear-relationships': { route: 'data', label: 'Stage 5: Linear Relationships' },
      'alg1.proportional-relationships': { route: 'flow', label: 'Stage 6: Proportional Relationships' }
    },
    tracking: { gameId: 'slope-lab', questions: mapQuestionSkills }
  },
  {
    id: 'jump-trajectory-lab',
    title: 'Graphing Quadratics Lab',
    type: 'lab',
    status: 'live',
    // Replaced on the five Quadratic Equations and Functions topic pages by Pump Track Architect
    // (lesson-specifications/approved/algebra-1/pumpTrackArchitect.md); still live, tracked and used by the teacher curriculum.
    listed: false,
    access: 'public',
    route: 'learning-lab/jump-trajectory-lab/',
    image: null,
    home: 'alg1.graphing-quadratics',
    summary: 'Change a jump’s distance and height and watch its parabola, equation and features change together. Then decode vertex, standard and factored form and take on six jump-design missions.',
    objectives: [
      'Recognize a jump trajectory as a parabola',
      'Find the vertex and read it as the maximum height',
      'Find the zeros as takeoff and landing',
      'Use the axis of symmetry',
      'Explain how the leading coefficient changes the shape',
      'Read vertex, standard and factored form'
    ],
    difficulty: ['beginner', 'intermediate'],
    minutes: '15-20 min',
    parts: ['Jump simulator', 'Learning modules (5)', 'Equation decoder', 'Missions (6)'],
    skills: [...new Set(Object.values(jumpQuestionSkills).flat())],
    tracking: { gameId: 'jump-trajectory-lab', questions: jumpQuestionSkills }
  },
  {
    id: 'race-day-workshop',
    title: 'Equations and Inequalities',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/race-day-workshop/',
    image: null,
    home: 'alg2.solving-equations-and-modeling-constraints',
    summary: 'Join an enduro team’s technical crew: check suspension sag with formulas and absolute value, work out the speed a stage needs with rational equations, and survey a climb with a radical equation, then pass the Unit 1 Final.',
    objectives: [
      'Translate race-prep problems into equations and inequalities',
      'Rearrange a formula to isolate an unknown',
      'Use absolute value as distance from a target, and rewrite it as a compound inequality',
      'Solve rational equations and inequalities with a domain restriction',
      'Solve radical equations and check for extraneous solutions',
      'Decide whether a solution makes sense in context'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '20-25 min',
    parts: ['3 missions', 'Sag calculator and tolerance gauge', 'Race clock simulator', 'Trail survey simulator', 'Algebra debugger', 'Unit 1 Final (6)', 'Optional complex-number extension'],
    skills: [...new Set(Object.values(raceDayQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.solving-equations-and-modeling-constraints': { route: 'timing', label: 'Mission 2: Rational Equations' },
      'alg2.linear-equations-review': { route: 'suspension', label: 'Mission 1: Linear and Absolute Value Equations' },
      'alg2.absolute-value-equations': { route: 'suspension', label: 'Mission 1: Linear and Absolute Value Equations' },
      'alg2.radical-equations': { route: 'survey', label: 'Mission 3: Radical Equations' },
      'alg2.rational-equations': { route: 'timing', label: 'Mission 2: Rational Equations' },
      'alg2.rational-equations-applications': { route: 'timing', label: 'Mission 2: Rational Equations' }
    },
    tracking: { gameId: 'race-day-workshop', questions: raceDayQuestionSkills }
  },
  {
    id: 'ride-systems-lab',
    title: 'Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/ride-systems-lab/',
    image: null,
    home: 'alg2.function-notation',
    summary: 'Become a performance engineer: read a trail’s elevation profile as a function, chain drivetrain functions from cadence to speed, transform the profile, and work backward with inverse functions, then take the Unit 2 Final.',
    objectives: [
      'Explain what makes a relationship a function, and name its input and output',
      'Evaluate functions from equations, tables and graphs, and find domain and range',
      'Compose two functions, and explain why the order matters',
      'Describe how shifts, stretches and reflections change a graph',
      'Find and use an inverse, and restrict a domain so one exists'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '20-25 min',
    parts: ['4 missions', 'GPS trail explorer', 'Drivetrain simulator', 'Trail transformation studio', 'Inverse trail explorer', 'Unit 2 Final (14)', 'Optional function mixer'],
    skills: [...new Set(Object.values(rideQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.function-notation': { route: 'trail', label: 'Mission 1: Function Notation' },
      'alg2.domain-and-range': { route: 'reverse', label: 'Mission 4: Domain, Range and Inverse Functions' },
      'alg2.transformations-of-functions': { route: 'transform', label: 'Mission 3: Transformations of Functions' },
      'alg2.inverse-functions': { route: 'reverse', label: 'Mission 4: Domain, Range and Inverse Functions' },
      'alg2.composite-functions': { route: 'gearbox', label: 'Mission 2: Composite Functions' }
    },
    tracking: { gameId: 'ride-systems-lab', questions: rideQuestionSkills }
  },
  {
    id: 'bike-park-blueprint-lab',
    title: 'Linear Systems and Matrices',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/bike-park-blueprint-lab/',
    image: null,
    home: 'alg2.systems-of-equations',
    summary: 'Design a bike park with a trail crew: solve two- and three-variable systems for the build plan, run Gaussian elimination in a row-operation console, cost the whole park with matrix multiplication, and solve AX = B with an inverse.',
    objectives: [
      'Write and solve two-variable systems by graphing, substitution and elimination',
      'Tell one solution, no solution and infinitely many apart',
      'Solve three-variable systems with augmented matrices and row operations',
      'Add, subtract, scale and multiply matrices, checking dimensions',
      'Write a system as AX = B and solve it with an inverse when det ≠ 0'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '20-25 min',
    parts: ['4 missions', 'Blueprint graph', 'Matrix elimination console', 'Matrix cost calculator', 'Matrix equation solver', 'Unit 3 Final (10)', 'Optional park optimizer'],
    skills: [...new Set(Object.values(parkQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.systems-of-equations': { route: 'design', label: 'Mission 1: Systems of Equations' },
      'alg2.three-variable-systems': { route: 'park', label: 'Mission 2: Three-Variable Systems' },
      'alg2.matrix-operations': { route: 'workshop', label: 'Mission 3: Matrix Operations' },
      'alg2.applications-of-matrices': { route: 'solver', label: 'Mission 4: Applications of Matrices' }
    },
    tracking: { gameId: 'bike-park-blueprint-lab', questions: parkQuestionSkills }
  },
  {
    id: 'trail-dynamics-lab',
    title: 'Quadratic Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/trail-dynamics-lab/',
    image: null,
    home: 'alg2.quadratic-graphs',
    summary: 'Model stopping distance as a quadratic and solve it backwards, rebuild a jump in standard, vertex and factored form, then find landing heights with square roots, completing the square, the quadratic formula and the discriminant, all the way to complex roots.',
    objectives: [
      'Model and interpret quadratic relationships, and reject solutions outside the domain',
      'Convert between standard, vertex and factored form and read each one’s features',
      'Solve by square roots, factoring, completing the square and the quadratic formula',
      'Use the discriminant to predict the number and type of solutions',
      'Interpret complex solutions, and solve a linear–quadratic system'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '20-25 min',
    parts: ['3 missions', 'Stopping distance simulator', 'Jump equation decoder and tuner', 'Trajectory height analyzer', 'Unit 4 Final (12)', 'Optional complex-number practice'],
    skills: [...new Set(Object.values(trailQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.systems-of-equations': { route: 'landing', label: 'Mission 3: Completing the Square, Quadratic Formula and Complex Solutions' },
      'alg2.quadratic-graphs': { route: 'brake', label: 'Mission 1: Quadratic Graphs' },
      'alg2.vertex-form': { route: 'jump', label: 'Mission 2: Vertex Form' },
      'alg2.completing-the-square': { route: 'landing', label: 'Mission 3: Completing the Square, Quadratic Formula and Complex Solutions' },
      'alg2.quadratic-formula': { route: 'landing', label: 'Mission 3: Completing the Square, Quadratic Formula and Complex Solutions' },
      'alg2.complex-solutions': { route: 'landing', label: 'Mission 3: Completing the Square, Quadratic Formula and Complex Solutions' }
    },
    tracking: { gameId: 'trail-dynamics-lab', questions: trailQuestionSkills }
  },
  {
    id: 'pump-track-lab',
    title: 'Polynomial Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/pump-track-lab/',
    image: null,
    home: 'alg2.polynomial-graphs',
    summary: 'Decode a pump track profile’s degree, end behavior and turning points, combine and expand polynomial profiles, find zeros and multiplicity with the Rational Zero Theorem, then divide it apart with synthetic and long division and the Remainder and Factor Theorems.',
    objectives: [
      'Recognize polynomials and read degree, leading coefficient, end behavior and turning points',
      'Add, subtract and multiply polynomials, and expand factored form to standard form',
      'Find zeros, use multiplicity to tell crossing from touching, and build a polynomial from its zeros',
      'Use the Rational Zero Theorem, synthetic division and long division',
      'Apply the Remainder and Factor Theorems, and count complex zeros'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '25-30 min',
    parts: ['4 missions', 'Flow line decoder', 'Expansion workbench and factor builder', 'Synthetic division console', 'Unit 5 Final (12)', 'Optional complex-zeros extension'],
    skills: [...new Set(Object.values(pumpQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.polynomial-operations': { route: 'shape', label: 'Mission 2: Polynomial Operations' },
      'alg2.polynomial-graphs': { route: 'decoder', label: 'Mission 1: Polynomial Graphs' },
      'alg2.factoring-higher-degree-polynomials': { route: 'features', label: 'Mission 3: Factoring, Roots and Zeros' },
      'alg2.roots-and-zeros': { route: 'features', label: 'Mission 3: Factoring, Roots and Zeros' },
      'alg2.remainder-and-factor-theorems': { route: 'diagnostics', label: 'Mission 4: Remainder and Factor Theorems' }
    },
    tracking: { gameId: 'pump-track-lab', questions: pumpQuestionSkills }
  },
  {
    id: 'enduro-route-lab',
    title: 'Rational and Radical Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/enduro-route-lab/',
    image: null,
    home: 'alg2.graphing-rational-functions',
    summary: 'Model enduro stage times with rational functions: domain, asymptotes and holes, adding, subtracting, multiplying and dividing rational expressions, and solving for a target time. Then survey trail distances and wheel geometry with radical functions, transformations, rational exponents and extraneous solutions.',
    objectives: [
      'Model inverse variation and stage times with rational functions, and read their domain, range and asymptotes',
      'Add, subtract, multiply, divide and simplify rational expressions, and find removable discontinuities',
      'Solve rational equations and reject candidates outside the context',
      'Model distances and a wheel with radical functions; find domain, range and transformations',
      'Convert rational exponents, solve radical equations, and identify extraneous solutions'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '25-30 min',
    parts: ['4 missions', 'Race clock and asymptote explorer', 'Split-time simulator and rational workbench', 'Trail survey and radical equation solver', 'Wheel explorer and radical profile studio', 'Unit 6 Final (12)', 'Optional route data diagnostic'],
    skills: [...new Set(Object.values(enduroQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.radical-equations': { route: 'survey', label: 'Mission 3: Radical Equations' },
      'alg2.rational-equations': { route: 'console', label: 'Mission 2: Rational Expressions, Graphs and Asymptotes' },
      'alg2.rational-expressions': { route: 'console', label: 'Mission 2: Rational Expressions, Graphs and Asymptotes' },
      'alg2.rational-equations-applications': { route: 'clock', label: 'Mission 1: Rational Equations' },
      'alg2.radical-functions': { route: 'wheel', label: 'Mission 4: Radical Functions' },
      'alg2.graphing-rational-functions': { route: 'console', label: 'Mission 2: Rational Expressions, Graphs and Asymptotes' },
      'alg2.asymptotes': { route: 'console', label: 'Mission 2: Rational Expressions, Graphs and Asymptotes' }
    },
    tracking: { gameId: 'enduro-route-lab', questions: enduroQuestionSkills }
  },
  // Cycle Count sits before the Suspension & Systems Lab so it lists first on all four Unit 8 topic pages (spec B1).
  {
    id: 'cycle-count',
    title: 'Sequences and Series',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/cycle-count/',
    image: null,
    home: 'alg2.arithmetic-sequences',
    summary: 'Keep a fictional e-MTB tour company’s battery log. Track a guest battery lap by lap with arithmetic sequences, model its capacity fade over hundreds of charges with geometric sequences, add up its lifetime energy and the ceiling it never reaches with series, and write every total in Σ notation. Ends with a printable Unit 8 Report.',
    objectives: [
      'Find common differences, and write explicit and recursive rules for arithmetic sequences',
      'Find common ratios, write geometric rules explicitly and recursively, and tell arithmetic, geometric and neither apart',
      'Add arithmetic and finite geometric series, and decide when an infinite geometric series has a sum',
      'Read, write and evaluate sums in Σ notation, using the properties of sums'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2¾ hours (4 lessons)',
    parts: ['4 lessons', 'Lap planner', 'Fade bench', 'Recharge tally', 'Lifetime meter', 'Sigma builder', 'Unit 8 Final (12)', 'Unit 8 Report'],
    skills: [...new Set(Object.values(cycleQuestionSkills).flat())],
    stages: {
      'alg2.arithmetic-sequences': { route: 'laps', label: 'Lesson 1: Arithmetic Sequences' },
      'alg2.geometric-sequences': { route: 'fade', label: 'Lesson 2: Geometric Sequences' },
      'alg2.series': { route: 'lifetime', label: 'Lesson 3: Series' },
      'alg2.summation-notation': { route: 'sigma', label: 'Lesson 4: Summation Notation' }
    },
    tracking: { gameId: 'cycle-count', questions: cycleQuestionSkills }
  },
  {
    id: 'suspension-systems-lab',
    title: 'Exponential and Logarithmic Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/suspension-systems-lab/',
    image: null,
    home: 'alg2.exponential-growth-and-decay',
    summary: 'Model a shock’s shrinking rebound peaks as a geometric sequence and a continuous e-based envelope, forecast a trail festival’s registrations, and use logarithms, log properties and change of base to decode decibels and solve for time.',
    objectives: [
      'Tell exponential from linear change, and identify initial values and growth or decay factors',
      'Write geometric sequences explicitly and recursively, and connect them to continuous models with base e',
      'Transform exponential graphs and find their asymptotes, domain and range',
      'Convert between exponential and logarithmic form, and use log properties and change of base',
      'Solve exponential and logarithmic equations, and interpret logarithmic scales like decibels'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '20-25 min',
    parts: ['3 missions', 'Suspension decay simulator', 'Event growth simulator and target calculator', 'Decibel analyzer and logarithm workbench', 'Unit 7 Final (12)', 'Optional advanced engineering bench'],
    skills: [...new Set(Object.values(suspensionQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.exponential-functions': { route: 'bounce', label: 'Mission 1: Exponential Functions and Decay' },
      'alg2.exponential-growth-and-decay': { route: 'bounce', label: 'Mission 1: Exponential Functions and Decay' },
      'alg2.logarithms': { route: 'sound', label: 'Mission 3: Logarithms and Logarithmic Properties' },
      'alg2.logarithmic-properties': { route: 'sound', label: 'Mission 3: Logarithms and Logarithmic Properties' },
      'alg2.applications': { route: 'sound', label: 'Mission 3: Logarithms and Logarithmic Properties' },
      'alg2.geometric-sequences': { route: 'bounce', label: 'Mission 1: Exponential Functions and Decay' }
    },
    tracking: { gameId: 'suspension-systems-lab', questions: suspensionQuestionSkills }
  },
  {
    id: 'race-intelligence-lab',
    title: 'Probability and Statistics',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/race-intelligence-lab/',
    image: null,
    home: 'alg2.statistical-analysis',
    summary: 'Analyse simulated enduro race data: two-way tables, the addition rule, conditional probability and independence; mean, median, standard deviation, the normal model and z-scores; random samples, standard error and margin of error; and a seeded randomization test for an experiment.',
    objectives: [
      'Use two-way tables for joint, marginal and conditional probabilities, the addition rule and independence',
      'Compare distributions by center and spread, and use the normal model, empirical rule, z-scores and percentiles',
      'Distinguish populations and samples, and estimate a proportion with standard error and margin of error',
      'Distinguish surveys, observational studies and randomized experiments, and judge significance by simulation',
      'Evaluate statistical claims, including why association isn’t causation'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '30-35 min',
    parts: ['4 missions', 'Race outcome explorer and conditional filter', 'Consistency analyzer and bell curve', 'Survey simulator and margin of error explorer', 'Treatment shuffle simulator', 'Unit 9 Final (14)', 'Optional podium probability challenge'],
    skills: [...new Set(Object.values(raceQuestionSkills).flat())],
    // Each topic opens at the mission whose graded questions practise its skills most.
    stages: {
      'alg2.probability': { route: 'race', label: 'Mission 1: Probability and Conditional Probability' },
      'alg2.conditional-probability': { route: 'race', label: 'Mission 1: Probability and Conditional Probability' },
      'alg2.statistical-analysis': { route: 'fast', label: 'Mission 2: Statistical Analysis: Center, Spread and the Normal Model' }
    },
    tracking: { gameId: 'race-intelligence-lab', questions: raceQuestionSkills }
  },

  {
    id: 'dream-line-project',
    title: 'Foundations of Algebra',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/dream-line-project/',
    cover: 'assets/photos/Alg1_Foundations/image1.jpeg',
    image: null,
    home: 'alg1.variables-and-expressions',
    summary: 'Design your own mountain bike park, then use algebra to plan it: write and take apart the build-plan expression, substitute crew-hours, elevations, fractions and decimals, simplify the inventory with the order of operations, and use number sets and the properties of real numbers to simplify the builder’s calculations.',
    objectives: [
      'Translate written descriptions into expressions, and identify variables, coefficients, constants and terms',
      'Substitute values and evaluate expressions with integers, negatives, fractions and decimals',
      'Apply the order of operations with parentheses, brackets, exponents and fraction bars, and find calculation mistakes',
      'Classify numbers as natural, whole, integer, rational or irrational',
      'Use the commutative, associative, identity, inverse and distributive properties, and combine like terms'
    ],
    difficulty: ['beginner', 'intermediate'],
    minutes: '35-50 min',
    parts: ['4 stages', 'Park design canvas and build plan', 'Expression builder and anatomy', 'Prediction-first evaluation challenges', 'Shaper’s Calculation Board', 'Number-set diagram and properties workshop', 'Unit 1 Final (10)', 'Unit 1 Report'],
    stages: {
      'alg1.variables-and-expressions': { route: 'blueprint', label: 'Stage 1: Variables and Expressions' },
      'alg1.evaluating-expressions': { route: 'plan', label: 'Stage 2: Evaluating Expressions' },
      'alg1.order-of-operations': { route: 'materials', label: 'Stage 3: Order of Operations' },
      'alg1.properties-of-real-numbers': { route: 'toolkit', label: 'Stage 4: Properties of Real Numbers' }
    },
    skills: [...new Set(Object.values(dreamQuestionSkills).flat())],
    tracking: { gameId: 'dream-line-project', questions: dreamQuestionSkills }
  },

  {
    id: 'dream-line-goes-pro',
    title: 'Solving Equations and Inequalities',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/dream-line-goes-pro/',
    image: null,
    home: 'alg1.one-step-equations',
    summary: 'Continue the Unit 1 park: solve for missing setup measurements on an equation balance, plan construction with multi-step equations, compare park designs with variables on both sides, rearrange speed, trail-grade and suspension-sag formulas, and keep the park within its budget and design limits with inequalities.',
    objectives: [
      'Solve one-step equations with inverse operations, and check solutions by substitution',
      'Solve multi-step equations with distribution and like terms, and write them from situations',
      'Solve equations with variables on both sides, including no-solution and identity cases',
      'Rearrange real formulas (d = rt, G = 100R/L, P = 100S/T) and use them with units',
      'Solve, graph and interpret inequalities, including sign reversal and compound inequalities'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '40-55 min',
    parts: ['5 stages', 'Equation balance and multi-step solver', 'Design Showdown graph', 'Formula rearranging studio', 'Number Line Studio', 'Unit 2 Final (10)', 'Continues your Unit 1 park'],
    skills: [...new Set(Object.values(proQuestionSkills).flat())],
    stages: {
      'alg1.one-step-equations': { route: 'garage', label: 'Stage 1: One-Step Equations' },
      'alg1.multi-step-equations': { route: 'crew', label: 'Stage 2: Multi-Step Equations' },
      'alg1.variables-on-both-sides': { route: 'showdown', label: 'Stage 3: Variables on Both Sides' },
      'alg1.literal-equations': { route: 'formula', label: 'Stage 4: Literal Equations' },
      'alg1.inequalities': { route: 'operations', label: 'Stage 5: Inequalities' }
    },
    tracking: { gameId: 'dream-line-goes-pro', questions: proQuestionSkills }
  },

  {
    id: 'frame-the-line',
    title: 'Linear Equations and Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/frame-the-line/',
    cover: 'assets/photos/Alg1_LinearEquations/image1.jpeg',
    image: null,
    home: 'alg1.writing-linear-equations',
    summary: 'Produce a fictional mountain bike film and model it with linear equations. Write the budget from descriptions, points, tables and graphs, read slope-intercept and point-slope forms, graph the budget and storage models, set the production limits with domain and range, and direct the film with function notation.',
    objectives: [
      'Write linear equations from a description, a slope and a point, two points, a table and a graph',
      'Identify and interpret the slope and y-intercept, and rewrite equations in slope-intercept form',
      'Write equations in point-slope form, convert between forms, and choose a useful form',
      'Graph lines from slope and intercept or from intercepts, including horizontal and vertical lines',
      'Find reasonable domains and ranges, discrete or continuous, in interval and inequality notation',
      'Evaluate and interpret function notation, and decide whether a relation is a function'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '45-55 min',
    parts: ['6 stages', 'Film production studio', 'Budget explorer', 'Point-slope builder', 'Vertical line test', 'Director’s dashboard', 'Unit 4 Final (12)', 'Unit 4 Report'],
    skills: [...new Set(Object.values(filmQuestionSkills).flat())],
    stages: {
      'alg1.writing-linear-equations': { route: 'plan', label: 'Stage 1: Writing Linear Equations' },
      'alg1.slope-intercept-form': { route: 'budget', label: 'Stage 2: Slope-Intercept Form' },
      'alg1.point-slope-form': { route: 'checkpoint', label: 'Stage 3: Point-Slope Form' },
      'alg1.graphing-linear-equations': { route: 'graph', label: 'Stage 4: Graphing Linear Equations' },
      'alg1.domain-and-range': { route: 'limits', label: 'Stage 5: Domain and Range' },
      'alg1.function-notation': { route: 'direct', label: 'Stage 6: Function Notation' }
    },
    tracking: { gameId: 'frame-the-line', questions: filmQuestionSkills }
  },

  {
    id: 'uplift',
    title: 'Systems of Equations',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/uplift/',
    cover: 'assets/photos/Alg1_SystemsofEquations/uplift-shuttle.jpg',
    image: null,
    home: 'alg1.graphing-systems',
    summary: 'Run a fictional mountain bike destination. Compare shuttle plans on a live pricing graph, stock the rental fleet by substitution, price workshop parts by elimination, then mix trail dirt, race two trail crews and solve break-even problems with whichever method fits.',
    objectives: [
      'Solve systems by graphing, and recognize one, no or infinitely many solutions',
      'Interpret an intersection in context',
      'Solve by substitution, choosing which variable to isolate, and check a solution in both equations',
      'Solve by elimination, multiplying equations to line up coefficients',
      'Choose between graphing, substitution and elimination',
      'Write and solve systems for break-even, mixture and rate problems'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '40-55 min',
    parts: ['4 stages', 'Operations HQ', 'Live pricing graph', 'Substitution and elimination workbenches', 'Dirt mixing station', 'Crew progress simulator', 'Unit 5 Final (10)', 'Unit 5 Report'],
    skills: [...new Set(Object.values(upliftQuestionSkills).flat())],
    stages: {
      'alg1.graphing-systems': { route: 'shuttle', label: 'Stage 1: Graphing Systems' },
      'alg1.substitution': { route: 'fleet', label: 'Stage 2: Substitution' },
      'alg1.elimination': { route: 'workshop', label: 'Stage 3: Elimination' },
      'alg1.applications-of-systems': { route: 'mountain', label: 'Stage 4: Applications of Systems' }
    },
    tracking: { gameId: 'uplift', questions: upliftQuestionSkills }
  },

  {
    id: 'project-evolve',
    title: 'Exponents and Exponential Relationships',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/project-evolve/',
    cover: 'assets/photos/EVOLVE/image1.jpeg',
    image: null,
    home: 'alg1.exponent-rules',
    summary: 'Help a fictional bike company take a new gravity bike from prototype to used market. Simplify scaling expressions with the exponent rules, handle huge test datasets and tiny measurements in scientific notation, model a launch waitlist growing 20% a month, and track the bike’s modeled resale value as it decays, estimating targets from tables (no logarithms).',
    objectives: [
      'Use exponents as repeated multiplication, and apply the product, quotient and power rules',
      'Simplify zero and negative integer exponents (a negative exponent is a reciprocal)',
      'Convert between standard and scientific notation, and multiply, divide and compare in it',
      'Write and evaluate growth models y = a(1 + r)ᵗ and tell linear from exponential growth',
      'Write and evaluate decay models y = a(1 − r)ᵗ, telling the rate from the retention factor',
      'Estimate when a model reaches a target from a table or graph'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '35-50 min',
    parts: ['4 stages', 'CAD scaling lab', 'Factor board', 'Test rig and converter', 'Launch growth tracker', 'Resale value simulator', 'Unit 6 Final (12)', 'Unit 6 Report'],
    skills: [...new Set(Object.values(evolveQuestionSkills).flat())],
    stages: {
      'alg1.exponent-rules': { route: 'prototype', label: 'Stage 1: Exponent Rules' },
      'alg1.scientific-notation': { route: 'testlab', label: 'Stage 2: Scientific Notation' },
      'alg1.exponential-growth': { route: 'launch', label: 'Stage 3: Exponential Growth' },
      'alg1.exponential-decay': { route: 'market', label: 'Stage 4: Exponential Decay' }
    },
    tracking: { gameId: 'project-evolve', questions: evolveQuestionSkills }
  },

  {
    id: 'wrap-lab',
    title: 'Polynomials and Factoring',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/wrap-lab/',
    cover: 'assets/photos/Alg1_polynomials_Factoring/image1.jpg',
    image: null,
    home: 'alg1.adding-and-subtracting-polynomials',
    summary: 'Design a frame protection kit for a mountain bike. Classify, add and subtract panel-area polynomials with algebra tiles, expand graphics with the area model and special products, optimize cut sheets with the GCF and grouping, and recover panel dimensions by factoring quadratics, checking every factorization by multiplying back.',
    objectives: [
      'Classify polynomials by degree and number of terms, and add and subtract them (distributing the negative)',
      'Multiply monomials, binomials and polynomials, with the area model and special products',
      'Factor out the greatest common factor and factor by grouping',
      'Factor x² + bx + c and ax² + bx + c, perfect squares and differences of squares',
      'Check factorizations by multiplying back, and recognize quadratics that don’t factor over the integers'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '40-55 min',
    parts: ['4 stages', 'Design studio and frame canvas', 'Algebra tile organizer', 'Binomial area model', 'GCF and grouping boards', 'Factor pair finder and tile builder', 'Unit 7 Final (12)', 'Unit 7 Report'],
    skills: [...new Set(Object.values(wrapQuestionSkills).flat())],
    stages: {
      'alg1.adding-and-subtracting-polynomials': { route: 'design', label: 'Stage 1: Adding and Subtracting Polynomials' },
      'alg1.multiplying-polynomials': { route: 'expand', label: 'Stage 2: Multiplying Polynomials' },
      'alg1.factoring-expressions': { route: 'cutsheet', label: 'Stage 3: Factoring Expressions' },
      'alg1.factoring-quadratics': { route: 'reverse', label: 'Stage 4: Factoring Quadratics' }
    },
    tracking: { gameId: 'wrap-lab', questions: wrapQuestionSkills }
  },

  {
    id: 'split-report',
    title: 'Data and Statistics',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/split-report/',
    image: null,
    home: 'alg1.data-representation',
    summary: 'Work as a junior analyst for a fictional downhill team. Compare two riders’ practice times with dot plots, histograms and box plots, plot practice laps against sector time, interpret correlation without claiming causation, and build a race-day forecast with a line of best fit, predictions and residuals.',
    objectives: [
      'Choose and build dot plots, histograms and box plots, and compare two distributions by center and spread',
      'Find the mean, median, range, quartiles (median of halves) and IQR, and explain why mean and median can differ',
      'Plot paired data and describe direction, form, clusters and outliers; flag outliers rather than deleting them',
      'Interpret the correlation coefficient r, see how an outlier changes it, and explain why correlation isn’t causation',
      'Fit and interpret a line of best fit, make predictions, calculate residuals, and be cautious about extrapolation'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '45-55 min',
    parts: ['4 missions', 'Race room and timing tower', 'Dot plot, histogram and box plot tools', 'Scatter plot builder', 'Correlation explorer', 'Line-fitting tool and residual visualizer', 'Unit 9 Final (12)', 'Printable Unit 9 Report'],
    skills: [...new Set(Object.values(splitQuestionSkills).flat())],
    stages: {
      'alg1.data-representation': { route: 'audit', label: 'Mission 1: Data Representation' },
      'alg1.scatter-plots': { route: 'scan', label: 'Mission 2: Scatter Plots' },
      'alg1.correlation': { route: 'signal', label: 'Mission 3: Correlation' },
      'alg1.lines-of-best-fit': { route: 'forecast', label: 'Mission 4: Lines of Best Fit' }
    },
    tracking: { gameId: 'split-report', questions: splitQuestionSkills }
  },

  {
    id: 'pump-track-architect',
    title: 'Quadratic Equations and Functions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/pump-track-architect/',
    image: null,
    home: 'alg1.graphing-quadratics',
    summary: 'Design a mountain bike pump-track roller, h(x) = −(1/24)x² + (1/2)x. Graph parabolas and their three forms, find the crest with the vertex, mark the trail by factoring, solve precision heights with the quadratic formula and discriminant, then optimize a construction zone and model a dirt roost.',
    objectives: [
      'Graph quadratics, describe how a changes the parabola, read intercepts, and connect standard, vertex and factored form',
      'Find the vertex with x = −b/2a and the axis of symmetry, and interpret the crest as a maximum',
      'Solve quadratics by factoring and the zero-product property, rewriting in standard form first',
      'Use the quadratic formula and the discriminant to count and find real solutions, and choose a method',
      'Apply quadratics to area optimization and projectile motion, and decide which solutions make sense'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '4 hours (5 lessons)',
    parts: ['5 lessons', 'Profile designer and roller builder', 'Crest finder', 'Trail marker challenge', 'Discriminant explorer', 'Blueprint', 'Roost trajectory explorer', 'Unit 8 Final (12)', 'Unit 8 Report'],
    skills: [...new Set(Object.values(ptaQuestionSkills).flat())],
    stages: {
      'alg1.graphing-quadratics': { route: 'graph', label: 'Lesson 1: Graphing Quadratics' },
      'alg1.vertex-and-axis-of-symmetry': { route: 'crest', label: 'Lesson 2: Vertex and Axis of Symmetry' },
      'alg1.solving-quadratics-by-factoring': { route: 'mark', label: 'Lesson 3: Factoring Quadratics' },
      'alg1.quadratic-formula': { route: 'precision', label: 'Lesson 4: Quadratic Formula' },
      'alg1.applications-of-quadratic-functions': { route: 'build', label: 'Lesson 5: Applications of Quadratic Functions' }
    },
    tracking: { gameId: 'pump-track-architect', questions: ptaQuestionSkills }
  },

  // ---------- Mathlete Ski ----------
  {
    id: 'lift-line',
    title: 'Linear Relationships',
    type: 'lab',
    status: 'live',
    sport: 'ski',
    access: 'public',
    route: 'learning-lab/lift-line/',
    image: null,
    home: 'alg1.slope-and-rate-of-change',
    summary: 'As the junior lift planner at a fictional ski resort, read the mountain map, plot the tower survey, measure slope and percent grade, sort the ride up, the run down, the unload ramp and a tower by slope, model the chair at a constant 5.2 m/s, and work out the lift’s capacity with R = 40m. Ends with a printable Unit 3 Report.',
    objectives: [
      'Name the axes, origin and quadrants, read coordinates, and read a profile with unequal scales',
      'Plot ordered pairs and a survey table, and describe and extend the pattern',
      'Calculate slope from any two points, read it as a rate, and turn it into a percent grade',
      'Classify positive, negative, zero and undefined slopes and explain why a vertical line has no slope',
      'Recognize a constant rate and connect a table, graph, equation and words for the same ride',
      'Find the constant of proportionality, tell proportional from linear, and write y = kx'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3½ hours (6 lessons)',
    parts: ['6 lessons', 'Mountain map and profile readers', 'Tower survey plot', 'Slope triangle and real-lift comparison', 'Slope sorting board', 'Ride simulator', 'Capacity planner', 'Unit 3 Final (12)', 'Unit 3 Report'],
    skills: [...new Set(Object.values(liftQuestionSkills).flat())],
    stages: {
      'alg1.coordinate-plane': { route: 'map', label: 'Lesson 1: Coordinate Plane' },
      'alg1.graphing-ordered-pairs': { route: 'towers', label: 'Lesson 2: Graphing Ordered Pairs' },
      'alg1.slope-and-rate-of-change': { route: 'grade', label: 'Lesson 3: Slope and Rate of Change' },
      'alg1.positive-and-negative-slope': { route: 'signs', label: 'Lesson 4: Positive and Negative Slope' },
      'alg1.linear-relationships': { route: 'speed', label: 'Lesson 5: Linear Relationships' },
      'alg1.proportional-relationships': { route: 'capacity', label: 'Lesson 6: Proportional Relationships' }
    },
    tracking: { gameId: 'lift-line', questions: liftQuestionSkills }
  },
  {
    id: 'soft-landings',
    title: 'Momentum, Impulse, and Collisions',
    type: 'lab',
    status: 'live',
    sport: 'ski',
    access: 'public',
    route: 'learning-lab/soft-landings/',
    image: null,
    home: 'phys1.momentum-and-collisions',
    summary: 'Tabletop 3: as the analyst for a fictional terrain-park crew, follow a skier’s momentum off the kicker, measure how hard three test landings are with equivalent fall height, impulse and average force, rebuild a slow bump between a skier and the crew’s gear sled, and check whether a 360 changes the center of mass’s path. Ends with a printable Unit 5 Report.',
    objectives: [
      'Calculate momentum and its components, use impulse as a change in momentum, and tell momentum from kinetic energy',
      'Find the velocity into the snow, the equivalent fall height, the average force and the impulse from a force–time graph',
      'Use conservation of momentum in one and two dimensions, and tell elastic from inelastic bumps',
      'Find a center of mass, its velocity, and its path through the air'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2½ hours (4 lessons)',
    parts: ['4 lessons', 'Momentum bench', 'Landing bench', 'Bump table', 'Balance beam', 'Spin strobe', 'Unit 5 Final (12)', 'Unit 5 Report'],
    skills: [...new Set(Object.values(SOFT_LANDINGS).flat())],
    stages: {
      'phys1.momentum-and-collisions': { route: 'momentum', label: 'Lesson 1: Momentum and Impulse' },
      'phys1.impulse-and-force': { route: 'landing', label: 'Lesson 2: Impact Time and Force' },
      'phys1.conservation-of-momentum': { route: 'bump', label: 'Lesson 3: Conservation of Momentum' },
      'phys1.center-of-mass': { route: 'spin', label: 'Lesson 4: Center of Mass' }
    },
    tracking: { gameId: 'soft-landings', questions: SOFT_LANDINGS }
  },
  {
    id: 'spin-theory',
    title: 'Rotation, Torque, and Mechanical Advantage',
    type: 'lab',
    status: 'live',
    sport: 'ski',
    access: 'public',
    route: 'learning-lab/spin-theory/',
    image: null,
    home: 'phys1.rotational-dynamics',
    summary: 'The crew hut at a fictional ski area: count a filmed 1080’s spin rate and a chairlift bullwheel’s turns, find the torque from a pole push, open the Park Chair’s drive station and fill in a Drive Sheet, balance a model skier on their skis, and see why pulling the arms in speeds up a spin. Ends with a printable Unit 7 Report.',
    objectives: [
      'Convert between degrees, revolutions and radians, and find angular velocity, rpm, angular acceleration and a rope’s speed from a turning wheel',
      'Calculate torque from a force, a lever arm and an angle, and the mechanical advantage of a lever',
      'Follow a lift drive from motor to gearbox to bullwheel, and choose a gear ratio',
      'Balance forces and torques to share a skier’s weight along the skis, and find the slowdown that tips them forward',
      'Use moment of inertia, rotational kinetic energy and conservation of angular momentum in a spin'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '4½ hours (5 lessons)',
    parts: ['5 lessons', 'Spin counter', 'Pole bench', 'Lift Room', 'Drive Sheet', 'Balance bench', 'Spin bench', 'Unit 7 Final (15)', 'Unit 7 Report'],
    skills: [...new Set(Object.values(SPIN_THEORY).flat())],
    stages: {
      'phys1.rotational-kinematics': { route: 'spin', label: 'Lesson 1: Rotational Motion' },
      'phys1.torque-and-levers': { route: 'torque', label: 'Lesson 2: Torque and Levers' },
      'phys1.rotational-dynamics': { route: 'drive', label: 'Lesson 3: Gearboxes and Lift Drives' },
      'phys1.static-equilibrium': { route: 'balance', label: 'Lesson 4: Static Equilibrium' },
      'phys1.rotational-inertia': { route: 'inertia', label: 'Lesson 5: Rotational Inertia and Angular Momentum' }
    },
    tracking: { gameId: 'spin-theory', questions: SPIN_THEORY }
  },
  {
    id: 'float',
    title: 'Fluids, Pressure, and Hydraulics',
    type: 'lab',
    status: 'live',
    sport: 'ski',
    access: 'public',
    route: 'learning-lab/float/',
    image: null,
    home: 'phys1.pressure-and-density',
    summary: 'The snow lab at a fictional ski area on a powder morning: weigh new snow and find how much of it is air, compare the pressure under boots, skis and a snowcat, raise the cat’s hydraulic blade, follow the snowmaking line up the mountain, and squeeze water through a snow gun’s nozzles. Ends with a printable Unit 8 Report.',
    objectives: [
      'Find snow’s density and how much of it is air, calculate pressure under boots, skis and a snowcat, and convert between pressure units and gauge and absolute pressure',
      'Use Pascal’s principle to explain a snowcat’s hydraulic blade, and find its force multiplication and piston travel',
      'Use P = P₀ + ρgh for a snowmaking line, find the air pressure at altitude, and use Archimedes’ principle',
      'Use continuity for a snow gun’s nozzles, and explain viscosity, damping and why faster water has lower pressure'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2¾ hours (4 lessons)',
    parts: ['4 lessons', 'Footprint bench', 'Blade bench', 'Line bench', 'Nozzle bench', 'Damper bench', 'Snow view', 'Unit 8 Final (12)', 'Unit 8 Report'],
    skills: [...new Set(Object.values(FLOAT).flat())],
    stages: {
      'phys1.pressure-and-density': { route: 'air', label: 'Lesson 1: Density and Pressure' },
      'phys1.fluids': { route: 'blade', label: 'Lesson 2: Pascal’s Principle and Hydraulics' },
      'phys1.fluid-statics': { route: 'line', label: 'Lesson 3: Fluid Statics, Altitude, and Buoyancy' },
      'phys1.fluid-flow': { route: 'squeeze', label: 'Lesson 4: Fluid Flow and Damping' }
    },
    tracking: { gameId: 'float', questions: FLOAT }
  },
  {
    id: 'landing-zone',
    title: 'Kinematics',
    type: 'lab',
    status: 'live',
    sport: 'ski',
    access: 'public',
    route: 'learning-lab/landing-zone/',
    image: null,
    home: 'phys1.kinematics',
    summary: 'Tabletop 4: as the line analyst for a fictional terrain-park crew, read the speed trap at the lip, graph a lap, carry the speed from the inrun up the takeoff ramp and onto the run-out, draw the velocity arrows, and predict whether each start pole lands on the deck, the landing slope or the flat bottom. Ends with a printable Unit 2 Report.',
    objectives: [
      'Tell distance from displacement, find average and instantaneous velocity from a speed trap, and give accelerations their signs in a chosen frame',
      'Read velocity and acceleration from x–t and v–t graphs, and find a distance from the area under v–t',
      'Use the constant-acceleration equations for a two-stage run, a stopping distance and free fall',
      'Split, add and subtract vectors, and find a resultant’s size and direction',
      'Predict a drag-free flight off an 18° lip: airtime, peak and where it lands'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3½ hours (5 lessons)',
    parts: ['5 lessons', 'Trap bench', 'Graph bench', 'Inrun bench', 'Equation picker', 'Vector board', 'Zone bench', 'Unit 2 Final (15)', 'Unit 2 Report'],
    skills: [...new Set(Object.values(LANDING_ZONE).flat())],
    stages: {
      'phys1.kinematics': { route: 'trap', label: 'Lesson 1: Motion in One Dimension' },
      'phys1.motion-graphs': { route: 'graphs', label: 'Lesson 2: Motion Graphs' },
      'phys1.accelerated-motion': { route: 'inrun', label: 'Lesson 3: Constant Acceleration and Free Fall' },
      'phys1.vectors': { route: 'arrows', label: 'Lesson 4: Vectors' },
      'phys1.projectile-motion': { route: 'zones', label: 'Lesson 5: Projectile Motion' }
    },
    tracking: { gameId: 'landing-zone', questions: LANDING_ZONE }
  },

  // ---------- Geometry ----------
  {
    id: 'drawing-board',
    title: 'Foundations of Geometry',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/drawing-board/',
    cover: 'assets/photos/drawingBoardBlueprint.jpg',
    image: null,
    home: 'geo.segments-and-angles',
    summary: 'Draft a trail bike: as a design intern at a fictional frame-design studio, name every point, line, ray, segment and plane in Prototype P1’s side-view drawing, work out its wheelbase and trail by segment addition, measure and add its angles with a protractor, follow supplementary, complementary and vertical angles around the steering axis, and prove the reach line parallel to the ground. Ends with a printable Unit 1 Report.',
    objectives: [
      'Name points, lines, rays, segments and planes with the right notation, and describe their intersections',
      'Use the basic postulates about points, lines and planes',
      'Use segment and angle addition, and measure and classify angles',
      'Use complementary, supplementary and vertical angles, and solve angle equations',
      'Name the angle pairs a transversal makes, prove lines parallel, and use perpendicular lines'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2½ hours (4 lessons)',
    parts: ['4 lessons', 'Drawing explorer and 3-D view', 'Protractor and ruler', 'Head-angle slider', 'Transversal explorer', 'Unit 1 Final (12)', 'Unit 1 Report'],
    skills: [...new Set(Object.values(boardQuestionSkills).flat())],
    stages: {
      'geo.points-lines-and-planes': { route: 'plane', label: 'Lesson 1: Points, Lines, and Planes' },
      'geo.segments-and-angles': { route: 'chart', label: 'Lesson 2: Segments and Angles' },
      'geo.angle-relationships': { route: 'angles', label: 'Lesson 3: Angle Relationships' },
      'geo.parallel-and-perpendicular-lines': { route: 'parallel', label: 'Lesson 4: Parallel and Perpendicular Lines' }
    },
    tracking: { gameId: 'drawing-board', questions: boardQuestionSkills }
  },
  {
    id: 'panel-point',
    title: 'Triangles',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/panel-point/',
    image: null,
    home: 'geo.triangle-classification',
    summary: 'Lay out a trail bridge: as the layout lead for a fictional volunteer trail crew, classify a side truss’s triangles and check the cut list with the triangle inequality, find every angle, prove the panels congruent, build a 1:16 scale model and find where the railing crosses the diagonal, size the diagonals with the Pythagorean theorem, and compare truss layouts with 45-45-90 and 30-60-90 triangles. Ends with a printable Unit 3 Report.',
    objectives: [
      'Classify triangles by sides and by angles, and use the triangle inequality',
      'Use the triangle angle sum, exterior angles and isosceles base angles',
      'Choose SSS, SAS, ASA, AAS or HL, prove triangles congruent and use corresponding parts',
      'Show triangles similar, use scale factors and proportions, and measure indirectly',
      'Use the Pythagorean theorem and its converse, across a deck and in 3-D',
      'Use 45-45-90 and 30-60-90 triangles to compare layouts'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3½ hours (6 lessons)',
    parts: ['6 lessons', 'Triangle builder', 'Angle reader', 'Panel matcher', 'Scale bench', 'Squaring tape and deck box', 'Layout switcher', 'Unit 3 Final (12)', 'Unit 3 Report'],
    skills: [...new Set(Object.values(panelQuestionSkills).flat())],
    stages: {
      'geo.triangle-classification': { route: 'classify', label: 'Lesson 1: Triangle Classification' },
      'geo.triangle-angle-relationships': { route: 'angles', label: 'Lesson 2: Triangle Angle Relationships' },
      'geo.triangle-congruence': { route: 'congruence', label: 'Lesson 3: Triangle Congruence' },
      'geo.similar-triangles': { route: 'similar', label: 'Lesson 4: Similar Triangles' },
      'geo.pythagorean-theorem': { route: 'pythagoras', label: 'Lesson 5: Pythagorean Theorem' },
      'geo.special-right-triangles': { route: 'special', label: 'Lesson 6: Special Right Triangles' }
    },
    tracking: { gameId: 'panel-point', questions: panelQuestionSkills }
  },
  {
    id: 'wayfinder',
    title: 'Quadrilaterals and Polygons',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/wayfinder/',
    image: null,
    home: 'geo.properties-of-quadrilaterals',
    summary: 'Sign the Basin Loop: design the sign set for a fictional mountain-bike trail network. Sort its signs into the quadrilateral family and use trapezoid and kite properties, prove the slash marker is a parallelogram on the design grid, check sign blanks by their diagonals, cut a STOP octagon from a square and find its area, and ride the loop on the trailhead map to find the angle sums. Ends with a printable Unit 4 Report.',
    objectives: [
      'Classify quadrilaterals, use the family tree, and use trapezoid and kite properties',
      'Use parallelogram properties and prove a parallelogram, on and off the grid',
      'Use the diagonals of rectangles, rhombuses and squares',
      'Name polygons, and find the angles and area of regular polygons',
      'Use the interior and exterior angle sums, and find the number of sides'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2½ hours (5 lessons)',
    parts: ['5 lessons', 'Shape sorter', 'Trapezoid stretcher', 'Grid builder', 'Diagonal tester', 'Corner cutter and polygon fan', 'Loop walker', 'Unit 4 Final (10)', 'Unit 4 Report'],
    skills: [...new Set(Object.values(wayQuestionSkills).flat())],
    stages: {
      'geo.properties-of-quadrilaterals': { route: 'quads', label: 'Lesson 1: Properties of Quadrilaterals' },
      'geo.parallelograms': { route: 'parallelograms', label: 'Lesson 2: Parallelograms' },
      'geo.rectangles-and-rhombuses': { route: 'rectangles', label: 'Lesson 3: Rectangles and Rhombuses' },
      'geo.regular-polygons': { route: 'regular', label: 'Lesson 4: Regular Polygons' },
      'geo.interior-and-exterior-angles': { route: 'angles', label: 'Lesson 5: Interior and Exterior Angles' }
    },
    tracking: { gameId: 'wayfinder', questions: wayQuestionSkills }
  },
  {
    id: 'halfturn',
    title: 'Transformations',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/halfturn/',
    image: null,
    home: 'geo.translations',
    summary: 'Design the H6 Rotor: draw a fictional studio’s six-bolt disc rotor family. Slide the brake caliper out for a bigger rotor with vectors and rules, check the rotor from its other side with reflections, turn the bolt pattern about the hub, scale one design to three sizes while the bolts still fit the hub, and use symmetry to decide which design needs a direction arrow. Ends with a printable Unit 5 Report.',
    objectives: [
      'Translate figures, write translation rules, and use vectors',
      'Reflect figures over the axes and y = ±x, and compose two reflections',
      'Rotate figures about the origin, and find the angles of rotational symmetry',
      'Dilate figures, find scale factors, and say what a dilation keeps',
      'Find lines of symmetry and the order of rotational symmetry, and use them in design'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2½ hours (5 lessons)',
    parts: ['5 lessons', 'Caliper slide', 'Slot mover', 'Mirror bench', 'Turntable', 'Size bench', 'Pattern designer', 'Unit 5 Final (10)', 'Unit 5 Report'],
    skills: [...new Set(Object.values(halfQuestionSkills).flat())],
    stages: {
      'geo.translations': { route: 'translate', label: 'Lesson 1: Translations' },
      'geo.reflections': { route: 'reflect', label: 'Lesson 2: Reflections' },
      'geo.rotations': { route: 'rotate', label: 'Lesson 3: Rotations' },
      'geo.dilations': { route: 'dilate', label: 'Lesson 4: Dilations' },
      'geo.symmetry': { route: 'symmetry', label: 'Lesson 5: Symmetry' }
    },
    tracking: { gameId: 'halfturn', questions: halfQuestionSkills }
  },
  {
    id: 'quad-sheet',
    title: 'Similarity and Scale',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/quad-sheet/',
    image: null,
    home: 'geo.scale-drawings',
    summary: 'Map trails for a fictional trail alliance. Read real trail lengths off a 1:24,000 planning sheet, set up proportions and place a connector trail parallel to one side of the loop, enlarge the sheet into a pocket ride map and prove it’s the same shape, then work out the paper and the resin a raised-relief model needs. Ends with a printable two-page Unit 6 Report.',
    objectives: [
      'Read a map scale and find real distances, including a loop and a diagonal, in feet and miles',
      'Set up and solve proportions, and use the triangle proportionality theorem and its converse',
      'Decide whether figures are similar, find missing sides and angles, and describe the dilation that maps one onto the other',
      'Find scale factors, and scale perimeters by k, areas by k² and volumes by k³'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2¾ hours (4 lessons)',
    parts: ['4 lessons', 'Map table', 'Connector planner', 'Enlarger', 'Loop tester', 'Print and resin bench', 'Unit 6 Final (12)', 'Unit 6 Report'],
    skills: [...new Set(Object.values(quadQuestionSkills).flat())],
    stages: {
      'geo.scale-drawings': { route: 'scale', label: 'Lesson 1: Scale Drawings' },
      'geo.proportional-reasoning': { route: 'proportion', label: 'Lesson 2: Proportional Reasoning' },
      'geo.similar-figures': { route: 'similar', label: 'Lesson 3: Similar Figures' },
      'geo.scale-factors': { route: 'factors', label: 'Lesson 4: Scale Factors' }
    },
    tracking: { gameId: 'quad-sheet', questions: quadQuestionSkills }
  },
  {
    id: 'wheel-bench',
    title: 'Circles',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/wheel-bench/',
    image: null,
    home: 'geo.circumference',
    summary: 'Work the wheel bench at a fictional bike shop. Rebuild a 29er’s and a 27.5’s real size from the rim standard and check it with a rollout, read the arcs and angles between 32 spoke holes, size the tire’s sidewall band and a graphic for it, and meet the floor, the shop wall and a square step with tangents and chords. Ends with a printable Unit 7 Report.',
    objectives: [
      'Find circumferences from a diameter or radius, work back from a measured rollout, and find distances rolled',
      'Find arc lengths and arc measures in degrees, and use them in wheel problems',
      'Use central and inscribed angles, including inscribed triangles, quadrilaterals and regular polygons',
      'Find the areas of circles, sectors and the band between two circles',
      'Use tangent properties, equal tangent segments, and chord, secant and tangent lengths'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3 hours (5 lessons)',
    parts: ['5 lessons', 'Rollout bench', 'Turning wheel', 'Rim template', 'Graphic planner', 'Ground, wall and ledge', 'Unit 7 Final (15)', 'Unit 7 Report'],
    skills: [...new Set(Object.values(wheelBenchQuestionSkills).flat())],
    stages: {
      'geo.circumference': { route: 'circumference', label: 'Lesson 1: Circumference' },
      'geo.arc-length': { route: 'arcs', label: 'Lesson 2: Arc Length' },
      'geo.central-and-inscribed-angles': { route: 'angles', label: 'Lesson 3: Central and Inscribed Angles' },
      'geo.area-of-circles': { route: 'area', label: 'Lesson 4: Area of Circles' },
      'geo.tangents-and-secants': { route: 'tangents', label: 'Lesson 5: Tangents and Secants' }
    },
    tracking: { gameId: 'wheel-bench', questions: wheelBenchQuestionSkills }
  },
  {
    id: 'runoff',
    title: 'Area and Volume',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/runoff/',
    cover: 'assets/photos/Geometry/runoff/cover-berm.jpg',   // two riders in a hand-built berm (owner 2026-12-16)
    coverCredit: ['Photo: “Mountain of the Rogue Trail System in Oregon” by Leslie Kehmeier, CC BY 2.0, cropped', 'https://www.flickr.com/photos/mypubliclands/20318218984'],
    image: null,
    home: 'geo.area-of-two-dimensional-figures',
    summary: 'Plan a fictional volunteer trail crew’s work day. Find the bench cut’s area on a survey grid, wrap a culvert pipe in fabric, plan the dirt and gravel haul in cubic yards, work out the backfill as the trench minus the pipe, and read the Forest Service’s standard drawings as slices, nets and spins. Ends with a printable Unit 8 Report.',
    objectives: [
      'Find areas of triangles, quadrilaterals and semicircles, including from survey stakes on a grid',
      'Find surface areas of prisms, cylinders, pyramids, cones and spheres, leaving out faces that aren’t there',
      'Find volumes of prisms, cylinders, pyramids, cones and spheres, and convert to cubic yards',
      'Add and subtract simpler shapes and solids to find composite areas and volumes',
      'Describe cross-sections, match nets to solids and identify solids of revolution'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3 hours (5 lessons)',
    parts: ['5 lessons', 'Survey grid', 'Unroller', 'Fill bench', 'Trench builder', 'Slicer and spinner', 'Unit 8 Final (15)', 'Unit 8 Report'],
    skills: [...new Set(Object.values(runoffQuestionSkills).flat())],
    stages: {
      'geo.area-of-two-dimensional-figures': { route: 'cut', label: 'Lesson 1: Area of Two-Dimensional Figures' },
      'geo.surface-area': { route: 'wrap', label: 'Lesson 2: Surface Area' },
      'geo.volume': { route: 'haul', label: 'Lesson 3: Volume' },
      'geo.composite-figures': { route: 'backfill', label: 'Lesson 4: Composite Figures' },
      'geo.three-dimensional-geometry': { route: 'drawings', label: 'Lesson 5: Three-Dimensional Geometry' }
    },
    tracking: { gameId: 'runoff', questions: runoffQuestionSkills }
  },
  {
    id: 'lap-map',
    title: 'Coordinate Geometry',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/lap-map/',
    image: null,
    home: 'geo.distance-formula',
    leadsOn: ['geo.midpoint-formula', 'geo.slope-review', 'geo.equations-of-lines', 'geo.coordinate-proofs'],
    summary: 'Map a fictional cross-country race venue on a grid. Measure the lap with the distance formula, place junction arrows with midpoints, read each section’s heading as a slope, write the equations of spectator crossings drawn perpendicular to the course, and prove the start box is a rectangle of the right size. Ends with a printable Unit 9 Report.',
    objectives: [
      'Find distances between points on a grid with the distance formula, and connect it to the Pythagorean theorem',
      'Find midpoints, and find a missing endpoint from a midpoint',
      'Find slopes from two points and use them to spot parallel and perpendicular lines and classify figures',
      'Write equations of lines, including parallel and perpendicular lines and perpendicular bisectors',
      'Place figures on the coordinate plane and prove properties with distance, midpoint and slope'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3 hours (5 lessons)',
    parts: ['5 lessons', 'Grid reader', 'Arrow placer', 'Slope probe', 'Crossing tool', 'Proof bench', 'Unit 9 Final (15)', 'Unit 9 Report'],
    skills: [...new Set(Object.values(lapMapQuestionSkills).flat())],
    stages: {
      'geo.distance-formula': { route: 'lap', label: 'Lesson 1: Distance Formula' },
      'geo.midpoint-formula': { route: 'arrows', label: 'Lesson 2: Midpoint Formula' },
      'geo.slope-review': { route: 'headings', label: 'Lesson 3: Slope Review' },
      'geo.equations-of-lines': { route: 'crossings', label: 'Lesson 4: Equations of Lines' },
      'geo.coordinate-proofs': { route: 'start-box', label: 'Lesson 5: Coordinate Proofs' }
    },
    tracking: { gameId: 'lap-map', questions: lapMapQuestionSkills }
  },
  {
    id: 'trailhead-count',
    title: 'Exploring One-Variable Data',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/trailhead-count/',
    image: null,
    home: 'stats.questions-and-variables',
    summary: 'Volunteer with a fictional trail association whose trailhead counter has logged a summer of passes. Ask a statistical question, compare two visitor surveys with percents, see the season’s shape in stemplots, histograms and a cumulative graph, find a typical day’s center and spread, and investigate the days the 1.5 × IQR rule flags before keeping or removing them. Ends with a printable Unit 1 Report.',
    objectives: [
      'Write statistical questions and name individuals, variables and their types, in context',
      'Make relative frequency tables and bar charts, compare groups with percents, and spot misleading graphs',
      'Make and read dot plots, stemplots, histograms and cumulative graphs, and describe a distribution',
      'Find mean, median, range, IQR and standard deviation, say which resist outliers, and choose a fitting pair',
      'Draw box plots, flag outliers with the 1.5 × IQR rule, investigate them, and compare groups'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3½ hours (5 lessons)',
    parts: ['5 lessons', 'Counter bench', 'Count or percent', 'The flyer', 'Bin bench', 'Cumulative reader', 'Drag a day', 'Evidence board', 'Unit 1 Final (15)', 'Unit 1 Report'],
    skills: [...new Set(Object.values(thcQuestionSkills).flat())],
    stages: {
      'stats.questions-and-variables': { route: 'log', label: 'Lesson 1: Statistical Questions and Variables' },
      'stats.categorical-displays': { route: 'who', label: 'Lesson 2: Displaying Categorical Data' },
      'stats.quantitative-displays': { route: 'shape', label: 'Lesson 3: Displaying Quantitative Data' },
      'stats.center-and-spread': { route: 'typical', label: 'Lesson 4: Measuring Center and Spread' },
      'stats.comparing-distributions': { route: 'flag', label: 'Lesson 5: Box Plots, Outliers and Comparing Groups' }
    },
    tracking: { gameId: 'trailhead-count', questions: thcQuestionSkills }
  },
  {
    id: 'center-line',
    title: 'Reasoning and Proof',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/center-line/',
    image: null,
    home: 'geo.logical-reasoning',
    summary: 'Work as an inspection tech at a fictional bike shop’s frame-inspection table. Make conjectures from an inspection log and break them with counterexamples, read a frame alignment gauge’s instructions as if-then rules and turn them every way round, prove where the bike’s center line runs, and match a frame’s left and right rear triangles part for part. Ends with a printable Unit 2 Report.',
    objectives: [
      'Make conjectures from cases, find counterexamples, and reach conclusions by deduction from accepted rules',
      'Write rules in if-then form, form their converse, inverse and contrapositive, and decide which are true',
      'Name the properties of equality and congruence, and complete two-column and paragraph proofs',
      'Write congruence statements in the right vertex order, find corresponding parts, and use CPCTC'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2.5 hours (4 lessons)',
    parts: ['4 lessons', 'Inspection log', 'Gauge rules', 'Statement builder', 'Proof bench', 'The mirror', 'Unit 2 Final (12)', 'Unit 2 Report'],
    skills: [...new Set(Object.values(centerLineQuestionSkills).flat())],
    stages: {
      'geo.logical-reasoning': { route: 'log', label: 'Lesson 1: Logical Reasoning' },
      'geo.conditional-statements': { route: 'rules', label: 'Lesson 2: Conditional Statements' },
      'geo.geometric-proofs': { route: 'proof', label: 'Lesson 3: Geometric Proofs' },
      'geo.congruence-statements': { route: 'mirror', label: 'Lesson 4: Congruence Statements' }
    },
    tracking: { gameId: 'center-line', questions: centerLineQuestionSkills }
  },

  // ---------- Physics (content/classes/physics.mjs) ----------
  // Frame by Frame comes before Jump Lab and leads on Projectile Motion (Lesson 5),
  // so it is listed first there (spec B1); Jump Lab stays listed second.
  {
    id: 'frame-by-frame',
    title: 'Kinematics',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/frame-by-frame/',
    cover: 'assets/photos/Physics/frame-by-frame/cover-la-meije.jpg',   // a rider silhouetted in the air off a rock ridge at sunset below La Meije, France (owner 2026-12-18; was cover-two-riders.jpg)
    coverCredit: ['Photo: “VTT coucher de soleil sur la Meije” by Denis Sirac, CC BY 4.0, resized', 'https://commons.wikimedia.org/wiki/File:VTT_coucher_de_soleil_sur_la_Meije.jpg'],
    image: null,
    home: 'phys1.kinematics',
    leadsOn: ['phys1.projectile-motion'],
    summary: 'Clip 01: step through one fictional clip of a rider on a bike park jump line, frame by frame. Turn frames into seconds, read the run’s motion graphs, work out a braking zone and measure g from a dropped glove, split velocities into components, and predict the jump’s airtime, peak and touchdown, then check it in the Projectile Motion Lab. Ends with a printable Unit 2 Report.',
    objectives: [
      'Turn frame counts into times, and find distance, displacement, average and instantaneous velocity and acceleration, with signs',
      'Read slopes and areas on position–time and velocity–time graphs, and match the three motion graphs',
      'Choose and use the constant-acceleration equations, including stopping distance and free fall with g = 9.8 m/s²',
      'Find vector components, add and subtract vectors, and find a resultant’s size and direction',
      'Treat the horizontal and vertical motion of a jump separately to predict airtime, peak, range and touchdown'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3 hours (5 lessons)',
    parts: ['5 lessons', 'Frame scrubber', 'Graph bench', 'Braking bench', 'Drop', 'Equation picker', 'Vector board', 'Air frames', 'Unit 2 Final (15)', 'Unit 2 Report'],
    skills: [...new Set(Object.values(FRAME_BY_FRAME).flat())],
    stages: {
      'phys1.kinematics': { route: 'frames', label: 'Lesson 1: Motion in One Dimension' },
      'phys1.motion-graphs': { route: 'graphs', label: 'Lesson 2: Motion Graphs' },
      'phys1.accelerated-motion': { route: 'brakes', label: 'Lesson 3: Constant Acceleration and Free Fall' },
      'phys1.vectors': { route: 'vectors', label: 'Lesson 4: Vectors' },
      'phys1.projectile-motion': { route: 'air', label: 'Lesson 5: Projectile Motion' }
    },
    tracking: { gameId: 'frame-by-frame', questions: FRAME_BY_FRAME }
  },
  // Speed Without Pedals: the MTB lab for all four Work, Energy, and Power topics (spec B1).
  {
    id: 'speed-without-pedals',
    title: 'Work, Energy, and Power',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/speed-without-pedals/',
    image: null,
    home: 'phys1.conservation-of-energy',
    summary: 'Line 2: how does a rider go fast on a pump track with no pedaling and no hill? Find the work each force does over one roller and its sign, count the rider’s kinetic, height and spring energy, keep the energy ledger roller by roller to see where speed leaks away and how pumping puts it back, and read the watts on the climb back up. Ends with a printable Unit 4 Report.',
    objectives: [
      'Calculate work with W = Fd cos θ, give its sign, and use W_net = ΔKE to find a speed or a force',
      'Calculate kinetic, gravitational potential and spring energy, and show a change in GPE doesn’t depend on the zero level',
      'Keep an energy ledger with bar charts: conservation, losses to rolling resistance, and work added by pumping',
      'Calculate power as W ÷ t and F × v, climbing power, watts per kilogram and efficiency'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2¾ hours (4 lessons)',
    parts: ['4 lessons', 'Work bench', 'Energy bench', 'Line 2 ledger', 'Climb bench', 'Unit 4 Final (16)', 'Unit 4 Report'],
    skills: [...new Set(Object.values(SPEED_WITHOUT_PEDALS).flat())],
    stages: {
      'phys1.work-energy-theorem': { route: 'work', label: 'Lesson 1: Work and the Work–Energy Theorem' },
      'phys1.energy-and-gravitation': { route: 'energy', label: 'Lesson 2: Forms of Energy' },
      'phys1.conservation-of-energy': { route: 'ledger', label: 'Lesson 3: Conservation of Energy' },
      'phys1.work-and-power': { route: 'climb', label: 'Lesson 4: Power and Efficiency' }
    },
    tracking: { gameId: 'speed-without-pedals', questions: SPEED_WITHOUT_PEDALS }
  },
  // Two Bodies: the MTB lab for all four Momentum, Impulse, and Collisions topics (spec B1).
  {
    id: 'two-bodies',
    title: 'Momentum, Impulse, and Collisions',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/two-bodies/',
    image: null,
    home: 'phys1.momentum-and-collisions',
    summary: 'A bunny hop over a 33 cm box, from a published study: the rider and bike’s center of mass rises less than the box, so how does the bike get over it? Treat rider and bike as two bodies: find their momentum, the force a landing takes from eight riders’ force-plate drops, what conserving momentum does when they push and pull on each other, and how the bike rises around a center of mass that can’t. Ends with a printable Unit 5 Report.',
    objectives: [
      'Calculate momentum and impulse for a rider, a bike and the pair, and explain why equal momenta can carry very different kinetic energy',
      'Find the average force of a landing from Δp and Δt, read impulse from a force–time graph, and split a landing on a downslope',
      'Use conservation of momentum, in one and two dimensions, for pushes and pulls between rider and bike, and tell explosions, elastic and inelastic interactions apart',
      'Find a center of mass, explain why pushes between rider and bike can’t move it, and use its parabola in the air'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2¾ hours (4 lessons)',
    parts: ['4 lessons', 'Momentum bench', 'Drop bench', 'Pull table', 'Hop strobe', 'Unit 5 Final (12)', 'Unit 5 Report'],
    skills: [...new Set(Object.values(TWO_BODIES).flat())],
    stages: {
      'phys1.momentum-and-collisions': { route: 'momentum', label: 'Lesson 1: Momentum and Impulse' },
      'phys1.impulse-and-force': { route: 'landing', label: 'Lesson 2: Impact Time and Force' },
      'phys1.conservation-of-momentum': { route: 'pull', label: 'Lesson 3: Conservation of Momentum' },
      'phys1.center-of-mass': { route: 'box', label: 'Lesson 4: Center of Mass' }
    },
    tracking: { gameId: 'two-bodies', questions: TWO_BODIES }
  },
  // Speed by Design: the MTB lab for all five Circular Motion and Gravitation topics (spec B1). Before Berm Lab, so it's the Unit 6 card; Berm Lab stays listed.
  {
    id: 'speed-by-design',
    title: 'Circular Motion and Gravitation',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/speed-by-design/',
    image: null,
    home: 'phys1.uniform-circular-motion',
    summary: 'A fictional state park plans a new descending trail from published guidance: switchbacks, a wide turn, an insloped switchberm, a berm, grade reversals and dips. The handbooks say these features manage riders’ speed. Work out what speed each one actually allows: centripetal acceleration and a 29er wheel’s turns, the grip limit on a flat turn, a berm’s design speed, the ground’s push over a crest and through a dip, and the same trail on Mars. Ends with a printable Unit 6 Report.',
    objectives: [
      'Find the period, frequency and angular velocity of a turn or a wheel, and a rider’s centripetal acceleration with a = v²/r',
      'Name what supplies the inward force on a flat turn, find the grip limit v = √(μgr), and the lean angle',
      'Turn an inslope into a bank angle, find a bank’s design speed, and say which way friction acts above and below it',
      'Find the normal force over a crest and through a dip, and the speed at which the wheels go light',
      'Use F = GMm/R² and g = GM/R² on Earth, Mars and the Moon, and the inverse square'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3 hours (5 lessons)',
    parts: ['5 lessons', 'Turn bench', 'Grip bench', 'Bank cross-section', 'Profile bench', 'Planet switch', 'Unit 6 Final (15)', 'Unit 6 Report'],
    skills: [...new Set(Object.values(SPEED_BY_DESIGN).flat())],
    stages: {
      'phys1.uniform-circular-motion': { route: 'circle', label: 'Lesson 1: Uniform Circular Motion' },
      'phys1.flat-turns': { route: 'grip', label: 'Lesson 2: Flat Turns and Friction' },
      'phys1.banked-turns': { route: 'berm', label: 'Lesson 3: Banked Turns and Berms' },
      'phys1.vertical-circles': { route: 'crest', label: 'Lesson 4: Crests and Compressions' },
      'phys1.gravitation': { route: 'mars', label: 'Lesson 5: Universal Gravitation' }
    },
    tracking: { gameId: 'speed-by-design', questions: SPEED_BY_DESIGN }
  },
  // Assist Mode: the MTB lab for all five Rotation, Torque, and Mechanical Advantage topics (spec B1). Before Gear Ratio Lab, so it's the Unit 7 card;
  // Gear Ratio Lab (whose tools Lesson 3 ports) is listed: false since the owner signed Gate C (2026-12-12).
  {
    id: 'assist-mode',
    title: 'Rotation, Torque, and Mechanical Advantage',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/assist-mode/',
    image: null,
    home: 'phys1.rotational-dynamics',
    summary: 'A fictional bike company tests an e-MTB whose mid-drive motor comes from a published data sheet, against EU and US law. What does the motor really add, and where are the limits? Turn cadence and the legal cut-off into spin rates, find a crank’s torque through the pedal stroke, race a Test Loop against rival testers with gears, torque and P = τω, find where the bike tips on a climb or pitches over on a descent, and weigh what spinning wheels add. Ends with a printable Unit 7 Report.',
    objectives: [
      'Switch angles and spin rates between degrees, radians, revolutions, rpm and rad/s, use v = ωr through the gears, and find α = Δω ÷ Δt',
      'Calculate torque, τ = rF sin θ, through the pedal stroke, and the mechanical advantage of a lever and of the whole bike',
      'Carry torque through the gears to the tire, turn the motor’s power into torque with P = τω, and choose a gear for a climb and under the cut-off',
      'Use ΣF = 0 and Στ = 0 to find each wheel’s load, the grade where the front lifts, and the pitch-over limit on the flat and downhill',
      'Find moments of inertia, a rolling wheel’s spin energy and angular momentum, and say what the research shows about why bikes stay up'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3¾ hours (5 lessons)',
    parts: ['5 lessons', 'Spin bench', 'Crank bench', 'Test Loop', 'Tip bench', 'Spin-up bench', 'Unit 7 Final (15)', 'Unit 7 Report'],
    skills: [...new Set(Object.values(ASSIST_MODE).flat())],
    stages: {
      'phys1.rotational-kinematics': { route: 'spin', label: 'Lesson 1: Rotational Motion' },
      'phys1.torque-and-levers': { route: 'torque', label: 'Lesson 2: Torque and Levers' },
      'phys1.rotational-dynamics': { route: 'loop', label: 'Lesson 3: Gears and Drivetrains' },
      'phys1.static-equilibrium': { route: 'balance', label: 'Lesson 4: Static Equilibrium' },
      'phys1.rotational-inertia': { route: 'inertia', label: 'Lesson 5: Rotational Inertia and Angular Momentum' }
    },
    tracking: { gameId: 'assist-mode', questions: ASSIST_MODE }
  },
  // Glacier to Valley: the MTB lab for all four Fluids, Pressure, and Hydraulics topics (spec B1); home topic phys1.fluids, so it's the Unit 8 card.
  {
    id: 'glacier-to-valley',
    title: 'Fluids, Pressure, and Hydraulics',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/glacier-to-valley/',
    image: null,
    home: 'phys1.fluids',
    summary: 'A fictional team at a real glacier-to-valley race: a start on a glacier at 3,330 m and a finish in the valley at 700 m. Read the tire gauge in kPa, bar and psi and estimate the contact patch, follow a two-finger squeeze through a hydraulic brake (piston sizes from a published brake) to the tire, find out why the tire gauge climbs on the cable car with NASA’s atmosphere model, weigh bolts in water to name their metal, and track the oil through a fork damper’s ports. Ends with a printable Unit 8 Report.',
    objectives: [
      'Calculate pressure and density, convert between kPa, bar and psi, and tell gauge pressure from absolute pressure',
      'Use Pascal’s principle to find a hydraulic brake’s force multiplication, the force–travel trade-off, and the force at the tire',
      'Find the air pressure at altitude, a sealed tire’s gauge reading on the lift, pressure with depth, and a part’s density by weighing it in water',
      'Use continuity to find the oil’s speed in a damper’s ports, and explain viscosity, damping and Bernoulli’s idea'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '2¾ hours (4 lessons)',
    parts: ['4 lessons', 'Patch bench', 'Brake bench', 'Lift ride', 'Parts box', 'Damper bench', 'Unit 8 Final (12)', 'Unit 8 Report'],
    skills: [...new Set(Object.values(GLACIER_TO_VALLEY).flat())],
    stages: {
      'phys1.pressure-and-density': { route: 'gate', label: 'Lesson 1: Density and Pressure' },
      'phys1.fluids': { route: 'squeeze', label: 'Lesson 2: Pascal’s Principle and Hydraulic Brakes' },
      'phys1.fluid-statics': { route: 'lift', label: 'Lesson 3: Fluid Statics, Altitude, and Buoyancy' },
      'phys1.fluid-flow': { route: 'fork', label: 'Lesson 4: Fluid Flow and Damping' }
    },
    tracking: { gameId: 'glacier-to-valley', questions: GLACIER_TO_VALLEY }
  },
  // Hot Rotor: the MTB lab for all five Thermal Physics topics (spec B1); home topic phys1.specific-heat, so it's the Unit 9 card.
  {
    id: 'hot-rotor',
    title: 'Thermal Physics',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/hot-rotor/',
    image: null,
    home: 'phys1.specific-heat',
    summary: 'Follows on from Unit 8, Fluids, Pressure, and Hydraulics: the same fictional team, now following 2,630 metres of descent into the brakes as heat. Convert a published brake study’s kelvin readings to °C and °F, use Q = mcΔT to find how hot a light steel rotor ring gets after one hard stop, find where it settles when conduction, convection and radiation take the heat away, see why a tire set in a warm tent reads about the same on the cold glacier (PV = nRT), and follow the energy one way, with efficiency and entropy. Ends with a printable Unit 9 Report.',
    objectives: [
      'Tell temperature, thermal energy and heat apart, convert between °C, K and °F, and find where two parts settle at thermal equilibrium',
      'Use Q = mcΔT and heat capacity to estimate the heat a stop or a steep section puts into a brake rotor',
      'Calculate conduction, convection and radiation rates, and judge a cooling design by its steady temperature',
      'Use the ideal gas law for a sealed tire from a warm tent to a cold start, and the first law with its signs',
      'Explain the second law, use efficiency to find work and heat, and calculate an entropy change'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3½ hours (5 lessons)',
    parts: ['5 lessons', 'Readout bench', 'Stop bench', 'Cooling bench', 'Lift bench', 'One-way bench', 'Unit 9 Final (15)', 'Unit 9 Report'],
    skills: [...new Set(Object.values(HOT_ROTOR).flat())],
    stages: {
      'phys1.temperature-and-heat': { route: 'readout', label: 'Lesson 1: Temperature, Heat, and Thermal Energy' },
      'phys1.specific-heat': { route: 'stop', label: 'Lesson 2: Specific Heat' },
      'phys1.heat-transfer': { route: 'cool', label: 'Lesson 3: Heat Transfer' },
      'phys1.thermodynamics': { route: 'cold', label: 'Lesson 4: Gas Laws and the First Law' },
      'phys1.entropy': { route: 'oneway', label: 'Lesson 5: Efficiency and Entropy' }
    },
    tracking: { gameId: 'hot-rotor', questions: HOT_ROTOR }
  },
  // Good Vibrations: the MTB lab for all four Oscillations, Waves, and Sound topics (spec B1); home topic phys1.oscillations, so it's the Unit 10 card.
  {
    id: 'good-vibrations',
    title: 'Oscillations, Waves, and Sound',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/good-vibrations/',
    image: null,
    home: 'phys1.oscillations',
    summary: 'A test day at a fictional test team: one bike on the bench before it rides. Find how far the fork sinks under its load with Hooke’s law, how fast it bounces (T = 2π√(m/k)) and where its energy goes, see why one speed over evenly spaced bumps feels awful (damping and resonance), work out why a spoke rings and how its note follows the tension (standing waves), and put numbers on the freehub’s buzz: its pitch from the clicks, its level in decibels and its Doppler shift as the rider passes. Ends with a printable Unit 10 Report.',
    objectives: [
      'Use Hooke’s law, the sag under a load, and T = 2π√(m/k) for a fork as a spring and a mass, and track its energy and its graphs',
      'Explain damping, tell its three kinds apart, and predict the speed where evenly spaced bumps match the fork',
      'Use v = fλ and v = √(T ÷ μ), add waves where they meet, and find a spoke’s standing waves and notes',
      'Find a freehub’s pitch from its clicks, use the decibel scale, and calculate the Doppler shift as a rider passes'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '3 hours (4 lessons)',
    parts: ['4 lessons', 'Bounce bench', 'Bump bench', 'Spoke bench', 'Freehub bench', 'Pass bench', 'Unit 10 Final (12)', 'Unit 10 Report'],
    skills: [...new Set(Object.values(GOOD_VIBRATIONS).flat())],
    stages: {
      'phys1.oscillations': { route: 'bounce', label: 'Lesson 1: Springs and Simple Harmonic Motion' },
      'phys1.damping-and-resonance': { route: 'bumps', label: 'Lesson 2: Damping and Resonance' },
      'phys1.waves': { route: 'spokes', label: 'Lesson 3: Wave Properties' },
      'phys1.sound': { route: 'buzz', label: 'Lesson 4: Sound' }
    },
    tracking: { gameId: 'good-vibrations', questions: GOOD_VIBRATIONS }
  },
  // Electricity and Magnetism (End of Line): the MTB lab for all six Electricity and Magnetism topics (spec B1); home topic phys1.electrical-power, so it's the Unit 11 card.
  {
    id: 'end-of-line',
    title: 'Electricity and Magnetism',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/end-of-line/',
    image: null,
    home: 'phys1.electrical-power',
    summary: 'You are the electrical test engineer on a fictional e-MTB factory line, taking one bike through six stations before it ships. Find why charged powder wraps onto a grounded frame (Coulomb’s law and fields), why the main cable is short, thick and copper (Ohm’s law and resistivity), what 10S5P means for a battery pack (series, parallel and internal resistance), where the motor’s power goes on a climb and how far the pack lasts, how a wheel magnet, the motor and a generator use magnetism and induction (and whether the bike really recharges on the descent), and how the radio link, GPS and headlight share one spectrum. Optional Engineer benches and a bigger-pack challenge go further. Every company, person and pack figure is fictional or a model value.',
    objectives: [
      'Explain why charged powder is pulled to a grounded frame, and use Coulomb’s law, E = kQ/r² and ΔPE = qΔV',
      'Find currents from charge and time, use V = IR, and use R = ρL/A to explain why the main cable is short, thick and copper',
      'Solve series and parallel circuits, and find a battery pack’s voltage, capacity, energy, internal resistance and voltage under load',
      'Use P = IV and P = I²R for the motor and its losses, convert watt-hours, and estimate range and the motor’s share of a climb',
      'Find the field around a cable, turn wheel-magnet pulses into a speed, use the motor principle, Faraday’s and Lenz’s laws, and test the regeneration claim',
      'Place the bike’s radio, GPS and headlight on the spectrum, use c = fλ and E = hf, and explain how each carries information or energy'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '4 hours (6 lessons)',
    parts: ['6 lessons', 'Paint bench', 'Harness bench', 'Pack builder', 'Power board', 'Motor and coil benches', 'Spectrum strip', 'Unit 11 Final (12)', 'Unit 11 Report', 'Engineer challenge (optional)'],
    skills: [...new Set(Object.values(END_OF_LINE).flat())],
    stages: {
      'phys1.electric-charge-and-field': { route: 'paint', label: 'Lesson 1: Charge and Electric Fields' },
      'phys1.ohms-law': { route: 'harness', label: 'Lesson 2: Current, Resistance, and Ohm’s Law' },
      'phys1.circuits': { route: 'pack', label: 'Lesson 3: Series and Parallel Circuits' },
      'phys1.electrical-power': { route: 'power', label: 'Lesson 4: Electrical Power and Energy' },
      'phys1.magnetism-and-induction': { route: 'motor', label: 'Lesson 5: Magnetism, Motors, and Generators' },
      'phys1.electromagnetic-waves': { route: 'radio', label: 'Lesson 6: Electromagnetic Waves and Light' }
    },
    tracking: { gameId: 'end-of-line', questions: END_OF_LINE }
  },
  {
    id: 'intro-to-physics',
    title: 'Introduction to Physics',
    type: 'lesson',
    status: 'live',
    access: 'public',
    route: 'learning-lab/intro-to-physics/',
    cover: 'assets/photos/Physics/intro-gorge-wide.jpg',   // the owner's photo (jack_gorge2.png, whole frame, owner 2026-12-18): a rider carving a big bowl berm at a dirt-jump park, someone filming; was intro-whip.jpg
    image: null,
    home: 'phys1.introduction-to-physics',
    summary: 'Find the physics hiding on the trail, ride one run through seven physics lessons, then learn how physicists choose systems, build models and design experiments, and finish with a final challenge.',
    objectives: [
      'Explain what physics studies, with riding examples',
      'Choose a physical system and say what a model leaves out',
      'Plan an investigation with independent, dependent and controlled variables',
      'Connect the branches of physics to the bike'
    ],
    difficulty: ['beginner', 'intermediate'],
    minutes: '35-45 min',
    parts: ['7 sections', 'Find the Physics', 'One clip, seven lessons', 'Experiment designer', 'Knowledge check (8)', 'Final challenge'],
    skills: [...new Set(Object.values(introQuestionSkills).flat())],
    broadSkill: 'physics',
    tracking: { gameId: 'intro-to-physics', questions: introQuestionSkills }
  },
  {
    id: 'newtons-laws',
    title: 'Newton’s Laws of Motion',
    type: 'lesson',
    status: 'live',
    access: 'public',
    route: 'learning-lab/newtons-laws/',
    cover: 'assets/photos/Physics/newtons-laws/cover-no-hands.jpg',   // no-hander at Crankworx Rotorua, NZ (owner asked for core NZ freeride, 2026-12-16)
    coverCredit: ['Photo: “Crankworx Rotorua 2018 - No Hands” by XPinger (Chris Sutton), CC BY-SA 2.0, cropped', 'https://commons.wikimedia.org/wiki/File:Crankworx_Rotorua_2018_-_No_Hands.jpg'],
    image: null,
    home: 'phys1.newtons-laws',
    summary: 'Seven short sections on forces, inertia, F = ma and action-reaction, with free-body diagrams you build yourself, a force simulator, a knowledge check and a climbing challenge.',
    objectives: [
      'Explain Newton’s three laws with mountain biking examples',
      'Use F_net = ma and W = mg',
      'Build free-body diagrams, on the flat and on a slope',
      'Calculate net force and acceleration on a climb'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '45-60 min',
    parts: ['7 sections', 'Free-body diagram builder', 'Force Simulator', 'Knowledge check (8)', 'Final challenge'],
    skills: [...new Set(Object.values(newtonQuestionSkills).flat())],
    // Not a Lab tool: its question kinds are registered by curriculum.sql,
    // filed under the broad 'forces-motion' skill.
    broadSkill: 'forces-motion',
    tracking: { gameId: 'newtons-laws', questions: newtonQuestionSkills }
  },
  // These are Lab tools (js/tools-config.js, `tool`), so their question
  // kinds are already registered in supabase/progress.sql; curriculum.sql
  // only links them to physics skills. check-site.mjs checks every kind.
  {
    id: 'jump-lab',
    tool: 'jump-lab',
    title: 'Projectile Motion Lab',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/jump-lab/',
    image: 'assets/jump-lab-photo.jpg',
    home: 'phys1.projectile-motion',
    summary: 'Set the speed, angle and heights of a jump, predict where the rider lands, then send it and check the projectile-motion maths.',
    objectives: [
      'Split a takeoff velocity into horizontal and vertical components',
      'Predict flight time, peak height and landing point',
      'Explain how speed and angle change a trajectory'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '15-30 min',
    parts: ['Jump simulator', 'Predictions', 'Missions (5)'],
    skills: [...new Set(Object.values(JUMP_LAB).flat())],
    tracking: { gameId: 'jump-lab', questions: JUMP_LAB }
  },
  {
    id: 'berm-lab',
    tool: 'berm-lab',
    title: 'Banked Turns Lab',
    type: 'lab',
    status: 'live',
    access: 'public',
    route: 'learning-lab/berm-lab/',
    image: 'assets/berm-lab-photo.jpg',
    home: 'phys1.uniform-circular-motion',
    summary: 'Pick a tight, middle or wide line, set your speed and bank the berm, then watch the forces, lean and grip demand of a corner change.',
    objectives: [
      'Calculate centripetal acceleration and force',
      'Explain why speed matters more than radius',
      'Find the bank angle where a turn needs no friction'
    ],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    minutes: '15-30 min',
    parts: ['Corner simulator', 'Graphs', 'Challenges (6)'],
    skills: [...new Set(Object.values(BERM_LAB).flat())],
    tracking: { gameId: 'berm-lab', questions: BERM_LAB }
  },
  {
    id: 'gear-ratio-lab',
    tool: 'gear-ratio-lab',
    title: 'Gear Ratio Lab',
    type: 'lab',
    status: 'live',
    // Replaced on the Rotational Dynamics topic page by Assist Mode, whose Test Loop ports its round
    // (approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md B1; Gate C signed 2026-12-12). Still live and tracked.
    listed: false,
    access: 'public',
    route: 'learning-lab/gear-ratio-lab/',
    image: 'assets/gear-ratio-lab.jpg',
    home: 'phys1.rotational-dynamics',
    summary: 'Gear a race bike for a course, then work out ratios, speeds and times to beat a rival.',
    objectives: [
      'Calculate gear ratios and distance per crank turn',
      'Find speed from cadence and gearing',
      'Convert wheel speed to angular speed'
    ],
    difficulty: ['intermediate', 'advanced'],
    minutes: '30-45 min',
    parts: ['Race bike setup', 'Lab sheet', 'Tune-up prediction'],
    skills: [...new Set(Object.values(GEAR_LAB).flat())],
    tracking: { gameId: 'gear-ratio-lab', questions: GEAR_LAB }
  }
];
