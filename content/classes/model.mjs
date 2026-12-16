// CLASSES: turns curriculum.mjs + activities.mjs into one checked model
// with stable ids, used by scripts/build-classes.mjs and check-site.mjs.
import { COURSES as MATH_COURSES } from './curriculum.mjs';
import { ACTIVITIES } from './activities.mjs';
import { PHYSICS_COURSES } from './physics.mjs';
import { STATISTICS_COURSES } from './statistics.mjs';
import { SPORTS, SPORT_IDS, DEFAULT_SPORT, SPORT_COPY_FIELDS } from '../sports.mjs';
import { SPORT_TEXT } from './sport-text.mjs';
import { SPORT_HOOKS } from './sport-hooks.mjs';

export { SPORTS, DEFAULT_SPORT };

// A topic's hooks, one per sport (content/sports.mjs). Curriculum topics
// give `hooks` (a plain string is the default sport's); a topic may give
// `mtb` instead. Returns { <sport>: text } with only the sports that have one.
export function topicHooks(t, id, errors) {
  if (t.hooks != null && t.mtb != null) errors.push(`${id} gives both hooks and mtb`);
  const raw = t.hooks != null ? t.hooks : t.mtb;
  if (raw == null) return {};
  if (typeof raw === 'string') return raw ? { [DEFAULT_SPORT]: raw } : {};
  if (typeof raw !== 'object') { errors.push(`${id}: hooks must be a string or { sport: text }`); return {}; }
  const out = {};
  Object.entries(raw).forEach(([sport, text]) => {
    if (!SPORT_IDS.includes(sport)) errors.push(`${id}: hook for unknown sport ${sport}`);
    else if (typeof text !== 'string' || !text.trim()) errors.push(`${id}: empty ${sport} hook (leave the sport out instead)`);
    else out[sport] = text;
  });
  return out;
}

// A course's copy for every sport: its top-level fields, overridden by its
// `sports.<id>` block.
export function courseCopy(c, errors) {
  const base = Object.fromEntries(SPORT_COPY_FIELDS.filter(f => c[f] !== undefined).map(f => [f, c[f]]));
  const blocks = c.sports || {};
  Object.entries(blocks).forEach(([sport, block]) => {
    if (!SPORT_IDS.includes(sport)) errors.push(`${c.id}: copy for unknown sport ${sport}`);
    Object.keys(block || {}).filter(f => !SPORT_COPY_FIELDS.includes(f)).forEach(f => errors.push(`${c.id}: ${sport} copy has unknown field ${f}`));
  });
  const copy = Object.fromEntries(SPORT_IDS.map(sport => [sport, { ...base, ...(blocks[sport] || {}) }]));
  return { base, copy };
}
const COURSES = [...MATH_COURSES, ...PHYSICS_COURSES, ...STATISTICS_COURSES];

export const ACTIVITY_TYPES = { lesson: 'Interactive lesson', lab: 'Interactive lab', guided: 'Guided activity', game: 'Game', practice: 'Practice' };
export const LEVELS = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

