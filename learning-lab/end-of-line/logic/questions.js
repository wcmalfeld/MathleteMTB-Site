// End of Line: every graded question (spec A7), computed from the model (logic/model.js, through the kit's
// electric.js), never typed in. The items below are the spec's A7 rows, with their keys computed by the same
// formulas as the spec's A10.1 script, turned into the kit's question forms further down: quantities typed with a
// unit (lesson-kit/quantity.js; ±1%, at least ±0.01, in the unit the prompt asks for), plain numbers for counts and
// percentages, choices and written answers. Hints (up to three), a worked solution, and wrong answers tagged with
// the spec's misconception codes (A8). Levels: Explore, Apply, Engineer (stored as beginner, intermediate,
// advanced). Each lesson has an optional Engineer bench, and the unit an optional Engineer challenge (the T-36 XL);
// neither counts toward a badge or the final. Practice sheets and the final's four rounds are built from the same
// model with new numbers. A question whose prompt (or hints) shows another item's answer waits until that item is
// done (GATES). The tests (scripts/test-end-of-line.mjs) recompute every value. Pure; no DOM.

import { windowOf } from '../../lesson-kit/quantity.js';
import * as M from './model.js';
const { K_COULOMB: kC, E_CHARGE: E_CH, MU_0, C_LIGHT, H_EV, RESISTIVITY, CELL, REAL, PACK, G, an, An } = M;
const RHO_CU = RESISTIVITY.copper, RHO_AL = RESISTIVITY.aluminum;
const coulomb = (q1, q2, r) => M.coulombForce(q1, q2, r);
const field = (q, r) => M.pointChargeField(q, r);
const nN = F => F * 1e9, mOhm = R => R * 1e3, uT = B => B * 1e6, mV = V => V * 1e3;
const wireB = (I, r) => M.wireField(I, r);
const lambda = f => M.wavelength(f), freqOf = l => M.frequencyOf(l), photon = f => M.photonEnergyEv(f);
const sind = d => Math.sin(d * Math.PI / 180);
const S3 = x => Number(x.toPrecision(3));
export const ITEMS = [];
const q = o => { ITEMS.push({ core: true, type: 'quantity', ...o }); };
const nq = o => { ITEMS.push({ core: true, type: 'number', ...o }); };
const ch = o => { ITEMS.push({ core: true, type: 'choice', ...o }); };
const wr = o => { ITEMS.push({ core: true, type: 'written', ...o }); };
const e = o => { ITEMS.push({ core: false, bench: true, level: 'Engineer', type: o.type || 'quantity', ...o }); };
const xl = o => { ITEMS.push({ core: false, challenge: true, level: 'Engineer', L: 7, type: o.type || 'quantity', ...o }); };
const H = (...hs) => hs.filter(h => h && h !== '—');

// ================================================================ Lesson 1: Charge and Electric Fields (phys1.electric-charge-and-field)
const Q1 = M.Q1, Q2 = M.Q2, R1 = M.R_GRAIN, F12 = coulomb(Q1, Q2, R1);
ch({ id: 'pt-gun-charge', L: 1, skill: 'charge', level: 'Explore', prompt: 'The gun gives the powder a negative charge (F4), and the frame is grounded (F2). Why is a powder grain pulled onto the frame?',
  options: [['Charge in the grounded frame shifts so its near side is opposite to the grain, and unlike charges attract.', true],
    ['The frame is magnetic', false, 'magnet-for-charge', 'Powder coating uses charge, not magnetism. The frame is grounded, not magnetized.'],
    ['Like charges attract', false, 'like-attract', 'Like charges repel (F1).'],
    ['Gravity pulls it down onto the frame', false, 'gravity-for-electric', 'Gravity pulls down, but the powder curves sideways onto the frame. That’s the electric force.']],
  hints: H('What sign is the grain?', 'What can a grounded conductor’s charge do?', 'Opposites attract (F1).'), sol: 'The grounded frame’s near side takes the opposite charge, and unlike charges attract (F1, F2).' });
ch({ id: 'pt-like', L: 1, skill: 'charge', level: 'Explore', prompt: 'Two powder grains, both negative, drift close in the booth. They…',
  options: [['push each other apart', true], ['pull together', false, 'like-attract', 'That’s for unlike charges.'], ['feel no force, as they’re the same', false, 'no-force', 'Same sign still pushes: apart.'], ['stick only if they touch', false, 'no-force', 'The force acts across a gap.']],
  hints: H('Same sign or opposite?', 'F1.', 'Same sign…'), sol: 'Like charges repel (F1).' });
nq({ id: 'pt-electrons', L: 1, skill: 'charge', level: 'Apply', word: 'in millions', prompt: 'A grain carries 3.0 pC of extra negative charge. Each electron carries 1.60 × 10⁻¹⁹ C (F5). How many extra electrons, in millions?',
  ans: Q2 / E_CH / 1e6, traps: [[Q2 * E_CH * 1e6, 'multiplied', 'Divide the charge by one electron’s charge.'], [Q2 / E_CH / 1e7, 'power-slip', 'Check the power of ten: 10⁷ is ten million.']],
  hints: H('Count = charge ÷ charge per electron.', '3.0 pC = 3.0 × 10⁻¹² C.', 'Divide, then ÷ 10⁶.'), sol: '3.0 × 10⁻¹² ÷ 1.60 × 10⁻¹⁹ = 1.875 × 10⁷ = 18.75 million.' });
q({ id: 'pt-force', L: 1, skill: 'coulombs-law', level: 'Explore', unit: 'nN', prompt: 'Two grains, 2.0 pC and 3.0 pC, are 1.0 mm apart. The force between them, F = kq₁q₂/r², in nN (k = 8.99 × 10⁹ N·m²/C²)?',
  ans: nN(F12), traps: [[nN(kC * Q1 * Q2 / R1), 'forgot-square', 'Square the distance.'], [nN(kC * Q1 * Q2), 'mm-not-m', 'Use metres: 1.0 mm = 1.0 × 10⁻³ m.'], [8.99, 'k-for-f', 'That’s k’s digits. Multiply by the charges and divide by r².']],
  hints: H('Charges in C, distance in m.', 'q₁q₂ = 6.0 × 10⁻²⁴ C²; r² = 1.0 × 10⁻⁶ m².', 'Multiply by k, divide by r².'), sol: `8.99 × 10⁹ × 6.0 × 10⁻²⁴ ÷ 1.0 × 10⁻⁶ = 5.39 × 10⁻⁸ N = ${M.Q(nN(F12), 'nN')}, repelling.` });
q({ id: 'pt-double', L: 1, skill: 'coulombs-law', level: 'Apply', unit: 'nN', prompt: 'The same two grains, now 2.0 mm apart. The force, in nN?',
  ans: nN(coulomb(Q1, Q2, 2 * R1)), traps: [[nN(F12) / 2, 'linear-distance', 'F goes as 1/r²: twice as far is a quarter, not a half.'], [nN(F12), 'same-value', 'The distance changed: work it through.']],
  hints: H('How does F depend on r?', 'r doubled → r² is four times.', 'Divide the 1.0 mm force by 4.'), sol: `${M.Q(nN(F12), 'nN')} ÷ 4 = ${M.Q(nN(F12) / 4, 'nN')}.` });
ch({ id: 'pt-charge-double', L: 1, skill: 'coulombs-law', level: 'Explore', prompt: `${M.STORY.painterFirst} doubles the charge on one grain only. The force between the two grains…`,
  options: [['doubles', true], ['four times', false, 'squared-charge', 'Only r is squared.'], ['halves', false, 'inverted-ratio', 'More charge, more force.'], ['stays the same', false, 'same-value', 'Charge is in the formula.']],
  hints: H('Where is q₁ in the formula?', 'Is it squared?', 'No.'), sol: 'F is proportional to q₁: double it, double F.' });
q({ id: 'pt-field-calc', L: 1, skill: 'electric-field', level: 'Apply', unit: 'kN/C', prompt: 'The field of the 3.0 pC grain 1.0 mm away, E = kQ/r², in kN/C?',
  ans: field(Q2, R1) / 1e3, traps: [[kC * Q2 / R1 / 1e3, 'forgot-square'], [field(Q2, R1), 'kilo-slip', '26,970 N/C is 27.0 kN/C.']],
  hints: H('Q = 3.0 × 10⁻¹² C.', 'r² = 1.0 × 10⁻⁶ m².', 'kQ ÷ r², then ÷ 1000.'), sol: '8.99 × 10⁹ × 3.0 × 10⁻¹² ÷ 1.0 × 10⁻⁶ = 26,970 N/C = 27.0 kN/C.' });
q({ id: 'pt-field-force', L: 1, skill: 'electric-field', level: 'Apply', unit: 'nN', prompt: 'Near the gun tip the model field is 2.0 × 10⁵ N/C. The force on the 2.0 pC grain there, F = qE, in nN?',
  ans: nN(Q1 * M.E_TIP), traps: [[nN(M.E_TIP / Q1), 'divided', 'Force is charge × field.'], [nN(Q1 * M.E_TIP) / 1000, 'kilo-slip', '4.0 × 10⁻⁷ N is 400 × 10⁻⁹ N.']],
  hints: H('F = qE.', 'q = 2.0 × 10⁻¹² C.', '× 2.0 × 10⁵.'), sol: '2.0 × 10⁻¹² × 2.0 × 10⁵ = 4.0 × 10⁻⁷ N = 400 nN.' });
ch({ id: 'pt-field-lines', L: 1, skill: 'electric-field', level: 'Explore', prompt: 'Between the gun tip and the frame, the field lines are bunched most tightly near the tip. There the field is…',
  options: [['strongest', true], ['weakest', false, 'field-strength', 'Close lines mean a strong field.'], ['zero', false, 'field-strength', 'Lines are there, so there’s a field.'], ['the same everywhere', false, 'field-strength', 'The spacing changes, so the strength does.']],
  hints: H('What does line spacing show?', 'F7.', 'Closer lines…'), sol: 'Field strength is shown by how close the lines are (F7).' });
ch({ id: 'pt-field-dir', L: 1, skill: 'electric-field', level: 'Apply', prompt: 'The gun tip is negative (F4). Which way do the field lines between the tip and the grounded frame point?',
  options: [['toward the gun tip', true], ['away from the tip', false, 'field-direction', 'That’s for a positive tip.'], ['round in circles', false, 'field-direction', 'That’s a magnetic field round a current (Lesson 5).'], ['both ways at once', false, 'field-direction', 'Field lines never cross, and each has one direction (F7).']],
  hints: H('Field lines point toward…', '…negative charge (F7).', 'The tip is negative.'), sol: 'Lines point toward negative charge, so toward the tip.' });
ch({ id: 'pt-volt-def', L: 1, skill: 'potential-difference', level: 'Explore', prompt: 'The pack is 36 V. That means…',
  options: [['every coulomb that passes through it gains 36 J', true], ['36 coulombs flow each second', false, 'volt-for-amp', 'That’s a current, in amps.'],
    ['it stores 36 J in total', false, 'voltage-is-energy', 'That’s per coulomb, not the total: the total depends on how much charge moves.'], ['it pushes with 36 N', false, 'voltage-is-energy', 'A volt isn’t a force.']],
  hints: H('What’s a volt?', '1 V = 1 J/C (F8).', 'Per coulomb.'), sol: 'Voltage is energy per unit charge (F8).' });
q({ id: 'pt-energy', L: 1, skill: 'potential-difference', level: 'Explore', unit: 'J', prompt: '2.5 C passes through the 36 V pack. Energy given to it, in J?',
  ans: M.energyFromVoltage(2.5, 36), traps: [[36 / 2.5, 'divided', 'Multiply charge by voltage.'], [36, 'same-value', 'That’s for one coulomb.']],
  hints: H('Energy = qΔV.', 'q = 2.5 C.', '2.5 × 36.'), sol: '2.5 C × 36 V = 90 J.' });
q({ id: 'pt-big-energy', L: 1, skill: 'potential-difference', level: 'Apply', unit: 'MJ', prompt: '40,000 C passes through the pack’s 36 V. Energy, in MJ?',
  ans: M.energyFromVoltage(40000, 36) / 1e6, traps: [[40000 / 36 / 1e6, 'divided'], [M.energyFromVoltage(40000, 36) / 1e3, 'kilo-slip', '1,440,000 J is 1.44 MJ.']],
  hints: H('qΔV.', '40,000 × 36 in J.', '÷ 10⁶.'), sol: '40,000 × 36 = 1,440,000 J = 1.44 MJ.' });
ch({ id: 'pt-electron', L: 1, skill: 'potential-difference', level: 'Apply', prompt: 'One electron crosses the gun’s full 100 kV (F4). The energy it gains is…',
  options: [['100 keV = 1.60 × 10⁻¹⁴ J', true], ['100,000 J', false, 'charge-ignored', 'That treats the charge as 1 C. An electron’s charge is tiny.'], ['1.60 × 10⁻²⁴ J', false, 'kilo-slip', '100 kV is 10⁵ V, not 10⁻⁵.'], ['6.25 × 10²³ J', false, 'divided', 'Multiply, don’t divide.']],
  hints: H('Energy = qΔV.', 'q = 1.60 × 10⁻¹⁹ C.', '× 10⁵ V.'), sol: '1.60 × 10⁻¹⁹ × 1.00 × 10⁵ = 1.60 × 10⁻¹⁴ J, which is 100 keV (1 eV = 1.60 × 10⁻¹⁹ J, F8).' });
wr({ id: 'pt-write', L: 1, skill: 'electric-field', level: 'Apply', prompt: `${M.STORY.painterFirst} asks: “Why does the frame have to be grounded? What would happen to the powder if it weren’t?” Answer with charges and field lines.`,
  hints: H('What sign does powder landing on an ungrounded frame bring?', 'What happens to like charges?', 'Where do the field lines go?'),
  rubric: 'A good answer says that grounding lets the frame’s charge shift so it attracts the powder; an ungrounded frame would build up the powder’s own charge and start repelling new powder, and the field lines would no longer end on it.' });
q({ id: 'kc-pt-1', L: 1, skill: 'coulombs-law', level: 'Apply', unit: 'nN', prompt: 'Grains of 5.0 pC and 2.0 pC, 2.0 mm apart. Force, in nN?',
  ans: nN(coulomb(5e-12, 2e-12, 2e-3)), traps: [[nN(kC * 10e-24 / 2e-3), 'forgot-square']], hints: H('kq₁q₂/r².', 'r² = 4.0 × 10⁻⁶ m².'), sol: `8.99 × 10⁹ × 1.0 × 10⁻²³ ÷ 4.0 × 10⁻⁶ ≈ ${M.Q(nN(coulomb(5e-12, 2e-12, 2e-3)), 'nN')}.` });
ch({ id: 'kc-pt-2', L: 1, skill: 'charge', level: 'Explore', prompt: 'A negative grain and a positive grain are near each other. They…',
  options: [['pull together', true], ['push apart', false, 'like-attract'], ['feel nothing', false, 'no-force'], ['spin round each other', false, 'no-force', 'Charges push or pull along the line between them.']],
  hints: H('Same or opposite?'), sol: 'Unlike charges attract (F1).' });
q({ id: 'kc-pt-3', L: 1, skill: 'electric-field', level: 'Apply', unit: 'kN/C', prompt: 'A 3.0 pC grain feels 9.0 × 10⁻⁷ N. The field there, E = F/q, in kN/C?',
  ans: M.fieldFromForce(9.0e-7, 3.0e-12) / 1e3, traps: [[9.0e-7 * 3.0e-12, 'multiplied']], hints: H('E = F ÷ q.'), sol: '9.0 × 10⁻⁷ ÷ 3.0 × 10⁻¹² = 3.0 × 10⁵ N/C = 300 kN/C.' });
q({ id: 'kc-pt-4', L: 1, skill: 'potential-difference', level: 'Explore', unit: 'J', prompt: '4.0 C passes through one 3.6 V cell. Energy, in J?',
  ans: M.energyFromVoltage(4.0, 3.6), traps: [[3.6 / 4.0, 'divided']], hints: H('qΔV.'), sol: '4.0 × 3.6 = 14.4 J.' });

// ================================================================ Lesson 2: Current, Resistance, and Ohm’s Law (phys1.ohms-law)
ch({ id: 'hn-current-def', L: 2, skill: 'current', level: 'Explore', prompt: 'One ampere means…',
  options: [['one coulomb of charge passing each second', true], ['one joule per coulomb', false, 'volt-for-amp', 'That’s a volt.'], ['one coulomb stored', false, 'volt-for-amp', 'Current is a flow per second.'], ['one ohm per volt', false, 'ohmic-mixup', 'Check Ohm’s law: A = V ÷ Ω.']],
  hints: H('I = Q ÷ t.', 'Units: C ÷ s.', 'F9.'), sol: '“An ampere is one coulomb per second” (F9).' });
q({ id: 'hn-current', L: 2, skill: 'current', level: 'Explore', unit: 'A', prompt: 'On the test rig, 90 C passes through the cable in 6.0 s. Current?',
  ans: M.currentFromCharge(90, 6.0), traps: [[90 * 6.0, 'multiplied', 'Divide charge by time.'], [6.0 / 90, 'inverted-ratio', 'Charge on top.']], hints: H('I = Q ÷ t.', 'Charge ÷ time.', '90 ÷ 6.0.'), sol: '90 C ÷ 6.0 s = 15 A.' });
q({ id: 'hn-ah-c', L: 2, skill: 'current', level: 'Apply', unit: 'C', only: ['C', 'kC'], prompt: 'The pack holds 21 Ah. How many coulombs is that?',
  ans: M.ahToCoulombs(PACK.Ah), traps: [[PACK.Ah * 60, 'minutes-not-hours', 'An hour is 3,600 s, not 60.'], [PACK.Ah, 'same-value', 'Ah isn’t C: multiply by 3,600.']],
  hints: H('An amp-hour is 1 A for 1 hour.', '1 hour = 3,600 s.', '21 × 3,600.'), sol: '21 × 3,600 = 75,600 C.' });
q({ id: 'hn-time', L: 2, skill: 'current', level: 'Apply', unit: 'h', prompt: 'At a steady 10.5 A, how long would 75,600 C take to flow, in hours?',
  ans: M.ahToCoulombs(PACK.Ah) / 10.5 / 3600, traps: [[M.ahToCoulombs(PACK.Ah) * 10.5 / 3600, 'multiplied'], [10.5 / M.ahToCoulombs(PACK.Ah) / 3600, 'inverted-ratio']],
  hints: H('t = Q ÷ I.', 'In seconds first.', 'Then ÷ 3,600.'), sol: '75,600 ÷ 10.5 = 7,200 s = 2.00 h (120 min also accepted).' });
q({ id: 'hn-ohm-i', L: 2, skill: 'ohms-law', level: 'Explore', unit: 'A', prompt: `${M.STORY.first} puts the pack’s 36 V across an 18 Ω test load. Current?`,
  ans: M.ohmCurrent(36, 18), traps: [[36 * 18, 'multiplied'], [18 / 36, 'inverted-ratio', 'V on top: I = V ÷ R.']], hints: H('V = IR.', 'I = V ÷ R.', '36 ÷ 18.'), sol: '36 V ÷ 18 Ω = 2.0 A.' });
