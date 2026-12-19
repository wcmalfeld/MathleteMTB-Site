// Cycle Count: every graded question (spec A7), computed from the model
// (logic/model.js), never typed in. Three hints each, a worked solution, and
// wrong answers tagged with the spec's misconception codes (A8) and feedback
// that names the mistake. Typed rules are checked by the kit's expression
// engine (expr.js), numbers by validate.js with the stated tolerances.
// Practice sheets and the final's four rounds are built by the same
// functions from new numbers. Levels: Beginner, Intermediate, Advanced.
// Σ items carry `sigma: { lo, hi, term }`, so the page can draw the sum with
// stacked limits under the prompt. The tests (scripts/test-cycle-count.mjs)
// recompute every value. Pure; no DOM.

import { GUEST, GUIDE, R, LIN_LOSS, M, r1, N, kWh, sumK, left, firstReading, lapsToReserve, reserveOf, cap, lin, lifeGeo, lifeLin, ceiling, sigma, termCount,
  SPACE, TYPES, typeList, PRACTICE_COUNT, lapSheet, fadeSheet, totalsSheet, logSheet, ROUNDS, sigmaText, speak, CEILING_NOTE } from './model.js';

export const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
const H = (a, b, c) => [a, b, c];
export const TT = v => Math.max(0.01, Math.abs(v) * 0.015);   // validate.js: a trap matches within 1.5% of its value

// ---------------------------------------------------------------- ideas = the unit's 13 skills (spec A2)
export const TOPICS = {
  'alg2.arithmetic-sequences': ['common-difference', 'explicit-rule', 'recursive-rule'],
  'alg2.geometric-sequences': ['common-ratio', 'geometric-rule', 'arith-or-geom', 'recursive-geometric'],
  'alg2.series': ['arithmetic-series', 'geometric-series', 'infinite-geometric'],
  'alg2.summation-notation': ['read-sigma', 'write-sigma', 'sigma-properties']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  'common-difference': 'The common difference and next terms', 'explicit-rule': 'The explicit rule aₙ = a₁ + (n − 1)d', 'recursive-rule': 'Recursive rules (arithmetic)',
  'common-ratio': 'The common ratio and next terms', 'geometric-rule': 'The geometric rule Cₖ = C₁rᵏ⁻¹', 'arith-or-geom': 'Arithmetic, geometric or neither', 'recursive-geometric': 'Recursive rules (geometric)',
  'arithmetic-series': 'Arithmetic series', 'geometric-series': 'Finite geometric series', 'infinite-geometric': 'Infinite geometric series',
  'read-sigma': 'Reading Σ notation', 'write-sigma': 'Writing Σ notation', 'sigma-properties': 'The properties of sums'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const OBJECTIVES = [
  { id: 'laps', name: 'Arithmetic Sequences', ideas: TOPICS['alg2.arithmetic-sequences'] },
  { id: 'fade', name: 'Geometric Sequences', ideas: TOPICS['alg2.geometric-sequences'] },
  { id: 'lifetime', name: 'Series', ideas: TOPICS['alg2.series'] },
  { id: 'sigma', name: 'Summation Notation', ideas: TOPICS['alg2.summation-notation'] }
];

// ---------------------------------------------------------------- misconceptions (spec A8, word for word)
export const MISCONCEPTIONS = {
  'diff-sign': 'Gives a loss as a positive difference, or adds where it should subtract', 'term-not-diff': 'Gives a term (a reading) as the difference',
  'index-shift': 'Off by one in the exponent, the (n − 1), the first term or the limits', 'round-up-laps': 'Rounds a lap count up past the reserve', 'ignore-reserve': 'Runs the battery to zero',
  'recursive-vs-explicit': 'Gives the explicit rule when the recursive one is asked for', 'two-term-gap': 'Miscounts the steps between two terms', 'diff-as-count': 'Reads d as a number of laps',
  'diff-as-percent': 'Reads a constant difference as a percentage', 'ratio-vs-diff': 'Subtracts instead of dividing for a ratio', 'ratio-as-loss': 'Uses the fraction lost (0.02) for r',
  'ratio-inverted': 'Divides earlier by later', 'linear-for-geometric': 'Uses a constant loss where the percentage is constant', 'power-as-product': 'Writes 0.98(k − 1) for 0.98ᵏ⁻¹',
  'real-vs-model': 'Gives the published figure instead of the model’s', 'ratio-as-percent': 'Takes the per-block percentage as the total after many blocks', 'eol-count': 'Counts the first block below 80% as working',
  'arith-geom-swap': 'Mixes up equal differences and equal ratios', 'pattern-missed': 'Misses a constant difference or ratio', 'pattern-forced': 'Calls a decreasing list arithmetic or geometric without checking',
  'same-loss': 'Thinks both models lose the same each block', 'ratio-as-total': 'Reads r as the share left at the end of life', 'last-term-only': 'Gives the last term as the sum',
  'n-times-last': 'Multiplies the last term by n', 'count-terms': 'Miscounts the terms (n − 1 or n + 1)', 'n-times-first': 'Ignores the fade (n × the first term)', 'half-sum': 'Halves twice',
  'series-denominator': 'Divides by r instead of 1 − r', 'infinite-means-infinite': 'Thinks infinitely many terms must give an infinite sum', 'close-to-one': 'Thinks r near 1 can’t converge',
  'first-term-matters': 'Thinks convergence depends on a₁', 'inf-formula-r': 'Uses a₁/r for the infinite sum', 'first-term-only': 'Gives a₁ as the infinite sum', 'ceiling-as-estimate': 'Treats the infinite sum as a forecast',
  'rounding-blame': 'Blames rounding for the gap', 'diverge-growth': 'Thinks a growing geometric series has a sum', 'diverge-one': 'Thinks r = 1 converges', 'diverge-negative': 'Ignores the absolute value',
  'share-complement': 'Gives the undelivered share', 'block-not-cycles': 'Uses one charge (750) for a block of 100', 'cycles-as-blocks': 'Counts cycles instead of blocks', 'sigma-index-ignored': 'Treats the index as constant',
  'sigma-add-index': 'Adds k instead of multiplying', 'sigma-upper-as-count': 'Takes the upper limit (or a value) as the count', 'const-sum': 'Adds a constant term once', 'const-add': 'Moves a factor out as an addition',
  'sigma-product': 'Splits a sum of products into a product of sums', 'sigma-square': 'Uses n² for Σk', 'const-once': 'Adds the constant part once instead of n times', 'finite-vs-infinite': 'Gives the infinite sum for a finite one'
};
// The feedback that fixes each one (A8), used wherever A7 gives no message of its own.
export const FEEDBACK = {
  'diff-sign': 'The energy goes down each lap, so d is negative.', 'term-not-diff': 'The difference is the change between readings.', 'index-shift': 'Check the first term: put n = 1 (or k = 1) into your rule.',
  'round-up-laps': 'Round down: a partial lap isn’t safe to plan.', 'ignore-reserve': 'Keep the 20% reserve.', 'recursive-vs-explicit': 'A recursive rule gives a first term and how each term comes from the last.',
  'two-term-gap': 'From term 3 to term 7 is 4 steps.', 'diff-as-count': 'd is energy per lap.', 'diff-as-percent': 'An arithmetic sequence loses the same amount, not the same percent.',
  'ratio-vs-diff': 'A ratio is later ÷ earlier.', 'ratio-as-loss': 'r is the fraction kept.', 'ratio-inverted': 'Later ÷ earlier: it’s below 1 when it shrinks.', 'linear-for-geometric': 'Same percentage kept means multiply, not subtract.',
  'power-as-product': '0.98 is multiplied k − 1 times: that’s a power.', 'real-vs-model': 'The question asks what the model gives.', 'ratio-as-percent': '98% is per block. After 10 blocks it’s 0.98¹⁰.',
  'eol-count': 'A block runs only if it starts above 80%.', 'arith-geom-swap': 'Equal differences: arithmetic. Equal ratios: geometric.', 'pattern-missed': 'Check the differences, then the ratios.',
  'pattern-forced': 'Going down isn’t enough: something must stay the same.', 'same-loss': '2% of a smaller number is smaller.', 'ratio-as-total': 'r is per block.', 'last-term-only': 'A series adds every term.',
  'n-times-last': 'The terms grow from the first; average first and last.', 'count-terms': 'Terms = (last − first) ÷ step + 1.', 'n-times-first': 'Each block delivers less: add the shrinking terms.', 'half-sum': 'n(a₁ + aₙ)/2 halves once.',
  'series-denominator': 'The denominator is 1 − r.', 'infinite-means-infinite': 'If |r| < 1, the terms shrink so fast that the total has a limit.', 'close-to-one': 'Any |r| < 1 converges; near 1 it’s just a large sum.',
  'first-term-matters': 'Only r decides convergence.', 'inf-formula-r': 'S∞ = a₁/(1 − r).', 'first-term-only': 'Add every term: a₁/(1 − r).', 'ceiling-as-estimate': 'It’s a ceiling, never reached: batteries are retired at about 80%.',
  'rounding-blame': 'The gap is retirement at 80% and calendar ageing.', 'diverge-growth': 'r > 1: the terms grow.', 'diverge-one': 'r = 1 adds the same amount forever.', 'diverge-negative': 'Use |r|: |−1.5| > 1.',
  'share-complement': 'Delivered ÷ ceiling = 1 − rⁿ.', 'block-not-cycles': 'Each block is 100 cycles: 100 × 750 = 75,000 Wh.', 'cycles-as-blocks': 'n counts blocks of 100 cycles.', 'sigma-index-ignored': 'k changes in every term.',
  'sigma-add-index': '45k is 45 × k.', 'sigma-upper-as-count': 'Count = upper − lower + 1; limits are k values.', 'const-sum': 'Σₖ₌₁ⁿ c = nc.', 'const-add': 'A factor comes out as a factor.', 'sigma-product': 'Σab ≠ ΣaΣb.',
  'sigma-square': 'Σk = n(n + 1)/2.', 'const-once': 'The constant is in every term: n of them.', 'finite-vs-infinite': '12 terms aren’t ∞.'
};
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error' };
// The report's slip groups (spec A8 "Report groups", B4).
export const SLIP_GROUPS = {
  readings: { label: 'Lap readings and differences', codes: ['diff-sign', 'term-not-diff', 'two-term-gap', 'diff-as-count', 'diff-as-percent', 'sign'] },
  rules: { label: 'Rules and the index', codes: ['index-shift', 'recursive-vs-explicit', 'power-as-product'] },
  counts: { label: 'Reserves and counts', codes: ['round-up-laps', 'ignore-reserve', 'eol-count', 'count-terms', 'cycles-as-blocks'] },
  ratios: { label: 'Ratios', codes: ['ratio-vs-diff', 'ratio-as-loss', 'ratio-inverted', 'ratio-as-percent', 'ratio-as-total', 'real-vs-model'] },
  models: { label: 'Linear vs geometric', codes: ['linear-for-geometric', 'arith-geom-swap', 'pattern-missed', 'pattern-forced', 'same-loss'] },
  series: { label: 'Series formulas', codes: ['last-term-only', 'n-times-last', 'n-times-first', 'half-sum', 'series-denominator', 'block-not-cycles', 'share-complement'] },
  infinite: { label: 'Infinite sums', codes: ['infinite-means-infinite', 'close-to-one', 'first-term-matters', 'inf-formula-r', 'first-term-only', 'ceiling-as-estimate', 'rounding-blame', 'diverge-growth', 'diverge-one', 'diverge-negative', 'finite-vs-infinite'] },
  notation: { label: 'Σ notation', codes: ['sigma-index-ignored', 'sigma-add-index', 'sigma-upper-as-count'] },
  properties: { label: 'Σ properties', codes: ['const-sum', 'const-add', 'sigma-product', 'sigma-square', 'const-once'] }
};

// ---------------------------------------------------------------- question builders
const say = (code, message) => message || FEEDBACK[code] || null;
const opt = (id, text, correct, code, feedback) => ({ id, text, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: correct ? null : say(code, feedback), said: null });
// Choice: the right option, then [text, code, feedback?] for each wrong one.
const choice = (prompt, right, wrongs, o = {}) => ({ type: 'choice', ideas: o.ideas, level: o.level || 'intermediate', prompt, keepOrder: o.keepOrder, sigma: o.sigma,
  options: [opt('a', right, true), ...wrongs.map((w, i) => opt('w' + i, w[0], false, w[1], w[2]))], hints: o.hints, solution: o.solution });
const trap = (value, code, message) => ({ value, code, message: say(code, message) });
// Whole answers are exact; rounded answers carry their tolerance (A7: ± 0.1, ratios ± 0.001).
const num = (answer, o) => ({ type: 'number', tolerance: 1e-9, ...o, answer, traps: (o.traps || []).map(t => (Array.isArray(t) ? trap(...t) : t)) });
const fields = (fs, o) => ({ type: 'fields', ...o, fields: fs.map(f => ({ tolerance: 1e-9, ...f, traps: (f.traps || []).map(t => (Array.isArray(t) ? trap(...t) : t)) })) });
const expr = (answer, v, o) => ({ type: 'expression', vars: [v], label: o.label || 'Your rule', ...o, answer, traps: (o.traps || []).map(([e, code, message]) => ({ expr: e, code, message: say(code, message) })) });
const TYPE_OPTS = { arithmetic: 'Arithmetic', geometric: 'Geometric', neither: 'Neither' };
// Arithmetic, geometric or neither: the wrong picks' codes depend on the right one (A7, A8).
function typeChoice(prompt, type, o) {
  const codeFor = w => (type === 'neither' ? 'pattern-forced' : w === 'neither' ? 'pattern-missed' : 'arith-geom-swap');
  return choice(prompt, o.rightText || TYPE_OPTS[type], TYPES.filter(t => t !== type).map(w => [TYPE_OPTS[w], codeFor(w), type === 'neither' ? 'Going down isn’t enough: the differences or ratios must stay the same.' : undefined]), o);
}
// Choices get a fixed shuffle (B2): the right answer isn't always first.
export function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type || id === 'round') continue;   // the round's numbers ride along (and have a 'type' of their own)
    x.id = id; x.speak = speak;   // aₙ, Cₖ, Σ, ∞ and powers read as words (B5)
    if (x.type !== 'choice' || x.keepOrder) continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}
