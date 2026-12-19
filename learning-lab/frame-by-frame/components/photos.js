// Frame by Frame's photos: real riders and a real jump line, one set per lesson
// (owner 2026-12-16; a change from the spec's B5, "No photos"). Lessons 1, 3 and 5
// re-picked from a second pack on 2026-12-18 (owner: "find the best photos for
// this unit and implement them"). None is
// Copperline Bike Park or Clip 01, which are fictional, so every caption says
// what the photo shows and none is used for a measurement. All are credited
// under References (board.credits). Licences checked on each photo's source page,
// 2026-12-16 and 2026-12-18. The files were cropped (spectators and sponsor banners left out),
// resized and stripped of their metadata. The crops of CC BY-SA photos are
// shared under the same licence.

import { photoFigure } from '../../lesson-kit/missions.js';

const DIR = '../../../assets/photos/Physics/frame-by-frame/';
const src = f => new URL(DIR + f, import.meta.url).href;

export const PHOTO_NOTE = 'The photos show real riders and real places, cropped and resized. None is Copperline Bike Park or Clip 01, which are fictional, and no number in this lab is measured from a photo.';

export const PHOTOS = {
  sequence: { file: 'jump-sequence.jpg', w: 1000, h: 667,
    alt: 'One rider shown twice over a forest dirt jump, from a camera that did not move: once just after the lip, once further along the arc, with two bikes and a backpack lying in the foreground.',
    caption: 'One rider, two moments, one camera that stayed still. Because the trees and the jump don’t move between the two shots, you can see exactly how far the rider went. A clip is a long row of pictures like this: find what changed from one frame to the next, and you know how the rider moved.',
    credit: ['Lesson 1: one rider, two moments', '“Freeride jump sequence” by bjoern.gramm, CC BY 2.0, resized', 'https://www.flickr.com/photos/40881767@N00/2521922849'] },
  line: { file: 'jump-line.jpg', w: 1200, h: 675,
    alt: 'A line of large dirt jumps with no riders, seen from a grassy hillside: one takeoff and landing after another, with snowy mountains behind.',
    caption: 'A real jump line, built for slopestyle riding. Follow it with your finger: where would a rider speed up, slow down or be in the air? Each stretch is a different piece of a velocity–time graph.',
    credit: ['Lesson 2: a jump line', '“Crankworx Innsbruck” by Simon Legner (User:simon04), CC BY-SA 4.0, cropped', 'https://commons.wikimedia.org/wiki/File:Crankworx_Innsbruck_(IMG_20210501_173103).jpg'] },
  brake: { file: 'braking-turn.jpg', w: 1200, h: 800,
    alt: 'A downhill racer in a full-face helmet and race number 52 leans into a dirt turn on an alpine course, dust spraying from the rear tire as the bike slows.',
    caption: 'A World Cup downhill racer scrubbing off speed into a dirt turn, with dust spraying from the rear tire. While the bike slows, its velocity points forward along the track, and the part of its acceleration along the track points backward.',
    credit: ['Lesson 3: scrubbing speed into a turn', '“Gonçalo Bandeira during UCI MTB world cup in Loudenvielle 2025” by Hugo LUC, CC BY-SA 4.0, resized', 'https://commons.wikimedia.org/wiki/File:Gon%C3%A7alo_Bandeira_during_UCI_MTB_world_cup_in_Loudenvielle_2025.jpg'] },
  takeoff: { file: 'takeoff-silhouette.jpg', w: 1280, h: 720,
    alt: 'A downhill racer, nearly a silhouette against a deep blue sky, leaves a wooden lip with the front wheel higher than the rear.',
    caption: 'A rider leaving a wooden lip. At takeoff the velocity is one arrow, pointing forward and up. In this lesson you split an arrow like it into an across part and an up part.',
    credit: ['Lesson 4: leaving the lip', '“Jump” by _morgado, CC BY 2.0, cropped', 'https://commons.wikimedia.org/wiki/File:Jump_-_SCT_Sporting_Club_de_Travancinha_-_Seia_(53948093879).jpg'] },
  gap: { file: 'double-jump.jpg', w: 1200, h: 800,
    alt: 'Side on in a tall pine forest, a rider in a full-face helmet flies between a stacked-log takeoff and a wooden landing deck in a trail park.',
    caption: 'A whole jump in one shot: the log takeoff, the rider in the air, and the wooden landing. Trace the path you think the rider follows from lip to landing, and mark its highest point.',
    credit: ['Lesson 5: takeoff to landing', '“Airmen develop strong friendships through mountain biking” by Senior Airman Chanceler Nardone, U.S. Air Force, public domain, cropped', 'https://commons.wikimedia.org/wiki/File:Airmen_develop_strong_friendships_through_mountain_biking_(6765235).jpg'] }
};

export const photo = (id, cls = 'fbf-photo') => { const P = PHOTOS[id]; return photoFigure({ src: src(P.file), alt: P.alt, width: P.w, height: P.h, caption: P.caption, cls }); };
export const photoCredits = () => Object.values(PHOTOS).map(P => P.credit);