q({ id: 'hn-ohm-r', L: 2, skill: 'ohms-law', level: 'Apply', unit: 'Ω', prompt: 'A test heater draws 1.5 A from 12 V. Its resistance?',
  ans: M.ohmResistance(12, 1.5), traps: [[12 * 1.5, 'multiplied'], [1.5 / 12, 'inverted-ratio']], hints: H('R = V ÷ I.', '12 ÷ 1.5.'), sol: '12 V ÷ 1.5 A = 8.0 Ω.' });
ch({ id: 'hn-ohmic', L: 2, skill: 'ohms-law', level: 'Apply', prompt: 'On the V–I tester, which graph shows an ohmic resistor (F12)?',
  options: [['a straight line through the origin', true], ['a curve that bends upward', false, 'ohmic-mixup', 'That’s a part whose resistance changes.'], ['a flat line', false, 'ohmic-mixup', 'That’s the same V for every I.'], ['a straight line that starts at 2 V', false, 'ohmic-mixup', 'At zero current an ohmic resistor has zero voltage.']],
  hints: H('Ohmic: V = IR with R fixed.', 'V ∝ I.', 'Through zero.'), sol: 'A fixed R gives V proportional to I: a straight line through the origin.' });
q({ id: 'hn-res-thick', L: 2, skill: 'resistance', level: 'Apply', unit: 'mΩ', prompt: 'The thick main cable: copper (1.72 × 10⁻⁸ Ω·m), 1.0 m, 2.5 mm². Its resistance, R = ρL/A, in mΩ?',
  ans: mOhm(M.R_THICK), traps: [[mOhm(RHO_CU * M.L_CABLE / 2.5), 'mm2-not-m2', 'Convert mm² to m²: × 10⁻⁶.'], [mOhm(RHO_CU * M.A_THICK / M.L_CABLE), 'inverted-ratio']],
  hints: H('A in m²: 2.5 mm² = 2.5 × 10⁻⁶ m².', 'ρL ÷ A.', 'Then × 1000 for mΩ.'), sol: '1.72 × 10⁻⁸ × 1.0 ÷ 2.5 × 10⁻⁶ = 0.00688 Ω = 6.88 mΩ.' });
q({ id: 'hn-ohm-v', L: 2, skill: 'ohms-law', level: 'Apply', unit: 'mV', prompt: 'At the 600 W peak the cable carries 16.7 A (model). Through the thick cable’s 6.88 mΩ, the voltage drop in mV?',
  ans: mV(M.ohmVoltage(M.I_PEAK, M.R_THICK)), traps: [[mV(M.I_PEAK / M.R_THICK), 'divided'], [mV(M.I_PEAK * mOhm(M.R_THICK)), 'milli-slip', '6.88 mΩ is 0.00688 Ω.']],
  hints: H('V = IR.', 'R in ohms: 0.00688 Ω.', 'Then in mV.'), sol: '16.67 × 0.00688 = 0.115 V = 115 mV.' });
q({ id: 'hn-res-thin', L: 2, skill: 'resistance', level: 'Apply', unit: 'mΩ', prompt: 'The thin cable: the same copper and length, 0.5 mm². Resistance, in mΩ?',
  ans: mOhm(M.R_THIN), traps: [[mOhm(M.R_THICK) / 5, 'inverse-area', 'Less area, more resistance.'], [mOhm(M.R_THICK), 'same-value']],
  hints: H('Same ρ and L.', 'A is a fifth as big.', 'ρL ÷ (0.5 × 10⁻⁶).'), sol: '1.72 × 10⁻⁸ × 1.0 ÷ 0.5 × 10⁻⁶ = 0.0344 Ω = 34.4 mΩ: five times the thick one.' });
ch({ id: 'hn-res-why', L: 2, skill: 'resistance', level: 'Explore', prompt: 'Which cable has the most resistance?',
  options: [['a long, thin one', true], ['a short, thick one', false, 'inverse-area', 'That’s the least.'], ['a long, thick one', false, 'inverse-area', 'Thickness lowers it.'], ['they’re all the same if they’re copper', false, 'inverse-length', 'Length and area count too.']],
  hints: H('R = ρL ÷ A.', 'L on top, A below.', 'Long and thin.'), sol: 'Longer adds resistance; thinner adds resistance (F13).' });
q({ id: 'hn-res-al', L: 2, skill: 'resistance', level: 'Apply', unit: 'mΩ', prompt: 'An aluminum cable the same size (1.0 m, 2.5 mm²), ρ = 2.65 × 10⁻⁸ Ω·m. Resistance, in mΩ?',
  ans: mOhm(M.wireResistance(RHO_AL, M.L_CABLE, M.A_THICK)), traps: [[mOhm(M.R_THICK), 'same-value', 'Aluminum’s resistivity is higher.'], [mOhm(RHO_AL * M.L_CABLE / 2.5), 'mm2-not-m2']],
  hints: H('Same formula.', 'New ρ.', '2.65 × 10⁻⁸ × 1.0 ÷ 2.5 × 10⁻⁶.'), sol: '2.65 × 10⁻⁸ × 1.0 ÷ 2.5 × 10⁻⁶ = 0.0106 Ω = 10.6 mΩ.' });
ch({ id: 'hn-res-hot', L: 2, skill: 'resistance', level: 'Explore', prompt: 'After a long climb the copper cable is warm. Its resistance is…',
  options: [['a little higher', true], ['a little lower', false, 'hot-is-lower', 'For metals it rises.'], ['the same', false, 'hot-is-lower', 'Resistivity depends on temperature.'], ['zero', false, 'hot-is-lower', 'Only superconductors reach zero, and they’re very cold.']],
  hints: H('What does heat do to metals’ resistivity?', 'F13.', 'Rises.'), sol: 'Metals’ resistivity rises with temperature (F13).' });
q({ id: 'hn-res-long', L: 2, skill: 'resistance', level: 'Explore', unit: 'mΩ', prompt: `A longer ${M.STORY.bike} frame needs 2.0 m of thick cable. Resistance, in mΩ?`,
  ans: mOhm(M.wireResistance(RHO_CU, 2.0, M.A_THICK)), traps: [[mOhm(M.R_THICK) / 2, 'inverse-length', 'Longer means more.'], [mOhm(M.R_THICK) * 4, 'squared-length', 'L isn’t squared.']],
  hints: H('R ∝ L.', 'Twice the length.', '2 × 6.88.'), sol: '2 × 6.88 mΩ = 13.8 mΩ.' });
wr({ id: 'hn-write', L: 2, skill: 'resistance', level: 'Apply', prompt: `${M.STORY.first}: “Why do we fit the thick cable and keep it short? Use your two resistances.”`,
  hints: H('Compare the thick and thin cables’ resistances.', 'What does resistance do to the voltage at the motor?', 'And to heat (Lesson 4)?'),
  rubric: 'A good answer says the thick cable has a fifth of the resistance, so less voltage is lost on the way to the motor and less energy turns to heat; shorter would lower it further.' });
q({ id: 'kc-hn-1', L: 2, skill: 'current', level: 'Explore', unit: 'A', prompt: '300 C in 25 s. Current?', ans: M.currentFromCharge(300, 25), traps: [[300 * 25, 'multiplied']], hints: H('Q ÷ t.'), sol: '300 ÷ 25 = 12 A.' });
q({ id: 'kc-hn-2', L: 2, skill: 'ohms-law', level: 'Explore', unit: 'V', prompt: '2.5 A through 12 Ω. Voltage?', ans: M.ohmVoltage(2.5, 12), traps: [[12 / 2.5, 'divided']], hints: H('V = IR.'), sol: '2.5 × 12 = 30 V.' });
ch({ id: 'kc-hn-3', L: 2, skill: 'resistance', level: 'Apply', prompt: 'The same copper cable with half the area has…',
  options: [['twice the resistance', true], ['half the resistance', false, 'inverse-area'], ['four times', false, 'squared-length', 'A isn’t squared in R = ρL/A.'], ['the same', false, 'same-value']], hints: H('R ∝ 1/A.'), sol: 'Half the area, twice the resistance.' });
q({ id: 'kc-hn-4', L: 2, skill: 'ohms-law', level: 'Apply', unit: 'Ω', prompt: '24 V drives 0.50 A through a part. Resistance?', ans: M.ohmResistance(24, 0.50), traps: [[24 * 0.50, 'multiplied']], hints: H('V ÷ I.'), sol: '24 ÷ 0.50 = 48 Ω.' });

// ================================================================ Lesson 3: Series and Parallel Circuits (phys1.circuits)
const ser = (...r) => M.series(...r), par = (...r) => M.parallel(...r);
q({ id: 'pk-real-wh', L: 3, skill: 'battery-pack', level: 'Explore', unit: 'Wh', prompt: 'One pack maker’s data sheet: 36 V and 13.4 Ah (F11). Energy, Wh = V × Ah?',
  ans: REAL.V * REAL.Ah, traps: [[REAL.Ah / REAL.V, 'divided'], [REAL.V + REAL.Ah, 'added', 'Multiply, don’t add.']], hints: H('Multiply volts by amp-hours.', '36 × 13.4.'), sol: '36 × 13.4 = 482 Wh, which the sheet rounds to 480 Wh (F11).' });
q({ id: 'pk-real-cell', L: 3, skill: 'battery-pack', level: 'Apply', unit: 'Ah', prompt: 'That pack is 10S4P (F11). How many amp-hours does each cell give?',
  ans: REAL.Ah / REAL.P, traps: [[REAL.Ah * REAL.P, 'multiplied'], [REAL.Ah / 10, 'series-for-parallel', 'Series cells don’t add Ah: divide by P.']],
  hints: H('Which number, S or P, splits the Ah?', 'Parallel strings share it.', '13.4 ÷ 4.'), sol: '13.4 ÷ 4 = 3.35 Ah per cell (3,350 mAh accepted).' });
q({ id: 'pk-v', L: 3, skill: 'battery-pack', level: 'Explore', unit: 'V', prompt: 'Ten model cells in series, each 3.6 V. The string’s voltage?',
  ans: PACK.V, traps: [[CELL.V, 'parallel-for-series', 'In series the voltages add.'], [CELL.V * 50, 'all-cells', 'Only the 10 in series add volts.']], hints: H('In series, voltages add.', 'Ten of them.', '10 × 3.6.'), sol: '10 × 3.6 V = 36 V.' });
q({ id: 'pk-ah', L: 3, skill: 'battery-pack', level: 'Explore', unit: 'Ah', prompt: 'Five such strings in parallel, each cell 4.2 Ah. The pack’s capacity?',
  ans: PACK.Ah, traps: [[CELL.Ah, 'series-for-parallel'], [CELL.Ah * 50, 'all-cells']], hints: H('In parallel, Ah adds.', 'Five strings.', '5 × 4.2.'), sol: '5 × 4.2 Ah = 21 Ah.' });
q({ id: 'pk-wh', L: 3, skill: 'battery-pack', level: 'Apply', unit: 'Wh', prompt: `The ${M.STORY.bike}’s pack: 36 V and 21 Ah. Energy?`,
  ans: PACK.Wh, traps: [[CELL.V * PACK.Ah, 'forgot-series', 'Use the pack’s 36 V, not one cell’s.'], [PACK.V * CELL.Ah, 'forgot-parallel', 'Use the pack’s 21 Ah.']], hints: H('Wh = V × Ah.', '36 × 21.'), sol: '36 × 21 = 756 Wh: beside real 750 Wh batteries (F17).' });
q({ id: 'pk-mass', L: 3, skill: 'battery-pack', level: 'Explore', unit: 'kg', prompt: '50 model cells at 70 g each (F10). Mass of the cells, in kg?',
  ans: PACK.kg, traps: [[M.S * CELL.g / 1000, 'forgot-parallel', 'All 50 cells count for mass.'], [PACK.kg * 1000, 'g-not-kg']], hints: H('50 × 70 g.', 'In kg.', '÷ 1000.'), sol: '50 × 70 g = 3,500 g = 3.5 kg.' });
q({ id: 'pk-ser-req', L: 3, skill: 'equivalent-resistance', level: 'Explore', unit: 'Ω', prompt: 'Network board: 4.0 Ω and 8.0 Ω in series. Equivalent resistance?',
  ans: ser(4.0, 8.0), traps: [[par(4.0, 8.0), 'parallel-for-series', 'That’s the parallel rule.']], hints: H('Series: add.', '4.0 + 8.0.'), sol: '4.0 + 8.0 = 12 Ω.' });
q({ id: 'pk-ser-i', L: 3, skill: 'series', level: 'Explore', unit: 'A', prompt: 'Those two in series across 36 V. Current?',
  ans: 36 / ser(4.0, 8.0), traps: [[36 / 4 + 36 / 8, 'sum-currents', 'In series there’s one current, not one per resistor.'], [36 / 4, 'one-resistor', 'Use the total resistance.']],
  hints: H('One path: I = V ÷ R_s.', 'Find R_s first.', '36 ÷ R_s.'), sol: '36 V ÷ 12 Ω = 3.0 A through both.' });
q({ id: 'pk-ser-v', L: 3, skill: 'series', level: 'Apply', unit: 'V', prompt: 'Across the 8.0 Ω, the voltage?',
  ans: 36 / ser(4.0, 8.0) * 8.0, traps: [[36, 'full-voltage', 'In series the voltage is shared.'], [36 / ser(4.0, 8.0) * 4.0, 'wrong-resistor']],
  hints: H('Same current through each.', 'V = IR.', 'Current × 8.0.'), sol: '3.0 A × 8.0 Ω = 24 V (and 12 V across the 4.0 Ω: 36 V in all).' });
q({ id: 'pk-par-req', L: 3, skill: 'equivalent-resistance', level: 'Apply', unit: 'Ω', prompt: '12 Ω and 6.0 Ω in parallel. Equivalent resistance?',
  ans: par(12, 6.0), traps: [[ser(12, 6.0), 'series-for-parallel'], [1 / 12 + 1 / 6, 'forgot-invert', 'That’s 1/R_p. Flip it.']], hints: H('1/R_p = 1/12 + 1/6.', 'Add the fractions.', 'Flip it.'), sol: '1/12 + 1/6 = 0.25 per ohm, so R_p = 4.0 Ω: below the smallest branch (F14).' });
ch({ id: 'pk-par-v', L: 3, skill: 'parallel', level: 'Explore', prompt: 'The two parallel branches on 36 V. The voltage across the 12 Ω branch is…',
  options: [['36 V, the full supply', true], ['18 V, half', false, 'full-voltage', 'Sharing is for series.'], ['12 V', false, 'ohmic-mixup', 'That’s its resistance, not its voltage.'], ['24 V', false, 'full-voltage', 'Each branch gets all of it.']],
  hints: H('Parallel branches connect to the same two points.', 'F14.', 'Full voltage.'), sol: 'Each parallel branch gets the full source voltage (F14).' });
q({ id: 'pk-par-i', L: 3, skill: 'parallel', level: 'Apply', unit: 'A', prompt: 'The current through the 12 Ω branch?',
  ans: 36 / 12, traps: [[36 / 6.0, 'wrong-branch', 'That’s the 6.0 Ω branch.'], [36 / par(12, 6), 'total-for-branch', 'That’s the total.']], hints: H('Full 36 V across it.', 'I = V ÷ R.', '36 ÷ 12.'), sol: '36 V ÷ 12 Ω = 3.0 A (and 6.0 A through the 6.0 Ω branch).' });
q({ id: 'pk-par-total', L: 3, skill: 'parallel', level: 'Apply', unit: 'A', prompt: 'The total current from the supply?',
  ans: 36 / 12 + 36 / 6.0, traps: [[36 / ser(12, 6), 'series-for-parallel'], [36 / 6.0, 'one-branch']], hints: H('Branch currents add.', 'Find the 6.0 Ω branch’s current too.', 'Add them, or 36 ÷ R_p.'), sol: '3.0 + 6.0 = 9.0 A (or 36 ÷ 4.0).' });
ch({ id: 'pk-smaller', L: 3, skill: 'equivalent-resistance', level: 'Explore', prompt: `${M.STORY.first} adds a third resistor in parallel. The equivalent resistance…`,
  options: [['goes down', true], ['goes up', false, 'series-for-parallel', 'That’s adding in series.'], ['stays the same', false, 'same-value'], ['becomes the new resistor’s value', false, 'one-branch']],
  hints: H('More paths for the current.', 'F14.', 'Smaller than the smallest.'), sol: 'Every new parallel branch lowers R_p (F14).' });
q({ id: 'pk-int-r', L: 3, skill: 'battery-pack', level: 'Apply', unit: 'mΩ', prompt: 'Each cell has 0.020 Ω inside (model). The pack’s internal resistance, 10S5P, in mΩ?',
  ans: mOhm(PACK.r), traps: [[mOhm(CELL.r * 50), 'all-series', 'Only 10 are in series; the 5 strings are in parallel.'], [mOhm(CELL.r * M.S), 'forgot-parallel', 'Five strings side by side lower it: ÷ 5.'], [mOhm(CELL.r * M.P / M.S), 'inverted-ratio']],
  hints: H('In series, resistances add.', 'In parallel, they’re reduced (F15).', '10 × 0.020 ÷ 5.'), sol: '10 × 0.020 ÷ 5 = 0.040 Ω = 40 mΩ.' });
q({ id: 'pk-sag', L: 3, skill: 'battery-pack', level: 'Engineer', unit: 'V', prompt: 'At the 16.7 A peak, the pack’s 36 V emf and 0.040 Ω inside. Terminal voltage, V = emf − Ir?',
  ans: M.V_TERM, traps: [[PACK.V + M.I_PEAK * PACK.r, 'added-sag', 'Inside resistance lowers the voltage.'], [M.I_PEAK * PACK.r, 'sag-for-v', 'That’s the drop. Subtract it from 36.']],
  hints: H('Ir first.', '16.7 × 0.040 = 0.667 V.', 'Subtract.'), sol: '36 − 0.667 = 35.3 V.' });
q({ id: 'pk-cell-i', L: 3, skill: 'parallel', level: 'Apply', unit: 'A', prompt: 'At the 16.7 A peak, how much flows through each of the 5 strings?',
  ans: M.I_PEAK / M.P, traps: [[M.I_PEAK / M.S, 'series-splits-current', 'Cells in series carry the same current: divide by the strings.'], [M.I_PEAK / 50, 'all-cells']],
  hints: H('Identical parallel strings share equally.', 'Five of them.', '16.7 ÷ 5.'), sol: '16.7 ÷ 5 = 3.33 A per string, and through each cell in it.' });
wr({ id: 'pk-write', L: 3, skill: 'battery-pack', level: 'Apply', prompt: `${M.STORY.first}: “Why 10 in series and 5 in parallel? What does each number buy us?”`,
  hints: H('What did S set?', 'What did P set?', 'And the internal resistance?'),
  rubric: 'A good answer: S = 10 sets the 36 V; P = 5 sets the 21 Ah, so 756 Wh; more strings also lower the internal resistance, so less sag and heat.' });
