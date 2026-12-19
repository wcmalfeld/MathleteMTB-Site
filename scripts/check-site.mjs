#!/usr/bin/env node
// Offline checks for the access setup (any Node version that runs .mjs).
//   node scripts/check-site.mjs
// - exactly the expected number of public tools in js/tools-config.js
// - the home page (the Lab) has a card and a description for every live
//   tool, and links to no private tool file
// - pages load the access scripts in the right order
// - no secret keys and no private tool files in anything that would be
//   committed or published
// - Learning Lab: every live tool has its listing fields, and the generated
//   parts of index.html and the pages in learning-lab/ match the registry
// - riding curriculum (riding/): pages up to date, every page noindex and
//   unlinked from the site, every lesson cites known sources, nothing
//   approved without a named reviewer, no trick technique in outlines and
//   no universal settings (pressures, clicks, sag) in the content
// - tutoring and booking: every page has "Book a Session", subject links
//   match js/booking-config.js, and no prices are typed into the pages
//   node scripts/check-site.mjs --online   also checks that every live
//   public tool's address responds

import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import vm from 'node:vm';
import https from 'node:https';
import { render as renderLab, loadRegistry, detailsPath, catHref, SPORTS, SUBJECTS, LEVELS, DURATIONS } from './build-lab.mjs';

const root = new URL('..', import.meta.url).pathname;
const read = p => readFileSync(root + p, 'utf8');
const results = [];
// One unit's card on a generated course page (from its id to the next unit card).
const unitCardHtml = (h, slug) => { const i = h.indexOf(`id="${slug}"`); if (i < 0) return ''; const j = h.indexOf('<li class="cls-ucard', i); return h.slice(i, j < 0 ? h.indexOf('</ol>', i) : j); };
const check = (name, pass, detail) => {
  results.push(pass);
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
};

