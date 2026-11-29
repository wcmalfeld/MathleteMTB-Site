// Pump Track Architect: the roller model and every scenario. One baseline
// roller runs through all five lessons: 12 ft long, 18 in (1.5 ft) tall,
// h(x) = −(1/24)x² + (1/2)x = −(1/24)(x − 6)² + 1.5 = −(1/24)x(x − 12).
// Everything is computed exactly by the kit's quadratic engine
// (lesson-kit/quadratic.js); nothing is typed in. Pure; no DOM.

import { Frac, show, quad, solve, atHeight } from '../../lesson-kit/quadratic.js';
export { Frac, show, quad, solve, atHeight };
const F = x => Frac.of(x);

// ---------- notes the lab must show ----------
export const MODEL_NOTE = 'Every profile here is a simplified mathematical model, not a construction-ready engineering plan. A real roller isn’t necessarily an exact parabola, and real pump-track designs depend on terrain, riders’ skill, materials, drainage, construction methods and professional design judgment. The classroom equation alone isn’t enough to build a safe pump track.';
export const DIM_NOTE = 'The 12 ft by 18 in sample is informed by one trail’s construction drawings (a typical roller of about 10–12 ft long and 18–24 in tall): example dimensions from a particular design, not universal UCI standards.';
export const DOMAIN_NOTE = 'The roller itself is only 0 ≤ x ≤ 12 ft. The dashed parts of the parabola beyond it are the mathematics continuing, not trail: negative distances aren’t real trail locations.';
export const ROOST_NOTE = 'An idealized classroom projectile model for a small particle after it leaves the tire, not a measured roost trajectory or an engineering prediction.';
export const FENCE_NOTE = 'An existing boundary forms one side; 60 ft of fencing covers the other three, so the width x must be between 0 and 30 ft.';
export const AFFILIATION_NOTE = 'Mathlete MTB isn’t affiliated with Crankworx, the UCI or COMBA. The Crankworx Pump Track Challenge is named as the event that inspired this project, and the guides and drawings as real-world references.';

// ---------- the baseline roller ----------
// A roller that starts and ends at ground level: span L ft, crest H ft.
// h(x) = −(4H/L²) x (x − L): a = −4H/L², b = 4H/L, c = 0.
export function roller(L, H) {
  const Lf = F(L), Hf = F(H), a = Hf.mul(-4).div(Lf.mul(Lf)), b = Hf.mul(4).div(Lf);
  const Q = quad(a, b, 0);
  return { L: Lf, H: Hf, Q, a, b, c: F(0), span: Number(Lf), crest: Number(Hf) };
}
export const BASE = roller(12, new Frac(3, 2));
export const TARGETS = Object.freeze({ marker: new Frac(9, 8), precise: F(1), crest: new Frac(3, 2), above: new Frac(7, 4) });

// Where does the roller reach height y? The PRD's monic equation x² − Lx + (L²/4H)·y = 0.
export const heightEquation = (R, y) => atHeight(R.Q, y);
export function intersections(R, y) {
  const E = heightEquation(R, y), S = solve(E);
  const inside = S.type === 'complex' ? [] : S.approx.filter(x => x >= -1e-9 && x <= R.span + 1e-9);
  return { E, S, count: S.type === 'complex' ? 0 : S.type === 'one' ? 1 : 2, inside };
}

