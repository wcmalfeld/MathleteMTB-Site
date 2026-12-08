#!/usr/bin/env node
// Tests for the lesson kit's conditional statements (learning-lab/lesson-kit/logic.js),
// on a neutral data set (the whole numbers 1–12), independent of any lab.
//   node scripts/test-logic.mjs   (add -v to list every check)
import { readFileSync } from 'node:fs';
const L = await import(new URL('../learning-lab/lesson-kit/logic.js', import.meta.url));

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 400) : ''}`); };
const throws = f => { try { f(); return false; } catch { return true; } };

const N = Array.from({ length: 12 }, (_, i) => i + 1);
const even = L.statement({ text: 'a number is even', neg: 'a number is odd', ref: 'it is even', refNeg: 'it is odd', test: n => n % 2 === 0 });
const four = L.statement({ text: 'a number is a multiple of 4', neg: 'a number isn’t a multiple of 4', ref: 'it is a multiple of 4', refNeg: 'it isn’t a multiple of 4', test: n => n % 4 === 0 });
const c = L.conditional(four, even);   // true: every multiple of 4 is even

// ---- statements and negation ----
ok('statement needs its text and its negation', throws(() => L.statement({ text: 'x' })) && throws(() => L.statement({ neg: 'y' })));
ok('ref and refNeg default to text and neg; test is optional', (s => s.ref === 'p' && s.refNeg === 'not p' && s.test === null)(L.statement({ text: 'p', neg: 'not p' })));
ok('not() swaps text and negation, and negates the test', (s => s.text === 'a number is odd' && s.neg === 'a number is even' && s.ref === 'it is odd' && s.test(3) && !s.test(4))(L.not(even)));
ok('not(not(s)) reads and tests like s', (s => s.text === even.text && s.ref === even.ref && N.every(n => s.test(n) === even.test(n)))(L.not(L.not(even))));

// ---- the four forms and the half-negated slip ----
const S = k => L.sentence(L.form(c, k));
ok('sentence: “If <p.text>, then <q.ref>.”', S('conditional') === 'If a number is a multiple of 4, then it is even.');
ok('converse swaps', S('converse') === 'If a number is even, then it is a multiple of 4.');
ok('inverse negates both', S('inverse') === 'If a number isn’t a multiple of 4, then it is odd.');
ok('contrapositive swaps and negates', S('contrapositive') === 'If a number is odd, then it isn’t a multiple of 4.');
ok('half: q → not p (one part negated, the common slip)', S('half') === 'If a number is even, then it isn’t a multiple of 4.');
ok('an unknown form throws', throws(() => L.form(c, 'obverse')));
ok('FORMS lists the four forms in order', L.FORMS.join() === 'conditional,converse,inverse,contrapositive');
ok('biconditional capitalises: “P if and only if q.”', L.biconditional(c) === 'A number is a multiple of 4 if and only if it is even.');
ok('the contrapositive of the contrapositive is the original', L.sentence(L.form(L.form(c, 'contrapositive'), 'contrapositive')) === S('conditional'));
ok('the converse of the inverse is the contrapositive', L.sentence(L.form(L.form(c, 'inverse'), 'converse')) === S('contrapositive'));

// ---- verdicts and truth over cases ----
ok('verdict: 8 fits, 3 is not applicable', L.verdict(c, 8) === 'fits' && L.verdict(c, 3) === 'not-applicable');
const conv = L.form(c, 'converse');
ok('verdict: 6 is a counterexample to the converse (even, not a multiple of 4)', L.verdict(conv, 6) === 'counterexample');
ok('counterexamples of the converse over 1–12: 2, 6, 10', L.counterexamples(conv, N).join() === '2,6,10');
ok('holdsOver: the conditional holds, the converse doesn’t', L.holdsOver(c, N) && !L.holdsOver(conv, N));
const fam = L.family(c, N);
ok('family: conditional and contrapositive true, converse and inverse false', fam.conditional && fam.contrapositive && !fam.converse && !fam.inverse, fam);
// Over every pair of these predicates, the contrapositive agrees with the original and the inverse with the converse.
const preds = [even, four, L.statement({ text: 'a number is over 6', neg: 'a number is 6 or less', test: n => n > 6 }), L.statement({ text: 'a number is prime', neg: 'a number isn’t prime', test: n => [2, 3, 5, 7, 11].includes(n) })];
let agree = true;
for (const p of preds) for (const q of preds) { const f = L.family(L.conditional(p, q), N); agree = agree && f.conditional === f.contrapositive && f.converse === f.inverse; }
ok('on all 16 ordered pairs: contrapositive ≡ original, inverse ≡ converse', agree);
ok('verdict needs a test on both parts', throws(() => L.verdict(L.conditional(L.statement({ text: 'p', neg: 'q' }), even), 2)));

// ---- purity and kit independence ----
const src = readFileSync(new URL('../learning-lab/lesson-kit/logic.js', import.meta.url), 'utf8');
ok('logic.js is pure: no DOM, no eval, no imports', !/document\.|window\.|\beval\(|new Function|^import /m.test(src));
ok('logic.js mentions no lab', !/center-line|center line|fennwick|rue okonjo|frame|dropout|gauge/i.test(src));

console.log(`\nlogic.js: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
