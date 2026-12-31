import assert from "node:assert/strict";
import test from "node:test";

import {
  requireClassMembership,
  requireClassOwner,
  requireRole,
  requireSelf,
} from "../src/lib/rbac.ts";

const teacher = {
  id: "t-1",
  name: "Bu Sari",
  email: "sari@example.test",
  role: "teacher",
  status: "active",
};
const admin = { ...teacher, id: "a-1", role: "admin" };
const student = { ...teacher, id: "s-1", role: "student" };
const inactiveTeacher = { ...teacher, status: "suspended" };

test("T-C02-04-01 requireRole enforces the role matrix", () => {
  assert.equal(requireRole(teacher, ["teacher"]).id, "t-1");
  assert.equal(requireRole(admin, ["admin", "teacher"]).id, "a-1");
  assert.throws(() => requireRole(student, ["teacher"]), /akses/i);
  assert.throws(() => requireRole(teacher, ["admin"]), /akses/i);
});

test("T-C02-04-02 unauthenticated and inactive sessions are denied", () => {
  assert.throws(() => requireRole(null, ["teacher"]), (error) => error.status === 401);
  assert.throws(
    () => requireRole(inactiveTeacher, ["teacher"]),
    (error) => error.status === 403,
  );
  assert.throws(
    () => requireClassOwner(inactiveTeacher, { id: "c1", teacherId: "t-1" }),
    (error) => error.status === 403,
  );
});

test("T-C02-04-03 cross-teacher ownership returns 403 and missing class 404", () => {
  assert.equal(
    requireClassOwner(teacher, { id: "c1", teacherId: "t-1" }).id,
    "t-1",
  );
  assert.throws(
    () => requireClassOwner(teacher, { id: "c1", teacherId: "t-other" }),
    (error) => error.status === 403,
  );
  assert.throws(
    () => requireClassOwner(teacher, null),
    (error) => error.status === 404,
  );
  assert.equal(requireClassOwner(admin, { id: "c1", teacherId: "t-other" }).id, "a-1");
  assert.throws(
    () => requireClassOwner(student, { id: "c1", teacherId: "s-1" }),
    (error) => error.status === 403,
  );
});

test("T-C02-04-04 student class isolation respects active membership", () => {
  assert.equal(
    requireClassMembership(student, {
      classId: "c1",
      studentId: "s-1",
      status: "active",
    }).id,
    "s-1",
  );
  assert.throws(
    () =>
      requireClassMembership(student, {
        classId: "c1",
        studentId: "s-1",
        status: "removed",
      }),
    (error) => error.status === 403,
  );
  assert.throws(
    () =>
      requireClassMembership(student, {
        classId: "c1",
        studentId: "s-other",
        status: "active",
      }),
    (error) => error.status === 403,
  );
  assert.throws(() => requireClassMembership(student, null), (error) => error.status === 403);
});

test("requireSelf allows self and admin, denies other users", () => {
  assert.equal(requireSelf(teacher, "t-1").id, "t-1");
  assert.equal(requireSelf(admin, "t-1").id, "a-1");
  assert.throws(() => requireSelf(teacher, "t-2"), (error) => error.status === 403);
});
