# Account email templates

Paste each file into **Supabase → Authentication → Email Templates** (the HTML body). Suggested subject lines:

| Template | File | Subject |
|---|---|---|
| Confirm signup | confirm-signup.html | Confirm your Mathlete account |
| Change email address | change-email.html | Confirm your new email for Mathlete |
| Reset password | reset-password.html | Set a new Mathlete password |
| Invite user | invite.html | You're invited to Mathlete |

`{{ .ConfirmationURL }}` is filled in by Supabase. The links land on `account.html` (the redirect URL the site asks for), so add `https://www.mathletemtb.com/account.html` to **Authentication → URL Configuration → Redirect URLs**. See docs/ACCOUNTS.md.
