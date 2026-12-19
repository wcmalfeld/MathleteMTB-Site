// Offline tests for the photo and video spaces (docs/MEDIA-SPACES.md): where they are,
// their ids and words, and the cleaning of a video or a photo before it's uploaded.
//   node scripts/test-video-spaces.mjs
import { readFileSync, existsSync } from 'node:fs';
import { SPACES, LAB_SPACES, LAB_FILES, TOPIC_SPACES, spacesFor, spaceById, slotHtml, inSentence } from '../learning-lab/video-spaces/spaces.js';
import { PAGE_SPACES } from '../learning-lab/video-spaces/pages.js';
import { scrub, boxes } from '../learning-lab/video-spaces/mp4.js';
import { sniff, stripJpeg, stripPng, strip, hasMetadata } from '../learning-lab/video-spaces/photo.js';
import { PHYSICS_COURSES } from '../content/classes/physics.mjs';
import { liveLabs, expectedRoutes, pageSlots, generatedPages } from './media-spaces-coverage.mjs';
import { render as renderPages, targets } from './build-media-spaces.mjs';

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { if (ok) pass++; else fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : '  → ' + detail}`); };
const root = new URL('../', import.meta.url), read = p => readFileSync(new URL(p, root), 'utf8');
const ID = /^[a-z0-9]+([.-][a-z0-9]+)*$/, sql = read('supabase/lesson-videos.sql');

// ---------- every lab: its opening page and every lesson ----------
const labs = await liveLabs(), missing = [], extra = [], wrongSport = [];
for (const a of labs) {
  const f = LAB_FILES.find(x => x.lab === a.id);
  if (!f) { missing.push(a.id + ' (no file)'); continue; }
  if (f.sport !== (a.sport || 'mtb')) wrongSport.push(a.id);
  const want = await expectedRoutes(a.id), have = new Set(f.spaces.map(s => s.route));
  want.filter(r => !have.has(r)).forEach(r => missing.push(`${a.id}#${r}`));
  [...have].filter(r => !want.includes(r)).forEach(r => extra.push(`${a.id}#${r}`));
}
check(`Every live lab (${labs.length}) has a space on its opening page and on every lesson`, labs.length >= 47 && missing.length === 0, missing.join(', '));
check('No lab space sits on a page the lab doesn’t have', extra.length === 0, extra.join(', '));
check('Each lab’s file names its own lab and sport, and no file is for a lab that isn’t live', wrongSport.length === 0 && LAB_FILES.every(f => labs.some(a => a.id === f.lab)), wrongSport.join(', '));

// ---------- ids: unique everywhere, the database's format, and permanent ----------
const slots = pageSlots([...generatedPages(), ...new Set(targets().map(t => t.file))]);
const all = [...SPACES.map(s => s.id), ...PAGE_SPACES.map(s => s.id), ...slots.filter(s => !SPACES.some(x => x.id === s.id) && !PAGE_SPACES.some(x => x.id === s.id)).map(s => s.id)];
const dup = all.filter((x, i) => all.indexOf(x) !== i);
const onePage = slots.map(s => s.id).filter((x, i, a) => a.indexOf(x) !== i);
check(`Space ids are unique across labs and pages (${all.length}), and each page space is on one page only`, dup.length === 0 && onePage.length === 0, [...dup, ...onePage].slice(0, 8).join(', '));
check('Every id fits the database’s rule (lowercase, dots and dashes, at most 80 characters)', all.every(i => ID.test(i) && i.length <= 80) && sql.includes("'^[a-z0-9]+([.-][a-z0-9]+)*$'"), all.filter(i => !ID.test(i) || i.length > 80).join(', '));
check('Lab ids are <lab>.<route>.<n>', LAB_SPACES.every(s => s.id === `${s.lab}.${s.route}.${s.n}` && Number.isInteger(s.n) && s.n >= 1));
// The spaces from before photos (2026-12-16 to 2026-12-18) keep their ids: a file is stored under each.
const FIRST = { 'intro-to-physics': 'what-is-physics.1 four-ideas.1 investigating.1', 'frame-by-frame': 'frames.1 frames.2 frames.3 graphs.1 graphs.2 graphs.3 brakes.1 brakes.2 brakes.3 vectors.1 vectors.2 vectors.3 air.1 air.2 air.3 engineer.1',
  'landing-zone': 'trap.1 graphs.1 inrun.1 arrows.1 zones.1 challenge.1', 'newtons-laws': 'forces.1 second-law.1 third-law.1 fbd.1', 'speed-without-pedals': 'work.1 energy.1 ledger.1 climb.1',
  'two-bodies': 'momentum.1 landing.1 pull.1 box.1', 'speed-by-design': 'circle.1 grip.1 berm.1 crest.1 mars.1', 'assist-mode': 'spin.1 torque.1 loop.1 balance.1 inertia.1',
  'spin-theory': 'spin.1 torque.1 drive.1 balance.1 inertia.1', float: 'air.1 blade.1 line.1 squeeze.1', 'glacier-to-valley': 'gate.1 squeeze.1 lift.1 fork.1',
  'hot-rotor': 'readout.1 stop.1 cool.1 cold.1 oneway.1', 'good-vibrations': 'bounce.1 bumps.1 spokes.1 buzz.1',
  phys1: 'electric-charge-and-field ohms-law circuits electrical-power magnetism-and-induction electromagnetic-waves experimental-design models-and-limits engineering-design capstone' };
