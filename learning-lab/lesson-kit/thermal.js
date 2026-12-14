// Lesson kit: thermal physics (temperature scales, heat and specific heat,
// thermal equilibrium, conduction, convection and radiation, the steady
// temperature of a heated part, the ideal gas at fixed volume, the first law,
// efficiency and entropy). Plain numbers; each function says its units.
// Temperatures are in °C unless a name says K. Values are OpenStax College
// Physics 2e's (cited, not copied): specific heats §14.2 Table 14.1,
// conductivities §14.5 Table 14.3, σ §14.7, R §13.3, scales §13.1, the first
// law §15.1 (Q > 0 into the system, W > 0 done by it), entropy §15.6. Pure:
// no DOM.
//
// Constants
//   ABS_ZERO_C = −273.15, SIGMA = 5.67e-8 (W/(m²·K⁴)), R_GAS = 8.31 (J/(mol·K))
//   SPECIFIC_HEAT  J/(kg·°C): aluminum 900, steel 452, copper 387, water 4186, air 721
//   CONDUCTIVITY   W/(m·°C):  aluminum 220, steel 80, stainless 14
// Scales
//   cToK(c), kToC(k), cToF(c), fToC(f)          temperatures
//   changeCToF(dc)                              a change of temperature: × 1.8 (the offsets cancel)
// Heat
//   heat(m, c, dT)                              Q = m c ΔT (kg, J/(kg·°C), °C → J)
//   riseFrom(Q, m, c)                           ΔT = Q ÷ (m c) (°C)
//   specificHeatFrom(Q, m, dT)                  c = Q ÷ (m ΔT)
//   heatCapacity(m, c)                          C = m c (J/°C)
//   equilibriumTemp(C1, T1, C2, T2)             (C1 T1 + C2 T2) ÷ (C1 + C2): two parts that only swap heat
// Heat transfer
//   conductionRate(k, A, dT, d)                 k A ΔT ÷ d (W; A in m², d in m)
//   radiationPower(e, A, TK)                    σ e A T⁴ (W; T in kelvin)
//   convectionPower(h, T, Tair)                 h (T − T_air) (W; h a cooling coefficient in W/°C)
//   steadyTemp(P, h, Tair)                      T_air + P ÷ h: where heat in = heat out
//   coolingRate(P, C)                           P ÷ C (°C per second)
// Gases (absolute pressure; any pressure unit in, the same unit out)
//   pressureAtFixedVolume(P1, T1, T2)           P1 × T2K ÷ T1K (T in °C)
//   moles(PkPa, Vm3, Tc)                        n = P V ÷ (R T) (kPa → Pa inside)
// Energy
//   firstLaw(Q, W)                              ΔE_int = Q − W
//   efficiency(out, input)                      out ÷ input
//   heatFromEfficiency(input, eff)              input × (1 − eff)
//   inputFromEfficiency(out, eff)               out ÷ eff
//   entropyChange(Q, TK)                        Q ÷ T (J/K; Q < 0 for heat leaving)

export const ABS_ZERO_C = -273.15;
export const SIGMA = 5.67e-8;
export const R_GAS = 8.31;
export const SPECIFIC_HEAT = Object.freeze({ aluminum: 900, steel: 452, copper: 387, water: 4186, air: 721 });
export const CONDUCTIVITY = Object.freeze({ aluminum: 220, steel: 80, stainless: 14 });

export const cToK = c => c - ABS_ZERO_C;
export const kToC = k => k + ABS_ZERO_C;
export const cToF = c => 1.8 * c + 32;
export const fToC = f => (f - 32) / 1.8;
export const changeCToF = dc => 1.8 * dc;

export const heat = (m, c, dT) => m * c * dT;
export const riseFrom = (Q, m, c) => Q / (m * c);
export const specificHeatFrom = (Q, m, dT) => Q / (m * dT);
export const heatCapacity = (m, c) => m * c;
export const equilibriumTemp = (C1, T1, C2, T2) => (C1 * T1 + C2 * T2) / (C1 + C2);

export const conductionRate = (k, A, dT, d) => k * A * dT / d;
export const radiationPower = (e, A, TK) => SIGMA * e * A * TK ** 4;
export const convectionPower = (h, T, Tair) => h * (T - Tair);
export const steadyTemp = (P, h, Tair) => Tair + P / h;
export const coolingRate = (P, C) => P / C;

export const pressureAtFixedVolume = (P1, T1, T2) => P1 * cToK(T2) / cToK(T1);
export const moles = (PkPa, Vm3, Tc) => PkPa * 1000 * Vm3 / (R_GAS * cToK(Tc));

export const firstLaw = (Q, W) => Q - W;
export const efficiency = (out, input) => out / input;
export const heatFromEfficiency = (input, eff) => input * (1 - eff);
export const inputFromEfficiency = (out, eff) => out / eff;
export const entropyChange = (Q, TK) => Q / TK;
