#!/usr/bin/env node
// Download the pack's chosen photos (pack.json) at full size, into the pack folder.
//
//   node download_images.mjs <pack-dir> [--retry-failed]
//
// Reads <pack-dir>/pack.json and the candidates it names (research/candidates.json),
// and writes <pack-dir>/research/downloads.json: one entry per file with its status.
// Rules:
//   - The licence is checked live where the photo lives before anything is fetched:
//     Flickr's photo page, or Wikimedia Commons' file record. A licence that has changed,
//     or isn't cleared for commercial use, makes the photo link-only.
//   - The file is the full photo, never a search preview: Wikimedia's original (or its
//     3840/1920 px copy of a larger one); for a Flickr photo, a full-size copy of the same
//     photo on Wikimedia Commons when there is one, else Flickr's 1024 px size.
//     If nothing can be fetched, the entry says "failed" with the reason.
//   - A file is kept only if its own bytes are a complete JPEG, PNG, WebP or GIF.
//   - A photo that is only renamed or renumbered is copied, not fetched again. --retry-failed keeps every
//     good file from the last run as it is and fetches only the missing ones.
//   - Progress is printed as it goes, with any wait the server asks for. Run one pack's downloads at a
//     time: Wikimedia limits several at once.
//   - Files from an earlier run that no longer belong to the pack (renumbered or renamed)
//     are removed, and listed.
// Candidates can be named by their full id or a unique start of it (ov:4e13a057).

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { get, getJson, sniff, sha256, assetOk, slug, flickrLicence, flickrId, commonsInfo, commonsDownloads, findCandidate, today } from './lib.mjs';

const dir = process.argv[2], retryOnly = process.argv.includes('--retry-failed');
if (!dir || !existsSync(join(dir, 'pack.json'))) { console.error('usage: download_images.mjs <pack-dir>   (the folder holding pack.json)'); process.exit(2); }
const pack = JSON.parse(readFileSync(join(dir, 'pack.json'), 'utf8'));
const candFile = join(dir, pack.candidates || 'research/candidates.json');
const all = JSON.parse(readFileSync(candFile, 'utf8'));
const resolve = id => findCandidate(all, id) || null;
const dlFile = join(dir, 'research', 'downloads.json');
mkdirSync(join(dir, 'research'), { recursive: true });
const before = existsSync(dlFile) ? JSON.parse(readFileSync(dlFile, 'utf8')) : [];

// The files this pack needs: the numbered images, then each ranked hero that isn't one of them.
const wanted = (pack.images || []).map((im, i) => ({ key: 'image ' + (i + 1), base: String(i + 1).padStart(2, '0') + '-' + slug(im.name || im.role || 'photo'), id: im.candidate }));
for (const h of (pack.hero || []).slice().sort((a, b) => a.rank - b.rank)) {
  if (wanted.some(w => resolve(w.id)?.id === resolve(h.candidate)?.id)) continue;
  wanted.push({ key: h.rank === 1 ? 'hero' : 'hero ' + h.rank, base: (h.rank === 1 ? '00-hero-' : `00-hero-alt${h.rank}-`) + slug(h.name || 'cover'), id: h.candidate });
}

