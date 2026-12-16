// Newton’s Laws lesson: reading and checking answers. Deterministic, no AI grading.
// Physics answers are decimals, so each has a stated tolerance (enough for
// ordinary rounding). Wrong answers are matched against anticipated
// mistakes ("traps") so the feedback can name the idea that went wrong.

const close = (a, b, tol) => Math.abs(a - b) <= tol;

// 3, -3, −3, 9.19, .5, 1,000, 3/4, square roots: 8√2, √80, 12/√2 (also sqrt(80)), and multiples of π:
// 738π, 738 pi, 738*π, π, −π, 45π/2 (read as their value, so a π form is right exactly when its value is).
// Returns { ok, value } or { ok: false, empty|unreadable }.
export function parseNumber(raw) {
  const s = String(raw == null ? '' : raw).trim().replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/,(?=\d{3}(\D|$))/g, '').replace(/,/g, '.')
    .replace(/(°|deg|degrees|m\/s²|m\/s\^2|m\/s|ms-2|km\/h|kmh|kph|kwh|wh|%|percent|mm|km|m|min|mins|minutes|n|newtons?|×|x|times|ft|feet|foot|in|inches|cm²|cm2|sqcm|cm)$/i, '');
  if (!s) return { ok: false, empty: true };
  const num = t => /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : NaN;
  const pi = s.replace(/pi/gi, 'π').match(/^([+-]?(?:\d+\.?\d*|\.\d+)?)[*×·]?π(?:\/(\d+\.?\d*))?$/);
  if (pi) {
    const c = pi[1] === '' || pi[1] === '+' ? 1 : pi[1] === '-' ? -1 : num(pi[1]), d = pi[2] ? num(pi[2]) : 1;
    const v = d ? c * Math.PI / d : NaN;
    return isFinite(v) ? { ok: true, value: v } : { ok: false, unreadable: true };
  }
  const root = s.replace(/sqrt/gi, '√').match(/^([+-]?(?:\d+\.?\d*|\.\d+)?)(\/)?\*?√\(?(\d+\.?\d*)\)?$/);
  if (root) {
    const r = Math.sqrt(num(root[3])), c = root[1] === '' || root[1] === '+' ? 1 : root[1] === '-' ? -1 : num(root[1]);
    const v = root[2] ? (root[1] === '' ? NaN : c / r) : c * r;
    return isFinite(v) ? { ok: true, value: v } : { ok: false, unreadable: true };
  }
  const m = s.match(/^([+-]?)\(?([+-]?[\d.]+)\/([\d.]+)\)?$/);
  let v;
  if (m) { const n = num(m[2]), d = num(m[3]); if (!isFinite(n) || !isFinite(d) || d === 0) return { ok: false, unreadable: true }; v = (m[1] === '-' ? -1 : 1) * n / d; }
  else v = num(s);
  return isFinite(v) ? { ok: true, value: v } : { ok: false, unreadable: true };
}

// A trap matches when the answer is within 1.5% of it (at least 0.01), or within its own tolerance when it has one.
const trapTol = v => Math.max(0.01, Math.abs(v) * 0.015);

// spec = { answer, tolerance, traps?: [{ value, code, message, tolerance? }] }
export function checkNumber(spec, raw) {
  let p = parseNumber(raw);
  // A trailing word that is the question's own unit ("102 passes", "3 day") is read as the number.
  if (!p.ok && !p.empty && spec.unit && /^[a-z]+$/i.test(spec.unit)) {
    const m = String(raw).trim().match(new RegExp(`^(.*?)\\s*${spec.unit.replace(/s$/i, '')}s?$`, 'i'));
    if (m) p = parseNumber(m[1]);
  }
  if (p.empty) return { correct: false, code: 'empty', message: 'Type an answer first.' };
  // π is mentioned only when the student tried to type it.
  if (!p.ok) return { correct: false, code: 'unreadable', message: /π|\bpi\b|\dpi/i.test(String(raw)) ? 'Enter a number like 9.2, 41.4 or 1000, or a multiple of π, like 738π.' : 'Enter a number like 9.2, 41.4 or 1000.' };
  const tol = spec.tolerance === undefined ? 1e-9 : spec.tolerance;
  if (close(p.value, spec.answer, tol)) return { correct: true, code: 'correct', value: p.value };
  for (const t of spec.traps || []) if (close(p.value, t.value, t.tolerance === undefined ? trapTol(t.value) : t.tolerance) && !close(t.value, spec.answer, tol)) return { correct: false, code: t.code, message: t.message, value: p.value };
  if (spec.answer !== 0 && close(p.value, -spec.answer, tol)) return { correct: false, code: 'sign', message: 'Right size, wrong sign.', value: p.value };
  const near = Math.abs(p.value - spec.answer) <= Math.max(tol * 4, Math.abs(spec.answer) * 0.03);
  return { correct: false, code: 'wrong', message: near ? 'Close. Check your rounding, or carry more decimal places through.' : null, value: p.value };
}

// Several numbers. fields: [{ id, label, answer, tolerance, traps }]
// comboTraps (optional): [{ values: { fieldId: number, … }, code, message }] a mistake read from
// several boxes together (a point (4, 30) where the answer is (−4, 30), say), checked before the
// boxes' own traps when the answer isn't right. Only the fields named in values are compared.
export function checkFields(fields, inputs, comboTraps) {
  const each = fields.map(f => ({ id: f.id, label: f.label, ...checkNumber(f, (inputs || {})[f.id]) }));
  if (!each.every(e => e.correct) && !each.some(e => e.code === 'empty' || e.code === 'unreadable')) {
    for (const t of comboTraps || []) {
      if (Object.entries(t.values).every(([k, v]) => { const e = each.find(x => x.id === k); return e && close(e.value, v, trapTol(v)); }))
        return { correct: false, fields: each, code: t.code, message: t.message || null };
    }
  }
  const firstWrong = each.find(e => !e.correct && e.message && e.code !== 'empty');
  return { correct: each.every(e => e.correct), fields: each, code: each.every(e => e.correct) ? 'correct' : (firstWrong ? firstWrong.code : 'wrong'), message: firstWrong ? firstWrong.message : null };
}

// Select all that apply: right only when exactly the correct options are
// ticked. The feedback names the first wrong pick (its own message) or says
// one is missing.
// setTraps (optional): [{ ids, code, message }] an exact set of ticks that
// names a particular mistake, checked before the general rule.
export function checkMulti(options, chosen, setTraps) {
  const picked = new Set(chosen || []);
  if (!picked.size) return { correct: false, code: 'empty', message: 'Tick at least one answer first.' };
  for (const t of setTraps || []) if (t.ids.length === picked.size && t.ids.every(i => picked.has(i))) return { correct: false, code: t.code || 'wrong', message: t.message || null };
  const wrongPick = options.find(o => picked.has(o.id) && !o.correct);
  const missed = options.filter(o => o.correct && !picked.has(o.id));
  if (!wrongPick && !missed.length) return { correct: true, code: 'correct', message: null };
  if (wrongPick) return { correct: false, code: wrongPick.code || 'wrong', message: wrongPick.feedback || null };
  return { correct: false, code: 'missed', message: missed.length === 1 ? 'Everything you ticked is right, but one more answer belongs.' : 'Everything you ticked is right, but more answers belong.' };
}

export function checkChoice(options, chosen) {
  const o = options.find(x => x.id === chosen);
  if (!o) return { correct: false, code: 'empty', message: 'Pick an answer first.' };
  return { correct: !!o.correct, code: o.correct ? 'correct' : (o.code || 'wrong'), message: o.feedback || null };
}
