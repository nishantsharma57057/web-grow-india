import { deleteInquiry, updateInquiryStatus, type InquiryStatus } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";
import { isSameOrigin, jsonError } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES: InquiryStatus[] = ["new", "contacted", "closed"];

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }
  if (!(await isAdminAuthenticated())) {
    return jsonError("Not signed in.", 401);
  }

  const { id } = await context.params;

  let status: unknown;
  try {
    const body = await request.json();
    status = body?.status;
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  if (typeof status !== "string" || !STATUSES.includes(status as InquiryStatus)) {
    return jsonError("Unknown inquiry status.", 400);
  }

  const updated = updateInquiryStatus(id, status as InquiryStatus);
  if (!updated) return jsonError("Inquiry not found.", 404);

  return Response.json({ ok: true, inquiry: updated });
}

export async function DELETE(request: Request, context: Context) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }
  if (!(await isAdminAuthenticated())) {
    return jsonError("Not signed in.", 401);
  }

  const { id } = await context.params;
  const deleted = deleteInquiry(id);
  if (!deleted) return jsonError("Inquiry not found.", 404);

  return Response.json({ ok: true });
}
