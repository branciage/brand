export interface RateLimitEntry {
  count: number;
  windowStart: number;
}

export class VisitorRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly store = new Map<string, RateLimitEntry>();

  constructor(maxRequests = 12, windowMs = 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(visitorId: string, now = Date.now()): {
    allowed: boolean;
    remaining: number;
    retryAfterSec: number;
  } {
    const key = visitorId || 'anonymous';
    const existing = this.store.get(key);

    if (!existing || now - existing.windowStart >= this.windowMs) {
      this.store.set(key, { count: 1, windowStart: now });
      return {
        allowed: true,
        remaining: Math.max(0, this.maxRequests - 1),
        retryAfterSec: 0,
      };
    }

    if (existing.count >= this.maxRequests) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((existing.windowStart + this.windowMs - now) / 1000)
      );
      return {
        allowed: false,
        remaining: 0,
        retryAfterSec,
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - existing.count),
      retryAfterSec: 0,
    };
  }
}