const first = Object.entries(FIRST).flatMap(([k, v]) => v.split(' ').map(x => k + '.' + x)), live = new Set(all);
check(`The ${first.length} first spaces keep their ids`, first.length === 79 && first.every(i => live.has(i)), first.filter(i => !live.has(i)).join(', '));

// ---------- words ----------
const words = [...SPACES, ...PAGE_SPACES, ...slots];
const bad = words.filter(s => !s.title || s.title.length > 90 || !/\?/.test(s.watch) || !s.film);
check('Every space has a title, a question for students and a film or photo idea', bad.length === 0, bad.slice(0, 5).map(s => s.id).join(', '));
const media = LAB_SPACES.filter(s => !first.includes(s.id) && /\b(video|photo|clip)\b/i.test(s.watch));
check('New lab questions fit a photo or a video alike', media.length === 0, media.map(s => s.id).join(', '));
check('Every Physics unit has at least one space', PHYSICS_COURSES[0].units.every(u => SPACES.some(s => s.unit === u.slug)));
check('Topic spaces are on topics of their own unit', TOPIC_SPACES.every(s => PHYSICS_COURSES[0].units.find(u => u.slug === s.unit).topics.some(t => 'phys1.' + t.slug === s.topic)));
const src = {}, labSrc = id => src[id] || (src[id] = read(`learning-lab/${id}/${id}.js`) + (existsSync(new URL(`learning-lab/${id}/logic/lesson.js`, root)) ? read(`learning-lab/${id}/logic/lesson.js`) : ''));
const lost = LAB_SPACES.filter(s => s.after && !labSrc(s.lab).includes(`'${s.after}'`)).map(s => s.id);
check('Every card a space follows is in its lab', lost.length === 0, lost.join(', '));
check('Frame by Frame keeps three spaces in each of its five lessons, one in the Engineer challenge and one on its opening page', ['frames', 'graphs', 'brakes', 'vectors', 'air'].every(r => spacesFor('frame-by-frame', r).length === 3) && spacesFor('frame-by-frame', 'engineer').length === 1 && spacesFor('frame-by-frame', 'start').length === 1);
check('Spaces are found by id', spaceById('phys1.circuits').topic === 'phys1.circuits' && spaceById('wrap-lab.start.1').lab === 'wrap-lab' && spaceById('nope') === null);
check('Titles go into sentences in lower case, keeping names', inSentence('Slope and Rate of Change') === 'slope and rate of change' && inSentence('Forces and Newton’s Laws') === 'forces and Newton’s laws' && inSentence('Pythagorean Theorem') === 'Pythagorean theorem');
const h = slotHtml({ id: 'a.b', title: 'Tom & "Jerry" <b>', watch: 'Why?', film: 'x' });
check('A page space’s words are escaped in its attributes', h.includes('data-vs-title="Tom &amp; &quot;Jerry&quot; &lt;b&gt;"') && !h.includes('<b>'));

// ---------- the pages ----------
const fresh = renderPages(), stale = Object.entries(fresh).filter(([f, html]) => read(f) !== html).map(([f]) => f);
check('Home, About, Our Story, Jump Lab and Gear Ratio Lab have their spaces, up to date (node scripts/build-media-spaces.mjs)', stale.length === 0 && PAGE_SPACES.length >= 7, stale.join(', '));
const tc = generatedPages().filter(f => f.startsWith('teacher-curriculum/') && f.split('/').length === 4 && read(f).includes('data-lesson-plan'));
const tcBare = tc.filter(f => !slots.some(s => s.file === f && s.id.startsWith('tc.')));
check(`Every published Teacher Curriculum lesson page has a space (${tc.length})`, tc.length > 0 && tcBare.length === 0, tcBare.slice(0, 5).join(', '));
const leak = slots.filter(s => s.id.startsWith('tc.')).filter(s => /answer|worked|=\s*-?\d/i.test(s.watch + s.film));
check('Teacher Curriculum spaces carry no answers', leak.length === 0, leak.map(s => s.id).join(', '));

