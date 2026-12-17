#!/usr/bin/env node
// Assemble a finished photo pack: sources.csv, README.md, contact-sheet.html and a ZIP.
//
//   node create_photo_pack.mjs <pack-dir>              one lab's pack
//   node create_photo_pack.mjs --course <course-dir>   zip every finished pack in a course folder into course-library.zip
//
// Needs <pack-dir>/pack.json (written by the researcher), research/candidates.json
// (search_images.mjs), research/downloads.json (download_images.mjs) and
// research/validation.json (validate_images.mjs, run after the last download). It refuses to
// build if pack.json is incomplete, any chosen photo didn't download, any file failed
// validation, or a licence isn't cleared. Licences and credits come from the live check made
// at download, not the search index. Scores are weighted here (lib.WEIGHTS), never typed in.

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, unlinkSync, mkdirSync } from 'node:fs';
import { join, basename, dirname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { licence, assetOk, creditLine, csv, esc, weighted, weightsFor, WEIGHTS_MTB, DISCIPLINES, photoKey, findCandidate, sha256, today, shortTitle } from './lib.mjs';

const args = process.argv.slice(2);
if (args[0] === '--course') { courseZip(args[1]); process.exit(0); }
const dir = args[0];
if (!dir || !existsSync(join(dir, 'pack.json'))) { console.error('usage: create_photo_pack.mjs <pack-dir> | --course <course-dir>'); process.exit(2); }
const read = f => JSON.parse(readFileSync(join(dir, f), 'utf8'));
const pack = read('pack.json');
// Standard 2 (PRD visualResearchUpdate): every mountain-bike pack is held to the industry standard (discipline,
// credibility, industry scores). Packs built before it carry "standard": 1 and build as they were.
const sport = pack.sport || 'mtb', standard = pack.standard ?? 2, industry = sport === 'mtb' && standard >= 2;
const allCands = read(pack.candidates || 'research/candidates.json');
const find = id => findCandidate(allCands, id);
const downloads = existsSync(join(dir, 'research/downloads.json')) ? read('research/downloads.json') : null;
const validation = existsSync(join(dir, 'research/validation.json')) ? read('research/validation.json') : null;
const dl = key => (downloads || []).find(d => d.key === key) || {};
// A candidate as the pack will use it: the live licence and credit from the download check,
// and the researcher's own credit title.
// An image or hero may correct its credit (override: { creator, licenseRaw, source, why }) when two official pages disagree:
// the correction must be a cleared licence that asks for credit, so it can only make the terms stricter.
const live = (c, d = {}, item = {}) => { const o = item.override || {}; return { ...c, licence: o.licenseRaw ? licence(o.licenseRaw) : d.licenceInfo || c.licence, creator: o.creator || d.creator || c.creator, restrictions: d.restrictions ?? c.restrictions, creditTitle: item.creditTitle }; };

// ---------------------------------------------------------------- refuse an incomplete pack
const errors = [], warnings = [];
const need = (cond, msg) => { if (!cond) errors.push(msg); };
need(pack.course && pack.lab && pack.labTitle, 'pack.json needs course, lab and labTitle');
need(Array.isArray(pack.inspected) && pack.inspected.length, 'pack.json needs "inspected": the lesson files or pages actually read');
for (const k of ['teaches', 'mtbConnection', 'direction', 'together']) need(pack.summary?.[k], `pack.json summary.${k} is missing`);
need(Array.isArray(pack.concepts) && pack.concepts.length >= 5, 'pack.json needs 5–10 visual concepts considered before searching');
need(Array.isArray(pack.images) && pack.images.length, 'pack.json has no images');
need(downloads, 'research/downloads.json is missing: run download_images.mjs');
need(validation, 'research/validation.json is missing: run validate_images.mjs');
if (downloads && validation) need(validation.downloadsHash === sha256(readFileSync(join(dir, 'research/downloads.json'))), 'the downloads changed after the last validation: run validate_images.mjs again');
const seen = new Set();
for (const [i, im] of (pack.images || []).entries()) {
  const c = find(im.candidate), n = i + 1, d = dl('image ' + n);
  need(c, `image ${n}: candidate "${im.candidate}" isn't in the candidates file (or the short id isn't unique)`);
  if (c) { need(!seen.has(c.id), `image ${n}: the same candidate is used twice`); seen.add(c.id); }
  for (const k of ['name', 'role', 'shows', 'purpose', 'placement', 'why']) need(im[k], `image ${n}: "${k}" is missing`);
  try { im.score = weighted(im.scores); } catch (e) { errors.push(`image ${n}: ${e.message}`); }
  if (industry) {
    need(im.scores && 'industry' in im.scores, `image ${n}: a mountain-bike pack scores on the industry scheme: ${Object.keys(WEIGHTS_MTB).join(', ')}`);
    need(DISCIPLINES.includes(im.discipline), `image ${n}: "discipline" must be one of ${DISCIPLINES.join(', ')}`);
    for (const k of ['authentic', 'culture', 'compelling']) need(im.credibility?.[k], `image ${n}: credibility.${k} is missing (what makes it authentic, its connection to MTB culture, why it's compelling)`);
    if (im.context && Object.keys(im.context).some(k => k !== 'source')) need(/^https?:\/\//.test(im.context.source || ''), `image ${n}: context details need context.source, the page they were verified on (never invent them)`);
  }
  if (downloads) {
    need(d.status === 'downloaded', `image ${n}: ${d.status ? `download ${d.status}` : 'no download entry'}${d.reason ? ` (${d.reason})` : ''}. Choose another candidate, or move it to "references".`);
    if (d.status === 'downloaded') need(assetOk(d.licenceInfo), `image ${n}: the live licence, ${d.licence}, isn't cleared for commercial use`);
  }
}
for (const [what, x] of [...(pack.images || []).map((im, i) => [`image ${i + 1}`, im]), ...(pack.hero || []).map(h => [`hero rank ${h.rank}`, h])]) if (x.override) {
  const l = x.override.licenseRaw ? licence(x.override.licenseRaw) : null, now = downloads && (downloads.find(d => d.id === find(x.candidate)?.id) || {}).licenceInfo;
  need(/^https?:\/\//.test(x.override.source || '') && x.override.why, `${what}: override needs "source" (the page that shows it) and "why"`);
  if (l) need(assetOk(l) && l.attribution && (!now || ((l.shareAlike || !now.shareAlike) && (!l.derivatives || now.derivatives))), `${what}: an override may only make the licence stricter (cleared, credit required)`);
}
const heroes = (pack.hero || []).slice().sort((a, b) => a.rank - b.rank);
need(heroes.length && heroes[0].rank === 1, 'pack.json needs a hero list with a rank 1 first choice');
for (const h of heroes) {
  need(find(h.candidate), `hero rank ${h.rank}: candidate not found`); for (const k of ['relevance', 'composition', 'objectives', 'use']) need(h[k], `hero rank ${h.rank}: "${k}" is missing`);
  if (industry) need(DISCIPLINES.includes(h.discipline), `hero rank ${h.rank}: "discipline" must be one of ${DISCIPLINES.join(', ')}`);
  if (h.context && Object.keys(h.context).some(k => k !== 'source')) need(/^https?:\/\//.test(h.context.source || ''), `hero rank ${h.rank}: context details need context.source`);
}
if (downloads && validation) {
  for (const d of downloads.filter(d => /^hero/.test(d.key) && d.status !== 'downloaded')) warnings.push(`${d.key} not downloaded (${d.status}: ${d.reason})`);
  const bad = validation.files.filter(f => !f.ok);
  need(!bad.length, 'files failed validation: ' + bad.map(f => `${f.file} (${f.problems.join('; ')})`).join(', '));
  need(!validation.missing?.length, 'downloaded files are missing: ' + (validation.missing || []).join(', '));
  for (const d of downloads.filter(d => d.status === 'downloaded')) need(validation.files.some(f => f.file === d.file), `${d.file}: not validated (run validate_images.mjs again)`);
}
// Variety (references/image-evaluation.md), from the optional people / airborne / viewpoint fields.
const imgs = pack.images || [];
if (imgs.filter(im => im.airborne).length > (pack.jumps ? 3 : 1)) warnings.push(`${imgs.filter(im => im.airborne).length} photos show a rider in the air (at most ${pack.jumps ? 'three, and from different angles, in a jumps lesson' : 'one'})`);
if (industry) { const ds = new Set(imgs.map(im => im.discipline)); if (imgs.length >= 4 && ds.size === 1 && !pack.jumps) warnings.push(`every photo is filed under one discipline (${[...ds][0]})`); }
if (imgs.length >= 4 && imgs.every(im => (im.people || 0) > 0)) warnings.push('every photo has a person in it: include a place, a feature or a part');
// The same photo in another pack (photo-packs/library/production-assets.json), whichever site it came from.
const packsRoot = (() => { let p = resolve(dir); while (p !== dirname(p)) { if (basename(p) === 'photo-packs') return p; p = dirname(p); } return null; })();
const libFile = packsRoot && join(packsRoot, 'library', 'production-assets.json');
const others = libFile && existsSync(libFile) ? JSON.parse(readFileSync(libFile, 'utf8')).filter(e => e.pack !== `${pack.course}/${pack.lab}`) : [];
for (const [what, id] of [...imgs.map((im, i) => [`image ${i + 1}`, im.candidate]), ...(pack.hero || []).map(h => [`hero ${h.rank}`, h.candidate])]) {
  const c = find(id), hit = c && others.filter(e => e.key === photoKey(c) || (e.sourcePage && e.sourcePage === c.sourcePage));
  if (hit?.length) warnings.push(`${what} is also in ${hit.map(e => `${e.pack} (${e.file})`).join(', ')}`);
}
if (industry) { const b = imgs.map((im, i) => (Array.isArray(im.brands) ? 0 : i + 1)).filter(Boolean); if (b.length) warnings.push(`"brands" not recorded for image ${b.join(', ')} (list the logos you can read, or [])`); }
const views = new Set(imgs.map(im => im.viewpoint).filter(Boolean));
if (imgs.every(im => im.viewpoint) && views.size < Math.min(4, imgs.length)) warnings.push(`only ${views.size} different viewpoints`);
if (errors.length) { console.error('Not built. Fix pack.json or rerun the earlier steps:\n  - ' + errors.join('\n  - ')); process.exit(1); }

// ---------------------------------------------------------------- the rows
const site = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const yes = b => (b ? 'Yes' : 'No');
const rows = [];
imgs.forEach((im, i) => { const d = dl('image ' + (i + 1)); rows.push({ kind: `Image ${i + 1}: ${im.role}`, file: d.file, shows: im.shows, c: live(find(im.candidate), d, im), d, score: im.score, discipline: im.discipline, item: im }); });
for (const d of (downloads || []).filter(d => /^hero/.test(d.key))) {
  const h = heroes.find(x => find(x.candidate)?.id === d.id) || {};
  rows.push({ kind: d.key === 'hero' ? 'Hero (first choice)' : `Hero (alternative ${h.rank - 1})`, file: d.status === 'downloaded' ? d.file : '', shows: h.shows || '', c: live(find(d.id), d, h), d, score: null, discipline: h.discipline, item: h });
}
for (const r of pack.references || []) {
  const base = typeof r.candidate === 'string' ? find(r.candidate) || { title: r.candidate } : r.candidate || {};
  const c = { ...base, ...(r.override || {}) };
  c.licence = (r.override?.licenseRaw || !c.licence) ? licence(c.licenseRaw) : c.licence;
  const cleared = assetOk(c.licence);
  rows.push({ kind: 'Reference only', file: '', shows: r.shows || c.title || '', c, d: { status: 'link-only', reason: r.why || (cleared ? 'not downloaded' : 'not cleared for commercial use') }, score: null, cleared, discipline: r.discipline, item: r });
}

const header = ['Filename', 'Description', 'Original Image URL', 'Source Website', 'Source Page', 'Photographer', 'License', 'License URL', 'Commercial Use Permitted', 'Attribution Required', 'Credit Line', 'Share-Alike', 'Crops And Edits Allowed', 'Restrictions', 'Download Status', 'Licence Check', 'Pack Role', 'Weighted Score', 'Pixels', 'Size Note', 'Discipline'];
const table = rows.map(r => { const L = r.c.licence; return [r.file || '(link only)', r.shows, r.c.originalUrl || r.c.imageUrl || '', site(r.c.sourcePage), r.c.sourcePage || '', r.c.creator || 'unknown', L.name, L.url, yes(assetOk(L)), yes(L.attribution), L.attribution ? creditLine(r.c) : 'Not required (credit appreciated)', yes(L.shareAlike), yes(L.derivatives), [r.c.restrictions, L.note].filter(Boolean).join(' '), r.d.status === 'downloaded' ? 'Downloaded' : 'Link only: ' + (r.d.reason || ''), r.d.licenceCheck || 'not checked live (link only)', r.kind, r.score ?? '', r.d.width ? `${r.d.width}×${r.d.height}` : '', r.d.sizeNote || '', r.discipline || '']; });
writeFileSync(join(dir, 'sources.csv'), csv([header, ...table]));

// ---------------------------------------------------------------- README
const L = s => String(s || '').replace(/\n/g, ' ');
const inPack = rows.filter(r => r.file), unverified = inPack.filter(r => !r.d.licenceVerified);
const md = [];
md.push(`# Photo pack: ${pack.labTitle}`, '', `${pack.courseTitle || pack.course} · \`${pack.lab}\` · built ${today()} by the Mathlete visual researcher.`, '');
md.push(`These are real photographs of real places, people and equipment, found for this lab. ${unverified.length ? `Each licence was checked live where the photo lives (its Flickr page or its Wikimedia Commons record) when it was downloaded, except ${unverified.length} taken from the Openverse index only, which need a check by hand (listed below).` : 'Each licence was checked live where the photo lives (its Flickr page or its Wikimedia Commons record) when it was downloaded; the "Licence Check" column in sources.csv says how and when.'} **Nothing here is on the site yet:** placing a photo in a lab is a separate step (see "Using these on the site").`, '');
md.push('## Visual research summary', '', `**What the lab teaches.** ${L(pack.summary.teaches)}`, '', `**The mountain-bike connection.** ${L(pack.summary.mtbConnection)}`, '', `**Visual direction.** ${L(pack.summary.direction)}`, '', `**Why these photos work together.** ${L(pack.summary.together)}`, '');
md.push('## Hero image', '');
heroes.forEach(h => {
  const c = find(h.candidate), idx = imgs.findIndex(im => find(im.candidate)?.id === c.id), d = idx >= 0 ? dl('image ' + (idx + 1)) : (downloads.find(x => x.id === c.id) || {});
  const v = d.file && validation.files.find(x => x.file === d.file), crop = v ? (/^\d/.test(v.heroCrop16x9) ? ` Its 16:9 crop is ${v.heroCrop16x9}.` : ` Its 16:9 crop is ${v.heroCrop16x9.replace('too small', 'too small for the 1600 px rule')}.`) : '';
  md.push(`${h.rank === 1 ? '**First choice' : '**Alternative ' + (h.rank - 1)}:** ${shortTitle(h.creditTitle || c.title) || h.candidate}${d.file && d.status === 'downloaded' ? ` (\`${d.file}\`)` : ` (not downloaded${d.reason ? ': ' + d.reason : ''})`}, ${h.override?.creator || d.creator || c.creator || 'unknown'}, ${h.override?.licenseRaw ? licence(h.override.licenseRaw).name : d.licence || c.licence.name}.${crop}`, '',
    `- Relevance: ${L(h.relevance)}`, `- Composition: ${L(h.composition)}`, `- Learning objectives: ${L(h.objectives)}`, `- Best used as: ${L(h.use)}`, '');
});
md.push('## The photos', '', '| # | File | Role | What it shows | What it teaches | Where it goes | Licence | Score |', '|---|---|---|---|---|---|---|---|');
imgs.forEach((im, i) => { const d = dl('image ' + (i + 1)); md.push(`| ${i + 1} | \`${d.file}\` | ${im.role} | ${L(im.shows)} | ${L(im.purpose)} | ${L(im.placement)} | ${d.licence} | ${im.score} |`); });
const W = weightsFor(imgs[0]?.scores), NAMES = { education: 'educational relevance', industry: 'MTB industry authenticity', discipline: 'discipline relevance', culture: 'cultural credibility', relevance: 'educational relevance', authenticity: 'MTB authenticity', suitability: 'platform suitability' };
md.push('', 'Scores are weighted out of 10: ' + Object.entries(W).map(([k, w]) => `${NAMES[k] || k} ${Math.round(w * 100)}%`).join(', ') + '.' + (standard < 2 && sport === 'mtb' ? ' (Built under the original standard, before the industry-authenticity scoring.)' : ''), '');
if (warnings.length) md.push(`**Variety and coverage notes:** ${warnings.join('; ')}.`, '');
md.push('### Why each was chosen', '');
imgs.forEach((im, i) => md.push(`${i + 1}. **${im.role}.** ${L(im.why)}`));
md.push('');
if (industry) {
  const DN = d => ({ 'dirt-jump': 'Dirt jump', 'pump-track': 'Pump track', 'cross-country': 'Cross-country', 'bike-park': 'Bike park', 'trail-building': 'Trail building', 'bike-technology': 'Bike technology' })[d] || (d ? d[0].toUpperCase() + d.slice(1) : 'not given');
  const ctx = x => { const c = x.context || {}, parts = ['event', 'venue', 'athlete', 'session', 'park', 'location'].filter(k => c[k]).map(k => `${k[0].toUpperCase() + k.slice(1)}: ${L(c[k])}`); return parts.length ? `${parts.join(' · ')} (verified on ${c.source})` : 'no event, venue or athlete verified'; };
  const lic = r => (r.d.status === 'downloaded' ? (r.d.licenceVerified ? `Verified: ${r.d.licence}, ${r.d.licenceCheck}` : `Unverified: ${r.d.licence} from the Openverse index only; check by hand`) : 'Not in the pack');
  md.push('## Why these images are industry-credible', '');
  const scored = imgs.filter(im => im.scores?.industry);
  const mean = k => Math.round(scored.reduce((s, im) => s + im.scores[k], 0) / scored.length * 10) / 10;
  if (scored.length) md.push(`**Pack industry authenticity: ${mean('industry')}/10** (the mean of the photos' industry-authenticity scores; cultural credibility ${mean('culture')}/10; weighted score ${Math.round(imgs.reduce((s, im) => s + im.score, 0) / imgs.length * 10) / 10}/10).`, '');
  for (const r of rows.filter(r => r.file && r.item?.discipline)) {
    const x = r.item, cr = x.credibility || {};
    md.push(`### \`${r.file}\` (${r.kind})`, '', `- **Discipline:** ${DN(x.discipline)}`, `- **Subject:** ${L(r.shows)}`, `- **Context:** ${ctx(x)}`, `- **Photographer:** ${r.c.creator || 'unknown'}`);
    if (cr.authentic) md.push(`- **What makes it authentic:** ${L(cr.authentic)}`);
    if (cr.culture) md.push(`- **Connection to MTB culture:** ${L(cr.culture)}`);
    if (cr.compelling) md.push(`- **Why it's compelling:** ${L(cr.compelling)}`);
    md.push(`- **Educational connection:** ${L(x.purpose || x.objectives || '')}`);
    if (x.scores?.industry) md.push(`- **Authenticity:** ${x.scores.industry}/10 · cultural credibility ${x.scores.culture}/10 · discipline relevance ${x.scores.discipline}/10`);
    md.push(`- **Commercial licensing:** ${lic(r)}`, '');
  }
}
const refs = rows.filter(r => r.kind === 'Reference only');
if (refs.length) {
  md.push(industry ? '## Industry reference library (inspiration only, never production assets)' : '## Reference only (not in the pack)', '');
  if (industry) md.push('Photos found for their creative direction: style, composition, photographers, events. They are not approved for Mathlete to use; using one needs the rights holder\'s written permission (or a cleared licence, where noted).', '');
  const ok = refs.filter(r => r.cleared), no = refs.filter(r => !r.cleared);
  if (ok.length) { md.push('**Cleared licences, but not downloaded** (they can be added once the reason is resolved):', ''); ok.forEach(r => md.push(`- ${L(r.shows || r.c.title).replace(/\.$/, '')}: ${r.c.sourcePage || r.c.imageUrl} (${r.c.licence.name}${r.c.creator ? ', ' + r.c.creator : ''}). ${L(r.d.reason)}`)); md.push(''); }
  if (no.length) { md.push(`**Not cleared for Mathlete to use** (${no.map(r => r.c.licence.name).filter((v, i, a) => a.indexOf(v) === i).join(', ')}). Links to look at, not assets; using one needs the rights holder's written permission${no.some(r => r.c.licence.code === 'unknown') ? ', or, where the licence is unknown, finding out what it is first' : ''}:`, ''); no.forEach(r => md.push(`- ${L(r.shows || r.c.title).replace(/\.$/, '')}: ${r.c.sourcePage || r.c.imageUrl} (${r.c.licence.name}${r.c.creator ? ', ' + r.c.creator : ''}). ${L(r.d.reason)}`)); md.push(''); }
}
md.push('## Licensing', '');
const attrib = inPack.filter(r => r.c.licence.attribution);
md.push(attrib.length ? '**Credit these wherever they appear** (the lab lists credits under References, `board.credits`):' : 'No photo in the pack requires a credit, though crediting is good practice.', '');
attrib.forEach(r => md.push(`- \`${r.file}\`: ${creditLine(r.c)}`));
const sa = inPack.filter(r => r.c.licence.shareAlike), nd = inPack.filter(r => !r.c.licence.derivatives), rs = inPack.filter(r => r.c.restrictions || r.c.licence.note);
if (sa.length) md.push('', `**Share-alike:** an edited version (a crop counts) must carry the same licence: ${sa.map(r => '`' + r.file + '`').join(', ')}.`);
if (nd.length) md.push('', `**No crops or edits allowed:** ${nd.map(r => '`' + r.file + '`').join(', ')}.`);
if (rs.length) { md.push('', '**Other restrictions:**'); rs.forEach(r => md.push(`- \`${r.file}\`: ${[r.c.restrictions, r.c.licence.note].filter(Boolean).join(' ')}`)); }
const meta = validation.files.filter(f => f.metadata || f.gps);
md.push('', `**People and brands:** CC and public-domain licences cover the photographer's copyright only. They don't clear trademarks, logos or artworks shown in a photo (such as a sculpture), and they don't give permission from the people shown. Don't present a photo's real place, rider or brand as one of the lab's fictional ones, and caption each photo as real.`);
const branded = inPack.filter(r => r.item?.brands?.length);
if (branded.length) { md.push('', '**Readable brands** (trademarks the photo licence does not clear):'); branded.forEach(r => md.push(`- \`${r.file}\`: ${r.item.brands.join(', ')}`)); }
const fixed = inPack.filter(r => r.item?.override);
if (fixed.length) { md.push('', '**Credits corrected by hand** (two pages disagree; the stricter terms are used):'); fixed.forEach(r => md.push(`- \`${r.file}\`: ${L(r.item.override.why)} (${r.item.override.source})`)); }
const same = (a, b) => [a, b].map(s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '')).reduce((x, y) => x === y || x.includes(y) || y.includes(x));
const posted = inPack.filter(r => r.d.uploader && r.c.creator && !same(r.d.uploader, r.c.creator));
if (posted.length) md.push('', `**Uploaded by someone other than the named photographer** (often a copy of a Flickr photo or a second account; check the source page before publishing): ${posted.map(r => `\`${r.file}\` (${r.c.creator}, uploaded by ${r.d.uploader})`).join('; ')}.`);
const notDone = [...downloads.filter(d => d.status !== 'downloaded').map(d => `${d.key} (${d.status}: ${d.reason})`), ...unverified.map(r => `\`${r.file}\`: licence from the Openverse index only; check ${r.c.sourcePage} by hand`), ...refs.map(r => `reference "${shortTitle(r.shows, 50)}" (link only)`)];
md.push('', `**Not downloaded or not verified:** ${notDone.join('; ') || 'none. Every pack photo was downloaded, validated, and its licence checked live.'}`);
md.push('', '## Using these on the site', '', `1. The owner picks the photos to use.`, `2. Make web copies without location data: \`node .claude/skills/mathlete-visual-researcher/scripts/validate_images.mjs ${dir} --web-copy <folder>\`, then resize each to under 400 KB.${meta.length ? ` (${meta.length} file${meta.length > 1 ? 's carry' : ' carries'} EXIF/XMP data now${meta.some(f => f.gps) ? ', some with GPS' : ''}.)` : ''}`,
  `3. Put them in \`assets/photos/<Course>/<lab>/\`, give each an alt text and a caption that names the real place, and list the credits under References.`, `4. Run \`node scripts/check-site.mjs\`.`, '');
