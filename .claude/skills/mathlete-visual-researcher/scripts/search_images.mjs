#!/usr/bin/env node
// Search for openly licensed photos and save the candidates, with their licence
// fields exactly as each provider returns them, normalised beside them.
//
//   node search_images.mjs --q "trail bridge" --out <pack>/research/candidates.json --append --thumbs <pack>/research/previews
//        [--providers openverse,commons,unsplash,pexels] [--limit 20] [--all-licences] [--min 1000]
//
// Going deeper than keywords (references/industry-source-directory.md, photographer-discovery.md):
//   --category "Crankworx Whistler" [--depth 1]   every file in a Wikimedia Commons category (an event, venue,
//                                                 discipline or photographer), and its subcategories to --depth (max 3)
//                                                 (up to 100 files a category; --limit changes it, max 500)
//   --creator "Hugo LUC" [--about "MTB,downhill"] one photographer's openly licensed work (Openverse and Commons),
//                                                 kept only when the creator matches the name exactly. --about keeps
//                                                 only photos whose title, tags or description has one of the words:
//                                                 use it, since many photographers shoot far more than bikes
//   --uploader "Shougissime" [--about …]          a Commons account's uploads, when the photographer posts under
//                                                 another name (--related shows the account)
//   --related wm:66988604                         lists a Commons file's categories and author, so a strong find
//                                                 leads to its event, venue and photographer (prints only, saves nothing)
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
const category = opt('category'), creator = opt('creator'), related = opt('related'), depth = Math.min(Number(opt('depth', 1)) || 0, 3);
const uploader = opt('uploader'), about = typeof opt('about') === 'string' ? opt('about').split(',').map(s => s.trim()).filter(Boolean) : [];
const q = opt('q') || (creator !== undefined && creator !== true ? creator : undefined), out = opt('out'), limit = Math.min(Number(opt('limit', 20)) || 20, 50), catLimit = Math.min(Number(opt('limit', 100)) || 100, 500), min = Number(opt('min', 1000)) || 0;
const all = !!opt('all-licences', false), thumbs = opt('thumbs', null), append = !!opt('append', false);
const providers = String(opt('providers', 'openverse,commons')).split(',').map(s => s.trim()).filter(Boolean);
if (related && related !== true) { await relatedOf(related); process.exit(0); }
const mode = category && category !== true ? 'category' : creator && creator !== true ? 'creator' : uploader && uploader !== true ? 'uploader' : 'query';
const label = mode === 'category' ? 'category:' + category : mode === 'creator' ? 'creator:' + creator : mode === 'uploader' ? 'uploader:' + uploader : q;
if ((mode === 'query' && (!q || q === true)) || !out || out === true) { console.error('usage: search_images.mjs --q "<1–4 plain words>" --out <pack>/research/candidates.json [--append] [--thumbs <pack>/research/previews] [--providers openverse,commons] [--limit 20] [--min 1000] [--all-licences]\n   or: --category "<Commons category>" [--depth 1] --out …   or: --creator "<photographer>" [--about "MTB,downhill"] --out …   or: --uploader "<Commons account>" [--about …] --out …   or: --related <wm:pageid>'); process.exit(2); }

// A Wikimedia file found through either provider: download a standard-width copy when it's huge, preview at 500 px.
const wm = (original, width) => ({ imageUrl: commonsDownloads(original, width)[0], altUrls: commonsDownloads(original, width).slice(1), originalUrl: original, thumbUrl: commonsThumb(original, 500) });

function fromCommons(p) {
  const ii = p.imageinfo[0], m = ii.extmetadata || {}, val = k => stripHtml(m[k]?.value);
  return {
    id: 'wm:' + p.pageid, provider: 'commons', source: 'wikimedia', title: stripHtml(val('ObjectName')) || p.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, ''),
    creator: cleanCreator(m.Artist?.value), creatorUrl: '', sourcePage: ii.descriptionurl || '', pageid: p.pageid,
    uploader: ii.user || '', width: ii.width, height: ii.height, licenseRaw: val('LicenseShortName') || val('UsageTerms'),
    licence: licence(val('LicenseShortName') || val('UsageTerms'), '', val('LicenseUrl')), restrictions: val('Restrictions'),
    description: val('ImageDescription').slice(0, 300), credit: val('Credit').slice(0, 200), sizeNote: '',
    ...wm(ii.url, ii.width), thumbUrl: ii.thumburl || commonsThumb(ii.url, 500)
  };
}

