// Float (Mathlete Ski, Physics, Unit 8: Fluids, Pressure, and Hydraulics).
// The student is the snow-lab analyst at Cinder Peak (fictional) on a powder
// morning, before the lifts open. Tavi Okafor (fictional; they/them), the
// night-grooming snowcat operator, asks the questions in Lessons 1 and 2;
// Juno Arkell (fictional; they/them), the snowmaking lead, in Lessons 3 and
// 4. One question runs through all four: new snow is more than 90% air, so
// why does a skier on wide skis stay near the top of it, and what else on the
// mountain is a fluids problem? Four lessons (the snow and the pressures on
// it, the cat's hydraulic blade, the snowmaking line and the air at altitude,
// a snow gun's nozzles and the air squeezed out of snow), then the Snow Lab
// Notebook.
//
//   import { mount } from './float.js';
//   mount(element, { studentId, storage, routing, backLink, courseLink, breadcrumb, onAttempt, onProgress, onComplete, onPage })
// Events also fire on the element: float:attempt, :progress, :complete.
//
// It runs on the lesson kit's mission shell (each lesson is a mission with its
// own route, so the four Physics topic pages open their own lesson) and shares
// the Algebra 1 workbench, prediction-first steps, tutor panel and report.
// Every number comes from logic/model.js, computed with the kit's fluids rules
// (lesson-kit/fluids.js); answers are typed with their units
// (lesson-kit/quantity.js). Works with no options and no account.

import { el } from '../lesson-kit/dom.js';
import { mountMissions } from '../lesson-kit/missions.js';
import { MISSIONS, QUESTIONS, PRACTICE, FINAL_IDS, PASS_MARK, FINAL_SETS, finalQuestions, questionKinds, IDEAS, REPORT_IDEAS, OBJECTIVES, MISCONCEPTIONS, KIT_CODES, SLIP_GROUPS, LEVEL_NAMES, WRITTEN } from './logic/questions.js';
import { WORKBENCH, WORKED } from './logic/workbench.js';
import { CREW, SNOW_NOTE, SIZE_NOTE, SPEED_NOTE, CREW_NOTE, MODEL_NOTE, SOURCE_NOTE, FICTION_NOTE, DISCLAIMERS, SNOW_FACT, ICE_FACT, GROOM_FACT, UNIT_FACT, GUN_FACT, LINE_FACT, AIR_FACT, FLOAT_FACT, PREHEAT_FACT, SOURCES_NOTE, CAREERS, REFS,
  N, C, Q as qt } from './logic/model.js';
import { footprintBench, snowCore, bladeBench, lineBench, pondView, flowBench, damperBench, snowView, notes, voice } from './components/labs.js';
import { openingArt, notebook } from './components/sheet.js';
import { earnedBadges } from '../dream-line-project/components/park.js';
import { workbench, predict, writtenResponse, tutorOf, afterRender } from '../dream-line-project/components/labs.js';
import { tutorPanel as sharedTutorPanel, reportBlocks } from '../dream-line-project/components/shared.js';

export const VERSION = '1.0.0';
export const ID = 'float';