md.push('## Files', '', '- `NN-*.jpg`: the photos, as downloaded (full size, original metadata kept); `00-hero-*` are hero options that aren\'t among the numbered photos', '- `sources.csv`: one row per photo and reference: source, photographer, licence, how it was checked, credit, download status', '- `contact-sheet.html`: every photo on one page (open it in a browser)', '- `pack.json`: the researcher\'s choices; `research/`: candidates found, previews, downloads and validation', '');
md.push('## How the research was done', '', `Read: ${pack.inspected.map(p => '`' + p + '`').join(', ')}.`, '', 'Visual concepts considered before searching:', '');
pack.concepts.forEach(c => md.push(`- **${c.concept}**${c.kept === false ? ' (set aside)' : ''}: ${L(c.why || '')}${c.queries?.length ? ` Searched: ${c.queries.map(q => '“' + q + '”').join(', ')}.` : ''}`));
md.push('', `${allCands.length} candidates were found; ${(pack.rejected || []).length} were looked at closely and turned down${(pack.rejected || []).length ? ':' : '.'}`);
(pack.rejected || []).forEach(r => { const t = shortTitle(find(r.candidate)?.title || r.candidate, 60); md.push(`- ${r.reason.toLowerCase().startsWith(t.toLowerCase().slice(0, 20)) ? '' : t + ': '}${r.reason}`); });
writeFileSync(join(dir, 'README.md'), md.join('\n') + '\n');

