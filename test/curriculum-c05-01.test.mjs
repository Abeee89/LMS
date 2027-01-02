import assert from "node:assert/strict";
import test from "node:test";

import { buildAuditRecord } from "../src/modules/auth/audit.ts";
import {
  assertModuleOwner,
  decideModuleStatusFilter,
} from "../src/modules/curriculum/modules.ts";
import {
  createMaterialSchema,
  createModuleSchema,
  isAllowedMediaUrl,
  moduleListQuerySchema,
  sanitizeMarkdown,
} from "../src/modules/curriculum/validation.ts";
import { GET as listModules, POST as createModuleRoute } from "../src/app/api/v1/modules/route.ts";
import {
  POST as createMaterialRoute,
} from "../src/app/api/v1/modules/[moduleId]/materials/route.ts";
import * as modulesRoute from "../src/app/api/v1/modules/route.ts";
import * as materialsRoute from "../src/app/api/v1/modules/[moduleId]/materials/route.ts";

const APP_ORIGIN = "https://belajar.example.test";
const SUBJECT_ID = "3f1c2a7e-8b4d-4c2a-9f6e-1a2b3c4d5e6f";
const OBJECTIVE_ID = "8a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d";
const MODULE_ID = "7a2d4b1c-5e6f-4a8b-9c0d-1e2f3a4b5c6d";

process.env.APP_ORIGIN = APP_ORIGIN;
process.env.BETTER_AUTH_URL = APP_ORIGIN;
process.env.BETTER_AUTH_SECRET = "x".repeat(48);

test("T-C05-01-01 createModuleSchema normalizes input and strips unknown fields", () => {
  const parsed = createModuleSchema.parse({
    subjectId: SUBJECT_ID,
    learningObjectiveId: OBJECTIVE_ID,
    title: "  Hukum Ohm dan Daya Listrik ",
    summary: "  Ringkasan modul  ",
    estimatedMinutes: 45,
    status: "published",
    createdBy: "00000000-0000-0000-0000-000000000000",
    sortOrder: 99,
  });
  assert.deepEqual(parsed, {
    subjectId: SUBJECT_ID,
    learningObjectiveId: OBJECTIVE_ID,
    title: "Hukum Ohm dan Daya Listrik",
    summary: "Ringkasan modul",
    estimatedMinutes: 45,
    status: "published",
  });

  assert.equal(
    createModuleSchema.safeParse({
      subjectId: SUBJECT_ID,
      learningObjectiveId: OBJECTIVE_ID,
      title: "Hukum Ohm",
    }).success,
    true,
  );
  assert.deepEqual(
    createModuleSchema.parse({
      subjectId: SUBJECT_ID,
      learningObjectiveId: OBJECTIVE_ID,
      title: "Hukum Ohm",
    }),
    {
      subjectId: SUBJECT_ID,
      learningObjectiveId: OBJECTIVE_ID,
      title: "Hukum Ohm",
      estimatedMinutes: 30,
      status: "draft",
    },
  );
});

test("T-C05-01-01b createModuleSchema rejects invalid fields", () => {
  const base = {
    subjectId: SUBJECT_ID,
    learningObjectiveId: OBJECTIVE_ID,
    title: "Hukum Ohm",
  };
  assert.equal(createModuleSchema.safeParse({ ...base, subjectId: "nope" }).success, false);
  assert.equal(
    createModuleSchema.safeParse({ ...base, learningObjectiveId: "nope" }).success,
    false,
  );
  assert.equal(createModuleSchema.safeParse({ ...base, title: "  ab " }).success, false);
  assert.equal(
    createModuleSchema.safeParse({ ...base, title: "a".repeat(201) }).success,
    false,
  );
  assert.equal(createModuleSchema.safeParse({ ...base, estimatedMinutes: 0 }).success, false);
  assert.equal(createModuleSchema.safeParse({ ...base, estimatedMinutes: 1.5 }).success, false);
  assert.equal(createModuleSchema.safeParse({ ...base, status: "archived" }).success, false);
  assert.equal(createModuleSchema.safeParse({ ...base, summary: "x".repeat(2001) }).success, false);
});

