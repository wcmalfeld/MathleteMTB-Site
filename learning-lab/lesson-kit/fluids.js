// Lesson kit: fluids (pressure and density, Pascal's principle and hydraulic
// machines, fluid statics and buoyancy, continuity). Plain numbers; each
// function says its units. Pressures are in kPa unless a name says otherwise;
// piston and port sizes are diameters in mm, so areas come out in mm² (and
// N ÷ mm² is MPa). Functions that need g take it as their last argument,
// defaulting to the course's G (kinematics.js). The atmosphere is NASA Glenn
// Research Center's metric troposphere model (an averaged curve fit, valid up
// to 11 000 m). Pure: no DOM.
//
// Units (NIST SP 811, Appendix B.8)
//   BAR_KPA = 100, PSI_KPA = 6.894757, ATM_KPA = 101.325, KGF_CM2_KPA = 98.0665 (a kilogram-force per square centimetre, "ksc")
// Pressure and density
//   circleArea(d)                       π (d/2)², from a diameter (mm → mm²)
//   pressure(F, A)                      F ÷ A (N, m² → Pa)
//   density(m, V)                       m ÷ V (any matching units, e.g. g and cm³ → g/cm³)
//   voidFraction(rho, rhoSolid)         1 − ρ ÷ ρ_solid: the share of a porous material that isn't solid (the gas's own mass ignored)
//   contactPatch(load, gaugeKPa)        load ÷ gauge pressure, in cm² (N, kPa): the first estimate of a tire's footprint
//   toAbsolute(gauge, atm)              gauge + atm;  toGauge(abs, atm)  abs − atm
//   gaugeAfterMove(gauge, atm1, atm2)   a sealed container's gauge when the air around it changes (absolute fixed)
// The air (NASA's model; h in m)
//   nasaTemperature(h)                  15.04 − 0.00649 h (°C)
//   nasaPressure(h)                     101.29 × [(T + 273.1) ÷ 288.08]^5.256 (kPa)
// Fluid statics
//   pressureAtDepth(p0, rho, h, g)      p0 + ρ g h ÷ 1000 (kPa; ρ in kg/m³, h in m)
//   buoyantForce(Vcm3, rhoFluid, g)     ρ V g in N (V in cm³, ρ in g/cm³)
//   volumeFromWeighing(mAir, mIn, rhoFluid)    (mAir − mIn) ÷ ρ (g, g/cm³ → cm³)
//   densityFromWeighing(mAir, mIn, rhoFluid)   mAir ÷ that volume (g/cm³)
//   submergedFraction(rhoBody, rhoFluid)       ρ_body ÷ ρ_fluid: a floating body's share below the surface
// Hydraulics (Pascal; an incompressible fluid with no losses)
//   hydraulicForce(Fin, dIn, dOut)      Fin × (dOut ÷ dIn)², the force on one output piston
//   pistonTravel(s, dIn, dOut, n)       s × dIn² ÷ (n dOut²), how far each of n output pistons moves
//   brakeChain({ finger, lever, dMaster, dCaliper, perSide, mu, pads, rPad, rTire, mass })
//     → { push, aMaster, aCaliper, pressureMPa, pistonForce, clamp, friction, torque, tireForce, decel }
//   holdPressure(load, dOut, n)         load ÷ (n × area(dOut)): the pressure n output pistons need to hold a load (N, mm → MPa)
//   hydraulicChain({ input, dIn, dOut, n, stroke })   a pump or master piston pushed with input N feeding n output pistons
//     → { aIn, aOut, pressureMPa, forceEach, forceTotal, advantage, volume, travelEach }   (mm², MPa, N, mm³ for a stroke in mm)
// Flow
//   continuitySpeed(A1, v1, A2)         A1 v1 ÷ A2 (any matching area units)
//   flowRate(A, v)                      A v (m², m/s → m³/s; or mm², mm/s → mm³/s)

import { G } from './kinematics.js';

export const BAR_KPA = 100, PSI_KPA = 6.894757, ATM_KPA = 101.325, KGF_CM2_KPA = 98.0665;

export const circleArea = d => Math.PI * (d / 2) ** 2;
export const pressure = (F, A) => F / A;
export const density = (m, V) => m / V;
export const voidFraction = (rho, rhoSolid) => 1 - rho / rhoSolid;
export const contactPatch = (load, gaugeKPa) => load / (gaugeKPa * 1000) * 1e4;
export const toAbsolute = (gauge, atm) => gauge + atm;
export const toGauge = (abs, atm) => abs - atm;
export const gaugeAfterMove = (gauge, atm1, atm2) => toGauge(toAbsolute(gauge, atm1), atm2);

export const nasaTemperature = h => 15.04 - 0.00649 * h;
export const nasaPressure = h => 101.29 * Math.pow((nasaTemperature(h) + 273.1) / 288.08, 5.256);

export const pressureAtDepth = (p0, rho, h, g = G) => p0 + rho * g * h / 1000;
export const buoyantForce = (Vcm3, rhoFluid = 1, g = G) => rhoFluid * Vcm3 / 1000 * g;
export const volumeFromWeighing = (mAir, mIn, rhoFluid = 1) => (mAir - mIn) / rhoFluid;
export const densityFromWeighing = (mAir, mIn, rhoFluid = 1) => mAir / volumeFromWeighing(mAir, mIn, rhoFluid);
export const submergedFraction = (rhoBody, rhoFluid) => rhoBody / rhoFluid;

export const hydraulicForce = (Fin, dIn, dOut) => Fin * (dOut / dIn) ** 2;
export const pistonTravel = (s, dIn, dOut, n = 1) => s * dIn ** 2 / (n * dOut ** 2);
export function brakeChain({ finger, lever, dMaster, dCaliper, perSide = 2, mu, pads = 2, rPad, rTire, mass }) {
  const push = finger * lever, aMaster = circleArea(dMaster), aCaliper = circleArea(dCaliper);
  const pressureMPa = push / aMaster, pistonForce = pressureMPa * aCaliper, clamp = perSide * pistonForce;
  const friction = pads * mu * clamp, torque = friction * rPad, tireForce = torque / rTire;
  return { push, aMaster, aCaliper, pressureMPa, pistonForce, clamp, friction, torque, tireForce, decel: mass ? tireForce / mass : undefined };
}
export const holdPressure = (load, dOut, n = 1) => load / (n * circleArea(dOut));
export function hydraulicChain({ input, dIn, dOut, n = 1, stroke = 0 }) {
  const aIn = circleArea(dIn), aOut = circleArea(dOut), pressureMPa = input / aIn;
  const forceEach = hydraulicForce(input, dIn, dOut), forceTotal = n * forceEach;
  return { aIn, aOut, pressureMPa, forceEach, forceTotal, advantage: forceTotal / input, volume: aIn * stroke, travelEach: pistonTravel(stroke, dIn, dOut, n) };
}

export const continuitySpeed = (A1, v1, A2) => A1 * v1 / A2;
export const flowRate = (A, v) => A * v;
