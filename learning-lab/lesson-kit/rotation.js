// Lesson kit: rotation, torque and mechanical advantage (rigid parts turning
// about fixed axles; a wheel rolling without slipping; a body in static
// balance on two contact points). Plain numbers in SI units; angles in
// degrees; grades as percent (25 for a 25% grade). Functions that need g take
// it as their last argument, defaulting to the course's G (kinematics.js).
// Pure: no DOM.
//
// Spin rates and angles
//   rpmToRadPerS(rpm)                 2π × rpm ÷ 60;  radPerSToRpm(w)  w × 60 ÷ 2π
//   engagementAngle(points)           360° ÷ points, the angle a ratchet turns between bites
//   angularAccel(dw, dt)              Δω ÷ Δt (rad/s²)
//   degToRev(deg)                     deg ÷ 360;  degToRad(deg)  deg × π ÷ 180
//   spinRate(deg, t)                  degToRad(deg) ÷ t, the average angular velocity (rad/s) of a rotation of deg degrees in t seconds
// Torque and levers
//   torque(r, F, deg = 90)            r F sin θ (θ between the lever and the push)
//   leverMA(effortArm, loadArm)       effort arm ÷ load arm
//   bikeMechanicalAdvantage(crank, wheelR, ring, cog)   (crank ÷ wheel radius) × (cog ÷ ring), pedal force to tire force
// Gears and drivetrains (ring and cog in teeth; C the wheel's rolling circumference)
//   gearRatio(ring, cog)              ring ÷ cog, wheel turns per crank turn
//   development(ring, cog, C)         C × ring ÷ cog, distance per crank turn
//   cadenceSpeed(ring, cog, C, rpm)   development × rpm ÷ 60
//   wheelTorque(crankT, ring, cog)    crankT × cog ÷ ring (the chain's pull is the same on ring and cog)
//   tireForce(wheelT, r)              wheelT ÷ r
//   powerFromTorque(T, w)             T ω;  torqueFromPower(P, w)  P ÷ ω  (ω in rad/s)
//   gradeAngle(grade)                 tan⁻¹(grade ÷ 100), in degrees
//   gradeForce(m, grade, g)           m g sin(tan⁻¹(grade ÷ 100)), gravity's pull along a slope
// Pulleys and gearboxes (a rope over a driven pulley or bullwheel)
//   pulleyTorque(tTight, tSlack, r)   (tTight − tSlack) × r, the drive torque that balances a pulley at steady speed (Στ = 0)
//   pulleyPull(P, v)                  P ÷ v, the tension difference that carries power P at rope speed v
//   gearboxIn(outT, ratio, eff = 1)   outT ÷ (ratio × eff), the input torque a gearbox needs for an output torque
// Static balance (positions measured forward from the rear contact and up from the ground)
//   frontLoad(m, b, wheelbase, g)     m g b ÷ wheelbase (Στ = 0 about the rear contact); rearLoad = mg − frontLoad
//   centerOfMass(parts)               parts: [{ m, x, y? }] → { m, x, y }, the mass-weighted average
//   liftGrade(b, H)                   100 b ÷ H, the climb (percent) where the front wheel unloads
//   pitchOverLimit(l, H, grade = 0)   (l/H) cos θ − sin θ, in g, on a descent of `grade` percent (l: center of mass to the front axle)
//   pitchOverLimitDeg(l, H, deg = 0)  the same, on a descent of deg degrees
// Rotational inertia
//   ringInertia(m, r)                 m r²;  discInertia(m, r)  ½ m r²
//   rodInertia(m, L)                  m L² ÷ 12, a uniform rod about its middle
//   parallelAxis(Icm, m, d)           Icm + m d², about an axis a distance d from the center of mass
//   rotationalKE(I, w)                ½ I ω²;  angularMomentum(I, w)  I ω
//   tuckRate(w0, I0, I1)              w0 × I0 ÷ I1 (L conserved; any unit of spin rate)

import { G } from './kinematics.js';

const RAD = Math.PI / 180;
const sind = d => Math.sin(d * RAD), cosd = d => Math.cos(d * RAD);

export const rpmToRadPerS = rpm => rpm * 2 * Math.PI / 60;
export const radPerSToRpm = w => w * 60 / (2 * Math.PI);
export const engagementAngle = points => 360 / points;
export const angularAccel = (dw, dt) => dw / dt;
export const degToRev = deg => deg / 360;
export const degToRad = deg => deg * RAD;
export const spinRate = (deg, t) => degToRad(deg) / t;

export const torque = (r, F, deg = 90) => r * F * sind(deg);
export const leverMA = (effortArm, loadArm) => effortArm / loadArm;
export const bikeMechanicalAdvantage = (crank, wheelR, ring, cog) => (crank / wheelR) * (cog / ring);

export const gearRatio = (ring, cog) => ring / cog;
export const development = (ring, cog, C) => C * ring / cog;
export const cadenceSpeed = (ring, cog, C, rpm) => development(ring, cog, C) * rpm / 60;
export const wheelTorque = (crankT, ring, cog) => crankT * cog / ring;
export const tireForce = (wheelT, r) => wheelT / r;
export const powerFromTorque = (T, w) => T * w;
export const torqueFromPower = (P, w) => P / w;
export const gradeAngle = grade => Math.atan(grade / 100) / RAD;
export const gradeForce = (m, grade, g = G) => m * g * sind(gradeAngle(grade));

export const frontLoad = (m, b, wheelbase, g = G) => m * g * b / wheelbase;
export const rearLoad = (m, b, wheelbase, g = G) => m * g - frontLoad(m, b, wheelbase, g);
export function centerOfMass(parts) {
  const m = parts.reduce((a, p) => a + p.m, 0);
  return { m, x: parts.reduce((a, p) => a + p.m * p.x, 0) / m, y: parts.reduce((a, p) => a + p.m * (p.y || 0), 0) / m };
}
export const liftGrade = (b, H) => 100 * b / H;
export const pitchOverLimit = (l, H, grade = 0) => { const t = gradeAngle(grade); return (l / H) * cosd(t) - sind(t); };
export const pitchOverLimitDeg = (l, H, deg = 0) => (l / H) * cosd(deg) - sind(deg);

export const ringInertia = (m, r) => m * r * r;
export const discInertia = (m, r) => 0.5 * m * r * r;
export const rotationalKE = (I, w) => 0.5 * I * w * w;
export const angularMomentum = (I, w) => I * w;
export const tuckRate = (w0, I0, I1) => w0 * I0 / I1;
export const rodInertia = (m, L) => m * L * L / 12;
export const parallelAxis = (Icm, m, d) => Icm + m * d * d;

// Pulleys and gearboxes
export const pulleyTorque = (tTight, tSlack, r) => (tTight - tSlack) * r;
export const pulleyPull = (P, v) => P / v;
export const gearboxIn = (outT, ratio, eff = 1) => outT / (ratio * eff);
