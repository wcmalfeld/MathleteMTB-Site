// The lesson's photos: five real downhill racers (owner 2026-12-16), one for
// each idea, placed with { t: 'visual', id: 'photo-…' } in logic/lesson.js.
// The credit sits under each caption, as this lesson has no references list.
// Nothing in the lesson is calculated from a photo. Licences checked on
// Wikimedia Commons, 2026-12-16. The files were resized and stripped of their
// metadata; resized CC BY-SA photos keep the same licence.

import { el } from '../../lesson-kit/dom.js';

const DIR = '../../../assets/photos/Physics/newtons-laws/', COMMONS = 'https://commons.wikimedia.org/wiki/File:';

export const PHOTOS = {
  'photo-corner': { file: 'rut-corner.jpg', w: 1200, h: 800,
    alt: 'A downhill racer leans a blue bike hard into a rutted corner in the woods, dirt flying from the rear tire.',
    caption: 'A racer at the 2017 All Japan Championships. Turning changes the direction of the velocity, so it takes a force. Here the ground pushes the tires toward the inside of the turn, through the tires’ grip and the wall of the rut.',
    credit: 'Photo: Sumpu, CC BY-SA 4.0, resized', page: '2017AllJapanMTBChampionshipsKushimaYuki.jpg' },
  'photo-roots': { file: 'root-drop.jpg', w: 1200, h: 800,
    alt: 'A downhill racer on a red bike rides off a ledge of tree roots, front wheel dropping, seen from the side.',
    caption: 'A racer rolling off a root ledge at the 2024 World Cup in Loudenvielle, France. The trail drops away and gravity pulls the bike down, but it keeps moving forward: no large force is pushing it backward.',
    credit: 'Photo: Hugo LUC, CC BY-SA 4.0, resized', page: 'Gavin_Tomlinson_during_UCI_MTB_world_cup_in_Loudenvielle_2024.jpg' },
  'photo-start': { file: 'start-gate.jpg', w: 1200, h: 800,
    alt: 'A downhill racer in a white jersey with rainbow stripes rides away from a wooden start hut on an open hillside.',
    caption: 'Out of the start hut at the 2017 World Cup in Fort William, Scotland. Every run begins at rest, so the first thing a racer needs is a net force down the track. The bigger it is for the same mass, the quicker the speed builds.',
    credit: 'Photo: Wikichops, CC BY-SA 4.0, resized', page: 'Danny_Hart_UCI_World_Cup_Fort_William_2017_starting_gate.jpg' },
  'photo-dirt': { file: 'tires-throw-dirt.jpg', w: 1200, h: 800,
    alt: 'A downhill racer comes straight toward the camera with clouds of dirt flying up behind the tires.',
    caption: 'The 2025 World Cup in Loudenvielle. The tires push on the loose dirt, and some of it flies. At every moment the dirt pushes back on the tires just as hard, in the opposite direction.',
    credit: 'Photo: Hugo LUC, CC BY-SA 4.0, resized', page: 'Evan_Medcalf_during_UCI_MTB_world_cup_in_Loudenvielle_2025.jpg' },
  'photo-steep': { file: 'steep-slope.jpg', w: 1200, h: 800,
    alt: 'A downhill racer in red, seen from above, rides down a steep, stony slope with the rider’s shadow sharp on the ground.',
    caption: 'A steep section at the 2024 World Cup in Loudenvielle. Going down, the same split works for the rider: mg sin θ now pulls the bike down the trail, the way it’s going, and mg cos θ presses it into the ground.',
    credit: 'Photo: Hugo LUC, CC BY-SA 4.0, resized', page: 'Jacob_Dickson_during_UCI_MTB_world_cup_in_Loudenvielle_2024.jpg' }
};

// The inside of the kit's figure for a visual block: the photo, its caption and its credit.
export function photo(id) {
  const P = PHOTOS[id];
  return [el('img', { class: 'nl-photo', src: new URL(DIR + P.file, import.meta.url).href, alt: P.alt, width: P.w, height: P.h, loading: 'lazy', decoding: 'async' }),
    el('figcaption', { class: 'ls-small nl-photo-cap' }, P.caption, ' ', el('a', { href: COMMONS + P.page, target: '_blank', rel: 'noopener' }, P.credit, el('span', { class: 'ls-sr' }, ' (opens in a new tab)')))];
}