const list = xs => xs.map(x => N(x)).join(', ');
const pct = r => N(r * 100);

// ================================================================ Lesson 1: Lap by Lap
const G = GUEST, F0 = G.F, d0 = G.d, a = n => left(F0, d0, n);
const g = n => left(GUIDE.F, GUIDE.d, n);
const T3 = 576, T7 = 384, dT = (T7 - T3) / (7 - 3), a1T = T3 - 2 * dT, fullT = a1T - dT;   // the demo bike: 720 Wh full
const K = { F: 720, d: 48 };   // the knowledge check's guest battery
const reserve = reserveOf(F0);
const L1 = {
  'ar-diff': num(-d0, { ideas: ['common-difference'], level: 'beginner', unit: 'Wh per lap', prompt: `A guest bike’s readings (fictional): ${N(F0)} (full), ${list([a(1), a(2), a(3), a(4)])} Wh after laps 1–4. The common difference?`,
    traps: [[d0, 'diff-sign', `The energy goes down, so d is negative: −${d0}.`], [a(1), 'term-not-diff', 'That’s a reading. The difference is how much it changes.']],
    hints: H('Subtract each reading from the next.', `${a(1)} − ${F0}.`, 'A loss is negative.'), solution: `${a(1)} − ${F0} = ${a(2)} − ${a(1)} = … = −${d0} Wh per lap.` }),
  'ar-next': fields([{ id: 'l5', label: 'After lap 5', unit: 'Wh', answer: a(5), traps: [[a(4) + d0, 'diff-sign', `Each lap takes ${d0} away.`]] }, { id: 'l6', label: 'After lap 6', unit: 'Wh', answer: a(6), traps: [[a(4) + 2 * d0, 'diff-sign', `Each lap takes ${d0} away.`]] }],
    { ideas: ['common-difference'], level: 'beginner', prompt: 'The next two readings?', hints: H('Add d to the last reading.', `${a(4)} + (−${d0}).`, 'Then again.'), solution: `${a(4)} − ${d0} = ${a(5)}; ${a(5)} − ${d0} = ${a(6)}.` }),
  'ar-explicit': expr(`${a(1)} - ${d0}(n - 1)`, 'n', { ideas: ['explicit-rule'], level: 'intermediate', label: 'aₙ =', prompt: `Write aₙ, the energy left after lap n (a₁ = ${a(1)}).`,
    traps: [[`${a(1)} - ${d0}n`, 'index-shift', 'That’s one lap too many: after lap 1, n − 1 = 0 steps.'], [`${F0} + ${d0}n`, 'diff-sign', `The battery loses energy: d = −${d0}.`], [`${a(1)} + ${d0}(n - 1)`, 'diff-sign', `The battery loses energy: d = −${d0}.`], [`${d0}n - ${F0}`, 'diff-sign', `The battery loses energy: d = −${d0}.`]],
    hints: H('aₙ = a₁ + (n − 1)d.', `a₁ = ${a(1)}, d = −${d0}.`, `${a(1)} + (n − 1)(−${d0}).`), solution: `aₙ = ${a(1)} − ${d0}(n − 1) = ${F0} − ${d0}n.` }),
  'ar-a10': num(a(10), { ideas: ['explicit-rule'], level: 'beginner', unit: 'Wh', prompt: 'Energy left after lap 10?', traps: [[a(1) - d0 * 10, 'index-shift', `${a(1)} − ${d0}(10) counts one lap too many.`], [F0 + d0 * 10, 'diff-sign', 'Subtract the energy used.']],
    hints: H('Use your rule with n = 10.', `${F0} − ${d0}(10).`, `${F0} − ${d0 * 10}.`), solution: `a₁₀ = ${F0} − ${d0 * 10} = ${a(10)} Wh.` }),
  'ar-reserve': num(M.laps, { ideas: ['explicit-rule'], level: 'intermediate', unit: 'laps', prompt: `The guides turn back at ${reserve} Wh (20%). How many full laps can a guest ride without going below it?`,
    traps: [[M.laps + 1, 'round-up-laps', `${N((F0 - reserve) / d0, 2)} rounds up to ${M.laps + 1}, but lap ${M.laps + 1} would go below ${reserve} Wh.`], [Math.floor(F0 / d0), 'ignore-reserve', `${F0} ÷ ${d0} runs the battery flat. Keep ${reserve} Wh.`]],
    hints: H(`${F0} − ${d0}n ≥ ${reserve}.`, `${d0}n ≤ ${F0 - reserve}.`, `n ≤ ${N((F0 - reserve) / d0, 2)}: whole laps only.`), solution: `n ≤ ${N((F0 - reserve) / d0, 2)}, so ${M.laps} laps (${a(M.laps)} Wh left; lap ${M.laps + 1} would leave ${a(M.laps + 1)}).` }),
  'ar-recursive': choice('Which recursive rule gives the readings?', `a₁ = ${a(1)}, aₙ = aₙ₋₁ − ${d0}`,
    [[`a₁ = ${a(1)}, aₙ = aₙ₋₁ + ${d0}`, 'diff-sign'], [`aₙ = ${F0} − ${d0}n`, 'recursive-vs-explicit', 'That’s the explicit rule. A recursive rule uses the last term.'], [`a₁ = ${F0}, aₙ = aₙ₋₁ − ${d0}`, 'index-shift', 'a₁ is the reading after lap 1.']],
    { ideas: ['recursive-rule'], level: 'intermediate', hints: H('A first term, then a step.', 'The step uses the reading before.', `Each lap takes ${d0} away.`), solution: `Start at ${a(1)}; each reading is the last minus ${d0}.` }),
  'ar-guide-diff': num(-GUIDE.d, { ideas: ['common-difference'], level: 'beginner', unit: 'Wh per lap', prompt: `The guide’s bike: a ${GUIDE.F} Wh battery (a real size; this one’s fictional). Readings ${list([GUIDE.F, g(1), g(2), g(3)])}. The common difference?`,
    traps: [[GUIDE.d, 'diff-sign']], hints: H(`${g(1)} − ${GUIDE.F}.`, `Check ${g(2)} − ${g(1)}.`, 'Negative: it’s a loss.'), solution: `d = −${GUIDE.d} Wh per lap.` }),
  'ar-guide-rule': expr(`${g(1)} - ${GUIDE.d}(n - 1)`, 'n', { ideas: ['explicit-rule'], level: 'intermediate', label: 'bₙ =', prompt: 'Write bₙ, the guide’s energy after lap n.',
    traps: [[`${g(1)} - ${GUIDE.d}n`, 'index-shift'], [`${GUIDE.F} + ${GUIDE.d}n`, 'diff-sign']], hints: H(`b₁ = ${g(1)}.`, `d = −${GUIDE.d}.`, 'b₁ + (n − 1)d.'), solution: `bₙ = ${g(1)} − ${GUIDE.d}(n − 1) = ${GUIDE.F} − ${GUIDE.d}n.` }),
  'ar-guide-lap': num((GUIDE.F - M.b10) / GUIDE.d, { ideas: ['explicit-rule'], level: 'intermediate', prompt: `After which lap does the guide’s bike read ${M.b10} Wh?`,
    traps: [[(g(1) - M.b10) / GUIDE.d, 'index-shift', `${g(1)} − ${GUIDE.d}n uses the wrong start: use ${g(1)} − ${GUIDE.d}(n − 1).`]], hints: H(`Set bₙ = ${M.b10}.`, `${GUIDE.F} − ${GUIDE.d}n = ${M.b10}.`, `${GUIDE.d}n = ${GUIDE.F - M.b10}.`), solution: `n = ${(GUIDE.F - M.b10) / GUIDE.d}.` }),
  'ar-two-terms-d': num(dT, { ideas: ['common-difference'], level: 'advanced', unit: 'Wh per lap', prompt: `A demo bike’s log (fictional) shows ${T3} Wh after lap 3 and ${T7} Wh after lap 7. The common difference?`,
    traps: [[-dT, 'diff-sign'], [(T7 - T3) / 3, 'two-term-gap', 'From lap 3 to lap 7 is 4 steps, not 3.']], hints: H('How many laps from lap 3 to lap 7?', '4 steps.', `(${T7} − ${T3}) ÷ 4.`), solution: `d = ${N(T7 - T3)} ÷ 4 = ${N(dT)}.` }),
  'ar-two-terms-a1': num(a1T, { ideas: ['explicit-rule'], level: 'advanced', unit: 'Wh', prompt: 'Its reading after lap 1?',
    traps: [[fullT, 'index-shift', `${fullT} is full, before lap 1.`], [T3 + 2 * dT, 'diff-sign', 'Going back to lap 1 adds energy.'], [T3 - dT, 'two-term-gap', 'Lap 3 to lap 1 is two steps back, not one.']], hints: H('Lap 3 is two steps after lap 1.', 'a₁ = a₃ − 2d.', `${T3} + ${-2 * dT}.`), solution: `a₁ = ${T3} − 2(${N(dT)}) = ${a1T} (so full is ${fullT} Wh, a real battery size).` }),
  'ar-recursive-write': fields([{ id: 'first', label: 'b₁ (first term)', unit: 'Wh', answer: g(1), traps: [[GUIDE.F, 'index-shift']] }, { id: 'step', label: 'Added each lap', unit: 'Wh', answer: -GUIDE.d, traps: [[GUIDE.d, 'diff-sign']] }],
    { ideas: ['recursive-rule'], level: 'intermediate', prompt: 'Write the guide’s recursive rule: b₁ = ?, bₙ = bₙ₋₁ + ?', hints: H('The first reading after a lap.', 'What happens each lap?', `Adding −${GUIDE.d}.`), solution: `b₁ = ${g(1)}, bₙ = bₙ₋₁ − ${GUIDE.d}.` }),
  'ar-meaning': choice(`In aₙ = ${F0} − ${d0}n, what does −${d0} mean?`, `The battery loses ${d0} Wh on every lap`,
    [[`The battery has ${d0} Wh left`, 'term-not-diff'], [`The battery lasts ${d0} laps`, 'diff-as-count'], [`The battery loses ${d0}% each lap`, 'diff-as-percent', `${d0} is Wh, not a percent: the same amount each lap.`]],
    { ideas: ['common-difference'], level: 'beginner', hints: H('What multiplies n?', 'n counts laps.', 'A rate per lap.'), solution: `−${d0} is the change per lap: ${d0} Wh used each lap.` }),
  'kc-ar-1': num(-K.d, { ideas: ['common-difference'], level: 'beginner', unit: 'Wh per lap', prompt: `A guest battery (fictional, ${K.F} Wh): ${list([0, 1, 2, 3].map(i => K.F - K.d * i))}. Common difference?`,
    traps: [[K.d, 'diff-sign']], hints: H(`${K.F - K.d} − ${K.F}.`, 'Check the next.', 'Negative.'), solution: `d = −${K.d}.` }),
  'kc-ar-2': expr(`${K.F - K.d} - ${K.d}(n - 1)`, 'n', { ideas: ['explicit-rule'], level: 'intermediate', label: 'aₙ =', prompt: `Write aₙ, its energy after lap n (a₁ = ${K.F - K.d}).`,
    traps: [[`${K.F - K.d} - ${K.d}n`, 'index-shift'], [`${K.F} + ${K.d}n`, 'diff-sign']], hints: H('a₁ + (n − 1)d.', `${K.F - K.d}, −${K.d}.`, 'Simplify if you like.'), solution: `aₙ = ${K.F} − ${K.d}n.` }),
  'kc-ar-3': choice('Its recursive rule?', `a₁ = ${K.F - K.d}, aₙ = aₙ₋₁ − ${K.d}`,
    [[`a₁ = ${K.F}, aₙ = aₙ₋₁ − ${K.d}`, 'index-shift'], [`a₁ = ${K.F - K.d}, aₙ = aₙ₋₁ + ${K.d}`, 'diff-sign'], [`aₙ = ${K.F} − ${K.d}n`, 'recursive-vs-explicit']],
    { ideas: ['recursive-rule'], level: 'intermediate', hints: H('First term after lap 1.', `Step −${K.d}.`, 'Uses aₙ₋₁.'), solution: `Start at ${K.F - K.d}, the reading after lap 1; each lap takes ${K.d} away.` })
};

