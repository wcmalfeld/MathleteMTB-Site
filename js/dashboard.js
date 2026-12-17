// Student dashboard (dashboard.html): this week's numbers, next steps,
// skills and recent activity, all from one request: the database
// function student_dashboard() (supabase/progress.sql), which only ever
// returns the signed-in student's own records.
//
// A teacher or tutor opens one student's dashboard with ?student=<id>
// (teacher.html): the same page, read-only, without the student's own
// links. The database decides whether they may (my_student_ids()).
// Students also see their classes here and join one with a code
// (supabase/classes.sql), and the work their teachers set ("Assigned to
// you", supabase/assignments.sql); teachers get a link to teacher.html.
(function () {
  'use strict';
  var S = window.MathleteStudent, el = S.el, AS = window.MathleteAssignments;
  var params = new URLSearchParams(location.search);
  var VIEW = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(params.get('student') || '') ? params.get('student') : null;
  var FROM = /^[0-9a-f-]{36}$/i.test(params.get('class') || '') ? params.get('class') : null;

  function section(id, title, note) {
    var body = el('div');
    var sec = el('section', { class: 'student-section', 'aria-labelledby': id },
      el('div', { class: 'wrap' },
        el('div', { class: 'student-section-head' },
          el('h2', { class: 'label', id: id }, title),
          note ? el('p', { class: 'meta' }, note) : null),
        body));
    sec.body = body;
    return sec;
  }

  function stat(label, value, sub, empty) {
    return el('li', { class: 'stat' + (empty ? ' stat--empty' : '') },
      el('p', { class: 'stat-label' }, label),
      el('p', { class: 'stat-value' }, value),
      sub ? el('p', { class: 'stat-sub' }, sub) : null);
  }

  // "3 more than last week" style comparison, in words.
  function versus(now, before, noun) {
    if (!before && !now) return null;
    if (!before) return 'none last week';
    var d = now - before;
    return d === 0 ? 'same as last week' : Math.abs(d) + (d > 0 ? ' more' : ' fewer') + ' than last week';
  }

  function weekSection(d) {
    var w = d.week, sec = section('week-title', 'This week', 'Since ' + S.fmtDate(w.start, { weekday: 'long', month: 'short', day: 'numeric' }));
    var mins = w.active_minutes;
    sec.body.appendChild(el('ul', { class: 'stat-row' },
      stat('Questions attempted', String(w.questions), versus(w.questions, w.previous.questions), !w.questions),
      stat('Right on the first try', w.questions ? S.pct(w.first_correct, w.questions) : '—',
           w.questions ? w.first_correct + ' of ' + w.questions + (w.questions < d.settings.min_sample ? ' (a small sample)' : '') : 'no questions yet', !w.questions),
      stat('Practice sessions', String(w.sessions), w.completed ? S.plural(w.completed, 'challenge') + ' finished' : null, !w.sessions),
      stat('Waiting for review', String(d.review.waiting),
           d.review.waiting ? (VIEW ? S.plural(d.review.waiting, 'mistake') + ' to fix' : el('a', { href: 'review.html' }, 'Review them')) : (d.review.corrected ? S.plural(d.review.corrected, 'mistake') + ' corrected so far' : 'nothing to fix'), !d.review.waiting),
      // Counted only between one answer and the next, so an open tab adds nothing.
      stat('Time practicing', mins ? (mins >= 60 ? Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm' : mins + ' min') : '—',
           mins ? 'spent answering questions' : 'shows once you answer a few in a row', !mins)));
    return sec;
  }

  // One recommendation card: what to do, why, which skill, how long, and a link straight to it.
  function recCard(r) {
    var title, why, href, link, time = null, kicker;
    var game = r.game_id ? S.gameName(r.game_id) : null;
    if (r.type === 'review') {
      kicker = 'Review';
      title = 'Review ' + S.plural(r.count, 'saved problem');
      why = (r.count === 1 ? 'One question you missed is' : r.count + ' questions you missed are') + ' waiting.' +
            (r.skill_name ? ' Most are ' + r.skill_name + '.' : '') + ' Fixing a mistake is the fastest way to improve.';
      href = 'review.html'; link = 'Open my mistakes'; time = 'About ' + r.minutes + ' min';
    } else if (r.type === 'practice_skill') {
      kicker = 'Practice · ' + r.skill_name;
      title = 'Practice ' + r.skill_name;
      why = 'You got ' + r.correct + ' of ' + r.n + ' right on the first try lately.' + (game ? ' ' + game + ' has the most ' + r.skill_name + ' questions.' : '');
      href = S.gameUrl(r.game_id); link = game ? 'Play ' + game : 'Pick a game'; time = S.gameMinutes(r.game_id);
    } else if (r.type === 'refresh_skill') {
      kicker = 'Refresher · ' + r.skill_name;
      title = r.skill_name + ' refresher';
      why = 'You haven’t practiced ' + r.skill_name + ' for ' + r.days + ' days. A quick round keeps it fresh.';
      href = S.gameUrl(r.game_id); link = game ? 'Play ' + game : 'Pick a game'; time = S.gameMinutes(r.game_id);
    } else if (r.type === 'level_up') {
      kicker = 'Step up · ' + r.skill_name;
      title = 'Try a harder ' + r.skill_name + ' challenge';
      why = r.correct + ' of ' + r.n + ' right on the first try: ' + r.skill_name + ' is going well. Pick a tougher course or level' + (game ? ' in ' + game : '') + '.';
      href = S.gameUrl(r.game_id); link = game ? 'Play ' + game : 'Pick a game'; time = S.gameMinutes(r.game_id);
    } else {
      kicker = 'Get rolling';
      title = game ? 'Play a round of ' + game : 'Pick a game';
      why = 'Nothing logged yet this week. Every answer you give while logged in is saved here.';
      href = game ? S.gameUrl(r.game_id) : 'resources/#tools'; link = game ? 'Play ' + game : 'See the games'; time = game ? S.gameMinutes(r.game_id) : null;
    }
    return el('li', null, el('div', { class: 'rec' },
      el('p', { class: 'rec-kicker' }, kicker + (time ? ' · ' + time : '')),
      el('h3', { class: 'rec-title' }, title),
      el('p', { class: 'rec-why' }, why),
      // A teacher viewing a student: review.html would show the teacher's own mistakes.
      VIEW && r.type === 'review' ? null : el('a', { class: 'read-link', href: href }, link, el('span', { 'aria-hidden': 'true' }, ' →'))));
  }

  // Mistakes to fix (product-specs/seasonPass.md, Phase 1): the same kind of
  // mistake on more than one question lately, by its plain name. The rule and
  // the names live in the database (student_dashboard(), mistake_labels).
  // A lab's name and address: every lab is in the assignables list (js/assignables.js),
  // while the older tools list only knows the stand-alone games.
  function labInfo(id) {
    var t = AS && AS.target ? AS.target('lab', id) : null;
    return { name: t && t.href ? t.name : S.gameName(id), href: t && t.href ? t.href : S.gameUrl(id) };
  }
  function mistakesSection(d, viewing) {
    var list = d.mistakes || [], st = d.settings || {};
    if (!list.length) return null;
    var sec = section('mistakes-title', 'Mistakes to fix',
      'The same kind of mistake on ' + (st.mistake_min_questions || 2) + ' or more questions, last ' + (st.mistake_window_days || 30) + ' days');
    sec.body.appendChild(el('ul', { class: 'rows' }, list.map(function (m) {
      var lab = labInfo(m.game_id);
      return el('li', { class: 'row' },
        el('div', null,
          el('p', { class: 'row-title' }, m.label),
          el('p', { class: 'row-meta' }, lab.name + ' · on ' + S.plural(m.questions, 'question') + ' · last ' + S.fmtDate(m.last_at, { month: 'short', day: 'numeric' }))),
        viewing ? null : el('p', { class: 'row-side' },
          el('a', { class: 'read-link', href: lab.href }, 'Practice in ' + lab.name, el('span', { 'aria-hidden': 'true' }, ' →'))));
    })));
    sec.body.appendChild(el('p', { class: 'student-note' }, viewing
      ? 'Kinds of mistake that came up on more than one question. Practice indicators, not grades.'
      : 'Each one came up on more than one question. Fix the idea once and it fixes them all.'));
    return sec;
  }

  function sessionRow(s) {
    var bits = [];
    if (s.questions) bits.push(S.plural(s.questions, 'question') + ', ' + s.first_correct + ' right first try');
    if (s.metrics && typeof s.metrics.score === 'number') bits.push('score ' + s.metrics.score);
    if (s.metrics && s.metrics.course) bits.push(s.metrics.course);
    return el('li', { class: 'row' },
      el('div', null,
        el('p', { class: 'row-title' }, S.gameName(s.game_id)),
        el('p', { class: 'row-meta' }, bits.join(' · ') || 'Started')),
      el('p', { class: 'row-side' }, S.fmtDate(s.started_at), s.completed ? ' · finished' : null));
  }

  function goalsSection(goals) {
    var active = goals.filter(function (g) { return g.status === 'active'; });
    var justDone = goals.filter(function (g) { return g.status === 'completed' && Date.now() - new Date(g.completed_at).getTime() < 7 * 86400000; });
    if (!active.length && !justDone.length) return null;
    var sec = section('goals-title', 'Goals', active.length ? S.plural(active.length, 'goal') + ' on the go' : 'All done');
    sec.body.appendChild(el('ul', { class: 'skill-list' }, active.concat(justDone).slice(0, 4).map(function (g) { return S.goalRow(g); })));
    sec.body.appendChild(el('p', { class: 'student-note' }, el('a', { href: 'goals.html' }, 'See all goals')));
    return sec;
  }

  // ---------- assigned work (product-specs/assignments.md §5) ----------
  function workCard(a) {
    var t = AS.target(a.kind, a.target), done = a.status === 'done';
    var overdue = !done && a.due_at && new Date(a.due_at) < new Date();
    var status = done ? '✓ Done' + (a.before_set ? ' (already done before it was set)' : '')
      : a.status === 'started' ? 'Started' : 'Not started';
    var aim = a.kind === 'topic' ? (a.aim_mastered ? 'Aim: Mastered on every skill' : 'Aim: practise every skill') : null;
    return el('li', null, el('div', { class: 'rec dash-work' + (done ? ' dash-work--done' : '') + (overdue ? ' dash-work--late' : '') },
      el('p', { class: 'rec-kicker' }, [t.kindLabel, a.class.name, a.teachers.length ? a.teachers.join(', ') : null].filter(Boolean).join(' · ')),
      el('h3', { class: 'rec-title' }, a.title),
      a.title !== t.name ? el('p', { class: 'dash-work-what' }, t.name) : null,
      a.note ? el('p', { class: 'rec-why' }, a.note) : null,
      el('p', { class: 'dash-work-status' },
        el('span', { class: 'dash-work-state' }, status),
        a.due_at ? el('span', { class: overdue ? 'dash-work-due dash-work-due--late' : 'dash-work-due' }, AS.dueText(a.due_at, done)) : null,
        aim ? el('span', { class: 'meta' }, aim) : null),
      t.href ? el('a', { class: 'read-link', href: t.href }, done ? 'Open it again' : a.status === 'started' ? 'Keep going' : (a.kind === 'lab' ? 'Open the lab' : 'Open the topic'), el('span', { 'aria-hidden': 'true' }, ' →')) : null));
  }
  function workSection(w) {
    if (!w || (!w.open.length && !w.earlier.length)) return null;
    var left = w.open.filter(function (a) { return a.status !== 'done'; }).length;
    var sec = section('work-title', 'Assigned to you', left ? S.plural(left, 'thing') + ' to do' : 'All done');
    if (w.open.length) sec.body.appendChild(el('ul', { class: 'rec-list' }, w.open.map(workCard)));
    if (w.earlier.length) {
      sec.body.appendChild(el('details', { class: 'dash-earlier' }, el('summary', null, 'Earlier (' + w.earlier.length + ')'),
        el('ul', { class: 'rows' }, w.earlier.map(function (a) {
          return el('li', { class: 'row' },
            el('div', null, el('p', { class: 'row-title' }, a.title), el('p', { class: 'row-meta' }, a.class.name + ' · ' + AS.target(a.kind, a.target).name)),
            el('p', { class: 'row-side' }, '✓ Done ' + S.fmtDate(a.done_at, { month: 'short', day: 'numeric' })));
        }))));
    }
    sec.body.appendChild(el('p', { class: 'student-note' }, 'Work counts wherever you do it while logged in: from here, a course page or another device.'));
    return sec;
  }

  // ---------- classes ----------
  function classesSection(sb, data) {
    var sec = section('classes-title', 'Your classes');
    var msg = el('div', { 'aria-live': 'polite' });
    var say = function (kind, text) { S.clear(msg); if (text) msg.appendChild(el('div', { class: 'notice notice--' + kind, role: kind === 'error' ? 'alert' : 'status' }, text)); };
    sec.body.appendChild(msg);
    if (data.classes.length) {
      sec.body.appendChild(el('ul', { class: 'dash-classes' }, data.classes.map(function (c) {
        var leave = null;
        if (c.via === 'code') {
          leave = el('button', { class: 'link-button', type: 'button' }, 'Leave');
          leave.addEventListener('click', function () {
            if (!window.confirm('Leave ' + c.name + '? Your teacher will stop seeing your progress. You can join again with the code.')) return;
            leave.disabled = true;
            sb.rpc('leave_class', { p_class: c.id }).then(function (r) { if (r.error) throw r.error; location.reload(); })
              .catch(function () { leave.disabled = false; say('error', 'Couldn’t leave the class. Try again.'); });
          });
        }
        return el('li', null,
          el('span', null, c.name, c.teachers.length ? el('span', { class: 'meta' }, ' · ' + c.teachers.join(', ')) : null),
          leave);
      })));
      sec.body.appendChild(el('p', { class: 'student-note' }, 'Your teacher sees your progress in these classes: your answers, the labs you’ve started and finished, and how often you’re right on the first try.'));
    }
    if (data.can_join) {
      var input = el('input', { class: 'input input--code', id: 'join-code', name: 'code', type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: '12' });
      var button = el('button', { class: 'button', type: 'submit' }, 'Join');
      var form = el('form', { class: 'dash-join', novalidate: true },
        el('div', { class: 'field' }, el('label', { for: 'join-code' }, 'Join a class: type the code from your teacher'), input), button);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = input.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
        if (code.length !== 8) return say('error', 'A class code has 8 letters and numbers.');
        button.disabled = true;
        sb.rpc('join_class', { p_code: code }).then(function (r) {
          if (r.error) throw r.error;
          if (!r.data.ok) return say('error', r.data.error);
          say('success', (r.data.already ? 'You’re already in ' : 'You’ve joined ') + r.data.class.name + '.');
          setTimeout(function () { location.reload(); }, 1200);
        }).catch(function (err) { say('error', (err && err.code === 'PT403' && err.message) || 'Couldn’t join just now. Try again.'); })
          .then(function () { button.disabled = false; });
      });
      sec.body.appendChild(form);
    }
    return sec;
  }
  function teachingSection() {
    var sec = section('teaching-title', 'Teaching');
    sec.body.appendChild(el('p', null, el('a', { class: 'button', href: 'teacher.html' }, 'Go to your classes')));
    sec.body.appendChild(el('p', { class: 'student-note' }, 'Make classes, share codes or print login cards, and see each student’s progress.'));
    return sec;
  }

  // ---------- one student, opened by their teacher or tutor ----------
  function renderView(d) {
    var main = document.getElementById('student-main');
    var name = d.student && d.student.display_name ? d.student.display_name : 'Student';
    document.getElementById('student-title').textContent = name + '’s dashboard';
    document.title = name + '’s dashboard — Mathlete MTB';
    document.getElementById('student-lede').textContent = 'What ' + name + ' has practised: this week, skills and recent activity. Practice indicators, not grades.';
    var tabs = document.getElementById('student-tabs');
    if (tabs) tabs.hidden = true;
    S.clear(main);
    main.appendChild(el('div', { class: 'wrap dash-viewing' }, el('a', { class: 'read-link', href: FROM ? 'teacher.html?class=' + encodeURIComponent(FROM) : 'teacher.html' },
      el('span', { 'aria-hidden': 'true' }, '← '), FROM ? 'Back to the class' : 'Back to your classes')));
    main.appendChild(weekSection(d));
    var next = section('next-title', 'Suggested next steps', 'As ' + name + ' sees them');
    next.body.appendChild(el('ul', { class: 'rec-list' }, d.recommendations.map(recCard)));
    main.appendChild(next);
    var ms = mistakesSection(d, true);
    if (ms) main.appendChild(ms);
    var skills = section('skills-title', 'Skills', 'Right on the first try, last ' + d.settings.window_days + ' days');
    if (d.skills.length) skills.body.appendChild(el('ul', { class: 'skill-list' }, d.skills.map(function (s) { return S.skillRow(s, d.settings, true); })));
    else skills.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'No skills to show yet.')));
    main.appendChild(skills);
    var recent = section('recent-title', 'Recent activity');
    if (d.recent.length) recent.body.appendChild(el('ul', { class: 'rows' }, d.recent.map(sessionRow)));
    else recent.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'No practice sessions yet.')));
    main.appendChild(recent);
    main.hidden = false;
  }

  function render(d, goals, sb, classes, teaches, work) {
    var main = document.getElementById('student-main');
    var name = d.student && d.student.display_name ? d.student.display_name : 'Mathlete';
    document.getElementById('student-title').textContent = 'Welcome back, ' + name + '.';
    var w = d.week, lede;
    if (!d.recent.length) lede = 'This is where your practice shows up. Play any game while you’re logged in and your answers are saved here.';
    else if (!w.questions) lede = 'Nothing logged yet this week. Pick a game and get rolling.';
    else lede = S.plural(w.questions, 'question') + ' so far this week across ' + S.plural(w.sessions, 'session') + '.' +
                (d.review.waiting ? ' ' + S.plural(d.review.waiting, 'mistake') + ' waiting to be fixed.' : ' No mistakes waiting. Nice.');
    document.getElementById('student-lede').textContent = lede;
    S.drawTabs('dashboard', d.review.waiting);
    S.clear(main);

    // Rewards strip (js/rewards.js): streak, today's goal, level.
    if (window.MathleteRewards && sb) { var strip = el('div'); main.appendChild(strip); window.MathleteRewards.strip(sb, strip); }
    var ws = workSection(work);
    if (ws) main.appendChild(ws);
    main.appendChild(weekSection(d));
    var gs = goalsSection(goals || []);
    if (gs) main.appendChild(gs);

    var next = section('next-title', 'Next steps');
    next.body.appendChild(el('ul', { class: 'rec-list' }, d.recommendations.map(recCard)));
    main.appendChild(next);
    var mine = mistakesSection(d, false);
    if (mine) main.appendChild(mine);
    if (teaches) main.appendChild(teachingSection());
    if (classes && (classes.classes.length || classes.can_join)) main.appendChild(classesSection(sb, classes));

    var skills = section('skills-title', 'Skills', 'Right on the first try, last ' + d.settings.window_days + ' days');
    if (d.skills.length) {
      skills.body.appendChild(el('ul', { class: 'skill-list' }, d.skills.map(function (s) { return S.skillRow(s, d.settings, false); })));
      skills.body.appendChild(el('p', { class: 'student-note' },
        'These show how recent practice went, not grades. A skill needs at least ' + d.settings.min_sample + ' first tries before it gets a percentage. ',
        el('a', { href: 'my-progress.html' }, 'See the details')));
    } else {
      skills.body.appendChild(el('div', { class: 'student-empty' },
        el('p', null, 'No skills to show yet. They appear here as you answer questions in the games.'),
        el('p', null, el('a', { class: 'button', href: 'resources/#tools' }, 'Pick a game'))));
    }
    main.appendChild(skills);

    var recent = section('recent-title', 'Recent activity');
    if (d.recent.length) {
      recent.body.appendChild(el('ul', { class: 'rows' }, d.recent.map(sessionRow)));
      recent.body.appendChild(el('p', { class: 'student-note' }, el('a', { href: 'my-progress.html#history' }, 'See every answer')));
    } else {
      recent.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'Your practice sessions will be listed here.')));
    }
    main.appendChild(recent);
    main.hidden = false;
  }

  S.ready('dashboard').then(function (ctx) {
    if (VIEW) return S.loadDashboard(ctx.sb, VIEW).then(renderView);
    // Goals and classes are a bonus on this page: if they can't be loaded, show the rest.
    var goals = ctx.sb.rpc('student_goals').then(function (r) { return r.error ? [] : r.data; }, function () { return []; });
    var classes = ctx.sb.rpc('my_classes').then(function (r) { return r.error ? null : r.data; }, function () { return null; });
    var work = ctx.sb.rpc('my_assignments').then(function (r) { return r.error ? null : r.data; }, function () { return null; });
    var teaches = window.MathleteAuth.status().then(function (st) { return ['teacher', 'tutor', 'admin'].indexOf(st.role) >= 0; }, function () { return false; });
    return Promise.all([S.loadDashboard(ctx.sb), goals, classes, teaches, work]).then(function (r) {
      render(r[0], r[1], ctx.sb, r[2], r[3], r[4]);
      // The school the student is working in (branding, what it has switched on).
      if (window.MathleteOrg && window.MathleteOrg.mountSchool) window.MathleteOrg.mountSchool(ctx.sb, document.getElementById('student-main'));
    });
  }).catch(S.fail);
})();
