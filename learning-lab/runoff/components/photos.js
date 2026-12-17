// Runoff's photos: real trails and a real crew (owner 2026-12-16; a change from
// the "no photos" choice at Gate A). None shows the lab's fictional crew or
// trail, so every caption says where it is, and none is used for a
// measurement. All are credited under References (board.credits). Licences
// checked on each photo's source page, 2026-12-16. The files were resized and
// stripped of their metadata; resized CC BY-SA photos keep the same licence.

import { photoFigure } from '../../lesson-kit/missions.js';

const DIR = '../../../assets/photos/Geometry/runoff/';
const src = f => new URL(DIR + f, import.meta.url).href;

export const PHOTO_NOTE = 'The photos show real trails and a real crew, resized. None is this lab’s fictional crew or trail, and no number in the lab is measured from a photo.';

export const PHOTOS = {
  bench: { file: 'bench-cut.jpg', w: 1200, h: 800,
    alt: 'A new trail cut into a steep hillside: a bank of bare, stony soil rises on the right, the flat dirt tread runs away from the camera, and the valley drops off on the left.',
    caption: 'A real bench cut, at the Mountain of the Rogue trails in Oregon. The bare bank on the right is where builders dug into the hill. Picture one straight slice across the trail: the missing dirt is close to a triangle.',
    credit: ['Lesson 1: a bench cut', '“Mountain of the Rogue Trail System”, Bureau of Land Management, Oregon and Washington, public domain', 'https://commons.wikimedia.org/wiki/File:Mountain_of_the_Rogue_Trail_System_(33074285515).jpg'] },
  jumps: { file: 'dirt-jumps.jpg', w: 1200, h: 800,
    alt: 'Large mounds of orange dirt shaped into bike jumps, several with fabric sheets over their takeoffs, with grass and yellow flowering shrubs in front.',
    caption: 'Dirt jumps at Stromlo Forest Park in Canberra, Australia. Every one is a pile of dirt somebody had to move and shape. Which solid would you use to estimate the volume of the big one in the middle?',
    credit: ['Lesson 3: dirt jumps', '“Stromlo Forest Park” by Bidgee, CC BY-SA 3.0 AU, resized', 'https://commons.wikimedia.org/wiki/File:Stromlo_Forest_Park.jpg'] },
  crew: { file: 'crew-shaping-turn.jpg', w: 1200, h: 800,
    alt: 'Three trail workers in blue helmets rake and scrape a wide new turn of loose brown dirt on a forested hillside, with dust in the air.',
    caption: 'An Idaho Conservation Corps crew shapes a new mountain-bike trail at Bogus Basin, Idaho. A turn like this isn’t one simple solid. To estimate its dirt, you’d split it into shapes you know, then add or subtract.',
    credit: ['Lesson 4: shaping a turn', 'US Forest Service, Intermountain Region, public domain', 'https://commons.wikimedia.org/wiki/File:Idaho_Conservation_Crew_Building_a_Mountain_Bike_Flow_Trail_at_the_Bogus_Basin_Ski_Resort_on_the_Sawtooth_National_Forest_Credit-_US_Forest_Service_(29251618645).jpg'] },
  berm: { file: 'berm-back.jpg', w: 1200, h: 900,
    alt: 'The back of a banked bike turn in a green forest: a wall of stacked branches, propped up by poles, holding a thick layer of soil on top.',
    caption: 'The back of a berm at a trail park in Erfurt, Germany: stacked branches hold up the soil, and riders turn on the far side. Picture a straight slice from back to front. What would the cross section look like?',
    credit: ['Lesson 5: the back of a berm', 'Photo of a berm in Erfurt by Kai Kemmann, CC BY-SA 4.0, resized', 'https://commons.wikimedia.org/wiki/File:R%C3%BCckseite_einer_aus_%C3%84sten_und_Erde_gebauten_Steilkurve,_MTB_Erfurt-Trailpark_%22Tannenw%C3%A4ldchen%22,_Am_Tannenw%C3%A4ldchen,_99097_Erfurt.jpg'] }
};

export const photo = id => { const P = PHOTOS[id]; return photoFigure({ src: src(P.file), alt: P.alt, width: P.w, height: P.h, caption: P.caption, cls: 'ro-photo' }); };
export const photoCredits = () => Object.values(PHOTOS).map(P => P.credit);