// ---------- cleaning a video ----------
const enc = new TextEncoder(), u32 = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255], str = s => [...enc.encode(s)];
const box = (type, ...parts) => { const body = parts.flat(); return [...u32(body.length + 8), ...str(type), ...body]; };
const PLACE = '+46.1234-007.5678/', LOG = 'GPS5 46.1234 7.5678';
const trak = (kind, codec, offset, sizes, extra = []) => box('trak', box('tkhd', u32(0)), extra, box('mdia', box('hdlr', u32(0), u32(0), str(kind), u32(0)), box('minf', box('stbl',
  box('stsd', u32(0), u32(1), u32(16), str(codec), u32(0), u32(0)), box('stsc', u32(0), u32(1), u32(1), u32(sizes.length), u32(1)),
  box('stsz', u32(0), u32(0), u32(sizes.length), sizes.flatMap(u32)), box('stco', u32(0), u32(1), u32(offset))))));
const make = codec => {
  const ftyp = box('ftyp', str('qt  '), u32(0)), picture = str('PICTUREDATA!'), log = str(LOG), at = ftyp.length + 8;
  return new Uint8Array([...ftyp, ...box('mdat', picture, log), ...box('moov', box('mvhd', u32(0)), trak('vide', codec, at, [picture.length], box('udta', str(PLACE))), trak('meta', 'gpmd', at + picture.length, [4, log.length - 4]),
    box('udta', str(PLACE)), box('meta', str('com.apple.quicktime.location.ISO6709' + PLACE)))]);
};
const text = b => Buffer.from(b).toString('latin1');
const a = make('avc1'), before = a.length, got = scrub(a);
check('An H.264 file is recognized, and an iPhone’s HEVC one is told apart', got.h264 && got.codec === 'avc1' && scrub(make('hvc1')).h264 === false);
check('The filming place is gone from everywhere it’s written: the file, the track, and a camera’s GPS log', text(make('avc1')).includes(PLACE) && text(make('avc1')).includes(LOG) && !/46\.1234|location|GPS5/.test(text(a)), text(a));
check('The picture and the file’s layout are untouched', a.length === before && text(a).includes('PICTUREDATA!') && boxes(a).map(x => x.type).join() === 'ftyp,mdat,moov' && got.removed === 4);
const err = (fn, b) => { try { fn(b); return 'none'; } catch (e) { return e.message; } };
check('A file that isn’t a video, a cut-short one and a sound-only one are refused', ['not-a-video', 'damaged'].includes(err(scrub, enc.encode('<!DOCTYPE html><html></html>'))) && err(scrub, make('avc1').slice(0, before - 20)) === 'damaged'
  && err(scrub, new Uint8Array(box('moov', trak('soun', 'mp4a', 0, [0])))) === 'no-picture');
check('A real clip from the site passes', scrub(new Uint8Array(readFileSync(new URL('learning-lab/newtons-laws/assets/rock-garden.mp4', root)))).h264 === true);

// ---------- cleaning a photo ----------
// A real JPEG from the site with a phone's EXIF (GPS), XMP, IPTC, a comment and an MPF thumbnail put back in.
const seg = (marker, body) => [0xFF, marker, ((body.length + 2) >> 8) & 255, (body.length + 2) & 255, ...body];
const GPS = 'GPSLatitude 46/1 7/1 3456/100 N GPSLongitude 7/1 34/1 1234/100 E iPhone 15 Pro';
const exif = seg(0xE1, [...str('Exif\0\0MM\0*\0\0\0\b'), ...str(GPS)]), xmp = seg(0xE1, str('http://ns.adobe.com/xap/1.0/\0<x:xmpmeta><exif:GPSLatitude>46,7.5N</exif:GPSLatitude></x:xmpmeta>'));
const iptc = seg(0xED, str('Photoshop 3.0\x008BIM City: Somewhere')), com = seg(0xFE, str('Taken at 46.1234 N')), mpf = seg(0xE2, str('MPF\0 thumbnail with GPS 46.1234'));
const icc = seg(0xE2, str('ICC_PROFILE\0\x01\x01 colour data'));
const real = new Uint8Array(readFileSync(new URL('assets/photos/jump-dream-sizing-up.jpg', root))), base = stripJpeg(real).bytes;
const dirty = new Uint8Array([0xFF, 0xD8, ...exif, ...xmp, ...icc, ...iptc, ...com, ...mpf, ...base.subarray(2)]);
check('Photos are told apart by their bytes: JPEG, PNG, WebP, and not a photo', sniff(real) === 'jpeg' && sniff(new Uint8Array([0x89, ...str('PNG\r\n\x1a\n')])) === 'png' && sniff(new Uint8Array(str('RIFF\0\0\0\0WEBPVP8 '))) === 'webp' && sniff(enc.encode('<html>')) === null);
const clean = stripJpeg(dirty);
check('A JPEG loses its EXIF, GPS, XMP, IPTC, comment and thumbnail', /46\.1234|GPSLatitude|iPhone|xap|Photoshop|MPF/.test(text(dirty)) && !/46\.1234|GPSLatitude|iPhone|xap|Photoshop|MPF/.test(text(clean.bytes)) && clean.removed === 5, String(clean.removed));
check('…and keeps its colour profile and every byte of the picture', text(clean.bytes).includes('ICC_PROFILE') && Buffer.compare(Buffer.from(stripJpeg(clean.bytes).bytes), Buffer.from(clean.bytes)) === 0
  && Buffer.from(clean.bytes).subarray(clean.bytes.length - 50000).equals(Buffer.from(real).subarray(real.length - 50000)) && clean.bytes[0] === 0xFF && clean.bytes[1] === 0xD8);
