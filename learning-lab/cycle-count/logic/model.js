// Cycle Count: the Kestrel Ridge battery model (spec A5). Every number the
// lab shows or checks comes from here, never typed in.
//  - Lap by lap (arithmetic; A1): a battery of F Wh uses d Wh a lap, so after
//    lap n it holds F − dn (a₁ = F − d). The guides keep a 20% reserve.
//  - Block by block (geometric; A2, A3): the capacity at the start of block k
//    (after 100(k − 1) cycles) is Cₖ = F·rᵏ⁻¹, and a block delivers 100 × Cₖ Wh.
//  - End of life (A4): a block runs only if its starting capacity is above
//    80% of the original.
// Whole-number values (laps, readings, arithmetic sums, Σ) are exact
// integers. Geometric values (0.98¹² and the like) are computed in floating
// point and rounded only for display and answers (spec B2); the tests
// (scripts/test-cycle-count.mjs) recompute every one with exact BigInt
// rationals. Pure; no DOM.

// ---------------------------------------------------------------- the story (fictional; A4)
export const COMPANY = { name: 'Kestrel Ridge eMTB Tours', manager: 'Jo Okafor', card: 'Battery Life Card' };
export const GUEST = { F: 750, d: 45 };        // the guest bikes' battery (A1)
export const GUIDE = { F: 625, d: 40 };        // the guide's bike
export const RESERVE = 0.2;                    // the guides turn back at 20%
export const EOL = 0.8;                        // retired at 80% (A4; F1, F6)
export const R = 0.98;                         // kept per block of 100 cycles (A2)
export const LIN_LOSS = 15;                    // the linear comparison model: Wh lost per block
export const BLOCK = 100;                      // cycles per block (A3)
export const CAPS = [400, 500, 540, 600, 625, 720, 750, 800];   // battery sizes (F7); every lab battery is fictional
export const PLANNER_SIZES = [500, 625, 750];

