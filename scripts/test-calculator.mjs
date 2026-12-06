// Unit tests for the floating calculator's engine and state (js/calc-engine.js, js/calc-state.js).
// Offline: no browser, no network.  node scripts/test-calculator.mjs
import { evaluate, formatNumber, speakExpression, tokenize } from '../js/calc-engine.js';
import { CalcState } from '../js/calc-state.js';
import { readFileSync } from 'node:fs';

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL', name, detail !== undefined ? JSON.stringify(detail) : ''); };
const val = (src, mode = 'DEG', ans = null) => { const r = evaluate(src, { mode, ans }); return r.ok ? r.value : r; };
const close = (a, b, rel = 1e-12) => typeof a === 'number' && Math.abs(a - b) <= rel * Math.max(1, Math.abs(b));
const eq = (src, want, mode) => { const v = val(src, mode); ok(`${src}${mode === 'RAD' ? ' (RAD)' : ''} = ${want}`, close(v, want), v); };
const err = (src, re, mode) => { const r = evaluate(src, { mode: mode || 'DEG' }); ok(`${src} → error ${re}`, !r.ok && re.test(r.error), r); };
// press keys one at a time; '|' separates
const keys = (st, seq) => { for (const k of seq.split('|')) st.press(k); return st; };

// ---- PRD §12 mathematical accuracy (shown at 12 significant digits)
const show = (src, mode) => { const v = val(src, mode); return typeof v === 'number' ? formatNumber(v) : v; };
for (const [src, want] of [['5 + 5', '10'], ['12 × 8', '96'], ['(12 + 8) × 3', '60'], ['√144', '12'], ['2^3', '8'], ['sin(30)', '0.5'], ['cos(60)', '0.5'],
  ['log(100)', '2'], ['ln(e)', '1'], ['5!', '120'], ['(12 × 4) + √144', '60']]) ok(`PRD: ${src} shows ${want}`, show(src) === want, show(src));

// ---- order of operations and the grammar
eq('2 + 3 × 4', 14); eq('(2 + 3) × 4', 20); eq('10 − 4 − 3', 3); eq('100 ÷ 10 ÷ 5', 2); eq('2^3^2', 512); eq('−2²', -4); eq('(−2)²', 4); eq('−2^2', -4);
eq('2^−1', 0.5); eq('3 × −2', -6); eq('3 − −2', 5); eq('6 ÷ 2(1 + 2)', 9); eq('2π', 2 * Math.PI); eq('3(4)', 12); eq('(2)(3)', 6); eq('2√9', 6); eq('2sin(30)', 1);
eq('5 + 5 × 2²', 25); eq('1 + 2 × 3^2 ÷ 6', 4); eq('.5 + 1.', 1.5); eq('0.1 + 0.2', 0.30000000000000004); ok('0.1 + 0.2 shows 0.3', show('0.1 + 0.2') === '0.3');
eq('(1 + 2', 3); eq('√(16', 4); eq('sin(30 + 60', 1); eq('2 × (3 + (4 × 5', 46);
eq('50%', 0.5); eq('200 × 15%', 30); eq('8⁻¹', 0.125); eq('2²⁻¹', 0.25); eq('3!²', 36); eq('(3!)!', 720); eq('0!', 1);
ok('Ans uses the last answer', val('Ans × 2', 'DEG', 21) === 42);
eq('6*7/2', 21); eq('9-4', 5);   // * / and a hyphen, as typed on a keyboard
eq('pi', Math.PI); eq('e^1', Math.E); eq('e²', Math.E ** 2); eq('√2 × √2', 2.0000000000000004);
eq('(−8)^(1 ÷ 3)', -2); eq('(−32)^0.2', -2); eq('2^0.5', Math.SQRT2);

// ---- trigonometry, both modes
eq('sin(90)', 1); eq('cos(90)', 0); eq('cos(180)', -1); eq('sin(180)', 0); eq('sin(360)', 0); eq('tan(45)', 1); eq('tan(135)', -1); eq('sin(−30)', -0.5); eq('sin(390)', 0.5);
eq('sin⁻¹(0.5)', 30); eq('cos⁻¹(0.5)', 60); eq('tan⁻¹(1)', 45); eq('cos⁻¹(−1)', 180); eq('sin⁻¹(1)', 90);
eq('sin(π ÷ 6)', 0.5, 'RAD'); eq('cos(π)', -1, 'RAD'); eq('tan(π ÷ 4)', 1, 'RAD'); eq('sin⁻¹(1)', Math.PI / 2, 'RAD'); eq('sin(30)', Math.sin(30), 'RAD');
ok('DEG and RAD give different results for sin(30)', val('sin(30)', 'DEG') !== val('sin(30)', 'RAD'));
eq('log(1000)', 3); eq('log(0.01)', -2); eq('ln(1)', 0); eq('ln(e²)', 2);