q({ id: 'kc-pk-1', L: 3, skill: 'equivalent-resistance', level: 'Explore', unit: 'Ω', prompt: '6.0 Ω and 9.0 Ω in series. Equivalent?', ans: ser(6.0, 9.0), traps: [[par(6.0, 9.0), 'parallel-for-series']], hints: H('Add.'), sol: '6.0 + 9.0 = 15 Ω.' });
q({ id: 'kc-pk-2', L: 3, skill: 'equivalent-resistance', level: 'Apply', unit: 'Ω', prompt: '10 Ω and 15 Ω in parallel. Equivalent?', ans: par(10, 15), traps: [[ser(10, 15), 'series-for-parallel']], hints: H('1/R_p = 1/10 + 1/15.', 'Add the fractions.', 'Flip.'), sol: '1/10 + 1/15 = 1/6, so 6.0 Ω.' });
q({ id: 'kc-pk-3', L: 3, skill: 'battery-pack', level: 'Explore', unit: 'V', prompt: '14 model cells in series. Voltage?', ans: CELL.V * 14, traps: [[CELL.V, 'parallel-for-series']], hints: H('Add.'), sol: '14 × 3.6 = 50.4 V.' });
ch({ id: 'kc-pk-4', L: 3, skill: 'parallel', level: 'Apply', prompt: 'A parallel branch is added across the same supply. The total current from the supply…',
  options: [['increases', true], ['decreases', false, 'series-for-parallel'], ['stays the same', false, 'same-value'], ['drops to zero in the old branches', false, 'full-voltage', 'The old branches still have the full voltage.']],
  hints: H('Each branch draws its own current.', 'They add.'), sol: 'One more branch, one more current to add.' });

// ================================================================ Lesson 4: Electrical Power and Energy (phys1.electrical-power)
const I2R = (I, R) => M.powerI2R(I, R);
q({ id: 'pw-rated-i', L: 4, skill: 'electric-power', level: 'Explore', unit: 'A', prompt: 'The motor’s rated 250 W (F27) from the 36 V pack. Current?',
  ans: M.I_RATED, traps: [[M.RATED_W * PACK.V, 'multiplied'], [PACK.V / M.RATED_W, 'inverted-ratio']], hints: H('P = IV.', 'I = P ÷ V.', '250 ÷ 36.'), sol: '250 W ÷ 36 V = 6.94 A.' });
q({ id: 'pw-peak-i', L: 4, skill: 'electric-power', level: 'Explore', unit: 'A', prompt: 'The model 600 W peak from 36 V. Current?',
  ans: M.I_PEAK, traps: [[M.PEAK_W * PACK.V, 'multiplied'], [PACK.V / M.PEAK_W, 'inverted-ratio']], hints: H('Same method.', '600 ÷ 36.'), sol: '600 W ÷ 36 V = 16.7 A.' });
q({ id: 'pw-pack-heat', L: 4, skill: 'electric-power', level: 'Apply', unit: 'W', prompt: 'At the 16.7 A peak, the heat made inside the pack’s 0.040 Ω, P = I²R?',
  ans: I2R(M.I_PEAK, PACK.r), traps: [[M.I_PEAK * PACK.r, 'forgot-square', 'Square the current.'], [M.I_PEAK * M.I_PEAK / PACK.r, 'divided']], hints: H('Square the current.', '16.7² ≈ 278.', '× 0.040.'), sol: '16.67² × 0.040 = 11.1 W.' });
q({ id: 'pw-cable-thick', L: 4, skill: 'electric-power', level: 'Apply', unit: 'W', prompt: 'At 16.7 A, the heat in the thick cable’s 6.88 mΩ?',
  ans: I2R(M.I_PEAK, M.R_THICK), traps: [[M.I_PEAK * M.R_THICK * 1000, 'forgot-square'], [I2R(M.I_PEAK, M.R_THICK) * 1000, 'milli-slip', '6.88 mΩ is 0.00688 Ω.']], hints: H('I²R with R in ohms.', '0.00688 Ω.', '278 × 0.00688.'), sol: '278 × 0.00688 = 1.91 W.' });
q({ id: 'pw-cable-thin', L: 4, skill: 'electric-power', level: 'Apply', unit: 'W', prompt: 'The same current in the thin cable’s 34.4 mΩ?',
  ans: I2R(M.I_PEAK, M.R_THIN), traps: [[I2R(M.I_PEAK, M.R_THICK), 'same-value'], [I2R(M.I_PEAK, M.R_THICK) / 5, 'inverse-area']], hints: H('Same method.', 'Five times the R.'), sol: '278 × 0.0344 = 9.56 W: five times the heat, in a cable a fifth as thick.' });
ch({ id: 'pw-where', L: 4, skill: 'electric-power', level: 'Explore', prompt: 'Where does the I²R power in the cable go?',
  options: [['it heats the cable', true], ['it charges the battery', false, 'heat-vanishes', 'It flows away from the pack.'], ['it disappears', false, 'heat-vanishes', 'Energy doesn’t vanish: it becomes heat.'], ['it turns the motor', false, 'heat-vanishes', 'That’s the motor’s share, not the cable’s.']],
  hints: H('What does F16 say about heating?', 'Energy isn’t lost.', 'It warms the wire.'), sol: 'Power through a resistance becomes heat (F16).' });
q({ id: 'pw-wh-j', L: 4, skill: 'watt-hours', level: 'Apply', unit: 'MJ', only: ['J', 'kJ', 'MJ'], prompt: 'The pack’s 756 Wh in joules, in MJ?',
  ans: M.whToJoules(PACK.Wh) / 1e6, traps: [[PACK.Wh * 60 / 1e6, 'minutes-not-hours'], [PACK.Wh / 3600, 'divided']], hints: H('1 Wh = 3,600 J.', '756 × 3,600.', '÷ 10⁶.'), sol: '756 × 3,600 = 2,721,600 J = 2.72 MJ.' });
q({ id: 'pw-kwh', L: 4, skill: 'watt-hours', level: 'Apply', unit: 'kWh', only: ['kWh'], prompt: 'Charging the pack from empty to full on each of 10 days. Energy in kWh (charger losses ignored)?',
  ans: PACK.Wh * 10 / 1000, traps: [[PACK.Wh * 10, 'kilo-slip'], [PACK.Wh / 1000, 'one-day', 'That’s one day.']], hints: H('10 × 756 Wh.', '1 kWh = 1,000 Wh.', '÷ 1000.'), sol: '10 × 756 = 7,560 Wh = 7.56 kWh.' });
q({ id: 'pw-ah', L: 4, skill: 'watt-hours', level: 'Apply', unit: 'Ah', prompt: 'A model 36 V battery holds 500 Wh. Its capacity, in Ah?',
  ans: 500 / 36, traps: [[500 * 36, 'multiplied'], [36 / 500, 'inverted-ratio']], hints: H('Wh = V × Ah.', 'Ah = Wh ÷ V.', '500 ÷ 36.'), sol: '500 ÷ 36 = 13.9 Ah.' });
q({ id: 'pw-range', L: 4, skill: 'range', level: 'Apply', unit: 'km', prompt: 'At a model use of 20 Wh/km, how far could 756 Wh go?',
  ans: PACK.Wh / M.WH_PER_KM, traps: [[PACK.Wh * M.WH_PER_KM, 'multiplied'], [M.WH_PER_KM / PACK.Wh, 'inverted-ratio']], hints: H('Distance = energy ÷ energy per km.', '756 ÷ 20.'), sol: '756 ÷ 20 = 37.8 km, one model estimate.' });
ch({ id: 'pw-range-why', L: 4, skill: 'range', level: 'Explore', prompt: 'Why is your range only an estimate?',
  options: [['Real energy use per km changes with the ground, the rider and the assist level; 20 Wh/km is a model value.', true],
    ['Because the pack loses charge sitting still', false, 'range-is-fixed', 'Maybe, but that’s not why this estimate is rough.'], ['Because 756 Wh is a guess', false, 'range-is-fixed', '756 Wh is the model pack’s energy.'],
    [`It isn’t: every ${M.STORY.bike} goes exactly the same distance`, false, 'range-is-fixed', 'The use rate changes from ride to ride.']],
  hints: H('Where did 20 Wh/km come from?', 'Is every ride the same?'), sol: 'The answer is only as good as its use rate (disclaimer 5).' });
q({ id: 'pw-runtime', L: 4, skill: 'range', level: 'Apply', unit: 'h', prompt: 'If the motor drew a steady 250 W (model), how long would 756 Wh last, in hours?',
  ans: M.runTimeHours(PACK.Wh, M.RATED_W), traps: [[PACK.Wh * M.RATED_W, 'multiplied'], [PACK.Wh / M.PEAK_W, 'peak-for-rated', 'Use 250 W, not the peak.']], hints: H('Time = energy ÷ power.', '756 ÷ 250.'), sol: '756 ÷ 250 = 3.02 h.' });
q({ id: 'pw-climb-mech', L: 4, skill: 'motor-climb', level: 'Apply', unit: 'W', prompt: '100 kg of rider and bike climb at 3.0 m/s up a 15% grade. Power to lift them, P = m·g·v·sin θ (θ = tan⁻¹ 0.15)?',
  ans: M.P_CLIMB, traps: [[M.M_RIDE * G * M.V_CLIMB * M.GRADE, 'tan-for-sin', '15% is tan θ; you need sin θ.'], [M.M_RIDE * G * M.V_CLIMB, 'forgot-grade', 'Only the climbing part counts: × sin θ.']],
  hints: H('θ = tan⁻¹ 0.15 ≈ 8.53°.', 'sin θ ≈ 0.148.', '100 × 9.8 × 3.0 × 0.148.'), sol: '100 × 9.8 × 3.0 × sin 8.53° ≈ 436 W.' });
q({ id: 'pw-rider', L: 4, skill: 'motor-climb', level: 'Explore', unit: 'W', prompt: 'The motor gives 250 W of that. The rider’s share?',
  ans: M.P_CLIMB - M.RATED_W, traps: [[M.P_CLIMB, 'same-value'], [M.P_CLIMB + M.RATED_W, 'added']], hints: H('Total − motor.', 'Your climb power − 250.'), sol: '436 − 250 = 186 W.' });
q({ id: 'pw-motor-elec', L: 4, skill: 'motor-climb', level: 'Apply', unit: 'W', prompt: 'The motor is 80% efficient (model). Electrical power for its 250 W?',
  ans: M.P_ELEC, traps: [[M.RATED_W * M.EFF, 'efficiency-backwards', 'The input is bigger than the output.'], [M.RATED_W, 'same-value']], hints: H('Out = efficiency × in.', 'In = out ÷ efficiency.', '250 ÷ 0.80.'), sol: '250 ÷ 0.80 = 312.5 W.' });
q({ id: 'pw-motor-i', L: 4, skill: 'motor-climb', level: 'Engineer', unit: 'A', prompt: 'That 312.5 W from the 36 V pack. Current?',
  ans: M.I_CLIMB, traps: [[M.I_RATED, 'forgot-efficiency', 'Use the 312.5 W the pack gives, not the 250 W the motor delivers.'], [M.P_ELEC * PACK.V, 'multiplied']], hints: H('I = P ÷ V.', 'Use the electrical power.', '312.5 ÷ 36.'), sol: '312.5 ÷ 36 = 8.68 A.' });
q({ id: 'pw-charge-750', L: 4, skill: 'watt-hours', level: 'Explore', unit: 'W', prompt: 'One maker’s 750 Wh battery takes about 6 hours on its 4 A charger (F17). Average charging power?',
  ans: 750 / 6, traps: [[750 * 6, 'multiplied'], [6 / 750, 'inverted-ratio']], hints: H('Power = energy ÷ time.', '750 ÷ 6.'), sol: '750 Wh ÷ 6 h = 125 W on average (charger losses ignored).' });
q({ id: 'pw-charge-500', L: 4, skill: 'watt-hours', level: 'Apply', unit: 'W', prompt: 'A trail-centre station filled a 500 Wh battery in 3 hours (F19). Average power?',
  ans: 500 / 3, traps: [[500 * 3, 'multiplied'], [500 / 6, 'wrong-time']], hints: H('Power = energy ÷ time.', '500 ÷ 3.'), sol: '500 Wh ÷ 3 h = 167 W.' });
q({ id: 'pw-charge-fast', L: 4, skill: 'watt-hours', level: 'Apply', unit: 'W', prompt: 'The same station gave it 50% in the first hour (F19). Average power in that hour?',
  ans: 250 / 1, traps: [[500 / 3, 'average-for-first', 'That’s the whole 3 hours.'], [500, 'whole-battery', 'Only half went in.']], hints: H('50% of 500 Wh.', 'In 1 hour.'), sol: '250 Wh ÷ 1 h = 250 W: faster than the 3-hour average.' });
wr({ id: 'pw-write', L: 4, skill: 'motor-climb', level: 'Apply', prompt: `${M.STORY.first}: “The climb needs 436 W but the motor gives 250 W, and the pack gives 312.5 W. Explain all three numbers.”`,
  hints: H('Who supplies the rest?', 'Why does the pack give more than 250?', 'Where does the difference go?'),
  rubric: 'A good answer: the rider makes up 186 W; the pack gives 312.5 W because the motor is 80% efficient (model), and the other 62.5 W becomes heat.' });
q({ id: 'kc-pw-1', L: 4, skill: 'electric-power', level: 'Explore', unit: 'W', prompt: '2.0 A through 6.0 Ω. Power, I²R?', ans: I2R(2.0, 6.0), traps: [[2.0 * 6.0, 'forgot-square']], hints: H('Square I.'), sol: '2.0² × 6.0 = 24 W.' });
q({ id: 'kc-pw-2', L: 4, skill: 'watt-hours', level: 'Explore', unit: 'kJ', prompt: '2.5 Wh in kJ?', ans: M.whToJoules(2.5) / 1000, traps: [[2.5 * 60 / 1000, 'minutes-not-hours']], hints: H('× 3,600.'), sol: '2.5 × 3,600 = 9,000 J = 9.0 kJ.' });
q({ id: 'kc-pw-3', L: 4, skill: 'range', level: 'Explore', unit: 'km', prompt: '600 Wh at 15 Wh/km (model). Range?', ans: 600 / 15, traps: [[600 * 15, 'multiplied']], hints: H('Wh ÷ Wh/km.'), sol: '600 ÷ 15 = 40 km.' });
q({ id: 'kc-pw-4', L: 4, skill: 'motor-climb', level: 'Apply', unit: 'W', prompt: 'A motor gives 180 W at 75% efficiency. Electrical input?', ans: M.inputPower(180, 0.75), traps: [[180 * 0.75, 'efficiency-backwards']], hints: H('÷ efficiency.'), sol: '180 ÷ 0.75 = 240 W.' });

// ================================================================ Lesson 5: Magnetism, Motors, and Generators (phys1.magnetism-and-induction)
const C5 = M.COIL, kmh = M.kmh;
ch({ id: 'mt-rhr', L: 5, skill: 'magnetic-field', level: 'Explore', prompt: 'Seen end-on, the magnetic field round the straight main cable forms…',
  options: [['circles round the cable', true], ['straight lines pointing away from the cable', false, 'field-lines-radial', 'That’s the electric field of a charge.'], ['straight lines along the cable', false, 'field-lines-radial', 'The field curls round it.'],
    ['nothing, copper isn’t magnetic', false, 'magnet-for-charge', 'The current makes the field, not the metal.']],
  hints: H('Right thumb along the current.', 'Fingers curl…', '…round it (F22).'), sol: 'Circles centred on the wire (RHR-2, F22).' });
q({ id: 'mt-cable-b', L: 5, skill: 'magnetic-field', level: 'Apply', unit: 'μT', prompt: 'The cable carries 16.7 A at peak. The field 1.0 cm away, B = μ₀I/2πr (μ₀ = 4π × 10⁻⁷ T·m/A), in μT?',
  ans: uT(wireB(M.I_PEAK, 0.010)), traps: [[uT(MU_0 * M.I_PEAK / 0.010), 'forgot-2pi'], [uT(wireB(M.I_PEAK, 1.0)), 'cm-not-m', '1.0 cm is 0.010 m.']],
  hints: H('r in m: 0.010 m.', 'μ₀ ÷ 2π = 2 × 10⁻⁷.', '2 × 10⁻⁷ × 16.7 ÷ 0.010, then in μT.'), sol: '2 × 10⁻⁷ × 16.67 ÷ 0.010 = 3.33 × 10⁻⁴ T = 333 μT.' });
q({ id: 'mt-cable-2cm', L: 5, skill: 'magnetic-field', level: 'Apply', unit: 'μT', prompt: 'And 2.0 cm away?',
  ans: uT(wireB(M.I_PEAK, 0.020)), traps: [[uT(wireB(M.I_PEAK, 0.010)) / 4, 'inverse-square', 'A wire’s field goes as 1/r, not 1/r².'], [uT(wireB(M.I_PEAK, 0.010)), 'same-value']], hints: H('B ∝ 1/r.', 'Twice as far.', 'Half.'), sol: 'Half of 333 μT: 167 μT.' });
q({ id: 'mt-sensor-hz', L: 5, skill: 'magnetic-field', level: 'Apply', unit: 'Hz', prompt: 'A spoke magnet passes the sensor once per wheel turn. The wheel’s circumference is 2.326 m (F26). At 25 km/h, the EU cut-off speed (F27), how many pulses per second?',
  ans: M.F_PULSE, traps: [[M.CUT_KMH / M.CIRC, 'kmh-not-ms', 'Change km/h to m/s first.'], [kmh(M.CUT_KMH) * M.CIRC, 'multiplied']], hints: H('25 km/h in m/s: ÷ 3.6.', 'Turns per second = speed ÷ circumference.', '6.94 ÷ 2.326.'), sol: '25 ÷ 3.6 = 6.94 m/s; 6.94 ÷ 2.326 = 2.99 pulses per second.' });
q({ id: 'mt-sensor-t', L: 5, skill: 'magnetic-field', level: 'Apply', unit: 'ms', prompt: 'At that speed, the time between pulses, in ms?',
  ans: 1000 / M.F_PULSE, traps: [[M.F_PULSE, 'same-value'], [1000 * M.CIRC / M.CUT_KMH, 'kmh-not-ms']], hints: H('Time = 1 ÷ rate.', 'Your pulse rate, then 1 ÷ it, in ms.'), sol: '1 ÷ 2.99 = 0.335 s = 335 ms.' });
ch({ id: 'mt-honest', L: 5, skill: 'magnetic-field', level: 'Explore', prompt: 'One maker’s system goes into a limp-home mode with reduced output when it detects that the speed signal has been manipulated (F25). Why does the signal matter so much?',
  options: [['The motor must cut out before 25 km/h (F27), and the pulses are how it knows the speed; a false signal could let it assist past the legal limit.', true],
    ['To save the battery', false, 'not-the-reason', 'Reduced output does save energy, but the reason is the legal cut-off.'], ['Because the magnet wears out', false, 'not-the-reason', 'This is about a manipulated signal, not wear.'],
    ['So the rider pedals harder for exercise', false, 'not-the-reason', 'It’s about the speed limit for the motor.']],
  hints: H('What does the law say about 25 km/h?', 'How does the motor know the speed?', 'Put them together.'), sol: 'Assistance is tied to the true speed, so the signal must be honest (F25, F27).' });
