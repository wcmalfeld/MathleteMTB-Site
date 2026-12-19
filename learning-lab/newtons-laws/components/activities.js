// The lesson's interactives (lesson block { t: 'activity', id }).
// Each takes ctx = { progress, rerender(), go(section), cleanup(fn), refresh() }
// and returns an element.

import { el, svg, clear, button, id as uid, reducedMotion } from '../../lesson-kit/dom.js';
import { ask } from '../../lesson-kit/ask.js';
import { pickForces } from './forces.js';
import { riderSide, arrow } from './visuals.js';
import { createGraph } from '../../lesson-kit/graph.js';
import { createForceLab } from './forcelab.js';
import { QUESTIONS, SCENARIOS, ROCK_GARDEN } from '../logic/lesson.js?v=3';
import { acceleration, forceLab, fmt, signed } from '../logic/physics.js';

const card = (title, ...kids) => el('section', { class: 'ls-card ls-activity' }, el('p', { class: 'ls-kicker' }, 'Try it'), el('h3', { class: 'ls-h3' }, title), ...kids);
const q = (ctx, id, extra = {}) => ask({ ...QUESTIONS[id], id }, { progress: ctx.progress, onDone: () => ctx.refresh(), ...extra });

// ---- Section 1: identify the forces (PRD 4.6)
function identifyForces(ctx) {
  return card('Identify the forces', el('p', null, 'Tick a force to add it to the diagram, then choose which way it points.'),
    pickForces('forces-flat', { progress: ctx.progress, onDone: () => ctx.refresh() }));
}

// ---- Section 2: the inertia experiment (PRD 5.4)
function inertia(ctx) {
  const F = 120, riders = [{ name: 'Rider A', m: 60 }, { name: 'Rider B', m: 100 }];
  const W = 560, H = 190, X0 = 80, K = 22;
  const pic = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-pic', role: 'img' });
  const runBtn = button('▶ Push both for 3 seconds', run, 'ls-btn--primary');
  const result = el('p', { class: 'ls-result', 'aria-live': 'polite' });
  let raf = 0;
  ctx.cleanup(() => cancelAnimationFrame(raf));
  function draw(t) {
    clear(pic);
    riders.forEach((r, i) => {
      const y = 78 + i * 88, a = acceleration(F, r.m), d = 0.5 * a * t * t;
      pic.append(svg('line', { class: 'ls-ground-line', x1: 0, y1: y, x2: W, y2: y }),
        svg('text', { x: 8, y: y - 50, class: 'ls-small' }, `${r.name}: ${r.m} kg`),
        svg('g', { transform: `translate(${X0 + d * K} ${y})` }, riderSide(r.m === 60 ? 52 : 64, d / 0.7)),
        arrow(X0 + d * K + 40, y - 30, [1, 0], 36, 'net', '120 N'));
      if (t > 0) pic.append(svg('text', { x: W - 8, y: y - 50, 'text-anchor': 'end', class: 'ls-small' }, `a = ${fmt(a, 1)} m/s² · ${fmt(d, 1)} m`));
    });
    pic.setAttribute('aria-label', `Two riders pushed by the same 120 N net force from rest. After ${fmt(t, 1)} s, A (60 kg) has gone ${fmt(0.5 * 2 * t * t, 1)} m and B (100 kg) ${fmt(0.5 * 1.2 * t * t, 1)} m.`);
  }
  function run() {
    cancelAnimationFrame(raf);
    if (reducedMotion()) { draw(3); return show(); }
    const start = performance.now();
    const frame = now => { const t = Math.min(3, (now - start) / 1000); draw(t); if (t < 3) raf = requestAnimationFrame(frame); else show(); };
    raf = requestAnimationFrame(frame);
  }
  function show() { result.textContent = 'Same 120 N push: A (60 kg) accelerates at 2.0 m/s² and covers 9.0 m in 3 s; B (100 kg) at 1.2 m/s², only 5.4 m. More mass, more inertia, less acceleration. Section 3 puts a number on it: a = F ÷ m.'; }
  draw(0);
  const answered = () => ctx.progress.done('inertia-predict');
  runBtn.disabled = !answered();
  const note = el('p', { class: 'ls-small' }, answered() ? '' : 'Make your prediction first, then run the experiment.');
  return card('The inertia experiment',
    q(ctx, 'inertia-predict', { onDone: () => { runBtn.disabled = false; note.textContent = ''; ctx.refresh(); } }),
    pic, el('div', { class: 'ls-actions' }, runBtn), note, result);
}

