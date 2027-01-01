import assert from "node:assert/strict";
import test from "node:test";

import {
  CLASS_CODE_ALPHABET,
  CLASS_CODE_LENGTH,
  generateClassCode,
  isValidClassCodeFormat,
  normalizeClassCode,
} from "../src/modules/classroom/class-codes.ts";
import {
  createClassCodeSchema,
  createClassSchema,
  updateClassSchema,
  uuidSchema,
} from "../src/modules/classroom/validation.ts";

const SUBJECT_ID = "3f1c2a7e-8b4d-4c2a-9f6e-1a2b3c4d5e6f";

test("T-C04-01-01 createClassSchema enforces name, subjectId, and academicYear rules", () => {
  const parsed = createClassSchema.parse({
    name: "  X1  ",
    subjectId: SUBJECT_ID,
    academicYear: " 2026/2027 ",
  });
  assert.deepEqual(parsed, {
    name: "X1",
    subjectId: SUBJECT_ID,
    academicYear: "2026/2027",
  });

  assert.equal(
    createClassSchema.safeParse({
      name: "X TITL 1",
      subjectId: SUBJECT_ID,
      academicYear: "2026/2027",
    }).success,
    true,
  );

  assert.equal(
    createClassSchema.safeParse({
      name: "X",
      subjectId: SUBJECT_ID,
      academicYear: "2026/2027",
    }).success,
    false,
  );
  assert.equal(
    createClassSchema.safeParse({
      name: "a".repeat(121),
      subjectId: SUBJECT_ID,
      academicYear: "2026/2027",
    }).success,
    false,
  );
  assert.equal(
    createClassSchema.safeParse({
      name: "X TITL 1",
      subjectId: "not-a-uuid",
      academicYear: "2026/2027",
    }).success,
    false,
  );
  assert.equal(
    createClassSchema.safeParse({
      name: "X TITL 1",
      subjectId: SUBJECT_ID,
      academicYear: "abc",
    }).success,
    false,
  );
});

test("T-C04-01-02 createClassSchema ignores client-supplied teacherId", () => {
  const parsed = createClassSchema.parse({
    name: "X TITL 1",
    subjectId: SUBJECT_ID,
    academicYear: "2026/2027",
    teacherId: "00000000-0000-0000-0000-000000000000",
  });
  assert.equal("teacherId" in parsed, false);
});

test("T-C04-01-03 updateClassSchema allows rename or archive only", () => {
  assert.deepEqual(updateClassSchema.parse({ name: "X TITL 2" }), { name: "X TITL 2" });
  assert.deepEqual(updateClassSchema.parse({ isActive: false }), { isActive: false });
  assert.deepEqual(updateClassSchema.parse({ name: "X TITL 2", isActive: false }), {
    name: "X TITL 2",
    isActive: false,
  });

  assert.equal(updateClassSchema.safeParse({}).success, false);
  assert.equal(updateClassSchema.safeParse({ isActive: true }).success, false);
  assert.equal(updateClassSchema.safeParse({ name: "X" }).success, false);
  const withExtra = updateClassSchema.parse({
    name: "X TITL 1",
    teacherId: SUBJECT_ID,
  });
  assert.deepEqual(withExtra, { name: "X TITL 1" });
});

test("T-C04-01-04 createClassCodeSchema validates maxUses, expiresAt, and deactivatePrevious", () => {
  assert.deepEqual(
    createClassCodeSchema.parse({
      maxUses: 1,
      deactivatePrevious: true,
      expiresAt: "2030-01-01T00:00:00.000Z",
    }),
    { maxUses: 1, deactivatePrevious: true, expiresAt: "2030-01-01T00:00:00.000Z" },
  );
  assert.equal(createClassCodeSchema.safeParse({ maxUses: 500 }).success, true);
  assert.equal(createClassCodeSchema.safeParse({ maxUses: 0 }).success, false);
  assert.equal(createClassCodeSchema.safeParse({ maxUses: 501 }).success, false);
  assert.equal(createClassCodeSchema.safeParse({ maxUses: 1.5 }).success, false);
  assert.equal(createClassCodeSchema.safeParse({ expiresAt: "2030-01-01" }).success, false);
  assert.equal(createClassCodeSchema.safeParse({ deactivatePrevious: "true" }).success, false);
});

test("T-C04-01-05 uuidSchema validates class id path parameters", () => {
  assert.equal(uuidSchema.safeParse(SUBJECT_ID).success, true);
  assert.equal(uuidSchema.safeParse("not-a-uuid").success, false);
  assert.equal(uuidSchema.safeParse("").success, false);
});

test("T-C04-01-06 class code generator is CSPRNG-backed, 8-char uppercase, and unique", () => {
  const seen = new Set();
  for (let index = 0; index < 500; index += 1) {
    const code = generateClassCode();
    assert.equal(code.length, CLASS_CODE_LENGTH);
    assert.match(code, /^[A-Z0-9]{8}$/);
    for (const char of code) {
      assert.ok(CLASS_CODE_ALPHABET.includes(char));
    }
    seen.add(code);
  }
  assert.ok(seen.size > 490);
});

test("T-C04-01-07 class code normalization and format validation", () => {
  assert.equal(normalizeClassCode("  ab12cd34 "), "AB12CD34");
  assert.equal(isValidClassCodeFormat(" ab12cd34 "), true);
  assert.equal(isValidClassCodeFormat("ABCD1234"), true);
  assert.equal(isValidClassCodeFormat("ABCD1"), false);
  assert.equal(isValidClassCodeFormat("A".repeat(17)), false);
  assert.equal(isValidClassCodeFormat("ABCD-1234"), false);
});
