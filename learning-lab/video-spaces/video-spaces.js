// Video spaces on the Physics pages (docs/VIDEO-SPACES.md). A student sees a
// space once it holds a video. A platform admin also sees the empty ones, with
// an Upload button, and can change or remove a video where it's shown.
//
// Labs: main.js passes videoSpaces('<lab id>') as the kit's `onPage` option, so
// neither the lab nor the kit knows about the site. Topic pages: any element
// with data-video-space="<space id>" is filled in (mountTopicSpaces).
//
// supabase/lesson-videos.sql decides who may change anything; this page only
// hides what would be refused.
import { el, put, clear } from '../lesson-kit/dom.js';
import { SPACES, spacesFor, spaceById } from './spaces.js';
import { scrub } from './mp4.js';

const BUCKET = 'lesson-videos', MAX = 50 * 1024 * 1024;
const COLUMNS = 'space_id,video_path,poster_path,description,credit,width,height';
const SPEEDS = [[1, '1×'], [0.5, '½×'], [0.25, '¼×']];
const cfg = () => window.MATHLETE_SUPABASE || {};
const auth = () => window.MathleteAuth || null;
const fileUrl = path => `${cfg().url}/storage/v1/object/public/${BUCKET}/${path.split('/').map(encodeURIComponent).join('/')}`;

// ---------- data: one small request per page, without the Supabase library ----------
let rows = null, editing = null;
const videos = () => rows || (rows = !cfg().url || !cfg().anonKey ? Promise.resolve(new Map())
  : fetch(`${cfg().url}/rest/v1/lesson_videos?select=${COLUMNS}`, { headers: { apikey: cfg().anonKey } })
    .then(r => (r.ok ? r.json() : [])).then(list => new Map(list.map(v => [v.space_id, v]))).catch(() => new Map()));
// Only a signed-in visitor is asked about, so students who aren't signed in cost nothing.
const canEdit = () => editing || (editing = !auth() || !auth().hasStoredSession() ? Promise.resolve(false)
  : auth().client().then(c => c.rpc('lesson_videos_can_edit')).then(r => !r.error && r.data === true).catch(() => false));

// ---------- what a student sees ----------
function player(space, v) {
  const video = el('video', { class: 'vs-video', controls: '', playsinline: '', preload: v.poster_path ? 'none' : 'metadata', src: fileUrl(v.video_path),
    poster: v.poster_path ? fileUrl(v.poster_path) : null, width: v.width, height: v.height, 'aria-label': 'Video: ' + v.description });
  if (v.width && v.height) video.style.aspectRatio = v.width + ' / ' + v.height;
  const speeds = SPEEDS.map(([rate, label]) => el('button', { type: 'button', class: 'vs-speed', 'aria-pressed': String(rate === 1),
    onclick: () => { video.defaultPlaybackRate = video.playbackRate = rate; speeds.forEach((b, i) => b.setAttribute('aria-pressed', String(SPEEDS[i][0] === rate))); } }, label));
  return [
    el('p', { class: 'vs-kicker' }, 'On the trail'), el('h2', { class: 'vs-title' }, space.title), el('p', { class: 'vs-watch' }, el('b', null, 'Watch for: '), space.watch),
    el('figure', { class: 'vs-figure' + (v.height > v.width ? ' vs-figure--tall' : '') }, video,
      el('figcaption', null, el('div', { class: 'vs-speeds', role: 'group', 'aria-label': 'Playback speed' }, el('span', { 'aria-hidden': 'true' }, 'Speed'), speeds),
        v.credit ? el('p', { class: 'vs-small' }, 'Video: ' + v.credit) : null,
        el('details', { class: 'vs-small' }, el('summary', null, 'What the clip shows'), el('p', null, v.description)),
        space.lab ? el('p', { class: 'vs-small' }, 'This is a real clip. The lesson’s numbers are its own classroom numbers, not measurements of this ride.') : null))];
}

// ---------- the admin's form ----------
const PROBLEMS = {
  'not-a-video': 'That file isn’t an MP4 or MOV video. Export it as an MP4 and try again.',
  damaged: 'That video file looks incomplete. Export it again and try the new copy.',
  'no-picture': 'That file has no picture in it, only sound or data.',
  unplayable: 'This browser couldn’t open that video. Export it as an H.264 MP4 and try again.',
  codec: 'That video uses a format some students’ computers can’t play (iPhones record it by default). Export it as H.264: in QuickTime Player, File → Export As → 1080p.',
  size: 'That video is over 50 MB. Trim it to the few seconds that matter, or export it at 1080p or 720p.'
};