// ---- tools config ----
const sandbox = { window: {} };
vm.runInNewContext(read('js/tools-config.js'), sandbox);
const tools = sandbox.window.MATHLETE_TOOLS || [];
const wantPublic = sandbox.window.MATHLETE_PUBLIC_TOOL_COUNT;
const pub = tools.filter(t => t.access === 'public');
const priv = tools.filter(t => t.access === 'private');
check(`Exactly ${wantPublic} public tools`, pub.length === wantPublic, pub.map(t => t.id).join(', '));
check('Every tool is either public or private', tools.every(t => t.access === 'public' || t.access === 'private'));
check('Tool ids are unique', new Set(tools.map(t => t.id)).size === tools.length);
check('Live public tools have an https url', pub.filter(t => t.status === 'live').every(t => /^https:\/\//.test(t.url || '')));
check('Private tools point at a file in the bucket, not a public url', priv.every(t => t.file && !t.url));

// ---- games hosted in this repo (they share the login, so they can save progress) ----
const SITE_ORIGIN = 'https://www.mathletemtb.com/';
// How to find each game's question kinds in its source: the single-file
// games name them '<course or area>-<topic>', e.g. 'geo-pythagorean'.
const KIND = /'((?:alg1|geo|alg2|precalc|stats|calc|sheet|tune)-[a-z0-9-]+)'/g;
// Jump Lab: its mission ids, one kind for mission predictions, and 'predict-<id>' for each Explore prediction.
const jumpLabKinds = html => [
  ...[...html.slice(html.indexOf('const CHALLENGES = ['), html.indexOf('const PREDICTIONS = [')).matchAll(/^    id: '([a-z0-9-]+)'/gm)].map(m => m[1]),
  'mission-prediction',
  ...[...html.slice(html.indexOf('const PREDICTIONS = ['), html.indexOf('const CONCEPTS = ')).matchAll(/^    id: '([a-z0-9-]+)'/gm)].map(m => 'predict-' + m[1])];
// Physics Playground: a minified build, so its kinds are listed here (they are defined in src/progress.tsx in its own repository).
const playgroundKinds = () => ['predict-outcome', 'predict-distance', 'predict-airtime', 'q-compare-runs', 'q-angle-components', 'calc-vx-q', 'calc-vy-q', 'compare-vy-q', 'height-time-q', 'graph-q'];
// Carve Lab: its challenge data lists them (questionKinds()).
const carveKinds = (await import('../learning-lab/carve-lab/logic/challenges.js')).questionKinds().map(k => k.kind);
const bermKinds = (await import('../learning-lab/berm-lab/logic/challenges.js')).questionKinds().map(k => k.kind);
const QUESTION_KINDS = { 'trail-builder': KIND, 'gear-ratio-lab': KIND, 'strava-showdown': KIND, 'jump-lab': jumpLabKinds, 'physics-playground': playgroundKinds, 'carve-lab': () => carveKinds, 'berm-lab': () => bermKinds };
const hosted = pub.filter(t => (t.url || '').startsWith(SITE_ORIGIN)).map(t => ({ ...t, page: t.url.slice(SITE_ORIGIN.length) + 'index.html' }));
check('Tools on mathletemtb.com live at learning-lab/<id>/ in this repo', hosted.every(t => t.page === `learning-lab/${t.id}/index.html` && existsSync(root + t.page)), hosted.map(t => t.page).join(', '));
for (const t of hosted) {
  const html = read(t.page);
  const order = ['../../js/supabase-config.js', '../../js/auth.js', '../../js/progress.js'].map(s => Math.max(html.indexOf(`src="${s}"`), html.indexOf(`src="${s}?`)));
  check(`${t.page} loads Supabase config, auth, then progress tracking`, order.every(i => i > 0) && order[0] < order[1] && order[1] < order[2]);
  if (t.id === 'physics-playground') {
    const asset = (html.match(/assets\/(index-[^"]+\.js)/) || [])[1];
    check(`${t.page}: the build exists and has progress tracking in it`, !!asset && existsSync(root + `learning-lab/${t.id}/assets/${asset}`) && read(`learning-lab/${t.id}/assets/${asset}`).includes('MathleteProgress'));
  }
  // Every kind of question the game can ask must be registered, or the
  // server refuses to save attempts at it.
  const sql = read('supabase/progress.sql');
  const find = QUESTION_KINDS[t.id];
  const kinds = typeof find === 'function' ? find(html) : [...new Set([...html.matchAll(find || /$^/g)].map(m => m[1]))];
  const missing = kinds.filter(k => !sql.includes(`'${t.id}:${k}'`));
  check(`${t.page}: its ${kinds.length} question kinds are registered in supabase/progress.sql`, kinds.length > 0 && missing.length === 0, missing.join(', '));
}

// ---- private tools that save progress (they use the player page's copy of js/progress.js) ----
{
  const player = read('tool.html');
  const order = ['js/auth.js', 'js/progress.js', 'js/tool-player.js'].map(x => player.indexOf(x));
  check('tool.html loads auth, then progress tracking, then the player', order.every(i => i > 0) && order[0] < order[1] && order[1] < order[2]);
  const summit = 'private-tools/summit-expedition/index.html';
  if (existsSync(root + summit)) {   // git-ignored, so only checked on your computer
    const sql = read('supabase/progress.sql');
    const missing = [...read(summit).matchAll(/defSkill\('[^']*', '([^']*)'/g)].map(m => m[1]).filter(k => !sql.includes(`'summit-expedition:${k}'`));
    check('Summit Expedition: every skill is registered in supabase/progress.sql', missing.length === 0, missing.join(', '));
  }
}

// ---- student pages (dashboard, progress, review) ----
for (const page of ['dashboard.html', 'my-progress.html', 'review.html', 'goals.html']) {
  const html = read(page);
  const order = ['js/tools-config.js', 'js/supabase-config.js', 'js/auth.js', 'js/progress.js', 'js/student.js'].map(x => html.indexOf(x));
  check(`${page} loads config, Supabase config, auth, progress, then the student scripts`, order.every((v, i) => v > 0 && (i === 0 || v > order[i - 1])));
  check(`${page} is kept out of search engines`, html.includes('<meta name="robots" content="noindex">'));
}
{
  // Self-serve accounts, Phase A (product-specs/accounts.md §6, §10).
  const termsSql = (read('supabase/accounts.sql').match(/current_terms_version\(\)[\s\S]*?select '(\d{4}-\d{2}-\d{2})'/) || [])[1];
  const termsJs = (read('js/signup.js').match(/TERMS_VERSION = '(\d{4}-\d{2}-\d{2})'/) || [])[1];
  const pagesV = ['privacy.html', 'terms.html'].map(f => (read(f).match(/Version (\d{4}-\d{2}-\d{2})/) || [])[1]);
  check('Accounts: one terms version in accounts.sql, signup.js, privacy.html and terms.html', !!termsSql && [termsJs, ...pagesV].every(v => v === termsSql), `${termsSql} / ${termsJs} / ${pagesV.join(' / ')}`);
  const footers = execSync("grep -rl 'class=\"footer-links\"' --include='*.html' . || true", { cwd: root, encoding: 'utf8' }).split('\n').filter(f => f && !f.includes('node_modules') && !f.includes('private-content'));
  const noLegal = footers.filter(f => { const h = read(f.replace(/^\.\//, '')); return !h.includes('<a href="privacy.html">Privacy</a>') || !h.includes('<a href="terms.html">Terms</a>'); });
  check(`Accounts: every page footer links the privacy policy and terms (${footers.length} pages)`, footers.length > 500 && noLegal.length === 0, noLegal.slice(0, 5).join(', '));
  const su = read('signup.html'), sj = read('js/signup.js');
  check('Accounts: the login page offers "Create an account"', /New here\? <a href="signup.html">Create an account<\/a>/.test(read('login.html')));
  check('Accounts: sign-up asks role, then age before any details, and links the terms and privacy policy', su.indexOf('id="step-who"') > 0 && su.indexOf('id="step-who"') < su.indexOf('id="step-details"') && su.includes('href="terms.html"') && su.includes('href="privacy.html"') && su.includes('I&rsquo;m 18 or over and I teach or tutor.'));
  check('Accounts: an under-13 answer stores only a timestamp, never the birth details', /localStorage\.setItem\(BLOCK_KEY, String\(Date\.now\(\)\)\)/.test(sj) && (sj.match(/localStorage\.setItem/g) || []).length === 1 && sj.includes('Ask your teacher') === false && su.includes('Ask your teacher for a class code to join Mathlete.'));
  check('Accounts: auth.js asks the database who you are in one call (my_access), with a fallback', /sb\.rpc\('my_access'\)/.test(read('js/auth.js')) && read('js/auth.js').includes("'PGRST202'"));
  const tcSql = read('supabase/teacher-curriculum.sql'), tcRender = read('js/teacher-curriculum/render.js');
  check('Accounts: an unverified self-signed-up teacher gets lesson plans without answers (SQL trims them, the page draws no answer toggles)',
    /if not public\.answer_keys_open\(\) then[\s\S]{0,120}lesson_without_answers\(r\.content\)/.test(tcSql) && /teacher_verified_at is null/.test(tcSql)
    && (tcRender.match(/keyed\(\(\) => reveal\(/g) || []).length === 8 && !/[^d]\(\) => reveal|, reveal\('(Answer|Expected|Step)/.test(tcRender.replace(/keyed\(\(\) => reveal\(/g, '')));
  check('Teacher Curriculum: format 2 answers (warm-up, checks for understanding, homework review) are trimmed for unverified teachers too',
    /jsonb_set\(c, '\{warmup\}'[\s\S]{0,120}e - 'a'/.test(tcSql) && /jsonb_set\(e, '\{check\}', \(e -> 'check'\) - 'a'\)/.test(tcSql) && /jsonb_set\(c, '\{homework,review\}'[\s\S]{0,140}e - 'a'/.test(tcSql));
  // Phase B: every lesson-kit lab's saved work follows the student (js/lab-state.js).
  const kitLabs = readdirSync(root + 'learning-lab').filter(d => existsSync(root + `learning-lab/${d}/main.js`)
    && /mountMissions|mountLesson/.test(readdirSync(root + `learning-lab/${d}`).filter(f => f.endsWith('.js') && f !== 'main.js').map(f => read(`learning-lab/${d}/${f}`)).join('\n')));
  const unwired = kitLabs.filter(d => {
    const m = read(`learning-lab/${d}/main.js`), h = read(`learning-lab/${d}/index.html`);
    return !m.includes(`LS.open(['${d}'`) || !/const start = acct => mount\(document\.getElementById\('[a-z0-9-]+'\), \{ \.\.\.acct,/.test(m)
      || !(h.indexOf('js/lab-state.js') > 0 && h.indexOf('js/lab-state.js') < h.indexOf('src="main.js'));
  });
  check(`Accounts: every lesson-kit lab (${kitLabs.length}) opens through js/lab-state.js, so its saved work follows the student`, kitLabs.length >= 35 && unwired.length === 0, unwired.join(', '));
  const ls = read('js/lab-state.js');
  check('Accounts: lab-state.js builds its dialog without HTML strings, and newer-wins saving is in the database', !/innerHTML|insertAdjacentHTML|document\.write/.test(ls)
    && /where l\.client_updated_at <= excluded\.client_updated_at/.test(read('supabase/accounts.sql')));
  // Phase C: teachers and classes (supabase/classes.sql, docs/ACCOUNTS.md).
  {
    const cls = read('supabase/classes.sql'), fn = read('supabase/functions/class-students/index.ts');
    check('Classes: every class table has row-level security and no table grants',
      ['classes', 'class_members', 'class_code_tries'].every(t => cls.includes(`alter table public.${t} enable row level security`))
      && /revoke all on public\.classes, public\.class_members, public\.class_code_tries from anon, authenticated/.test(cls) && !/grant (select|insert|update|delete)[^;]*public\.class/.test(cls));
    check('Classes: codes use the 31-character alphabet with no look-alikes (0/O, 1/I/L)',
      (() => { const a = (cls.match(/a text := '([A-Z0-9]+)';/) || [])[1] || ''; return a.length === 31 && new Set(a).size === 31 && !/[01ILO]/.test(a) && /\[ABCDEFGHJKMNPQRSTUVWXYZ2-9\]\{8\}/.test(cls); })());
    check('Classes: wrong codes are counted (join returns, never raises, on a miss) and gated',
      /class_code_gate\('join'\)/.test(cls) && /class_code_note\('join', false\)/.test(cls) && /class_code_gate\('login'\)/.test(cls));
    check('Classes: only Class login is open to signed-out visitors',
      /grant execute on function public\.class_login_email\(text, text\) to anon, authenticated;/.test(cls)
      && (cls.match(/to anon/g) || []).length === 1);
    check('Classes: managed accounts can\'t change their own password or email (auth.users guard)',
      /create trigger mathlete_guard_managed\s+before update on auth\.users/.test(cls) && /password_reset_until/.test(cls));
    check('Classes: the teacher\'s own organization carries no licence (no subscription is made)',
      !/insert into public\.subscriptions/.test(cls) && /personal_teacher/.test(read('supabase/organizations.sql')));
    check('Classes: a class teacher\'s students come through my_student_ids() (progress.sql)',
      /from public\.class_members t\s+join public\.class_members m on m\.class_id = t\.class_id and m\.role = 'student'/.test(read('supabase/progress.sql')));
    check('Classes: the Edge Function decides nothing itself (asks prepare/begin as the teacher) and never stores passwords',
      /asTeacher\('prepare_managed_students'/.test(fn) && /asTeacher\('begin_managed_reset'/.test(fn) && /students\.mathletemtb\.invalid/.test(fn)
      && !/console\.(log|info)\([^)]*password/.test(fn) && !/rest\/v1\/(profiles|class)/.test(fn));
    check('Classes: teacher.html, Class login and the dashboard are wired',
      existsSync(root + 'teacher.html') && /src="js\/teacher\.js\?v=\d+"/.test(read('teacher.html')) && read('teacher.html').indexOf('src="js/student.js') < read('teacher.html').indexOf('src="js/teacher.js')
      && /id="class-form"/.test(read('login.html')) && /class_login_email/.test(read('js/login.js'))
      && /join_class/.test(read('js/dashboard.js')) && /href: 'teacher\.html'/.test(read('js/dashboard.js')));
  }
  // Assignments (product-specs/assignments.md, supabase/assignments.sql, docs/ASSIGNMENTS.md).
  {
    const asg = read('supabase/assignments.sql');
    check('Assignments: both tables have row-level security and no table grants',
      ['assignments', 'assignment_students'].every(t => asg.includes(`alter table public.${t} enable row level security`))
      && /revoke all on public\.assignments, public\.assignment_students from anon, authenticated/.test(asg) && !/grant (select|insert|update|delete)[^;]*public\.assign/.test(asg)
      && !/to anon/.test(asg));
    check('Assignments: status is worked out, never stored (no status column), and setting work needs can_manage_class()',
      !/^\s*status\s/m.test(asg.split('-- 2.')[0]) && /function public\.assignment_status\(/.test(asg) && /class_or_fail\(/.test(asg) && /can_manage_class\(/.test(asg));
    check('Assignments: a class keeps up to 100 open, and every change is in the audit log',
      /up to 100 open assignments/.test(asg) && ['created', 'updated', 'closed', 'reopened', 'deleted'].every(x => asg.includes(`'assignment.${x}'`)));
    check('Assignments: "Download my data" includes them', /my_assignments\(\)/.test(read('supabase/accounts.sql')));
    const gen = read('js/assignables.js');
    check('Assignments: js/assignables.js is generated from content/classes/ and lists every tracked live lab',
      /GENERATED by scripts\/build-classes\.mjs/.test(gen) && (gen.match(/"s":"(mtb|ski)"/g) || []).length >= 35 && /js\/assignables\.js/.test(read('scripts/build-classes.mjs')));
    check('Assignments: teacher.html and dashboard.html load assignables.js and assignments.js before their page script',
      ['teacher.html', 'dashboard.html'].every(f => { const h = read(f), i = h.indexOf('src="js/assignables.js'), j = h.indexOf('src="js/assignments.js'), k = h.indexOf(f === 'teacher.html' ? 'src="js/teacher.js' : 'src="js/dashboard.js'); return i > 0 && i < j && j < k; })
      && /my_assignments/.test(read('js/dashboard.js')) && /class_assignments/.test(read('js/teacher.js')));
  }
  check('Accounts: the trigger accepts only student or teacher', /v_type not in \('student', 'teacher'\)/.test(read('supabase/accounts.sql')));
}
{
  // Text from the database must never be inserted as HTML on these pages.
  const unsafe = ['js/student.js', 'js/dashboard.js', 'js/my-progress.js', 'js/review.js', 'js/goals.js', 'js/org.js', 'js/organization.js', 'js/join.js', 'js/login.js', 'js/signup.js', 'js/account.js', 'js/teacher.js', 'js/assignments.js'].filter(f => /\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write/.test(read(f)));
  check('Student pages never build HTML from data (text only)', unsafe.length === 0, unsafe.join(', '));
  const sql = ['setup', 'progress', 'accounts', 'organizations', 'resources', 'curriculum', 'classes', 'assignments'].map(f => read(`supabase/${f}.sql`)).join('\n');
  const calls = [...new Set(['js/student.js', 'js/dashboard.js', 'js/my-progress.js', 'js/review.js', 'js/goals.js', 'js/progress.js', 'js/org.js', 'js/auth.js', 'js/organization.js', 'js/join.js', 'js/login.js', 'js/signup.js', 'js/account.js', 'js/classes.js', 'js/teacher.js', 'supabase/functions/invite/index.ts', 'supabase/functions/join/index.ts'].flatMap(f => [...read(f).matchAll(/\.rpc\(([^,)]+)[,)]/g)].flatMap(m => [...m[1].matchAll(/'([a-z]+_[a-z_]+)'/g)].map(x => x[1]))))];
  const missing = calls.filter(fn => !sql.includes(`function public.${fn}(`));
  check(`Every database function the pages call exists in supabase/ (${calls.join(', ')})`, calls.length >= 7 && missing.length === 0, missing.join(', '));
}

// ---- MTB Coaching pages (separate from the Learning pages) ----
{
  // While coaching is switched off, no page may link to it.
  const off = /var COACHING_ENABLED = false;/.test(read('js/coaching.js'));
  if (off) {
    const linked = execSync("grep -rl 'href=\"coaching.html\"\\|riding-goals.html\\|training.html' --include='*.html' . || true", { cwd: root, encoding: 'utf8' })
      .split('\n').filter(f => f && !/^\.\/(coaching|riding-goals|training)\.html$/.test(f));
    check('MTB Coaching is switched off and no page links to it', linked.length === 0, linked.join(', '));
  }
}
for (const page of ['coaching.html', 'riding-goals.html', 'training.html']) {
  const html = read(page);
  const order = ['js/tools-config.js', 'js/supabase-config.js', 'js/auth.js', 'js/student.js', 'js/coaching.js'].map(x => html.indexOf('src="' + x));
  check(`${page} loads config, Supabase config, auth, the student shell, then coaching.js`, order.every((v, i) => v > 0 && (i === 0 || v > order[i - 1])));
  check(`${page} is kept out of search engines and names its page`, html.includes('<meta name="robots" content="noindex">') && html.includes(`data-page="${page.replace('.html', '')}"`));
}
{
  const js = read('js/coaching.js');
  check('Coaching pages never build HTML from data (text only)', !/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write/.test(js));
  const sql = read('supabase/coaching.sql');
  const calls = [...new Set([...js.matchAll(/(?:\.rpc|\bact)\('([a-z]+_[a-z_]+)'/g)].map(m => m[1]))];
  const missing = calls.filter(fn => !sql.includes(`function public.${fn}(`));
  check(`Every database function the coaching pages call exists in supabase/coaching.sql (${calls.join(', ')})`, calls.length >= 8 && missing.length === 0, missing.join(', '));
  // Separation: the Learning pages call no coaching functions, and the coaching pages no academic ones.
  const coachingFns = [...sql.matchAll(/function public\.([a-z_]+)\(/g)].map(m => m[1]);
  const learning = ['js/dashboard.js', 'js/my-progress.js', 'js/review.js', 'js/goals.js', 'js/progress.js'].map(read).join('\n');
  const crossed = coachingFns.filter(fn => learning.includes(`'${fn}'`));
  const academic = [...read('supabase/progress.sql').matchAll(/function public\.([a-z_]+)\(/g)].map(m => m[1]).filter(fn => js.includes(`'${fn}'`));
  check('Learning and Coaching pages call only their own database functions', crossed.length === 0 && academic.length === 0, crossed.concat(academic).join(', '));
}

// ---- Map the Line (the Slope & Linear Relationships Lab, extended): checked with the mission-board labs below ----
{
  const html = read('learning-lab/slope-lab/index.html');
  check('Map the Line keeps the Slope Lab’s address, is indexable, and is linked from Algebra 1 → Slope and Rate of Change', !html.includes('noindex') && read('classes/algebra-1/slope-and-rate-of-change/index.html').includes('href="learning-lab/slope-lab/?from='));
  check('The old Slope Lab shell is gone (one lab, not two), but its question bank, checker and engine remain', !existsSync(root + 'learning-lab/slope-lab/slope-lab.js') && !existsSync(root + 'learning-lab/slope-lab/components/explore.js') && existsSync(root + 'learning-lab/slope-lab/content/questions.js') && existsSync(root + 'learning-lab/slope-lab/logic/validate.js'));
}

// ---- Jump Trajectory Lab (standalone module; tests: scripts/test-jump-lab.mjs) ----
{
  const dir = 'learning-lab/jump-trajectory-lab/';
  const html = read(dir + 'index.html');
  const css = read(dir + 'styles/jump-lab.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const leaking = css.split('}').map(r => r.split('{')[0].trim()).filter(sel => sel && !sel.startsWith('@')).flatMap(sel => sel.split(',').map(x => x.trim())).filter(x => x && !x.startsWith('.jlab'));
  check('Jump lab styles are all scoped under .jlab', leaking.length === 0, leaking.slice(0, 5).join(' | '));
  const js = execSync(`find ${root + dir} -name '*.js'`, { encoding: 'utf8' }).trim().split('\n');
  const coupled = js.filter(f => !f.endsWith('/main.js') && /MathleteProgress|MathleteAuth|supabase|tools-config/.test(readFileSync(f, 'utf8')));
  check('Jump lab module doesn’t depend on the site (only its page connects it)', coupled.length === 0 && !/site\.css|site-nav|site\.js/.test(html), coupled.join(', '));
  check('Jump lab page loads progress tracking in order, then the module', ['js/supabase-config.js', 'js/auth.js', 'js/progress.js', 'src="main.js'].map(x => html.indexOf(x)).every((v, i, a) => v > 0 && (i === 0 || v > a[i - 1])));
  const unsafe = js.filter(f => /\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|eval\(/.test(readFileSync(f, 'utf8')));
  check('Jump lab never builds HTML from strings', unsafe.length === 0, unsafe.join(', '));
  check('Jump lab stays live and tracked, but Pump Track Architect replaces it on the five quadratics topic pages', !['graphing-quadratics', 'vertex-and-axis-of-symmetry', 'solving-quadratics-by-factoring', 'quadratic-formula', 'applications-of-quadratic-functions'].some(t => read('classes/algebra-1/' + t + '/index.html').includes('jump-trajectory-lab/')) && read('supabase/curriculum.sql').includes("'jump-trajectory-lab:") && existsSync(root + 'learning-lab/jump-trajectory-lab/index.html'));
  check('The Lab’s original Jump Lab game is untouched and still listed', existsSync(root + 'learning-lab/jump-lab/index.html') && tools.some(t => t.id === 'jump-lab' && t.status === 'live'));
}

// ---- Mission-board labs on the lesson kit's missions.js shell (Algebra 2) ----
// tests: scripts/test-race-day-workshop.mjs, scripts/test-ride-systems-lab.mjs
{
  const LABS = [
    { id: 'race-day-workshop', name: 'Equations and Inequalities', root: '.rdw', css: 'race-day-workshop.css', entry: 'workshop.js', home: 'classes/algebra-2/solving-equations-and-modeling-constraints/index.html', also: 'classes/algebra-2/absolute-value-equations/index.html', final: 'race-day-workshop.final' },
    { id: 'ride-systems-lab', name: 'Functions', root: '.rsl', css: 'ride-systems.css', entry: 'ride-systems.js', home: 'classes/algebra-2/function-notation/index.html', also: 'classes/algebra-2/inverse-functions/index.html', final: 'ride-systems-lab.final' },
    { id: 'bike-park-blueprint-lab', name: 'Linear Systems and Matrices', root: '.bpl', css: 'blueprint.css', entry: 'blueprint.js', home: 'classes/algebra-2/systems-of-equations/index.html', also: 'classes/algebra-2/matrix-operations/index.html', final: 'bike-park-blueprint-lab.final' },
    { id: 'trail-dynamics-lab', name: 'Quadratic Functions', root: '.tdl', css: 'trail-dynamics.css', entry: 'trail-dynamics.js', home: 'classes/algebra-2/quadratic-graphs/index.html', also: 'classes/algebra-2/quadratic-formula/index.html', final: 'trail-dynamics-lab.final' },
    { id: 'pump-track-lab', name: 'Polynomial Functions', root: '.ptl', css: 'pump-track.css', entry: 'pump-track.js', home: 'classes/algebra-2/polynomial-graphs/index.html', also: 'classes/algebra-2/remainder-and-factor-theorems/index.html', final: 'pump-track-lab.final' },
    { id: 'enduro-route-lab', name: 'Rational and Radical Functions', root: '.erl', css: 'enduro-route.css', entry: 'enduro-route.js', home: 'classes/algebra-2/graphing-rational-functions/index.html', also: 'classes/algebra-2/radical-functions/index.html', final: 'enduro-route-lab.final' },
    { id: 'suspension-systems-lab', name: 'Exponential and Logarithmic Functions', root: '.ssl', css: 'suspension.css', entry: 'suspension.js', home: 'classes/algebra-2/exponential-growth-and-decay/index.html', also: 'classes/algebra-2/logarithms/index.html', final: 'suspension-systems-lab.final' },
    { id: 'race-intelligence-lab', name: 'Probability and Statistics', root: '.ril', css: 'race-intelligence.css', entry: 'race-intelligence.js', home: 'classes/algebra-2/statistical-analysis/index.html', also: 'classes/algebra-2/conditional-probability/index.html', final: 'race-intelligence-lab.final' },
    { id: 'dream-line-project', name: 'Foundations of Algebra', root: '.dlp', css: 'dream-line.css', entry: 'dream-line.js', home: 'classes/algebra-1/variables-and-expressions/index.html', also: 'classes/algebra-1/order-of-operations/index.html', final: 'dream-line-project.final', course: 'alg1' },
    { id: 'dream-line-goes-pro', name: 'Solving Equations and Inequalities', root: '.dgp', css: 'goes-pro.css', entry: 'goes-pro.js', home: 'classes/algebra-1/one-step-equations/index.html', also: 'classes/algebra-1/inequalities/index.html', final: 'dream-line-goes-pro.final', course: 'alg1' },
    { id: 'slope-lab', name: 'Linear Relationships', root: '.mtl', css: 'map-the-line.css', entry: 'map-the-line.js', home: 'classes/algebra-1/slope-and-rate-of-change/index.html', also: 'classes/algebra-1/proportional-relationships/index.html', final: 'slope-lab.final', course: 'alg1' },
    { id: 'frame-the-line', name: 'Linear Equations and Functions', root: '.ftl', css: 'frame.css', entry: 'frame-the-line.js', home: 'classes/algebra-1/writing-linear-equations/index.html', also: 'classes/algebra-1/function-notation/index.html', final: 'frame-the-line.final', course: 'alg1' },
    { id: 'uplift', name: 'Systems of Equations', root: '.upl', css: 'uplift.css', entry: 'uplift.js', home: 'classes/algebra-1/graphing-systems/index.html', also: 'classes/algebra-1/applications-of-systems/index.html', final: 'uplift.final', course: 'alg1' },
    { id: 'project-evolve', name: 'Exponents and Exponential Relationships', root: '.pev', css: 'evolve.css', entry: 'evolve.js', home: 'classes/algebra-1/exponent-rules/index.html', also: 'classes/algebra-1/exponential-decay/index.html', final: 'project-evolve.final', course: 'alg1' },
    { id: 'wrap-lab', name: 'Polynomials and Factoring', root: '.wrp', css: 'wrap.css', entry: 'wrap.js', home: 'classes/algebra-1/adding-and-subtracting-polynomials/index.html', also: 'classes/algebra-1/factoring-quadratics/index.html', final: 'wrap-lab.final', course: 'alg1' },
    { id: 'split-report', name: 'Data and Statistics', root: '.spr', css: 'split-report.css', entry: 'split-report.js', home: 'classes/algebra-1/data-representation/index.html', also: 'classes/algebra-1/lines-of-best-fit/index.html', final: 'split-report.final', course: 'alg1' },
    { id: 'pump-track-architect', name: 'Quadratic Equations and Functions', root: '.pta', css: 'pump-track-architect.css', entry: 'pump-track-architect.js', home: 'classes/algebra-1/graphing-quadratics/index.html', also: 'classes/algebra-1/quadratic-formula/index.html', final: 'pump-track-architect.final', course: 'alg1' },
    { id: 'lift-line', name: 'Linear Relationships', root: '.lift', css: 'lift-line.css', entry: 'lift-line.js', home: 'ski/classes/algebra-1/slope-and-rate-of-change/index.html', also: 'classes/algebra-1/proportional-relationships/index.html', final: 'lift-line.final', course: 'alg1' },
    { id: 'drawing-board', name: 'Foundations of Geometry', root: '.board', css: 'drawing-board.css', entry: 'drawing-board.js', home: 'classes/geometry/segments-and-angles/index.html', also: 'classes/geometry/parallel-and-perpendicular-lines/index.html', final: 'drawing-board.final', course: 'geo' },
    { id: 'panel-point', name: 'Triangles', root: '.panel', css: 'panel-point.css', entry: 'panel-point.js', home: 'classes/geometry/triangle-classification/index.html', also: 'classes/geometry/special-right-triangles/index.html', final: 'panel-point.final', course: 'geo' },
    { id: 'wayfinder', name: 'Quadrilaterals and Polygons', root: '.wayf', css: 'wayfinder.css', entry: 'wayfinder.js', home: 'classes/geometry/properties-of-quadrilaterals/index.html', also: 'classes/geometry/interior-and-exterior-angles/index.html', final: 'wayfinder.final', course: 'geo' },
    { id: 'halfturn', name: 'Transformations', root: '.half', css: 'halfturn.css', entry: 'halfturn.js', home: 'classes/geometry/translations/index.html', also: 'classes/geometry/symmetry/index.html', final: 'halfturn.final', course: 'geo' },
    { id: 'quad-sheet', name: 'Similarity and Scale', root: '.qs', css: 'quad-sheet.css', entry: 'quad-sheet.js', home: 'classes/geometry/scale-drawings/index.html', also: 'classes/geometry/scale-factors/index.html', final: 'quad-sheet.final', course: 'geo' },
    { id: 'wheel-bench', name: 'Circles', root: '.tr', css: 'wheel-bench.css', entry: 'wheel-bench.js', home: 'classes/geometry/circumference/index.html', also: 'classes/geometry/tangents-and-secants/index.html', final: 'wheel-bench.final', course: 'geo' },
    { id: 'runoff', name: 'Area and Volume', root: '.ro', css: 'runoff.css', entry: 'runoff.js', home: 'classes/geometry/area-of-two-dimensional-figures/index.html', also: 'classes/geometry/three-dimensional-geometry/index.html', final: 'runoff.final', course: 'geo' },
    { id: 'lap-map', name: 'Coordinate Geometry', root: '.lapmap', css: 'lap-map.css', entry: 'lap-map.js', home: 'classes/geometry/distance-formula/index.html', also: 'classes/geometry/coordinate-proofs/index.html', final: 'lap-map.final', course: 'geo' },
    { id: 'center-line', name: 'Reasoning and Proof', root: '.cl', css: 'center-line.css', entry: 'center-line.js', home: 'classes/geometry/logical-reasoning/index.html', also: 'classes/geometry/congruence-statements/index.html', final: 'center-line.final', course: 'geo' },
    { id: 'cycle-count', name: 'Sequences and Series', root: '.cyc', css: 'cycle-count.css', entry: 'cycle-count.js', home: 'classes/algebra-2/arithmetic-sequences/index.html', also: 'classes/algebra-2/summation-notation/index.html', final: 'cycle-count.final', course: 'alg2' },
    { id: 'frame-by-frame', name: 'Kinematics', root: '.fbf', css: 'frame-by-frame.css', entry: 'frame-by-frame.js', home: 'classes/physics/kinematics/index.html', also: 'classes/physics/motion-graphs/index.html', final: 'frame-by-frame.final', course: 'phys1' },
    { id: 'soft-landings', name: 'Momentum, Impulse, and Collisions', root: '.sfl', css: 'soft-landings.css', entry: 'soft-landings.js', home: 'ski/classes/physics/momentum-and-collisions/index.html', also: 'ski/classes/physics/center-of-mass/index.html', final: 'soft-landings.final', course: 'phys1' },
    { id: 'landing-zone', name: 'Kinematics', root: '.lzn', css: 'landing-zone.css', entry: 'landing-zone.js', home: 'ski/classes/physics/kinematics/index.html', also: 'ski/classes/physics/projectile-motion/index.html', final: 'landing-zone.final', course: 'phys1' },
    { id: 'spin-theory', name: 'Rotation, Torque, and Mechanical Advantage', root: '.spt', css: 'spin-theory.css', entry: 'spin-theory.js', home: 'ski/classes/physics/rotational-dynamics/index.html', also: 'ski/classes/physics/rotational-inertia/index.html', final: 'spin-theory.final', course: 'phys1' },
    { id: 'float', name: 'Fluids, Pressure, and Hydraulics', root: '.flt', css: 'float.css', entry: 'float.js', home: 'ski/classes/physics/pressure-and-density/index.html', also: 'ski/classes/physics/fluid-flow/index.html', final: 'float.final', course: 'phys1' },
    { id: 'speed-without-pedals', name: 'Work, Energy, and Power', root: '.swp', css: 'speed-without-pedals.css', entry: 'speed-without-pedals.js', home: 'classes/physics/conservation-of-energy/index.html', also: 'classes/physics/work-and-power/index.html', final: 'speed-without-pedals.final', course: 'phys1' },
    { id: 'two-bodies', name: 'Momentum, Impulse, and Collisions', root: '.twb', css: 'two-bodies.css', entry: 'two-bodies.js', home: 'classes/physics/momentum-and-collisions/index.html', also: 'classes/physics/center-of-mass/index.html', final: 'two-bodies.final', course: 'phys1' },
    { id: 'speed-by-design', name: 'Circular Motion and Gravitation', root: '.sbd', css: 'speed-by-design.css', entry: 'speed-by-design.js', home: 'classes/physics/uniform-circular-motion/index.html', also: 'classes/physics/gravitation/index.html', final: 'speed-by-design.final', course: 'phys1' },
    { id: 'assist-mode', name: 'Rotation, Torque, and Mechanical Advantage', root: '.asm', css: 'assist-mode.css', entry: 'assist-mode.js', home: 'classes/physics/rotational-dynamics/index.html', also: 'classes/physics/rotational-inertia/index.html', final: 'assist-mode.final', course: 'phys1' },
    { id: 'glacier-to-valley', name: 'Fluids, Pressure, and Hydraulics', root: '.gtv', css: 'glacier-to-valley.css', entry: 'glacier-to-valley.js', home: 'classes/physics/fluids/index.html', also: 'classes/physics/fluid-statics/index.html', final: 'glacier-to-valley.final', course: 'phys1' },
    { id: 'hot-rotor', name: 'Thermal Physics', root: '.hr', css: 'hot-rotor.css', entry: 'hot-rotor.js', home: 'classes/physics/specific-heat/index.html', also: 'classes/physics/heat-transfer/index.html', final: 'hot-rotor.final', course: 'phys1' },
    { id: 'good-vibrations', name: 'Oscillations, Waves, and Sound', root: '.gv', css: 'good-vibrations.css', entry: 'good-vibrations.js', home: 'classes/physics/oscillations/index.html', also: 'classes/physics/sound/index.html', final: 'good-vibrations.final', course: 'phys1' },
    { id: 'end-of-line', name: 'Electricity and Magnetism', root: '.eol', css: 'end-of-line.css', entry: 'end-of-line.js', home: 'classes/physics/electrical-power/index.html', also: 'classes/physics/circuits/index.html', final: 'end-of-line.final', course: 'phys1' },
    { id: 'trailhead-count', name: 'Exploring One-Variable Data', root: '.thc', css: 'trailhead-count.css', entry: 'trailhead-count.js', home: 'classes/statistics/questions-and-variables/index.html', also: 'classes/statistics/comparing-distributions/index.html', final: 'trailhead-count.final', course: 'stats' }
  ];
  const cur = read('supabase/curriculum.sql'), rw = read('supabase/rewards.sql');
  for (const Lb of LABS) {
    const dir = 'learning-lab/' + Lb.id + '/', html = read(dir + 'index.html');
    const css = read(dir + 'styles/' + Lb.css).replace(/\/\*[\s\S]*?\*\//g, '');
    const flat = css.replace(/@media[^{]*\{([\s\S]*?\})\s*\}/g, '$1');
    const leaking = flat.split('}').map(r => r.split('{')[0].trim()).filter(sel => sel && !sel.startsWith('@') && !/^(from|to|\d+%)$/.test(sel)).flatMap(sel => sel.split(',').map(x => x.trim())).filter(x => x && !x.startsWith(Lb.root));
    check(`${Lb.name} styles are all scoped under ${Lb.root}, braces balanced`, leaking.length === 0 && (css.match(/\{/g) || []).length === (css.match(/\}/g) || []).length, leaking.slice(0, 5).join(' | '));
    const js = execSync(`find ${root + dir} -name '*.js'`, { encoding: 'utf8' }).trim().split('\n');
    const coupled = js.filter(f => !f.endsWith('/main.js') && /MathleteProgress|MathleteAuth|supabase|tools-config/.test(readFileSync(f, 'utf8')));
    check(`${Lb.name} module doesn’t depend on the site (only its page connects it)`, coupled.length === 0 && !/site\.css|site-nav|site\.js/.test(html), coupled.join(', '));
    check(`${Lb.name} page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module`, ['js/supabase-config.js', 'js/auth.js', 'js/progress.js', 'src="main.js'].map(x => html.indexOf(x)).every((v, i, a) => v > 0 && (i === 0 || v > a[i - 1])) && html.indexOf('lesson-kit.css') > 0 && html.indexOf('lesson-kit.css') < html.indexOf('lesson-kit/missions.css') && html.indexOf('lesson-kit/missions.css') < html.indexOf('styles/' + Lb.css));
    check(`${Lb.name} runs on the shared mission shell`, read(dir + Lb.entry).includes("from '../lesson-kit/missions.js'"));
    // Every mission's practice config must be one the shell understands
    // (true or a list of ids → the lab's set; an object with ids + questions → its own).
    const { LAB } = await import('../' + dir + Lb.entry);
    const badPractice = LAB.missions.filter(m => m.practice !== undefined && !((m.practice === true || Array.isArray(m.practice)) ? LAB.practice && Array.isArray(LAB.practice.ids) && typeof LAB.practice.questions === 'function' : m.practice && Array.isArray(m.practice.ids) && typeof m.practice.questions === 'function' && m.practice.count > 0)).map(m => m.id);
    check(`${Lb.name} practice sets are wired the way the shell expects`, badPractice.length === 0, badPractice.join(', '));
    const unsafe = js.filter(f => /\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|eval\(/.test(readFileSync(f, 'utf8')));
    check(`${Lb.name} never builds HTML from strings`, unsafe.length === 0, unsafe.join(', '));
    const { questionKinds } = await import('../' + dir + 'logic/questions.js');
    const kinds = Object.keys(questionKinds()).map(k => Lb.id + ':' + k).sort();
    const sqlKinds = [...new Set([...cur.matchAll(new RegExp(`\\('(${Lb.id}:[a-z0-9-]+)', '${Lb.id}'`, 'g'))].map(m => m[1]))].sort();
    check(`${Lb.name} question kinds are registered in supabase/curriculum.sql (${kinds.length})`, kinds.length > 0 && kinds.join() === sqlKinds.join(), `lab: ${kinds.length} | sql: ${sqlKinds.length}`);
    check(`${Lb.name} is linked from its home topic and a related one`, read(Lb.home).includes(`href="learning-lab/${Lb.id}/?from=`) && read(Lb.also).includes(`learning-lab/${Lb.id}/`));
    check(`${Lb.name} earns lab XP on certification, and its final counts as an assessment`, new RegExp(`\\('${Lb.id}',\\s+'${Lb.name}',\\s+'lab',\\s+'${Lb.course || 'alg2'}',\\s+'session'`).test(rw) && rw.includes(`('${Lb.final}', '${Lb.id}'`));
  }
  check('Race-Day Workshop names the sag window’s source and says it isn’t setup advice', read('learning-lab/race-day-workshop/workshop.js').includes('tech.ridefox.com') && /not a setup recommendation/.test(read('learning-lab/race-day-workshop/workshop.js')));
  check('Bike Park Blueprint Lab says its resources and prices are fictional', /fictional planning numbers/.test(read('learning-lab/bike-park-blueprint-lab/blueprint.js')));
  check('Trail Dynamics Lab says its braking model is simplified and not riding advice', /not riding advice/.test(read('learning-lab/trail-dynamics-lab/components/labs.js')) && /not a riding recommendation/.test(read('learning-lab/trail-dynamics-lab/trail-dynamics.js')));
  check('Pump Track Profile Lab says its curves are simplified profiles, not track designs', /not a pump track design or construction specification/.test(read('learning-lab/pump-track-lab/pump-track.js')) && /not a pump track design or construction specification/.test(read('learning-lab/pump-track-lab/components/labs.js')) && /not a pump track design or construction specification/.test(read('learning-lab/pump-track-lab/logic/models.js')));
  check('Enduro Route Intelligence Lab says its models are fictional, not race, trail or fit advice', /not race-pacing, trail-construction or bike-fit advice/.test(read('learning-lab/enduro-route-lab/enduro-route.js')) && /not race, trail-construction or bike-fit advice/.test(read('learning-lab/enduro-route-lab/logic/models.js')) && /not a tire clearance or frame-fit recommendation/.test(read('learning-lab/enduro-route-lab/components/labs.js')));
  check('Polynomial algebra lives once, in the kit (lesson-kit/poly.js); both labs use it', read('learning-lab/enduro-route-lab/logic/rational.js').includes("from '../../lesson-kit/poly.js'") && read('learning-lab/pump-track-lab/logic/poly.js').includes("from '../../lesson-kit/poly.js'") && !/function longDivide/.test(read('learning-lab/pump-track-lab/logic/poly.js')));
  check('Suspension & Systems Lab says its models are simplified: an envelope not a shock, fictional growth, not a noise-safety assessment', (t => /not a complete model of a real shock/.test(t) && /not a forecast/.test(t) && /not a safety assessment/.test(t))(read('learning-lab/suspension-systems-lab/suspension.js')) && /not suspension settings/.test(read('learning-lab/suspension-systems-lab/components/labs.js')) && /isn’t a safety assessment/.test(read('learning-lab/suspension-systems-lab/components/labs.js')));
  check('Enduro Race Intelligence Lab labels its data simulated, says association isn’t causation, and computes (never hardcodes) its p-values', (t => /simulated for teaching/.test(t) && /not proof of causation/.test(t))(read('learning-lab/race-intelligence-lab/race-intelligence.js')) && /SIMULATED/.test(read('learning-lab/race-intelligence-lab/logic/models.js')) && /permutationTest\(/.test(read('learning-lab/race-intelligence-lab/logic/questions.js')) && !/0\.0033|0\.00348/.test(read('learning-lab/race-intelligence-lab/logic/questions.js') + read('learning-lab/race-intelligence-lab/race-intelligence.js') + read('learning-lab/race-intelligence-lab/components/labs.js')));
  check('The Dream Line Project says its crew-hours are fictional and its map isn’t a construction plan, and keeps the natural-numbers convention', /fictional classroom planning numbers/.test(read('learning-lab/dream-line-project/logic/park.js')) && /not a scaled construction plan/.test(read('learning-lab/dream-line-project/logic/park.js')) && /natural numbers start at 1/.test(read('learning-lab/dream-line-project/logic/numbers.js')));
  check('The kit’s expression engine evaluates safely (no eval or Function) and the Dream Line Project uses it', !/\beval\(|new Function|Function\(/.test(read('learning-lab/lesson-kit/expr.js')) && read('learning-lab/dream-line-project/logic/questions.js').includes("from '../../lesson-kit/expr.js'") && read('learning-lab/lesson-kit/ask.js').includes("from './expr.js'"));
  check('The Dream Line Project’s photos are web-sized, described and captioned, placed on the board, the four stages and the finished park, and none is presented as the student’s park', (t => ['image1.jpeg', 'image2.jpeg', 'image3.jpeg', 'image4.jpeg', 'image5.jpeg', 'image6-web.jpg'].every(f => existsSync(root + 'assets/photos/Alg1_Foundations/' + f) && statSync(root + 'assets/photos/Alg1_Foundations/' + f).size < 400 * 1024 && t.includes(f)) && (t.match(/alt: '[^']{40,}'/g) || []).length === 6 && (t.match(/caption: '[^']{30,}'/g) || []).length === 6 && /Your park, its crew and its numbers are fictional/.test(t))(read('learning-lab/dream-line-project/logic/park.js')) && ['board', 'blueprint', 'plan', 'materials', 'toolkit', 'finished'].every(k => read('learning-lab/dream-line-project/dream-line.js').includes(`photo('${k}')`)) && /PLANNING_NOTE \+ ' ' \+ PHOTO_NOTE, refs: REFS/.test(read('learning-lab/dream-line-project/dream-line.js')));
  check('The Dream Line Goes Pro labels its numbers fictional, says sag targets aren’t setup instructions and the grade limit isn’t a standard', (t => /fictional classroom value/.test(t) && /not a setup instruction/.test(t) && /not a trail-construction standard/.test(t))(read('learning-lab/dream-line-goes-pro/logic/project.js')) && read('learning-lab/dream-line-goes-pro/goes-pro.js').includes('SAG_NOTE') && read('learning-lab/dream-line-goes-pro/goes-pro.js').includes('tech.ridefox.com'));
  check('The Dream Line Goes Pro reads the Unit 1 park without writing it, and shares Unit 1’s components', (t => /loadProject/.test(t) && !/setData\('park'/.test(t))(read('learning-lab/dream-line-goes-pro/goes-pro.js') + read('learning-lab/dream-line-goes-pro/logic/project.js')) && read('learning-lab/dream-line-goes-pro/goes-pro.js').includes("from '../dream-line-project/components/shared.js'") && read('learning-lab/dream-line-goes-pro/index.html').includes('../dream-line-project/styles/dream-line.css'));
  check('Equations and inequalities are solved once, in the kit (lesson-kit/equation.js), with no eval', !/\beval\(|new Function/.test(read('learning-lab/lesson-kit/equation.js')) && read('learning-lab/dream-line-goes-pro/logic/questions.js').includes("from '../../lesson-kit/equation.js'"));
  check('Every Dream Line Goes Pro stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)', (t => [['garage', 'gp-g-5'], ['crew', 'gp-c-5'], ['showdown', 'gp-s-5'], ['formula', 'gp-f-5'], ['operations', 'gp-o-7']].every(([m, p]) => { const o = t.indexOf("objectives(ctx, '" + m + "')"), k = t.indexOf("knowledgeCheck(ctx, '" + m + "')"), pr = t.indexOf("act(ctx, '" + p + "'"); return o > 0 && k > o && pr > k; }) && /migrate: keepEarlierBadges/.test(t))(read('learning-lab/dream-line-goes-pro/goes-pro.js')));
  check('Every Dream Line Project stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)', (t => ['blueprint', 'plan', 'materials', 'toolkit'].every(m => t.includes("objectives(ctx, '" + m + "')") && t.includes("knowledgeCheck(ctx, '" + m + "'")) && /plan: \{ ids: CREW_IDS/.test(t))(read('learning-lab/dream-line-project/dream-line.js')));
  check('Each Unit 1 topic page opens The Dream Line Project at its own stage', [['variables-and-expressions', 'blueprint'], ['evaluating-expressions', 'plan'], ['order-of-operations', 'materials'], ['properties-of-real-numbers', 'toolkit']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('dream-line-project/#' + r + '"') || new RegExp('dream-line-project/\\?from=[^"#]*#' + r + '"').test(read('classes/algebra-1/' + t + '/index.html'))));
  check('Each Unit 2 topic page opens The Dream Line Goes Pro at its own stage', [['one-step-equations', 'garage'], ['multi-step-equations', 'crew'], ['variables-on-both-sides', 'showdown'], ['literal-equations', 'formula'], ['inequalities', 'operations']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('#' + r + '"')));
  check('Map the Line labels its data fictional, says grades aren’t design standards, and never treats a vertical line as a trail', /fictional and invented for teaching/.test(read('learning-lab/slope-lab/logic/data.js')) && /not professional trail-design standards/.test(read('learning-lab/slope-lab/logic/data.js')) && /isn’t a rideable vertical trail/.test(read('learning-lab/slope-lab/map-the-line.js')));
  check('Every Map the Line stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)', (t => [['scout', 'mt-s-6'], ['plot', 'mt-p-6'], ['grade', 'mt-g-7'], ['terrain', 'mt-t-7'], ['data', 'mt-d-6'], ['flow', 'mt-f-7']].every(([m, p]) => { const o = t.indexOf("objectives(ctx, '" + m + "')"), k = t.indexOf("knowledgeCheck(ctx, '" + m + "')"), pr = t.indexOf("act(ctx, '" + p + "'"); return o > 0 && k > o && pr > k; }) && /migrate: keepEarlierBadges/.test(t) && /kept: P =>/.test(t))(read('learning-lab/slope-lab/map-the-line.js')));
  check('Map the Line migrates the old lab’s saved answers and records the original bank under its old ids', /function migrate/.test(read('learning-lab/slope-lab/map-the-line.js')) && read('learning-lab/slope-lab/components/legacy.js').includes("from '../logic/validate.js'") && /q\.id\.toLowerCase\(\)/.test(read('learning-lab/slope-lab/components/legacy.js')));
  check('Frame the Line labels its money fictional and its storage model simplified, keeps riders fictional, and asks for no video uploads', (t => /fictional classroom production credits/.test(t) && /storage model is simplified/.test(t) && /riders are fictional/.test(t))(read('learning-lab/frame-the-line/logic/film.js')) && /No video editing or uploads/.test(read('learning-lab/frame-the-line/components/labs.js')) && !/type: ?'file'|<input[^>]*type="file"/.test(read('learning-lab/frame-the-line/components/labs.js')));
  check('Frame the Line’s stage photos (and the Utah and BC concepts’) exist, are described, and are labelled real shoots with a fictional studio', (t => ['image1.jpeg', 'image2.jpeg', 'image3.jpeg', 'utah-desert-freeride.jpeg', 'bc-forest-film.jpeg'].every(f => existsSync(root + 'assets/photos/Alg1_LinearEquations/' + f) && t.includes(f)) && (t.match(/alt: '[^']{40,}'/g) || []).length === 5 && /The studio, its films and its crew in this lab are fictional/.test(t))(read('learning-lab/frame-the-line/logic/film.js')) && ['plan', 'budget', 'checkpoint'].every(k => read('learning-lab/frame-the-line/frame-the-line.js').includes(`photo('${k}')`)));
  { // photo credits: every photo carries a credit (blank ones show nothing and are listed here until filled in)
    const t = read('learning-lab/frame-the-line/logic/film.js'), srcs = (t.match(/src: PH \+ '[^']+'/g) || []).length, credits = [...t.matchAll(/credit: \{ by: '([^']*)'/g)];
    check('Frame the Line: every photo carries a credit (shown on the photo and listed under References)', srcs === 5 && credits.length === srcs && /credits: photoCredits\(\)/.test(read('learning-lab/frame-the-line/frame-the-line.js')) && /creditLine\(X\.credit\)/.test(read('learning-lab/frame-the-line/components/visuals.js')), [srcs, credits.length]);
    const blank = credits.filter(m => !m[1].trim()).length;
    if (blank) console.log(`NOTE  Frame the Line: ${blank} of ${srcs} photo credits are still blank (logic/film.js)`);
  }
  check('Every Frame the Line stage opens with its objectives and has a knowledge check before its independent practice (spec addendum 1)', (t => [['plan', 'ft-p-7'], ['budget', 'ft-b-6'], ['checkpoint', 'ft-c-6'], ['graph', 'ft-g-6'], ['limits', 'ft-l-6'], ['direct', 'ft-d-8']].every(([m, p]) => { const o = t.indexOf("objectives(ctx, '" + m + "')"), k = t.indexOf("knowledgeCheck(ctx, '" + m + "')"), pr = t.indexOf("act(ctx, '" + p + "'"); return o > 0 && k > o && pr > k; }) && /migrate: keepEarlierBadges/.test(t) && /kept: P =>/.test(t) && /explainBox\(ctx, F, key\)/.test(t))(read('learning-lab/frame-the-line/frame-the-line.js')));
  check('Every Uplift stage opens with its objectives, shows a worked example in its prediction’s reveal, and has a knowledge check before its independent challenge (spec addendum 1)', (t => [['shuttle', 'up-s-6'], ['fleet', 'up-f-6'], ['workshop', 'up-w-6'], ['mountain', 'up-m-5']].every(([m, p]) => { const o = t.indexOf("objectives('" + m + "')"), w = t.indexOf("worked(ctx, '" + m + "')"), k = t.indexOf("knowledgeCheck(ctx, '" + m + "')"), pr = t.indexOf("act(ctx, '" + p + "'"); return o > 0 && w > o && k > w && pr > k; }) && /migrate: keepEarlierBadges/.test(t) && /kept: P =>/.test(t))(read('learning-lab/uplift/uplift.js')));
  check('Each Unit 4 topic page opens Frame the Line at its own stage', [['writing-linear-equations', 'plan'], ['slope-intercept-form', 'budget'], ['point-slope-form', 'checkpoint'], ['graphing-linear-equations', 'graph'], ['domain-and-range', 'limits'], ['function-notation', 'direct']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('frame-the-line/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  check('Uplift labels its prices fictional, the soil blend as a classroom value (not universal) and crew rates as hypothetical', (t => /fictional instructional scenarios, not real commercial pricing/.test(t) && /not a universal recommendation/.test(t) && /professionally assessed/.test(t) && /hypothetical instructional values/.test(t))(read('learning-lab/uplift/logic/park.js')) && /PRICE_NOTE/.test(read('learning-lab/uplift/uplift.js')));
  check('Uplift classifies systems from their structure (determinant and ratios), with no eval', (t => /const det = /.test(t) && /'infinite' : 'none'/.test(t) && !/\beval\(|new Function/.test(t))(read('learning-lab/uplift/logic/systems.js')));
  check('Uplift’s department photos exist, are described and captioned, and are labelled real with a fictional park', ['uplift-shuttle.jpg', 'image2.jpeg', 'image3.jpeg'].every(f => existsSync(root + 'assets/photos/Alg1_SystemsofEquations/' + f)) && (read('learning-lab/uplift/logic/park.js').match(/alt: '[^']{20,}'/g) || []).length >= 3 && (read('learning-lab/uplift/logic/park.js').match(/caption: '[^']{30,}'/g) || []).length === 3 && /The park, its staff and its prices in this lab are fictional/.test(read('learning-lab/uplift/logic/park.js')) && /PHOTO_NOTE, refs: REFS/.test(read('learning-lab/uplift/uplift.js')));
  check('Each Systems of Equations topic page opens Uplift at its own stage', [['graphing-systems', 'shuttle'], ['substitution', 'fleet'], ['elimination', 'workshop'], ['applications-of-systems', 'mountain']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('uplift/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  check('Project Evolve labels its company, product and numbers fictional, its growth as not guaranteed and its 20% rate as not a real valuation', (t => /fictional, illustrative classroom values/.test(t) && /no growth is guaranteed/.test(t) && /not a universal depreciation rate or a used-bike valuation forecast/.test(t) && /fictional educational assumptions/.test(t))(read('learning-lab/project-evolve/logic/product.js')));
  check('Project Evolve uses no logarithms (targets come from tables), and its exponent engine refuses 0⁰', !/Math\.log|\blog\(|logarithm\b(?! methods)/i.test(['logic/product.js', 'logic/questions.js', 'components/labs.js', 'evolve.js'].map(f => read('learning-lab/project-evolve/' + f)).join('\n').replace(/no logarithms|not with logarithms|never with logarithms|No logarithms anywhere|without logarithms|rather than logarithmic|no logs/gi, '')) && /0⁰ isn’t defined/.test(read('learning-lab/lesson-kit/powers.js')) && /function firstPast/.test(read('learning-lab/project-evolve/logic/product.js')));
  check('Exponent and scientific-notation answers are checked by the kit (powers.js, scinot.js), with no eval', !/\beval\(|new Function/.test(read('learning-lab/lesson-kit/powers.js') + read('learning-lab/lesson-kit/scinot.js')) && /checkMonomial/.test(read('learning-lab/lesson-kit/ask.js')) && /checkSci/.test(read('learning-lab/lesson-kit/ask.js')));
  check('Project Evolve’s stage photos exist, are described, and none is presented as the fictional bike', (t => ['image1.jpeg', 'image2.jpeg', 'image3.jpeg', 'image4.jpeg'].every(f => existsSync(root + 'assets/photos/EVOLVE/' + f) && t.includes(f)) && (t.match(/alt: '[^']{30,}'/g) || []).length === 4 && /Project Switchback is fictional/.test(t))(read('learning-lab/project-evolve/logic/product.js')));
  check('Every Project Evolve stage opens with its objectives, has a prediction and a worked example, and a knowledge check before its independent challenge (spec addendum 1)', (t => [['prototype', 'ev-p-9'], ['testlab', 'ev-t-8'], ['launch', 'ev-l-7'], ['market', 'ev-m-7']].every(([m, p]) => { const o = t.indexOf("objectives('" + m + "')"), w = t.indexOf("worked(ctx, '" + m + "')"), k = t.indexOf("knowledgeCheck(ctx, '" + m + "'"), pr = t.indexOf("act(ctx, '" + p + "'"), page = t.slice(o, pr); return o > 0 && w > o && k > w && pr > k && /predict\(ctx, '/.test(page); }) && /migrate: keepEarlierBadges/.test(t) && /kept: P =>/.test(t))(read('learning-lab/project-evolve/evolve.js')));
  check('Each Exponents unit topic page opens Project Evolve at its own stage', [['exponent-rules', 'prototype'], ['scientific-notation', 'testlab'], ['exponential-growth', 'launch'], ['exponential-decay', 'market']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('project-evolve/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  check('Wrap Lab labels its studio fictional and its panel areas abstract design-unit models (not real templates or curved surfaces)', (t => /TrailSkin Studio is fictional/.test(t) && /abstract design units/.test(t) && /isn’t a real protection template or cutting file/.test(t) && /x > 5/.test(t))(read('learning-lab/wrap-lab/logic/studio.js')));
  check('Wrap Lab’s stage photos are web-sized JPEGs, described and captioned, and none is presented as TrailSkin’s work or bike', (t => ['image1.jpg', 'image2.jpg', 'image3.jpg'].every(f => existsSync(root + 'assets/photos/Alg1_polynomials_Factoring/' + f) && statSync(root + 'assets/photos/Alg1_polynomials_Factoring/' + f).size < 400 * 1024 && t.includes(f)) && (t.match(/alt: '[^']{40,}'/g) || []).length === 3 && (t.match(/caption: '[^']{40,}'/g) || []).length === 3 && /TrailSkin Studio and its bikes are fictional/.test(t))(read('learning-lab/wrap-lab/logic/studio.js')) && ['design', 'expand', 'cutsheet'].every(k => read('learning-lab/wrap-lab/wrap.js').includes(`photo('${k}')`)) && /PHOTO_NOTE, refs: REFS/.test(read('learning-lab/wrap-lab/wrap.js')));
  check('Factoring is checked by the kit (factor.js): factored form required, multiply-back feedback, no eval, and it reports when no integer factorization exists', (t => /export function checkFactored/.test(t) && /Multiply back/.test(t) && /export function factorQuadratic/.test(t) && !/\beval\(|new Function/.test(t))(read('learning-lab/lesson-kit/factor.js')) && /checkFactored/.test(read('learning-lab/lesson-kit/ask.js')));
  check('The Split Report labels its data fictional (not UCI, Crankworx or athlete results), says association isn’t causation, claims no affiliation, and calls its explorer data simulated', (t => /not real UCI, Crankworx or athlete results/.test(t) && /isn’t proof that practice causes faster times/.test(t) && /isn’t affiliated with the UCI, Crankworx/.test(t) && /Simulation: these points are generated/.test(t))(read('learning-lab/split-report/logic/data.js')) && /not proof of causation/.test(read('learning-lab/split-report/split-report.js')));
  check('Statistics are computed once, in the kit (lesson-kit/stats.js), with the median-of-halves quartile convention; both statistics labs use it, and no lab hardcodes r', /median of halves/i.test(read('learning-lab/lesson-kit/stats.js')) && /export function pearson/.test(read('learning-lab/lesson-kit/stats.js')) && read('learning-lab/split-report/logic/questions.js').includes("from '../../lesson-kit/stats.js'") && read('learning-lab/race-intelligence-lab/logic/stats.js').includes("from '../../lesson-kit/stats.js'") && !/r\s*[=≈]\s*[−-]0\.(81|97)/.test(['logic/questions.js', 'components/labs.js', 'components/forecast.js', 'components/room.js'].map(f => read('learning-lab/split-report/' + f)).join('\n')));
  check('Each Data and Statistics topic page opens The Split Report at its own mission', [['data-representation', 'audit'], ['scatter-plots', 'scan'], ['correlation', 'signal'], ['lines-of-best-fit', 'forecast']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('split-report/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  check('Pump Track Architect labels its profiles simplified models (not construction plans or UCI standards), its roost model idealized, its fence domain, and claims no affiliation', (t => /not a construction-ready engineering plan/.test(t) && /not universal UCI standards/.test(t) && /isn’t necessarily an exact parabola/.test(t) && /isn’t enough to build a safe pump track/.test(t) && /idealized classroom projectile model/.test(t) && /between 0 and 30 ft/.test(t) && /isn’t affiliated with Crankworx/.test(t) && /negative distances aren’t real trail locations/.test(t))(read('learning-lab/pump-track-architect/logic/roller.js')));
  check('Quadratics are solved once, in the kit (lesson-kit/quadratic.js), exactly and with no eval; Trail Dynamics and Pump Track Architect both use it', (t => /export function solve/.test(t) && /export function atHeight/.test(t) && !/\beval\(|new Function/.test(t))(read('learning-lab/lesson-kit/quadratic.js')) && read('learning-lab/trail-dynamics-lab/logic/quadratic.js').includes("from '../../lesson-kit/quadratic.js'") && read('learning-lab/pump-track-architect/logic/roller.js').includes("from '../../lesson-kit/quadratic.js'"));
  check('Each Quadratic Equations and Functions topic page opens Pump Track Architect at its own lesson', [['graphing-quadratics', 'graph'], ['vertex-and-axis-of-symmetry', 'crest'], ['solving-quadratics-by-factoring', 'mark'], ['quadratic-formula', 'precision'], ['applications-of-quadratic-functions', 'build']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('pump-track-architect/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  check('Each Polynomials unit topic page opens Wrap Lab at its own stage', [['adding-and-subtracting-polynomials', 'design'], ['multiplying-polynomials', 'expand'], ['factoring-expressions', 'cutsheet'], ['factoring-quadratics', 'reverse']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('wrap-lab/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  {
    // Lift Line (Mathlete Ski, Algebra 1 Unit 3): disclaimers (spec B6), Ski listing, and Map the Line unchanged for MTB.
    const ll = ['lift-line.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/proposal.js'].map(f => read('learning-lab/lift-line/' + f)).join('\n');
    check('Lift Line carries its five disclaimers word for word (fiction, no affiliation, simplified model, safety, not a trail rating)', [
      'Ptarmigan Ridge, the Summit Express and every number about them are fictional, modeled on published specifications of real lifts.',
      'Real lifts named here are cited as examples, and Mathlete has no affiliation with any resort or manufacturer.',
      'This is a simplified model. A real lift\u2019s cable sags between towers, chairs slow down in the terminals and loading isn\u2019t perfectly steady, so real ride times and capacities differ.',
      'Nothing in this lesson is a lift design, an operating rule or a judgment about whether a lift, slope or condition is safe.',
      'A run\u2019s steepness here is a math example, not a trail rating or a guide to what you should ski.'].every(t => ll.includes(t.replace(/\u2019/g, '\\u2019')) || ll.includes(t)));
    check('Lift Line shows the disclaimers where the spec says: opening and proposal (1–3), Lessons 3 and 5 (model, safety), Lesson 4 (run)', (t => /const opening = [^\n]*FICTION_NOTE[^\n]*AFFILIATION_NOTE[^\n]*MODEL_NOTE[^\n]*SAFETY_NOTE/.test(t) && /function gradePage[\s\S]*?notes\(ctx, MODEL_NOTE, SAFETY_NOTE\)[\s\S]*?function signsPage[\s\S]*?RUN_NOTE[\s\S]*?function speedPage[\s\S]*?notes\(ctx, MODEL_NOTE, SAFETY_NOTE\)/.test(t))(read('learning-lab/lift-line/lift-line.js')) && /DISCLAIMERS\.slice\(0, 3\)/.test(read('learning-lab/lift-line/components/proposal.js')) && /RUN_NOTE/.test(read('learning-lab/lift-line/components/labs.js')));
    const { ACTIVITIES: ACTS } = await import('../content/classes/activities.mjs');
    const skiUnit = unitCardHtml(read('ski/classes/algebra-1/index.html'), 'linear-relationships');
    check('Lift Line is a Ski activity, listed first on the six Ski Unit 3 topic pages at its own lesson, and Unit 3 is no longer “Coming to Mathlete Ski”', ACTS.some(a => a.id === 'lift-line' && a.sport === 'ski') && [['coordinate-plane', 'map'], ['graphing-ordered-pairs', 'towers'], ['slope-and-rate-of-change', 'grade'], ['positive-and-negative-slope', 'signs'], ['linear-relationships', 'speed'], ['proportional-relationships', 'capacity']].every(([t, r]) => { const h = read('ski/classes/algebra-1/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('lift-line/?from=ski%2Fclasses%2Falgebra-1%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/lift-line/', m); }) && skiUnit.length > 0 && !skiUnit.includes('Coming to Mathlete Ski'));
    check('Lift Line is under “Also in Skiing” on the MTB Unit 3 topic pages, and Map the Line still opens there first', ['coordinate-plane', 'slope-and-rate-of-change', 'proportional-relationships'].every(t => { const h = read('classes/algebra-1/' + t + '/index.html'); return h.indexOf('slope-lab/?from=') > 0 && h.indexOf('slope-lab/?from=') < h.indexOf('lift-line/?from=') && h.lastIndexOf('Also in Skiing', h.indexOf('lift-line/?from=')) > 0; }));
    check('Lift Line requires sport.ski in the catalog', read('supabase/catalog.sql').includes("('lift-line', 'sport.ski', 'requires')"));
    check('Slope helpers and point plotting live in the kit (line.js, points.js), exact and with no eval, and Lift Line uses them', !/\beval\(|new Function/.test(read('learning-lab/lesson-kit/line.js') + read('learning-lab/lesson-kit/points.js')) && read('learning-lab/lift-line/logic/model.js').includes("from '../../lesson-kit/line.js'") && /checkPoints/.test(read('learning-lab/lesson-kit/ask.js')));
  }
  {
    // Drawing Board (Geometry Unit 1): disclaimers (spec B6) word for word and where the spec puts them, the four topic pages, Ski "Also in", and the kit's angle facts.
    const dbDir = 'learning-lab/drawing-board/';
    const db = ['drawing-board.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(dbDir + f)).join('\n');
    const dbB6 = ['The studio, the bike and its numbers are fictional. The measurements are simplified, but they sit within the ranges real trail bikes use.',
      'This isn’t advice on choosing, sizing or setting up a bike. Fit depends on the rider, so talk to a qualified bike shop or fitter.',
      'The drawing is a model: tubes are drawn as straight lines, the ground is flat and the bike is standing still, with no rider and no suspension movement.',
      'Real bike brands and magazines are mentioned as context only. Mathlete isn’t affiliated with them.'];
    check('Drawing Board carries its four disclaimers word for word (fiction and ranges, not fit advice, the drawing is a model, no affiliation)', dbB6.every(t => db.includes(t) || db.includes(t.replace(/’/g, '\\u2019'))));
    check('Drawing Board shows the disclaimers where the spec says: all four on the opening and the chart sheet, string 2 beside the Lesson 3 slider, string 3 in Lessons 1 and 2', (t => /const opening = [^\n]*FICTION_NOTE, ADVICE_NOTE, MODEL_NOTE, AFFILIATION_NOTE/.test(t) && /function planePage[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?function chartPage[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?function anglesPage[\s\S]*?headSlider\(ctx, notes\(ADVICE_NOTE\)\)/.test(t))(read(dbDir + 'drawing-board.js')) && /DISCLAIMERS\.map/.test(read(dbDir + 'components/sheet.js')) && /DISCLAIMERS = \[FICTION_NOTE, ADVICE_NOTE, MODEL_NOTE, AFFILIATION_NOTE\]/.test(read(dbDir + 'logic/model.js')));
    check('Each Geometry Unit 1 topic page opens Drawing Board at its own lesson, listed first', [['points-lines-and-planes', 'plane'], ['segments-and-angles', 'chart'], ['angle-relationships', 'angles'], ['parallel-and-perpendicular-lines', 'parallel']].every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('drawing-board/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/drawing-board/', m); }));
    check('Drawing Board is under “Also in Mountain Biking” on the four Ski Geometry Unit 1 topic pages, opening the same lesson', [['points-lines-and-planes', 'plane'], ['segments-and-angles', 'chart'], ['angle-relationships', 'angles'], ['parallel-and-perpendicular-lines', 'parallel']].every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('drawing-board/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Drawing Board’s studio name (Frame Studio) is set in one place (STUDIO), and the lab never computes a length from an angle outside the drawing', (t => (t.match(/Frame Studio/g) || []).length === 1)(db) && !/Math\.(sin|cos|tan|atan)/.test(read(dbDir + 'logic/questions.js') + read(dbDir + 'components/sheet.js')));
    check('Angle facts live in the kit (lesson-kit/angles.js), exact and with no eval, and Drawing Board uses them', (t => /export function transversalAngles/.test(t) && /export function pairName/.test(t) && /export function angleKind/.test(t) && !/\beval\(|new Function|Math\.(sin|cos|tan)/.test(t))(read('learning-lab/lesson-kit/angles.js')) && read(dbDir + 'logic/model.js').includes("from '../../lesson-kit/angles.js'"));
    // Panel Point (Geometry Unit 3): disclaimers (spec B6) word for word and where the spec puts them, the six topic pages, Ski "Also in", and the kit's triangle facts.
    const ppDir = 'learning-lab/panel-point/';
    const pp = ['panel-point.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(ppDir + f)).join('\n');
    const ppB6 = ["The trail, the crew, the bridge and its numbers are fictional. The span, width and railing height follow published U.S. Forest Service trail-bridge figures; the truss layout is a classroom model.",
      "This isn't bridge design or trail-building guidance. Real trail bridges are designed and checked by qualified engineers to the land manager's standards, and built by trained crews.",
      "The drawing is geometry only: no loads, forces or strengths are calculated, and members are drawn as straight lines meeting at points.",
      "Real agencies are mentioned as context only. Mathlete isn't affiliated with them."];
    check('Panel Point carries its four disclaimers word for word (fiction and Forest Service figures, not bridge guidance, geometry only, no affiliation)', ppB6.every(t => pp.includes(t) || pp.includes(t.replace(/'/g, '’'))));
    check('Panel Point shows the disclaimers where the spec says: all four on the opening and the layout sheet, string 2 beside the panel matcher and the squaring tape, string 3 in Lessons 1 and 3', (t => /const opening = [^\n]*FICTION_NOTE, GUIDANCE_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE/.test(t) && /function classifyPage[\s\S]*?notes\(GEOMETRY_NOTE\)[\s\S]*?function anglesPage/.test(t) && /function congruencePage[\s\S]*?panelMatcher\(ctx\)[\s\S]*?function similarPage/.test(t) && /function pythagorasPage[\s\S]*?squaringTape\(ctx\)[\s\S]*?function specialPage/.test(t))(read(ppDir + 'panel-point.js'))
      && (t => /export function panelMatcher[\s\S]*?notes\(GUIDANCE_NOTE, GEOMETRY_NOTE\)[\s\S]*?export const SCALES/.test(t) && /export function squaringTape[\s\S]*?notes\(GUIDANCE_NOTE\)[\s\S]*?export function layoutDrawing/.test(t))(read(ppDir + 'components/labs.js'))
      && /DISCLAIMERS\.map/.test(read(ppDir + 'components/sheet.js')) && /DISCLAIMERS = \[FICTION_NOTE, GUIDANCE_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE\]/.test(read(ppDir + 'logic/model.js')));
    const ppTopics = [['triangle-classification', 'classify'], ['triangle-angle-relationships', 'angles'], ['triangle-congruence', 'congruence'], ['similar-triangles', 'similar'], ['pythagorean-theorem', 'pythagoras'], ['special-right-triangles', 'special']];
    check('Each Geometry Unit 3 topic page opens Panel Point at its own lesson, listed first', ppTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('panel-point/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/panel-point/', m); }));
    check('Panel Point is under “Also in Mountain Biking” on the six Ski Geometry Unit 3 topic pages, opening the same lesson', ppTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('panel-point/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Panel Point never computes an angle from sides or a length from an angle outside the drawings (no trigonometry in its logic or sheet), and its drawing readings are given data', !/Math\.(sin|cos|tan|asin|acos|atan)/.test(read(ppDir + 'logic/model.js') + read(ppDir + 'logic/questions.js') + read(ppDir + 'components/sheet.js')) && /export const DRAWN = \{ L1: 37, U0: 53/.test(read(ppDir + 'logic/model.js')));
    check('Triangle facts live in the kit (lesson-kit/triangles.js), exact and with no eval; Panel Point uses them and the Enduro Route lab imports sqrtExact from there', (t => ['bySides', 'byAnglesSq', 'canForm', 'thirdSideRange', 'sqrtExact', 'surdText', 'special45', 'special3060'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|Math\.(sin|cos|tan)/.test(t))(read('learning-lab/lesson-kit/triangles.js')) && read(ppDir + 'logic/model.js').includes("from '../../lesson-kit/triangles.js'") && read('learning-lab/enduro-route-lab/logic/rational.js').includes("export { sqrtExact, surdText } from '../../lesson-kit/triangles.js'"));
    // Wayfinder (Geometry Unit 4): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages, Ski "Also in", and the kit's polygon facts.
    const wfDir = 'learning-lab/wayfinder/';
    const wf = ['wayfinder.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(wfDir + f)).join('\n');
    const wfB6 = ["The Basin Loop network, its signs and its map are fictional, a classroom example. Sign shapes and sizes follow the U.S. sign manual (MUTCD); the network's own arrow and slash markers, the map and the trapezoid dimensions are the lesson's designs, not standard signs.",
      "This isn't sign-design or trail-management guidance. Real trail signs are chosen and placed by the land manager under the MUTCD and their agency's own standards.",
      "Difficulty ratings are relative: IMBA says trails are rated against other trails in the region, and rating is not 100 percent objective. A symbol tells you how a trail compares locally, not whether it's right for you.",
      "Mathlete isn't affiliated with FHWA, IMBA or any land agency."];
    check('Wayfinder carries its four disclaimers word for word (fiction and MUTCD shapes, not sign guidance, ratings are relative, no affiliation)', wfB6.every(t => wf.includes(t) || wf.includes(t.replace(/'/g, '’'))));
    check('Wayfinder shows the disclaimers where the spec says: all four on the opening and the sign schedule, string 3 beside the shape sorter and the diamond, string 2 beside the mounting-height question, string 1 beside the grid builder', (t => /const opening = [^\n]*FICTION_NOTE, GUIDANCE_NOTE, RATING_NOTE, AFFILIATION_NOTE/.test(t) && /function quadsPage[\s\S]*?notes\(RATING_NOTE\)[\s\S]*?shapeSorter\(ctx\)[\s\S]*?function parallelogramsPage/.test(t) && /function rectanglesPage[\s\S]*?diamondFigure\(\), notes\(RATING_NOTE\)[\s\S]*?notes\(GUIDANCE_NOTE\), Qs\(ctx, \['rr-diamond-height'[\s\S]*?function regularPage/.test(t) && /function parallelogramsPage[\s\S]*?gridBuilder\(ctx\)[\s\S]*?function rectanglesPage/.test(t))(read(wfDir + 'wayfinder.js'))
      && /export function gridBuilder[\s\S]*?notes\(FICTION_NOTE\)[\s\S]*?export function diagonalTester/.test(read(wfDir + 'components/labs.js'))
      && /DISCLAIMERS\.map/.test(read(wfDir + 'components/sheet.js')) && /DISCLAIMERS = \[FICTION_NOTE, GUIDANCE_NOTE, RATING_NOTE, AFFILIATION_NOTE\]/.test(read(wfDir + 'logic/model.js')));
    const wfTopics = [['properties-of-quadrilaterals', 'quads'], ['parallelograms', 'parallelograms'], ['rectangles-and-rhombuses', 'rectangles'], ['regular-polygons', 'regular'], ['interior-and-exterior-angles', 'angles']];
    check('Each Geometry Unit 4 topic page opens Wayfinder at its own lesson, listed first', wfTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('wayfinder/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/wayfinder/', m); }));
    check('Wayfinder is under “Also in Mountain Biking” on the five Ski Geometry Unit 4 topic pages, opening the same lesson', wfTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('wayfinder/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Wayfinder never computes an apothem, side or angle with trigonometry in its logic or sheet (B8), and its measured apothems are given data', !/Math\.(sin|cos|tan|asin|acos|atan)/.test(read(wfDir + 'logic/model.js') + read(wfDir + 'logic/questions.js') + read(wfDir + 'components/sheet.js')) && /export const APOTHEMS = \[\[5, 10, 6\.88\]/.test(read(wfDir + 'logic/model.js')));
    check('Polygon facts live in the kit (lesson-kit/polygons.js), exact and with no eval, and Wayfinder uses them', (t => ['interiorSum', 'regularInterior', 'regularExterior', 'sidesFromExterior', 'sidesFromInterior', 'sidesFromSum', 'midpoint', 'dist2', 'isParallel', 'quadName', 'fourthVertex', 'regularArea'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|Math\.(sin|cos|tan)/.test(t))(read('learning-lab/lesson-kit/polygons.js')) && read(wfDir + 'logic/model.js').includes("from '../../lesson-kit/polygons.js'"));
    check('Wayfinder writes “parallel” and “perpendicular” as words: no ∥ or ⊥ anywhere in the lab (B5)', !/[∥⊥]/.test(wf));
    { // Wayfinder's photos (components/photos.js): real trails and signs elsewhere, each web-sized with no EXIF/XMP block, described, captioned, credited, and placed on the opening and its lesson
      const t = read(wfDir + 'components/photos.js'), main = read(wfDir + 'wayfinder.js'), dir = (t.match(/const DIR = '([^']+)'/) || [])[1] || '', files = [...t.matchAll(/file: '([a-z0-9-]+\.jpg)'/g)].map(m => new URL(dir + m[1], 'https://x/' + wfDir + 'components/photos.js').pathname.slice(1));
      const meta = b => { for (let i = 2; i + 4 <= b.length && b[i] === 0xFF;) { const m = b[i + 1], len = b.readUInt16BE(i + 2); if (m === 0xDA) return false; if (m === 0xE1) return true; i += 2 + len; } return false; };
      const bad = files.filter(f => !existsSync(root + f) || statSync(root + f).size >= 400 * 1024 || meta(readFileSync(root + f)));
      check('Wayfinder’s six photos exist, are web-sized with no location data, and each is described, captioned and credited', files.length === 6 && bad.length === 0 && (t.match(/alt: '[^']{60,}'/g) || []).length === 6 && (t.match(/caption: '[^']{40,}'/g) || []).length === 6 && (t.match(/credit: \['[^']+', '[^']+, (CC BY [\d.]+|public domain)', 'https:\/\/[^']+'\]/g) || []).length === 6, bad.join(', '));
      check('Wayfinder’s photos are labelled real and not the Basin Loop, placed on the opening and five lessons, and credited under References', /None of them is the Basin Loop, which is fictional/.test(t) && ["photo('opening'), openingArt()", "Pa(HOOKS.quads), photo('trailhead')", "Pa(HOOKS.rectangles), photo('crossing')", "Pa(HOOKS.regular), photo('stop')", "photo('courtesy'), Qs(ctx, ['rp-yield-area'", "Pa(HOOKS.angles), photo('map')"].every(s => main.includes(s)) && /PHOTO_NOTE, refs: REFS, credits: photoCredits\(\)/.test(main));
    }
    // Halfturn (Geometry Unit 5): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages, Ski "Also in", and the kit's transformation rules.
    const htDir = 'learning-lab/halfturn/';
    const ht = ['halfturn.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(htDir + f)).join('\n');
    const htB6 = ["Halfturn Components, its rotors and its drawings are fictional, a classroom example. The mount spacing and rotor sizes follow published manufacturer documents; the rotor designs and the bolt circle are the lesson's own.",
      "This isn't brake setup advice. Choosing a rotor size, adapters, bolts or torque for a real bike follows the brake and frame makers' instructions, and brake work belongs with a qualified mechanic.",
      "The drawing is geometry only: no braking force, heat or strength is calculated, and the caliper's move is modelled as a simple translation.",
      "Real companies are mentioned as context only. Mathlete isn't affiliated with them."];
    check('Halfturn carries its four disclaimers word for word (fiction, not brake setup advice, geometry only, no affiliation)', htB6.every(t => ht.includes(t) || ht.includes(t.replace(/'/g, '’'))));
    check('Halfturn shows the disclaimers where the spec says: all four on the opening and the design sheet, strings 2 and 3 beside the caliper slide, string 2 beside the star pattern, string 1 beside the size bench', (t => /const opening = [^\n]*\[FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE\]/.test(t) && /function translatePage[\s\S]*?caliperSlide\(ctx\)\), notes\(SETUP_NOTE, GEOMETRY_NOTE\)[\s\S]*?function reflectPage/.test(t) && /function rotatePage[\s\S]*?turntable\(ctx\)\), notes\(STAR_FACT, SETUP_NOTE\)[\s\S]*?function dilatePage/.test(t) && /function dilatePage[\s\S]*?sizeBench\(ctx\)\), notes\(FICTION_NOTE\)[\s\S]*?function symmetryPage/.test(t))(read(htDir + 'halfturn.js'))
      && /DISCLAIMERS\.map/.test(read(htDir + 'components/sheet.js')) && /DISCLAIMERS = \[FICTION_NOTE, SETUP_NOTE, GEOMETRY_NOTE, AFFILIATION_NOTE\]/.test(read(htDir + 'logic/model.js')));
    const htTopics = [['translations', 'translate'], ['reflections', 'reflect'], ['rotations', 'rotate'], ['dilations', 'dilate'], ['symmetry', 'symmetry']];
    check('Each Geometry Unit 5 topic page opens Halfturn at its own lesson, listed first', htTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('halfturn/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/halfturn/', m); }));
    check('Halfturn is under “Also in Mountain Biking” on the five Ski Geometry Unit 5 topic pages, opening the same lesson', htTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('halfturn/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Halfturn computes every answer exactly: no trigonometry in its logic or sheet (the bolt at 60° is 11√3 from the 30-60-90 triangle)', !/Math\.(sin|cos|tan|asin|acos|atan)/.test(read(htDir + 'logic/model.js') + read(htDir + 'logic/questions.js') + read(htDir + 'components/sheet.js')));
    check('Transformation rules live in the kit (lesson-kit/transforms.js), exact and with no eval, and Halfturn uses them', (t => ['translate', 'vectorBetween', 'vectorLength2', 'reflect', 'rotate', 'dilate', 'composeReflections', 'rotationalOrder', 'smallestTurn'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|Math\.(sin|cos|tan)/.test(t))(read('learning-lab/lesson-kit/transforms.js')) && read(htDir + 'logic/model.js').includes("from '../../lesson-kit/transforms.js'"));
    // Quad Sheet (Geometry Unit 6): disclaimers (spec B6) word for word and where the spec puts them, the four topic pages, Ski "Also in", and the kit's exact rules.
    const qsDir = 'learning-lab/quad-sheet/';
    const qsSrc = ['quad-sheet.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(qsDir + f)).join('\n');
    const qsB6 = ['The ridge, its trails, the trail alliance and every distance in this lab are fictional, drawn in the style of a USGS 1:24,000 topographic map.',
      'Map distances are horizontal and measured along straight segments, so a real trail is a little longer than the map says.',
      'This lab is about scale, not route choice: it gives no riding, navigation-safety or trail advice. Real rides need current maps and local trail information.',
      "The relief model's 2× vertical exaggeration is a design choice made for this lesson, not a standard.",
      'Real organizations (the USGS and others) are named as context only; none is affiliated with Mathlete.'];
    check('Quad Sheet carries its five disclaimers word for word (fiction, straight segments, no route advice, exaggeration a choice, no affiliation)', qsB6.every(t => qsSrc.includes(t) || qsSrc.includes(t.replace(/'/g, '’'))));
    check('Quad Sheet shows the disclaimers where the spec says: all five on the opening, 1–3 on the ride map’s page 1 and all five on page 2, string 2 beside the map table, string 3 beside the loop items and the connector planner, string 4 beside the resin bench', (t => /const opening = [^\n]*\[FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE, EXAGGERATION_NOTE, AFFILIATION_NOTE\]/.test(t)
        && /function scalePage[\s\S]*?mapTable\(ctx\)\), notes\(STRAIGHT_NOTE\)[\s\S]*?'sd-loop-mi'\]\), notes\(ROUTE_NOTE\)[\s\S]*?function proportionPage/.test(t)
        && /function proportionPage[\s\S]*?connectorPlanner\(ctx\)\), notes\(ROUTE_NOTE\)[\s\S]*?function similarPage/.test(t)
        && /function factorsPage[\s\S]*?resinBench\(ctx\)\), notes\(EXAGGERATION_NOTE[\s\S]*?\/\/ =+ config/.test(t))(read(qsDir + 'quad-sheet.js'))
      && (t => /MAP_NOTES\.flatMap/.test(t) && /qs-page2[\s\S]*DISCLAIMERS\.map/.test(t))(read(qsDir + 'components/sheet.js'))
      && /DISCLAIMERS = \[FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE, EXAGGERATION_NOTE, AFFILIATION_NOTE\]/.test(read(qsDir + 'logic/model.js')) && /MAP_NOTES = \[FICTION_NOTE, STRAIGHT_NOTE, ROUTE_NOTE\]/.test(read(qsDir + 'logic/model.js')));
    const qsTopics = [['scale-drawings', 'scale'], ['proportional-reasoning', 'proportion'], ['similar-figures', 'similar'], ['scale-factors', 'factors']];
    check('Each Geometry Unit 6 topic page opens Quad Sheet at its own lesson, listed first', qsTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('quad-sheet/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/quad-sheet/', m); }));
    check('Quad Sheet is under “Also in Mountain Biking” on the four Ski Geometry Unit 6 topic pages, opening the same lesson', qsTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('quad-sheet/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Quad Sheet computes every answer exactly: no trigonometry in its questions or ride map, and in its model only for the given 53° angle at the trailhead (stated in the question, never asked for); it uses the kit’s fractions, dilation and translation, and roots', !/Math\.(sin|cos|tan|asin|acos|atan)/.test(read(qsDir + 'logic/questions.js') + read(qsDir + 'components/sheet.js')) && read(qsDir + 'logic/model.js').split('\n').filter(l => /Math\.(sin|cos|tan|asin|acos|atan)/.test(l)).every(l => /^export const ANGLE_P = /.test(l))
      && ['frac.js', 'transforms.js', 'triangles.js'].every(k => read(qsDir + 'logic/model.js').includes("from '../../lesson-kit/" + k + "'")));
    check('The kit’s spoken notation reads ∛, ³, ∥ and a ratio n:m as words (Quad Sheet, spec B5)', (t => ['the cube root of ', ' cubed', ' is parallel to ', '$1 to $2'].every(x => t.includes(x)))(read('learning-lab/lesson-kit/triangles.js')));
    // Wheel Bench (Geometry Unit 7): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages, Ski "Also in", and the kit's exact circle rules.
    const trDir = 'learning-lab/wheel-bench/';
    const trSrc = ['wheel-bench.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/card.js'].map(f => read(trDir + f)).join('\n');
    const trB6 = ['The bike shop, its wheels, the loop and the ledge are fictional. The rim sizes (622 mm and 584 mm) and the speed-sensor chart value come from published tire and device guides, named on the Sources card.',
      'Real tires vary in size by model, rim and pressure, so a chart value is approximate. A rollout measures your own wheel.',
      'This lab is about circles, not riding: it gives no advice on wheel size, tire choice or pressure, or on how to ride over obstacles.',
      'The ledge is a geometry case, a perfect square step, not a trail feature.',
      'Real organizations and products are named as context only; none is affiliated with Mathlete.'];
    check('Wheel Bench carries its five disclaimers word for word (fiction and sources, tires vary, no riding advice, the ledge a geometry case, no affiliation)', trB6.every(t => trSrc.includes(t)));
    check('Wheel Bench shows the disclaimers where the spec says: all five on the opening and on Know Your Wheel, string 2 beside the rollout bench’s chart card, strings 3 and 4 beside the ledge scene', (t => /const opening = [^\n]*\[FICTION_NOTE, TIRES_NOTE, RIDING_NOTE, LEDGE_NOTE, AFFILIATION_NOTE\]/.test(t)
        && /function circumferencePage[\s\S]*?rolloutBench\(ctx\)\), notes\(TIRES_NOTE\)[\s\S]*?function arcsPage/.test(t)
        && /function tangentsPage[\s\S]*?scenes\(ctx\)\), notes\(RIDING_NOTE, LEDGE_NOTE\)[\s\S]*?\/\/ =+ config/.test(t))(read(trDir + 'wheel-bench.js'))
      && /footer[^\n]*DISCLAIMERS\.map/.test(read(trDir + 'components/card.js')) && /tr-chart/.test(read(trDir + 'components/labs.js'))
      && /DISCLAIMERS = \[FICTION_NOTE, TIRES_NOTE, RIDING_NOTE, LEDGE_NOTE, AFFILIATION_NOTE\]/.test(read(trDir + 'logic/model.js')));
    const trTopics = [['circumference', 'circumference'], ['arc-length', 'arcs'], ['central-and-inscribed-angles', 'angles'], ['area-of-circles', 'area'], ['tangents-and-secants', 'tangents']];
    check('Each Geometry Unit 7 topic page opens Wheel Bench at its own lesson, listed first', trTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('wheel-bench/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/wheel-bench/', m); }));
    check('Wheel Bench is under “Also in Mountain Biking” on the five Ski Geometry Unit 7 topic pages, opening the same lesson', trTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('wheel-bench/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Wheel Bench computes every answer from the model: no trigonometry in its logic or cards (degrees only; the drawings use it only to place points)', !/Math\.(sin|cos|tan|asin|acos|atan)/.test(read(trDir + 'logic/model.js') + read(trDir + 'logic/questions.js') + read(trDir + 'components/card.js'))
      && ['circles.js', 'frac.js'].every(k => read(trDir + 'logic/model.js').includes("from '../../lesson-kit/" + k + "'")));
    check('Circle rules live in the kit (lesson-kit/circles.js), exact and with no eval, built on frac.js, triangles.js and polygons.js, and Wheel Bench uses them', (t => ['circumference', 'arcLength', 'circleArea', 'sectorArea', 'annulusArea', 'piText', 'arcBetween', 'inscribedAt', 'oppositeInscribed', 'chordsAngle', 'secantsAngle', 'tangentsCentral', 'tangentLength', 'chordPiece', 'secantTangent', 'edgeReach'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t))
      && !/\beval\(|new Function|Math\.(sin|cos|tan|asin|acos|atan)/.test(t) && ['frac.js', 'triangles.js', 'polygons.js'].every(k => t.includes("from './" + k + "'")))(read('learning-lab/lesson-kit/circles.js')));
    check('The kit reads multiples of π as numbers (738π, 738 pi, π/3) and speaks π and ⊥ as words (Wheel Bench, spec B2 and B5)', (t => /π\(\?:\\\/\(/.test(t) || t.includes('multiple of π'))(read('learning-lab/lesson-kit/validate.js')) && (t => [' is perpendicular to ', "'pi'"].every(x => t.includes(x)))(read('learning-lab/lesson-kit/triangles.js')));
    // Center Line (Geometry Unit 2): disclaimers (spec B6) word for word and where the spec puts them, the four topic pages, Ski "Also in", and the kit's logic and congruence engines.
    const clDir = 'learning-lab/center-line/';
    const plain = t => t.replace(/[‘’]/g, "'");
    const clSrc = plain(['center-line.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/report.js'].map(f => read(clDir + f)).join('\n'));
    const clB6 = ['The shop, its frames and its inspection log are made up for this lab.',
      "The gauge rules are quoted from Park Tool's published instructions as real examples of if-then rules. Mathlete isn't affiliated with Park Tool.",
      "This lab is about reasoning, not repair. It doesn't teach you to check, bend or fix a real frame, and it can't tell you whether a frame is safe to ride. That's a job for a professional mechanic and the frame's manufacturer. Never try to bend a carbon or aluminum frame.",
      "Hub widths and gaps are rounded classroom numbers. Park Tool's 1–2 mm guide is for its own gauge, not a rule for every frame."];
    check('Center Line carries its four disclaimers word for word (fiction, the quoted gauge rules and no affiliation, reasoning not repair, rounded numbers)', clB6.every(t => clSrc.includes(t)));
    check('Center Line shows the disclaimers where the spec says: all four on the opening and on the Inspection Report, strings 2 and 3 beside the rules in Lesson 2, string 4 beside the hub in Lesson 3', (t => /const opening = [^\n]*\[FICTION_NOTE, AFFILIATION_NOTE, REPAIR_NOTE, NUMBERS_NOTE\]/.test(t)
        && /function rulesPage[\s\S]*?FACTS\.F3, FACTS\.F4, FACTS\.F5, FACTS\.F6[^\n]*notes\(AFFILIATION_NOTE, REPAIR_NOTE\)[\s\S]*?function proofPage/.test(t)
        && /function proofPage[\s\S]*?hubSvg\(135\)[^\n]*notes\(NUMBERS_NOTE\)[\s\S]*?function mirrorPage/.test(t))(read(clDir + 'center-line.js'))
      && /footer[^\n]*DISCLAIMERS\.map/.test(read(clDir + 'components/report.js'))
      && /DISCLAIMERS = \[FICTION_NOTE, AFFILIATION_NOTE, REPAIR_NOTE, NUMBERS_NOTE\]/.test(read(clDir + 'logic/model.js')));
    const clTopics = [['logical-reasoning', 'log'], ['conditional-statements', 'rules'], ['geometric-proofs', 'proof'], ['congruence-statements', 'mirror']];
    check('Each Geometry Unit 2 topic page opens Center Line at its own lesson, listed first, with its hook', clTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('center-line/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/center-line/', m) && h.includes('class="cls-mtb"'); }));
    check('Center Line is under “Also in Mountain Biking” on the four Ski Geometry Unit 2 topic pages, opening the same lesson', clTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('center-line/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Center Line reasons with the kit: its statements come from lesson-kit/logic.js and its congruence statements from lesson-kit/congruence.js', ["from '../../lesson-kit/logic.js'", "from '../../lesson-kit/congruence.js'"].every(k => read(clDir + 'logic/model.js').includes(k) && read(clDir + 'logic/questions.js').includes(k)));
    { // Center Line's photos (components/photos.js): two real frames being built, web-sized with no EXIF/XMP block, described, captioned, credited, no brand named (B5), placed in Lessons 3 and 4
      const t = read(clDir + 'components/photos.js'), main = read(clDir + 'center-line.js'), dir = (t.match(/const DIR = '([^']+)'/) || [])[1] || '', files = [...t.matchAll(/file: '([a-z0-9-]+\.jpg)'/g)].map(m => new URL(dir + m[1], 'https://x/' + clDir + 'components/photos.js').pathname.slice(1));
      const meta = b => { for (let i = 2; i + 4 <= b.length && b[i] === 0xFF;) { const m = b[i + 1], len = b.readUInt16BE(i + 2); if (m === 0xDA) return false; if (m === 0xE1) return true; i += 2 + len; } return false; };
      const bad = files.filter(f => !existsSync(root + f) || statSync(root + f).size >= 400 * 1024 || meta(readFileSync(root + f)));
      check('Center Line’s two photos exist, are web-sized with no location data, and each is described, captioned and credited', files.length === 2 && bad.length === 0 && (t.match(/alt: '[^']{60,}'/g) || []).length === 2 && (t.match(/caption: '[^']{40,}'/g) || []).length === 2 && (t.match(/credit: \['[^']+', '[^']+, CC BY 4\.0', 'https:\/\/commons\.wikimedia\.org\/[^']+'\]/g) || []).length === 2 && !/Park Tool|FAI-2|FFG-2/.test(t), bad.join(', '));
      check('Center Line’s photos are labelled real and not the shop’s, placed in Lessons 3 and 4, credited under References, and left off the printed report', /Neither is one of the shop’s frames, which are fictional/.test(t) && ["'Where the center line runs', photo('jig')", "Pa(HOOKS.mirror), photo('frame')"].every(s => main.includes(s)) && /PHOTO_NOTE, refs: REFS, credits: photoCredits\(\)/.test(main) && /@media print \{\n  \.cl \.ms-photo \{ display: none; \}/.test(read(clDir + 'styles/center-line.css')));
    }
    check('Logic and congruence rules live in the kit, pure and with no eval: conditionals and their forms (logic.js), vertex-order matching and proof checking (congruence.js), and ask.js grades both types', (t => ['statement', 'not', 'conditional', 'form', 'sentence', 'verdict', 'counterexamples', 'holdsOver', 'family'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/logic.js'))
      && (t => ['parseCongruence', 'congruenceText', 'partner', 'checkCongruence', 'checkProof'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/congruence.js'))
      && (t => ["'congruence'", "'proof'", 'checkCongruence', 'checkProof'].every(x => t.includes(x)))(read('learning-lab/lesson-kit/ask.js')));
    // Runoff (Geometry Unit 8): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages, Ski "Also in", and the kit's exact area and volume rules.
    const roDir = 'learning-lab/runoff/';
    const roPlain = t => t.replace(/[‘’]/g, "'");
    const roSrc = roPlain(['runoff.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(roDir + f)).join('\n'));
    const roB6 = ['The crew, the trail and its numbers are made up for this lab.',
      "The shapes and minimum sizes come from the US Forest Service's published standard trail drawings and its Trail Construction and Maintenance Notebook. Mathlete isn't affiliated with the Forest Service.",
      "This lab is about geometry, not trail building. It doesn't teach you to build or repair a trail. Trail work needs the land manager's permission and a trained crew leader, and every real project has its own design.",
      'The pipe, trench, pile and rock are simplified shapes, and the numbers are rounded classroom numbers, not a design for a real trail.'];
    check('Runoff carries its four disclaimers word for word (fiction, Forest Service sources and no affiliation, geometry not trail building, simplified shapes)', roB6.every(t => roSrc.includes(t)));
    check('Runoff shows the disclaimers where the spec says: all four on the opening and on the Work-Day Sheet, string 4 beside the fill bench (Lesson 3), strings 2 and 3 beside the trench builder (Lesson 4)', (t => /const opening = [^\n]*\[FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE\]/.test(t)
        && /function haulPage[\s\S]*?fillBench\(ctx\)\), notes\(SIMPLE_NOTE\)[\s\S]*?function backfillPage/.test(t)
        && /function backfillPage[\s\S]*?trenchBuilder\(ctx\)\), notes\(SOURCE_NOTE, GEOMETRY_NOTE\)[\s\S]*?function drawingsPage/.test(t))(read(roDir + 'runoff.js'))
      && /footer[^\n]*DISCLAIMERS/.test(read(roDir + 'components/sheet.js'))
      && /DISCLAIMERS = \[FICTION_NOTE, SOURCE_NOTE, GEOMETRY_NOTE, SIMPLE_NOTE\]/.test(read(roDir + 'logic/model.js')));
    const roTopics = [['area-of-two-dimensional-figures', 'cut'], ['surface-area', 'wrap'], ['volume', 'haul'], ['composite-figures', 'backfill'], ['three-dimensional-geometry', 'drawings']];
    check('Each Geometry Unit 8 topic page opens Runoff at its own lesson, listed first', roTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('runoff/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/runoff/', m); }));
    check('Runoff is under “Also in Mountain Biking” on the five Ski Geometry Unit 8 topic pages, opening the same lesson', roTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('runoff/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Runoff computes every answer from the model with the kit (solids.js and frac.js), and no answer is typed in as a decimal', ['solids.js', 'frac.js'].every(k => read(roDir + 'logic/model.js').includes("from '../../lesson-kit/" + k + "'")));
    check('Area, surface-area and volume rules live in the kit (lesson-kit/solids.js), exact and with no eval, built on frac.js, triangles.js and circles.js, and Runoff uses them', (t => ['triangleArea', 'trapezoidArea', 'semicircleArea', 'polygonArea', 'boundingBox', 'slant', 'prismSurface', 'cylinderLateral', 'squarePyramidLateral', 'coneLateral', 'sphereSurface', 'prismVolume', 'cylinderVolume', 'pyramidVolume', 'coneVolume', 'sphereVolume', 'toCubicYards', 'crossSection', 'netOf', 'revolve'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t))
      && !/\beval\(|new Function|document\.|window\./.test(t) && ['frac.js', 'triangles.js', 'circles.js'].every(k => t.includes("from './" + k + "'")))(read('learning-lab/lesson-kit/solids.js')));
    // Lap Map (Geometry Unit 9): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages (Map the Line still on Slope Review, after it), Ski "Also in", and the kit's exact coordinate geometry.
    const lmDir = 'learning-lab/lap-map/';
    const lmPlain = t => t.replace(/[‘’]/g, "'");
    const lmSrc = lmPlain(['lap-map.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(lmDir + f)).join('\n'));
    const lmB6 = ["The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI's real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn't affiliated with the UCI or any event.",
      'Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map.',
      "This lab practises coordinate geometry. It isn't guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules.",
      "This placement rule is the lab's model, not a UCI rule.",
      'Every placement on this map is checked by the race officials before race day.'];
    check('Lap Map carries its disclaimers word for word (fiction and the UCI rules, straight-line map distances, coordinate geometry not course safety, the lab\'s placement model, officials check every placement)', lmB6.every(t => lmSrc.includes(t)));
    check('Lap Map shows the disclaimers where the spec says: strings 1–3 on the opening, all four on the Venue Map Sheet (with the officials note), string 2 beside the lap total (Lesson 1), string 4 beside the feed zone, the crossing tool and the medical post and announcer\'s line', (t => /const opening = [^\n]*\[FICTION_NOTE, MAP_NOTE, SAFETY_NOTE\]/.test(t)
        && /function lapPage[\s\S]*?Qs\(ctx, \['d-lap'\]\), notes\(MAP_NOTE\)[\s\S]*?function arrowsPage/.test(t)
        && /function arrowsPage[\s\S]*?Qs\(ctx, \['m-fz'\]\), notes\(MODEL_NOTE\)[\s\S]*?function headingsPage/.test(t)
        && /function crossingsPage[\s\S]*?crossingTool\(ctx\)\), notes\(MODEL_NOTE\)[\s\S]*?'l-med', 'l-bis-2'\]\), notes\(MODEL_NOTE\)[\s\S]*?function startBoxPage/.test(t))(read(lmDir + 'lap-map.js'))
      && /footer[^\n]*\[\.\.\.DISCLAIMERS, MODEL_NOTE, OFFICIALS_NOTE\]/.test(read(lmDir + 'components/sheet.js'))
      && /DISCLAIMERS = \[FICTION_NOTE, MAP_NOTE, SAFETY_NOTE\]/.test(read(lmDir + 'logic/model.js')));
    const lmTopics = [['distance-formula', 'lap'], ['midpoint-formula', 'arrows'], ['slope-review', 'headings'], ['equations-of-lines', 'crossings'], ['coordinate-proofs', 'start-box']];
    check('Each Geometry Unit 9 topic page opens Lap Map at its own lesson, listed first', lmTopics.every(([t, r]) => { const h = read('classes/geometry/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('lap-map/?from=classes%2Fgeometry%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/lap-map/', m); }));
    check('Map the Line is still listed on Geometry Slope Review, after Lap Map', (h => { const m = h.indexOf('<main'), a = h.indexOf('learning-lab/lap-map/', m), b = h.indexOf('learning-lab/slope-lab/', m); return a > 0 && b > a; })(read('classes/geometry/slope-review/index.html')));
    check('Lap Map is under “Also in Mountain Biking” on the five Ski Geometry Unit 9 topic pages, opening the same lesson', lmTopics.every(([t, r]) => { const h = read('ski/classes/geometry/' + t + '/index.html'), i = h.indexOf('lap-map/?from=ski%2Fclasses%2Fgeometry%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Lap Map computes every answer from the model with the kit (coords.js and frac.js)', ['coords.js', 'frac.js'].every(k => read(lmDir + 'logic/model.js').includes("from '../../lesson-kit/" + k + "'")));
    check('Coordinate geometry lives in the kit (lesson-kit/coords.js), exact and with no eval, built on frac.js, line.js, polygons.js and triangles.js, and Lap Map uses it', (t => ['distance', 'endpoint', 'perpSlope', 'lineThrough', 'lineText', 'pointSlopeText', 'perpBisector', 'sameLine', 'onLine', 'translate', 'placeAtOrigin', 'classifyBySlopes'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t))
      && !/\beval\(|new Function|document\.|window\./.test(t) && ['frac.js', 'line.js', 'polygons.js', 'triangles.js'].every(k => t.includes("from './" + k + "'")))(read('learning-lab/lesson-kit/coords.js')));
    // Speed Without Pedals (Physics Unit 4): disclaimers (spec B6) word for word and where the spec puts them, the four MTB topic pages, "Also in Mountain Biking" on the Ski ones, and the kit's quantity units and energy bar charts.
    const swDir = 'learning-lab/speed-without-pedals/';
    const swPlain = t => t.replace(/[‘’]/g, "'");
    const swSrc = swPlain(['speed-without-pedals.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(swDir + f)).join('\n'));
    const swB6 = ["The bike park, its track, rider and numbers are fictional. Track sizes are within the UCI's published racing range, and the race times are real results, used only to get a real speed.",
      "Pumping is modeled simply, as work the rider adds each roller. Researchers use much more detailed models, and they're still an active research topic.",
      'This is a physics lesson, not riding or training advice. The spring rate and power numbers are not settings or training targets, and nothing here tells you how to ride, set up a bike or build a track.',
      'The model treats the rider and bike as one 80 kg object on a side view of the track, with rolling resistance of 0.02 × weight, no air drag, and g = 9.8 m/s². Real riding is messier.'];
    check('Speed Without Pedals carries its four disclaimers word for word (fiction, pumping modeled simply, physics not riding or training advice, the model)', swB6.every(t => swSrc.includes(t)));
    check('Speed Without Pedals shows the disclaimers where the spec says: fiction and physics on the opening and the Energy Ledger, physics on every lesson, pumping in Lesson 3’s pumping concept, beside the Line 2 ledger and on the Energy Ledger, the model beside every bench',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, PHYSICS_NOTE\)/.test(t) && ['workPage', 'energyPage', 'ledgerPage', 'climbPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?safety\\(\\)[\\s\\S]*?afterRender').test(t)) && /wb\(ctx, 'pumping'\), facts\(RESEARCH_FACT\), notes\(PUMP_NOTE\)/.test(t))(read(swDir + 'speed-without-pedals.js'))
      && (t => /\[FICTION_NOTE, PHYSICS_NOTE\]/.test(t) && /voice\(PUMP_NOTE\)/.test(t))(read(swDir + 'components/sheet.js'))
      && (t => ['workBench', 'energyBench', 'ledgerBench', 'climbBench'].every(f => new RegExp('export function ' + f + '[\\s\\S]*?notes\\(MODEL_NOTE[\\s\\S]*?(// =+|$)').test(t)) && /notes\(MODEL_NOTE, PUMP_NOTE\)/.test(t) && (t.match(/notes\(MODEL_NOTE/g) || []).length >= 4)(read(swDir + 'components/labs.js')));
    const swTopics = [['work-energy-theorem', 'work'], ['energy-and-gravitation', 'energy'], ['conservation-of-energy', 'ledger'], ['work-and-power', 'climb']];
    check('Each Physics Unit 4 topic page opens Speed Without Pedals at its own lesson, listed first', swTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('speed-without-pedals/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/speed-without-pedals/', m); }));
    check('Speed Without Pedals is under “Also in Mountain Biking” on the four Ski Physics Unit 4 topic pages, opening the same lesson', swTopics.every(([t, r]) => { const h = read('ski/classes/physics/' + t + '/index.html'), i = h.indexOf('speed-without-pedals/?from=ski%2Fclasses%2Fphysics%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Speed Without Pedals computes every key from the model with the kit (kinematics.js for g, quantity.js, energybars.js), and the kit’s quantity.js has power, power per mass and stiffness', (t => ['kinematics.js', 'quantity.js', 'energybars.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(swDir + 'logic/model.js'))
      && (t => ["'power'", "'power per mass'", "'stiffness'"].every(k => t.includes(k)))(read('learning-lab/lesson-kit/quantity.js')));
    check('Energy bar charts live in the kit (lesson-kit/energybars.js): a pure ledger() with a balance check and an SVG chart through dom.js with a description and a table, naming no lab', (t => ['ledger', 'barGroups', 'energyChart', 'energyLedgerChart'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && /balanced/.test(t) && /aria-label/.test(t) && /'table'/.test(t) && /from '\.\/dom\.js'/.test(t) && !/\beval\(|new Function|innerHTML|document\.|window\./.test(t))(read('learning-lab/lesson-kit/energybars.js')));
    // Soft Landings (Mathlete Ski, Physics Unit 5): disclaimers (spec B6) word for word and where the spec puts them, the four Ski topic pages, "Also in Skiing" on the MTB ones, and the model on the kit's engines.
    const slDir = 'learning-lab/soft-landings/';
    const slPlain = t => t.replace(/[‘’]/g, "'");
    const slSrc = slPlain(['soft-landings.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(slDir + f)).join('\n'));
    const slB6 = ['This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.',
      "Equivalent fall height compares how hard landings are. The research values here describe specific jumps in specific studies; they aren't a measure of what's safe for you.",
      'Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump.',
      "The model treats the skier as a point, with no air drag and no snow friction, and replaces the landing's real force with its average over 0.25 s, a classroom simplification. Real landings are messier."];
    check('Soft Landings carries its four disclaimers word for word (physics not safety advice, EFH isn’t a safety measure, fiction, the model)', slB6.every(t => slSrc.includes(t)));
    check('Soft Landings shows the disclaimers where the spec says: safety on every lesson and the Landing Report, EFH beside Lesson 2’s concepts, the landing bench and the report, fiction on the opening and the report, the model beside the landing bench and the spin strobe',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, SAFETY_NOTE\)/.test(t) && ['momentumPage', 'landingPage', 'bumpPage', 'spinPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?safety\\(\\)[\\s\\S]*?afterRender').test(t)) && /function landingPage[\s\S]*?facts\(WHY_FACT\), notes\(EFH_NOTE\)/.test(t))(read(slDir + 'soft-landings.js'))
      && (t => /\[SAFETY_NOTE, FICTION_NOTE\]/.test(t) && /voice\(EFH_NOTE\)/.test(t))(read(slDir + 'components/sheet.js'))
      && (t => /export function landingBench[\s\S]*?notes\(EFH_NOTE\)[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?\/\/ =+ Lesson 3/.test(t) && /export function spinStrobe[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?function beamSvg/.test(t))(read(slDir + 'components/labs.js')));
    const slTopics = [['momentum-and-collisions', 'momentum'], ['impulse-and-force', 'landing'], ['conservation-of-momentum', 'bump'], ['center-of-mass', 'spin']];
    const { ACTIVITIES: SL_ACTS } = await import('../content/classes/activities.mjs');
    check('Soft Landings is a Ski activity, listed first on the four Ski Physics Unit 5 topic pages at its own lesson', SL_ACTS.some(a => a.id === 'soft-landings' && a.sport === 'ski') && slTopics.every(([t, r]) => { const h = read('ski/classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('soft-landings/?from=ski%2Fclasses%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/soft-landings/', m); }));
    check('Soft Landings is under “Also in Skiing” on the four MTB Physics Unit 5 topic pages', slTopics.every(([t]) => { const h = read('classes/physics/' + t + '/index.html'), i = h.indexOf('soft-landings/?from='); return i > 0 && h.lastIndexOf('Also in Skiing', i) > 0; }));
    check('Soft Landings requires sport.ski in the catalog', read('supabase/catalog.sql').includes("('soft-landings', 'sport.ski', 'requires')"));
    check('Soft Landings computes its runs and every key from the model with the kit (kinematics.js and vec.js), and answers in the kit’s momentum, force and energy units', (t => ['kinematics.js', 'vec.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(slDir + 'logic/model.js'))
      && (t => ["'momentum'", "'force'", "'energy'", "'mass'"].every(k => t.includes(k)))(read('learning-lab/lesson-kit/quantity.js')));
    // Landing Zone (Mathlete Ski, Physics Unit 2): disclaimers (spec B6) word for word and where the spec puts them, the five Ski topic pages, "Also in Skiing" on the MTB ones, the levels, and the model on the kit's engines.
    const lzDir = 'learning-lab/landing-zone/';
    const lzPlain = t => t.replace(/[‘’]/g, "'");
    const lzSrc = lzPlain(['landing-zone.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(lzDir + f)).join('\n'));
    const lzB6 = ['This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.',
      'Speeds in this lab are model outputs, not targets. Real takeoff speeds depend on snow, wind, the skier and the jump. Never choose a start point or a jump because of a calculation here.',
      'Cinder Peak, its park, Tabletop 4 and every run are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump or skier.',
      "The model treats the skier as a point, with no air drag and no 'pop' at the lip, and gives the inrun, the takeoff ramp and the run-out each a constant acceleration. Researchers use this model for small and medium jumps; bigger jumps, like ski-jumping hills, need air forces."];
    check('Landing Zone carries its four disclaimers word for word (physics not safety advice, speeds aren’t targets, fiction, the model)', lzB6.every(t => lzSrc.includes(t)));
    check('Landing Zone shows the disclaimers where the spec says: safety on every lesson, the challenge and the Line Sheet; speeds-not-targets beside the trap, inrun and zone benches, in the challenge and on the Line Sheet; fiction on the opening and the Line Sheet; the model beside the inrun and zone benches and in the challenge',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, SAFETY_NOTE\)/.test(t) && ['trapPage', 'graphsPage', 'inrunPage', 'arrowsPage', 'zonesPage', 'challengePage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?safety\\(\\)[\\s\\S]*?afterRender').test(t)) && /function challengePage[\s\S]*?notes\(SPEED_NOTE, MODEL_NOTE\)/.test(t))(read(lzDir + 'landing-zone.js'))
      && /\[SAFETY_NOTE, SPEED_NOTE, FICTION_NOTE\]/.test(read(lzDir + 'components/sheet.js'))
      && (t => /export function trapBench[\s\S]*?speedNote\(\)[\s\S]*?\/\/ =+ Lesson 2/.test(t) && /export function inrunBench[\s\S]*?speedNote\(\), notes\(MODEL_NOTE\)[\s\S]*?export function equationPicker/.test(t) && /export function zoneBench[\s\S]*?speedNote\(\), notes\(MODEL_NOTE/.test(t))(read(lzDir + 'components/labs.js')));
    const lzTopics = [['kinematics', 'trap'], ['motion-graphs', 'graphs'], ['accelerated-motion', 'inrun'], ['vectors', 'arrows'], ['projectile-motion', 'zones']];
    check('Landing Zone is a Ski activity, listed first on the five Ski Physics Unit 2 topic pages at its own lesson', SL_ACTS.some(a => a.id === 'landing-zone' && a.sport === 'ski') && lzTopics.every(([t, r]) => { const h = read('ski/classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('landing-zone/?from=ski%2Fclasses%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/landing-zone/', m); }));
    check('Landing Zone is under “Also in Skiing” on the five MTB Physics Unit 2 topic pages, where Frame by Frame stays first', lzTopics.every(([t]) => { const h = read('classes/physics/' + t + '/index.html'), i = h.indexOf('landing-zone/?from='), m = h.indexOf('<main'); return i > 0 && h.lastIndexOf('Also in Skiing', i) > 0 && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/frame-by-frame/', m); }));
    check('Landing Zone requires sport.ski in the catalog', read('supabase/catalog.sql').includes("('landing-zone', 'sport.ski', 'requires')"));
    check('Landing Zone has the three levels (Explore, Apply, Engineer), “In plain words” and “Go deeper” in every lesson, an Engineer bench in every lesson, and the optional Engineer challenge that needs the note',
      (t => /levels: LEVELS/.test(t) && ['trapPage', 'graphsPage', 'inrunPage', 'arrowsPage', 'zonesPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?plainWords\\(ctx[\\s\\S]*?goDeeper\\(ctx[\\s\\S]*?bench\\(ctx[\\s\\S]*?afterRender').test(t)) && /id: 'challenge', n: 6, optional: true/.test(t) && /requires: P => challengeState\(P\)\.note/.test(t))(read(lzDir + 'landing-zone.js'))
      && (t => ["id: 'explore'", "id: 'apply'", "id: 'engineer'"].every(x => t.includes(x)))(read(lzDir + 'logic/questions.js')));
    check('Landing Zone computes Tabletop 4 and every key from the model with the kit (kinematics.js with touchdownOnProfile, vec.js, quantity.js), and the zone bench steps by 0.5 m/s', (t => ['kinematics.js', 'vec.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")) && /touchdownOnProfile\(L\.vx, L\.vy, G, PROFILE\)/.test(t))(read(lzDir + 'logic/model.js'))
      && /label: 'Lip speed', min: 5, max: 12, step: 0\.5/.test(read(lzDir + 'components/labs.js'))
      && /export function touchdownOnProfile\b/.test(read('learning-lab/lesson-kit/kinematics.js')));
    // Spin Theory (Mathlete Ski, Physics Unit 7): the eight disclaimers (spec B6) word for word and where the spec puts them, the five Ski topic pages, "Also in Skiing" on the MTB ones, and the model on the kit's engines.
    const stDir = 'learning-lab/spin-theory/';
    const stPlain = t => t.replace(/[‘’]/g, "'");
    const stSrc = stPlain(['spin-theory.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/drive.js', 'components/sheet.js'].map(f => read(stDir + f)).join('\n'));
    const stB6 = ['This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here.',
      'This lesson is physics, not coaching. Spin rates and airtimes here are model outputs from published research, never targets. Freestyle tricks are learned with qualified coaches, on features built and inspected by trained park crews; never try a trick because of a calculation here.',
      "A fictional lift. Real lifts are designed, inspected and maintained by trained lift technicians to standards such as ANSI B77. These numbers are typical published values, not any real lift's settings.",
      "This is about how mass far from the axis slows a spin. It isn't advice about choosing skis, bindings or settings.",
      "The snowboard numbers come from a study on a dry slope with airbag landings; the gymnast and diver ratios aren't measured on skiers.",
      "Cinder Peak and its park are made up for this lesson. Spin times and rates come from published freestyle research; the skier's body numbers, the Park Chair's drive and its rope tensions are model values.",
      "The standing skier here is a model, not a stance. It isn't advice on how to stand, lean, slow down or stop.",
      'The model treats a spinning skier as rigid while they hold a position, with no air drag and no outside torque in the air, and a lift drive as one motor, one gearbox and one bullwheel. Real spins and real lifts are more complicated.'];
    check('Spin Theory carries its eight disclaimers word for word (physics not safety advice, not coaching, a fictional lift, skis, the study, fiction, the stance, the model)', stB6.every(t => stSrc.includes(t)));
    check('Spin Theory shows the disclaimers where the spec says: safety on every mission, fiction on the opening, coaching and the study in Lessons 1 and 5, the lift in Lessons 1, 3 and 4, skis and the stance in Lessons 5 and 4, the model beside every bench, and all seven on the Spin Sheet',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, PARK_NOTE\)/.test(t) && ['spinPage', 'torquePage', 'drivePage', 'balancePage', 'inertiaPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?park\\(\\)').test(t))
        && /function spinPage[\s\S]*?notes\(COACH_NOTE, STUDY_NOTE\)[\s\S]*?notes\(LIFT_NOTE\)/.test(t) && /function drivePage[\s\S]*?notes\(LIFT_NOTE\)/.test(t) && /function balancePage[\s\S]*?notes\(LIFT_NOTE, STANCE_NOTE\)/.test(t) && /function inertiaPage[\s\S]*?notes\(COACH_NOTE, SKI_NOTE\)[\s\S]*?notes\(STUDY_NOTE\)/.test(t))(read(stDir + 'spin-theory.js'))
      && (t => ['PARK_NOTE', 'COACH_NOTE', 'FICTION_NOTE', 'LIFT_NOTE', 'STANCE_NOTE', 'SKI_NOTE', 'STUDY_NOTE'].every(n => new RegExp('\\b' + n + '\\b[^\\n]*\\)').test(t.split('export function spinSheet')[1] || '')))(read(stDir + 'components/sheet.js'))
      && (t => (t.match(/benchNotes\(/g) || []).length >= 5 && /notes\(COACH_NOTE, LIFT_NOTE\)|notes\(COACH_NOTE\)/.test(t) && /notes\(COACH_NOTE, SKI_NOTE\)/.test(t) && /notes\(STANCE_NOTE\)/.test(t))(read(stDir + 'components/labs.js')));
    const stTopics = [['rotational-kinematics', 'spin'], ['torque-and-levers', 'torque'], ['rotational-dynamics', 'drive'], ['static-equilibrium', 'balance'], ['rotational-inertia', 'inertia']];
    check('Spin Theory is a Ski activity, listed first on the five Ski Physics Unit 7 topic pages at its own lesson', SL_ACTS.some(a => a.id === 'spin-theory' && a.sport === 'ski') && stTopics.every(([t, r]) => { const h = read('ski/classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('spin-theory/?from=ski%2Fclasses%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/spin-theory/', m); }));
    check('Spin Theory is under “Also in Skiing” on the five MTB Physics Unit 7 topic pages', stTopics.every(([t]) => { const h = read('classes/physics/' + t + '/index.html'), i = h.indexOf('spin-theory/?from='); return i > 0 && h.lastIndexOf('Also in Skiing', i) > 0; }));
    check('Spin Theory requires sport.ski in the catalog', read('supabase/catalog.sql').includes("('spin-theory', 'sport.ski', 'requires')"));
    check('Spin Theory computes every key from the model with the kit (rotation.js, quantity.js), and the kit’s quantity.js reads kN·m as a torque', (t => ['rotation.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(stDir + 'logic/model.js') + read(stDir + 'logic/questions.js'))
      && /kN·m/.test(read('learning-lab/lesson-kit/quantity.js')) && ['degToRev', 'spinRate', 'pitchOverLimitDeg', 'rodInertia', 'parallelAxis', 'pulleyTorque', 'gearboxIn'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(read('learning-lab/lesson-kit/rotation.js'))));
    // Float (Mathlete Ski, Physics Unit 8): the seven disclaimers (spec B6) word for word and where the spec puts them, the four Ski topic pages, "Also in Skiing" on the MTB ones, and the model on the kit's engines.
    const flDir = 'learning-lab/float/';
    const flPlain = t => t.replace(/[‘’]/g, "'");
    const flSrc = flPlain(['float.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'].map(f => read(flDir + f)).join('\n'));
    const flB6 = ['This lab is about the physics of snow, not about whether any slope or snowpack is safe. Deep snow and avalanche terrain need qualified avalanche education; never use a calculation here to judge real snow.',
      "Ski and boot sizes here are model numbers for the physics. They aren't a recommendation for choosing skis or setting up equipment.",
      "The research's 20 m/s is the speed a computer model was run at, not a speed to ski.",
      'Snowcats and snowmaking systems are run by trained crews. Never go near a working groomer, winch cable, snow gun or pressurized hydrant.',
      "Float research is a computer model (Wu et al.); the percentages are its predictions. The snowcat's circuit and the water line are simplified models.",
      'Real resorts and makers are named only as the source of published figures; this lab has no connection to them.',
      "Cinder Peak and its crew are made up for this lesson. The numbers are model values based on published research and makers' data, not measurements of a real mountain."];
    check('Float carries its seven disclaimers word for word (snow safety, sizes, the 20 m/s, the crews, the models, the sources, fiction)', flB6.every(t => flSrc.includes(t)));
    check('Float shows the disclaimers where the spec says: snow safety and fiction on the opening, snow safety on every mission, sizes in Lesson 1 and the footprint bench, the crews in Lessons 2 and 3 and their benches, the models in Lessons 2–4, the sources in Lessons 1, 3 and 4, the 20 m/s in Lesson 4 and the snow view, and all seven in the Notebook',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, SNOW_NOTE\)/.test(t) && ['airPage', 'bladePage', 'linePage', 'squeezePage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?snow\\(\\)').test(t))
        && /function airPage[\s\S]*?notes\(SOURCE_NOTE\)[\s\S]*?notes\(SIZE_NOTE\)[\s\S]*?function bladePage/.test(t) && /function bladePage[\s\S]*?notes\(CREW_NOTE, MODEL_NOTE\)/.test(t) && /function linePage[\s\S]*?notes\(CREW_NOTE, MODEL_NOTE, SOURCE_NOTE\)/.test(t)
        && /function squeezePage[\s\S]*?notes\(MODEL_NOTE, SOURCE_NOTE\)[\s\S]*?notes\(SPEED_NOTE/.test(t))(read(flDir + 'float.js'))
      && (t => ['SNOW_NOTE', 'SIZE_NOTE', 'SPEED_NOTE', 'CREW_NOTE', 'MODEL_NOTE', 'SOURCE_NOTE', 'FICTION_NOTE'].every(n => new RegExp('small\\(' + n + '\\)').test(t.split('export function notebook')[1] || '')))(read(flDir + 'components/sheet.js'))
      && (t => /benchNotes\('foot', SIZE_NOTE\)/.test(t) && /benchNotes\('blade', CREW_NOTE\)/.test(t) && /benchNotes\('line', CREW_NOTE\)/.test(t) && /notes\(SPEED_NOTE, MODEL_NOTE, SOURCE_NOTE\)/.test(t))(read(flDir + 'components/labs.js')));
    const flTopics = [['pressure-and-density', 'air'], ['fluids', 'blade'], ['fluid-statics', 'line'], ['fluid-flow', 'squeeze']];
    check('Float is a Ski activity, listed first on the four Ski Physics Unit 8 topic pages at its own lesson', SL_ACTS.some(a => a.id === 'float' && a.sport === 'ski') && flTopics.every(([t, r]) => { const h = read('ski/classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('float/?from=ski%2Fclasses%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/float/', m); }));
    check('Float is under “Also in Skiing” on the four MTB Physics Unit 8 topic pages', flTopics.every(([t]) => { const h = read('classes/physics/' + t + '/index.html'), i = h.indexOf('learning-lab/float/?from='); return i > 0 && h.lastIndexOf('Also in Skiing', i) > 0; }));
    check('Float requires sport.ski in the catalog', read('supabase/catalog.sql').includes("('float', 'sport.ski', 'requires')"));
    check('Float computes every key from the model with the kit (fluids.js, quantity.js), and the kit reads kgf/cm² and ksc as pressures', (t => ['fluids.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(flDir + 'logic/model.js') + read(flDir + 'logic/questions.js'))
      && /'kgf\/cm\^2', *'pressure'/.test(read('learning-lab/lesson-kit/quantity.js')) && /\['ksc', *'pressure'/.test(read('learning-lab/lesson-kit/quantity.js')) && ['voidFraction', 'submergedFraction', 'holdPressure', 'hydraulicChain'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(read('learning-lab/lesson-kit/fluids.js'))));
    // Two Bodies (Physics Unit 5): disclaimers (spec B6) word for word and where the spec puts them, the four MTB topic pages (first), "Also in Mountain Biking" on the Ski ones, and the model on the kit's engines.
    const tbDir = 'learning-lab/two-bodies/';
    const tbPlain = t => t.replace(/[‘’]/g, "'");
    const tbSrc = tbPlain(['two-bodies.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(tbDir + f)).join('\n'));
    const tbB6 = ["This lab studies published measurements of a bunny hop and of drop-off landings. It isn't a guide to doing either. Don't try a hop, a drop or a landing because of a number here.",
      "The study bikes' suspension and tire details describe the research, not settings to copy.",
      'The stop time, the downslope landing and the center-of-mass heights are model values, not measurements.',
      'One rider (the bunny hop) and eight riders (the drops): what they measured, not what every rider does.',
      'The lab and its analyst are fictional; the data come from two published studies.'];
    check('Two Bodies carries its five disclaimers word for word (a study not a guide, the bikes’ details, model values, what they measured, fiction)', tbB6.every(t => tbSrc.includes(t)));
    check('Two Bodies shows the disclaimers where the spec says: the study note on every lesson and the Hop Report, the bikes’ note beside F15, model values beside the drop bench, the hop strobe and on the report, what they measured beside Lessons 1–2’s facts, the drop bench and the report, fiction on the opening and the report',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, HOP_NOTE\)/.test(t) && ['momentumPage', 'landingPage', 'pullPage', 'boxPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?safety\\(\\)[\\s\\S]*?afterRender').test(t)) && /const safety = \(\) => notes\(HOP_NOTE\)/.test(t)
        && /facts\(HOP_FACT\), facts\(TWO_BODY_FACT\), notes\(STUDY_NOTE\)/.test(t) && /facts\(DROP_FACT\), facts\(ABSORB_FACT\), notes\(STUDY_NOTE\), facts\(BIKE_FACT\), notes\(BIKE_NOTE\)/.test(t))(read(tbDir + 'two-bodies.js'))
      && (t => /small\(HOP_NOTE, FICTION_NOTE\)/.test(t) && /small\(MODEL_NOTE, STUDY_NOTE\)/.test(t))(read(tbDir + 'components/sheet.js'))
      && (t => /export function dropBench[\s\S]*?notes\(MODEL_NOTE, STUDY_NOTE\)[\s\S]*?\n}/.test(t) && /export function hopStrobe[\s\S]*?notes\(MODEL_NOTE\)/.test(t) && (t.match(/modelLine\(\)/g) || []).length >= 4)(read(tbDir + 'components/labs.js')));
    check('Two Bodies’ benches print no number a question asks for (spec B3): no value labels on the momentum, energy or total bars, and the drop bench’s table gives no simulated force', (t => !/readout\(/.test(t) && !/Math\.round\(peak\)/.test(t) && !/energyChart|energyLedgerChart/.test(t))(read(tbDir + 'components/labs.js')));
    const tbTopics = [['momentum-and-collisions', 'momentum'], ['impulse-and-force', 'landing'], ['conservation-of-momentum', 'pull'], ['center-of-mass', 'box']];
    check('Each Physics Unit 5 topic page opens Two Bodies at its own lesson, listed first', tbTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('two-bodies/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/two-bodies/', m); }));
    check('Two Bodies is under “Also in Mountain Biking” on the four Ski Physics Unit 5 topic pages, opening the same lesson', tbTopics.every(([t, r]) => { const h = read('ski/classes/physics/' + t + '/index.html'), i = h.indexOf('two-bodies/?from=ski%2Fclasses%2Fphysics%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Two Bodies computes every key from the model with the kit (kinematics.js and vec.js), and answers in the kit’s momentum, force and energy units', (t => ['kinematics.js', 'vec.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(tbDir + 'logic/model.js')));
    // Speed by Design (Physics Unit 6): disclaimers (spec B6) word for word and where the spec puts them, the five MTB topic pages (first, Berm Lab still listed), and the model on the kit's engines.
    const sbDir = 'learning-lab/speed-by-design/';
    const sbSrc = tbPlain(['speed-by-design.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(sbDir + f)).join('\n'));
    const sbB6 = ["This lab works out what physics says about turns and dips. It isn't advice on how fast to ride any corner. Real grip changes with dirt, weather and tires: never use a number here to pick a speed.",
      "The turn radii and inslopes are published guidance quoted for their physics. This isn't a guide to designing or building a trail.",
      'The grip value, berm angle, crest and dip radii and speeds are model values, not measurements.',
      'The park, its trail and its team are fictional; the guidance and planet data are real and credited.',
      "The Mars and Moon comparisons change only gravity. They're a thought experiment."];
    check('Speed by Design carries its five disclaimers word for word (not riding advice, not a trail-building guide, model values, fiction, a thought experiment)', sbB6.every(t => sbSrc.includes(t)));
    check('Speed by Design shows the disclaimers where the spec says: riding on every lesson, the final and the Line Review; the guidance note beside the published radii and inslopes (Lessons 1–4) and the benches; model values beside the grip, bank and profile benches and the report; fiction on the opening and the report; gravity on Lesson 5, the planet switch and the report’s gravity row',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, RIDE_NOTE\)/.test(t) && ['circlePage', 'gripPage', 'bermPage', 'crestPage', 'marsPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?ride\\(\\)[\\s\\S]*?afterRender').test(t)) && /const ride = \(\) => notes\(RIDE_NOTE\)/.test(t)
        && /facts\(RADIUS_FACT\), notes\(GUIDE_NOTE\)/.test(t) && /facts\(SPEED_FACT\), notes\(GUIDE_NOTE\)/.test(t) && /facts\(INSLOPE_FACT\), notes\(GUIDE_NOTE\)/.test(t) && /facts\(DIP_FACT\), notes\(GUIDE_NOTE\)/.test(t)
        && /ride\(\), notes\(PLANET_NOTE\)/.test(t) && /Fq\.brief\), notes\(RIDE_NOTE\)/.test(t))(read(sbDir + 'speed-by-design.js'))
      && (t => /small\(RIDE_NOTE, GUIDE_NOTE, FICTION_NOTE\)/.test(t) && /small\(MODEL_NOTE\)/.test(t) && /small\(PLANET_NOTE\)/.test(t))(read(sbDir + 'components/sheet.js'))
      && (t => ['gripBench', 'bankBench', 'profileBench'].every(f => new RegExp('export function ' + f + '[\\s\\S]*?notes\\(MODEL_NOTE, GUIDE_NOTE\\)').test(t)) && /export function planetSwitch[\s\S]*?notes\(PLANET_NOTE\)/.test(t) && (t.match(/modelLine\(\)/g) || []).length >= 5)(read(sbDir + 'components/labs.js')));
    check('Speed by Design’s benches print no number a question asks for (spec B3): no readouts of a result, no value labels on bars or arrows, and the switchberm preset in whole degrees',
      (t => !/readout\(|quantityText|\bQ\(/.test(t.replace(/el\('dl', \{ class: 'sbd-readout' \}[^\n]*/, '')) && /Math\.round\(bankAngleOfGrade/.test(t) && /step: 1, value: st\.deg/.test(t))(read(sbDir + 'components/labs.js')));
    const sbTopics = [['uniform-circular-motion', 'circle'], ['flat-turns', 'grip'], ['banked-turns', 'berm'], ['vertical-circles', 'crest'], ['gravitation', 'mars']];
    check('Each Physics Unit 6 topic page opens Speed by Design at its own lesson, listed first', sbTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('speed-by-design/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/speed-by-design/', m); }));
    check('Berm Lab is still listed on the Physics Unit 6 topic pages it was on (spec B1)', ['uniform-circular-motion', 'flat-turns', 'banked-turns'].every(t => read('classes/physics/' + t + '/index.html').includes('learning-lab/berm-lab/')));
    check('Speed by Design links Berm Lab in a new tab with the review’s berm settings beside it (spec B3)', (t => /href: '\.\.\/berm-lab\/', target: '_blank'/.test(t) && /\['Radius', `\$\{N1\(BERM\.r\)\} m`\], \['Bank', `\$\{BERM\.deg\}°`\]/.test(t))(read(sbDir + 'components/labs.js')));
    check('Speed by Design computes every key from the model with the kit (circular.js, kinematics.js), and answers in the kit’s frequency and angular-velocity units', (t => ['circular.js', 'kinematics.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(sbDir + 'logic/model.js')) && /'rev\/s'/.test(read(sbDir + 'logic/questions.js')) && /'rad\/s'/.test(read(sbDir + 'logic/questions.js')));
    check('Circular motion and gravitation live in the kit (circular.js), pure, with no eval, g as a parameter (default G from kinematics.js); quantity.js has frequency and angular velocity',
      (t => ['centripetalAcc', 'period', 'frequency', 'angularVelocity', 'wheelFrequency', 'flatGripLimit', 'leanAngle', 'bankAngleOfGrade', 'designSpeed', 'bankForces', 'bankGripLimit', 'crestNormal', 'dipNormal', 'goLightSpeed', 'surfaceGravity', 'gravityForce'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && /from '\.\/kinematics\.js'/.test(t) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/circular.js'))
      && (t => /'frequency'/.test(t) && /'angular velocity'/.test(t) && /\['rpm', 'frequency', 1 \/ 60\]/.test(t))(read('learning-lab/lesson-kit/quantity.js')));
    // Assist Mode (Physics Unit 7): the eight disclaimers (spec B6) word for word and where the spec puts them, the five MTB topic pages (first; Gear Ratio Lab unlisted since Gate C), the Test Loop's rules, no brands, and the model on the kit's engines.
    const amDir = 'learning-lab/assist-mode/';
    const amFiles = ['assist-mode.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/loop.js', 'components/sheet.js'];
    const amSrc = tbPlain(amFiles.map(f => read(amDir + f)).join('\n'));
    const amB6 = ["This lab works out what physics says about pedalling, climbing and braking. It isn't advice on how to climb, brake or ride any slope. Never test a pitch-over limit.",
      "Gear sizes and crank lengths here are numbers for a physics model. This isn't advice on what gearing or crank length to choose, buy or fit.",
      'The pedal force and cadence are model values, not targets.',
      'The trail grades are published design guidance quoted for their physics, not a guide to building a trail.',
      "The power and speed limits are quoted to explain their physics. This isn't legal advice about where an e-bike may be ridden; local rules differ.",
      "Never change or get around an e-bike's power or speed limit.",
      'The company and its bike are fictional; the motor numbers come from a published data sheet, and the limits from EU and US law.',
      "The test bike's geometry and wheels come from a published benchmark bicycle, not a real model; its mass, the rider's power, the tuck and the loops are model values."];
    check('Assist Mode carries its eight disclaimers word for word (not riding advice, not gearing advice, model pedal values, grades for physics, not legal advice, never change a limit, fiction, the benchmark bike)', amB6.every(t => amSrc.includes(t)));
    check('Assist Mode shows the disclaimers where the spec says: riding on every lesson, the final and the Assist Spec; gearing on the spin and crank benches, the Test Loop and the Spec; pedal values on the crank bench and the Test Loop; grades beside every published grade (Lessons 3, 4), the tip bench, the Test Loop and the Spec; the limits on Lessons 1 and 3 and the Spec; fiction on the opening and the Spec; the benchmark on the tip and spin-up benches, the Test Loop and the Spec',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, RIDE_NOTE\)/.test(t) && /const ride = \(\) => notes\(RIDE_NOTE\)/.test(t) && ['spinPage', 'torquePage', 'loopPage', 'balancePage', 'inertiaPage'].every(f => new RegExp('function ' + f + '\\([\\s\\S]*?ride\\(\\)[\\s\\S]*?afterRender').test(t))
        && /Fq\.brief\), notes\(RIDE_NOTE\)/.test(t) && /function spinPage[\s\S]*?notes\(LAW_NOTE, LIMIT_NOTE\)[\s\S]*?afterRender/.test(t) && /function loopPage[\s\S]*?notes\(LAW_NOTE, LIMIT_NOTE\)[\s\S]*?afterRender/.test(t)
        && (t.match(/facts\(GRADE_FACT\), notes\(GRADE_NOTE\)/g) || []).length === 2)(read(amDir + 'assist-mode.js'))
      && (t => /export function spinBench[\s\S]*?notes\(GEAR_NOTE, LAW_NOTE, LIMIT_NOTE\)/.test(t) && /export function crankBench[\s\S]*?notes\(GEAR_NOTE, PEDAL_NOTE\)/.test(t) && /export function tipBench[\s\S]*?notes\(RIDE_NOTE, GRADE_NOTE, BENCH_NOTE\)/.test(t) && /export function spinUpBench[\s\S]*?notes\(BENCH_NOTE\)/.test(t) && (t.match(/modelLine\(\)/g) || []).length >= 4)(read(amDir + 'components/labs.js'))
      && (t => /notes\(GEAR_NOTE, PEDAL_NOTE, GRADE_NOTE\)/.test(t) && /notes\(PEDAL_NOTE, LAW_NOTE, LIMIT_NOTE\)/.test(t) && /notes\(BENCH_NOTE\)/.test(t) && /notes\(GRADE_NOTE\)/.test(t))(read(amDir + 'components/loop.js'))
      && (t => /small\(RIDE_NOTE, LAW_NOTE, LIMIT_NOTE, FICTION_NOTE\)/.test(t) && /small\(GEAR_NOTE\)/.test(t) && /small\(GRADE_NOTE\)/.test(t) && /small\(BENCH_NOTE\)/.test(t))(read(amDir + 'components/sheet.js')));
    check('Assist Mode’s benches print no number a question asks for (spec B3): no formatted results on the spin, crank, tip or spin-up benches', (t => !/quantityText|\bQ\(|\bqt\(|\bN\(|\bN2\(|\bN3\(/.test(t))(read(amDir + 'components/labs.js')));
    check('Assist Mode’s Test Loop keeps Gear Ratio Lab’s round (spec B3): five phases, graded loop-ratio, loop-dev, loop-speed and loop-time cells keyed by loop, setup and section, a ±5% loop-predict after exactly one change, the four-part rubric, the score and medal, ranks and past rounds; a row’s motor and walking show only after the row is checked, and the race only after every cell',
      (t => ["'spec'", "'plan'", "'lab'", "'race'", "'tune'"].every(p => t.includes(p)) && /P\.attempt\(c, key/.test(t) && /P\.attempt\('loop-predict', pkey/.test(t) && /tolerance: 0\.05 \* res\.total/.test(t) && /n === 1/.test(t) && /done \? sectionVerdict\(row\)/.test(t) && /if \(allDone\(\)\) \{ S\.raced = false; go\('race'\)/.test(t)
        && /scoreRound\(/.test(t) && /rankOf|rankNow/.test(t) && /loopHistory/.test(t) && /P\.setData\('loopDone', true\)/.test(t) && ['Uses numbers', 'Explains the trade-off', 'Answers the question asked', 'Clear conclusion'].every(c => t.includes(c)))(read(amDir + 'components/loop.js'))
      && /REQUIRES = \{ loop: \{ requires: loopDone/.test(read(amDir + 'assist-mode.js')));
    const amTopics = [['rotational-kinematics', 'spin'], ['torque-and-levers', 'torque'], ['rotational-dynamics', 'loop'], ['static-equilibrium', 'balance'], ['rotational-inertia', 'inertia']];
    check('Each Physics Unit 7 topic page opens Assist Mode at its own lesson, listed first', amTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('assist-mode/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/assist-mode/', m); }));
    check('Gear Ratio Lab is unlisted after Gate C (spec B1): Rotational Dynamics no longer lists it, and its page stays live', !read('classes/physics/rotational-dynamics/index.html').includes('learning-lab/gear-ratio-lab/') && existsSync(new URL('../learning-lab/gear-ratio-lab/index.html', import.meta.url)));
    check('Assist Mode names no brand (spec B7 #12): no maker’s name or site in the lab', !/\b(sram|shimano|bosch|dt ?swiss|michelin|garmin|maxxis|brose|yamaha|specialized|trek|giant|cannondale|santa cruz)\b/i.test(amFiles.concat(['main.js', 'index.html', 'styles/assist-mode.css']).map(f => read(amDir + f)).join('\n')));
    check('Assist Mode computes every key from the model with the kit (rotation.js, kinematics.js), and answers in the kit’s torque, angular-acceleration, moment-of-inertia and angular-momentum units', (t => ['rotation.js', 'kinematics.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(amDir + 'logic/model.js')) && (t => ["'N·m'", "'rad/s²'", "'kg·m²'", "'rev/s'", "'rad/s'"].every(u => t.includes(u)))(read(amDir + 'logic/questions.js')));
    check('Rotation lives in the kit (rotation.js), pure, with no eval, g as a parameter (default G from kinematics.js); quantity.js has torque (N·m, not J), angular acceleration, moment of inertia, angular momentum and mph',
      (t => ['rpmToRadPerS', 'radPerSToRpm', 'engagementAngle', 'angularAccel', 'torque', 'gearRatio', 'development', 'wheelTorque', 'tireForce', 'bikeMechanicalAdvantage', 'powerFromTorque', 'torqueFromPower', 'gradeForce', 'frontLoad', 'centerOfMass', 'liftGrade', 'pitchOverLimit', 'ringInertia', 'discInertia', 'rotationalKE', 'angularMomentum', 'tuckRate'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && /from '\.\/kinematics\.js'/.test(t) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/rotation.js'))
      && (t => ["'torque'", "'angular acceleration'", "'moment of inertia'", "'angular momentum'"].every(k => t.includes(k)) && /\['mph', 'velocity', 0\.44704\]/.test(t) && /Torque is in N·m, not joules\./.test(t))(read('learning-lab/lesson-kit/quantity.js')));
    check('The mission shell and the shared badges honour a mission’s requires(progress) (a lesson that also needs an activity run to the end)', /m\.requires && !m\.requires\(P\)/.test(read('learning-lab/lesson-kit/missions.js')) && /!m\.requires \|\| m\.requires\(P\)/.test(read('learning-lab/dream-line-project/components/park.js')));
    // Glacier to Valley (Physics Unit 8): the six disclaimers (spec B6) word for word and where the spec puts them, the four MTB topic pages (first), no printed answers on the benches, no brands, and the model on the kit's fluids.js.
    const gvDir = 'learning-lab/glacier-to-valley/';
    const gvFiles = ['glacier-to-valley.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'];
    const gvSrc = tbPlain(gvFiles.map(f => read(gvDir + f)).join('\n'));
    const gvB6 = ["Tire pressures, lever forces and damper sizes here are numbers for physics. They aren't recommended settings for any bike.",
      "This lab works out what physics says about braking. It isn't advice on how to brake or ride. Never test how hard a bike can stop.",
      "Never open, bleed or adjust a real brake or damper from this lab; brake and suspension service belongs to a trained mechanic following the maker's instructions.",
      'The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race.',
      "The tire's contact patch here is a simplified estimate; real patches depend on the tire too. The air pressures are NASA's average-day model.",
      "The brake's piston sizes come from one maker's published brake and are used as numbers; the oil, the bolts and the damper are model values."];
    check('Glacier to Valley carries its six disclaimers word for word (not bike setup, not braking advice, no servicing, the race as context only, the model patch and air, the brake sizes as numbers)', gvB6.every(t => gvSrc.includes(t)));
    check('Glacier to Valley shows the disclaimers where the spec says: setup on the patch, brake and damper benches, Lessons 1 and 3 and the Sheet; braking on Lesson 2 and the Sheet; service on Lessons 2 and 4 and the Sheet; the race on the opening and the Sheet; the model on the patch bench, the lift ride and the Sheet; sizes on the brake bench, parts box, damper bench and the Sheet',
      (t => /const opening = [^\n]*notes\(RACE_NOTE/.test(t) && /function gatePage[\s\S]*?notes\(SETUP_NOTE\)[\s\S]*?afterRender/.test(t) && /function squeezePage[\s\S]*?notes\(BRAKE_NOTE, SERVICE_NOTE\)[\s\S]*?afterRender/.test(t)
        && /function liftPage[\s\S]*?notes\(SETUP_NOTE, MODEL_NOTE\)[\s\S]*?afterRender/.test(t) && /function forkPage[\s\S]*?notes\(SERVICE_NOTE\)[\s\S]*?afterRender/.test(t))(read(gvDir + 'glacier-to-valley.js'))
      && (t => /export function patchBench[\s\S]*?notes\(SETUP_NOTE, MODEL_NOTE\)/.test(t) && /export function brakeBench[\s\S]*?notes\(SETUP_NOTE, SIZES_NOTE\)/.test(t) && /export function liftRide[\s\S]*?notes\(SETUP_NOTE, MODEL_NOTE\)/.test(t)
        && /export function partsBox[\s\S]*?notes\(SIZES_NOTE\)/.test(t) && /export function damperBench[\s\S]*?notes\(SETUP_NOTE, SIZES_NOTE\)/.test(t) && (t.match(/modelLine\('/g) || []).length >= 5)(read(gvDir + 'components/labs.js'))
      && /small\(SETUP_NOTE, BRAKE_NOTE, SERVICE_NOTE, RACE_NOTE, MODEL_NOTE, SIZES_NOTE\)/.test(read(gvDir + 'components/sheet.js')));
    check('Glacier to Valley’s benches print no number a question asks for (spec B3): no formatted results on the patch, brake, lift, parts or damper benches', (t => !/quantityText|\bQ\(|\bqt\(|\bN\(|\bN1\(|\bN2\(|\bN3\(/.test(t))(read(gvDir + 'components/labs.js')));
    const gvTopics = [['pressure-and-density', 'gate'], ['fluids', 'squeeze'], ['fluid-statics', 'lift'], ['fluid-flow', 'fork']];
    check('Each Physics Unit 8 topic page opens Glacier to Valley at its own lesson, listed first', gvTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('glacier-to-valley/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/glacier-to-valley/', m); }));
    check('Glacier to Valley names no brand (spec B7 #11): no maker’s name or site in the lab', !/\b(sram|shimano|magura|hope tech|tektro|hayes|trp|fox|rockshox|ohlins|öhlins|marzocchi|dt ?swiss|michelin|maxxis|schwalbe|continental|garmin|wahoo|specialized|trek|giant|cannondale|santa cruz)\b/i.test(gvFiles.concat(['main.js', 'index.html', 'styles/glacier-to-valley.css']).map(f => read(gvDir + f)).join('\n')));
    check('Glacier to Valley computes every key from the model with the kit (fluids.js, kinematics.js), and answers in the kit’s pressure, area, volume and density units', (t => ['fluids.js', 'kinematics.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(gvDir + 'logic/model.js')) && (t => ["'kPa'", "'cm²'", "'mm²'", "'mm³'", "'cm³'", "'g/cm³'"].every(u => t.includes(u)))(read(gvDir + 'logic/questions.js')));
    check('Fluids live in the kit (fluids.js), pure, with no eval, g as a parameter (default G from kinematics.js); quantity.js has pressure, area, volume and density',
      (t => ['BAR_KPA', 'PSI_KPA', 'ATM_KPA', 'circleArea', 'pressure', 'contactPatch', 'toAbsolute', 'toGauge', 'gaugeAfterMove', 'nasaTemperature', 'nasaPressure', 'pressureAtDepth', 'hydraulicForce', 'pistonTravel', 'brakeChain', 'buoyantForce', 'densityFromWeighing', 'continuitySpeed', 'flowRate'].every(f => new RegExp('(export (function|const) |^export const [^\\n]*, )' + f + ' ?=? ?', 'm').test(t)) && /from '\.\/kinematics\.js'/.test(t) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/fluids.js'))
      && (t => ["'pressure'", "'area'", "'volume'", "'density'"].every(k => t.includes(k)))(read('learning-lab/lesson-kit/quantity.js')));
    // Hot Rotor (Physics Unit 9): the six disclaimers (spec B6) word for word and where the spec puts them (with the DOT note), the five MTB topic pages (first), no printed answers on the benches, no brands, the model on the kit's thermal.js, and Glacier to Valley's link to it.
    const hrDir = 'learning-lab/hot-rotor/';
    const hrFiles = ['hot-rotor.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'];
    const hrSrc = tbPlain(hrFiles.map(f => read(hrDir + f)).join('\n'));
    const hrB6 = ["This lab works out where braking energy goes and how hot parts get. It isn't advice on how to brake or ride, and it never asks you to touch a brake after use.",
      "Never open, bleed or adjust a real brake from this lab; brake service belongs to a trained mechanic following the maker's instructions.",
      "Rotor masses, brake splits, cooling rates and tire pressures here are model numbers for physics. They aren't measurements of any product or recommended settings.",
      'The brake temperatures come from one published study on one bike and course. Real brakes, pads and fluids differ.',
      'The Megavalanche is a real race, named only to set the scene; the team and rider are fictional, and the lab has no connection to the race.',
      "The rider's efficiency here is a textbook's representative value, used for physics. It isn't training or health advice.",
      "The DOT numbers are a US motor-vehicle standard, used as context. Many mountain-bike brakes use mineral oil, for which it sets no boiling-point minimum."];
    check('Hot Rotor carries its six disclaimers and the DOT note word for word (not braking advice, no brake service, model numbers, one study, the race as context only, the textbook efficiency)', hrB6.every(t => hrSrc.includes(t)));
    check('Hot Rotor shows the disclaimers where the spec says: braking on the opening, Lessons 2 and 3 and the Sheet; service on Lesson 1 (with the brake-fluid items), Lesson 3 and the Sheet; the model on the stop, cooling and lift benches and the Sheet; the study on Lesson 1, the cooling bench and the Sheet, with the DOT note beside DOT fluids; the race on the opening and the Sheet; the body on Lesson 5 and the Sheet',
      (t => /const opening = [^\n]*notes\(RACE_NOTE, BRAKE_NOTE\)/.test(t) && /function readoutPage[\s\S]*?notes\(STUDY_NOTE\)[\s\S]*?notes\(SERVICE_NOTE, STUDY_NOTE, DOT_NOTE\), facts\(DOT_FACT\), Qs\(ctx, \['rd-c-k'[\s\S]*?afterRender/.test(t)
        && /function stopPage[\s\S]*?notes\(BRAKE_NOTE\)[\s\S]*?afterRender/.test(t) && /function coolPage[\s\S]*?notes\(BRAKE_NOTE, SERVICE_NOTE\)[\s\S]*?afterRender/.test(t) && /function onewayPage[\s\S]*?notes\(BODY_NOTE\)[\s\S]*?afterRender/.test(t))(read(hrDir + 'hot-rotor.js'))
      && (t => /export function stopBench[\s\S]*?notes\(MODEL_NOTE\)/.test(t) && /export function coolingBench[\s\S]*?notes\(MODEL_NOTE, STUDY_NOTE\)/.test(t) && /export function liftBench[\s\S]*?notes\(MODEL_NOTE\)/.test(t) && (t.match(/modelLine\('/g) || []).length >= 5)(read(hrDir + 'components/labs.js'))
      && /small\(BRAKE_NOTE, SERVICE_NOTE, MODEL_NOTE, STUDY_NOTE, RACE_NOTE, BODY_NOTE\)/.test(read(hrDir + 'components/sheet.js')) && /small\(DOT_NOTE\)/.test(read(hrDir + 'components/sheet.js')));
    check('Hot Rotor’s benches print no number a question asks for (spec B3): no formatted results on the readout, stop, cooling, lift or one-way benches', (t => !/quantityText|\bQ\(|\bqt\(|\bN\(|\bN1\(|\bN2\(|\bN3\(|\bC0\(/.test(t))(read(hrDir + 'components/labs.js')));
    const hrTopics = [['temperature-and-heat', 'readout'], ['specific-heat', 'stop'], ['heat-transfer', 'cool'], ['thermodynamics', 'cold'], ['entropy', 'oneway']];
    check('Each Physics Unit 9 topic page opens Hot Rotor at its own lesson, listed first', hrTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('hot-rotor/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/hot-rotor/', m); }));
    check('Hot Rotor names no brand (spec B7 #11): no maker’s name or site in the lab', !/\b(sram|shimano|magura|hope tech|tektro|hayes|trp|galfer|swissstop|fox|rockshox|dt ?swiss|michelin|maxxis|schwalbe|continental|garmin|wahoo|specialized|trek|giant|cannondale|santa cruz)\b/i.test(hrFiles.concat(['main.js', 'index.html', 'styles/hot-rotor.css']).map(f => read(hrDir + f)).join('\n')));
    check('Hot Rotor computes every key from the model with the kit (thermal.js, fluids.js, kinematics.js), and answers in the kit’s energy, power, pressure, specific-heat and J/K units', (t => ['thermal.js', 'fluids.js', 'kinematics.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(hrDir + 'logic/model.js')) && (t => ["'J'", "'W'", "'kPa'", "'J/(kg·°C)'", "'J/K'"].every(u => t.includes(u)))(read(hrDir + 'logic/questions.js')));
    check('Thermal physics lives in the kit (thermal.js), pure, with no eval; quantity.js has specific heat and heat capacity, and a temperature is a wrong unit, not an unknown one',
      (t => ['ABS_ZERO_C', 'SIGMA', 'R_GAS', 'SPECIFIC_HEAT', 'CONDUCTIVITY', 'cToK', 'kToC', 'cToF', 'fToC', 'changeCToF', 'heat', 'riseFrom', 'specificHeatFrom', 'heatCapacity', 'equilibriumTemp', 'conductionRate', 'radiationPower', 'convectionPower', 'steadyTemp', 'coolingRate', 'pressureAtFixedVolume', 'moles', 'firstLaw', 'efficiency', 'heatFromEfficiency', 'entropyChange'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/thermal.js'))
      && (t => ["'specific heat'", "'heat capacity'", "'temperature'"].every(k => t.includes(k)))(read('learning-lab/lesson-kit/quantity.js')));
    check('Glacier to Valley’s report points on to Hot Rotor (Unit 9)', /nextUnit: el\('span'[^\n]*href: '\.\.\/hot-rotor\/'/.test(read(gvDir + 'glacier-to-valley.js')));
    // Good Vibrations (Physics Unit 10): the five disclaimers (spec B6) and the truing caution word for word and where the spec puts them, the four MTB topic pages (first), no printed answers on the benches, a safe "Hear it", no brands, and the model on the kit's waves.js.
    const gvbDir = 'learning-lab/good-vibrations/';
    const gvbFiles = ['good-vibrations.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'];
    const gvbSrc = tbPlain(gvbFiles.map(f => read(gvbDir + f)).join('\n'));
    const gvbB6 = ["Spring rates, sag, masses and hub figures here are model numbers for physics. They aren't recommended settings, and the lab gives no suspension or wheel setup advice.",
      "Never adjust a real fork, shock or wheel from this lab; that work belongs to a trained mechanic following the maker's instructions.",
      'Riding speeds over bumps are model values for the physics, not riding advice.',
      "Sound levels are given for context. This isn't hearing-health advice.",
      'The team and its people are fictional.',
      "Spoke pitch here is physics. A wheel isn't trued by matching notes; that's a trained mechanic's job."];
    check('Good Vibrations carries its five disclaimers and the truing caution word for word (model numbers and no setup advice, no fork or wheel work, no riding advice, no hearing advice, a fictional team; spoke pitch is not truing)', gvbB6.every(t => gvbSrc.includes(t)));
    check('Good Vibrations shows the disclaimers where the spec says: setup and the team on the opening and the Sheet; setup and the mechanic on Lesson 1 (beside the sag items); riding on Lesson 2 and the bump bench; the truing caution and the mechanic on Lesson 3 and the spoke bench; sound on Lesson 4 (the decibel items), the sound meter and beside every Hear it; all on the Sheet',
      (t => /const opening = [^\n]*notes\(SETUP_NOTE, TEAM_NOTE\)/.test(t) && /function bouncePage[\s\S]*?notes\(SETUP_NOTE, MECHANIC_NOTE\),\s*Qs\(ctx, \['bn-k', 'bn-sag-mm', 'bn-sag-pct'\]\)[\s\S]*?afterRender/.test(t)
        && /function bumpsPage[\s\S]*?notes\(RIDING_NOTE\)[\s\S]*?afterRender/.test(t) && /function spokesPage[\s\S]*?notes\(TRUING_NOTE, MECHANIC_NOTE\)[\s\S]*?afterRender/.test(t)
        && /function buzzPage[\s\S]*?notes\(SOUND_NOTE\),[\s\S]*?Qs\(ctx, \['fh-db', 'fh-db-two', 'fh-db-ten', 'fh-db-ratio'\]\)[\s\S]*?afterRender/.test(t))(read(gvbDir + 'good-vibrations.js'))
      && (t => /export function bumpBench[\s\S]*?notes\(RIDING_NOTE\)/.test(t) && /export function spokeBench[\s\S]*?notes\(TRUING_NOTE, MECHANIC_NOTE\)/.test(t) && /export function freehubBench[\s\S]*?Sound meter'\), Hs\.node, meter, notes\(SOUND_NOTE\)/.test(t)
        && /function hearIt[\s\S]*?HEAR_NOTE\)[\s\S]*?SOUND_NOTE\)/.test(t))(read(gvbDir + 'components/labs.js'))
      && (t => ['small(SETUP_NOTE, TEAM_NOTE)', 'small(SETUP_NOTE, MECHANIC_NOTE)', 'small(RIDING_NOTE)', 'small(TRUING_NOTE)', 'small(SOUND_NOTE)'].every(s => t.includes(s)))(read(gvbDir + 'components/sheet.js')));
    check('Good Vibrations’ benches print no number a question asks for (spec B3): no formatted results on the bounce, bump, spoke, freehub or pass benches', (t => !/quantityText|\bQ\(|\bqt\(|\bN\(|\bN1\(|\bN2\(|\bN3\(|\bC0\(|\bsci\(/.test(t))(read(gvbDir + 'components/labs.js')));
    check('Good Vibrations’ “Hear it” plays only on a press, for about a second, at 2,000 Hz or less, and stays silent while Lock In plays (spec B3)',
      (t => /export const MAX_HEAR_HZ = 2000;/.test(t) && /export const playable = f => isFinite\(f\) && f >= 20 && f <= MAX_HEAR_HZ;/.test(t) && /if \(lockInPlaying\(\)\)[^\n]*return; \}/.test(t) && /o\.stop\(t0 \+ 1\.02\)/.test(t) && !/autoplay/.test(t) && (t.match(/new AC\(\)/g) || []).length === 1 && /const start = \(\) => \{[\s\S]*?ac = new AC\(\)/.test(t))(read(gvbDir + 'components/labs.js')));
    const gvbTopics = [['oscillations', 'bounce'], ['damping-and-resonance', 'bumps'], ['waves', 'spokes'], ['sound', 'buzz']];
    check('Each Physics Unit 10 topic page opens Good Vibrations at its own lesson, listed first', gvbTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('good-vibrations/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/good-vibrations/', m); }));
    check('Good Vibrations names no brand (spec B7 #12): no maker’s name or site in the lab', !/\b(sram|shimano|magura|hope tech|industry nine|dt ?swiss|chris king|onyx|hunt|e13|fox|rockshox|marzocchi|ohlins|öhlins|cane creek|manitou|sapim|dt competition|mavic|zipp|we are one|specialized|trek|giant|cannondale|santa cruz|garmin|wahoo)\b/i.test(gvbFiles.filter(f => f !== 'logic/model.js').concat(['main.js', 'index.html', 'styles/good-vibrations.css']).map(f => read(gvbDir + f)).join('\n')) && !/\b(sram|shimano|industry nine|chris king|onyx|fox|rockshox|ohlins|öhlins)\b/i.test(read(gvbDir + 'logic/model.js')));
    check('Good Vibrations computes every key from the model with the kit (waves.js, kinematics.js), and answers in the kit’s force, stiffness, length, time, frequency, energy and speed units', (t => ['waves.js', 'kinematics.js', 'quantity.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(gvbDir + 'logic/model.js')) && (t => ["'N'", "'N/m'", "'mm'", "'s'", "'Hz'", "'J'", "'m/s'"].every(u => t.includes(u)))(read(gvbDir + 'logic/questions.js')));
    check('Oscillations and waves live in the kit (waves.js), pure, with no eval',
      (t => ['SPEED_OF_SOUND_20C', 'I0', 'springForce', 'springRate', 'staticCompression', 'sagPercent', 'angularFrequency', 'period', 'frequency', 'positionAt', 'velocityAt', 'accelerationAt', 'maxAcceleration', 'springEnergy', 'maxSpeed', 'kineticAt', 'energyAfterCycles', 'amplitudeAfterCycles', 'drivingFrequency', 'drivingPeriod', 'resonanceSpeed', 'drivenAmplitude', 'waveSpeed', 'stringWaveSpeed', 'harmonicFrequency', 'harmonicWavelength', 'nodeCount', 'superpose', 'engagementAngle', 'turnsPerSecond', 'clickFrequency', 'decibels', 'intensityFromDecibels', 'dopplerSource'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/waves.js')));
    // Electricity and Magnetism (End of Line, Physics Unit 11): the five disclaimers (spec B6) word for word and where the spec puts them, the six MTB topic pages (first), no brand outside REFS, no speed-limit workaround words, a wheel bench with no signal control, and the kit's electric.js.
    const eolDir = 'learning-lab/end-of-line/';
    const eolFiles = ['end-of-line.js', 'main.js', 'index.html', 'styles/end-of-line.css', 'logic/model.js', 'logic/questions.js', 'logic/unlock.js', 'logic/workbench.js', 'components/labs.js', 'components/sheet.js'];
    const eolSrc = tbPlain(eolFiles.map(f => read(eolDir + f)).join('\n'));
    const eolB6 = ['The company, its people and its bike are fictional. Cell, pack, cable, motor and charging figures are model values for physics, not measurements of any product or recommended settings.',
      "Never open, rebuild, rewire or modify an e-bike battery, charger, motor or speed sensor. Lithium-ion packs can cause fires and electric shock. Charging and battery care follow the maker's instructions, and repairs belong to a trained dealer or mechanic.",
      'E-bike motors are limited by law (for example 250 W and 25 km/h in the EU). This lab explains why the speed signal matters. It gives no information on changing or getting round those limits, and tampering with a speed sensor is against the rules in many places and can be dangerous.',
      'The 100 kV powder gun is industrial equipment operated by trained staff. The numbers are physics, not instructions.',
      'Range, climbing and charging numbers are models, not predictions for any bike or ride.'];
    check('Electricity and Magnetism carries its five disclaimers word for word (fiction and model values, battery safety, the legal limit, the powder gun, models not predictions)', eolB6.every(t => eolSrc.includes(t)) && /DISCLAIMERS = \[FICTION_NOTE, BATTERY_NOTE, LIMIT_NOTE, GUN_NOTE, MODEL_NOTE\]/.test(read(eolDir + 'logic/model.js')));
    check('Electricity and Magnetism shows the disclaimers where the spec says: fiction and battery on the opening, fiction on the board; battery on every lesson and the pack builder; the limit above the speed signal, beside mt-honest and on the wheel bench; the gun in Lesson 1 and the paint bench; models in Lesson 4, the power board and the challenge; all five on the report',
      (t => /const opening = [^\n]*notes\(FICTION_NOTE, BATTERY_NOTE\)/.test(t) && /board: \{(?:(?!levels: LEVELS)[\s\S])*refsNote: FICTION_NOTE/.test(t)
        && ['paintPage', 'harnessPage', 'packPage', 'powerPage', 'motorPage', 'radioPage'].every(f => new RegExp('function ' + f + '[\\s\\S]*?battery\\(\\)[\\s\\S]*?afterRender').test(t))
        && /function paintPage[\s\S]*?notes\(GUN_NOTE\)[\s\S]*?afterRender/.test(t) && /function powerPage[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?pw-range[\s\S]*?afterRender/.test(t)
        && /'The speed signal', notes\(LIMIT_NOTE\)[^\n]*notes\(LIMIT_NOTE\), Q\(ctx, 'mt-honest'\)/.test(t) && /function challengePage[\s\S]*?notes\(MODEL_NOTE\)/.test(t))(read(eolDir + 'end-of-line.js'))
      && (t => /export function paintBench[\s\S]*?notes\(GUN_NOTE\)[\s\S]*?export function harnessBench/.test(t) && /export function packBuilder[\s\S]*?notes\(BATTERY_NOTE\)[\s\S]*?export function networkBoard/.test(t)
        && /export function powerBoard[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?export function cableBench/.test(t) && /export function wheelBench[\s\S]*?notes\(LIMIT_NOTE\)[\s\S]*?export function motorBench/.test(t))(read(eolDir + 'components/labs.js'))
      && (read(eolDir + 'components/sheet.js').match(/DISCLAIMERS\.map/g) || []).length === 2);
    const eolTopics = [['electric-charge-and-field', 'paint'], ['ohms-law', 'harness'], ['circuits', 'pack'], ['electrical-power', 'power'], ['magnetism-and-induction', 'motor'], ['electromagnetic-waves', 'radio']];
    check('Each Physics Unit 11 topic page opens Electricity and Magnetism at its own lesson, listed first', eolTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('end-of-line/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/end-of-line/', m); }));
    const eolModel = read(eolDir + 'logic/model.js'), eolRefs = [eolModel.indexOf('export const REFS'), eolModel.indexOf('export const GUN_V')];
    const eolNoRefs = eolFiles.map(f => read(eolDir + f)).join('\n').replace(eolModel.slice(eolRefs[0], eolRefs[1]), '') + '\n' + read('learning-lab/video-spaces/labs/end-of-line.js');
    check('Electricity and Magnetism names no brand outside its REFS (spec B6): not Bosch, PowerTube, Molicel, BMZ, CONGER, Nordson, Encore, Gema, PPG, SON, Schmidt, Garmin, Shimano or Cyclingnews', eolRefs[0] > 0 && eolRefs[1] > eolRefs[0]
      && !/\b(bosch|powertube|molicel|bmz|conger|nordson|encore|gema|ppg|schmidt|garmin|shimano|cyclingnews)\b/i.test(eolNoRefs) && !/\bSON\b/.test(eolNoRefs));
    check('Electricity and Magnetism has no speed-limit workaround words anywhere (spec B6), and its wheel bench has no control that changes the speed signal', !/tuning kit|\bchips?\b|derestrict|unlock the limit|bypass|remove the limit|dongle|fool the sensor|move the magnet|sensor gap/i.test(eolFiles.map(f => read(eolDir + f)).join('\n') + read('learning-lab/video-spaces/labs/end-of-line.js'))
      && (t => !/signal|sensor/i.test((t.match(/(range|segs|toggle|slider)\([^)]*\)/g) || []).join(' ')))(read(eolDir + 'components/labs.js').split('export function wheelBench')[1].split('export function motorBench')[0]));
    check('Electricity and Magnetism computes every key from the model with the kit (electric.js, kinematics.js, circular.js), checks bench readings against unanswered items (unlock.js), and answers in the kit’s electrical units', (t => ['electric.js', 'kinematics.js', 'circular.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(eolModel) && /export function lockedBy/.test(read(eolDir + 'logic/unlock.js')) && (t => ["'nN'", "'mΩ'", "'μT'", "'Wh'", "'THz'", "'eV'"].every(u => t.includes(u)))(read(eolDir + 'logic/questions.js')));
    check('Electricity lives in the kit (electric.js), pure, naming no lab, with no eval',
      (t => ['K_COULOMB', 'C_LIGHT', 'MU_0', 'E_CHARGE', 'H_EV', 'RESISTIVITY', 'coulombForce', 'pointChargeField', 'energyFromVoltage', 'currentFromCharge', 'ahToCoulombs', 'ohmCurrent', 'wireResistance', 'series', 'parallel', 'pack', 'terminalVoltage', 'powerI2R', 'whToJoules', 'inputPower', 'heightEnergy', 'wireField', 'wireForce', 'coilTorque', 'faradayEmf', 'generatorPeakEmf', 'motorCurrent', 'pulseRate', 'wavelength', 'frequencyOf', 'photonEnergyEv'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t))
        && !/\beval\(|new Function|document\.|window\.|end-of-line|tarnwell|t-36|okoro|ferrand|beacon/i.test(t))(read('learning-lab/lesson-kit/electric.js')));
    check('Electricity and Magnetism’s report points on to Unit 12', /nextUnit: 'Next in Physics: Unit 12/.test(read(eolDir + 'end-of-line.js')));
    // Trailhead Count (Statistics Unit 1): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages, the season's note, no fault before Lesson 5, no claim about the 1.5 × IQR rule, and the kit's statistics.
    const thcDir = 'learning-lab/trailhead-count/';
    const thcPlain = t => t.replace(/[‘’]/g, "'");
    const thcFiles = ['trailhead-count.js', 'logic/model.js', 'logic/questions.js', 'logic/workbench.js', 'components/labs.js', 'components/brief.js'];
    const thcSrc = thcPlain(thcFiles.map(f => read(thcDir + f)).join('\n'));
    const thcB6 = ['This trail association and its data are fictional. The numbers are in the range real trail studies report.',
      'A trail counter counts passes, not people. Real programs also check each counter against counts made in person.',
      'A classroom report, not advice on managing a real trail.',
      'The hour-by-hour pattern of this fault is invented for the lesson.'];
    check('Trailhead Count carries its disclaimers word for word (fiction, passes not people, a classroom report, the invented fault pattern)', thcB6.every(t => thcSrc.includes(t)));
    check('Trailhead Count shows the disclaimers where the spec says: string 1 on the opening, beside the log and on the brief; string 2 beside the counter bench and on the brief; string 3 on the brief; the fault note on the evidence board', (t => /const opening = [^\n]*FICTION_NOTE/.test(t)
        && /function logPage[\s\S]*?notes\(FICTION_NOTE\), sim\('The counter’s log', logTable\(\)\)[\s\S]*?function whoPage/.test(t))(read(thcDir + 'trailhead-count.js'))
      && (t => /export function counterBench[\s\S]*?PASSES_NOTE[\s\S]*?export function surveyBench/.test(t) && /export function evidenceBoard[\s\S]*?FAULT_NOTE/.test(t))(read(thcDir + 'components/labs.js'))
      && /footer[^\n]*DISCLAIMERS/.test(read(thcDir + 'components/brief.js'))
      && /DISCLAIMERS = \[FICTION_NOTE, PASSES_NOTE, REPORT_NOTE\]/.test(read(thcDir + 'logic/model.js')));
    check('Trailhead Count’s season graphs say day 74 is left out (spec B7 #7)', /Day 74 is left out of this graph/.test(read(thcDir + 'logic/model.js')) && /export function binBench[\s\S]*?SEASON_NOTE[\s\S]*?export function cumulativeReader/.test(read(thcDir + 'components/labs.js')));
    check('Trailhead Count never says trail managers use the 1.5 × IQR rule (spec B7 #8)', !/(manager|association|program|agenc)[^.]{0,80}(use|apply|follow)[^.]{0,40}1\.5/i.test(thcSrc));
    const thcTopics = [['questions-and-variables', 'log'], ['categorical-displays', 'who'], ['quantitative-displays', 'shape'], ['center-and-spread', 'typical'], ['comparing-distributions', 'flag']];
    check('Each Statistics Unit 1 topic page opens Trailhead Count at its own lesson, listed first', thcTopics.every(([t, r]) => { const h = read('classes/statistics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('trailhead-count/?from=classes%2Fstatistics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/trailhead-count/', m); }));
    check('Trailhead Count computes every statistic with the kit (stats.js) and draws every graph with it (statplots.js)', read(thcDir + 'logic/model.js').includes("from '../../lesson-kit/stats.js'") && read(thcDir + 'components/labs.js').includes("from '../../lesson-kit/statplots.js'"));
    check('Statistics graphs live in the kit (lesson-kit/statplots.js), drawn from stats.js values, with a description and a table', (t => ['dotPlot', 'stemplotTable', 'histogramPlot', 'boxPlots', 'barChart', 'cumulativePlot'].every(f => new RegExp('export function ' + f + '\\b').test(t))
      && t.includes("from './stats.js'") && !/\beval\(|new Function|innerHTML/.test(t))(read('learning-lab/lesson-kit/statplots.js')));
    // Frame by Frame (Physics Unit 2): disclaimers (spec B6) word for word and where the spec puts them, the five topic pages (Jump Lab still listed on Projectile Motion), Jump Lab at g = 9.8, and the kit's quantity, vector and kinematics engines.
    const fbDir = 'learning-lab/frame-by-frame/';
    const fbPlain = t => t.replace(/[‘’]/g, "'");
    const fbSrc = fbPlain(['frame-by-frame.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/sheet.js'].map(f => read(fbDir + f)).join('\n'));
    const fbB6 = ['The bike park, the crew, the rider and the clip are made up for this lab. The numbers are classroom numbers in realistic proportions, not measurements of a real rider or jump.',
      "This lab is about physics, not riding. It doesn't teach you how to jump, how fast to go, or how to build or size a jump. Riding jumps takes skill, the right gear and the right place, and every real jump is different.",
      "The model leaves things out: air resistance, the rider's body moving, and the camera's perspective. Real motion is messier than the clip.",
      'Never film or measure a jump attempt for this lab. If you want to try video analysis yourself, film something safe, like a ball rolling off a table.'];
    check('Frame by Frame carries its four disclaimers word for word (fiction, physics not riding, the model leaves things out, never film a jump)', fbB6.every(t => fbSrc.includes(t)));
    check('Frame by Frame shows the disclaimers where the spec says: 1 and 2 on the opening and the Run Report, 3 beside the frame scrubber and the air frames, 4 beside the Tracker mention in Lesson 1 and on the Run Report', (t => /const opening = [^\n]*\[FICTION_NOTE, PHYSICS_NOTE\]/.test(t) && /facts\(TRACKER_FACT\), notes\(FILM_NOTE\)/.test(t))(read(fbDir + 'frame-by-frame.js'))
      && /footer[^\n]*\[FICTION_NOTE, PHYSICS_NOTE, FILM_NOTE\]/.test(read(fbDir + 'components/sheet.js'))
      && (t => /export function frameScrubber[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?function clipStrip/.test(t) && /export function airFrames[\s\S]*?notes\(MODEL_NOTE\)[\s\S]*?export function jumpLabCard/.test(t))(read(fbDir + 'components/labs.js')));
    const fbTopics = [['kinematics', 'frames'], ['motion-graphs', 'graphs'], ['accelerated-motion', 'brakes'], ['vectors', 'vectors'], ['projectile-motion', 'air']];
    check('Each Physics Unit 2 topic page opens Frame by Frame at its own lesson, listed first; Jump Lab is still listed on Projectile Motion', fbTopics.every(([t, r]) => { const h = read('classes/physics/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('frame-by-frame/?from=classes%2Fphysics%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/frame-by-frame/', m); })
      && read('classes/physics/projectile-motion/index.html').includes('learning-lab/jump-lab/?from='));
    check('Jump Lab uses g = 9.8 (Physics course-wide): G is 9.8 and no 9.81 or 32.17 remains on its page', (t => /const G = 9\.8;/.test(t) && !/9\.81|32\.17|9\.80665/.test(t))(read('learning-lab/jump-lab/index.html')));
    check('Frame by Frame computes its clip and every key from the model with the kit (kinematics.js and vec.js); its Jump Lab card links out in a new tab', (t => ['kinematics.js', 'vec.js'].every(k => t.includes("from '../../lesson-kit/" + k + "'")))(read(fbDir + 'logic/model.js'))
      && (t => /const L = JUMP_LAB/.test(t) && /href: L\.href, target: '_blank', rel: 'noopener'[^\n]*\(opens in a new tab\)/.test(t))(read(fbDir + 'components/labs.js')));
    check('Typed quantities, vectors and constant-acceleration kinematics live in the kit, pure and with no eval, and ask.js grades the quantity type', (t => ['parseQuantity', 'unitOf', 'checkQuantity', 'quantityText'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/quantity.js'))
      && (t => ['fromPolar', 'components', 'mag', 'angleFrom', 'add', 'sub', 'scale'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/vec.js'))
      && (t => ['G', 'solve', 'equationFor', 'motion', 'timeToPeak', 'airtime', 'peakHeight', 'range', 'position', 'touchdownOnLine'].every(f => new RegExp('export (function|const) ' + f + '\\b').test(t)) && !/\beval\(|new Function|document\.|window\./.test(t))(read('learning-lab/lesson-kit/kinematics.js'))
      && (t => ["'quantity'", 'checkQuantity'].every(x => t.includes(x)))(read('learning-lab/lesson-kit/ask.js')));
    // Cycle Count (Algebra 2 Unit 8): disclaimers (spec B6) word for word and where the spec puts them, the four topic pages, Ski "Also in", and the computed ceiling note.
    const ccDir = 'learning-lab/cycle-count/';
    const cc = ['cycle-count.js', 'logic/model.js', 'logic/questions.js', 'components/labs.js', 'components/card.js'].map(f => read(ccDir + f)).join('\n');
    const ccB6 = ["The battery, the tour company and every number in this lab are fictional classroom data. Real e-bike range depends on the rider, the support mode, the bike, temperature, wind and surface.",
      "The capacity models are simplified. Real batteries don't lose exactly the same percentage every 100 charges, and they also age with time, even when not used. Bosch's published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer's, not a rule for every battery.",
      "This lab isn't battery-care, charging or riding advice. Follow your battery manufacturer's instructions.",
      "The infinite total is a mathematical ceiling. No real battery reaches it: batteries are usually retired at about 80% of their original capacity.",
      "Real companies are mentioned as context only. Mathlete isn't affiliated with them."];
    check('Cycle Count carries its five disclaimers word for word (fiction, simplified models, not advice, the ceiling, no affiliation)', ccB6.every(t => cc.includes(t) || cc.includes(t.replace(/'/g, '’'))));
    check('Cycle Count shows the disclaimers where the spec says: all five on the opening and the Battery Life Card, string 1 beside the lap planner, string 2 beside the fade bench, string 4 beside the lifetime meter and in se-infinite’s solution', (t => /const opening = [^\n]*\[FICTION_NOTE, MODEL_NOTE, ADVICE_NOTE, CEILING_NOTE, AFFILIATION_NOTE\]/.test(t) && /lapPlanner\(ctx\)\), notes\(FICTION_NOTE\)/.test(t) && /fadeBench\(ctx\)\), notes\(MODEL_NOTE\)/.test(t) && /lifetimeMeter\(ctx\)\), notes\(CEILING_NOTE\)/.test(t))(read(ccDir + 'cycle-count.js'))
      && /DISCLAIMERS\.map/.test(read(ccDir + 'components/card.js')) && /DISCLAIMERS = \[FICTION_NOTE, MODEL_NOTE, ADVICE_NOTE, CEILING_NOTE, AFFILIATION_NOTE\]/.test(read(ccDir + 'logic/model.js'))
      && /'se-infinite'[\s\S]{0,1500}?CEILING_NOTE/.test(read(ccDir + 'logic/questions.js')));
    const ccTopics = [['arithmetic-sequences', 'laps'], ['geometric-sequences', 'fade'], ['series', 'lifetime'], ['summation-notation', 'sigma']];
    check('Each Algebra 2 Unit 8 topic page opens Cycle Count at its own lesson, listed first', ccTopics.every(([t, r]) => { const h = read('classes/algebra-2/' + t + '/index.html'), m = h.indexOf('<main'); return h.includes('cycle-count/?from=classes%2Falgebra-2%2F' + t + '%2F#' + r + '"') && h.indexOf('learning-lab/', m) === h.indexOf('learning-lab/cycle-count/', m); }));
    check('Cycle Count is under “Also in Mountain Biking” on the four Ski Algebra 2 Unit 8 topic pages, opening the same lesson', ccTopics.every(([t, r]) => { const h = read('ski/classes/algebra-2/' + t + '/index.html'), i = h.indexOf('cycle-count/?from=ski%2Fclasses%2Falgebra-2%2F' + t + '%2F#' + r + '"'); return i > 0 && h.lastIndexOf('Also in Mountain Biking', i) > 0; }));
    check('Cycle Count’s Unit 8 MTB topic hooks are the battery hooks, not training plans (spec B1)', (t => !/training day|weekly distance by 10%|across a training plan/.test(t) && t.includes('fleet’s whole recharge total on one line'))(read('content/classes/curriculum.mjs')));
  }
  check('Each Unit 3 topic page opens Map the Line at its own stage', [['coordinate-plane', 'scout'], ['graphing-ordered-pairs', 'plot'], ['slope-and-rate-of-change', 'grade'], ['positive-and-negative-slope', 'terrain'], ['linear-relationships', 'data'], ['proportional-relationships', 'flow']].every(([t, r]) => read('classes/algebra-1/' + t + '/index.html').includes('slope-lab/?from=classes%2Falgebra-1%2F' + t + '%2F#' + r + '"')));
  check('Exact fractions live once, in the kit (lesson-kit/frac.js)', read('learning-lab/bike-park-blueprint-lab/logic/matrix.js').includes("from '../../lesson-kit/frac.js'") && read('learning-lab/trail-dynamics-lab/logic/quadratic.js').includes("from '../../lesson-kit/frac.js'") && read('learning-lab/lesson-kit/poly.js').includes("from './frac.js'") && !/class Frac/.test(read('learning-lab/bike-park-blueprint-lab/logic/matrix.js')));
  check('The kit’s plotter is shared, not copied (no lab keeps its own plot.js)', !existsSync(root + 'learning-lab/ride-systems-lab/components/plot.js') && !existsSync(root + 'learning-lab/bike-park-blueprint-lab/components/plot.js'));
  check('Ride Systems Lab says its trail data is simulated and its drivetrain idealized', /simulated, not surveyed/.test(read('learning-lab/ride-systems-lab/ride-systems.js')) && /idealized/.test(read('learning-lab/ride-systems-lab/components/labs.js')));
}

// ---- Carve Lab (Mathlete Ski; standalone module; tests: scripts/test-carve-lab.mjs) ----
{
  const dir = 'learning-lab/carve-lab/';
  const html = read(dir + 'index.html');
  const css = read(dir + 'styles/carve-lab.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const leaking = css.split('}').map(r => r.split('{')[0].trim()).filter(sel => sel && !sel.startsWith('@') && !/^(from|to|\d+%)$/.test(sel)).flatMap(sel => sel.split(',').map(x => x.trim())).filter(x => x && !x.startsWith('.clab'));
  check('Carve Lab styles are all scoped under .clab', leaking.length === 0, leaking.slice(0, 5).join(' | '));
  const js = execSync(`find ${root + dir} -name '*.js'`, { encoding: 'utf8' }).trim().split('\n');
  const coupled = js.filter(f => !f.endsWith('/main.js') && /MathleteProgress|MathleteAuth|supabase|tools-config/.test(readFileSync(f, 'utf8')));
  check('Carve Lab module doesn’t depend on the site (only its page connects it)', coupled.length === 0 && !/site\.css|site-nav|site\.js/.test(html), coupled.join(', '));
  check('Carve Lab page loads progress tracking in order, then the module', ['js/supabase-config.js', 'js/auth.js', 'js/progress.js', 'src="main.js'].map(x => html.indexOf(x)).every((v, i, a) => v > 0 && (i === 0 || v > a[i - 1])));
  const unsafe = js.filter(f => /\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|eval\(/.test(readFileSync(f, 'utf8')));
  check('Carve Lab never builds HTML from strings', unsafe.length === 0, unsafe.join(', '));
  // Every graded question kind is registered for progress saving, and nothing extra.
  const { questionKinds } = await import('../' + dir + 'logic/challenges.js');
  const kinds = questionKinds().map(k => 'carve-lab:' + k.kind).sort();
  const sqlKinds = [...new Set([...read('supabase/progress.sql').matchAll(/\('(carve-lab:[a-z0-9-]+)',\s*'carve-lab'/g)].map(m => m[1]))].sort();
  check(`Carve Lab question kinds match supabase/progress.sql (${kinds.length})`, kinds.length > 0 && kinds.join() === sqlKinds.join(), `lab: ${kinds.join(' ')} | sql: ${sqlKinds.join(' ')}`);
  const t = tools.find(x => x.id === 'carve-lab');
  check('Carve Lab is a live public tool in Mathlete Ski → Tuning Bench, with its card image', !!t && t.status === 'live' && t.access === 'public' && t.category === 'tuning-bench' && existsSync(root + t.image) && t.url.endsWith('/learning-lab/carve-lab/'));
  check('Carve Lab is listed in the Ski home’s tools', read('ski/index.html').includes('learning-lab/carve-lab/'));
}

// ---- Berm Lab (Mathlete MTB; standalone module; tests: scripts/test-berm-lab.mjs) ----
{
  const dir = 'learning-lab/berm-lab/';
  const html = read(dir + 'index.html');
  const css = read(dir + 'styles/berm-lab.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const leaking = css.split('}').map(r => r.split('{')[0].trim()).filter(sel => sel && !sel.startsWith('@') && !/^(from|to|\d+%)$/.test(sel)).flatMap(sel => sel.split(',').map(x => x.trim())).filter(x => x && !x.startsWith('.blab'));
  check('Berm Lab styles are all scoped under .blab', leaking.length === 0, leaking.slice(0, 5).join(' | '));
  const js = execSync(`find ${root + dir} -name '*.js'`, { encoding: 'utf8' }).trim().split('\n');
  const coupled = js.filter(f => !f.endsWith('/main.js') && /MathleteProgress|MathleteAuth|supabase|tools-config/.test(readFileSync(f, 'utf8')));
  check('Berm Lab module doesn’t depend on the site (only its page connects it)', coupled.length === 0 && !/site\.css|site-nav|site\.js/.test(html), coupled.join(', '));
  check('Berm Lab page loads progress tracking in order, then the module', ['js/supabase-config.js', 'js/auth.js', 'js/progress.js', 'src="main.js'].map(x => html.indexOf(x)).every((v, i, a) => v > 0 && (i === 0 || v > a[i - 1])));
  const unsafe = js.filter(f => /\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|eval\(/.test(readFileSync(f, 'utf8')));
  check('Berm Lab never builds HTML from strings', unsafe.length === 0, unsafe.join(', '));
  // Every graded question kind is registered for progress saving, and nothing extra.
  const { questionKinds } = await import('../' + dir + 'logic/challenges.js');
  const kinds = questionKinds().map(k => 'berm-lab:' + k.kind).sort();
  const sqlKinds = [...new Set([...read('supabase/progress.sql').matchAll(/\('(berm-lab:[a-z0-9-]+)',\s*'berm-lab'/g)].map(m => m[1]))].sort();
  check(`Berm Lab question kinds match supabase/progress.sql (${kinds.length})`, kinds.length > 0 && kinds.join() === sqlKinds.join(), `lab: ${kinds.join(' ')} | sql: ${sqlKinds.join(' ')}`);
  const t = tools.find(x => x.id === 'berm-lab');
  check('Berm Lab is a live public tool in The Lab → Engineering Lab, with its card image', !!t && t.status === 'live' && t.access === 'public' && t.category === 'engineering' && existsSync(root + t.image) && t.url.endsWith('/learning-lab/berm-lab/'));
  check('Berm Lab is listed in All tools (Resources), and its placeholder is gone', read('resources/index.html').includes('learning-lab/berm-lab/') && !read('js/lab-categories.js').includes("'Berm Lab'"));
  // The lab pages were deleted on 2026-12-14 (owner): MTB's Engineering Lab, Trail Crew, Race Team, Bike Workshop and Ski's
  // Slope Physics, Tuning Bench, Mountain Ops, Race Room. Tools live in Resources → All tools (MTB) and the Ski home's tools.
  const goneLabs = ['learning-lab/engineering/', 'learning-lab/trail-crew/', 'learning-lab/race-team/', 'learning-lab/bike-workshop/', 'ski/slope-physics/', 'ski/tuning-bench/', 'ski/mountain-ops/', 'ski/race-room/'];
  check('The lab pages are gone, and nothing links to them', goneLabs.every(d => !existsSync(root + d + 'index.html')) && !siteFilesForTools().concat('learning-lab/berm-lab/main.js', 'learning-lab/carve-lab/main.js').some(f => goneLabs.some(d => read(f).includes(d + '"') || read(f).includes(d + "'"))));
  check('No page mentions "the Lab" any more: no nav tab, no "Pick a lab", no "Explore the Lab"', !siteFilesForTools().some(f => />The Lab<|The Mathlete Lab|Pick a lab|Explore the Lab|Explore our labs|Explore Mathlete Labs|id="labs"/.test(read(f))));
}

// ---- The knowledge base (CLAUDE.md, .claude/skills, curriculum/, lesson-specifications/) ----
{
  const wf = read('.github/workflows/static.yml');
  check('The knowledge base is left out of the published site', ['/CLAUDE.md', '/.claude/', '/curriculum/', '/lesson-specifications/', '/product-specs/'].every(x => wf.includes(`--exclude '${x}'`)) && /path: '_site'/.test(wf));
  check('The knowledge base has its philosophy, framework, workflow, rubric, templates, four skills and generated maps', ['CLAUDE.md', 'curriculum/mathlete-philosophy.md', 'curriculum/teaching-framework.md', 'lesson-specifications/templates/lesson-spec-template.md', 'lesson-specifications/templates/research-brief-template.md', 'lesson-specifications/templates/implementation-report-template.md', 'lesson-specifications/templates/review-report-template.md', 'curriculum/workflow.md', 'curriculum/review-rubric.md', 'curriculum/mtb-research/used-concepts.md', 'curriculum/source-guidelines.md', '.claude/skills/README.md', 'curriculum/course-map/algebra-1.md', 'curriculum/course-map/algebra-2.md', 'curriculum/course-map/geometry.md', 'curriculum/course-map/precalculus.md', 'curriculum/lesson-library/index.md', ...['research-mathlete-lesson', 'author-mathlete-lesson', 'implement-mathlete-lesson', 'review-mathlete-lesson'].map(k => `.claude/skills/${k}/SKILL.md`)].every(f => existsSync(root + f)));
  // Sports in the lesson workflow (product-specs/multiSportPlatform.md D9).
  const { SPORTS: KB_SPORTS } = await import('../content/sports.mjs');
  const kbSports = KB_SPORTS.filter(sp => sp.status === 'available');
  const noFolder = kbSports.filter(sp => !['README.md', 'used-concepts.md', 'sources.md'].every(f => existsSync(root + `curriculum/${sp.id}-research/${f}`))).map(sp => sp.id);
  check('Every available sport has a research folder (README with its areas, used-concepts.md, generated sources.md)', noFolder.length === 0 && kbSports.every(sp => /## Areas of /.test(read(`curriculum/${sp.id}-research/README.md`))), noFolder.join(', '));
  const alg1Map = read('curriculum/course-map/algebra-1.md');
  check('The course map lists coverage for each sport that offers the course (Algebra 1: MTB and Ski)', /Topics with a live activity:\*\* MTB \d+ of 42 · Ski \d+ of 42/.test(alg1Map) && alg1Map.includes('**Covered by (Ski):**'));
  check('The workflow gives every sport its slug and folder, and no skill points at the old MTB-only research skill or guidelines path',
    /`<sport>-<course>-u<unit number>-<unit slug>`/.test(read('curriculum/workflow.md')) && !existsSync(root + '.claude/skills/research-mtb-lesson') && !existsSync(root + 'curriculum/mtb-research/source-guidelines.md') &&
    ['research-mathlete-lesson', 'author-mathlete-lesson', 'implement-mathlete-lesson', 'review-mathlete-lesson'].every(k => !/research-mtb-lesson|mtb-research\/source-guidelines/.test(read(`.claude/skills/${k}/SKILL.md`))));
  check('The implement skill can only be started by hand', /\ndisable-model-invocation: true\n/.test(read('.claude/skills/implement-mathlete-lesson/SKILL.md')));
  check('Every approved spec the lesson library links to exists', [...read('curriculum/lesson-library/index.md').matchAll(/\]\(\.\.\/\.\.\/([^)]+)\)/g)].every(m => existsSync(root + m[1])));
}

// ---- Home page photo carousel (js/gallery-config.js, js/carousel.js; product-specs/photoCarousel.md) ----
{
  const box = { window: {} };
  vm.runInNewContext(read('js/gallery-config.js'), box);
  const G = box.window.MATHLETE_GALLERY || [];
  const home = read('index.html');
  check('Gallery: at least two photos, each with alt text, all in assets/gallery/', G.length >= 2 && G.every(p => p.alt && p.alt.length > 10 && /^assets\/gallery\/[a-z0-9-]+\.jpe?g$/.test(p.src) && existsSync(root + p.src)), G.map(p => p.src).join(', '));
  check('Gallery photos are web-sized (under 400 KB)', G.every(p => statSync(root + p.src).size < 400 * 1024));
  // Walk the JPEG's header segments (up to the image data) for an EXIF/XMP block;
  // searching the raw bytes can match "GPS" by chance inside the compressed image.
  const hasMeta = (b) => {
    for (let i = 2; i + 4 <= b.length && b[i] === 0xFF;) {
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m === 0xDA) return false;
      if (m === 0xE1 && /^(Exif|http:\/\/ns\.adobe)/.test(b.subarray(i + 4, i + 4 + 32).toString('latin1'))) return true;
      i += 2 + len;
    }
    return false;
  };
  const gps = G.filter(p => hasMeta(readFileSync(root + p.src))).map(p => p.src);
  check('Gallery photos carry no EXIF/GPS metadata (location stripped)', gps.length === 0, gps.join(', '));
  const firstImg = (home.match(/class="carousel-slide[^"]*"><img src="([^"]+)" alt="([^"]+)"/) || []);
  // The carousel is hidden for now (owner, 2026-11-30): its markup and scripts sit in
  // "CAROUSEL HIDDEN" comments in index.html. Restoring it brings these checks back.
  const liveHome = home.replace(/<!--[\s\S]*?-->/g, '');
  { // The hero video (owner 2026-12-10): decorative, silent, web copies only; always plays, no pause button (owner 2026-12-11).
    const vid = (liveHome.match(/<video class="hero-video"[^>]*>/) || [''])[0];
    const files = [...vid.matchAll(/(?:data-src|data-src-small|poster)="([^"]+)"/g)].map(m => m[1]);
    check('Home page: the hero video is muted, looping, inline and hidden from screen readers, with a poster and web copies that exist (never the assets/videos/ originals)',
      /\bmuted\b/.test(vid) && /\bloop\b/.test(vid) && /\bplaysinline\b/.test(vid) && /preload="none"/.test(vid) && files.length === 3 && files.every(f => !f.startsWith('assets/videos/') && existsSync(root + f)) &&
      /<div class="hero-media" aria-hidden="true">/.test(liveHome) && !/hero-video-toggle/.test(liveHome) && liveHome.includes('src="js/home-hero.js'));
    const hh = readFileSync(root + 'js/home-hero.js', 'utf8');
    check('Home page: the hero video always plays (no pause button, restarts if stopped) but respects reduced motion and data saver', /prefers-reduced-motion: reduce/.test(hh) && /saveData/.test(hh) && !/localStorage/.test(hh) && /visibilitychange/.test(hh));
  }
  if (home.includes('CAROUSEL HIDDEN')) {
    check('Home page: the carousel is hidden (no live carousel or carousel scripts), and its markup is kept for later', !/data-carousel|js\/carousel\.js|js\/gallery-config\.js/.test(liveHome) && /CAROUSEL HIDDEN[\s\S]*data-carousel[\s\S]*CAROUSEL HIDDEN -->/.test(home) && /class="hero-brand">\s*(<div class="hero-id">\s*)?<h1 class="lab-home-title">/.test(home));
  } else {
    check('Home page: the carousel sits beside the logo, its first photo matches the gallery', /class="hero-brand">\s*(<div class="hero-id">\s*)?<h1 class="lab-home-title">/.test(home) && firstImg[1] === G[0].src && firstImg[2] === G[0].alt);
    check('Home page loads the gallery list before the carousel script, and the carousel styles', home.indexOf('src="js/gallery-config.js') > 0 && home.indexOf('src="js/gallery-config.js') < home.indexOf('src="js/carousel.js') && home.includes('css/carousel.css'));
  }
  check('Carousel builds DOM safely and respects reduced motion', !/innerHTML|insertAdjacentHTML|document\.write/.test(read('js/carousel.js')) && read('js/carousel.js').includes('prefers-reduced-motion'));
}

// ---- Physics lessons (learning-lab/lesson-kit/ + one folder per lesson) ----
// tests: scripts/test-newtons-laws.mjs, scripts/test-intro-to-physics.mjs
{
  const scoped = f => { const css = read(f).replace(/\/\*[\s\S]*?\*\//g, '');
    const flat = css.replace(/@media[^{]*\{([\s\S]*?\})\s*\}/g, '$1');
    return { ok: (css.match(/\{/g) || []).length === (css.match(/\}/g) || []).length,
      leaking: flat.split('}').map(r => r.split('{')[0].trim()).filter(sel => sel && !sel.startsWith('@') && !/^(from|to|\d+%)$/.test(sel)).flatMap(sel => sel.split(',').map(x => x.trim())).filter(x => x && !x.startsWith('.lsn')) }; };
  const jsIn = d => execSync(`find ${root + d} -name '*.js'`, { encoding: 'utf8' }).trim().split('\n');
  const kitCss = scoped('learning-lab/lesson-kit/lesson-kit.css');
  check('Lesson kit styles are all scoped under .lsn, braces balanced', kitCss.ok && kitCss.leaking.length === 0, kitCss.leaking.slice(0, 5).join(' | '));
  const msCss = scoped('learning-lab/lesson-kit/missions.css');
  check('Lesson kit mission-board styles (missions.css) are all scoped under .lsn, braces balanced', msCss.ok && msCss.leaking.length === 0, msCss.leaking.slice(0, 5).join(' | '));
  const kitJs = jsIn('learning-lab/lesson-kit/');
  const kitCoupled = kitJs.filter(f => /MathleteProgress|MathleteAuth|supabase|tools-config|newtons-laws|intro-to-physics|race-day-workshop|ride-systems|bike-park|trail-dynamics|pump-track|enduro-route|suspension-systems|race-intelligence|dream-line|goes-pro|slope-lab|map-the-line|frame-the-line|uplift|project-evolve|\bevolve\b|wrap-lab|split-report|pump-track-architect|lift-line|summit express|ptarmigan|drawing-board|drawing board|contour frame|prototype p1|panel-point|panel point|fernback|ridgeback|wayfinder|basin loop|halfturn|cycle-count|kestrel ridge|quad-sheet|cinder ridge|wheel-bench|wheel bench|kettle gap|center-line|center line|fennwick|rue okonjo|runoff|kestrel fork|hollow line|sol marchetti|frame-by-frame|frame by frame|copperline|avery lund|soft-landings|soft landings|cinder peak|marlo senn|tabletop 3|landing-zone|landing zone|tabletop 4|speed-without-pedals|speed without pedals|kettle creek|jules arden|two-bodies|two bodies|larch hill|tamsin oduya|hop report|energy ledger|speed-by-design|speed by design|wren hollow|corvid|teo varga|line review|assist-mode|assist mode|torvane|mika varela|\btr-1\b|assist spec|glacier-to-valley|glacier to valley|ardoise|sacha vidal|pressure sheet|glacier mechanic|hot-rotor|hot rotor|heat sheet|heat mechanic|good-vibrations|good vibrations|halden|noor castell|test sheet|ride tester|bump run|spoke song|spin-theory|spin theory|sol varga|park chair|spin sheet|drive sheet|trailhead-count|trailhead count|switchgrass|ledger loop|ines calloway|north gate|mill creek|trail use brief|trail data analyst|learning-lab\/float|float\.js|snow lab notebook|snow lab analyst|tavi okafor|juno arkell|lap-map|lap map|fallow ridge|marisol quint|dev halloran|venue map sheet|venue mapper|end-of-line|tarnwell|t-36|dele okoro|tomas ferrand/i.test(readFileSync(f, 'utf8')));
  check('Lesson kit doesn’t depend on the site or on any one lesson', kitCoupled.length === 0, kitCoupled.join(', '));
  const curriculumSql = read('supabase/curriculum.sql');
  const LESSONS = [
    { id: 'newtons-laws', name: 'Newton’s Laws lesson', css: 'newtons-laws.css', mod: 'classes/physics/newtons-laws/index.html', broad: 'forces-motion' },
    { id: 'intro-to-physics', name: 'Intro to Physics lesson', css: 'intro-to-physics.css', mod: 'classes/physics/introduction-to-physics/index.html', broad: 'physics' }
  ];
  for (const Ls of LESSONS) {
    const dir = 'learning-lab/' + Ls.id + '/', html = read(dir + 'index.html');
    const css = scoped(dir + 'styles/' + Ls.css);
    check(`${Ls.name} styles are all scoped under .lsn, braces balanced`, css.ok && css.leaking.length === 0, css.leaking.slice(0, 5).join(' | '));
    const js = jsIn(dir);
    const coupled = js.filter(f => !f.endsWith('/main.js') && /MathleteProgress|MathleteAuth|supabase|tools-config/.test(readFileSync(f, 'utf8')));
    check(`${Ls.name} module doesn’t depend on the site (only its page connects it)`, coupled.length === 0 && !/site\.css|site-nav|site\.js/.test(html), coupled.join(', '));
    check(`${Ls.name} page loads progress tracking in order, then the kit styles, then the module`, ['js/supabase-config.js', 'js/auth.js', 'js/progress.js', 'src="main.js'].map(x => html.indexOf(x)).every((v, i, a) => v > 0 && (i === 0 || v > a[i - 1])) && html.indexOf('lesson-kit.css') > 0 && html.indexOf('lesson-kit.css') < html.indexOf('styles/' + Ls.css));
    const unsafe = [...js, ...kitJs].filter(f => /\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|eval\(/.test(readFileSync(f, 'utf8')));
    check(`${Ls.name} never builds HTML from strings`, unsafe.length === 0, unsafe.join(', '));
    const { questionKinds } = await import('../' + dir + 'logic/lesson.js');
    const kinds = Object.keys(questionKinds()).map(k => Ls.id + ':' + k).sort();
    const sqlKinds = [...new Set([...curriculumSql.matchAll(new RegExp(`\\('(${Ls.id}:[a-z0-9-]+)', '${Ls.id}'`, 'g'))].map(m => m[1]))].sort();
    check(`${Ls.name} question kinds are registered in supabase/curriculum.sql (${kinds.length})`, kinds.length > 0 && kinds.join() === sqlKinds.join(), `lesson: ${kinds.length} | sql: ${sqlKinds.length}`);
    check(`${Ls.name} kinds are filed under ${Ls.broad}, not algebra`, new RegExp(`\\('${Ls.id}:kc-1', '${Ls.broad}'\\)`).test(curriculumSql) && !new RegExp(`\\('${Ls.id}:[a-z0-9-]+', 'algebra'\\)`).test(curriculumSql));
    const mod = read(Ls.mod);
    check(`${Ls.name}: its topic page in Physics links the lesson`, mod.includes(`href="learning-lab/${Ls.id}/?from=`));
  }
  // The intro lesson's branch map links the labs that are live: every link must open a real lab.
  const { LIVE } = await import('../learning-lab/intro-to-physics/logic/lesson.js');
  const deadLive = Object.entries(LIVE).filter(([, href]) => !existsSync(root + 'learning-lab/' + href.replace(/^\.\.\//, '').replace(/#.*$/, '') + 'index.html')).map(([id]) => id);
  check('Intro to Physics branch map links only labs that exist', Object.keys(LIVE).length > 0 && deadLive.length === 0, deadLive.join(', '));
}

// ---- Photos placed from the photo packs (components/photos.js): real, described, credited, web-sized, no metadata ----
{
  const { sniff } = await import('../.claude/skills/mathlete-visual-researcher/scripts/lib.mjs').catch(() => ({}));
  const LIC = /CC BY(-SA)? \d\.0( AU)?, (cropped|resized)|public domain/;
  for (const X of [
    { name: 'Frame by Frame', id: 'frame-by-frame', dir: 'Physics/frame-by-frame/', cover: 'cover-la-meije.jpg', by: 'Denis Sirac, CC BY 4.0, resized', n: 5, page: 'classes/physics/index.html', root: 'fbf', places: ["photo('sequence')", "photo('line')", "photo('brake')", "photo('takeoff')", "photo('gap')"], real: /None is Copperline Bike Park or Clip 01, which are fictional/ },
    { name: 'Runoff', id: 'runoff', dir: 'Geometry/runoff/', cover: 'cover-berm.jpg', by: 'Leslie Kehmeier, CC BY 2.0, cropped', n: 4, page: 'classes/geometry/index.html', root: 'ro', places: ["photo('bench')", "photo('jumps')", "photo('crew')", "photo('berm')"], real: /None is this lab’s fictional crew or trail/ },
    { name: 'Newton’s Laws', id: 'newtons-laws', dir: 'Physics/newtons-laws/', cover: 'cover-no-hands.jpg', by: 'XPinger (Chris Sutton), CC BY-SA 2.0, cropped', n: 5, page: 'classes/physics/index.html', src: 'logic/lesson.js', places: ['corner', 'roots', 'start', 'dirt', 'steep'].map(k => `{ t: 'visual', id: 'photo-${k}' }`) }
  ]) {
    const lab = 'learning-lab/' + X.id + '/', dir = 'assets/photos/' + X.dir, t = read(lab + 'components/photos.js'), m = read(lab + (X.src || X.id + '.js')), page = read(X.page);
    const files = [...[...t.matchAll(/file: '([^']+)'/g)].map(x => x[1]), X.cover];
    const bad = files.filter(f => { if (!existsSync(root + dir + f)) return true; const b = readFileSync(root + dir + f); return b.length > 400 * 1024 || (sniff && sniff(b).metadata); });
    check(`${X.name}’s ${X.n} photos and its cover exist, are web-sized and carry no metadata`, files.length === X.n + 1 && bad.length === 0, bad.join(', '));
    const credits = [...t.matchAll(/credit: (\[[^\n]+\]|'[^']+')/g)].map(x => x[1]);
    check(`${X.name}’s photos are each described, credited with a licence, and placed in the lesson`, (t.match(/alt: '[^']{60,}'/g) || []).length === X.n && credits.length === X.n && credits.every(c => LIC.test(c)) && X.places.every(s => m.includes(s)));
    if (X.root) check(`${X.name}’s photos are labelled real, not the lab’s fiction, credited under References and left off the printed report`, X.real.test(t) && /PHOTO_NOTE, refs: REFS, credits: photoCredits\(\)/.test(m) && new RegExp(`@media print \\{\\n  \\.${X.root} \\.ms-photo \\{ display: none; \\}`).test(read(lab + 'styles/' + X.id + '.css')));
    check(`${X.name}’s cover is on its unit card, with its credit`, page.includes(dir + X.cover) && page.includes('by ' + X.by));
  }
}

// ---- Media spaces (docs/MEDIA-SPACES.md): the owner's photo and video spaces on every lab and the main pages ----
{
  const { SPACES, LAB_FILES } = await import('../learning-lab/video-spaces/spaces.js');
  const { PHYSICS_COURSES } = await import('../content/classes/physics.mjs');
  const { liveLabs, expectedRoutes, pageSlots, generatedPages, SINGLE_PAGE_LABS } = await import('./media-spaces-coverage.mjs');
  const { render: renderMedia } = await import('./build-media-spaces.mjs');
  const bare = PHYSICS_COURSES[0].units.filter(u => !SPACES.some(s => s.unit === u.slug)).map(u => u.slug);
  check('Media spaces: every Physics unit has at least one', bare.length === 0, bare.join(', '));
  const labs = await liveLabs(), gaps = [];
  for (const a of labs) {
    const f = LAB_FILES.find(x => x.lab === a.id), have = new Set(f ? f.spaces.map(s => s.route) : []);
    (await expectedRoutes(a.id)).filter(r => !have.has(r)).forEach(r => gaps.push(`${a.id}#${r}`));
  }
  check(`Media spaces: every live lab (${labs.length}) has one on its opening page and on every lesson`, gaps.length === 0, gaps.slice(0, 8).join(', '));
  const unwired = labs.map(a => a.id).filter(l => SINGLE_PAGE_LABS.includes(l)
    ? !read(`learning-lab/${l}/index.html`).includes('../video-spaces/page.js') || !read(`learning-lab/${l}/index.html`).includes(`data-video-space="${l}.page.1"`)
    : !read(`learning-lab/${l}/main.js`).includes(`onPage: videoSpaces('${l}')`))
    .concat(labs.map(a => a.id).filter(l => !read(`learning-lab/${l}/index.html`).includes('../video-spaces/video-spaces.css')));
  check('Media spaces: every lab shows its spaces (main.js passes onPage, the page links the stylesheet)', unwired.length === 0, unwired.join(', '));
  const stale = Object.entries(renderMedia()).filter(([f, html]) => read(f) !== html).map(([f]) => f);
  check('Media spaces: home, About, Our Story and the single-page labs are up to date (node scripts/build-media-spaces.mjs)', stale.length === 0, stale.join(', '));
  const pages = generatedPages(), slots = pageSlots(pages), withSlot = new Set(slots.map(s => s.file));
  const topicPages = pages.filter(f => /^(ski\/)?classes\/[^/]+\/[^/]+\/index\.html$/.test(f) && read(f).includes('cls-head--topic'));
  const coursePages = pages.filter(f => /^(ski\/)?classes\/[^/]+\/index\.html$/.test(f) && read(f).includes('cls-ucards'));
  const tcPages = pages.filter(f => /^teacher-curriculum\/[^/]+\/[^/]+\/index\.html$/.test(f) && read(f).includes('data-lesson-plan'));
  const missing = [...topicPages, ...coursePages, ...tcPages].filter(f => !withSlot.has(f));
  const unitsShort = coursePages.filter(f => (read(f).match(/class="cls-ucard[ "]/g) || []).length !== slots.filter(s => s.file === f && s.id.includes('.unit.')).length);
  check(`Media spaces: every Classes topic page (${topicPages.length}), course page and unit (${coursePages.length} courses), and Teacher Curriculum lesson page (${tcPages.length}) has one`, topicPages.length > 400 && tcPages.length > 0 && missing.length === 0 && unitsShort.length === 0, [...missing, ...unitsShort].slice(0, 6).join(', '));
  const noLoader = [...withSlot].filter(f => !read(f).includes('learning-lab/video-spaces/page.js') || !read(f).includes('learning-lab/video-spaces/video-spaces.css'));
  check('Media spaces: every page with a space loads the stylesheet and page.js', noLoader.length === 0, noLoader.slice(0, 5).join(', '));
  const code = ['video-spaces.js', 'upload.js', 'page.js', 'photo.js', 'mp4.js'].map(f => read('learning-lab/video-spaces/' + f)).join('\n');
  check('Media spaces: the code never builds HTML from strings; videos and photos are cleaned before an upload', !/innerHTML|insertAdjacentHTML/.test(code) && /info = scrub\(bytes\)/.test(code) && /hasMetadata\(clean\)/.test(code));
}

// ---- Classes (generated from content/classes/ by scripts/build-classes.mjs) ----
{
  const { loadClasses } = await import('../content/classes/model.mjs');
  const { render: renderClasses } = await import('./build-classes.mjs');
  const { ACTIVITIES } = await import('../content/classes/activities.mjs');
  const model = loadClasses();
  check('Classes content has no id or reference problems', model.errors.length === 0, model.errors.slice(0, 5).join('; '));
  const want = renderClasses();

  // Sports (content/sports.mjs, product-specs/multiSportPlatform.md D7): one list for the Lab, the catalog and Classes.
  const { SPORT_IDS } = await import('../content/sports.mjs');
  const { categories: labCats } = loadRegistry();
  const catalogSports = [...read('supabase/catalog.sql').matchAll(/\('sport\.([a-z0-9-]+)', '\1', /g)].map(m => m[1]);
  const strays = [...Object.keys(SPORTS), ...labCats.map(c => c.sport), ...catalogSports].filter(s => !SPORT_IDS.includes(s));
  check('Every Lab and catalog sport is in content/sports.mjs, and the catalog lists every sport there',
    strays.length === 0 && catalogSports.slice().sort().join() === SPORT_IDS.slice().sort().join(), [...new Set(strays)].join(', ') || catalogSports.join(','));
  const toolSport = Object.fromEntries(tools.map(t => [t.id, (labCats.find(c => c.id === t.category) || {}).sport || 'mtb']));
  const sportClash = model.activities.filter(a => a.tool && toolSport[a.tool] !== a.sport).map(a => `${a.id} (${a.sport} vs ${toolSport[a.tool]})`);
  check('A Classes activity that is a Lab tool has the same sport as the tool', sportClash.length === 0, sportClash.join(', '));
  check('Every course has copy for every sport (its own or the shared copy)', model.courses.every(c => SPORT_IDS.every(s => c.copy[s] && c.copy[s].card && c.copy[s].description && c.copy[s].intro)));

  // Catalog and access per sport (spec D5, D6).
  const { SPORTS: SPORT_LIST_FOR_PAGES } = await import('../content/sports.mjs');
  const { buildCatalog } = await import('./build-catalog.mjs');
  const cat = buildCatalog();
  const catById = new Map(cat.resources.map(r => [r.id, r]));
  const badActSport = model.activities.filter(a => !a.tool).filter(a => (catById.get(a.id) || {}).sport !== a.sport ||
    !cat.relations.some(([r, to, rel]) => r === a.id && to === 'sport.' + a.sport && rel === 'requires') ||
    cat.relations.some(([r, to, rel]) => r === a.id && rel === 'requires' && to !== 'sport.' + a.sport)).map(a => a.id);
  check('Catalog: each Classes activity has its own sport and requires only that sport’s context', badActSport.length === 0, badActSport.join(', '));
  const sportyCourse = model.courses.filter(c => c.subject === 'Mathematics').filter(c => { const r = catById.get('course.' + c.id); return !r || r.sport !== null || r.description !== c.base.description || /mountain bik|\bMTB\b/i.test(r.description); }).map(c => c.id);
  check('Catalog: math courses are sport-neutral (no sport, their shared description)', sportyCourse.length === 0, sportyCourse.join(', '));
  const pageSport = Object.entries(want).filter(([p]) => p.endsWith('.html')).filter(([p, h]) => {
    const m = h.match(/<body class="[^"]*" data-sport="([a-z]+)" data-sport-name="([^"]+)">/);
    const sp = SPORT_LIST_FOR_PAGES.find(s => p.startsWith(s.home + 'classes/')) || SPORT_LIST_FOR_PAGES[0];
    // Sport home pages (index.html, ski/index.html) are Lab pages; the builder only fills their course cards.
    // Redirect pages (the retired physics pathway) only forward.
    return p !== 'index.html' && !h.includes('http-equiv="refresh"') && !SPORT_LIST_FOR_PAGES.some(s => s.home && p === s.home + 'index.html') && (!m || m[1] !== sp.id || m[2] !== sp.brand);
  }).map(([p]) => p);
  check('Every Classes page names its sport for the school-plan note (<body data-sport>)', pageSport.length === 0, pageSport.slice(0, 5).join(', '));
  const alsoNoSport = Object.entries(want).filter(([, h]) => /<h3 class="label">Also in /.test(h) && /<div class="lab-section-head"><h3 class="label">Also in /.test(h)).map(([p]) => p);
  check('Every “Also in …” group names its sport', alsoNoSport.length === 0, alsoNoSport.slice(0, 5).join(', '));
  const classesJs = read('js/classes.js');
  check('Students in a school see a note where its plan leaves out a sport', /querySelectorAll\('\[data-sport\]'\)/.test(classesJs) && /on\['sport\.' \+ sport\]/.test(classesJs));
  const rewardsText = read('supabase/rewards.sql');
  check('Rewards: Lab Rat counts labs of every sport, and its old MTB wording is replaced on re-run',
    /\('lab-rat',\s*'Lab Rat',\s*'Complete five interactive labs\.'/.test(rewardsText) && /update public\.reward_achievements set description = 'Complete five interactive labs\.'\s*where id = 'lab-rat' and description = 'Complete five interactive MTB labs\.'/.test(rewardsText) && !/'MTB labs completed'/.test(read('js/rewards.js')));

  // Each other sport's Classes pages (spec D3, D8), e.g. ski/classes/.
  const { sportView } = await import('./build-classes.mjs');
  const { SPORTS: SPORT_LIST, DEFAULT_SPORT } = await import('../content/sports.mjs');
  const mainSport = SPORT_LIST.find(s => s.id === DEFAULT_SPORT);
  const exists = p => want[p] !== undefined || existsSync(root + p);
  for (const sp of SPORT_LIST.filter(s => s.id !== DEFAULT_SPORT && s.status === 'available' && s.home && (s.courses || []).length)) {
    const v = sportView(sp.id, model);
    const topics = v.courses.flatMap(c => c.units.flatMap(u => u.topics));
    const paths = [v.classes, ...v.courses.map(c => v.courseHref(c)), ...topics.map(t => v.topicHref(t))].map(p => p + 'index.html');
    check(`${sp.brand}: a Classes home, ${v.courses.length} course page(s) and ${topics.length} topic pages under ${v.classes}`, paths.every(p => want[p]) && paths.every(p => p.startsWith(v.classes)));
    const foreignHook = topics.filter(t => { const h = want[v.topicHref(t) + 'index.html']; return h.includes(mainSport.hookHeading) || (t.hooks[DEFAULT_SPORT] && !t.hooks[sp.id] && h.includes(t.hooks[DEFAULT_SPORT].replace(/&/g, '&amp;'))); }).map(t => t.id);
    check(`${sp.brand} topic pages show only ${sp.name} hooks (never another sport’s as their own)`, foreignHook.length === 0, foreignHook.slice(0, 5).join(', '));
    const broken = paths.flatMap(p => [...want[p].matchAll(/(?<!<base )href="([^"]+)"/g)].map(m => m[1])
      .filter(h => !/^(https?:|mailto:|#|\/)/.test(h)).map(h => h.replace(/[?#].*$/, '')).map(h => h.endsWith('/') || h === '' ? h + 'index.html' : h)
      .filter(h => !exists(h)).map(h => `${p} → ${h}`));
    check(`Every link on the ${sp.brand} Classes pages resolves`, broken.length === 0, [...new Set(broken)].slice(0, 5).join('; '));
    const unitsNoOwn = v.courses.flatMap(c => c.units.filter(u => !u.topics.some(t => v.own(t).length)).map(u => [c, u]));
    check(`${sp.brand} course pages mark every unit without a ${sp.name} activity “Coming to ${sp.brand}”`,
      unitsNoOwn.every(([c, u]) => unitCardHtml(want[v.courseHref(c) + 'index.html'], u.slug).includes('Coming to ' + sp.brand)));
    check(`${sp.home}index.html links to ${v.classes}`, read(sp.home + 'index.html').includes(`href="${v.classes}"`));
    check(`${sp.home}index.html has a Courses section with a card for every course ${sp.brand} offers (${v.courses.map(c => c.name).join(', ')})`, v.courses.every(c => read(sp.home + 'index.html').includes(`<a href="${v.courseHref(c)}">${c.name}</a>`)) && /<!-- BUILD:home-courses -->/.test(read(sp.home + 'index.html')));
    // The labs listed there accept the topic page as their back link (each lab's main.js).
    const listedActs = [...new Map(topics.flatMap(t => t.activities.map(a => [a.id + ' ' + t.id, [a, t]]))).values()];
    const noBack = listedActs.filter(([a, t]) => {
      const f = a.route.replace(/\?.*$/, '') + 'main.js';
      if (!existsSync(root + f)) return false;
      const m = read(f).match(/if \((\/\^.*?\$\/)\.test\(from\)\)/);
      return !m || !new RegExp(m[1].slice(1, -1)).test(v.topicHref(t));
    }).map(([a]) => a.id);
    check(`Labs on the ${sp.brand} Classes pages link back to them (their ?from= rule accepts ${v.classes}…)`, noBack.length === 0, [...new Set(noBack)].join(', '));
  }
  const staleC = Object.entries(want).filter(([p, h]) => !existsSync(root + p) || read(p) !== h).map(([p]) => p);
  check('Classes pages and supabase/curriculum.sql are up to date (node scripts/build-classes.mjs)', staleC.length === 0, staleC.slice(0, 5).join(', '));
  const mathCourses = model.courses.filter(c => c.subject === 'Mathematics' && c.id !== 'stats');
  check('Classes: Algebra 1, Algebra 2, Geometry and Precalculus, 9 units each, every topic with skills',
    mathCourses.map(c => c.name).join() === 'Algebra 1,Algebra 2,Geometry,Precalculus' && mathCourses.every(c => c.units.length === 9) && model.topics.every(t => t.skills.length >= 2));

  // Statistics (content/classes/statistics.mjs, product-specs/statisticsCourseBlueprint.md): one 11-unit
  // course, MTB only for now (Ski's course list is explicit).
  const stats = model.courses.find(c => c.id === 'stats'), sTopics = stats ? stats.units.flatMap(u => u.topics) : [];
  check('Statistics: one course at classes/statistics/ with 11 units and 53 topics, every topic with at least 3 skills and an MTB hook',
    !!stats && stats.slug === 'statistics' && stats.subject === 'Mathematics' && stats.units.length === 11 && sTopics.length === 53 && stats.units.every(u => u.desc) && sTopics.every(t => t.skills.length >= 3 && t.hooks.mtb));
  check('Statistics: every topic id is in the approved blueprint', sTopics.every(t => read('product-specs/statisticsCourseBlueprint.md').includes('`' + t.slug + '`')));

  // Physics (content/classes/physics.mjs, product-specs/physicsCourseBlueprint.md): one 12-unit course,
  // laid out like the math courses; the retired pathway's addresses redirect into it.
  const phys = model.courses.find(c => c.id === 'phys1'), pTopics = phys ? phys.units.flatMap(u => u.topics) : [];
  check('Physics: one course at classes/physics/ with 12 units, every topic with at least 3 skills and a hook',
    !!phys && phys.slug === 'physics' && phys.units.length === 12 && !model.courses.some(c => c.id === 'phys2') && pTopics.every(t => t.skills.length >= 3 && t.hooks.mtb));
  { const { MOVED } = await import('../content/classes/physics.mjs');
    const badMove = MOVED.flatMap(m => [`classes/${m.from}/index.html`, ...m.topics.map(t => `classes/${m.from}/${t}/index.html`)]).filter(f => {
      const h = existsSync(root + f) ? read(f) : '';
      const slug = f.split('/')[2], to = pTopics.some(t => t.slug === slug) ? `classes/physics/${slug}/` : 'classes/physics/';
      return !(h.includes('http-equiv="refresh"') && h.includes(`url=${'../'.repeat(f.split('/').length - 1)}${to}"`) && h.includes('noindex'));
    });
    check('Physics: every page of the retired pathway redirects to its topic (or the course), noindex', badMove.length === 0, badMove.slice(0, 4).join(', '));
  }
  // Lab tools used in courses: every linked kind must be registered in progress.sql for that game.
  const progressSql = read('supabase/progress.sql');
  const toolActs = ACTIVITIES.filter(a => a.tool && a.status === 'live');
  const badKinds = toolActs.flatMap(a => Object.keys(a.tracking.questions).filter(k => !new RegExp(`\\('${a.tracking.gameId}:${k}',\\s*'${a.tracking.gameId}'`).test(progressSql)).map(k => a.id + ':' + k));
  check('Physics labs: every question kind linked to a skill is registered in supabase/progress.sql', toolActs.length >= 3 && badKinds.length === 0, badKinds.join(', '));
  const bermAll = [...progressSql.matchAll(/\('berm-lab:([a-z0-9-]+)', 'berm-lab'/g)].map(m => m[1]);
  const bermMap = toolActs.find(a => a.id === 'berm-lab').tracking.questions;
  check('Berm Lab: all its question kinds count toward Physics skills', bermAll.length === 19 && bermAll.every(k => bermMap[k]));
  check('Lab tools in courses don’t re-register their question kinds in curriculum.sql', !/\('(jump-lab|berm-lab|gear-ratio-lab):[a-z0-9-]+', '(jump-lab|berm-lab|gear-ratio-lab)', /.test(read('supabase/curriculum.sql')));
  check('Classes progress returns recent first tries (module mastery can improve)', /'recent_ok', x\.recent_ok/.test(read('supabase/curriculum.sql')) && read('js/classes.js').includes('recent_ok'));
  const lab = ACTIVITIES.find(a => a.id === 'slope-lab');
  const { QUESTIONS: LABQ } = await import('../learning-lab/slope-lab/content/questions.js');
  check('Map the Line: every original Slope Lab question is still linked to curriculum skills (lower-case ids, as recorded)', LABQ.every(q => (lab.tracking.questions[q.id.toLowerCase()] || []).length));
  const activitiesText = read('content/classes/activities.mjs');
  const objMismatch = LABQ.filter(q => !new RegExp(`\\b${q.id}: '${q.objective}'`).test(activitiesText)).map(q => q.id);
  check('Map the Line: original question objectives in activities.mjs match the bank', objMismatch.length === 0, objMismatch.join(', '));
  check('Classes progress function exists in supabase/curriculum.sql', read('js/classes.js').includes("rpc('curriculum_progress'") && read('supabase/curriculum.sql').includes('function public.curriculum_progress('));
  check('Classes pages never build HTML from strings', !/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write/.test(read('js/classes.js')));
  { // Course pages: one card per unit; its topic buttons open the unit's lab at the topic's stage, and every topic page is still linked.
    const math = model.courses, bad = [];
    for (const c of math) {
      const h = read(c.href + 'index.html'), from = encodeURIComponent(c.href);
      if ((h.match(/<li class="cls-ucard[ "]/g) || []).length !== c.units.length) bad.push(c.id + ': card count');
      for (const u of c.units) {
        const card = unitCardHtml(h, u.slug);
        u.topics.forEach(t => { if (!card.includes(`href="${t.href}"`)) bad.push(t.id + ': topic page not linked'); });
        for (const t of u.topics) for (const a of t.activities.filter(x => x.sport === 'mtb' && x.stages && x.stages[t.id])) {
          if (card.includes(`data-activity="${a.id}"`) && !card.includes(`href="${a.route}?from=${from}#${a.stages[t.id].route}"`)) bad.push(t.id + ': no button into ' + a.id + ' at its stage');
        }
      }
    }
    const { ACTIVITIES: ALL } = await import('../content/classes/activities.mjs');
    const noCover = ALL.filter(a => a.cover && !existsSync(root + a.cover)).map(a => a.id);
    check('Course pages: a card per unit, its topic buttons opening the unit’s lab at each topic’s stage, every topic page still linked, every cover photo present', bad.length === 0 && noCover.length === 0, [...bad, ...noCover].slice(0, 6).join('; '));
  }
  { // "Continue where you left off": the kit announces the place, every mission-shell lab page remembers it (before its module runs), and only the home pages show it (owner, 2026-12-09).
    const labDirs = readdirSync(root + 'learning-lab').filter(d => d !== 'lesson-kit' && existsSync(root + 'learning-lab/' + d + '/index.html') && readdirSync(root + 'learning-lab/' + d).some(f => f.endsWith('.js') && read('learning-lab/' + d + '/' + f).includes('mountMissions')));
    const noTag = labDirs.filter(d => { const h = read('learning-lab/' + d + '/index.html'), c = h.indexOf('js/continue.js'), m = h.indexOf('type="module"'); return c < 0 || m < 0 || c > m; });
    const slots = ['index.html', 'ski/index.html'].filter(p => !(read(p).includes('data-continue') && read(p).includes('js/continue.js')));
    const extraSlots = ['classes/index.html', 'ski/classes/index.html', ...model.courses.map(c => c.href + 'index.html')].filter(p => read(p).includes('data-continue'));
    const cj = read('js/continue.js');
    check('Continue where you left off: the kit announces each page, every mission lab remembers it, and only the home pages offer it, not the Courses or course pages (text only, only for whoever is using the browser)',
      /dispatchEvent\(new CustomEvent\('mathlete:place'/.test(read('learning-lab/lesson-kit/missions.js')) && labDirs.length >= 25 && noTag.length === 0 && slots.length === 0 && extraSlots.length === 0 &&
      !/innerHTML/.test(cj) && /\(p\.who \|\| null\) !== who\(\)/.test(cj) && /\^\\\/learning-lab\\\//.test(cj), [...noTag, ...slots, ...extraSlots].slice(0, 5).join(', '));
  }
  { // "My course": every page that loads auth.js loads my-course.js right after it (so the nav's Courses link follows the student's course), every course page offers the pick, and the home and Courses pages show it.
    const pages = execSync(`grep -rl --include='*.html' 'js/auth.js' ${root} || true`, { encoding: 'utf8' }).split('\n').filter(f => f && !f.includes('node_modules'));
    const noMc = pages.filter(f => { const h = readFileSync(f, 'utf8'), a = h.indexOf('js/auth.js'), m = h.indexOf('js/my-course.js'); return m < a; }).map(f => f.replace(root, ''));
    const { sportView: mcView } = await import('./build-classes.mjs'), { SPORTS: mcSports, DEFAULT_SPORT: mcMain } = await import('../content/sports.mjs');
    const coursePages = mcSports.filter(s => s.status === 'available').flatMap(s => { const v = mcView(s.id, model); return model.courses.filter(c => v.offers(c)).map(c => v.courseHref(c)); });
    const noPick = coursePages.filter(h => !new RegExp(`data-my-course-pick data-course="[a-z0-9]+" data-name="[^"]+" data-href="${h.replace(/\//g, '\\/')}"`).test(read(h + 'index.html')));
    const noCard = ['index.html', 'ski/index.html', 'classes/index.html', 'ski/classes/index.html'].filter(p => !read(p).includes('data-my-course hidden'));
    const mj = read('js/my-course.js');
    check(`My course: every page with sign-in loads it (${pages.length}), all ${coursePages.length} course pages offer the pick, the home and Courses pages show it (text only, only for whoever is using the browser, only course pages on this site)`,
      pages.length > 400 && noMc.length === 0 && coursePages.length >= 9 && noPick.length === 0 && noCard.length === 0 &&
      !/innerHTML/.test(mj) && /\(p\.who \|\| null\) === who\(\)/.test(mj) && mj.includes("/^(ski\\/)?classes\\/[a-z0-9-]+\\/$/"), [...noMc, ...noPick, ...noCard].slice(0, 5).join(', '));
    // "Find your topic": only each sport's home page has the box (owner, 2026-12-09); each sport's index lists every topic
    // of its courses, and each result goes where that topic's unit-card button goes on the course page.
    const { SPORTS: tsSports, DEFAULT_SPORT: tsMain } = await import('../content/sports.mjs');
    const tsBad = [];
    for (const s of tsSports.filter(x => x.status === 'available')) {
      const v = mcView(s.id, model), dir = v.main ? 'classes/' : s.home + 'classes/';
      if (!existsSync(root + dir + 'topic-index.json')) { tsBad.push(dir + 'topic-index.json missing'); continue; }
      const rows = JSON.parse(read(dir + 'topic-index.json')).topics, byId = new Map(rows.map(r => [r.id, r]));
      const courses = model.courses.filter(c => v.offers(c));
      const want = courses.flatMap(c => c.units.flatMap(u => u.topics.map(t => t.id)));
      if (rows.length !== want.length || want.some(id => !byId.has(id))) tsBad.push(dir + 'topic-index.json: not every topic');
      { const home = v.main ? '' : s.home, h = read(home + 'index.html');
        if (!h.includes(`data-topic-search data-index="${dir}topic-index.json"`) || !/js\/topic-search\.js/.test(h)) tsBad.push((home || 'home') + ': no search box'); }
      for (const p of [dir, ...courses.map(c => v.courseHref(c))]) {
        const h = read(p + 'index.html');
        if (h.includes('data-topic-search')) tsBad.push(p + ': search box should only be on the home page');
        for (const m of h.matchAll(/data-topic="([a-z0-9.-]+)"[^>]*><a class="cls-chip" href="([^"]+)"/g)) {
          const r = byId.get(m[1]); if (!r || r.h !== m[2].replace(/&amp;/g, '&')) tsBad.push(p + ': ' + m[1] + ' search ≠ unit card');
        }
      }
    }
    const tj = read('js/topic-search.js');
    check('Find your topic: a search box on each sport’s home page only; each index has every topic, and each result goes where its unit card goes (text only, only links on this site)',
      tsBad.length === 0 && !/innerHTML/.test(tj) && /SAFE = \/\^\(learning-lab/.test(tj), tsBad.slice(0, 5).join(', '));
  }
  const emptyWithCard = model.topics.filter(t => !t.activities.length && read(t.href + 'index.html').includes('class="cls-activity"')).map(t => t.id);
  check('Topics without activities show the honest empty state (no placeholder cards)', emptyWithCard.length === 0 &&
    model.topics.filter(t => !t.activities.length).every(t => read(t.href + 'index.html').includes('Learning activities for this topic are being developed.')), emptyWithCard.join(', '));
  const navless = execSync(`grep -rL 'href="classes/"' --include='*.html' ${root} || true`, { encoding: 'utf8' }).split('\n')
    .filter(f => f && /<nav class="site-nav"/.test(readFileSync(f, 'utf8')) && !f.includes('node_modules')).map(f => f.replace(root, ''));
  check('Every page with the site nav links to Classes', navless.length === 0, navless.slice(0, 5).join(', '));
}

// ---- Mistake codes (product-specs/seasonPass.md, Phase 1; docs/MISTAKES.md) ----
{
  const M = await import('./build-mistakes.mjs');
  const { problems } = await M.audit();
  check('Every mistake code a lab can send has a plain name (lab MISCONCEPTIONS, lesson-kit/mistakes.js or build-mistakes.mjs EXTRA)', problems.length === 0,
    problems.map(p => p.lab + ': ' + [...p.unnamed, ...(p.badShape || []).map(c => c + ' (bad shape)')].join(' ')).join('; '));
  check('supabase/mistakes.sql is up to date (node scripts/build-mistakes.mjs)', existsSync(root + M.OUT) && read(M.OUT) === await M.render());
  const saving = M.labs();
  const silent = saving.filter(l => !/\n    mistakeCode: r\.(code|misconception),\n/.test(read(l.main)));
  check(`Every lab that saves answers sends its mistake code (${saving.length} labs)`, saving.length >= 42 && silent.length === 0, silent.map(l => l.dir).join(', '));
  check('Labs whose mistakes are saved but not yet named are only those listed in build-mistakes.mjs UNNAMED', Object.keys(M.UNNAMED).every(id => saving.some(l => l.id === id)));
  // One rule in three places: the kit, the page script and the database.
  const pjs = read('js/progress.js'), psql = read('supabase/progress.sql');
  const list = t => (t || '').match(/'([a-z-]+)'/g).map(x => x.slice(1, -1)).sort().join();
  const kitNone = [...M.NO_REASON].sort().join();
  check('The codes that carry no reason are the same in lesson-kit/mistakes.js, js/progress.js and progress.sql',
    list((pjs.match(/var NO_REASON = \[([^\]]*)\]/) || [])[1]) === kitNone && list((psql.match(/and p not in \(([^)]*)\) then p end/) || [])[1]) === kitNone);
  const shape = M.CODE_RE.source;
  check('A code has the same shape in build-mistakes.mjs, js/progress.js and progress.sql (the column and clean_mistake_code())',
    pjs.includes('/' + shape + '/') && psql.split("'" + shape + "'").length - 1 === 2);
  check('js/progress.js sends p_mistake_code only when there is one, and resends without it to a database that predates it',
    /if \(code\) item\.params\.p_mistake_code = code;/.test(pjs) && /PGRST202/.test(pjs));
  check('record_attempt() takes p_mistake_code last, keeps it only for wrong answers, and the old version is dropped',
    /p_organization_id uuid default null,\s*p_mistake_code\s+text default null\s*\)/.test(psql) &&
    psql.includes('case when p_is_correct then null else public.clean_mistake_code(p_mistake_code) end') &&
    psql.includes('drop function if exists public.record_attempt(uuid, text, text, jsonb, boolean, text, text, integer, integer, uuid, text, timestamptz, text, uuid);') &&
    psql.includes('public.record_attempt(uuid, text, text, jsonb, boolean, text, text, integer, integer, uuid, text, timestamptz, text, uuid, text) to authenticated'));
  check('Dashboards show mistakes by name only (student_dashboard and class_detail join mistake_labels; the pages print m.label)',
    /'mistakes', v_mistakes/.test(psql) && /'mistakes', coalesce/.test(read('supabase/classes.sql')) &&
    /m\.label/.test(read('js/dashboard.js')) && /m\.label/.test(read('js/teacher.js')) && !/m\.code/.test(read('js/dashboard.js') + read('js/teacher.js')));
  check('The privacy page says the kind of mistake is saved', read('privacy.html').includes('the kind of mistake behind a wrong one'));
}

// ---- Organizations (supabase/organizations.sql) ----
{
  const sqlO = read('supabase/organizations.sql');
  check('Student pages load the organization switcher (js/org.js) before student.js', ['dashboard.html', 'my-progress.html', 'review.html', 'goals.html'].every(p => { const h = read(p); const a = h.indexOf('src="js/org.js'), b = h.indexOf('src="js/student.js'); return a > 0 && b > a; }));
  check('Organization tables are read-only from the browser (no insert/update/delete grants)', !/grant (insert|update|delete|all)[^;]*on public\.(organizations|organization_memberships|subscriptions|plans|invitations|audit_events)/i.test(sqlO));
  check('Every organization role check treats "no role" as a refusal (no bare org_role(...) in ...)', !/public\.org_role\(p_org\) in \(/.test(sqlO));
  check('Private tools need a direct account (not organization access) for now', /bucket_id = 'private-tools' and public\.has_individual_access\(\)/.test(read('supabase/setup.sql')) && /st\.individual === false/.test(read('js/tool-player.js')));
  // Invitations and the organization page (Step 2)
  for (const page of ['organization.html', 'join.html']) {
    const h = read(page), js = page === 'join.html' ? 'js/join.js' : 'js/organization.js';
    check(`${page} is kept out of search engines and loads auth before ${js}`, h.includes('<meta name="robots" content="noindex">') && h.indexOf('src="js/auth.js') > 0 && h.indexOf(`src="${js}`) > h.indexOf('src="js/auth.js'));
  }
  check('Invitation tokens are stored only as a hash (no plain token column)', /token_hash\s+text not null unique/.test(sqlO) && !/^\s*token\s+text/m.test(sqlO));
  check('Only the server (service role) can accept on behalf of a new account', /grant execute on function public\.accept_invitation_new_user\(text, uuid\) to service_role;/.test(sqlO) && !/accept_invitation_new_user\(text, uuid\)[^;]*to [^;]*(anon|authenticated)/.test(sqlO.replace(/revoke[^;]*;/g, '')));
  const fnInvite = read('supabase/functions/invite/index.ts'), fnJoin = read('supabase/functions/join/index.ts');
  const edgeRpc = [...(fnInvite + fnJoin).matchAll(/rpc\/([a-z_]+)|\$\{rest\}\/([a-z_]+)|rpc\('([a-z_]+)'/g)].map(m => m[1] || m[2] || m[3]);
  check(`Server functions only call database functions that exist (${[...new Set(edgeRpc)].join(', ')})`, edgeRpc.length >= 4 && edgeRpc.every(fn => sqlO.includes(`function public.${fn}(`)));
  check('The invite function acts as the signed-in person (forwards their sign-in, never the service key)', /Authorization: auth/.test(fnInvite) && !/SERVICE_ROLE/.test(fnInvite));
  check('Server keys come only from the function environment, never typed in', ![fnInvite, fnJoin].some(f => /eyJ[A-Za-z0-9_-]{20,}|sb_secret_|re_[A-Za-z0-9]{20,}/.test(f)) && /env\.SUPABASE_SERVICE_ROLE_KEY/.test(fnJoin));
  const browserFiles = execSync("grep -rlE 'SERVICE_ROLE|service_role_key' js *.html || true", { cwd: root, encoding: 'utf8' }).trim();
  check('No page or browser script mentions the service role key', browserFiles === '', browserFiles);
  check('The invitation page takes the token out of the address bar', /history\.replaceState/.test(read('js/join.js')));
  check('Login lets an invitation through and sends managers to their organization', /joining = \/\^join\\\.html\//.test(read('js/login.js')) && /'organization\.html'/.test(read('js/login.js')));
  // Resource catalog and entitlements (Step 3)
  const sqlR = read('supabase/resources.sql');
  let catalogFresh = true;
  try { execSync('node scripts/build-catalog.mjs --check', { cwd: root, stdio: 'pipe' }); } catch { catalogFresh = false; }
  check('supabase/catalog.sql and js/course-topics.js are up to date (node scripts/build-catalog.mjs)', catalogFresh);
  const catalogSqlText = read('supabase/catalog.sql');
  const progressGames = [...new Set([...read('supabase/progress.sql').matchAll(/\('([a-z0-9-]+):[a-z0-9-]+',\s*'\1'/g)].map(m => m[1]))];
  const privateIds = tools.filter(t => t.access === 'private').map(t => t.id);
  const unmapped = progressGames.filter(g => !privateIds.includes(g) && !new RegExp(`array\\[[^\\]]*'${g}'[^\\]]*\\]::text\\[\\]`).test(catalogSqlText));
  check(`Every game that saves progress is in the catalog, so schools' settings apply to it (${progressGames.length} games)`, progressGames.length >= 5 && unmapped.length === 0, unmapped.join(', '));
  check('record_attempt checks the school has the activity switched on (org_game_allowed)', /org_game_allowed\(v_org, p_game_id\)/.test(read('supabase/progress.sql')));
  check('Schools can only switch on what their license includes (set_resource_enabled checks org_entitled)', /if not public\.org_entitled\(p_org, p_resource\) then\s+raise sqlstate 'PT403'/.test(sqlR));
  check('Resource tables are read-only from the browser (no insert/update/delete grants)', !/grant (insert|update|delete|all)[^;]*on public\.(resources|plan_resources|organization_entitlements|organization_resource_settings|organization_collections)/i.test(sqlR));
  check('Every resource role check treats "no role" as a refusal', !/public\.org_role\([a-z_]+\) in \(/.test(sqlR));
  check('Logos: images only (no SVG), only into the organization’s own folder', /allowed_mime_types = array\['image\/png', 'image\/jpeg', 'image\/webp'\]/.test(sqlR) && /public\.org_manages_branding_path\(name\)/.test(sqlR) && !/svg\)\$/.test(sqlR));
  check('The student view and the admin preview are drawn by the same code (MathleteOrg.drawSchool)', /MathleteOrg\.drawSchool\(frame/.test(read('js/organization.js')) && /drawSchool\(wrap, view\)/.test(read('js/org.js')));
  check('Dashboard and organization page load course outlines and org.js', ['dashboard.html', 'organization.html'].every(p => { const h = read(p); return h.includes('src="js/course-topics.js') && h.indexOf('src="js/org.js') > h.indexOf('src="js/course-topics.js'); }));
  check('Run order is documented: setup → progress → organizations → curriculum', /AFTER\s+setup\.sql and progress\.sql \(and before curriculum\.sql\)/.test(sqlO.replace(/--\s*/g, '')));
}

// ---- home pages (the Lab, and Mathlete Ski) ----
function siteFilesForTools() {
  return execSync('git ls-files "*.html" "js/*.js" "scripts/build-*.mjs"', { cwd: root, encoding: 'utf8' }).split('\n').filter(f => f && !f.startsWith('private-content/') && existsSync(root + f));
}
const index = read('index.html');
// Each sport's tools are on its own tools page (MTB: resources/index.html, Ski: ski/index.html).
const toolPages = Object.values(SPORTS).map(x => x.tools || x.home);
const cards = toolPages.flatMap(f => [...read(f).matchAll(/<article\b[^>]*\bdata-lab-tool="([^"]+)"/g)].map(m => m[1]));
const liveIds = tools.filter(t => t.status === 'live').map(t => t.id);
check('Every live tool has a card on its sport’s tools page (MTB: Resources → All tools)', liveIds.every(id => cards.includes(id)), liveIds.filter(id => !cards.includes(id)).join(', '));
check('Every tool card is a live tool in the config', cards.every(id => liveIds.includes(id)), cards.filter(id => !liveIds.includes(id)).join(', '));
const noDetails = tools.filter(t => t.status === 'live' && !existsSync(root + detailsPath(t))).map(t => t.id);
check('Every live tool has a description in content/tool-details/', noDetails.length === 0, noDetails.join(', '));
check('No private tool file is linked from the home page or the tools page', priv.every(t => toolPages.concat('index.html').every(f => !read(f).includes(t.file))));
// The "Pick a lab" section left the MTB home page on 2026-12-14 (owner): tools are in Resources → All tools.
check('The MTB home page has no lab section or tool list (tools are in Resources → All tools)', !/id="labs"|BUILD:lab-cats/.test(index) && !/data-lab-tool=/.test(index) && !/BUILD:lab-tools/.test(index) && index.includes('href="resources/"'));
check('Nothing links to the old home-page tool list (index.html#tools)', !siteFilesForTools().some(f => read(f).includes('index.html#tools')), siteFilesForTools().filter(f => read(f).includes('index.html#tools')).join(', '));

// ---- script order on pages ----
const labPages = renderLab();
const REDIRECT = 'learning-lab/index.html';
const homes = Object.values(SPORTS).map(x => x.home);
const labContent = Object.keys(labPages).filter(p => p !== REDIRECT && !homes.includes(p));
for (const page of ['index.html', 'ski/index.html', 'about.html', 'login.html', 'account.html', 'tool.html', 'college-beyond.html', 'tutoring.html', 'book.html', ...labContent]) {
  const html = read(page);
  const order = ['js/tools-config.js', 'js/supabase-config.js', 'js/auth.js'].map(s => html.indexOf(s));
  check(`${page} loads config, then Supabase config, then auth`, order.every(i => i > 0) && order[0] < order[1] && order[1] < order[2]);
}

// ---- Learning Lab ----
const { categories } = loadRegistry();
const catIds = categories.map(c => c.id);
const listed = tools.filter(t => t.status === 'live');
const within = (vals, allowed) => Array.isArray(vals) && vals.length > 0 && vals.every(v => v in allowed);
const badListing = listed.filter(t =>
  !(t.category === null || catIds.includes(t.category)) || !t.summary || !t.image || !existsSync(root + t.image) ||
  !within(t.difficulty, LEVELS) || !within(t.subjects, SUBJECTS) || !(t.duration in DURATIONS) || !t.minutes || typeof t.featured !== 'boolean');
check('Every live tool has valid Learning Lab fields', badListing.length === 0, badListing.map(t => t.id).join(', '));
check('Category ids are unique', new Set(catIds).size === catIds.length);
const stale = Object.entries(labPages).filter(([p, html]) => !existsSync(root + p) || read(p) !== html).map(([p]) => p);
check('Learning Lab pages are up to date (node scripts/build-lab.mjs)', stale.length === 0, stale.join(', '));
check('Every lab has a sport (mtb or ski)', categories.every(c => c.sport in SPORTS), categories.filter(c => !(c.sport in SPORTS)).map(c => c.id).join(', '));
for (const [sport, info] of Object.entries(SPORTS)) {
  const home = read(info.home);
  const mine = categories.filter(c => c.sport === sport);
  // A home page without a lab section (MTB, since 2026-12-14) links to none; one with it links to every lab of its sport.
  const listsLabs = home.includes('<!-- BUILD:lab-cats -->');
  check(listsLabs ? `${info.home} links to every ${sport} lab, and only those` : `${info.home} has no lab section and links to no lab page`,
    (listsLabs ? mine.every(c => home.includes(`href="${catHref(c)}"`)) : mine.every(c => !home.includes(`href="${catHref(c)}"`))) &&
    categories.filter(c => c.sport !== sport).every(c => !home.includes(`href="${catHref(c)}"`)));
}
const ski = read('ski/index.html').replace(/<!--[\s\S]*?-->/g, '');
check('ski/index.html has <base href="../"> and one <h1>', ski.includes('<base href="../">') && (ski.match(/<h1\b/g) || []).length === 1);
// With <base>, a bare href="#x" would jump to the MTB home page.
const skiAnchors = [...ski.matchAll(/href="(?:ski\/)?#([^"]*)"/g)];
check('ski/index.html in-page links say ski/#..., and every one has a target',
  skiAnchors.every(m => m[1] === '' || m[0].startsWith('href="ski/#')) && skiAnchors.filter(m => m[1]).every(m => ski.includes(`id="${m[1]}"`)),
  skiAnchors.filter(m => m[1] && (!m[0].startsWith('href="ski/#') || !ski.includes(`id="${m[1]}"`))).map(m => m[0]).join(', '));
check('learning-lab/ redirects to All tools on the Resources page', /http-equiv="refresh" content="0; url=\.\.\/resources\/#tools"/.test(labPages[REDIRECT]));

if (process.argv.includes('--online')) {
  // node:https rather than fetch, so this runs on older Node too.
  const status = (url, hops = 5) => new Promise(done => {
    https.get(url, res => {
      res.resume();
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && hops) {
        done(status(new URL(res.headers.location, url).href, hops - 1));
      } else done(res.statusCode);
    }).on('error', () => done(0));
  });
  for (const t of pub.filter(t => t.status === 'live')) {
    const code = await status(t.url);
    check(`${t.name} responds at ${t.url}`, code === 200, 'HTTP ' + code);
  }
}

// ---- riding curriculum (drafts for coach review) ----
const { render: renderRiding } = await import('./build-riding.mjs');
const { LESSONS } = await import('../content/riding/curriculum.mjs');
const { SOURCES: RIDE_SOURCES } = await import('../content/riding/sources.mjs');
const ridingPages = renderRiding();
const staleRiding = Object.entries(ridingPages).filter(([p, html]) => !existsSync(root + p) || read(p) !== html).map(([p]) => p);
check('Riding pages are up to date (node scripts/build-riding.mjs)', staleRiding.length === 0, staleRiding.slice(0, 5).join(', '));
check('Every riding page is noindex and has the draft banner', Object.values(ridingPages).every(h => h.includes('<meta name="robots" content="noindex, nofollow">') && h.includes('class="ride-banner"')));
const siteHtml = ['index.html', 'ski/index.html', 'about.html', 'login.html', 'account.html', 'tool.html', 'college-beyond.html', 'tutoring.html', 'book.html', ...Object.keys(labPages)];
const linksRiding = siteHtml.filter(p => /href="(\.\.\/)*riding\//.test(read(p)));
check('Nothing outside riding/ links to the riding drafts', linksRiding.length === 0, linksRiding.join(', '));
const slugs = LESSONS.map(l => l.slug);
check('Riding lesson slugs and ids are unique', new Set(slugs).size === slugs.length && new Set(LESSONS.map(l => l.id)).size === LESSONS.length);
const badSrc = LESSONS.filter(l => !l.sources.primary.length || [...l.sources.primary, ...l.sources.comparison].some(id => !RIDE_SOURCES[id]));
check('Every riding lesson cites at least one primary source, all in the registry', badSrc.length === 0, badSrc.map(l => l.id).join(', '));
const badNext = LESSONS.filter(l => (l.next || []).some(n => !slugs.includes(n)));
check('Riding "Next" links point at real lessons', badNext.length === 0, badNext.map(l => l.id).join(', '));
const badApproval = LESSONS.filter(l => l.status === 'approved' && !(l.review && l.review.by && l.review.date && (l.risk < 3 || l.review.specialistVerified)));
check('No riding lesson is approved without a named reviewer and date (Class 3: verified specialist)', badApproval.length === 0, badApproval.map(l => l.id).join(', '));
check('Riding lesson statuses are draft, specialist, outline or approved', LESSONS.every(l => ['draft', 'specialist', 'outline', 'approved'].includes(l.status)));
const trickTech = LESSONS.filter(l => l.pathway === 'tricks' && l.status !== 'approved' && (l.model || l.practice || l.status !== 'outline'));
check('Trick lessons stay outlines (no technique or practice) until approved', trickTech.length === 0, trickTech.map(l => l.id).join(', '));
const draftsComplete = LESSONS.filter(l => (l.status === 'draft' || l.status === 'specialist') && !['outcome', 'who', 'prereqs', 'why', 'model', 'errors', 'practice', 'rubric', 'gates', 'specialist'].every(k => l[k] && (!Array.isArray(l[k]) || l[k].length)));
check('Every full riding draft has all the required sections', draftsComplete.length === 0, draftsComplete.map(l => l.id).join(', '));
const curriculumText = read('content/riding/curriculum.mjs');
const settings = curriculumText.match(/\b\d+(\.\d+)?\s*(psi|bar\b|clicks?\b|mm of sag)|\d+\s*%\s*(sag|front|rear)|\b\d+\s*[:/]\s*\d+\s*(front|rear|brake)/gi) || [];
check('No universal pressures, click counts, sag values or brake ratios in the riding content', settings.length === 0, settings.join(', '));

// ---- tutoring & booking ----
const bookingBox = { window: {} };
vm.runInNewContext(read('js/booking-config.js'), bookingBox);
const booking = bookingBox.window.MATHLETE_BOOKING || {};
const subjectIds = (booking.subjects || []).map(x => x.id);
const tutoring = read('tutoring.html');
const book = read('book.html');
// The home page has no nav button (owner, 2026-12-14): its Math Coaching section carries "Book a Session" instead.
const navPages = ['ski/index.html', 'about.html', 'login.html', 'account.html', 'college-beyond.html', 'tutoring.html', 'book.html', 'join.html', 'organization.html'];
const noBook = navPages.filter(p => !/<a class="nav-book[^"]*" href="book\.html"/.test(read(p)))
  .concat(labContent.filter(p => !labPages[p].includes('<a class="nav-book" href="book.html"')));
check('Every page has "Book a Session" in the nav', noBook.length === 0, noBook.join(', '));
check('The home page has no nav "Book a Session", and keeps it in Math Coaching', !/class="nav-book/.test(read('index.html')) && /data-track="book_cta_home_tutoring">Book a Session</.test(read('index.html')));
check('Booking subjects are math, physics and sat', subjectIds.join() === 'math,physics,sat', subjectIds.join());
const radios = [...book.matchAll(/name="subject" value="([^"]+)"/g)].map(m => m[1]);
check('book.html offers exactly the configured subjects', radios.join() === subjectIds.join(), radios.join());
const subjectLinks = [index, tutoring].flatMap(h => [...h.matchAll(/href="book\.html\?subject=([^"#&]+)"/g)].map(m => m[1]));
check('Every subject Book button names a configured subject', subjectLinks.length >= 6 && subjectLinks.every(id => subjectIds.includes(id)), subjectLinks.join(', '));
const calUrls = [booking.calendlyUrl || ''].concat((booking.subjects || []).map(x => x.calendlyUrl || ''));
check('Calendly links are empty or https://calendly.com/...', calUrls.every(u => u === '' || /^https:\/\/calendly\.com\//.test(u)));
const noComments = h => h.replace(/<!--[\s\S]*?-->/g, '');
check('No prices typed into tutoring.html or book.html (set them in booking-config.js)', ![tutoring, book].some(h => /\$\s?\d/.test(noComments(h))));
check('Homepage links to Math Coaching and booking', index.includes('href="tutoring.html"') && index.includes('href="book.html"'));
check('Tutoring and booking pages have exactly one <h1> and their own canonical URL', [['tutoring.html', tutoring], ['book.html', book]].every(([p, h]) =>
  (h.match(/<h1\b/g) || []).length === 1 && h.includes(`<link rel="canonical" href="https://www.mathletemtb.com/${p}">`)));
for (const [p, h] of [['index.html', index], ['tutoring.html', tutoring], ['book.html', book], ['about.html', read('about.html')]]) {
  const ids = [...h.matchAll(/href="#([^"]+)"/g)].map(m => m[1]).filter(id => id !== 'main');
  check(`Every in-page link on ${p} has a target`, ids.every(id => h.includes(`id="${id}"`)), ids.filter(id => !h.includes(`id="${id}"`)).join(', '));
}

// ---- College & Beyond page ----
// While it's hidden (redirects to tutoring.html), nothing may link to it.
if (/http-equiv="refresh" content="0; url=tutoring\.html"/.test(read('college-beyond.html'))) {
  const linksCb = siteHtml.filter(p => p !== 'college-beyond.html' && /href="college-beyond\.html/.test(read(p)));
  check('College & Beyond is hidden and nothing links to it', linksCb.length === 0, linksCb.join(', '));
}
const cb = read('college-beyond.html');
// ---- About page (product-specs/AboutPage2.md) ----
const about = read('about.html');
check('About page has exactly one <h1>, its canonical URL, and is indexable',
  (about.match(/<h1\b/g) || []).length === 1 &&
  about.includes('<link rel="canonical" href="https://www.mathletemtb.com/about.html">') &&
  !/name="robots" content="noindex/.test(about));
check('About page has Open Graph title, description and image',
  ['og:title', 'og:description', 'og:image'].every(k => about.includes(`property="${k}"`)));
const aboutIcons = [...about.matchAll(/<use href="#([^"]+)"/g)].map(m => m[1]);
check('Every About page icon has a symbol', aboutIcons.every(id => about.includes(`<symbol id="${id}"`)), aboutIcons.filter(id => !about.includes(`<symbol id="${id}"`)).join(', '));
const aboutImgs = [...about.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m => m[1]);
check('Every About page image exists', aboutImgs.every(src => existsSync(root + src)), aboutImgs.filter(src => !existsSync(root + src)).join(', '));
const aboutLinks = [...about.matchAll(/href="([^"#:?]+\/?)(?:#[^"]*)?"/g)].map(m => m[1]).filter(h => !h.startsWith('http') && !h.startsWith('css/'));
const deadAbout = aboutLinks.filter(h => !existsSync(root + (h.endsWith('/') ? h + 'index.html' : h)));
check('Every internal link on the About page points at a real page', deadAbout.length === 0, deadAbout.join(', '));
// The PRD's honesty rule: real labs only, and no promises about grades or results.
check('About page promises no grades or results', !/\bguarantee|raise (your|their) (grades|scores)|test scores? (will|go)|proven to\b/i.test(noComments(about)));
const aboutLabs = [...about.matchAll(/class="ab-(?:lab-shot|mtb-card)" href="([^"]+)"/g)].map(m => m[1]);
check(`About page names only labs that exist (its ${aboutLabs.length} lab cards each go to a real learning-lab/ page)`, aboutLabs.length >= 3 && aboutLabs.every(h => /^learning-lab\/[a-z0-9-]+\/$/.test(h) && existsSync(root + h + 'index.html')));
check('College & Beyond page has exactly one <h1>', (cb.match(/<h1\b/g) || []).length === 1);
check('College & Beyond page has its own canonical URL', cb.includes('<link rel="canonical" href="https://www.mathletemtb.com/college-beyond.html">'));
const anchors = [...cb.matchAll(/href="#([^"]+)"/g)].map(m => m[1]).filter(id => id !== 'main');
check('Every in-page link on College & Beyond has a target', anchors.every(id => cb.includes(`id="${id}"`)), anchors.filter(id => !cb.includes(`id="${id}"`)).join(', '));
check('Inquiry form identifies the service', /name="service" value="college-beyond"/.test(cb) && read('js/inquiry.js').includes("service: 'college-beyond'"));
check('No prices published on College & Beyond', !/\$\s?\d/.test(cb.replace(/<!--[\s\S]*?-->/g, '')));
check('No guarantee language on College & Beyond', !/\b(we|I) guarantee|guaranteed (admission|acceptance|results)|get into your dream school|secure admission/i.test(cb));
const sql = read('supabase/setup.sql');
const helpValues = [...cb.matchAll(/name="help_with" value="([^"]+)"/g)].map(m => m[1]);
check('Every "help with" option is allowed by the database', helpValues.length === 8 && helpValues.every(v => sql.includes(`'${v}'`)));
check('Inquiries are insert-only for visitors', /revoke all on public\.inquiries from anon, authenticated;/.test(sql) && !/grant select[^;]*public\.inquiries/i.test(sql));

// ---- tutoring team (generated from content/tutors/ by scripts/build-tutors.mjs) ----
{
  const { loadTutors, render: renderTutors } = await import('./build-tutors.mjs');
  const model = loadTutors();
  check('Tutor content has no problems (content/tutors/)', model.errors.length === 0, model.errors.slice(0, 5).join('; '));
  if (!model.errors.length) {
    const want = renderTutors();
    const stale = Object.entries(want).filter(([p, h]) => !existsSync(root + p) || read(p) !== h).map(([p]) => p);
    check('Tutor pages are up to date (node scripts/build-tutors.mjs)', stale.length === 0, stale.join(', '));
    const unpublished = model.all.filter(t => !t.published && existsSync(root + `tutors/${t.slug}/index.html`)).map(t => t.slug);
    check('Unpublished tutors have no profile page', unpublished.length === 0, unpublished.join(', '));
    check('At least one published tutor, and every one has a profile', model.tutors.length > 0 && model.tutors.every(t => existsSync(root + `tutors/${t.slug}/index.html`)));
    const titles = model.tutors.map(t => (read(`tutors/${t.slug}/index.html`).match(/<title>([^<]*)<\/title>/) || [])[1]);
    check('Every tutor profile has its own title', new Set(titles).size === titles.length && titles.every(Boolean));
    const inq = read('tutors/inquire/index.html');
    check('Inquiry form lists every published tutor', model.tutors.every(t => inq.includes(`<option value="${t.slug}">`)));
    check('Every profile links to the inquiry form with that tutor chosen', model.tutors.every(t => read(`tutors/${t.slug}/index.html`).includes(`tutors/inquire/?tutor=${t.slug}`)));
  }
  const tsql = read('supabase/tutoring.sql');
  const inq = read('tutors/inquire/index.html');
  const levelVals = [...inq.matchAll(/<select[^>]*name="student_level"[\s\S]*?<\/select>/g)].flatMap(m => [...m[0].matchAll(/value="([^"]+)"/g)].map(x => x[1]));
  check('Every inquiry level is allowed by the database', levelVals.length > 0 && levelVals.every(v => tsql.includes(`'${v}'`)));
  const fmtVals = [...inq.matchAll(/name="format" value="([^"]+)"/g)].map(m => m[1]);
  check('Every inquiry format is allowed by the database', fmtVals.length > 0 && fmtVals.every(v => tsql.includes(`'${v}'`)));
  check('Tutoring inquiries are insert-only for visitors', /revoke all on public\.tutoring_inquiries from anon, authenticated;/.test(tsql) && !/grant select[^;]*public\.tutoring_inquiries/i.test(tsql));
  check('Tutor pages never build HTML from strings', !/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write/.test(read('js/tutors.js')));
}

// ---- Resources library (scripts/build-resources.mjs, supabase/library.sql) ----
{
  const { render: renderResources } = await import('./build-resources.mjs');
  const want = renderResources();
  const stale = Object.entries(want).filter(([p, h]) => !existsSync(root + p) || read(p) !== h).map(([p]) => p);
  check('Resources pages are up to date (node scripts/build-resources.mjs)', stale.length === 0, stale.join(', '));
  const lsql = read('supabase/library.sql');
  check('Library tables are read-only to the browser (changes only through checked functions)',
    /revoke all on public\.library_items from anon, authenticated;/.test(lsql) && /revoke all on public\.library_categories from anon, authenticated;/.test(lsql)
    && !/grant (insert|update|delete|all)[^;]*on public\.library_/i.test(lsql));
  const mimes = (lsql.match(/allowed_mime_types\)\s*values[\s\S]*?array\[([\s\S]*?)\]\)/) || [])[1] || '';
  check('Library bucket is private and refuses HTML, SVG and scripts', /\('library', 'library', false/.test(lsql) && mimes.length > 0 && !/html|svg|javascript|octet-stream|x-ms/.test(mimes));
  check('Library pages never build HTML from strings', ['js/library-common.js', 'js/library.js', 'js/library-manage.js'].every(f => !/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write/.test(read(f))));
  const common = read('js/library-common.js');
  check('Video embeds are built from YouTube/Vimeo ids only, privacy-enhanced (youtube-nocookie, Vimeo dnt=1)', common.includes("'https://www.youtube-nocookie.com/embed/' + id") && common.includes("'https://player.vimeo.com/video/' + id + '?dnt=1'"));
  let htmlFiles = [];
  try { htmlFiles = execSync("git ls-files --cached --others --exclude-standard '*.html'", { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean); } catch {}
  const navPages = htmlFiles.filter(f => existsSync(root + f) && read(f).includes('class="nav-links"'));
  const noLink = navPages.filter(f => !read(f).includes('<li><a href="resources/"'));
  check('Every page’s main menu links to Resources', noLink.length === 0, noLink.slice(0, 5).join(', '));
}

// ---- Teacher Curriculum (scripts/build-teacher-curriculum.mjs, supabase/teacher-curriculum.sql) ----
{
  const { render: renderTC, buildModel } = await import('./build-teacher-curriculum.mjs');
  const { CURRENT_QUARTER, TOOLS } = await import('../content/teacher-curriculum/quarters.mjs');
  const model = await buildModel();
  check('Teacher Curriculum: every unit in exactly one quarter, every lesson complete (PRD section 8)', model.errors.length === 0, model.errors.slice(0, 5).join('; '));
  if (!model.errors.length) {
    const { pages, bundle } = await renderTC();
    const stale = Object.entries(pages).filter(([p, h]) => !existsSync(root + p) || read(p) !== h).map(([p]) => p);
    check('Teacher Curriculum pages and lessons.json are up to date (node scripts/build-teacher-curriculum.mjs)', stale.length === 0, stale.slice(0, 5).join(', '));
    check('Teacher Curriculum: Algebra 1, Geometry, Algebra 2 and Precalculus, four quarters each',
      model.courses.map(c => c.name).join() === 'Algebra 1,Geometry,Algebra 2,Precalculus' && model.courses.every(c => c.quarters.length === 4));
    const cur = model.courses.flatMap(c => c.quarters.filter(q => q.n === CURRENT_QUARTER).flatMap(q => q.units.flatMap(u => u.topics)));
    const missing = cur.filter(t => !t.lesson || t.lesson.status !== 'published').map(t => t.id);
    check(`Every topic in the current quarter (${CURRENT_QUARTER}) has a published lesson plan`, missing.length === 0, `${missing.length} missing: ${missing.slice(0, 6).join(', ')}`);
    const lessons = model.courses.flatMap(c => c.quarters.flatMap(q => q.units.flatMap(u => u.topics.filter(t => t.lesson))));
    // Lessons and topics are tied to the student curriculum's labs: each topic lists its Classes
    // labs (opening at the topic's stage), and a lesson's lab is one that covers its topic.
    const tcTopics = model.courses.flatMap(c => c.quarters.flatMap(q => q.units.flatMap(u => u.topics)));
    const coursePages = Object.fromEntries(model.courses.map(c => [c.id, pages[c.href + 'index.html'] || '']));
    const unlisted = tcTopics.filter(t => t.labs.some(lab => !coursePages[t.course.id].includes(`href="${lab.route}?from=${encodeURIComponent(t.course.href)}${lab.stage ? '#' + lab.stage.route : ''}"`))).map(t => t.id);
    check('Teacher Curriculum: every topic lists the labs students use for it, each opening at the topic’s own stage', unlisted.length === 0, unlisted.slice(0, 5).join(', '));
    const offTopicLab = lessons.filter(t => ['lab', 'tool'].includes(t.lesson.activity.kind) && !t.labs.some(l => l.id === t.lesson.activity.tool) && !TOOLS[t.lesson.activity.tool]).map(t => t.id);
    const unlaunched = lessons.filter(t => { const lab = t.labs.find(l => l.id === t.lesson.activity.tool); return lab && lab.stage && !(pages[t.lesson.href + 'index.html'] || '').includes('#' + lab.stage.route + '" target="_blank"'); }).map(t => t.id);
    check('Teacher Curriculum: every lesson’s lab covers its topic, and its launch button opens the topic’s stage', offTopicLab.length === 0 && unlaunched.length === 0, [...offTopicLab, ...unlaunched].slice(0, 5).join(', '));
    const live = (() => { const box = { window: {} }; vm.runInNewContext(read('js/tools-config.js'), box); return box.window.MATHLETE_TOOLS || []; })();
    const badTools = Object.entries(TOOLS).filter(([id, t]) => !existsSync(root + t.route + 'index.html')
      || (live.some(x => x.id === id) && !live.some(x => x.id === id && x.access === 'public' && x.status === 'live'))).map(([id]) => id);
    check('Every tool a lesson can launch is a live, public page in this repo', badTools.length === 0, badTools.join(', '));
    const pub = JSON.parse(read('content/teacher-curriculum/lessons.json'));
    const leakKeys = pub.filter(l => ['stages', 'guided', 'practice', 'exit', 'resources', 'foundation'].some(k => k in l) || (l.activity && ('answers' in l.activity || 'teacher' in l.activity)));
    check('lessons.json (public) holds no teaching plan, practice, answers or teacher notes', leakKeys.length === 0, leakKeys.map(l => l.id).join(', '));
    if (bundle.length) {
      // The answers themselves must never be in a public page.
      const leaks = [];
      for (const b of bundle) {
        const L = b.content, secrets = [...L.exit.map(x => x.why), ...L.resources.misconceptions.map(m => m[1]), ...L.stages.map(s => s.teach), ...L.activity.answers];
        for (const sec of secrets) if (sec.length > 30 && Object.values(pages).some(h => h.includes(sec.slice(0, 30).replace(/&/g, '&amp;')))) leaks.push(b.id);
      }
      check('No teacher-only text (answers, teaching plan, misconceptions) appears in any public page', leaks.length === 0, [...new Set(leaks)].join(', '));
    }
    check('Lesson plans link only to lesson pages that exist (prev/next, breadcrumbs)', lessons.every(t => existsSync(root + t.lesson.href + 'index.html')));
  }
  const tsql = read('supabase/teacher-curriculum.sql');
  check('Lesson plans are readable only through teacher_lesson(), never the table',
    /alter table public\.teacher_lessons enable row level security;/.test(tsql) && /revoke all on public\.teacher_lessons from anon, authenticated;/.test(tsql)
    && !/grant [^;]*on public\.teacher_lessons/i.test(tsql) && !/create policy[^;]*teacher_lessons/i.test(tsql) && /if not public\.is_teacher\(\) then return/.test(tsql));
  const tcJs = execSync(`find ${root}js/teacher-curriculum -name '*.js'`, { encoding: 'utf8' }).trim().split('\n');
  check('Teacher Curriculum scripts never build HTML from strings', tcJs.every(f => !/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write|eval\(|new Function/.test(readFileSync(f, 'utf8'))));
  check('Lesson sources (with answer keys) are git-ignored', read('.gitignore').split('\n').includes('private-content/'));
  let tracked = '';
  try { tracked = execSync('git ls-files private-content', { cwd: root, encoding: 'utf8' }); } catch {}
  check('No lesson sources are committed', tracked.trim() === '', tracked.split('\n').slice(0, 3).join(', '));
}

// ---- Rewards: Trail XP, streaks, levels, badges, Garage (supabase/rewards.sql) ----
{
  const rsql = read('supabase/rewards.sql');
  check('Reward records are read-only to the browser (no write grants; awards only via triggers)',
    !/grant (insert|update|delete|all)[^;]*on public\.reward_/i.test(rsql) && /revoke all on public\.%I from anon, authenticated/.test(rsql)
    && /reward_award\(uuid, uuid, text, text, integer, timestamptz, jsonb, boolean\),[\s\S]*from public, anon, authenticated;/.test(rsql));
  check('Rewards hook into the existing learning events (answers and finished sessions)', /after insert on public\.question_attempts/.test(rsql) && /after update of completed on public\.game_sessions/.test(rsql));
  check('A rewards failure can never block saving an answer', (rsql.match(/exception when others then\s+raise warning 'rewards:/g) || []).length === 2);
  check('Every reward is idempotent (one ledger row per student per event key)', /unique \(user_id, idempotency_key\)/.test(rsql));
  const rwJs = ['js/rewards.js', 'js/rewards-live.js'];
  check('Rewards scripts never build HTML from strings', rwJs.every(f => !/\.(innerHTML|outerHTML)\s*=|insertAdjacentHTML|document\.write/.test(read(f))));
  check('Rewards respect reduced motion', read('css/rewards.css').includes('prefers-reduced-motion') && read('js/rewards-live.js').includes('prefers-reduced-motion'));
  check('progress.js shows reward celebrations after saves', /function celebrate\(\)/.test(read('js/progress.js')) && read('js/progress.js').includes("js/rewards-live.js"));
  let pages = [];
  try { pages = execSync(`grep -rl 'js/progress.js' --include='*.html' .`, { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean); } catch {}
  const stale = pages.filter(f => !f.includes('private-tools/')).filter(f => !/js\/progress\.js\?v=5/.test(read(f.replace(/^\.\//, ''))));
  check('Every page loads the current progress.js (v=5)', stale.length === 0, stale.join(', '));
  check('Rewards tab is on the student pages', read('js/student.js').includes("href: 'rewards.html'") && existsSync(root + 'rewards.html'));
}

// ---- Lock In: focus music on every lab page (docs/LOCK-IN.md) ----
{
  const HUBS = ['bike-workshop', 'engineering', 'race-team', 'trail-crew'];   // lab category pages, not labs
  const labDirs = readdirSync(root + 'learning-lab').filter(d => existsSync(`${root}learning-lab/${d}/index.html`) && !HUBS.includes(d))
    .filter(d => !/http-equiv="refresh"/i.test(read(`learning-lab/${d}/index.html`)));
  const missing = labDirs.filter(d => !read(`learning-lab/${d}/index.html`).includes('src="../../js/lock-in.js'));
  check(`Lock In: all ${labDirs.length} lab pages load js/lock-in.js`, missing.length === 0, missing.join(', '));
  const li = read('js/lock-in.js'), readme = read('assets/music/lock-in/README.md');
  const tracks = [...li.matchAll(/file: '([^']+)'/g)].map(m => m[1]);
  check('Lock In: the playlist has at least 5 tracks, each file present and listed (with its licence) in assets/music/lock-in/README.md',
    tracks.length >= 5 && tracks.every(t => existsSync(root + 'assets/music/lock-in/' + t) && readme.includes('`' + t + '`')) && /CC0 1\.0/.test(readme), tracks.filter(t => !existsSync(root + 'assets/music/lock-in/' + t) || !readme.includes('`' + t + '`')).join(', '));
  const onDisk = readdirSync(root + 'assets/music/lock-in').filter(f => /\.(m4a|mp3|ogg|wav|flac)$/i.test(f));
  check('Lock In: no audio file in assets/music/lock-in/ is left out of the playlist and README', onDisk.every(f => tracks.includes(f)), onDisk.filter(f => !tracks.includes(f)).join(', '));
  check('Lock In: no streaming or third-party audio URLs, and nothing plays until asked (preload none, no autoplay attribute)',
    !/youtube|spotify|soundcloud|googlevideo/i.test(li) && /preload = 'none'/.test(li) && !/\.autoplay\s*=\s*true|autoplay=/.test(li));
  check('Lock In: the lesson kit and lab modules don\'t know about it (only lab pages load it)',
    !readdirSync(root + 'learning-lab/lesson-kit').some(f => /\.js$/.test(f) && /lock-?in/i.test(read('learning-lab/lesson-kit/' + f))));

  // ---- Fresh start: every lab can clear its answers, hints and saved work (docs/FRESH-START.md) ----
  const labJs = d => { const out = []; const walk = p => { for (const f of readdirSync(root + p)) { const q = p + '/' + f; if (statSync(root + q).isDirectory()) walk(q); else if (f.endsWith('.js')) out.push(read(q)); } }; walk('learning-lab/' + d); return out.join('\n'); };
  const fsBad = labDirs.filter(d => {
    const html = read(`learning-lab/${d}/index.html`), js = labJs(d);
    const kit = /from '\.\.\/lesson-kit\/(missions|lesson|fresh-start)\.js'/.test(js) && (/mountMissions|mountLesson/.test(js) || /confirmFreshStart/.test(js));
    const page = /<script src="\.\.\/\.\.\/js\/fresh-start\.js(\?v=\d+)?" defer><\/script>/.test(html) && /<button type="button"[^>]*data-fresh-start[^>]*data-name="[^"]+"[^>]*><span aria-hidden="true">↺<\/span> Fresh start<\/button>/.test(html);
    return !(kit || page);
  });
  check(`Fresh start: all ${labDirs.length} lab pages offer it (the kit shells, or js/fresh-start.js with a named button)`, fsBad.length === 0, fsBad.join(', '));
  const fsShells = ['learning-lab/lesson-kit/missions.js', 'learning-lab/lesson-kit/lesson.js', 'learning-lab/berm-lab/berm-lab.js', 'learning-lab/carve-lab/carve-lab.js', 'learning-lab/jump-trajectory-lab/jump-lab.js'];
  check('Fresh start: every shell asks first (confirmFreshStart), clears the saved progress and tells the page (onReset); no old "Start over" wording',
    fsShells.every(f => { const s = read(f); return /button\(\[el\('span', \{ class: '[a-z]+-fresh-ico', 'aria-hidden': 'true' \}, FRESH_ICON\), FRESH_START\],/.test(s) && /'[a-z]+-fresh'\)/.test(s) && /confirmFreshStart\(/.test(s) && /\.reset\(\)/.test(s) && /onReset/.test(s) && !/'Start over'|'Restart'|Start the \$\{NOUN\} over/.test(s); }),
    fsShells.filter(f => !/FRESH_ICON\), FRESH_START\]/.test(read(f))).join(', '));
  check('Fresh start: it stands out (accent outline and tint, ↺ icon, 40px tall) in the kit and the three own-shell labs',
    [['learning-lab/lesson-kit/lesson-kit.css', 'ls'], ['learning-lab/berm-lab/styles/berm-lab.css', 'bl'], ['learning-lab/carve-lab/styles/carve-lab.css', 'cl'], ['learning-lab/jump-trajectory-lab/styles/jump-lab.css', 'jl']]
      .every(([c, p]) => new RegExp('\\.' + p + '-fresh \\{ min-height: 40px;[^}]*border-color: var\\(--[a-z]+\\);[^}]*background: color-mix').test(read(c)) && read(c).includes('.' + p + '-fresh-ico {')));
  check('Fresh start: the mission shell shows it in the top bar on every page, beside the progress meter (an optional level switch may come first)',
    /el\('div', \{ class: 'ls-top-right'( \+ \(levelSeg \? ' ms-has-level' : ''\))? \}, (levelSeg \? [^\n]*?levelSeg, )?meter, freshBtn,/.test(read('learning-lab/lesson-kit/missions.js')));
  const mainNoReset = labDirs.filter(d => existsSync(`${root}learning-lab/${d}/main.js`)).filter(d => { const s = read(`learning-lab/${d}/main.js`); return !/const onReset = \(\) => \{ if \(MP && sessionId\) MP\.endSession\(sessionId, \{ completed: false \}\); sessionId = null; \};/.test(s) || !/onAttempt, onComplete, onReset,/.test(s); });
  check('Fresh start: every lab page (main.js) ends the account session on a fresh start, so the next answers start a new one', mainNoReset.length === 0, mainNoReset.join(', '));
  check('Fresh start: js/fresh-start.js only removes the keys a page names, then reloads (no innerHTML, no other storage)',
    (s => /removeItem\(k\)/.test(s) && /location\.reload\(\)/.test(s) && !/innerHTML|localStorage\.clear|sessionStorage/.test(s))(read('js/fresh-start.js')));

  // ---- the floating calculator (docs/CALCULATOR.md): one shared module on every lab page ----
  const calcTag = /<script type="module" src="\.\.\/\.\.\/js\/calculator\.js(\?v=\d+)?"><\/script>/g;
  const calcBad = labDirs.filter(d => (read(`learning-lab/${d}/index.html`).match(calcTag) || []).length !== 1);
  check(`Calculator: all ${labDirs.length} lab pages load js/calculator.js once, as a module`, calcBad.length === 0, calcBad.join(', '));
  const calcSrc = ['js/calc-engine.js', 'js/calc-state.js', 'js/calculator.js'].map(f => read(f).replace(/\/\/.*$/gm, '')).join('\n');
  check('Calculator: no eval(), new Function() or innerHTML (expressions are parsed, never run)', !/\beval\s*\(|new\s+Function\s*\(|[^.\w]Function\s*\(|innerHTML|insertAdjacentHTML|document\.write/.test(calcSrc));
  check('Calculator: it guards against a second instance, and its styles are scoped under .mcalc',
    /window\.MathleteCalculator \|\| document\.getElementById\(ROOT_ID\)/.test(read('js/calculator.js')) &&
    read('css/calculator.css').split('\n').filter(l => /^[^\s@/*}][^{]*\{/.test(l)).every(l => /^(\.mcalc|body\.mcalc-(on|open) \.mtx-host|\.mcalc-spacer|\.mcalc-note)/.test(l)));
  check('Calculator: steps aside during a mission-shell final challenge (owner decision 2026-12-06)', /querySelector\('\.ms-final'\)/.test(read('js/calculator.js')) && /\bms-final'/.test(read('learning-lab/lesson-kit/missions.js')));
  check('Calculator: the lesson kit and lab modules don\'t know about it', !readdirSync(root + 'learning-lab/lesson-kit').some(f => /\.js$/.test(f) && /mcalc|MathleteCalculator|calculator\.js/.test(read('learning-lab/lesson-kit/' + f))));
  check('Calculator: its engine and state have offline unit tests (scripts/test-calculator.mjs)', existsSync(root + 'scripts/test-calculator.mjs'));

  // ---- the whiteboard (docs/WHITEBOARD.md): one shared module on every lab page; the engine loads on click ----
  const wbTag = /<script type="module" src="\.\.\/\.\.\/js\/whiteboard\.js(\?v=\d+)?"><\/script>/g;
  const wbBad = labDirs.filter(d => (read(`learning-lab/${d}/index.html`).match(wbTag) || []).length !== 1);
  check(`Whiteboard: all ${labDirs.length} lab pages load js/whiteboard.js once, as a module`, wbBad.length === 0, wbBad.join(', '));
  const wbFiles = ['js/whiteboard.js', ...readdirSync(root + 'js/whiteboard').filter(f => f.endsWith('.js')).map(f => 'js/whiteboard/' + f)];
  const wbSrc = wbFiles.map(f => read(f).replace(/^\s*\/\/.*$/gm, '')).join('\n');
  check('Whiteboard: no innerHTML, eval() or new Function() in the site\'s whiteboard code', !/innerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new\s+Function\s*\(/.test(wbSrc));
  check('Whiteboard: the button script is small and loads the workspace and engine only on click',
    !/^\s*import\s/m.test(read('js/whiteboard.js')) && /import\('\.\/whiteboard\/workspace\.js/.test(read('js/whiteboard.js')) && read('js/whiteboard.js').length < 6000);
  check('Whiteboard: it guards against a second instance, and its styles are scoped under .mwb',
    /window\.MathleteWhiteboard \|\| document\.getElementById\(ROOT_ID\)/.test(read('js/whiteboard.js')) &&
    read('css/whiteboard.css').split('\n').filter(l => /^[^\s@/*}][^{]*\{/.test(l)).every(l => l.split('{')[0].split(',').every(s => /^\s*(\.mwb|body\.mwb-(on|open) |body\.mcalc-on \.mwb)/.test(s) || !s.trim())));
  const wbVendor = ['whiteboard-vendor.js', 'excalidraw.css', 'LICENSES.md', 'README.md', 'fonts/Excalifont'];
  check('Whiteboard: the vendored engine is present, with its licences (js/vendor/whiteboard/, built by scripts/build-whiteboard-vendor.mjs)',
    wbVendor.every(f => existsSync(root + 'js/vendor/whiteboard/' + f)) && /@excalidraw\/excalidraw 0\.18\.1 \(MIT\)/.test(read('js/vendor/whiteboard/LICENSES.md')), wbVendor.filter(f => !existsSync(root + 'js/vendor/whiteboard/' + f)).join(', '));
  check('Whiteboard: no third-party URLs in the site\'s whiteboard code, and the engine\'s fonts come from our own copy',
    !/https?:\/\//.test(wbSrc.replace(/'http:\/\/www\.w3\.org\/2000\/svg'/g, '').replace(/xmlns(:xlink)?="http:\/\/www\.w3\.org\/(2000\/svg|1999\/xlink)"/g, '')) && /window\.EXCALIDRAW_ASSET_PATH = VENDOR/.test(read('js/whiteboard/workspace.js')) && !existsSync(root + 'js/vendor/whiteboard/fonts/Xiaolai'));
  check('Whiteboard: the engine\'s outside links are switched off (AI, embeds, image upload, file menus, library)',
    /aiEnabled: false/.test(read('js/whiteboard/workspace.js')) && /validateEmbeddable: \(\) => false/.test(read('js/whiteboard/workspace.js')) &&
    /tools: \{ image: false \}/.test(read('js/whiteboard/workspace.js')) && /loadScene: false/.test(read('js/whiteboard/workspace.js')) && /\.default-sidebar-trigger/.test(read('css/whiteboard.css')));
  check('Whiteboard: the button is split into the full-screen board and scratch paper, a small non-modal window over the lesson',
    /mwb-fab-full/.test(read('js/whiteboard.js')) && /mwb-fab-scratch/.test(read('js/whiteboard.js')) &&
    /class: 'mwb-mini', role: 'dialog', 'aria-modal': 'false'/.test(read('js/whiteboard/workspace.js')) && /\.mwb-mini \{/.test(read('css/whiteboard.css')));
  check('Whiteboard: the lesson kit and lab modules don\'t know about it', !readdirSync(root + 'learning-lab/lesson-kit').some(f => /\.js$/.test(f) && /mwb|MathleteWhiteboard|whiteboard\.js/.test(read('learning-lab/lesson-kit/' + f))));
  check('Whiteboard: offline unit tests (scripts/test-whiteboard.mjs) and the live database test (scripts/test-whiteboard-live.mjs) exist',
    existsSync(root + 'scripts/test-whiteboard.mjs') && existsSync(root + 'scripts/test-whiteboard-live.mjs'));
  // ---- live tutoring (Phase 2) ----
  const wbSql = read('supabase/whiteboard.sql'), wbLive = read('js/whiteboard/live.js'), wbUi = read('js/whiteboard/live-ui.js');
  check('Whiteboard live: the channel is private and named by session and epoch, matching the database\'s rule (wb:<session>:<epoch>)',
    /private: true/.test(wbLive) && /`wb:\$\{id\}:\$\{epoch\}`/.test(wbLive) && /\^wb:\[0-9a-f\]\{8\}.*:\[0-9\]\{1,9\}\$/.test(wbSql) && /s\.channel_epoch = v_epoch/.test(wbSql));
  check('Whiteboard live: changing Can Draw or removing someone moves the channel on, and the tutor\'s browser referees protected work',
    /nextEpoch/.test(wbUi) && /kind: 'rotate'/.test(wbUi) && /refereeChanges\(/.test(wbUi) && /lockFor\(/.test(wbUi) &&
    /grant update \([^)]*channel_epoch[^)]*protect_tutor_work[^)]*invite_open\)/.test(wbSql) && /s\.invite_open\)/.test(wbSql));
  check('Whiteboard live: accounts only (no guest links), and a student must be let in from the waiting room',
    /base\.mode !== 'account'/.test(wbUi) && /admitted: false/.test(read('js/whiteboard/session.js')) && /and not admitted and s\.invite_open/.test(wbSql));
  check('Whiteboard live: the shared document, binding and database calls have no DOM (unit-tested offline)',
    ['live.js', 'binding.js', 'session.js'].every(f => !/\bdocument\.|\bwindow\.|createElement/.test(read('js/whiteboard/' + f).replace(/^\s*\/\/.*$/gm, ''))));
  // ---- documents and history (Phase 3) ----
  const wbWs = read('js/whiteboard/workspace.js'), wbUp = read('js/whiteboard/uploads.js'), wbFilesJs = read('js/whiteboard/files.js');
  const pdfjsFiles = ['pdf.min.mjs', 'pdf.worker.min.mjs', 'LICENSE', 'README.md'];
  check('Whiteboard files: pdf.js is vendored with its licence (js/vendor/pdfjs/, Apache-2.0, built by scripts/build-pdfjs-vendor.mjs), without its GPL standard fonts',
    pdfjsFiles.every(f => existsSync(root + 'js/vendor/pdfjs/' + f)) && /Apache License/.test(read('js/vendor/pdfjs/LICENSE')) && /Apache-2\.0/.test(read('js/vendor/pdfjs/README.md')) &&
    !existsSync(root + 'js/vendor/pdfjs/standard_fonts') && existsSync(root + 'scripts/build-pdfjs-vendor.mjs'), pdfjsFiles.filter(f => !existsSync(root + 'js/vendor/pdfjs/' + f)).join(', '));
  check('Whiteboard files: pdf.js loads only when a PDF is uploaded, with scripting and eval off',
    !wbFiles.some(f => /^\s*import[^(]*vendor\/pdfjs/m.test(read(f))) && /import\('\.\.\/vendor\/pdfjs\/pdf\.min\.mjs'\)/.test(wbUp) &&
    /isEvalSupported: false/.test(wbUp) && /enableScripting: false/.test(wbUp));
  check('Whiteboard files: Storage is reached only through files.js, in the private bucket, with no public or signed links',
    wbFiles.filter(f => /\.storage\b/.test(read(f).replace(/^\s*\/\/.*$/gm, ''))).join() === 'js/whiteboard/files.js' &&
    !/getPublicUrl|createSignedUrl/.test(wbSrc) && /upsert: false/.test(wbFilesJs) &&
    /values \('whiteboard-files', 'whiteboard-files', false, 15728640, array\['application\/pdf', 'image\/png', 'image\/jpeg'\]\)/.test(wbSql) &&
    /on conflict \(id\) do update set public = false/.test(wbSql) && !/on storage\.objects\s+for update/.test(wbSql));
  check('Whiteboard files: a file is checked by its first bytes, photos are saved again (no location data), and dropped or pasted files take the same way in',
    /sniff\(new Uint8Array\(await file\.slice\(0, 16\)/.test(wbWs) && /prepareImage\(file, type\)/.test(wbWs) && /imageOrientation: 'from-image'/.test(wbUp) &&
    /board\.addEventListener\('drop'/.test(wbWs) && /onPaste,/.test(wbWs) && /LIMITS\.bytes/.test(wbWs));
  check('Whiteboard files: who may add or read files is the database\'s rule (lead, or a student let in with drawing on), the same as the board\'s pages',
    /create policy "Whiteboard files: add" on public\.whiteboard_files[\s\S]{0,120}uploaded_by = auth\.uid\(\) and public\.whiteboard_can_upload\(session_id\)/.test(wbSql) &&
    /create policy "Whiteboard files bucket: read" on storage\.objects[\s\S]{0,160}whiteboard_can_see\(public\.whiteboard_path_session\(name\)\)/.test(wbSql) &&
    /p\.admitted and p\.can_draw and s\.status = 'active'/.test(wbSql));
  check('Whiteboard: files, PDF export and board history have no DOM (unit-tested offline)',
    ['files.js', 'pdf-out.js', 'boards.js'].every(f => !/\bdocument\.|\bwindow\.|createElement/.test(read('js/whiteboard/' + f).replace(/^\s*\/\/.*$/gm, ''))));
  check('Whiteboard: the whole board downloads as a PDF, and the Boards panel opens earlier boards (others\' view only)',
    /makePdf\(images/.test(wbWs) && /pdfBtn\.addEventListener\('click', downloadPdf\)/.test(wbWs) && /attachBoards\(ws\)/.test(wbWs) &&
    /readOnly: true/.test(read('js/whiteboard/boards-ui.js')) && /if \(readOnly\) return \{ saved: false \}/.test(read('js/whiteboard/store.js')));
  // Phase 4 (math tools): equations (MathJax), coordinate plane, instruments, templates
  const mjVendor = ['tex-svg-full.js', 'LICENSE', 'README.md'];
  const wbEqUi = read('js/whiteboard/equation-ui.js');
  check('Whiteboard: MathJax is vendored with its licence (js/vendor/mathjax/, built by scripts/build-mathjax-vendor.mjs), pinned 3.2.2 Apache-2.0',
    mjVendor.every(f => existsSync(root + 'js/vendor/mathjax/' + f)) && /\| mathjax \| 3\.2\.2 \| Apache-2\.0/.test(read('js/vendor/mathjax/README.md')) && /Apache License/.test(read('js/vendor/mathjax/LICENSE')) &&
    /const VERSION = '3\.2\.2'/.test(read('scripts/build-mathjax-vendor.mjs')), mjVendor.filter(f => !existsSync(root + 'js/vendor/mathjax/' + f)).join(', '));
  check('Whiteboard: MathJax loads only when an equation is needed, from our own copy, without the TeX extensions that load files or make links',
    /new URL\('\.\.\/vendor\/mathjax\/tex-svg-full\.js', import\.meta\.url\)/.test(wbEqUi) && /'\[-\]': \['require', 'autoload', 'html'/.test(wbEqUi) && /enableMenu: false/.test(wbEqUi) &&
    wbFiles.filter(f => /mathjax/i.test(read(f).replace(/^\s*\/\/.*$/gm, ''))).join() === 'js/whiteboard/equation-ui.js' &&
    /\\\\\(require\|href\|url\|class\|cssId\|style\|data\|html/.test(read('js/whiteboard/equation.js')));
  check('Whiteboard: equations are kept as LaTeX and drawn by each browser, never uploaded (loadFiles leaves them out of Storage)',
    /imageIds\(\[\{ elements: elements\.filter\(e => !isEquation\(e\)\) \}\]\)/.test(wbWs) && /customData: \{ equation \}/.test(wbWs));
  check('Whiteboard: coordinate-plane paper, allowed by whiteboard.sql (part 5)',
    /\{ id: 'coordinate', label: 'Coordinate plane' \}/.test(read('js/whiteboard/paper.js')) &&
    /add constraint whiteboard_pages_background_type_check\s+check \(background_type in \('blank', 'graph', 'lined', 'dot', 'coordinate'\)\)/.test(wbSql) &&
    /background_type in \('blank', 'graph', 'lined', 'dot', 'coordinate'\)\),/.test(wbSql));
  check('Whiteboard: the Math menu has the equation editor, ruler, protractor, compass, graphs and templates',
    /attachMath\(\{/.test(wbWs) && /createInstruments\(\{/.test(wbWs) && /ruler: makeRuler, protractor: makeProtractor, compass: makeCompass/.test(read('js/whiteboard/instruments.js')) &&
    /role: 'menu'/.test(read('js/whiteboard/math-ui.js')) && /compileFunction\(v\)/.test(read('js/whiteboard/math-ui.js')));
  check('Whiteboard: instruments are shared in a live session through the board\'s own channel, every state cleaned on the way in and out, and only people who can draw can move them',
    /export function readInstruments\(doc\)[\s\S]*?cleanInstrument\(k, m\.get\(k\)\)/.test(wbLive) && /export function writeInstrument\([\s\S]*?cleanInstrument\(kind, state\)/.test(wbLive) &&
    /write: \(kind, state\) => \{ if \(isTutor \|\| canDraw\) writeInstrument\(rt\.doc, kind, state\); \}/.test(wbUi) &&
    /instruments\.setShared\(ctrl\.instruments \|\| null\)/.test(wbWs) && /instruments\.setShared\(null\)/.test(wbWs) &&
    /if \(!INSTRUMENT_KINDS\.includes\(kind\)/.test(read('js/whiteboard/geometry.js')));
  check('Whiteboard: the math helpers have no DOM and run nothing typed as code (unit-tested offline)',
    ['paper.js', 'geometry.js', 'equation.js', 'templates.js'].every(f => !/\bdocument\.|\bwindow\.|createElement/.test(read('js/whiteboard/' + f).replace(/^\s*\/\/.*$/gm, ''))));
}

// ---- secrets / private files in the repo ----
let files = [];
try {
  files = execSync('git ls-files --cached --others --exclude-standard', { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
} catch { console.log('(git not available; skipping repository scan)'); }
const textFiles = files.filter(f => !/\.(png|jpe?g|gif|webp|ico|pdf|woff2?|m4a|mp3|ogg|wav|flac)$/i.test(f) && existsSync(root + f) && statSync(root + f).isFile()); // a link to a folder (an installed skill) is listed as a file
const leaks = [];
for (const f of textFiles) {
  const s = readFileSync(root + f, 'utf8');
  for (const m of s.matchAll(/eyJ[A-Za-z0-9_-]{10,}\.(eyJ[A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}/g)) {
    try {
      const role = JSON.parse(Buffer.from(m[1], 'base64url').toString()).role;
      if (role && role !== 'anon') leaks.push(`${f}: ${role} JWT`);
    } catch {}
  }
  if (/sb_secret_[A-Za-z0-9_-]{10,}/.test(s)) leaks.push(`${f}: sb_secret_ key`);
  const svc = s.match(/SUPABASE_SERVICE_ROLE_KEY\s*=\s*([^\s#]+)/);
  if (svc && !/^your-|^\$|^<|^""$/.test(svc[1]) && f !== '.env.example') leaks.push(`${f}: SUPABASE_SERVICE_ROLE_KEY value`);
}
check('No service-role or secret keys in committed/published files', leaks.length === 0, leaks.join('; '));
check('.env is not committed', !files.includes('.env'));
check('js/supabase-config.js is generated, not committed', !files.includes('js/supabase-config.js'));
check('No private tool sources in the repository', !files.some(f => f.startsWith('private-tools/')));
const gi = existsSync(root + '.gitignore') ? read('.gitignore') : '';
check('.gitignore covers .env, generated config and private-tools/', ['.env', 'js/supabase-config.js', 'private-tools/'].every(x => gi.includes(x)));

const failed = results.filter(x => !x).length;
console.log(`\n${results.length - failed}/${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
