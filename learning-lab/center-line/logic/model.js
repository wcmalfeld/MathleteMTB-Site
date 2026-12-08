// Center Line: the central model (spec A4, A5, A10). The fictional shop and its
// ten-frame inspection log, the gauge's real if-then rules (Park Tool, quoted
// word for word from the brief's F3–F10), the shop's fictional pass policy,
// the hub centres, the two mirror-image rear triangles, the final's four
// rounds and the practice spaces. Truth values and counterexamples are never
// typed in: they come from the log through the kit's logic.js, numbers through
// its exact fractions (frac.js), and congruences through congruence.js. Pure;
// no DOM.

import { Frac, show } from '../../lesson-kit/frac.js';
import { statement, not, conditional, form, sentence, holdsOver, counterexamples, verdict } from '../../lesson-kit/logic.js';
import { partner } from '../../lesson-kit/congruence.js';

export { Frac };
export const q = x => (x instanceof Frac ? x : Frac.of(x));
export const S = x => show(q(x)).replace(/^-/, '−');                      // exact, as the lab writes numbers
export const num = x => Number(q(x));

// ---------------------------------------------------------------- the shop (fictional)
export const SHOP = { name: 'Fennwick Cycle Works', mechanic: 'Rue Okonjo', role: 'inspection tech', report: 'Inspection Report' };

// ---------------------------------------------------------------- disclaimers (spec B6, word for word)
export const FICTION_NOTE = 'The shop, its frames and its inspection log are made up for this lab.';
export const AFFILIATION_NOTE = 'The gauge rules are quoted from Park Tool’s published instructions as real examples of if-then rules. Mathlete isn’t affiliated with Park Tool.';
export const REPAIR_NOTE = 'This lab is about reasoning, not repair. It doesn’t teach you to check, bend or fix a real frame, and it can’t tell you whether a frame is safe to ride. That’s a job for a professional mechanic and the frame’s manufacturer. Never try to bend a carbon or aluminum frame.';
export const NUMBERS_NOTE = 'Hub widths and gaps are rounded classroom numbers. Park Tool’s 1–2 mm guide is for its own gauge, not a rule for every frame.';
export const DISCLAIMERS = [FICTION_NOTE, AFFILIATION_NOTE, REPAIR_NOTE, NUMBERS_NOTE];

