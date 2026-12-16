#!/usr/bin/env node
// Tests for the lesson kit's one-variable statistics additions
// (learning-lab/lesson-kit/stats.js: sampleVariance, sampleSd, fences,
// flagged, whiskers, cumulative, stemplot) and the pure part of its graph
// module (lesson-kit/statplots.js: the models behind each drawing). Neutral
// data only: the kit names no lab. The existing functions are checked to be
// unchanged on known values. Offline.
//   node scripts/test-stats-kit.mjs   (add -v to list every check)

const S = await import(new URL('../learning-lab/lesson-kit/stats.js', import.meta.url));
const G = await import(new URL('../learning-lab/lesson-kit/statplots.js', import.meta.url));
const { readFileSync } = await import('node:fs');
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 500) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- existing functions, unchanged
ok('median of halves: 1..9 → Q1 2.5, Q3 7.5; 1..8 → Q1 2.5, Q3 6.5', same([S.quartiles([1, 2, 3, 4, 5, 6, 7, 8, 9]).q1, S.quartiles([1, 2, 3, 4, 5, 6, 7, 8, 9]).q3, S.quartiles([1, 2, 3, 4, 5, 6, 7, 8]).q1, S.quartiles([1, 2, 3, 4, 5, 6, 7, 8]).q3], [2.5, 7.5, 2.5, 6.5]));
ok('histogram edges: a value on an edge goes in the bin that starts there; the top edge is kept', same(S.histogram([0, 10, 19.9, 20, 30], 0, 30, 10).map(b => b.count), [1, 2, 2]));

// ---- sample variance and SD (n − 1)
ok('sampleVariance([2, 4, 4, 4, 5, 5, 7, 9]) = 32/7', near(S.sampleVariance([2, 4, 4, 4, 5, 5, 7, 9]), 32 / 7));
ok('sampleSd([90, 95, 100, 105, 110]) = √62.5', near(S.sampleSd([90, 95, 100, 105, 110]), Math.sqrt(62.5)));
ok('sampleSd of five whole deviations −7, −1, 0, 1, 7 around 50 is exactly 5', near(S.sampleSd([43, 49, 50, 51, 57]), 5));
ok('sampleSd ≥ the population SD (÷ n)', (a => S.sampleSd(a) > Math.sqrt(S.sum(a.map(x => (x - S.mean(a)) ** 2)) / a.length))([3, 8, 1, 9]));
let threw = false; try { S.sampleVariance([4]); } catch (e) { threw = true; }
ok('a sample of one has no sample variance (throws)', threw);
ok('shifting every value leaves the SD alone; scaling by 3 triples it', near(S.sampleSd([1, 4, 6, 9].map(x => x + 100)), S.sampleSd([1, 4, 6, 9])) && near(S.sampleSd([1, 4, 6, 9].map(x => 3 * x)), 3 * S.sampleSd([1, 4, 6, 9])));

// ---- fences, flagged, whiskers
const A = [10, 12, 13, 15, 16, 18, 19, 60];   // Q1 12.5, Q3 18.5, IQR 6, fences 3.5 and 27.5
ok('fences: Q1 − 1.5·IQR and Q3 + 1.5·IQR', same(S.fences(A), { lo: 3.5, hi: 27.5 }), S.fences(A));
ok('flagged: only the values outside the fences, sorted', same(S.flagged(A), [60]) && same(S.flagged([1, 50, 51, 52, 53, 54, 55, 99]), [1, 99]));
ok('whiskers end at the farthest values inside the fences, not at the fences', same(S.whiskers(A), { lo: 10, hi: 19 }));
ok('a value exactly on a fence is not flagged', (a => { const f = S.fences(a); return !S.flagged([...a.slice(0, -1), f.hi]).includes(f.hi) || S.fences([...a.slice(0, -1), f.hi]).hi !== f.hi; })([1, 2, 3, 4, 5, 6, 7, 8]));
ok('nothing flagged in an even spread', S.flagged([1, 2, 3, 4, 5, 6, 7, 8, 9]).length === 0 && same(S.whiskers([1, 2, 3, 4, 5, 6, 7, 8, 9]), { lo: 1, hi: 9 }));
ok('pooling two groups can hide a value that one group alone flags', (() => { const g1 = [8, 9, 10, 10, 11, 12, 2], g2 = [30, 31, 32, 33, 34, 35]; return S.flagged(g1).includes(2) && !S.flagged([...g1, ...g2]).includes(2); })());

// ---- cumulative
const C = S.cumulative([5, 15, 15, 25, 35, 45, 45, 45, 55, 95], 0, 100, 20);
ok('cumulative: count below each right edge, and its percent of all values', same(C.map(c => [c.below, c.count, c.percent]), [[20, 3, 30], [40, 5, 50], [60, 9, 90], [80, 9, 90], [100, 10, 100]]), C);
ok('cumulative counts never fall, and end at every value in range', C.every((c, i) => !i || c.count >= C[i - 1].count) && C[C.length - 1].count === 10);
ok('cumulative: a value outside the range still counts in the total (percent < 100)', S.cumulative([1, 2, 3, 500], 0, 10, 5).pop().percent === 75);