// ================================================================ Lesson 2: Hundreds of Charges
const C = M.C, c1 = k => r1(C(k));
const L2 = {
  'ge-ratio': num(R, { ideas: ['common-ratio'], level: 'beginner', tolerance: 0.001, prompt: `The capacity log (fictional): ${list([1, 2, 3, 4].map(c1))} Wh at the start of blocks 1–4 (each block is 100 cycles). The common ratio?`,
    traps: [[c1(2) - c1(1), 'ratio-vs-diff', 'That’s the difference. A ratio divides.'], [r1(1 - R, 2), 'ratio-as-loss', `${r1(1 - R, 2)} is what it loses. r is what it keeps.`], [r1(c1(1) / c1(2), 2), 'ratio-inverted', 'Divide the later term by the earlier one.']],
    hints: H('Divide, don’t subtract.', `${N(c1(2))} ÷ ${N(c1(1))}.`, `Check ${N(c1(3))} ÷ ${N(c1(2))}.`), solution: `r = ${R}: it keeps ${pct(R)}% each block.` }),
  'ge-next': num(c1(5), { ideas: ['common-ratio'], level: 'beginner', tolerance: 0.1, unit: 'Wh', prompt: 'Capacity at the start of block 5, to the nearest 0.1 Wh?',
    traps: [[c1(6), 'index-shift', 'That’s two blocks on.'], [r1(c1(4) + (c1(1) - c1(2)), 1), 'diff-sign', 'Capacity goes down.']],
    hints: H('Multiply by r.', `${N(r1(C(4), 3))} × ${R} (use the unrounded value).`, 'Round at the end.'), solution: `${N(r1(C(4), 3))} × ${R} = ${N(r1(C(5), 3))} ≈ ${N(c1(5))} Wh.` }),
  'ge-rule': expr(`${F0}(${R})^(k - 1)`, 'k', { ideas: ['geometric-rule'], level: 'intermediate', label: 'Cₖ =', prompt: 'Write Cₖ, the capacity at the start of block k.',
    traps: [[`${F0}(${R})^k`, 'index-shift', `C₁ should be ${F0}: that needs k − 1.`], [`${F0}(${r1(1 - R, 2)})^(k - 1)`, 'ratio-as-loss'], [`${F0} - ${LIN_LOSS}(k - 1)`, 'linear-for-geometric', 'That’s the same Wh each block. This one keeps the same percentage.'],
      [`${F0}(${R})(k - 1)`, 'power-as-product', `${R} is multiplied k − 1 times: a power.`]],
    hints: H('Cₖ = C₁rᵏ⁻¹.', `C₁ = ${F0}, r = ${R}.`, 'The exponent is k − 1.'), solution: `Cₖ = ${F0}(${R})ᵏ⁻¹.` }),
  'ge-1000': num(c1(11), { ideas: ['geometric-rule'], level: 'intermediate', tolerance: 0.1, unit: 'Wh', prompt: 'Capacity after 1,000 cycles (the start of block 11), to the nearest 0.1 Wh?',
    traps: [[lin(F0, LIN_LOSS, 11), 'linear-for-geometric'], [c1(10), 'index-shift', `After 10 blocks is the start of block 11: ${R}¹⁰.`]], hints: H('1,000 cycles = 10 blocks done.', 'k = 11.', `${F0}(${R})¹⁰.`), solution: `${F0} × ${R}¹⁰ ≈ ${N(c1(11))} Wh.` }),
  'ge-percent': num(r1(100 * C(11) / F0), { ideas: ['geometric-rule'], level: 'intermediate', tolerance: 0.1, unit: '%', prompt: `That’s what percent of the original ${F0} Wh (to 0.1%)? Compare it with Bosch’s published figure.`,
    traps: [[80, 'real-vs-model', '80% is Bosch’s figure; the model gives its own number.'], [r1(100 * R), 'ratio-as-percent', `${pct(R)}% is kept per block, not after ten.`]],
    hints: H(`${N(c1(11))} ÷ ${F0}.`, '× 100.', `Or ${R}¹⁰ × 100.`), solution: `${N(r1(100 * C(11) / F0))}%, near Bosch’s “80% after 1,000 cycles”, which is why r = ${R} was chosen for the model.` }),
  'ge-recursive': choice('Which recursive rule fits the log?', `C₁ = ${F0}, Cₖ = ${R} · Cₖ₋₁`,
    [[`C₁ = ${F0}, Cₖ = Cₖ₋₁ − ${R}`, 'ratio-vs-diff'], [`C₁ = ${F0}, Cₖ = Cₖ₋₁ − ${LIN_LOSS}`, 'linear-for-geometric'], [`C₁ = ${F0}, Cₖ = ${r1(1 - R, 2)} · Cₖ₋₁`, 'ratio-as-loss']],
    { ideas: ['recursive-geometric'], level: 'intermediate', hints: H('First term, then a step.', 'The step multiplies.', 'By what’s kept.'), solution: `Start at ${F0}; each block keeps ${pct(R)}% of the last capacity.` }),
  'ge-recursive-write': fields([{ id: 'first', label: 'C₁ (first term)', unit: 'Wh', answer: GUIDE.F, traps: [[GUIDE.F * 0.97, 'index-shift']] }, { id: 'mult', label: 'Multiplier', answer: 0.97, tolerance: 0.001, traps: [[0.03, 'ratio-as-loss']] }],
    { ideas: ['recursive-geometric'], level: 'intermediate', prompt: `The guide’s ${GUIDE.F} Wh battery (fictional) keeps 97% per block. C₁ = ?, Cₖ = ? · Cₖ₋₁`, hints: H('C₁ is the new capacity.', 'Keeps 97%.', 'As a decimal.'), solution: `C₁ = ${GUIDE.F}, Cₖ = 0.97 · Cₖ₋₁.` }),
  'ge-eol': num(M.eolGeo, { ideas: ['geometric-rule'], level: 'advanced', unit: 'blocks', prompt: `The fleet retires a battery when its capacity at the start of a block is 80% (${N(0.8 * F0)} Wh) or less. How many blocks does the ${F0} Wh battery run?`,
    traps: [[M.eolLin, 'linear-for-geometric', 'That’s the linear model. The geometric one fades more slowly.'], [M.eolGeo + 1, 'eol-count', `Block ${M.eolGeo + 1} starts at ${N(c1(M.eolGeo + 1))} Wh: it doesn’t run.`]],
    hints: H(`Find the first Cₖ at or below ${N(0.8 * F0)}.`, `C₁₂ = ${F0}(${R})¹¹ ≈ ${N(c1(12))}.`, `C₁₃ ≈ ${N(c1(13))}.`), solution: `It runs blocks 1–${M.eolGeo} (${N(100 * M.eolGeo)} cycles) and is retired before block ${M.eolGeo + 1}.` }),
  'ag-linear': typeChoice(`A battery (fictional) logs ${list([1, 2, 3, 4].map(k => lin(F0, LIN_LOSS, k)))}.`, 'arithmetic', { rightText: `Arithmetic (d = −${LIN_LOSS})`, ideas: ['arith-or-geom'], level: 'beginner',
    hints: H('Differences?', `All −${LIN_LOSS}.`, 'Same difference.'), solution: 'Arithmetic.' }),
  'ag-geom': typeChoice(`Another logs ${list([1, 2, 3, 4].map(c1))}.`, 'geometric', { rightText: `Geometric (r = ${R})`, ideas: ['arith-or-geom'], level: 'beginner',
    hints: H(`Differences: ${[1, 2, 3].map(k => N(r1(c1(k + 1) - c1(k), 1))).join(', ')}.`, 'Ratios?', `All ${R}.`), solution: 'Geometric.' }),
  'ag-neither': typeChoice('A third, from another supplier (fictional): 750, 740, 725, 700.', 'neither', { ideas: ['arith-or-geom'], level: 'intermediate',
    hints: H('Differences: −10, −15, −25.', `Ratios: ${[[740, 750], [725, 740], [700, 725]].map(([b, c]) => N(r1(b / c, 3))).join(', ')}.`, 'Neither is constant.'), solution: 'Neither arithmetic nor geometric.' }),
  'ag-compare': num(r1(C(11) - lin(F0, LIN_LOSS, 11)), { ideas: ['arith-or-geom'], level: 'intermediate', tolerance: 0.1, unit: 'Wh', prompt: `At the start of block 11, how much more capacity does the geometric model show than the linear one (${F0} − ${LIN_LOSS}(k − 1)), to 0.1 Wh?`,
    traps: [[r1(C(12) - lin(F0, LIN_LOSS, 12)), 'index-shift', 'That compares block 12.']], hints: H(`Linear C₁₁ = ${lin(F0, LIN_LOSS, 11)}.`, `Geometric C₁₁ ≈ ${N(c1(11))}.`, 'Subtract.'), solution: `${N(c1(11))} − ${lin(F0, LIN_LOSS, 11)} = ${N(r1(C(11) - lin(F0, LIN_LOSS, 11)))} Wh.` }),
  'ag-slows': choice('Which model loses less in each later block?', `The geometric model: it loses ${pct(r1(1 - R, 2))}% of a smaller capacity each block`, [['The linear model', 'arith-geom-swap'], ['They lose the same every block', 'same-loss']],
    { ideas: ['arith-or-geom'], level: 'intermediate', hints: H(`Geometric losses: ${[1, 2, 3].map(k => N(r1(C(k) - C(k + 1), 2))).join(', ')}…`, `Linear: ${LIN_LOSS} every time.`, '2% of less is less.'), solution: 'Geometric losses shrink as the capacity shrinks.' }),
  'ge-meaning': choice(`In Cₖ = ${F0}(${R})ᵏ⁻¹, what does ${R} mean?`, `Each block of 100 cycles, the battery keeps ${pct(R)}% of its capacity`,
    [[`It loses ${pct(R)}% each block`, 'ratio-as-loss'], [`It loses ${R} Wh each block`, 'ratio-vs-diff'], [`It has ${pct(R)}% left after its whole life`, 'ratio-as-total']],
    { ideas: ['common-ratio'], level: 'beginner', hints: H('What multiplies each block?', `${R} = ${pct(R)}%.`, 'Kept, not lost.'), solution: `${R} is the fraction kept every block of 100 cycles.` }),
  'kc-ge-1': num(R, { ideas: ['common-ratio'], level: 'beginner', tolerance: 0.001, prompt: `An 800 Wh battery (fictional) logs ${list([1, 2, 3].map(k => r1(cap(800, R, k), 2)))}. Common ratio?`,
    traps: [[r1(cap(800, R, 2) - 800, 2), 'ratio-vs-diff'], [r1(1 - R, 2), 'ratio-as-loss']], hints: H(`${N(cap(800, R, 2))} ÷ 800.`, `Check ${N(r1(cap(800, R, 3), 2))} ÷ ${N(cap(800, R, 2))}.`, 'Same.'), solution: `r = ${R}.` }),
  'kc-ge-2': expr(`800(${R})^(k - 1)`, 'k', { ideas: ['geometric-rule'], level: 'intermediate', label: 'Cₖ =', prompt: 'Its rule Cₖ?',
    traps: [[`800(${R})^k`, 'index-shift'], [`800 - ${r1(800 * (1 - R), 2)}(k - 1)`, 'linear-for-geometric']], hints: H('C₁rᵏ⁻¹.', 'C₁ = 800.', `r = ${R}.`), solution: `Cₖ = 800(${R})ᵏ⁻¹.` }),
  'kc-ge-3': typeChoice('A log reads 600, 588, 576, 564: arithmetic, geometric or neither?', 'arithmetic', { rightText: 'Arithmetic (d = −12)', ideas: ['arith-or-geom'], level: 'beginner',
    hints: H('Differences.', 'All −12.', 'The same difference each time.'), solution: 'Arithmetic: it drops 12 every time.' })
};

