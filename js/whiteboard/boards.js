// Board history (PRD §9 Board Organization and Reopening Previous Work; Phase 3).
// Lists the boards a member can see (row-level security decides: their own, and a
// tutor's students'), names them by course and lab from the catalog (resources), and
// the few changes the history needs: rename a board, reopen an ended session, copy a
// board to the student's own boards. No DOM: unit-tested by scripts/test-whiteboard.mjs.

import { fileStore } from './files.js';

const COLS = 'id,student_id,tutor_id,activity_id,course,title,status,created_at,updated_at,ended_at';

// What a member can do with a board.
// - own:   their practice board (they're its student and there's no tutor): open and draw.
// - run:   a session they ran as the tutor: resume it live (open) or reopen it (ended).
// - shared: a session their tutor ran with them: look (view only) or copy it to their own boards.
// - watch: a student's board their tutor looks at: view only.
export function boardKind(b, me) {
  if (b.student_id === me && !b.tutor_id) return 'own';
  if (b.tutor_id === me) return 'run';
  if (b.student_id === me) return 'shared';
  return 'watch';
}
export const canEdit = (b, me) => b.status === 'active' && boardKind(b, me) === 'own';

// Courses and labs by id, from the catalog rows (resources: type 'course' or 'lab').
export function catalogMaps(rows) {
  const courses = new Map(), labs = new Map();
  for (const r of rows || []) if (r.type === 'course' && r.course_id) courses.set(r.course_id, r.name);
  for (const r of rows || []) if (r.type === 'lab') labs.set(r.id, { name: r.name, course: courses.get(r.course_id) || null });
  return { courses, labs };
}

// Boards grouped for the list: by course, then lab, newest first in each; courses in
// the order their newest board was used, "Other" last.
export function groupBoards(boards, maps) {
  const byCourse = new Map();
  const sorted = [...boards].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
  for (const b of sorted) {
    const lab = (maps && maps.labs.get(b.activity_id)) || null;
    const course = b.course || (lab && lab.course) || 'Other';
    const labName = (lab && lab.name) || b.title || 'Whiteboard';
    if (!byCourse.has(course)) byCourse.set(course, new Map());
    const labsOf = byCourse.get(course);
    if (!labsOf.has(labName)) labsOf.set(labName, []);
    labsOf.get(labName).push(b);
  }
  const out = [...byCourse].map(([course, labs]) => ({ course, labs: [...labs].map(([lab, list]) => ({ lab, boards: list })) }));
  return [...out.filter(g => g.course !== 'Other'), ...out.filter(g => g.course === 'Other')];
}

export function boardsApi({ sb, me }) {
  const must = ({ data, error }) => { if (error) throw new Error(error.message || 'request failed'); return data; };
  let maps = null;
  return {
    me,
    async catalog() {
      if (!maps) {
        try { maps = catalogMaps(must(await sb.from('resources').select('id,name,type,course_id').in('type', ['course', 'lab']))); }
        catch (e) { maps = catalogMaps([]); }        // the catalog isn't essential: boards are listed by their own titles
      }
      return maps;
    },
    // The member's own boards (practice boards and sessions with their tutor), with page counts.
    async mine() {
      return must(await sb.from('whiteboard_sessions').select(COLS + ',whiteboard_pages(count)').eq('student_id', me)
        .order('updated_at', { ascending: false }).limit(200)) || [];
    },
    // Sessions this tutor ran, and their students' own boards (one student, or all of them).
    async tutored(studentId = null) {
      let q = sb.from('whiteboard_sessions').select(COLS + ',whiteboard_pages(count)').neq('student_id', me);
      if (studentId) q = q.eq('student_id', studentId);
      return must(await q.order('updated_at', { ascending: false }).limit(200)) || [];
    },
    async get(id) { const r = must(await sb.from('whiteboard_sessions').select(COLS).eq('id', id).limit(1)) || []; return r[0] || null; },
    async rename(id, title) {
      const t = String(title || '').replace(/\s+/g, ' ').trim().slice(0, 120) || null;
      const done = must(await sb.from('whiteboard_sessions').update({ title: t }).eq('id', id).select('id')) || [];
      if (!done.length) throw new Error('This board can’t be renamed.');
      return t;
    },
    // A tutor reopens a session they ended (it can then be resumed live).
    async reopen(id) {
      const done = must(await sb.from('whiteboard_sessions').update({ status: 'active', ended_at: null }).eq('id', id).eq('tutor_id', me).select('id')) || [];
      if (!done.length) throw new Error('Only the tutor who ran this session can reopen it.');
    },
    // A copy of a board as the member's own practice board for the same lab: its pages and files.
    async copyToMine(b, { course = null } = {}) {
      const pages = must(await sb.from('whiteboard_pages').select('title,background_type,canvas_state,page_order').eq('session_id', b.id).order('page_order', { ascending: true })) || [];
      const made = must(await sb.from('whiteboard_sessions').insert({ student_id: me, activity_id: b.activity_id, course: b.course || course,
        title: ((b.title || 'Whiteboard') + ' (copy)').slice(0, 120), created_by: me }).select(COLS)) || [];
      const copy = made[0];
      if (pages.length) must(await sb.from('whiteboard_pages').insert(pages.map(p => ({ session_id: copy.id, title: p.title, background_type: p.background_type, canvas_state: p.canvas_state, page_order: p.page_order }))));
      await fileStore({ sb, sessionId: b.id }).copyTo(copy.id);
      return copy;
    }
  };
}

export const pageCount = b => (Array.isArray(b.whiteboard_pages) && b.whiteboard_pages[0] ? b.whiteboard_pages[0].count : null);
