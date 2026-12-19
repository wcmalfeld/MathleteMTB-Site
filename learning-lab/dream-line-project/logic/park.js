// The Dream Line Project: the park model. Features, environments, the map's
// build slots, and the build-plan expression H = 4t + 3b + … + 5 that the
// student's own park produces. Pure; no DOM.
//
// Crew-hours are fictional classroom planning numbers, not real construction
// standards, and the map is a concept sketch, not a scaled construction
// plan: nothing here is jump-building or safety guidance.

import { Frac, show } from '../../lesson-kit/frac.js';

// Photos: the owner's own files, from real bike parks and trail builds (image6 is
// shown from a web-sized copy, image6-web.jpg). The park, its crew and its numbers
// are fictional, so no photo is presented as the student's park, and no rider,
// crew member, venue or brand is named.
const PH = '../../assets/photos/Alg1_Foundations/';
export const PHOTO_NOTE = 'Photos from real bike parks and trail builds, shown for context. Your park, its crew and its numbers are fictional.';
export const PHOTOS = {
  board: { src: PH + 'image1.jpeg', w: 1200, h: 600, alt: 'Two riders in mid-air over big dirt jumps in front of snowy mountains, with a drone filming them and a spectator watching from the slope', caption: 'A real jump line: the kind of park you’re about to design.' },
  blueprint: { src: PH + 'image5.jpeg', w: 1200, h: 802, alt: 'A bare, freshly cleared dirt site with rocks and branches, a forest and a green hillside behind it', caption: 'Every park starts like this: bare ground and a plan. An expression turns the plan into crew time you can predict.' },
  plan: { src: PH + 'image2.jpeg', w: 1024, h: 682, alt: 'Two trail builders in helmets dig and shape a dirt trail in a tall forest with long-handled tools', caption: 'Crew time is real work. Substituting the numbers tells the crew how many hours a design will take.' },
  materials: { src: PH + 'image3.jpeg', w: 2048, h: 1365, alt: 'Wooden posts set upright in the ground on a hillside, with a wheelbarrow, shovels and bags of concrete mix stacked beside them', caption: 'Posts, concrete and tools all have to be counted and ordered, and the order of operations decides whether the totals are right.' },
  toolkit: { src: PH + 'image4.jpeg', w: 600, h: 600, alt: 'A rider in a helmet floats high above a dirt jump in a park lined with tall evergreen trees', caption: 'Heights, gaps and lengths: every measurement on a park is a real number, and the properties of real numbers make the math simpler.' },
  finished: { src: PH + 'image6-web.jpg', w: 1600, h: 1066, alt: 'An aerial view of a large jump park cut into a forested hillside, with dirt jumps, ramps and trails winding down the slope', caption: 'A finished jump park from the air. Yours is planned by your own expression.' }
};
export const PLANNING_NOTE = 'Crew-hours in this lab are fictional classroom planning numbers, not real construction standards, and the map is a concept sketch, not a scaled construction plan. Nothing here is jump-building or safety guidance.';

// Each feature: its letter in the build plan and its (fictional) crew-hours.
export const FEATURES = [
  { id: 'tabletop', plural: 'tabletop jumps', name: 'Tabletop jump', letter: 't', hours: 4, cat: 'Dirt jump', desc: 'A jump with a flat deck between the takeoff and the landing.' },
  { id: 'hip', plural: 'hip jumps', name: 'Hip jump', letter: 'j', hours: 5, cat: 'Slopestyle', desc: 'Take off one way and land angled to the side.' },
  { id: 'stepup', plural: 'step-ups', name: 'Step-up', letter: 'u', hours: 4, cat: 'Dirt jump', desc: 'The landing sits higher than the takeoff.' },
  { id: 'stepdown', plural: 'step-downs', name: 'Step-down', letter: 's', hours: 3, cat: 'Dirt jump', desc: 'The landing sits lower than the takeoff.' },
  { id: 'drop', plural: 'drops', name: 'Drop', letter: 'd', hours: 5, cat: 'Freeride', desc: 'Roll off a ledge onto a downhill landing.' },
  { id: 'wallride', plural: 'wooden wall rides', name: 'Wooden wall ride', letter: 'w', hours: 6, cat: 'Wood feature', desc: 'A steep plank wall to ride across.' },
  { id: 'berm', plural: 'berms', name: 'Berm', letter: 'b', hours: 3, cat: 'Flow', desc: 'A banked corner that carries speed around the turn.' },
  { id: 'roller', plural: 'rollers', name: 'Roller', letter: 'r', hours: 1, cat: 'Flow', desc: 'A smooth hump to pump through.' },
  { id: 'pump', plural: 'pump track sections', name: 'Pump track section', letter: 'p', hours: 2, cat: 'Flow', desc: 'A short run of rollers and berms you ride without pedalling.' }
];
export const byId = Object.fromEntries(FEATURES.map(f => [f.id, f]));
export const SITE_PREP = 5;

