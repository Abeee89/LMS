import type { RateLimiter } from "./rate-limit.ts";
import { RateLimitError } from "./errors.ts";

export function applyRateLimit(limiter: RateLimiter, key: string): void {
  const result = limiter.check(key);
  if (!result.allowed) {
    throw new RateLimitError(result.retryAfterSeconds);
  }
}
