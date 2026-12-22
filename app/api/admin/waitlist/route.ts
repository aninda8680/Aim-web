import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb, resetAdminApp } from "@/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization") ?? "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const idToken = match?.[1]?.trim();

  if (!idToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const decoded = await getAdminAuth().verifyIdToken(idToken);
    const db = getAdminDb();

    const adminSnap = await db.doc(`admins/${decoded.uid}`).get();
    if (!adminSnap.exists) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const snap = await db.collection("aimWaitlist").get();
    const entries = snap.docs
      .map((doc) => {
        const data = doc.data();
        let joinedAt: string | null = null;
        if (data.joinedAt && typeof data.joinedAt.toDate === "function") {
          joinedAt = data.joinedAt.toDate().toISOString();
        } else if (typeof data.joinedAt === "string") {
          joinedAt = data.joinedAt;
        }
        return {
          id: doc.id,
          name: typeof data.name === "string" ? data.name : "",
          email: typeof data.email === "string" ? data.email : "",
          joinedAt,
        };
      })
      .sort((a, b) => {
        const ta = a.joinedAt ? Date.parse(a.joinedAt) : 0;
        const tb = b.joinedAt ? Date.parse(b.joinedAt) : 0;
        return tb - ta;
      });

    return NextResponse.json(
      { entries },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (
      typeof code === "string" &&
      (code.startsWith("auth/id-token") || code === "auth/argument-error")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.error("Failed to fetch admin waitlist", code ?? "unknown error");
    await resetAdminApp();
    return NextResponse.json({ error: "Unavailable" }, { status: 500 });
  }
}
