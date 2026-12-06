// Mathlete calculator: the CalculatorEngine (product-specs/floatingCalculator.md §6).
// Parses and evaluates what the student typed. Recursive descent over tokens, so there's no eval and
// no new Function, and nothing typed can run as code. Pure functions with no DOM, unit-tested by
// scripts/test-calculator.mjs.
//
// Grammar, loosest to tightest:
//   sum      := product (('+' | '−') product)*
//   product  := signed (('×' | '÷') signed | implicit power)*   e.g. 2π, 3(4), 2√9, 2sin(30)
//   signed   := ('−' | '+') signed | power                      so −2² = −4
//   power    := postfix ('^' signed)?                           right-associative: 2^3^2 = 2^9
//   postfix  := primary ('!' | '²' | '%' | '⁻¹')*               % divides by 100; ⁻¹ is the reciprocal
//   primary  := number | Ans | π | e | '(' sum ')' | fn '(' sum ')' | fn postfix | '√' postfix
//   fn       := sin cos tan sin⁻¹ cos⁻¹ tan⁻¹ log ln
// Missing closing brackets at the end are closed automatically, as most scientific calculators do.
//
// Numbers are IEEE doubles. Trigonometry and inverse trigonometry snap their result to 15 significant
// digits, so sin 30° is 0.5 and cos 90° is 0 rather than 6e-17. Everything else keeps full precision
// until it's formatted for display (formatNumber, 12 significant digits).

export class CalcError extends Error {
  constructor(message, incomplete = false) { super(message); this.incomplete = incomplete; }
}

const FUNCS = ['sin⁻¹', 'cos⁻¹', 'tan⁻¹', 'sin', 'cos', 'tan', 'log', 'ln', 'asin', 'acos', 'atan'];
const ALIAS = { '-': '−', '*': '×', '/': '÷', asin: 'sin⁻¹', acos: 'cos⁻¹', atan: 'tan⁻¹', pi: 'π' };
const SINGLE = ['+', '−', '-', '×', '*', '÷', '/', '^', '(', ')', '!', '²', '%', '√', 'π', 'e'];

// Split the input into tokens: { t: 'num', v } | { t: 'op', v } | { t: 'fn', v } | { t: 'ans' }.
export function tokenize(src) {
  const out = []; let i = 0;
  const s = String(src).replace(/\s+/g, '');
  while (i < s.length) {
    const rest = s.slice(i);
    const num = /^(\d+\.?\d*|\.\d+)/.exec(rest);
    if (num) { out.push({ t: 'num', v: Number(num[1]) }); i += num[1].length; continue; }
    if (rest.startsWith('Ans')) { out.push({ t: 'ans' }); i += 3; continue; }
    if (rest.startsWith('⁻¹')) { out.push({ t: 'op', v: '⁻¹' }); i += 2; continue; }
    const fn = FUNCS.find(f => rest.startsWith(f));
    if (fn) { out.push({ t: 'fn', v: ALIAS[fn] || fn }); i += fn.length; continue; }
    if (rest.startsWith('pi')) { out.push({ t: 'op', v: 'π' }); i += 2; continue; }
    if (SINGLE.includes(s[i])) { out.push({ t: 'op', v: ALIAS[s[i]] || s[i] }); i += 1; continue; }
    throw new CalcError(`“${s[i]}” isn’t something the calculator understands`);
  }
  return out;
}

// Round to 15 significant digits, and send anything smaller than 1e-15 to 0: for trig results only.
const snap = v => (Math.abs(v) < 1e-15 ? 0 : Number(v.toPrecision(15)));
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new CalcError('Factorial needs a whole number (0, 1, 2, …)');
  if (n > 170) throw new CalcError('Too large to show: n! is only shown up to 170!');
  let r = 1; for (let k = 2; k <= n; k++) r *= k;
  return r;
}