test("T-C05-01-02 moduleListQuerySchema validates optional subjectId and status", () => {
  assert.deepEqual(moduleListQuerySchema.parse({}), {});
  assert.deepEqual(moduleListQuerySchema.parse({ subjectId: SUBJECT_ID }), {
    subjectId: SUBJECT_ID,
  });
  assert.deepEqual(moduleListQuerySchema.parse({ status: "published" }), {
    status: "published",
  });
  assert.deepEqual(
    moduleListQuerySchema.parse({
      subjectId: SUBJECT_ID,
      status: "draft",
      role: "admin",
    }),
    { subjectId: SUBJECT_ID, status: "draft" },
  );
  assert.equal(moduleListQuerySchema.safeParse({ status: "deleted" }).success, false);
  assert.equal(moduleListQuerySchema.safeParse({ subjectId: "nope" }).success, false);
});

test("T-C05-01-03 student module status filter is forced to published (FR-LEARN-002)", () => {
  assert.equal(decideModuleStatusFilter("student", undefined), "published");
  assert.equal(decideModuleStatusFilter("student", "draft"), "published");
  assert.equal(decideModuleStatusFilter("student", "published"), "published");
  assert.equal(decideModuleStatusFilter("student", "archived"), "published");
  assert.equal(decideModuleStatusFilter("teacher", undefined), undefined);
  assert.equal(decideModuleStatusFilter("teacher", "draft"), "draft");
  assert.equal(decideModuleStatusFilter("admin", "archived"), "archived");
});

test("T-C05-01-04 assertModuleOwner enforces owner teacher / admin only (DEC-M05-01)", () => {
  const moduleRow = { id: MODULE_ID, createdBy: "teacher-a" };

  assert.doesNotThrow(() =>
    assertModuleOwner({ id: "teacher-a", role: "teacher" }, moduleRow),
  );
  assert.doesNotThrow(() =>
    assertModuleOwner({ id: "admin-1", role: "admin" }, moduleRow),
  );

  assert.throws(
    () => assertModuleOwner({ id: "teacher-b", role: "teacher" }, moduleRow),
    (error) => error instanceof Error && error.name === "ForbiddenError",
  );
  assert.throws(
    () => assertModuleOwner({ id: "student-1", role: "student" }, moduleRow),
    (error) => error instanceof Error && error.name === "ForbiddenError",
  );
});

test("T-C05-01-05 isAllowedMediaUrl accepts only https URLs without credentials", () => {
  assert.equal(isAllowedMediaUrl("https://cdn.example.com/diagram.png"), true);
  assert.equal(isAllowedMediaUrl("https://www.youtube.com/watch?v=abc123"), true);
  assert.equal(isAllowedMediaUrl("  https://example.org/file.pdf  "), true);

  assert.equal(isAllowedMediaUrl("http://cdn.example.com/diagram.png"), false);
  assert.equal(isAllowedMediaUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedMediaUrl("data:text/html;base64,AAA"), false);
  assert.equal(isAllowedMediaUrl("https://user:pass@example.com/a.png"), false);
  assert.equal(isAllowedMediaUrl("ftp://example.com/a.png"), false);
  assert.equal(isAllowedMediaUrl("not a url"), false);
  assert.equal(isAllowedMediaUrl(""), false);
});

test("T-C05-01-06 sanitizeMarkdown strips scripts, iframes, handlers, and javascript:", () => {
  assert.equal(
    sanitizeMarkdown("## Hukum Ohm\n\nV = I x R"),
    "## Hukum Ohm\n\nV = I x R",
  );
  assert.equal(
    sanitizeMarkdown("<script>alert('xss')</script>V = I × R"),
    "V = I × R",
  );
  assert.equal(
    sanitizeMarkdown('<iframe src="https://evil.example"></iframe>Materi'),
    "Materi",
  );
  assert.equal(
    sanitizeMarkdown('<img src="x" onerror="alert(1)">Teks'),
    "<img src=\"x\">Teks",
  );
  assert.equal(
    sanitizeMarkdown("[klik](javascript:alert(1))"),
    "[klik](alert(1))",
  );
  assert.equal(sanitizeMarkdown("   <script>bad()</script>   "), "");
});