// ---------------------------------------------------------------- the real rules (brief F1–F14, quoted)
export const FACTS = {
  F1: 'Park Tool’s FAI-2 “quickly and easily determines if the rear triangle is properly aligned”. It sits on “the frame’s left side head tube and seat tube” with its pointer touching “the left rear dropout”, so it “has three points of contact with the frame”.',
  F2: '“Without changing the position of the indicator”, it goes on the right side.',
  F3: '“If the FAI-2 has the same three points of contact with the head tube, seat tube and dropout of the frame, the rear triangle is aligned.”',
  F4: '“If the FAI-2 contacts the head tube and dropout but there is a gap between the FAI-2 and the seat tube, the rear triangle is right of center and out of alignment.”',
  F5: '“If the FAI-2 contacts the head tube and seat tube but there is a gap between the FAI-2 indicator and the right dropout, the rear triangle is left of center and out of alignment.”',
  F6: '“Frames made of steel or titanium can sometimes be cold-set (bent) to correct alignment problems.” “Do not attempt to correct alignment problems on frames made of carbon fiber or aluminum.”',
  F7: '“The FAI-2 compares left and right side of the frame for symmetry.” “Generally, dropout alignment should be inspected after checking the frame.”',
  F8: 'For a small gap between the gauge’s pointer and the dropout: “(under 2mm), it means a wheel will sit within 1mm of center”. Park Tool says to “check with the frame manufacturer for specific tolerances”.',
  F9: 'The FFG-2 “determines whether rear frame or front fork dropouts are aligned and parallel”, “measures dropout widths from 100 to 160 mm”, and “is not intended for thru axle frames or forks”.',
  F10: '“When the manufacturer advises against bending, the FFG-2 should only be used to check dropout alignment.”',
  F11: '“Taking the hub width and dividing by two defines the mid plane or center of the bike.”',
  F12: 'The over-locknut dimension is “the width of the hub where it contacts the face of the dropouts”.'
};
export const CAREERS = 'Careers: Bicycle Repairers “Repair and service bicycles” and “Align wheels” (O*NET 49-3091.00). Inspectors “Measure dimensions of products to verify conformance to specifications, using measuring instruments, such as rulers, calipers, gauges, or micrometers” (O*NET 51-9061.00).';
export const REFS = [
  ['FAI-2 Frame Alignment Indicator instructions, Park Tool (F1–F6)', 'https://www.parktool.com/assets/doc/product/FAI-2_instructions.pdf'],
  ['Frame Alignment, Park Tool (F7, F8)', 'https://www.parktool.com/en-us/blog/repair-help/frame-alignment'],
  ['FFG-2 Frame and Fork End Alignment Gauge Set, Park Tool (F9)', 'https://www.parktool.com/en-us/product/frame-and-fork-end-alignment-gauge-set-ffg-2'],
  ['FFG-2 instructions, Park Tool (F10)', 'https://www.parktool.com/assets/doc/product/FFG-2_instructions.pdf'],
  ['Chainline Concepts, Park Tool (F11)', 'https://www.parktool.com/en-us/blog/repair-help/chainline-concepts'],
  ['Determining Spoke Length for Wheel Building, Park Tool (F12)', 'https://www.parktool.com/en-us/blog/repair-help/determining-spoke-length-for-wheel-building'],
  ['O*NET 49-3091.00 Bicycle Repairers (F13)', 'https://www.onetonline.org/link/summary/49-3091.00'],
  ['O*NET 51-9061.00 Inspectors, Testers, Sorters, Samplers, and Weighers (F14)', 'https://www.onetonline.org/link/summary/51-9061.00'],
  ['Common Core: HSG-CO (congruence, proving theorems)', 'https://www.thecorestandards.org/Math/Content/HSG/CO/'],
  ['Common Core: Standards for Mathematical Practice (MP3)', 'https://www.thecorestandards.org/Math/Practice/']
];

// ---------------------------------------------------------------- the gauge reading (A5) and the shop's policy (fictional)
// reading: 'same' (the same three points of contact), 'seat' (a gap at the seat tube), 'drop' (a gap at the right dropout)
export const PASS_LINE = 2;                                                      // mm: the shop's rule (fictional), adapted from Park Tool's dropout-gap guide (F8)
export const SHOP_RULE = 'the shop’s rule (fictional): under 2 mm at either gap passes, adapted from Park Tool’s guide for the gap between the pointer and the dropout (F8)';
export const side = f => (f.reading === 'same' ? 'aligned' : f.reading === 'seat' ? 'right' : 'left');   // F3, F4, F5
export const triOK = f => f.reading === 'same' || f.gap < PASS_LINE;            // passes the rear-triangle check
export const passes = f => triOK(f) && f.parallel;                              // passes inspection
export const READING_TEXT = { same: 'same three points of contact', seat: 'gap at the seat tube', drop: 'gap at the right dropout' };
export const SIDE_TEXT = { aligned: 'aligned', right: 'right of center', left: 'left of center' };

export const mk = (id, material, reading, gap, parallel, hub) => ({ id, material, reading, gap, parallel, hub });
export const LOG = [
  mk(1, 'steel', 'same', 0, true, 135), mk(2, 'aluminum', 'same', 0, true, 148), mk(3, 'carbon', 'drop', 1, true, 148),
  mk(4, 'steel', 'seat', 3, true, 135), mk(5, 'titanium', 'same', 0, true, 135), mk(6, 'carbon', 'same', 0, true, 148),
  mk(7, 'aluminum', 'same', 0, false, 148), mk(8, 'steel', 'drop', 4, true, 130), mk(9, 'carbon', 'seat', 1.5, true, 148),
  mk(10, 'steel', 'same', 0, true, 130)
];
export const FIRST = 6;                                                          // frames 1–6 arrive first (Lesson 1)
export const frame = (n, frames = LOG) => frames.find(f => f.id === n);