// ---- Section 3: what makes you accelerate? (PRD 6.6)
function accelSliders(ctx) {
  let m = 80, F = 160;
  const mid = uid('m'), fid = uid('f');
  const mIn = el('input', { type: 'range', id: mid, min: 45, max: 120, step: 1, value: m, class: 'ls-range' });
  const fIn = el('input', { type: 'range', id: fid, min: 0, max: 400, step: 5, value: F, class: 'ls-range' });
  const mOut = el('output', { for: mid, class: 'ls-out' }), fOut = el('output', { for: fid, class: 'ls-out' });
  const big = el('p', { class: 'ls-big-result', 'aria-live': 'polite' });
  const graph = createGraph({ title: 'Acceleration = net force ÷ mass (this mass)', xLabel: 'Net force', yLabel: 'Acceleration', xUnit: 'N', yUnit: 'm/s²', xDomain: [0, 400], xStep: 5, xDigits: 0, yDigits: 2,
    onPick: x => { F = x; fIn.value = F; draw(); } });
  let ref = null;
  const refNote = el('p', { class: 'ls-small' });
  function draw() {
    mOut.textContent = m + ' kg'; fOut.textContent = F + ' N';
    const a = acceleration(F, m);
    big.textContent = `a = ${F} N ÷ ${m} kg = ${fmt(a, 2)} m/s²`;
    graph.update({ f: x => acceleration(x, m), x: F, markers: ref ? [{ x: Math.min(400, ref.F), y: acceleration(ref.F, ref.m), label: 'start', cls: 'ls-g-mark--a' }] : [] });
    refNote.textContent = ref ? `Started at ${ref.F} N on ${ref.m} kg (${fmt(acceleration(ref.F, ref.m), 2)} m/s²). Now ${fmt(acceleration(F, m) / acceleration(ref.F, ref.m), 2)}× that.` : '';
  }
  mIn.addEventListener('input', () => { m = Number(mIn.value); draw(); });
  fIn.addEventListener('input', () => { F = Number(fIn.value); draw(); });
  const preset = (label, mm, ff, text) => button(label, () => { m = mm; F = ff; mIn.value = m; fIn.value = F; ref = { m, F }; draw(); exp.textContent = text; }, 'ls-btn--quiet');
  const exp = el('p', { class: 'ls-exp', 'aria-live': 'polite' }, 'Pick an experiment, then move the sliders.');
  draw();
  return card('What makes you accelerate?',
    el('div', { class: 'ls-actions' },
      preset('A: change the force', 80, 100, 'Experiment A: keep the mass at 80 kg and drag the force up. Double it to 200 N: the acceleration doubles too.'),
      preset('B: change the mass', 60, 180, 'Experiment B: keep the force at 180 N and drag the mass up. From 60 kg to 120 kg the acceleration halves.'),
      preset('C: change both', 60, 150, 'Experiment C: start at 150 N on 60 kg. Predict first (below), then set 300 N on 120 kg.')),
    exp,
    el('div', { class: 'ls-two' },
      el('div', null,
        el('div', { class: 'ls-control' }, el('div', { class: 'ls-control-top' }, el('label', { for: mid }, 'Rider + bike mass'), mOut), mIn),
        el('div', { class: 'ls-control' }, el('div', { class: 'ls-control-top' }, el('label', { for: fid }, 'Net forward force'), fOut), fIn),
        big, refNote),
      el('div', { class: 'ls-graph-card' }, graph.node)));
}

