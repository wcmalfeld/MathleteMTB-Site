// Sign-in and sign-up for Mathlete (Supabase Auth).
//
// What this file does NOT do: decide who may use a private tool. That
// decision is made by the database: private tool files live in a private
// Storage bucket whose row-level-security policy only serves them to a
// signed-in user with an active row in public.members and a live session
// (see supabase/setup.sql), and saving progress needs a live session plus a
// member row, an organization licence or a confirmed learner account
// (has_learning_access, supabase/accounts.sql). Everything here only shapes what the page
// shows; changing it in the browser cannot unlock anything.
(function () {
  'use strict';

  var SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
  var SUPABASE_JS_SRI = 'sha384-0w2KAL2YHP6wKOkUDzkCDGgVvfmHnj02DHeQ6XcHOgTfFsGyonKOpShMH1x6nk9o';
  var STORAGE_KEY = 'mathlete-auth';
  var BUCKET = 'private-tools';

  var cfg = window.MATHLETE_SUPABASE || {};
  var configured = !!(cfg.url && cfg.anonKey);
  var tools = window.MATHLETE_TOOLS || [];

  // Invite, password-reset and expired-link redirects can land on any page
  // (Supabase falls back to the Site URL). Send them to the account page.
  (function forwardAuthLinks() {
    var h = location.hash || '';
    var isAccountPage = /\/account\.html$/.test(location.pathname);
    if (!isAccountPage && /(^|[#&])(type=(invite|recovery|signup|magiclink)|error_code=)/.test(h)) {
      location.replace('account.html' + h);
    }
  })();

  function hasStoredSession() {
    try { return !!localStorage.getItem(STORAGE_KEY); } catch (e) { return false; }
  }

  var clientPromise = null;
  function client() {
    if (!configured) return Promise.reject(new Error('not-configured'));
    if (clientPromise) return clientPromise;
    clientPromise = new Promise(function (resolve, reject) {
      function make() {
        resolve(window.supabase.createClient(cfg.url, cfg.anonKey, {
          auth: {
            storageKey: STORAGE_KEY,
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
            flowType: 'implicit'
          }
        }));
      }
      if (window.supabase && window.supabase.createClient) return make();
      var s = document.createElement('script');
      s.src = SUPABASE_JS;
      s.integrity = SUPABASE_JS_SRI;
      s.crossOrigin = 'anonymous';
      s.onload = make;
      s.onerror = function () { reject(new Error('library-failed')); };
      document.head.appendChild(s);
    });
    return clientPromise;
  }

  // Ask the server who this is and what they may do. Returns
  // { configured, user, member, individual, own, tools, learner, role,
  //   name, confirmed, source, expired }.
  //   member:     may learn and save progress (a free learner account, a
  //               direct member, or someone in a licensed organization)
  //   individual: a direct member (needed for the private tools)
  //   tools:      member or licensed organization (coaching, whiteboard)
  //   own:        a direct member or a free learner account of their own
  //   learner:    a free self-sign-up account with a confirmed email
  function status(opts) {
    opts = opts || {};
    if (!configured) return Promise.resolve({ configured: false, user: null, member: false });
    var hadSession = hasStoredSession();
    if (!hadSession && !opts.force) return Promise.resolve({ configured: true, user: null, member: false });
    return client().then(function (sb) {
      return sb.auth.getUser().then(function (res) {
        var user = res.data && res.data.user;
        // A network failure isn't the same as "signed out".
        if (res.error && !res.error.status) return { configured: true, user: null, member: false, error: true };
        if (!user) return { configured: true, user: null, member: false, expired: hadSession };
        return sb.rpc('my_access').then(function (r) {
          if (!r.error && r.data) {
            var a = r.data;
            return {
              configured: true, user: user,
              member: a.learning === true, individual: a.individual === true,
              tools: a.tools === true, own: a.own === true, learner: a.learner === true,
              role: a.role || null, name: a.name || null, source: a.source || null,
              confirmed: a.confirmed === true, disabled: a.disabled === true
            };
          }
          // Before supabase/accounts.sql is run there is no my_access.
          if (r.error && r.error.code !== 'PGRST202') return { configured: true, user: user, member: false, error: true };
          return legacyStatus(sb, user);
        });
      });
    }).catch(function () {
      return { configured: configured, user: null, member: false, error: true };
    });
  }

  function legacyStatus(sb, user) {
    return sb.rpc('has_tool_access').then(function (r) {
      if (r.error) return { configured: true, user: user, member: false, error: true };
      var member = r.data === true;
      if (!member) return { configured: true, user: user, member: false, individual: false };
      // Members through an organization use the site but not the private
      // tools, which are for direct accounts.
      return sb.rpc('has_individual_access').then(function (i) {
        var ind = i.error ? true : i.data === true;
        return { configured: true, user: user, member: true, tools: true, individual: ind, own: ind };
      });
    });
  }

  // Self sign-up (product-specs/accounts.md §6). The database checks the
  // account type, age and terms again: these details are only a request.
  function signUp(email, password, data, captchaToken) {
    return client().then(function (sb) {
      var opts = { data: data, emailRedirectTo: siteUrl('account.html') };
      if (captchaToken) opts.captchaToken = captchaToken;
      return sb.auth.signUp({ email: email, password: password, options: opts });
    });
  }

  function resendConfirmation(email, captchaToken) {
    return client().then(function (sb) {
      var opts = { emailRedirectTo: siteUrl('account.html') };
      if (captchaToken) opts.captchaToken = captchaToken;
      return sb.auth.resend({ type: 'signup', email: email, options: opts });
    });
  }

  // Cloudflare Turnstile, once the owner turns on Supabase's captcha and
  // puts the site key in js/supabase-config.js (turnstileSiteKey). Supabase
  // then wants a token for sign-up, sign-in, password resets and resends.
  // mountCaptcha(element, onError) → { enabled, token(), reset() }.
  var turnstileLoad = null;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (turnstileLoad) return turnstileLoad;
    turnstileLoad = new Promise(function (resolve, reject) {
      window.mathleteTurnstileReady = function () { resolve(window.turnstile); };
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=mathleteTurnstileReady';
      s.async = true;
      s.onerror = function () { turnstileLoad = null; reject(new Error('captcha-failed')); };
      document.head.appendChild(s);
    });
    return turnstileLoad;
  }
  function mountCaptcha(el, onError) {
    var key = cfg.turnstileSiteKey;
    var c = { enabled: !!key, value: null, id: null };
    var api = {
      enabled: c.enabled,
      token: function () { return c.value; },
      reset: function () {
        c.value = null;
        if (window.turnstile && c.id !== null) window.turnstile.reset(c.id);
      }
    };
    if (!key || !el) return api;
    loadTurnstile().then(function (t) {
      c.id = t.render(el, {
        sitekey: key,
        callback: function (v) { c.value = v; },
        'expired-callback': function () { c.value = null; },
        'error-callback': function () { c.value = null; }
      });
    }).catch(function () { if (onError) onError(); });
    return api;
  }

  function siteUrl(path) {
    return new URL(path, location.origin + location.pathname.replace(/[^/]*$/, '')).href;
  }

  function signIn(email, password, captchaToken) {
    return client().then(function (sb) {
      var creds = { email: email, password: password };
      if (captchaToken) creds.options = { captchaToken: captchaToken };
      return sb.auth.signInWithPassword(creds);
    });
  }

  // 'global' ends every session for this user on the server, so a copied
  // token stops working too. Fall back to a local sign-out if offline.
  function signOut() {
    return client().then(function (sb) {
      return sb.auth.signOut({ scope: 'global' }).then(function (r) {
        if (r && r.error) return sb.auth.signOut({ scope: 'local' });
      });
    }).catch(function () {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    });
  }

  // Only allow same-site relative destinations after login.
  function safeNext(next) {
    if (!next || typeof next !== 'string') return null;
    if (!/^[a-zA-Z0-9_\-./?=&#%]+$/.test(next)) return null;
    if (/^\/\//.test(next) || /^[a-z]+:/i.test(next) || next.indexOf('..') !== -1) return null;
    return next.replace(/^\//, '');
  }

  function toolById(id) {
    for (var i = 0; i < tools.length; i++) if (tools[i].id === id) return tools[i];
    return null;
  }

  function launchUrl(tool) {
    return tool.access === 'public' ? tool.url : 'tool.html?id=' + encodeURIComponent(tool.id);
  }

  // ---------- page wiring ----------

  // Cards: show public tools to everyone, private tools only to members.
  // Cards for unknown tools are hidden (fail closed).
  function applyToolAccess(member) {
    document.querySelectorAll('[data-tool]').forEach(function (card) {
      var t = toolById(card.getAttribute('data-tool'));
      var allowed = !!t && (t.access === 'public' || (t.access === 'private' && member));
      card.hidden = !allowed;
      if (allowed && t.status === 'live') {
        card.querySelectorAll('[data-tool-launch]').forEach(function (a) { a.href = launchUrl(t); });
      }
    });
  }

  function applyNav(st) {
    var signedIn = !!st.user;
    document.querySelectorAll('[data-auth-show]').forEach(function (el) {
      var want = el.getAttribute('data-auth-show');
      el.hidden = !((want === 'member' && st.member) ||
                    (want === 'signed-in' && signedIn) ||
                    (want === 'guest' && !signedIn));
    });
  }

  function wireLogout() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-logout]');
      if (!a) return;
      e.preventDefault();
      signOut().then(function () { location.href = 'login.html?reason=signedout'; });
    });
  }

  function checkConfig() {
    var n = tools.filter(function (t) { return t.access === 'public'; }).length;
    var want = window.MATHLETE_PUBLIC_TOOL_COUNT;
    if (want && n !== want && window.console) {
      console.warn('[Mathlete] ' + n + ' tools are public in js/tools-config.js; expected ' + want + '.');
    }
  }

  window.MathleteAuth = {
    configured: configured,
    bucket: BUCKET,
    client: client,
    status: status,
    signIn: signIn,
    signUp: signUp,
    mountCaptcha: mountCaptcha,
    resendConfirmation: resendConfirmation,
    signOut: signOut,
    safeNext: safeNext,
    toolById: toolById,
    hasStoredSession: hasStoredSession
  };

  // Pages that show tool cards or the account menu update themselves.
  if (document.querySelector('[data-tool], [data-auth-show], [data-logout]')) {
    checkConfig();
    wireLogout();
    applyToolAccess(false);
    applyNav({ user: null, member: false });
    status().then(function (st) {
      applyToolAccess(st.individual);
      applyNav(st);
    });
  }
})();
