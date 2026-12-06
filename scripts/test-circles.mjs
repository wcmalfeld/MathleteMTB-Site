#!/usr/bin/env node
// Tests for the lesson kit's circle module (learning-lab/lesson-kit/circles.js)
// and the π answers added to validate.js (parseNumber reads 738π, 738 pi,
// 738*π, π, −π, 45π/2 as their values; a trap may carry its own tolerance),
// plus the spoken notation for π and ⊥ (triangles.js speakNotation). Offline.
//   node scripts/test-circles.mjs   (add -v to list every check)

const kit = f => import(new URL('../learning-lab/lesson-kit/' + f, import.meta.url));
const C = await kit('circles.js'), V = await kit('validate.js'), TR = await kit('triangles.js');
const { Frac } = await kit('frac.js');
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(Number(a) - Number(b)) <= t;
const PI = Math.PI;

// ---- π multiples ----
ok('circumference(738): coef 738, value 738π ≈ 2,318.495', C.circumference(738).coef.eq(738) && near(C.circumference(738).value, 738 * PI) && near(C.circumference(738).value, 2318.495, 1e-3));
ok('circumferenceFromR(369) = circumference(738)', C.circumferenceFromR(369).coef.eq(C.circumference(738).coef));
ok('arcLength(622, 11.25) = 622π/32 = 19.4375π ≈ 61.06', C.arcLength(622, 11.25).coef.eq(new Frac(622, 32)) && near(C.arcLength(622, 11.25).value, 61.06, 0.01));
ok('arcLength(738, 120) = 246π; arcLength(600, 60) = 100π', C.arcLength(738, 120).coef.eq(246) && C.arcLength(600, 60).coef.eq(100));
ok('circleArea(36.9) = 1,361.61π (exact decimal radius)', C.circleArea(36.9).coef.eq(Frac.of(1361.61)));
ok('sectorArea(12, 90) = 36π; sectorArea(18, 60) = 54π; sectorArea(12, 140) = 56π', C.sectorArea(12, 90).coef.eq(36) && C.sectorArea(18, 60).coef.eq(54) && C.sectorArea(12, 140).coef.eq(56));
ok('annulusArea(36.9, 31.1) = 394.4π; annulusArea(35, 29.2) = 372.36π; annulusArea(10, 6) = 64π', C.annulusArea(36.9, 31.1).coef.eq(Frac.of(394.4)) && C.annulusArea(35, 29.2).coef.eq(Frac.of(372.36)) && C.annulusArea(10, 6).coef.eq(64));
ok('piText: 738π, π, −π, 19.4375π, 45/2 → 22.5π, 1/3 → π/3, 1555/6 → 1555π/6 (readable by parseNumber)', C.piText(C.circumference(738)) === '738π' && C.piText(1) === 'π' && C.piText(-1) === '−π' && C.piText(C.arcLength(622, 11.25)) === '19.4375π' && C.piText(new Frac(45, 2)) === '22.5π' && C.piText(new Frac(1, 3)) === 'π/3' && C.piText(new Frac(1555, 6)) === '1555π/6' && near(V.parseNumber(C.piText(new Frac(1555, 6))).value, 1555 / 6 * PI));
ok('diameterFrom(2,262) ≈ 720.0; radiusFrom(2,262) ≈ 360.0; turnAngle(1,000, 738π) ≈ 155.27', near(C.diameterFrom(2262), 720.01, 0.01) && near(C.radiusFrom(2262), 360.0, 0.01) && near(C.turnAngle(1000, 738 * PI), 155.27, 0.01));