// ---------------------------------------------------------------- the statements about frames (A5), as kit statements
// vp: the verb phrase ("has parallel dropouts"); used as "a frame …" (hypothesis), "it …" (conclusion) and "Every frame that …".
const fs = (key, vp, negVp, test, o = {}) => ({ key, vp, negVp, ...statement({ text: 'a frame ' + vp, neg: 'a frame ' + negVp, ref: o.ref || 'it ' + vp, refNeg: o.refNeg || 'it ' + negVp, test }) });
export const PRED = {
  triOK: fs('triOK', 'passes the rear-triangle check', 'doesn’t pass the rear-triangle check', triOK),
  parallel: fs('parallel', 'has parallel dropouts', 'doesn’t have parallel dropouts', f => f.parallel, { refNeg: 'its dropouts aren’t parallel' }),
  passes: fs('passes', 'passes inspection', 'doesn’t pass inspection', passes),
  fails: fs('fails', 'fails inspection', 'doesn’t fail inspection', f => !passes(f)),
  carbon: fs('carbon', 'is carbon', 'isn’t carbon', f => f.material === 'carbon', { ref: 'it’s carbon' }),
  steel: fs('steel', 'is steel', 'isn’t steel', f => f.material === 'steel', { ref: 'it’s steel' }),
  alu: fs('alu', 'is aluminum', 'isn’t aluminum', f => f.material === 'aluminum', { ref: 'it’s aluminum' }),
  h148: fs('h148', 'has a 148 mm hub', 'doesn’t have a 148 mm hub', f => f.hub === 148),
  gap: fs('gap', 'shows a gap on the gauge', 'doesn’t show a gap on the gauge', f => f.gap > 0),
  same: fs('same', 'shows the same three points of contact', 'doesn’t show the same three points of contact', f => f.reading === 'same'),
  right: fs('right', 'is right of center', 'isn’t right of center', f => side(f) === 'right'),
  left: fs('left', 'is left of center', 'isn’t left of center', f => side(f) === 'left')
};
// The statement builder (Lesson 2) also offers "is aligned", so R1 can be checked against the log.
export const ALIGNED = fs('aligned', 'is aligned', 'isn’t aligned', f => side(f) === 'aligned');
export const BUILDER_PRED = { ...PRED, aligned: ALIGNED };
export const cond = (p, q2, preds = BUILDER_PRED) => conditional(preds[p], preds[q2]);
export const conjecture = (p, q2) => `Every frame that ${PRED[p].vp} ${PRED[q2].vp}.`;
export const holds = (frames, p, q2) => holdsOver(cond(p, q2), frames);
export const counters = (frames, p, q2) => counterexamples(cond(p, q2), frames).map(f => f.id);
export const verdictOf = (frames, p, q2, f) => verdict(cond(p, q2), f);

// S1 and S2 (A5): checked against the log in Lesson 2.
export const S1 = cond('parallel', 'passes');
export const S2 = cond('carbon', 'passes');

