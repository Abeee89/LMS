import assert from "node:assert/strict";
import test from "node:test";

import {
  parseAuthEnv,
  parseRuntimeDatabaseEnv,
} from "../src/lib/env.ts";
import { createAuth } from "../src/lib/auth.ts";

const secret = "valid-secret-0123456789abcdefghijklmnopqrstuvwxyz";
const runtimeUrl =
  "postgresql://user:test-secret@pooled.example.test/db?sslmode=require";

function validAuthEnv(overrides = {}) {
  return {
    DATABASE_URL: runtimeUrl,
    BETTER_AUTH_SECRET: secret,
    BETTER_AUTH_URL: "https://auth.example.test",
    APP_ORIGIN: "https://auth.example.test",
    ...overrides,
  };
}

test("parseAuthEnv accepts a strong server-side auth configuration", () => {
  const env = parseAuthEnv(validAuthEnv());
  assert.equal(env.BETTER_AUTH_SECRET, secret);
  assert.equal(env.BETTER_AUTH_URL, "https://auth.example.test");
  assert.equal(env.APP_ORIGIN, "https://auth.example.test");
});

test("parseAuthEnv rejects missing, short, or whitespace-padded secrets without echoing them", () => {
  for (const BETTER_AUTH_SECRET of [undefined, "too-short", ` ${secret} `]) {
    let message = "";
    try {
      parseAuthEnv(validAuthEnv({ BETTER_AUTH_SECRET }));
    } catch (error) {
      message = error instanceof Error ? error.message : String(error);
    }
    assert.match(message, /BETTER_AUTH_SECRET/);
    assert.doesNotMatch(message, /valid-secret|too-short/);
  }
});

test("parseAuthEnv rejects invalid origins and path-bearing URLs", () => {
  for (const [field, value] of [
    ["BETTER_AUTH_URL", "not-a-url"],
    ["BETTER_AUTH_URL", "javascript:alert(1)"],
    ["APP_ORIGIN", "https://auth.example.test/path"],
    ["APP_ORIGIN", "https://auth.example.test/?query=1"],
  ]) {
    assert.throws(() => parseAuthEnv(validAuthEnv({ [field]: value })), new RegExp(field));
  }
});

test("parseRuntimeDatabaseEnv still requires only DATABASE_URL alongside auth vars", () => {
  const env = parseRuntimeDatabaseEnv({ DATABASE_URL: runtimeUrl });
  assert.equal(env.DATABASE_URL, runtimeUrl);
  assert.throws(() => parseRuntimeDatabaseEnv({}), /DATABASE_URL/);
});

test("C02-02 exposes server auth handler and approved cookie/session settings", async () => {
  const { auth, close } = createAuth(validAuthEnv({ NODE_ENV: "production" }));
  try {
    assert.equal(typeof auth.handler, "function");
    const ctx = await auth.$context;
    assert.equal(ctx.options.emailAndPassword.enabled, true);
    assert.deepEqual(ctx.options.advanced.defaultCookieAttributes, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    });
    assert.deepEqual(ctx.options.trustedOrigins, ["https://auth.example.test"]);
    assert.equal(typeof ctx.checkSchema, "function");
    assert.equal(ctx.options.advanced.database.validateSchema, undefined);
  } finally {
    await close();
  }
});

test("C02-02 production route module exports all handler methods", async () => {
  Object.assign(process.env, validAuthEnv());
  const route = await import("../src/app/api/auth/[...all]/route.ts");
  for (const method of ["GET", "POST", "PATCH", "PUT", "DELETE"]) {
    assert.equal(typeof route[method], "function");
  }
});
