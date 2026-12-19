#!/usr/bin/env node
// Tests for Our Story (product-specs/FounderStory.md, docs/OUR-STORY.md):
// the story model starts blank, the formatting language is parsed safely,
// links can't run scripts, empty sections stay hidden, and the SQL keeps
// drafts away from visitors. Offline: no database, no browser.
//   node scripts/test-story.mjs   (add -v to list every check)

import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const ctx = {}; vm.createContext(ctx); vm.runInContext(read('js/story-common.js'), ctx);
const S = ctx.MathleteStory;

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail).slice(0, 500) : ''}`); };
const strings = v => Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : typeof v === 'string' ? [v] : [];
const J = x => JSON.parse(JSON.stringify(x));

// ---- 1. The story starts blank ----
const b = S.blank();
ok('Every text field of the blank story is empty (no invented words)', strings(b).every(t => t === ''), strings(b).filter(Boolean));
ok('The blank story has the six sections, five belief slots, and no photos or milestones', ['hero', 'founder', 'origin', 'beliefs', 'future', 'closing'].every(k => b[k]) && b.beliefs.items.length === 5 && b.founder.photos.length === 0 && b.origin.milestones.length === 0);
ok('A blank story shows no section, and counts as empty', Object.values(J(S.sections(b))).every(v => v === false) && S.anything(b) === false);
ok('Normalizing nothing (or junk) gives the blank story', JSON.stringify(S.normalize(null)) === JSON.stringify(b) && JSON.stringify(S.normalize('x')) === JSON.stringify(b) && JSON.stringify(S.normalize({ hero: 5 })) === JSON.stringify(b));

// ---- 2. Normalizing keeps the shape and drops the rest ----
const n = S.normalize({ hero: { headline: 'H', extra: 'x' }, founder: { name: 7, photos: Array(9).fill({ image: 'abcdefgh-1234.jpg', alt: 'a' }) }, beliefs: { items: [{ heading: 'One' }] }, sneaky: 1 });
ok('Unknown fields are dropped; non-strings become empty', !('sneaky' in n) && !('extra' in n.hero) && n.hero.headline === 'H' && n.founder.name === '');
ok('Photo lists are capped at 6, beliefs padded to 5', n.founder.photos.length === S.MAX_PHOTOS && n.beliefs.items.length === 5 && n.beliefs.items[0].heading === 'One');
ok('A photo path must be a random .jpg name in the bucket (no paths, no other buckets)', ['../x.jpg', 'a/b.jpg', 'https://x/y.jpg', 'short.jpg', 'ABCDEFGHIJ.jpg', 'abcdefgh.png'].every(p => S.normalize({ hero: { photo: { image: p } } }).hero.photo.image === '')
  && S.normalize({ hero: { photo: { image: '0f6c1d2e-9a7b-4c3d-8e1f-2a3b4c5d6e7f.jpg' } } }).hero.photo.image !== '');
ok('Long text is bounded (a 50,000-character bio keeps 20,000)', S.normalize({ founder: { bio: 'x'.repeat(50000) } }).founder.bio.length === 20000);

// ---- 3. Sections show only when they have something ----
const one = S.normalize({ origin: { body: 'It started on a trail.' } });
ok('One filled section: only that section shows', JSON.stringify(J(S.sections(one))) === JSON.stringify({ hero: false, founder: false, origin: true, beliefs: false, future: false, closing: false }) && S.anything(one));
ok('Whitespace alone doesn’t count as content', S.anything(S.normalize({ hero: { headline: '   \n ' } })) === false);
ok('A belief slot counts once it has a heading, a paragraph or an image', S.sections(S.normalize({ beliefs: { items: [{}, { body: 'x' }] } })).beliefs === true);
ok('The closing button needs both its text and a safe address', S.button({ buttonText: 'Go', buttonUrl: '' }) === null && S.button({ buttonText: '', buttonUrl: 'book.html' }) === null
  && S.button({ buttonText: 'Go', buttonUrl: 'javascript:alert(1)' }) === null && J(S.button({ buttonText: ' Go ', buttonUrl: 'book.html' })).url === 'book.html');

// ---- 4. Links can't run anything ----
const good = ['https://example.org/a?b=1', 'http://example.org', 'mailto:someone@example.org', 'tutoring.html', 'classes/', '/about.html', 'our-story/#founder'];
const bad = ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,x', 'vbscript:x', '//evil.example', 'file:///etc/passwd', 'https://a b', 'x"onmouseover=1', ''];
ok('Safe links: https, http, mailto and pages on this site', good.every(u => S.safeUrl(u) === u), good.filter(u => S.safeUrl(u) !== u));
ok('Unsafe links are refused (javascript:, data:, other schemes, //host, spaces, quotes)', bad.every(u => S.safeUrl(u) === null), bad.filter(u => S.safeUrl(u) !== null));

// ---- 5. The formatting language ----
const inl = J(S.inline('A **bold** and *italic* [link](https://example.org) end'));
ok('Bold, italic and links are parsed', inl.length === 7 && inl[1].b[0] === 'bold' && inl[3].i[0] === 'italic' && inl[5].a === 'https://example.org' && inl[5].c[0] === 'link', inl);
ok('An unsafe link stays as plain text', JSON.stringify(J(S.inline('[x](javascript:alert(1))'))).indexOf('"a"') === -1);
ok('HTML is never markup: tags stay as literal text', J(S.inline('<img src=x onerror=alert(1)>'))[0] === '<img src=x onerror=alert(1)>');
const bl = J(S.blocks('First line\nsame paragraph.\n\n> A pull\n> quote\n\n## A heading\n\n[photo 2]\n\nLast.'));
ok('Blocks: paragraphs join lines, > is a pull quote, ## a subheading, [photo n] a placed photo', bl.length === 5 && bl[0].p[0] === 'First line same paragraph.' && bl[1].q[0] === 'A pull quote' && bl[2].h[0] === 'A heading' && bl[3].photo === 2 && bl[4].p[0] === 'Last.', bl);
ok('Windows line endings work', J(S.blocks('a\r\n\r\nb')).length === 2);

// ---- 6. Photo paths ----
const withPhotos = S.normalize({ hero: { photo: { image: 'aaaaaaaa-1.jpg' } }, founder: { photo: { image: 'bbbbbbbb-2.jpg' }, photos: [{ image: 'cccccccc-3.jpg' }, { image: 'aaaaaaaa-1.jpg' }] }, beliefs: { items: [{ photo: { image: 'dddddddd-4.jpg' } }] } });
ok('photoPaths finds every photo once', JSON.stringify(J(S.photoPaths(withPhotos)).sort()) === JSON.stringify(['aaaaaaaa-1.jpg', 'bbbbbbbb-2.jpg', 'cccccccc-3.jpg', 'dddddddd-4.jpg']));

// ---- 7. The SQL keeps drafts private ----
const sql = read('supabase/story.sql');
ok('site_story is closed to visitors: row-level security on, nothing granted to anon', /alter table public\.site_story enable row level security/.test(sql) && /revoke all on public\.site_story from anon, authenticated/.test(sql) && !/grant [^;]*on public\.site_story to [^;]*\banon\b/.test(sql));
ok('Every read, insert and update policy on site_story requires story_can_edit()', (sql.match(/create policy "[^"]+" on public\.site_story[^;]+;/g) || []).every(p => /story_can_edit\(\)/.test(p)) && (sql.match(/create policy "[^"]+" on public\.site_story/g) || []).length === 3);
ok('story_published() returns the published copy only, never the draft', /function public\.story_published\(\)[\s\S]*?\$\$([\s\S]*?)\$\$/.test(sql) && !/draft/.test(sql.match(/function public\.story_published\(\)[\s\S]*?\$\$([\s\S]*?)\$\$/)[1]));
ok('Publishing and unpublishing check story_can_edit() and are not open to anon', /story_publish\(\)[\s\S]*?if not public\.story_can_edit\(\)/.test(sql) && /grant execute on function public\.story_publish\(\) to authenticated;/.test(sql) && /grant execute on function public\.story_unpublish\(\) to authenticated;/.test(sql));
ok('Only the draft column is writable from the browser (published goes through story_publish)', /grant update \(draft\) on public\.site_story to authenticated;/.test(sql) && /grant insert \(id, draft\) on public\.site_story to authenticated;/.test(sql));
ok('Photos live in a private bucket, JPEG only, 8 MB', /\('story-images', 'story-images', false, 8388608, array\['image\/jpeg'\]\)/.test(sql));
ok('A visitor can open a photo only while the published story uses it', /for select to anon, authenticated\s+using \(bucket_id = 'story-images' and \(public\.story_can_edit\(\) or public\.story_image_is_published\(name\)\)\)/.test(sql));
ok('Uploads and removals are for admins only', /Admins upload story photos[\s\S]*?with check \(bucket_id = 'story-images' and public\.story_can_edit\(\)\)/.test(sql) && /Admins remove story photos[\s\S]*?using \(bucket_id = 'story-images' and public\.story_can_edit\(\)\)/.test(sql));

// ---- 8. The pages and scripts ----
const js = ['js/story-common.js', 'js/story.js', 'js/story-edit.js', 'js/story-link.js'].map(read).join('\n');
ok('No innerHTML, outerHTML, insertAdjacentHTML, document.write or eval in the story scripts', !/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/.test(js));
ok('The public page reads only story_published() (and the draft only in an admin preview)', /rpc\('story_published'\)/.test(read('js/story.js')) && /if \(r\.data !== true\)[\s\S]*?from\('site_story'\)/.test(read('js/story.js')));
const pubHtml = read('our-story/index.html'), edHtml = read('admin/story/index.html');
ok('our-story/ has a title, description, canonical and loads its scripts in order', /<title>Our Story \| Mathlete<\/title>/.test(pubHtml) && /rel="canonical" href="https:\/\/www\.mathletemtb\.com\/our-story\/"/.test(pubHtml)
  && pubHtml.indexOf('src="js/auth.js') < pubHtml.indexOf('src="js/story-common.js') && pubHtml.indexOf('src="js/story-common.js') < pubHtml.indexOf('src="js/story.js'));
ok('The editor page is noindex and loads the editor after the shared code', /<meta name="robots" content="noindex, nofollow">/.test(edHtml) && edHtml.indexOf('src="js/story-common.js') > 0 && edHtml.indexOf('src="js/story-common.js') < edHtml.indexOf('src="js/story-edit.js'));
ok('Neither page carries story copy of its own (the words come from the database)', !/founder|biography/i.test(pubHtml.replace(/<meta[^>]*>|<!--[\s\S]*?-->/g, '')));
const about = read('about.html');
ok('About links to Our Story, hidden until a story is published', /<a href="our-story\/" data-story-link hidden>Our story<\/a>/.test(about) && /data-story-link hidden>Read <a href="our-story\/">/.test(about) && about.includes('js/story-link.js'));

console.log(`\nOur Story: ${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
