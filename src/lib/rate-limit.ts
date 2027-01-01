export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimiterStore {
  increment(key: string, windowMs: number, now: number): {
    count: number;
    resetAt: number;
  };
}

export class InMemoryRateLimiterStore implements RateLimiterStore {
  private readonly buckets = new Map<string, { count: number; resetAt: number }>();

  increment(key: string, windowMs: number, now: number) {
    const existing = this.buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      const bucket = { count: 1, resetAt: now + windowMs };
      this.buckets.set(key, bucket);
      return bucket;
    }
    existing.count += 1;
    return existing;
  }

  clear(): void {
    this.buckets.clear();
  }
}

export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
  store?: RateLimiterStore;
  now?: () => number;
}

export interface RateLimiter {
  check(key: string): RateLimitResult;
}

export function createRateLimiter(options: RateLimiterOptions): RateLimiter {
  const store = options.store ?? new InMemoryRateLimiterStore();
  const now = options.now ?? (() => Date.now());

  return {
    check(key: string): RateLimitResult {
      const at = now();
      const bucket = store.increment(key, options.windowMs, at);
      const allowed = bucket.count <= options.limit;
      const retryAfterSeconds = Math.max(
        0,
        Math.ceil((bucket.resetAt - at) / 1000),
      );
      return {
        allowed,
        remaining: Math.max(0, options.limit - bucket.count),
        retryAfterSeconds: allowed ? 0 : retryAfterSeconds,
      };
    },
  };
}

const globalStores = globalThis as typeof globalThis & {
  __rateLimitStore?: InMemoryRateLimiterStore;
};

export function getDefaultRateLimitStore(): InMemoryRateLimiterStore {
  globalStores.__rateLimitStore ??= new InMemoryRateLimiterStore();
  return globalStores.__rateLimitStore;
}

export const AUTH_RATE_LIMIT = { limit: 10, windowMs: 60_000 };
export const STANDARD_RATE_LIMIT = { limit: 120, windowMs: 60_000 };
export const CLASS_CODE_RATE_LIMIT = { limit: 30, windowMs: 60_000 };
export const ENROLLMENT_RATE_LIMIT = { limit: 10, windowMs: 60_000 };