// ================================================================ Lesson 3: Lifetime Energy
const LIFE_G = M.lifeGeoWh, LIFE_L = M.lifeLinWh, B = 100 * F0;
const S800 = n => lifeGeo(800, R, n);
const L3 = {
  'se-recharge': num(M.recharge, { ideas: ['arithmetic-series'], level: 'beginner', unit: 'Wh', prompt: `Eight guest bikes came back after 1, 2, …, 8 laps, at ${d0} Wh per lap. Energy to recharge them all (Wh)?`,
    traps: [[d0 * 8, 'last-term-only', 'That’s only the bike that did 8 laps.'], [d0 * 8 * 8, 'n-times-last', 'Not every bike did 8 laps.']],
    hints: H(`They need ${d0}, ${2 * d0}, …, ${8 * d0} Wh.`, 'n(a₁ + aₙ)/2.', `8(${d0} + ${8 * d0})/2.`), solution: `8 × ${d0 + 8 * d0} ÷ 2 = ${N(M.recharge)} Wh.` }),
  'se-lin-terms': num(M.eolLin, { ideas: ['arithmetic-series'], level: 'intermediate', prompt: `The linear model’s blocks before end of life start at ${F0}, ${lin(F0, LIN_LOSS, 2)}, …, ${lin(F0, LIN_LOSS, M.eolLin)} Wh. How many terms?`,
    traps: [[M.eolLin - 1, 'count-terms', `${M.eolLin - 1} steps join ${M.eolLin} terms.`], [M.eolLin + 1, 'eol-count', `Block ${M.eolLin + 1} starts at ${lin(F0, LIN_LOSS, M.eolLin + 1)}: it doesn’t run.`]],
    hints: H('(last − first) ÷ d.', `(${lin(F0, LIN_LOSS, M.eolLin)} − ${F0}) ÷ (−${LIN_LOSS}) = ${M.eolLin - 1}.`, 'Plus one.'), solution: `${M.eolLin - 1} steps, so ${M.eolLin} terms.` }),
  'se-lin-life': num(kWh(LIFE_L), { ideas: ['arithmetic-series'], level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: `Each block delivers 100 × its capacity. Total energy over the linear model’s ${M.eolLin} blocks, in kWh?`,
    traps: [[B * M.eolLin / 1000, 'n-times-first', 'That ignores the fade.'], [LIFE_L / 2000, 'half-sum', 'n(a₁ + aₙ)/2 already halves once.']],
    hints: H(`Terms ${N(B)} … ${N(100 * lin(F0, LIN_LOSS, M.eolLin))} Wh.`, 'n(a₁ + aₙ)/2.', '÷ 1,000 for kWh.'), solution: `${M.eolLin}(${N(B)} + ${N(100 * lin(F0, LIN_LOSS, M.eolLin))})/2 = ${N(LIFE_L)} Wh = ${N(kWh(LIFE_L))} kWh.` }),
  'se-geo-parts': fields([{ id: 'a1', label: 'a₁ (first term)', unit: 'Wh', answer: B, traps: [[F0, 'block-not-cycles', 'A block is 100 charges.']] }, { id: 'r', label: 'r', answer: R, tolerance: 0.001, traps: [[r1(1 - R, 2), 'ratio-as-loss']] },
    { id: 'n', label: 'n (terms)', answer: M.eolGeo, traps: [[M.eolGeo - 1, 'eol-count'], [100 * M.eolGeo, 'cycles-as-blocks', 'n counts blocks of 100 cycles.']] }],
    { ideas: ['geometric-series'], level: 'beginner', prompt: 'The geometric model’s working life as a series: first term (Wh), ratio and number of terms?', hints: H(`Block 1 is 100 charges of ${F0} Wh.`, `Each block keeps ${pct(R)}%.`, `${M.eolGeo} blocks (from Lesson 2).`), solution: `a₁ = ${N(B)}, r = ${R}, n = ${M.eolGeo}.` }),
  'se-geo-10': num(kWh(lifeGeo(F0, R, 10)), { ideas: ['geometric-series'], level: 'beginner', tolerance: 0.1, unit: 'kWh', prompt: 'Energy delivered in the first 10 blocks (1,000 cycles), in kWh to 0.1?',
    traps: [[B * 10 / 1000, 'n-times-first'], [kWh(lifeGeo(F0, R, 9)), 'count-terms', 'That’s 9 blocks.']], hints: H('Sₙ = a₁(1 − rⁿ)/(1 − r).', `${N(B)}(1 − ${R}¹⁰)/${r1(1 - R, 2)}.`, '÷ 1,000.'), solution: `≈ ${N(Math.round(lifeGeo(F0, R, 10)))} Wh ≈ ${N(kWh(lifeGeo(F0, R, 10)), 1)} kWh.` }),
  'se-geo-life': num(kWh(LIFE_G), { ideas: ['geometric-series'], level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: `Over its whole working life (${M.eolGeo} blocks), in kWh to 0.1?`,
    traps: [[900, 'n-times-first'], [kWh(lifeGeo(F0, R, M.eolGeo - 1)), 'count-terms', `That’s ${M.eolGeo - 1} blocks.`], [r1(B * (1 - R ** M.eolGeo) / R / 1000), 'series-denominator', `Divide by 1 − r = ${r1(1 - R, 2)}, not by r.`]],
    hints: H(`Same formula, n = ${M.eolGeo}.`, `1 − ${R}¹² ≈ ${N(r1(1 - R ** 12, 4))}.`, `× ${N(B)} ÷ ${r1(1 - R, 2)}.`), solution: `≈ ${N(Math.round(LIFE_G))} Wh ≈ ${N(kWh(LIFE_G))} kWh.` }),
  'se-converge': choice(`If the battery faded at ${pct(R)}% forever and was never retired, would Σ ${N(B)}(${R})ᵏ⁻¹, without end, have a sum?`, `Yes: |r| = ${R} < 1, so the terms shrink toward 0 fast enough`,
    [['No: it has infinitely many terms', 'infinite-means-infinite', 'Infinitely many terms can still have a finite total if they shrink by a ratio.'], [`No: ${R} is too close to 1`, 'close-to-one'], ['Only if the first term is small', 'first-term-matters']],
    { ideas: ['infinite-geometric'], level: 'intermediate', hints: H('What’s r?', 'Is |r| < 1?', 'Then Sₙ approaches a₁/(1 − r).'), solution: 'It converges because |r| < 1.' }),
  'se-infinite': num(M.ceilingWh / 1000, { ideas: ['infinite-geometric'], level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: 'Its sum, in kWh?',
    traps: [[r1(B / R / 1000), 'inf-formula-r', 'Divide by 1 − r.'], [B / 1000, 'first-term-only']], hints: H('S∞ = a₁/(1 − r).', `${N(B)} ÷ ${r1(1 - R, 2)} Wh.`, '÷ 1,000.'),
    solution: `${N(M.ceilingWh)} Wh = ${N(M.ceilingWh / 1000)} kWh: a ceiling, never reached. ${CEILING_NOTE}` }),
  'se-ceiling': choice(`Why will no real battery deliver ${N(M.ceilingWh / 1000)} kWh?`, 'Real batteries are retired at about 80% and also age with time',
    [[`The formula is only an estimate of ${N(M.ceilingWh / 1000)}`, 'ceiling-as-estimate'], [`Because ${R} rounds the numbers`, 'rounding-blame']],
    { ideas: ['infinite-geometric'], level: 'intermediate', hints: H('When does the fleet retire it?', 'What else ages a battery?', 'Batteries age even when not used.'), solution: 'They’re retired at about 80% (an end-of-life convention), and calendar ageing happens too.' }),
  'se-which-sum': choice('Which infinite series has a sum?', '1,000 + 500 + 250 + … (r = 0.5)',
    [['1,000 + 1,020 + 1,040.4 + … (r = 1.02)', 'diverge-growth'], ['1,000 + 1,000 + 1,000 + … (r = 1)', 'diverge-one'], ['1,000 − 1,500 + 2,250 − … (r = −1.5)', 'diverge-negative', '|−1.5| > 1: the terms grow.']],
    { ideas: ['infinite-geometric'], level: 'advanced', hints: H('Find each r.', 'Need |r| < 1.', 'Only one.'), solution: `r = 0.5; the sum is ${N(1000 / (1 - 0.5))}.` }),
  'se-share': num(r1(M.share), { ideas: ['infinite-geometric'], level: 'advanced', tolerance: 0.1, unit: '%', prompt: `What percent of the ${N(M.ceilingWh / 1000)} kWh ceiling does the ${M.eolGeo}-block life deliver (to 0.1%)?`,
    traps: [[r1(100 * R ** M.eolGeo), 'share-complement', 'That’s the part never delivered.']], hints: H('S₁₂ ÷ S∞.', 'The a₁ and 1 − r cancel.', `1 − ${R}¹².`), solution: `1 − ${R}¹² ≈ ${N(r1(M.share))}%.` }),
  'se-compare': num(r1(kWh(LIFE_G) - kWh(LIFE_L)), { ideas: ['geometric-series'], level: 'advanced', tolerance: 0.1, unit: 'kWh', prompt: 'How much more energy (kWh, to 0.1) does the geometric life deliver than the linear one?',
    traps: [[r1(kWh(lifeGeo(F0, R, M.eolGeo - 1)) - kWh(LIFE_L)), 'count-terms', `Use ${M.eolGeo} geometric blocks.`]], hints: H(`${N(kWh(LIFE_G))} and ${N(kWh(LIFE_L))}.`, 'Subtract.', 'The geometric battery runs two more blocks.'), solution: `${N(r1(kWh(LIFE_G) - kWh(LIFE_L)))} kWh: two more blocks of use.` }),
  'kc-se-1': num(40 * sumK(6), { ideas: ['arithmetic-series'], level: 'beginner', unit: 'Wh', prompt: 'Six bikes did 1 to 6 laps at 40 Wh per lap. Recharge total (Wh)?',
    traps: [[240, 'last-term-only'], [240 * 6, 'n-times-last']], hints: H('40, 80, …, 240.', 'n(a₁ + aₙ)/2.', '6 × 280 ÷ 2.'), solution: `${N(40 * sumK(6))} Wh.` }),
  'kc-se-2': num(kWh(S800(5)), { ideas: ['geometric-series'], level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: `An 800 Wh battery (fictional), r = ${R}: energy in its first 5 blocks, in kWh to 0.1?`,
    traps: [[400, 'n-times-first'], [kWh(S800(4)), 'count-terms']], hints: H('a₁ = 80,000 Wh.', `80,000(1 − ${R}⁵)/${r1(1 - R, 2)}.`, '÷ 1,000.'), solution: `≈ ${N(kWh(S800(5)))} kWh.` }),
  'kc-se-3': num(r1(ceiling(800, R) / 1000), { ideas: ['infinite-geometric'], level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: 'Its ceiling, in kWh?',
    traps: [[r1(80000 / R / 1000), 'inf-formula-r']], hints: H('a₁/(1 − r).', `80,000 ÷ ${r1(1 - R, 2)}.`, '÷ 1,000.'), solution: `${N(r1(ceiling(800, R) / 1000))} kWh, never reached.` })
};

