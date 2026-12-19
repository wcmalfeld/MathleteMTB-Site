// Lesson kit: electricity and magnetism. Pure; no DOM.
// SI in, SI out (C, m, N, V, A, Ω, W, J, s, Hz, T, Wb); helpers convert Ah ↔ C and Wh ↔ J.
//
//   charge and fields      coulombForce(q1, q2, r)  (signed: + repel, − attract), pointChargeField, fieldFromForce,
//                          voltageFromEnergy, energyFromVoltage
//   current and Ohm's law  currentFromCharge, chargeFromCurrent, ahToCoulombs, coulombsToAh, ohmVoltage, ohmCurrent,
//                          ohmResistance, scaleResistance(R, lengthFactor, areaFactor), wireResistance(rho, L, A)
//   networks and packs     series(...R), parallel(...R), seriesDrops(V, ...R), parallelCurrents(V, ...R),
//                          pack(cellV, cellAh, s, p, rCell?) → { V, Ah, Wh } (and r when rCell is given),
//                          packInternalResistance(rCell, s, p), terminalVoltage(emf, I, r)
//   power and energy       powerIV, powerI2R, powerV2R, wattHours, whToJoules, joulesToWh, runTimeHours(Wh, W),
//                          dutyCycle(on, period), averagePower(Pon, duty), liftPower(perHour, m, rise, g),
//                          inputPower(out, eff), outputPower(in, eff), heightEnergy(m, h, g)
//   magnetism, induction   wireField(I, r), wireForce(I, L, B, deg), coilTorque(N, I, A, B, deg), dipoleField(H0, r0, r),
//                          dipoleRange(H0, r0, Hmin), faradayEmf(N, dPhi, dt) (signed, Lenz), generatorPeakEmf(N, A, B, ω),
//                          motorCurrent(V, backEmf, R), pulseRate(v, circumference)
//   waves and photons      wavelength(f), frequencyOf(λ), nearFieldDistance(f), nearFieldLimitFrequency(d),
//                          partsPerMillion(err, f), photonEnergyEv(f)
//
// Constants: K_COULOMB 8.99 × 10⁹ N·m²/C², C_LIGHT 3.00 × 10⁸ m/s, MU_0 4π × 10⁻⁷ T·m/A, E_CHARGE 1.60 × 10⁻¹⁹ C
// (also 1 eV in J), H_EV 4.14 × 10⁻¹⁵ eV·s, RESISTIVITY at 20 °C in Ω·m (copper, aluminum), SECONDS_PER_HOUR.
// The values are the ones OpenStax College Physics prints (three figures), so worked answers match the book.
export const K_COULOMB = 8.99e9;
export const C_LIGHT = 3.00e8;
export const SECONDS_PER_HOUR = 3600;
export const MU_0 = 4 * Math.PI * 1e-7;
export const E_CHARGE = 1.60e-19;
export const H_EV = 4.14e-15;
export const RESISTIVITY = Object.freeze({ copper: 1.72e-8, aluminum: 2.65e-8 });
const G = 9.8;
const sinDeg = deg => (deg === 90 ? 1 : Math.sin(deg * Math.PI / 180));

// charge and fields
export const coulombForce = (q1, q2, r, k = K_COULOMB) => k * q1 * q2 / (r * r);
export const pointChargeField = (q, r, k = K_COULOMB) => k * q / (r * r);
export const fieldFromForce = (F, q) => F / q;
export const voltageFromEnergy = (W, q) => W / q;
export const energyFromVoltage = (q, V) => q * V;

// current and Ohm's law
export const currentFromCharge = (Q, t) => Q / t;
export const chargeFromCurrent = (I, t) => I * t;
export const ahToCoulombs = Ah => Ah * SECONDS_PER_HOUR;
export const coulombsToAh = C => C / SECONDS_PER_HOUR;
export const ohmVoltage = (I, R) => I * R;
export const ohmCurrent = (V, R) => V / R;
export const ohmResistance = (V, I) => V / I;
export const scaleResistance = (R, lengthFactor = 1, areaFactor = 1) => R * lengthFactor / areaFactor;   // R ∝ L/A
export const wireResistance = (rho, L, A) => rho * L / A;                                              // R = ρL/A

// networks and packs
export const series = (...R) => R.reduce((s, r) => s + r, 0);
export const parallel = (...R) => 1 / R.reduce((s, r) => s + 1 / r, 0);
export const seriesDrops = (V, ...R) => { const I = V / series(...R); return R.map(r => I * r); };
export const parallelCurrents = (V, ...R) => R.map(r => V / r);
// Cells in series add their voltage and internal resistance; identical strings in parallel add their amp-hours and
// divide the resistance by the number of strings.
export const packInternalResistance = (rCell, s, p = 1) => rCell * s / p;
export const pack = (cellV, cellAh, s, p = 1, rCell) => {
  const out = { V: cellV * s, Ah: cellAh * p, Wh: cellV * s * cellAh * p };
  if (rCell !== undefined) out.r = packInternalResistance(rCell, s, p);
  return out;
};
export const terminalVoltage = (emf, I, r) => emf - I * r;

// power and energy
export const powerIV = (I, V) => I * V;
export const powerI2R = (I, R) => I * I * R;
export const powerV2R = (V, R) => V * V / R;
export const wattHours = (V, Ah) => V * Ah;
export const whToJoules = Wh => Wh * SECONDS_PER_HOUR;
export const joulesToWh = J => J / SECONDS_PER_HOUR;
export const runTimeHours = (Wh, W) => Wh / W;
export const dutyCycle = (on, period) => on / period;
export const averagePower = (Pon, duty) => Pon * duty;
export const liftPower = (perHour, m, rise, g = G) => perHour / SECONDS_PER_HOUR * m * g * rise;   // W, lifting a stream of masses
export const inputPower = (out, efficiency) => out / efficiency;
export const outputPower = (inp, efficiency) => inp * efficiency;
export const heightEnergy = (m, h, g = G) => m * g * h;                                            // J

// magnetism and induction
export const wireField = (I, r) => MU_0 * I / (2 * Math.PI * r);                     // a long straight wire
export const wireForce = (I, L, B, deg = 90) => I * L * B * sinDeg(deg);             // F = IlB sin θ
export const coilTorque = (N, I, A, B, deg = 90) => N * I * A * B * sinDeg(deg);     // τ = NIAB sin θ
export const dipoleField = (H0, r0, r) => H0 * (r0 / r) ** 3;                        // far-field 1/r³ (on one axis)
export const dipoleRange = (H0, r0, Hmin) => r0 * (H0 / Hmin) ** (1 / 3);
export const faradayEmf = (N, dPhi, dt) => -N * dPhi / dt;                           // average emf, signed (Lenz)
export const generatorPeakEmf = (N, A, B, omega) => N * A * B * omega;               // emf₀ = NABω
export const motorCurrent = (V, backEmf, R) => (V - backEmf) / R;                    // the back emf opposes the supply
export const pulseRate = (v, circumference) => v / circumference;                    // one pulse per turn, per second

// waves and photons
export const wavelength = (f, c = C_LIGHT) => c / f;
export const frequencyOf = (lambda, c = C_LIGHT) => c / lambda;
export const nearFieldDistance = (f, c = C_LIGHT) => c / (2 * Math.PI * f);        // λ/2π
export const nearFieldLimitFrequency = (d, c = C_LIGHT) => c / (2 * Math.PI * d);   // f where λ/2π = d
export const partsPerMillion = (err, f) => err / f * 1e6;
export const photonEnergyEv = f => H_EV * f;                                         // E = hf, in eV
