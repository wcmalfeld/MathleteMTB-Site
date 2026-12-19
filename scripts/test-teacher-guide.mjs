// Offline checks for the Teacher Quick Start (teacher-guide.html): every button
// or heading it tells a teacher to look for still exists on the real pages, its
// links resolve, and the teacher page links to it.
import { readFileSync, existsSync } from 'node:fs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
let pass = 0, fail = 0;
const check = (name, ok, extra = '') => { ok ? pass++ : fail++; if (!ok) console.log('FAIL', name, extra); };

const guide = read('teacher-guide.html');
const plain = s => s.replace(/&rsquo;/g, '’').replace(/&ldquo;|&rdquo;/g, '"');
const teacherJs = read('js/teacher.js'), dashJs = read('js/dashboard.js'), login = read('login.html'), signup = read('signup.html') + read('js/signup.js');

// [label as the guide writes it, where it must exist]
const labels = [
  ['New class', teacherJs], ['Where', teacherJs], ['Will any students be under 13?', teacherJs], ['Make the class', teacherJs],
  ['Yes: I’ll make their accounts and print login cards', teacherJs], ['Make login cards', teacherJs], ['Print login cards', teacherJs],
  ['Assignments', teacherJs], ['Set work', teacherJs], ['Chosen students', teacherJs], ['Who’s done', teacherJs], ['Most missed', teacherJs],
  ['Dashboard', teacherJs], ['New password', teacherJs], ['Make a new code', teacherJs], ['Switch joining off', teacherJs],
  ['Your classes', dashJs], ['Join', dashJs], ['Assigned to you', dashJs], ['Go to your classes', dashJs],
  ['Class login', login], ['Send the confirmation link again', login],
];
const g = plain(guide);
for (const [label, src] of labels) {
  check(`guide mentions "${label}"`, g.includes(label));
  check(`"${label}" exists on the real page`, plain(src).includes(label));
}
check('sign-up offers the teacher choice the guide names', signup.includes('Teacher or tutor') && g.includes('<strong>Teacher or tutor</strong>'));

// Links resolve to files in the site.
for (const [, href] of guide.matchAll(/href="([^"#:?]+)(?:#[^"]*)?"/g)) {
  if (href.startsWith('/') || href.startsWith('css/')) continue;
  const path = href.endsWith('/') ? href + 'index.html' : href;
  check(`link ${href} exists`, existsSync(new URL('../' + path, import.meta.url)));
}
check('teacher page links to the guide', read('teacher.html').includes('href="teacher-guide.html"'));
check('guide prints without the nav (body.guide print rules)', guide.includes('<body class="guide">') && read('css/site.css').includes('body.guide .site-nav'));
check('guide uses no innerHTML or scripts of its own', !/<script>(?!\s*<\/script>)/.test(guide) && !guide.includes('innerHTML'));
check('footer links privacy and terms', guide.includes('<a href="privacy.html">Privacy</a>') && guide.includes('<a href="terms.html">Terms</a>'));

console.log(`Teacher guide: ${pass}/${pass + fail} checks passed.`);
process.exit(fail ? 1 : 0);