q({ id: 'mt-force', L: 5, skill: 'motor-principle', level: 'Apply', unit: 'mN', prompt: 'One side of the model coil: 5.0 cm of wire in a 0.80 T field, carrying 15 A, at 90°. Force, F = IlB, in mN?',
  ans: M.wireForce(C5.I, C5.side, C5.B) * 1000, traps: [[C5.I * C5.side / C5.B * 1000, 'divided'], [C5.I * 5.0 * C5.B * 1000, 'cm-not-m']], hints: H('l in m: 0.050 m.', 'I × l × B.', 'Then in mN.'), sol: '15 × 0.050 × 0.80 = 0.60 N = 600 mN.' });
q({ id: 'mt-force-angle', L: 5, skill: 'motor-principle', level: 'Apply', unit: 'mN', prompt: 'The same wire at 30° to the field. Force, in mN?',
  ans: M.wireForce(C5.I, C5.side, C5.B, 30) * 1000, traps: [[C5.I * C5.side * C5.B * Math.cos(Math.PI / 6) * 1000, 'cos-for-sin', 'It’s sin θ.'], [M.wireForce(C5.I, C5.side, C5.B) * 1000, 'same-value']],
  hints: H('F = IlB sin θ.', 'sin 30° = 0.5.', 'The 90° force × 0.5.'), sol: '600 mN × 0.5 = 300 mN.' });
q({ id: 'mt-torque', L: 5, skill: 'motor-principle', level: 'Engineer', unit: 'N·m', kind: 'torque', prompt: 'The model coil: 50 turns, 20 cm², 0.80 T, 15 A, at its best angle. Torque, τ = NIAB?',
  ans: M.coilTorque(C5.N, C5.I, C5.A, C5.B), traps: [[M.coilTorque(C5.N, C5.I, 20, C5.B), 'cm2-not-m2', '1 cm² = 10⁻⁴ m².'], [M.coilTorque(1, C5.I, C5.A, C5.B), 'forgot-turns', '× N for 50 turns.']],
  hints: H('A in m²: 20 cm² = 2.0 × 10⁻³ m².', 'N × I × A × B.', '50 × 15 × 0.0020 × 0.80.'), sol: '50 × 15 × 0.0020 × 0.80 = 1.20 N·m.' });
ch({ id: 'mt-switch', L: 5, skill: 'motor-principle', level: 'Apply', prompt: 'On the motor bench with switching off, the coil swings and stops. Why must a motor switch its current (F21)?',
  options: [['so the torque keeps pushing the same way as the coil turns past each half turn', true], ['to save energy', false, 'no-switching', 'Without switching it doesn’t turn at all.'], ['to make the magnets stronger', false, 'no-switching', 'The magnets stay the same.'], ['it doesn’t need to; it turns anyway', false, 'no-switching', 'Try the bench: it stops.']],
  hints: H('What happens to the torque past the halfway point?', 'It would reverse.', 'Flip the current to flip it back.'), sol: 'Reversing the current keeps the torque in one direction (F21).' });
ch({ id: 'mt-brushless', L: 5, skill: 'motor-principle', level: 'Explore', prompt: 'In the e-MTB’s brushless mid-drive, what switches the electromagnets’ polarity (F23)?',
  options: [['transistors', true], ['carbon brushes', false, 'brushed-for-brushless', 'That’s a brushed motor; this one is brushless.'], ['the rider’s pedalling', false, 'brushed-for-brushless', 'The pedals turn the cranks, not the switching.'], ['the permanent magnets flip on their own', false, 'brushed-for-brushless', 'Permanent magnets keep their poles.']],
  hints: H('F23 names it.', 'Not brushes.', 'Electronic switches.'), sol: '“Transistors manipulate the polarity of these electromagnets” (F23).' });
const TC = M.TEST_COIL;
q({ id: 'mt-faraday', L: 5, skill: 'induction', level: 'Apply', unit: 'mV', prompt: 'A magnet pushed into a 100-turn test coil changes the flux through it by 4.0 × 10⁻⁵ Wb in 0.010 s. The emf, in mV?',
  ans: mV(Math.abs(M.faradayEmf(TC.N, TC.dPhi, TC.dt))), traps: [[mV(TC.dPhi / TC.dt), 'forgot-turns', 'Every turn adds: × N.'], [mV(TC.N * TC.dPhi * TC.dt), 'multiplied', 'Divide by the time.']],
  hints: H('emf = N ΔΦ ÷ Δt (its size).', 'ΔΦ ÷ Δt = 4.0 × 10⁻³ V.', '× 100, then in mV.'), sol: '100 × 4.0 × 10⁻⁵ ÷ 0.010 = 0.40 V = 400 mV.' });
ch({ id: 'mt-faraday-slow', L: 5, skill: 'induction', level: 'Explore', prompt: 'The same magnet pushed in twice as slowly. The emf is…',
  options: [['half as big', true], ['twice as big', false, 'inverted-ratio'], ['the same', false, 'same-value', 'The rate of change matters.'], ['zero', false, 'still-magnet', 'It still changes, just slower.']],
  hints: H('Δt is doubled.', 'Δt is below the line.', 'Half.'), sol: 'The same ΔΦ over twice the time: half the emf.' });
ch({ id: 'mt-lenz', L: 5, skill: 'induction', level: 'Apply', prompt: 'As the magnet’s north pole is pushed into the coil, the coil’s induced current makes a field that…',
  options: [['pushes back against the incoming north pole', true], ['pulls the magnet in faster', false, 'lenz-reversed', 'That would make energy from nothing.'], ['has no direction', false, 'lenz-reversed', 'It always opposes the change.'], ['only appears once the magnet stops', false, 'still-magnet', 'A still magnet makes no emf.']],
  hints: H('Lenz’s law (F30).', 'It opposes the change.', 'The change is “more north coming in”.'), sol: 'Induction opposes the change in flux (F30).' });
q({ id: 'mt-backemf', L: 5, skill: 'induction', level: 'Engineer', unit: 'A', prompt: 'Model motor: a 36 V supply, 32 V of back emf at running speed, a 0.50 Ω winding. Current, I = (V − emf_back) ÷ R?',
  ans: M.motorCurrent(M.BACK.V, M.BACK.emf, M.BACK.R), traps: [[M.BACK.V / M.BACK.R, 'forgot-back-emf', 'That’s at a standstill, with no back emf.'], [(M.BACK.V + M.BACK.emf) / M.BACK.R, 'added-emf', 'Back emf opposes: subtract.']],
  hints: H('The back emf opposes the supply.', '36 − 32 = 4 V.', '÷ 0.50.'), sol: '(36 − 32) ÷ 0.50 = 8.0 A.' });
ch({ id: 'mt-start', L: 5, skill: 'induction', level: 'Apply', prompt: 'Why does a motor draw the most current just as it starts (F32)?',
  options: [['it isn’t turning yet, so there’s no back emf to oppose the supply', true], ['the magnets are cold', false, 'forgot-back-emf', 'Temperature isn’t the reason.'], ['the battery pushes harder at first', false, 'forgot-back-emf', 'The supply is the same; the opposition is missing.'], ['it doesn’t: current is always the same', false, 'same-value', 'F32: it draws more at first.']],
  hints: H('Back emf grows with…', '…speed (F32).', 'At rest?'), sol: 'At rest the back emf is zero (F32).' });
const GN = M.GEN;
q({ id: 'mt-gen-peak', L: 5, skill: 'generators', level: 'Apply', unit: 'V', prompt: 'A model generator coil: 200 turns, 2.0 × 10⁻³ m², 0.25 T, turning at 40 rad/s. Peak emf, emf₀ = NABω?',
  ans: M.generatorPeakEmf(GN.N, GN.A, GN.B, GN.w), traps: [[M.generatorPeakEmf(GN.N, GN.A, GN.B, 1), 'forgot-omega', 'Include ω.'], [M.generatorPeakEmf(GN.N, GN.A, GN.B, GN.w / (2 * Math.PI)), 'f-for-omega', 'Use ω in rad/s, not turns per second.']],
  hints: H('Multiply all four.', '200 × 0.0020 × 0.25 = 0.10.', '× 40.'), sol: '200 × 0.0020 × 0.25 × 40 = 4.00 V.' });
ch({ id: 'mt-gen-double', L: 5, skill: 'generators', level: 'Explore', prompt: 'The same coil turned twice as fast. Its peak emf…',
  options: [['doubles', true], ['quadruples', false, 'squared-charge', 'ω isn’t squared.'], ['stays the same', false, 'same-value'], ['halves', false, 'inverted-ratio']], hints: H('emf₀ = NABω.', 'ω doubled.'), sol: 'Proportional to ω (F31).' });
q({ id: 'mt-dynamo-i', L: 5, skill: 'generators', level: 'Explore', unit: 'mA', prompt: 'A hub dynamo is rated 6 V, 3 W (F34). The current it gives at its rating, in mA?',
  ans: M.DYN.W / M.DYN.V * 1000, traps: [[M.DYN.W * M.DYN.V * 1000, 'multiplied'], [M.DYN.V / M.DYN.W * 1000, 'inverted-ratio']], hints: H('I = P ÷ V.', '3 ÷ 6 A.', 'In mA.'), sol: '3 W ÷ 6 V = 0.5 A = 500 mA.' });
q({ id: 'mt-dynamo-r', L: 5, skill: 'generators', level: 'Apply', unit: 'Ω', prompt: 'Model the lamp as a fixed resistor. Its resistance, R = V²/P?',
  ans: M.DYN.V ** 2 / M.DYN.W, traps: [[M.DYN.V / M.DYN.W, 'forgot-square'], [M.DYN.W / M.DYN.V ** 2, 'inverted-ratio']], hints: H('P = V² ÷ R.', 'R = V² ÷ P.', '36 ÷ 3.'), sol: '6² ÷ 3 = 12 Ω.' });
q({ id: 'mt-regen-wh', L: 5, skill: 'generators', level: 'Apply', unit: 'Wh', only: ['Wh', 'kWh'], prompt: 'The claim check. 100 kg drops 300 m on a descent. The most energy it could ever give back, m·g·h, with no losses at all, in Wh?',
  ans: M.E_DESC_WH, traps: [[M.E_DESC_J, 'joules-for-wh', 'That’s joules. ÷ 3,600 for Wh.'], [M.M_RIDE * M.DESCENT / 3600, 'forgot-g']], hints: H('m·g·h in J.', '100 × 9.8 × 300.', '÷ 3,600.'), sol: '100 × 9.8 × 300 = 294,000 J = 81.7 Wh.' });
nq({ id: 'mt-regen-pct', L: 5, skill: 'generators', level: 'Apply', word: 'as a percentage', prompt: 'That 81.7 Wh as a percentage of the 756 Wh pack?',
  ans: M.E_DESC_WH / PACK.Wh * 100, traps: [[M.E_DESC_WH / PACK.Wh, 'forgot-100'], [PACK.Wh / M.E_DESC_WH, 'ratio-upside-down']], hints: H('Share = part ÷ whole.', '81.7 ÷ 756.', '× 100.'), sol: '81.7 ÷ 756 × 100 = 10.8%: and that’s before any loss.' });
ch({ id: 'mt-regen-claim', L: 5, skill: 'generators', level: 'Apply', prompt: 'A magazine says “Mid-drive motors aren’t dynamos” and puts a hub motor’s recharging potential “in single digit percentages” (F24). What do your numbers say?',
  options: [['Even with no losses, a 300 m descent could give back only about 11% of the pack; brakes, air, rolling and the motor’s and battery’s losses take much of that, so single digits is believable.', true],
    ['The descent could refill the pack', false, 'free-energy', 'The ceiling is under 11%.'], ['The descent gives back exactly 10.8%', false, 'free-energy', 'That’s the most, with every loss ignored.'], ['A mid-drive recharges fully if you pedal backwards', false, 'free-energy', 'Nothing in the sources says so.']],
  hints: H('What’s the most it could be?', 'What takes energy on the way down?', 'Compare with F24.'), sol: 'The ceiling is 10.8%; real recovery is far less, which fits F24.' });
wr({ id: 'mt-write', L: 5, skill: 'generators', level: 'Apply', prompt: 'A friend says: “My e-bike recharges itself on the way down, so the battery never runs out.” Reply with your numbers.',
  hints: H('Your ceiling.', 'The losses.', 'F24.'), rubric: 'A good answer gives the 81.7 Wh ceiling (10.8% of 756 Wh), says real recovery is far smaller, and that F24 says mid-drives aren’t dynamos.' });
q({ id: 'kc-mt-1', L: 5, skill: 'magnetic-field', level: 'Apply', unit: 'μT', prompt: '20 A in a straight wire. The field 5.0 cm away, in μT?', ans: uT(wireB(20, 0.050)), traps: [[uT(MU_0 * 20 / 0.050), 'forgot-2pi']], hints: H('μ₀I ÷ 2πr.', 'r = 0.050 m.'), sol: '2 × 10⁻⁷ × 20 ÷ 0.050 = 8.0 × 10⁻⁵ T = 80 μT.' });
q({ id: 'kc-mt-2', L: 5, skill: 'motor-principle', level: 'Apply', unit: 'mN', prompt: '8.0 A in 0.10 m of wire across a 0.50 T field, at 90°. Force, in mN?', ans: M.wireForce(8.0, 0.10, 0.50) * 1000, traps: [[8.0 * 0.10 / 0.50 * 1000, 'divided']], hints: H('IlB.'), sol: '8.0 × 0.10 × 0.50 = 0.40 N = 400 mN.' });
ch({ id: 'kc-mt-3', L: 5, skill: 'induction', level: 'Explore', prompt: 'A magnet held still inside a coil. The emf is…',
  options: [['zero', true], ['its biggest', false, 'still-magnet'], ['steady and positive', false, 'still-magnet'], ['growing', false, 'still-magnet']], hints: H('Is the flux changing?'), sol: 'No change in flux, no emf (F30).' });
ch({ id: 'kc-mt-4', L: 5, skill: 'generators', level: 'Explore', prompt: 'Turn an electric motor’s shaft with an outside force, and it becomes…',
  options: [['a generator', true], ['a magnet', false, 'brushed-for-brushless'], ['a resistor', false, 'free-energy'], ['nothing: it only works one way', false, 'free-energy', 'Motors and generators are the same machine run both ways.']], hints: H('F31.'), sol: '“a motor becomes a generator when its shaft rotates” (F31).' });

// ================================================================ Lesson 6: Electromagnetic Waves and Light (phys1.electromagnetic-waves)
const BLE = M.BLE;
ch({ id: 'rd-order', L: 6, skill: 'spectrum', level: 'Explore', prompt: 'Order these from lowest to highest frequency: the headlight’s visible light, Bluetooth, X-rays.',
  options: [['Bluetooth, visible light, X-rays', true], ['visible light, Bluetooth, X-rays', false, 'spectrum-order', 'Bluetooth’s microwaves are far below light.'], ['X-rays, visible light, Bluetooth', false, 'spectrum-order', 'That’s highest to lowest.'], ['they’re all the same frequency', false, 'speed-depends-on-f', 'Same speed, different frequencies.']],
  hints: H('F37’s order.', 'Radio and microwaves are lowest.', 'X-rays near the top.'), sol: 'Microwaves, then visible light, then X-rays (F37).' });
ch({ id: 'rd-band', L: 6, skill: 'spectrum', level: 'Explore', prompt: 'Bluetooth’s band, 2.402–2.480 GHz (F35), is in which part of the spectrum?',
  options: [['microwaves (next to microwave ovens’ 2.45 GHz, F37)', true], ['visible light', false, 'spectrum-order', 'Visible light is hundreds of THz.'], ['X-rays', false, 'spectrum-order'], ['sound', false, 'spectrum-order', 'Bluetooth is electromagnetic, not sound.']],
  hints: H('Compare with F37’s examples.', 'Ovens use 2.45 GHz.'), sol: 'Microwaves.' });
q({ id: 'rd-ble-lambda', L: 6, skill: 'em-wave-speed', level: 'Apply', unit: 'cm', prompt: 'The model Bluetooth frequency is 2.44 GHz. Wavelength, λ = c ÷ f, in cm?',
  ans: lambda(BLE.mid) * 100, traps: [[C_LIGHT / 2.44 * 100, 'ghz-not-hz', '2.44 GHz = 2.44 × 10⁹ Hz.'], [BLE.mid / C_LIGHT * 100, 'inverted-ratio']], hints: H('f in Hz: 2.44 × 10⁹.', '3.00 × 10⁸ ÷ 2.44 × 10⁹ m.', 'In cm.'), sol: '3.00 × 10⁸ ÷ 2.44 × 10⁹ = 0.123 m = 12.3 cm.' });
q({ id: 'rd-gps-lambda', L: 6, skill: 'em-wave-speed', level: 'Apply', unit: 'cm', prompt: 'GPS L1 at 1575.42 MHz (F36). Wavelength, in cm?',
  ans: lambda(M.GPS_L1) * 100, traps: [[C_LIGHT / 1575.42 * 100, 'mhz-not-hz'], [M.GPS_L1 / C_LIGHT * 100, 'inverted-ratio']], hints: H('MHz → Hz.', 'c ÷ f.', 'In cm.'), sol: '3.00 × 10⁸ ÷ 1.57542 × 10⁹ = 0.190 m = 19.0 cm.' });
q({ id: 'rd-led-f', L: 6, skill: 'em-wave-speed', level: 'Apply', unit: 'THz', prompt: 'The model headlight LED is blue, 450 nm. Its frequency, in THz?',
  ans: M.F_LED / 1e12, traps: [[C_LIGHT / M.LED_NM / 1e12, 'nm-not-m', '450 nm = 4.50 × 10⁻⁷ m.'], [M.LED_NM * 1e-9 / C_LIGHT / 1e12, 'inverted-ratio']], hints: H('λ in m: 450 × 10⁻⁹.', 'f = c ÷ λ.', 'In THz (10¹²).'), sol: '3.00 × 10⁸ ÷ 4.50 × 10⁻⁷ = 6.67 × 10¹⁴ Hz = 667 THz (6.67e14 Hz accepted).' });
ch({ id: 'rd-same-speed', L: 6, skill: 'em-wave-speed', level: 'Explore', prompt: 'The headlight’s light and the phone’s Bluetooth signal set off together over the same distance. Which arrives first?',
  options: [['they arrive together: both travel at c', true], ['the light, because it has a higher frequency', false, 'speed-depends-on-f', 'Frequency doesn’t change the speed.'], ['the radio signal, because it’s longer', false, 'speed-depends-on-f'], ['the light, because radio needs air', false, 'speed-depends-on-f', 'Both are electromagnetic; neither needs air.']],
  hints: H('Both are electromagnetic waves.', 'F37: one speed, c.'), sol: 'Every electromagnetic wave travels at c (F37).' });
q({ id: 'rd-photon', L: 6, skill: 'wave-particle', level: 'Apply', unit: 'eV', prompt: 'One photon of the 450 nm LED, at 667 THz. Its energy, E = hf (h = 4.14 × 10⁻¹⁵ eV·s), in eV?',
  ans: M.EV_LED, traps: [[H_EV * M.F_LED / 1e12, 'thz-not-hz', 'Use f in Hz.'], [H_EV / M.F_LED, 'divided']], hints: H('f in Hz: 6.67 × 10¹⁴.', 'h × f.'), sol: '4.14 × 10⁻¹⁵ × 6.67 × 10¹⁴ = 2.76 eV.' });
