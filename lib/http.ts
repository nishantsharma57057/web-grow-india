/**
 * Rejects cross-site form posts. Browser submissions include an Origin header;
 * same-origin requests must match the request's own host.
 */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser client (curl, server-to-server)

  const host = request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function jsonError(message: string, status: number, errors?: Record<string, string>) {
  return Response.json({ ok: false, message, errors }, { status });
}
