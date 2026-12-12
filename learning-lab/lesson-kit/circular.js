// Lesson kit: circular motion and gravitation (one point mass on a circle of
// radius r at a steady speed v; g straight down; no air resistance). Plain
// numbers in SI units; angles in degrees. Every function takes g as its last
// argument, defaulting to the course's G (kinematics.js), so the same formula
// works on another planet. Pure: no DOM.
//
// Uniform circular motion
//   centripetalAcc(v, r)              v²/r, toward the center
//   period(v, r)                      2πr/v, one full circle;  frequency(v, r)  v/(2πr)
//   angularVelocity(v, r)             v/r (rad/s);  wheelFrequency(v, circumference)  v/C, turns per second
// A turn on flat ground (friction alone supplies the inward force)
//   flatGripLimit(mu, r, g)           √(μgr), the fastest steady speed grip allows (the mass cancels)
//   leanAngle(v, r, g)                tan⁻¹(v²/(rg)), from vertical, in degrees
// A banked turn (θ above horizontal)
//   bankAngleOfGrade(grade)           tan⁻¹(grade), in degrees (grade as a fraction: 9% → 0.09)
//   matchedBank(v, r, g)              the bank angle needing no friction at v (the same as leanAngle)
//   designSpeed(r, deg, g)            √(gr tan θ), where no friction is needed
//   bankForces(m, v, r, deg, g)       { friction, normal, needed }: friction along the slope, positive DOWN the slope
//                                     (toward the inside), m(a cos θ − g sin θ); the normal force m(g cos θ + a sin θ);
//                                     needed = friction ÷ normal (the grip it takes, its sign the direction)
//   bankGripLimit(mu, r, deg, g)      √(rg (tan θ + μ)/(1 − μ tan θ)); Infinity when μ tan θ ≥ 1
// A vertical circle (a crest or a dip)
//   crestNormal(m, v, r, g)           m(g − v²/r) at the top of a crest (negative past goLightSpeed: the model stops there)
//   dipNormal(m, v, r, g)             m(g + v²/r) at the bottom of a dip
//   goLightSpeed(r, g)                √(gr), where a crest's normal force reaches 0
// Gravitation
//   GRAV                              6.674 30 × 10⁻¹¹ m³ kg⁻¹ s⁻² (CODATA 2022)
//   gravityForce(M, m, d)             GMm/d²;  surfaceGravity(M, R)  GM/R²;  inverseSquare(k)  1/k², the pull at k times the distance

import { G } from './kinematics.js';

const RAD = Math.PI / 180;
const deg = x => x / RAD, tand = d => Math.tan(d * RAD), sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);

// ---------------------------------------------------------------- uniform circular motion
export const centripetalAcc = (v, r) => v * v / r;
export const period = (v, r) => 2 * Math.PI * r / v;
export const frequency = (v, r) => v / (2 * Math.PI * r);
export const angularVelocity = (v, r) => v / r;
export const wheelFrequency = (v, circumference) => v / circumference;

// ---------------------------------------------------------------- flat turns
export const flatGripLimit = (mu, r, g = G) => Math.sqrt(mu * g * r);
export const leanAngle = (v, r, g = G) => deg(Math.atan(v * v / (r * g)));

// ---------------------------------------------------------------- banked turns
export const bankAngleOfGrade = grade => deg(Math.atan(grade));
export const matchedBank = (v, r, g = G) => leanAngle(v, r, g);
export const designSpeed = (r, theta, g = G) => Math.sqrt(g * r * tand(theta));
export function bankForces(m, v, r, theta, g = G) {
  const a = centripetalAcc(v, r), friction = m * (a * cosd(theta) - g * sind(theta)), normal = m * (g * cosd(theta) + a * sind(theta));
  return { friction, normal, needed: friction / normal };
}
export function bankGripLimit(mu, r, theta, g = G) {
  const t = tand(theta), d = 1 - mu * t;
  return d <= 1e-12 ? Infinity : Math.sqrt(r * g * (t + mu) / d);
}

// ---------------------------------------------------------------- crests and dips
export const crestNormal = (m, v, r, g = G) => m * (g - v * v / r);
export const dipNormal = (m, v, r, g = G) => m * (g + v * v / r);
export const goLightSpeed = (r, g = G) => Math.sqrt(g * r);

// ---------------------------------------------------------------- gravitation
export const GRAV = 6.67430e-11;
export const gravityForce = (M, m, d) => GRAV * M * m / (d * d);
export const surfaceGravity = (M, R) => GRAV * M / (R * R);
export const inverseSquare = k => 1 / (k * k);
