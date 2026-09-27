/**
 * Minimal in-memory sliding-window rate limiter.
 *
 * TODO: upgrade to a shared store (e.g. Upstash Ratelimit or Vercel KV). Serverless instances
 * don't share memory and are recycled, so this limit is per instance and best effort. It still
 * stops a single client from hammering one warm instance.
 */

type Options = {
  /** Maximum requests allowed per key within the window. */
  limit: number;
  /** Window length in milliseconds. */
  windowMs: number;
};

export type RateLimitResult =
  { ok: true; remaining: number } | { ok: false; retryAfterSeconds: number };

const MAX_TRACKED_KEYS = 5_000;

export function createRateLimiter({ limit, windowMs }: Options) {
  const hits = new Map<string, number[]>();

  function sweep(now: number) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(key);
    }
  }

  return function check(key: string): RateLimitResult {
    const now = Date.now();
    if (hits.size > MAX_TRACKED_KEYS) sweep(now);

    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      const oldest = recent[0] ?? now;
      hits.set(key, recent);
      return {
        ok: false,
        retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
      };
    }

    recent.push(now);
    hits.set(key, recent);
    return { ok: true, remaining: limit - recent.length };
  };
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
