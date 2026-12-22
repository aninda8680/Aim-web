# Aim-user-Web

A starter website built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edit `app/page.tsx` to replace the starter page, and use `app/globals.css` for global styles.

## Commands

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` checks the code with ESLint.

## AIM waitlist

The landing page saves name and email signups to the `aimWaitlist` collection in Cloud Firestore. Each entry contains `name`, the normalized `email`, and its `joinedAt` timestamp. Submitting the same address again preserves the original entry. The form confirms signup on the page. Launch emails can be sent later using the entries in Firestore or exported from the admin dashboard's Waitlist view.

The server uses `NEXT_PUBLIC_FIREBASE_PROJECT_ID` by default. Set `FIREBASE_WAITLIST_PROJECT_ID` on the server to use a different project. Give the deployment's service account Firestore write access through Application Default Credentials. On hosts that provide credentials through environment secrets, set `FIREBASE_SERVICE_ACCOUNT_JSON` to the service account JSON. Keep that variable server-only. The `aimWaitlist` collection should be inaccessible to web clients under the project's Firestore rules.
