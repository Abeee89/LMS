import assert from "node:assert/strict";
import test from "node:test";

import { OriginNotAllowedError } from "../src/lib/csrf.ts";
import { toErrorResponse } from "../src/lib/errors.ts";
import {
  decideMembershipAction,
  isClassCodeUsable,
} from "../src/modules/classroom/enrollment.ts";
import { enrollmentErrorMessage } from "../src/modules/classroom/enrollment-messages.ts";
import {
  enrollSchema,
  registerStudentSchema,
} from "../src/modules/classroom/validation.ts";

test("T-C04-02-01 enrollSchema normalizes classCode and rejects malformed input", () => {
  assert.deepEqual(enrollSchema.parse({ classCode: "  ab12cd34 " }), {
    classCode: "AB12CD34",
  });
  assert.equal(enrollSchema.safeParse({ classCode: "" }).success, false);
  assert.equal(enrollSchema.safeParse({ classCode: "ABC" }).success, false);
  assert.equal(enrollSchema.safeParse({ classCode: "ABCD-1234" }).success, false);
  assert.equal(enrollSchema.safeParse({ classCode: "A".repeat(17) }).success, false);
  assert.equal(enrollSchema.safeParse({}).success, false);
});

test("T-C04-02-02 enrollSchema strips client-supplied studentId", () => {
  const parsed = enrollSchema.parse({
    classCode: "SMKNB26A",
    studentId: "00000000-0000-0000-0000-000000000000",
  });
  assert.equal("studentId" in parsed, false);
  assert.deepEqual(parsed, { classCode: "SMKNB26A" });
});

test("T-C04-02-03 registerStudentSchema validates registration fields and code", () => {
  const parsed = registerStudentSchema.parse({
    name: "  Raka Pratama ",
    email: "  raka@smknb.sch.id ",
    password: "rahasia123",
    classCode: " smknb26a ",
  });
  assert.deepEqual(parsed, {
    name: "Raka Pratama",
    email: "raka@smknb.sch.id",
    password: "rahasia123",
    classCode: "SMKNB26A",
  });
  assert.equal(
    registerStudentSchema.safeParse({
      name: "R",
      email: "raka@smknb.sch.id",
      password: "rahasia123",
      classCode: "SMKNB26A",
    }).success,
    false,
  );
  assert.equal(
    registerStudentSchema.safeParse({
      name: "Raka",
      email: "bukan-email",
      password: "rahasia123",
      classCode: "SMKNB26A",
    }).success,
    false,
  );
  assert.equal(
    registerStudentSchema.safeParse({
      name: "Raka",
      email: "raka@smknb.sch.id",
      password: "pendek",
      classCode: "SMKNB26A",
    }).success,
    false,
  );
  assert.equal(
    registerStudentSchema.safeParse({
      name: "Raka",
      email: "raka@smknb.sch.id",
      password: "rahasia123",
      classCode: "X",
    }).success,
    false,
  );
});

test("T-C04-02-04 isClassCodeUsable enforces active, expiry, and maxUses boundaries", () => {
  const now = Date.UTC(2027, 0, 1, 12, 0, 0);
  const base = {
    isActive: true,
    expiresAt: new Date(now + 60_000),
    maxUses: 2,
    usedCount: 0,
  };
  assert.equal(isClassCodeUsable(base, now), true);
  assert.equal(isClassCodeUsable({ ...base, isActive: false }, now), false);
  assert.equal(isClassCodeUsable({ ...base, expiresAt: new Date(now) }, now), false);
  assert.equal(isClassCodeUsable({ ...base, expiresAt: new Date(now - 1) }, now), false);
  assert.equal(isClassCodeUsable({ ...base, expiresAt: null }, now), true);
  assert.equal(isClassCodeUsable({ ...base, usedCount: 1 }, now), true);
  assert.equal(isClassCodeUsable({ ...base, usedCount: 2 }, now), false);
  assert.equal(isClassCodeUsable({ ...base, maxUses: null, usedCount: 999 }, now), true);
});

test("T-C04-02-05 re-enrollment decision follows DEC-M04-03", () => {
  assert.equal(decideMembershipAction(null), "create");
  assert.equal(decideMembershipAction(undefined), "create");
  assert.equal(decideMembershipAction({ status: "active" }), "conflict");
  assert.equal(decideMembershipAction({ status: "removed" }), "reactivate");
});

test("T-C04-02-06 CSRF origin rejection maps to 403 FORBIDDEN", async () => {
  const response = toErrorResponse(new OriginNotAllowedError());
  assert.equal(response.status, 403);
  const body = await response.json();
  assert.equal(body.error.code, "FORBIDDEN");
});

test("T-C04-02-07 user-facing enrollment errors are Indonesian and generic for invalid codes", () => {
  const invalid = enrollmentErrorMessage("INVALID_CLASS_CODE", "x");
  assert.match(invalid, /Kode kelas tidak valid atau sudah kedaluwarsa/);
  assert.equal(
    enrollmentErrorMessage("CONFLICT", "Anda sudah terdaftar di kelas ini."),
    "Anda sudah terdaftar di kelas ini.",
  );
  assert.match(enrollmentErrorMessage("RATE_LIMITED", "x"), /Terlalu banyak percobaan/);
  assert.equal(enrollmentErrorMessage("UNKNOWN", "Pesan server."), "Pesan server.");
});
