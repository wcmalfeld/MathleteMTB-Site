// Frame by Frame's photos: real riders and a real jump line, one set per lesson
// (owner 2026-12-16; a change from the spec's B5, "No photos"). None is
// Copperline Bike Park or Clip 01, which are fictional, so every caption says
// what the photo shows and none is used for a measurement. All are credited
// under References (board.credits). Licences checked on each photo's source page,
// 2026-12-16. The files were cropped (spectators and sponsor banners left out),
// resized and stripped of their metadata. The crops of CC BY-SA photos are
// shared under the same licence.

import { el } from '../../lesson-kit/dom.js';
import { photoFigure } from '../../lesson-kit/missions.js';

const DIR = '../../../assets/photos/Physics/frame-by-frame/';
const src = f => new URL(DIR + f, import.meta.url).href;

export const PHOTO_NOTE = 'The photos show real riders and real places, cropped and resized. None is Copperline Bike Park or Clip 01, which are fictional, and no number in this lab is measured from a photo.';

export const PHOTOS = {
  cornerA: { file: 'corner-frame-a.jpg', w: 600, h: 683,
    alt: 'A downhill racer in a full-face helmet leans out of a loose corner with one foot down, a cloud of dust hanging behind the bike.',
    credit: ['Lesson 1: a racer leaving a corner, first photo', '“Sequence #3” by Luigi Mengato, CC BY 2.0, cropped', 'https://www.flickr.com/photos/21993122@N05/6072863722'] },
  cornerB: { file: 'corner-frame-b.jpg', w: 600, h: 683,
    alt: 'The same racer a moment later, upright on the bike at the top of the grassy bump, with the dust now further behind.',
    credit: ['Lesson 1: the same racer, second photo', '“Sequence #5” by Luigi Mengato, CC BY 2.0, cropped', 'https://www.flickr.com/photos/21993122@N05/6072341963'] },
  line: { file: 'jump-line.jpg', w: 1200, h: 675,
    alt: 'A line of large dirt jumps with no riders, seen from a grassy hillside: one takeoff and landing after another, with snowy mountains behind.',
    caption: 'A real jump line, built for slopestyle riding. Follow it with your finger: where would a rider speed up, slow down or be in the air? Each stretch is a different piece of a velocity–time graph.',
    credit: ['Lesson 2: a jump line', '“Crankworx Innsbruck” by Simon Legner (User:simon04), CC BY-SA 4.0, cropped', 'https://commons.wikimedia.org/wiki/File:Crankworx_Innsbruck_(IMG_20210501_173103).jpg'] },
  brake: { file: 'front-wheel-stop.jpg', w: 1200, h: 900,
    alt: 'A racer in bright yellow kit balances a downhill bike on its front wheel, side on, the rear wheel lifted high above the pavement.',
    caption: 'An experienced racer with the rear wheel off the ground. Hard front braking can do this. While a bike slows down, its velocity points forward and its acceleration points backward. Don’t try this one: it’s also how riders go over the bars.',
    credit: ['Lesson 3: up on the front wheel', '“Rear wheel hop” by _morgado, CC BY 2.0, cropped', 'https://commons.wikimedia.org/wiki/File:Rear_wheel_hop_(53950482254).jpg'] },
  takeoff: { file: 'takeoff-silhouette.jpg', w: 1280, h: 720,
    alt: 'A downhill racer, nearly a silhouette against a deep blue sky, leaves a wooden lip with the front wheel higher than the rear.',
    caption: 'A rider leaving a wooden lip. At takeoff the velocity is one arrow, pointing forward and up. In this lesson you split an arrow like it into an across part and an up part.',
    credit: ['Lesson 4: leaving the lip', '“Jump” by _morgado, CC BY 2.0, cropped', 'https://commons.wikimedia.org/wiki/File:Jump_-_SCT_Sporting_Club_de_Travancinha_-_Seia_(53948093879).jpg'] },
  gap: { file: 'gap-side-on.jpg', w: 1280, h: 879,
    alt: 'A slopestyle rider high in the air, side on, between a tall curved takeoff on the right and the top of the landing on the left, with clouds behind.',
    caption: 'A whole jump, side on: the takeoff at the right, the rider over the gap, the top of the landing at the left. Trace the path you think the rider follows, and mark its highest point.',
    credit: ['Lesson 5: across the gap', '“2017-07 Natural Games Slopestyle 05” by Antoine Lamielle, CC BY-SA 4.0, cropped', 'https://commons.wikimedia.org/wiki/File:2017-07_Natural_Games_Slopestyle_05.jpg'] }
};

export const photo = (id, cls = 'fbf-photo') => { const P = PHOTOS[id]; return photoFigure({ src: src(P.file), alt: P.alt, width: P.w, height: P.h, caption: P.caption, cls }); };
export const cornerPair = () => el('figure', { class: 'ms-photo fbf-pair' },
  el('div', { class: 'fbf-pair-row' }, photo('cornerA', ''), photo('cornerB', '')),
  el('figcaption', { class: 'ls-small' }, 'Two photos of one racer, a moment apart. A clip is a long row of pictures like these: find what changed from one to the next, and you know how the rider moved. The camera turned between the two, so the background shifted as well. That’s why a clip is easiest to measure when the camera stays still.'));
export const photoCredits = () => Object.values(PHOTOS).map(P => P.credit);
