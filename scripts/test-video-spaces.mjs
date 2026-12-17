// Offline tests for the video spaces of the Physics course (docs/VIDEO-SPACES.md):
// the list of spaces, and the cleaning of a video file before it's uploaded.
//   node scripts/test-video-spaces.mjs
import { readFileSync, existsSync } from 'node:fs';
import { SPACES, spacesFor, spaceById } from '../learning-lab/video-spaces/spaces.js';
import { scrub, boxes } from '../learning-lab/video-spaces/mp4.js';
import { PHYSICS_COURSES } from '../content/classes/physics.mjs';

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { if (ok) pass++; else fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : '  → ' + detail}`); };
const root = new URL('../', import.meta.url), read = p => readFileSync(new URL(p, root), 'utf8');

// ---------- the spaces ----------
const units = PHYSICS_COURSES[0].units, sql = read('supabase/lesson-videos.sql');
const bare = units.filter(u => !SPACES.some(s => s.unit === u.slug)).map(u => u.slug);
check('Every Physics unit has at least one video space', units.length === 12 && bare.length === 0, bare.join(', '));
check('Space ids are unique, belong to a real unit, and fit the database’s rule', new Set(SPACES.map(s => s.id)).size === SPACES.length
  && SPACES.every(s => units.some(u => u.slug === s.unit) && /^[a-z0-9]+([.-][a-z0-9]+)*$/.test(s.id) && s.id.length <= 80) && sql.includes("'^[a-z0-9]+([.-][a-z0-9]+)*$'"));
check('Every space has a title, something to watch for and a film idea', SPACES.every(s => s.title && /\?/.test(s.watch) && s.film));
check('Topic spaces are on topics of their own unit', SPACES.filter(s => s.topic).every(s => units.find(u => u.slug === s.unit).topics.some(t => 'phys1.' + t.slug === s.topic)));
const src = {}, labSrc = id => src[id] || (src[id] = read(`learning-lab/${id}/${id}.js`) + (existsSync(new URL(`learning-lab/${id}/logic/lesson.js`, root)) ? read(`learning-lab/${id}/logic/lesson.js`) : ''));
const lost = SPACES.filter(s => s.lab && s.after && !labSrc(s.lab).includes(`'${s.after}'`)).map(s => s.id);
check('Every card a space follows is in its lab', lost.length === 0, lost.join(', '));
check('Frame by Frame has three spaces in each of its five lessons, and one in the Engineer challenge', ['frames', 'graphs', 'brakes', 'vectors', 'air'].every(r => spacesFor('frame-by-frame', r).length === 3) && spacesFor('frame-by-frame', 'engineer').length === 1);
check('Spaces are found by id', spaceById('phys1.circuits').topic === 'phys1.circuits' && spaceById('nope') === null);

// ---------- cleaning a file ----------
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
const err = b => { try { scrub(b); return 'none'; } catch (e) { return e.message; } };
check('A file that isn’t a video, a cut-short one and a sound-only one are refused', ['not-a-video', 'damaged'].includes(err(enc.encode('<!DOCTYPE html><html></html>'))) && err(make('avc1').slice(0, before - 20)) === 'damaged'
  && err(new Uint8Array(box('moov', trak('soun', 'mp4a', 0, [0])))) === 'no-picture');
const clip = new Uint8Array(readFileSync(new URL('learning-lab/newtons-laws/assets/rock-garden.mp4', root)));
check('A real clip from the site passes', scrub(clip).h264 === true);

// ---------- who may change them ----------
check('Database: everyone can watch, and only platform admins can add, change or remove (rows and files)', /for select to anon, authenticated using \(true\)/.test(sql)
  && (sql.match(/for (insert|update|delete) to authenticated[^;]*lesson_videos_can_edit\(\)/g) || []).length === 5 && !/grant (insert|update|delete)[^;]*anon/.test(sql));
console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