// ---------------------------------------------------------------- the rules (A5 R1–R6) as conditionals
const st = (text, neg, ref, refNeg) => statement({ text, neg, ref, refNeg });
export const RULES = {
  R1: { src: 'F3', c: conditional(st('the gauge has the same three points of contact on both sides', 'the gauge doesn’t have the same three points of contact on both sides'), st('the rear triangle is aligned', 'the rear triangle isn’t aligned')) },
  R2: { src: 'F4', c: conditional(st('the gauge touches the head tube and dropout with a gap at the seat tube', 'the gauge doesn’t touch the head tube and dropout with a gap at the seat tube'), st('the rear triangle is right of center and out of alignment', 'the rear triangle isn’t right of center and out of alignment')) },
  R3: { src: 'F5', c: conditional(st('the gauge touches the head tube and seat tube with a gap at the right dropout', 'the gauge doesn’t touch the head tube and seat tube with a gap at the right dropout'), st('the rear triangle is left of center and out of alignment', 'the rear triangle isn’t left of center and out of alignment')) },
  R4: { src: 'F8', c: conditional(st('the gap between the pointer and the dropout is under 2 mm', 'the gap between the pointer and the dropout isn’t under 2 mm'), st('the wheel will sit within 1 mm of center', 'the wheel won’t sit within 1 mm of center')) },
  R5: { src: 'F6', c: conditional(st('a frame is made of carbon fiber or aluminum', 'a frame isn’t made of carbon fiber or aluminum', 'it’s made of carbon fiber or aluminum', 'it isn’t made of carbon fiber or aluminum'),
    st('you shouldn’t attempt to correct a frame’s alignment problems', 'you may attempt to correct a frame’s alignment problems', 'you shouldn’t attempt to correct its alignment problems', 'you may attempt to correct its alignment problems')) },
  R6: { src: 'F9', c: conditional(st('a frame or fork has thru axles', 'a frame or fork doesn’t have thru axles', 'it has thru axles', 'it doesn’t have thru axles'),
    st('the FFG-2 isn’t intended for a frame or fork', 'the FFG-2 is intended for a frame or fork', 'the FFG-2 isn’t intended for it', 'the FFG-2 is intended for it')) }
};
export const MIDPOINT = conditional(st('M is the midpoint of LR', 'M isn’t the midpoint of LR'), st('LM = MR', 'LM ≠ MR'));
// p-cs-forms: 8 conditionals (R1–R6, S1, S2) × converse, inverse, contrapositive = 24 sheets.
export const CS_CONDITIONALS = [['R1', RULES.R1.c], ['R2', RULES.R2.c], ['R3', RULES.R3.c], ['R4', RULES.R4.c], ['R5', RULES.R5.c], ['R6', RULES.R6.c], ['S1', S1], ['S2', S2]];
export const CS_FORMS = CS_CONDITIONALS.flatMap(([name, c]) => ['converse', 'inverse', 'contrapositive'].map(kind => ({ name, c, kind })));
export { form, sentence };

// ---------------------------------------------------------------- the center plane (F11, F12; A4)
export const HUBS = [130, 135, 148];
export const centre = w => q(w).div(2);                                          // each dropout face is w ÷ 2 from the center plane
export const solveLinear = (a, b, c) => q(c).sub(q(b)).div(q(a));               // a·x + b = c

// ---------------------------------------------------------------- the two rear triangles (A5; fictional, not to scale)
// ∠HSL 111°, ∠SHL 12°, ∠HLS 57°, HS = 610 mm. SL and HL by the law of sines, to the nearest mm, so the drawing is consistent.
const rad = d => d * Math.PI / 180;
export const ANG = { S: 111, H: 12, L: 57 };
export const HS = 610;
export const SL = Math.round(HS * Math.sin(rad(ANG.H)) / Math.sin(rad(ANG.L)));
export const HL = Math.round(HS * Math.sin(rad(ANG.S)) / Math.sin(rad(ANG.L)));
export const MIRROR = 'HSL≅HSR';                                            // △HSL ≅ △HSR (given, A2)
export const SECOND = 'ABC≅EFD';                                            // the second pair: A ↔ E, B ↔ F, C ↔ D
export const PARTS = [['SL', 'side'], ['HL', 'side'], ['HS', 'side'], ['∠HSL', 'angle'], ['∠SHL', 'angle'], ['∠HLS', 'angle']];
export const MEASURE = { SL: SL + ' mm', HL: HL + ' mm', HS: HS + ' mm', '∠HSL': ANG.S + '°', '∠SHL': ANG.H + '°', '∠HLS': ANG.L + '°' };
export const partnerOf = (stmt, part) => partner(stmt, part);