// Commons files from any list (search, category, uploads), with their licence fields, 50 at a time up to `max`.
async function commonsPages(gen, limitKey, max) {
  const list = new Map(); let cont = {}, total = 0, more = false;
  while (list.size < max) {
    const u = new URL('https://commons.wikimedia.org/w/api.php');
    u.search = new URLSearchParams({ action: 'query', format: 'json', ...gen, [limitKey]: String(Math.min(50, max - list.size)), prop: 'imageinfo', iiprop: 'url|size|mime|user|extmetadata', iiurlwidth: '500',
      iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist|Credit|ImageDescription|AttributionRequired|UsageTerms|Restrictions|ObjectName', ...cont });
    const d = await getJson(u.href), before = list.size;
    for (const p of Object.values(d.query?.pages || {})) if (p.imageinfo && !list.has(p.pageid)) list.set(p.pageid, p);
    total = d.query?.searchinfo?.totalhits || total; more = !!d.continue;
    if (!d.continue || list.size === before) break;
    cont = d.continue;
  }
  return { list: [...list.values()].slice(0, max), total, more };
}

const P = {
  async openverse() {
    const u = new URL('https://api.openverse.org/v1/images/');
    // Anonymous requests return at most 20 a page; a photographer's work is read over up to three pages.
    const results = [];
    for (let page = 1; page <= (mode === 'creator' ? 3 : 1); page++) {
      u.search = new URLSearchParams({ ...(mode === 'creator' ? { creator } : { q }), page_size: String(Math.min(limit, 20)), page: String(page), mature: 'false', ...(all ? {} : { license_type: 'commercial' }) });
      const d = await getJson(u.href); results.push(...(d.results || []));
      if (!d.page_count || page >= d.page_count) break;
    }
    return results.map(r => {
      const isWm = r.source === 'wikimedia' && /upload\.wikimedia\.org/.test(r.url || '');
      return {
        id: 'ov:' + r.id, provider: 'openverse', source: r.source || r.provider, title: stripHtml(r.title), creator: cleanCreator(r.creator), creatorUrl: r.creator_url || '',
        sourcePage: r.foreign_landing_url || '', imageUrl: r.url || '', thumbUrl: r.thumbnail || `https://api.openverse.org/v1/images/${r.id}/thumb/`,
        width: r.width || 0, height: r.height || 0, licenseRaw: `${r.license || ''} ${r.license_version || ''}`.trim(),
        licence: licence(r.license, r.license_version, r.license_url), restrictions: '', description: (r.tags || []).map(t => t.name).slice(0, 12).join(', '),
        sizeNote: r.source === 'flickr' ? 'Flickr shows 1024 px to visitors; the download looks for a full-size copy on Wikimedia Commons' : '',
        ...(isWm ? wm(r.url, r.width) : {})   // Openverse's preview proxy fails for Wikimedia files, so use Wikimedia's own
      };
    });
  },
  async commons() {
    // A photographer is searched as an exact phrase, once for each --about word.
    const searches = mode === 'creator' ? (about.length ? about.map(a => `"${creator}" "${a}"`) : [`"${creator}"`]) : [q];
    const pages = new Map();
    for (const s of searches) {
      const { list, total } = await commonsPages({ generator: 'search', gsrnamespace: '6', gsrsearch: s + ' filetype:bitmap', gsrinfo: 'totalhits' }, 'gsrlimit', mode === 'creator' ? Math.max(limit, 50) : limit);
      for (const p of list) pages.set(p.pageid, p);
      if (mode === 'creator' && total > list.length) console.error(`  Commons has ${total} files for ${s}; read ${list.length}. Narrow it with --about`);
    }
    return [...pages.values()].map(fromCommons);
  },
  async uploader() {   // a Commons account's uploads, newest first
    const { list, more } = await commonsPages({ generator: 'allimages', gaisort: 'timestamp', gaidir: 'older', gaiuser: String(uploader).replace(/^User:/i, '') }, 'gailimit', about.length ? 500 : catLimit);
    if (!list.length) throw new Error(`no uploads found for the Commons account "${uploader}" (names are case-sensitive)`);
    if (more) console.error(`  read the newest ${list.length} uploads; there are more`);
    return list.map(fromCommons);
  },
  async category() {   // Commons only: the category and its subcategories, to --depth
    const top = 'Category:' + String(category).replace(/^Category:/i, '');
    const iu = new URL('https://commons.wikimedia.org/w/api.php'); iu.search = new URLSearchParams({ action: 'query', format: 'json', prop: 'categoryinfo', titles: top });
    const info = Object.values((await getJson(iu.href)).query?.pages || {})[0];
    if (!info || (info.missing !== undefined && !info.categoryinfo)) throw new Error(`there is no Commons category called "${category}" (check the exact name, or find one with --related)`);
    if (!info.categoryinfo?.files && !info.categoryinfo?.subcats) console.error(`  the category "${category}" exists but is empty`);
    const cats = [], seen = new Set(), queue = [[top, 0]];
    while (queue.length && cats.length < 30) {
      const [c, dpt] = queue.shift(); if (seen.has(c)) continue; seen.add(c); cats.push(c);
      if (dpt >= depth) continue;
      const u = new URL('https://commons.wikimedia.org/w/api.php'); u.search = new URLSearchParams({ action: 'query', format: 'json', list: 'categorymembers', cmtitle: c, cmtype: 'subcat', cmlimit: '50' });
      for (const s of (await getJson(u.href)).query?.categorymembers || []) queue.push([s.title, dpt + 1]);
    }
    const out = [];
    for (const c of cats) {
      const { list, more } = await commonsPages({ generator: 'categorymembers', gcmtitle: c, gcmtype: 'file' }, 'gcmlimit', catLimit);
      if (more) console.error(`  "${c.replace(/^Category:/, '')}" has more than ${list.length} files: raise --limit (max 500) to read them`);
      out.push(...list.filter(p => /^image\/(jpeg|png|webp)/.test(p.imageinfo[0].mime || 'image/jpeg')).map(p => ({ ...fromCommons(p), category: c.replace(/^Category:/, '') })));
    }
    console.error(`categories searched (${cats.length}): ${cats.map(c => c.replace(/^Category:/, '')).join('; ')}`);
    return out;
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

// The same name, ignoring case, accents and punctuation: Openverse's creator filter is fuzzy ("Damien Guiot" also finds other Damiens).
const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const sameCreator = c => { const a = norm(c.creator), b = norm(creator); return !!a && (a === b || a.startsWith(b + ' ') || a.endsWith(' ' + b)); };
const onTopic = c => { const t = ' ' + norm([c.title, c.description, c.category].join(' ')) + ' '; return !about.length || about.some(a => t.includes(norm(a))); };
const found = [], report = [];
for (const name of mode === 'category' ? ['category'] : mode === 'uploader' ? ['uploader'] : providers) {
  if (!P[name]) { report.push(`${name}: unknown provider`); continue; }
  try {
    const list = await P[name]();
    const kept = list.filter(c => (all || assetOk(c.licence)) && Math.max(c.width, c.height) >= min && c.imageUrl && (mode !== 'creator' || sameCreator(c)) && onTopic(c));
    const named = mode === 'creator' ? list.filter(c => !sameCreator(c) && norm(c.description + ' ' + c.credit).includes(norm(creator))).length : 0;
    report.push(`${name}: ${list.length} found, ${kept.length} kept` + (list.length - kept.length ? ` (${list.length - kept.length} dropped: licence, size${mode === 'creator' ? ', another creator' : ''}${about.length ? ', off topic' : ''} or no file)` : '') + (named ? `; ${named} more credit this name only in the description: find them with --q "${creator}"` : ''));
    found.push(...kept.map(c => ({ ...c, query: label, foundOn: today(), assetOk: assetOk(c.licence), key: photoKey(c) })));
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
      const r = await get(c.thumbUrl, { tries: 3, maxWait: 30000 }); const b = Buffer.from(await r.arrayBuffer()); const s = sniff(b);
      if (!r.ok || !['jpeg', 'png', 'webp', 'gif'].includes(s.format)) { failed.push(`${c.id} (HTTP ${r.status})`); continue; }
      writeFileSync(join(thumbs, base + '.' + (s.format === 'jpeg' ? 'jpg' : s.format)), b); saved++;
    } catch (e) { failed.push(`${c.id} (${e.message.slice(0, 90)})`); }
  }
}

console.log(`Search: ${label}${about.length ? ' (about: ' + about.join(', ') + ')' : ''}`);
for (const r of report) console.log('  ' + r);
console.log(`${fresh.length} new candidates` + (dupes ? `, ${dupes} duplicates folded in` : '') + ` (${list.length} in ${out})` + (thumbs && thumbs !== true ? `; previews: ${saved} saved, ${had} already there` + (failed.length ? `, ${failed.length} failed: ${failed.join(', ')}` : '') : ''));
for (const c of fresh) console.log([c.id, `${c.width}×${c.height}`, (c.assetOk ? '' : '[ref only] ') + c.licence.name, (c.creator || '?').slice(0, 24), c.title.slice(0, 60)].join(' | ') + (c.uploader && c.creator && norm(c.uploader) !== norm(c.creator) ? ` | uploaded by ${c.uploader}` : ''));
if (report.some(r => /FAILED/.test(r)) && !found.length) process.exit(1);

// A Commons file's categories (events, venues, disciplines, photographers) and author: where to look next.
async function relatedOf(ref) {
  const pageid = String(ref).replace(/^wm:/, '');
  const u = new URL('https://commons.wikimedia.org/w/api.php');
  u.search = new URLSearchParams({ action: 'query', format: 'json', prop: 'categories|imageinfo', clshow: '!hidden', cllimit: '50', iiprop: 'extmetadata|user', iiextmetadatafilter: 'Artist|Credit|ImageDescription', ...(/^\d+$/.test(pageid) ? { pageids: pageid } : { titles: 'File:' + pageid.replace(/^File:/, '') }) });
  const p = Object.values((await getJson(u.href)).query?.pages || {})[0];
  if (!p || p.missing !== undefined) { console.error('No such Commons file: ' + ref); process.exit(1); }
  const m = p.imageinfo?.[0]?.extmetadata || {};
  console.log(`${p.title}\n  author: ${cleanCreator(m.Artist?.value) || 'unknown'}  (uploaded by ${p.imageinfo?.[0]?.user || '?'})\n  credit: ${stripHtml(m.Credit?.value).slice(0, 160)}\n  about: ${stripHtml(m.ImageDescription?.value).slice(0, 200)}`);
  console.log('  categories (search one with --category "<name>"):');
  for (const c of p.categories || []) console.log('    ' + c.title.replace(/^Category:/, ''));
}