ch({ id: 'rd-in-range', L: 6, skill: 'wave-particle', level: 'Explore', prompt: 'Visible photons carry 1.63 to 3.26 eV (F38). Where does the LED’s 2.76 eV sit?',
  options: [['inside the range, toward the high-energy (blue) end', true], ['below the visible range', false, 'red-more-energy'], ['above it, in the ultraviolet', false, 'red-more-energy', '3.26 eV is the top; 2.76 is under it.'], ['exactly in the middle', false, 'red-more-energy', 'The middle is about 2.45 eV.']],
  hints: H('Compare 2.76 with both ends.'), sol: 'Inside, nearer the blue end.' });
ch({ id: 'rd-red-blue', L: 6, skill: 'wave-particle', level: 'Apply', prompt: 'Which photon carries more energy: red light at 700 nm or blue at 450 nm?',
  options: [['blue', true], ['red', false, 'red-more-energy', 'Longer wavelength means lower frequency, less energy.'], ['the same', false, 'same-value'], ['it depends on how bright', false, 'model-mixup', 'Brightness is how many photons, not each one’s energy.']],
  hints: H('E = hf.', 'Shorter λ → higher f.'), sol: 'Blue: higher frequency, more energy per photon.' });
ch({ id: 'rd-which-model', L: 6, skill: 'wave-particle', level: 'Apply', prompt: 'Which statement is right?',
  options: [['The wave model is the useful one for the bike’s radios (wavelengths of centimetres); the photon model matters for the LED’s light.', true],
    ['Light is only a wave, never a particle', false, 'model-mixup', 'E = hf treats it as photons (F38).'], ['Radio is a particle and light is a wave', false, 'model-mixup', 'Both are both; usefulness differs.'], ['Photons only exist for X-rays', false, 'model-mixup', 'Every EM wave comes as photons; radio’s are just tiny.']],
  hints: H('What did c = fλ describe?', 'What did E = hf describe?', 'How big is a radio photon’s energy?'), sol: 'Both are models of the same thing; each is more useful in some situations (HS-PS4-3).' });
q({ id: 'rd-ble-photon', L: 6, skill: 'wave-particle', level: 'Engineer', unit: 'μeV', prompt: 'One Bluetooth photon at 2.44 GHz. Its energy, in μeV?',
  ans: photon(BLE.mid) * 1e6, traps: [[photon(2.44) * 1e6, 'ghz-not-hz'], [photon(BLE.mid) * 1e3, 'micro-slip']], hints: H('E = hf with f in Hz.', '4.14 × 10⁻¹⁵ × 2.44 × 10⁹ eV.', '× 10⁶ for μeV.'), sol: '4.14 × 10⁻¹⁵ × 2.44 × 10⁹ = 1.01 × 10⁻⁵ eV = 10.1 μeV: about 270,000 times less than a blue photon.' });
nq({ id: 'rd-channels', L: 6, skill: 'em-devices', level: 'Apply', word: 'channels', prompt: 'Bluetooth LE’s channels run from 2.402 GHz to 2.480 GHz, 2 MHz apart (F35). How many channels, counting both ends?',
  ans: M.CHANNELS, traps: [[(BLE.hi - BLE.lo) / BLE.step, 'fencepost', 'Count both ends: gaps + 1.']], hints: H('Span ÷ spacing = gaps.', '78 MHz ÷ 2 MHz.', 'Channels = gaps + 1.'), sol: '78 ÷ 2 = 39 gaps, so 40 channels (F35).' });
ch({ id: 'rd-hop', L: 6, skill: 'em-devices', level: 'Explore', prompt: 'Bluetooth LE uses frequency hopping (F35). That means the link…',
  options: [['keeps switching between channels over time', true], ['sends on all 40 at once', false, 'energy-for-information'], ['gets faster as it hops', false, 'speed-depends-on-f'], ['turns into visible light', false, 'spectrum-order']], hints: H('Many channels.', '“Hopping”.'), sol: 'It moves between its channels (F35).' });
ch({ id: 'rd-gps-device', L: 6, skill: 'em-devices', level: 'Explore', prompt: `What does the ${M.STORY.bike}’s GPS receive?`,
  options: [['radio signals sent by satellites at 1575.42 MHz (F36)', true], ['light from the satellites', false, 'spectrum-order', 'GPS is radio, not light.'], ['signals sent by the phone', false, 'energy-for-information', 'That’s Bluetooth.'], ['magnetic pulses from the wheel', false, 'energy-for-information', 'That’s the speed sensor.']],
  hints: H('F36.'), sol: 'Satellite radio signals (F36).' });
ch({ id: 'rd-energy-device', L: 6, skill: 'em-devices', level: 'Apply', prompt: `Which of the ${M.STORY.bike}’s three uses electromagnetic waves mainly to carry energy rather than information?`,
  options: [['the headlight', true], ['the phone link', false, 'energy-for-information'], ['GPS', false, 'energy-for-information'], ['none of them', false, 'energy-for-information']], hints: H('Which one is there to light the trail?'), sol: 'The headlight sends energy as light; the radios carry data.' });
wr({ id: 'rd-write', L: 6, skill: 'em-devices', level: 'Apply', prompt: `${M.STORY.first}: “Explain to a customer how the ${M.STORY.bike} talks to their phone, finds itself on a map and lights the trail: one kind of wave, three jobs.”`,
  hints: H('Three frequencies.', 'Same speed.', 'Information or energy?'), rubric: 'A good answer names the three bands and frequencies, says all travel at c, and says the radios carry information while the light carries energy.' });
q({ id: 'kc-rd-1', L: 6, skill: 'em-wave-speed', level: 'Apply', unit: 'cm', prompt: 'A 900 MHz radio signal. Wavelength, in cm?', ans: lambda(900e6) * 100, traps: [[C_LIGHT / 900 * 100, 'mhz-not-hz']], hints: H('c ÷ f.'), sol: '3.00 × 10⁸ ÷ 9.00 × 10⁸ = 0.333 m = 33.3 cm.' });
ch({ id: 'kc-rd-2', L: 6, skill: 'spectrum', level: 'Explore', prompt: 'Which has the longest wavelength?',
  options: [['radio', true], ['visible light', false, 'spectrum-order'], ['X-rays', false, 'spectrum-order'], ['ultraviolet', false, 'spectrum-order']], hints: H('Lowest frequency…'), sol: 'Radio (F37).' });
q({ id: 'kc-rd-3', L: 6, skill: 'wave-particle', level: 'Apply', unit: 'eV', prompt: 'A 500 nm photon. Energy, in eV?', ans: photon(freqOf(500e-9)), traps: [[photon(freqOf(500e-9)) / 1e12, 'thz-not-hz']], hints: H('f = c ÷ λ.', 'E = hf.'), sol: 'f = 6.0 × 10¹⁴ Hz; 4.14 × 10⁻¹⁵ × 6.0 × 10¹⁴ = 2.48 eV.' });
ch({ id: 'kc-rd-4', L: 6, skill: 'em-devices', level: 'Explore', prompt: 'Which of these uses an electromagnetic wave to carry information?',
  options: [['the phone link', true], ['the headlight', false, 'energy-for-information'], ['the brake rotor', false, 'energy-for-information', 'That’s not electromagnetic.'], ['the frame’s paint', false, 'energy-for-information']], hints: H(), sol: 'Bluetooth carries data (F35).' });

// ================================================================ Engineer benches (optional)
{ const qa = 2.0e-12, qt = 1.0e-12, x = 0.5e-3, xB = 2.0e-3, fA = coulomb(qa, qt, x), fB = coulomb(qa, qt, xB - x);
  e({ id: 'e-pt-net', L: 1, skill: 'coulombs-law', unit: 'nN', prompt: 'Grain A (+2.0 pC) at 0 mm and grain B (+2.0 pC) at 2.0 mm. A test grain (+1.0 pC) at 0.5 mm. Net force on it, in nN?',
    ans: nN(fA - fB), traps: [[nN(fA + fB), 'added-opposing', 'The two pushes point opposite ways.'], [nN(fA), 'one-neighbour', 'B pushes too.']],
    hints: H('Find each force separately.', 'From A: r = 0.5 mm; from B: r = 1.5 mm.', 'They point opposite ways: subtract.'), sol: `${M.Q(nN(fA), 'nN')} − ${M.Q(nN(fB), 'nN')} = ${M.Q(nN(fA - fB), 'nN')}, away from A (toward B).` }); }
{ const d = 3.0, x = d / (1 + Math.sqrt(4));
  e({ id: 'e-pt-zero', L: 1, skill: 'electric-field', unit: 'mm', prompt: '+1.0 pC and +4.0 pC grains 3.0 mm apart. How far from the 1.0 pC grain is the field zero, in mm?',
    ans: x, traps: [[d / (1 + 4), 'forgot-root', 'Take the square root of the charge ratio.'], [d - x, 'wrong-side', 'Measure from the smaller charge.']],
    hints: H('Set kQ₁/x² = kQ₂/(3 − x)².', '(3 − x)/x = √4 = 2.', 'Solve.'), sol: '3 − x = 2x, so x = 1.00 mm from the 1.0 pC grain.' }); }
e({ id: 'e-pt-gun-electrons', L: 1, skill: 'charge', type: 'number', word: '× 10¹⁴ per second', prompt: 'The gun’s rating is 100 μA (F4). How many electrons leave each second, in units of 10¹⁴?',
  ans: M.GUN_I / E_CH / 1e14, traps: [[M.GUN_I * E_CH, 'multiplied'], [M.GUN_V / E_CH / 1e14, 'volt-for-amp', 'Use the current, 100 μA.']],
  hints: H('1 A = 1 C/s (F9).', '1.00 × 10⁻⁴ C each second.', '÷ 1.60 × 10⁻¹⁹.'), sol: '1.00 × 10⁻⁴ ÷ 1.60 × 10⁻¹⁹ = 6.25 × 10¹⁴ electrons per second.' });
e({ id: 'e-hn-al-area', L: 2, skill: 'resistance', unit: 'mm²', prompt: 'What area of aluminum cable, 1.0 m long, has the same resistance as the 2.5 mm² copper one, in mm²?',
  ans: M.A_THICK * RHO_AL / RHO_CU * 1e6, traps: [[M.A_THICK * RHO_CU / RHO_AL * 1e6, 'inverted-ratio'], [2.5, 'same-value']], hints: H('Same R means ρ/A equal.', 'A_Al = A_Cu × ρ_Al ÷ ρ_Cu.', '2.5 × 2.65 ÷ 1.72.'), sol: '2.5 × 2.65 ÷ 1.72 = 3.85 mm².' });
e({ id: 'e-hn-drop-pct', L: 2, skill: 'ohms-law', type: 'number', word: 'as a percentage', prompt: 'At the 16.7 A peak, the thin cable’s voltage drop as a percentage of 36 V?',
  ans: M.ohmVoltage(M.I_PEAK, M.R_THIN) / PACK.V * 100, traps: [[M.ohmVoltage(M.I_PEAK, M.R_THIN) / PACK.V, 'forgot-100'], [M.ohmVoltage(M.I_PEAK, M.R_THICK) / PACK.V * 100, 'wrong-cable']],
  hints: H('V = IR with 34.4 mΩ.', '0.573 V.', '÷ 36 × 100.'), sol: '16.67 × 0.0344 = 0.573 V; 0.573 ÷ 36 × 100 = 1.59%.' });
e({ id: 'e-hn-climb-ah', L: 2, skill: 'current', unit: 'Ah', prompt: 'On a 40-minute climb the pack supplies a steady 8.68 A (Lesson 4). Charge used, in Ah?',
  ans: M.I_CLIMB * 40 / 60, traps: [[M.I_CLIMB * 40, 'minutes-not-hours'], [M.I_RATED * 40 / 60, 'forgot-efficiency', 'Use the pack’s 8.68 A, not the 6.94 A rated current.']],
  hints: H('Q = It.', 'Time in hours: 40 ÷ 60.', '8.68 × 0.667.'), sol: '8.68 A × 0.667 h = 5.79 Ah.' });
e({ id: 'e-pk-mixed', L: 3, skill: 'equivalent-resistance', unit: 'Ω', prompt: '4.0 Ω and 8.0 Ω in series, and that pair in parallel with 36 Ω. Equivalent?',
  ans: par(ser(4.0, 8.0), 36), traps: [[ser(4.0, 8.0, 36), 'all-series'], [ser(4.0, par(8.0, 36)), 'wrong-grouping', 'Only the 8.0 Ω isn’t in parallel with the 36 Ω: the series pair is.']],
  hints: H('Combine the series pair first.', 'Then put it in parallel with 36 Ω.', '1/R = 1/12 + 1/36.'), sol: '4.0 + 8.0 = 12 Ω; 1/12 + 1/36 = 1/9, so 9.0 Ω.' });
{ const p4 = M.packOf(10, 4);
  e({ id: 'e-pk-sag4p', L: 3, skill: 'battery-pack', unit: 'mV', prompt: 'A 10S4P pack of the same cells at the 16.7 A peak. Voltage sag, in mV?',
    ans: mV(M.I_PEAK * p4.r), traps: [[mV(M.I_PEAK * PACK.r), 'same-value'], [mV(M.I_PEAK * CELL.r * 4 / 10), 'inverted-ratio']], hints: H('r = 10 × 0.020 ÷ 4.', '0.050 Ω.', 'I × r.'), sol: '16.67 × 0.050 = 0.833 V = 833 mV: a quarter more than 10S5P’s 667 mV.' }); }
e({ id: 'e-pk-terminal-power', L: 3, skill: 'battery-pack', unit: 'W', prompt: `At the peak, the power the ${M.STORY.bike}’s pack delivers at its terminals, V_terminal × I?`,
  ans: M.V_TERM * M.I_PEAK, traps: [[M.PEAK_W + I2R(M.I_PEAK, PACK.r), 'added-loss'], [I2R(M.I_PEAK, PACK.r), 'loss-for-delivered']], hints: H('35.33 V.', '× 16.67 A.', 'Or 600 − 11.1.'), sol: '35.33 × 16.67 = 588.9 W: the cells’ 600 W minus the 11.1 W kept as heat.' });
e({ id: 'e-pw-climb-wh', L: 4, skill: 'motor-climb', unit: 'Wh', prompt: 'The 15% climb rises 300 m at 3.0 m/s. Electrical energy the motor uses (312.5 W), in Wh?',
  ans: M.CLIMB_WH, traps: [[M.RATED_W * M.CLIMB_T / 3600, 'forgot-efficiency'], [M.P_ELEC * (M.CLIMB_H / M.GRADE / M.V_CLIMB) / 3600, 'horizontal-for-slope', 'Use the distance along the slope, 300 ÷ sin θ.']],
  hints: H('Distance along the slope = 300 ÷ sin θ.', 'Time = distance ÷ 3.0.', 'Energy = 312.5 × time, ÷ 3,600.'), sol: `${M.C0(M.SLOPE_LEN)} m, ${M.C0(M.CLIMB_T)} s, ${M.Q(M.CLIMB_WH, 'Wh')}.` });
e({ id: 'e-pw-climbs', L: 4, skill: 'range', type: 'number', word: 'climbs', prompt: 'How many full such climbs could the 756 Wh pack power (motor share only, model)?',
  ans: Math.floor(PACK.Wh / M.CLIMB_WH), traps: [[Math.ceil(PACK.Wh / M.CLIMB_WH), 'rounded-up', 'The 13th wouldn’t finish.']], hints: H('756 ÷ the climb’s Wh.', 'About 12.9.', 'Full climbs only.'), sol: '756 ÷ 58.5 ≈ 12.9: 12 full climbs.' });
e({ id: 'e-pw-loss-pct', L: 4, skill: 'electric-power', type: 'number', word: 'as a percentage', prompt: 'At the peak, the pack’s heat plus the thick cable’s heat as a percentage of 600 W?',
  ans: (I2R(M.I_PEAK, PACK.r) + I2R(M.I_PEAK, M.R_THICK)) / M.PEAK_W * 100, traps: [[I2R(M.I_PEAK, PACK.r) / M.PEAK_W * 100, 'forgot-cable'], [(I2R(M.I_PEAK, PACK.r) + I2R(M.I_PEAK, M.R_THIN)) / M.PEAK_W * 100, 'wrong-cable']],
  hints: H('11.1 + 1.91.', '÷ 600.', '× 100.'), sol: '(11.1 + 1.91) ÷ 600 × 100 = 2.17%.' });
e({ id: 'e-mt-pair', L: 5, skill: 'magnetic-field', unit: 'μT', prompt: 'The out and back cables run 1.0 cm apart with 16.7 A each, in opposite directions. Field midway between them, in μT?',
  ans: 2 * uT(wireB(M.I_PEAK, 0.005)), traps: [[0.001, 'cancel-everywhere', 'They cancel far away, not between.'], [uT(wireB(M.I_PEAK, 0.005)), 'one-wire']],
  hints: H('Each wire is 0.50 cm away.', 'Each gives 667 μT.', 'Between opposite currents the fields point the same way.'), sol: '2 × 667 μT = 1,333 μT; far away they nearly cancel.' });
e({ id: 'e-mt-regen40', L: 5, skill: 'generators', type: 'number', word: 'as a percentage', prompt: 'Suppose 40% of the 81.7 Wh ceiling reached the pack (a generous model value). What percentage of the 756 Wh pack is that?',
  ans: 0.40 * M.E_DESC_WH / PACK.Wh * 100, traps: [[M.E_DESC_WH / PACK.Wh * 100, 'forgot-losses'], [40, 'share-for-pack']], hints: H('0.40 × 81.7.', '÷ 756.', '× 100.'), sol: '0.40 × 81.7 = 32.7 Wh; 32.7 ÷ 756 × 100 = 4.32%.' });
e({ id: 'e-mt-us', L: 5, skill: 'magnetic-field', unit: 'Hz', prompt: 'The US definition uses a motor-only top speed under 20 mph (F28). Pulses per second at 20 mph (1 mph = 0.44704 m/s) on the 2.326 m wheel?',
  ans: M.F_US, traps: [[M.US_MPH / M.CIRC, 'mph-not-ms'], [M.pulseRate(kmh(M.US_MPH), M.CIRC), 'kmh-for-mph', 'That’s 20 km/h.']], hints: H('20 mph in m/s.', '8.94 m/s.', '÷ 2.326.'), sol: '20 × 0.44704 = 8.94 m/s; 8.94 ÷ 2.326 = 3.84 pulses per second.' });
e({ id: 'e-rd-photons', L: 6, skill: 'wave-particle', type: 'number', word: '× 10¹⁸ per second', prompt: 'A model headlight puts out 1.0 W of 450 nm light. Photons per second, in units of 10¹⁸ (1 eV = 1.60 × 10⁻¹⁹ J)?',
  ans: 1.0 / (M.EV_LED * E_CH) / 1e18, traps: [[1.0 / M.EV_LED / 1e18, 'ev-not-j'], [M.EV_LED * E_CH * 1e18, 'inverted-ratio']], hints: H('One photon: 2.76 eV in J.', '4.42 × 10⁻¹⁹ J.', '1.0 ÷ that.'), sol: '1.0 ÷ 4.42 × 10⁻¹⁹ = 2.26 × 10¹⁸ photons per second.' });
