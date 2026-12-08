// Frame the Line: the production models and the film concepts. Every money
// figure is a fictional classroom production credit shown in dollars, not a
// film-industry rate; the storage model is simplified (real footage use
// varies with codec, frame rate, audio and compression). Pure; no DOM.

import { Frac } from '../../lesson-kit/frac.js';

export const MONEY_NOTE = 'All costs in this lab are fictional classroom production credits shown in dollars, not real film-industry rates.';
export const STORAGE_NOTE = 'The storage model is simplified: real cameras use space at different rates depending on codec, frame rate, audio and compression.';

// Stage photos: the owner's own files, from real mountain bike film shoots.
// The studio, its films and its crew are fictional, so no photo is presented
// as this lab's production, and no rider, crew member or brand is named.
const PH = '../../assets/photos/Alg1_LinearEquations/';
export const PHOTO_NOTE = 'Photos from real mountain bike film shoots, shown for context. The studio, its films and its crew in this lab are fictional.';
// Each photo's credit: by (the photographer), source (where it's from, e.g. a
// magazine or "own photo"), permission ("used with permission", or a licence
// name), url (optional, a link to the source or licence). A credit with no
// "by" shows nothing; check-site lists the photos still waiting for one.
export const PHOTOS = {
  plan: { src: PH + 'image1.jpeg', w: 2000, h: 1334, alt: 'In thick fog, a camera operator crouches on a dirt jump filming a rider who is high in the air above it', caption: 'Every shot starts with a plan: where the camera goes, how many takes, and how many shoot days it will take.', label: 'Fog shoot',
    credit: { by: '', source: '', permission: '', url: '' } },
  budget: { src: PH + 'image3.jpeg', w: 1600, h: 900, alt: 'A helicopter with its side door open flies low beside a rider in mid-air above a dirt jump, a photographer leaning out to film', caption: 'Some shots cost far more per hour than others, like filming from a helicopter. That is a rate, the slope of a budget line.', label: 'Helicopter shoot',
    credit: { by: '', source: '', permission: '', url: '' } },
  checkpoint: { src: PH + 'image2.jpeg', w: 1600, h: 1067, alt: 'A rider flips upside down above a dirt jump while a sound recordist holds out a boom microphone and a camera operator films, with the crew watching', caption: 'Mid-shoot, the crew knows what has been spent so far, not what the first day cost: the job point-slope form was made for.', label: 'Sound and camera crew',
    credit: { by: '', source: '', permission: '', url: '' } }
};

// The budget: C(d) = 1800 + 420d for d shoot days, approved for up to 8 days.
export const BUDGET = { fixed: 1800, daily: 420, maxDays: 8 };
export const C = d => BUDGET.fixed + BUDGET.daily * d;
// Memory cards: S(h) = 600 − 40h GB free after h hours of recording (full at 15 h).
export const STORAGE = { start: 600, rate: 40 };
export const Sf = h => STORAGE.start - STORAGE.rate * h;
// Editing: E(h) = 120 + 90h credits for h editor-hours.
export const EDIT = { base: 120, rate: 90 };
export const Ef = h => EDIT.base + EDIT.rate * h;

export const CONCEPTS = [
  { id: 'desert', name: 'Utah Desert Freeride', blurb: 'Red sandstone, natural cliffs and massive freeride lines, shot at golden hour with drones overhead.', location: 'Sandstone ridges, southern Utah', rider: 'Jess Ortega',
    photo: { src: PH + 'utah-desert-freeride.jpeg', w: 1180, h: 787, alt: 'A rider flips upside down high above a red dirt ridge in the desert, with pale sandstone peaks and a stormy sky behind',
      credit: { by: '', source: '', permission: '', url: '' } } },
  { id: 'forest', name: 'British Columbia Forest Film', blurb: 'Dense evergreen forest, technical singletrack and North Shore wooden features in soft forest light.', location: 'Coastal rainforest, British Columbia', rider: 'Kai Lindqvist',
    photo: { src: PH + 'bc-forest-film.jpeg', w: 800, h: 534, alt: 'A rider in a blue jacket comes down a narrow dirt trail through dense rainforest, under branches hanging with thick green moss and ferns',
      credit: { by: '', source: '', permission: '', url: '' } } },
  { id: 'slopestyle', name: 'Slopestyle Action Film', blurb: 'Sculpted dirt jumps, wooden ramps, slow-motion tricks and FPV drone chase shots.', location: 'A purpose-built slopestyle course', rider: 'Remy Duval' }
];
// The riders are fictional characters for the story.
export const TIMELINE = [
  { id: 'pre', name: 'Pre-production', mission: 'plan' },
  { id: 'location', name: 'Location preparation', mission: 'budget' },
  { id: 'filming', name: 'Filming', mission: 'checkpoint' },
  { id: 'graphs', name: 'Dailies and planning graphs', mission: 'graph' },
  { id: 'editing', name: 'Editing', mission: 'limits' },
  { id: 'delivery', name: 'Final delivery', mission: 'direct' }
];
export const BUDGET_TABLE = [0, 1, 2, 3, 4, 5].map(d => [d, C(d)]);
// What the $1,800 up front covers (fictional), and the approved budget: the
// full eight-day shoot, C(8) = $5,160.
export const FIXED_PARTS = [['Pre-production (permits, scouting, travel)', 1100], ['Equipment reservation (camera, drone, audio)', 700]];
export const APPROVED = C(BUDGET.maxDays);
// Production functions the director's dashboard runs.
export const FUNCTIONS = [
  { id: 'C', name: 'Production cost', rule: 'C(d) = 1800 + 420d', input: 'd', inName: 'shoot days', unit: '$', b: 1800, m: 420, dom: [0, 8], say: (x, y) => `After ${x} shoot day${x === 1 ? '' : 's'}, the modeled production cost is $${y.toLocaleString('en-US')}.` },
  { id: 'S', name: 'Free storage', rule: 'S(h) = 600 − 40h', input: 'h', inName: 'recording hours', unit: 'GB', b: 600, m: -40, dom: [0, 15], say: (x, y) => `After ${x} hour${x === 1 ? '' : 's'} of recording, ${y} GB of storage is still free (a simplified model).` },
  { id: 'E', name: 'Editing cost', rule: 'E(h) = 120 + 90h', input: 'h', inName: 'editor-hours', unit: 'credits', b: 120, m: 90, dom: [0, 20], say: (x, y) => `${x} editor-hour${x === 1 ? '' : 's'} cost${x === 1 ? 's' : ''} ${y} credits in the model.` }
];
export { Frac };

// Photo credits. creditLine: the short line shown with a photo ("Photo: Jane Doe / Trail Magazine"),
// empty while the credit is blank. photoCredits: every credited photo, for the References list.
export const creditLine = c => (c && c.by ? 'Photo: ' + c.by + (c.source ? ' / ' + c.source : '') : '');
export function photoCredits() {
  const all = [...Object.values(PHOTOS).map(X => [X.label, X.credit]), ...CONCEPTS.filter(c => c.photo).map(c => [c.name, c.photo.credit])];
  return all.filter(([, c]) => c && c.by).map(([label, c]) => [label, [c.by, c.source, c.permission].filter(Boolean).join(', '), c.url || null]);
}
