// Assignments: the pieces teacher.html and dashboard.html share (product spec:
// product-specs/assignments.md; database: supabase/assignments.sql).
//   - what a lab or topic is called, its course and where it links (from
//     js/assignables.js, generated from content/classes/)
//   - due dates in words ("Due Friday", "Was due yesterday"), in the
//     viewer's own time zone
//   - a due date picked in a date field → the end of that day, as an instant
//   - status in words
// Nothing here talks to the database.
(function () {
  'use strict';
  var A = window.MathleteAssignables || { courses: [], labs: [], topics: [] };
  var labs = {}, topics = {}, courses = {};
  A.labs.forEach(function (l) { labs[l.id] = l; });
  A.topics.forEach(function (t) { topics[t.id] = t; });
  A.courses.forEach(function (c) { courses[c.id] = c; });
  var DAY = 86400000;

  function target(kind, id) {
    var x = kind === 'lab' ? labs[id] : topics[id];
    var c = x && courses[x.c];
    var unit = c && x.u ? c.units.filter(function (u) { return u.n === x.u; })[0] : null;
    return {
      name: x ? x.t : (window.MathleteStudent ? window.MathleteStudent.gameName(id) : id),
      href: x ? x.h : null,
      course: c ? c.name : null,
      unit: unit ? 'Unit ' + unit.n + ': ' + unit.t : null,
      kindLabel: kind === 'lab' ? 'Lab' : 'Topic'
    };
  }

  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function daysFromToday(iso) { return Math.round((startOfDay(new Date(iso)) - startOfDay(new Date())) / DAY); }

  // "Due today", "Due tomorrow", "Due Friday", "Due Mon, Jan 5"; "Was due yesterday", "Was due Tuesday".
  function dueText(iso, done) {
    if (!iso) return null;
    var d = new Date(iso), n = daysFromToday(iso), over = !done && d < new Date();
    var weekday = d.toLocaleDateString(undefined, { weekday: 'long' });
    var date = d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    if (over || (done && n < 0)) {
      return 'Was due ' + (n === 0 ? 'today' : n === -1 ? 'yesterday' : n > -7 ? weekday : date);
    }
    return 'Due ' + (n === 0 ? 'today' : n === 1 ? 'tomorrow' : n < 7 ? weekday : date);
  }

  // A date field's value (YYYY-MM-DD) → the end of that day, or its start, here.
  function endOfDay(value) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 59).toISOString() : null;
  }
  function startOf(value) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]).toISOString() : null;
  }
  // An instant → a date field's value, in the viewer's time zone.
  function fieldValue(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function today() { return fieldValue(new Date().toISOString()); }

  function statusText(s) {
    return s === 'done' ? 'Done' : s === 'started' ? 'Started' : 'Not started';
  }

  window.MathleteAssignments = {
    data: A, target: target, dueText: dueText, endOfDay: endOfDay, startOf: startOf,
    fieldValue: fieldValue, today: today, statusText: statusText, daysFromToday: daysFromToday
  };
})();
