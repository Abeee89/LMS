import assert from "node:assert/strict";
import test from "node:test";

import {
  parseDatabaseEnv,
  parseMigrationDatabaseEnv,
  parseRuntimeDatabaseEnv,
} from "../src/lib/env.ts";

const runtimeUrl =
  "postgresql://user:test-secret@pooled.example.test/db?sslmode=require";
const directUrl =
  "postgresql://user:test-secret@direct.example.test/db?sslmode=require";

test("parseDatabaseEnv accepts validated runtime and migration URLs", () => {
  const env = parseDatabaseEnv({
    DATABASE_URL: runtimeUrl,
    DIRECT_DATABASE_URL: directUrl,
  });

  assert.equal(env.DATABASE_URL, runtimeUrl);
  assert.equal(env.DIRECT_DATABASE_URL, directUrl);
});

test("parseDatabaseEnv rejects duplicate sslmode values", () => {
  const duplicateSslMode =
    "postgresql://user:test-secret@host.example.test/db?sslmode=require&sslmode=disable";

  assert.throws(
    () =>
      parseDatabaseEnv({
        DATABASE_URL: duplicateSslMode,
        DIRECT_DATABASE_URL: directUrl,
      }),
    /sslmode=require as its only sslmode value/,
  );
});

test("parseDatabaseEnv errors do not disclose credentials", () => {
  let errorMessage = "";

  try {
    parseDatabaseEnv({
      DATABASE_URL: "postgresql://user:test-secret@host.example.test/db",
      DIRECT_DATABASE_URL: directUrl,
    });
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : String(error);
  }

  assert.match(errorMessage, /DATABASE_URL/);
  assert.doesNotMatch(errorMessage, /test-secret/);
  assert.doesNotMatch(errorMessage, /host\.example\.test/);
});

test("runtime parser requires only DATABASE_URL", () => {
  const env = parseRuntimeDatabaseEnv({ DATABASE_URL: runtimeUrl });
  assert.equal(env.DATABASE_URL, runtimeUrl);

  assert.throws(
    () => parseRuntimeDatabaseEnv({ DIRECT_DATABASE_URL: directUrl }),
    /DATABASE_URL/,
  );
});

test("migration parser requires only DIRECT_DATABASE_URL", () => {
  const env = parseMigrationDatabaseEnv({ DIRECT_DATABASE_URL: directUrl });
  assert.equal(env.DIRECT_DATABASE_URL, directUrl);

  assert.throws(
    () => parseMigrationDatabaseEnv({ DATABASE_URL: runtimeUrl }),
    /DIRECT_DATABASE_URL/,
  );
});