function power(b, x) {
  if (b === 0 && x === 0) throw new CalcError('0⁰ is undefined');
  if (b === 0 && x < 0) throw new CalcError('Can’t divide by zero');
  if (b < 0 && !Number.isInteger(x)) {
    // A real odd root of a negative number, such as (−8)^(1/3) = −2, is allowed; anything else has no real value.
    const r = 1 / x, n = Math.round(r);
    if (near(r, n) && Math.abs(n) % 2 === 1) return -Math.pow(-b, x);
    throw new CalcError('No real result: a negative number to a fractional power');
  }
  return Math.pow(b, x);
}

function applyFn(fn, v, mode) {
  const deg = mode === 'DEG', toRad = a => (deg ? (a % 360) * Math.PI / 180 : a), fromRad = a => (deg ? a * 180 / Math.PI : a);
  switch (fn) {
    case 'sin': return snap(Math.sin(toRad(v)));
    case 'cos': return snap(Math.cos(toRad(v)));
    case 'tan': {
      const undefinedHere = deg ? near(((v % 180) + 180) % 180, 90) : Math.abs(Math.cos(v)) < 1e-12;
      if (undefinedHere) throw new CalcError(deg ? 'tan is undefined at 90° (and every 180° from there)' : 'tan is undefined at π/2 (and every π from there)');
      return snap(Math.tan(toRad(v)));
    }
    case 'sin⁻¹': case 'cos⁻¹': {
      if (Math.abs(v) > 1 + 1e-12) throw new CalcError(`${fn} needs a value from −1 to 1`);
      const c = Math.max(-1, Math.min(1, v));
      return snap(fromRad(fn === 'sin⁻¹' ? Math.asin(c) : Math.acos(c)));
    }
    case 'tan⁻¹': return snap(fromRad(Math.atan(v)));
    case 'log': if (v <= 0) throw new CalcError('log needs a positive number'); return snap(Math.log10(v));
    case 'ln': if (v <= 0) throw new CalcError('ln needs a positive number'); return Math.log(v);
  }
  throw new CalcError('Unknown function');
}

