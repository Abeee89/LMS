import { parseAuthEnv } from "./env.ts";

export function isTrustedOrigin(
  request: Pick<Request, "headers">,
  appOrigin: string,
): boolean {
  const origin = request.headers.get("origin");
  if (origin) {
    return normalizeOrigin(origin) === normalizeOrigin(appOrigin);
  }
  const referer = request.headers.get("referer");
  if (!referer) {
    return false;
  }
  try {
    return normalizeOrigin(new URL(referer).origin) === normalizeOrigin(appOrigin);
  } catch {
    return false;
  }
}

function normalizeOrigin(value: string): string {
  return value.trim().replace(/\/$/, "").toLowerCase();
}

export function assertTrustedOrigin(
  request: Pick<Request, "headers">,
  appOrigin: string = parseAuthEnv().APP_ORIGIN,
): void {
  if (!isTrustedOrigin(request, appOrigin)) {
    throw new OriginNotAllowedError();
  }
}

export class OriginNotAllowedError extends Error {
  readonly code = "FORBIDDEN";
  readonly status = 403;
  constructor() {
    super("Origin permintaan tidak diizinkan.");
    this.name = "OriginNotAllowedError";
  }
}
