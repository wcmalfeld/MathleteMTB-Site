// Live sessions in the database (supabase/whiteboard.sql, parts 1 and 3): what the
// tutor and the student's browsers ask for and change. Every rule is enforced by the
// database's row-level security; this file only makes the calls.
// - Tutor: their students, start a session, the sessions still open, the waiting
//   room (admit or decline), Can Draw, remove someone, the invitation (open or
//   revoked), protecting their work, moving the channel on (epoch), ending.
// - Student: a session their tutor started, asking to join (the waiting room),
//   whether they've been let in.
// No DOM.

const COLS = 'id,student_id,tutor_id,activity_id,title,status,invite_open,protect_tutor_work,channel_epoch,updated_at';

export function sessionApi({ sb, me }) {
  const must = ({ data, error }) => { if (error) throw new Error(error.message || 'request failed'); return data; };
  async function names(ids) {
    const list = [...new Set(ids.filter(Boolean))];
    if (!list.length) return new Map();
    const rows = must(await sb.from('profiles').select('user_id,display_name').in('user_id', list)) || [];
    return new Map(rows.map(r => [r.user_id, r.display_name]));
  }
  const one = async q => { const rows = must(await q) || []; return rows[0] || null; };

  return {
    me,
    names,
    async role() { const r = await sb.rpc('my_role'); return r.error ? null : r.data; },
    async myName() { return (await names([me])).get(me) || null; },
    async get(id) { return one(sb.from('whiteboard_sessions').select(COLS).eq('id', id).limit(1)); },

    // ---------------------------------------------------------- tutor
    async students() {
      const raw = must(await sb.rpc('my_student_ids')) || [];
      const ids = raw.map(r => (typeof r === 'string' ? r : r && (r.my_student_ids || Object.values(r)[0]))).filter(Boolean);
      const n = await names(ids);
      return ids.map(id => ({ id, name: n.get(id) || 'Student' })).sort((a, b) => a.name.localeCompare(b.name));
    },
    async openSessions() {
      return must(await sb.from('whiteboard_sessions').select(COLS).eq('tutor_id', me).eq('status', 'active')
        .order('updated_at', { ascending: false }).limit(10)) || [];
    },
    async start({ studentId, labId, title }) {
      const s = (must(await sb.from('whiteboard_sessions').insert({ student_id: studentId, tutor_id: me, activity_id: labId || null, title: title ? String(title).slice(0, 120) : null, created_by: me }).select(COLS)) || [])[0];
      await this.enterAsTutor(s);
      return s;
    },
    // The tutor's own place in the session (admitted, can draw); added once.
    async enterAsTutor(s) {
      const r = await sb.from('whiteboard_participants').insert({ session_id: s.id, user_id: me, role: 'tutor', admitted: true, can_draw: true });
      if (r.error && r.error.code !== '23505') throw new Error(r.error.message);
    },
    async participants(id) {
      const rows = must(await sb.from('whiteboard_participants').select('user_id,role,admitted,can_draw,joined_at').eq('session_id', id).order('joined_at', { ascending: true })) || [];
      const n = await names(rows.map(r => r.user_id));
      return rows.map(r => ({ ...r, name: n.get(r.user_id) || (r.role === 'tutor' ? 'Tutor' : 'Student') }));
    },
    async admit(id, userId, canDraw) {
      must(await sb.from('whiteboard_participants').update({ admitted: true, can_draw: !!canDraw }).eq('session_id', id).eq('user_id', userId));
    },
    async setCanDraw(id, userIds, on) {
      if (!userIds.length) return;
      must(await sb.from('whiteboard_participants').update({ can_draw: !!on }).eq('session_id', id).in('user_id', userIds));
    },
    async remove(id, userId) {
      must(await sb.from('whiteboard_participants').delete().eq('session_id', id).eq('user_id', userId));
    },
    async update(id, fields) {
      return one(sb.from('whiteboard_sessions').update({ ...fields, updated_at: new Date().toISOString() }).eq('id', id).select(COLS));
    },
    // Move the channel on: everyone still allowed in follows; anyone removed or changed is checked afresh.
    async nextEpoch(s) {
      const done = await one(sb.from('whiteboard_sessions').update({ channel_epoch: (s.channel_epoch || 0) + 1 }).eq('id', s.id).eq('channel_epoch', s.channel_epoch || 0).select(COLS));
      return done || this.get(s.id);           // someone else moved it first: use theirs
    },
    async end(id) { return this.update(id, { status: 'ended', ended_at: new Date().toISOString() }); },

    // ---------------------------------------------------------- student
    async invitations() {
      return must(await sb.from('whiteboard_sessions').select(COLS).eq('student_id', me).not('tutor_id', 'is', null).eq('status', 'active')
        .order('updated_at', { ascending: false }).limit(5)) || [];
    },
    async myRow(id) { return one(sb.from('whiteboard_participants').select('user_id,role,admitted,can_draw').eq('session_id', id).eq('user_id', me).limit(1)); },
    // Ask to join: wait to be admitted (refused by the database if the invitation is revoked).
    async knock(id) {
      const r = await sb.from('whiteboard_participants').insert({ session_id: id, user_id: me, role: 'student', admitted: false, can_draw: true });
      if (r.error && r.error.code !== '23505') throw new Error(r.error.message);
    }
  };
}

// The link a tutor sends: this lab (or the session's lab) with #wb-join=<session id>.
export function inviteLink(s, loc = location) {
  const url = new URL(loc.href);
  url.hash = 'wb-join=' + s.id;
  if (s.activity_id) url.pathname = url.pathname.replace(/\/learning-lab\/[a-z0-9-]+\/.*$/, `/learning-lab/${s.activity_id}/`);
  url.search = '';
  return url.href;
}
export const joinIdFrom = hash => { const m = String(hash || '').match(/^#wb-join=([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/); return m ? m[1] : null; };