// ---- stemplot
const SP = S.stemplot([41, 78, 84, 87, 91, 106, 121, 412], { hi: 200 });
ok('stemplot: every stem from lowest to highest, empty stems kept', same(SP.stems.map(s => s.stem), [4, 5, 6, 7, 8, 9, 10, 11, 12]) && same(SP.stems.find(s => s.stem === 5).leaves, []));
ok('stemplot: leaves are the last digit, in order', same(SP.stems.find(s => s.stem === 8).leaves, [4, 7]) && same(SP.stems.find(s => s.stem === 10).leaves, [6]));
ok('stemplot: a far value is listed apart as hi', same(SP.hi, [412]) && same(SP.lo, []));
ok('stemplot: lo works the same way, and unit 100 makes two-digit leaves', same(S.stemplot([3, 50, 51, 62], { lo: 10 }).lo, [3]) && same(S.stemplot([120, 250, 260], { unit: 100 }).stems.map(s => s.leaves), [[20], [50, 60]]));

// ---- statplots: the pure models
ok('ticks(0, 100, 25)', same(G.ticks(0, 100, 25), [0, 25, 50, 75, 100]));
const D = G.dotPlotModel([3, 5, 5, 9], { unit: 'km', hollow: [9], markers: [{ value: 5.5, label: 'Mean' }] });
ok('dot plot model: stacks, and a description naming the range, the hollow value and the marker', same(D.stacks, [{ value: 3, count: 1 }, { value: 5, count: 2 }, { value: 9, count: 1 }]) && /4 values from 3 to 9 km/.test(D.desc) && /hollow and labelled: 9/.test(D.desc) && /Mean: 5\.5/.test(D.desc), D.desc);
const St = G.stemplotModel([84, 87, 91, 106], { key: [8, 4, '84 days'] });
ok('stemplot model: lines and key', same(St.lines, ['8 | 4 7', '9 | 1', '10 | 6']) && St.key === 'Key: 8 | 4 means 84 days', St);
const H = G.histogramModel([{ label: 'A', values: [1, 2, 11, 12, 13] }, { label: 'B', values: [25, 26, 14], pattern: 'stripe' }], { lo: 0, hi: 30, w: 10 });
ok('histogram model: two groups stacked per bin, totals and a table', same(H.bins.map(b => b.counts), [[2, 0], [3, 1], [0, 2]]) && same(H.bins.map(b => b.total), [2, 4, 2]) && H.max === 4 && H.rows.length === 3 && /striped/.test(H.desc), H.bins);
ok('histogram model in percent: the table shows percents of all values', G.histogramModel([{ label: 'A', values: [1, 2, 11, 12] }], { lo: 0, hi: 20, w: 10, percent: true }).rows[0][1] === '50%');
const B = G.boxPlotModel([{ label: 'G', values: A }], { fences: true })[0];
ok('box plot model: five numbers, fences, whiskers, flagged, and words for them', same(B.five, { min: 10, q1: 12.5, median: 15.5, q3: 18.5, max: 60 }) && same(B.whiskers, { lo: 10, hi: 19 }) && same(B.flagged, [60]) && /drawn as points: 60/.test(B.desc) && /Fences: 3\.5 and 27\.5/.test(B.desc), B);
const BC = G.barChartModel(['x', 'y'], [{ label: 'One', values: [80, 100] }], { start: 75 });
ok('bar chart model: a non-zero start draws 5 and 25, a drawn ratio of 5 for a true ratio of 1.25', near(BC.drawnRatio(1, 0), 5) && near(BC.trueRatio(1, 0), 1.25) && /starting at 75/.test(BC.desc));
const BP = G.barChartModel(['k1', 'k2'], [{ label: 'P', values: [30, 10] }, { label: 'Q', values: [3, 7] }], { percent: true });
ok('bar chart model in percent: each group ÷ its own total', same(BP.bars.map(b => b.value), [75, 30, 25, 70]));
const CM = G.cumulativeModel(C, { lo: 0 });
ok('cumulative model: starts at (lo, 0); height at an edge, and between edges on the line', CM.at(0) === 0 && CM.at(40) === 50 && CM.at(50) === 70 && CM.points.length === 6);

// ---- the kit names no lab, and draws only through dom.js
const src = readFileSync(new URL('../learning-lab/lesson-kit/statplots.js', import.meta.url), 'utf8') + readFileSync(new URL('../learning-lab/lesson-kit/stats.js', import.meta.url), 'utf8');
ok('stats.js and statplots.js: no innerHTML, no eval, no site calls', !/innerHTML|\beval\(|new Function|MathleteProgress|supabase/.test(src));

console.log(`\n${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