// ---------------------------------------------------------------- numbers
export const r1 = (x, p = 1) => { const f = 10 ** p; return Math.round((x + Math.sign(x) * 1e-9) * f) / f; };
export const sumK = n => n * (n + 1) / 2;
// 1620 → "1,620"; −45 → "−45"; 612.8 → "612.8"; 0.98 → "0.98".
export function N(x, digits) {
  const v = digits === undefined ? x : r1(x, digits), neg = v < 0, [i, f] = String(Math.abs(v)).split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
export const kWh = wh => r1(wh / 1000);

// ---------------------------------------------------------------- lap by lap (arithmetic)
export const left = (F, d, n) => F - d * n;                         // aₙ, the energy after lap n
export const firstReading = (F, d) => F - d;                        // a₁
export const reserveOf = F => F * RESERVE;
// Whole laps before the reading would drop below the reserve: F − dn ≥ 0.2F (exact, in integers: 5dn ≤ 4F).
export const lapsToReserve = (F, d) => Math.floor(4 * F / (5 * d));
export const readings = (F, d, n) => Array.from({ length: n + 1 }, (_, i) => F - d * i);   // full, then after laps 1..n

// ---------------------------------------------------------------- block by block (geometric, and the linear comparison)
export const cap = (F, r, k) => F * r ** (k - 1);                   // Cₖ
export const lin = (F, L, k) => F - L * (k - 1);                     // the linear model
// Blocks a battery runs: block k runs while its starting capacity is above 80% (A4).
export function blocksGeo(F, r) { let k = 1; while (cap(F, r, k) > EOL * F + 1e-9) k++; return k - 1; }
export function blocksLin(F, L) { let k = 1; while (lin(F, L, k) > EOL * F + 1e-9) k++; return k - 1; }

// ---------------------------------------------------------------- series
export const arithSum = (n, a1, an) => n * (a1 + an) / 2;
export const geoSum = (a1, r, n) => a1 * (1 - r ** n) / (1 - r);
export const geoInf = (a1, r) => a1 / (1 - r);
export const blockEnergy = (F, r, k) => BLOCK * cap(F, r, k);       // Wh delivered by block k (A3)
export const lifeGeo = (F, r, n) => geoSum(BLOCK * F, r, n);        // Wh in the first n blocks
export const lifeLin = (F, L, n) => arithSum(n, BLOCK * F, BLOCK * lin(F, L, n));
export const ceiling = (F, r) => geoInf(BLOCK * F, r);              // Wh, never reached (A5)

// ---------------------------------------------------------------- Σ
// Σ over k = lo..hi of term(k), term by term.
export const sigma = (lo, hi, term) => { let s = 0; for (let k = lo; k <= hi; k++) s += term(k); return s; };
export const termCount = (lo, hi) => hi - lo + 1;

// ---------------------------------------------------------------- the lesson's numbers (A5, A10)
const G = GUEST;
export const M = {
  a1: firstReading(G.F, G.d),                       // 705
  a10: left(G.F, G.d, 10),                          // 300
  laps: lapsToReserve(G.F, G.d),                    // 13
  b1: firstReading(GUIDE.F, GUIDE.d),               // 585
  b10: left(GUIDE.F, GUIDE.d, 10),                  // 225
  C: k => cap(G.F, R, k),
  eolGeo: blocksGeo(G.F, R),                        // 12
  eolLin: blocksLin(G.F, LIN_LOSS),                 // 10
  recharge: G.d * sumK(8),                          // 1620
  lifeLinWh: lifeLin(G.F, LIN_LOSS, blocksLin(G.F, LIN_LOSS)),   // 682,500
  lifeGeoWh: lifeGeo(G.F, R, blocksGeo(G.F, R)),    // ≈ 807,312
  ceilingWh: r1(ceiling(G.F, R), 6),               // 3,750,000
  share: 100 * (1 - R ** blocksGeo(G.F, R))         // ≈ 21.5%
};

// ---------------------------------------------------------------- notation (spec B5)
// Sub- and superscripts as Unicode, so they're plain text everywhere; speak()
// turns them into words for a screen reader.
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', n: 'ₙ', k: 'ₖ', '−': '₋', '-': '₋', '+': '₊', '=': '₌' };
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', n: 'ⁿ', k: 'ᵏ', N: 'ᴺ', '−': '⁻', '-': '⁻', '+': '⁺' };
export const sub = s => [...String(s).replace(/\s/g, '')].map(c => SUB[c] || c).join('');
export const sup = s => [...String(s).replace(/\s/g, '')].map(c => SUP[c] || c).join('');
// Σ with its limits, inline: sigmaText(1, 8, '45k') → "Σₖ₌₁⁸ 45k".
export const sigmaText = (lo, hi, term) => `Σ${sub('k=' + lo)}${sup(hi)} ${term}`;
export const sigmaWords = (lo, hi, term) => `the sum, for k from ${lo} to ${hi}, of ${term}`;

const FROM_SUB = Object.fromEntries(Object.entries(SUB).map(([k, v]) => [v, k === '-' ? '−' : k]));
const FROM_SUP = Object.fromEntries(Object.entries(SUP).map(([k, v]) => [v, k === '-' ? '−' : k]));
const words = s => s.replace(/−/g, ' minus ').replace(/\+/g, ' plus ').replace(/=/g, ' equals ').replace(/\s+/g, ' ').trim();
// "aₙ₋₁" → "a sub n minus 1"; "0.98ᵏ⁻¹" → "0.98 to the power k minus 1"; "Σₖ₌₁⁸ 45k" → "the sum, for k from 1 to 8, of 45k"; "S∞" → "S sub infinity".
export function speak(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/Σₖ₌([₀-₉]+)([⁰¹²³⁴⁵⁶⁷⁸⁹ᴺⁿ]+)\s?/g, (m, lo, hi) => `the sum, for k from ${[...lo].map(c => FROM_SUB[c]).join('')} to ${[...hi].map(c => FROM_SUP[c]).join('')}, of `)
    .replace(/\bS∞/g, 'S sub infinity').replace(/∞/g, 'infinity')
    .replace(/([A-Za-z])([ₙₖ₀-₉₋₊₌]+)/g, (m, a, s) => `${a} sub ${words([...s].map(c => FROM_SUB[c]).join(''))}`)
    .replace(/([ᵏⁿᴺ⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/g, s => ` to the power ${words([...s].map(c => FROM_SUP[c]).join(''))}`)
    .replace(/\|r\|/g, 'the absolute value of r').replace(/Σ/g, 'the sum of ')
    .replace(/ {2,}/g, ' ');
}

// ---------------------------------------------------------------- practice sheets (spec A6, every combination listed)
// Each generator's whole space; a sheet picks one combination from it.
const range = (a, b, s = 1) => { const o = []; for (let v = a; v <= b + 1e-9; v += s) o.push(Number(v.toFixed(6))); return o; };
export const RATIOS = [0.96, 0.97, 0.98];
export const SPACE = {
  arTerm: CAPS.flatMap(F => range(20, 60, 5).flatMap(d => range(2, 12).filter(n => F - d * n >= RESERVE * F).map(n => ({ F, d, n })))),
  arLaps: CAPS.flatMap(F => range(20, 60, 5).map(d => ({ F, d }))),
  geTerm: CAPS.flatMap(F => RATIOS.flatMap(r => range(2, 8).map(k => ({ F, r, k })))),
  geType: CAPS.flatMap(F => range(10, 30, 5).flatMap(d => RATIOS.map(r => ({ F, d, r })))),
  seArith: range(20, 60, 5).flatMap(d => range(4, 12).map(m => ({ d, m }))),
  seGeo: CAPS.flatMap(F => RATIOS.flatMap(r => range(3, 10).map(N => ({ F, r, N })))),
  sgEval: range(2, 9).flatMap(a => range(2, 6).flatMap(b => range(5, 12).map(n => ({ a, b, n })))),
  sgCount: range(2, 6).flatMap(m => range(m + 3, m + 15).map(n => ({ m, n })))
};
export const TYPES = ['arithmetic', 'geometric', 'neither'];
// Four readings of each kind (spec A6): arithmetic with d; geometric with r (to 2 decimal places); neither with differences d, 2d, 3d.
export function typeList(type, F, d, r) {
  if (type === 'arithmetic') return [0, 1, 2, 3].map(i => F - d * i);
  if (type === 'geometric') return [0, 1, 2, 3].map(i => r1(F * r ** i, 2));
  return [F, F - d, F - 3 * d, F - 6 * d];
}
export function rng(seed) {
  let s = (seed * 2654435761 + 12345) >>> 0;
  return () => { s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0; return s / 4294967296; };
}
export const PRACTICE_COUNT = 24;
const pickFrom = (list, seed) => list[Math.floor(rng(seed)() * list.length)];
export const lapSheet = n => ({ ...pickFrom(SPACE.arTerm, 1100 + n) });
export const fadeSheet = n => ({ term: pickFrom(SPACE.geTerm, 2100 + n), type: { ...pickFrom(SPACE.geType, 2200 + n), type: TYPES[n % 3] } });
export const totalsSheet = n => ({ arith: pickFrom(SPACE.seArith, 3100 + n), geo: pickFrom(SPACE.seGeo, 3200 + n) });
export const logSheet = n => ({ eval: pickFrom(SPACE.sgEval, 4100 + n), count: pickFrom(SPACE.sgCount, 4200 + n) });

// ---------------------------------------------------------------- the final's rounds (spec A9, A10)
export const ROUNDS = [
  { id: 'A', F: 540, d: 30, n: 7, r: 0.97, k: 6, type: 'geometric', list: [400, 388, 376.36, 365.07], m: 8, N: 6, read: [3, 2, 5], prop: 8 },
  { id: 'B', F: 600, d: 35, n: 9, r: 0.98, k: 7, type: 'arithmetic', list: [720, 696, 672, 648], m: 6, N: 5, read: [2, 5, 6], prop: 10 },
  { id: 'C', F: 500, d: 25, n: 11, r: 0.95, k: 9, type: 'neither', list: [800, 790, 770, 740], m: 9, N: 8, read: [5, -1, 4], prop: 12 },
  { id: 'D', F: 625, d: 50, n: 6, r: 0.96, k: 5, type: 'geometric', list: [500, 480, 460.8, 442.37], m: 8, N: 7, read: [4, 3, 5], prop: 9 }
];

// ---------------------------------------------------------------- sources and disclaimers (spec A4, A11, B6: word for word)
export const FICTION_NOTE = 'The battery, the tour company and every number in this lab are fictional classroom data. Real e-bike range depends on the rider, the support mode, the bike, temperature, wind and surface.';
export const MODEL_NOTE = 'The capacity models are simplified. Real batteries don’t lose exactly the same percentage every 100 charges, and they also age with time, even when not used. Bosch’s published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer’s, not a rule for every battery.';
export const ADVICE_NOTE = 'This lab isn’t battery-care, charging or riding advice. Follow your battery manufacturer’s instructions.';
export const CEILING_NOTE = 'The infinite total is a mathematical ceiling. No real battery reaches it: batteries are usually retired at about 80% of their original capacity.';
export const AFFILIATION_NOTE = 'Real companies are mentioned as context only. Mathlete isn’t affiliated with them.';
export const DISCLAIMERS = [FICTION_NOTE, MODEL_NOTE, ADVICE_NOTE, CEILING_NOTE, AFFILIATION_NOTE];
// What's real, from the approved research brief (A4; facts F1–F7), quoted.
export const FACTS = {
  wh: 'Bosch eBike Systems’ battery guide: “The amount of energy that can be stored, stated in watt hours (Wh), is the actual working capacity of the battery and is relevant for the achievable range.”',
  sizes: 'Bosch lists e-bike batteries of about 400, 500, 540, 600, 625, 720, 750 and 800 Wh. The batteries in this lab use these sizes, but they’re fictional, never Bosch products.',
  range: 'Bosch: “The range of Bosch batteries depends on numerous different factors”: the rider, the support mode, the drive unit and battery, temperature, wind and riding surface.',
  fade: 'Bosch: “With our smart system batteries, eBikers still have 80% of the original battery capacity available after 1,000 charging cycles.” That comes from “laboratory measurements over 1000 charging cycles at 80 % discharge and 25 °C ambient temperature”, “relates only to cyclical ageing and not to calendar ageing”, and “A precise service life cannot be predicted.”',
  ageing: 'Bosch: calendar ageing happens “even when not in use… due to chemical reactions in the battery cells”; cyclical ageing “is caused by charging and discharging processes”.',
  eol: 'A National Renewable Energy Laboratory study of home storage batteries treats “end-of-life (EOL) condition” as “80% remaining capacity”. This lab uses it only for that convention.',
  career: 'Bicycle repairers “Repair and service bicycles”; sample job titles include “Bicycle Mechanic” and “Bicycle Service Technician” (O*NET 49-3091.00).'
};
export const REFS = [
  ['Bosch eBike Systems: PowerTube / CompactTube (“For many years of service”, footnotes 3 and 4)', 'https://www.bosch-ebike.com/en/products/batteries/powertube-compacttube'],
  ['Bosch eBike Systems: Your eBike Battery Guide (PDF, page 6)', 'https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Akku_Guide/Akku_Guide/Bosch-eBike-Akkuguide-EN-GB.pdf'],
  ['Bosch eBike Systems: Battery Guide 2022 (PDF, page 13)', 'https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Broschueren/MY2022/Bosch-eBike-Batteryguide-MY22-EN-RZ.pdf'],
  ['Bosch eBike Systems: Batteries', 'https://www.bosch-ebike.com/en/products/batteries'],
  ['Mishra et al., National Renewable Energy Laboratory: Analysis of Degradation in Residential Battery Energy Storage Systems for Rate-Based Use-Cases (PDF, pages 23 and 25)', 'https://www.osti.gov/pages/servlets/purl/1603260'],
  ['O*NET OnLine: 49-3091.00 Bicycle Repairers', 'https://www.onetonline.org/link/summary/49-3091.00'],
  ['Common Core: Interpreting Functions (HSF-IF.A.3)', 'https://www.thecorestandards.org/Math/Content/HSF/IF/'],
  ['Common Core: Building Functions (HSF-BF.A.2)', 'https://www.thecorestandards.org/Math/Content/HSF/BF/'],
  ['Common Core: Linear, Quadratic and Exponential Models (HSF-LE.A.1, A.2)', 'https://www.thecorestandards.org/Math/Content/HSF/LE/'],
  ['Common Core: Seeing Structure in Expressions (HSA-SSE.B.4)', 'https://www.thecorestandards.org/Math/Content/HSA/SSE/']
];