// ================================================================ Lesson 4: The Fleet Log
const S = (lo, hi, term) => ({ lo, hi, term });
const L4 = {
  'sg-expand': choice(`Expand ${sigmaText(1, 4, '45k')}.`, [1, 2, 3, 4].map(k => 45 * k).join(' + '),
    [['45 + 45 + 45 + 45', 'sigma-index-ignored', 'k changes each term.'], ['45 · 4', 'sigma-index-ignored', 'k changes each term.'], ['45 + 46 + 47 + 48', 'sigma-add-index', '45k is 45 times k.']],
    { ideas: ['read-sigma'], level: 'beginner', sigma: S(1, 4, '45k'), hints: H('Put in k = 1, 2, 3, 4.', '45(1), 45(2)…', 'Add signs between.'), solution: '45 + 90 + 135 + 180.' }),
  'sg-value': num(sigma(1, 4, k => 45 * k), { ideas: ['read-sigma'], level: 'beginner', prompt: 'Its value?', traps: [[180, 'sigma-index-ignored', 'That’s 45 × 4 (or just the last term).'], [sigma(1, 3, k => 45 * k), 'count-terms', 'Four terms: include k = 4.']],
    hints: H('Add the four terms.', 'Or 45 × (1 + 2 + 3 + 4).', '45 × 10.'), solution: `${sigma(1, 4, k => 45 * k)} (Wh, for bikes that did 1–4 laps).` }),
  'sg-count': num(termCount(3, 10), { ideas: ['read-sigma'], level: 'beginner', unit: 'terms', prompt: `How many terms in ${sigmaText(3, 10, '').trim()}?`, sigma: S(3, 10, '…'),
    traps: [[10 - 3, 'count-terms', 'Include both ends.'], [10, 'sigma-upper-as-count', 'It starts at 3, not 1.']], hints: H('k = 3, 4, …, 10.', 'Upper − lower + 1.', '10 − 3 + 1.'), solution: `${termCount(3, 10)} terms.` }),
  'sg-constant': num(sigma(1, M.eolGeo, () => 100), { ideas: ['sigma-properties'], level: 'beginner', unit: 'cycles', prompt: `${sigmaText(1, M.eolGeo, '100')}: the charging cycles over the battery’s ${M.eolGeo} working blocks. Value?`, sigma: S(1, M.eolGeo, '100'),
    traps: [[100, 'const-sum', `Add 100 once for each of the ${M.eolGeo} terms.`]], hints: H('The term doesn’t change.', `${M.eolGeo} terms of 100.`, 'nc.'), solution: `${M.eolGeo} × 100 = ${N(100 * M.eolGeo)} cycles.` }),
  'sg-write-term': expr('45k', 'k', { ideas: ['write-sigma'], level: 'intermediate', label: 'The term', prompt: `Tonight’s recharge, ${N(M.recharge)} Wh, as ${sigmaText(1, 8, '___')}. Type the term.`, sigma: S(1, 8, '?'),
    traps: [['45', 'sigma-index-ignored'], ['k + 45', 'sigma-add-index'], ['45(k - 1)', 'index-shift', 'With k from 1, the first bike did 1 lap: 45(1).']], hints: H('The bike that did k laps.', '45 Wh per lap.', '45 × k.'), solution: `${sigmaText(1, 8, '45k')}.` }),
  'sg-write-limits': fields([{ id: 'lo', label: 'Lower limit', answer: 1, traps: [[0, 'index-shift']] }, { id: 'hi', label: 'Upper limit', answer: 8, traps: [[45, 'sigma-upper-as-count', 'The limits are values of k, not Wh.'], [360, 'sigma-upper-as-count', 'The limits are values of k, not Wh.']] }],
    { ideas: ['write-sigma'], level: 'beginner', prompt: 'Its limits, for bikes that did 1 to 8 laps?', hints: H('The first k.', 'The last k.', 'k counts the laps a bike did.'), solution: 'k = 1 to 8.' }),
  'sg-write-geo': expr(`${B}(${R})^(k - 1)`, 'k', { ideas: ['write-sigma'], level: 'advanced', label: 'The term', prompt: `The working-life energy as ${sigmaText(1, M.eolGeo, '___')} Wh. Type the term.`, sigma: S(1, M.eolGeo, '?'),
    traps: [[`${B}(${R})^k`, 'index-shift'], [`${F0}(${R})^(k - 1)`, 'block-not-cycles'], [`${B} - ${100 * LIN_LOSS}(k - 1)`, 'linear-for-geometric']], hints: H('Block k delivers 100 × Cₖ.', `Cₖ = ${F0}(${R})ᵏ⁻¹.`, `100 × ${F0} = ${N(B)}.`), solution: `${sigmaText(1, M.eolGeo, `${N(B)}(${R})ᵏ⁻¹`)}.` }),
  'sg-read-life': num(sigma(1, 10, k => 100 * lin(F0, LIN_LOSS, k)), { ideas: ['read-sigma'], level: 'intermediate', unit: 'Wh', prompt: `Evaluate ${sigmaText(1, 10, `100(${F0} − ${LIN_LOSS}(k − 1))`)} (Wh).`, sigma: S(1, 10, `100(${F0} − ${LIN_LOSS}(k − 1))`),
    traps: [[B * 10, 'n-times-first']], hints: H('It’s arithmetic.', `First ${N(B)}, last ${N(100 * lin(F0, LIN_LOSS, 10))}.`, `10(${N(B)} + ${N(100 * lin(F0, LIN_LOSS, 10))})/2.`), solution: `${N(sigma(1, 10, k => 100 * lin(F0, LIN_LOSS, k)))} Wh: Lesson 3’s linear lifetime.` }),
  'sg-prop-const': choice('Which is true?', 'Σ 45k = 45 Σ k', [['Σ 45k = 45 + Σ k', 'const-add'], ['Σ 45k = Σ 45 · Σ k', 'sigma-product', 'A sum of products isn’t the product of sums.']],
    { ideas: ['sigma-properties'], level: 'beginner', hints: H('Each term has a factor 45.', 'Factor it out.', '45(1) + 45(2) + … = 45(1 + 2 + …).'), solution: 'A constant factor comes outside the sum.' }),
  'sg-sumk': num(sumK(20), { ideas: ['sigma-properties'], level: 'intermediate', prompt: `${sigmaText(1, 20, 'k')}?`, sigma: S(1, 20, 'k'), traps: [[400, 'sigma-square', 'n(n + 1)/2, not n².'], [20, 'sigma-upper-as-count']],
    hints: H('n(n + 1)/2.', 'n = 20.', '20 × 21 ÷ 2.'), solution: `${sumK(20)}.` }),
  'sg-split': num(sigma(1, 13, k => F0 - d0 * k), { ideas: ['sigma-properties'], level: 'advanced', prompt: `Use the properties: ${sigmaText(1, 13, `(${F0} − ${d0}k)`)}.`, sigma: S(1, 13, `(${F0} − ${d0}k)`),
    traps: [[F0 - d0 * sumK(13), 'const-once', `${F0} is added 13 times: ${F0} × 13.`], [F0 * 13 - d0 * 13, 'sigma-index-ignored', `Σ${d0}k is ${d0} × ${sumK(13)}, not ${d0} × 13.`]],
    hints: H(`Σ${F0} − ${d0}Σk.`, `${F0} × 13 = ${N(F0 * 13)}.`, `${d0} × ${sumK(13)} = ${N(d0 * sumK(13))}.`), solution: `${N(F0 * 13)} − ${N(d0 * sumK(13))} = ${N(sigma(1, 13, k => F0 - d0 * k))} (the sum of the 13 readings: property practice).` }),
  'sg-infinite': choice('Which statement is right?', `Σ (k = 1 to ∞) ${N(B)}(${R})ᵏ⁻¹ = ${N(M.ceilingWh)} Wh`,
    [[`Σ (k = 1 to ∞) ${N(B)}(${R})ᵏ⁻¹ has no sum`, 'infinite-means-infinite'], [`${sigmaText(1, M.eolGeo, `${N(B)}(${R})ᵏ⁻¹`)} = ${N(M.ceilingWh)} Wh`, 'finite-vs-infinite', `${M.eolGeo} terms give ${N(Math.round(LIFE_G))} Wh; ${N(M.ceilingWh)} is the infinite sum.`]],
    { ideas: ['read-sigma'], level: 'intermediate', hints: H('∞ as the upper limit.', '|r| < 1.', 'a₁/(1 − r).'), solution: 'The infinite sum is the ceiling, never reached.' }),
  'kc-sg-1': num(sigma(1, 5, k => 40 * k), { ideas: ['read-sigma'], level: 'beginner', prompt: `${sigmaText(1, 5, '40k')}?`, sigma: S(1, 5, '40k'), traps: [[200, 'sigma-index-ignored']],
    hints: H('40 + 80 + …', 'Or 40 × 15.', 'Five terms.'), solution: `${sigma(1, 5, k => 40 * k)}.` }),
  'kc-sg-2': expr('40k', 'k', { ideas: ['write-sigma'], level: 'intermediate', label: 'The term', prompt: `Six bikes did 1–6 laps at 40 Wh per lap: ${sigmaText(1, 6, '___')}?`, sigma: S(1, 6, '?'),
    traps: [['40', 'sigma-index-ignored'], ['k + 40', 'sigma-add-index']], hints: H('Bike k did k laps.', '40 per lap.', '40 × k.'), solution: `${sigmaText(1, 6, '40k')} = ${N(40 * sumK(6))}.` }),
  'kc-sg-3': num(sigma(1, 10, k => 2 * k + 3), { ideas: ['sigma-properties'], level: 'intermediate', prompt: `${sigmaText(1, 10, '(2k + 3)')}?`, sigma: S(1, 10, '(2k + 3)'), traps: [[2 * sumK(10) + 3, 'const-once']],
    hints: H('2Σk + Σ3.', `2 × ${sumK(10)} + 30.`, 'Add them.'), solution: `${sigma(1, 10, k => 2 * k + 3)}.` })
};

