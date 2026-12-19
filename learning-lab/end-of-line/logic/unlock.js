// End of Line: "no number before its question" (spec B3, B7 #7). A bench may show a value only if no unanswered
// item on its list (model.js UNLOCK) asks for it: a reading whose value, in SI, falls inside the answer window of
// such an item shows "answer the question to unlock this reading" until that item is answered or its solution shown.
// Plain numbers (counts, percentages) are compared with number items only. Pure; no DOM.

import { unitOf, windowOf } from '../../lesson-kit/quantity.js';
import { UNLOCK } from './model.js';
import { QUESTIONS, GATES } from './questions.js';

export const LOCKED = 'answer the question to unlock this reading';
const siOf = (v, unit) => { const u = unitOf(unit); return u ? { si: v * u.factor, kind: u.kind } : null; };

// The id of the unanswered item a reading would give away, or null.
export function lockedBy(P, bench, value, unit) {
  for (const id of UNLOCK[bench] || []) {
    const q = QUESTIONS[id];
    if (!q || (P && P.done(id))) continue;
    if (!unit) { if (q.type === 'number' && Math.abs(value - q.answer) <= windowOf(q.answer) + 1e-12) return id; continue; }
    if (q.type !== 'quantity') continue;
    const k = unitOf(q.unit), r = siOf(value, unit);
    if (!k || !r || r.kind !== k.kind) continue;
    const keySi = q.answer * k.factor, win = windowOf(q.answer) * k.factor;
    if (Math.abs(r.si - keySi) <= win + Math.abs(keySi) * 1e-12) return id;
  }
  return null;
}
// The text to show: the reading, or the lock message.
export const reading = (P, bench, value, unit, text) => (lockedBy(P, bench, value, unit) ? LOCKED : text);
// A question waits for the items its prompt or hints quote (GATES): the ids still to do.
export const waitingFor = (P, id) => (GATES[id] || []).filter(x => !P.done(x));
