// Offline tests for the visual researcher's scripts (.claude/skills/mathlete-visual-researcher/scripts):
// licence normalisation, file checks from real bytes, metadata stripping, scores, CSV,
// and a whole pack built from local files (no network).
//   node scripts/test-visual-researcher.mjs

import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const S = join(root, '.claude/skills/mathlete-visual-researcher/scripts');
const lib = await import(join(S, 'lib.mjs'));
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { if (ok) pass++; else fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : '  → ' + detail}`); };

// ---------------------------------------------------------------- licences
const L = lib.licence;
check('Licences: Openverse codes normalise (by 2.0, by-sa 4.0, cc0, pdm)', L('by', '2.0').name === 'CC BY 2.0' && L('by', '2.0').url === 'https://creativecommons.org/licenses/by/2.0/' && L('by-sa', '4.0').shareAlike && L('cc0').commercial && !L('cc0').attribution && L('pdm').code === 'pdm');
check('Licences: Wikimedia short names normalise ("CC BY-SA 3.0", "Public domain", "CC0", "CC BY 2.0 de")', L('CC BY-SA 3.0').code === 'by-sa' && L('CC BY-SA 3.0').version === '3.0' && L('Public domain').code === 'pd' && L('CC0').code === 'cc0' && L('CC BY 2.0 de').code === 'by');
check('Licences: non-commercial, editorial, all-rights-reserved and unknown are never assets', ['by-nc', 'by-nc-sa', 'by-nc-nd', 'editorial', 'All rights reserved', '', 'Some odd licence'].every(s => !lib.assetOk(L(s))));
check('Licences: BY-ND is commercial but allows no crops; GFDL is not an asset', L('by-nd', '2.0').commercial && !L('by-nd').derivatives && !lib.assetOk(L('GFDL')));
check('Licences: Flickr page numbers map (4 = BY 2.0, 2 = BY-NC, 9 = CC0, 7 and unknown numbers are checked by hand)', lib.flickrLicence(4).name === 'CC BY 2.0' && !lib.assetOk(lib.flickrLicence(2)) && lib.flickrLicence(9).code === 'cc0' && lib.flickrLicence(7).code === 'unknown' && lib.flickrLicence(99).code === 'unknown');
check('Credit line names title, creator, licence and page', lib.creditLine({ title: 'Trail bridge', creator: 'A. Builder', licence: L('by', '2.0'), sourcePage: 'https://x/1' }) === '“Trail bridge” by A. Builder, CC BY 2.0 (https://x/1)');
check('Credit line: an untitled photo says "Untitled photo", creditTitle wins, long titles are shortened', lib.creditLine({ title: '', creator: 'B', licence: L('cc0') }) === 'Untitled photo by B, CC0 1.0' && lib.creditLine({ title: 'IMG_0042.jpg', creditTitle: 'Bridge deck', licence: L('by', '2.0') }).startsWith('“Bridge deck”') && lib.creditLine({ title: 'x '.repeat(80), licence: L('by', '2.0') }).includes('…'));
check('Creator: HTML, contact notes and second lines are removed', lib.cleanCreator('<a href="u">Jane Doe</a> (if there is an issue please contact me at jd@x.org)') === 'Jane Doe' && lib.cleanCreator('Sam Roe\nUploaded by bot') === 'Sam Roe');
check('Dates are local YYYY-MM-DD', /^\d{4}-\d\d-\d\d$/.test(lib.today()) && lib.today() === new Date().toLocaleDateString('en-CA'));
const orig = 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Les_Gets_(36455114651).jpg';
check('Wikimedia: big files fall back 3840 → 1920 → original; standard widths only; small files go straight to the original', JSON.stringify(lib.commonsDownloads(orig, 5000).map(u => (u.match(/\/(\d+)px-/) || [, 'orig'])[1])) === '["3840","1920","orig"]' && lib.commonsDownloads(orig, 3000).length === 1 && lib.WM_WIDTHS.every(w => [500, 960, 1280, 1920, 3840].includes(w)));
check('Same photo on two sites: the Flickr id is read from a Flickr page and from a Commons copy\'s title', lib.flickrId({ sourcePage: 'https://www.flickr.com/photos/someone/36455114651' }) === '36455114651' && lib.flickrId({ title: 'Les Gets Bike Park (36455114651).jpg' }) === '36455114651' && lib.photoKey({ sourcePage: 'https://www.flickr.com/photos/a/36455114651' }) === lib.photoKey({ title: 'Les Gets Bike Park (36455114651)' }));

// ---------------------------------------------------------------- image bytes
const seg = (m, body) => { const b = Buffer.alloc(4 + body.length); b[0] = 0xFF; b[1] = m; b.writeUInt16BE(body.length + 2, 2); body.copy(b, 4); return b; };
const sof = (w, h) => { const b = Buffer.alloc(15); b[0] = 8; b.writeUInt16BE(h, 1); b.writeUInt16BE(w, 3); b[5] = 3; return b; };
const exif = Buffer.concat([Buffer.from('Exif\0\0MM\0*\0\0\0\x08\0\x01'), Buffer.from([0x88, 0x25]), Buffer.alloc(10)]);
const jpeg = (w, h, { meta = true, end = true } = {}) => Buffer.concat([Buffer.from([0xFF, 0xD8]), seg(0xE0, Buffer.from('JFIF\0\x01\x01\0\0\x01\0\x01\0\0')), meta ? seg(0xE1, exif) : Buffer.alloc(0), seg(0xE2, Buffer.from('ICC_PROFILE\0xx')), seg(0xFE, Buffer.from('a comment')), seg(0xC0, sof(w, h)), seg(0xDA, Buffer.from([1, 1, 0, 0, 0x3F, 0])), Buffer.from([0x12, 0x34, 0x56]), end ? Buffer.from([0xFF, 0xD9]) : Buffer.alloc(0)]);
const png = (w, h) => { const b = Buffer.alloc(57); Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]).copy(b); b.writeUInt32BE(13, 8); b.write('IHDR', 12); b.writeUInt32BE(w, 16); b.writeUInt32BE(h, 20); b.write('IEND', 49); return b; };
const s1 = lib.sniff(jpeg(2400, 1600));
check('JPEG: size, completeness, EXIF and GPS read from the bytes', s1.format === 'jpeg' && s1.width === 2400 && s1.height === 1600 && s1.complete && s1.metadata && s1.gps, JSON.stringify(s1));
check('Same photo through two providers: a Commons original (with tracking parameters) and its %-encoded /thumb/ copy share one key', lib.photoKey({ originalUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Avant_La_Nuit_(89631909).jpeg?utm_source=commons.wikimedia.org' }) === lib.photoKey({ imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Avant_La_Nuit_%2889631909%29.jpeg/500px-Avant_La_Nuit_%2889631909%29.jpeg' }));
check('JPEG: a cut-short file is caught', lib.sniff(jpeg(2400, 1600, { end: false })).complete === false);
check('JPEG: bytes after the end marker (padding, a trailer) don\'t make a complete file "incomplete"', lib.sniff(Buffer.concat([jpeg(2400, 1600), Buffer.alloc(64)])).complete === true && lib.sniff(Buffer.concat([jpeg(2400, 1600), Buffer.from('trailer data')])).complete === true);
check('PNG and an HTML error page are told apart', lib.sniff(png(1200, 800)).format === 'png' && lib.sniff(png(1200, 800)).width === 1200 && lib.sniff(Buffer.from('<!DOCTYPE html><html>busy</html>')).format === 'html');
const stripped = lib.stripJpeg(jpeg(2400, 1600)), s2 = lib.sniff(stripped);
check('Stripping removes EXIF/GPS and comments, keeps the ICC profile, size and image data', !s2.metadata && !s2.gps && s2.width === 2400 && s2.complete && stripped.includes(Buffer.from('ICC_PROFILE')) && !stripped.includes(Buffer.from('a comment')));
check('16:9 hero crop: 2400×1600 gives 2400×1350; 1200×1600 is too small', lib.heroCrop({ width: 2400, height: 1600 }).width === 2400 && lib.heroCrop({ width: 2400, height: 1600 }).height === 1350 && !lib.heroCrop({ width: 1200, height: 1600 }).ok);

// ---------------------------------------------------------------- scores and text
const sc = { relevance: 9, authenticity: 8, composition: 7, quality: 8, distinctiveness: 6, suitability: 7 };
check('Weighted score: 0.30·9 + 0.20·8 + 0.15·7 + 0.15·8 + 0.10·6 + 0.10·7 = 7.9', lib.weighted(sc) === 7.9 && Math.abs(Object.values(lib.WEIGHTS).reduce((a, b) => a + b, 0) - 1) < 1e-9);
let threw = false; try { lib.weighted({ ...sc, quality: 11 }); } catch { threw = true; }
check('Weighted score refuses a score outside 1–10', threw);
const scM = { education: 9, industry: 8, quality: 8, discipline: 7, composition: 7, culture: 6, distinctiveness: 10 };
check('MTB industry score: 0.20·9 + 0.25·8 + 0.15·8 + 0.15·7 + 0.10·7 + 0.10·6 + 0.05·10 = 7.85 → 7.9; weights sum to 1; the scheme is picked from the keys', Math.abs(Object.values(lib.WEIGHTS_MTB).reduce((a, b) => a + b, 0) - 1) < 1e-9 && lib.weightsFor(scM) === lib.WEIGHTS_MTB && lib.weightsFor(sc) === lib.WEIGHTS && Math.abs(lib.weighted(scM) - 7.9) < 0.051, String(lib.weighted(scM)));
check('CSV quotes commas, quotes and new lines', lib.csv([['a,b', 'say "hi"', 'x\ny']]) === '"a,b","say ""hi""","x\ny"\n');
check('The search client name carries no person, project or contact details', !/@|mathlete|will/i.test(lib.UA));

// ---------------------------------------------------------------- a whole pack, offline
const tmp = mkdtempSync(join(tmpdir(), 'vr-')), P = join(tmp, 'geometry', 'demo-lab');
mkdirSync(join(P, 'research'), { recursive: true });
const cand = (id, lic, extra = {}) => ({ id, provider: 'openverse', source: 'example', title: 'Photo ' + id, creator: 'Someone', sourcePage: 'https://example.org/' + id, imageUrl: 'https://example.org/' + id + '.jpg', width: 2400, height: 1600, licenseRaw: lic, licence: L(...lic.split(' ')), restrictions: '', foundOn: '2026-12-16', assetOk: lib.assetOk(L(...lic.split(' '))), ...extra });
const cands = [cand('a', 'by 2.0'), cand('b', 'cc0'), cand('c', 'by-sa 4.0'), cand('d', 'by-nc 2.0')];
writeFileSync(join(P, 'research/candidates.json'), JSON.stringify(cands));
// The files the download step would have written (the network step is tested live, not here).
const files = { 'image 1': ['01-context.jpg', jpeg(2400, 1600)], 'image 2': ['02-detail.jpg', jpeg(1600, 2400, { meta: false })], 'image 3': ['03-overhead.jpg', jpeg(2000, 1125)] };
const downloads = Object.entries(files).map(([key, [file, b]], i) => { writeFileSync(join(P, file), b); const s = lib.sniff(b); return { key, base: file.replace('.jpg', ''), id: cands[i].id, status: 'downloaded', file, sha256: lib.sha256(b), bytes: b.length, width: s.width, height: s.height, sourcePage: cands[i].sourcePage, licence: cands[i].licence.name, licenceInfo: cands[i].licence, licenceCheck: 'test', licenceVerified: true }; });
writeFileSync(join(P, 'research/downloads.json'), JSON.stringify(downloads));
const im = (candidate, name, role) => ({ candidate, name, role, shows: 'A real ' + name, purpose: 'Shows ' + name, placement: 'Lesson 1', scores: sc, why: 'Because' });
const pack = { standard: 1, sport: 'mtb', course: 'geometry', courseTitle: 'Geometry', lab: 'demo-lab', labTitle: 'Demo Lab', inspected: ['docs/DEMO.md'], candidates: 'research/candidates.json',
  summary: { teaches: 'Polygons.', mtbConnection: 'Trail signs.', direction: 'Real signs.', together: 'Wide, close and overhead.' },
  concepts: ['signs', 'maps', 'junctions', 'aerials', 'builders'].map(c => ({ concept: c, queries: [c], kept: true, why: 'x' })),
  images: [im('a', 'context', 'Context'), im('b', 'detail', 'Technical detail'), im('c', 'overhead', 'Overhead')],
  hero: [{ rank: 1, candidate: 'a', relevance: 'r', composition: 'c', objectives: 'o', use: 'hero' }],
  references: [{ candidate: 'd', shows: 'A non-commercial photo', why: 'CC BY-NC: reference only' }], rejected: [{ candidate: 'b', reason: 'test' }] };
writeFileSync(join(P, 'pack.json'), JSON.stringify(pack));
const node = process.execPath, run = (script, ...a) => spawnSync(node, [join(S, script), ...a], { encoding: 'utf8' });
const v = run('validate_images.mjs', P, '--web-copy', join(tmp, 'web'));
check('Validate: three good files pass, and the EXIF one is flagged for stripping', v.status === 0 && /3 files checked, 3 OK/.test(v.stdout) && /EXIF|GPS/.test(v.stdout), v.stdout + v.stderr);
check('Validate: web copies have no metadata', lib.sniff(readFileSync(join(tmp, 'web', '01-context.jpg'))).metadata === false);
const c = run('create_photo_pack.mjs', P);
check('Pack: builds sources.csv, README, contact sheet and a ZIP holding all of them', c.status === 0 && ['sources.csv', 'README.md', 'contact-sheet.html'].every(f => existsSync(join(P, f))) && existsSync(join(tmp, 'geometry', 'demo-lab-photo-pack.zip')), c.stdout + c.stderr);
const rows = readFileSync(join(P, 'sources.csv'), 'utf8').trim().split('\n');
check('Pack: sources.csv has the PRD columns and one row per photo and reference (4)', rows.length === 5 && ['Filename', 'Original Image URL', 'Photographer', 'License', 'License URL', 'Commercial Use Permitted', 'Attribution Required', 'Download Status'].every(h => rows[0].includes(h)), rows[0]);
check('Pack: the non-commercial reference is listed as link-only and not commercial', /\(link only\).*CC BY-NC 2\.0.*,No,.*Link only/.test(rows[4]), rows[4]);
const readme = readFileSync(join(P, 'README.md'), 'utf8');
check('Pack: README has the summary, hero, photo table with computed scores, licensing and share-alike note', /## Visual research summary/.test(readme) && /\*\*First choice:\*\*/.test(readme) && /\| 1 \| `01-context.jpg` \| Context \|.*\| 7\.9 \|/.test(readme) && /Share-alike/.test(readme) && /Reference only/.test(readme));
check('Pack: README says how licences were checked, lists the non-commercial reference as not cleared, and has no "undefined"', /checked live/.test(readme) && /Not cleared for Mathlete to use/.test(readme) && !/undefined/.test(readme) && /Licence Check/.test(rows[0]));
writeFileSync(join(P, 'research/grid-09.html'), 'old'); const g = run('preview_grid.mjs', P);
check('Preview grid: numbered sheets and a legend, with candidates lacking a preview marked and old sheets removed', g.status === 0 && !existsSync(join(P, 'research/grid-09.html')) && existsSync(join(P, 'research/grid-01.html')) && /^\s+1  a  2400×1600  CC BY 2\.0  Photo a  \(no preview\)$/m.test(readFileSync(join(P, 'research/grid-legend.txt'), 'utf8')), g.stdout + g.stderr);
// Refusals
const bad = { ...pack, images: [...pack.images, im('d', 'nc', 'Human interaction')] };
writeFileSync(join(P, 'pack.json'), JSON.stringify(bad));
const r1 = run('create_photo_pack.mjs', P);
check('Pack: refuses a chosen photo that wasn\'t downloaded (no link-only photo in the pack)', r1.status === 1 && /image 4: no download entry/.test(r1.stderr), r1.stderr);
// The licence changed since the search: the download's live check says BY-NC.
writeFileSync(join(P, 'pack.json'), JSON.stringify(pack));
const live = downloads.map((d, i) => i ? d : { ...d, licence: 'CC BY-NC 2.0', licenceInfo: L('by-nc', '2.0') });
writeFileSync(join(P, 'research/downloads.json'), JSON.stringify(live));
const r1b = run('create_photo_pack.mjs', P);
check('Pack: refuses when downloads changed after validation', r1b.status === 1 && /changed after the last validation/.test(r1b.stderr), r1b.stderr);
run('validate_images.mjs', P);
const r1c = run('create_photo_pack.mjs', P);
check('Pack: uses the live licence, not the search index (index BY 2.0, live BY-NC → refused)', r1c.status === 1 && /image 1: the live licence, CC BY-NC 2\.0, isn't cleared/.test(r1c.stderr), r1c.stderr);
writeFileSync(join(P, 'research/downloads.json'), JSON.stringify(downloads));
run('validate_images.mjs', P);
writeFileSync(join(P, 'pack.json'), JSON.stringify({ ...pack, concepts: pack.concepts.slice(0, 2) }));
const r2 = run('create_photo_pack.mjs', P);
check('Pack: refuses a pack that skipped the research plan (fewer than 5 concepts)', r2.status === 1 && /5–10 visual concepts/.test(r2.stderr));
writeFileSync(join(P, 'pack.json'), JSON.stringify(pack));
writeFileSync(join(P, '02-detail.jpg'), Buffer.from('<html>error</html>'));
const r3 = run('validate_images.mjs', P);
check('Validate: an HTML page saved as .jpg fails, and so does a changed file', r3.status === 1 && /not an image/.test(r3.stdout) && /changed since download/.test(r3.stdout), r3.stdout);
const r4 = run('create_photo_pack.mjs', P);
check('Pack: refuses to build after a failed validation', r4.status === 1 && /failed validation/.test(r4.stderr), r4.stderr);
// Download step refuses non-commercial and unknown ids without touching the network.
writeFileSync(join(P, 'pack.json'), JSON.stringify({ ...pack, images: [im('d', 'nc', 'Context'), im('zz', 'missing', 'Detail')], hero: [] }));
const d = run('download_images.mjs', P), dl = JSON.parse(readFileSync(join(P, 'research/downloads.json'), 'utf8'));
check('Download: a non-commercial licence is link-only (not fetched), an unknown id fails, nothing is substituted', dl[0].status === 'link-only' && /not cleared/.test(dl[0].reason) && dl[1].status === 'failed' && !existsSync(join(P, '01-nc.jpg')) && d.status === 1, JSON.stringify(dl));
check('Download: files from the earlier run that are no longer in the pack are removed and listed', !existsSync(join(P, '01-context.jpg')) && !existsSync(join(P, '03-overhead.jpg')) && /Removed files from an earlier run.*01-context\.jpg/.test(d.stdout), d.stdout);
// ---------------------------------------------------------------- standard 2: the MTB industry standard
const Q = join(tmp, 'photo-packs', 'geometry', 'industry-lab'); mkdirSync(join(Q, 'research'), { recursive: true });
writeFileSync(join(Q, 'research/candidates.json'), JSON.stringify(cands));
const dl2 = Object.entries(files).map(([key, [file, b]], i) => { writeFileSync(join(Q, file), b); const s = lib.sniff(b); return { key, base: file.replace('.jpg', ''), id: cands[i].id, status: 'downloaded', file, sha256: lib.sha256(b), bytes: b.length, width: s.width, height: s.height, sourcePage: cands[i].sourcePage, licence: cands[i].licence.name, licenceInfo: cands[i].licence, licenceCheck: 'test', licenceVerified: true }; });
writeFileSync(join(Q, 'research/downloads.json'), JSON.stringify(dl2));
run('validate_images.mjs', Q);
const cred = { authentic: 'A real build crew', culture: 'Slopestyle course building', compelling: 'Dust and low sun' };
const imM = (candidate, name, role, discipline, extra = {}) => ({ ...im(candidate, name, role), discipline, scores: scM, credibility: cred, ...extra });
const ind = { ...pack, standard: 2, lab: 'industry-lab', labTitle: 'Industry Lab',
  images: [imM('a', 'context', 'Context', 'slopestyle', { context: { event: 'A real event', source: 'https://example.org/a' } }), imM('b', 'detail', 'Technical detail', 'bike-technology'), imM('c', 'overhead', 'Overhead', 'trail-building')],
  hero: [{ ...pack.hero[0], discipline: 'slopestyle' }], references: [{ candidate: 'd', discipline: 'freeride', shows: 'An editorial freeride photo', why: 'CC BY-NC: reference only' }] };
const { standard: _s, ...noStd } = ind;
writeFileSync(join(Q, 'pack.json'), JSON.stringify({ ...noStd, images: pack.images, hero: pack.hero }));
const q1 = run('create_photo_pack.mjs', Q);
check('Standard 2 is the default for MTB: an old-style pack is refused for its scores, discipline and credibility', q1.status === 1 && /industry scheme/.test(q1.stderr) && /"discipline" must be one of/.test(q1.stderr) && /credibility\.authentic is missing/.test(q1.stderr) && /hero rank 1: "discipline"/.test(q1.stderr), q1.stderr);
writeFileSync(join(Q, 'pack.json'), JSON.stringify({ ...ind, images: [imM('a', 'context', 'Context', 'slopestyle', { context: { event: 'Guessed event' } }), ...ind.images.slice(1)] }));
const q2 = run('create_photo_pack.mjs', Q);
check('Standard 2: an event or venue without the page it was verified on is refused', q2.status === 1 && /context details need context\.source/.test(q2.stderr), q2.stderr);
writeFileSync(join(Q, 'pack.json'), JSON.stringify({ ...ind, sport: 'ski', images: pack.images, hero: pack.hero }));
const q3 = run('create_photo_pack.mjs', Q);
check('Other sports keep the general scheme (no industry fields needed)', q3.status === 0, q3.stderr);
writeFileSync(join(Q, 'pack.json'), JSON.stringify(ind));
const q4 = run('create_photo_pack.mjs', Q), rd = readFileSync(join(Q, 'README.md'), 'utf8');
check('Standard 2 builds, with the industry-credibility section, the pack score and verified context', q4.status === 0 && /## Why these images are industry-credible/.test(rd) && /Pack industry authenticity: 8\/10/.test(rd) && /A real event/.test(rd) && /educational relevance 20%/.test(rd), q4.stderr + rd.slice(0, 400));
check('Standard 2: the references are the industry reference library, and the CSV has a Discipline column', /## Industry reference library \(inspiration only, never production assets\)/.test(rd) && /Discipline/.test(readFileSync(join(Q, 'sources.csv'), 'utf8').split('\n')[0]));
const LIB = join(tmp, 'photo-packs', 'library'), prod = existsSync(join(LIB, 'production-assets.json')) ? JSON.parse(readFileSync(join(LIB, 'production-assets.json'), 'utf8')) : [], refsL = existsSync(join(LIB, 'industry-references.json')) ? JSON.parse(readFileSync(join(LIB, 'industry-references.json'), 'utf8')) : [];
check('Libraries: approved assets and industry references are written apart, the non-commercial photo only as a reference', prod.length === 3 && prod.every(e => e.pack === 'geometry/industry-lab' && e.verified === 'yes') && prod.some(e => e.discipline === 'slopestyle') && refsL.length === 1 && refsL[0].cleared === 'no' && !prod.some(e => /example\.org\/d$/.test(e.sourcePage)), JSON.stringify({ prod, refsL }));
run('create_photo_pack.mjs', Q);
check('Libraries: rebuilding a pack replaces its rows rather than adding them again', JSON.parse(readFileSync(join(LIB, 'production-assets.json'), 'utf8')).length === 3);
// ---------------------------------------------------------------- fixes from the three-discipline test (PRD §15, 2026-12-16)
check('Licences: a country version keeps its name and link (CC BY-SA 3.0 AU)', L('CC BY-SA 3.0 au').name === 'CC BY-SA 3.0 AU' && L('CC BY-SA 3.0 au').url.endsWith('/by-sa/3.0/au/') && L('CC BY-SA 3.0').name === 'CC BY-SA 3.0');
check('Creator: "Photo by" isn\'t part of the name', lib.cleanCreator('Photo by Joe Mabel') === 'Joe Mabel' && lib.cleanCreator('Photography Byrne') === 'Photography Byrne');
const folded = [{ id: 'wm:12', alsoAt: ['ov:abc https://x/1'] }, { id: 'wm:123' }];
check('A folded duplicate\'s id still finds its photo; an ambiguous start of an id does not', lib.findCandidate(folded, 'ov:abc')?.id === 'wm:12' && lib.findCandidate(folded, 'wm:12')?.id === 'wm:12' && !lib.findCandidate(folded, 'wm:1'));
check('Retries wait as long as the server asks, and at least 4, 8, 16 s', lib.retryWait('600', 0) === 600000 && lib.retryWait(null, 0) === 4000 && lib.retryWait('1', 2) === 16000);
const realFetch = globalThis.fetch; let calls = 0;
globalThis.fetch = async () => { calls++; return new Response('', { status: 429, headers: { 'retry-after': '600' } }); };
let said = ''; try { await lib.get('https://upload.wikimedia.org/some/long/file.jpg', { maxWait: 30000 }); } catch (e) { said = e.message; } globalThis.fetch = realFetch;
check('A server asking for a longer wait than allowed ends the try at once, saying so', calls === 1 && /HTTP 429/.test(said) && /600 s wait/.test(said) && said.includes('some/long/file.jpg'), said);
run('preview_grid.mjs', Q); const full = readFileSync(join(Q, 'research/grid-legend.txt'), 'utf8'); run('preview_grid.mjs', Q, '--only', 'c');
check('Preview grid: --only writes its own sheet and leaves the full sheets and legend alone', readFileSync(join(Q, 'research/grid-legend.txt'), 'utf8') === full && existsSync(join(Q, 'research/grid-01.html')) && /^\s+1  c /.test(readFileSync(join(Q, 'research/pick-legend.txt'), 'utf8')));
const R = join(tmp, 'photo-packs', 'physics', 'second-lab'); mkdirSync(join(R, 'research'), { recursive: true });
for (const [file, b] of Object.values(files)) writeFileSync(join(R, file), b);
writeFileSync(join(R, 'research/candidates.json'), JSON.stringify(cands));
writeFileSync(join(R, 'research/downloads.json'), JSON.stringify(dl2.map((x, i) => (i ? x : { ...x, uploader: 'Another Account' })))); run('validate_images.mjs', R);
const fix = o => ({ ...ind, course: 'physics', lab: 'second-lab', images: ind.images.map((x, i) => (i === 1 ? { ...x, brands: ['Deere'], override: o } : { ...x, brands: [] })) });
writeFileSync(join(R, 'pack.json'), JSON.stringify(fix({ creator: 'Real Photographer', licenseRaw: 'by 2.0', source: 'https://example.org/flickr', why: 'The original page says CC BY 2.0' })));
const s4 = run('create_photo_pack.mjs', R), rs = s4.status === 0 ? readFileSync(join(R, 'README.md'), 'utf8') : '';
check('Pack: warns when a photo is already in another pack', /image 1 is also in geometry\/industry-lab/.test(s4.stdout), s4.stdout + s4.stderr);
check('Pack: readable brands, a corrected credit and a different uploader are all written in the README', /Readable brands.*\n- `02-detail\.jpg`: Deere/.test(rs) && /Credits corrected by hand/.test(rs) && /by Real Photographer, CC BY 2\.0/.test(rs) && /Uploaded by someone other/.test(rs) && /uploaded by Another Account/.test(rs));
writeFileSync(join(R, 'pack.json'), JSON.stringify({ ...fix(undefined), images: ind.images.map((x, i) => (i === 2 ? { ...x, override: { licenseRaw: 'by 2.0', source: 'https://example.org/x', why: 'no' } } : x)) }));
const s5 = run('create_photo_pack.mjs', R);
check('Pack: an override can\'t loosen a licence (share-alike to CC BY is refused)', s5.status === 1 && /may only make the licence stricter/.test(s5.stderr), s5.stderr);
const src = readFileSync(join(S, 'search_images.mjs'), 'utf8');
check('Search: a missing category is an error, and uploads can be searched by account', /there is no Commons category called/.test(src) && /mode === 'uploader'/.test(src));
check('photo-packs/ is git-ignored (the repository is public)', /^photo-packs\/$/m.test(readFileSync(join(root, '.gitignore'), 'utf8')));
rmSync(tmp, { recursive: true, force: true });

console.log(`\n${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
