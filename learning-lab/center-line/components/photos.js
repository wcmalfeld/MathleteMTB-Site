// Center Line's photos: two real steel frames being built in a real workshop,
// shown for context. Neither is a Fennwick Cycle Works frame (the shop is
// fictional), so every caption says what the photo really shows, and both are
// credited under References (board.credits). No bike or tool brand shows (B5).
// Both are CC BY 4.0 (licence checked on each photo's Wikimedia Commons page,
// 2026-12-16). The files were resized and re-saved for the web, which strips
// their location data.

import { photoFigure } from '../../lesson-kit/missions.js';

const DIR = '../../../assets/photos/Geometry/center-line/';
const src = f => new URL(DIR + f, import.meta.url).href;

export const PHOTO_NOTE = 'The two photos show real steel frames being built in a real workshop, for context, resized for the web, and are credited under References. Neither is one of the shop’s frames, which are fictional.';

export const PHOTOS = {
  jig: { file: 'center-line-frame-jig.jpg', w: 1200, h: 900, cls: 'cl-photo',
    alt: 'A bare steel bicycle frame, its joints freshly brazed, clamped upright in a frame builder’s steel jig. The jig’s arms hold the head tube, the seat tube and a long tube running back to a clamp at the rear, with a welding table and tools behind.',
    caption: 'A real frame in a builder’s jig. The jig holds every tube on the frame’s center plane while the joints are brazed, so the left side comes out matching the right: the center line this lesson proves.',
    credit: ['Lesson 3: a steel frame in a builder’s jig', '4300streetcar, CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Partially-completed_steel_bicycle_frame_in_jig.jpg'] },
  frame: { file: 'center-line-bare-frame.jpg', w: 1200, h: 900, cls: 'cl-photo',
    alt: 'A bare, unpainted steel bicycle frame lying on a concrete workshop floor, with brass at its joints. From the bottom of the frame, two thin chainstays reach back side by side, splayed apart toward their dropouts.',
    caption: 'A real frame part-way through building, before its seatstays are fitted. The two chainstays are mirror images: the same length, at the same angle, one each side of the frame’s center line.',
    credit: ['Lesson 4: a part-built steel frame', '4300streetcar, CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Partially-completed_steel_bicycle_frame.jpg'] }
};

export const photo = id => { const P = PHOTOS[id]; return photoFigure({ src: src(P.file), alt: P.alt, width: P.w, height: P.h, caption: P.caption, cls: P.cls }); };
export const photoCredits = () => Object.values(PHOTOS).map(P => P.credit);
