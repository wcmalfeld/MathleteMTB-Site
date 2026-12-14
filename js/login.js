// Login page: email + password sign-in, "forgot password", and Class login
// (class code + username + password, for accounts a teacher made).
(function () {
  'use strict';
  var A = window.MathleteAuth;
  var params = new URLSearchParams(location.search);
  var next = A.safeNext(params.get('next')) || 'dashboard.html';   // students land on their dashboard
  // Accepting an invitation is how someone gets access, so that page opens
  // for any signed-in account (join.html checks the invitation itself).
  var joining = /^join\.html/.test(next);

  var notice = document.getElementById('notice');
  var form = document.getElementById('login-form');
  var button = document.getElementById('login-button');
  var forgotToggle = document.getElementById('forgot-toggle');
  var forgotForm = document.getElementById('forgot-form');
  var forgotButton = document.getElementById('forgot-button');
  var resendBox = document.getElementById('resend-box');
  var resendButton = document.getElementById('resend-button');
  var unconfirmedEmail = null;

  var MESSAGES = {
    login:        ['info', 'Please log in to open that tool.'],
    expired:      ['info', 'Your session has ended. Please log in again.'],
    unauthorized: ['error', 'That account can’t be used right now. If you think that’s a mistake, email hello@mathletemtb.com.'],
    confirmed:    ['success', 'Your email is confirmed. Log in to get started.'],
    deleted:      ['success', 'Your account and everything saved to it have been deleted.'],
    invite:       ['info', 'Log in with the email address your invitation was sent to, and you’ll go straight back to accept it.'],
    signedout:    ['success', 'You’ve been logged out.'],
    password:     ['success', 'Your password is set. Log in with your new password.']
  };

  function show(kind, text) {
    notice.className = 'notice notice--' + kind;
    notice.textContent = text;
    notice.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    notice.hidden = false;
  }

  var reason = params.get('reason');
  if (MESSAGES[reason]) show(MESSAGES[reason][0], MESSAGES[reason][1]);

  if (!A.configured) {
    show('error', 'Accounts aren’t set up on this copy of the site. The free labs still work without one.');
    form.querySelectorAll('input, button').forEach(function (el) { el.disabled = true; });
    forgotToggle.hidden = true;
    return;
  }

  // Where a signed-in account may go: members to `next`; anyone to an
  // invitation; school owners and admins without learning access to their
  // organization's page. Resolves with the address, or null for no access.
  // (Only a convenience: every page re-checks with the database.)
  function destination(st) {
    if (st.member || (joining && st.user)) return Promise.resolve(next);
    if (!st.user) return Promise.resolve(null);
    return A.client().then(function (sb) { return sb.rpc('my_organizations'); }).then(function (r) {
      var orgs = r && !r.error && Array.isArray(r.data) ? r.data : [];
      return orgs.some(function (o) { return o.can_manage; }) ? 'organization.html' : null;
    }).catch(function () { return null; });
  }

  // Anti-spam checks, when the owner has switched captcha on (auth.js).
  var captcha = A.mountCaptcha(document.getElementById('captcha'));
  document.getElementById('captcha-field').hidden = !captcha.enabled;
  var forgotCaptcha = null;

  // Already signed in with access? Go straight on.
  if (A.hasStoredSession() && reason !== 'unauthorized') {
    A.status().then(destination).then(function (to) { if (to) location.replace(to); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.email.value.trim();
    var password = form.password.value;
    if (!email || !password) return show('error', 'Enter your email and password.');
    if (captcha.enabled && !captcha.token()) return show('error', 'Complete the anti-spam check first.');
    button.disabled = true;
    button.textContent = 'Logging in…';
    resendBox.hidden = true;

    A.signIn(email, password, captcha.token()).then(function (res) {
      if (res.error) {
        var s = res.error.status;
        var code = res.error.code || '';
        if (code === 'email_not_confirmed' || /not confirmed/i.test(res.error.message || '')) {
          unconfirmedEmail = email;
          resendBox.hidden = false;
          show('info', 'Confirm your email first: open the link we sent when you signed up. Can’t find it? Check spam, or send it again.');
        } else if (/captcha/i.test(res.error.message || '')) show('error', 'The anti-spam check didn’t go through. Try it again.');
        else if (s === 400) show('error', 'That email and password don’t match an account.');
        else if (s === 429) show('error', 'Too many attempts. Wait a minute and try again.');
        else show('error', 'Couldn’t log in right now. Try again in a moment.');
        return;
      }
      // Signed in. Now ask the server whether this account has access.
      return A.status({ force: true }).then(function (st) {
        if (st.error) { show('error', 'Couldn\u2019t check your access just now. Try again in a moment.'); return A.signOut(); }
        return destination(st).then(function (to) {
          if (to) { location.replace(to); return; }
          return A.signOut().then(function () { show(MESSAGES.unauthorized[0], MESSAGES.unauthorized[1]); });
        });
      });
    }).catch(function () {
      show('error', 'Couldn’t reach the login service. Check your connection and try again.');
    }).then(function () {
      button.disabled = false;
      button.textContent = 'Log in';
      form.password.value = '';
      captcha.reset();
    });
  });

  forgotToggle.addEventListener('click', function () {
    var open = forgotForm.hidden;
    forgotForm.hidden = !open;
    forgotToggle.setAttribute('aria-expanded', String(open));
    if (open && !forgotCaptcha) {
      forgotCaptcha = A.mountCaptcha(document.getElementById('forgot-captcha'));
      document.getElementById('forgot-captcha-field').hidden = !forgotCaptcha.enabled;
    }
    if (open) {
      forgotForm.email.value = form.email.value;
      forgotForm.email.focus();
    }
  });

  forgotForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = forgotForm.email.value.trim();
    if (!email) return show('error', 'Enter your email.');
    if (forgotCaptcha && forgotCaptcha.enabled && !forgotCaptcha.token()) return show('error', 'Complete the anti-spam check first.');
    forgotButton.disabled = true;
    A.client().then(function (sb) {
      var opts = { redirectTo: new URL('account.html', location.href).href };
      if (forgotCaptcha && forgotCaptcha.token()) opts.captchaToken = forgotCaptcha.token();
      return sb.auth.resetPasswordForEmail(email, opts);
    }).catch(function () {}).then(function () {
      // Same message either way, so the form can't be used to find accounts.
      show('success', 'If that email has an account, a link to set a new password is on its way.');
      forgotButton.disabled = false;
      if (forgotCaptcha) forgotCaptcha.reset();
    });
  });

  // ---------- Class login ----------
  // The database turns class code + username into the account's hidden
  // address (classes.sql, class_login_email); the password and captcha are
  // then checked by the normal sign-in. A wrong code, username or password
  // all get the same answer.
  var classForm = document.getElementById('class-form');
  var classButton = document.getElementById('class-button');
  var classNotice = document.getElementById('class-notice');
  var classCaptcha = A.mountCaptcha(document.getElementById('class-captcha'));
  document.getElementById('class-captcha-field').hidden = !classCaptcha.enabled;
  function classShow(kind, text) {
    classNotice.className = 'notice notice--' + kind;
    classNotice.textContent = text;
    classNotice.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    classNotice.hidden = false;
  }
  var WRONG = 'That class code, username and password don’t match. Check your login card and try again.';
  classForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var code = classForm.code.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    var username = classForm.username.value.trim().toLowerCase();
    var password = classForm.password.value;
    if (code.length !== 8 || !username || !password) return classShow('error', 'Type the class code (8 letters and numbers), your username and your password.');
    if (classCaptcha.enabled && !classCaptcha.token()) return classShow('error', 'Complete the anti-spam check first.');
    classButton.disabled = true;
    classButton.textContent = 'Logging in…';
    A.client().then(function (sb) {
      return sb.rpc('class_login_email', { p_code: code, p_username: username });
    }).then(function (r) {
      if (r.error) throw r.error;
      if (!r.data || !r.data.ok) { classShow('error', (r.data && r.data.error) || WRONG); return; }
      return A.signIn(r.data.email, password, classCaptcha.token()).then(function (res) {
        if (res.error) {
          if (/captcha/i.test(res.error.message || '')) classShow('error', 'The anti-spam check didn’t go through. Try it again.');
          else if (res.error.status === 429) classShow('error', 'Too many tries. Wait a minute and try again.');
          else classShow('error', WRONG);
          return;
        }
        return A.status({ force: true }).then(function (st) {
          if (st.member) { location.replace(next); return; }
          return A.signOut().then(function () { classShow(MESSAGES.unauthorized[0], 'This class login can’t be used right now. Ask your teacher.'); });
        });
      });
    }).catch(function () {
      classShow('error', 'Couldn’t reach the login service. Check your connection and try again.');
    }).then(function () {
      classButton.disabled = false;
      classButton.textContent = 'Log in to my class';
      classForm.password.value = '';
      classCaptcha.reset();
    });
  });
  // The login card's code may come in the link (login.html?class=ABCD2345#class).
  var cardCode = (params.get('class') || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (cardCode.length === 8) classForm.code.value = cardCode.slice(0, 4) + '-' + cardCode.slice(4);

  // Resend the sign-up confirmation (after "Email not confirmed").
  resendButton.addEventListener('click', function () {
    if (!unconfirmedEmail) return;
    if (captcha.enabled && !captcha.token()) return show('error', 'Complete the anti-spam check first, then send the link again.');
    resendButton.disabled = true;
    A.resendConfirmation(unconfirmedEmail, captcha.token()).then(function (r) {
      if (r && r.error && r.error.status === 429) show('error', 'Too many emails just now. Wait a few minutes and try again.');
      else show('success', 'If that address is waiting to be confirmed, a new link is on its way.');
    }).catch(function () {
      show('error', 'Couldn’t reach the login service. Try again in a moment.');
    }).then(function () {
      captcha.reset();
      setTimeout(function () { resendButton.disabled = false; }, 30000);
    });
  });
})();