// ================================================================ practice (spec A6: two generated kinds per lesson)
// Each builder takes one combination from logic/model.js SPACE; the tests run every combination.
export function lapQuestions({ F, d, n }, salt = '') {
  const res = reserveOf(F), laps = lapsToReserve(F, d), up = Math.ceil(4 * F / (5 * d)), flat = Math.floor(F / d);
  const lapTraps = [up !== laps ? [up, 'round-up-laps'] : null, flat !== laps && flat !== up ? [flat, 'ignore-reserve'] : null].filter(Boolean);
  return arrange({
    brief: `New lap sheet: a ${F} Wh battery (fictional) that uses ${d} Wh per lap. The guides keep a 20% reserve.`,
    sheet: { F, d, n },
    'p-ar-term': num(left(F, d, n), { ideas: ['explicit-rule'], level: 'intermediate', unit: 'Wh', prompt: `A ${F} Wh battery (fictional) uses ${d} Wh per lap. Energy left after lap ${n}?`,
      traps: [[left(F, d, n - 1), 'index-shift', `That’s after lap ${n - 1}: the rule is ${F - d} − ${d}(n − 1).`], [F + d * n, 'diff-sign']],
      hints: H(`aₙ = ${F - d} − ${d}(n − 1), or ${F} − ${d}n.`, `n = ${n}.`, `${F} − ${d} × ${n}.`), solution: `a${sub_(n)} = ${F} − ${d * n} = ${left(F, d, n)} Wh.` }),
    'p-ar-laps': num(laps, { ideas: ['explicit-rule'], level: 'intermediate', unit: 'laps', prompt: `The guides turn back at 20% (${N(res)} Wh). How many full laps before the reading would drop below it?`,
      traps: lapTraps, hints: H(`${F} − ${d}n ≥ ${N(res)}.`, `${d}n ≤ ${N(F - res)}.`, `n ≤ ${N((F - res) / d, 2)}: whole laps only.`),
      solution: `n ≤ ${N((F - res) / d, 2)}, so ${laps} laps (${left(F, d, laps)} Wh left; lap ${laps + 1} would leave ${left(F, d, laps + 1)}).` })
  }, salt);
}
const SUBN = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const sub_ = n => [...String(n)].map(c => SUBN[c]).join('');
export function fadeQuestions({ term, type }, salt = '') {
  const { F, r, k } = term, ans = r1(cap(F, r, k)), shift = r1(cap(F, r, k + 1)), linT = r1(F - F * (1 - r) * (k - 1));
  const list4 = typeList(type.type, type.F, type.d, type.r);
  return arrange({
    brief: `New fade sheet: a ${F} Wh battery (fictional) that keeps ${pct(r)}% per block, and a new log to classify.`,
    sheet: { term, type },
    'p-ge-term': num(ans, { ideas: ['geometric-rule'], level: 'intermediate', tolerance: 0.1, unit: 'Wh', prompt: `A ${F} Wh battery (fictional) keeps ${pct(r)}% of its capacity every block of 100 cycles. Capacity at the start of block ${k}, to the nearest 0.1 Wh?`,
      traps: [[shift, 'index-shift', `That’s the start of block ${k + 1}: the exponent is k − 1 = ${k - 1}.`], ...(Math.abs(linT - ans) > TT(linT) && Math.abs(linT - shift) > Math.max(TT(linT), TT(shift)) ? [[linT, 'linear-for-geometric']] : [])],
      hints: H(`Cₖ = ${F}(${r})ᵏ⁻¹.`, `k − 1 = ${k - 1}.`, `${F} × ${r}${supN(k - 1)}.`), solution: `C${sub_(k)} = ${F} × ${r}${supN(k - 1)} ≈ ${N(ans)} Wh.` }),
    'p-ge-type': typeChoice(`A log (fictional) reads ${list(list4)}. Arithmetic, geometric or neither?`, type.type, { ideas: ['arith-or-geom'], level: 'intermediate',
      hints: H('Check the differences first.', 'Then the ratios (later ÷ earlier).', 'Only a constant one counts.'),
      solution: type.type === 'arithmetic' ? `Arithmetic: it drops ${type.d} every time.` : type.type === 'geometric' ? `Geometric: each reading is about ${type.r} × the last (shown to 2 decimal places).` : `Neither: the drops are ${type.d}, ${2 * type.d} and ${3 * type.d}, and the ratios change too.` })
  }, salt);
}
const SUPN = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const supN = n => [...String(n)].map(c => SUPN[c]).join('');
export function totalsQuestions({ arith, geo }, salt = '') {
  const { d, m } = arith, { F, r, N: n } = geo, life = kWh(lifeGeo(F, r, n));
  return arrange({
    brief: `New totals sheet: ${m} bikes to recharge, and a ${F} Wh battery (fictional) that keeps ${pct(r)}% per block.`,
    sheet: { arith, geo },
    'p-se-arith': num(d * sumK(m), { ideas: ['arithmetic-series'], level: 'intermediate', unit: 'Wh', prompt: `${m} guest bikes came back after 1, 2, …, ${m} laps, at ${d} Wh per lap (fictional). Energy to recharge them all (Wh)?`,
      traps: [[d * m, 'last-term-only', `That’s only the bike that did ${m} laps.`], [d * m * m, 'n-times-last', `Not every bike did ${m} laps.`]],
      hints: H(`They need ${d}, ${2 * d}, …, ${d * m} Wh.`, 'n(a₁ + aₙ)/2.', `${m}(${d} + ${d * m})/2.`), solution: `${m} × ${d + d * m} ÷ 2 = ${N(d * sumK(m))} Wh.` }),
    'p-se-geo': num(life, { ideas: ['geometric-series'], level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: `A ${F} Wh battery (fictional) keeps ${pct(r)}% per block of 100 cycles, and each block delivers 100 × that block’s capacity. Energy delivered in its first ${n} blocks, in kWh to the nearest 0.1?`,
      traps: [[r1(100 * F * n / 1000), 'n-times-first'], [kWh(lifeGeo(F, r, n - 1)), 'count-terms', `That’s ${n - 1} blocks.`]],
      hints: H(`a₁ = 100 × ${F} = ${N(100 * F)} Wh, r = ${r}.`, `Sₙ = ${N(100 * F)}(1 − ${r}${supN(n)})/(1 − ${r}).`, '÷ 1,000 for kWh.'), solution: `≈ ${N(Math.round(lifeGeo(F, r, n)))} Wh ≈ ${N(life)} kWh.` })
  }, salt);
}
export function logQuestions({ eval: E, count: Cn }, salt = '') {
  const { a: aa, b, n } = E, val = sigma(1, n, k => aa + b * k), term = `(${aa} + ${b}k)`;
  return arrange({
    brief: 'New log sheet: a new sum to evaluate and a new sum to count.',
    sheet: { eval: E, count: Cn },
    'p-sg-eval': num(val, { ideas: ['read-sigma', 'sigma-properties'], level: 'intermediate', prompt: `Evaluate ${sigmaText(1, n, term)}.`, sigma: S(1, n, term),
      traps: [[aa + b * sumK(n), 'const-once', `${aa} is added ${n} times: ${aa} × ${n}.`]], hints: H(`Σ${aa} + ${b}Σk.`, `${aa} × ${n} = ${aa * n}.`, `${b} × ${sumK(n)} = ${b * sumK(n)}.`), solution: `${aa * n} + ${b * sumK(n)} = ${val}.` }),
    'p-sg-count': num(termCount(Cn.m, Cn.n), { ideas: ['read-sigma'], level: 'beginner', unit: 'terms', prompt: `How many terms in ${sigmaText(Cn.m, Cn.n, '40k')}?`, sigma: S(Cn.m, Cn.n, '40k'),
      traps: [[Cn.n - Cn.m, 'count-terms', 'Include both ends.'], [Cn.n, 'sigma-upper-as-count', `It starts at ${Cn.m}, not 1.`]],
      hints: H(`k = ${Cn.m}, ${Cn.m + 1}, …, ${Cn.n}.`, 'Upper − lower + 1.', `${Cn.n} − ${Cn.m} + 1.`), solution: `${termCount(Cn.m, Cn.n)} terms.` })
  }, salt);
}
export const LAP_IDS = ['p-ar-term', 'p-ar-laps'], FADE_IDS = ['p-ge-term', 'p-ge-type'], TOTAL_IDS = ['p-se-arith', 'p-se-geo'], LOG_IDS = ['p-sg-eval', 'p-sg-count'];
export const lapPractice = n => lapQuestions(lapSheet(n), 'v' + n);
export const fadePractice = n => fadeQuestions(fadeSheet(n), 'v' + n);
export const totalsPractice = n => totalsQuestions(totalsSheet(n), 'v' + n);
export const logPractice = n => logQuestions(logSheet(n), 'v' + n);

