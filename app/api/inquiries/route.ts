import { createInquiry } from "@/lib/db";
import { isSameOrigin, jsonError } from "@/lib/http";
import { validateInquiry } from "@/lib/inquiry-validation";
import { notifyAdmin } from "@/lib/notify";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }

  const limit = rateLimit(clientKey(request, "inquiry"), 6, 10 * 60 * 1000);
  if (!limit.allowed) {
    return Response.json(
      {
        ok: false,
        message:
          "Too many inquiries from this connection. Please try again a little later or message us on WhatsApp.",
      },
      {
        status: 429,
        headers: { "retry-after": String(limit.retryAfterSeconds) },
      },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  const result = validateInquiry(payload);
  if (!result.ok) {
    return Response.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: result.errors,
      },
      { status: 422 },
    );
  }

  try {
    const inquiry = createInquiry(result.data);
    const notified = await notifyAdmin(inquiry);

    return Response.json(
      {
        ok: true,
        id: inquiry.id,
        notified,
        message:
          "Thank you — your inquiry has been received. We will contact you within one working day.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error(
      "[inquiry] failed to save:",
      error instanceof Error ? error.message : error,
    );
    return jsonError(
      "We could not save your inquiry right now. Please try again, or message us on WhatsApp so nothing is lost.",
      500,
    );
  }
}
