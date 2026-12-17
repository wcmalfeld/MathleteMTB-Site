#!/usr/bin/env node
// Tests for the lesson kit's kinematics module (learning-lab/lesson-kit/kinematics.js),
// on neutral numbers (no lab's data): the constant-acceleration solver for
// every pair of unknowns against the textbook equations, which equation leaves
// out which quantity, piecewise motion, free fall and stopping, and the
// projectile functions, including touchdown on a sloped line. Offline.
//   node scripts/test-kinematics.mjs   (add -v to list every check)

const K = await import(new URL('../learning-lab/lesson-kit/kinematics.js', import.meta.url));
const { readFileSync } = await import('node:fs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t;

ok('G is 9.8 m/s² (the course value)', K.G === 9.8);
ok('Four equations, each leaving out one quantity (Δx, v, t, v₀)', K.EQUATIONS.length === 4 && new Set(K.EQUATIONS.map(e => e.leaves)).size === 4);
ok('equationFor: knowing v₀, a, Δx and wanting v leaves out t → v² = v₀² + 2aΔx', (e => e && e.leaves === 't')(K.equationFor(['v0', 'a', 'dx'], 'v')));
ok('equationFor: knowing v₀, v, t and wanting Δx leaves out a → the average-velocity equation', (e => e && e.leaves === 'a')(K.equationFor(['v0', 'v', 't'], 'dx')));
ok('equationFor: a bad request (wanted already known, or not three known) is null', K.equationFor(['v0', 'a', 't'], 'a') === null && K.equationFor(['v0', 'a'], 'v') === null);

// One true motion: v0 = 2, a = 3, t = 4 → v = 14, dx = 32. Every three-of-five must give back the other two.
const truth = { dx: 32, v0: 2, v: 14, a: 3, t: 4 }, names = ['dx', 'v0', 'v', 'a', 't'];
const triples = [];
for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) triples.push(names.filter((_, k) => k !== i && k !== j));
for (const known of triples) {
  const r = K.solve(Object.fromEntries(known.map(n => [n, truth[n]])));
  ok(`solve from ${known.join(', ')} gives back the other two`, names.every(n => near(r[n], truth[n], 1e-9)) && r.equations.length >= 1, r);
}
ok('solve with braking: v0 = 7.5, v = 0, a = −3.75 → Δx = 7.5, t = 2', (r => near(r.dx, 7.5) && near(r.t, 2))(K.solve({ v0: 7.5, v: 0, a: -3.75 })));
ok('solve takes the negative root when moving the negative way: v0 = −4, a = −2, Δx = −12 → v = −8', near(K.solve({ v0: -4, a: -2, dx: -12 }).v, -8));
let threw = false; try { K.solve({ v0: 1, a: 2 }); } catch (e) { threw = true; }
ok('solve needs three knowns (throws otherwise)', threw);
threw = false; try { K.solve({ v0: 1, a: -10, dx: 5 }); } catch (e) { threw = e instanceof RangeError; }
ok('solve reports no real solution (never reaches Δx) as a RangeError', threw);

ok('stoppingDistance(v, a) = v²/2|a|: 10 m/s at 5 m/s² → 10 m; doubled speed → 4×', near(K.stoppingDistance(10, 5), 10) && near(K.stoppingDistance(20, -5), 40));
ok('stoppingTime: 10 m/s at 5 m/s² → 2 s', near(K.stoppingTime(10, -5), 2));
ok('fallTime(4.9 m) = 1 s; fallSpeed(4.9 m) = 9.8 m/s', near(K.fallTime(4.9), 1) && near(K.fallSpeed(4.9), 9.8));
ok('gFromDrop(h, t) = 2h/t²: 1.225 m in 0.5 s → 9.8', near(K.gFromDrop(1.225, 0.5), 9.8));
ok('frameTime and timeFrames are inverses: 120 frames at 240 fps = 0.5 s', near(K.frameTime(120, 240), 0.5) && near(K.timeFrames(0.5, 240), 120));

const M = K.motion([{ dur: 2, a: 2 }, { dur: 1, a: 0 }, { dur: 2, a: -2 }, { dur: 1, a: 0, v: -1 }]);
ok('motion: total time 6 s; segment ends 4 m @ 4 m/s, 8 m, 12 m @ 0 m/s', M.T === 6 && near(M.segments[0].x1, 4) && near(M.segments[0].v1, 4) && near(M.segments[1].x1, 8) && near(M.segments[2].x1, 12) && near(M.segments[2].v1, 0));
ok('motion: a segment can restart at a new velocity (walking back at −1 m/s ends at 11 m)', near(M.segments[3].v0, -1) && near(M.segments[3].x1, 11));
ok('motion.at(t) inside a segment and clamped at the ends', (p => near(p.x, 1) && near(p.v, 2) && p.seg === 0)(M.at(1)) && near(M.at(-1).x, 0) && near(M.at(99).x, 11));