// ---- arcs and inscribed angles ----
ok('gapAngle(32) = 11.25° (regularExterior)', C.gapAngle(32).eq(new Frac(45, 4)));
ok('arcBetween(32, 0, 8) = 90; (32, 8, 20) = 135; (32, 20, 0) = 135 (wraps round); (32, 8, 0) = 270', C.arcBetween(32, 0, 8).eq(90) && C.arcBetween(32, 8, 20).eq(135) && C.arcBetween(32, 20, 0).eq(135) && C.arcBetween(32, 8, 0).eq(270));
ok('inscribedAt(32, 16, 0, 8) = 45 and (32, 20, 0, 8) = 45: same arc, same angle', C.inscribedAt(32, 16, 0, 8).eq(45) && C.inscribedAt(32, 20, 0, 8).eq(45));
ok('inscribedAt: the arc that holds the vertex is skipped: at hole 4 to holes 0 and 8 → half of 270 = 135', C.inscribedAt(32, 4, 0, 8).eq(135) && C.inscribedAt(32, 4, 8, 0).eq(135));
ok('An angle on a diameter is 90: inscribedAt(32, 5, 0, 16) = 90', C.inscribedAt(32, 5, 0, 16).eq(90));
ok('Triangle 0-8-20: 67.5, 67.5, 45, summing to 180', C.inscribedAt(32, 0, 8, 20).eq(67.5) && C.inscribedAt(32, 8, 20, 0).eq(67.5) && C.inscribedAt(32, 20, 0, 8).eq(45));
ok('Quadrilateral 0-6-14-24: 101.25 at 6, 78.75 at 24, opposite angles add to 180 (both pairs)', C.inscribedAt(32, 6, 0, 14).eq(101.25) && C.inscribedAt(32, 24, 14, 0).eq(78.75) && C.inscribedAt(32, 0, 24, 6).add(C.inscribedAt(32, 14, 6, 24)).eq(180) && C.oppositeInscribed(101.25).eq(78.75));
ok('The octagon on every 4th hole: interior 135 = inscribedAt(32, 4, 0, 8)', C.inscribedAt(32, 4, 0, 8).eq(135));
ok('inscribedAt throws when the vertex is one of the points', (() => { try { C.inscribedAt(32, 0, 0, 8); return false; } catch (e) { return true; } })());
ok('chordsAngle(45, 90) = 67.5; secantsAngle(135, 45) = 45; tangentsCentral(70) = 110', C.chordsAngle(45, 90).eq(67.5) && C.secantsAngle(135, 45).eq(45) && C.tangentsCentral(70).eq(110));

// ---- lengths ----
ok('tangentLength(370, 350) = 120 (whole); (13, 5) = 12; (3, 2) = √5', (t => t.rad === 1 && t.coef.eq(120))(C.tangentLength(370, 350)) && C.tangentLength(13, 5).coef.eq(12) && (t => t.rad === 5 && t.coef.eq(1))(C.tangentLength(3, 2)));
ok('tangentLength throws for a point inside the circle', (() => { try { C.tangentLength(3, 5); return false; } catch (e) { return true; } })());
ok('chordPiece(4, 9, 6) = 6; (6, 10, 4) = 15', C.chordPiece(4, 9, 6).eq(6) && C.chordPiece(6, 10, 4).eq(15));
ok('secantTangent(20, 720) = 120 = tangentLength(370, 350)', C.secantTangent(20, 720).coef.eq(120) && C.secantTangent(20, 720).rad === 1);
ok('edgeReach(369, 100) = √63,800 = 10√638 ≈ 252.59; edgeReach(350, 100) = √60,000 = 100√6 ≈ 244.95', (e => e.coef.eq(10) && e.rad === 638 && near(e.value, 252.587, 1e-3))(C.edgeReach(369, 100)) && (e => e.coef.eq(100) && e.rad === 6 && near(e.value, 244.949, 1e-3))(C.edgeReach(350, 100)));
ok('edgeReach: a coordinate check, the point (x, h) is on the circle of radius r centred at (0, r)', [[369, 100], [350, 100], [350, 37]].every(([r, h]) => near(C.edgeReach(r, h).value ** 2 + (h - r) ** 2, r * r, 1e-6)));