// ---------- display (coefficients as fractions in brackets, like the PRD) ----------
const isInt = v => v.d === 1;
export const num = v => show(v);
export function coef(v, first, x) {      // a coefficient in front of x or x²: −(1/24), (1/2), 3, −
  const neg = v.n < 0, A = neg ? v.neg() : v, sign = neg ? (first ? '−' : ' − ') : first ? '' : ' + ';
  if (A.eq(1) && x) return sign;
  return sign + (isInt(A) ? show(A) : `(${A.n}/${A.d})`);
}
const constant = (v, first) => (v.zero ? '' : (v.n < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ') + show(v.n < 0 ? v.neg() : v));
export function standardForm(Q, f = 'h', x = 'x') {
  let s = (Q.a.zero ? '' : coef(Q.a, true, true) + x + '²') + (Q.b.zero ? '' : coef(Q.b, Q.a.zero, true) + x) + constant(Q.c, Q.a.zero && Q.b.zero);
  return `${f}(${x}) = ${s || '0'}`;
}
export function vertexForm(Q, f = 'h', x = 'x') {
  const inner = Q.h.zero ? x : `${x} ${Q.h.n < 0 ? '+' : '−'} ${show(Q.h.n < 0 ? Q.h.neg() : Q.h)}`;
  return `${f}(${x}) = ${coef(Q.a, true, true)}(${inner})²${constant(Q.k, false)}`;
}
// Factored form, or null when the roots aren't rational (or there are none).
export function factoredForm(Q, f = 'h', x = 'x') {
  const S = solve(Q);
  if (!(S.type === 'one' || S.rational)) return null;
  const rs = S.type === 'one' ? [S.p, S.p] : S.exact, fac = r => (r.zero ? x : `(${x} ${r.n < 0 ? '+' : '−'} ${show(r.n < 0 ? r.neg() : r)})`);
  if (rs[0].eq(rs[1])) return `${f}(${x}) = ${coef(Q.a, true, true)}(${x} ${rs[0].n < 0 ? '+' : '−'} ${show(rs[0].n < 0 ? rs[0].neg() : rs[0])})²`;
  const ord = rs[1].zero ? [rs[1], rs[0]] : rs;
  return `${f}(${x}) = ${coef(Q.a, true, true)}${fac(ord[0])}${fac(ord[1])}`;
}
// Roots as the PRD writes them: 6 ± 2√3, or (1 ± √2)/4 when that's tidier.
export function rootsText(S) {
  if (S.type === 'complex') return 'no real solutions';
  if (S.type === 'one') return show(S.p);
  if (S.rational) return S.exact.map(show).join(' and ');
  if (S.p.d === S.q.d && S.p.d > 1) { const d = S.p.d, P = S.p.n, Qn = S.q.n; return `(${P} ± ${Qn === 1 ? '' : Qn}√${S.n})/${d}`; }
  return `${show(S.p)} ± ${S.q.eq(1) ? '' : show(S.q)}√${S.n}`;
}
export const feetToInches = ft => Number(F(ft).mul(12));
export const round = (v, d = 2) => Number(Number(v).toFixed(d));

// ---------- Lesson 5: the construction zone (fixed fence) ----------
export const FENCE = 60;
export function zone(fence = FENCE) {
  const Q = quad(-2, fence, 0), w = Number(Q.h);
  return { fence, Q, width: w, length: fence - 2 * w, area: Number(Q.k), domain: [0, fence / 2], areaAt: x => x * (fence - 2 * x) };
}
// ---------- Lesson 5: the dirt roost r(t) = −16t² + v t + h0 ----------
export function roost(h0 = 1, v = 8) {
  const Q = quad(-16, v, h0), S = solve(Q);
  const land = S.type === 'complex' ? null : Math.max(...S.approx), other = S.type === 'two' ? Math.min(...S.approx) : null;
  return { h0, v, Q, S, peakT: Number(Q.h), peak: Number(Q.k), land, discarded: other };
}

// ---------- practice and certification rollers (span ft, crest ft) ----------
// Each gives exact fraction coefficients; the tests check every form agrees.
export const ROLLERS = Object.freeze([[10, '5/4'], [16, 2], [8, 1], [12, 2], [10, 2], [14, '7/4']].map(([L, H]) => Object.freeze({ L, H })));
export const FINAL_ROLLERS = Object.freeze([
  { L: 12, H: '3/2', mark: '9/8', precise: 1 },     // the PRD's final design brief
  { L: 10, H: '5/4', mark: '4/5', precise: 1 },
  { L: 16, H: 2, mark: '3/2', precise: 1 },
  { L: 8, H: 1, mark: '3/4', precise: '1/2' }
].map(Object.freeze));
export const FENCES = Object.freeze([40, 80, 100, 48, 72, 120]);
export const toFrac = v => (typeof v === 'string' && v.includes('/') ? new Frac(...v.split('/').map(Number)) : F(v));

// ---------- careers and references ----------
export const CAREERS = Object.freeze([
  { id: 'builder', name: 'Pump Track Designer / Trail Builder', does: 'Designs and builds mountain bike trails, pump tracks, rollers, berms and other riding features.' },
  { id: 'crew', name: 'Trail Crew Leader', does: 'Organizes trail-building projects: develops layouts, directs construction, evaluates trail conditions and coordinates teams.' },
  { id: 'park', name: 'Mountain Bike Park Designer', does: 'Helps develop bike parks and riding experiences for riders of different skill levels.' }
]);
export const REFS = Object.freeze([
  ['Crankworx Rotorua: Pump Track Challenge', 'https://www.crankworx.com/rotorua/events/pump-track-challenge/'],
  ['UCI Pump Track Guide (2023): pump tracks as continuous circuits of waves and berms', 'https://assets.ctfassets.net/761l7gh5x5an/6WXzcUVrAjo9Qhw8bVkWn9/1b766a45c1da9c521d3cec1fe606ee92/2023_UCI_Pump_Track_Guide.pdf'],
  ['City of Pleasanton: Augustin Bernal Mountain Bike Trail construction drawings (a typical roller detail)', 'https://files.ceqanet.lci.ca.gov/278299-1/attachment/jefsUqh-imQCt8ayknPwjLGEH25ZAjhAfiCbRtkl6v7PNGR_BLmvrz9CmBmqDAuSg7agijmiZYuvrNOI0'],
  ['Colorado Mountain Bike Association (COMBA): jobs, trail crew and leadership roles', 'https://www.comba.org/about-us/jobs'],
  ['Common Core: Interpreting Functions, key features and forms of quadratics (HSF-IF.B.4, C.7a, C.8a)', 'https://www.thecorestandards.org/Math/Content/HSF/IF/'],
  ['Common Core: Reasoning with Equations, solving quadratics (HSA-REI.B.4)', 'https://www.thecorestandards.org/Math/Content/HSA/REI/'],
  ['OpenStax Elementary Algebra 2e: Solve quadratic equations using the quadratic formula', 'https://openstax.org/books/elementary-algebra-2e/pages/10-3-solve-quadratic-equations-using-the-quadratic-formula']
]);
