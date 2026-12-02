import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  adminConfigured,
  checkPassword,
  createSessionToken,
  sessionCookieOptions,
} from "@/lib/auth";
import { isSameOrigin, jsonError } from "@/lib/http";
import { clientKey, rateLimit, rateLimitReset } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }

  if (!adminConfigured()) {
    return jsonError(
      "Admin access is not configured on this server. Set ADMIN_PASSWORD in the environment.",
      503,
    );
  }

  const key = clientKey(request, "admin-login");
  const limit = rateLimit(key, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return jsonError(
      "Too many sign-in attempts. Please wait a few minutes and try again.",
      429,
    );
  }

  let password = "";
  try {
    const body = await request.json();
    password = typeof body?.password === "string" ? body.password : "";
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  if (!checkPassword(password)) {
    return jsonError("Incorrect password.", 401);
  }

  rateLimitReset(key);

  const store = await cookies();
  store.set(ADMIN_COOKIE, createSessionToken(), sessionCookieOptions);

  return Response.json({ ok: true });
}
