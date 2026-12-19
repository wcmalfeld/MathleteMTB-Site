// Media spaces (docs/MEDIA-SPACES.md): places where the owner uploads a photo or a
// short video. A student sees a space once it holds something. A platform admin also
// sees the empty ones, with an Upload button, and can change or remove what's there.
// (The folder, the table and the bucket keep their first name, "video": renaming them
// would only risk the live data.)
//
// Labs: main.js passes videoSpaces('<lab id>') as the kit's `onPage` option, so
// neither the lab nor the kit knows about the site. The lab's spaces are in
// labs/<lab id>.js, loaded on its own. Pages: any element with
// data-video-space="<id>" and its words in data-vs-* is filled in (mountPageSpaces).
//
// Cheap for students: one small request per page, only for that page's spaces, and the
// photo and video cleaning code (upload.js) loads only when an admin opens the form.
// supabase/lesson-videos.sql decides who may change anything; this page only hides
// what would be refused.
import { el, put, clear } from '../lesson-kit/dom.js';

export const BUCKET = 'lesson-videos';
const COLUMNS = 'space_id,media_type,video_path,poster_path,description,credit,width,height';
const SPEEDS = [[1, '1×'], [0.5, '½×'], [0.25, '¼×']];
const cfg = () => window.MATHLETE_SUPABASE || {};
const auth = () => window.MathleteAuth || null;
export const fileUrl = path => `${cfg().url}/storage/v1/object/public/${BUCKET}/${path.split('/').map(encodeURIComponent).join('/')}`;
const isPhoto = v => v.media_type === 'photo';

// ---------- data: one request per page, for that page's spaces, without the Supabase library ----------
let rows = null, editing = null;
const media = ids => rows || (rows = !cfg().url || !cfg().anonKey || !ids.length ? Promise.resolve(new Map())
  : fetch(`${cfg().url}/rest/v1/lesson_videos?select=${COLUMNS}&space_id=in.(${ids.map(i => encodeURIComponent('"' + i + '"')).join(',')})`, { headers: { apikey: cfg().anonKey } })
    .then(r => (r.ok ? r.json() : [])).then(list => new Map(list.map(v => [v.space_id, v]))).catch(() => new Map()));
// Only a signed-in visitor is asked about, so students who aren't signed in cost nothing.
const canEdit = () => editing || (editing = !auth() || !auth().hasStoredSession() ? Promise.resolve(false)
  : auth().client().then(c => c.rpc('lesson_videos_can_edit')).then(r => !r.error && r.data === true).catch(() => false));
const tools = () => import('./upload.js');

// ---------- what a student sees ----------
const kicker = space => space.kicker || (space.sport === 'ski' ? 'On the mountain' : 'On the trail');
function shown(space, v) {
  const photo = isPhoto(v), size = v.width && v.height ? { width: v.width, height: v.height } : {};
  const head = [el('p', { class: 'vs-kicker' }, kicker(space)), el('h2', { class: 'vs-title' }, space.title),
    space.watch ? el('p', { class: 'vs-watch' }, el('b', null, photo ? 'Look for: ' : 'Watch for: '), space.watch) : null];
  const real = space.lab ? el('p', { class: 'vs-small' }, `This is a real ${photo ? 'photo' : 'clip'}. The lesson’s numbers are its own classroom numbers, not measurements of this ${photo ? 'scene' : 'ride'}.`) : null;
  const credit = v.credit ? el('p', { class: 'vs-small' }, (photo ? 'Photo: ' : 'Video: ') + v.credit) : null;
  const tall = v.height > v.width ? ' vs-figure--tall' : '';
  if (photo) return [...head, el('figure', { class: 'vs-figure' + tall },
    el('img', { class: 'vs-photo', src: fileUrl(v.video_path), alt: v.description, loading: 'lazy', decoding: 'async', ...size }),
    el('figcaption', null, el('p', { class: 'vs-caption' }, v.description), credit, real))];
  const video = el('video', { class: 'vs-video', controls: '', playsinline: '', preload: v.poster_path ? 'none' : 'metadata', src: fileUrl(v.video_path),
    poster: v.poster_path ? fileUrl(v.poster_path) : null, ...size, 'aria-label': 'Video: ' + v.description });
  if (v.width && v.height) video.style.aspectRatio = v.width + ' / ' + v.height;
  const speeds = SPEEDS.map(([rate, label]) => el('button', { type: 'button', class: 'vs-speed', 'aria-pressed': String(rate === 1),
    onclick: () => { video.defaultPlaybackRate = video.playbackRate = rate; speeds.forEach((b, i) => b.setAttribute('aria-pressed', String(SPEEDS[i][0] === rate))); } }, label));
  return [...head, el('figure', { class: 'vs-figure' + tall }, video,
    el('figcaption', null, el('div', { class: 'vs-speeds', role: 'group', 'aria-label': 'Playback speed' }, el('span', { 'aria-hidden': 'true' }, 'Speed'), speeds),
      credit, el('details', { class: 'vs-small' }, el('summary', null, 'What the clip shows'), el('p', null, v.description)), real))];
}