// Size and a still picture, from the cleaned file itself.
function inspect(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob), video = el('video', { playsinline: '', preload: 'auto' });
    const done = (fn, x) => { clearTimeout(timer); URL.revokeObjectURL(url); video.removeAttribute('src'); fn(x); };
    const timer = setTimeout(() => done(reject, new Error('unplayable')), 20000);
    video.muted = true;
    video.onerror = () => done(reject, new Error('unplayable'));
    video.onloadeddata = () => { video.onloadeddata = null; video.currentTime = Math.min(video.duration * 0.25 || 0, 10); };
    video.onseeked = () => {
      const w = video.videoWidth, h = video.videoHeight; if (!w || !h) { done(reject, new Error('unplayable')); return; }
      const k = Math.min(1, 1280 / Math.max(w, h)), canvas = el('canvas', { width: Math.round(w * k), height: Math.round(h * k) });
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(poster => done(resolve, { width: w, height: h, poster }), 'image/jpeg', 0.82);
    };
    video.src = url;
  });
}

async function prepare(file) {
  if (file.size > MAX) throw new Error('size');
  const bytes = new Uint8Array(await file.arrayBuffer()), info = scrub(bytes);
  if (!info.h264) throw new Error('codec');
  const blob = new Blob([bytes], { type: 'video/mp4' });
  return { blob, ...(await inspect(blob)) };
}

const must = r => { if (r.error) throw new Error(r.error.message || 'Something went wrong.'); return r.data; };

// New files are stored before the space points at them, and the old ones go last,
// so a failure on the way never leaves students with a broken video.
async function save(space, old, file, details, say) {
  const c = await auth().client(), store = c.storage.from(BUCKET), added = [];
  let row = { space_id: space.id, ...details };
  try {
    if (file) {
      say('Checking the video…');
      const ready = await prepare(file), base = `${space.id}/${Date.now()}`;
      const put1 = async (path, body, contentType) => { must(await store.upload(path, body, { contentType, cacheControl: '31536000', upsert: false })); added.push(path); return path; };
      say(`Uploading ${(ready.blob.size / 1048576).toFixed(1)} MB. Keep this page open…`);
      row = { ...row, video_path: await put1(base + '.mp4', ready.blob, 'video/mp4'), poster_path: ready.poster ? await put1(base + '.jpg', ready.poster, 'image/jpeg') : null, width: ready.width, height: ready.height };
    } else row = { ...old, ...row };
    must(await c.from('lesson_videos').upsert(row));
  } catch (e) {
    if (added.length) await store.remove(added).catch(() => {});
    throw e;
  }
  if (file && old) await store.remove([old.video_path, old.poster_path].filter(Boolean)).catch(() => {});
  return row;
}
async function removeVideo(old) {
  const c = await auth().client();
  must(await c.from('lesson_videos').delete().eq('space_id', old.space_id));
  await c.storage.from(BUCKET).remove([old.video_path, old.poster_path].filter(Boolean)).catch(() => {});
}