let MISSION_LIST = [];
const act = (ctx, id, kicker, title, ...kids) => { const c = ctx.card(kicker, title, ...kids); c.id = id; return c; };
const Q = (ctx, id, o = {}) => { const def = o.def || QUESTIONS[id]; return ctx.q(id, { ...o, def, kicker: o.kicker || LEVEL_NAMES[def.level] || 'Your turn' }); };
const Qs = (ctx, ids, o) => ids.map(id => Q(ctx, id, o));
const objectives = (ctx, list) => ctx.note('key', 'learning objectives', list.join(' · '));
const kc = (ctx, id, ids, last) => act(ctx, id, 'Knowledge check', 'Check your understanding', gate(ctx, [last], LATE, ctx.para(`${ids.length} questions on this lesson. Type each number with its unit (conversions, ratios and percentages are plain numbers). Hints are there if you need them.`), ...Qs(ctx, ids)));
function badgeNote(ctx, mid) {
  return ctx.live(() => {
    const m = MISSION_LIST.find(x => x.id === mid), got = earnedBadges(ctx.progress, MISSION_LIST).has(mid);
    return el('div', { class: 'dl-badge-card' + (got ? ' is-earned' : '') }, el('span', { class: 'dl-badge-mark', 'aria-hidden': 'true' }, got ? '★' : '☆'),
      el('p', null, got ? el('b', null, `Lesson complete: ${m.badge.toUpperCase()} badge earned.`) : el('span', null, 'Answer every question in this lesson, the knowledge check and the independent practice to earn the ', el('b', null, m.badge.toUpperCase()), ' badge.')));
  });
}
// Workbench text with units and symbols heard as words (B5). contextLabel stays a string.
const voiceAll = x => (typeof x === 'string' ? voice(x) : Array.isArray(x) ? x.map(voiceAll) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'contextLabel' ? v : voiceAll(v)])) : x);
const wb = (ctx, key) => workbench(ctx, voiceAll(WORKBENCH[key]));
const voicedExplain = ctx => (title, steps, meaning) => ctx.explain(voice(title), steps.map(voice), voice(meaning));
const facts = (...ts) => el('div', null, ts.map(t => el('p', { class: 'ls-small flt-facts' }, voice(t))));
const answered = (P, id) => { const r = P.question(id); return !!(r && (r.correct || r.revealed)); };
// The sample opens only once the student has saved an answer of their own (A7: "A model answer is shown after submitting")
// and has answered the questions whose numbers the sample uses, so it never gives an answer away.
const write = (ctx, id) => {
  const needs = WRITTEN[id].needs || [];
  const w = writtenResponse(ctx, id, { prompt: WRITTEN[id].prompt, sample: WRITTEN[id].sample });
  const ta = w.querySelector && w.querySelector('textarea'), sample = w.querySelector && w.querySelector('details');
  if (sample) {
    const waitNote = el('p', { class: 'ls-small flt-sample-wait' });
    sample.before(waitNote);
    const gate = () => {
      const saved = String(ctx.progress.written(id) || '').trim() !== '', done = needs.every(q => answered(ctx.progress, q)), ok = saved && done;
      sample.hidden = !ok; waitNote.hidden = ok; if (!ok) sample.open = false;
      waitNote.textContent = !done ? 'Answer this lesson’s questions and save your own answer; then a sample response appears here to compare with.' : 'Save your own answer first; then a sample response appears here to compare with.';
    };
    gate();
    if (ta) ta.addEventListener('change', gate);
    w.append(ctx.live(() => { gate(); return el('span'); }));
  }
  return w;
};
const units = ctx => ctx.note('info', 'answers have units', 'Type every quantity with its unit, like 125 kPa, 1.25 MPa, 125 N, 1.25 L or 1.25 m/s. Any unit of the right kind works (kPa, bar, psi, MPa, N/mm² and kgf/cm² are all pressures; L, mL and m³ are volumes). Conversions, ratios, counts, percentages and the temperature are plain numbers. Give three significant figures when the answer isn’t exact; it’s accepted within 1%.');
const snow = () => notes(SNOW_NOTE);
const opts = list => list.map(([id, text, right]) => ({ id, text, right: !!right }));
// gate(ctx, ids, wait, ...kids): kids stay hidden until every id is answered (right, or its solution shown), so a
// later card or item never shows an earlier item's answer before it is asked.
function gate(ctx, ids, wait, ...kids) {
  const box = el('div', { class: 'flt-gated' }, ...kids);
  const note = ctx.live(() => { const ok = ids.every(id => answered(ctx.progress, id)); box.hidden = !ok; return ok ? el('span') : el('p', { class: 'ls-small flt-wait' }, wait); });
  return el('div', null, note, box);
}
// seq(ctx, items): question ids and other elements in order; each question appears once the one before it is
// answered, so a follow-up that restates an earlier answer is never on screen beside it.
const NEXT = 'Answer the question above to see the next one.';
// The knowledge check and independent practice open once the lesson's last guided item is answered
// (framework §3: guided practice, then the check, then independent practice).
const LATE = 'Finish the lesson’s questions above; then this opens.';
function seq(ctx, items, after = null) {
  if (!items.length) return [];
  if (after) return [gate(ctx, [after], NEXT, ...seq(ctx, items))];
  const [h, ...t] = items;
  return typeof h === 'string' ? [Q(ctx, h), ...seq(ctx, t, h)] : [h, ...seq(ctx, t, null)];
}

