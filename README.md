# AIM — Harit Vikas Soil Intelligence

Web application and telemetry portal for **AIM** by **Harit Vikas Technology Pvt Ltd**, built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Firebase.

## About AIM

**AIM** is a root-zone soil monitoring field probe and cloud telemetry portal designed for growers, farm managers, agronomy teams, and agricultural organizations.

- **Soil & device measurements:** Captures root-zone soil moisture (`%`), temperature (`°C`), soil `pH`, electrical conductivity (`µS/cm`), and estimated nitrogen (`N`), phosphorus (`P`), and potassium (`K`) (`mg/kg`), along with battery percentage, online/offline status, freshness timestamps, and GPS coordinates.
- **Public landing page (`/`):** Presents AIM hardware modules, measurement specifications, field workflow, and the launch waitlist signup form.
- **Monitoring portal (`/login`, `/dashboard`):**
  - **Customer view:** Authenticated users can monitor their assigned AIM probes, inspect live telemetry, explore daily sensor trends and monthly/yearly summaries, inspect raw timestamped readings, and export CSV records.
  - **Admin view:** Accounts registered in Firestore `admins/{uid}` can view all fleet devices, browse the customer directory (`/dashboard/customers`), and manage or export waitlist signups (`/dashboard/waitlist`).
- **Localization & themes:** Supports English, Bengali, and Hindi interfaces along with light and dark color themes.

## AIM waitlist

The landing page saves name and email signups to the `aimWaitlist` collection in Cloud Firestore. Each entry contains `name`, the normalized `email`, and its `joinedAt` timestamp. Submitting the same address again preserves the original entry. The form confirms signup on the page. Launch emails can be sent later using the entries in Firestore or exported from the admin dashboard's Waitlist view.

The server uses `NEXT_PUBLIC_FIREBASE_PROJECT_ID` by default. Set `FIREBASE_WAITLIST_PROJECT_ID` on the server to use a different project. Give the deployment's service account Firestore write access through Application Default Credentials. On hosts that provide credentials through environment secrets, set `FIREBASE_SERVICE_ACCOUNT_JSON` to the service account JSON. Keep that variable server-only. The `aimWaitlist` collection should be inaccessible to web clients under the project's Firestore rules.
