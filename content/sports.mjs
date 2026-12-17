// ============================================================
// SPORTS: the one list of Mathlete's sports (data only).
// product-specs/multiSportPlatform.md, D7.
//
// A sport is a lens on the shared courses, not a separate course: the
// units, topics and skill ids in content/classes/ are the same for every
// sport. A sport adds its own activities (activities.mjs `sport`), its own
// topic hooks (curriculum.mjs `{ mtb, ski }`) and its own course copy
// (a course's `sports` block).
//
// Fields:
//   id          permanent; used in activity `sport`, hook keys, the catalog
//               (`sport.<id>`) and js/lab-categories.js
//   name        what the sport is called
//   brand       the product name students see
//   status      'available' | 'coming_soon'
//   home        the sport's home path from the site root ('' is the root)
//   hookHeading the heading over a topic's hook for this sport
//   hookLabel   the label for the hook in the knowledge base
//   catalog     the description in the resource catalog
//   courses     the Classes courses this sport offers, by course id: the
//               default sport offers them all (null); another sport gets
//               its own pages at <home>classes/ for the ones listed
//               (scripts/build-classes.mjs, spec D3 and D8), listed in
//               this order
//
// Order matters: the first sport is the default (activities without a
// `sport`, hooks given as a plain string, course copy at the top level of
// the existing pages).
// ============================================================

export const SPORTS = [
  { id: 'mtb', name: 'Mountain Biking', brand: 'Mathlete MTB', status: 'available', home: '',
    hookHeading: 'The mountain biking connection', hookLabel: 'MTB hook',
    catalog: 'Math and physics through trails, jumps, bikes and racing.', courses: null },
  { id: 'ski', name: 'Skiing', brand: 'Mathlete Ski', status: 'available', home: 'ski/',
    hookHeading: 'The skiing connection', hookLabel: 'Ski hook',
    catalog: 'Math and physics on the mountain: slopes, snow, speed and air.', courses: ['phys1', 'alg1', 'alg2', 'geo', 'precalc'] },
  { id: 'surf', name: 'Surfing', brand: 'Mathlete Surf', status: 'coming_soon', home: null,
    hookHeading: 'The surfing connection', hookLabel: 'Surf hook',
    catalog: 'Waves, tides and boards.', courses: [] },
  { id: 'climb', name: 'Climbing', brand: 'Mathlete Climb', status: 'coming_soon', home: null,
    hookHeading: 'The climbing connection', hookLabel: 'Climb hook',
    catalog: 'Angles, forces and routes on the wall.', courses: [] }
];

export const DEFAULT_SPORT = SPORTS[0].id;
export const SPORT_IDS = SPORTS.map(s => s.id);
export const sportById = id => SPORTS.find(s => s.id === id) || null;

// The course fields a sport may override (a course's `sports.<id>` block).
export const SPORT_COPY_FIELDS = ['card', 'description', 'intro', 'cover', 'art'];
