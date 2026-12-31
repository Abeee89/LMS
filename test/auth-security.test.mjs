import assert from "node:assert/strict";
import test from "node:test";

import { isTrustedOrigin } from "../src/lib/csrf.ts";
import {
  AppError,
  ConflictError,
  RateLimitError,
  UnauthorizedError,
  toErrorResponse,
} from "../src/lib/errors.ts";
import { createRateLimiter } from "../src/lib/rate-limit.ts";
import { buildAuditRecord, sanitizeAuditMetadata } from "../src/modules/auth/audit.ts";
import { resolveSessionWithDeps } from "../src/modules/auth/session.ts";
import { generateClassCode, isValidClassCodeFormat } from "../src/modules/classroom/class-codes.ts";

const origin = "https://app.example.test";

function request(headers = {}) {
  return { headers: new Headers(headers) };
}

test("T-C02-06-02 CSRF origin allowlist rejects missing/mismatched origins", () => {
  assert.equal(isTrustedOrigin(request({ origin }), origin), true);
  assert.equal(isTrustedOrigin(request({ origin: "https://app.example.test/" }), origin), true);
  assert.equal(isTrustedOrigin(request({ origin: "https://evil.example.test" }), origin), false);
  assert.equal(isTrustedOrigin(request({ referer: `${origin}/login` }), origin), true);
  assert.equal(isTrustedOrigin(request({ referer: "https://evil.example.test/x" }), origin), false);
  assert.equal(isTrustedOrigin(request({}), origin), false);
  assert.equal(isTrustedOrigin(request({ origin: "null" }), origin), false);
});

test("T-C02-06-01 rate limiter enforces limit boundaries and retry-after", () => {
  let current = 1_000;
  const limiter = createRateLimiter({
    limit: 2,
    windowMs: 60_000,
    now: () => current,
  });
  const first = limiter.check("k");
  assert.equal(first.allowed, true);
  assert.equal(limiter.check("k").allowed, true);
  const third = limiter.check("k");
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds > 0);
  assert.equal(limiter.check("other").allowed, true);
  current += 60_001;
  assert.equal(limiter.check("k").allowed, true);
});

test("T-C02-06-03 error envelope is sanitized and carries requestId", async () => {
  const unauthorized = toErrorResponse(new UnauthorizedError());
  assert.equal(unauthorized.status, 401);
  const body = await unauthorized.json();
  assert.equal(body.error.code, "UNAUTHORIZED");
  assert.ok(body.error.requestId.startsWith("req_"));

  const conflict = toErrorResponse(new ConflictError("Email sudah terdaftar."));
  assert.equal(conflict.status, 409);

  const limited = toErrorResponse(new RateLimitError(42));
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "42");

  const unknown = toErrorResponse(new Error("secret internal detail"));
  assert.equal(unknown.status, 500);
  const unknownBody = await unknown.json();
  assert.equal(unknownBody.error.code, "INTERNAL_ERROR");
  assert.doesNotMatch(JSON.stringify(unknownBody), /secret internal detail/);

  assert.equal(new AppError(400, "VALIDATION_ERROR", "x").status, 400);
});

test("T-C02-06-04 audit metadata excludes secrets, passwords, tokens, and codes", () => {
  const record = buildAuditRecord({
    action: "CLASS_CODE_CREATED",
    actorId: "t-1",
    metadata: {
      classId: "c1",
      password: "plain",
      sessionToken: "tok",
      classCode: "ABCD1234",
      rawCode: "ABCD1234",
      count: 2,
    },
  });
  assert.deepEqual(record.metadata, { classId: "c1", count: 2 });
  assert.deepEqual(sanitizeAuditMetadata({ secret: "x", ok: true }), { ok: true });
});

test("session resolution rejects missing, expired, mismatched, and non-active-role rows", async () => {
  const base = {
    id: "u-1",
    name: "Raka",
    email: "raka@example.test",
    role: "student",
    status: "active",
  };
  const deps = (overrides = {}) => ({
    lookupSession: async () => ({ userId: "u-1", token: "tok" }),
    findUserById: async () => base,
    findSessionByToken: async () => ({
      token: "tok",
      userId: "u-1",
      expiresAt: new Date(Date.now() + 60_000),
    }),
    ...overrides,
  });

  assert.equal(await resolveSessionWithDeps(null, deps()), null);
  assert.equal(
    await resolveSessionWithDeps("cookie", deps({ lookupSession: async () => null })),
    null,
  );
  assert.equal(
    await resolveSessionWithDeps("cookie", deps({ findUserById: async () => null })),
    null,
  );
  assert.equal(
    await resolveSessionWithDeps(
      "cookie",
      deps({
        findSessionByToken: async () => ({
          token: "tok",
          userId: "u-1",
          expiresAt: new Date(Date.now() - 1),
        }),
      }),
    ),
    null,
  );
  assert.equal(
    await resolveSessionWithDeps(
      "cookie",
      deps({
        findSessionByToken: async () => ({
          token: "tok",
          userId: "u-other",
          expiresAt: new Date(Date.now() + 60_000),
        }),
      }),
    ),
    null,
  );
  assert.equal(
    await resolveSessionWithDeps(
      "cookie",
      deps({ findUserById: async () => ({ ...base, role: "superuser" }) }),
    ),
    null,
  );
  const valid = await resolveSessionWithDeps("cookie", deps());
  assert.equal(valid.user.role, "student");
  assert.equal(valid.token, "tok");
});

test("T-C02-05-01 class code generator produces 8-char uppercase alphanumeric codes", () => {
  const seen = new Set();
  for (let i = 0; i < 200; i += 1) {
    const code = generateClassCode();
    assert.match(code, /^[A-Z0-9]{8}$/);
    assert.equal(isValidClassCodeFormat(code), true);
    seen.add(code);
  }
  assert.ok(seen.size > 190);
  assert.equal(isValidClassCodeFormat("abc"), false);
});
