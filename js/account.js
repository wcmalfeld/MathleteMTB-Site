// Account page (product-specs/accounts.md §6).
//   - Links from email land here: an invitation or password reset (choose a
//     password), a sign-up confirmation, or an email change. Supabase reads
//     the one-time token from the link itself.
//   - Signed in: change your name, email or password, download your data,
//     or delete the account. The database decides what's allowed
//     (supabase/accounts.sql); this page only shows the forms.
(function () {
  'use strict';
  var A = window.MathleteAuth;
  var $ = function (id) { return document.getElementById(id); };
  var notice = $('notice');
  var hash = new URLSearchParams((location.hash || '').replace(/^#/, ''));
  var linkType = hash.get('type');

  function show(kind, text) {
    notice.className = 'notice notice--' + kind;
    notice.textContent = text;
    notice.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    notice.hidden = false;
  }
  function busy(button, on, text) {
    button.disabled = on;
    if (text) button.textContent = text;
  }
  function rpcMessage(err, fallback) {
    // Messages raised by supabase/accounts.sql are written for people.
    return err && /^PT4/.test(err.code || '') && err.message ? err.message : fallback;
  }

  if (hash.get('error') || hash.get('error_code')) {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    show('error', 'This link has expired or was already used. To confirm a new account, log in and send the link again. To reset a password, use “Forgot your password?” on the login page.');
    $('signed-out-note').hidden = false;
    return;
  }

  if (!A.configured) {
    show('error', 'Accounts aren’t set up on this copy of the site.');
    return;
  }

  // An invitation or reset link: just the password form, as before.
  var settingPassword = linkType === 'invite' || linkType === 'recovery';
  if (linkType === 'invite') {
    $('account-heading').textContent = 'Welcome Aboard';
    $('account-lede').textContent = 'You’ve been invited to Mathlete. Choose a password to finish setting up your account.';
  } else if (linkType === 'recovery') {
    $('account-heading').textContent = 'Set Your Password';
    $('account-lede').textContent = 'Choose a new password for your account.';
  }

  A.client().then(function (sb) {
    return sb.auth.getUser().then(function (res) {
      var user = res.data && res.data.user;
      if (!user) {
        $('signed-out-note').hidden = false;
        if (settingPassword) show('info', 'Open the link from your email again to set a password.');
        return;
      }
      if (linkType) { try { history.replaceState(null, '', location.pathname); } catch (e) {} }
      $('account-email').textContent = 'Signed in as ' + user.email;
      return A.status({ force: true }).then(function (st) { setUp(sb, user, st); });
    });
  }).catch(function () {
    show('error', 'Couldn’t reach the account service. Check your connection and try again.');
  });

  function setUp(sb, user, st) {
    var managed = st.source === 'managed';
    if (linkType === 'signup') {
      $('account-heading').textContent = 'You’re In';
      $('account-lede').textContent = 'Your email is confirmed and your account is ready.';
      show('success', 'Email confirmed' + (st.name ? '. Welcome, ' + st.name + '!' : '.') + ' Your answers and progress now save to your account.');
      $('dashboard-link').hidden = !st.member;
    } else if (linkType === 'email_change') {
      show('success', 'Your email address is changed to ' + user.email + '.');
    }

    if (managed) {
      // A class login's address is a placeholder nobody needs to see.
      $('account-email').textContent = 'Signed in with a class login' + (st.name ? ' as ' + st.name : '') + '.';
      $('managed-note').hidden = false;
      $('data-section').hidden = false;
      wireDownload(sb);
      return;
    }
    $('password-section').hidden = false;
    wirePassword(sb, st);
    if (settingPassword) { $('new-password').focus(); return; }

    $('email-section').hidden = false;
    $('data-section').hidden = false;
    $('delete-section').hidden = false;
    $('dashboard-link').hidden = !st.member;
    wireEmail(sb, user);
    wireDownload(sb);
    wireDelete(sb, user);
    if (st.name !== null && st.name !== undefined) {
      $('name-section').hidden = false;
      $('first-name').value = st.name || '';
      wireName(sb);
    }
  }

  // ---------- name ----------
  function wireName(sb) {
    var form = $('name-form'), button = $('name-button');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.first_name.value.replace(/[\u0000-\u001f\u007f<>]/g, '').trim();
      if (!name) return show('error', 'Type a first name or nickname.');
      busy(button, true);
      sb.rpc('update_my_profile', { p_display_name: name }).then(function (r) {
        if (r.error) return show('error', rpcMessage(r.error, 'Couldn’t save your name. Try again in a moment.'));
        form.first_name.value = r.data && r.data.name || name;
        show('success', 'Name saved.');
      }).then(function () { busy(button, false); });
    });
  }

  // ---------- email ----------
  function wireEmail(sb, user) {
    var form = $('email-form'), button = $('email-button');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return show('error', 'Enter a valid email address.');
      if (email.toLowerCase() === String(user.email).toLowerCase()) return show('error', 'That’s already your email address.');
      busy(button, true);
      sb.auth.updateUser({ email: email }, { emailRedirectTo: new URL('account.html', location.href).href }).then(function (r) {
        if (r.error) {
          show('error', r.error.status === 429 ? 'Too many emails just now. Wait a few minutes and try again.'
            : 'Couldn’t change your email. Check the address and try again.');
          return;
        }
        form.reset();
        show('success', 'Check your email: we’ve sent a confirmation link to ' + email + ' (and a notice to your current address). Your email changes once you open the link.');
      }).then(function () { busy(button, false); });
    });
  }

  // ---------- password ----------
  function wirePassword(sb, st) {
    var form = $('password-form'), button = $('password-button');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var pw = form.password.value, confirm = form.confirm.value;
      if (pw.length < 8) return show('error', 'Use at least 8 characters.');
      if (pw !== confirm) return show('error', 'Those passwords don’t match.');
      busy(button, true);
      sb.auth.updateUser({ password: pw }).then(function (r) {
        if (r.error) {
          show('error', r.error.status === 422
            ? 'Choose a different password (it may be too weak or the same as your current one).'
            : 'Couldn’t save your password. If you came from an email link, it may have expired: request a new one from the login page.');
          return;
        }
        form.reset();
        if (!settingPassword) { show('success', 'Password changed.'); return; }
        $('password-section').hidden = true;
        if (st.member) {
          show('success', 'Password saved. Taking you to your dashboard…');
          setTimeout(function () { location.replace('dashboard.html'); }, 1200);
        } else if (st.error) {
          show('success', 'Password saved. You can now log in.');
        } else {
          return A.signOut().then(function () { location.replace('login.html?reason=password'); });
        }
      }).then(function () { busy(button, false); });
    });
  }

  // ---------- download my data ----------
  // Everything the database holds for this account, plus the lab work saved
  // in this browser. The sign-in token ("mathlete-auth") is left out.
  function deviceData() {
    var out = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!/^mathlete/.test(k) || k === 'mathlete-auth' || /auth|token/i.test(k)) continue;
        var v = localStorage.getItem(k);
        try { out[k] = JSON.parse(v); } catch (e) { out[k] = v; }
      }
    } catch (e) {}
    return out;
  }
  function wireDownload(sb) {
    var button = $('download-button');
    button.addEventListener('click', function () {
      busy(button, true, 'Preparing…');
      sb.rpc('my_data_export').then(function (r) {
        if (r.error) return show('error', rpcMessage(r.error, 'Couldn’t prepare your data. Try again in a moment.'));
        var data = { exported_at: new Date().toISOString(), account: r.data, this_browser: deviceData() };
        var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'mathlete-my-data-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        show('success', 'Your data is downloading as a JSON file.');
      }).then(function () { busy(button, false, 'Download my data'); });
    });
  }

  // ---------- delete the account ----------
  function wireDelete(sb, user) {
    var form = $('delete-form'), button = $('delete-button');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var typed = form.email.value.trim();
      if (typed.toLowerCase() !== String(user.email).toLowerCase()) return show('error', 'Type your account’s email address exactly to confirm.');
      if (!window.confirm('Delete your Mathlete account and everything saved to it? This can’t be undone.')) return;
      busy(button, true, 'Deleting…');
      sb.rpc('delete_my_account', { p_confirm_email: typed }).then(function (r) {
        if (r.error) {
          show('error', rpcMessage(r.error, 'Couldn’t delete the account. Try again in a moment, or email hello@mathletemtb.com.'));
          busy(button, false, 'Delete my account');
          return;
        }
        // The account is gone on the server; clear this browser's copy of
        // its work too (keys carrying its id). Guest work on a shared
        // computer belongs to whoever did it, so it stays.
        try {
          Object.keys(localStorage).filter(function (k) { return /^mathlete/.test(k) && k.indexOf(user.id) !== -1; }).forEach(function (k) { localStorage.removeItem(k); });
        } catch (err) {}
        return sb.auth.signOut({ scope: 'local' }).catch(function () {}).then(function () {
          location.replace('login.html?reason=deleted');
        });
      });
    });
  }
})();