// Evaluate the tokens. ans is the last answer (for “Ans”), mode is 'DEG' or 'RAD'.
function parse(tokens, { mode = 'DEG', ans = null } = {}) {
  let i = 0;
  const peek = () => tokens[i], is = v => tokens[i] && tokens[i].t === 'op' && tokens[i].v === v;
  const startsOperand = tk => tk && (tk.t === 'num' || tk.t === 'ans' || tk.t === 'fn' || (tk.t === 'op' && ['(', 'π', 'e', '√'].includes(tk.v)));
  const closeParen = () => {
    if (is(')')) { i++; return; }
    if (i >= tokens.length) return;                        // a bracket left open at the end: close it
    throw new CalcError('Check the brackets');
  };
  function sum() {
    let v = product();
    while (is('+') || is('−')) { const op = tokens[i++].v; const r = product(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  function product() {
    let v = signed();
    for (;;) {
      if (is('×')) { i++; v *= signed(); }
      else if (is('÷')) { i++; const r = signed(); if (r === 0) throw new CalcError('Can’t divide by zero'); v /= r; }
      else if (startsOperand(peek())) v *= powerLevel();        // implicit multiplication: 2π, 3(4)
      else return v;
    }
  }
  function signed() {
    if (is('−')) { i++; return -signed(); }
    if (is('+')) { i++; return signed(); }
    return powerLevel();
  }
  function powerLevel() {
    const b = postfix();
    if (is('^')) { i++; if (i >= tokens.length) throw new CalcError('Finish the power', true); return power(b, signed()); }
    return b;
  }
  function postfix() {
    let v = primary();
    for (;;) {
      if (is('!')) { i++; v = factorial(v); }
      else if (is('²')) { i++; v = v * v; }
      else if (is('%')) { i++; v = v / 100; }
      else if (is('⁻¹')) { i++; if (v === 0) throw new CalcError('Can’t divide by zero'); v = 1 / v; }
      else return v;
    }
  }
  function primary() {
    const tk = peek();
    if (!tk) throw new CalcError('Finish the expression', true);
    i++;
    if (tk.t === 'num') return tk.v;
    if (tk.t === 'ans') { if (ans === null || ans === undefined) throw new CalcError('There’s no answer yet'); return ans; }
    if (tk.t === 'fn') {
      if (is('(')) { i++; if (i >= tokens.length) throw new CalcError('Finish the expression', true); const v = sum(); closeParen(); return applyFn(tk.v, v, mode); }
      return applyFn(tk.v, postfix(), mode);
    }
    if (tk.v === '(') { if (i >= tokens.length) throw new CalcError('Finish the expression', true); const v = sum(); closeParen(); return v; }
    if (tk.v === 'π') return Math.PI;
    if (tk.v === 'e') return Math.E;
    if (tk.v === '√') { const v = postfix(); if (v < 0) throw new CalcError('No real square root of a negative number'); return Math.sqrt(v); }
    throw new CalcError(tk.v === ')' ? 'Check the brackets' : `Something’s missing before “${tk.v}”`, false);
  }
  if (!tokens.length) throw new CalcError('Nothing to calculate', true);
  const v = sum();
  if (i < tokens.length) throw new CalcError(is(')') ? 'Check the brackets' : 'Check the expression');
  return v;
}

// evaluate('(12 × 4) + √144') → { ok: true, value: 60 } or { ok: false, error, incomplete }
export function evaluate(src, opts = {}) {
  try {
    const value = parse(tokenize(src), opts);
    if (Number.isNaN(value)) return { ok: false, error: 'Not a real number', incomplete: false };
    if (!Number.isFinite(value)) return { ok: false, error: 'Too large to show', incomplete: false };
    return { ok: true, value: Object.is(value, -0) ? 0 : value };
  } catch (e) {
    if (e instanceof CalcError) return { ok: false, error: e.message, incomplete: e.incomplete };
    if (e instanceof RangeError) return { ok: false, error: 'That expression is too long', incomplete: false };   // very deep nesting
    throw e;
  }
}

const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
// For display: up to 12 significant digits, trailing zeros removed, a true minus sign, and scientific
// notation (1.5 × 10¹⁵) beyond 10¹² or below 10⁻⁶. The value itself is never changed.
export function formatNumber(v, digits = 12) {
  if (!Number.isFinite(v)) return String(v);
  if (v === 0) return '0';
  const n = Number(v.toPrecision(digits)), a = Math.abs(n), sign = n < 0 ? '−' : '';
  if (a >= 1e12 || a < 1e-6) {
    const [m, ex] = a.toExponential(digits - 1).split('e');
    const mant = m.includes('.') ? m.replace(/0+$/, '').replace(/\.$/, '') : m;
    const exp = String(Number(ex)).split('').map(c => SUP[c]).join('');
    return `${sign}${mant} × 10${exp}`;
  }
  const decimals = Math.max(0, Math.min(20, digits - 1 - Math.floor(Math.log10(a))));
  let s = a.toFixed(decimals);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  return sign + s;
}

// The same expression in words, for screen readers.
const WORDS = { 'sin⁻¹': 'inverse sine', 'cos⁻¹': 'inverse cosine', 'tan⁻¹': 'inverse tangent', sin: 'sine', cos: 'cosine', tan: 'tangent', log: 'log', ln: 'natural log',
  Ans: 'answer', '⁻¹': 'reciprocal', '√': 'square root of', '²': 'squared', '^': 'to the power', '!': 'factorial', '×': 'times', '÷': 'divided by', '+': 'plus',
  '−': 'minus', '-': 'minus', '%': 'percent', 'π': 'pi', '(': 'open bracket', ')': 'close bracket' };
const UNSUP = Object.fromEntries(Object.entries(SUP).map(([k, v]) => [v, k]));
export function speakExpression(src) {
  return String(src)
    .replace(/ × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, p) => ' times 10 to the power ' + p.split('').map(c => UNSUP[c]).join('').replace('-', 'minus ') + ' ')
    .replace(/sin⁻¹|cos⁻¹|tan⁻¹|sin|cos|tan|log|ln|Ans|⁻¹|[√²^!×÷+−\-%π()]/g, m => ' ' + WORDS[m] + ' ')   // one pass, so no word is replaced twice
    .replace(/\s+/g, ' ').trim();
}