// ---- errors: helpful, never a misleading number
err('5 ÷ 0', /divide by zero/); err('0⁻¹', /divide by zero/); err('0^−1', /divide by zero/); err('0^0', /undefined/);
err('√(−4)', /square root of a negative/); err('log(0)', /positive/); err('log(−5)', /positive/); err('ln(0)', /positive/);
err('sin⁻¹(2)', /−1 to 1/); err('cos⁻¹(−1.5)', /−1 to 1/); err('tan(90)', /undefined/); err('tan(270)', /undefined/); err('tan(−90)', /undefined/); err('tan(π ÷ 2)', /undefined/, 'RAD');
err('3.5!', /whole number/); err('(−3)!', /whole number/); err('171!', /Too large/); err('10^400', /Too large/); err('(−8)^0.5', /No real result/);
err('5 +', /Finish/); err('×5', /missing/); err('2)', /brackets/); err('()', /missing|Finish|brackets/); err('Ans + 1', /no answer/); err('5 $ 3', /understands/); err('2^', /Finish/);
ok('an incomplete expression is flagged as incomplete (no error while typing)', evaluate('5 +').incomplete === true && evaluate('5 ÷ 0').incomplete === false);
ok('huge and tiny numbers: 170! is shown in scientific notation', /× 10³⁰⁶$/.test(show('170!')), show('170!'));
ok('the tokenizer rejects letters it doesn’t know (no code can run)', !evaluate('alert(1)').ok && !evaluate('constructor').ok);
ok('very deep nesting fails safely', evaluate('('.repeat(5000) + '1').ok === true || /too long/.test(evaluate('('.repeat(5000) + '1').error));

// ---- formatting (display only; the value is unchanged)
for (const [v, s] of [[0, '0'], [-0, '0'], [60, '60'], [-4, '−4'], [0.5, '0.5'], [1 / 3, '0.333333333333'], [2 / 3, '0.666666666667'], [123456789012, '123456789012'],
  [1234567890123, '1.23456789012 × 10¹²'], [1e-7, '1 × 10⁻⁷'], [0.000123, '0.000123'], [-2.5e15, '−2.5 × 10¹⁵'], [Math.PI, '3.14159265359'], [1e21, '1 × 10²¹'], [9999999999.99, '9999999999.99'], [99999999999.99, '100000000000']])
  ok(`format ${v} → ${s}`, formatNumber(v) === s, formatNumber(v));
ok('format keeps the value: 1/3 stays full precision in the engine', val('1 ÷ 3 × 3') === 1);
ok('spoken form', speakExpression('sin⁻¹(0.5) + √144 × 2²') === 'inverse sine open bracket 0.5 close bracket plus square root of 144 times 2 squared', speakExpression('sin⁻¹(0.5) + √144 × 2²'));
ok('spoken scientific notation', speakExpression('1.5 × 10¹⁵') === '1.5 times 10 to the power 15' && speakExpression('−2 × 10⁻⁷') === 'minus 2 times 10 to the power minus 7', [speakExpression('1.5 × 10¹⁵'), speakExpression('−2 × 10⁻⁷')]);
ok('tokens: sin⁻¹ is one function token, ⁻¹ alone is the reciprocal', tokenize('sin⁻¹(1)⁻¹').map(t => t.v || t.t).join(' ') === 'sin⁻¹ ( 1 ) ⁻¹');

