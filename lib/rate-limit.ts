type Bucket = { count: number; resetAt: number };

const globalForLimit = globalThis as unknown as {
  __webGrowLimit?: Map<string, Bucket>;
};

const buckets = globalForLimit.__webGrowLimit ?? new Map<string, Bucket>();
globalForLimit.__webGrowLimit = buckets;

/**
 * Small in-memory fixed-window limiter. Good enough for a single Node server
 * and for slowing down form spam; replace with Redis if you scale horizontally.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
    }
    return { allowed: true, retryAfterSeconds: 0 };
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function rateLimitReset(key: string): void {
  buckets.delete(key);
}

export function clientKey(request: Request, scope: string): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  return `${scope}:${ip}`;
}
