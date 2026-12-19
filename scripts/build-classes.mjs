#!/usr/bin/env node
// Builds the Classes section from content/classes/ (curriculum.mjs and
// activities.mjs):
//   node scripts/build-classes.mjs
// Writes
//   classes/index.html                       the courses
//   classes/<course>/index.html              units and topics
//   classes/<course>/<topic>/index.html      one page per topic
//   <sport>/classes/…                        the same for each other sport's
//                                            courses (content/sports.mjs), with
//                                            its own copy, hooks and activities
//   supabase/curriculum.sql                  curriculum skills, and which
//                                            activity questions practice them
//   classes/trail-physics/…, classes/trail-technology/…
//                                            redirects from the retired physics
//                                            pathway (physics.mjs MOVED)
// Like the Lab pages (build-lab.mjs), the output is plain HTML committed to
// the repo: no deploy-time build, readable without JavaScript and by search
// engines. js/classes.js adds a signed-in student's progress on top.
// check-site.mjs fails if any of these files is out of date.

import { writeFileSync, readFileSync, mkdirSync, readdirSync, rmSync, existsSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { loadClasses, ACTIVITY_TYPES, LEVELS } from '../content/classes/model.mjs';
import { MOVED } from '../content/classes/physics.mjs';
import { slotHtml, courseSpace, unitSpace, topicSpace } from '../learning-lab/video-spaces/spaces.js';
import { SPORTS, DEFAULT_SPORT, sportById } from '../content/sports.mjs';

const root = new URL('..', import.meta.url).pathname;
const SITE = 'https://www.mathletemtb.com/';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || one + 's')}`;

// ---------- a sport's view of Classes (product-specs/multiSportPlatform.md D3, D8) ----------
// Every sport shares the courses, topics and skills. The default sport's
// pages are classes/…; another sport's are <home>classes/… for the courses
// it offers (content/sports.mjs `courses`), with its own copy and hooks, its
// own activities first and the other sports' activities under "Also in …".
// A sport's copy of a course tree, with that sport's own wording for units,
// topics and skills (content/classes/sport-text.mjs) where it gives one. Ids,
// hrefs, hooks and activities are the shared ones; only titles and descs change.
function localize(courses, sport) {
  const topicById = new Map();
  const out = courses.map(c => {
    const cc = { ...c, units: [] };
    cc.units = c.units.map(u => {
      const uc = { ...u, ...(u.text && u.text[sport]), course: cc, topics: [] };
      uc.topics = u.topics.map(t => {
        const tc = { ...t, ...(t.text && t.text[sport]), unit: uc, course: cc, skills: [] };
        tc.skills = t.skills.map(k => ({ ...k, ...(k.text && k.text[sport]), topic: tc }));
        topicById.set(tc.id, tc);
        return tc;
      });
      return uc;
    });
    return cc;
  });
  return { courses: out, topicById };
}

export function sportView(sport, model) {
  const s = sportById(sport), main = sport === DEFAULT_SPORT;
  const offers = c => main || (s.courses || []).includes(c.id);
  const pre = main ? '' : s.home;
  const own = t => t.activities.filter(a => a.sport === sport);
  return {
    sport, s, main, offers,
    classes: pre + 'classes/',
    courseHref: c => (offers(c) ? pre : '') + c.href,
    topicHref: t => (offers(t.course) ? pre : '') + t.href,
    copy: c => c.copy[sport],
    own,
    others: t => SPORTS.filter(o => o.id !== sport).map(o => ({ sport: o, acts: t.activities.filter(a => a.sport === o.id) })).filter(g => g.acts.length),
    courseActs: c => new Set(c.units.flatMap(u => u.topics.flatMap(t => own(t).map(a => a.id)))),
    crumbRoot: main ? [{ label: 'Courses', href: 'classes/' }] : [{ label: s.brand, href: s.home }, { label: 'Courses', href: pre + 'classes/' }],
    depth: main ? 0 : s.home.split('/').filter(Boolean).length,
    ...(() => { const l = main ? { courses: model.courses.filter(offers), topicById: model.topicById } : localize(model.courses.filter(offers).sort((a, b) => s.courses.indexOf(a.id) - s.courses.indexOf(b.id)), sport); return { courses: l.courses, topicById: l.topicById }; })()
  };
}
// The sports with their own Classes pages (besides the default).
const sportsWithClasses = () => SPORTS.filter(s => s.id !== DEFAULT_SPORT && s.status === 'available' && s.home && (s.courses || []).length);

// ---------- course artwork (decorative line drawings) ----------
export const ART = {
  histogram: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><rect class="cls-art-ground" x="30" y="98" width="18" height="10"/><rect class="cls-art-ground" x="50" y="86" width="18" height="22"/><rect class="cls-art-ground" x="70" y="68" width="18" height="40"/><rect class="cls-art-ground" x="90" y="46" width="18" height="62"/><rect class="cls-art-ground" x="110" y="30" width="18" height="78"/><rect class="cls-art-ground" x="130" y="50" width="18" height="58"/><rect class="cls-art-ground" x="150" y="74" width="18" height="34"/><rect class="cls-art-ground" x="170" y="90" width="18" height="18"/><rect class="cls-art-ground" x="190" y="100" width="18" height="8"/><path class="cls-art-line" d="M22,108 H218 M24,104 C70,100 88,24 119,24 C150,24 168,100 214,104"/></svg>`,
  climb: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><path class="cls-art-ground" d="M0,108 L60,96 L120,70 L170,58 L240,22 L240,120 L0,120 Z"/><path class="cls-art-line" d="M0,108 L60,96 L120,70 L170,58 L240,22"/><path class="cls-art-dash" d="M120,70 L170,70 M170,70 L170,58"/><text x="140" y="84">run</text><text x="176" y="68">rise</text></svg>`,
  jump: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><path class="cls-art-ground" d="M0,110 L40,110 L78,78 L84,110 L150,110 L170,92 L240,110 L240,120 L0,120 Z"/><path class="cls-art-line" d="M0,110 L40,110 L78,78"/><path class="cls-art-dash" d="M78,78 Q120,8 170,92"/><circle class="cls-art-dot" cx="120" cy="36" r="4"/><path class="cls-art-line" d="M150,110 L170,92 L240,110"/></svg>`,
  frame: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><circle class="cls-art-line" cx="58" cy="82" r="30"/><circle class="cls-art-line" cx="182" cy="82" r="30"/><path class="cls-art-line" d="M58,82 L104,82 L92,40 Z M104,82 L160,42 L92,40 M160,42 L182,82 M160,42 L156,28 M92,40 L88,30"/><path class="cls-art-dash" d="M104,82 m-14,0 a14,14 0 0 1 4,-10"/></svg>`,
  ride: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><path class="cls-art-ground" d="M0,112 L46,112 L84,84 L90,112 L240,112 L240,120 L0,120 Z"/><path class="cls-art-line" d="M0,112 L46,112 L84,84"/><path class="cls-art-dash" d="M84,84 Q140,0 196,112"/><path class="cls-art-line" d="M120,40 L160,40 M120,40 L120,14"/><circle class="cls-art-dot" cx="120" cy="40" r="4"/><text x="164" y="44">vx</text><text x="104" y="14">vy</text><path class="cls-art-line" d="M196,112 L240,104"/></svg>`,
  spark: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><path class="cls-art-line" d="M28,34 H112 V88 H28 V66 M28,54 V34"/><path class="cls-art-line" d="M18,54 H38 M22,66 H34"/><circle class="cls-art-dot" cx="112" cy="61" r="7"/><path class="cls-art-dash" d="M124,61 H140"/><path class="cls-art-wave" d="M140,61 C148,31 156,31 164,61 S180,91 188,61 S204,31 212,61 S228,91 236,61"/><text x="46" y="104">V = IR</text><text x="170" y="104">c = fλ</text></svg>`,
  wheel: `<svg class="cls-art" viewBox="0 0 240 120" aria-hidden="true"><circle class="cls-art-line" cx="48" cy="60" r="34"/><path class="cls-art-line" d="M48,60 L72,36"/><circle class="cls-art-dot" cx="72" cy="36" r="4"/><path class="cls-art-dash" d="M72,36 L240,36"/><path class="cls-art-wave" d="M96,60 C108,26 124,26 136,60 S164,94 176,60 S204,26 216,60 S232,82 240,74"/></svg>`
};

// A course's photo cover (if it has one) or its line drawing, on its Classes
// card. The card's picture link is aria-hidden (the course name links too), so
// the image is decorative there; the cover is also the course page's share image.
const courseArt = c => (c.cover ? `<img class="cls-cover" src="${esc(c.cover.src)}" alt="" width="${c.cover.width}" height="${c.cover.height}" loading="lazy" decoding="async">` : ART[c.art] || '');

// ---------- the page shell (same nav and footer as the rest of the site) ----------
// The top of each sport's Courses page shows that sport's home hero (owner 2026-12-17): the MTB home's
// jump video (kept playing by js/home-hero.js, poster only with reduced motion or data saver) and the
// Ski home's rail photo. Both are decorative; the scrim in css/classes.css keeps the words readable.
const COURSES_HERO = {
  mtb: `
  <div class="hero-media" aria-hidden="true">
    <video class="hero-video" muted loop playsinline preload="none" width="1280" height="720" poster="assets/home/hero-poster.jpg" data-src="assets/home/hero-720.mp4" data-src-small="assets/home/hero-540.mp4"></video>
  </div>`,
  ski: `
  <div class="hero-media" aria-hidden="true">
    <img class="hero-photo" src="assets/ski/hero-1920.jpg" srcset="assets/ski/hero-960.jpg 960w, assets/ski/hero-1920.jpg 1920w" sizes="100vw" width="1920" height="1280" alt="" fetchpriority="high" decoding="async">
  </div>`,
};
const coursesHero = sport => COURSES_HERO[sport] || '';
const headClass = sport => 'page-head lab-head cls-head' + (COURSES_HERO[sport] ? ` cls-head--media cls-head--media-${sport}` : '');

function page({ path, depth, title, description, body, noindex, image, heroVideo, sport = DEFAULT_SPORT }) {
  const base = '../'.repeat(depth), main = sport === DEFAULT_SPORT, brand = sportById(sport).brand;
  const video = body.includes('data-video-space=');   // photo and video spaces (docs/MEDIA-SPACES.md)
  return `<!DOCTYPE html>
