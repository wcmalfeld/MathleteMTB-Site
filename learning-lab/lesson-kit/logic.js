// Lesson kit: conditional statements over a set of cases (Geometry, reasoning
// and proof). Pure: no DOM, no eval.
//
// A statement is { text, neg, ref?, refNeg?, test? }:
//   text    the statement as a hypothesis ("a number is a multiple of 4")
//   neg     its negation as a hypothesis ("a number isn't a multiple of 4")
//   ref     the same idea as a conclusion, referring back ("it is a multiple of 4");
//           defaults to text
//   refNeg  the negation as a conclusion; defaults to neg
//   test    case -> bool, when the statement can be checked against data (optional)
//
//   statement({ text, neg, ref, refNeg, test })
//   not(s)                         the negated statement (its test negated too)
//   conditional(p, q)              p → q, as { p, q }
//   form(c, kind)                  'conditional' | 'converse' (q → p) | 'inverse' (not p → not q)
//                                  | 'contrapositive' (not q → not p) | 'half' (q → not p: one part negated, a common slip)
//   sentence(c)                    "If <p.text>, then <q.ref>."
//   biconditional(c)               "<P.text> if and only if <q.ref>."
//   verdict(c, x)                  'fits' | 'not-applicable' | 'counterexample' for one case
//   holdsOver(c, cases)            no case is a counterexample (true "in the data")
//   counterexamples(c, cases)      the cases that meet the hypothesis and fail the conclusion
//   family(c, cases)               { conditional, converse, inverse, contrapositive } truth over the cases
//   FORMS                          the four forms, in order

export const FORMS = ['conditional', 'converse', 'inverse', 'contrapositive'];

export function statement({ text, neg, ref, refNeg, test }) {
  if (!text || !neg) throw new Error('logic.js: a statement needs its text and its negation');
  return { text, neg, ref: ref || text, refNeg: refNeg || neg, test: typeof test === 'function' ? test : null };
}

export function not(s) {
  return { text: s.neg, neg: s.text, ref: s.refNeg, refNeg: s.ref, test: s.test ? x => !s.test(x) : null };
}

export const conditional = (p, q) => ({ p, q });

export function form(c, kind) {
  switch (kind) {
    case 'conditional': return conditional(c.p, c.q);
    case 'converse': return conditional(c.q, c.p);
    case 'inverse': return conditional(not(c.p), not(c.q));
    case 'contrapositive': return conditional(not(c.q), not(c.p));
    case 'half': return conditional(c.q, not(c.p));
    default: throw new Error('logic.js: unknown form ' + kind);
  }
}

const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
export const sentence = c => `If ${c.p.text}, then ${c.q.ref}.`;
export const biconditional = c => `${cap(c.p.text)} if and only if ${c.q.ref}.`;

function needTests(c) { if (!c.p.test || !c.q.test) throw new Error('logic.js: both parts need a test to check against cases'); }
export function verdict(c, x) {
  needTests(c);
  if (!c.p.test(x)) return 'not-applicable';
  return c.q.test(x) ? 'fits' : 'counterexample';
}
export const counterexamples = (c, cases) => cases.filter(x => verdict(c, x) === 'counterexample');
export const holdsOver = (c, cases) => counterexamples(c, cases).length === 0;
export const family = (c, cases) => Object.fromEntries(FORMS.map(k => [k, holdsOver(form(c, k), cases)]));
