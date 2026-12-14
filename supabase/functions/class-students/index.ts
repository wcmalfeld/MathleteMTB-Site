// @ts-nocheck
// Supabase Edge Function: class-students
// Class-login accounts for students under 13 (product-specs/accounts.md §8,
// supabase/classes.sql, docs/ACCOUNTS.md). Making a sign-in needs the service
// key, so it happens here; every decision is made in the database, AS THE
// TEACHER (their sign-in is passed through):
//
//   { action: 'create', class_id, names: ['Maya R', 'Leo', …] }   up to 40
//     prepare_managed_students checks the teacher, the class (under 13, not
//     archived) and the free plan's limits, and cleans the names. Each student
//     then gets an account with a placeholder address that can't receive mail
//     (<random>@students.mathletemtb.invalid; no email is ever sent) and a
//     generated password, and attach_managed_student gives it its profile
//     (first name + last initial) and its username in the class.
//     Returns the login cards: { class: { name, code }, cards: [{ name,
//     username, password }], failed }. Passwords are shown once and never kept.
//
//   { action: 'reset', class_id, user_id }
//     begin_managed_reset checks the teacher and opens the database's short
//     window for a password change; a new password is set and returned as a card.
//
// Deploy: Supabase dashboard -> Edge Functions -> Deploy a new function ->
// name "class-students" -> paste this whole file. Leave "Verify JWT" ON (only
// signed-in teachers call it). Secret: SITE_URL. SUPABASE_URL,
// SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.

export const DOMAIN = 'students.mathletemtb.invalid';
// Short, friendly words a young student can type: two words and two digits,
// e.g. "maple-otter-47" (about 20 bits; sign-in is rate-limited and behind the
// captcha, and the teacher can reset it at any time).
export const WORDS = ('acorn amber apple aspen badger basil beach birch bison bloom brook cabin canoe cedar cliff cloud clover comet coral crane creek daisy delta dune eagle ember falcon fern finch fjord flint forest fox frost gecko glade grove hawk hazel heron honey island jade kayak koala lake lemon lilac lily lunar lynx maple marsh meadow mesa moose moss north oak ocean olive orbit otter owl panda pebble pine plum pond prairie puffin quail rain raven reef ridge river robin rocket sage salmon shore sky slope snow solar spruce stone storm summit sunny thunder tiger trail tulip valley violet willow wolf zebra').split(' ');

function cors(req, env) {
  const origin = req.headers.get('Origin') || '';
  const site = (env.SITE_URL || 'https://www.mathletemtb.com').replace(/\/+$/, '');
  const allowed = [site, site.replace('://www.', '://'), 'http://localhost:8000', 'http://127.0.0.1:8000'];
  return {
    'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : site,
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin'
  };
}
const json = (req, env, status, body) => new Response(JSON.stringify(body), { status, headers: { ...cors(req, env), 'Content-Type': 'application/json' } });

// A uniform random integer below n, from the platform's secure generator.
function randBelow(n, rng) {
  const lim = Math.floor(0x100000000 / n) * n, b = new Uint32Array(1);
  for (;;) { rng(b); if (b[0] < lim) return b[0] % n; }
}
const secure = b => crypto.getRandomValues(b);
export function makePassword(rng = secure) {
  const w = () => WORDS[randBelow(WORDS.length, rng)];
  return `${w()}-${w()}-${String(randBelow(90, rng) + 10)}`;
}
export function placeholderEmail(rng = secure) {
  const b = new Uint8Array(16); rng(b);
  return [...b].map(x => x.toString(16).padStart(2, '0')).join('') + '@' + DOMAIN;
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function handle(req, env, f = fetch, rng = secure) {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req, env) });
  if (req.method !== 'POST') return json(req, env, 405, { error: 'Use POST.' });
  const auth = req.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+/.test(auth)) return json(req, env, 401, { error: 'Sign in first.' });
  let body;
  try { body = await req.json(); } catch { return json(req, env, 400, { error: 'Send JSON.' }); }
  const action = body?.action, classId = String(body?.class_id || '');
  if (!UUID.test(classId)) return json(req, env, 400, { error: 'Which class?' });

  const rest = `${env.SUPABASE_URL}/rest/v1/rpc`;
  const asTeacher = (fn, args) => f(`${rest}/${fn}`, { method: 'POST', headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: auth, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  const svc = { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' };
  const asService = (fn, args) => f(`${rest}/${fn}`, { method: 'POST', headers: svc, body: JSON.stringify(args) });
  const admin = (path, method, payload) => f(`${env.SUPABASE_URL}/auth/v1/admin/users${path}`, { method, headers: svc, body: payload ? JSON.stringify(payload) : undefined });
  const fail = async (r, fallback) => { const e = await r.json().catch(() => ({})); return json(req, env, r.status === 401 ? 401 : r.status === 403 ? 403 : 422, { error: e.message || fallback }); };

  if (action === 'create') {
    const names = Array.isArray(body.names) ? body.names.map(n => String(n ?? '').slice(0, 80)) : [];
    if (!names.length || names.length > 60) return json(req, env, 400, { error: 'Type between 1 and 40 names.' });
    // 1. May this teacher add these students? (The database cleans the names.)
    const pr = await asTeacher('prepare_managed_students', { p_class: classId, p_names: names });
    if (!pr.ok) return fail(pr, 'Couldn’t add those students.');
    const plan = await pr.json();
    const actor = await whoAmI(env, auth, f);
    if (!actor) return json(req, env, 401, { error: 'Sign in first.' });
    const cards = [], failed = [];
    for (const s of plan.students) {
      // 2. The sign-in: placeholder address, generated password, already
      //    confirmed (nothing is ever sent to it).
      const password = makePassword(rng);
      const cu = await admin('', 'POST', { email: placeholderEmail(rng), password, email_confirm: true });
      const user = await cu.json().catch(() => ({}));
      if (!cu.ok || !user.id) { failed.push(s.display); continue; }
      // 3. Its profile and class place; undo the sign-in if that fails.
      const at = await asService('attach_managed_student', { p_class: classId, p_user: user.id, p_name: s.display, p_actor: actor });
      const card = await at.json().catch(() => ({}));
      if (!at.ok) { await admin(`/${user.id}`, 'DELETE').catch(() => {}); failed.push(s.display); continue; }
      cards.push({ user_id: user.id, name: card.name, username: card.username, password });
    }
    return json(req, env, cards.length ? 200 : 502, { class: plan.class, cards, failed, error: cards.length ? undefined : 'Couldn’t make the accounts just now. Try again in a moment.' });
  }

  if (action === 'reset') {
    const userId = String(body.user_id || '');
    if (!UUID.test(userId)) return json(req, env, 400, { error: 'Which student?' });
    const br = await asTeacher('begin_managed_reset', { p_class: classId, p_user: userId });
    if (!br.ok) return fail(br, 'Couldn’t reset that password.');
    const info = await br.json();
    const password = makePassword(rng);
    const ur = await admin(`/${userId}`, 'PUT', { password });
    if (!ur.ok) return json(req, env, 502, { error: 'Couldn’t reset the password just now. Try again in a moment.' });
    return json(req, env, 200, { class: info.class, cards: [{ user_id: userId, name: info.name, username: info.username, password }] });
  }

  return json(req, env, 400, { error: 'Unknown action.' });
}

// The teacher's own id, from their sign-in (for the audit log).
async function whoAmI(env, auth, f) {
  const r = await f(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: auth } });
  const u = await r.json().catch(() => ({}));
  return r.ok && u.id ? u.id : null;
}

if (typeof Deno !== 'undefined') Deno.serve(req => handle(req, Deno.env.toObject()));