<!-- Generated by scripts/build-classes.mjs from content/classes/. Don't edit
     this file: change the content (or the script) and run
     node scripts/build-classes.mjs
     <base> makes every link below relative to the site root. -->
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/icons/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<base href="${base}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE + path}">${noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:site_name" content="Mathlete MTB">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE + path}">
<meta property="og:image" content="${SITE}${image || 'assets/og-mathlete-mtb.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Arimo:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css?v=20">
<link rel="stylesheet" href="css/lab.css?v=22">
<link rel="stylesheet" href="css/classes.css?v=14">${video ? '\n<link rel="stylesheet" href="learning-lab/video-spaces/video-spaces.css?v=2">' : ''}
</head>
<body class="lab${main ? '' : ' lab--' + sport} cls" data-sport="${sport}" data-sport-name="${esc(brand)}">
<a class="skip-link" href="${path}#main">Skip to content</a>

<nav class="site-nav" aria-label="Main">
  <div class="wrap">
    <a href="index.html" class="brand">Mathlete<span>.</span>MTB</a>
    <ul class="nav-links">
      <li><a href="classes/"${main ? ` class="active"${depth === 1 ? ' aria-current="page"' : ''}` : ''}>Courses</a></li>
      <li><a href="ski/"${sport === 'ski' ? ' class="active"' : ''}>Ski</a></li>
      <li><a href="tutoring.html"><span class="nav-long">Math </span>Coaching</a></li>
      <li><a href="resources/">Resources</a></li>
      <li><a href="about.html">About</a></li>
      <li data-auth-show="member" hidden><a href="dashboard.html">My Dashboard</a></li>
      <li data-auth-show="signed-in" hidden><a href="#" data-logout>Log out</a></li>
      <li class="nav-login" data-auth-show="guest"><a href="login.html">Log in</a></li>
    </ul>
    <a class="nav-book" href="book.html" data-track="book_cta_nav">Book a Session</a>
  </div>
</nav>

<main id="main">
${body}
</main>

<footer class="footer">
  <div class="wrap">
    <span>&copy; 2026 Mathlete MTB LLC. All rights reserved.</span>
    <span class="footer-links">
      <a href="privacy.html">Privacy</a>
      <a href="terms.html">Terms</a>
      <a href="login.html" data-auth-show="guest">Log in</a>
    </span>
  </div>
</footer>

<script src="js/tools-config.js?v=15" defer></script>
<script src="js/supabase-config.js?v=7" defer></script>
<script src="js/auth.js?v=9" defer></script>
<script src="js/my-course.js?v=1" defer></script>
<script src="js/site.js?v=8" defer></script>
<script src="js/track.js?v=1" defer></script>
<script src="js/classes.js?v=5" defer></script>
<script src="js/continue.js?v=1" defer></script>
<script src="js/topic-search.js?v=1" defer></script>${heroVideo ? '\n<script src="js/home-hero.js?v=2" defer></script>' : ''}${video ? '\n<script type="module" src="learning-lab/video-spaces/page.js?v=1"></script>' : ''}
</body>
</html>
`;
}

function crumbs(items) {
  return `<nav class="cls-crumbs" aria-label="Breadcrumb"><ol>${items.map((it, i) =>
    i === items.length - 1 ? `<li><span aria-current="page">${esc(it.label)}</span></li>` : `<li><a href="${esc(it.href)}">${esc(it.label)}</a></li>`).join('')}</ol></nav>`;
}

const levelRange = ls => { const o = Object.keys(LEVELS).filter(l => ls.includes(l)); return o.length === 1 ? LEVELS[o[0]] : LEVELS[o[0]] + ' to ' + LEVELS[o[o.length - 1]]; };

// An activity card. `from` is the topic page, passed so the activity can link back.
function activityCard(a, topic, model, v) {
  const home = model.topicById.get(a.home);
  // An activity may open at the stage for this topic: stages: { topicId: { route, label } }.
  const stage = a.stages && a.stages[topic.id];
  const from = v.topicHref(topic);
  const href = a.route + '?from=' + encodeURIComponent(from) + (stage ? '#' + stage.route : '');
  const here = a.skills.filter(s => topic.skills.some(k => k.id === s)).map(s => model.skillById.get(s).title);
  return `
      <article class="cls-activity" data-activity="${esc(a.id)}">
        <p class="kicker">${esc(ACTIVITY_TYPES[a.type])}${a.home === topic.id ? '' : ` &middot; from ${esc(home.course.name)}: ${esc(home.title)}`}</p>
        <h3 class="cls-activity-title"><a href="${esc(href)}">${esc(a.title)}</a></h3>
        <p class="cls-activity-desc">${esc(a.summary)}</p>
        <dl class="lab-facts">
          <div><dt>Level</dt><dd>${esc(levelRange(a.difficulty))}</dd></div>
          <div><dt>Time</dt><dd>${esc(a.minutes)}</dd></div>
        </dl>
        ${a.parts ? `<ul class="pill-row" aria-label="What’s inside">${a.parts.map(p => `<li class="pill pill--moss">${esc(p)}</li>`).join('')}</ul>` : ''}
        ${here.length ? `<p class="cls-activity-skills"><b>Practices here:</b> ${here.map(esc).join('; ')}</p>` : ''}
        ${stage ? `<p class="cls-activity-skills"><b>Opens at:</b> ${esc(stage.label)} &middot; <a href="${esc(a.route + '?from=' + encodeURIComponent(from))}">or start from the beginning</a></p>` : ''}
        <p class="cls-activity-status" data-activity-status="${esc(a.tracking ? a.tracking.gameId : a.id)}" hidden></p>
        <a class="button" href="${esc(href)}">${a.type === 'lesson' ? 'Start the lesson' : 'Launch ' + (a.type === 'lab' ? 'lab' : 'activity')} <span aria-hidden="true">&rarr;</span><span class="visually-hidden"> ${esc(a.title)}</span></a>
      </article>`;
}

// ---------- pages ----------
// A science course (Physics) is a featured card: the full row, its photo beside the text.
const featured = c => c.subject && c.subject !== 'Mathematics';
// The home page lists the featured (science) courses first, then the math courses in order.
const featuredFirst = list => [...list.filter(featured), ...list.filter(c => !featured(c))];
function courseCards(list, h = 'h2', v) {
  return list.map(c => {
    const topics = c.units.reduce((n, u) => n + u.topics.length, 0);
    const acts = v.courseActs(c).size, k = v.copy(c), href = v.courseHref(c), art = courseArt(k), feat = featured(c);
    return `
    <li${feat ? ' class="cls-courses-feature"' : ''}><article class="cls-course${feat ? ' cls-course--feature' : ''}">${art ? `
      <a class="cls-course-art${k.cover ? ' cls-course-art--cover' : ''}" href="${href}" tabindex="-1" aria-hidden="true">${art}</a>` : ''}
      <div class="cls-course-body">
        <${h} class="cls-course-name"><a href="${href}">${esc(c.name)}</a></${h}>
        <p class="cls-course-desc">${esc(k.card)}</p>
        <ul class="pill-row" aria-label="Concepts">${c.concepts.map(x => `<li class="pill">${esc(x)}</li>`).join('')}</ul>
        <p class="cls-course-count">${plural(c.units.length, 'unit')} &middot; ${plural(topics, 'topic')} &middot; ${acts ? plural(acts, 'learning activity', 'learning activities') : v.main ? 'activities in development' : 'coming to ' + esc(v.s.brand)}</p>
        ${k.cover && k.cover.credit ? `<p class="cls-course-credit"><a href="${esc(k.cover.credit[1])}">${esc(k.cover.credit[0])}</a></p>
        ` : ''}<p class="cls-course-progress" data-course-progress="${esc(c.id)}" data-topics="${topics}" hidden></p>
        <a class="button" href="${href}">Enter ${esc(c.name)} <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article></li>`;
  }).join('');
}

const moduleCount = c => c.units.reduce((n, u) => n + u.topics.length, 0);

function landing(model, v) {
  const cards = courseCards(model.courses.filter(c => c.subject === 'Mathematics'), 'h2', v);
  const science = courseCards(model.courses.filter(c => c.subject !== 'Mathematics'), 'h2', v);
  return page({
    path: 'classes/', depth: 1, title: 'Courses — Mathlete MTB', heroVideo: true,
    description: 'Curriculum-aligned high school math and physics through mountain biking: Algebra 1, Algebra 2, Geometry, Precalculus, Statistics and Physics, organized by unit, topic and skill.',
    body: `
<header class="${headClass(DEFAULT_SPORT)}">${coursesHero(DEFAULT_SPORT)}
  <div class="wrap">
    <p class="eyebrow">Courses</p>
    <h1 class="page-title">Math and Physics Curriculum</h1>
    <p class="hero-lede">Pick the math or physics class you’re taking, find the unit and topic you’re on in school, and practice it with mountain biking labs built for exactly that idea.</p>
    <div class="cont-slot" data-my-course hidden></div>
  </div>
</header>

<section class="section section--panel" aria-labelledby="physics-title">
  <div class="wrap">
    <div class="lab-section-head"><h2 class="label" id="physics-title">Physics</h2></div>
    <ul class="cls-courses">${science}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="courses-title">
  <div class="wrap">
    <div class="lab-section-head"><h2 class="label" id="courses-title">Math courses</h2></div>
    <ul class="cls-courses">${cards}
    </ul>
    <p class="cls-note">Courses follow a common US high school sequence. Your school’s order may differ: every topic is its own page, so jump straight to what you’re learning. Looking for standalone games and simulations? They’re in <a href="resources/#tools">Resources, under All tools</a>.</p>
  </div>
</section>

<section class="section" aria-labelledby="teach-title">
  <div class="wrap">
    <article class="pr-feature cls-teach">
      <div class="pr-feature-text">
        <p class="kicker">For teachers</p>
        <h2 class="pr-feature-name" id="teach-title"><a href="teacher-curriculum/">Teacher Curriculum</a></h2>
        <p class="cls-course-desc">Ready-to-teach lesson plans that follow these same courses, units and topics, quarter by quarter: objectives, a timed teaching plan, an MTB activity or lab, practice, an exit ticket and a full answer key.</p>
        <a class="button" href="teacher-curriculum/">Open the lesson plans <span aria-hidden="true">&rarr;</span></a>
      </div>
    </article>
  </div>
</section>

`
  });
}

// ---------- unit cards (math course pages) ----------
// One card per unit: the unit's lab (its cover, pitch, stages and time), a Launch
// button, and each topic as a link straight into the lab at that topic's stage
// (stages: { topicId: { route, label } }). A topic the lab doesn't teach links to its
// topic page. Topic pages stay, under "What you'll learn". A unit with no lab of this
// sport is one short row (with another sport's lab when there is one).
const tagline = a => a.summary.split(/[:.]/)[0].trim();
const stageCount = a => (a.parts || []).find(p => /^\d+ (stages|lessons|missions)\b/.test(p)) || '';
const stageNumber = st => { const m = st && /(\d+)/.exec(st.label); return m ? +m[1] : 99; };
// The unit's lab in this sport: the one whose home topic is in the unit, else the first.
function unitLab(u, v) {
  const own = new Map();
  u.topics.forEach(t => v.own(t).forEach(a => own.set(a.id, a)));
  return { own, main: [...own.values()].find(a => u.topics.some(t => t.id === a.home)) || [...own.values()][0] };
}
function unitCard(c, u, v) {
  const { own, main } = unitLab(u, v);
  const others = SPORTS.filter(o => o.id !== v.sport).map(o => ({ o, acts: [...new Map(u.topics.flatMap(t => t.activities.filter(a => a.sport === o.id)).map(a => [a.id, a])).values()] })).filter(g => g.acts.length);
  const from = encodeURIComponent(v.courseHref(c));
  const open = (a, st) => `${a.route}?from=${from}${st ? '#' + st.route : ''}`;
  const otherLine = others.map(({ o, acts }) => `Also in ${esc(o.name)}: ${acts.map(a => `<a href="${esc(open(a))}">${esc(a.title)}</a>`).join(', ')}`);
  const topicLinks = `<ul class="cls-ucard-topics">${u.topics.map(t => `<li><a href="${v.topicHref(t)}"><b>${esc(t.title)}</b></a> ${esc(t.desc)}</li>`).join('')}</ul>`;
  if (!main) return `
      <li class="cls-ucard cls-ucard--soon" id="${esc(u.slug)}">
        <p class="cls-ucard-kicker"><span class="cls-ucard-n">Unit ${u.number}</span> ${esc(u.title)}</p>
        <p class="cls-ucard-soon">${v.main ? 'Lab coming soon' : 'Coming to ' + esc(v.s.brand)}${otherLine.length ? ' &middot; ' + otherLine.join(' &middot; ') : ''}</p>
        <p class="cls-ucard-soon-topics">${plural(u.topics.length, 'topic')}: ${u.topics.map(t => `<a href="${v.topicHref(t)}">${esc(t.title)}</a>`).join(', ')}</p>
        ${slotHtml(unitSpace(c, u, v.sport, null))}
      </li>`;
  const extra = [...own.values()].filter(a => a !== main);
  const chips = [...u.topics].sort((a, b) => stageNumber(main.stages && main.stages[a.id]) - stageNumber(main.stages && main.stages[b.id])).map(t => {
    const st = main.stages && main.stages[t.id], teaches = t.activities.includes(main);
    return `
            <li class="cls-topic cls-chip-topic" data-topic="${esc(t.id)}" data-skills="${esc(t.skills.map(s => s.id).join(' '))}"><a class="cls-chip" href="${esc(teaches ? open(main, st) : v.topicHref(t))}"${st ? ` title="${esc(st.label)}"` : ''}>${st ? `<span class="cls-chip-n">${esc(st.label.replace(/:.*/, ''))}</span> ` : ''}<span class="cls-topic-title">${esc(t.title)}</span><span class="cls-status cls-chip-status" data-topic-status hidden></span></a></li>`;
  }).join('');
  const meta = [stageCount(main), main.minutes].filter(Boolean).map(esc).join(' &middot; ');
  const also = [...(extra.length ? [`Also practise with ${extra.map(a => `<a href="${esc(open(a))}">${esc(a.title)}</a>`).join(', ')}`] : []), ...otherLine];
  return `
      <li class="cls-ucard" id="${esc(u.slug)}" data-activity="${esc(main.id)}">
        <div class="cls-ucard-media">${main.cover ? `<img src="${esc(main.cover)}" alt="" loading="lazy" decoding="async">` : `<span class="cls-ucard-art" aria-hidden="true">${esc(main.title)}</span>`}</div>
        <div class="cls-ucard-body">
          <p class="cls-ucard-kicker"><span class="cls-ucard-n">Unit ${u.number}</span> ${esc(u.title)}</p>
          <h3 class="cls-ucard-lab"><a href="${esc(open(main))}">${esc(main.title)}</a></h3>
          <p class="cls-ucard-tag">${esc(tagline(main))}</p>${meta ? `
          <p class="cls-ucard-meta">${meta}</p>` : ''}
          <p class="cls-ucard-jump" id="${esc(u.slug)}-jump">Jump to a topic</p>
          <ul class="cls-chips" aria-labelledby="${esc(u.slug)}-jump">${chips}
          </ul>
          <p class="cls-activity-status" data-activity-status="${esc(main.tracking ? main.tracking.gameId : main.id)}" hidden></p>
          <div class="cls-ucard-actions">
            <a class="button" href="${esc(open(main))}">${main.type === 'lesson' ? 'Start the lesson' : 'Launch ' + (main.type === 'lab' ? 'lab' : 'activity')} <span aria-hidden="true">&rarr;</span><span class="visually-hidden"> ${esc(main.title)}</span></a>${also.length ? `
            <p class="cls-ucard-also">${also.join(' &middot; ')}</p>` : ''}
          </div>
          <details class="cls-ucard-more"><summary>What you’ll learn in this unit</summary>${topicLinks}</details>${main.cover && main.coverCredit ? `
          <p class="cls-ucard-also"><a href="${esc(main.coverCredit[1])}">${esc(main.coverCredit[0])}</a></p>` : ''}
          ${slotHtml(unitSpace(c, u, v.sport, main.title))}
        </div>
      </li>`;
}

function coursePage(c, model, v) {
  const k = v.copy(c), brand = esc(v.s.brand);
  const units = c.units.map(u => unitCard(c, u, v)).join('');
  const topicCount = moduleCount(c);
  const crumbList = [...v.crumbRoot, { label: c.name }];
  const lessonPlans = existsSync(root + 'teacher-curriculum/' + c.slug + '/index.html');
  const acts = v.courseActs(c).size;
  const others = v.courses.filter(o => o !== c);
  return page({
    path: v.courseHref(c), depth: 2 + v.depth, sport: v.sport, title: `${c.name} — Courses — ${v.s.brand}`, description: k.description, image: k.cover ? k.cover.src : null,
    body: `
<header class="page-head lab-head cls-head">
  <div class="wrap">
    ${crumbs(crumbList)}
    <p class="eyebrow">${v.main ? 'Class' : brand + ' &middot; Class'}</p>
    <h1 class="page-title">${esc(c.name)}</h1>
    <p class="hero-lede">${esc(k.intro)}</p>
    <p class="cls-course-count">${plural(c.units.length, 'unit')} &middot; ${plural(topicCount, 'topic')} &middot; ${acts ? plural(acts, 'learning activity', 'learning activities') : v.main ? 'activities in development' : 'coming to ' + brand}</p>
    <p class="cls-course-progress" data-course-progress="${esc(c.id)}" data-topics="${topicCount}" hidden></p>
    <div class="mc-pick" data-my-course-pick data-course="${esc(c.id)}" data-name="${esc(c.name)}" data-href="${esc(v.courseHref(c))}" data-sport="${esc(v.sport)}" data-sport-name="${esc(v.s.brand)}" hidden></div>
  </div>
</header>

<section class="section" aria-labelledby="units-title">
  <div class="wrap">
    <div class="lab-section-head cls-units-head">
      <h2 class="label" id="units-title">Units</h2>
    </div>
    ${slotHtml(courseSpace(c, v.sport))}
    <ol class="cls-ucards">${units}
    </ol>
  </div>
</section>

<section class="section section--panel" aria-labelledby="other-title">
  <div class="wrap">${v.main ? `
    <div class="lab-section-head"><h2 class="label" id="other-title">Other classes</h2></div>
    <ul class="lab-also">
      ${others.map(o => `<li><a href="${o.href}">${esc(o.name)}</a></li>`).join('\n      ')}${lessonPlans ? `
      <li><a href="teacher-curriculum/${c.slug}/">${esc(c.name)} lesson plans (teachers)</a></li>` : ''}
      <li><a href="classes/">All classes</a></li>
    </ul>` : `
    <div class="lab-section-head"><h2 class="label" id="other-title">More</h2></div>
    <ul class="lab-also">${others.map(o => `
      <li><a href="${v.courseHref(o)}">${esc(o.name)}</a></li>`).join('')}
      <li><a href="${c.href}">${esc(c.name)} with ${esc(sportById(DEFAULT_SPORT).name)}</a></li>
      <li><a href="${v.classes}">All ${brand} classes</a></li>
      <li><a href="${v.s.home}">${brand} labs</a></li>
    </ul>`}
  </div>
</section>
`
  });
}

function topicPage(t, model, v) {
  const c = t.course, u = t.unit;
  const all = c.units.flatMap(x => x.topics), i = all.indexOf(t), prev = all[i - 1], next = all[i + 1];
  const acts = v.own(t), also = v.others(t), hook = t.hooks[v.sport];
  const card = a => activityCard(a, t, model, v);
  const prereq = t.prereq.map(id => v.topicById.get(id) || model.topicById.get(id));
  const siblings = u.topics.filter(x => x !== t);
  const word = 'topic';
  // A photo or video space (docs/MEDIA-SPACES.md) on every topic page.
  const space = topicSpace(t, v.sport, hook);
  return page({
    path: v.topicHref(t), depth: 3 + v.depth, sport: v.sport, title: `${t.title} — ${c.name} — ${v.s.brand}`, description: `${c.name}, ${u.title}: ${t.desc}`,
    body: `
<header class="page-head lab-head cls-head cls-head--topic" data-topic="${esc(t.id)}" data-skills="${esc(t.skills.map(s => s.id).join(' '))}">
  <div class="wrap">
    ${crumbs([...v.crumbRoot, { label: c.name, href: v.courseHref(c) }, { label: u.title, href: v.courseHref(c) + '#' + u.slug }, { label: t.title }])}
    <p class="eyebrow">${esc(c.name)} &middot; Unit ${u.number}: ${esc(u.title)}</p>
    <h1 class="page-title">${esc(t.title)}</h1>
    <p class="hero-lede">${esc(t.desc)}</p>
  </div>
</header>

<section class="section cls-topic-body" aria-label="About this topic">
  <div class="wrap cls-topic-grid">
    <div>
      <h2 class="label">What you’ll learn</h2>
      <ul class="cls-objectives">${t.skills.map(s => `
        <li data-skill="${esc(s.id)}"><span class="cls-objective">${esc(s.title)}</span><span class="cls-skill-status" hidden></span></li>`).join('')}
      </ul>
      ${prereq.length ? `<p class="cls-prereq">Helps to know first: ${prereq.map(p => `<a href="${v.topicHref(p)}">${esc(p.title)}</a>${p.course !== c ? ` (${esc(p.course.name)})` : ''}`).join(', ')}.</p>` : ''}
    </div>
    ${hook ? `<aside class="cls-mtb" aria-labelledby="${v.sport}-title">
      <h2 class="label" id="${v.sport}-title">${esc(v.s.hookHeading)}</h2>
      <p>${esc(hook)}</p>
    </aside>` : ''}
  </div>
  ${slotHtml(space, 'wrap vs-slot')}
</section>

<section class="section section--panel" aria-labelledby="acts-title">
  <div class="wrap">
    <div class="lab-section-head"><h2 class="label" id="acts-title">Learning activities</h2></div>
    ${acts.length ? `<div class="cls-activities">${acts.map(card).join('')}
    </div>` : also.length ? `<div class="cls-empty">
      <p><b>${esc(v.s.brand)} activities for this topic are being developed.</b></p>
      <p>Until then, practice the same skills with the ${also.map(g => esc(g.sport.name)).join(' and ')} ${also.length === 1 && also[0].acts.length === 1 ? 'activity' : 'activities'} below. Your progress counts toward the same skills.</p>
    </div>` : `<div class="cls-empty">
      <p><b>Learning activities for this topic are being developed.</b></p>
      <p>The skills above show what this topic covers. ${prev && v.own(prev).length || next && v.own(next).length ? 'Nearby topics already have activities.' : 'Activities are on the way.'}</p>
    </div>`}${also.map(g => `
    <div class="lab-section-head" data-sport="${g.sport.id}" data-sport-name="${esc(g.sport.brand)}"><h3 class="label">Also in ${esc(g.sport.name)}</h3></div>
    <div class="cls-activities">${g.acts.map(card).join('')}
    </div>`).join('')}
    
    <p class="cls-progress-note" data-progress-note hidden></p>
  </div>
</section>

<section class="section" aria-label="More in this class">
  <div class="wrap cls-more">
    ${siblings.length ? `<div>
      <h2 class="label">Also in Unit ${u.number}</h2>
      <ul class="lab-also">${siblings.map(s => `<li><a href="${v.topicHref(s)}">${esc(s.title)}</a></li>`).join('')}</ul>
    </div>` : ''}
    <nav class="cls-pager" aria-label="Topics in order">
      ${prev ? `<a href="${v.topicHref(prev)}"><span>Previous ${word}</span>${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="${v.topicHref(next)}"><span>Next ${word}</span>${esc(next.title)}</a>` : `<a href="${v.courseHref(c)}"><span>End of course</span>Back to ${esc(c.name)}</a>`}
    </nav>
  </div>
</section>
`
  });
}

// ---------- redirects from the retired physics pathway (physics.mjs MOVED) ----------
function redirectPage(to, depth, title) {
  const up = '../'.repeat(depth);
  return `<!DOCTYPE html>
<!-- Generated by scripts/build-classes.mjs: the physics pathway (Trail Physics and
     Trail Technology) became one Physics course on 2026-12-08. This keeps old links working. -->
<html lang="en">
<head>
<meta charset="UTF-8">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<title>${esc(title)} — Mathlete MTB</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to}">
<meta http-equiv="refresh" content="0; url=${up}${to}">
<script>location.replace('${up}${to}' + location.search + location.hash);</script>
</head>
<body>
<p>This page has moved to the Physics course. <a href="${up}${to}">Open ${esc(title)}</a>.</p>
</body>
</html>
`;
}
function movedPages(model) {
  const physics = model.courses.find(c => c.id === 'phys1'), pages = {};
  for (const m of MOVED) {
    pages[`classes/${m.from}/index.html`] = redirectPage(physics.href, 2, physics.name);
    for (const slug of m.topics) {
      const t = physics.units.flatMap(u => u.topics).find(x => x.slug === slug);
      pages[`classes/${m.from}/${slug}/index.html`] = t ? redirectPage(t.href, 3, t.title) : redirectPage(physics.href, 3, physics.name);
    }
  }
  return pages;
}

// ---------- supabase/curriculum.sql ----------
const q = s => `'${String(s).replace(/'/g, "''")}'`;
function curriculumSql(model) {
  const skills = model.skills.map(s => `  (${q(s.id)}, ${q(s.topic.course.id)}, ${q(s.topic.unit.id)}, ${q(s.topic.id)}, ${q(s.title)})`).join(',\n');
  const tracked = model.activities.filter(a => a.tracking);
  // Lab tools (a.tool) register their own question kinds in progress.sql;
  // here they're only linked to curriculum skills.
  const kinds = tracked.flatMap(a => Object.entries(a.tracking.questions).map(([qid, ss]) => ({ id: `${a.tracking.gameId}:${qid.toLowerCase()}`, game: a.tracking.gameId, title: `${a.title}: question ${qid}`, ss, own: !a.tool, broad: a.broadSkill || 'algebra' })));
  const own = kinds.filter(k => k.own);
  return `-- ============================================================
-- GENERATED by scripts/build-classes.mjs from content/classes/.
-- Don't edit: change the content and run  node scripts/build-classes.mjs
-- Then paste this whole file into Supabase -> SQL Editor and Run (after
-- setup.sql and progress.sql). Safe to re-run.
--
-- What it adds:
--   * curriculum_skills           every skill in Classes, by its stable id
--   * curriculum_question_skills  which activity questions practice which
--                                 curriculum skills (an attempt at one
--                                 question counts for all its skills)
--   * question kinds for tracked activities (e.g. the Slope Lab), so
--     record_attempt() accepts them (Lab tools such as Berm Lab register
--     theirs in progress.sql; here they're only linked to skills)
--   * curriculum_progress()       a student's progress per curriculum skill
--                                 and per tracked activity
-- Who can see what: the same rules as the rest of progress.sql (a student
-- sees their own; a tutor sees assigned students; an admin sees all).
-- ============================================================

create table if not exists public.curriculum_skills (
  id         text primary key check (id ~ '^[a-z0-9]+(\\.[a-z0-9-]+)+$'),
  course_id  text not null,
  topic_id   text not null,
  title      text not null,
  active     boolean not null default true
);
-- The unit each skill's topic belongs to (used by the rewards' exploration badges).
alter table public.curriculum_skills add column if not exists unit_id text;
create table if not exists public.curriculum_question_skills (
  question_id text not null references public.questions (id) on delete cascade,
  skill_id    text not null references public.curriculum_skills (id) on delete cascade,
  primary key (question_id, skill_id)
);
create index if not exists curriculum_question_skills_skill_idx on public.curriculum_question_skills (skill_id);

alter table public.curriculum_skills enable row level security;
alter table public.curriculum_question_skills enable row level security;
drop policy if exists "Members read curriculum skills" on public.curriculum_skills;   -- the old name (before learner accounts)
drop policy if exists "Learners read curriculum skills" on public.curriculum_skills;
create policy "Learners read curriculum skills" on public.curriculum_skills for select to authenticated using ((select public.has_learning_access()));
drop policy if exists "Members read curriculum links" on public.curriculum_question_skills;
drop policy if exists "Learners read curriculum links" on public.curriculum_question_skills;
create policy "Learners read curriculum links" on public.curriculum_question_skills for select to authenticated using ((select public.has_learning_access()));
revoke all on public.curriculum_skills, public.curriculum_question_skills from anon, authenticated;
grant select on public.curriculum_skills, public.curriculum_question_skills to authenticated;

-- 1. Skills (ids are permanent; a skill removed from the content is
--    marked inactive, never deleted, so old progress keeps its meaning).
update public.curriculum_skills set active = false;
insert into public.curriculum_skills (id, course_id, unit_id, topic_id, title) values
${skills}
on conflict (id) do update set course_id = excluded.course_id, unit_id = excluded.unit_id, topic_id = excluded.topic_id, title = excluded.title, active = true;

-- 2. Question kinds for tracked activities that aren't Lab tools, filed under a broad
--    skill ('algebra' unless the activity names one) for the dashboard's skill meters.
insert into public.questions (id, game_id, title, difficulty) values
${own.map(k => `  (${q(k.id)}, ${q(k.game)}, ${q(k.title)}, null)`).join(',\n')}
on conflict (id) do update set game_id = excluded.game_id, title = excluded.title, active = true;
insert into public.question_skills (question_id, skill_id) values
${own.map(k => `  (${q(k.id)}, ${q(k.broad)})`).join(',\n')}
on conflict do nothing;

-- 3. Which curriculum skills each question practices.
delete from public.curriculum_question_skills where question_id in (${[...new Set(kinds.map(k => k.game))].map(g => `select id from public.questions where game_id = ${q(g)}`).join(' union ')});
insert into public.curriculum_question_skills (question_id, skill_id) values
${kinds.flatMap(k => k.ss.map(s => `  (${q(k.id)}, ${q(s)})`)).join(',\n')}
on conflict do nothing;

-- 4. Progress per curriculum skill (only skills with activity are listed)
--    and per tracked activity, for the signed-in student or one a tutor
--    is assigned. p_prefix narrows it, e.g. 'alg1.' for one course.
--    Per skill: questions (first tries), first_try (right first time),
--    last_at, and the same two counts over the 5 most recent first tries
--    (recent, recent_ok), so mastery reflects current understanding.
create or replace function public.curriculum_progress(p_prefix text default null, p_student uuid default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_sid uuid := coalesce(p_student, auth.uid());
begin
  if auth.uid() is null or not public.has_learning_access() then
    raise sqlstate 'PT403' using message = 'Sign in with an active account.';
  end if;
  if v_sid <> auth.uid() and v_sid not in (select public.my_student_ids()) then
    raise sqlstate 'PT403' using message = 'That student is not assigned to you.';
  end if;
  return jsonb_build_object(
    'skills', coalesce((
      select jsonb_object_agg(x.skill_id, jsonb_build_object('questions', x.n, 'first_try', x.ok, 'last_at', x.last_at, 'recent', x.recent, 'recent_ok', x.recent_ok))
      from (
        select y.skill_id, count(*) n, count(*) filter (where y.first_correct) ok, max(y.occurred_at) last_at,
               count(*) filter (where y.rn <= 5) recent, count(*) filter (where y.rn <= 5 and y.first_correct) recent_ok
        from (
          select cqs.skill_id, f.first_correct, f.occurred_at,
                 row_number() over (partition by cqs.skill_id order by f.occurred_at desc, f.attempt_id) rn
          from public.question_first_tries f
          join public.curriculum_question_skills cqs on cqs.question_id = f.question_id
          where f.student_id = v_sid and (p_prefix is null or cqs.skill_id like p_prefix || '%')
        ) y
        group by y.skill_id
      ) x), '{}'::jsonb),
    'activities', coalesce((
      select jsonb_object_agg(s.game_id, jsonb_build_object('sessions', s.n, 'completed', s.done, 'last_at', s.last_at))
      from (
        select g.game_id, count(*) n, count(*) filter (where g.completed) done, max(coalesce(g.ended_at, g.started_at)) last_at
        from public.game_sessions g
        where g.student_id = v_sid and g.game_id in (select distinct q.game_id from public.questions q
                                                     join public.curriculum_question_skills c on c.question_id = q.id)
        group by g.game_id
      ) s), '{}'::jsonb));
end;
$$;
revoke all on function public.curriculum_progress(text, uuid) from public, anon;
grant execute on function public.curriculum_progress(text, uuid) to authenticated;
`;
}