// ---------------------------------------------------------------- contact sheet
const card = (r, big) => { const L2 = r.c.licence; return `<figure class="${big ? 'hero' : ''}"><img src="${esc(r.file)}" alt="${esc(r.shows)}" loading="lazy"><figcaption><b>${esc(r.kind)}</b>${r.score != null ? ` · score ${r.score}` : ''}<br>${esc(r.shows)}<br><span>${esc(r.c.creator || 'unknown')} · ${esc(L2.name)} · <a href="${esc(r.c.sourcePage)}">source</a> · ${esc(r.file)}${r.d.width ? ` · ${r.d.width}×${r.d.height}` : ''}</span></figcaption></figure>`; };
const heroRow = rows.find(r => r.c.id === find(heroes[0].candidate)?.id && r.file);
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Photo pack: ${esc(pack.labTitle)}</title>
<style>body{margin:0;padding:24px;background:#111417;color:#e8ecef;font:15px/1.45 Arial,sans-serif}h1{margin:0 0 4px;font-size:24px}p.l{color:#aab3ba;margin:0 0 20px;max-width:900px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:18px}figure{margin:0;background:#1b2025;border-radius:8px;overflow:hidden}figure img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover;background:#000}
figure.hero{grid-column:1/-1}figure.hero img{aspect-ratio:16/9}figcaption{padding:10px 12px}figcaption span{color:#9aa4ab;font-size:13px}a{color:#47DD2C}ul{color:#aab3ba}</style></head><body>
<h1>Photo pack: ${esc(pack.labTitle)}</h1><p class="l">${esc(pack.summary.direction)}</p>
<div class="g">${heroRow ? card({ ...heroRow, kind: 'Hero (first choice, 16:9 crop shown)' }, true) : ''}${inPack.map(r => card(r)).join('')}</div>
${refs.length ? `<h2>Reference only (not in the pack)</h2><ul>${refs.map(r => `<li><a href="${esc(r.c.sourcePage || r.c.imageUrl)}">${esc(r.shows || r.c.title)}</a> · ${esc(r.c.licence.name)}${r.cleared ? ' (cleared, not downloaded)' : ''}</li>`).join('')}</ul>` : ''}
</body></html>\n`;
writeFileSync(join(dir, 'contact-sheet.html'), html);

// ---------------------------------------------------------------- the two libraries (PRD visualResearchUpdate §10)
// photo-packs/library/: every approved production asset across packs, and every industry reference, kept apart.
if (packsRoot) {
  const lib = join(packsRoot, 'library'), packId = `${pack.course}/${pack.lab}`; mkdirSync(lib, { recursive: true });
  const update = (name, entries, cols) => {
    const f = join(lib, name + '.json'), old = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : [];
    const list = [...old.filter(e => e.pack !== packId), ...entries].sort((a, b) => (a.pack + a.file + a.title).localeCompare(b.pack + b.file + b.title));
    writeFileSync(f, JSON.stringify(list, null, 2) + '\n'); writeFileSync(join(lib, name + '.csv'), csv([cols, ...list.map(e => cols.map(k => e[k] ?? ''))]));
    return list.length;
  };
  const nProd = update('production-assets', inPack.map(r => ({ pack: packId, file: r.file, role: r.kind, discipline: r.discipline || '', title: r.c.title || '', photographer: r.c.creator || '', licence: r.c.licence.name, licenceUrl: r.c.licence.url, licenceCheck: r.d.licenceCheck || '', verified: r.d.licenceVerified ? 'yes' : 'no', credit: r.c.licence.attribution ? creditLine(r.c) : '', sourcePage: r.c.sourcePage || '', key: photoKey(r.c), addedOn: today() })),
    ['pack', 'file', 'role', 'discipline', 'title', 'photographer', 'licence', 'licenceUrl', 'licenceCheck', 'verified', 'credit', 'sourcePage', 'key', 'addedOn']);
  const nRef = update('industry-references', refs.map(r => ({ pack: packId, file: '', title: shortTitle(r.shows || r.c.title, 120), discipline: r.discipline || '', photographer: r.c.creator || '', licence: r.c.licence.name, cleared: r.cleared ? 'yes (not downloaded)' : 'no', why: L(r.d.reason), sourcePage: r.c.sourcePage || r.c.imageUrl || '', addedOn: today() })),
    ['pack', 'title', 'discipline', 'photographer', 'licence', 'cleared', 'why', 'sourcePage', 'addedOn']);
  console.log(`  libraries: ${join(lib, 'production-assets.csv')} (${nProd} assets), ${join(lib, 'industry-references.csv')} (${nRef} references)`);
}

// ---------------------------------------------------------------- ZIP
const zipPath = resolve(dirname(resolve(dir)), `${basename(resolve(dir))}-photo-pack.zip`);
if (existsSync(zipPath)) unlinkSync(zipPath);
const inZip = [...inPack.map(r => r.file), 'README.md', 'sources.csv', 'contact-sheet.html'];
execFileSync('zip', ['-q', '-X', zipPath, ...inZip], { cwd: resolve(dir) });
const listed = execFileSync('unzip', ['-Z1', zipPath]).toString().trim().split('\n');
const zipOk = inZip.every(f => listed.includes(f));

console.log(`Pack built: ${dir}`);
console.log(`  ${inPack.length} photos (${imgs.length} numbered + ${inPack.length - imgs.length} hero options), ${refs.length} reference-only links, hero: ${shortTitle(heroes[0].creditTitle || find(heroes[0].candidate)?.title, 60) || 'none'}`);
console.log(`  licences checked live: ${inPack.length - unverified.length} of ${inPack.length}` + (unverified.length ? ` (${unverified.map(r => r.file).join(', ')}: Openverse index only, check by hand)` : ''));
if (warnings.length) console.log('  notes: ' + warnings.join('; '));
console.log(`  sources.csv (${table.length} rows), README.md, contact-sheet.html`);
console.log(`  ZIP: ${zipPath} (${Math.round(statSync(zipPath).size / 1024)} KB, ${listed.length} files${zipOk ? ', all present' : ', MISSING FILES'})`);
process.exit(zipOk ? 0 : 1);

function courseZip(cdir) {
  if (!cdir || !existsSync(cdir)) { console.error('usage: create_photo_pack.mjs --course <course-dir>'); process.exit(2); }
  const packs = readdirSync(cdir).filter(d => existsSync(join(cdir, d, 'README.md')) && existsSync(join(cdir, d, 'sources.csv')));
  if (!packs.length) { console.error('No finished packs (README.md and sources.csv) in ' + cdir); process.exit(1); }
  const out = resolve(cdir, 'course-library.zip'); if (existsSync(out)) unlinkSync(out);
  const files = packs.flatMap(p => readdirSync(join(cdir, p)).filter(f => /\.(jpe?g|png|webp|gif|md|csv|html)$/i.test(f)).map(f => join(p, f)));
  execFileSync('zip', ['-q', '-X', out, ...files], { cwd: resolve(cdir) });
  console.log(`Course library: ${out} (${packs.length} packs: ${packs.join(', ')}; ${files.length} files, ${Math.round(statSync(out).size / 1024 / 1024 * 10) / 10} MB)`);
}