// ---------------------------------------------------------------- the final's four rounds (A10)
export const ROUNDS = [
  { id: 'A', frames: [mk(1, 'steel', 'same', 0, true, 135), mk(2, 'carbon', 'same', 0, true, 148), mk(3, 'aluminum', 'seat', 3, true, 148), mk(4, 'steel', 'same', 0, true, 130), mk(5, 'titanium', 'same', 0, false, 135)],
    conj: [['triOK', 'parallel'], ['steel', 'fails'], ['h148', 'passes'], ['carbon', 'gap']], deduce: { reading: 'seat', gap: 2.5 },
    ifthen: { quote: 'Frames made of steel or titanium can sometimes be cold-set', src: 'F6', c: conditional(st('a frame is made of steel or titanium', 'a frame isn’t made of steel or titanium', 'it’s made of steel or titanium', 'it isn’t made of steel or titanium'), st('it can sometimes be cold-set', 'it can’t ever be cold-set', 'it can sometimes be cold-set', 'it can’t ever be cold-set')) },
    form: { name: 'R2', c: () => RULES.R2.c, kind: 'converse' },
    truth: ['parallel', 'passes'], hub: 142, solve: [2, 4], reason: { step: 'LM = MR, so MR = LM', answer: 'Symmetric Property' },
    cong: ['DEF≅MNP', ['DEF≅NMP', 'DEF≅PNM']], part: ['DEF≅MNP', 'EF'], cpctc: [3, 14, 5, -34] },
  { id: 'B', frames: [mk(1, 'carbon', 'same', 0, true, 148), mk(2, 'steel', 'drop', 1, true, 135), mk(3, 'aluminum', 'same', 0, true, 148), mk(4, 'steel', 'seat', 4, true, 130), mk(5, 'carbon', 'drop', 3, true, 148)],
    conj: [['carbon', 'passes'], ['gap', 'fails'], ['alu', 'fails'], ['h148', 'gap']], deduce: { reading: 'drop', gap: 3.5 },
    ifthen: { quote: 'Dropout alignment should be inspected after checking the frame', src: 'F7', c: conditional(st('you’re inspecting dropout alignment', 'you aren’t inspecting dropout alignment'), st('the frame has already been checked', 'the frame hasn’t already been checked')) },
    form: { name: 'R5', c: () => RULES.R5.c, kind: 'contrapositive' },
    truth: ['steel', 'fails'], hub: 110, solve: [2, 5], reason: { step: 'SL ≅ T and T ≅ SR, so SL ≅ SR', answer: 'Transitive Property' },
    cong: ['RST≅WYX', ['RST≅WXY', 'RST≅XYW']], part: ['RST≅WYX', '∠S'], cpctc: [4, 9, 6, -51] },
  { id: 'C', frames: [mk(1, 'aluminum', 'same', 0, true, 148), mk(2, 'steel', 'same', 0, true, 135), mk(3, 'titanium', 'drop', 1.5, true, 135), mk(4, 'carbon', 'same', 0, true, 148), mk(5, 'steel', 'seat', 3, true, 130)],
    conj: [['parallel', 'passes'], ['steel', 'h148'], ['gap', 'fails'], ['carbon', 'gap']], deduce: { reading: 'same', gap: 0 },
    ifthen: { quote: 'A gap under 2 mm between the pointer and the dropout means a wheel will sit within 1 mm of center', src: 'F8', c: conditional(st('the gap between the pointer and the dropout is under 2 mm', 'the gap between the pointer and the dropout isn’t under 2 mm'), st('the wheel will sit within 1 mm of center', 'the wheel won’t sit within 1 mm of center')) },
    form: { name: 'the midpoint definition', c: () => MIDPOINT, kind: 'inverse' },
    truth: ['triOK', 'passes'], hub: 150, solve: [5, 5], reason: { step: '2·LM = 150, so LM = 75', answer: 'Division Property of Equality' },
    cong: ['GHK≅PQR', ['GHK≅QPR', 'GHK≅PRQ']], part: ['GHK≅PQR', 'GK'], cpctc: [2, 31, 3, -12] },
  { id: 'D', frames: [mk(1, 'steel', 'seat', 1, true, 130), mk(2, 'carbon', 'same', 0, true, 148), mk(3, 'steel', 'same', 0, true, 135), mk(4, 'aluminum', 'same', 0, true, 148), mk(5, 'steel', 'seat', 3, true, 130)],
    conj: [['steel', 'passes'], ['alu', 'fails'], ['carbon', 'gap'], ['h148', 'steel']], deduce: { reading: 'drop', gap: 1 },
    ifthen: { quote: 'A 148 mm hub has its center 74 mm from each dropout face', src: 'A5', c: conditional(st('a hub is 148 mm wide', 'a hub isn’t 148 mm wide'), st('its center is 74 mm from each dropout face', 'its center isn’t 74 mm from each dropout face')) },
    form: { name: 'R6', c: () => RULES.R6.c, kind: 'converse' },
    truth: ['gap', 'fails'], hub: 100, solve: [4, 2], reason: { step: 'LM + MR = LR and LM = MR, so LM + LM = LR', answer: 'Substitution Property' },
    cong: ['UVW≅ZXY', ['UVW≅XYZ', 'UVW≅ZYX']], part: ['UVW≅ZXY', '∠W'], cpctc: [5, 12, 7, -40] }
];

