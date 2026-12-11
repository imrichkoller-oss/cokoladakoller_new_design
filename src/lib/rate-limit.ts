import type { NextRequest } from "next/server";

interface RateLimitBucket {
  timestamps: number[];
}

declare global {
  // eslint-disable-next-line no-var
  var __kollerRateLimitStore: Map<string, RateLimitBucket> | undefined;
}

function getStore(): Map<string, RateLimitBucket> {
  if (!global.__kollerRateLimitStore) {
    global.__kollerRateLimitStore = new Map();
  }
  return global.__kollerRateLimitStore;
}

export function getClientIp(request: NextRequest): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

/**
 * Sliding-window rate limiter.
 * Periodically prunes stale timestamps so memory stays bounded.
 */
export function checkRateLimit(
  key: string,
  maxAttempts: number,
  windowMs: number,
  consume = true
): RateLimitResult {
  const store = getStore();
  const now = Date.now();
  const cutoff = now - windowMs;

  // Periodic cleanup if store grows
  if (store.size > 5000) {
    for (const [k, b] of store.entries()) {
      const fresh = b.timestamps.filter((t) => t > cutoff);
      if (!fresh.length) store.delete(k);
      else b.timestamps = fresh;
    }
  }

  const bucket = store.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

  if (bucket.timestamps.length >= maxAttempts) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, bucket);
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  if (consume) {
    bucket.timestamps.push(now);
    store.set(key, bucket);
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxAttempts - bucket.timestamps.length),
    retryAfterSec: 0,
  };
}

export function resetRateLimit(key: string): void {
  getStore().delete(key);
}