test("T-C05-01-07 createMaterialSchema requires content for text and https URL for media", () => {
  const text = createMaterialSchema.parse({
    title: "  Konsep Hukum Ohm  ",
    type: "text",
    contentMarkdown: "## Pendahuluan\n<script>bad()</script>V = I x R",
    sortOrder: 1,
  });
  assert.deepEqual(text, {
    title: "Konsep Hukum Ohm",
    type: "text",
    contentMarkdown: "## Pendahuluan\nV = I x R",
    sortOrder: 1,
  });

  const video = createMaterialSchema.parse({
    title: "Video Rangkaian Seri",
    type: "video",
    mediaUrl: "https://www.youtube.com/watch?v=abc123",
  });
  assert.equal(video.mediaUrl, "https://www.youtube.com/watch?v=abc123");

  assert.equal(
    createMaterialSchema.safeParse({ title: "Teks Kosong", type: "text" }).success,
    false,
  );
  assert.equal(
    createMaterialSchema.safeParse({
      title: "Teks Kosong",
      type: "text",
      contentMarkdown: "<script>bad()</script>",
    }).success,
    false,
  );
  assert.equal(
    createMaterialSchema.safeParse({ title: "Diagram", type: "diagram" }).success,
    false,
  );
  assert.equal(
    createMaterialSchema.safeParse({
      title: "Diagram",
      type: "diagram",
      mediaUrl: "http://insecure.example/a.png",
    }).success,
    false,
  );
  assert.equal(
    createMaterialSchema.safeParse({
      title: "Diagram",
      type: "diagram",
      mediaUrl: "https://user:pass@example.com/a.png",
    }).success,
    false,
  );
  assert.equal(
    createMaterialSchema.safeParse({ title: "PDF", type: "pdf", mediaUrl: "https://example.com/a.pdf" })
      .success,
    true,
  );
  assert.equal(
    createMaterialSchema.safeParse({ title: "Video", type: "video", mediaUrl: "https://example.com/v.mp4", type2: "x" })
      .success,
    true,
  );
  assert.equal(
    createMaterialSchema.safeParse({ title: "Lainnya", type: "audio", mediaUrl: "https://example.com/a.mp3" })
      .success,
    false,
  );
});

test("T-C05-01-08 audit records for module/material keep identifiers and strip secrets", () => {
  const moduleRecord = buildAuditRecord({
    action: "MODULE_CREATED",
    actorId: "11111111-1111-4111-8111-111111111111",
    targetId: MODULE_ID,
    metadata: {
      subjectId: SUBJECT_ID,
      status: "draft",
      secretKey: "SHOULD_NOT_LEAK",
    },
  });
  assert.equal(moduleRecord.action, "MODULE_CREATED");
  assert.deepEqual(moduleRecord.metadata, {
    subjectId: SUBJECT_ID,
    status: "draft",
  });

  const materialRecord = buildAuditRecord({
    action: "MATERIAL_CREATED",
    actorId: "11111111-1111-4111-8111-111111111111",
    targetId: "22222222-2222-4222-8222-222222222222",
    metadata: { moduleId: MODULE_ID, type: "pdf" },
  });
  assert.equal(materialRecord.action, "MATERIAL_CREATED");
  assert.deepEqual(materialRecord.metadata, { moduleId: MODULE_ID, type: "pdf" });
});