// A sport's own Classes home (<home>classes/): the courses it offers.
function sportLanding(model, v) {
  const brand = esc(v.s.brand), mainName = esc(sportById(DEFAULT_SPORT).name);
  const physics = v.courses.some(c => c.subject !== 'Mathematics');
  return page({
    path: v.classes, depth: 1 + v.depth, sport: v.sport, title: `Courses — ${v.s.brand}`, heroVideo: v.sport === DEFAULT_SPORT,
    description: `Curriculum-aligned high school ${physics ? 'math and physics' : 'math'} through ${v.s.name.toLowerCase()}: ${v.courses.map(c => c.name).join(', ')}, organized by unit, topic and skill.`,
    body: `
<header class="${headClass(v.sport)}">${coursesHero(v.sport)}
  <div class="wrap">
    ${crumbs([{ label: v.s.brand, href: v.s.home }, { label: 'Courses' }])}
    <p class="eyebrow">${brand} &middot; Courses</p>
    <h1 class="page-title">${physics ? 'Math and Physics Curriculum' : 'Math Curriculum'}</h1>
    <p class="hero-lede">Pick the ${physics ? 'math or physics' : 'math'} class you’re taking, find the unit and topic you’re on in school, and practice it with ${esc(v.s.name.toLowerCase())} labs as they’re built. Until a topic has its own ${brand} lab, it links to the ${mainName} labs for the same skills, and your progress counts either way.</p>
    <div class="cont-slot" data-my-course hidden></div>
  </div>
</header>

<section class="section" aria-labelledby="courses-title">
  <div class="wrap">
    <div class="lab-section-head"><h2 class="label" id="courses-title">${physics ? 'Courses' : 'Math courses'}</h2></div>
    <ul class="cls-courses">${courseCards(v.courses, 'h2', v)}
    </ul>
    <p class="cls-note">Courses follow a common US high school sequence. Your school’s order may differ: every topic is its own page, so jump straight to what you’re learning. More courses are on <a href="classes/">Mathlete MTB</a>.</p>
  </div>
</section>
`
  });
}

