// Shared helpers for the visual researcher's scripts: licences, image files,
// HTTP with retries, CSV. Node 20, no packages.

import { createHash } from 'node:crypto';

// A neutral client name: no person, project or contact details go to outside services.
export const UA = 'VisualResearcher/1.0 (image licence lookup script)';

// ---------------------------------------------------------------- licences
// Every licence the providers return, normalised. `commercial` means a commercial
// educational platform may use it; `derivatives` false means no crops or edits.
// Anything not in this table is 'unknown': never commercial, never downloaded as an asset.
const CC = v => `https://creativecommons.org/licenses/${v}/`;
const L = {
  'pd':        { name: 'Public domain', commercial: true, attribution: false, shareAlike: false, derivatives: true, url: 'https://creativecommons.org/publicdomain/mark/1.0/' },
  'pdm':       { name: 'Public Domain Mark 1.0', commercial: true, attribution: false, shareAlike: false, derivatives: true, url: 'https://creativecommons.org/publicdomain/mark/1.0/' },
  'cc0':       { name: 'CC0 1.0', commercial: true, attribution: false, shareAlike: false, derivatives: true, url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  'by':        { name: 'CC BY', commercial: true, attribution: true, shareAlike: false, derivatives: true },
  'by-sa':     { name: 'CC BY-SA', commercial: true, attribution: true, shareAlike: true, derivatives: true },
  'by-nd':     { name: 'CC BY-ND', commercial: true, attribution: true, shareAlike: false, derivatives: false },
  'by-nc':     { name: 'CC BY-NC', commercial: false, attribution: true, shareAlike: false, derivatives: true },
  'by-nc-sa':  { name: 'CC BY-NC-SA', commercial: false, attribution: true, shareAlike: true, derivatives: true },
  'by-nc-nd':  { name: 'CC BY-NC-ND', commercial: false, attribution: true, shareAlike: false, derivatives: false },
  'unsplash':  { name: 'Unsplash License', commercial: true, attribution: false, shareAlike: false, derivatives: true, url: 'https://unsplash.com/license', note: 'Free to use; may not be sold unaltered or used to build a competing image service.' },
  'pexels':    { name: 'Pexels License', commercial: true, attribution: false, shareAlike: false, derivatives: true, url: 'https://www.pexels.com/license/', note: 'Free to use; may not be sold unaltered, and identifiable people may not be shown in a bad light or as endorsing a product.' },
  'gfdl':      { name: 'GNU Free Documentation License', commercial: true, attribution: true, shareAlike: true, derivatives: true, url: 'https://www.gnu.org/licenses/fdl-1.3.html', note: 'Needs the full licence text with every copy: avoid for the site.' },
  'editorial': { name: 'Editorial use only', commercial: false, attribution: true, shareAlike: false, derivatives: false },
  'copyright': { name: 'All rights reserved', commercial: false, attribution: true, shareAlike: false, derivatives: false },
  'unknown':   { name: 'Unknown', commercial: false, attribution: true, shareAlike: false, derivatives: false }
};

// Normalise a provider's licence fields to { code, version, name, url, commercial, attribution, shareAlike, derivatives, note }.
export function licence(raw, version = '', url = '') {
  let s = String(raw || '').trim().toLowerCase().replace(/^cc[- ]/, '').replace(/\s+/g, ' ');
  let v = String(version || '').trim();
  const m = s.match(/^(by(?:[- ](?:nc|sa|nd))*)[ -]?(\d\.\d)?(?: ([a-z-]+))?$/);  // "by-sa 3.0", "by 2.0 de" (a country's own version)
  let code;
  if (/^(public domain|pd|pd-us.*|pd-usgov.*)$/.test(s)) code = 'pd';
  else if (/^(pdm|public domain mark.*)$/.test(s)) code = 'pdm';
  else if (/^(cc0|cc-zero|zero|cc0 1\.0)$/.test(s) || s === '0 1.0') code = 'cc0';
  else if (m) { code = m[1].replace(/ /g, '-'); if (m[2]) v = m[2]; }
  else if (/^gfdl/.test(s)) code = 'gfdl';
  else if (s === 'unsplash' || s === 'unsplash license') code = 'unsplash';
  else if (s === 'pexels' || s === 'pexels license') code = 'pexels';
  else if (/editorial/.test(s)) code = 'editorial';
  else if (/all rights reserved|copyright/.test(s)) code = 'copyright';
  else code = 'unknown';
  if (!L[code]) code = 'unknown';
  const D = L[code];
  const port = /^by/.test(code) && m && m[3] && v ? m[3] : '';
  const name = /^by/.test(code) ? `${D.name} ${v || ''}${port ? ' ' + port.toUpperCase() : ''}`.trim() : D.name;
  const lurl = url || D.url || (/^by/.test(code) && v ? CC(code) + v + '/' + (port ? port + '/' : '') : '');
  return { code, version: v, name, url: lurl, commercial: D.commercial, attribution: D.attribution, shareAlike: D.shareAlike, derivatives: D.derivatives, note: D.note || '' };
}

// Flickr's licence numbers, as its photo pages carry them ("license":4). Codes not listed here
// (or 7, "no known copyright restrictions", which is a statement, not a licence) are checked by hand.
export const FLICKR = { 0: 'copyright', 1: 'by-nc-sa 2.0', 2: 'by-nc 2.0', 3: 'by-nc-nd 2.0', 4: 'by 2.0', 5: 'by-sa 2.0', 6: 'by-nd 2.0', 8: 'pd', 9: 'cc0', 10: 'pdm' };
export function flickrLicence(n) { const s = FLICKR[n]; if (!s) return licence('unknown'); const [code, v] = s.split(' '); return licence(code, v || ''); }

// An image may become a production asset only with a known, commercial licence.
export const assetOk = lic => !!(lic && lic.commercial && lic.code !== 'unknown' && lic.code !== 'gfdl');

// The credit line a licence asks for: "Title" by Creator, CC BY 2.0 (source page).
// A pack can give a shorter or cleaner title for the credit (creditTitle); long titles are cut at a word.
export const shortTitle = (s, n = 80) => { s = String(s || '').trim(); return s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '') + '…'; };
export function creditLine(c) {
  const lic = c.licence || licence(c.license);
  const who = c.creator ? ` by ${c.creator}` : '';
  const title = c.creditTitle || shortTitle(c.title);
  return `${title ? '“' + title + '”' : 'Untitled photo'}${who}, ${lic.name}${c.sourcePage ? ' (' + c.sourcePage + ')' : ''}`;
}