e({ id: 'e-rd-band-mm', L: 6, skill: 'em-wave-speed', unit: 'mm', prompt: 'The wavelength at Bluetooth’s lowest channel (2.402 GHz) minus at its highest (2.480 GHz), in mm?',
  ans: (lambda(BLE.lo) - lambda(BLE.hi)) * 1000, traps: [[(lambda(BLE.lo) - lambda(BLE.hi)) * 100, 'cm-for-mm'], [lambda(BLE.hi - BLE.lo) * 1000, 'lambda-of-difference', 'Find each wavelength, then subtract.']],
  hints: H('Two wavelengths.', '124.9 mm and 121.0 mm.', 'Subtract.'), sol: '124.9 − 121.0 = 3.93 mm.' });
e({ id: 'e-rd-ratio', L: 6, skill: 'spectrum', type: 'number', word: '× 10⁵', prompt: 'How many times higher is the LED’s frequency than Bluetooth’s 2.44 GHz, in units of 10⁵?',
  ans: M.F_LED / BLE.mid / 1e5, traps: [[BLE.mid / M.F_LED * 1e5, 'inverted-ratio'], [M.F_LED / BLE.mid / 1e4, 'power-slip']], hints: H('6.67 × 10¹⁴ ÷ 2.44 × 10⁹.'), sol: '6.67 × 10¹⁴ ÷ 2.44 × 10⁹ = 2.73 × 10⁵ times (and so is the photon energy).' });

// ================================================================ the Engineer challenge: the T-36 XL (10S6P)
const XLP = M.XL;
xl({ id: 'ch-wh', skill: 'battery-pack', unit: 'Wh', prompt: `The ${M.STORY.xl}’s 10S6P pack. Energy?`, ans: XLP.Wh, traps: [[PACK.Wh, 'same-value'], [CELL.V * 10 * CELL.Ah, 'forgot-parallel']], hints: H('36 V.', '6 × 4.2 = 25.2 Ah.', 'Multiply.'), sol: '36 × 25.2 = 907 Wh.' });
xl({ id: 'ch-r', skill: 'battery-pack', unit: 'mΩ', prompt: 'Its internal resistance, in mΩ?', ans: mOhm(XLP.r), traps: [[mOhm(PACK.r), 'same-value'], [mOhm(CELL.r * 6 / 10), 'inverted-ratio']], hints: H('10 × 0.020.', '÷ 6.', 'In mΩ.'), sol: '10 × 0.020 ÷ 6 = 0.0333 Ω = 33.3 mΩ.' });
xl({ id: 'ch-sag', skill: 'battery-pack', unit: 'mV', prompt: 'Sag at the 16.7 A peak, in mV?', ans: mV(M.I_PEAK * XLP.r), traps: [[mV(M.I_PEAK * PACK.r), 'same-value']], hints: H('I × r.'), sol: '16.67 × 0.0333 = 0.556 V = 556 mV.' });
xl({ id: 'ch-heat', skill: 'electric-power', unit: 'W', prompt: 'Heat in the pack at the peak?', ans: I2R(M.I_PEAK, XLP.r), traps: [[I2R(M.I_PEAK, PACK.r), 'same-value'], [M.I_PEAK * XLP.r, 'forgot-square']], hints: H('I²r.'), sol: '16.67² × 0.0333 = 9.26 W.' });
xl({ id: 'ch-rider', skill: 'motor-climb', unit: 'W', prompt: `${M.N(M.M_XL)} kg on the same climb (3.0 m/s, 15%), motor still 250 W. The rider’s share?`, ans: M.XL_CLIMB - M.RATED_W, traps: [[M.P_CLIMB - M.RATED_W, 'same-mass'], [M.XL_CLIMB, 'forgot-motor']],
  hints: H('Total climb power with the new mass.', 'm·g·v·sin θ with 100.7 kg.', '− 250.'), sol: `${M.Q(M.XL_CLIMB, 'W')} − 250 W = ${M.Q(M.XL_CLIMB - M.RATED_W, 'W')}.` });
xl({ id: 'ch-range', skill: 'range', unit: 'km', prompt: 'Range at the model 20 Wh/km?', ans: XLP.Wh / M.WH_PER_KM, traps: [[PACK.Wh / M.WH_PER_KM, 'same-value'], [XLP.Wh * M.WH_PER_KM, 'multiplied']], hints: H('907.2 ÷ 20.'), sol: '907.2 ÷ 20 = 45.4 km.' });
xl({ id: 'ch-charge', skill: 'watt-hours', unit: 'h', prompt: 'At the station’s average 167 W (Lesson 4, F19), time to fill the XL from empty, in hours?', ans: XLP.Wh / M.STATION_W, traps: [[XLP.Wh / 125, 'wrong-rate', 'Use the station’s 167 W.'], [M.STATION_W / XLP.Wh, 'inverted-ratio']],
  hints: H('Time = energy ÷ power.', '907.2 ÷ 166.7.'), sol: '907.2 ÷ 166.7 = 5.44 h.' });
xl({ id: 'ch-regen', skill: 'generators', type: 'number', word: 'as a percentage', prompt: `The 300 m descent’s ceiling for ${M.N(M.M_XL)} kg, as a percentage of the XL’s pack?`, ans: M.XL_DESC_WH / XLP.Wh * 100, traps: [[M.E_DESC_WH / PACK.Wh * 100, 'same-value'], [M.XL_DESC_WH / XLP.Wh, 'forgot-100']],
  hints: H('m·g·h in Wh: 82.2 Wh.', '÷ 907.2.', '× 100.'), sol: '82.2 ÷ 907.2 × 100 = 9.07%.' });
xl({ id: 'ch-write', skill: 'battery-pack', type: 'written', prompt: `${M.STORY.first}: “Should we change the line to the XL? Give me the trade-offs with numbers.”`, hints: H('What grows?', 'What shrinks?', 'What barely changes?'),
  rubric: 'More range and less sag and heat, against 0.70 kg more to carry (a few more watts from the rider on the climb) and a longer charge; the descent’s share drops slightly. “This is a physics comparison of two model packs, not a recommendation for any real bike.”' });

// ================================================================ misconceptions (spec A8): every code, its plain name and the group's feedback
const F_RATIO = 'Check the formula: which goes on top?', F_PREFIX = 'Convert first: see the prefix card.';
const A8 = [
  ['same-value', 'Repeats a given or earlier number', 'Something changed: work it through.'],
  ...[['multiplied', 'Multiplies where it should divide'], ['divided', 'Divides where it should multiply'], ['inverted-ratio', 'Uses a ratio upside down'], ['ratio-upside-down', 'Divides the whole by the part'], ['added', 'Adds where it should multiply or subtract']].map(([c, m]) => [c, m, F_RATIO]),
  ...[['power-slip', 'Slips a power of ten'], ['kilo-slip', 'Slips a factor of a thousand (kilo or mega)'], ['milli-slip', 'Leaves milli- values unconverted'], ['micro-slip', 'Leaves micro- values unconverted'], ['mm-not-m', 'Uses mm where metres are needed'],
    ['cm-not-m', 'Uses cm where metres are needed'], ['mm2-not-m2', 'Uses mm² where m² are needed'], ['cm2-not-m2', 'Uses cm² where m² are needed'], ['ghz-not-hz', 'Uses GHz where Hz are needed'], ['mhz-not-hz', 'Uses MHz where Hz are needed'],
    ['thz-not-hz', 'Uses THz where Hz are needed'], ['nm-not-m', 'Uses nm where metres are needed'], ['minutes-not-hours', 'Uses 60 for an hour, or minutes for hours'], ['g-not-kg', 'Gives grams for kilograms'], ['m-for-cm', 'Types a value in metres as cm'], ['cm-for-mm', 'Types a value in cm as mm']].map(([c, m]) => [c, m, F_PREFIX]),
  ...[['like-attract', 'Thinks like charges attract'], ['no-force', 'Thinks charges exert no force across a gap'], ['magnet-for-charge', 'Mistakes an electric effect for magnetism'], ['gravity-for-electric', 'Credits gravity with the electric force']].map(([c, m]) => [c, m, 'Like charges repel, unlike attract; it’s electric, not magnetic or gravity.']),
  ...[['forgot-square', 'Leaves out a square (r², I² or V²)'], ['linear-distance', 'Scales the force directly with distance'], ['squared-charge', 'Squares something that isn’t squared'], ['k-for-f', 'Gives k’s value for the force']].map(([c, m]) => [c, m, 'F = kq₁q₂ ÷ r²: square the distance, not the charges.']),
  ...[['field-direction', 'Points field lines the wrong way'], ['field-strength', 'Misreads field-line spacing'], ['field-lines-radial', 'Draws a current’s magnetic field as straight lines']].map(([c, m]) => [c, m, 'Lines point toward negative; closer means stronger; a current’s field circles it.']),
  ...[['volt-for-amp', 'Mixes up volts and amps'], ['voltage-is-energy', 'Treats a voltage as a total energy or a force'], ['charge-ignored', 'Leaves the charge out of energy = qV']].map(([c, m]) => [c, m, 'A volt is a joule per coulomb: energy = qV.']),
  ['ohmic-mixup', 'Misreads Ohm’s law or the V–I graph', 'Ohmic: a straight V–I line through the origin; R = V ÷ I.'],
  ...[['inverse-area', 'Thinks less area means less resistance'], ['inverse-length', 'Thinks a longer wire resists less'], ['squared-length', 'Squares the length or the area'], ['hot-is-lower', 'Thinks a hot metal resists less']].map(([c, m]) => [c, m, 'R = ρL ÷ A: longer, more; thicker, less; hotter metal, more.']),
  ...[['parallel-for-series', 'Uses the parallel rule for series'], ['series-for-parallel', 'Uses the series rule for parallel'], ['forgot-invert', 'Stops at 1/R_p'], ['sum-currents', 'Adds a current per resistor in series'], ['one-resistor', 'Uses one resistor for the whole circuit'],
    ['full-voltage', 'Gives each series part the full voltage, or shares a parallel one'], ['wrong-resistor', 'Uses the other resistor'], ['wrong-branch', 'Uses the other branch'], ['total-for-branch', 'Gives the total for one branch'], ['one-branch', 'Gives one branch for the total'],
    ['wrong-grouping', 'Groups a mixed network wrongly'], ['all-series', 'Puts everything in series']].map(([c, m]) => [c, m, 'Series: add R, one current, shared voltage. Parallel: add 1/R and flip, full voltage, currents add.']),
  ...[['all-cells', 'Counts every cell where only the series or parallel ones count'], ['forgot-series', 'Leaves out the series count'], ['forgot-parallel', 'Leaves out the parallel count'], ['added-sp', 'Adds S and P'], ['series-splits-current', 'Splits the current among series cells'],
    ['added-sag', 'Adds the internal drop to the emf'], ['sag-for-v', 'Gives the internal drop for the terminal voltage'], ['added-loss', 'Adds the internal heat to the power delivered'], ['loss-for-delivered', 'Gives the internal heat for the power delivered']].map(([c, m]) => [c, m, 'S sets volts, P sets amp-hours; r = S × r_cell ÷ P; terminal V = emf − Ir.']),
  ...[['heat-vanishes', 'Thinks I²R power disappears or goes elsewhere'], ['forgot-cable', 'Leaves out the cable’s heat'], ['wrong-cable', 'Uses the other cable']].map(([c, m]) => [c, m, 'I²R becomes heat in that part.']),
  ...[['one-day', 'Gives one day’s energy for many'], ['wrong-time', 'Uses the wrong charging time'], ['average-for-first', 'Uses the whole charge’s average for the first hour'], ['whole-battery', 'Uses the whole battery for a part charge'], ['wrong-rate', 'Uses the wrong charging power']].map(([c, m]) => [c, m, 'Average power = energy added ÷ time taken.']),
  ...[['range-is-fixed', 'Treats a range estimate as fixed'], ['peak-for-rated', 'Uses the peak power for the steady one'], ['rounded-up', 'Rounds up a count of whole things']].map(([c, m]) => [c, m, 'A range is energy ÷ a model use rate: one estimate.']),
  ...[['tan-for-sin', 'Uses the grade (tan θ) for sin θ'], ['forgot-grade', 'Leaves out the grade'], ['efficiency-backwards', 'Multiplies by the efficiency for the input'], ['forgot-efficiency', 'Leaves out the efficiency'], ['horizontal-for-slope', 'Uses the horizontal distance for the slope'],
    ['same-mass', 'Keeps the old mass'], ['forgot-motor', 'Leaves out the motor’s share']].map(([c, m]) => [c, m, 'P = mgv sin θ with θ = tan⁻¹ grade; input = output ÷ efficiency.']),
  ...[['forgot-2pi', 'Leaves out the 2π'], ['inverse-square', 'Uses 1/r² for a wire’s field'], ['one-wire', 'Counts one wire of two'], ['cancel-everywhere', 'Thinks two opposite currents’ fields cancel everywhere']].map(([c, m]) => [c, m, 'B = μ₀I ÷ 2πr: 1/r, and fields from two wires add as arrows.']),
  ...[['kmh-not-ms', 'Uses km/h where m/s are needed'], ['mph-not-ms', 'Uses mph where m/s are needed'], ['kmh-for-mph', 'Treats mph as km/h'], ['not-the-reason', 'Misses why the speed signal must be honest']].map(([c, m]) => [c, m, 'Pulses per second = speed in m/s ÷ circumference; the signal matters because of the legal cut-off.']),
  ...[['cos-for-sin', 'Uses cos θ for sin θ'], ['forgot-turns', 'Leaves out the number of turns'], ['no-switching', 'Misses why a motor switches its current'], ['brushed-for-brushless', 'Mixes up how a motor switches']].map(([c, m]) => [c, m, 'F = IlB sin θ; τ = NIAB sin θ; the current must switch each half turn.']),
  ...[['still-magnet', 'Thinks a still magnet makes an emf'], ['lenz-reversed', 'Reverses Lenz’s law'], ['forgot-back-emf', 'Leaves out the back emf'], ['added-emf', 'Adds the back emf to the supply']].map(([c, m]) => [c, m, 'Only a changing flux makes an emf; it opposes the change; back emf subtracts from the supply.']),
  ...[['forgot-omega', 'Leaves ω out of NABω'], ['f-for-omega', 'Uses turns per second for ω'], ['joules-for-wh', 'Gives joules for watt-hours'], ['forgot-g', 'Uses the mass for the weight'], ['forgot-100', 'Leaves a share as a decimal'], ['free-energy', 'Expects energy back for nothing'],
    ['forgot-losses', 'Leaves out the losses'], ['share-for-pack', 'Gives the recovered share for the pack’s share']].map(([c, m]) => [c, m, 'emf₀ = NABω; the descent’s m·g·h is a ceiling, before any loss.']),
  ...[['spectrum-order', 'Puts the spectrum out of order'], ['speed-depends-on-f', 'Thinks an EM wave’s speed depends on its frequency'], ['fencepost', 'Counts gaps for channels'], ['energy-for-information', 'Mixes up carrying energy and carrying information'], ['lambda-of-difference', 'Takes the wavelength of a difference']].map(([c, m]) => [c, m, 'All EM waves go at c; order by frequency; channels = gaps + 1.']),
  ...[['red-more-energy', 'Thinks lower frequency means more energy per photon'], ['model-mixup', 'Mixes up the wave and photon models'], ['ev-not-j', 'Uses eV where joules are needed'], ['wavelength-for-f', 'Uses the wavelength for the frequency']].map(([c, m]) => [c, m, 'E = hf: higher frequency, more energy per photon; brightness is how many.']),
  ...[['forgot-root', 'Leaves out a square root'], ['wrong-side', 'Measures from the wrong charge'], ['added-opposing', 'Adds forces that point opposite ways'], ['one-neighbour', 'Counts one neighbour of two']].map(([c, m]) => [c, m, 'Find each charge’s effect, then add with directions.'])
];
export const MISCONCEPTIONS = Object.fromEntries(A8.map(([c, m]) => [c, m]));
export const FEEDBACK = Object.fromEntries(A8.map(([c, , f]) => [c, f]));
// Codes the kit's checkers add on their own (shown in the report, never set by a question).
export const KIT_CODES = { sign: 'A sign error', 'wrong-unit': 'Types a unit of the wrong kind', 'no-unit': 'Leaves the unit off (explained, not counted)', 'other-unit': 'Gives a right-kind unit that wasn’t asked for (explained, not counted)' };
// The report's slip groups (spec B4: grouped as A8). Every code is in exactly one.
const GROUP_OF = f => A8.filter(r => r[2] === f).map(r => r[0]);
export const SLIP_GROUPS = {
  setup: { label: 'Formula set-up', codes: ['same-value', ...GROUP_OF(F_RATIO)] },
  prefixes: { label: 'Prefixes and units', codes: [...GROUP_OF(F_PREFIX), 'wrong-unit', 'sign'] },
  charge: { label: 'Charge, force and field', codes: [...GROUP_OF(FEEDBACK['like-attract']), ...GROUP_OF(FEEDBACK['forgot-square']), ...GROUP_OF(FEEDBACK['field-direction']), ...GROUP_OF(FEEDBACK['volt-for-amp'])] },
  circuits: { label: 'Resistance and circuits', codes: ['ohmic-mixup', ...GROUP_OF(FEEDBACK['inverse-area']), ...GROUP_OF(FEEDBACK['parallel-for-series'])] },
  pack: { label: 'The pack', codes: GROUP_OF(FEEDBACK['all-cells']) },
  power: { label: 'Power, energy and range', codes: [...GROUP_OF(FEEDBACK['heat-vanishes']), ...GROUP_OF(FEEDBACK['one-day']), ...GROUP_OF(FEEDBACK['range-is-fixed']), ...GROUP_OF(FEEDBACK['tan-for-sin'])] },
  magnetism: { label: 'Magnetism, motors and induction', codes: [...GROUP_OF(FEEDBACK['forgot-2pi']), ...GROUP_OF(FEEDBACK['kmh-not-ms']), ...GROUP_OF(FEEDBACK['cos-for-sin']), ...GROUP_OF(FEEDBACK['still-magnet']), ...GROUP_OF(FEEDBACK['forgot-omega'])] },
  waves: { label: 'Waves, photons and devices', codes: [...GROUP_OF(FEEDBACK['spectrum-order']), ...GROUP_OF(FEEDBACK['red-more-energy'])] },
  engineer: { label: 'Superposition (Engineer)', codes: GROUP_OF(FEEDBACK['forgot-root']) }
};

