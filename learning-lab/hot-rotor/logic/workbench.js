// Hot Rotor: Math Workbench content, one card per key idea (simple: the idea,
// plain words, the formula, the symbols, an example, the team's bike;
// advanced: the full statement, the steps, properties and common errors),
// following the spec's A6 explanations. Worked numbers come from the model,
// and the examples use the worked examples' numbers (A6), never a question's:
// 350 K, 25 °C, two parts at 100 °C and 20 °C; a stop from 13 m/s, a 0.050 kg
// sample, drag at 8 m/s; 110 W, 300 W, a 215 °C plateau; 250 kPa from 10 °C to
// 30 °C, 0.401 mol, 200 J in and 50 J out; a 30% engine, 500 J from 400 K to
// 300 K. Shown by the shared Algebra 1 workbench
// (dream-line-project/components/labs.js).

import { WORKED, MASS, SPLIT, M_RING, C, RHO_AIR, CDA, kToC, cToF, equilibriumTemp, riseFrom, specificHeatFrom, conductionRate, convectionPower, steadyTemp,
  pressureAtFixedVolume, moles, firstLaw, heatFromEfficiency, entropyChange, N, N1, N2, C0 } from './model.js';

const Wk = (title, simple, advanced) => ({ title, contextLabel: 'On the team bike', simple, advanced });
const { L1, L2, L3, L4, L5 } = WORKED;
const keW = 0.5 * MASS * L2.v ** 2, frontW = SPLIT * keW, riseW = riseFrom(frontW, M_RING, C.steel), cW = specificHeatFrom(L2.cFind.Q, L2.cFind.m, L2.cFind.dT), dragW = 0.5 * RHO_AIR * CDA * L2.vDrag ** 3;
const condW = conductionRate(L3.cond.k, L3.cond.A, L3.cond.dT, L3.cond.d), convW = convectionPower(L3.conv.h, L3.conv.T, L3.conv.Tair), stW = steadyTemp(L3.steady.P, L3.steady.h, L3.steady.Tair);
const pW = pressureAtFixedVolume(L4.fixed.P, L4.fixed.T1, L4.fixed.T2), nW = moles(L4.moles.P, L4.moles.V, L4.moles.T), fW = firstLaw(L4.first.Q, L4.first.W);
const eWork = L5.eff.E * L5.eff.e, eHeat = heatFromEfficiency(L5.eff.E, L5.eff.e), sHot = entropyChange(-L5.entropy.Q, L5.entropy.Th), sCold = entropyChange(L5.entropy.Q, L5.entropy.Tc);
export const WORKBENCH = {
  // ---------------------------------------------------------------- Lesson 1
  heatTemp: Wk('Temperature, thermal energy and heat',
    { concept: 'Temperature says how hot something is. Thermal energy is the energy of its jiggling atoms, so more stuff at the same temperature holds more. Heat is energy moving because of a temperature difference.', plain: 'Hot is not the same as a lot.', formula: 'heat flows from higher T to lower T', vars: [['T', 'the temperature, in °C or K'], ['Q', 'heat: energy moving, in J']],
      example: 'A cup of tea is hotter than a bath, but the bath holds far more thermal energy.', park: 'Right after a stop the ring is hot, but there’s only 100 g of it (model).' },
    { full: 'heat is energy in transfer, driven by a temperature difference; thermal energy belongs to an object', sub: 'more mass at the same temperature: more thermal energy', steps: ['Ask: is this “how hot”, “how much”, or “moving”?', 'Temperature: a reading.', 'Heat: a flow, from hotter to colder.'], props: ['Heat flows by temperature, not by amount.'], errors: ['Calling temperature “heat”.', 'Thinking the hotter thing always holds more energy.'] }),
  scales: Wk('Temperature scales',
    { concept: 'Kelvin starts at the coldest there is; a kelvin is the same size as a degree Celsius. Fahrenheit degrees are smaller, and its zero sits elsewhere.', plain: 'Add 273.15 for kelvin; × 1.8 and + 32 for Fahrenheit.', formula: 'K = °C + 273.15;  °F = 1.8 × °C + 32', vars: [['K', 'kelvin'], ['°C', 'degrees Celsius'], ['°F', 'degrees Fahrenheit']],
      example: `${L1.k} K − 273.15 = ${N2(kToC(L1.k))} °C. ${L1.c} °C × 1.8 + 32 = ${N(cToF(L1.c))} °F.`, park: 'The study worked in kelvin; the team’s sponsor reads °F.' },
    { full: 'T(K) = T(°C) + 273.15; T(°F) = (9/5)T(°C) + 32 (OpenStax, F6)', sub: 'a change of 1 °C = 1 K = 1.8 °F: the offsets cancel in a change', steps: ['Is it a temperature or a change?', 'A temperature: use the whole rule.', 'A change: kelvin the same; °F × 1.8 only.'], props: ['Kelvin is never negative.', '−40 °C = −40 °F.'], errors: ['Adding 273.15 going from K to °C.', 'Forgetting the + 32.', 'Adding 32 to a change.'] }),
  equilibrium: Wk('Thermal equilibrium',
    { concept: 'Parts that can swap energy end at one temperature, and then no more net heat flows. What one loses, the other gains.', plain: 'The shared temperature is a weighted average, weighted by joules per degree.', formula: 'T = (C₁T₁ + C₂T₂) ÷ (C₁ + C₂)', vars: [['C₁, C₂', 'each part’s heat capacity, J per °C'], ['T₁, T₂', 'their starting temperatures']],
      example: `Two equal parts at ${L1.eq1[1]} and ${L1.eq1[3]} °C → ${N(equilibriumTemp(...L1.eq1))} °C. ${L1.eq2[0]} J/°C at ${L1.eq2[1]} °C and ${L1.eq2[2]} J/°C at ${L1.eq2[3]} °C → ${N(equilibriumTemp(...L1.eq2))} °C.`, park: 'The ring and its aluminium centre hold nearly the same per degree.' },
    { full: 'energy lost by the hot part = energy gained by the cold part, with no heat lost', sub: 'C = mc', steps: ['Find each part’s C.', 'Multiply each C by its temperature and add.', 'Divide by the total C.'], props: ['The result is between the two starts, nearer the part with more C.'], errors: ['Taking a plain average.', 'Using the masses alone instead of mc.'] }),
  // ---------------------------------------------------------------- Lesson 2
  qmct: Wk('Q = mcΔT',
    { concept: 'The energy to warm something = its mass × its specific heat × the temperature rise. c is how many joules one kilogram needs per degree.', plain: 'Light and low-c things heat fast.', formula: 'Q = m c ΔT', vars: [['Q', 'heat, in J'], ['m', 'mass, in kg'], ['c', 'specific heat, J/(kg·°C)'], ['ΔT', 'the rise, in °C (or K)']],
      example: `Find c: ${C0(L2.cFind.Q)} J warms ${N(L2.cFind.m)} kg by ${L2.cFind.dT} °C → c = ${C0(L2.cFind.Q)} ÷ (${N(L2.cFind.m)} × ${L2.cFind.dT}) = ${N(cW)} J/(kg·°C): aluminium.`, park: 'The front ring is 0.100 kg of steel (model), c = 452.' },
    { full: 'Q = mcΔT; c depends on the material and phase (F5)', sub: 'ΔT = Q ÷ (mc); c = Q ÷ (mΔT)', steps: ['Mass in kg.', 'Look up c for the material.', 'Rearrange for what you need.'], props: ['Steel 452, aluminium 900, copper 387, water 4186.'], errors: ['Using grams.', 'Using the wrong material’s c.', 'Forgetting to add the starting temperature.'] }),
  capacity: Wk('Heat capacity',
    { concept: 'C = mc: the joules a whole part needs per degree.', plain: 'Big C, slow to heat and slow to cool.', formula: 'C = m c', vars: [['C', 'heat capacity, in J/°C (= J/K)'], ['m', 'mass, kg'], ['c', 'specific heat']],
      example: 'Equal masses: aluminium (900) needs about twice the energy per degree that steel (452) does.', park: 'The aluminium centre is under half the ring’s mass but holds nearly as much per degree.' },
    { full: 'C = mc; ΔT = Q ÷ C', sub: 'J/°C and J/K are the same unit', steps: ['m × c.', 'Compare parts by C, not by mass alone.'], props: ['A bigger c means a smaller rise for the same energy.'], errors: ['Thinking a bigger c means a bigger rise.', 'Leaving the mass out.'] }),
  braking: Wk('Braking energy into the rotor',
    { concept: 'A stop turns kinetic energy into heat at the brakes. With 60% at the front, the front ring gets 0.6 × ½Mv².', plain: 'Twice the speed, four times the heat.', formula: 'Q_front = 0.6 × ½Mv²;  ΔT = Q_front ÷ (m_ring c)', vars: [['M', 'rider and bike, 100 kg (model)'], ['v', 'speed before the stop'], ['m_ring', 'the steel ring, 0.100 kg (model)']],
      example: `From ${L2.v} m/s: KE = ½ × ${MASS} × ${L2.v}² = ${C0(keW)} J; front ${C0(frontW)} J; ΔT = ${C0(frontW)} ÷ 45.2 = ${N(riseW)} °C.`, park: 'All the heat into the ring at first: an upper estimate (a model choice).' },
    { full: 'an upper estimate: during the stop some heat already flows to the centre, pads and air', sub: 'the front’s share is a model value, never advice', steps: ['KE = ½Mv².', '× the front’s share.', 'ΔT = Q ÷ (mc).', 'Add the starting temperature if asked.'], props: ['ΔT grows with v².'], errors: ['Forgetting the ½ or the square.', 'Giving one brake all the energy.'] }),
  section: Wk('A steep section at steady speed',
    { concept: 'Speed isn’t changing, so the brakes take the potential energy lost each second, less what air drag takes.', plain: 'Brakes = what gravity gives − what the air takes.', formula: 'P_brake = P_PE − P_drag', vars: [['P_PE', 'Mg × the height lost each second'], ['P_drag', '½ρC_dAv³'], ['P_brake', 'the brakes’ power, W']],
      example: `Drag at ${L2.vDrag} m/s: ½ × ${RHO_AIR} × ${CDA} × ${L2.vDrag}³ = ${N(dragW)} W.`, park: 'The study balanced the same terms, with C_dA = 0.357 m² (F4). Rolling is left out here (a model choice).' },
    { full: 'energy per second in = energy per second out, at constant speed', sub: 'leaving rolling out makes the brake power an upper estimate', steps: ['Height lost per second.', '× Mg for the PE power.', 'Subtract the drag power.', 'Energy = power × time.'], props: ['Drag grows with v³.'], errors: ['Using the whole speed as the drop.', 'Forgetting to subtract drag.', 'Forgetting to multiply by the time.'] }),
  // ---------------------------------------------------------------- Lesson 3
  modes: Wk('Three ways heat moves',
    { concept: 'Conduction through touching material; convection carried off by moving air or liquid; radiation given off as light, mostly infrared, even through empty space.', plain: 'Touching, flowing, glowing.', formula: 'conduction · convection · radiation', vars: [['k', 'conductivity (conduction)'], ['h', 'cooling coefficient (convection, model)'], ['σ, e', 'radiation constants']],
      example: 'A spoon in hot soup (conduction), a fan on your face (convection), the sun on your skin (radiation).', park: 'The study found most heat leaves from the disc’s surfaces (F4).' },
    { full: 'conduction: random motion of atoms (F10); convection: large-scale flow of matter (F11); radiation: electromagnetic (F11)', sub: 'all three happen at once on a hot rotor', steps: ['Is anything touching?', 'Is anything flowing?', 'Would it still happen in a vacuum?'], props: ['Radiation needs no material.'], errors: ['Calling moving air “conduction”.'] }),
  conduction: Wk('Conduction',
    { concept: 'Heat flows through a material faster when it’s a good conductor, the path is wide and short, and the temperature difference is big.', plain: 'Wide, short, hot and aluminium: fast.', formula: 'Q/t = k A ΔT ÷ d', vars: [['k', 'conductivity: aluminium 220, steel 80, stainless 14'], ['A', 'cross-section, m²'], ['ΔT', 'the difference across it'], ['d', 'the length, m']],
      example: `Aluminium, ${N(L3.cond.A)} m², ΔT ${L3.cond.dT} °C, ${L3.cond.d} m: 220 × ${N(L3.cond.A)} × ${L3.cond.dT} ÷ ${L3.cond.d} = ${N(condW)} W.`, park: 'Aluminium arms carry the ring’s heat to the centre: the maker’s “heat sink” (F7).' },
    { full: 'Q/t = kA(T₂ − T₁)/d (OpenStax, F10)', sub: '1 mm² = 10⁻⁶ m²; 1 mm = 0.001 m', steps: ['Area in m², length in m.', 'Multiply k, A and ΔT.', 'Divide by d.'], props: ['Double the area or ΔT: double the rate.'], errors: ['Leaving mm² as m².', 'Leaving mm as m.'] }),
  convection: Wk('Convection and the cooling coefficient',
    { concept: 'Moving air carries heat away at a rate that grows with the temperature difference. In this model, h rises with speed.', plain: 'Faster air or a hotter ring: faster cooling.', formula: 'P = h (T − T_air)', vars: [['h', 'cooling coefficient, W/°C (model)'], ['T', 'the ring'], ['T_air', 'the air']],
      example: `h = ${N1(L3.conv.h)} W/°C, ring ${L3.conv.T} °C, air ${L3.conv.Tair} °C: ${N1(L3.conv.h)} × ${L3.conv.T - L3.conv.Tair} = ${N(convW)} W.`, park: 'Model h: 0.8, 2.4, 4.0, 5.6 W/°C at 0, 5, 10, 15 m/s.' },
    { full: 'a first, proportional model (a model choice): OpenStax gives no convection equation', sub: 'cooling rate in °C per second = P ÷ C', steps: ['The difference from the air.', '× h for that speed.', 'For a rate of cooling, ÷ the heat capacity.'], props: ['Twice the difference: twice the power.'], errors: ['Using the ring’s temperature, not the difference.', 'Using another speed’s h.'] }),
  radiation: Wk('Radiation',
    { concept: 'Every hot object gives off light, mostly infrared. The power grows with the fourth power of the kelvin temperature.', plain: 'Double the kelvin, sixteen times the glow.', formula: 'P = σ e A T⁴', vars: [['σ', '5.67 × 10⁻⁸ W/(m²·K⁴)'], ['e', 'emissivity (0.50, model)'], ['A', 'area, m²'], ['T', 'kelvin']],
      example: 'At 600 K a surface radiates 2⁴ = 16 times what it does at 300 K.', park: 'The ring’s two faces: about 0.0201 m² (model).' },
    { full: 'Q/t = σeAT⁴ (OpenStax, F11), T in kelvin', sub: 'the ring also absorbs some from its surroundings; the model leaves that out', steps: ['T in kelvin.', 'Raise it to the fourth power.', '× σ × e × A.'], props: ['Small at brake temperatures beside convection.'], errors: ['Using °C.', 'Forgetting e.'] }),
  steady: Wk('The steady temperature',
    { concept: 'On a long section, the ring heats until it loses heat as fast as the brakes make it.', plain: 'Mass decides how fast it gets there; h decides where it stops.', formula: 'T = T_air + P_in ÷ h', vars: [['P_in', 'heat in, W'], ['h', 'cooling coefficient, W/°C'], ['T_air', 'the air']],
      example: `${L3.steady.P} W in, h = ${N1(L3.steady.h)} W/°C, air ${L3.steady.Tair} °C: ${L3.steady.Tair} + ${L3.steady.P} ÷ ${N1(L3.steady.h)} = ${N(stW)} °C.`, park: 'More area or airflow raises h and lowers the plateau.' },
    { full: 'heat in = heat out: P_in = h(T − T_air)', sub: 'a heavier ring reaches the same plateau, more slowly', steps: ['Set heat in equal to heat out.', 'Divide by h.', 'Add the air’s temperature.'], props: ['Bigger h, lower plateau.'], errors: ['Forgetting to add the air’s temperature.', 'Thinking a heavier ring settles cooler.'] }),
  // ---------------------------------------------------------------- Lesson 4
  gasLaw: Wk('The ideal gas law',
    { concept: 'For a gas, pressure × volume = amount × R × kelvin temperature.', plain: 'Absolute pressure, kelvin, and pascals.', formula: 'PV = nRT', vars: [['P', 'absolute pressure, Pa'], ['V', 'volume, m³'], ['n', 'amount, mol'], ['R', '8.31 J/(mol·K)'], ['T', 'kelvin']],
      example: `${L4.moles.P} kPa absolute, ${N1(L4.moles.V * 1000)} L, ${L4.moles.T} °C: n = ${C0(L4.moles.P * 1000)} × ${L4.moles.V} ÷ (8.31 × ${N2(L4.moles.T + 273.15)}) = ${N(nW)} mol.`, park: 'The tire: 180 kPa gauge + the valley’s 93.28 kPa = 273.3 kPa absolute.' },
    { full: 'PV = nRT (OpenStax, F8)', sub: 'a gauge reads absolute − outside, so gauge pressure never goes in', steps: ['Absolute pressure in Pa.', 'Volume in m³ (1 L = 0.001 m³).', 'Kelvin.', 'Solve for what you need.'], props: ['Air at 0 °C still has pressure: only 0 K would give none.'], errors: ['Using gauge pressure.', 'Using kPa or °C.'] }),
  fixedV: Wk('A sealed tire’s pressure and temperature',
    { concept: 'A sealed tire keeps its gas and its volume, so its absolute pressure goes up and down with its kelvin temperature.', plain: 'Colder inside: lower absolute pressure.', formula: 'P₂ = P₁ × T₂ ÷ T₁', vars: [['P₁, P₂', 'absolute pressures'], ['T₁, T₂', 'kelvin temperatures']],
      example: `${L4.fixed.P} kPa absolute at ${L4.fixed.T1} °C, warmed to ${L4.fixed.T2} °C: ${L4.fixed.P} × ${N2(L4.fixed.T2 + 273.15)} ÷ ${N2(L4.fixed.T1 + 273.15)} = ${N(pW)} kPa.`, park: 'Then subtract the air outside, where the tire is now, for the gauge.' },
    { full: 'at fixed n and V, P ÷ T is constant (a sealed, rigid tire: a model choice); OpenStax’s tire: 7.00 × 10⁵ Pa at 18.0 °C → 7.41 × 10⁵ Pa at 35.0 °C (F8)', sub: 'gauge = absolute − outside air', steps: ['Gauge → absolute.', 'Both temperatures in kelvin.', '× T₂ ÷ T₁.', 'Absolute → gauge with the new outside air.'], props: ['Going up the mountain: cold lowers the absolute; thin air raises the gauge.'], errors: ['A ratio of °C.', 'The ratio upside down.', 'Putting gauge pressure in.'] }),
  firstLaw: Wk('The first law',
    { concept: 'A system’s internal energy changes by the heat in minus the work it does.', plain: 'Heat in adds; work out takes away.', formula: 'ΔE_int = Q − W', vars: [['Q', '+ for heat into the system'], ['W', '+ for work done by the system'], ['ΔE_int', 'change in internal energy']],
      example: `${L4.first.Q} J of heat in, ${L4.first.W} J of work done by the gas: ΔE_int = ${L4.first.Q} − ${L4.first.W} = ${N(fW)} J.`, park: 'The ring does no work: its ΔE_int is the heat in.' },
    { full: 'ΔE_int = Q − W (OpenStax, F14)', sub: 'work done on the system is negative W', steps: ['Name the system.', 'Sign Q: into it +, out −.', 'Sign W: by it +, on it −.', 'Q − W.'], props: ['At fixed volume, W = 0.'], errors: ['Mixing up the signs.'] }),
  // ---------------------------------------------------------------- Lesson 5
  efficiency: Wk('Efficiency',
    { concept: 'Efficiency is the useful work out ÷ the energy in. The rest becomes heat.', plain: 'No engine, motor or body gets 100%.', formula: 'Eff = W_out ÷ E_in;  heat = E_in − W_out', vars: [['W_out', 'useful work'], ['E_in', 'energy in'], ['Eff', 'a fraction or %']],
      example: `A ${L5.eff.e * 100}% engine burns ${C0(L5.eff.E)} J: ${N(eWork)} J of work and ${N(eHeat)} J of heat.`, park: 'OpenStax’s representative values: cycling 20%, gasoline 30%, diesel 35%, electric motor 98% (F12).' },
    { full: 'Eff = W_out/E_in (F12)', sub: 'input = output ÷ Eff', steps: ['Which is in, which is out?', 'Out = Eff × in; in = out ÷ Eff.', 'Heat = in − out.'], props: ['Some energy always spreads out as heat.'], errors: ['Multiplying where you should divide.', 'Taking the heat as a share of the output.'] }),
  secondLaw: Wk('The second law',
    { concept: 'Heat flows from hot to cold on its own, never the other way.', plain: 'Energy is kept, but it spreads out.', formula: 'hot → cold, never back on its own', vars: [['T_hot', 'the hotter body'], ['T_cold', 'the colder body']],
      example: 'A hot drink left on the table cools to the room; the room never heats it back up on its own.', park: 'A hot rotor’s heat never turns itself back into wheel speed.' },
    { full: 'heat transfer “occurs spontaneously from higher- to lower-temperature bodies but never spontaneously in the reverse direction” (F15)', sub: 'the first law says energy is conserved; the second says which way it goes', steps: ['Which is hotter?', 'Heat flows from it.', 'Until the temperatures match.'], props: ['Spread-out energy can’t all do work again.'], errors: ['Thinking energy is destroyed.', 'Thinking cold flows into hot.'] }),
  entropy: Wk('Entropy',
    { concept: 'Entropy measures energy that’s spread out and no longer available to do work.', plain: 'Heat leaving a hot thing for a cold one raises the total.', formula: 'ΔS = Q ÷ T', vars: [['ΔS', 'entropy change, J/K'], ['Q', '+ in, − out'], ['T', 'kelvin']],
      example: `${L5.entropy.Q} J from ${L5.entropy.Th} K into ${L5.entropy.Tc} K: ${N(sHot)} + ${N(sCold)} = +${N(sHot + sCold)} J/K.`, park: 'The hot ring loses less entropy than the cool air gains.' },
    { full: 'ΔS = Q/T (F16), T in kelvin', sub: 'the same Q divided by a smaller T is bigger', steps: ['Each body separately.', 'Sign Q: out −, in +.', 'Divide by its kelvin temperature.', 'Add.'], props: ['The total for a real flow is positive.'], errors: ['Using °C.', 'Dropping a sign.', 'Thinking entropy is conserved.'] })
};