// ---- Section 4: who pushes who? (PRD 7.4)
// Above the ground: the forces ON the bike and rider (Fg, FN, Ft). Below it:
// their third-law partners, which act ON the ground (gold). Arrow lengths
// compare sizes within one picture; it is a sketch, not to scale.
function whoPushes(ctx) {
  let mode = 'drive', spin = 0, raf = 0, last = null;
  const W = 440, H = 312, cx = 210, gY = 194, S = 110;
  const xr = cx - S * 0.52, xf = cx + S * 0.52, cm = [cx - S * 0.05, gY - S * 0.75];
  const pic = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ls-pic ls-pic--pairs', role: 'img' });
  const seg = el('div', { class: 'ls-segs', role: 'radiogroup', 'aria-label': 'Situation' }, [['drive', 'Pedalling'], ['land', 'Landing a jump']].map(([v, t]) => {
    const b = el('button', { type: 'button', role: 'radio', class: 'ls-seg', 'data-v': v }, t); b.addEventListener('click', () => { mode = v; draw(); say(); }); return b;
  }));
  // A force label: F with a subscript, then optional words.
  const lab = (x, y, cls, sub, words = '', anchor = 'start') => svg('g', { class: 'ls-arrow ls-arrow--' + cls },
    svg('text', { x, y, 'text-anchor': anchor, class: 'ls-arrow-label' }, 'F',
      svg('tspan', { 'baseline-shift': 'sub', 'font-size': '75%' }, sub),
      words ? svg('tspan', { class: 'ls-pairs-words', dx: 4 }, words) : null));
  const F = (sub, ...rest) => el('span', { class: 'ls-pairs-sym' }, 'F', el('sub', null, sub), ...rest);
  const caption = el('div', { class: 'ls-pairs-cap', 'aria-live': 'polite' });
  ctx.cleanup(() => cancelAnimationFrame(raf));
  function draw() {
    clear(pic);
    const land = mode === 'land', g = 58, n = land ? g : g / 2;
    pic.append(svg('rect', { class: 'ls-ground', x: 0, y: gY, width: W, height: H - gY }), svg('line', { class: 'ls-ground-line', x1: 0, y1: gY, x2: W, y2: gY }),
      svg('text', { x: 10, y: 18, class: 'ls-small' }, 'Above the ground: forces on the bike and rider'),
      svg('text', { x: 10, y: H - 10, class: 'ls-small ls-pairs-under' }, 'Below: their partners, on the ground (gold)'),
      svg('g', { class: 'ls-faded', transform: `translate(${cx} ${gY})` }, riderSide(S, spin)),
      svg('circle', { class: 'ls-cm', cx: cm[0], cy: cm[1], r: 5 }));
    // Gravity on the whole system, from its center of mass.
    pic.append(arrow(cm[0], cm[1], [0, 1], g, 'g', ''), lab(cm[0] - 10, cm[1] + 4, 'g', 'g', 'Earth pulls down', 'end'));
    // The ground's upward push at each tire: shared on the flat, bigger on landing.
    pic.append(arrow(xr, gY - 1, [0, -1], n, 'n', ''), lab(xr - 8, gY - n + 4, 'n', 'N', '', 'end'),
      arrow(xf, gY - 1, [0, -1], n, 'n', ''), lab(xf + 8, gY - n + 4, 'n', 'N', 'ground pushes up'));
    if (land) {
      pic.append(arrow(xr, gY + 4, [0, 1], n, 'pair', ''), arrow(xf, gY + 4, [0, 1], n, 'pair', ''),
        lab(xf + 10, gY + 34, 'pair', 'tire on ground'),
        svg('text', { x: xf + 10, y: gY + 52, class: 'ls-small ls-pairs-under' }, 'push down on the landing'));
    } else {
      pic.append(arrow(xr, gY - 5, [1, 0], 52, 't', ''), lab(xr + 30, gY - 12, 't', 't', '', 'middle'),
        arrow(xr, gY + 14, [-1, 0], 52, 'pair', ''), lab(xr - 58, gY + 38, 'pair', 'tire on ground', 'pushes it back'));
    }
    pic.setAttribute('aria-label', land
      ? 'Landing a jump, side on. On the bike and rider: gravity, F g, points down from the center of mass, and the ground pushes up on each tire with a normal force, F N; together the two normal forces are longer than gravity. Below the ground, in gold, the tires push down on the landing with forces of the same size as the normal forces.'
      : 'Pedalling on flat ground, side on. On the bike and rider: gravity, F g, points down from the center of mass; the ground pushes up on each tire with a normal force, F N, the two together as long as gravity; and the ground pushes the rear tire forward with traction, F t. Below the ground, in gold, the rear tire pushes the ground backward with a force of the same size.');
    seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b.getAttribute('data-v') === mode)));
  }
  function say() {
    clear(caption);
    caption.append(mode === 'drive'
      ? el('div', null,
          el('p', null, 'The driven rear tire pushes backward on the ground; the ground pushes forward on the tire with a force of the same size, ', F('t'), '. That forward push from outside the bike is what speeds you up.'),
          el('p', { class: 'ls-pairs-eq' }, 'Vertically: ', F('N,rear'), ' + ', F('N,front'), ' = ', F('g'), ', so there’s no up-or-down acceleration. Horizontally: ', F('t'), ' minus air and rolling resistance (not drawn) = ', el('i', null, 'ma'), '.'))
      : el('div', null,
          el('p', null, 'The tires push down on the landing; the landing pushes up on the tires with a force of the same size. That upward normal force, ', F('N'), ', is what stops your fall.'),
          el('p', { class: 'ls-pairs-eq' }, 'While you’re slowing down: ', F('N,rear'), ' + ', F('N,front'), ' > ', F('g'), ', so the net force points up. ', F('net'), ' = ΣF', el('sub', null, 'N'), ' − ', F('g'), ' = ', el('i', null, 'ma'), ', upward.')));
  }
  const tick = now => { if (last !== null) spin += (now - last) / 1000 * (mode === 'drive' ? 2.4 : 0.6); last = now; draw(); raf = requestAnimationFrame(tick); };
  draw(); say();
  if (!reducedMotion()) raf = requestAnimationFrame(tick);
  const key = (cls, sym, text) => el('li', null, el('span', { class: 'ls-swatch ls-swatch--' + cls, 'aria-hidden': 'true' }), ' ', sym, ' ', text);
  return card('Who pushes who?', seg, pic,
    el('ul', { class: 'ls-pairs-key' },
      key('g', F('g'), 'gravity: Earth pulls the bike and rider down, acting at the center of mass (the dot)'),
      key('n', F('N'), 'normal force: the ground pushes up on each tire, at right angles to the ground'),
      key('t', F('t'), 'traction: the ground pushes forward on the driven tire'),
      key('pair', F('tire on ground'), 'the partner force: same size, opposite direction, acting on the ground')),
    caption,
    el('p', { class: 'ls-small' }, 'Each third-law pair is the same size and points opposite ways, but its two forces act on different objects. ', F('g'), ' and ', F('N'), ' both act on the bike, so they are not a pair, even when they balance: gravity’s partner is the bike and rider pulling the Earth up. Arrow lengths compare sizes; the sketch isn’t to scale.'));
}