const ext = f => ({ jpeg: 'jpg', png: 'png', webp: 'webp', gif: 'gif' })[f];
const results = [];
const intact = p => { const f = p.file && join(dir, p.file); return !!f && existsSync(f) && sha256(readFileSync(f)) === p.sha256; };
const kept = new Map(before.filter(b => b.status === 'downloaded' && intact(b)).map(b => [b.id, { ...b, data: readFileSync(join(dir, b.file)) }]));
for (const [i, w] of wanted.entries()) {
  if (i) { const last = results[results.length - 1]; console.error(`  ${i}/${wanted.length} ${last.status}: ${last.file || last.base}`); }
  const c = resolve(w.id);
  if (!c) { results.push({ ...w, status: 'failed', reason: `candidate "${w.id}" not found (or not unique) in ${candFile}` }); continue; }
  w.id = c.id;
  const base = { ...w, sourcePage: c.sourcePage, title: c.title, creator: c.creator, licenceIndexed: c.licence.name };
  let check;
  try { check = await recheck(c); } catch (e) { results.push({ ...base, status: 'failed', reason: 'licence check failed: ' + e.message }); continue; }
  Object.assign(base, { licence: check.licence.name, licenceInfo: check.licence, licenceCheck: check.how, licenceVerified: check.verified, creator: check.creator || c.creator, uploader: check.uploader || c.uploader || '', restrictions: check.restrictions || c.restrictions || '' });
  if (!check.ok) { results.push({ ...base, status: 'link-only', reason: check.reason }); continue; }
  // Reuse an earlier download only if it came from the best source there is now (a bigger copy may have appeared).
  const had = kept.get(c.id), prev = had && (retryOnly || had.fetchedFrom === check.urls[0]?.url) ? had : null;
  if (prev) { const file = w.base + '.' + ext(prev.format); if (file !== prev.file || !existsSync(join(dir, file)) || sha256(readFileSync(join(dir, file))) !== prev.sha256) writeFileSync(join(dir, file), prev.data);
    results.push({ ...base, status: 'downloaded', file, sha256: prev.sha256, bytes: prev.bytes, format: prev.format, width: prev.width, height: prev.height, metadata: prev.metadata, gps: prev.gps, fetchedFrom: prev.fetchedFrom, sizeNote: check.urls.find(u => u.url === prev.fetchedFrom)?.note || prev.sizeNote || '' }); continue; }
  if (c.provider === 'unsplash' && c.downloadLocation && process.env.UNSPLASH_ACCESS_KEY)   // Unsplash's API terms: register each download
    await fetch(c.downloadLocation, { headers: { Authorization: 'Client-ID ' + process.env.UNSPLASH_ACCESS_KEY } }).catch(() => {});
  const tried = [];
  let got = null;
  for (const src of check.urls) {
    try {
      const r = await get(src.url, { tries: 5, timeout: 90000, maxWait: 660000 });
      if (!r.ok) { tried.push(`HTTP ${r.status} from ${src.what}`); continue; }
      const b = Buffer.from(await r.arrayBuffer()), s = sniff(b);
      if (!ext(s.format)) { tried.push(`${src.what} sent ${s.format || 'something that is not an image'}`); continue; }
      if (s.complete === false) { tried.push(`${src.what}: the file is cut short`); continue; }
      if (!s.width || !s.height) { tried.push(`${src.what}: image size unreadable`); continue; }
      got = { b, s, src }; break;
    } catch (e) { tried.push(`${src.what}: ${e.message.slice(0, 260)}`); }
  }
  if (!got) { results.push({ ...base, status: 'failed', reason: tried.join('; ') || 'no file to fetch' }); continue; }
  const file = w.base + '.' + ext(got.s.format);
  writeFileSync(join(dir, file), got.b);
  results.push({ ...base, status: 'downloaded', file, bytes: got.b.length, sha256: sha256(got.b), format: got.s.format, width: got.s.width, height: got.s.height, metadata: !!got.s.metadata, gps: !!got.s.gps,
    fetchedFrom: got.src.url, sizeNote: got.src.note || '' });
}

// Remove pack files from earlier runs that no longer belong (renumbered, renamed, dropped).
const keep = new Set(results.filter(r => r.file).map(r => r.file));
const removed = readdirSync(dir).filter(f => /^\d\d-.+\.(jpe?g|png|webp|gif)$/i.test(f) && !keep.has(f));
for (const f of removed) unlinkSync(join(dir, f));
writeFileSync(dlFile, JSON.stringify(results, null, 2) + '\n');

const n = k => results.filter(r => r.status === k).length;
console.log(`${n('downloaded')} downloaded, ${n('link-only')} link-only, ${n('failed')} failed  →  ${dlFile}` + (removed.length ? `\nRemoved files from an earlier run that are no longer in the pack: ${removed.join(', ')}` : ''));
for (const r of results) console.log(`  ${r.key.padEnd(8)} ${r.status.padEnd(10)} ${r.file || r.base}` + (r.width ? `  ${r.width}×${r.height}  ${Math.round(r.bytes / 1024)} KB` : '') + (r.reason ? `  (${r.reason})` : '') + (r.sizeNote ? `  [${r.sizeNote}]` : '') + `\n           licence: ${r.licence || '?'} — ${r.licenceCheck || 'not checked'}`);
process.exit(n('failed') ? 1 : 0);