const L = K.launch(10, 30);
ok('launch(10, 30°) = (8.660…, 5)', near(L.vx, 5 * Math.sqrt(3)) && near(L.vy, 5));
ok('timeToPeak = vy/g; peakHeight = vy²/2g', near(K.timeToPeak(9.8), 1) && near(K.peakHeight(9.8), 4.9));
ok('airtime to the same height = 2vy/g; range = vx × that', near(K.airtime(9.8), 2) && near(K.range(3, 9.8), 6));
ok('airtime to a lower height takes the later root (vy = 0, drop 4.9 m → 1 s)', near(K.airtime(0, 9.8, -4.9), 1));
ok('airtime to a height never reached is null', K.airtime(1, 9.8, 5) === null);
ok('position and velocity at t: (vx t, vy t − gt²/2) and (vx, vy − gt)', (p => near(p.x, 6) && near(p.y, 9.8 * 2 - 0.5 * 9.8 * 4))(K.position(3, 9.8, 2)) && (v => near(v.x, 3) && near(v.y, -9.8))(K.velocity(3, 9.8, 2)));
const td = K.touchdownOnLine(4, 4.9, 9.8, -0.5, 2);
ok('touchdownOnLine: the point is on the path and on y = m(x − x₀), at the later root', td && near(td.y, -0.5 * (td.x - 2), 1e-9) && near(td.x, 4 * td.t) && near(td.y, 4.9 * td.t - 4.9 * td.t * td.t) && td.t > 1);
ok('touchdownOnLine with a flat line through the lip is the ordinary range', (t => near(t.x, K.range(4, 4.9)))(K.touchdownOnLine(4, 4.9, 9.8, 0, 0)));

// touchdownOnProfile: a ground of straight pieces (a deck, a slope, a level run-out)
const RADk = Math.PI / 180, slopeEnd = 5 + 3.5 / Math.tan(27 * RADk);
const PROF = [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: slopeEnd, y: -3.5 }, { x: Infinity, y: -3.5 }];
const onPath = (vx, vy, r) => near(r.x, vx * r.t, 1e-9) && near(r.y, vy * r.t - 4.9 * r.t * r.t, 1e-9);
const onPiece = (r, P) => { const p = P[r.seg], q = P[r.seg + 1], m = isFinite(q.x) ? (q.y - p.y) / (q.x - p.x) : 0; return near(r.y, p.y + m * (r.x - p.x), 1e-9) && r.x >= p.x - 1e-9 && r.x <= q.x + 1e-9; };
ok('touchdownOnProfile: a flat profile through the launch point gives the range', (r => r && r.seg === 0 && near(r.x, K.range(4, 4.9)))(K.touchdownOnProfile(4, 4.9, 9.8, [{ x: 0, y: 0 }, { x: Infinity, y: 0 }])));
ok('touchdownOnProfile: one sloping piece equals touchdownOnLine', [[4, 4.9], [6, 2], [9, 3]].every(([vx, vy]) => { const a = K.touchdownOnProfile(vx, vy, 9.8, [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 1e6, y: -0.5 * (1e6 - 2) }]), b = K.touchdownOnLine(vx, vy, 9.8, -0.5, 2); return a && b && (a.seg === 1 ? near(a.t, b.t, 1e-9) && near(a.x, b.x, 1e-9) : a.x <= 2); }));
ok('touchdownOnProfile: a deck-slope-flat profile lands on each piece (slow, middle, fast), on the path and on the piece', [[6, 0], [9.6, 1], [11, 2]].every(([v, seg]) => { const L2 = K.launch(v, 18), r = K.touchdownOnProfile(L2.vx, L2.vy, 9.8, PROF); return r && r.seg === seg && onPath(L2.vx, L2.vy, r) && onPiece(r, PROF); }));
ok('touchdownOnProfile: a profile entirely above the path returns null', K.touchdownOnProfile(3, 1, 9.8, [{ x: 0, y: 5 }, { x: Infinity, y: 5 }]) === null);
const vtx = (() => { const vx = 4, vy = 4.9, t = K.airtime(vy) ; return K.touchdownOnProfile(vx, vy, 9.8, [{ x: 0, y: 0 }, { x: vx * t, y: 0 }, { x: vx * t + 5, y: -2 }]); })();
ok('touchdownOnProfile: a touchdown exactly on a vertex is reported once, on the earlier piece', vtx && vtx.seg === 0 && near(vtx.x, K.range(4, 4.9), 1e-9));
const src = readFileSync(new URL('../learning-lab/lesson-kit/kinematics.js', import.meta.url), 'utf8');
ok('kinematics.js is pure (no DOM, no eval)', !/document\.|window\.|\beval\(|new Function/.test(src));

console.log(`\n${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);