// ---- Section 5: build the free-body diagram (PRD 8.5)
function fbdBuilder(ctx) {
  const ids = ['fbd-flat', 'fbd-climb', 'fbd-brake', 'fbd-downhill'];
  let cur = ids.find(id => !ctx.progress.done(id)) || ids[0];
  const tabs = el('div', { class: 'ls-segs ls-tabs', role: 'tablist', 'aria-label': 'Scenario' });
  const panel = el('div', { role: 'tabpanel' });
  // Ticking a tab doesn't redraw the open diagram, so its feedback stays.
  function drawTabs() {
    clear(tabs);
    ids.forEach((id, i) => {
      const b = el('button', { type: 'button', role: 'tab', class: 'ls-seg', 'aria-selected': String(id === cur), id: 'tab-' + id },
        `${i + 1}. ${SCENARIOS[QUESTIONS[id].scenario].title}`, ctx.progress.earned(id) ? ' ✓' : '');
      b.addEventListener('click', () => { cur = id; drawTabs(); drawPanel(); });
      tabs.appendChild(b);
    });
  }
  function drawPanel() {
    panel.setAttribute('aria-labelledby', 'tab-' + cur);
    clear(panel).appendChild(pickForces(cur, { progress: ctx.progress, onDone: () => { ctx.refresh(); drawTabs(); } }));
  }
  drawTabs(); drawPanel();
  return card('Build the free-body diagram', el('p', null, 'Four situations. For each one, tick the forces acting on the rider-bike system from outside, point them the right way, then decide where the net force points.'), tabs, panel);
}