// A photographer's name as a credit: no markup, no "(contact me if…)" notes, no addresses.
export function cleanCreator(s) {
  let t = stripHtml(String(s || '').replace(/<br\s*\/?>/gi, '\n').split(/\s*[\n|]\s*/).find(x => stripHtml(x)) || '').replace(/\((?=[^)]*(contact|issue|e-?mail|@|https?:|www\.|please))[^)]*\)/gi, '').replace(/\b(if there is an issue|please contact|contact me)\b.*$/i, '');
  t = t.replace(/^(photo(graph)?s?( taken)? by|©)\s*:?\s*/i, '');
  t = t.split(/\s*[\n|]\s*/)[0].replace(/[\s,;:–-]+$/, '').trim();
  return shortTitle(t, 80);
}

// A candidate by its id, a unique start of it, or the id of a duplicate that was folded into it (alsoAt).
export function findCandidate(list, id) {
  if (!id) return undefined;
  const exact = list.find(c => c.id === id) || list.find(c => (c.alsoAt || []).some(a => a.split(' ')[0] === id));
  if (exact) return exact;
  const hits = list.filter(c => c.id.startsWith(id));
  return hits.length === 1 ? hits[0] : undefined;
}

// The local date (YYYY-MM-DD), not UTC: a run at 7:30 pm is dated today.
export const today = () => new Date().toLocaleDateString('en-CA');