// ---------- one space ----------
const cards = new Map();   // a space's card is kept, so redrawing the page doesn't lose a half-filled form
function card(space, ids) {
  if (cards.has(space.id)) return cards.get(space.id);
  const box = el('section', { class: 'vs', 'data-video': space.id, 'aria-label': 'Photo or video: ' + space.title, hidden: '' });
  cards.set(space.id, box);
  Promise.all([media(ids), canEdit()]).then(([map, admin]) => {
    const idea = () => el('p', { class: 'vs-small' }, el('b', null, 'Film or photo idea: '), space.film);
    const draw = open => {
      const v = map.get(space.id) || null;
      box.hidden = !v && !admin;
      box.classList.toggle('vs--empty', !v);
      if (box.hidden) { clear(box); return; }
      const saved = row => { map.set(space.id, row); draw(); };
      const what = v ? (isPhoto(v) ? 'photo' : 'video') : null;
      const admin_ = !admin ? null : open ? el('div', { class: 'vs-admin' }, space.film ? idea() : null, open)
        : el('div', { class: 'vs-admin' }, v || !space.film ? null : idea(),
          el('div', { class: 'vs-actions' }, el('button', { type: 'button', class: 'vs-btn' + (v ? '' : ' vs-btn--main'), onclick: async e => {
            const b = e.currentTarget; b.disabled = true;
            try { const t = await tools(); draw(t.form(space, v, () => draw(), saved)); const i = box.querySelector('input'); if (i) i.focus(); }
            catch (err) { b.disabled = false; window.alert('The upload form didn’t load: ' + err.message); }
          } }, v ? 'Change ' + what : 'Upload a photo or video'),
            v ? el('button', { type: 'button', class: 'vs-btn', onclick: async e => {
              if (!window.confirm(`Remove this ${what}? The file is deleted and can’t be recovered from here.`)) return;
              const b = e.currentTarget; b.disabled = true;
              try { await (await tools()).remove(v); map.delete(space.id); draw(); } catch (err) { b.disabled = false; window.alert(`The ${what} wasn’t removed: ` + err.message); }
            } }, 'Remove') : null));
      put(box, v ? shown(space, v) : [el('p', { class: 'vs-kicker' }, 'Empty photo or video space · only admins can see this'), el('h2', { class: 'vs-title' }, space.title),
        space.watch ? el('p', { class: 'vs-watch' }, el('b', null, 'Students will be asked: '), space.watch) : null], admin_);
    };
    draw();
  });
  return box;
}

// For a lab: the kit calls this after it draws a page. The lab's spaces load once, beside the lab.
export const videoSpaces = labId => {
  const list = import(`./labs/${labId}.js`).then(m => m.default.spaces.map(s => ({ ...s, id: `${labId}.${s.route}.${s.n}`, lab: labId, sport: m.default.sport })))
    .catch(() => []);
  let drawn = 0;
  return ({ route, main }) => {
    const now = ++drawn;
    list.then(all => {
      if (now !== drawn) return;   // the student has already moved on
      const ids = all.map(s => s.id);
      for (const s of all.filter(x => x.route === route).reverse()) {
        const at = (s.after && main.querySelector('#' + s.after)) || main.querySelector('header');
        if (at) at.after(card(s, ids)); else (main.firstElementChild || main).appendChild(card(s, ids));
      }
    });
  };
};

// For a site page (Classes, home, About, Our Story, Teacher Curriculum).
export function mountPageSpaces(doc = document) {
  const nodes = [...doc.querySelectorAll('[data-video-space]')], ids = nodes.map(n => n.getAttribute('data-video-space'));
  const sport = doc.body && doc.body.getAttribute('data-sport');
  nodes.forEach(n => n.appendChild(card({ id: n.getAttribute('data-video-space'), title: n.getAttribute('data-vs-title') || 'Photo or video',
    watch: n.getAttribute('data-vs-watch') || '', film: n.getAttribute('data-vs-film') || '', kicker: n.getAttribute('data-vs-kicker') || null, lab: n.getAttribute('data-vs-lab') || null,
    sport: n.getAttribute('data-vs-sport') || sport || 'mtb' }, ids)));
}