// ---- Section 6: the MTB Force Lab with its three experiments (PRD 9.5)
function forceLabActivity(ctx) {
  const P = ctx.progress;
  const lab = createForceLab({ progress: P, onChange: (c, r) => checkTask(c, r) });
  ctx.cleanup(() => lab.destroy());
  const taskNote = el('p', { class: 'ls-fb', 'aria-live': 'polite' });
  function checkTask(c, r) {
    if (P.done('lab-zero-climb')) return;
    if (c.angle === 6 && Math.abs(r.netForce) <= 3) {
      P.attempt('lab-zero-climb', null, `${c.mass} kg, traction ${c.traction} N, brakes ${c.braking} N, resistance ${c.resistance} N on 6°: F_net = ${fmt(r.netForce, 1)} N`, true,
        { correctAnswer: 'Any setup on a 6° climb with |F_net| ≤ 3 N' });
      taskNote.className = 'ls-fb ls-fb--right';
      taskNote.textContent = `Done: F_net = ${signed(r.netForce, 1)} N. Traction (${c.traction} N) balances resistance and brakes (${c.resistance + c.braking} N) plus gravity along the slope (${fmt(r.gravityParallel, 1)} N). Ride it: the speed barely changes, even uphill.`;
      ctx.refresh();
    }
  }
  if (P.done('lab-zero-climb')) { taskNote.className = 'ls-fb ls-fb--right'; taskNote.textContent = 'Done: you balanced the forces on a 6° climb.'; }
  const setup = (label, c) => button(label, () => { lab.setConfig(c); lab.resetRide(); lab.node.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' }); }, 'ls-btn--quiet');
  const exp = (n, title, ...kids) => el('section', { class: 'ls-card ls-exp-card' }, el('p', { class: 'ls-kicker' }, 'Experiment ' + n), el('h3', { class: 'ls-h3' }, title), ...kids);
  return el('div', { class: 'ls-lab-wrap' },
    lab.node,
    el('p', { class: 'ls-model-note' }, el('b', null, 'The model: '), 'one combined rider-bike mass on a straight trail; the tires don’t slip; braking and resistance are steady forces that oppose the motion. It’s a simplified teaching scenario, not measured bike performance.'),
    el('div', { class: 'ls-exps' },
      exp(1, 'Newton’s first law',
        el('p', null, 'Set traction equal to resistance on the flat and ride.'), setup('Set it up: 40 N vs 40 N, flat', { mass: 80, traction: 40, braking: 0, resistance: 40, angle: 0 }),
        q(ctx, 'lab-steady'), setup('Then: traction 0 N', { mass: 80, traction: 0, braking: 0, resistance: 40, angle: 0 }), q(ctx, 'lab-coast'),
        el('p', { class: 'ls-prompt' }, QUESTIONS['lab-zero-climb'].prompt), taskNote),
      exp(2, 'Newton’s second law',
        el('p', null, 'Same resistance, more traction, then more mass.'), setup('Set it up: 200 N traction, 80 kg', { mass: 80, traction: 200, braking: 0, resistance: 40, angle: 0 }),
        q(ctx, 'lab-accel'), setup('Then: 100 kg', { mass: 100, traction: 200, braking: 0, resistance: 40, angle: 0 }), q(ctx, 'lab-mass')),
      exp(3, 'Newton’s third law',
        el('p', null, 'Use the tire-and-ground panel above. Switch between the force on the tire and the force on the ground.'), setup('Set it up: 180 N traction', { traction: 180 }),
        q(ctx, 'lab-pair'))));
}

// ---- Final challenge (PRD 10.2)
function finalChallenge(ctx) {
  const P = ctx.progress;
  const verify = el('div', { class: 'ls-verify', 'aria-live': 'polite' });
  const r = forceLab({ mass: 85, traction: 300, braking: 0, resistance: 55, angle: 8 });
  const verifyBtn = button('Check it in the Force Simulator model', () => {
    clear(verify).append(el('p', null, `The Force Simulator with 85 kg, 300 N traction, 55 N resistance and an 8° climb gives: mg sin θ = ${fmt(r.gravityParallel, 1)} N, F_net = ${fmt(r.netForce, 1)} N, a = ${fmt(r.acceleration, 2)} m/s².`),
      el('p', null, P.earned('final-calc') ? 'That matches your answer.' : 'Compare it with your working.'));
  }, 'ls-btn--quiet');
  const sync = () => { verifyBtn.disabled = !P.done('final-calc'); };
  const cer = [['claim', 'Claim: what will happen to the rider?'], ['evidence', 'Evidence: which numbers show it?'], ['reasoning', 'Reasoning: which law explains it, and what does the acceleration mean on the trail?']].map(([k, label]) => {
    const tid = uid('cer'), box = el('textarea', { id: tid, class: 'ls-textarea', rows: 3 });
    box.value = P.written('final-cer-' + k);
    box.addEventListener('change', () => { P.write('final-cer-' + k, box.value); ctx.refresh(); });
    return el('div', { class: 'ls-field ls-field--wide' }, el('label', { for: tid }, label), box);
  });
  sync();
  return el('section', { class: 'ls-final', 'aria-labelledby': 'fc-h' },
    el('p', { class: 'ls-kicker' }, 'Final challenge'),
    el('h2', { class: 'ls-h2', id: 'fc-h' }, 'Can you accelerate uphill?'),
    el('div', { class: 'ls-given' },
      el('p', null, 'You’re riding up a steep trail. Your objective: calculate your acceleration.'),
      el('ul', null, el('li', null, 'Rider + bike mass: 85 kg'), el('li', null, 'Trail angle: 8° uphill'), el('li', null, 'Tire-ground traction: 300 N'), el('li', null, 'Opposing resistance: 55 N'))),
    pickForces('final-fbd', { progress: P, onDone: () => ctx.refresh() }),
    ask({ ...QUESTIONS['final-calc'], id: 'final-calc' }, { progress: P, onDone: () => { sync(); ctx.refresh(); } }),
    el('div', { class: 'ls-actions' }, verifyBtn), verify,
    el('div', { class: 'ls-cer' }, el('h3', { class: 'ls-h3' }, 'Step 6: explain what it means'), el('p', { class: 'ls-small' }, 'Claim, evidence, reasoning. Saved as you go; your tutor can read it.'), cer));
}

// ---- Section 2: the first law on video (ROCK_GARDEN). Not graded or saved: watch, predict, then the explanation.
// The student starts it (nothing plays by itself), so it plays under reduced motion too; it starts at half speed, muted.
function rockGarden(ctx) {
  const R = ROCK_GARDEN;
  const video = el('video', { class: 'nl-rg-video', src: R.src, poster: R.poster, width: R.width, height: R.height, preload: 'metadata', playsinline: '', muted: '', 'aria-label': R.alt });
  video.muted = true;
  const status = el('p', { class: 'nl-rg-status', 'aria-live': 'polite' }, 'Press Play.');
  const playBtn = button('▶ Play', () => { if (video.paused) play(); else video.pause(); }, 'ls-btn--primary');
  const soundBtn = button('Sound: off', () => { video.muted = !video.muted; soundBtn.textContent = 'Sound: ' + (video.muted ? 'off' : 'on'); soundBtn.setAttribute('aria-pressed', String(!video.muted)); }, 'ls-btn--quiet', { 'aria-pressed': 'false' });
  const segs = R.speeds.map(([rate, label]) => el('button', { type: 'button', class: 'ls-seg', role: 'radio', 'aria-checked': String(rate === R.speed), onclick: () => setSpeed(rate) }, label));
  let rate = R.speed;
  function setSpeed(r) { rate = r; video.playbackRate = video.defaultPlaybackRate = r; segs.forEach((s, i) => s.setAttribute('aria-checked', String(R.speeds[i][0] === r))); if (!video.paused) status.textContent = playing(); }
  const playing = () => 'Playing at ' + (rate === 1 ? 'normal speed' : R.speeds.find(s => s[0] === rate)[1].toLowerCase()) + '.';
  function play() { if (video.ended || video.currentTime >= R.end - 0.05) video.currentTime = 0; video.play().catch(() => { status.textContent = 'The video couldn’t start. Try Play again.'; }); }
  video.addEventListener('loadedmetadata', () => setSpeed(rate));   // loading resets the rate
  setSpeed(R.speed);
  video.addEventListener('play', () => { playBtn.textContent = '❚❚ Pause'; status.textContent = playing(); });
  video.addEventListener('pause', () => { if (!video.ended) { playBtn.textContent = '▶ Play'; status.textContent = 'Paused.'; } });
  video.addEventListener('ended', () => { playBtn.textContent = '↺ Replay'; status.textContent = 'End of the clip. Replay it and watch a different rider.'; });
  ctx.cleanup(() => video.pause());

  const explain = el('div', { class: 'nl-rg-explain', hidden: true },
    el('aside', { class: 'ls-note ls-note--key' }, el('p', { class: 'ls-note-h' }, 'Key idea: the bike moves, the rider keeps going'), ...R.explain.map(t => el('p', null, t))),
    el('details', { class: 'ls-level-block ls-level-block--engineer', open: ctx.progress.level === 'engineer' ? true : null },
      el('summary', null, 'Sprung and unsprung mass'), ...R.engineer.map(t => el('p', null, t))));
  const fb = el('p', { class: 'ls-result', 'aria-live': 'polite' });
  const choices = R.predict.options.map(o => el('button', { type: 'button', class: 'ls-btn nl-rg-choice', 'aria-pressed': 'false', onclick: () => {
    choices.forEach(c => c.setAttribute('aria-pressed', String(c === choicesById[o.id])));
    fb.textContent = (o.right ? '✓ ' : 'Not quite. ') + o.feedback;
    fb.classList.toggle('is-right', !!o.right);
    if (o.right) explain.hidden = false;
  } }, o.text));
  const choicesById = Object.fromEntries(R.predict.options.map((o, i) => [o.id, choices[i]]));

  return card('Rock garden: watch the rider, not the bike',
    el('div', { class: 'nl-rg' },
      el('figure', { class: 'nl-rg-media' }, video, el('figcaption', { class: 'ls-small' }, R.credit)),
      el('div', { class: 'nl-rg-side' },
        el('ol', { class: 'nl-rg-watch' }, R.watch.map(t => el('li', null, t))),
        el('div', { class: 'nl-rg-controls' }, playBtn, soundBtn),
        el('div', { class: 'ls-segs nl-rg-speed', role: 'radiogroup', 'aria-label': 'Playback speed' }, segs),
        status,
        el('fieldset', { class: 'nl-rg-predict' }, el('legend', null, R.predict.prompt), el('div', { class: 'nl-rg-choices' }, choices), fb))),
    explain);
}

export const ACTIVITIES = {
  'identify-forces': identifyForces, inertia, 'rock-garden': rockGarden, 'accel-sliders': accelSliders, 'who-pushes': whoPushes, 'fbd-builder': fbdBuilder,
  'force-lab': forceLabActivity, 'final-challenge': finalChallenge
};