// ---- validate.js: π forms ----
const pv = s => V.parseNumber(s);
ok('parseNumber: 738π, 738 pi, 738pi, 738*π, 738 × π, 738π mm all read as 738π', ['738π', '738 pi', '738pi', '738*π', '738 × π', '738π mm', '738 PI'].every(s => pv(s).ok && near(pv(s).value, 738 * PI)));
ok('parseNumber: π alone, −π, 45π/2, 1,361.61π, 19.4375π', near(pv('π').value, PI) && near(pv('−π').value, -PI) && near(pv('45π/2').value, 22.5 * PI) && near(pv('1,361.61π').value, 1361.61 * PI) && near(pv('19.4375 π').value, 19.4375 * PI));
ok('parseNumber: π junk is unreadable (π738, 7π8, ππ, π/0)', ['π738', '7π8', 'ππ', 'π/0'].every(s => !pv(s).ok));
ok('parseNumber: cm and cm² units are dropped (1,239 cm², 36.9 cm)', near(pv('1,239 cm²').value, 1239) && near(pv('36.9 cm').value, 36.9) && near(pv('1239cm2').value, 1239));
ok('parseNumber: everything earlier still reads the same (commas, fractions, roots, units)', near(pv('2,318.5').value, 2318.5) && near(pv('3/4').value, 0.75) && near(pv('8√2').value, 8 * Math.SQRT2) && near(pv('12 mm').value, 12) && near(pv('45°').value, 45) && near(pv('−3').value, -3) && pv('').empty);
const spec = { answer: 2318.5, tolerance: 0.05 + 1e-9, traps: [{ value: 2317.3, code: 'pi-rounded', message: 'π as 3.14', tolerance: 0.05 + 1e-9 }, { value: 1159.2, code: 'half-circumference' }] };
ok('checkNumber: 738π is right for a nearest-0.1 answer of 2,318.5 (checked as its value)', V.checkNumber(spec, '738π').correct && V.checkNumber(spec, '2,318.5').correct);
ok('checkNumber: a trap with its own tolerance fires only inside it (2,317.3 → pi-rounded; 2,318 → not)', V.checkNumber(spec, '2317.3').code === 'pi-rounded' && V.checkNumber(spec, '2318').code !== 'pi-rounded' && V.checkNumber(spec, '1160').code === 'half-circumference');
ok('checkNumber: a whole-number answer accepts its π form only when the value rounds right (100π for 314, ± 0.5)', V.checkNumber({ answer: 314, tolerance: 0.5 }, '100π').correct && !V.checkNumber({ answer: 314, tolerance: 0.5 }, '101π').correct);

// ---- spoken notation ----
const say = TR.speakNotation;
ok('speakNotation: 738π → “738 pi”, πd → “pi d”, 2πr → “2 pi r”, OC ⊥ floor → “OC is perpendicular to floor”', say('738π') === '738 pi' && say('C = πd') === 'C = pi d' && say('2πr') === '2 pi r' && /OC is perpendicular to floor/.test(say('OC ⊥ floor')) && !/[π⊥]/.test(say('738π, OC ⊥ floor')));
ok('speakNotation: ° stays a symbol (screen readers say “degrees”; the existing labs’ tests expect it)', say('45°') === '45°');

// ---- kit independence ----
const src = readFileSync(new URL('../learning-lab/lesson-kit/circles.js', import.meta.url), 'utf8');
ok('circles.js is pure and names no lab (no DOM, no eval, no trigonometry, no radians)', !/document|window|innerHTML|eval\(|new Function|Math\.(sin|cos|tan|asin|acos|atan)/.test(src) && !/wheel bench|wheel-bench|kettle gap|ari lindqvist/i.test(src));
ok('circles.js reuses the kit: frac.js, triangles.js sqrtExact, polygons.js regularExterior', /from '\.\/frac\.js'/.test(src) && /sqrtExact } from '\.\/triangles\.js'/.test(src) && /regularExterior } from '\.\/polygons\.js'/.test(src));

console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
