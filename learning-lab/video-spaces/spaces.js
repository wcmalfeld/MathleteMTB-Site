// Media spaces: every place where the owner can upload a photo or a short video
// (docs/MEDIA-SPACES.md). This file gathers them for the tests, check-site and
// the builders. Browsers never load it: a lab loads only its own file in labs/,
// and a page's spaces carry their words in the page itself.
//
// A space in a lab (labs/<lab id>.js, one file per live lab):
//   { route, n, after?, title, watch, film }
//     route   the lab page it sits on ('start' is the opening page)
//     n       1, 2, … on that page; the id is '<lab>.<route>.<n>'
//     after   the id of the card it follows (none: right below the page's heading)
//     title   shown above the photo or video
//     watch   for students, shown as "Look for:" (photo) or "Watch for:" (video).
//             It must hold for any good photo or clip of the subject.
//     film    for the owner only: a film or photo idea, shown while the space is empty
//   The file also says the lab's sport and, for Physics, its unit.
//
// A space on a site page (Classes, home, About, Our Story, Teacher Curriculum) is an
// element with data-video-space="<id>" and its words in data-vs-title, data-vs-watch
// and data-vs-film, written by the page's builder. TOPIC_SPACES below are the Physics
// topic pages' hand-written words (Units 11 and 12, until their labs are built);
// build-classes.mjs writes generated words for every other topic.
//
// An id is permanent: the uploaded file is stored under it.
import L0 from './labs/assist-mode.js';
import L1 from './labs/berm-lab.js';
import L2 from './labs/bike-park-blueprint-lab.js';
import L3 from './labs/center-line.js';
import L4 from './labs/cycle-count.js';
import L5 from './labs/drawing-board.js';
import L6 from './labs/dream-line-goes-pro.js';
import L7 from './labs/dream-line-project.js';
import L8 from './labs/enduro-route-lab.js';
import L9 from './labs/float.js';
import L10 from './labs/frame-by-frame.js';
import L11 from './labs/frame-the-line.js';
import L12 from './labs/gear-ratio-lab.js';
import L13 from './labs/glacier-to-valley.js';
import L14 from './labs/good-vibrations.js';
import L15 from './labs/halfturn.js';
import L16 from './labs/hot-rotor.js';
import L17 from './labs/intro-to-physics.js';
import L18 from './labs/jump-lab.js';
import L19 from './labs/jump-trajectory-lab.js';
import L20 from './labs/landing-zone.js';
import L21 from './labs/lap-map.js';
import L22 from './labs/lift-line.js';
import L23 from './labs/newtons-laws.js';
import L24 from './labs/panel-point.js';
import L25 from './labs/project-evolve.js';
import L26 from './labs/pump-track-architect.js';
import L27 from './labs/pump-track-lab.js';
import L28 from './labs/quad-sheet.js';
import L29 from './labs/race-day-workshop.js';
import L30 from './labs/race-intelligence-lab.js';
import L31 from './labs/ride-systems-lab.js';
import L32 from './labs/runoff.js';
import L33 from './labs/slope-lab.js';
import L34 from './labs/soft-landings.js';
import L35 from './labs/speed-by-design.js';
import L36 from './labs/speed-without-pedals.js';
import L37 from './labs/spin-theory.js';
import L38 from './labs/split-report.js';
import L39 from './labs/suspension-systems-lab.js';
import L40 from './labs/trail-dynamics-lab.js';
import L41 from './labs/trailhead-count.js';
import L42 from './labs/two-bodies.js';
import L43 from './labs/uplift.js';
import L44 from './labs/wayfinder.js';
import L45 from './labs/wheel-bench.js';
import L46 from './labs/wrap-lab.js';

export const LAB_FILES = [L0, L1, L2, L3, L4, L5, L6, L7, L8, L9, L10, L11, L12, L13, L14, L15, L16, L17, L18, L19, L20, L21, L22, L23, L24, L25, L26, L27, L28, L29, L30, L31, L32, L33, L34, L35, L36, L37, L38, L39, L40, L41, L42, L43, L44, L45, L46];
const lab = f => f.spaces.map(s => ({ ...s, after: s.after || null, id: `${f.lab}.${s.route}.${s.n}`, lab: f.lab, sport: f.sport, unit: f.unit || null }));
const topics = (unit, list) => list.map(([slug, title, watch, film]) =>
  ({ id: `phys1.${slug}`, unit, topic: `phys1.${slug}`, sport: 'mtb', title, watch, film }));