// The live licence, and where to fetch the file from. Returns
// { ok, verified, licence, how, reason, urls: [{ url, what, note }], creator, restrictions }.
async function recheck(c) {
  const d = today();
  if (!assetOk(c.licence)) return { ok: false, verified: false, licence: c.licence, how: `search index, ${d}`, reason: `${c.licence.name} is not cleared for commercial use` };
  const wmFile = async info => {
    if (family(info.licence) !== family(c.licence)) return { ok: false, verified: true, licence: info.licence, how: `Wikimedia Commons file record, ${d}`, reason: `the licence on Wikimedia Commons is now ${info.licence.name}, not ${c.licence.name}` };
    if (!assetOk(info.licence)) return { ok: false, verified: true, licence: info.licence, how: `Wikimedia Commons file record, ${d}`, reason: `${info.licence.name} is not cleared for commercial use` };
    const urls = commonsDownloads(info.url, info.width).map((u, i, a) => ({ url: u, what: 'Wikimedia Commons', note: i < a.length - 1 ? `original ${info.width}×${info.height}; downloaded at Wikimedia's ${u.match(/\/(\d+)px-/)[1]} px size` : '' }));
    return { ok: true, verified: true, licence: info.licence, how: `Wikimedia Commons file record (${info.title}), ${d}`, urls, creator: info.creator, uploader: info.uploader, restrictions: info.restrictions };
  };
  if (c.source === 'wikimedia') {
    const pageid = c.pageid || (String(c.sourcePage).match(/curid=(\d+)/) || [])[1];
    const title = pageid ? null : 'File:' + decodeURIComponent(String(c.sourcePage).split('/wiki/').pop().replace(/^File:/, ''));
    return wmFile(await commonsInfo(pageid ? { pageid } : { title }));
  }
  if (c.source === 'flickr' && c.sourcePage) {
    const r = await get(c.sourcePage, { tries: 3 }); const page = await r.text(), m = page.match(/"license":(\d+)/);
    if (!m) return { ok: false, verified: false, licence: c.licence, how: `Flickr page, ${d}`, reason: 'the Flickr page shows no licence number (photo removed or private?)' };
    const now = flickrLicence(Number(m[1])), how = `Flickr photo page, ${d} (licence ${m[1]} = ${now.name})`;
    if (family(now) !== family(c.licence)) return { ok: false, verified: true, licence: now, how, reason: `the licence on the Flickr page is now ${now.name}, not ${c.licence.name}` };
    if (!assetOk(now)) return { ok: false, verified: true, licence: now, how, reason: `${now.name} is not cleared for commercial use` };
    const urls = [];
    const big = await commonsCopy(c).catch(() => null);   // Flickr shows visitors at most 1024 px; Commons often has the original
    if (big) urls.push(...commonsDownloads(big.url, big.width).map(u => ({ url: u, what: 'Wikimedia Commons copy', note: `full-size copy of the same Flickr photo on Wikimedia Commons (${big.title}, ${big.licence.name}); credited by the Flickr licence` })));
    urls.push({ url: c.imageUrl, what: 'Flickr', note: Math.max(c.width, c.height) <= 1024 ? 'Flickr’s 1024 px size (no full-size copy found on Wikimedia Commons)' : '' });
    return { ok: true, verified: true, licence: now, how, urls };
  }
  if (c.provider === 'unsplash' || c.provider === 'pexels') return { ok: true, verified: true, licence: c.licence, how: `${c.licence.name} (one licence for every photo on the site), ${d}`, urls: [{ url: c.imageUrl, what: c.provider }] };
  return { ok: true, verified: false, licence: c.licence, how: `Openverse index only (${c.source}), searched ${c.foundOn}: check the source page by hand before publishing`, urls: [{ url: c.imageUrl, what: c.source }, ...(c.altUrls || []).map(u => ({ url: u, what: c.source }))] };
}

// Public domain, CC0 and the Public Domain Mark are one family (sites label them differently); other licences compare by code.
function family(l) { return ['pd', 'pdm', 'cc0'].includes(l.code) ? 'public-domain' : l.code; }

// A copy of a Flickr photo on Wikimedia Commons, found through Openverse by the Flickr id in its title.
async function commonsCopy(c) {
  const id = flickrId(c); if (!id) return null;
  const u = new URL('https://api.openverse.org/v1/images/'); u.search = new URLSearchParams({ q: id, source: 'wikimedia', page_size: '5' });
  const hit = ((await getJson(u.href)).results || []).find(r => r.title && r.title.includes(id) && /upload\.wikimedia\.org/.test(r.url || ''));
  if (!hit || Math.max(hit.width || 0, hit.height || 0) <= Math.max(c.width, c.height)) return null;
  const info = await commonsInfo({ title: 'File:' + decodeURIComponent(hit.url.split('/').pop()).replace(/_/g, ' ') });
  return assetOk(info.licence) ? info : null;
}