// ---------- topic search (js/topic-search.js) ----------
// <classes>/topic-index.json: every topic of this sport's courses, with the words a
// student might type and where to go.
function topicIndex(courses, v) {
  const rows = [];
  for (const c of courses) for (const u of c.units) {
    const { main } = unitLab(u, v);
    const from = encodeURIComponent(v.courseHref(c));
    for (const t of u.topics) {
      const lab = main && t.activities.includes(main) ? main : null;
      const st = lab && lab.stages && lab.stages[t.id];
      rows.push({
        id: t.id, t: t.title, c: c.id, cn: c.name,
        u: 'Unit ' + u.number + ': ' + u.title,
        k: [t.desc, ...t.skills.map(x => x.title)].filter(Boolean).join(' · '),
        h: lab ? `${lab.route}?from=${from}${st ? '#' + st.route : ''}` : v.topicHref(t),
        w: lab ? lab.title + (st ? ' · ' + st.label : '') : 'Topic page'
      });
    }
  }
  return JSON.stringify({ topics: rows }) + '\n';
}

// The labs and topics a teacher can assign (product-specs/assignments.md step 2), for
// teacher.html's pickers and the cards on both dashboards. Only live labs that record
// progress (they have tracking); labs no longer listed keep their name, marked hidden.
export function assignables(model) {
  const courses = [], topics = [], labs = [];
  for (const c of model.courses) {
    courses.push({ id: c.id, name: c.name, units: c.units.map(u => ({ n: u.number, t: u.title })) });
    for (const u of c.units) for (const t of u.topics) topics.push({ id: t.id, t: t.title, c: c.id, u: u.number, h: t.href });
  }
  for (const a of model.activities) {
    if (a.status !== 'live' || !a.tracking || !a.tracking.gameId) continue;
    const home = model.topicById.get(a.home);
    const row = { id: a.tracking.gameId, t: a.title, c: home ? home.course.id : null, u: home ? home.unit.number : null, s: a.sport || DEFAULT_SPORT, h: a.route };
    if (a.listed === false) row.hidden = 1;
    labs.push(row);
  }
  labs.sort((x, y) => (x.c || '').localeCompare(y.c || '') || (x.u || 0) - (y.u || 0) || x.t.localeCompare(y.t));
  return '// GENERATED by scripts/build-classes.mjs from content/classes/: do not edit.\n' +
    '// The labs and topics teachers can assign (product-specs/assignments.md).\n' +
    'window.MathleteAssignables = ' + JSON.stringify({ courses, labs, topics }) + ';\n';
}