// ================================================================ from the spec's items to the kit's questions
// Spoken notation (spec B5): units and symbols a screen reader hears as words; the symbols stay on screen.
const WORDS = [['N·m²/C²', ' newton metres squared per coulomb squared'], ['T·m/A', ' tesla metres per amp'], ['eV·s', ' electron-volt seconds'], ['Ω·m', ' ohm metres'], ['N·m', ' newton metres'], ['kN/C', ' kilonewtons per coulomb'], ['N/C', ' newtons per coulomb'],
  ['m/s²', ' metres per second squared'], ['km/h', ' kilometres per hour'], ['m/s', ' metres per second'], ['Wh/km', ' watt-hours per kilometre'], ['rad/s', ' radians per second'],
  ['mΩ', ' milliohms'], ['Ω', ' ohms'], ['μT', ' microtesla'], ['μeV', ' micro-electron-volts'], ['μA', ' microamps'], ['μ₀', 'mu nought'], ['μ', 'micro'], ['mm²', ' square millimetres'], ['cm²', ' square centimetres'], ['m²', ' square metres'],
  ['q₁q₂', 'q 1 q 2'], ['q₁', 'q 1'], ['q₂', 'q 2'], ['Q₁', 'Q 1'], ['Q₂', 'Q 2'], ['R₁', 'R 1'], ['R₂', 'R 2'], ['R_s', 'R series'], ['R_p', 'R parallel'], ['emf₀', 'peak emf'], ['emf_back', 'back emf'], ['V_terminal', 'terminal voltage'], ['A_Al', 'A aluminum'], ['A_Cu', 'A copper'], ['ρ_Al', 'rho aluminum'], ['ρ_Cu', 'rho copper'], ['r_cell', 'r cell'],
  ['ΔΦ', 'change in flux'], ['Δt', 'change in t'], ['ΔV', 'change in V'], ['Φ', 'flux'], ['ρ', 'rho'], ['λ', 'lambda'], ['ω', 'omega'], ['θ', 'theta'], ['π', 'pi'], ['∥', ' in parallel with '],
  ['tan⁻¹', 'inverse tan'], ['⁻¹⁹', ' to the minus 19'], ['⁻²⁴', ' to the minus 24'], ['⁻¹²', ' to the minus 12'], ['⁻¹⁵', ' to the minus 15'], ['⁻¹⁰', ' to the minus 10'], ['⁻¹⁴', ' to the minus 14'], ['⁻²⁵', ' to the minus 25'], ['⁻¹', ' to the minus 1'], ['⁻⁹', ' to the minus 9'], ['⁻⁸', ' to the minus 8'], ['⁻⁷', ' to the minus 7'], ['⁻⁶', ' to the minus 6'], ['⁻⁵', ' to the minus 5'], ['⁻⁴', ' to the minus 4'], ['⁻³', ' to the minus 3'],
  ['¹⁴', ' to the 14'], ['¹⁸', ' to the 18'], ['¹²', ' to the 12'], ['¹⁰', ' to the 10'], ['⁹', ' to the 9'], ['⁸', ' to the 8'], ['⁷', ' to the 7'], ['⁶', ' to the 6'], ['⁵', ' to the 5'],
  ['√', 'the square root of '], ['²', ' squared'], ['°', ' degrees'], ['×', ' times '], ['÷', ' divided by '], ['−', 'minus '], ['≈', ' about '], ['→', ' to '], ['∝', ' is proportional to ']];
export const say = t => WORDS.reduce((s, [a, b]) => s.split(a).join(b), String(t)).replace(/\s{2,}/g, ' ').trim();

export const LEVEL_NAMES = { beginner: 'Explore', intermediate: 'Apply', advanced: 'Engineer' };
const LEVEL_OF = { Explore: 'beginner', Apply: 'intermediate', Engineer: 'advanced' };
// The level switch (spec A1): the student's level only decides which panels start open.
export const LEVELS = [
  { id: 'explore', name: 'Explore', text: 'New to electricity? “In plain words” and the key words open in every lesson.' },
  { id: 'apply', name: 'Apply', text: 'The standard lesson. The extra panels stay folded; open any of them.' },
  { id: 'engineer', name: 'Engineer', text: 'More mathematical depth: “Go deeper” and the Engineer bench open in every lesson, then the Engineer challenge.' }
];

// ---------------------------------------------------------------- ideas = the unit's 23 skills (spec A2)
export const TOPICS = {
  'phys1.electric-charge-and-field': ['charge', 'coulombs-law', 'electric-field', 'potential-difference'],
  'phys1.ohms-law': ['current', 'ohms-law', 'resistance'],
  'phys1.circuits': ['series', 'parallel', 'equivalent-resistance', 'battery-pack'],
  'phys1.electrical-power': ['electric-power', 'watt-hours', 'range', 'motor-climb'],
  'phys1.magnetism-and-induction': ['magnetic-field', 'motor-principle', 'induction', 'generators'],
  'phys1.electromagnetic-waves': ['spectrum', 'em-wave-speed', 'wave-particle', 'em-devices']
};
export const skillOf = idea => Object.entries(TOPICS).filter(([, ids]) => ids.includes(idea)).map(([t]) => t + '.' + idea)[0];
export const IDEAS = {
  charge: 'Charge', 'coulombs-law': 'Coulomb’s law', 'electric-field': 'Electric fields', 'potential-difference': 'Potential difference',
  current: 'Current', 'ohms-law': 'Ohm’s law', resistance: 'Resistance and resistivity',
  series: 'Series circuits', parallel: 'Parallel circuits', 'equivalent-resistance': 'Equivalent resistance', 'battery-pack': 'Battery packs',
  'electric-power': 'Electric power and heat', 'watt-hours': 'Watt-hours and charging', range: 'Range and run time', 'motor-climb': 'The motor on a climb',
  'magnetic-field': 'Magnetic fields and the speed signal', 'motor-principle': 'The motor principle', induction: 'Induction', generators: 'Generators and regeneration',
  spectrum: 'The electromagnetic spectrum', 'em-wave-speed': 'c = fλ', 'wave-particle': 'Wave and photon models', 'em-devices': 'Devices that use EM waves'
};
export const REPORT_IDEAS = Object.keys(IDEAS);
export const MISSION_IDS = ['paint', 'harness', 'pack', 'power', 'motor', 'radio'];
export const TOPIC_TITLES = ['Charge and Electric Fields', 'Current, Resistance, and Ohm’s Law', 'Series and Parallel Circuits', 'Electrical Power and Energy', 'Magnetism, Motors, and Generators', 'Electromagnetic Waves and Light'];
export const OBJECTIVES = MISSION_IDS.map((id, i) => ({ id, name: TOPIC_TITLES[i], ideas: Object.values(TOPICS)[i] }));

// ---------------------------------------------------------------- the question builders
const KIT_UNIT = { 'μT': 'μT' };
const kitUnit = u => KIT_UNIT[u] || u;
// A trap that lands in the answer's window is dropped (two formulas can agree on a practice sheet), and so is a
// second trap with the same value (keep the first).
const trapsFor = (answer, traps) => traps.map(([value, code, message]) => ({ value, code, message: message || FEEDBACK[code] || null }))
  .filter(t => Math.abs(t.value - answer) > windowOf(answer))
  .filter((t, i, all) => !all.slice(0, i).some(u => Math.abs(u.value - t.value) <= windowOf(t.value)));
// Three significant figures are asked for wherever the answer isn't exact at three figures (A7).
const exact3 = v => Math.abs(v - S3(v)) < 1e-9;
const sf = (prompt, v) => (exact3(v) ? prompt : prompt + ' (three significant figures)');
export function qty(v, unit, o) {
  const u = kitUnit(unit), { traps = [], prompt, ...rest } = o;
  return { type: 'quantity', level: 'intermediate', ...rest, prompt: sf(prompt, v), answer: v, unit: u, tolerance: windowOf(v), show: M.Q(v, u), traps: trapsFor(v, traps) };
}
export function num(v, word, o) {
  const { traps = [], prompt, ...rest } = o;
  return { type: 'number', level: 'intermediate', label: `Your answer (${word}, as a number)`, ...rest, prompt: sf(prompt, v), answer: v, tolerance: windowOf(v), traps: trapsFor(v, traps) };
}
const opt = (id, t, correct, code, feedback) => ({ id, text: t, correct: !!correct, code: correct ? 'correct' : code || 'wrong', feedback: feedback || (code && FEEDBACK[code]) || null, said: null });
// Where A7 gives a wrong option only its code, its own feedback (B7 #4: each wrong option has its own).
const OPTION_FEEDBACK = {
  'kc-pt-2': { 'push apart': 'Pushing apart is for like charges. These two are unlike (F1).', 'feel nothing': 'They’re charged and close, so there is a force: unlike charges attract (F1).' },
  'kc-mt-3': { 'its biggest': 'The emf is biggest when the flux changes fastest, not when the magnet sits still.', 'steady and positive': 'A steady emf needs a steady change in flux. Here the flux isn’t changing at all.', growing: 'Nothing is changing, so nothing grows: no change in flux, no emf (F30).' },
  'rd-hop': { 'sends on all 40 at once': 'It uses one channel at a time and keeps switching between them (F35).', 'gets faster as it hops': 'Every channel travels at c. Hopping changes the frequency, not the speed.', 'turns into visible light': 'The channels are all near 2.4 GHz: microwaves, far below visible light.' },
  'rd-energy-device': { 'the phone link': 'The phone link carries data: speed, assist level, ride files.', GPS: 'GPS signals carry timing and position information from the satellites.', 'none of them': 'One of them does: the headlight’s light carries energy onto the trail.' },
  'kc-rd-2': { 'visible light': 'Visible light’s wavelength is hundreds of nanometres. Radio’s is centimetres to kilometres.', 'X-rays': 'X-rays have the shortest wavelength of these: the highest frequency.', ultraviolet: 'Ultraviolet is shorter than visible light. The longest wavelength is the lowest frequency.' },
  'kc-rd-4': { 'the headlight': 'The headlight mainly carries energy, as light onto the trail.', 'the frame’s paint': 'Paint reflects light, but it doesn’t send a signal.' }
};
// One spec item → the kit's question.
function toKit(it) {
  const base = { ideas: [it.skill], level: LEVEL_OF[it.level] || 'advanced', hints: it.hints || [], solution: it.sol };
  if (it.type === 'quantity') return qty(it.ans, it.unit, { ...base, prompt: it.prompt, traps: it.traps || [], ...(it.only ? { only: it.only } : {}), ...(it.kind ? { kind: it.kind } : {}) });
  if (it.type === 'number') return num(it.ans, it.word, { ...base, prompt: it.prompt, traps: it.traps || [] });
  if (it.type === 'choice') {
    const [right, ...wrongs] = it.options;
    return { type: 'choice', ...base, prompt: it.prompt, options: [opt('a', right[0], true), ...wrongs.map((o, i) => opt('w' + i, o[0], false, o[2], o[3] || (OPTION_FEEDBACK[it.id] || {})[o[0]]))] };
  }
  throw new Error('end-of-line: no kit form for ' + it.id + ' (' + it.type + ')');
}
// Choices get a fixed shuffle: the right answer isn't always first.
export function arrange(qs, salt = '') {
  for (const [id, x] of Object.entries(qs)) {
    if (!x || !x.type) continue;
    x.id = id; x.speak = say;
    if (x.type !== 'choice') continue;
    const k = [...(id + salt)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % x.options.length;
    x.options = x.options.slice(k).concat(x.options.slice(0, k));
  }
  return qs;
}

// ================================================================ the bank: lessons, benches, the challenge
const graded = ITEMS.filter(it => it.type !== 'written');
const byLesson = (L, f) => Object.fromEntries(graded.filter(it => it.L === L && f(it)).map(it => [it.id, toKit(it)]));
const CORE = [1, 2, 3, 4, 5, 6].map(L => byLesson(L, it => it.core));
const BENCH = [1, 2, 3, 4, 5, 6].map(L => byLesson(L, it => it.bench));
const CHAL = byLesson(7, it => it.challenge);
export const QUESTIONS = Object.assign({}, ...CORE.map(x => arrange(x)), ...BENCH.map(x => arrange(x)), arrange(CHAL));
export const SPEC_ITEMS = ITEMS;   // for the tests: the spec's own fields (ans, traps, prompt, hints)

// The benches, by lesson, and the challenge (graded parts in order).
export const ENGINEER = Object.fromEntries(MISSION_IDS.map((m, i) => [m, Object.keys(BENCH[i])]));
export const CHALLENGE_IDS = Object.keys(CHAL);
export const ENGINEER_MINUTES = { paint: 10, harness: 10, pack: 10, power: 10, motor: 10, radio: 10, xl: 25 };

// "No number before its question" for prompts and hints (B7 #7): a question whose prompt or hints show another
// item's answer waits until that item is answered (or its solution shown). Cross-lesson numbers are given values.
export const GATES = {
  'hn-time': ['hn-ah-c'], 'hn-ohm-v': ['hn-res-thick'], 'hn-res-long': ['hn-res-thick'],
  'pk-wh': ['pk-v', 'pk-ah'], 'pk-sag': ['pk-int-r'], 'pk-write': ['pk-v', 'pk-ah', 'pk-wh'],
  'pw-pack-heat': ['pw-peak-i'], 'pw-cable-thick': ['pw-peak-i'], 'pw-cable-thin': ['pw-peak-i'], 'pw-motor-i': ['pw-motor-elec'],
  'pw-write': ['pw-climb-mech', 'pw-rider', 'pw-motor-elec'],
  'mt-regen-pct': ['mt-regen-wh'], 'mt-write': ['mt-regen-wh', 'mt-regen-pct'],
  'rd-photon': ['rd-led-f'], 'rd-in-range': ['rd-photon'],
  'e-pk-terminal-power': ['pk-sag'], 'e-pw-loss-pct': ['pw-pack-heat', 'pw-cable-thick'], 'e-pw-climbs': ['e-pw-climb-wh'], 'e-mt-regen40': ['mt-regen-wh'],
  'e-rd-photons': ['rd-photon'], 'e-rd-ratio': ['rd-led-f'], 'e-hn-drop-pct': ['hn-res-thin'],
  'ch-charge': ['pw-charge-500', 'ch-wh'], 'ch-range': ['ch-wh'], 'ch-regen': ['ch-wh'], 'e-pw-climb-wh': ['pw-motor-elec']
};

// ================================================================ written answers (A7), saved for the Unit 11 Report
const W = (id, label, sample) => { const it = ITEMS.find(x => x.id === id); return [id, { skills: [it.skill], label, prompt: it.prompt + ' (Saved for your tutor and printed on the Unit 11 Report.)', sample, rubric: it.rubric, hints: it.hints, engineer: !it.core }]; };
export const WRITTEN = Object.fromEntries([
  W('pt-write', 'Why ground the frame? (Lesson 1)', 'Grounding joins the frame to the earth, so charge in it can move. The negative powder pushes the frame’s negative charge away down to the ground, so the frame’s near side is left positive, and unlike charges attract: the powder is pulled on. If the frame weren’t grounded, the powder landing on it would leave it more and more negative, and like charges repel, so new powder would be pushed away. The field lines from the negative gun tip would stop ending on the frame and spread elsewhere, so the powder would miss.'),
  W('hn-write', 'Thick and short (Lesson 2)', 'R = ρL ÷ A. The thick cable has five times the area of the thin one, so a fifth of its resistance. Less resistance means less of the pack’s voltage is lost in the cable on the way to the motor (V = IR), and less energy turns into heat in the cable (Lesson 4). Keeping it short lowers the resistance further, because R grows with length.'),
  W('pk-write', 'Why 10S5P? (Lesson 3)', 'The 10 cells in series add their voltages, so S sets the pack’s voltage. The 5 strings in parallel add their amp-hours, so P sets the capacity, and the energy is volts × amp-hours. More strings in parallel also share the current and lower the internal resistance (r = S × r_cell ÷ P), so the voltage sags less under load and the pack makes less heat.'),
  W('pw-write', 'Three numbers on a climb (Lesson 4)', 'The climb needs the total power to lift rider and bike up the grade. The motor supplies only its share, so the rider pedals the rest. The pack has to give more than the motor delivers, because the motor is only 80% efficient (model): input = output ÷ efficiency. The difference between what the pack gives and what the motor delivers becomes heat in the motor.'),
  W('mt-write', 'Does it recharge itself? (Lesson 5)', 'No. Even with no losses at all, the most a descent could give back is its height energy, m·g·h, and for my 300 m descent that ceiling is only a small share of the pack. Brakes, air, rolling and the motor’s and battery’s own losses take much of it, so the real return is far smaller. A magazine says mid-drive motors aren’t dynamos at all, and puts a hub motor’s recharging in single-digit percentages. The battery still runs out.'),
  W('rd-write', 'One wave, three jobs (Lesson 6)', 'All three are electromagnetic waves and travel at the same speed, c. The phone link uses Bluetooth, microwaves at about 2.4 GHz, hopping between 40 channels to carry data. GPS receives radio signals from satellites at 1575.42 MHz, also carrying information. The headlight sends visible light, hundreds of terahertz, and its job is to carry energy onto the trail. Same kind of wave, very different frequencies and wavelengths.'),
  W('ch-write', 'Your note on the XL (Engineer challenge)', 'The XL’s sixth string adds capacity, so it has more energy and a longer model range, and its lower internal resistance means less sag and less heat at the peak. Against that, it carries 0.70 kg more, so the rider puts in a few more watts on the climb, it takes longer to charge, and the descent’s ceiling is a slightly smaller share of the bigger pack. This is a physics comparison of two model packs, not a recommendation for any real bike.')
]);
export const WRITTEN_SKILLS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.skills]));

// ================================================================ missions (plain names: each lesson is its topic)
const gradedIds = L => Object.keys(CORE[L - 1]);
const BLURBS = [
  'Why charged powder wraps onto a grounded frame: charge, Coulomb’s law, fields and volts.',
  'Current, Ohm’s law and the main cable’s resistance: why it’s thick, short and copper.',
  'Series and parallel, and what 10S5P buys: volts, amp-hours, energy and internal resistance.',
  'Where the motor’s power goes: current, heat, watt-hours, range, the climb and charging.',
  'The cable’s field, the speed signal, the motor’s torque, induction and the regeneration claim.',
  'Bluetooth, GPS and the headlight on one spectrum: c = fλ, photons and what each one carries.'
];
export const MISSIONS = MISSION_IDS.map((id, i) => ({ id, n: i + 1, title: TOPIC_TITLES[i], short: TOPIC_TITLES[i], minutes: i === 4 ? '45' : '35', focus: TOPIC_TITLES[i], badge: TOPIC_TITLES[i], blurb: BLURBS[i], graded: gradedIds(i + 1) }));