// ---------------------------------------------------------------- image files
// Read the format and size from a file's own bytes (never from its name or the server's word).
export function sniff(buf) {
  if (!buf || buf.length < 12) return { format: null };
  if (buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF) return { format: 'jpeg', ...jpegInfo(buf) };
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]))) {
    const complete = buf.subarray(-12, -8).toString('latin1') === 'IEND' || buf.includes(Buffer.from('IEND'));
    return { format: 'png', width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), complete, metadata: buf.includes(Buffer.from('eXIf')) };
  }
  if (buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP') return { format: 'webp', ...webpInfo(buf) };
  if (buf.subarray(0, 6).toString('latin1').startsWith('GIF8')) return { format: 'gif', width: buf.readUInt16LE(6), height: buf.readUInt16LE(8), complete: buf[buf.length - 1] === 0x3B };
  if (/^\s*</.test(buf.subarray(0, 64).toString('latin1'))) return { format: 'html' };
  return { format: null };
}

function jpegInfo(b) {
  let w = 0, h = 0, metadata = false, gps = false;
  let sos = -1;
  for (let i = 2; i + 4 <= b.length;) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1];
    if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) { i += 2; continue; }
    if (m === 0xDA) { sos = i; break; }
    const len = b.readUInt16BE(i + 2);
    if (m === 0xE1) { metadata = true; if (b.subarray(i + 4, i + 2 + len).includes(Buffer.from([0x88, 0x25]))) gps = true; }  // 0x8825 = GPSInfo tag
    if ((m >= 0xC0 && m <= 0xCF) && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); }
    i += 2 + len;
  }
  // Complete if an end-of-image marker follows the image data. Phones often add a trailer or
  // padding after it, so the marker needn't be the last bytes; a cut-short file has none.
  const complete = sos > 0 && b.lastIndexOf(Buffer.from([0xFF, 0xD9])) > sos;
  return { width: w, height: h, complete, metadata, gps };
}

function webpInfo(b) {
  const kind = b.subarray(12, 16).toString('latin1');
  let w = 0, h = 0;
  if (kind === 'VP8 ') { w = b.readUInt16LE(26) & 0x3FFF; h = b.readUInt16LE(28) & 0x3FFF; }
  else if (kind === 'VP8L') { const n = b.readUInt32LE(21); w = (n & 0x3FFF) + 1; h = ((n >> 14) & 0x3FFF) + 1; }
  else if (kind === 'VP8X') { w = 1 + b.readUIntLE(24, 3); h = 1 + b.readUIntLE(27, 3); }
  return { width: w, height: h, complete: b.length >= 8 + b.readUInt32LE(4), metadata: kind === 'VP8X' && !!(b[20] & 0x08) };
}

// A JPEG without its EXIF/XMP/comment blocks (location, camera, owner): same pixels, nothing re-encoded.
export function stripJpeg(b) {
  const out = [b.subarray(0, 2)];
  let i = 2;
  while (i + 4 <= b.length) {
    const m = b[i + 1];
    if (m === 0xDA) { out.push(b.subarray(i)); break; }
    const len = b.readUInt16BE(i + 2), seg = b.subarray(i, i + 2 + len);
    // Drop APP1 (EXIF, XMP: camera, owner, location), APP3–APP13, APP15 and comments; keep APP0, APP2 (ICC colour profile) and APP14 (Adobe colour).
    const keep = !((m >= 0xE1 && m <= 0xEF) || m === 0xFE) || m === 0xE2 || m === 0xEE;
    if (keep) out.push(seg);
    i += 2 + len;
  }
  return Buffer.concat(out);
}

export const sha256 = b => createHash('sha256').update(b).digest('hex');

// Long edge in pixels, and whether a 16:9 crop can be at least `minW` wide.
export const longEdge = d => Math.max(d.width || 0, d.height || 0);
export function heroCrop(d, minW = 1600) {
  if (!d.width || !d.height) return { ok: false, width: 0 };
  const w = Math.min(d.width, Math.floor(d.height * 16 / 9));
  return { ok: w >= minW, width: w, height: Math.round(w * 9 / 16) };
}

