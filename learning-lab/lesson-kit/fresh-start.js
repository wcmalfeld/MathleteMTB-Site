// Lesson kit: "Fresh start", the button every lab shows in its top bar.
// After the student confirms, the lab clears everything it saved in this
// browser (answers, the hints and solutions seen, written work,
// experiments, settings, the final challenge) and opens again at its start
// page. Answers already sent to a signed-in student's account stay in its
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
  return `Fresh start for ${name}?\n\nThis clears ${clears || CLEARS} in this browser, and opens it again at the start.\n\nIf you’re signed in, answers already saved to your Mathlete account stay in its history.`;
}

export function confirmFreshStart({ name, clears, ask } = {}) {
  const q = freshStartQuestion(name || 'this lab', clears);
  const fn = ask || (typeof window !== 'undefined' && window.confirm ? m => window.confirm(m) : () => false);
  try { return !!fn(q); } catch (e) { return false; }
}
