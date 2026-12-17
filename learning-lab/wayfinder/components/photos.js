// Wayfinder's photos: real trails and signs from other places, shown for context.
// None of them is the Basin Loop (fictional), so every caption says where the
// photo is from, and every photo is credited under References (board.credits).
// All six are free to reuse: public domain or Creative Commons with credit
// (licences checked on each photo's own page, 2026-12-16). The files were
// re-saved for the web, which strips their location data; the map board is
// cropped above its emergency phone numbers.

import { photoFigure } from '../../lesson-kit/missions.js';

const DIR = '../../../assets/photos/Geometry/wayfinder/';
const src = f => new URL(DIR + f, import.meta.url).href;

export const PHOTO_NOTE = 'The photos show real trails and signs in other places, for context, and are credited under References. None of them is the Basin Loop, which is fictional.';

export const PHOTOS = {
  opening: { file: 'wayfinder-sandy-ridge.jpg', w: 1024, h: 709, hero: true,
    alt: 'A mountain biker in a red jersey and green helmet takes off from a small drop on a dirt singletrack through tall, mossy forest trees.',
    caption: 'Singletrack at Sandy Ridge, Oregon, a real trail system on public land. The Basin Loop you sign in this lab is fictional.',
    credit: ['Opening: Sandy Ridge Trails, Oregon', 'Bureau of Land Management (mypubliclands), CC BY 2.0', 'https://www.flickr.com/photos/91981596@N06/20707231319'] },
  trailhead: { file: 'wayfinder-trailhead-post.jpg', w: 1000, h: 852, cls: 'wf-photo',
    alt: 'A wooden post beside a dirt trail in sagebrush hills, carrying a five-sided TRAIL HEAD sign with an up arrow, and below it six square signs with symbols for trail users, including a bike, a motorbike and a horse.',
    caption: 'A real trailhead post at Hartman Rocks, Colorado: a five-sided TRAIL HEAD sign above six square symbol signs.',
    credit: ['Lesson 1: trailhead post, Hartman Rocks, Colorado', 'Jeffrey Beall, CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Jack%27s_Trail_trailhead_at_Hartman_Rocks.JPG'] },
  crossing: { file: 'wayfinder-trail-crossing.jpg', w: 768, h: 1024, cls: 'wf-photo wf-photo--tall',
    alt: 'A black rectangular sign with white letters reading TRAIL CROSSING, on a post beside a road under a blue sky.',
    caption: 'A real rectangular TRAIL CROSSING sign at The Ridge, Alabama.',
    credit: ['Lesson 3: TRAIL CROSSING sign, Alabama', 'LakeMartinVoice, CC BY 2.0', 'https://www.flickr.com/photos/23994900@N02/39372102905'] },
  stop: { file: 'wayfinder-stop-gate.jpg', w: 1024, h: 683, cls: 'wf-photo',
    alt: 'A red octagonal STOP sign mounted on a brown metal swing gate across a paved trail, with snow on the ground and bare trees behind.',
    caption: 'A real STOP sign on a trail gate at McKenzie Trails Park, Red Deer, Alberta.',
    credit: ['Lesson 4: STOP sign on a trail gate, Alberta', 'kevinmklerks, CC BY 2.0', 'https://www.flickr.com/photos/95381024@N04/53551152367'] },
  courtesy: { file: 'wayfinder-trail-courtesy.jpg', w: 1023, h: 753, cls: 'wf-photo',
    alt: 'A white point-down triangular sign on a wooden post beside a gravel trail, reading TRAIL COURTESY YIELD TO, with arrows showing that cyclists yield to hikers and horses, and hikers yield to horses.',
    caption: 'A real trail-courtesy sign (Virginia State Parks) in the point-down triangle that YIELD signs use: bikes yield to hikers and horses, and hikers yield to horses.',
    credit: ['Lesson 4: trail-courtesy sign, Virginia', 'Virginia State Parks staff, CC BY 2.0', 'https://www.flickr.com/photos/37922399@N05/8741190883'] },
  map: { file: 'wayfinder-map-board.jpg', w: 1200, h: 650, cls: 'wf-photo',
    alt: 'A weathered wooden kiosk with a shingle roof in open sagebrush country, holding a trail map board titled Egan Crest Trail System with routes lettered A to D and a You Are Here box, with a dirt road behind.',
    caption: 'A real trailhead map board for the Egan Crest Trail System, Nevada, with its routes lettered A to D. The Basin Loop’s map in this lab is fictional.',
    credit: ['Lesson 5: trailhead map board, Nevada', 'BLM Nevada, public domain', 'https://commons.wikimedia.org/wiki/File:Egan_Crest_Trail_System_Sign_(54100268222).jpg'] }
};

export const photo = id => { const P = PHOTOS[id]; return photoFigure({ src: src(P.file), alt: P.alt, width: P.w, height: P.h, hero: P.hero, caption: P.caption, cls: P.cls }); };
export const photoCredits = () => Object.values(PHOTOS).map(P => P.credit);