test("T-C05-01-09 module create endpoint rejects untrusted or missing Origin with 403", async () => {
  const body = JSON.stringify({
    subjectId: SUBJECT_ID,
    learningObjectiveId: OBJECTIVE_ID,
    title: "Hukum Ohm",
  });

  for (const headers of [
    { origin: "https://evil.example", "content-type": "application/json" },
    { "content-type": "application/json" },
  ]) {
    const request = new Request(`${APP_ORIGIN}/api/v1/modules`, {
      method: "POST",
      headers,
      body,
    });
    const response = await createModuleRoute(request);
    assert.equal(response.status, 403);
    const payload = await response.json();
    assert.equal(payload.error.code, "FORBIDDEN");
  }
});

test("T-C05-01-10 module create endpoint requires an authenticated session", async () => {
  const request = new Request(`${APP_ORIGIN}/api/v1/modules`, {
    method: "POST",
    headers: { origin: APP_ORIGIN, "content-type": "application/json" },
    body: JSON.stringify({
      subjectId: SUBJECT_ID,
      learningObjectiveId: OBJECTIVE_ID,
      title: "Hukum Ohm",
    }),
  });
  const response = await createModuleRoute(request);
  assert.equal(response.status, 401);
  const payload = await response.json();
  assert.equal(payload.error.code, "UNAUTHORIZED");
});

test("T-C05-01-11 module list requires an authenticated session", async () => {
  const request = new Request(`${APP_ORIGIN}/api/v1/modules`, { method: "GET" });
  const response = await listModules(request);
  assert.equal(response.status, 401);
  const payload = await response.json();
  assert.equal(payload.error.code, "UNAUTHORIZED");
});

test("T-C05-01-12 material endpoint rejects untrusted origin and unauthenticated access", async () => {
  const context = { params: Promise.resolve({ moduleId: MODULE_ID }) };
  const body = JSON.stringify({
    title: "Konsep Dasar",
    type: "text",
    contentMarkdown: "V = I x R",
  });

  const untrusted = new Request(
    `${APP_ORIGIN}/api/v1/modules/${MODULE_ID}/materials`,
    {
      method: "POST",
      headers: { origin: "https://evil.example" },
      body,
    },
  );
  const untrustedResponse = await createMaterialRoute(untrusted, context);
  assert.equal(untrustedResponse.status, 403);
  assert.equal((await untrustedResponse.json()).error.code, "FORBIDDEN");

  const anonymous = new Request(
    `${APP_ORIGIN}/api/v1/modules/${MODULE_ID}/materials`,
    {
      method: "POST",
      headers: { origin: APP_ORIGIN, "content-type": "application/json" },
      body,
    },
  );
  const anonymousResponse = await createMaterialRoute(anonymous, context);
  assert.equal(anonymousResponse.status, 401);
  assert.equal((await anonymousResponse.json()).error.code, "UNAUTHORIZED");
});

test("T-C05-01-13 material endpoint rejects an invalid moduleId before touching the database", async () => {
  const request = new Request(
    `${APP_ORIGIN}/api/v1/modules/not-a-uuid/materials`,
    {
      method: "POST",
      headers: { origin: APP_ORIGIN, "content-type": "application/json" },
      body: JSON.stringify({ title: "Konsep Dasar", type: "text", contentMarkdown: "x" }),
    },
  );
  const response = await createMaterialRoute(request, {
    params: Promise.resolve({ moduleId: "not-a-uuid" }),
  });
  assert.equal(response.status, 401);
  assert.equal((await response.json()).error.code, "UNAUTHORIZED");
});

test("T-C05-01-14 module routes expose only approved methods and node runtime", () => {
  assert.equal(typeof modulesRoute.GET, "function");
  assert.equal(typeof modulesRoute.POST, "function");
  assert.equal(modulesRoute.runtime, "nodejs");
  assert.equal("DELETE" in modulesRoute, false);
  assert.equal("PATCH" in modulesRoute, false);
  assert.equal("PUT" in modulesRoute, false);

  assert.equal(typeof materialsRoute.POST, "function");
  assert.equal(materialsRoute.runtime, "nodejs");
  assert.equal("GET" in materialsRoute, false);
  assert.equal("DELETE" in materialsRoute, false);
  assert.equal("PATCH" in materialsRoute, false);
});
