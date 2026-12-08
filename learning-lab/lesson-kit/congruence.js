// Lesson kit: triangle congruence statements and their correspondence, and
// two-column proofs with blanks (Geometry, reasoning and proof). Pure: no DOM,
// no eval.
//
// "△ABC ≅ △DEF" matches A with D, B with E and C with F. The same congruence
// can be written in six vertex orders (△BCA ≅ △EFD …) or with the triangles
// swapped; all of them are the same statement, so a statement is right when
// its set of matched pairs is the expected one.
//
//   parseCongruence(text)          "△ABC ≅ △DEF", "triangle ABC ≅ triangle DEF", "ABC=~DEF", "abc ~= def"
//                                  -> { ok: true, left: ['A','B','C'], right: ['D','E','F'] } or { ok: false, empty | unreadable }
//   congruenceText(stmt)           '△ABC ≅ △DEF' (stmt: a parsed statement or text)
//   correspondence(stmt)           { A: 'D', B: 'E', C: 'F' }
//   pairs(stmt)                    ['A-D', 'B-E', 'C-F'] sorted, the order-free form
//   sameCorrespondence(a, b)       the same matching (any order, either triangle first)
//   orders(stmt)                   the six statements in vertex order for the same matching
//   partner(stmt, part)            the corresponding part: 'SL' -> 'SR', '∠HLS' -> '∠HRS', 'C' -> 'D'
//   mismatches(stmt, expected)     the pairs a written statement gets wrong, e.g. ['S ↔ R', 'L ↔ S']
//   checkCongruence(q, raw)        q: { answer, traps?: [{ value, code, message }], letters?, mismatchCode? }
//                                  -> { correct, code, message }
//   checkProof(q, answers)         q.rows: [{ statement, reason, blank?: 'reason' | 'statement', accept?: [..], traps?: { choice: [code, message] } }]
//                                  answers: { rowIndex: choice } -> { correct, code, message, rows: [{ i, correct, code, message, empty }] }

const SEP = /≅|=~|~=|≃|\bcong\b|\bis congruent to\b/i;

export function parseCongruence(text) {
  const raw = String(text == null ? '' : text).trim();
  if (!raw) return { ok: false, empty: true };
  const parts = raw.split(SEP);
  if (parts.length !== 2) return { ok: false, unreadable: true };
  const side = s => s.replace(/triangles?|tri\b|[△Δ∆]/gi, '').replace(/[\s.,]/g, '').toUpperCase();
  const [a, b] = parts.map(side);
  if (!/^[A-Z]{3}$/.test(a) || !/^[A-Z]{3}$/.test(b)) return { ok: false, unreadable: true };
  if (new Set(a).size !== 3 || new Set(b).size !== 3) return { ok: false, unreadable: true };
  return { ok: true, left: [...a], right: [...b] };
}
const asStmt = s => (typeof s === 'string' ? parseCongruence(s) : s);
export function congruenceText(s) { const x = asStmt(s); return x && x.ok ? `△${x.left.join('')} ≅ △${x.right.join('')}` : String(s); }
export function correspondence(s) { const x = asStmt(s); return Object.fromEntries(x.left.map((v, i) => [v, x.right[i]])); }
export function pairs(s) { const x = asStmt(s); return x.left.map((v, i) => [v, x.right[i]]).map(p => (p[0] <= p[1] ? p : [p[1], p[0]]).join('-')).sort(); }
export function sameCorrespondence(a, b) { const x = asStmt(a), y = asStmt(b); return !!(x && y && x.ok && y.ok) && pairs(x).join() === pairs(y).join() && new Set([...x.left]).size === 3 && sameSets(x, y); }
// Same two triangles (either side), so a swap of letters between triangles can't pass.
function sameSets(x, y) { const k = s => [s.left.slice().sort().join(''), s.right.slice().sort().join('')]; const [a1, a2] = k(x), [b1, b2] = k(y); return (a1 === b1 && a2 === b2) || (a1 === b2 && a2 === b1); }
export function orders(s) {
  const x = asStmt(s);
  return [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => `△${p.map(i => x.left[i]).join('')} ≅ △${p.map(i => x.right[i]).join('')}`);
}
export function partner(s, part) {
  const m = correspondence(s), angle = /^∠/.test(part), letters = part.replace(/^∠/, '');
  const out = [...letters].map(v => { if (!(v in m)) throw new Error('congruence.js: ' + v + ' is not a vertex of the first triangle'); return m[v]; }).join('');
  return (angle ? '∠' : '') + out;
}
export function mismatches(s, expected) {
  const x = asStmt(s), want = new Set(pairs(expected));
  return x.left.map((v, i) => [v, x.right[i]]).filter(p => !want.has((p[0] <= p[1] ? p : [p[1], p[0]]).join('-'))).map(([a, b]) => `${a} ↔ ${b}`);
}

export function checkCongruence(q, raw) {
  const x = parseCongruence(raw);
  if (x.empty) return { correct: false, code: 'empty', message: 'Write the congruence statement first.' };
  if (!x.ok) return { correct: false, code: 'unreadable', message: 'Write it like △ABC ≅ △DEF: three letters for each triangle, with ≅ (or =~) between them.' };
  if (sameCorrespondence(x, q.answer)) return { correct: true, code: 'correct' };
  for (const t of q.traps || []) if (sameCorrespondence(x, t.value)) return { correct: false, code: t.code, message: t.message };
  const want = asStmt(q.answer), letters = new Set([...want.left, ...want.right]);
  if (![...x.left, ...x.right].every(v => letters.has(v)) || !sameSets(x, want)) return { correct: false, code: 'wrong', message: `Use the two triangles’ own letters: △${want.left.join('')} and △${want.right.join('')}, in some order.` };
  const bad = mismatches(x, want);
  return { correct: false, code: q.mismatchCode || 'wrong', message: `That matches ${bad.join(' and ')}. Partners go in the same position in both names.` };
}

export function checkProof(q, answers) {
  const a = answers || {};
  const rows = q.rows.map((r, i) => {
    if (!r.blank) return null;
    const got = a[i];
    if (got === undefined || got === null || got === '') return { i, correct: false, empty: true, code: 'empty' };
    const want = r.blank === 'statement' ? r.statement : r.reason;
    if (got === want || (r.accept || []).includes(got)) return { i, correct: true, code: 'correct' };
    const t = (r.traps || {})[got];
    return { i, correct: false, code: t ? t[0] : (q.defaultCode || 'wrong'), message: t ? t[1] : (q.defaultMessage || null) };
  }).filter(Boolean);
  if (rows.some(r => r.empty)) return { correct: false, code: 'empty', message: 'Choose an entry for every blank first.', rows };
  const wrong = rows.filter(r => !r.correct);
  if (!wrong.length) return { correct: true, code: 'correct', message: null, rows };
  const first = wrong[0];
  return { correct: false, code: first.code, message: `Statement ${first.i + 1}: ${first.message || 'that reason doesn’t justify this step.'}`, rows };
}
