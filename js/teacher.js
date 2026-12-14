// Teacher dashboard (teacher.html): a teacher's classes, each class's join
// code, login cards for students under 13, the roster with each student's
// progress, the class's skills and most-missed questions, and the students
// they tutor. Product spec: product-specs/accounts.md §8; database:
// supabase/classes.sql; the cards come from the class-students Edge Function.
//
// What this file does NOT do: decide who sees what. Every function it calls
// checks in the database that the class is the caller's own. Names and
// answers from the database go on the page as plain text, never as HTML.
(function () {
  'use strict';
  var S = window.MathleteStudent, el = S.el;
  var COURSES = { alg1: 'Algebra 1', geo: 'Geometry', alg2: 'Algebra 2', precalc: 'Precalculus', phys1: 'Physics' };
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
      el('p', { class: 'tch-card-code' }, c.code_enabled ? 'Code ' + fmtCode(c.code) : 'Code switched off')));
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
    return rpc('class_detail', { p_class: id }).then(drawClass, function (err) {
      setHead('Class', '');
      S.showState('Can’t open that class', errText(err, 'Check your connection and try again.'), [{ href: 'teacher.html', label: 'All classes', primary: true }]);
    });
  }

  function drawClass(d) {
    var c = d.class;
    cardsHost = null;
    setHead(c.name, [COURSES[c.course] || 'Any course', S.plural(d.roster.length, 'student'), c.archived_at ? 'archived' : null].filter(Boolean).join(' · '));
    S.clear(main);
    main.appendChild(el('div', { class: 'wrap tch-back' }, el('a', { class: 'read-link', href: 'teacher.html', onclick: link(null) }, el('span', { 'aria-hidden': 'true' }, '← '), 'All classes')));
    main.appendChild(codeSection(c));
    if (!c.archived_at) main.appendChild(c.under_13 ? cardsSection(c) : under13Section(c));
    main.appendChild(rosterSection(d));
    main.appendChild(skillsSection(d));
    main.appendChild(slipsSection(d));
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
        el('td', { 'data-label': 'Labs' }, labsCell(r)),
        el('td', { 'data-label': 'Right first try' }, r.first_tries ? S.pct(r.first_right, r.first_tries) + ' of ' + r.first_tries : el('span', { class: 'meta' }, '—')),
        el('td', { 'data-label': 'Actions' }, el('div', { class: 'org-row-actions' }, acts)));
    });
    sec.body.appendChild(el('div', { class: 'org-table-wrap' }, el('table', { class: 'org-table' },
      el('thead', null, el('tr', null, ['Student', 'Last active', 'Labs', 'Right first try', ''].map(function (h) { return el('th', { scope: 'col' }, h || el('span', { class: 'sr-only' }, 'Actions')); }))),
      el('tbody', null, rows))));
    return sec;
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