// ================================================================ Lesson 1: Density and Pressure
function airPage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'flt-ai-1', 'Lesson 1 · density and pressure', 'Density and Pressure', objectives(ctx, ['Find snow’s density from a mass and a volume, use it to find a mass, and work out how much of the snow is air', 'Calculate the pressure under boots, skis and a snowcat, P = F ÷ A, and compare them', 'Convert a pressure between Pa, kPa, bar, psi and kgf/cm²', 'Explain gauge and absolute pressure and convert between them']),
      snow(), facts(SNOW_FACT, ICE_FACT), notes(SOURCE_NOTE), units(ctx), wb(ctx, 'density')),
    act(ctx, 'flt-ai-2', 'Activity', 'The snow and the footprints',
      explain('Worked example: last week’s storm snow', ['A block of 0.0200 m³ weighs 1.80 kg.', `ρ = 1.80 ÷ 0.0200 = ${qt(WORKED.storm, 'kg/m³')}.`, `Air = (1 − 90 ÷ 917) × 100 = ${N(WORKED.stormAir)}%. Water content 9% (F5).`], 'Still mostly air, inside the common 50–100 kg/m³ band (F4).'),
      ...seq(ctx, ['ai-core', 'ai-air', 'ai-water', 'ai-machine', 'ai-machine-air', 'ai-mass']), snowCore(ctx),
      gate(ctx, ['ai-mass'], 'Answer the snow questions above; then the footprints open.',
        notes(SIZE_NOTE), facts(GROOM_FACT), wb(ctx, 'pressure'),
        predict(ctx, 'cat', { prompt: 'The 10.8-tonne snowcat and the 80 kg skier standing in ski boots. Which presses harder on the snow?',
          options: opts([['boots', 'The skier in boots', true], ['cat', 'The snowcat'], ['same', 'About the same']]),
          reveal: () => [sim('Footprint bench', footprintBench(ctx)), ctx.note('key', 'a big area spreads the weight', 'The snowcat’s bar sits below the boots’ and above both pairs of skis’. Spreading the same weight over more area lowers the bar; the cat is heavy, but its tracks are huge.'),
            explain('Worked example: a crew member in work boots', ['90 kg with gear (a model value): weight 90 × 9.8 = 882 N.', 'Two soles 0.30 m × 0.11 m: 2 × 0.30 × 0.11 = 0.0660 m².', `P = 882 ÷ 0.0660 = ${C(WORKED.crewP * 1000)} Pa = ${qt(WORKED.crewP, 'kPa')} = ${N(WORKED.crewP)} ÷ 6.895 = ${N(WORKED.crewPsi)} psi.`], 'Boots sink because a big weight sits on a small area.'),
            ...seq(ctx, ['ai-boots', 'ai-skis', 'ai-powder', 'ai-ratio', 'ai-cat', 'ai-cat-vs-boots'])] }))),
    act(ctx, 'flt-ai-3', 'Activity', 'Units and gauges', gate(ctx, ['ai-cat-vs-boots'], 'Lock in your prediction and answer the footprint questions above; then this activity opens.',
      facts(UNIT_FACT), wb(ctx, 'units'), wb(ctx, 'gauge'), ...seq(ctx, ['ai-psi', 'ai-ksc', 'ai-range', 'ai-bar', 'ai-gauge-0', 'ai-abs', write(ctx, 'ai-write')]))),
    kc(ctx, 'flt-ai-4', ['kc-ai-1', 'kc-ai-2', 'kc-ai-3', 'kc-ai-4', 'kc-ai-5'], 'ai-abs'),
    act(ctx, 'flt-ai-5', 'Independent practice', 'New footprint', gate(ctx, ['ai-abs'], LATE, notes(SIZE_NOTE), practiceBox())),
    badgeNote(ctx, 'air')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 2: Pascal’s Principle and Hydraulics
function bladePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'flt-bl-1', 'Lesson 2 · Pascal’s principle and hydraulics', 'Pascal’s Principle and Hydraulics', objectives(ctx, ['Use Pascal’s principle to explain how a snowcat’s hydraulic system lifts its blade', 'Find how much a hydraulic system multiplies force, from its piston areas', 'Find how far the pistons move, and explain why more force costs more travel', 'Follow the force from the control lever to the blade through a snowcat’s hydraulic system']),
      snow(), notes(CREW_NOTE, MODEL_NOTE), units(ctx), wb(ctx, 'pascal'), wb(ctx, 'advantage')),
    act(ctx, 'flt-bl-2', 'Activity', 'The blade bench',
      predict(ctx, 'small-cyl', { prompt: 'Swap the two 80 mm lift cylinders for two 40 mm ones. To hold the same blade, the line pressure…',
        options: opts([['up', 'Goes up', true], ['down', 'Goes down'], ['same', 'Stays the same']]),
        reveal: () => [predict(ctx, 'small-cyl-rise', { prompt: 'And for each pump stroke, the blade rises…', options: opts([['more', 'More', true], ['less', 'Less'], ['same', 'The same']]),
          reveal: () => [sim('Blade bench', bladeBench(ctx)), ctx.note('key', 'smaller cylinders: more pressure, more rise', 'Smaller cylinders have less area, so the oil must press harder to hold the same blade; and the same stroke of oil fills them further, so the blade rises more per stroke. Try the preset on the bench, and watch the travel strip.'),
            explain('Worked example: the workshop’s floor jack', ['Given (model values): a 25 mm input piston pushed with 300 N; one 75 mm ram.', `Areas: π × 12.5² = ${N(WORKED.jackA1)} mm²; π × 37.5² = ${C(WORKED.jackA2)} mm². Ratio: (75 ÷ 25)² = 9.`, `Pressure: 300 ÷ ${N(WORKED.jackA1)} = ${N(WORKED.jackP)} N/mm² = ${qt(WORKED.jackP, 'MPa')}. Ram force: ${N(WORKED.jackP)} × ${C(WORKED.jackA2)} = ${qt(WORKED.jackF, 'N')}.`,
              `Travel: push the input 90 mm and the ram rises 90 ÷ 9 = ${qt(WORKED.jackS, 'mm')}. 300 N × 90 mm = 2,700 N × 10 mm = 27 J.`], 'Nine times the force, one-ninth of the travel. The cat’s blade works the same way, with two cylinders.'),
            ...seq(ctx, ['bl-a-pump', 'bl-a-cyl', 'bl-ratio', 'bl-pascal', 'bl-hold-p', 'bl-pump-f', 'bl-ma'])] })] })),
    act(ctx, 'flt-bl-3', 'Activity', 'The cost, and the chain', gate(ctx, ['bl-ma'], 'Lock in both predictions and answer the blade bench questions above; then this activity opens.',
      wb(ctx, 'travel'), wb(ctx, 'chain'), ...seq(ctx, ['bl-air', 'bl-volume', 'bl-strokes', 'bl-travel', 'bl-work', 'bl-chain', 'bl-lift', 'bl-net', write(ctx, 'bl-write')]))),
    kc(ctx, 'flt-bl-4', ['kc-bl-1', 'kc-bl-2', 'kc-bl-3', 'kc-bl-4'], 'bl-net'),
    act(ctx, 'flt-bl-5', 'Independent practice', 'New circuit', gate(ctx, ['bl-net'], LATE, practiceBox())),
    badgeNote(ctx, 'blade')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 3: Fluid Statics, Altitude, and Buoyancy
function linePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'flt-ln-1', 'Lesson 3 · fluid statics, altitude, and buoyancy', 'Fluid Statics, Altitude, and Buoyancy', objectives(ctx, ['Use P = P₀ + ρgh for the water in a snowmaking line and a pond', 'Find the air pressure at an altitude, compare its change with the water’s, and say what it does to a gauge reading', 'Use Archimedes’ principle to find a buoyant force, and show why buoyancy can’t explain float in powder']),
      snow(), notes(CREW_NOTE, MODEL_NOTE, SOURCE_NOTE), facts(GUN_FACT, LINE_FACT), units(ctx), wb(ctx, 'depth'), wb(ctx, 'air')),
    act(ctx, 'flt-ln-2', 'Activity', 'The line bench',
      predict(ctx, 'water-air', { prompt: 'Over the same 500 m of mountain, which changes pressure more: the water in the line or the air outside?',
        options: opts([['water', 'The water, by far', true], ['air', 'The air, by far'], ['same', 'About the same']]),
        reveal: () => [sim('Line bench', lineBench(ctx)), ctx.note('key', 'water is far denser than air', 'Move the marker up the line: the water bar falls steeply while the air bar barely moves. Both are fluids; the water is far denser.'),
          explain('Worked examples: a hydrant 300 m up, and the air at the booster', ['A hydrant 300 m above the pump house (a model, at 2,100 m): ρgh = 1,000 × 9.8 × 300 = 2,940 kPa = 29.4 bar.', `With the pump house gauge at 45 bar (a model reading) and still water, the hydrant reads 45 − 29.4 = ${qt(WORKED.hydGauge, 'bar')}: below the guns’ 20 bar (F8, F9), so that hydrant would need more pressure.`,
            `The air at the booster’s height, 2,050 m: T = 15.04 − 0.00649 × 2,050 = ${WORKED.boostT.toFixed(2)} °C; p = 101.29 × (${(WORKED.boostT + 273.1).toFixed(2)} ÷ 288.08)^5.256 = ${qt(WORKED.boostP, 'kPa')}.`], 'Height costs a liquid a lot of pressure, and the air only a little.'),
          facts(AIR_FACT), ...seq(ctx, ['ln-column', 'ln-psi', 'ln-pump', 'ln-720', 'ln-boost', 'ln-t-base', 'ln-p-base', 'ln-p-top', 'ln-air-drop', 'ln-ratio', 'ln-air-rho', wb(ctx, 'gauges'), 'ln-gauge-air', 'ln-top-abs', 'ln-pond'])] })),
    act(ctx, 'flt-ln-3', 'Activity', 'At the pond: buoyancy', gate(ctx, ['ln-pond'], 'Lock in your prediction and answer the line bench questions above; then this activity opens.',
      wb(ctx, 'buoyancy'), explain('Worked example: the intake float', ['A plastic intake float (a model), 0.030 m³, held fully under the pond’s water.', `Buoyant force: 1,000 × 0.030 × 9.8 = ${qt(WORKED.float, 'N')} up.`], 'The weight of the water it moves aside.'),
      sim('The pond and the powder', pondView()), ...seq(ctx, ['ln-buoy-water', 'ln-buoy-snow', 'ln-buoy-pct', 'ln-not-buoy', 'ln-ice', write(ctx, 'ln-write')]))),
    kc(ctx, 'flt-ln-4', ['kc-ln-1', 'kc-ln-2', 'kc-ln-3', 'kc-ln-4'], 'ln-ice'),
    act(ctx, 'flt-ln-5', 'Independent practice', 'New hydrant', gate(ctx, ['ln-ice'], LATE, notes(CREW_NOTE), practiceBox())),
    badgeNote(ctx, 'line')
  ];
  afterRender(); return out;
}

