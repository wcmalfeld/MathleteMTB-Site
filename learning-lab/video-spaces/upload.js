// The admin's upload form for a media space (docs/MEDIA-SPACES.md). Loaded only when a
// platform admin opens it, so students never download it.
//
// Videos: MP4 or MOV, H.264, up to 50 MB. mp4.js blanks the filming place, the phone's
// details and any metadata track before the file is sent.
// Photos: JPEG, PNG or WebP, up to 10 MB. Every photo is redrawn on a canvas (which turns
// it the right way up and keeps only the pixels), made at most 2000 px on its long edge,
// then checked byte by byte by photo.js, so no EXIF, GPS, XMP or comment is ever sent.
import { el } from '../lesson-kit/dom.js';
import { scrub } from './mp4.js';
import { sniff, strip, hasMetadata } from './photo.js';
import { BUCKET } from './video-spaces.js';

const MAX_VIDEO = 50 * 1024 * 1024, MAX_PHOTO = 10 * 1024 * 1024, LONG_EDGE = 2000;
const auth = () => window.MathleteAuth || null;

const PROBLEMS = {
  'not-a-video': 'That file isn’t a video or a photo this page can use. Choose an MP4 or MOV video, or a JPEG, PNG or WebP photo.',
  'not-a-photo': 'That photo couldn’t be read. Save it as a JPEG and try again.',
  damaged: 'That file looks incomplete. Export it again and try the new copy.',
  'no-picture': 'That file has no picture in it, only sound or data.',
  unplayable: 'This browser couldn’t open that video. Export it as an H.264 MP4 and try again.',
  undecodable: 'This browser couldn’t open that photo (iPhones’ HEIC photos are one kind). Export it as a JPEG and try again.',
  codec: 'That video uses a format some students’ computers can’t play (iPhones record it by default). Export it as H.264: in QuickTime Player, File → Export As → 1080p.',
  size: 'That video is over 50 MB. Trim it to the few seconds that matter, or export it at 1080p or 720p.',
  'photo-size': 'That photo is over 10 MB. Export a smaller copy (2000 pixels on the long side is plenty) and try again.',
  metadata: 'The photo still carried hidden details after cleaning, so it wasn’t sent. Export it as a new JPEG and try again.'
};

// ---------- videos ----------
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
async function prepareVideo(file, bytes) {
  if (file.size > MAX_VIDEO) throw new Error('size');
  const info = scrub(bytes);
  if (!info.h264) throw new Error('codec');
  const blob = new Blob([bytes], { type: 'video/mp4' });
  return { kind: 'video', ext: 'mp4', type: 'video/mp4', blob, ...(await inspect(blob)) };
}

// ---------- photos ----------
const toBlob = (canvas, type, q) => new Promise(res => canvas.toBlob(res, type, q));
async function prepareMedia(file) {
  const bytes = new Uint8Array(await file.arrayBuffer()), kind = sniff(bytes);
  if (!kind) return prepareVideo(file, bytes);
  if (file.size > MAX_PHOTO) throw new Error('photo-size');
  let pic;
  try { pic = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { throw new Error('undecodable'); }
  const k = Math.min(1, LONG_EDGE / Math.max(pic.width, pic.height)), w = Math.round(pic.width * k), h = Math.round(pic.height * k);
  const canvas = el('canvas', { width: w, height: h }), g = canvas.getContext('2d');
  // A PNG (a diagram or a screenshot) stays a PNG; everything else becomes a JPEG on white.
  let type = kind === 'png' ? 'image/png' : 'image/jpeg';
  if (type === 'image/jpeg') { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); }
  g.imageSmoothingQuality = 'high';
  g.drawImage(pic, 0, 0, w, h);
  if (pic.close) pic.close();
  let out = await toBlob(canvas, type, 0.86);
  if (out && type === 'image/png' && out.size > MAX_PHOTO) { g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); type = 'image/jpeg'; out = await toBlob(canvas, type, 0.86); }
  if (!out) throw new Error('undecodable');
  const clean = strip(new Uint8Array(await out.arrayBuffer())).bytes;
  if (hasMetadata(clean)) throw new Error('metadata');
  return { kind: 'photo', ext: type === 'image/png' ? 'png' : 'jpg', type, blob: new Blob([clean], { type }), width: w, height: h, poster: null };
}

// ---------- saving ----------
const must = r => { if (r.error) throw new Error(r.error.message || 'Something went wrong.'); return r.data; };