// ================================================================ missions, bank, kinds
export const MISSIONS = [
  { id: 'laps', n: 1, title: 'Arithmetic Sequences', short: 'Arithmetic Sequences', minutes: '35', focus: 'Arithmetic Sequences', badge: 'Arithmetic Sequences', blurb: 'Track a guest battery lap by lap: the common difference, the explicit and recursive rules, and how many laps fit before the guides’ reserve.', graded: Object.keys(L1) },
  { id: 'fade', n: 2, title: 'Geometric Sequences', short: 'Geometric Sequences', minutes: '35', focus: 'Geometric Sequences', badge: 'Geometric Sequences', blurb: 'Model capacity fade over hundreds of charges with a common ratio, compare it with a linear model, and find when the battery is retired.', graded: Object.keys(L2) },
  { id: 'lifetime', n: 3, title: 'Series', short: 'Series', minutes: '35', focus: 'Series', badge: 'Series', blurb: 'Add up tonight’s recharge, a battery’s whole working life and the infinite ceiling it never reaches.', graded: Object.keys(L3) },
  { id: 'sigma', n: 4, title: 'Summation Notation', short: 'Summation Notation', minutes: '35', focus: 'Summation Notation', badge: 'Summation Notation', blurb: 'Write every total on one line in Σ notation, and use the properties of sums to check them quickly.', graded: Object.keys(L4) }
];
export const QUESTIONS = { ...arrange(L1), ...arrange(L2), ...arrange(L3), ...arrange(L4) };
export const PRACTICE = {
  laps: { ids: LAP_IDS, questions: lapPractice, button: 'New lap sheet', note: 'A new battery, a new lap and a new reserve.' },
  fade: { ids: FADE_IDS, questions: fadePractice, button: 'New fade sheet', note: 'A new battery to fade and a new log to classify.' },
  lifetime: { ids: TOTAL_IDS, questions: totalsPractice, button: 'New totals sheet', note: 'A new recharge and a new working life.' },
  sigma: { ids: LOG_IDS, questions: logPractice, button: 'New log sheet', note: 'A new sum to evaluate and a new one to count.' }
};
for (const p of Object.values(PRACTICE)) { p.count = PRACTICE_COUNT; p.kicker = 'Independent practice'; }

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_SETS = ROUNDS;
export const FINAL_IDS = ['f-ar-rule', 'f-ar-term', 'f-ar-recursive', 'f-ge-ratio', 'f-ge-term', 'f-ag-type', 'f-se-arith', 'f-se-geo', 'f-se-inf', 'f-sg-read', 'f-sg-write', 'f-sg-prop'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = {
  'f-ar-rule': ['common-difference', 'explicit-rule'], 'f-ar-term': ['explicit-rule'], 'f-ar-recursive': ['recursive-rule'],
  'f-ge-ratio': ['common-ratio'], 'f-ge-term': ['geometric-rule', 'recursive-geometric'], 'f-ag-type': ['arith-or-geom'],
  'f-se-arith': ['arithmetic-series'], 'f-se-geo': ['geometric-series'], 'f-se-inf': ['infinite-geometric'],
  'f-sg-read': ['read-sigma'], 'f-sg-write': ['write-sigma'], 'f-sg-prop': ['sigma-properties']
};
export function finalQuestions(roundNo) {
  const X = ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length], ideas = id => FINAL_SKILLS[id];
  const { F, d, n, r, k, m, N: nb, prop } = X, [p, c, qn] = X.read, Fa = F - d, a1 = 100 * F, loss = r1(1 - r, 2);
  const term = `(${p}k ${c < 0 ? '−' : '+'} ${Math.abs(c)})`, readVal = p * sumK(qn) + c * qn, propVal = F * prop - d * sumK(prop);
  const geoAns = kWh(lifeGeo(F, r, nb)), infAns = r1(ceiling(F, r) / 1000), termAns = r1(cap(F, r, k));
  return arrange({
    brief: `Round ${X.id}: Jo’s new battery for the certification is a ${F} Wh battery (fictional) that uses ${d} Wh per lap and keeps the same fraction of its capacity every block of 100 cycles.`,
    round: X,
    'f-ar-rule': expr(`${Fa} - ${d}(n - 1)`, 'n', { ideas: ideas('f-ar-rule'), level: 'beginner', label: 'aₙ =', prompt: `A ${F} Wh battery (fictional) uses ${d} Wh per lap. Write aₙ, the energy left after lap n.`,
      traps: [[`${Fa} - ${d}n`, 'index-shift'], [`${F} + ${d}n`, 'diff-sign']], hints: H('aₙ = a₁ + (n − 1)d.', `a₁ = ${F} − ${d} = ${Fa}; d = −${d}.`, `${Fa} + (n − 1)(−${d}).`), solution: `aₙ = ${Fa} − ${d}(n − 1) = ${F} − ${d}n.` }),
    'f-ar-term': num(F - d * n, { ideas: ideas('f-ar-term'), level: 'beginner', unit: 'Wh', prompt: `The same battery after lap ${n}?`, traps: [[F - d * (n - 1), 'index-shift', `That’s after lap ${n - 1}.`]],
      hints: H(`Use your rule with n = ${n}.`, `${F} − ${d}(${n}).`, `${F} − ${d * n}.`), solution: `a${sub_(n)} = ${F} − ${d * n} = ${F - d * n} Wh.` }),
    'f-ar-recursive': choice('Its recursive rule?', `a₁ = ${Fa}, aₙ = aₙ₋₁ − ${d}`, [[`a₁ = ${F}, aₙ = aₙ₋₁ − ${d}`, 'index-shift', 'a₁ is the reading after lap 1.'], [`a₁ = ${Fa}, aₙ = aₙ₋₁ + ${d}`, 'diff-sign'], [`aₙ = ${F} − ${d}n`, 'recursive-vs-explicit']],
      { ideas: ideas('f-ar-recursive'), level: 'intermediate', hints: H('A first term, then a step.', 'The first term is the reading after lap 1.', `Each lap takes ${d} away.`), solution: `Start at ${Fa}; each reading is the last minus ${d}.` }),
    'f-ge-ratio': num(r, { ideas: ideas('f-ge-ratio'), level: 'beginner', tolerance: 0.001, prompt: `The ${F} Wh battery’s capacity log: ${N(F)}, ${N(r1(F * r, 2))} Wh. The ratio per block?`,
      traps: [[loss, 'ratio-as-loss'], [r1(F * r - F, 2), 'ratio-vs-diff']], hints: H('Divide, don’t subtract.', `${N(r1(F * r, 2))} ÷ ${F}.`, 'It’s below 1: the battery keeps most of it.'), solution: `r = ${N(r1(F * r, 2))} ÷ ${F} = ${r}.` }),
    'f-ge-term': num(termAns, { ideas: ideas('f-ge-term'), level: 'intermediate', tolerance: 0.1, unit: 'Wh', prompt: `It keeps the same fraction each block. Capacity at the start of block ${k}, to 0.1 Wh?`,
      traps: [[r1(cap(F, r, k + 1)), 'index-shift', `The exponent is k − 1 = ${k - 1}.`]], hints: H('Cₖ = C₁rᵏ⁻¹.', `C₁ = ${F}, r = ${r}.`, `${F} × ${r}${supN(k - 1)}.`), solution: `C${sub_(k)} = ${F} × ${r}${supN(k - 1)} ≈ ${N(termAns)} Wh.` }),
    'f-ag-type': typeChoice(`A log reads ${list(X.list)}. Arithmetic, geometric or neither?`, X.type, { ideas: ideas('f-ag-type'), level: 'intermediate',
      hints: H('Check the differences first.', 'Then the ratios (later ÷ earlier).', 'Only a constant one counts.'), solution: { arithmetic: 'Arithmetic: it drops 24 every time.', geometric: 'Geometric: each reading is the same fraction of the last (to 2 decimal places).', neither: 'Neither: the drops are 10, 20 and 30, and the ratios change too.' }[X.type] }),
    'f-se-arith': num(d * sumK(m), { ideas: ideas('f-se-arith'), level: 'beginner', unit: 'Wh', prompt: `${m} bikes did 1 to ${m} laps at ${d} Wh per lap. Recharge total (Wh)?`,
      traps: [[d * m, 'last-term-only'], [d * m * m, 'n-times-last']], hints: H(`They need ${d}, ${2 * d}, …, ${d * m} Wh.`, 'n(a₁ + aₙ)/2.', `${m}(${d} + ${d * m})/2.`), solution: `${m} × ${d + d * m} ÷ 2 = ${N(d * sumK(m))} Wh.` }),
    'f-se-geo': num(geoAns, { ideas: ideas('f-se-geo'), level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: `Energy (kWh, to 0.1) the ${F} Wh battery delivers in its first ${nb} blocks, 100 cycles each?`,
      traps: [[r1(a1 * nb / 1000), 'n-times-first'], [kWh(lifeGeo(F, r, nb - 1)), 'count-terms', `That’s ${nb - 1} blocks.`]], hints: H(`a₁ = 100 × ${F} = ${N(a1)} Wh.`, `Sₙ = ${N(a1)}(1 − ${r}${supN(nb)})/(1 − ${r}).`, '÷ 1,000.'), solution: `≈ ${N(Math.round(lifeGeo(F, r, nb)))} Wh ≈ ${N(geoAns)} kWh.` }),
    'f-se-inf': num(infAns, { ideas: ideas('f-se-inf'), level: 'intermediate', tolerance: 0.1, unit: 'kWh', prompt: 'Its ceiling if it faded forever (kWh)?',
      traps: [[r1(a1 / r / 1000), 'inf-formula-r'], [a1 / 1000, 'first-term-only']], hints: H('S∞ = a₁/(1 − r).', `${N(a1)} ÷ ${loss} Wh.`, '÷ 1,000.'), solution: `${N(a1)} ÷ ${loss} = ${N(r1(ceiling(F, r), 6))} Wh = ${N(infAns)} kWh: a ceiling, never reached.` }),
    'f-sg-read': num(readVal, { ideas: ideas('f-sg-read'), level: 'beginner', prompt: `Evaluate ${sigmaText(1, qn, term)}.`, sigma: S(1, qn, term), traps: [[p * sumK(qn) + c, 'const-once']],
      hints: H(`${p}Σk ${c < 0 ? '−' : '+'} Σ${Math.abs(c)}.`, `Σk = ${sumK(qn)}.`, `${p} × ${sumK(qn)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} × ${qn}.`), solution: `${p * sumK(qn)} ${c < 0 ? '−' : '+'} ${Math.abs(c * qn)} = ${readVal}.` }),
    'f-sg-write': expr(`${a1}(${r})^(k - 1)`, 'k', { ideas: ideas('f-sg-write'), level: 'advanced', label: 'The term', prompt: `Write the term: the energy in its first ${nb} blocks is ${sigmaText(1, nb, '___')} Wh.`, sigma: S(1, nb, '?'),
      traps: [[`${a1}(${r})^k`, 'index-shift'], [`${F}(${r})^(k - 1)`, 'block-not-cycles']], hints: H('Block k delivers 100 × Cₖ.', `Cₖ = ${F}(${r})ᵏ⁻¹.`, `100 × ${F} = ${N(a1)}.`), solution: `${sigmaText(1, nb, `${N(a1)}(${r})ᵏ⁻¹`)}.` }),
    'f-sg-prop': num(propVal, { ideas: ideas('f-sg-prop'), level: 'advanced', prompt: `Use the properties: ${sigmaText(1, prop, `(${F} − ${d}k)`)}.`, sigma: S(1, prop, `(${F} − ${d}k)`),
      traps: [[F - d * sumK(prop), 'const-once'], [F * prop - d * prop, 'sigma-index-ignored']], hints: H(`Σ${F} − ${d}Σk.`, `${F} × ${prop} = ${N(F * prop)}.`, `${d} × ${sumK(prop)} = ${N(d * sumK(prop))}.`), solution: `${N(F * prop)} − ${N(d * sumK(prop))} = ${N(propVal)}.` })
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}
