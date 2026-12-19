// Plain names for the mistakes the kit's own checkers can recognise
// (validate.js, equation.js, expr.js, factor.js, interval.js, powers.js,
// scinot.js, quantity.js, points.js, line.js, stats.js), for when a
// lab's list doesn't name them itself. A lab's own name always wins.
//
// A host page can save the code of a wrong answer (the onAttempt record's
// code); these names, with each lab's own MISCONCEPTIONS, are what a person
// reads instead of the code (docs/MISTAKES.md).
//
// Codes that carry no reason ('correct', 'wrong', 'empty', 'unreadable',
// 'no-unit', 'missed', 'ok') are never saved, so they have no name here.
export const NO_REASON = ['correct', 'wrong', 'empty', 'unreadable', 'no-unit', 'missed', 'ok'];

export const KIT_MISTAKES = {
  'sign': 'A sign error',
  'wrong-unit': 'A unit of the wrong kind',
  // quantity.js's `only` option: explained and never counted or saved (ask.js), so this name is only a fallback
  'other-unit': 'Gave the answer in a unit other than the one asked for',
  'intercept': 'The right slope with the wrong intercept',
  'slope': 'The right intercept with the wrong slope',
  // Equations and inequalities, step by step (equation.js)
  'one-side': 'Did a step to one side of the equation only',
  'wrong-inverse': 'Used the wrong inverse operation',
  'divide-before-constant': 'Divided before undoing the added or subtracted number',
  'dividing-early': 'Undid a number before combining like terms',
  'skip-distribute': 'Divided before clearing the brackets',
  'distribute-partial': 'Multiplied only the first term in the brackets',
  'combine-unlike': 'Combined unlike terms',
  'no-flip': 'Didn’t reverse the inequality after multiplying or dividing by a negative',
  'direction': 'Pointed the inequality the wrong way',
  'open-closed': 'Included or left out the boundary value wrongly',
  // Order of operations (expr.js)
  'add-before-multiply': 'Added or subtracted before multiplying or dividing',
  'exponent-order': 'Left an exponent until after other operations',
  'left-to-right': 'Didn’t work left to right through operations of equal priority',
  'ignore-grouping': 'Worked outside the brackets before inside them',
  'fraction-bar': 'Divided before finishing the top or bottom of a fraction',
  'order': 'Worked a step out of order',
  // Intervals (interval.js)
  'all-reals': 'Allowed every number where the situation limits the values',
  'reversed-interval': 'Wrote an interval with its endpoints reversed',
  // Powers and scientific notation (powers.js, scinot.js)
  'coefficient': 'The right exponent with the wrong number in front',
  'exponent': 'The right number in front with the wrong exponent',
  'decimal-count': 'The right digits, but off by a power of ten',
  'exp-sign': 'The wrong sign on the power of ten',
  'not-normalized': 'Scientific notation with the number in front outside 1 to 10',
  'zero-zero': 'Wrote 0 to the power 0, which has no value',
  // Factoring (factor.js)
  'incomplete-gcf': 'Didn’t take out the greatest common factor',
  'not-fully-factored': 'Stopped before factoring completely',
  'middle-term': 'Factors with the right first and last terms but the wrong middle term',
  // Histogram bins (stats.js)
  'bin-backwards': 'A histogram bin that ends before it starts',
  'bin-gap': 'A gap between histogram bins',
  'bin-overlap': 'Histogram bins that overlap',
  'bin-unequal': 'Histogram bins of different widths',
  'bin-missing': 'Values left outside every histogram bin'
};