// ================================================================ independent practice (A7): new numbers, keys from the model
const Hh = (...hs) => hs;
const fx = (v, d = 2) => String(Number(Number(v).toFixed(d)));
// Given values as the spec writes them: 2.0 mm, 9.0 Ω, 0.80 m (two figures below 10; whole numbers above).
const d1 = v => (v < 10 ? v.toFixed(1) : String(v)), d2 = v => (v < 1 ? v.toFixed(2) : v.toFixed(1));
const P_IDEA = { 'p-pt-force': 'coulombs-law', 'p-hn-ohm': 'ohms-law', 'p-pk-pack': 'battery-pack', 'p-pw-current': 'electric-power', 'p-mt-wire': 'magnetic-field', 'p-rd-lambda': 'em-wave-speed' };
const PQ = (id, v, unit, o) => qty(v, unit, { ideas: [P_IDEA[id]], level: 'intermediate', ...o });
function paintPractice(n) {
  const [a, b, r] = M.pick(M.P_PT, n, 7), F = nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3));
  return arrange({ brief: `New grains in the booth: ${a} pC and ${b} pC, ${d1(r)} mm apart.`, sheet: { 'p-pt-force': [a, b, r] },
    'p-pt-force': PQ('p-pt-force', F, 'nN', { prompt: `Grains of ${a} pC and ${b} pC are ${d1(r)} mm apart. The force between them, F = kq₁q₂/r², in nN (k = 8.99 × 10⁹ N·m²/C²)?`,
      traps: [[nN(kC * a * b * 1e-24 / (r * 1e-3)), 'forgot-square', 'Square the distance.'], [nN(kC * a * b * 1e-24 / (r * r)), 'mm-not-m', 'Use metres: 1 mm = 10⁻³ m.']],
      hints: Hh('Charges in C, distance in m.', `q₁q₂ = ${a * b} × 10⁻²⁴ C²; r = ${d1(r)} × 10⁻³ m.`, 'Multiply by k, divide by r², then in nN.'), solution: `8.99 × 10⁹ × ${a * b} × 10⁻²⁴ ÷ (${d1(r)} × 10⁻³)² = ${M.Q(F, 'nN')}.` }) }, 'p' + n);
}
function harnessPractice(n) {
  const [V, R] = M.pick(M.P_HN, n, 7), I = M.ohmCurrent(V, R);
  return arrange({ brief: `A new test load: ${V} V across ${R} Ω.`, sheet: { 'p-hn-ohm': [V, R] },
    'p-hn-ohm': PQ('p-hn-ohm', I, 'A', { prompt: `${M.STORY.first} puts ${V} V across ${an(R)} ${R} Ω test load. Current?`,
      traps: [[V * R, 'multiplied', 'Divide the voltage by the resistance.'], ...(V === R ? [] : [[R / V, 'inverted-ratio', 'V on top: I = V ÷ R.']])],
      hints: Hh('V = IR.', 'I = V ÷ R.', `${V} ÷ ${R}.`), solution: `${V} V ÷ ${R} Ω = ${M.Q(I, 'A')}.` }) }, 'p' + n);
}
function packPractice(n) {
  const [s, p] = M.pick(M.P_PK, n, 7), pk = M.packOf(s, p);
  return arrange({ brief: `A new pack layout: ${s}S${p}P of the model cell (3.6 V, 4.2 Ah).`, sheet: { 'p-pk-pack': [s, p] },
    'p-pk-pack': PQ('p-pk-pack', pk.Wh, 'Wh', { prompt: `${An(s)} ${s}S${p}P pack of model cells (3.6 V, 4.2 Ah each). Its energy, in Wh?`,
      traps: [[CELL.V * s * CELL.Ah, 'forgot-parallel', 'P strings add amp-hours: × P.'], [CELL.V * CELL.Ah * p, 'forgot-series', 'S cells add volts: × S.'], [CELL.V * CELL.Ah * (s + p), 'added-sp', 'Multiply by S for volts and by P for amp-hours; don’t add them.']],
      hints: Hh(`Volts: ${s} × 3.6.`, `Amp-hours: ${p} × 4.2.`, 'Wh = V × Ah.'), solution: `${fx(s * 3.6, 1)} V × ${fx(p * 4.2, 1)} Ah = ${M.Q(pk.Wh, 'Wh')}.` }) }, 'p' + n);
}
function powerPractice(n) {
  const [Wt, V] = M.pick(M.P_PW, n, 7), I = Wt / V;
  return arrange({ brief: `A new draw: ${Wt} W from ${an(V)} ${V} V pack.`, sheet: { 'p-pw-current': [Wt, V] },
    'p-pw-current': PQ('p-pw-current', I, 'A', { prompt: `A motor draws ${Wt} W from ${an(V)} ${V} V pack. Current?`,
      traps: [[Wt * V, 'multiplied', 'P = IV: divide the power by the voltage.'], [V / Wt, 'inverted-ratio', 'Power on top: I = P ÷ V.']],
      hints: Hh('P = IV.', 'I = P ÷ V.', `${Wt} ÷ ${V}.`), solution: `${Wt} W ÷ ${V} V = ${M.Q(I, 'A')}.` }) }, 'p' + n);
}
function motorPractice(n) {
  const [I, r] = M.pick(M.P_MT, n, 7), B = uT(wireB(I, r / 100));
  return arrange({ brief: `A new cable: ${I} A, measured ${d1(r)} cm away.`, sheet: { 'p-mt-wire': [I, r] },
    'p-mt-wire': PQ('p-mt-wire', B, 'μT', { prompt: `A straight cable carries ${I} A. The field ${d1(r)} cm away, B = μ₀I/2πr, in μT?`,
      traps: [[uT(MU_0 * I / (r / 100)), 'forgot-2pi', 'Divide by 2π as well.'], [uT(wireB(I, r)), 'cm-not-m', 'Use metres: 1 cm = 0.01 m.']],
      hints: Hh(`r in m: ${fx(r / 100, 3)} m.`, 'μ₀ ÷ 2π = 2 × 10⁻⁷.', `2 × 10⁻⁷ × ${I} ÷ ${fx(r / 100, 3)}, then in μT.`), solution: `2 × 10⁻⁷ × ${I} ÷ ${fx(r / 100, 3)} = ${M.Q(B, 'μT')}.` }) }, 'p' + n);
}
function radioPractice(n) {
  const [f] = M.pick(M.P_RD, n, 7), L = lambda(f * 1e9) * 100;
  return arrange({ brief: `A new signal: ${d1(f)} GHz.`, sheet: { 'p-rd-lambda': [f] },
    'p-rd-lambda': PQ('p-rd-lambda', L, 'cm', { prompt: `A signal at ${d1(f)} GHz. Wavelength, λ = c ÷ f, in cm?`,
      traps: [[C_LIGHT / f * 100, 'ghz-not-hz', `${d1(f)} GHz = ${d1(f)} × 10⁹ Hz.`], [f * 1e9 / C_LIGHT * 100, 'inverted-ratio', 'λ = c ÷ f: c on top.']],
      hints: Hh(`f in Hz: ${d1(f)} × 10⁹.`, 'c ÷ f, with c = 3.00 × 10⁸ m/s.', 'In cm: × 100.'), solution: `3.00 × 10⁸ ÷ ${d1(f)} × 10⁹ = ${M.Q(L, 'cm')}.` }) }, 'p' + n);
}
export const PRACTICE = {
  paint: { ids: ['p-pt-force'], questions: paintPractice, count: M.P_PT.length, button: 'New grains', note: 'Grain table: new charges and a new gap.' },
  harness: { ids: ['p-hn-ohm'], questions: harnessPractice, count: M.P_HN.length, button: 'New test load', note: 'Load table: a new voltage and resistance.' },
  pack: { ids: ['p-pk-pack'], questions: packPractice, count: M.P_PK.length, button: 'New pack layout', note: 'Pack table: a new S and P.' },
  power: { ids: ['p-pw-current'], questions: powerPractice, count: M.P_PW.length, button: 'New draw', note: 'Draw table: a new power and pack voltage.' },
  motor: { ids: ['p-mt-wire'], questions: motorPractice, count: M.P_MT.length, button: 'New cable reading', note: 'Cable table: a new current and distance.' },
  radio: { ids: ['p-rd-lambda'], questions: radioPractice, count: M.P_RD.length, button: 'New signal', note: 'Band table: a new frequency.' }
};
for (const p of Object.values(PRACTICE)) p.kicker = 'Independent practice';

// ================================================================ the final (A7, A9): twelve items, four rounds
export const FINAL_IDS = ['f-pt-force', 'f-pt-energy', 'f-hn-ohm', 'f-hn-res', 'f-pk-eq', 'f-pk-pack', 'f-pw-current', 'f-pw-climb', 'f-mt-field', 'f-mt-emf', 'f-rd-lambda', 'f-rd-photon'];
export const PASS_MARK = 10;   // of 12, right on the first try without the solution shown (A9)
export const FINAL_SKILLS = { 'f-pt-force': ['coulombs-law'], 'f-pt-energy': ['potential-difference'], 'f-hn-ohm': ['ohms-law'], 'f-hn-res': ['resistance'], 'f-pk-eq': ['equivalent-resistance'], 'f-pk-pack': ['battery-pack'],
  'f-pw-current': ['electric-power'], 'f-pw-climb': ['motor-climb'], 'f-mt-field': ['magnetic-field'], 'f-mt-emf': ['induction'], 'f-rd-lambda': ['em-wave-speed'], 'f-rd-photon': ['wave-particle'] };
export const FINAL_LESSON = { 'f-pt-force': 1, 'f-pt-energy': 1, 'f-hn-ohm': 2, 'f-hn-res': 2, 'f-pk-eq': 3, 'f-pk-pack': 3, 'f-pw-current': 4, 'f-pw-climb': 4, 'f-mt-field': 5, 'f-mt-emf': 5, 'f-rd-lambda': 6, 'f-rd-photon': 6 };
export const ROUNDS = M.ROUNDS;
export const FINAL_SETS = ROUNDS;
export function roundOf(roundNo) { return ROUNDS[(((roundNo || 1) - 1) % ROUNDS.length + ROUNDS.length) % ROUNDS.length]; }
// The final's keys and traps, in one place (the tests read them too): [answer, unit, traps [[value, code]]], as in the spec's A10.
export function finalKeys(X) {
  const g = id => X[id];
  return {
    'f-pt-force': (({ a, b, r }) => [nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)), 'nN', [[nN(kC * a * b * 1e-24 / (r * 1e-3)), 'forgot-square'], [nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)) * r, 'linear-distance']]])(g('f-pt-force')),
    'f-pt-energy': (({ q: qq, V }) => [M.energyFromVoltage(qq, V), 'J', [[V / qq, 'divided'], [qq + V, 'added']]])(g('f-pt-energy')),
    'f-hn-ohm': (({ V, R }) => [M.ohmCurrent(V, R), 'A', [[V * R, 'multiplied'], [R / V, 'inverted-ratio']]])(g('f-hn-ohm')),
    'f-hn-res': (({ L, A }) => [mOhm(M.wireResistance(RHO_CU, L, A * 1e-6)), 'mΩ', [[mOhm(RHO_CU * A * 1e-6 / L), 'inverted-ratio'], [mOhm(RHO_CU * L / A), 'mm2-not-m2']]])(g('f-hn-res')),
    'f-pk-eq': (({ a, b }) => [par(a, b), 'Ω', [[ser(a, b), 'series-for-parallel'], [1 / a + 1 / b, 'forgot-invert']]])(g('f-pk-eq')),
    'f-pk-pack': (({ s, p }) => [M.packOf(s, p).Wh, 'Wh', [[CELL.V * s * CELL.Ah, 'forgot-parallel'], [CELL.V * CELL.Ah * (s + p), 'added-sp']]])(g('f-pk-pack')),
    'f-pw-current': (({ W: Wt, V }) => [Wt / V, 'A', [[Wt * V, 'multiplied'], [V / Wt, 'inverted-ratio']]])(g('f-pw-current')),
    'f-pw-climb': (({ out, e: ef }) => [M.inputPower(out, ef), 'W', [[out * ef, 'efficiency-backwards'], [out, 'same-value']]])(g('f-pw-climb')),
    'f-mt-field': (({ I, r }) => [uT(wireB(I, r / 100)), 'μT', [[uT(MU_0 * I / (r / 100)), 'forgot-2pi'], [uT(wireB(I, r)), 'cm-not-m']]])(g('f-mt-field')),
    'f-mt-emf': (({ N, phi, ms }) => [mV(Math.abs(M.faradayEmf(N, phi * 1e-6, ms * 1e-3))), 'mV', [[mV(phi * 1e-6 / (ms * 1e-3)), 'forgot-turns'], [mV(N * phi * 1e-6 * ms * 1e-3) + 0.0001, 'multiplied']]])(g('f-mt-emf')),
    'f-rd-lambda': (({ f }) => [lambda(f) * 100, 'cm', [[f / C_LIGHT * 100, 'inverted-ratio'], [lambda(f), 'm-for-cm']]])(g('f-rd-lambda')),
    'f-rd-photon': (({ nm }) => [photon(freqOf(nm * 1e-9)), 'eV', [[photon(freqOf(nm * 1e-9)) / 1e12, 'thz-not-hz'], [H_EV * nm, 'wavelength-for-f']]])(g('f-rd-photon'))
  };
}
const FINAL_LEVEL = { 'f-pt-energy': 'beginner', 'f-hn-ohm': 'beginner', 'f-pw-current': 'beginner', 'f-rd-photon': 'advanced' };
export function finalQuestions(roundNo) {
  const X = roundOf(roundNo), K = finalKeys(X), g = id => X[id];
  const F = (id, prompt, hints, solution) => { const [v, unit, traps] = K[id]; return qty(v, unit, { ideas: FINAL_SKILLS[id], level: FINAL_LEVEL[id] || 'intermediate', prompt, hints, solution, traps }); };
  const U = id => M.Q(K[id][0], K[id][1]);
  const pf = g('f-pt-force'), pe = g('f-pt-energy'), ho = g('f-hn-ohm'), hr = g('f-hn-res'), pq = g('f-pk-eq'), pp = g('f-pk-pack'), wc = g('f-pw-current'), wl = g('f-pw-climb'), mf = g('f-mt-field'), me = g('f-mt-emf'), rl = g('f-rd-lambda'), rp = g('f-rd-photon');
  return arrange({
    brief: `Round ${X.id}: new grains, cables, packs and signals on ${M.STORY.company}’s line. Type each answer with its unit, to three significant figures where it isn’t exact.`,
    round: X,
    'f-pt-force': F('f-pt-force', `Grains of ${pf.a} pC and ${pf.b} pC, ${d1(pf.r)} mm apart. Force, in nN (k = 8.99 × 10⁹ N·m²/C²)?`, Hh('F = kq₁q₂/r².', 'Charges in C, distance in m.', 'Square the distance; then in nN.'), `8.99 × 10⁹ × ${pf.a * pf.b} × 10⁻²⁴ ÷ (${d1(pf.r)} × 10⁻³)² = ${U('f-pt-force')}.`),
    'f-pt-energy': F('f-pt-energy', `${d1(pe.q)} C passes through ${d1(pe.V)} V. Energy?`, Hh('Energy = qΔV.', 'Multiply.'), `${d1(pe.q)} × ${d1(pe.V)} = ${U('f-pt-energy')}.`),
    'f-hn-ohm': F('f-hn-ohm', `${ho.V} V across ${d1(ho.R)} Ω. Current?`, Hh('V = IR.', 'I = V ÷ R.'), `${ho.V} ÷ ${d1(ho.R)} = ${U('f-hn-ohm')}.`),
    'f-hn-res': F('f-hn-res', `Copper (1.72 × 10⁻⁸ Ω·m), ${d2(hr.L)} m, ${d2(hr.A)} mm². Resistance, in mΩ?`, Hh('R = ρL ÷ A.', 'A in m²: × 10⁻⁶.', 'Then in mΩ.'), `1.72 × 10⁻⁸ × ${d2(hr.L)} ÷ ${d2(hr.A)} × 10⁻⁶ = ${U('f-hn-res')}.`),
    'f-pk-eq': F('f-pk-eq', `${pq.a} Ω and ${d1(pq.b)} Ω in parallel. Equivalent?`, Hh('1/R_p = 1/R₁ + 1/R₂.', 'Add the fractions.', 'Flip.'), `${pq.a} × ${d1(pq.b)} ÷ (${pq.a} + ${d1(pq.b)}) = ${U('f-pk-eq')}.`),
    'f-pk-pack': F('f-pk-pack', `${An(pp.s)} ${pp.s}S${pp.p}P pack of model cells (3.6 V, 4.2 Ah). Energy?`, Hh(`Volts: ${pp.s} × 3.6.`, `Amp-hours: ${pp.p} × 4.2.`, 'Wh = V × Ah.'), `${fx(pp.s * 3.6, 1)} V × ${fx(pp.p * 4.2, 1)} Ah = ${U('f-pk-pack')}.`),
    'f-pw-current': F('f-pw-current', `${wc.W} W from ${wc.V} V. Current?`, Hh('P = IV.', 'I = P ÷ V.'), `${wc.W} ÷ ${wc.V} = ${U('f-pw-current')}.`),
    'f-pw-climb': F('f-pw-climb', `A motor delivers ${wl.out} W at ${Math.round(wl.e * 100)}% efficiency (model). Electrical power in?`, Hh('Out = efficiency × in.', 'In = out ÷ efficiency.'), `${wl.out} ÷ ${wl.e.toFixed(2)} = ${U('f-pw-climb')}.`),
    'f-mt-field': F('f-mt-field', `${An(d1(mf.I))} ${d1(mf.I)} A current in a straight wire. Field ${d2(mf.r)} cm away, in μT?`, Hh('B = μ₀I ÷ 2πr.', 'r in m.', 'μ₀ ÷ 2π = 2 × 10⁻⁷; then in μT.'), `2 × 10⁻⁷ × ${d1(mf.I)} ÷ ${fx(mf.r / 100, 4)} = ${U('f-mt-field')}.`),
    'f-mt-emf': F('f-mt-emf', `${An(me.N)} ${me.N}-turn coil’s flux changes by ${me.phi} μWb in ${me.ms} ms. Emf, in mV?`, Hh('emf = N ΔΦ ÷ Δt.', 'μWb and ms to Wb and s.', 'Then in mV.'), `${me.N} × ${me.phi} × 10⁻⁶ ÷ ${me.ms} × 10⁻³ = ${U('f-mt-emf')}.`),
    'f-rd-lambda': F('f-rd-lambda', `A signal at ${rl.label}. Wavelength, in cm?`, Hh('λ = c ÷ f.', 'f in Hz.', 'In cm.'), `3.00 × 10⁸ ÷ ${M.sci(rl.f)} = ${U('f-rd-lambda')}.`),
    'f-rd-photon': F('f-rd-photon', `A photon of ${rp.nm} nm light. Energy, in eV (h = 4.14 × 10⁻¹⁵ eV·s)?`, Hh('f = c ÷ λ, with λ in m.', 'E = hf.'), `f = 3.00 × 10⁸ ÷ ${rp.nm} × 10⁻⁹ = ${M.sci(freqOf(rp.nm * 1e-9))} Hz; E = ${U('f-rd-photon')}.`)
  }, 'r' + X.id);
}

export function questionKinds() {
  const out = {};
  const addIdeas = (id, ideas) => { out[id] = [...new Set([...(out[id] || []), ...ideas])]; };
  for (const [id, x] of Object.entries(QUESTIONS)) addIdeas(id, x.ideas);
  for (const [id, ideas] of Object.entries(WRITTEN_SKILLS)) addIdeas(id, ideas);
  for (const p of Object.values(PRACTICE)) for (let n = 0; n < p.count; n++) { const X = p.questions(n); for (const id of p.ids) addIdeas(id, X[id].ideas); }
  for (let r = 1; r <= FINAL_SETS.length; r++) { const X = finalQuestions(r); for (const id of FINAL_IDS) addIdeas(id, X[id].ideas); }
  return out;
}