// New files are stored before the space points at them, and the old ones go last,
// so a failure on the way never leaves students with a broken photo or video.
async function save(space, old, file, details, say) {
  const c = await auth().client(), store = c.storage.from(BUCKET), added = [];
  let row = { space_id: space.id, ...details };
  try {
    if (file) {
      say('Checking the file…');
      const ready = await prepareMedia(file), base = `${space.id}/${Date.now()}`;
      const put1 = async (path, body, contentType) => { must(await store.upload(path, body, { contentType, cacheControl: '31536000', upsert: false })); added.push(path); return path; };
      say(`Uploading ${(ready.blob.size / 1048576).toFixed(1)} MB. Keep this page open…`);
      row = { ...row, media_type: ready.kind, video_path: await put1(base + '.' + ready.ext, ready.blob, ready.type),
        poster_path: ready.poster ? await put1(base + '.jpg', ready.poster, 'image/jpeg') : null, width: ready.width, height: ready.height };
    } else row = { ...old, ...row };
    must(await c.from('lesson_videos').upsert(row));
  } catch (e) {
    if (added.length) await store.remove(added).catch(() => {});
    throw e;
  }
  if (file && old) await store.remove([old.video_path, old.poster_path].filter(Boolean)).catch(() => {});
  return row;
}
export async function remove(old) {
  const c = await auth().client();
  must(await c.from('lesson_videos').delete().eq('space_id', old.space_id));
  await c.storage.from(BUCKET).remove([old.video_path, old.poster_path].filter(Boolean)).catch(() => {});
}

// ---------- the form ----------
export function form(space, v, close, saved) {
  const key = 'vs-' + space.id.replace(/\./g, '-');
  const file = el('input', { type: 'file', id: key + '-file', accept: 'video/mp4,video/quicktime,.mp4,.mov,.m4v,image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp' });
  const desc = el('textarea', { id: key + '-desc', rows: '2', maxlength: '400' }), credit = el('input', { type: 'text', id: key + '-credit', maxlength: '120' });
  if (v) { desc.value = v.description; credit.value = v.credit || ''; }
  const ok = el('input', { type: 'checkbox', id: key + '-ok' }), status = el('p', { class: 'vs-status', role: 'status' });
  const send = el('button', { type: 'submit', class: 'vs-btn vs-btn--main' }, v ? 'Save' : 'Upload'), cancel = el('button', { type: 'button', class: 'vs-btn', onclick: close }, 'Cancel');
  const field = (input, label, help) => el('div', { class: 'vs-field' }, el('label', { for: input.id }, label), input, help ? el('p', { class: 'vs-small' }, help) : null);
  return el('form', { class: 'vs-form', novalidate: '', onsubmit: async e => {
    e.preventDefault();
    const say = t => { status.textContent = t; }, picked = file.files[0] || null;
    if (!picked && !v) { say('Choose a photo or a video first.'); file.focus(); return; }
    if (!desc.value.trim()) { say('Say what it shows, for students who can’t see it.'); desc.focus(); return; }
    if (picked && !ok.checked) { say('Tick the box to confirm you may publish this.'); ok.focus(); return; }
    [send, cancel, file].forEach(x => { x.disabled = true; });
    try { saved(await save(space, v, picked, { description: desc.value.trim(), credit: credit.value.trim() || null }, say)); }
    catch (err) { say(PROBLEMS[err.message] || 'That didn’t work: ' + err.message); [send, cancel, file].forEach(x => { x.disabled = false; }); }
  } },
    field(file, v ? 'New photo or video (leave empty to keep this one)' : 'Photo or video file',
      'A photo (JPEG, PNG or WebP, up to 10 MB) or a video (MP4 or MOV, H.264, up to 50 MB; 10 to 20 seconds is plenty). The location and the camera’s details are removed before it uploads, and big photos are made 2000 pixels on the long side.'),
    field(desc, 'What it shows', 'One or two sentences, for students who can’t see it. Students see it as the photo’s caption.'),
    field(credit, 'Credit (optional)', 'The rider, or the person who took it, as they’d like to be named.'),
    el('div', { class: 'vs-check' }, ok, el('label', { for: ok.id }, 'I may publish this: I took it or have permission, and every person who can be recognized in it (or a parent, for anyone under 18) has agreed to it being on a public website.')),
    el('div', { class: 'vs-actions' }, send, cancel), status);
}
