// ============================================================
// Teacher Curriculum: tells a signed-in visitor whether the full lesson
// plans are open to them (the database decides: teacher_curriculum_access()).
// ============================================================
const box = document.querySelector('[data-tc-access]');
const A = window.MathleteAuth;

async function check() {
  if (!box || !A || !A.configured || !A.hasStoredSession()) return;
  const st = await A.status();
  if (!st.user) return;
  try {
    const sb = await A.client();
    const res = await sb.rpc('teacher_curriculum_access');
    if (res.error) return;
    const p = document.createElement('p');
    p.className = 'tc-access-text';
    if (res.data && res.data.teacher && res.data.answer_keys === false) {
      box.classList.add('tc-access--ok');
      p.textContent = 'You’re signed in as a teacher: every lesson plan and worksheet is open to you. Answer keys open once we’ve checked that you teach: email hello@mathletemtb.com from your school address, or with your school’s name.';
    } else if (res.data && res.data.teacher) {
      box.classList.add('tc-access--ok');
      p.textContent = 'You’re signed in as a teacher: every lesson plan, worksheet and answer key is open to you.';
    } else {
      p.textContent = 'You’re signed in, but your account isn’t a teacher account, so you’ll see lesson overviews only. Teachers and tutors can make a free teacher account from the sign-up page, or ask their school’s Mathlete administrator.';
    }
    box.replaceChildren(p);
    box.hidden = false;
  } catch (e) { /* leave the default note */ }
}
check();
