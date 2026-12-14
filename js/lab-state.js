// Lab work that follows the student (product-specs/accounts.md §7, Phase B).
//
// A lab's main.js asks, before it mounts:
//   MathleteLabState.open(['frame-by-frame']).then(acct => mount(el, { ...acct, ... }))
// and passes { studentId, storage } on to the lesson kit (createProgress).
//
// Signed out (or if the account can't be reached), open() gives {}: the
// kit keeps everything in this browser exactly as before.
//
// Signed in, for each lab:
//   - This browser's copy for the account and the account's copy: the newer
//     one wins (by the lab's own updatedAt) and is written here before the
//     lab reads it.
//   - Guest work on this device (done before signing in): if the account
//     has none for that lab, it moves to the account. If both have work, the
//     student chooses which to keep (only for the lab being opened; a lab
//     read alongside, like Dream Line Goes Pro reading Unit 1's park, keeps
//     the account's).
//   - While the lab is open, every save is written here at once and sent to
//     the account within a few seconds, and when the page is hidden or
//     closed. A dropped connection loses nothing: the copy here is newer,
//     so it's sent the next time the lab opens.
//   - Fresh start removes the account's copy too.
//
// The database decides who may read and write (get_lab_states,
// save_lab_state, clear_lab_state in supabase/accounts.sql).
(function () {
  'use strict';
  var A = window.MathleteAuth;
  var cfg = window.MATHLETE_SUPABASE || {};
  var PUSH_MS = 6000;           // at most one save every few seconds per lab
  var RETRY_MS = 30000;
  var KEEPALIVE_MAX = 60000;    // browsers cap keepalive requests at 64 KB
  var KEY_RE = /^mathlete-([a-z0-9]+(?:-[a-z0-9]+)*):v(\d+):(.+)$/;

  function keyFor(lab, who) { return 'mathlete-' + lab + ':v1:' + who; }
  function readLocal(k) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function writeLocal(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or private mode */ } }
  function removeLocal(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  function stamp(st) { var t = st && Date.parse(st.updatedAt); return isFinite(t) ? t : 0; }
  function count(o) { return o && typeof o === 'object' ? Object.keys(o).length : 0; }
  // Real work, not just having opened the lab once.
  function hasWork(st) {
    return !!st && (count(st.questions) > 0 || count(st.written) > 0 || count(st.data) > 0 || count(st.visited) > 1);
  }
  function restamp(st) { var c = JSON.parse(JSON.stringify(st)); c.updatedAt = new Date().toISOString(); return c; }
  function withTimeout(p, ms) {
    return Promise.race([p, new Promise(function (_, reject) { setTimeout(function () { reject(new Error('timeout')); }, ms); })]);
  }

  // ---------- sending saves to the account ----------
  function makeSync(sb, uid) {
    var pending = {}, timer = {}, token = null;
    sb.auth.getSession().then(function (r) { token = r && r.data && r.data.session ? r.data.session.access_token : null; }).catch(function () {});
    if (sb.auth.onAuthStateChange) sb.auth.onAuthStateChange(function (_e, session) { token = session ? session.access_token : null; });

    function schedule(lab, ms) {
      if (timer[lab]) return;
      timer[lab] = setTimeout(function () { timer[lab] = null; send(lab); }, ms);
    }
    function send(lab) {
      var st = pending[lab];
      if (!st) return Promise.resolve();
      delete pending[lab];
      if (timer[lab]) { clearTimeout(timer[lab]); timer[lab] = null; }
      return sb.rpc('save_lab_state', { p_lab: lab, p_state: st, p_updated_at: st.updatedAt }).then(function (r) {
        if (r && r.error) throw r.error;
      }).catch(function () {
        // Try again later, unless something newer is already waiting.
        if (!pending[lab]) { pending[lab] = st; schedule(lab, RETRY_MS); }
      });
    }
    function push(lab, st, now) {
      pending[lab] = st;
      if (now) return send(lab);
      schedule(lab, PUSH_MS);
      return Promise.resolve();
    }
    function flush() { return Promise.all(Object.keys(pending).map(send)); }
    // The page is closing: a normal request may be cut off, so use keepalive.
    function flushOnExit() {
      Object.keys(pending).forEach(function (lab) {
        var st = pending[lab], body = JSON.stringify({ p_lab: lab, p_state: st, p_updated_at: st.updatedAt });
        if (!token || !cfg.url || body.length > KEEPALIVE_MAX || typeof fetch !== 'function') return;   // the copy here is newer: it's sent next time
        try {
          fetch(cfg.url.replace(/\/+$/, '') + '/rest/v1/rpc/save_lab_state', { method: 'POST', keepalive: true, body: body,
            headers: { apikey: cfg.anonKey, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' } });
          delete pending[lab];
        } catch (e) { /* sent next time */ }
      });
    }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
    window.addEventListener('pagehide', flushOnExit);

    var storage = {
      load: readLocal,
      save: function (k, v) {
        writeLocal(k, v);
        var m = KEY_RE.exec(k);
        if (m && m[3] === uid) push(m[1], v);
      },
      remove: function (k) {
        removeLocal(k);
        var m = KEY_RE.exec(k);
        if (!m || m[3] !== uid) return;
        delete pending[m[1]];
        if (timer[m[1]]) { clearTimeout(timer[m[1]]); timer[m[1]] = null; }
        sb.rpc('clear_lab_state', { p_lab: m[1] }).then(function () {}, function () {});
      }
    };
    return { storage: storage, push: push, flush: flush };
  }

  // ---------- "which progress do you want to keep?" ----------
  function describe(st) {
    var n = count(st && st.questions), when = stamp(st);
    var date = when ? new Date(when).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : 'an earlier visit';
    return n + (n === 1 ? ' answer' : ' answers') + ', last worked on ' + date;
  }
  function labName() { return (document.title || 'this lab').split(/\s[—|-]\s/)[0]; }
  function choose(lab, device, account) {
    return new Promise(function (resolve) {
      var css = 'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,14,12,.72);font-family:Arimo,Arial,sans-serif;';
      var wrap = document.createElement('div');
      wrap.setAttribute('style', css);
      var box = document.createElement('div');
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-labelledby', 'mls-title');
      box.setAttribute('style', 'max-width:480px;width:100%;background:#151b18;color:#eef1ec;border:1px solid #3a463f;border-radius:10px;padding:24px;box-shadow:0 12px 40px rgba(0,0,0,.5);');
      function p(text, style, id) { var e = document.createElement('p'); e.textContent = text; e.setAttribute('style', 'margin:0 0 12px;line-height:1.5;' + (style || '')); if (id) e.id = id; return e; }
      function btn(text, primary, value) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = text;
        b.setAttribute('style', 'display:block;width:100%;min-height:44px;margin:10px 0 0;padding:12px 16px;border-radius:6px;font:inherit;font-weight:700;cursor:pointer;' +
          (primary ? 'background:#47DD2C;color:#0c110e;border:0;' : 'background:transparent;color:#eef1ec;border:1px solid #6b776f;'));
        b.addEventListener('click', function () { wrap.remove(); resolve(value); });
        return b;
      }
      box.appendChild(p('Which progress do you want to keep?', 'font-size:20px;font-weight:700;', 'mls-title'));
      box.appendChild(p('You worked on ' + labName() + ' on this device before signing in, and your account has progress in it too. Choose one to keep; the other is cleared.'));
      box.appendChild(p('On this device: ' + describe(device) + '.', 'color:#c7d0c9;margin:0 0 4px;'));
      box.appendChild(p('In your account: ' + describe(account) + '.', 'color:#c7d0c9;'));
      var first = btn('Keep the progress in your account', true, 'account');
      box.appendChild(first);
      box.appendChild(btn('Keep the progress on this device', false, 'device'));
      wrap.appendChild(box);
      wrap.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { wrap.remove(); resolve(null); }   // decide later: asked again next time
        if (e.key === 'Tab') {   // keep focus inside the dialog
          var bs = box.querySelectorAll('button'), a = bs[0], z = bs[bs.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      });
      document.body.appendChild(wrap);
      first.focus();
    });
  }

  // ---------- one lab: which copy wins ----------
  function settle(lab, remote, uid, sync, chooser) {
    var mine = keyFor(lab, uid), gk = keyFor(lab, 'guest');
    var local = readLocal(mine), guest = readLocal(gk), remoteSt = remote && remote.state;
    var best = local;
    if (remoteSt && (!local || stamp(remoteSt) > stamp(local))) { best = remoteSt; writeLocal(mine, remoteSt); }
    else if (local && (!remoteSt || stamp(local) > stamp(remoteSt)) && hasWork(local)) sync.push(lab, local, true);

    if (!hasWork(guest)) return Promise.resolve();
    if (!hasWork(best)) {   // nothing in the account yet: the guest work moves in
      var moved = restamp(guest);
      writeLocal(mine, moved); removeLocal(gk);
      return sync.push(lab, moved, true);
    }
    if (!chooser) return Promise.resolve();
    return Promise.resolve(chooser(lab, guest, best)).then(function (pick) {
      if (pick === 'device') { var kept = restamp(guest); writeLocal(mine, kept); removeLocal(gk); return sync.push(lab, kept, true); }
      if (pick === 'account') removeLocal(gk);
    });
  }

  // open(labs, { choose }) -> Promise<{ studentId, storage } | {}>
  // labs[0] is the lab being opened; any others are read alongside it.
  function open(labs, opts) {
    opts = opts || {};
    labs = (labs || []).filter(function (l) { return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(l); });
    if (!labs.length || !A || !A.configured || !A.hasStoredSession()) return Promise.resolve({});
    return withTimeout(A.status(), 6000).then(function (st) {
      if (!st || !st.user || !st.member) return {};
      var uid = st.user.id;
      return A.client().then(function (sb) {
        return withTimeout(sb.rpc('get_lab_states', { p_labs: labs }), 6000).then(function (r) {
          if (!r || r.error) return {};   // account unreachable: work in this browser as before
          var remote = r.data || {}, sync = makeSync(sb, uid), chain = Promise.resolve();
          labs.forEach(function (lab, i) {
            chain = chain.then(function () { return settle(lab, remote[lab], uid, sync, i === 0 ? (opts.choose || choose) : null); });
          });
          return chain.then(function () { return { studentId: uid, storage: sync.storage }; });
        });
      });
    }).catch(function () { return {}; });
  }

  window.MathleteLabState = { open: open, _settle: settle, _hasWork: hasWork };
})();