export const TOPIC_SPACES = [
  ...topics('electricity-and-magnetism', [
    ['electric-charge-and-field', 'The battery goes in', 'What does the battery store, and what does its voltage tell you?', 'A rider fitting an e-MTB battery and switching the bike on.'],
    ['ohms-law', 'Current does the work', 'Which parts of the bike need current to work?', 'The display of an e-MTB changing as the rider starts pedaling.'],
    ['circuits', 'One battery, many parts', 'If the light is switched off, does the motor still run? What does that tell you about how they’re connected?', 'An e-MTB with its light and display on, the light being switched off and on.'],
    ['electrical-power', 'Power on a climb', 'Which run needs more power from the battery? How can you tell from the display?', 'The same climb in a low assist mode and a high one, with the display in view.'],
    ['magnetism-and-induction', 'The motor takes over', 'When does the motor start helping? What has to happen first?', 'Close up on the cranks and motor as a rider starts on a climb.'],
    ['electromagnetic-waves', 'Signals without wires', 'What is sending a signal here, and what is receiving it?', 'A rider pairing a sensor or a phone with a bike computer, or riding at dusk with lights on.']
  ]),
  ...topics('engineering-and-design', [
    ['experimental-design', 'A fair test on the trail', 'What was changed between the runs? What was kept the same, and why?', 'Repeated runs of one short section, testing one change such as tire pressure.'],
    ['models-and-limits', 'What the model leaves out', 'What is in this clip that a simple model would ignore? Find three things.', 'A rider on rough, real ground: wind, flex, body movement and loose dirt.'],
    ['engineering-design', 'Test, change, test again', 'What problem is being solved? What changed between the first try and the last?', 'A rider or mechanic adjusting a setup, testing it and adjusting again.'],
    ['capstone', 'A problem worth solving', 'What makes this section hard to ride? Which units of this course could help explain it?', 'A rider on a section of trail or a feature that gives riders trouble.']
  ])
];

export const LAB_SPACES = LAB_FILES.flatMap(lab);
export const SPACES = [...LAB_SPACES, ...TOPIC_SPACES];
export const spacesFor = (labId, route) => SPACES.filter(s => s.lab === labId && s.route === route);
export const spaceById = id => SPACES.find(s => s.id === id) || null;

// ---------- spaces on site pages (for the builders) ----------
// The space's words go into the page itself, so a page loads nothing else to draw it.
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function slotHtml(s, cls = 'vs-slot') {
  const extra = [['kicker', s.kicker], ['lab', s.lab]].filter(([, v]) => v).map(([k, v]) => ` data-vs-${k}="${attr(v)}"`).join('');
  return `<div class="${cls}" data-video-space="${attr(s.id)}" data-vs-title="${attr(s.title)}" data-vs-watch="${attr(s.watch)}" data-vs-film="${attr(s.film)}"${extra}></div>`;
}
// A title inside a sentence: "Slope and Rate of Change" → "slope and rate of change",
// but names and abbreviations keep their capitals ("Newton’s laws", "MTB").
const NAMES = /^(Pythagor|Newton|Ohm|Kepler|Bernoulli|Pascal|Archimedes|Boyle|Hooke|Euler|Fourier|Doppler|Coulomb|Faraday|Joule|Celsius|Kelvin|Venn|Cartesian|Euclid)/;
export const inSentence = t => t.split(' ').map(w => (NAMES.test(w) || /^[A-Z]{2,}|[a-z][A-Z]|^[A-Z]$|\d/.test(w) ? w : w.toLowerCase())).join(' ');
const PLACE = { mtb: { on: 'on the trail', doing: 'riding', person: 'rider' }, ski: { on: 'on the mountain', doing: 'skiing', person: 'skier' } };
const place = sport => PLACE[sport] || PLACE.mtb;
// Classes pages (scripts/build-classes.mjs). Ids: MTB keeps the plain ids, other sports add their own prefix.
const pre = sport => (sport === 'mtb' ? '' : sport + '.');
export const courseSpace = (c, sport) => ({ id: `${pre(sport)}${c.id}.course`, title: `${c.name} ${place(sport).on}`,
  watch: `What in this shot could you measure, count or work out? Which unit of ${c.name} would help you do it?`,
  film: `A ${place(sport).doing} photo or short clip with several things to measure at once: a feature, its size, and a ${place(sport).person} moving on it.` });
export const unitSpace = (c, u, sport, lab) => ({ id: `${pre(sport)}${c.id}.unit.${u.slug}`, title: `Unit ${u.number}: ${u.title}`,
  watch: `Where can you see ${inSentence(u.title)} here? Point to it, then say what you would measure.`,
  film: `A ${place(sport).doing} photo or short clip where ${inSentence(u.title)} shows up${lab ? `, ideally the subject of ${lab}, this unit’s lab` : ''}.` });
export const topicSpace = (t, sport, hook) => {
  const own = sport === 'mtb' ? TOPIC_SPACES.find(s => s.topic === t.id) : null;
  if (own) return own;
  return { id: `${pre(sport)}${t.id}`, title: t.title,
    watch: `Where do you see ${inSentence(t.title)} in this shot? What would you measure to check it?`,
    film: hook ? `A ${place(sport).doing} photo or short clip that fits this topic’s hook: ${hook}` : `A ${place(sport).doing} photo or short clip that shows ${inSentence(t.title)}.` };
};
// Teacher Curriculum lesson pages (scripts/build-teacher-curriculum.mjs). Only the topic's
// title goes in: never anything from the plan itself.
export const lessonPlanSpace = t => ({ id: `tc.${t.id}`, title: t.title, kicker: 'For the class',
  watch: `Where do you see ${inSentence(t.title)} here? What would you measure to check it?`,
  film: `A riding photo or short clip a teacher can show to open this lesson, one that shows ${inSentence(t.title)} clearly.` });
