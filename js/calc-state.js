// Mathlete calculator: the CalculatorState (product-specs/floatingCalculator.md §6, §7).
// Holds what the student has typed, the last answer, the angle mode and any error. It turns key
// presses into edits, the way a scientific calculator does. Pure, with no DOM, and unit-tested by
// scripts/test-calculator.mjs.
//
// The input is a list of pieces, one per key press ("7", "sin(", "√(", "²", "Ans", …). Backspace
// removes a whole piece, so “sin(” goes in one step. The pieces joined together are the expression the
// engine reads, and also what the display shows.
//
// After “=”, an operator carries on from the answer (Ans + …), while a number or function starts a new
// expression, as on most scientific calculators.

import { evaluate, formatNumber } from './calc-engine.js';

const DIGITS = '0123456789';
const BINARY = ['+', '−', '×', '÷', '^'];
const POSTFIX = ['²', '!', '%', '⁻¹'];
const FUNCS = { sin: 'sin(', cos: 'cos(', tan: 'tan(', asin: 'sin⁻¹(', acos: 'cos⁻¹(', atan: 'tan⁻¹(', log: 'log(', ln: 'ln(', sqrt: '√(' };
const MAX_PIECES = 160;
const PIECES = [...DIGITS, '.', ...BINARY, ...POSTFIX, '(', ')', 'π', 'e', 'Ans', ...Object.values(FUNCS)];   // every piece the input can hold
export const KEYS = [...DIGITS, '.', ...BINARY, ...POSTFIX, '(', ')', 'π', 'e', ...Object.keys(FUNCS), 'AC', 'DEL', '=', '±'];

export class CalcState {
  constructor(saved) {
    this.pieces = []; this.ans = null; this.result = null; this.error = null; this.done = false; this.mode = 'DEG';
    if (saved) this.restore(saved);
  }
  get expression() { return this.pieces.join(''); }

  // The live result: the value of what's typed so far, or null when it's incomplete or not valid yet.
  preview() {
    if (this.done || !this.pieces.length) return null;
    if (this.pieces.every(p => DIGITS.includes(p) || p === '.')) return null;   // a bare number previews as itself: no need
    const r = evaluate(this.expression, { mode: this.mode, ans: this.ans });
    return r.ok ? r.value : null;
  }

  // What the big display shows: { text, kind: 'result' | 'preview' | 'error' | 'empty' }.
  view() {
    if (this.error) return { text: this.error, kind: 'error' };
    if (this.done && this.result !== null) return { text: formatNumber(this.result), kind: 'result' };
    const p = this.preview();
    return p === null ? { text: this.pieces.length ? '' : '0', kind: 'empty' } : { text: formatNumber(p), kind: 'preview' };
  }

  setMode(mode) { if (mode === 'DEG' || mode === 'RAD') { this.mode = mode; this.error = null; } }

  // Apply one key. Returns 'evaluated' after a successful “=”, otherwise undefined.
  press(key) {
    if (!KEYS.includes(key)) return;
    if (key === 'AC') { this.pieces = []; this.result = null; this.error = null; this.done = false; return; }
    if (key === '=') return this.equals();
    if (key === 'DEL') {
      if (this.done) { this.done = false; this.result = null; }
      this.error = null; this.pieces.pop(); return;
    }
    this.error = null;
    if (this.done) {
      // carry on from the answer with an operator; otherwise start again
      this.done = false; this.result = null;
      if (BINARY.includes(key) || POSTFIX.includes(key)) this.pieces = ['Ans'];
      else if (key === '±') { this.pieces = ['−', 'Ans']; return; }
      else this.pieces = [];
    }
    if (this.pieces.length >= MAX_PIECES) { this.error = 'That expression is as long as it can be'; return; }
    if (key === '±') return this.toggleSign();
    if (key === '.') {
      const tail = this.trailingNumber();
      if (tail.some(p => p === '.')) return;                     // one decimal point per number
      if (!tail.length) this.pieces.push('0');
      this.pieces.push('.'); return;
    }
    if (FUNCS[key]) { this.pieces.push(FUNCS[key]); return; }
    if (BINARY.includes(key)) {
      const last = this.pieces[this.pieces.length - 1];
      if (BINARY.includes(last) && !(key === '−' && last !== '−')) this.pieces[this.pieces.length - 1] = key;   // replace an operator, but allow “× −”
      else if (!this.pieces.length && key !== '−') this.pieces.push(this.ans !== null ? 'Ans' : '0', key);   // “+ 5” on an empty display starts from the last answer, or 0
      else this.pieces.push(key);
      return;
    }
    this.pieces.push(key);
  }

  equals() {
    if (!this.pieces.length) return;
    const r = evaluate(this.expression, { mode: this.mode, ans: this.ans });
    if (!r.ok) { this.error = r.incomplete ? 'Finish the expression first' : r.error; return; }
    const open = this.pieces.join('').split('').filter(c => c === '(').length - this.pieces.join('').split('').filter(c => c === ')').length;
    for (let k = 0; k < open; k++) this.pieces.push(')');          // show the brackets the engine closed
    this.result = r.value; this.ans = r.value; this.done = true; this.error = null;
    return 'evaluated';
  }

  // The digits and point at the end of the input.
  trailingNumber() {
    const out = [];
    for (let k = this.pieces.length - 1; k >= 0 && (DIGITS.includes(this.pieces[k]) || this.pieces[k] === '.'); k--) out.unshift(this.pieces[k]);
    return out;
  }

  // ±: negate the number being typed (or the answer), and press again to undo.
  toggleSign() {
    const tail = this.trailingNumber(), at = this.pieces.length - tail.length;
    if (tail.length) {
      const before = this.pieces.slice(0, at);
      if (before.length >= 2 && before[before.length - 1] === '−' && before[before.length - 2] === '(') this.pieces = [...before.slice(0, -2), ...tail];   // (−5 → 5
      else this.pieces = [...before, '(', '−', ...tail];                                                                                                     // 5 → (−5
      return;
    }
    const last = this.pieces[this.pieces.length - 1];
    if (last === 'Ans' && this.pieces.length === 1) { this.pieces = ['−', 'Ans']; return; }
    if (last === '−' && (this.pieces.length === 1 || this.pieces[this.pieces.length - 2] === '(' || BINARY.includes(this.pieces[this.pieces.length - 2]))) { this.pieces.pop(); return; }
    this.pieces.push('(', '−');
  }

  snapshot() { return { pieces: this.pieces, ans: this.ans, result: this.result, error: this.error, done: this.done, mode: this.mode }; }
  restore(s) {
    if (!s || !Array.isArray(s.pieces)) return;
    const ok = x => x === null || (typeof x === 'number' && Number.isFinite(x));
    this.pieces = s.pieces.filter(p => PIECES.includes(p)).slice(0, MAX_PIECES);
    this.ans = ok(s.ans) ? s.ans : null; this.result = ok(s.result) ? s.result : null;
    this.done = !!s.done && this.result !== null; this.error = typeof s.error === 'string' ? s.error.slice(0, 120) : null;
    this.mode = s.mode === 'RAD' ? 'RAD' : 'DEG';
  }
}