// ---------------------------------------------------------------- Wikimedia and Flickr
// Wikimedia serves resized copies only at its standard widths (others answer HTTP 400).
export const WM_WIDTHS = [500, 960, 1280, 1920, 3840];
// The resized copy of an upload.wikimedia.org original at a standard width (JPEG and PNG only).
// Commons adds tracking parameters (?utm_source=…) to file URLs; the file is the same without them.
export const bareUrl = u => String(u || '').replace(/[?#].*$/, '');
export function commonsThumb(original, width) {
  const m = bareUrl(original).match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/([0-9a-f])\/([0-9a-f]{2})\/([^/?#]+\.(?:jpe?g|png))$/i);
  return m ? `${m[1]}/thumb/${m[2]}/${m[3]}/${m[4]}/${width}px-${m[4]}` : '';
}
// The URLs to try for a Wikimedia original of this width: a 3840 px copy when it's wider, then 1920, then the original.
export function commonsDownloads(original, width) {
  const big = width > 3840 ? [commonsThumb(original, 3840), commonsThumb(original, 1920)] : [];
  return [...big.filter(Boolean), /upload\.wikimedia\.org/.test(original) ? bareUrl(original) : original];
}
// Flickr's photo id, from a Flickr page or a Commons title that copies one ("… (36455114651).jpg").
export function flickrId(c) {
  const m = String(c.sourcePage || '').match(/flickr\.com\/photos\/[^/]+\/(\d{6,})/) || String(c.title || '').match(/\((\d{8,12})\)(\.[a-z]{3,4})?\s*$/i);
  return m ? m[1] : '';
}
// The same photo, whichever site it came from: Flickr id, else the image or page URL.
// Image URLs compare without the scheme, tracking parameters, %-encoding or Wikimedia's /thumb/…/NNNpx- resizing.
const urlKey = u => { let s = bareUrl(u).replace(/^https?:\/\//, ''); try { s = decodeURIComponent(s); } catch { /* keep as is */ } return s.replace('/commons/thumb/', '/commons/').replace(/\/\d+px-[^/]+$/, ''); };
export const photoKey = c => (flickrId(c) ? 'flickr:' + flickrId(c) : urlKey(c.originalUrl || c.imageUrl || c.sourcePage || c.id));

// Wikimedia Commons' live record for one file (by page id or title): licence, author, original URL and size.
export async function commonsInfo({ pageid, title }) {
  const u = new URL('https://commons.wikimedia.org/w/api.php');
  u.search = new URLSearchParams({ action: 'query', format: 'json', prop: 'imageinfo', iiprop: 'url|size|user|extmetadata', iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist|UsageTerms|Restrictions', ...(pageid ? { pageids: String(pageid) } : { titles: title }) });
  const d = await getJson(u.href);
  const p = Object.values(d.query?.pages || {})[0];
  if (!p || p.missing !== undefined || !p.imageinfo) throw new Error('no such file on Wikimedia Commons');
  const ii = p.imageinfo[0], m = ii.extmetadata || {}, val = k => stripHtml(m[k]?.value);
  return { pageid: p.pageid, title: p.title, url: bareUrl(ii.url), width: ii.width, height: ii.height, page: ii.descriptionurl,
    licence: licence(val('LicenseShortName') || val('UsageTerms'), '', val('LicenseUrl')), creator: cleanCreator(m.Artist?.value), uploader: ii.user || '', restrictions: val('Restrictions') };
}

// ---------------------------------------------------------------- HTTP
const wait = ms => new Promise(r => setTimeout(r, ms));
// How long to wait before the next try: what the server asks for (Retry-After, seconds), and at least 4, 8, 16 … s.
export const retryWait = (retryAfter, k) => Math.max((Number(retryAfter) || 0) * 1000, 4000 * 2 ** k);
// Fetch with a timeout and retries on rate limits and server busy errors. Returns the Response, or throws with the reason.
// A server that asks for a longer wait than `maxWait` ends the attempt at once (asking sooner only prolongs the limit).
// Waits of 10 s or more are announced on stderr, so a slow run never looks hung.
export async function get(url, { tries = 4, timeout = 30000, accept, maxWait = 120000 } = {}) {
  let last = '';
  for (let k = 0; k < tries; k++) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), timeout);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, ...(accept ? { Accept: accept } : {}) }, signal: ctl.signal, redirect: 'follow' });
      clearTimeout(t);
      const busy = r.status === 429 || r.status === 503 || /too-busy|ratelimit/i.test(r.headers.get('mediawiki-api-error') || '');
      if (!busy) return r;
      last = `HTTP ${r.status}${r.headers.get('mediawiki-api-error') ? ' ' + r.headers.get('mediawiki-api-error') : ''}`;
      const ms = retryWait(r.headers.get('retry-after'), k), host = new URL(url).hostname;
      if (k === tries - 1) break;
      if (ms > maxWait) { last += `, and ${host} asks for a ${Math.round(ms / 1000)} s wait: try again later`; tries = k + 1; break; }
      if (ms >= 10000) console.error(`  waiting ${Math.round(ms / 1000)} s: ${host} answered ${last}`);
      await wait(ms);
    } catch (e) { clearTimeout(t); last = e.name === 'AbortError' ? 'timed out' : e.message; await wait(2000 * 2 ** k); }
  }
  throw new Error(`gave up after ${tries} ${tries === 1 ? 'try' : 'tries'}: ${last} (${url.slice(0, 120)})`);
}
export async function getJson(url, o) {
  const r = await get(url, { ...o, accept: 'application/json' });
  const text = await r.text();
  if (r.headers.get('mediawiki-api-error')) throw new Error('Wikimedia: ' + r.headers.get('mediawiki-api-error'));
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${text.slice(0, 160)}`);
  try { return JSON.parse(text); } catch { throw new Error('not JSON: ' + text.slice(0, 120)); }
}

// ---------------------------------------------------------------- text
export const stripHtml = s => String(s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
export const csvCell = v => { const s = v === null || v === undefined ? '' : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
export const csv = rows => rows.map(r => r.map(csvCell).join(',')).join('\n') + '\n';
export const slug = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- scoring (references/image-evaluation.md)
// Two scoring schemes (references/image-evaluation.md). The industry scheme is the default for
// mountain-bike packs (standard 2, PRD visualResearchUpdate §6); the general scheme scores other
// sports' packs and packs built under standard 1. Which one applies is read from the score keys.
export const WEIGHTS = { relevance: 0.30, authenticity: 0.20, composition: 0.15, quality: 0.15, distinctiveness: 0.10, suitability: 0.10 };
export const WEIGHTS_MTB = { education: 0.20, industry: 0.25, quality: 0.15, discipline: 0.15, composition: 0.10, culture: 0.10, distinctiveness: 0.05 };
export const weightsFor = s => (s && 'industry' in s ? WEIGHTS_MTB : WEIGHTS);
export function weighted(s, W = weightsFor(s)) {
  const miss = Object.keys(W).filter(k => typeof s?.[k] !== 'number' || s[k] < 1 || s[k] > 10);
  if (miss.length) throw new Error('scores need 1–10 for: ' + miss.join(', '));
  return Math.round(Object.entries(W).reduce((t, [k, w]) => t + w * s[k], 0) * 10) / 10;
}
// The disciplines a mountain-bike photo is filed under (references/mtb-discipline-taxonomy.md). Not interchangeable.
export const DISCIPLINES = ['freeride', 'slopestyle', 'dirt-jump', 'pump-track', 'downhill', 'enduro', 'cross-country', 'trail', 'bike-park', 'trail-building', 'bike-technology', 'adventure'];