export function loadClasses() {
  const errors = [];
  const ids = new Set();
  const claim = (id, what) => { if (ids.has(id)) errors.push(`duplicate id ${id} (${what})`); ids.add(id); };
  const courses = [], units = [], topics = [], skills = [];

  [...COURSES].sort((a, b) => a.order - b.order).forEach(c => {
    claim(c.id, 'course');
    // course.card, .description, .intro, .cover and .art are the default
    // sport's copy (what the existing pages show); course.base is the
    // sport-neutral copy and course.copy[sport] each sport's.
    const { base, copy } = courseCopy(c, errors);
    const course = { ...c, ...copy[DEFAULT_SPORT], base, copy, subject: c.subject || 'Mathematics', units: [], href: `classes/${c.slug}/` };
    delete course.sports;
    const slugs = new Set();
    c.units.forEach((u, ui) => {
      const unit = { id: `${c.id}.u.${u.slug}`, slug: u.slug, title: u.title, desc: u.desc || null, number: (c.firstUnit || 1) + ui, course, topics: [] };
      claim(unit.id, 'unit');
      u.topics.forEach((t, ti) => {
        const id = `${c.id}.${t.slug}`;
        claim(id, 'topic');
        if (slugs.has(t.slug)) errors.push(`topic slug ${t.slug} used twice in ${c.name}`);
        slugs.add(t.slug);
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.slug)) errors.push(`bad topic slug ${t.slug}`);
        // topic.hooks: one per sport; topic.mtb: the default sport's (what the existing pages show).
        const hooks = topicHooks(t, id, errors);
        const topic = { id, slug: t.slug, title: t.title, desc: t.desc, hooks, mtb: hooks[DEFAULT_SPORT] || null, prereq: t.prereq || [], number: ti + 1,
          unit, course, href: `classes/${c.slug}/${t.slug}/`, skills: [] };
        if (!t.skills || !t.skills.length) errors.push(`${id} has no skills`);
        (t.skills || []).forEach(s => {
          const m = s.match(/^([a-z0-9-]+):\s*(.+)$/);
          if (!m) { errors.push(`${id}: bad skill "${s}"`); return; }
          const skill = { id: `${id}.${m[1]}`, slug: m[1], title: m[2], topic };
          claim(skill.id, 'skill');
          topic.skills.push(skill); skills.push(skill);
        });
        unit.topics.push(topic); topics.push(topic);
      });
      course.units.push(unit); units.push(unit);
    });
    courses.push(course);
  });

  // Each other sport's hooks (sport-hooks.mjs), merged into topic.hooks. A hook must name a real
  // topic, a known sport other than the default, and a course that sport offers, and it
  // mustn't duplicate one given in curriculum.mjs.
  const topicIndex = new Map(topics.map(t => [t.id, t]));
  for (const [sport, map] of Object.entries(SPORT_HOOKS)) {
    const sp = SPORTS.find(x => x.id === sport);
    if (!sp || sport === DEFAULT_SPORT) { errors.push(`sport-hooks.mjs: unknown or default sport ${sport}`); continue; }
    for (const [id, text] of Object.entries(map)) {
      const t = topicIndex.get(id);
      if (!t) { errors.push(`sport-hooks.mjs: ${sport} hook for unknown topic ${id}`); continue; }
      if (!(sp.courses || []).includes(t.course.id)) errors.push(`sport-hooks.mjs: ${sport} doesn't offer ${t.course.id} (${id})`);
      if (typeof text !== 'string' || !text.trim()) errors.push(`sport-hooks.mjs: empty ${sport} hook for ${id}`);
      else if (t.hooks[sport]) errors.push(`${id}: ${sport} hook given twice (curriculum.mjs and sport-hooks.mjs)`);
      else t.hooks[sport] = text;
    }
  }
  SPORTS.forEach(s => (s.courses || []).forEach(id => { if (!courses.some(c => c.id === id)) errors.push(`sport ${s.id} offers unknown course ${id}`); }));

  // Each other sport's own wording (sport-text.mjs), into unit/topic/skill .text[sport].
  const unitById = new Map(units.map(u => [u.id, u]));
  const skillIndex = new Map(skills.map(s => [s.id, s]));
  [...units, ...topics, ...skills].forEach(x => { x.text = {}; });
  for (const [sport, map] of Object.entries(SPORT_TEXT)) {
    const sp = SPORTS.find(x => x.id === sport);
    if (!sp || sport === DEFAULT_SPORT) { errors.push(`sport-text.mjs: unknown or default sport ${sport}`); continue; }
    for (const [id, val] of Object.entries(map)) {
      const target = unitById.get(id) || topicIndex.get(id) || skillIndex.get(id);
      if (!target) { errors.push(`sport-text.mjs: ${sport} text for unknown id ${id}`); continue; }
      const course = target.course || target.topic.course;
      if (!(sp.courses || []).includes(course.id)) errors.push(`sport-text.mjs: ${sport} doesn't offer ${course.id} (${id})`);
      if (skillIndex.has(id)) {
        if (typeof val !== 'string' || !val.trim()) errors.push(`sport-text.mjs: empty ${sport} skill text for ${id}`);
        else target.text[sport] = { title: val };
      } else {
        const bad = Object.keys(val || {}).filter(k => !['title', 'desc'].includes(k));
        if (bad.length || !Object.keys(val || {}).length) errors.push(`sport-text.mjs: ${id} may only give title and desc`);
        else target.text[sport] = { ...val };
      }
    }
  }
  const skillById = new Map(skills.map(s => [s.id, s]));
  const topicById = new Map(topics.map(t => [t.id, t]));
  topics.forEach(t => t.prereq.forEach(p => { if (!topicById.has(p)) errors.push(`${t.id}: unknown prerequisite ${p}`); }));

  const activities = ACTIVITIES.filter(a => a.status === 'live').map(a => {
    if (ids.has(a.id)) errors.push(`activity id ${a.id} clashes with a curriculum id`);
    if (!ACTIVITY_TYPES[a.type]) errors.push(`${a.id}: unknown type ${a.type}`);
    const missing = a.skills.filter(s => !skillById.has(s));
    if (missing.length) errors.push(`${a.id}: unknown skills ${missing.join(', ')}`);
    if (a.tracking) Object.entries(a.tracking.questions).forEach(([q, ss]) => ss.forEach(s => { if (!skillById.has(s)) errors.push(`${a.id}:${q}: unknown skill ${s}`); }));
    if (!topicById.has(a.home)) errors.push(`${a.id}: unknown home topic ${a.home}`);
    const sport = a.sport === undefined ? DEFAULT_SPORT : a.sport;
    if (!SPORT_IDS.includes(sport)) errors.push(`${a.id}: unknown sport ${a.sport}`);
    return { ...a, sport, skillSet: new Set(a.skills) };
  });

  // Which activities serve each topic (home topic first). leadsOn: [topicIds] ranks an
  // activity with the home lab on those topics too; between them, activities.mjs order decides.
  topics.forEach(t => {
    // listed: false keeps an activity live and tracked but off the topic pages (e.g. a lab a newer one replaced there).
    const leads = a => a.home === t.id || !!(a.leadsOn && a.leadsOn.includes(t.id));
    t.activities = activities.filter(a => a.listed !== false && t.skills.some(s => a.skillSet.has(s.id)))
      .sort((a, b) => leads(b) - leads(a));
  });
  courses.forEach(c => { c.activityIds = new Set(c.units.flatMap(u => u.topics.flatMap(t => t.activities.map(a => a.id)))); });

  return { courses, units, topics, skills, activities, skillById, topicById, errors };
}
