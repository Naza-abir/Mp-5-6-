# Campus Workspace

A React single page application where university students sign in with an institutional `ac.bd`
email and keep private notes. Built for CSE-2340 Software Development I, Mini Project 5 and 6.

- **Student:** Mohammad Naza Mobashirul Islam (C253089)
- **Live URL:** _add after deployment_
- **Repository:** _add after pushing to GitHub_

## Features

- Public landing, login, registration and not-found pages
- Email/password registration with email verification
- Only verified `ac.bd` addresses (including subdomains such as `iiuc.ac.bd`) can enter
- Session is kept after a page refresh; working sign-out
- Protected dashboard (note overview) and My Notes page (add, view, edit, delete)
- Firestore Security Rules enforce verification, domain and ownership
- Responsive layout with a mobile menu and active-page highlight

Google sign-in (optional in the brief) is not included.

## Tech stack

Vite, React, React Router, Tailwind CSS, ShadCN/ui (Button, Card, Input, Textarea, Label, Alert,
Dialog), Firebase Authentication, Cloud Firestore.

## Project structure

```
src/
  components/      Navbar, PageHeading, SummaryCard, FormField, AuthCard, NoteForm, NoteItem, RouteGuards
  components/ui/   ShadCN/ui components
  context/         AuthProvider (authentication state and actions)
  hooks/           useNotes (Firestore CRUD)
  layouts/         AppLayout (shared navigation and footer)
  lib/             Firebase setup, validation, error messages, date format
  pages/           Home, Login, Register, Dashboard, Notes, NotFound
firestore.rules    Security rules
```

## Routes

| Path | Access | Purpose |
|------|--------|---------|
| `/` | Public | Landing page |
| `/login` | Public | Sign in |
| `/register` | Public | Registration |
| `/dashboard` | Protected | Workspace overview |
| `/notes` | Protected | Notes management |
| `*` | Public | Not found |

## Installation

Requires Node.js 20.19 or newer.

```bash
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run dev
```

## Firebase configuration

1. Create a project at <https://console.firebase.google.com>.
2. **Authentication > Sign-in method:** enable **Email/Password**.
3. **Firestore Database:** create a database in **production mode**.
4. **Project settings > Your apps:** add a Web app and copy its config.

## Environment variables

Put the config values in `.env`. Never commit this file (it is listed in `.gitignore`).
Restart `npm run dev` after changing it.

| Variable | Firebase config key |
|----------|---------------------|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

## Firestore data and rules

One collection, `notes`:

| Field | Type |
|-------|------|
| `title` | string (1 to 100 characters) |
| `content` | string (1 to 2000 characters) |
| `userId` | string (Authentication UID) |
| `createdAt` | timestamp (server time) |

Publish the rules: copy `firestore.rules` into **Firestore Database > Rules** and click **Publish**.

The rules allow access only to a signed-in, email-verified `ac.bd` user, and only to documents whose
`userId` equals their UID. `userId` and `createdAt` cannot be changed, and extra fields are rejected.
Everything else is denied. No composite index is needed because notes are sorted in the browser.

## Deployment (Vercel)

1. Push the project to GitHub.
2. In Vercel choose **Add New > Project** and import the repository (framework preset: Vite).
3. Add the six `VITE_FIREBASE_*` variables under **Environment Variables**.
4. Deploy. `vercel.json` makes direct visits and refreshes on `/dashboard`, `/notes` etc. work.
5. In Firebase, add the Vercel domain under **Authentication > Settings > Authorized domains**.

`firebase.json` (Firebase Hosting) and `public/_redirects` (Netlify) are included as alternatives.

## Test checklist (live site)

- [ ] A non-`ac.bd` email is rejected
- [ ] Registration sends a verification email (check spam)
- [ ] An unverified account cannot sign in
- [ ] A verified account reaches the dashboard
- [ ] Refreshing `/notes` keeps the user signed in
- [ ] Add, edit and delete a note
- [ ] A second account cannot see the first account's notes
- [ ] After sign-out, `/dashboard` redirects to `/login`
- [ ] An unknown URL shows the not-found page
