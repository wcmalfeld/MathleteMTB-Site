#!/usr/bin/env node
// Tests for the lesson kit's congruence statements and two-column proofs
// (learning-lab/lesson-kit/congruence.js) and their two question types in
// ask.js, independent of any lab.
//   node scripts/test-congruence.mjs   (add -v to list every check)
import { readFileSync } from 'node:fs';
const C = await import(new URL('../learning-lab/lesson-kit/congruence.js', import.meta.url));

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 400) : ''}`); };
const throws = f => { try { f(); return false; } catch { return true; } };

// ---- reading what students type ----
const forms = ['△ABC ≅ △DEF', 'ΔABC≅ΔDEF', 'triangle ABC ≅ triangle DEF', 'ABC=~DEF', 'abc ~= def', ' Abc  ≃  dEf ', 'ABC cong DEF', 'triangle abc is congruent to triangle def', '∆ABC ≅ ∆DEF'];
ok('parses △, Δ, ∆, “triangle” or nothing, with ≅, =~, ~=, ≃, cong or “is congruent to”, any spacing and case', forms.every(t => { const p = C.parseCongruence(t); return p.ok && p.left.join('') === 'ABC' && p.right.join('') === 'DEF'; }), forms.filter(t => !C.parseCongruence(t).ok));
ok('empty input is “empty”', C.parseCongruence('').empty && C.parseCongruence('   ').empty && C.parseCongruence(null).empty);
ok('unreadable: no ≅, two ≅, wrong letter counts, repeated letters, digits', ['ABC DEF', 'ABC ≅ DEF ≅ GHI', 'AB ≅ DEF', 'ABCD ≅ DEFG', 'AAB ≅ DEF', 'ABC ≅ DDF', 'AB1 ≅ DEF'].every(t => C.parseCongruence(t).unreadable));
ok('congruenceText writes △ABC ≅ △DEF', C.congruenceText('abc=~def') === '△ABC ≅ △DEF' && C.congruenceText('not one') === 'not one');

// ---- correspondence ----
ok('correspondence and pairs', JSON.stringify(C.correspondence('ABC≅DEF')) === '{"A":"D","B":"E","C":"F"}' && C.pairs('ABC≅DEF').join() === 'A-D,B-E,C-F');
const six = C.orders('ABC≅DEF');
ok('orders: six distinct statements, all the same correspondence', six.length === 6 && new Set(six).size === 6 && six.every(s => C.sameCorrespondence(s, 'ABC≅DEF')), six);
ok('either triangle may come first (△DEF ≅ △ABC)', C.sameCorrespondence('DEF≅ABC', 'ABC≅DEF') && C.sameCorrespondence('FDE≅CAB', 'ABC≅DEF'));
ok('a wrong matching isn’t the same (△ABC ≅ △DFE, △ABC ≅ △EDF)', !C.sameCorrespondence('ABC≅DFE', 'ABC≅DEF') && !C.sameCorrespondence('ABC≅EDF', 'ABC≅DEF'));
ok('letters swapped between triangles can’t pass (△ABF ≅ △DEC)', !C.sameCorrespondence('ABF≅DEC', 'ABC≅DEF'));
ok('a shared side: △HSL ≅ △HSR in all six orders, not △HSL ≅ △HRS', C.orders('HSL≅HSR').every(s => C.sameCorrespondence(s, 'HSL≅HSR')) && !C.sameCorrespondence('HSL≅HRS', 'HSL≅HSR'));
ok('partner: sides, angles and single vertices', C.partner('ABC≅DEF', 'BC') === 'EF' && C.partner('ABC≅DEF', '∠CAB') === '∠FDE' && C.partner('ABC≅EFD', 'C') === 'D');
ok('partner throws for a letter not in the first triangle', throws(() => C.partner('ABC≅DEF', 'DE')));
ok('mismatches names the wrong pairs', C.mismatches('ABC≅DFE', 'ABC≅DEF').join() === 'B ↔ F,C ↔ E');

// ---- checkCongruence (the 'congruence' question type) ----
const q = { answer: 'HSL≅HSR', traps: [{ value: 'HSL≅HRS', code: 'order-mismatch', message: 'trap' }, { value: 'HSL≅SHR', code: 'swapped', message: 't2' }], mismatchCode: 'order-mismatch' };
ok('accepts all six orders of the answer, both ways round', [...C.orders('HSL≅HSR'), ...C.orders('HSR≅HSL')].every(s => C.checkCongruence(q, s).correct));
ok('a trap returns its own code and message', (r => !r.correct && r.code === 'order-mismatch' && r.message === 'trap')(C.checkCongruence(q, '△HSL ≅ △HRS')) && C.checkCongruence(q, 'HSL =~ SHR').code === 'swapped');
ok('another wrong order gets the mismatch code and names the pairs', (r => !r.correct && r.code === 'order-mismatch' && /That matches/.test(r.message))(C.checkCongruence(q, 'HSL≅RSH')));
ok('other letters: “use the two triangles’ own letters”', (r => !r.correct && r.code === 'wrong' && /own letters/.test(r.message))(C.checkCongruence(q, 'ABC≅DEF')));
ok('empty and unreadable answers', C.checkCongruence(q, '').code === 'empty' && C.checkCongruence(q, 'HS ≅ HR').code === 'unreadable');

// ---- checkProof (the 'proof' question type) ----
const P = { defaultCode: 'wrong-property', defaultMessage: 'not that reason.', rows: [
  { statement: 'LM = MR', reason: 'Given' },
  { statement: 'MR = LM', reason: 'Symmetric Property', blank: 'reason', traps: { 'Transitive Property': ['symmetric-transitive', 'that chains three.'] } },
  { statement: 'LM = 74', reason: 'Given' },
  { statement: 'MR = 74', reason: 'Transitive Property', blank: 'reason', accept: ['Substitution Property'] }] };
ok('every blank right: correct', C.checkProof(P, { 1: 'Symmetric Property', 3: 'Transitive Property' }).correct);
ok('an accepted alternative is right', C.checkProof(P, { 1: 'Symmetric Property', 3: 'Substitution Property' }).correct);
ok('a blank left empty: “empty”', C.checkProof(P, { 1: 'Symmetric Property' }).code === 'empty' && C.checkProof(P, null).code === 'empty');
ok('a trap choice gives its code, with the statement number', (r => !r.correct && r.code === 'symmetric-transitive' && r.message === 'Statement 2: that chains three.' && r.rows.length === 2 && !r.rows[0].correct && r.rows[1].correct)(C.checkProof(P, { 1: 'Transitive Property', 3: 'Transitive Property' })));
ok('any other wrong choice gives the default code and message', (r => r.code === 'wrong-property' && r.message === 'Statement 4: not that reason.')(C.checkProof(P, { 1: 'Symmetric Property', 3: 'Reflexive Property' })));
const PS = { rows: [{ statement: 'LM = MR', reason: 'Given' }, { statement: 'LM + LM = LR', reason: 'Substitution Property', blank: 'statement' }] };
ok('a statement blank is checked against the statement', C.checkProof(PS, { 1: 'LM + LM = LR' }).correct && !C.checkProof(PS, { 1: 'LM = LR' }).correct && C.checkProof(PS, { 1: 'LM = LR' }).code === 'wrong');

// ---- purity, ask.js wiring and kit independence ----
const src = readFileSync(new URL('../learning-lab/lesson-kit/congruence.js', import.meta.url), 'utf8');
const ask = readFileSync(new URL('../learning-lab/lesson-kit/ask.js', import.meta.url), 'utf8');
ok('congruence.js is pure: no DOM, no eval, no imports', !/document\.|window\.|\beval\(|new Function|^import /m.test(src));
ok('ask.js grades the congruence and proof types with the kit checkers', /q\.type === 'congruence'\) return checkCongruence\(q, ans\)/.test(ask) && /q\.type === 'proof'\) return checkProof\(q, ans\)/.test(ask));
ok('ask.js gives every proof blank a labelled select of at least 44 px (by class) and shows the ≅ and △ keys for congruence', /ls-proof-select/.test(ask) && /'≅'/.test(ask) && /'△'/.test(ask));
ok('congruence.js and ask.js mention no lab', !/center-line|center line|fennwick|rue okonjo|dropout|gauge/i.test(src + ask));

console.log(`\ncongruence.js: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