export const ENVIRONMENTS = [
  { id: 'forest', name: 'Forest Jump Park', blurb: 'A woodland dirt-jump and slopestyle compound.' },
  { id: 'alpine', name: 'Alpine Freeride Zone', blurb: 'An open mountainside freeride setting.' },
  { id: 'backyard', name: 'Backyard Compound', blurb: 'A personal progression and dirt-jump park.' }
];

// Three lines down the hill, four build spots each. Coordinates are in the
// map's 800 × 520 viewBox.
export const LINES = [
  { id: 'green', name: 'Beginner line', short: 'Beginner', spots: [[170, 120], [130, 220], [180, 320], [140, 420]] },
  { id: 'blue', name: 'Intermediate line', short: 'Intermediate', spots: [[400, 110], [440, 210], [380, 310], [430, 410]] },
  { id: 'black', name: 'Expert line', short: 'Expert', spots: [[630, 120], [670, 220], [610, 320], [660, 420]] }
];
export const SPOTS = LINES.flatMap((l, li) => l.spots.map((xy, i) => ({ index: li * 4 + i, line: l.id, lineName: l.name, n: i + 1, x: xy[0], y: xy[1] })));

export const blankPark = () => ({ env: 'forest', slots: Array(SPOTS.length).fill(null), name: '', desc: '' });
export function tidyPark(p) {
  const b = blankPark();
  if (!p || typeof p !== 'object') return b;
  const slots = Array.isArray(p.slots) ? p.slots.slice(0, SPOTS.length).map(x => (byId[x] ? x : null)) : b.slots;
  while (slots.length < SPOTS.length) slots.push(null);
  return { env: ENVIRONMENTS.some(e => e.id === p.env) ? p.env : 'forest', slots, name: String(p.name || '').slice(0, 60), desc: String(p.desc || '').slice(0, 800) };
}

export function counts(park) {
  const c = Object.fromEntries(FEATURES.map(f => [f.id, 0]));
  for (const s of park.slots) if (s) c[s] += 1;
  return c;
}
export const featureTotal = park => park.slots.filter(Boolean).length;

// The build plan for a park: the terms in use (in library order), the
// expression, its substitution and its value. With nothing placed it's H = 5.
export function buildPlan(park) {
  const c = counts(park);
  const used = FEATURES.filter(f => c[f.id] > 0);
  const terms = used.map(f => ({ id: f.id, letter: f.letter, hours: f.hours, count: c[f.id], text: (f.hours === 1 ? '' : f.hours) + f.letter, sub: f.hours + '(' + c[f.id] + ')', value: f.hours * c[f.id] }));
  const total = terms.reduce((s, t) => s + t.value, SITE_PREP);
  return {
    terms, total,
    expression: 'H = ' + terms.map(t => t.text).concat(String(SITE_PREP)).join(' + '),
    substituted: 'H = ' + terms.map(t => t.sub).concat(String(SITE_PREP)).join(' + '),
    variables: terms.map(t => ({ letter: t.letter, meaning: 'number of ' + byId[t.id].plural, value: t.count }))
  };
}
// Adding k more of a feature raises H by k × its hours.
export const increase = (featureId, k) => byId[featureId].hours * k;

// The four stage landmarks that light up on the map as badges are earned.
export const BADGES = [
  { mission: 'blueprint', name: 'Variables and Expressions', landmark: 'Start tower' },
  { mission: 'plan', name: 'Evaluating Expressions', landmark: 'Tool shed' },
  { mission: 'materials', name: 'Order of Operations', landmark: 'Materials yard' },
  { mission: 'toolkit', name: 'Properties of Real Numbers', landmark: 'Finish arch' }
];

export { Frac, show };
