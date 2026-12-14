// Lesson kit: "Fresh start", the button every lab shows in its top bar.
// After the student confirms, the lab clears everything it saved
// (answers, the hints and solutions seen, written work, experiments,
// settings, the final challenge), in this browser and, through the storage
// the host page passes, in the student's account; then it opens again at
// its start page. Answers already sent to a signed-in student's account stay in its
// history: the host page's onReset ends that session so the next answers
// start a new one.
//
// FRESH_START, FRESH_ICON           the button's label and its icon (↺)
// freshStartQuestion(name, clears)  the question the student is asked
// confirmFreshStart({ name, clears, ask })  -> true when the student agrees
//   ask defaults to window.confirm; tests pass their own.

export const FRESH_START = 'Fresh start';
export const FRESH_ICON = '↺';   // shown before the label, hidden from screen readers
export const CLEARS = 'every answer, hint and solution you’ve seen, your saved work and the final challenge';

export function freshStartQuestion(name, clears) {
  return `Fresh start for ${name}?\n\nThis clears ${clears || CLEARS}, here and (if you’re signed in) in your Mathlete account, and opens it again at the start.\n\nAnswers already saved to your account stay in its history.`;
}

export function confirmFreshStart({ name, clears, ask } = {}) {
  const q = freshStartQuestion(name || 'this lab', clears);
  const fn = ask || (typeof window !== 'undefined' && window.confirm ? m => window.confirm(m) : () => false);
  try { return !!fn(q); } catch (e) { return false; }
}
