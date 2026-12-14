// Unit tests for the lesson kit's waves module (learning-lab/lesson-kit/waves.js).
// Run: node scripts/test-waves.mjs
import * as W from '../learning-lab/lesson-kit/waves.js';
import { G } from '../learning-lab/lesson-kit/kinematics.js';
import { readFileSync } from 'node:fs';

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { if (cond) pass++; else { fail++; console.log('FAIL', name, detail === undefined ? '' : JSON.stringify(detail)); } };
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

ok('Constants: sound at 343 m/s (20 °C), I₀ = 1e-12 W/m²', W.SPEED_OF_SOUND_20C === 343 && W.I0 === 1e-12);
ok('Hooke: F = −kx points back toward rest; 10 000 N/m × 0.030 m is 300 N in size', W.springForce(10000, 0.030) === -300 && W.springForce(10000, -0.030) === 300);
ok('Spring rate: 500 N ÷ 0.0400 m = 12 500 N/m', near(W.springRate(500, 0.04), 12500));
ok('Static compression: 40 kg on 10 000 N/m with the kit’s g sinks 0.0392 m; g can be passed', near(W.staticCompression(40, 10000), 0.0392) && near(W.staticCompression(40, 10000, 10), 0.04) && G === 9.8);
ok('Sag: 39.2 of 160 is 24.5%', near(W.sagPercent(39.2, 160), 24.5));
ok('OpenStax’s car (F3): 900 kg on 6.53 × 10⁴ N/m oscillates at about 1.36 Hz', Math.abs(W.frequency(900, 6.53e4) - 1.356) < 0.001, W.frequency(900, 6.53e4));
ok('Period and frequency: 30 kg on 12 000 N/m → T = 0.3142 s, f = 3.183 Hz, ω = 20 rad/s; f × T = 1', near(W.period(30, 12000), 2 * Math.PI * 0.05) && near(W.frequency(30, 12000) * W.period(30, 12000), 1) && near(W.angularFrequency(30, 12000), 20));
ok('Period grows as √m: four times the mass, twice the period', near(W.period(160, 10000), 2 * W.period(40, 10000)));
const T0 = W.period(40, 10000);
ok('Position: starts at X, crosses zero at T/4, reaches −X at T/2, back at T', near(W.positionAt(30, T0, 0), 30) && Math.abs(W.positionAt(30, T0, T0 / 4)) < 1e-9 && near(W.positionAt(30, T0, T0 / 2), -30) && near(W.positionAt(30, T0, T0), 30));
ok('Position at 0.050 s (T = 0.3974 s, X = 30 mm) is 21.1 mm, in radians', Math.abs(W.positionAt(30, 0.3974, 0.05) - 21.10) < 0.01, W.positionAt(30, 0.3974, 0.05));
ok('Velocity: zero at the ends, ±X√(k/m) in the middle', Math.abs(W.velocityAt(0.03, T0, 0)) < 1e-12 && near(Math.abs(W.velocityAt(0.03, T0, T0 / 4)), W.maxSpeed(0.03, 10000, 40)));
ok('Acceleration: largest at the ends, pointing back (−kX/m at x = X), zero in the middle', near(W.accelerationAt(0.03, T0, 0), -W.maxAcceleration(10000, 0.03, 40)) && Math.abs(W.accelerationAt(0.03, T0, T0 / 4)) < 1e-9);
ok('a_max = kX/m: 7.5 m/s²; v_max = X√(k/m): 0.4743 m/s', near(W.maxAcceleration(10000, 0.03, 40), 7.5) && Math.abs(W.maxSpeed(0.03, 10000, 40) - 0.47434) < 1e-5);
ok('Energy: ½kX² = 4.5 J, all kinetic in the middle (½mv_max² = 4.5 J), 3.375 J of motion halfway out', near(W.springEnergy(10000, 0.03), 4.5) && near(0.5 * 40 * W.maxSpeed(0.03, 10000, 40) ** 2, 4.5) && near(W.kineticAt(10000, 0.03, 0.015), 3.375));
ok('Energy is conserved through a cycle: ½kx² + ½mv² = ½kX² at every moment', [0.03, 0.1, 0.2, 0.33].every(t => near(W.springEnergy(10000, W.positionAt(0.03, T0, t)) + 0.5 * 40 * W.velocityAt(0.03, T0, t) ** 2, 4.5, 1e-9)));
ok('Damping: 4.5 J keeping 40% a cycle is 0.72 J after two; the 30 mm bounce is 12 mm (amplitude goes as √energy)', near(W.energyAfterCycles(4.5, 0.4, 2), 0.72) && near(W.amplitudeAfterCycles(30, 0.4, 2), 12) && near(W.energyAfterCycles(6, 0.5, 2), 1.5));
ok('Driving: 4.0 m/s over 1.0 m bumps is 4.0 Hz and 0.25 s apart; 80 cm at 3.0 m/s is 3.75 Hz', near(W.drivingFrequency(4, 1), 4) && near(W.drivingPeriod(4, 1), 0.25) && near(W.drivingFrequency(3, 0.8), 3.75));
ok('Resonance speed: 2.0 Hz over 1.5 m is 3.0 m/s; the model fork over 1.0 m bumps about 2.52 m/s', near(W.resonanceSpeed(2, 1.5), 3) && Math.abs(W.resonanceSpeed(W.frequency(40, 10000), 1) - 2.5165) < 1e-3);
const peak = z => { let best = [0, 0]; for (let r = 0.05; r < 3; r += 0.001) { const a = W.drivenAmplitude(r, z); if (a > best[1]) best = [r, a]; } return best; };
ok('Driven shape: 1 at r = 0, peaks near r = 1 for light damping, lower and wider with more damping, and falls off above', near(W.drivenAmplitude(0, 0.1), 1) && Math.abs(peak(0.1)[0] - 1) < 0.02 && peak(0.1)[1] > peak(0.3)[1] && peak(0.3)[1] > peak(0.6)[1] && W.drivenAmplitude(3, 0.1) < 0.2);
ok('Waves: 440 Hz × 0.50 m = 220 m/s; 900 N on 0.0100 kg/m runs at 300 m/s; four times the tension doubles the speed', near(W.waveSpeed(440, 0.5), 220) && near(W.stringWaveSpeed(900, 0.01), 300) && near(W.stringWaveSpeed(4000, 0.025), 2 * W.stringWaveSpeed(1000, 0.025)));
ok('Standing waves: 0.29 m at 200 m/s → f₁ 344.8 Hz, λ₁ 0.58 m, f₃ = 3f₁; the third harmonic has 4 nodes', Math.abs(W.harmonicFrequency(1, 200, 0.29) - 344.83) < 0.01 && near(W.harmonicWavelength(1, 0.29), 0.58) && near(W.harmonicFrequency(3, 200, 0.29), 3 * W.harmonicFrequency(1, 200, 0.29)) && W.nodeCount(3) === 4 && near(W.harmonicWavelength(2, 0.29), 0.29));
ok('fₙ × λₙ is the wave speed for every n', [1, 2, 3, 4].every(n => near(W.harmonicFrequency(n, 200, 0.29) * W.harmonicWavelength(n, 0.29), 200)));
ok('Superposition: crest on crest adds (3 + 2 = 5), crest on trough subtracts (3 − 2 = 1), equal and opposite cancel', W.superpose(3, 2) === 5 && W.superpose(3, -2) === 1 && W.superpose(2.5, -2.5) === 0 && W.superpose() === 0);
ok('Freehub: 36 points is 10° (F18), 54 points 6.67°; 5 m/s on 2.30 m is 2.174 rev/s; 54 points → 117.4 Hz; 24 points at 4.0 rev/s (C = 1) → 96 Hz', W.engagementAngle(36) === 10 && Math.abs(W.engagementAngle(54) - 6.667) < 1e-3 && Math.abs(W.turnsPerSecond(5, 2.3) - 2.1739) < 1e-4 && Math.abs(W.clickFrequency(54, 5, 2.3) - 117.39) < 0.01 && near(W.clickFrequency(24, 4, 1), 96));
ok('Decibels (F11): 1e-12 → 0 dB, 1e-8 → 40 dB, 1e-6 → 60 dB; ×2 adds 3.01 dB, ×10 adds 10 dB; and back', Math.abs(W.decibels(1e-12)) < 1e-9 && near(W.decibels(1e-8), 40) && near(W.decibels(1e-6), 60) && Math.abs(W.decibels(2e-6) - 63.0103) < 1e-4 && near(W.decibels(1e-5), 70) && near(W.intensityFromDecibels(60), 1e-6) && near(W.intensityFromDecibels(W.decibels(3.2e-6)), 3.2e-6));
ok('Doppler (F12, OpenStax’s horn): 150 Hz at 35.0 m/s in 340 m/s air → 167 Hz coming, 136 Hz going', Math.round(W.dopplerSource(150, 35, true, 340)) === 167 && Math.round(W.dopplerSource(150, 35, false, 340)) === 136);
ok('Doppler with the default 343 m/s: 234.8 Hz at 10 m/s → 241.9 coming, 228.1 going; a still source is unshifted', Math.abs(W.dopplerSource(234.8, 10, true) - 241.85) < 0.01 && Math.abs(W.dopplerSource(234.8, 10, false) - 228.15) < 0.01 && W.dopplerSource(200, 0, true) === 200);
const src = readFileSync(new URL('../learning-lab/lesson-kit/waves.js', import.meta.url), 'utf8');
ok('waves.js is pure: no DOM, no eval, no window; it imports only the kit’s kinematics.js', !/document\.|window\.|\beval\(|new Function/.test(src) && [...src.matchAll(/from '([^']+)'/g)].map(m => m[1]).join() === './kinematics.js');

console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
