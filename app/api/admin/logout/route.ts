import { cookies } from "next/headers";
import { ADMIN_COOKIE } from "@/lib/auth";
import { isSameOrigin, jsonError } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, "", { path: "/", maxAge: 0 });
  return Response.json({ ok: true });
}