// ---------------------------------------------------------------- practice spaces (A10), each at least 24 sheets
// p-gp-mid: hub widths 100–160 mm, leaving out the lesson's and the final's own widths.
export const GP_MID = []; for (let w = 100; w <= 160; w++) if (![130, 135, 148, 140, 120, 100].includes(w)) GP_MID.push(w);
// p-gp-solve: a·x + b = w ÷ 2 with x whole or a half, and the add-not-subtract trap not equal to it.
export const GP_SOLVE = [];
for (const a of [2, 3, 4, 5]) for (const b of [1, 2, 2.5, 3, 4, 5, 7.5]) for (const w of [130, 135, 142, 148]) {
  const x = num(solveLinear(a, b, centre(w)));
  if (Number.isInteger(x * 2) && x > 0 && num(q(num(centre(w)) + b).div(a)) !== x) GP_SOLVE.push({ a, b, w, x });
}
// p-cg-cpctc: (a·x + b)° = (c·x + d)° for corresponding angles, x 8–40, the angle 30–150°.
export const CG_CPCTC = [];
for (let a = 2; a <= 6; a++) for (let c = a + 1; c <= 8; c++) for (let X = 8; X <= 40; X++) for (const b of [-10, 4, 9, 15, 22]) {
  const ang = a * X + b, d = ang - c * X;
  if (ang > 30 && ang < 150 && d !== b && X !== ang) CG_CPCTC.push({ a, b, c, d, x: X, angle: ang });
}
// p-cg-part: a congruence with new letters, 6 correspondences × 6 parts (3 sides, 3 angles).
const LETTER_SETS = [['J', 'K', 'M', 'T', 'U', 'V'], ['P', 'Q', 'R', 'X', 'Y', 'Z'], ['D', 'E', 'G', 'W', 'N', 'B']];
const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
export const CG_PART = [];
for (let s = 0; s < LETTER_SETS.length; s++) for (const p of PERMS) for (let k = 0; k < 6; k++) {
  const L = LETTER_SETS[s], left = L.slice(0, 3), right = p.map(i => L[3 + i]);
  const stmt = left.join('') + '≅' + right.join('');
  const v = k % 3, part = k < 3 ? left[v] + left[(v + 1) % 3] : '∠' + left[(v + 2) % 3] + left[v] + left[(v + 1) % 3];
  CG_PART.push({ stmt, part, kind: k < 3 ? 'side' : 'angle', letters: L });
}
// p-lr-log: six-frame logs from a fixed seed where a conjecture fits frames 1–5 and frame 6 is its only counterexample.
export const LR_PAIRS = [['triOK', 'parallel'], ['carbon', 'passes'], ['steel', 'fails'], ['h148', 'passes'], ['gap', 'fails'], ['parallel', 'passes']];
export const LR_LOG = (() => {
  let seed = 7; const rnd = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  const MATS = ['steel', 'aluminum', 'carbon', 'titanium'], READ = [['same', 0], ['same', 0], ['same', 0], ['seat', 1], ['seat', 3], ['drop', 1.5], ['drop', 4]], HB = [130, 135, 148];
  const out = [];
  for (let t = 0; t < 4000 && out.length < 40; t++) {
    const fr = Array.from({ length: 6 }, (_, i) => { const [rd, g] = READ[rnd(READ.length)]; return mk(i + 1, MATS[rnd(4)], rd, g, rnd(5) !== 0, HB[rnd(3)]); });
    const [p, q2] = LR_PAIRS[rnd(LR_PAIRS.length)];
    if (fr.slice(0, 5).some(f => PRED[p].test(f)) && holds(fr.slice(0, 5), p, q2) && counters(fr, p, q2).join() === '6') out.push({ frames: fr, p, q: q2 });
  }
  return out;
})();

// A stable pick from a list for practice sheet n.
export const pick = (list, n, stride = 1) => list[((n * stride) % list.length + list.length) % list.length];