// ================================================================ Lesson 4: Fluid Flow and Damping
function squeezePage(ctx) {
  const { sim, para: Pa, practiceBox } = ctx, explain = voicedExplain(ctx);
  const out = [
    act(ctx, 'flt-sq-1', 'Lesson 4 · fluid flow and damping', 'Fluid Flow and Damping', objectives(ctx, ['Use A₁v₁ = A₂v₂ to find how fast water leaves a snow gun’s nozzles', 'Explain viscosity and how a thicker fluid flows', 'Explain how a damper uses oil forced through ports, and compare it with air squeezed out of snow', 'Explain, without numbers, why faster-moving water has a lower pressure']),
      snow(), notes(MODEL_NOTE, SOURCE_NOTE), facts(GUN_FACT), units(ctx), wb(ctx, 'continuity'), wb(ctx, 'bernoulli')),
    act(ctx, 'flt-sq-2', 'Activity', 'The nozzle bench',
      predict(ctx, 'iced', { prompt: 'Ice blocks one of the three nozzles, and the same flow still goes through. The water in the other two goes…',
        options: opts([['faster', 'Faster', true], ['slower', 'Slower'], ['same', 'The same']]),
        reveal: () => [sim('Nozzle bench', flowBench(ctx)), ctx.note('key', 'less area, faster water', 'The same flow through less area has to go faster. Try the “one nozzle iced up” preset, and watch the pressure tubes: where the water is faster, the pressure is lower.'),
          explain('Worked example: Juno’s fill hose', ['A 25 mm hose carries water at 1.2 m/s into one 10 mm nozzle (model values).', `Area ratio (25 ÷ 10)² = 6.25, so the nozzle speed is 1.2 × 6.25 = ${qt(WORKED.fill, 'm/s')}.`], 'The narrower the opening, the faster the water.'),
          ...seq(ctx, ['sq-q', 'sq-hose-a', 'sq-hose-v', 'sq-noz-a', 'sq-ratio', 'sq-noz-v', 'sq-block', 'sq-bern', 'sq-bern-why'])] })),
    act(ctx, 'flt-sq-3', 'Activity', 'Viscosity and the damper', gate(ctx, ['sq-bern-why'], 'Lock in your prediction and answer the nozzle bench questions above; then this activity opens.',
      wb(ctx, 'viscosity'), facts(PREHEAT_FACT), ...seq(ctx, ['sq-visc', 'sq-cold-oil', wb(ctx, 'damper'), sim('Damper bench', damperBench(ctx)), 'sq-damp-ratio', 'sq-damp-slow', 'sq-damp-fast', 'sq-damp-why']))),
    act(ctx, 'flt-sq-4', 'Activity', 'Air squeezed out of snow', gate(ctx, ['sq-damp-why'], 'Answer the damper questions above; then this activity opens.',
      facts(FLOAT_FACT), notes(SPEED_NOTE), wb(ctx, 'trapped'), sim('Snow view', snowView(ctx)), ...seq(ctx, ['sq-air', notes(SPEED_NOTE), 'sq-air-snow', write(ctx, 'sq-write')]))),
    kc(ctx, 'flt-sq-5', ['kc-sq-1', 'kc-sq-2', 'kc-sq-3'], 'sq-air-snow'),
    act(ctx, 'flt-sq-6', 'Independent practice', 'New nozzle set', gate(ctx, ['sq-air-snow'], LATE, practiceBox())),
    badgeNote(ctx, 'squeeze')
  ];
  afterRender(); return out;
}

// ================================================================ config
const SECTIONS = {
  air: [['flt-ai-1', 'Density and Pressure'], ['flt-ai-2', 'Snow and footprints'], ['flt-ai-3', 'Units and gauges'], ['flt-ai-4', 'Knowledge check'], ['flt-ai-5', 'Independent practice']],
  blade: [['flt-bl-1', 'Pascal’s Principle and Hydraulics'], ['flt-bl-2', 'Blade bench'], ['flt-bl-3', 'The cost and the chain'], ['flt-bl-4', 'Knowledge check'], ['flt-bl-5', 'Independent practice']],
  line: [['flt-ln-1', 'Fluid Statics, Altitude, and Buoyancy'], ['flt-ln-2', 'Line bench'], ['flt-ln-3', 'Buoyancy'], ['flt-ln-4', 'Knowledge check'], ['flt-ln-5', 'Independent practice']],
  squeeze: [['flt-sq-1', 'Fluid Flow and Damping'], ['flt-sq-2', 'Nozzle bench'], ['flt-sq-3', 'Viscosity and the damper'], ['flt-sq-4', 'Air in the snow'], ['flt-sq-5', 'Knowledge check'], ['flt-sq-6', 'Independent practice']]
};
const WRITTEN_LABELS = Object.fromEntries(Object.entries(WRITTEN).map(([k, v]) => [k, v.label]));
const KINDS = questionKinds();
// The hooks (spec A6, word for word).
const HOOKS = {
  air: `${CREW.t} stamps the snow off their boots at ${CREW.lab} door. “Forty centimetres of new snow overnight, and the cat still floated over it. But I sank to my knees walking here from the shed. Ten tonnes stays up and I don’t. Explain that.”`,
  blade: `Before dawn, ${CREW.t} pulls the joystick and the cat’s front blade lifts off the snow: 1,500 kg of steel in this model. “There’s no crane in here, just a pump and some oil. How does that lift a blade that heavy?”`,
  line: `${CREW.j} taps the gauge in the pump house. “The guns at the top hydrant need at least 20 bar. The top hydrant is 500 metres above us. How much pressure does the height alone cost, and does the thin air up there change anything?”`,
  squeeze: `${CREW.j} holds up a snow-gun nozzle with a hole a few millimetres across. “A hose as thick as your wrist feeds three of these. Where does the water speed up?” ${CREW.t} adds: “And when a skier’s moving, something pushes up from inside the snow. The researchers say it’s air. How?”`
};
const PAGES = { air: airPage, blade: bladePage, line: linePage, squeeze: squeezePage };
const certificate = P => P.getData('certified', null);
export function slipCounts(P) {
  const out = Object.fromEntries(Object.keys(SLIP_GROUPS).map(k => [k, 0]));
  for (const r of Object.values(P.state.questions)) for (const c of r.codes || (r.code ? [r.code] : [])) for (const [g, G2] of Object.entries(SLIP_GROUPS)) if (G2.codes.includes(c)) out[g]++;
  return out;
}
const MODES = [['foot', 'Footprint bench'], ['blade', 'Blade bench'], ['line', 'Line bench'], ['flow', 'Nozzle bench'], ['damper', 'Damper bench'], ['snow', 'Snow view']];
const opening = () => el('div', null, openingArt(), notes(FICTION_NOTE, SNOW_NOTE));
const FINAL_BY_LESSON = [['Lesson 1', 'Density and Pressure', ['f-ai-density', 'f-ai-pressure', 'f-ai-units']], ['Lesson 2', 'Pascal’s Principle and Hydraulics', ['f-bl-force', 'f-bl-travel', 'f-bl-chain']],
  ['Lesson 3', 'Fluid Statics, Altitude, and Buoyancy', ['f-ln-column', 'f-ln-air', 'f-ln-buoy']], ['Lesson 4', 'Fluid Flow and Damping', ['f-sq-cont', 'f-sq-port', 'f-sq-bern']]];

