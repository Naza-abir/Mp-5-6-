# AI-Assisted Development Log

Student: Mohammad Naza Mobashirul Islam (C253089)

## Task understanding
Build a campus notes SPA in two parts. MP5: React pages, routing, reusable components, ShadCN/ui,
responsive design, deployment. MP6: Firebase email/password authentication restricted to verified
ac.bd users, protected routes, notes CRUD in a single `notes` collection, security rules, deployment.

## AI assistance used
Claude (Anthropic) was given the project brief and generated the source code, Firestore rules,
README and the first draft of this log.

## Implementation decisions
- Authentication state lives in one provider; a `loading` flag prevents a redirect before Firebase
  restores the session.
- Unverified users are signed out immediately after registration or a login attempt.
- The notes query filters by `userId`; sorting is done in the browser to avoid a composite index.
- The same `NoteForm` is used for adding and editing.
- The domain check is applied both in the interface and in the security rules.

## Testing performed
During AI generation, the app's flows were run in a headless browser with **stand-in** versions of
Firebase, React Router and Radix, because the real packages could not be installed there:
registration, domain rejection, unverified login, verified login, redirects, note create/edit/delete,
refresh, sign-out and mobile width. All checks passed. This does not replace testing the real app.
The security rules and the production build were not run at that stage.

My own testing (fill in after deployment):
- 

## One error investigated and fixed
Problem: "Resend verification email" signed the user out and reported "sent again" even when the
account had been verified in the meantime and no email was sent.
Cause: the sign-out ran in every case, while sending ran only for unverified accounts.
Fix: `resendVerification` in `src/context/AuthProvider.jsx` now returns early for a verified user, so
the session is kept and the route guard opens the workspace.

## Personal reflection
(Write in your own words: what you understood, what was difficult, what you changed.)

