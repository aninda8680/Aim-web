import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb, resetAdminApp } from "@/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

type AdminCheckResult =
  | { ok: true; db: ReturnType<typeof getAdminDb> }
  | { ok: false; response: NextResponse };

async function verifyAdminRequest(request: Request): Promise<AdminCheckResult> {
  const authHeader = request.headers.get("authorization") ?? "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const idToken = match?.[1]?.trim();

  if (!idToken) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const decoded = await getAdminAuth().verifyIdToken(idToken);
  const db = getAdminDb();
  const adminSnap = await db.doc(`admins/${decoded.uid}`).get();
  if (!adminSnap.exists) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return { ok: true, db };
}

async function handleAdminRouteError(actionLabel: string, error: unknown) {
  const code = (error as { code?: string } | null)?.code;
  if (
    typeof code === "string" &&
    (code.startsWith("auth/id-token") || code === "auth/argument-error")
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  console.error(actionLabel, code ?? "unknown error");
  await resetAdminApp();
  return NextResponse.json({ error: "Unavailable" }, { status: 500 });
}

export async function GET(request: Request) {
  try {
    const authCheck = await verifyAdminRequest(request);
    if (!authCheck.ok) return authCheck.response;

    const snap = await authCheck.db.collection("aimWaitlist").get();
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
    return handleAdminRouteError("Failed to fetch admin waitlist", error);
  }
}

export async function DELETE(request: Request) {
  try {
    const authCheck = await verifyAdminRequest(request);
    if (!authCheck.ok) return authCheck.response;

    const body = (await request.json().catch(() => null)) as { id?: unknown } | null;
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    if (!id || id.includes("/")) {
      return NextResponse.json({ error: "Invalid entry id" }, { status: 400 });
    }

    await authCheck.db.collection("aimWaitlist").doc(id).delete();
    return NextResponse.json(
      { deletedId: id },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return handleAdminRouteError("Failed to delete waitlist entry", error);
  }
}
