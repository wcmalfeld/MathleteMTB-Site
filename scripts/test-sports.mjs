#!/usr/bin/env node
// Tests for the sport layer of Classes (product-specs/multiSportPlatform.md,
// Step 1): content/sports.mjs, per-sport topic hooks, per-sport course copy
// and activity sports in content/classes/model.mjs. Offline.
//   node scripts/test-sports.mjs   (add -v to list every check)

const S = await import('../content/sports.mjs');
const M = await import('../content/classes/model.mjs');
const { ACTIVITIES } = await import('../content/classes/activities.mjs');

let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond || process.argv.includes('-v')) console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${!cond && detail ? '  (' + detail + ')' : ''}`); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- 1. The list of sports ----
ok('Sports: mtb first (the default), then ski, surf, climb', same(S.SPORT_IDS, ['mtb', 'ski', 'surf', 'climb']) && S.DEFAULT_SPORT === 'mtb');
ok('Sport ids are unique and lowercase', new Set(S.SPORT_IDS).size === S.SPORT_IDS.length && S.SPORT_IDS.every(id => /^[a-z]+$/.test(id)));
ok('Every sport has a name, brand, status, hook heading and catalog text', S.SPORTS.every(s => s.name && s.brand && ['available', 'coming_soon'].includes(s.status) && s.hookHeading && s.hookLabel && s.catalog));
ok('Available sports have a home path; coming-soon ones don’t yet', S.SPORTS.every(s => s.status === 'available' ? typeof s.home === 'string' : s.home === null));
ok('MTB and Ski are available', ['mtb', 'ski'].every(id => S.sportById(id).status === 'available') && S.sportById('nope') === null);

// ---- 2. Topic hooks ----
const hooks = (t) => { const e = []; return { h: M.topicHooks(t, 'x.t', e), e }; };
ok('A plain string is the MTB hook', same(hooks({ hooks: 'ride' }), { h: { mtb: 'ride' }, e: [] }));
ok('An object gives one hook per sport', same(hooks({ hooks: { mtb: 'ride', ski: 'carve' } }).h, { mtb: 'ride', ski: 'carve' }));
ok('A Ski-only hook leaves MTB out', same(hooks({ hooks: { ski: 'carve' } }).h, { ski: 'carve' }));
ok('No hook gives no hooks', same(hooks({ hooks: null }), { h: {}, e: [] }) && same(hooks({}), { h: {}, e: [] }));
ok('Physics modules’ mtb field still works', same(hooks({ mtb: 'ride' }).h, { mtb: 'ride' }));
ok('An unknown sport is an error', hooks({ hooks: { snowboard: 'x' } }).e.length === 1);
ok('An empty hook is an error (leave the sport out instead)', hooks({ hooks: { ski: '  ' } }).e.length === 1);
ok('Giving both hooks and mtb is an error', hooks({ hooks: 'a', mtb: 'b' }).e.length === 1);

// ---- 3. Course copy ----
const copy = (c) => { const e = []; return { ...M.courseCopy(c, e), e }; };
const c1 = copy({ id: 'c', card: 'base card', description: 'base desc', intro: 'base intro', sports: { mtb: { card: 'mtb card', art: 'climb' } } });
ok('The base copy is the top-level fields', same(c1.base, { card: 'base card', description: 'base desc', intro: 'base intro' }));
ok('A sport’s block overrides the base, field by field', same(c1.copy.mtb, { card: 'mtb card', description: 'base desc', intro: 'base intro', art: 'climb' }));
ok('A sport without a block gets the base copy', same(c1.copy.ski, c1.base) && c1.e.length === 0);
ok('Every sport gets copy', same(Object.keys(c1.copy), S.SPORT_IDS));
ok('A block for an unknown sport is an error', copy({ id: 'c', sports: { snowboard: {} } }).e.length === 1);
ok('An unknown field in a block is an error', copy({ id: 'c', sports: { ski: { title: 'x' } } }).e.length === 1);

// ---- 4. The real curriculum ----
const model = M.loadClasses();
ok('The curriculum loads with no errors', model.errors.length === 0, model.errors.slice(0, 3).join('; '));
const math = model.courses.filter(c => !c.pathway);
ok('Each math course shows its MTB copy on the existing pages (cover, art, card, description, intro)',
  math.every(c => same({ card: c.card, description: c.description, intro: c.intro, cover: c.cover, art: c.art },
    { card: c.copy.mtb.card, description: c.copy.mtb.description, intro: c.copy.mtb.intro, cover: c.copy.mtb.cover, art: c.copy.mtb.art })));
ok('Each math course has sport-neutral base copy that doesn’t mention mountain biking',
  math.every(c => c.base.card && c.base.description && c.base.intro && !/mountain bik|trail|rider|\bMTB\b/i.test(c.base.card + c.base.description + c.base.intro)),
  math.filter(c => /mountain bik|trail|rider|\bMTB\b/i.test(c.base.card + c.base.description + c.base.intro)).map(c => c.id).join());
ok('The base copy carries no MTB cover or line drawing', math.every(c => !c.base.cover && !c.base.art));
ok('Ski has no copy of its own yet, so it gets the base copy', math.every(c => same(c.copy.ski, c.base)));
ok('Algebra 1 keeps 9 units and 42 topics (shared by every sport)', (() => { const a = math.find(c => c.id === 'alg1'); return a.units.length === 9 && a.units.reduce((n, u) => n + u.topics.length, 0) === 42; })());
ok('Every topic’s mtb field equals its MTB hook', model.topics.every(t => t.mtb === (t.hooks.mtb || null)));
ok('Every hook is for a known sport', model.topics.every(t => Object.keys(t.hooks).every(s => S.SPORT_IDS.includes(s))));
ok('Every live activity has a known sport; those without one are MTB', model.activities.every(a => S.SPORT_IDS.includes(a.sport)) &&
  ACTIVITIES.filter(a => a.status === 'live' && a.sport === undefined).every(a => model.activities.find(x => x.id === a.id).sport === 'mtb'));

// ---- 5. A sport's view of Classes (scripts/build-classes.mjs, Step 2) ----
const { sportView, render } = await import('./build-classes.mjs');
const mtbV = sportView('mtb', model), skiV = sportView('ski', model);
const alg1 = model.courses.find(c => c.id === 'alg1'), geo = model.courses.find(c => c.id === 'geo');
const slope = model.topics.find(t => t.id === 'alg1.slope-and-rate-of-change');
ok('MTB offers every course at classes/…; Ski offers Algebra 1 only', mtbV.courses.length === 4 && same(skiV.courses.map(c => c.id), ['alg1']));
ok('MTB hrefs are unchanged', mtbV.courseHref(alg1) === 'classes/algebra-1/' && mtbV.topicHref(slope) === 'classes/algebra-1/slope-and-rate-of-change/' && mtbV.classes === 'classes/');
ok('Ski hrefs are under ski/classes/', skiV.classes === 'ski/classes/' && skiV.courseHref(alg1) === 'ski/classes/algebra-1/' && skiV.topicHref(slope) === 'ski/classes/algebra-1/slope-and-rate-of-change/');
ok('A course Ski doesn’t offer links to the shared page', skiV.courseHref(geo) === 'classes/geometry/');
const UNIT3 = ['coordinate-plane', 'graphing-ordered-pairs', 'slope-and-rate-of-change', 'positive-and-negative-slope', 'linear-relationships', 'proportional-relationships'].map(t => 'alg1.' + t);
ok('Ski’s only activity is the pilot, Lift Line, on the six Unit 3 topics; MTB’s show under “Also in Mountain Biking”', model.topics.every(t => skiV.own(t).map(a => a.id).join() === (UNIT3.includes(t.id) ? 'lift-line' : '')) && skiV.others(slope).length === 1 && skiV.others(slope)[0].sport.id === 'mtb' && skiV.others(slope)[0].acts.length === slope.activities.length - 1);
ok('On MTB pages every activity is MTB’s own except Lift Line, which is under “Also in Skiing” on the Unit 3 topics', model.topics.every(t => mtbV.own(t).length === t.activities.filter(a => a.sport !== 'ski').length && (UNIT3.includes(t.id) ? mtbV.others(t).length === 1 && mtbV.others(t)[0].sport.id === 'ski' && mtbV.others(t)[0].acts.map(a => a.id).join() === 'lift-line' : mtbV.others(t).length === 0)));
ok('MTB counts the same activities per course as before (its own: everything but the Ski lab)', model.courses.every(c => same([...mtbV.courseActs(c)].sort(), [...c.activityIds].filter(id => id !== 'lift-line').sort())));
const pages = render();
const skiPages = Object.keys(pages).filter(p => p.startsWith('ski/'));
ok('render() writes 44 Ski pages: a Classes home, Algebra 1 and its 42 topics', skiPages.length === 44 && pages['ski/classes/index.html'] && pages['ski/classes/algebra-1/index.html']);
const skiSlope = pages['ski/classes/algebra-1/slope-and-rate-of-change/index.html'];
ok('A Ski topic page: Ski brand in the title, ski body class, base four levels up', skiSlope.includes('<title>Slope and Rate of Change — Algebra 1 — Mathlete Ski</title>') && skiSlope.includes('<body class="lab lab--ski cls" data-sport="ski"') && skiSlope.includes('<base href="../../../../">'));
ok('…shows no MTB hook, and lists Map the Line under “Also in Mountain Biking”', !skiSlope.includes('The mountain biking connection') && !skiSlope.includes(slope.hooks.mtb) && /Also in Mountain Biking[\s\S]*Map the Line/.test(skiSlope));
ok('…sends the lab back to the Ski topic page', skiSlope.includes('learning-lab/slope-lab/?from=' + encodeURIComponent('ski/classes/algebra-1/slope-and-rate-of-change/')));
ok('…keeps the pager and crumbs inside Mathlete Ski', skiSlope.includes('href="ski/classes/algebra-1/positive-and-negative-slope/"') && skiSlope.includes('<li><a href="ski/">Mathlete Ski</a></li><li><a href="ski/classes/">Courses</a></li>'));
const skiCourse = pages['ski/classes/algebra-1/index.html'];
ok('The Ski course page marks 8 of 9 units “Coming to Mathlete Ski” (not Unit 3, Lift Line’s) and uses the shared copy', (skiCourse.match(/Coming to Mathlete Ski<\/span>/g) || []).length === 8 && !(h => h.slice(h.indexOf('id="linear-relationships"'), h.indexOf('</summary>', h.indexOf('id="linear-relationships"'))))(skiCourse).includes('Coming to Mathlete Ski') && skiCourse.includes(alg1.base.intro) && !skiCourse.includes(alg1.copy.mtb.intro));

// ---- 6. Catalog and access (scripts/build-catalog.mjs, Step 3) ----
const { buildCatalog } = await import('./build-catalog.mjs');
const cat = buildCatalog();
const res = id => cat.resources.find(r => r.id === id);
ok('The catalog’s sport contexts are exactly content/sports.mjs, in order, with its names, text and status',
  same(cat.resources.filter(r => r.type === 'sport').map(r => [r.id, r.name, r.description, r.status]), S.SPORTS.map(s => ['sport.' + s.id, s.name, s.catalog, s.status])));
ok('Math courses have no sport and use their shared description', ['alg1', 'alg2', 'geo', 'precalc'].every(id => { const r = res('course.' + id), c = model.courses.find(x => x.id === id); return r.sport === null && r.description === c.base.description; }));
ok('Algebra 1’s catalog text no longer says mountain biking', !/mountain bik/i.test(res('course.alg1').description));
ok('A Classes activity’s catalog sport is its own, and it requires that sport', model.activities.filter(a => !a.tool).every(a => res(a.id).sport === a.sport && cat.relations.some(([r, to, rel]) => r === a.id && rel === 'requires' && to === 'sport.' + a.sport)));
ok('Carve Lab (a Ski Lab tool) still requires Skiing', res('carve-lab').sport === 'ski' && cat.relations.some(([r, to, rel]) => r === 'carve-lab' && to === 'sport.ski' && rel === 'requires'));
// What a Ski activity would get, without adding one to the content.
const { readFileSync } = await import('node:fs');
const skiPage = pages['ski/classes/algebra-1/slope-and-rate-of-change/index.html'];
ok('Ski pages mark their sport, and the MTB group under them, for the school-plan note',
  skiPage.includes('data-sport="ski" data-sport-name="Mathlete Ski"') && skiPage.includes('<div class="lab-section-head" data-sport="mtb" data-sport-name="Mathlete MTB"><h3 class="label">Also in Mountain Biking</h3></div>'));
ok('MTB pages mark their sport too', pages['classes/algebra-1/index.html'].includes('<body class="lab cls" data-sport="mtb" data-sport-name="Mathlete MTB">'));
ok('Lab Rat’s wording names no sport', /'Complete five interactive labs\.'/.test(readFileSync(new URL('../supabase/rewards.sql', import.meta.url), 'utf8')));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
