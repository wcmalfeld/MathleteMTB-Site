// Offline tests for the class-students Edge Function
// (supabase/functions/class-students/index.ts), against a fake Supabase.
// No network: every request the function makes is answered here.
//   node scripts/test-class-students.mjs
import { readFileSync, writeFileSync, mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// The function is plain JavaScript in a .ts file (for Supabase); load a copy as a module.
const dir = mkdtempSync(join(tmpdir(), 'mathlete-fn-'));
writeFileSync(join(dir, 'fn.mjs'), readFileSync(join(root, 'supabase/functions/class-students/index.ts'), 'utf8'));
const { handle, makePassword, placeholderEmail, WORDS, DOMAIN } = await import(pathToFileURL(join(dir, 'fn.mjs')).href);

let pass = 0, fail = 0;
const ok = (n, c, d) => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'}  ${n}${!c && d !== undefined ? '  -> ' + JSON.stringify(d).slice(0, 300) : ''}`); };

const ENV = { SUPABASE_URL: 'https://x.supabase.co', SUPABASE_ANON_KEY: 'anon', SUPABASE_SERVICE_ROLE_KEY: 'service', SITE_URL: 'https://www.mathletemtb.com' };
const CLASS = '11111111-2222-4333-8444-555555555555', TEACHER = '99999999-2222-4333-8444-555555555555';
const res = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

// A fake Supabase that records every call.
function fake({ prepare = null, attachFailFor = [], createFail = 0, reset = null } = {}) {
  const calls = [];
  let n = 0, created = 0;
  const f = async (url, init = {}) => {
    const body = init.body ? JSON.parse(init.body) : null, auth = (init.headers || {}).Authorization;
    calls.push({ url, method: init.method || 'GET', auth, body });
    if (url.endsWith('/auth/v1/user')) return auth === 'Bearer teacher-token' ? res(200, { id: TEACHER }) : res(401, {});
    if (url.endsWith('/rpc/prepare_managed_students')) return prepare || res(200, { class: { id: CLASS, name: 'Grade 6', code: 'ABCD2345' }, students: body.p_names.map(x => ({ display: x })) });
    if (url.endsWith('/rpc/begin_managed_reset')) return reset || res(200, { user_id: body.p_user, name: 'Maya R.', username: 'maya.r', class: { name: 'Grade 6', code: 'ABCD2345' } });
    if (url.endsWith('/auth/v1/admin/users') && init.method === 'POST') {
      created++;
      if (created <= createFail) return res(500, {});
      return res(200, { id: `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}` });
    }
    if (url.endsWith('/rpc/attach_managed_student')) {
      if (attachFailFor.includes(body.p_name)) return res(422, { message: 'no' });
      return res(200, { user_id: body.p_user, name: body.p_name, username: body.p_name.toLowerCase().replace(/[^a-z]/g, '') });
    }
    if (/\/auth\/v1\/admin\/users\/[0-9a-f-]+$/.test(url)) return res(200, {});
    return res(404, { message: 'unexpected ' + url });
  };
  return { f, calls };
}
const req = (body, token = 'teacher-token', method = 'POST') => new Request('https://fn/class-students', {
  method, headers: { Authorization: token ? 'Bearer ' + token : '', 'Content-Type': 'application/json', Origin: 'https://www.mathletemtb.com' },
  body: method === 'POST' ? JSON.stringify(body) : undefined
});

// ---- passwords and addresses
const pw = Array.from({ length: 200 }, () => makePassword());
ok('Passwords look like word-word-NN', pw.every(p => /^[a-z]+-[a-z]+-[1-9]\d$/.test(p)), pw.slice(0, 3));
ok('…from the word list only', pw.every(p => { const [a, b] = p.split('-'); return WORDS.includes(a) && WORDS.includes(b); }));
ok('…and vary (200 draws, nearly all different)', new Set(pw).size > 190);
ok('The word list has 100 distinct short words', WORDS.length === 100 && new Set(WORDS).size === 100 && WORDS.every(w => /^[a-z]{3,7}$/.test(w)), WORDS.length);
const em = placeholderEmail();
ok('Placeholder address: 32 hex characters @ the .invalid domain', new RegExp(`^[0-9a-f]{32}@${DOMAIN.replace(/\./g, '\\.')}$`).test(em) && DOMAIN.endsWith('.invalid'), em);
// A fixed generator gives a fixed answer (the draw is uniform: values past the
// last whole multiple are thrown away).
let seq = [0xFFFFFFFF, 5, 7, 3];
const rng = b => { b[0] = seq.shift(); return b; };
ok('Out-of-range draws are thrown away (no bias)', makePassword(rng) === `${WORDS[5]}-${WORDS[7]}-13`);

// ---- requests
let r = await handle(req({ action: 'create', class_id: CLASS, names: ['A'] }, null), ENV, fake().f);
ok('No sign-in: 401', r.status === 401);
r = await handle(req(null, 'teacher-token', 'GET'), ENV, fake().f);
ok('Only POST', r.status === 405);
r = await handle(req({ action: 'create', class_id: 'nope', names: ['A'] }), ENV, fake().f);
ok('A class id must be a uuid', r.status === 400);
r = await handle(req({ action: 'create', class_id: CLASS, names: [] }), ENV, fake().f);
ok('No names: 400', r.status === 400);
r = await handle(req({ action: 'dance', class_id: CLASS }), ENV, fake().f);
ok('Unknown action: 400', r.status === 400);

// ---- create
let F = fake();
r = await handle(req({ action: 'create', class_id: CLASS, names: ['Maya R.', 'Leo T.'] }), ENV, F.f);
let b = await r.json();
ok('Create: 200 with a card per student', r.status === 200 && b.cards.length === 2 && b.failed.length === 0, b);
ok('…each card has name, username and a password', b.cards.every(c => c.name && c.username && /^[a-z]+-[a-z]+-\d\d$/.test(c.password)));
ok('…the class name and code come back for the cards', b.class.name === 'Grade 6' && b.class.code === 'ABCD2345');
const prep = F.calls.find(c => c.url.endsWith('/prepare_managed_students'));
ok('The teacher is asked first, AS the teacher (their sign-in, not the service key)', F.calls[0].url.endsWith('/prepare_managed_students') && prep.auth === 'Bearer teacher-token');
const creates = F.calls.filter(c => c.url.endsWith('/auth/v1/admin/users') && c.method === 'POST');
ok('Sign-ins use the service key, a placeholder address, and are confirmed (no email sent)',
  creates.length === 2 && creates.every(c => c.auth === 'Bearer service' && c.body.email.endsWith('@' + DOMAIN) && c.body.email_confirm === true && !c.body.user_metadata));
ok('…with the same password the card shows', creates.map(c => c.body.password).join() === b.cards.map(c => c.password).join());
const attach = F.calls.filter(c => c.url.endsWith('/attach_managed_student'));
ok('Each is attached by the service, with the teacher as the actor', attach.length === 2 && attach.every(c => c.auth === 'Bearer service' && c.body.p_actor === TEACHER && c.body.p_class === CLASS));
ok('The response never includes the hidden address', !JSON.stringify(b).includes(DOMAIN));

F = fake({ prepare: res(422, { message: 'A free teacher account has up to 150 students.' }) });
r = await handle(req({ action: 'create', class_id: CLASS, names: ['A'] }), ENV, F.f);
b = await r.json();
ok('The database says no: its message comes back, and nothing is made', r.status === 422 && /150 students/.test(b.error) && !F.calls.some(c => c.url.includes('/admin/users')));
F = fake({ prepare: res(403, { message: 'That class isn\'t one of yours.' }) });
r = await handle(req({ action: 'create', class_id: CLASS, names: ['A'] }), ENV, F.f);
ok('Someone else\'s class: 403', r.status === 403);

F = fake({ attachFailFor: ['Leo T.'] });
r = await handle(req({ action: 'create', class_id: CLASS, names: ['Maya R.', 'Leo T.'] }), ENV, F.f);
b = await r.json();
const del = F.calls.filter(c => /\/admin\/users\/[0-9a-f-]+$/.test(c.url) && c.method === 'DELETE');
ok('If attaching fails, that sign-in is deleted again and the name is reported', b.cards.length === 1 && b.failed[0] === 'Leo T.' && del.length === 1);
F = fake({ createFail: 2 });
r = await handle(req({ action: 'create', class_id: CLASS, names: ['Maya R.', 'Leo T.'] }), ENV, F.f);
b = await r.json();
ok('If no sign-in can be made: 502 and both names reported', r.status === 502 && b.failed.length === 2 && b.cards.length === 0);

// ---- reset
F = fake();
const STUDENT = '00000000-0000-4000-8000-000000000042';
r = await handle(req({ action: 'reset', class_id: CLASS, user_id: STUDENT }), ENV, F.f);
b = await r.json();
const put = F.calls.find(c => c.method === 'PUT');
ok('Reset: asks the database as the teacher, then sets the new password', F.calls[0].url.endsWith('/begin_managed_reset') && F.calls[0].auth === 'Bearer teacher-token'
  && put && put.url.endsWith('/admin/users/' + STUDENT) && put.auth === 'Bearer service' && Object.keys(put.body).join() === 'password');
ok('…and returns one card with that password', r.status === 200 && b.cards.length === 1 && b.cards[0].password === put.body.password && b.cards[0].username === 'maya.r');
F = fake({ reset: res(404, { message: 'That student doesn\'t have a class login here.' }) });
r = await handle(req({ action: 'reset', class_id: CLASS, user_id: STUDENT }), ENV, F.f);
ok('Reset refused by the database: no password change', r.status === 422 && !F.calls.some(c => c.method === 'PUT'));
r = await handle(req({ action: 'reset', class_id: CLASS, user_id: 'x' }), ENV, fake().f);
ok('Reset needs a student id', r.status === 400);

// ---- CORS
r = await handle(new Request('https://fn/class-students', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }), ENV, fake().f);
ok('CORS: only the site\'s own origin is allowed', r.status === 204 && r.headers.get('Access-Control-Allow-Origin') === 'https://www.mathletemtb.com');

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