export function render() {
  const model = loadClasses();
  if (model.errors.length) throw new Error('content/classes has problems:\n  ' + model.errors.join('\n  '));
  const mainView = sportView(DEFAULT_SPORT, model);
  const pages = { 'classes/index.html': landing(model, mainView), ...movedPages(model) };
  // The home page's Courses section: the same cards, between its BUILD markers.
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8'), re = /(<!-- BUILD:home-courses -->)[\s\S]*?(\n\s*<!-- \/BUILD:home-courses -->)/;
  if (!re.test(home)) throw new Error('index.html is missing the <!-- BUILD:home-courses --> markers');
  pages['index.html'] = home.replace(re, (m, a, b) => a + courseCards(featuredFirst(model.courses), 'h3', mainView) + b);
  for (const c of model.courses) {
    pages[c.href + 'index.html'] = coursePage(c, model, mainView);
    for (const u of c.units) for (const t of u.topics) pages[t.href + 'index.html'] = topicPage(t, model, mainView);
  }
  // Each other sport's view of the courses it offers (spec D3), and its home page's course cards.
  for (const s of sportsWithClasses()) {
    const v = sportView(s.id, model);
    pages[v.classes + 'index.html'] = sportLanding(model, v);
    const sportHome = readFileSync(new URL('../' + s.home + 'index.html', import.meta.url), 'utf8');
    if (!re.test(sportHome)) throw new Error(s.home + 'index.html is missing the <!-- BUILD:home-courses --> markers');
    pages[s.home + 'index.html'] = sportHome.replace(re, (m, a, b) => a + courseCards(v.courses, 'h3', v) + b);
    for (const c of v.courses) {
      pages[v.courseHref(c) + 'index.html'] = coursePage(c, model, v);
      for (const u of c.units) for (const t of u.topics) pages[v.topicHref(t) + 'index.html'] = topicPage(t, model, v);
    }
  }
  pages['classes/topic-index.json'] = topicIndex(model.courses, mainView);
  for (const s of sportsWithClasses()) { const v = sportView(s.id, model); pages[v.classes + 'topic-index.json'] = topicIndex(v.courses, v); }
  pages['supabase/curriculum.sql'] = curriculumSql(model);
  pages['js/assignables.js'] = assignables(model);
  return pages;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pages = render();
  // Remove topic folders that no longer exist in the content.
  const want = new Set(Object.keys(pages));
  for (const top of ['classes', ...sportsWithClasses().map(s => s.home + 'classes')]) if (existsSync(root + top)) for (const course of readdirSync(root + top)) {
    const cdir = root + top + '/' + course;
    if (!statSync(cdir).isDirectory()) continue;
    for (const topic of readdirSync(cdir)) {
      const f = `${top}/${course}/${topic}/index.html`;
      if (statSync(cdir + '/' + topic).isDirectory() && !want.has(f)) { rmSync(cdir + '/' + topic, { recursive: true }); console.log('removed ' + f); }
    }
    if (!want.has(`${top}/${course}/index.html`)) { rmSync(cdir, { recursive: true }); console.log('removed ' + top + '/' + course); }
  }
  let n = 0;
  for (const [p, html] of Object.entries(pages)) {
    mkdirSync(root + p.replace(/[^/]+$/, ''), { recursive: true });
    writeFileSync(root + p, html); n++;
  }
  console.log(`wrote ${n} files (classes/, supabase/curriculum.sql, the home page’s course cards)`);
}