function form(space, v, close, saved) {
  const key = space.id.replace(/\./g, '-');
  const file = el('input', { type: 'file', id: key + '-file', accept: 'video/mp4,video/quicktime,.mp4,.mov,.m4v' });
  const desc = el('textarea', { id: key + '-desc', rows: '2', maxlength: '400' }), credit = el('input', { type: 'text', id: key + '-credit', maxlength: '120' });
  if (v) { desc.value = v.description; credit.value = v.credit || ''; }
  const ok = el('input', { type: 'checkbox', id: key + '-ok' }), status = el('p', { class: 'vs-status', role: 'status' });
  const send = el('button', { type: 'submit', class: 'vs-btn vs-btn--main' }, v ? 'Save' : 'Upload'), cancel = el('button', { type: 'button', class: 'vs-btn', onclick: close }, 'Cancel');
  const field = (input, label, help) => el('div', { class: 'vs-field' }, el('label', { for: input.id }, label), input, help ? el('p', { class: 'vs-small' }, help) : null);
  const f = el('form', { class: 'vs-form', novalidate: '', onsubmit: async e => {
    e.preventDefault();
    const say = t => { status.textContent = t; }, picked = file.files[0] || null;
    if (!picked && !v) { say('Choose a video first.'); file.focus(); return; }
    if (!desc.value.trim()) { say('Say what the clip shows, for students who can’t see it.'); desc.focus(); return; }
    if (picked && !ok.checked) { say('Tick the box to confirm you may publish this clip.'); ok.focus(); return; }
    [send, cancel, file].forEach(x => { x.disabled = true; });
    try { saved(await save(space, v, picked, { description: desc.value.trim(), credit: credit.value.trim() || null }, say)); }
    catch (err) { say(PROBLEMS[err.message] || 'That didn’t work: ' + err.message); [send, cancel, file].forEach(x => { x.disabled = false; }); }
  } },
    field(file, v ? 'New video (leave empty to keep this one)' : 'Video file', 'MP4 or MOV, up to 50 MB. 10 to 20 seconds is plenty. The filming location is removed before it uploads.'),
    field(desc, 'What the clip shows', 'One or two sentences, for students who can’t see it.'),
    field(credit, 'Credit (optional)', 'The rider or the person who filmed it, as they’d like to be named.'),
    el('div', { class: 'vs-check' }, ok, el('label', { for: ok.id }, 'I may publish this clip: I filmed it or have permission, and the riders in it (or a parent, for anyone under 18) have agreed.')),
    el('div', { class: 'vs-actions' }, send, cancel), status);
  return f;
}

// ---------- one space ----------
const cards = new Map();   // a space's card is kept, so redrawing the page doesn't lose a half-filled form
function card(space) {
  if (cards.has(space.id)) return cards.get(space.id);
  const box = el('section', { class: 'vs', 'data-video': space.id, 'aria-label': 'Video: ' + space.title, hidden: '' });
  cards.set(space.id, box);
  Promise.all([videos(), canEdit()]).then(([map, admin]) => {
    const draw = open => {
      const v = map.get(space.id) || null;
      box.hidden = !v && !admin;
      box.classList.toggle('vs--empty', !v);
      if (box.hidden) { clear(box); return; }
      const saved = row => { map.set(space.id, row); draw(); };
      const tools = !admin ? null : open ? el('div', { class: 'vs-admin' }, el('p', { class: 'vs-small' }, el('b', null, 'Film idea: '), space.film), form(space, v, () => draw(), saved))
        : el('div', { class: 'vs-admin' }, v ? null : el('p', { class: 'vs-small' }, el('b', null, 'Film idea: '), space.film),
          el('div', { class: 'vs-actions' }, el('button', { type: 'button', class: 'vs-btn' + (v ? '' : ' vs-btn--main'), onclick: () => { draw(true); box.querySelector('input').focus(); } }, v ? 'Change video' : 'Upload a video'),
            v ? el('button', { type: 'button', class: 'vs-btn', onclick: async e => {
              if (!window.confirm('Remove this video? The file is deleted and can’t be recovered from here.')) return;
              const b = e.currentTarget; b.disabled = true;
              try { await removeVideo(v); map.delete(space.id); draw(); } catch (err) { b.disabled = false; window.alert('The video wasn’t removed: ' + err.message); }
            } }, 'Remove') : null));
      put(box, v ? player(space, v) : [el('p', { class: 'vs-kicker' }, 'Empty video space · only you can see this'), el('h2', { class: 'vs-title' }, space.title),
        el('p', { class: 'vs-watch' }, el('b', null, 'Students will be asked: '), space.watch)], tools);
    };
    draw();
  });
  return box;
}

// For a lab: the kit calls this after it draws a page.
export const videoSpaces = labId => ({ route, main }) => {
  for (const s of [...spacesFor(labId, route)].reverse()) {
    const at = (s.after && main.querySelector('#' + s.after)) || main.querySelector('header');
    if (at) at.after(card(s));
  }
};
// For a topic page.
export function mountTopicSpaces(doc = document) {
  doc.querySelectorAll('[data-video-space]').forEach(n => { const s = spaceById(n.getAttribute('data-video-space')); if (s) n.appendChild(card(s)); });
}
export { SPACES };
