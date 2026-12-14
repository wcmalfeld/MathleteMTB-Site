// Lesson kit: oscillations, waves and sound. A spring and a mass (Hooke's
// law, sag, period and frequency, position, velocity and acceleration in
// simple harmonic motion, energy), damping as a share of energy kept each
// cycle, a driving frequency from a speed and a spacing, resonance, waves
// (v = fλ, the speed on a string), standing waves on a string fixed at both
// ends, superposition, a ratchet's click frequency, decibels and the Doppler
// shift of a moving source. Plain numbers in SI units; each function says
// its units. The physics is OpenStax College Physics 2e's (cited, not
// copied): Hooke's law §16.1, f = 1/T §16.2, the spring-mass period and
// x(t) = X cos(2πt/T) §16.3, energy in SHM §16.5, resonance §16.8, v = fλ
// §16.9, standing waves §16.10, the speed of sound §17.2, decibels §17.3,
// the Doppler effect §17.4. g defaults to the kit's G (kinematics.js).
// Pure: no DOM.
//
// Constants
//   SPEED_OF_SOUND_20C = 343 (m/s, dry air at 20 °C), I0 = 1e-12 (W/m², the threshold of hearing)
// A spring and a mass
//   springForce(k, x)              F = −kx (N; x in m, signed: the force points back toward rest)
//   springRate(F, x)               k = F ÷ x (N/m)
//   staticCompression(m, k, g)     x₀ = mg ÷ k (m): where the spring holds the weight
//   sagPercent(x, travel)          x ÷ travel × 100 (any one length unit for both)
//   angularFrequency(m, k)         ω = √(k/m) (rad/s)
//   period(m, k)                   T = 2π√(m/k) (s)
//   frequency(m, k)                f = 1/T (Hz)
//   positionAt(X, T, t)            x = X cos(2πt/T) (X's unit; radians inside)
//   velocityAt(X, T, t)            v = −Xω sin(ωt), ω = 2π/T
//   accelerationAt(X, T, t)        a = −Xω² cos(ωt)
//   maxAcceleration(k, X, m)       a_max = kX ÷ m (m/s²)
//   springEnergy(k, x)             ½kx² (J)
//   maxSpeed(X, k, m)              v_max = X√(k/m) (m/s)
//   kineticAt(k, X, x)             ½k(X² − x²) (J): the motion's share at x
// Damping (a share of the energy kept each cycle, a model; no damping coefficient)
//   energyAfterCycles(E, keep, n)  E × keepⁿ
//   amplitudeAfterCycles(X, keep, n)  X × √(keepⁿ): energy goes as X²
// Driving and resonance
//   drivingFrequency(v, d)         f = v ÷ d (Hz): evenly spaced bumps d apart at speed v
//   drivingPeriod(v, d)            d ÷ v (s)
//   resonanceSpeed(f, d)           v = f × d (m/s): the speed where the bumps meet f
//   drivenAmplitude(r, zeta)       1 ÷ √((1 − r²)² + (2ζr)²): the standard driven-oscillator shape, r = f_drive ÷ f_natural,
//                                  for drawing a resonance curve only (relative size, never an answer)
// Waves
//   waveSpeed(f, lambda)           v = fλ (m/s)
//   stringWaveSpeed(T, mu)         v = √(T ÷ μ) (T in N, μ in kg/m)
//   harmonicFrequency(n, v, L)     fₙ = n v ÷ 2L (Hz): a string fixed at both ends
//   harmonicWavelength(n, L)       λₙ = 2L ÷ n (m)
//   nodeCount(n)                   n + 1, counting both ends
//   superpose(...ys)               the sum of signed displacements (a trough is negative)
// Sound
//   engagementAngle(points)        360 ÷ points (degrees)
//   turnsPerSecond(v, C)           v ÷ C (rev/s): a wheel of circumference C rolling at v
//   clickFrequency(points, v, C)   points × v ÷ C (Hz)
//   decibels(I)                    β = 10 log₁₀(I ÷ I₀) (dB)
//   intensityFromDecibels(beta)    I₀ × 10^(β/10) (W/m²)
//   dopplerSource(f, vs, approaching, vw)   f × vw ÷ (vw ∓ vs): a moving source, a listener at rest (minus when approaching)
//
// Names no lab.

import { G } from './kinematics.js';

export const SPEED_OF_SOUND_20C = 343;
export const I0 = 1e-12;
const TWO_PI = 2 * Math.PI;

// ---------------------------------------------------------------- a spring and a mass
export const springForce = (k, x) => -k * x;
export const springRate = (F, x) => F / x;
export const staticCompression = (m, k, g = G) => m * g / k;
export const sagPercent = (x, travel) => x / travel * 100;
export const angularFrequency = (m, k) => Math.sqrt(k / m);
export const period = (m, k) => TWO_PI * Math.sqrt(m / k);
export const frequency = (m, k) => 1 / period(m, k);
export const positionAt = (X, T, t) => X * Math.cos(TWO_PI * t / T);
export const velocityAt = (X, T, t) => -X * (TWO_PI / T) * Math.sin(TWO_PI * t / T);
export const accelerationAt = (X, T, t) => -X * (TWO_PI / T) ** 2 * Math.cos(TWO_PI * t / T);
export const maxAcceleration = (k, X, m) => k * X / m;
export const springEnergy = (k, x) => 0.5 * k * x * x;
export const maxSpeed = (X, k, m) => X * Math.sqrt(k / m);
export const kineticAt = (k, X, x) => 0.5 * k * (X * X - x * x);

// ---------------------------------------------------------------- damping (model: a share kept each cycle)
export const energyAfterCycles = (E, keep, n) => E * keep ** n;
export const amplitudeAfterCycles = (X, keep, n) => X * Math.sqrt(keep ** n);

// ---------------------------------------------------------------- driving and resonance
export const drivingFrequency = (v, d) => v / d;
export const drivingPeriod = (v, d) => d / v;
export const resonanceSpeed = (f, d) => f * d;
export const drivenAmplitude = (r, zeta) => 1 / Math.sqrt((1 - r * r) ** 2 + (2 * zeta * r) ** 2);

// ---------------------------------------------------------------- waves
export const waveSpeed = (f, lambda) => f * lambda;
export const stringWaveSpeed = (T, mu) => Math.sqrt(T / mu);
export const harmonicFrequency = (n, v, L) => n * v / (2 * L);
export const harmonicWavelength = (n, L) => 2 * L / n;
export const nodeCount = n => n + 1;
export const superpose = (...ys) => ys.reduce((s, y) => s + y, 0);

// ---------------------------------------------------------------- sound
export const engagementAngle = points => 360 / points;
export const turnsPerSecond = (v, C) => v / C;
export const clickFrequency = (points, v, C) => points * v / C;
export const decibels = I => 10 * Math.log10(I / I0);
export const intensityFromDecibels = beta => I0 * 10 ** (beta / 10);
export const dopplerSource = (f, vs, approaching, vw = SPEED_OF_SOUND_20C) => f * vw / (approaching ? vw - vs : vw + vs);
