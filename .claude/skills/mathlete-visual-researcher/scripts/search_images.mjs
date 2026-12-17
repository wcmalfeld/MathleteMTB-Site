#!/usr/bin/env node
// Search for openly licensed photos and save the candidates, with their licence
// fields exactly as each provider returns them, normalised beside them.
//
//   node search_images.mjs --q "trail bridge" --out <pack>/research/candidates.json --append --thumbs <pack>/research/previews
//        [--providers openverse,commons,unsplash,pexels] [--limit 20] [--all-licences] [--min 1000]
//
// Providers:
//   openverse  CC and public-domain images from Flickr, Wikimedia and others (no key; 100 a minute, 1,000 a day)
//   commons    Wikimedia Commons search (no key; often "too busy", retried)
//   unsplash   only if UNSPLASH_ACCESS_KEY is set in the environment
//   pexels     only if PEXELS_API_KEY is set in the environment
// Short queries work best (1–4 plain words): Openverse and Commons match titles and tags.
// By default only licences that allow commercial use are kept (--all-licences keeps the
// rest too, marked, for reference-only finds). Candidates under --min pixels on their long
// edge are dropped. The same photo found twice (Openverse's copy of a Commons file, or a
// Flickr photo also copied to Commons) is kept once, with the other copies listed in `alsoAt`.
// --thumbs saves small previews for looking at (never pack files); preview_grid.mjs then
// lays them out as numbered contact sheets.
//
// A provider that fails is reported, never silently skipped, and the search goes on with the others.

