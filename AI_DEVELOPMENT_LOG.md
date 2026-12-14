# AI-Assisted Development Log

Student: Mohammad Naza Mobashirul Islam (C253089)

## Task understanding
Build a campus notes SPA in two parts. MP5: React pages, routing, reusable components, ShadCN/ui,
responsive design and deployment. MP6: Firebase email/password authentication restricted to verified
ac.bd users, protected routes, notes CRUD in one `notes` collection, security rules and deployment.

## AI assistance used
Claude (Anthropic) generated the source code, Firestore rules and README, drafted this log
including the reflection, and guided me step by step through GitHub, Firebase and Vercel.

## Implementation decisions
- One provider holds the authentication state; a loading flag stops a redirect before the session is restored.
- Unverified users are signed out after registration or a login attempt.
- Notes are filtered by userId and sorted in the browser, so no composite index is needed.
- The same NoteForm is used for adding and editing.
- The ac.bd check is applied in the interface and in the security rules.

## Testing performed
During code generation, the app flows were tested in a headless browser with stand-in versions of
Firebase, React Router and Radix. This did not replace testing the real app.

My own testing:
- Ran npm install and npm run build in GitHub Codespaces.
- Published the Firestore rules and deployed the app on Vercel.
- Registered with my university email and verified it.
- Signed in, then added, edited and deleted a note.
- Refreshed the page and stayed signed in.
- Signed out and confirmed that /dashboard redirects to login.
- Confirmed that a gmail address is rejected.

## One error investigated and fixed
Problem: "Resend verification email" signed the user out and reported "sent again" even when the
account was already verified and no email was sent.
Cause: sign-out ran in every case, but sending ran only for unverified accounts.
Fix: resendVerification in src/context/AuthProvider.jsx now returns early for a verified user.

## Personal reflection
I did not have a laptop, so I completed the setup on my phone using GitHub Codespaces, the Firebase
console and Vercel. I learned how a React app connects to Firebase, why email verification matters,
and how security rules protect each user's notes even if someone bypasses the interface. The setup
steps were new to me and took patience. Next time I want to write more of the code myself.
