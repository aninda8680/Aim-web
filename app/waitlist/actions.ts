"use server";

import { createHash } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb, resetAdminApp } from "@/lib/firebaseAdmin";

export type WaitlistStatus = "idle" | "joined" | "invalidName" | "invalid" | "unavailable";

const emailPattern = /^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

export async function joinWaitlist(
  _previousState: WaitlistStatus,
  formData: FormData,
): Promise<WaitlistStatus> {
  const rawName = formData.get("name");
  const name = typeof rawName === "string" ? rawName.trim().replace(/\s+/g, " ") : "";
  if (!name || name.length > 120) {
    return "invalidName";
  }

  const value = formData.get("email");
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (email.length > 254 || email.indexOf("@") > 64 || !emailPattern.test(email)) {
    return "invalid";
  }

  const id = createHash("sha256").update(email).digest("hex");

  try {
    await getAdminDb()
      .collection("aimWaitlist")
      .doc(id)
      .create({ name, email, joinedAt: FieldValue.serverTimestamp() });
    return "joined";
  } catch (error) {
    const code = (error as { code?: number | string } | null)?.code;
    // Firestore's ALREADY_EXISTS is an idempotent success for the same address.
    if (code === 6) return "joined";

    console.error("AIM waitlist signup failed", code ?? "unknown error");
    await resetAdminApp();
    return "unavailable";
  }
}