export const LAB = {
  id: ID, title: 'Fluids, Pressure, and Hydraulics', eventPrefix: 'float', rootClass: 'flt mtl dlp', noun: 'lab', brand: 'Ski', stageWord: 'lesson',
  questions: QUESTIONS, kinds: KINDS, ideas: IDEAS, reportIdeas: REPORT_IDEAS, misconceptions: { ...MISCONCEPTIONS, ...KIT_CODES },
  open: {
    kicker: 'Mathlete Ski · Physics · Unit 8 · Fluids, Pressure, and Hydraulics',
    lines: ['Fluids, Pressure,'], accent: 'and Hydraulics',
    lede: 'Weigh the snow. Raise the blade. Climb the line. Squeeze the flow.',
    body: `It’s a powder morning at ${CREW.resort}. Before the lifts open, ${CREW.tavi} brings the snowcat in from night grooming and ${CREW.juno} checks the snowmaking line. ${CREW.t} asks you, the mountain’s snow-lab analyst: “The new snow is more than 90% air. My cat weighs over ten tonnes and stays on top of it. A skier on wide skis does too. Why? And what else up here is a fluids problem?” Four lessons, then the ${CREW.notebook}.`,
    enter: 'Open the Snow Lab →', back: 'Back to the Snow Lab →',
    meta: 'Four lessons (about 2¾ hours with the final and the Unit 8 Report) · a final with four rounds · the Unit 8 Report · progress saves on this device',
    art: opening
  },
  board: { title: 'The Snow Lab', hook: 'Four lessons, one morning: the snow, the snowcat’s blade, the snowmaking line and the snow gun. Each lesson earns a badge; all four unlock the Unit 8 Final.',
    extra: ctx => sharedTutorPanel(ctx, { missions: MISSION_LIST, sections: SECTIONS, written: WRITTEN_LABELS, questions: QUESTIONS, stageWord: 'Lesson' }), refsNote: `${FICTION_NOTE} ${SOURCES_NOTE}`, refs: REFS },
  missions: MISSIONS.map(m => ({ ...m, hook: HOOKS[m.id], page: PAGES[m.id], practice: PRACTICE[m.id] })),
  extension: { kicker: 'Your report', title: CREW.notebook, blurb: 'One printable page from your saved work: the snow, the blade, the line, the squeeze and your notes.', hook: `The report ${CREW.t} and ${CREW.j} take to the morning meeting.`, page: ctx => [ctx.card(null, null, notebook(ctx, certificate(ctx.progress)))] },
  final: {
    ids: FINAL_IDS, passMark: PASS_MARK, firstTry: true, sets: FINAL_SETS.length, questions: finalQuestions,
    title: 'Unit 8 Final', blurb: 'New snow, circuits, lines and flows on your own: twelve questions, three from each lesson. Every number answer needs its unit.',
    hook: `${CREW.t} and ${CREW.j} hand over a new set of numbers. Snow cores, footprints, hydraulic circuits, water lines, the air, buoyancy and flows: three questions from each lesson. Type each number with its unit, to three significant figures where it isn’t exact.`,
    lockedHook: 'Complete all four lessons to unlock the Unit 8 Final.',
    doneShort: 'Unit 8 Final', doneTitle: 'Unit 8 Final',
    doneLede: `You weighed the snow, raised the blade, climbed the line and squeezed the flow. Careers that use this: snowmakers and groomer-mechanics (see the ${CREW.notebook}).`,
    notYet: x => `${x.right} of ${x.total} right on the first try this round (the pass mark is ${PASS_MARK}). Look back at the solutions, then try the next round.`,
    page: (ctx, Fq, key) => { const { card } = ctx, F = id => Q(ctx, id, { def: Fq[id], key, kicker: 'Unit 8 Final' }); return [
      el('p', { class: 'ms-brief' }, Fq.brief), notes(SNOW_NOTE),
      ...FINAL_BY_LESSON.map(([k, t, ids]) => card(k, t, ids.map(F))),
      el('p', { class: 'ls-small' }, el('a', { href: '#extension' }, `See your ${CREW.notebook} →`))
    ]; }
  },
  report: { kicker: 'Session report', extra: (ctx, s) => el('div', null,
    ctx.card('Patterns to watch', 'Slips by kind', el('dl', { class: 'ms-stats' }, Object.entries(SLIP_GROUPS).map(([k, G2]) => el('div', null, el('dt', null, G2.label), el('dd', null, String((s.slips || {})[k] || 0)))))),
    ctx.card('Written work', 'The analyst’s notes', Object.entries(WRITTEN).map(([id, w]) => el('div', null, el('p', { class: 'ls-small' }, el('b', null, w.label)), el('p', { class: 'ls-p' }, ctx.progress.written(id) || 'Not written yet.')))),
    reportBlocks(ctx, s, { objectives: OBJECTIVES, objectivesTitle: 'The four lessons', kinds: KINDS, questions: QUESTIONS, ideas: IDEAS, missions: MISSIONS, stageWord: 'Lesson',
      nextUnit: 'Next in Physics: Thermal Physics.', park: el('nav', { class: 'ls-actions', 'aria-label': 'Revisit a lesson' }, MISSIONS.map(m => el('a', { class: 'ls-btn ls-btn--quiet', href: '#' + m.id }, `Lesson ${m.n}: ${m.short}`))),
      revisitLabel: 'Lesson board', retryLabel: 'Retry the certification', buttons: { view: ['View the Unit 8 Report', '#extension'] } })) },
  tutor: P => { const T2 = tutorOf(P); return { reveal: T2.reveal, adapt: T2.hints ? null : def => ({ ...def, hints: [] }) }; },
  summaryExtra: P => ({ badges: [...earnedBadges(P, MISSION_LIST)], modes: MODES.filter(([k]) => { const v = P.getData(k, null); return v !== null && !(Array.isArray(v) && !v.length); }).map(([, n]) => n), slips: slipCounts(P) }),
  stats: s => [['Lessons completed', `${(s.badges || []).length} of 4`], ['Lab tools used', `${(s.modes || []).length} of ${MODES.length}`], ...Object.entries(SLIP_GROUPS).map(([k, G2]) => [G2.label + ' slips', String((s.slips || {})[k] || 0)])]
};
MISSION_LIST = LAB.missions;
export const DISCLAIMER_LIST = DISCLAIMERS;
export { MODEL_NOTE };

export function mount(target, opts2 = {}) { return mountMissions(target, LAB, opts2); }
if (typeof window !== 'undefined') window.Float = { mount, VERSION };