// ---- the state: typing, editing, Ans, ±, preservation
{ const s = keys(new CalcState(), '(|1|2|×|4|)|+|sqrt|1|4|4|)'); ok('state: the PRD example builds the expression it shows', s.expression === '(12×4)+√(144)', s.expression);
  ok('state: live preview while typing', s.view().kind === 'preview' && s.view().text === '60', s.view());
  ok('state: = shows the result', s.press('=') === 'evaluated' && s.view().text === '60' && s.view().kind === 'result' && s.ans === 60); }
{ const s = keys(new CalcState(), '1|2|×|8|='); keys(s, '+|4'); ok('state: an operator after = continues from Ans', s.expression === 'Ans+4' && s.view().text === '100', [s.expression, s.view()]);
  keys(s, '=|7'); ok('state: a digit after = starts a new expression', s.expression === '7', s.expression); }
{ const s = keys(new CalcState(), 'sin|3|0|DEL|DEL|DEL'); ok('state: backspace removes a whole function piece', s.expression === '', s.expression); }
{ const s = keys(new CalcState(), '5|.|.|2'); ok('state: one decimal point per number', s.expression === '5.2', s.expression);
  keys(s, '+|.|5'); ok('state: a leading point gets a 0', s.expression === '5.2+0.5', s.expression); }
{ const s = keys(new CalcState(), '7|±'); ok('state: ± makes the number negative', s.expression === '(−7' && s.view().text === '−7', [s.expression, s.view()]);
  keys(s, '±'); ok('state: ± again undoes it', s.expression === '7', s.expression);
  keys(s, '×|±|3|='); ok('state: ± after an operator types a negative number', s.view().text === '−21', [s.expression, s.view()]);
  keys(s, '±'); ok('state: ± after = negates the answer', s.expression === '−Ans' && s.view().text === '21', [s.expression, s.view()]); }
{ const s = keys(new CalcState(), '5|×|+'); ok('state: a second operator replaces the first', s.expression === '5+', s.expression);
  keys(new CalcState(), '5|×|−'); const t = keys(new CalcState(), '5|×|−|2'); ok('state: × − keeps both (a negative number)', t.expression === '5×−2' && t.view().text === '−10', t.expression); }
{ const s = keys(new CalcState(), '5|÷|0|='); ok('state: an error is shown, not a number', s.view().kind === 'error' && /divide by zero/.test(s.view().text) && s.done === false, s.view());
  keys(s, 'DEL|2|='); ok('state: fixing the input clears the error', s.view().text === '2.5', s.view()); }
{ const s = keys(new CalcState(), '5|+|='); ok('state: = on an incomplete expression asks to finish it', s.view().kind === 'error' && /Finish/.test(s.view().text), s.view()); }
{ const s = keys(new CalcState(), '(|2|+|3|='); ok('state: = closes the brackets it auto-closed, in the display', s.expression === '(2+3)' && s.view().text === '5', s.expression); }
{ const s = keys(new CalcState(), 'sin|3|0|)'); s.setMode('RAD'); ok('state: switching to RAD changes the preview', s.view().text === formatNumber(Math.sin(30)), s.view());
  s.setMode('DEG'); s.setMode('GRAD'); ok('state: only DEG and RAD are modes', s.mode === 'DEG'); }
{ const s = keys(new CalcState(), '2|^|1|0|='); const saved = JSON.parse(JSON.stringify(s.snapshot())); const r = new CalcState(saved);
  ok('state: a snapshot restores the expression, result, answer and mode', r.expression === '2^10' && r.view().text === '1024' && r.ans === 1024 && r.mode === 'DEG', r.snapshot());
  const bad = new CalcState({ pieces: ['1', 'alert(', '<img>', '+', '2'], ans: 'x', result: Infinity, mode: 'GRAD', error: 5 });
  ok('state: restoring ignores anything that isn’t a calculator piece', bad.expression === '1+2' && bad.ans === null && bad.result === null && bad.mode === 'DEG' && bad.error === null, bad.snapshot()); }
{ const s = new CalcState(); keys(s, 'AC|+|2'); ok('state: an operator on an empty display starts from 0', s.expression === '0+2', s.expression);
  keys(s, '=|AC|×|3'); ok('state: after AC, an operator starts from the last answer', s.expression === 'Ans×3' && s.view().text === '6', s.expression); }
{ const s = new CalcState(); for (let k = 0; k < 200; k++) s.press('9'); ok('state: the input has a length limit', s.pieces.length === 160 && /long/.test(s.view().text), s.pieces.length); }
{ const s = keys(new CalcState(), 'x|y|eval|1'); ok('state: unknown keys do nothing', s.expression === '1', s.expression); }

// ---- safety: no eval anywhere in the calculator
const src = ['js/calc-engine.js', 'js/calc-state.js', 'js/calculator.js'].map(f => { try { return readFileSync(new URL('../' + f, import.meta.url), 'utf8'); } catch { return ''; } }).join('\n');
ok('no eval(), new Function() or Function() in the calculator', !/\beval\s*\(|new\s+Function\s*\(|[^.\w]Function\s*\(/.test(src.replace(/\/\/.*$/gm, '')));

console.log(`${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
