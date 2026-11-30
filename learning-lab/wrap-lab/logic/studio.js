// Wrap Lab: the fictional studio. TrailSkin Studio is invented; every area
// expression is an abstract classroom model in design units, not a real
// protection template or a curved frame's true surface area. Pure; no DOM.

export const STUDIO = 'TrailSkin Studio';
export const MODEL_NOTE = 'TrailSkin Studio is fictional. Panel areas are simplified rectangular models in abstract design units: they don’t measure a real curved frame, and this isn’t a real protection template or cutting file.';
// Stage photos: the owner's own files, from real frame-protection installs
// (web-sized JPEG copies of the PNGs in the same folder). TrailSkin Studio and
// its bikes are fictional, so no photo is presented as the studio's work or
// its bike, and no brand or person is named.
const PH = '../../assets/photos/Alg1_polynomials_Factoring/';
export const PHOTO_NOTE = 'Photos from real frame-protection installs, shown for context. TrailSkin Studio and its bikes are fictional, and no real bike or brand in a photo is the studio’s.';
export const PHOTOS = {
  design: { src: PH + 'image1.jpg', w: 1400, h: 1120, alt: 'A technician sprays a mountain bike frame held in a work stand and smooths clear protective film along the top of the down tube with a pink squeegee', caption: 'A real install: every tube gets its own panel. A kit is planned panel by panel, then their areas are added up.' },
  expand: { src: PH + 'image2.jpg', w: 800, h: 800, alt: 'Close up, a blue squeegee presses wet clear film onto a green frame where the head tube meets the down tube', caption: 'Around a junction, one panel is fitted in sections, much as the area model splits a rectangle into parts.' },
  cutsheet: { src: PH + 'image3.jpg', w: 1200, h: 1200, alt: 'Two hands lay a large sheet of clear film over the down tube of a green full-suspension frame in a work stand', caption: 'Panels are cut from sheets of film. Fitting them onto as few sheets as possible is where shared factors help.' }
};
export const UNIT_NOTE = 'x is a variable design dimension in design units; the coefficients and constants keep each area in the same square design units.';
export const DOS_NOTE = 'The cut-out picture needs x > 5 so the small square fits inside; the algebra (x + 5)(x − 5) = x² − 25 works for every x.';

export const BIKES = [
  { id: 'dh', name: 'Downhill Race Bike', blurb: 'Long travel, a dual-crown fork, a big down tube and aggressive race graphics.' },
  { id: 'enduro', name: 'Enduro Bike', blurb: 'A full-suspension trail frame with a rocker link and modern geometry.' },
  { id: 'dj', name: 'Dirt Jump / Slopestyle', blurb: 'A compact hardtail with simple lines, bold colors and custom decals.' }
];
// Protection zones and their modeled panel areas (design units²).
export const ZONES = [
  { id: 'top', name: 'Top tube', area: '3x^2 + 4x + 2' },
  { id: 'down', name: 'Down tube', area: '2x^2 + 5x + 1' },
  { id: 'seat', name: 'Seat tube', area: 'x^2 + 3x + 2' },
  { id: 'stays', name: 'Seatstays', area: '2x^2 + x + 1' },
  { id: 'chain', name: 'Chainstays', area: 'x^2 + 2x + 3' },
  { id: 'fork', name: 'Fork lowers', area: '2x^2 + 2x + 2' }
];
export const PALETTES = [
  { id: 'ember', name: 'Ember', c: ['#E0632F', '#F2B35A', '#1E1E1E'] },
  { id: 'glacier', name: 'Glacier', c: ['#8EC5E0', '#ECEFE7', '#22344A'] },
  { id: 'moss', name: 'Moss', c: ['#6CC37A', '#2C5E3F', '#E8BC4E'] },
  { id: 'neon', name: 'Neon', c: ['#E84AB5', '#5AE0D2', '#16121E'] }
];
export const FINISHES = [{ id: 'gloss', name: 'Gloss' }, { id: 'matte', name: 'Matte' }];
export const PATTERNS = [{ id: 'stripes', name: 'Stripes' }, { id: 'topo', name: 'Topographic' }, { id: 'geo', name: 'Geometric' }, { id: 'plate', name: 'Number plate' }];
// The studio's stock and the batch it cuts (Stage 1).
export const STOCK = '8x^2 + 7x + 5', BATCH = '3x^2 + 2x + 1';
