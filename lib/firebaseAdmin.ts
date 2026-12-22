import { existsSync } from "node:fs";
import path from "node:path";
import { applicationDefault, cert, deleteApp, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const ADMIN_APP_NAME = "waitlist";

function getAdminCredential() {
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (serviceAccount) {
    return cert(JSON.parse(serviceAccount));
  }

  const credentialsPath =
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH ??
    process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (credentialsPath) {
    const resolvedPath = path.isAbsolute(credentialsPath)
      ? credentialsPath
      : path.resolve(/*turbopackIgnore: true*/ process.cwd(), credentialsPath);
    if (existsSync(resolvedPath)) {
      return cert(resolvedPath);
    }
  }

  return applicationDefault();
}

export function getAdminApp(): App {
  const existingApp = getApps().find((app) => app.name === ADMIN_APP_NAME);
  if (existingApp) return existingApp;

  return initializeApp(
    {
      projectId:
        process.env.FIREBASE_WAITLIST_PROJECT_ID ??
        process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      credential: getAdminCredential(),
    },
    ADMIN_APP_NAME,
  );
}

export function getAdminDb() {
  return getFirestore(getAdminApp());
}

export function getAdminAuth() {
  return getAuth(getAdminApp());
}

export async function resetAdminApp() {
  const cachedApp = getApps().find((app) => app.name === ADMIN_APP_NAME);
  if (cachedApp) {
    await deleteApp(cachedApp).catch(() => undefined);
  }
}
