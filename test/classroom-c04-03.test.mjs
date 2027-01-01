import assert from "node:assert/strict";
import test from "node:test";

import { buildAuditRecord } from "../src/modules/auth/audit.ts";
import { decideMemberRemoval } from "../src/modules/classroom/roster.ts";
import { memberStatusFilterSchema } from "../src/modules/classroom/validation.ts";
import { GET as listMembers } from "../src/app/api/v1/classes/[classId]/members/route.ts";
import * as removeRoute from "../src/app/api/v1/classes/[classId]/members/[studentId]/remove/route.ts";
import { POST as removeMember } from "../src/app/api/v1/classes/[classId]/members/[studentId]/remove/route.ts";

const APP_ORIGIN = "https://belajar.example.test";
const CLASS_ID = "3f1c2a7e-8b4d-4c2a-9f6e-1a2b3c4d5e6f";
const STUDENT_ID = "7a2d4b1c-5e6f-4a8b-9c0d-1e2f3a4b5c6d";

process.env.APP_ORIGIN = APP_ORIGIN;
process.env.BETTER_AUTH_URL = APP_ORIGIN;
process.env.BETTER_AUTH_SECRET = "x".repeat(48);

function removeContext() {
  return {
    params: Promise.resolve({ classId: CLASS_ID, studentId: STUDENT_ID }),
  };
}

test("T-C04-03-01 memberStatusFilterSchema accepts active and removed only", () => {
  assert.equal(memberStatusFilterSchema.parse("active"), "active");
  assert.equal(memberStatusFilterSchema.parse("removed"), "removed");
  assert.equal(memberStatusFilterSchema.safeParse("deleted").success, false);
  assert.equal(memberStatusFilterSchema.safeParse("").success, false);
  assert.equal(memberStatusFilterSchema.safeParse("ACTIVE").success, false);
  assert.equal(memberStatusFilterSchema.safeParse(null).success, false);
});

test("T-C04-03-02 decideMemberRemoval is idempotent and never deletes (DEC-M04-10)", () => {
  assert.equal(decideMemberRemoval(null), "not_found");
  assert.equal(decideMemberRemoval(undefined), "not_found");
  assert.equal(decideMemberRemoval({ status: "active" }), "remove");
  assert.equal(decideMemberRemoval({ status: "removed" }), "already_removed");
});

test("T-C04-03-03 member removal audit record keeps identifiers and strips secrets", () => {
  const record = buildAuditRecord({
    action: "CLASS_MEMBER_REMOVED",
    actorId: "11111111-1111-4111-8111-111111111111",
    targetId: "22222222-2222-4222-8222-222222222222",
    metadata: {
      classId: CLASS_ID,
      studentId: STUDENT_ID,
      alreadyRemoved: false,
      classCode: "SHOULD_NOT_LEAK",
    },
  });
  assert.equal(record.action, "CLASS_MEMBER_REMOVED");
  assert.equal(record.targetId, "22222222-2222-4222-8222-222222222222");
  assert.deepEqual(record.metadata, {
    classId: CLASS_ID,
    studentId: STUDENT_ID,
    alreadyRemoved: false,
  });
});

test("T-C04-03-04 remove endpoint rejects untrusted origin with 403 FORBIDDEN", async () => {
  const request = new Request(
    `${APP_ORIGIN}/api/v1/classes/${CLASS_ID}/members/${STUDENT_ID}/remove`,
    {
      method: "POST",
      headers: { origin: "https://evil.example" },
    },
  );
  const response = await removeMember(request, removeContext());
  assert.equal(response.status, 403);
  const body = await response.json();
  assert.equal(body.error.code, "FORBIDDEN");
});

test("T-C04-03-05 remove endpoint rejects missing Origin with 403 FORBIDDEN", async () => {
  const request = new Request(
    `${APP_ORIGIN}/api/v1/classes/${CLASS_ID}/members/${STUDENT_ID}/remove`,
    { method: "POST" },
  );
  const response = await removeMember(request, removeContext());
  assert.equal(response.status, 403);
  const body = await response.json();
  assert.equal(body.error.code, "FORBIDDEN");
});

test("T-C04-03-06 remove endpoint requires an authenticated session", async () => {
  const request = new Request(
    `${APP_ORIGIN}/api/v1/classes/${CLASS_ID}/members/${STUDENT_ID}/remove`,
    { method: "POST", headers: { origin: APP_ORIGIN } },
  );
  const response = await removeMember(request, removeContext());
  assert.equal(response.status, 401);
  const body = await response.json();
  assert.equal(body.error.code, "UNAUTHORIZED");
});

test("T-C04-03-07 members list requires an authenticated session", async () => {
  const request = new Request(
    `${APP_ORIGIN}/api/v1/classes/${CLASS_ID}/members`,
    { method: "GET" },
  );
  const response = await listMembers(request, {
    params: Promise.resolve({ classId: CLASS_ID }),
  });
  assert.equal(response.status, 401);
  const body = await response.json();
  assert.equal(body.error.code, "UNAUTHORIZED");
});

test("T-C04-03-08 routes expose only approved methods and node runtime", () => {
  assert.equal(typeof removeRoute.POST, "function");
  assert.equal(removeRoute.runtime, "nodejs");
  assert.equal("GET" in removeRoute, false);
  assert.equal("DELETE" in removeRoute, false);
  assert.equal("PATCH" in removeRoute, false);
  assert.equal(typeof listMembers, "function");
});
