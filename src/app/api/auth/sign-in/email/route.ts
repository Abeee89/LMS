import { createAuth } from "../../../../../lib/auth.ts";
import { assertTrustedOrigin } from "../../../../../lib/csrf.ts";
import { RateLimitError, toErrorResponse } from "../../../../../lib/errors.ts";
import {
  AUTH_RATE_LIMIT,
  createRateLimiter,
  getDefaultRateLimitStore,
} from "../../../../../lib/rate-limit.ts";

const limiter = createRateLimiter({
  ...AUTH_RATE_LIMIT,
  store: getDefaultRateLimitStore(),
});

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

export async function POST(request: Request) {
  try {
    assertTrustedOrigin(request);
    const limit = limiter.check(`sign-in:${clientIp(request)}`);
    if (!limit.allowed) {
      throw new RateLimitError(limit.retryAfterSeconds);
    }

    const { auth, close } = createAuth();
    try {
      return await auth.handler(request);
    } finally {
      await close();
    }
  } catch (error) {
    return toErrorResponse(error);
  }
}

export const runtime = "nodejs";
