// Teacher dashboard (teacher.html): a teacher's classes, each class's join
// code, login cards for students under 13, the roster with each student's
// progress, the class's skills and most-missed questions, and the students
// they tutor, and the work set for each class. Product specs:
// product-specs/accounts.md §8 and product-specs/assignments.md; database:
// supabase/classes.sql and supabase/assignments.sql; the cards come from the
// class-students Edge Function.
//
// What this file does NOT do: decide who sees what. Every function it calls
// checks in the database that the class is the caller's own. Names and
// answers from the database go on the page as plain text, never as HTML.
(function () {
  'use strict';
  var S = window.MathleteStudent, el = S.el, AS = window.MathleteAssignments;
  var COURSES = { alg1: 'Algebra 1', geo: 'Geometry', alg2: 'Algebra 2', precalc: 'Precalculus', stats: 'Statistics', phys1: 'Physics' };
  var CONSENT = 'My school has agreed to let students use Mathlete for school, and I’ll keep their sign-in details safe.';
  var sb, teaching, main = document.getElementById('student-main');
  var params = new URLSearchParams(location.search);

  // ---------- small helpers ----------
  function fmtCode(c) { return c ? c.slice(0, 4) + '-' + c.slice(4) : ''; }
  function loginUrl() { return location.host + location.pathname.replace(/teacher\.html$/, '') + 'login.html#class'; }
  function section(id, title, note) {
    var body = el('div');
    var sec = el('section', { class: 'student-section', 'aria-labelledby': id },
      el('div', { class: 'wrap' },
        el('div', { class: 'student-section-head' }, el('h2', { class: 'label', id: id }, title), note ? el('p', { class: 'meta' }, note) : null),
        body));
    sec.body = body;
    return sec;
  }
  function notice(kind, text) {
    return el('div', { class: 'notice notice--' + kind, role: kind === 'error' ? 'alert' : 'status' }, text);
  }
  // A message slot that each action reuses.
  function slot() {
    var box = el('div', { 'aria-live': 'polite' });
    box.say = function (kind, text) { S.clear(box); if (text) box.appendChild(notice(kind, text)); };
    return box;
  }
  function rpc(name, args) {
    return sb.rpc(name, args || {}).then(function (r) { if (r.error) throw r.error; return r.data; });
  }
  function errText(e, fallback) { return (e && (e.code === 'PT403' || e.code === 'PT404' || e.code === 'PT422' || e.fromServer) && e.message) || fallback; }
  function busy(button, text) {
    var was = button.textContent; button.disabled = true; button.textContent = text;
    return function () { button.disabled = false; button.textContent = was; };
  }
  function go(classId) {
    var url = classId ? 'teacher.html?class=' + encodeURIComponent(classId) : 'teacher.html';
    history.pushState({ classId: classId || null }, '', url);
    route();
  }
  window.addEventListener('popstate', route);

  function setHead(title, lede) {
    document.getElementById('student-title').textContent = title;
    document.getElementById('student-lede').textContent = lede;
    document.title = title + ' — Mathlete MTB';
  }

  // ---------- start ----------
  S.ready('teacher').then(function (ctx) {
    sb = ctx.sb;
    return load(true).then(route);
  }).catch(S.fail);

  // The teacher's own organization is made the first time they come here.
  function load(first) {
    return rpc('my_teaching').then(function (t) {
      if (first && t.can_have_own && !t.spaces.some(function (s) { return s.personal; })) {
        return rpc('ensure_teacher_org').then(function () { return load(false); });
      }
      teaching = t;
    });
  }

  function route() {
    var id = new URLSearchParams(location.search).get('class');
    if (id) return openClass(id);
    drawHome();
  }

  // ---------- the class list ----------
  function drawHome() {
    var t = teaching;
    if (!t.spaces.length && !t.classes.length && !t.tutor_students.length) {
      setHead('Your classes', 'Classes are for teacher accounts.');
      return S.showState('Classes are for teachers',
        'Your account is a student account. Teachers and tutors make classes with a teacher account: log out, then choose “I’m a teacher or tutor” on the sign-up page.',
        [{ href: 'dashboard.html', label: 'Go to my dashboard', primary: true }]);
    }
    setHead('Your classes', 'Make a class, share its code or print login cards, and see how each student is doing.');
    S.clear(main);
    var active = t.classes.filter(function (c) { return !c.archived_at; });
    var archived = t.classes.filter(function (c) { return c.archived_at; });

    var personal = t.spaces.filter(function (s) { return s.personal; })[0];
    var lim = personal && personal.limits;
    var list = section('classes-title', 'Classes', lim ? 'Free teacher account: ' + lim.classes + ' of ' + lim.max_classes + ' classes, ' + lim.students + ' of ' + lim.max_students + ' students' : null);
    if (active.length) {
      list.body.appendChild(el('ul', { class: 'tch-cards' }, active.map(classCard)));
      fillDueDates();
    } else {
      list.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'No classes yet. Make your first one below.')));
    }
    main.appendChild(list);
    if (t.spaces.length) main.appendChild(newClassForm(t.spaces));

    if (t.tutor_students.length) {
      var tut = section('tutor-title', 'Students you tutor');
      tut.body.appendChild(el('ul', { class: 'rows' }, t.tutor_students.map(function (s) {
        return el('li', { class: 'row' }, el('p', { class: 'row-title' }, s.name),
          el('p', { class: 'row-side' }, el('a', { class: 'read-link', href: 'dashboard.html?student=' + encodeURIComponent(s.id) }, 'Open dashboard')));
      })));
      main.appendChild(tut);
    }
    if (archived.length) {
      var arc = section('archived-title', 'Archived classes', 'Kept for 12 months after archiving; class logins are then deleted.');
      arc.body.appendChild(el('ul', { class: 'rows' }, archived.map(function (c) {
        return el('li', { class: 'row' },
          el('div', null, el('p', { class: 'row-title' }, c.name), el('p', { class: 'row-meta' }, S.plural(c.students, 'student') + ' · archived ' + S.fmtDate(c.archived_at, { month: 'short', day: 'numeric', year: 'numeric' }))),
          el('p', { class: 'row-side' }, el('a', { class: 'read-link', href: 'teacher.html?class=' + encodeURIComponent(c.id), onclick: link(c.id) }, 'Open')));
      })));
      main.appendChild(arc);
    }
    main.hidden = false;
  }
  function link(id) { return function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(id); }; }

  function classCard(c) {
    var facts = [S.plural(c.students, 'student'), c.active_week + ' active this week'];
    return el('li', null, el('a', { class: 'tch-card', href: 'teacher.html?class=' + encodeURIComponent(c.id), onclick: link(c.id) },
      el('p', { class: 'rec-kicker' }, (COURSES[c.course] || 'Any course') + (c.under_13 ? ' · login cards' : '') + (c.personal ? '' : ' · ' + c.organization_name)),
      el('h3', { class: 'rec-title' }, c.name),
      el('p', { class: 'rec-why' }, facts.join(' · ')),
      el('p', { class: 'tch-card-due', 'data-class': c.id, hidden: true }),
      el('p', { class: 'tch-card-code' }, c.code_enabled ? 'Code ' + fmtCode(c.code) : 'Code switched off')));
  }
  // The next due date on each card (supabase/assignments.sql); nothing if it isn't set up.
  function fillDueDates() {
    sb.rpc('my_class_due_dates').then(function (r) {
      if (r.error || !r.data) return;
      Array.prototype.forEach.call(document.querySelectorAll('.tch-card-due'), function (p) {
        var due = r.data[p.getAttribute('data-class')];
        if (due) { p.textContent = 'Next ' + AS.dueText(due).replace(/^Due/, 'due'); p.hidden = false; }
      });
    }, function () {});
  }

  function courseSelect(id, value) {
    var s = el('select', { class: 'input', id: id, name: 'course' }, el('option', { value: '' }, 'Any course'));
    Object.keys(COURSES).forEach(function (k) { s.appendChild(el('option', { value: k, selected: k === value }, COURSES[k])); });
    return s;
  }
  function consentBox(id) {
    var box = el('label', { class: 'org-check-line', for: id }, el('input', { type: 'checkbox', id: id, name: 'consent' }), el('span', null, CONSENT));
    return box;
  }

  function newClassForm(spaces) {
    var sec = section('new-title', 'New class');
    var msg = slot();
    var space = spaces.length > 1
      ? el('div', { class: 'field' }, el('label', { for: 'nc-space' }, 'Where'),
          el('select', { class: 'input', id: 'nc-space', name: 'space' }, spaces.map(function (s) { return el('option', { value: s.id }, s.personal ? 'Your own classes' : s.name); })))
      : null;
    var consent = el('div', { class: 'field', hidden: true }, consentBox('nc-consent'));
    var yes = el('input', { type: 'radio', name: 'under13', value: 'yes', id: 'nc-u13-yes' });
    var no = el('input', { type: 'radio', name: 'under13', value: 'no', id: 'nc-u13-no', checked: true });
    [yes, no].forEach(function (r) { r.addEventListener('change', function () { consent.hidden = !yes.checked; }); });
    var button = el('button', { class: 'button', type: 'submit' }, 'Make the class');
    var form = el('form', { class: 'form tch-form', novalidate: true },
      el('div', { class: 'org-grid' },
        el('div', { class: 'field' }, el('label', { for: 'nc-name' }, 'Class name'), el('input', { class: 'input', id: 'nc-name', name: 'cname', type: 'text', maxlength: '80', placeholder: 'e.g. Period 3 Algebra', required: true })),
        el('div', { class: 'field' }, el('label', { for: 'nc-course' }, 'Course (optional)'), courseSelect('nc-course', '')),
        space),
      el('fieldset', { class: 'field tch-fieldset' },
        el('legend', null, 'Will any students be under 13?'),
        el('label', { class: 'org-check-line', for: 'nc-u13-no' }, no, el('span', null, 'No: students join with the class code from their own accounts')),
        el('label', { class: 'org-check-line', for: 'nc-u13-yes' }, yes, el('span', null, 'Yes: I’ll make their accounts and print login cards'))),
      consent,
      el('div', { class: 'form-actions' }, button));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.cname.value.trim();
      if (!name) return msg.say('error', 'Give the class a name.');
      var under = yes.checked;
      if (under && !form.consent.checked) return msg.say('error', 'For students under 13, tick the statement to confirm your school has agreed.');
      var done = busy(button, 'Making it…');
      rpc('create_class', { p_org: space ? form.space.value : spaces[0].id, p_name: name, p_course: form.course.value || null, p_under_13: under, p_consent: under && form.consent.checked })
        .then(function (c) { return load(false).then(function () { go(c.id); }); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t make the class. Try again.')); })
        .then(done);
    });
    sec.body.appendChild(msg);
    sec.body.appendChild(form);
    return sec;
  }

  // ---------- one class ----------
  function openClass(id) {
    S.clear(main).appendChild(el('section', { class: 'student-state' }, el('div', { class: 'wrap' }, el('p', { class: 'meta' }, 'Loading…'))));
    // Assignments are optional: before assignments.sql has been run, the page works without them.
    var work = sb.rpc('class_assignments', { p_class: id }).then(function (r) { return r.error ? null : r.data; }, function () { return null; });
    return Promise.all([rpc('class_detail', { p_class: id }), work]).then(function (r) { drawClass(r[0], r[1]); }, function (err) {
      setHead('Class', '');
      S.showState('Can’t open that class', errText(err, 'Check your connection and try again.'), [{ href: 'teacher.html', label: 'All classes', primary: true }]);
    });
  }

  function drawClass(d, work) {
    var c = d.class;
    d.work = work;
    cardsHost = null;
    setHead(c.name, [COURSES[c.course] || 'Any course', S.plural(d.roster.length, 'student'), c.archived_at ? 'archived' : null].filter(Boolean).join(' · '));
    S.clear(main);
    main.appendChild(el('div', { class: 'wrap tch-back' }, el('a', { class: 'read-link', href: 'teacher.html', onclick: link(null) }, el('span', { 'aria-hidden': 'true' }, '← '), 'All classes')));
    main.appendChild(codeSection(c));
    if (!c.archived_at) main.appendChild(c.under_13 ? cardsSection(c) : under13Section(c));
    if (work) main.appendChild(assignmentsSection(d, work));
    main.appendChild(rosterSection(d));
    main.appendChild(skillsSection(d));
    main.appendChild(slipsSection(d));
    main.appendChild(mistakesSection(d));
    main.appendChild(settingsSection(c));
    main.hidden = false;
  }
  function reload(c) { return load(false).then(function () { return openClass(c.id); }); }

  function codeSection(c) {
    var sec = section('code-title', 'Class code');
    var msg = slot();
    var how = [];
    if (c.under_13) how.push('Students with login cards type it on Class login (' + loginUrl() + ') with their username and password.');
    how.push('Students 13 and over join from their own dashboard: “Join a class”, then this code.');
    var on = c.code_enabled && !c.archived_at;
    var toggle = el('button', { class: 'button button--quiet', type: 'button' }, on ? 'Switch joining off' : 'Switch joining on');
    var replace = el('button', { class: 'button button--quiet', type: 'button' }, 'Make a new code');
    toggle.addEventListener('click', function () {
      var done = busy(toggle, 'Saving…');
      rpc('set_class_code', { p_class: c.id, p_enabled: !on }).then(function () { return reload(c); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t change it. Try again.')); done(); });
    });
    replace.addEventListener('click', function () {
      if (!window.confirm('Make a new code? The old one stops working straight away, for joining and for Class login' + (c.under_13 ? ', so print new login cards.' : '.'))) return;
      var done = busy(replace, 'Making it…');
      rpc('set_class_code', { p_class: c.id, p_replace: true }).then(function () { return reload(c); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t make a new code. Try again.')); done(); });
    });
    sec.body.appendChild(msg);
    sec.body.appendChild(el('div', { class: 'tch-code' },
      el('p', { class: 'tch-code-value', 'aria-label': 'Class code ' + c.code.split('').join(' ') }, fmtCode(c.code)),
      el('p', { class: 'tch-code-state' }, c.archived_at ? 'Archived: nobody can join.' : on ? 'Joining is on.' : 'Joining is off: new students can’t join' + (c.under_13 ? ' (login cards still work).' : '.'))));
    sec.body.appendChild(el('p', { class: 'student-note' }, how.join(' ')));
    if (!c.archived_at) sec.body.appendChild(el('div', { class: 'org-actions' }, toggle, replace));
    return sec;
  }

  function under13Section(c) {
    var sec = section('u13-title', 'Students under 13', 'Under-13 students get accounts you make, with login cards; they don’t sign up themselves.');
    var msg = slot();
    var consent = el('div', { class: 'field' }, consentBox('u13-consent'));
    var button = el('button', { class: 'button button--quiet', type: 'button' }, 'This class has students under 13');
    button.addEventListener('click', function () {
      if (!document.getElementById('u13-consent').checked) return msg.say('error', 'Tick the statement to confirm your school has agreed.');
      var done = busy(button, 'Saving…');
      rpc('update_class', { p_class: c.id, p_under_13: true, p_consent: true }).then(function () { return reload(c); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t change it. Try again.')); done(); });
    });
    sec.body.appendChild(msg);
    sec.body.appendChild(consent);
    sec.body.appendChild(el('div', { class: 'form-actions' }, button));
    return sec;
  }

  // ---------- login cards ----------
  function invoke(body) {
    if (!sb.functions) return Promise.reject({ message: 'Login cards aren’t switched on yet.', fromServer: true });
    return sb.functions.invoke('class-students', { body: body }).then(function (r) {
      if (!r.error) return r.data;
      var ctx = r.error.context;
      if (!ctx || typeof ctx.json !== 'function') throw { message: 'Couldn’t reach the login-card service. Try again in a moment.', fromServer: true };
      return ctx.json().catch(function () { return {}; }).then(function (b) {
        if (ctx.status === 404 && !(b && b.error)) throw { message: 'Login cards aren’t switched on yet (the class-students function isn’t deployed).', fromServer: true };
        throw { message: (b && b.error) || 'Couldn’t make the login cards.', fromServer: true };
      });
    });
  }

  var cardsHost = null;
  function cardsSection(c) {
    var sec = section('cards-title', 'Add students with login cards', 'First name and last initial only: no email, birth date or photo.');
    var msg = slot();
    var area = el('textarea', { class: 'input', id: 'cards-names', rows: '6', placeholder: 'Maya R\nLeo T\nAmara K' });
    var button = el('button', { class: 'button', type: 'submit' }, 'Make login cards');
    var form = el('form', { class: 'form tch-form', novalidate: true },
      el('div', { class: 'field' }, el('label', { for: 'cards-names' }, 'One student per line: first name and last initial (or paste a list)'), area),
      el('div', { class: 'form-actions' }, button));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var names = area.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (!names.length) return msg.say('error', 'Type at least one first name.');
      if (names.length > 40) return msg.say('error', 'Add up to 40 students at a time.');
      var done = busy(button, 'Making ' + S.plural(names.length, 'account') + '…');
      msg.say();
      invoke({ action: 'create', class_id: c.id, names: names }).then(function (res) {
        area.value = (res.failed || []).join('\n');
        showCards(c, res.cards, res.failed);
        return load(false).then(function () { return rpc('class_detail', { p_class: c.id }); }).then(function (d) {
          d.work = null;
          var old = document.getElementById('roster-section');
          if (old) old.replaceWith(rosterSection(d));
        });
      }).catch(function (err) { msg.say('error', errText(err, 'Couldn’t make the login cards. Try again.')); }).then(done);
    });
    cardsHost = el('div', { id: 'login-cards' });
    sec.body.appendChild(msg);
    sec.body.appendChild(form);
    sec.body.appendChild(cardsHost);
    return sec;
  }

  // The cards: shown once (passwords are never kept), ready to print.
  function showCards(c, cards, failed) {
    if (!cardsHost) return;
    S.clear(cardsHost);
    var print = el('button', { class: 'button', type: 'button' }, 'Print login cards');
    print.addEventListener('click', function () {
      var host = document.getElementById('tch-print') || document.body.appendChild(el('div', { id: 'tch-print' }));
      S.clear(host).appendChild(list.cloneNode(true));
      document.body.classList.add('tch-printing');
      window.print();
      setTimeout(function () { document.body.classList.remove('tch-printing'); }, 500);
    });
    cardsHost.appendChild(notice('success', 'Ready: ' + S.plural(cards.length, 'login card') + '. Passwords are shown only now: print the cards (or write them down) before you leave this page. A lost card just needs a new password.'));
    if (failed && failed.length) cardsHost.appendChild(notice('error', 'Couldn’t make ' + failed.join(', ') + '. They’re back in the box: try again.'));
    cardsHost.appendChild(el('div', { class: 'org-actions' }, print));
    var list = el('ul', { class: 'tch-logincards', 'aria-label': 'Login cards' }, cards.map(function (k) {
      return el('li', { class: 'tch-logincard' },
        el('p', { class: 'tch-lc-brand' }, 'Mathlete · Class login'),
        el('p', { class: 'tch-lc-name' }, k.name),
        el('p', { class: 'tch-lc-class' }, c.name),
        el('dl', null,
          el('dt', null, 'Go to'), el('dd', null, loginUrl()),
          el('dt', null, 'Class code'), el('dd', { class: 'tch-lc-mono' }, fmtCode(c.code)),
          el('dt', null, 'Username'), el('dd', { class: 'tch-lc-mono' }, k.username),
          el('dt', null, 'Password'), el('dd', { class: 'tch-lc-mono' }, k.password)));
    }));
    cardsHost.appendChild(list);
    cardsHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- roster ----------
  function labsCell(r) {
    var started = r.labs.length, finished = r.labs.filter(function (l) { return l.finished; }).length, cert = r.labs.filter(function (l) { return l.certified; }).length;
    if (!started) return el('span', { class: 'meta' }, 'None yet');
    return el('details', { class: 'tch-labs' },
      el('summary', null, started + ' started · ' + finished + ' finished · ' + cert + ' certified'),
      el('ul', null, r.labs.map(function (l) {
        return el('li', null, S.gameName(l.lab), el('span', { class: 'meta' }, ' · ' + (l.certified ? 'certified' : l.finished ? 'finished' : 'started') + ', ' + S.ago(l.updated_at)));
      })));
  }
  function rosterSection(d) {
    var c = d.class;
    var sec = section('roster-title', 'Students', 'Right first try = the last ' + d.settings.window_days + ' days. Practice indicators, not grades.');
    sec.id = 'roster-section';
    var msg = slot();
    sec.body.appendChild(msg);
    if (!d.roster.length) {
      sec.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, c.under_13 ? 'No students yet. Add them above to make their login cards, or share the code with students 13 and over.' : 'No students yet. Share the class code: students join from their dashboard.')));
      return sec;
    }
    var rows = d.roster.map(function (r) {
      var acts = [el('a', { class: 'read-link', href: 'dashboard.html?student=' + encodeURIComponent(r.user_id) + '&class=' + encodeURIComponent(c.id) }, 'Dashboard')];
      if (!c.archived_at && r.via === 'managed') {
        acts.push(action('New password', function (b) {
          if (!window.confirm('Make a new password for ' + r.name + '? Their old card stops working.')) return;
          var done = busy(b, 'Making…');
          invoke({ action: 'reset', class_id: c.id, user_id: r.user_id }).then(function (res) { showCards(c, res.cards, []); })
            .catch(function (err) { msg.say('error', errText(err, 'Couldn’t reset the password.')); }).then(done);
        }));
        acts.push(action('Rename', function (b) {
          var name = window.prompt('First name and last initial for ' + r.name + ':', r.name);
          if (!name || !name.trim()) return;
          var done = busy(b, 'Saving…');
          rpc('rename_managed_student', { p_class: c.id, p_user: r.user_id, p_name: name.trim() }).then(function () { return openClass(c.id); })
            .catch(function (err) { msg.say('error', errText(err, 'Couldn’t rename.')); done(); });
        }));
      }
      if (r.via === 'managed') {
        acts.push(action('Delete', function (b) {
          if (!window.confirm('Delete ' + r.name + '’s account and all their work? This can’t be undone.')) return;
          var done = busy(b, 'Deleting…');
          rpc('delete_managed_student', { p_class: c.id, p_user: r.user_id }).then(function () { return load(false).then(function () { return openClass(c.id); }); })
            .catch(function (err) { msg.say('error', errText(err, 'Couldn’t delete the account.')); done(); });
        }, true));
      } else {
        acts.push(action('Remove', function (b) {
          if (!window.confirm('Take ' + r.name + ' out of this class? Their account and work stay theirs.')) return;
          var done = busy(b, 'Removing…');
          rpc('remove_class_student', { p_class: c.id, p_user: r.user_id }).then(function () { return load(false).then(function () { return openClass(c.id); }); })
            .catch(function (err) { msg.say('error', errText(err, 'Couldn’t remove them.')); done(); });
        }, true));
      }
      return el('tr', null,
        el('td', { 'data-label': 'Student' }, el('span', null, r.name, r.username ? el('span', { class: 'meta tch-username' }, ' ' + r.username) : null)),
        el('td', { 'data-label': 'Last active' }, r.last_active ? S.ago(r.last_active) : el('span', { class: 'meta' }, 'Not yet')),
        d.work ? el('td', { 'data-label': 'Assignments' }, workCell(d.work, r.user_id)) : null,
        el('td', { 'data-label': 'Labs' }, labsCell(r)),
        el('td', { 'data-label': 'Right first try' }, r.first_tries ? S.pct(r.first_right, r.first_tries) + ' of ' + r.first_tries : el('span', { class: 'meta' }, '—')),
        el('td', { 'data-label': 'Actions' }, el('div', { class: 'org-row-actions' }, acts)));
    });
    sec.body.appendChild(el('div', { class: 'org-table-wrap' }, el('table', { class: 'org-table' },
      el('thead', null, el('tr', null, ['Student', 'Last active'].concat(d.work ? ['Assignments'] : [], ['Labs', 'Right first try', '']).map(function (h) { return el('th', { scope: 'col' }, h || el('span', { class: 'sr-only' }, 'Actions')); }))),
      el('tbody', null, rows))));
    return sec;
  }
  // Open assignments done, e.g. "2 of 3" (only work that has started and isn't closed).
  function workCell(work, uid) {
    var w = work.per_student[uid];
    if (!w || !w.open) return el('span', { class: 'meta' }, '—');
    return el('span', null, w.done + ' of ' + w.open + ' done');
  }
  function action(label, fn, danger) {
    var b = el('button', { class: 'link-button' + (danger ? ' link-button--danger' : ''), type: 'button' }, label);
    b.addEventListener('click', function () { fn(b); });
    return b;
  }

  // ---------- the class's skills and slips ----------
  function skillsSection(d) {
    var sec = section('skills-title', 'Skills', 'Right on the first try across the class, last ' + d.settings.window_days + ' days' + (d.class.course ? ' (' + COURSES[d.class.course] + ')' : ''));
    if (!d.skills.length) {
      sec.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'Nothing yet. Skills show up here as students answer questions in the labs while logged in.')));
      return sec;
    }
    sec.body.appendChild(el('ul', { class: 'skill-list' }, d.skills.map(function (s) {
      var row = S.skillRow(s, d.settings, false);
      row.querySelector('.skill-name small').textContent += ' · ' + S.plural(s.students, 'student');
      return row;
    })));
    sec.body.appendChild(el('p', { class: 'student-note' }, 'A skill needs at least ' + d.settings.min_sample + ' first tries before it gets a percentage.'));
    return sec;
  }
  function slipsSection(d) {
    var sec = section('slips-title', 'Most missed', 'Questions two or more first tries got wrong, last ' + d.settings.window_days + ' days');
    if (!d.slips.length) {
      sec.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'No common slips yet.')));
      return sec;
    }
    sec.body.appendChild(el('ul', { class: 'rows' }, d.slips.map(function (s) {
      return el('li', { class: 'row' },
        el('div', null,
          el('p', { class: 'row-title' }, s.title),
          el('p', { class: 'row-meta' }, S.gameName(s.game_id) + ' · missed on the first try by ' + S.plural(s.students, 'student') + (s.common_wrong ? ' · most common wrong answer: ' : ''),
            s.common_wrong ? el('span', { class: 'tch-answer' }, s.common_wrong) : null)),
        el('p', { class: 'row-side' }, s.missed + ' of ' + S.plural(s.tries, 'first try', 'first tries')));
    })));
    return sec;
  }

  // The class's most common kinds of mistake, by name (class_detail(); product-specs/seasonPass.md, Phase 1).
  function mistakesSection(d) {
    var st = d.settings || {}, list = d.mistakes || [];
    var sec = section('mistakes-title', 'Common mistakes',
      'Kinds of mistake on ' + (st.mistake_min_questions || 2) + ' or more questions, last ' + (st.mistake_window_days || 30) + ' days');
    if (!list.length) {
      sec.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, 'None yet. They show up here when the same kind of mistake comes up on more than one question.')));
      return sec;
    }
    sec.body.appendChild(el('ul', { class: 'rows' }, list.map(function (m) {
      return el('li', { class: 'row' },
        el('div', null,
          el('p', { class: 'row-title' }, m.label),
          el('p', { class: 'row-meta' }, (function (t) { return t && t.href ? t.name : S.gameName(m.game_id); })(AS && AS.target ? AS.target('lab', m.game_id) : null) + ' · on ' + S.plural(m.questions, 'question'))),
        el('p', { class: 'row-side' }, S.plural(m.students, 'student')));
    })));
    sec.body.appendChild(el('p', { class: 'student-note' }, 'Each student’s own dashboard shows the mistakes they’re working on.'));
    return sec;
  }

  // ---------- assignments (product-specs/assignments.md §6) ----------
  function assignmentsSection(d, work) {
    var c = d.class;
    var open = work.assignments.filter(function (a) { return a.open; });
    var closed = work.assignments.filter(function (a) { return !a.open; });
    var sec = section('work-title', 'Assignments', c.archived_at ? 'This class is archived: its assignments are closed.'
      : 'Work counts wherever it’s done, even before you set it. Practice, not grades.');
    sec.id = 'work-section';
    var msg = slot();
    sec.body.appendChild(msg);
    var formHost = el('div');
    if (!c.archived_at) {
      var add = el('button', { class: 'button', type: 'button', 'aria-expanded': 'false' }, 'Set work');
      add.addEventListener('click', function () {
        if (formHost.firstChild) { S.clear(formHost); add.setAttribute('aria-expanded', 'false'); return; }
        formHost.appendChild(assignForm(d, null, function () { add.setAttribute('aria-expanded', 'false'); }));
        add.setAttribute('aria-expanded', 'true');
        var first = formHost.querySelector('input, select'); if (first) first.focus();
      });
      sec.body.appendChild(el('div', { class: 'org-actions' }, add));
      sec.body.appendChild(formHost);
    }
    if (!open.length) {
      sec.body.appendChild(el('div', { class: 'student-empty' }, el('p', null, c.archived_at ? 'No assignments.' : 'Nothing set yet. Set a lab or a topic, with a due date if you like.')));
    } else {
      sec.body.appendChild(el('ul', { class: 'rows tch-work' }, open.map(function (a) { return workRow(d, a, msg); })));
    }
    if (closed.length) {
      sec.body.appendChild(el('details', { class: 'tch-closed' },
        el('summary', null, 'Closed (' + closed.length + ')'),
        el('ul', { class: 'rows tch-work' }, closed.map(function (a) { return workRow(d, a, msg); }))));
    }
    return sec;
  }

  function workRow(d, a, msg) {
    var c = d.class, t = AS.target(a.kind, a.target), k = a.counts;
    var overdue = a.open && a.due_at && new Date(a.due_at) < new Date() && k.done < k.total;
    var facts = [t.kindLabel + ': ' + t.name + (a.aim_mastered ? ' (aim: Mastered)' : '')];
    if (a.scheduled) facts.push('shows from ' + S.fmtDate(a.starts_at, { weekday: 'short', month: 'short', day: 'numeric' }));
    if (!a.everyone) facts.push('for ' + S.plural(k.total, 'student'));
    var counts = k.total ? [k.done + ' done', k.started + ' started', k.not_started + ' not started'].join(' · ') + (k.late ? ' · ' + k.late + ' late' : '') : 'Nobody in it yet';
    var detail = el('div', { class: 'tch-work-detail' });
    var acts = [];
    var view = action('Who’s done', function (b) {
      if (detail.firstChild) { S.clear(detail); b.setAttribute('aria-expanded', 'false'); return; }
      b.setAttribute('aria-expanded', 'true');
      detail.appendChild(el('p', { class: 'meta' }, 'Loading…'));
      rpc('assignment_detail', { p_assignment: a.id }).then(function (x) { S.clear(detail).appendChild(workDetail(d, x)); })
        .catch(function (err) { S.clear(detail).appendChild(notice('error', errText(err, 'Couldn’t load it. Try again.'))); });
    });
    view.setAttribute('aria-expanded', 'false');
    acts.push(view);
    if (!c.archived_at) {
      if (a.open) acts.push(action('Edit', function () {
        S.clear(detail).appendChild(assignForm(d, a, function () { S.clear(detail); }));
      }));
      acts.push(action(a.open ? 'Close' : 'Reopen', function (b) {
        if (a.open && !window.confirm('Close “' + a.title + '”? Students stop seeing it. You can reopen it.')) return;
        var done = busy(b, 'Saving…');
        rpc('close_assignment', { p_assignment: a.id, p_closed: a.open }).then(function () { return openClass(c.id); })
          .catch(function (err) { msg.say('error', errText(err, 'Couldn’t change it. Try again.')); done(); });
      }));
    }
    acts.push(action('Delete', function (b) {
      if (!window.confirm('Delete “' + a.title + '”? Students’ work stays theirs; only the assignment goes.')) return;
      var done = busy(b, 'Deleting…');
      rpc('delete_assignment', { p_assignment: a.id }).then(function () { return openClass(c.id); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t delete it. Try again.')); done(); });
    }, true));
    return el('li', { class: 'tch-work-item' },
      el('div', { class: 'row' },
        el('div', null,
          el('p', { class: 'row-title' }, a.title, overdue ? el('span', { class: 'tch-flag' }, 'Overdue') : null),
          el('p', { class: 'row-meta' }, facts.join(' · ')),
          el('p', { class: 'row-meta' }, counts)),
        el('div', { class: 'row-side' },
          a.due_at ? el('p', { class: 'tch-due' }, AS.dueText(a.due_at, !overdue && k.done === k.total && k.total > 0)) : el('p', { class: 'meta' }, 'No due date'),
          el('div', { class: 'org-row-actions' }, acts))),
      detail);
  }

  function workDetail(d, x) {
    var a = x.assignment;
    var wrap = el('div');
    if (a.note) wrap.appendChild(el('p', { class: 'student-note' }, 'Note to students: ', a.note));
    if (!x.students.length) { wrap.appendChild(el('p', { class: 'meta' }, 'No students in it.')); return wrap; }
    var rows = x.students.map(function (s) {
      var when = s.status === 'done' ? S.fmtDateTime(s.done_at) + (s.before_set ? ' (before it was set)' : '')
        : s.status === 'started' ? 'started ' + S.ago(s.started_at) : '';
      return el('tr', null,
        el('td', { 'data-label': 'Student' }, s.name),
        el('td', { 'data-label': 'Status' }, el('span', { class: 'tch-status tch-status--' + s.status }, (s.status === 'done' ? '✓ ' : '') + AS.statusText(s.status)),
          s.late ? el('span', { class: 'tch-flag' }, 'Late') : null),
        el('td', { 'data-label': 'When' }, when || el('span', { class: 'meta' }, '—')),
        el('td', { 'data-label': 'Dashboard' }, el('a', { class: 'read-link', href: 'dashboard.html?student=' + encodeURIComponent(s.user_id) + '&class=' + encodeURIComponent(d.class.id) }, 'Dashboard')));
    });
    wrap.appendChild(el('div', { class: 'org-table-wrap' }, el('table', { class: 'org-table' },
      el('thead', null, el('tr', null, ['Student', 'Status', 'When', ''].map(function (h) { return el('th', { scope: 'col' }, h || el('span', { class: 'sr-only' }, 'Dashboard')); }))),
      el('tbody', null, rows))));
    return wrap;
  }

  // The form to set work (a === null) or edit it. Labs and topics come from js/assignables.js.
  function assignForm(d, a, onClose) {
    var c = d.class, data = AS.data, editing = !!a;
    var msg = slot();
    var pre = 'af-' + (a ? a.id.slice(0, 8) : 'new') + '-';
    var kindLab = el('input', { type: 'radio', name: 'kind', value: 'lab', id: pre + 'lab', checked: !a || a.kind === 'lab', disabled: editing });
    var kindTopic = el('input', { type: 'radio', name: 'kind', value: 'topic', id: pre + 'topic', checked: !!a && a.kind === 'topic', disabled: editing });
    var all = el('input', { type: 'checkbox', id: pre + 'all', name: 'allcourses' });
    var allLine = c.course ? el('label', { class: 'org-check-line', for: pre + 'all' }, all, el('span', null, 'Show every course, not just ' + COURSES[c.course])) : null;
    var pick = el('select', { class: 'input', id: pre + 'pick', name: 'pick', disabled: editing });
    var title = el('input', { class: 'input', id: pre + 'title', name: 'title', type: 'text', maxlength: '120', value: a ? a.title : '' });
    var titleTouched = editing;
    title.addEventListener('input', function () { titleTouched = true; });
    var note = el('textarea', { class: 'input', id: pre + 'note', name: 'note', rows: '2', maxlength: '500' }, a && a.note ? a.note : '');
    var starts = el('input', { class: 'input', id: pre + 'starts', name: 'starts', type: 'date', value: a ? AS.fieldValue(a.starts_at) : AS.today() });
    var due = el('input', { class: 'input', id: pre + 'due', name: 'due', type: 'date', value: a ? AS.fieldValue(a.due_at) : '' });
    var mastered = el('input', { type: 'checkbox', id: pre + 'mastered', name: 'mastered', checked: !!(a && a.aim_mastered) });
    var masteredLine = el('div', { class: 'field' }, el('label', { class: 'org-check-line', for: pre + 'mastered' }, mastered,
      el('span', null, 'Aim for Mastered: done when each skill is right on 80% of its latest first tries (at least 2). Otherwise done when every skill has been tried.')));
    var everyone = el('input', { type: 'radio', name: 'who', value: 'all', id: pre + 'everyone', checked: !a || a.everyone });
    var chosen = el('input', { type: 'radio', name: 'who', value: 'some', id: pre + 'chosen', checked: !!a && !a.everyone });
    var picked = (a && a.students) || [];
    var studentBoxes = el('div', { class: 'tch-pick-students', hidden: !chosen.checked }, d.roster.map(function (r) {
      var id = pre + 's-' + r.user_id.slice(0, 8);
      return el('label', { class: 'org-check-line', for: id }, el('input', { type: 'checkbox', id: id, value: r.user_id, checked: picked.indexOf(r.user_id) >= 0 }), el('span', null, r.name));
    }));
    [everyone, chosen].forEach(function (r) { r.addEventListener('change', function () { studentBoxes.hidden = !chosen.checked; }); });

    function fill() {
      var kind = kindTopic.checked ? 'topic' : 'lab';
      var only = c.course && !all.checked ? c.course : null;
      S.clear(pick);
      if (editing) { pick.appendChild(el('option', { value: a.target, selected: true }, AS.target(a.kind, a.target).name)); return; }
      pick.appendChild(el('option', { value: '' }, kind === 'lab' ? 'Choose a lab…' : 'Choose a topic…'));
      data.courses.forEach(function (co) {
        if (only && co.id !== only) return;
        if (kind === 'lab') {
          var labs = data.labs.filter(function (l) { return l.c === co.id && !l.hidden; });
          if (labs.length) pick.appendChild(el('optgroup', { label: co.name }, labs.map(function (l) {
            return el('option', { value: l.id }, l.t + (l.u ? ' (Unit ' + l.u + ')' : '') + (l.s !== 'mtb' ? ' · ' + l.s.charAt(0).toUpperCase() + l.s.slice(1) : ''));
          })));
        } else {
          co.units.forEach(function (u) {
            var ts = data.topics.filter(function (t) { return t.c === co.id && t.u === u.n; });
            if (ts.length) pick.appendChild(el('optgroup', { label: co.name + ' · Unit ' + u.n + ': ' + u.t }, ts.map(function (t) { return el('option', { value: t.id }, t.t); })));
          });
        }
      });
      masteredLine.hidden = kind !== 'topic';
    }
    fill();
    masteredLine.hidden = (a ? a.kind : 'lab') !== 'topic';
    [kindLab, kindTopic, all].forEach(function (i) { i.addEventListener('change', function () { fill(); if (!titleTouched) title.value = ''; }); });
    pick.addEventListener('change', function () {
      if (titleTouched || !pick.value) return;
      title.value = AS.target(kindTopic.checked ? 'topic' : 'lab', pick.value).name;
    });

    var save = el('button', { class: 'button', type: 'submit' }, editing ? 'Save' : 'Assign');
    var cancel = el('button', { class: 'button button--quiet', type: 'button' }, 'Cancel');
    cancel.addEventListener('click', function () { form.remove(); if (onClose) onClose(); });
    var form = el('form', { class: 'form tch-form tch-assign', novalidate: true },
      el('h3', { class: 'tch-form-title' }, editing ? 'Edit “' + a.title + '”' : 'Set work for ' + c.name),
      msg,
      el('fieldset', { class: 'field tch-fieldset' }, el('legend', null, 'What'),
        el('label', { class: 'org-check-line', for: pre + 'lab' }, kindLab, el('span', null, 'A lab')),
        el('label', { class: 'org-check-line', for: pre + 'topic' }, kindTopic, el('span', null, 'A topic: practise its skills in any lab'))),
      allLine && !editing ? el('div', { class: 'field' }, allLine) : null,
      el('div', { class: 'field' }, el('label', { for: pre + 'pick' }, editing ? 'Assigned' : 'Lab or topic'), pick),
      masteredLine,
      el('div', { class: 'field' }, el('label', { for: pre + 'title' }, 'Title students see'), title),
      el('div', { class: 'field' }, el('label', { for: pre + 'note' }, 'Note (optional)'), note),
      el('div', { class: 'org-grid' },
        el('div', { class: 'field' }, el('label', { for: pre + 'starts' }, 'Show from'), starts),
        el('div', { class: 'field' }, el('label', { for: pre + 'due' }, 'Due (optional, end of that day)'), due)),
      el('fieldset', { class: 'field tch-fieldset' }, el('legend', null, 'Who'),
        el('label', { class: 'org-check-line', for: pre + 'everyone' }, everyone, el('span', null, 'Everyone in the class, including students who join later')),
        el('label', { class: 'org-check-line', for: pre + 'chosen' }, chosen, el('span', null, 'Chosen students')),
        studentBoxes),
      el('div', { class: 'form-actions' }, save, cancel));

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var kind = editing ? a.kind : (kindTopic.checked ? 'topic' : 'lab');
      var tgt = editing ? a.target : pick.value;
      if (!tgt) return msg.say('error', kind === 'lab' ? 'Choose a lab.' : 'Choose a topic.');
      var t = title.value.trim();
      if (!t) return msg.say('error', 'Give it a title.');
      // Show from: today or earlier = now; a later day = the start of that day; unchanged on edit = kept.
      var startIso;
      if (editing && starts.value === AS.fieldValue(a.starts_at)) startIso = null;
      else if (starts.value && starts.value > AS.today()) startIso = AS.startOf(starts.value);
      else startIso = editing ? new Date().toISOString() : null;
      var dueIso = AS.endOfDay(due.value);
      if (dueIso && starts.value && due.value < starts.value) return msg.say('error', 'The due date can’t be before the day it shows from.');
      if (!editing && dueIso && new Date(dueIso) < new Date()) return msg.say('error', 'That due date has already passed.');
      var students = null;
      if (chosen.checked) {
        students = Array.prototype.map.call(studentBoxes.querySelectorAll('input:checked'), function (i) { return i.value; });
        if (!students.length) return msg.say('error', 'Tick at least one student, or choose Everyone.');
      }
      var done = busy(save, 'Saving…');
      var call = editing
        ? rpc('update_assignment', { p_assignment: a.id, p_title: t, p_note: note.value.trim() || null, p_starts_at: startIso, p_due_at: dueIso, p_aim_mastered: kind === 'topic' && mastered.checked, p_students: students })
        : rpc('create_assignment', { p_class: c.id, p_kind: kind, p_target: tgt, p_title: t, p_note: note.value.trim() || null, p_starts_at: startIso, p_due_at: dueIso, p_aim_mastered: kind === 'topic' && mastered.checked, p_students: students });
      call.then(function () { return openClass(c.id); })
        .then(function () { var s = document.getElementById('work-section'); if (s) s.scrollIntoView({ block: 'start' }); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t save it. Try again.')); done(); });
    });
    return form;
  }

  // ---------- settings ----------
  function settingsSection(c) {
    var sec = section('settings-title', 'Class settings');
    var msg = slot();
    var save = el('button', { class: 'button button--quiet', type: 'submit' }, 'Save');
    var form = el('form', { class: 'form tch-form', novalidate: true },
      el('div', { class: 'org-grid' },
        el('div', { class: 'field' }, el('label', { for: 'cs-name' }, 'Class name'), el('input', { class: 'input', id: 'cs-name', name: 'cname', type: 'text', maxlength: '80', value: c.name })),
        el('div', { class: 'field' }, el('label', { for: 'cs-course' }, 'Course'), courseSelect('cs-course', c.course || ''))),
      el('div', { class: 'form-actions' }, save));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var done = busy(save, 'Saving…');
      rpc('update_class', { p_class: c.id, p_name: form.cname.value.trim(), p_course: form.course.value })
        .then(function () { return reload(c); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t save. Try again.')); done(); });
    });
    var arch = el('button', { class: 'link-button' + (c.archived_at ? '' : ' link-button--danger'), type: 'button' }, c.archived_at ? 'Bring this class back' : 'Archive this class');
    arch.addEventListener('click', function () {
      if (!c.archived_at && !window.confirm('Archive ' + c.name + '? Its code stops working and class logins stop signing in. Class-login accounts are deleted 12 months after archiving.')) return;
      var done = busy(arch, 'Saving…');
      rpc('archive_class', { p_class: c.id, p_archived: !c.archived_at }).then(function () { return reload(c); })
        .catch(function (err) { msg.say('error', errText(err, 'Couldn’t change it. Try again.')); done(); });
    });
    sec.body.appendChild(msg);
    if (!c.archived_at) sec.body.appendChild(form);
    sec.body.appendChild(el('p', { class: 'org-actions' }, arch));
    if (c.under_13 && c.archived_at) sec.body.appendChild(el('p', { class: 'student-note' }, 'Class-login accounts in this class are deleted 12 months after it was archived.'));
    return sec;
  }
})();