check('The last look before an upload spots a photo that still carries metadata, and passes a clean one', hasMetadata(dirty) && !hasMetadata(clean.bytes));
check('A cut-short JPEG is refused', err(stripJpeg, dirty.slice(0, 40)) === 'damaged');
// A PNG with text, EXIF and time chunks.
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = b => { let c = 0xFFFFFFFF; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (type, body) => [...u32(body.length), ...str(type), ...body, ...u32(crc([...str(type), ...body]))];
const pngHead = [0x89, ...str('PNG\r\n\x1a\n')], ihdr = chunk('IHDR', [...u32(1), ...u32(1), 8, 2, 0, 0, 0]), idat = chunk('IDAT', [120, 1, 1, 4, 0, 251, 255, 0, 0, 0, 0, 1]), iend = chunk('IEND', []);
const png = new Uint8Array([...pngHead, ...ihdr, ...chunk('tEXt', str('Location\x00' + '46.1234 N')), ...chunk('eXIf', str('MM\0*' + GPS)), ...chunk('tIME', [7, 234, 12, 18, 10, 0, 0]), ...idat, ...iend]);
const pngClean = stripPng(png);
check('A PNG loses its text, EXIF and time, and keeps its picture chunks whole', !/46\.1234|GPS|Location/.test(text(pngClean.bytes)) && pngClean.removed === 3
  && Buffer.from(pngClean.bytes).equals(Buffer.from([...pngHead, ...ihdr, ...idat, ...iend])) && strip(png).removed === 3 && hasMetadata(png) && !hasMetadata(pngClean.bytes));

// ---------- the page stays light; who may change things ----------
const core = read('learning-lab/video-spaces/video-spaces.js'), up = read('learning-lab/video-spaces/upload.js');
check('Students’ pages never load the cleaning code or the list of every space (only an admin’s form does)', !/^import[^;]*(mp4|photo|upload|spaces)\.js/m.test(core) && /import\('\.\/upload\.js'\)/.test(core) && /import\(`\.\/labs\/\$\{labId\}\.js`\)/.test(core));
check('One request per page, for that page’s spaces only', (core.match(/fetch\(/g) || []).length === 1 && /space_id=in\./.test(core));
check('Photos are redrawn, cut to 2000 px, cleaned and checked before upload; videos are cleaned; neither builds HTML from strings', /createImageBitmap/.test(up) && /LONG_EDGE = 2000/.test(up) && /strip\(/.test(up) && /hasMetadata\(clean\)/.test(up) && /info = scrub\(bytes\)/.test(up)
  && /MAX_PHOTO = 10 \* 1024 \* 1024/.test(up) && !/innerHTML|insertAdjacentHTML/.test(core + up));
check('The publish box asks about every recognizable person, and a parent for anyone under 18', /every person who can be recognized/.test(up) && /under 18/.test(up));
check('Database: everyone can see, only platform admins can add, change or remove (rows and files)', /for select to anon, authenticated using \(true\)/.test(sql)
  && (sql.match(/for (insert|update|delete) to authenticated[^;]*lesson_videos_can_edit\(\)/g) || []).length === 5 && !/grant (insert|update|delete)[^;]*anon/.test(sql));
check('Database: each row says photo or video, and the bucket takes JPEG, PNG and WebP photos', /add column if not exists media_type text not null default 'video'/.test(sql) && /check \(media_type in \('video', 'photo'\)\)/.test(sql)
  && /grant insert \(space_id, media_type/.test(sql) && /array\['video\/mp4', 'image\/jpeg', 'image\/png', 'image\/webp'\]/.test(sql));
console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