import { writeFileSync, readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { licence, assetOk, get, getJson, stripHtml, slug, sniff, today, cleanCreator, commonsThumb, commonsDownloads, photoKey } from './lib.mjs';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const q = opt('q'), out = opt('out'), limit = Math.min(Number(opt('limit', 20)) || 20, 50), min = Number(opt('min', 1000)) || 0;
const all = !!opt('all-licences', false), thumbs = opt('thumbs', null), append = !!opt('append', false);
const providers = String(opt('providers', 'openverse,commons')).split(',').map(s => s.trim()).filter(Boolean);
if (!q || q === true || !out || out === true) { console.error('usage: search_images.mjs --q "<1–4 plain words>" --out <pack>/research/candidates.json [--append] [--thumbs <pack>/research/previews] [--providers openverse,commons] [--limit 20] [--min 1000] [--all-licences]'); process.exit(2); }

// A Wikimedia file found through either provider: download a standard-width copy when it's huge, preview at 500 px.
const wm = (original, width) => ({ imageUrl: commonsDownloads(original, width)[0], altUrls: commonsDownloads(original, width).slice(1), originalUrl: original, thumbUrl: commonsThumb(original, 500) });

const P = {
  async openverse() {
    const u = new URL('https://api.openverse.org/v1/images/');
    u.search = new URLSearchParams({ q, page_size: String(limit), mature: 'false', ...(all ? {} : { license_type: 'commercial' }) });
    const d = await getJson(u.href);
    return (d.results || []).map(r => {
      const isWm = r.source === 'wikimedia' && /upload\.wikimedia\.org/.test(r.url || '');
      return {
        id: 'ov:' + r.id, provider: 'openverse', source: r.source || r.provider, title: r.title || '', creator: cleanCreator(r.creator), creatorUrl: r.creator_url || '',
        sourcePage: r.foreign_landing_url || '', imageUrl: r.url || '', thumbUrl: r.thumbnail || `https://api.openverse.org/v1/images/${r.id}/thumb/`,
        width: r.width || 0, height: r.height || 0, licenseRaw: `${r.license || ''} ${r.license_version || ''}`.trim(),
        licence: licence(r.license, r.license_version, r.license_url), restrictions: '', description: (r.tags || []).map(t => t.name).slice(0, 12).join(', '),
        sizeNote: r.source === 'flickr' ? 'Flickr shows 1024 px to visitors; the download looks for a full-size copy on Wikimedia Commons' : '',
        ...(isWm ? wm(r.url, r.width) : {})   // Openverse's preview proxy fails for Wikimedia files, so use Wikimedia's own
      };
    });
  },
  async commons() {
    const u = new URL('https://commons.wikimedia.org/w/api.php');
    u.search = new URLSearchParams({ action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrlimit: String(limit), gsrsearch: q + ' filetype:bitmap',
      prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '500',
      iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist|Credit|ImageDescription|AttributionRequired|UsageTerms|Restrictions|ObjectName' });
    const d = await getJson(u.href);
    return Object.values(d.query?.pages || {}).filter(p => p.imageinfo).map(p => {
      const ii = p.imageinfo[0], m = ii.extmetadata || {}, val = k => stripHtml(m[k]?.value);
      return {
        id: 'wm:' + p.pageid, provider: 'commons', source: 'wikimedia', title: val('ObjectName') || p.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, ''),
        creator: cleanCreator(m.Artist?.value), creatorUrl: '', sourcePage: ii.descriptionurl || '', pageid: p.pageid,
        width: ii.width, height: ii.height, licenseRaw: val('LicenseShortName') || val('UsageTerms'),
        licence: licence(val('LicenseShortName') || val('UsageTerms'), '', val('LicenseUrl')), restrictions: val('Restrictions'),
        description: val('ImageDescription').slice(0, 300), credit: val('Credit').slice(0, 200), sizeNote: '',
        ...wm(ii.url, ii.width), thumbUrl: ii.thumburl || commonsThumb(ii.url, 500)
      };
    });
  },
  async unsplash() {
    const key = process.env.UNSPLASH_ACCESS_KEY; if (!key) throw new Error('skipped: UNSPLASH_ACCESS_KEY is not set');
    const u = new URL('https://api.unsplash.com/search/photos'); u.search = new URLSearchParams({ query: q, per_page: String(Math.min(limit, 30)), content_filter: 'high' });
    const r = await fetch(u, { headers: { Authorization: 'Client-ID ' + key, 'Accept-Version': 'v1' } }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    return (d.results || []).map(x => ({
      id: 'us:' + x.id, provider: 'unsplash', source: 'unsplash', title: x.alt_description || x.description || '', creator: x.user?.name || '', creatorUrl: x.user?.links?.html || '',
      sourcePage: x.links?.html || '', imageUrl: x.urls?.full || '', thumbUrl: x.urls?.small || '', width: x.width, height: x.height, licenseRaw: 'Unsplash License',
      licence: licence('unsplash'), restrictions: '', description: x.alt_description || '', downloadLocation: x.links?.download_location || '', sizeNote: ''
    }));
  },
  async pexels() {
    const key = process.env.PEXELS_API_KEY; if (!key) throw new Error('skipped: PEXELS_API_KEY is not set');
    const u = new URL('https://api.pexels.com/v1/search'); u.search = new URLSearchParams({ query: q, per_page: String(Math.min(limit, 40)) });
    const r = await fetch(u, { headers: { Authorization: key } }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    return (d.photos || []).map(x => ({
      id: 'px:' + x.id, provider: 'pexels', source: 'pexels', title: x.alt || '', creator: x.photographer || '', creatorUrl: x.photographer_url || '',
      sourcePage: x.url || '', imageUrl: x.src?.original || '', thumbUrl: x.src?.medium || '', width: x.width, height: x.height, licenseRaw: 'Pexels License',
      licence: licence('pexels'), restrictions: '', description: x.alt || '', sizeNote: ''
    }));
  }
};

const found = [], report = [];
for (const name of providers) {
  if (!P[name]) { report.push(`${name}: unknown provider`); continue; }
  try {
    const list = await P[name]();
    const kept = list.filter(c => (all || assetOk(c.licence)) && Math.max(c.width, c.height) >= min && c.imageUrl);
    report.push(`${name}: ${list.length} found, ${kept.length} kept` + (list.length - kept.length ? ` (${list.length - kept.length} dropped: licence, size or no file)` : ''));
    found.push(...kept.map(c => ({ ...c, query: q, foundOn: today(), assetOk: assetOk(c.licence), key: photoKey(c) })));
  } catch (e) { report.push(`${name}: FAILED: ${e.message}`); }
}

// One entry per photo: merge with earlier searches (--append) and fold duplicates into `alsoAt`.
const old = append && existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : [];
const byKey = new Map(old.map(c => [c.key || photoKey(c), c])), ids = new Set(old.map(c => c.id)), fresh = [];
let dupes = 0;
for (const c of found) {
  if (ids.has(c.id)) continue;
  const twin = byKey.get(c.key);
  if (twin) {   // keep the bigger copy as the entry; remember where else it lives
    dupes++;
    const [keep, other] = Math.max(c.width, c.height) > Math.max(twin.width, twin.height) ? [c, twin] : [twin, c];
    keep.alsoAt = [...new Set([...(keep.alsoAt || []), ...(other.alsoAt || []), `${other.id} ${other.sourcePage}`])];
    if (keep === c) { byKey.set(c.key, c); ids.add(c.id); const i = old.indexOf(twin); if (i >= 0) old.splice(i, 1, c); else { fresh.splice(fresh.indexOf(twin), 1, c); } }
    continue;
  }
  byKey.set(c.key, c); ids.add(c.id); fresh.push(c);
}
const list = [...old, ...fresh];
writeFileSync(out, JSON.stringify(list, null, 2) + '\n');

// Previews, for looking at the photos before scoring them.
let saved = 0, had = 0; const failed = [];
if (thumbs && thumbs !== true) {
  mkdirSync(thumbs, { recursive: true });
  const have = new Set(readdirSync(thumbs).map(f => f.replace(/\.[a-z]+$/, '')));
  for (const c of fresh) {
    const base = slug(c.id);
    if (have.has(base)) { had++; continue; }
    if (!c.thumbUrl) { failed.push(c.id); continue; }
    try {
      const r = await get(c.thumbUrl, { tries: 3 }); const b = Buffer.from(await r.arrayBuffer()); const s = sniff(b);
      if (!r.ok || !['jpeg', 'png', 'webp', 'gif'].includes(s.format)) { failed.push(`${c.id} (HTTP ${r.status})`); continue; }
      writeFileSync(join(thumbs, base + '.' + (s.format === 'jpeg' ? 'jpg' : s.format)), b); saved++;
    } catch (e) { failed.push(`${c.id} (${e.message.slice(0, 40)})`); }
  }
}

console.log(`Query: ${q}`);
for (const r of report) console.log('  ' + r);
console.log(`${fresh.length} new candidates` + (dupes ? `, ${dupes} duplicates folded in` : '') + ` (${list.length} in ${out})` + (thumbs && thumbs !== true ? `; previews: ${saved} saved, ${had} already there` + (failed.length ? `, ${failed.length} failed: ${failed.join(', ')}` : '') : ''));
for (const c of fresh) console.log([c.id, `${c.width}×${c.height}`, (c.assetOk ? '' : '[ref only] ') + c.licence.name, (c.creator || '?').slice(0, 24), c.title.slice(0, 60)].join(' | '));
if (report.some(r => /FAILED/.test(r)) && !found.length) process.exit(1);
