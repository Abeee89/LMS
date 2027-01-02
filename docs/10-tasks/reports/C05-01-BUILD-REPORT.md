# `C05-01` — Curriculum & Module Domain Service + APIs — Build Report

- **Milestone**: `M05` — Curriculum, Learning Objectives, Modules & Multimedia
- **Chapter**: `C05-01` — Curriculum & Module Domain Service + APIs (`T-M05-01`)
- **Build date**: 2027-01-02
- **Build agent**: Senior Full-Stack Engineer / Software Architect (Build Mode)
- **Repository baseline**: branch `main`, HEAD `5713643` (`up M03`); prior `C05-01` gate-check report was `BLOCKED` (2027-01-02, same day) — superseded by this report after human approval
- **Authorization**: `docs/10-tasks/milestones/M05/M05-PLAN-APPROVAL.md`, `docs/10-tasks/milestones/M05/C05-01-AUTHORIZATION.md` (human owner "approved", 2027-01-02; waives `M04` closure for `M05`/`C05-01` only; `M04` remains `BLOCKED` / `NOT COMPLETE`)
- **Final status**: **`READY FOR TEST`**

---

## 1. Chapter Objective

Implement the `curriculum` domain service and the approved module/material APIs: `GET /api/v1/modules`, `POST /api/v1/modules`, `POST /api/v1/modules/:moduleId/materials`, with Zod validation, URL/Markdown sanitization, and server-side role/ownership scoping (`MILESTONE-ROADMAP.md:79-90`; `PRD.md` `FR-LEARN-001`–`004`; `API-SPEC.md` §4).

## 2. Approved Requirements Implemented

| Req / Decision | Implementation | State |
| :--- | :--- | :---: |
| `T-M05-01` — `curriculum` service & Zod URL/Markdown validators | `src/modules/curriculum/{validation,modules}.ts` | Implemented |
| `FR-LEARN-001` — materials linked to LO; formulas/rich text | Module ↔ LO join (`learning_objectives`), Markdown content on materials | Implemented (service/API level) |
| `FR-LEARN-002` — modules with draft/published status; students only see published | `status` enum `draft\|published` on create; `decideModuleStatusFilter` forces `published` for students; SQL `inArray` subject scoping for students | Implemented |
| `FR-LEARN-003` — LOs displayed with validation status | `GET /api/v1/modules` returns `learningObjective.{id,code,validationStatus}` | Implemented |
| `FR-LEARN-004` — multimedia (diagram/video/pdf) attach | `type` enum + `https://` `mediaUrl` requirement | Implemented |
| `API-SPEC.md` §4 contracts | `GET`/`POST /api/v1/modules`, `POST /api/v1/modules/:moduleId/materials` | Implemented (SPEC amended) |
| `DEC-M05-01` — module ownership `learning_modules.created_by`; owner teacher or admin | `assertModuleOwner` in `modules.ts`; used by material route | Implemented |
| `DEC-M05-02` — no module `PATCH`/`DELETE`, no material listing in `C05-01` | Only `GET`/`POST` exported by module route; only `POST` by material route | Implemented |
| `DEC-M05-03` — student list scoped to published + active-enrolled active-class subjects | `listModules` SQL predicate with `class_members`/`classes` subquery | Implemented |
| `DEC-M05-04` — `https://` only URLs (no credentials); Markdown sanitized | `isAllowedMediaUrl`, `sanitizeMarkdown` applied in Zod transforms | Implemented |
| `DEC-M05-05` — audit `MODULE_CREATED`, `MATERIAL_CREATED` | `recordAuditEvent` calls + `AuditEvent["action"]` extension | Called; no-op until `C01-03C` (`audit_logs`) |

Out of scope (not implemented): `C05-02`/`C05-03` UI screens (`/teacher/modules`, `/modules`, `/modules/[moduleId]`), module `PATCH`/`DELETE`/publish endpoint, material listing/update/delete, file uploads, `learning_progress`, RAG ingestion (`knowledge_documents`), subjects/LO CRUD endpoints, hard delete.

## 3. Files Created or Modified

### Created
| File | Purpose |
| :--- | :--- |
| `src/modules/curriculum/validation.ts` | `createModuleSchema`, `moduleListQuerySchema`, `createMaterialSchema`, `isAllowedMediaUrl`, `sanitizeMarkdown`, status/type enums |
| `src/modules/curriculum/modules.ts` | `listModules` (SQL role scoping), `createModule`, `createMaterial`, `assertModuleOwner`, `decideModuleStatusFilter` |
| `src/app/api/v1/modules/route.ts` | `GET` list + `POST` create module handlers |
| `src/app/api/v1/modules/[moduleId]/materials/route.ts` | `POST` attach material handler |
| `test/curriculum-c05-01.test.mjs` | 15 unit/handler tests `T-C05-01-01`–`-14` |
| `docs/10-tasks/milestones/M05/M05-IMPLEMENTATION-PLAN.md` | M05 plan (approved) |
| `docs/10-tasks/milestones/M05/M05-PLAN-APPROVAL.md` | Human approval + waiver record |
| `docs/10-tasks/milestones/M05/C05-01-AUTHORIZATION.md` | Chapter authorization record |
| `docs/10-tasks/reports/C05-01-BUILD-REPORT.md` | This report (previous `BLOCKED` gate-check report superseded) |

### Modified
| File | Change |
| :--- | :--- |
| `src/modules/auth/audit.ts` | Added `MODULE_CREATED`, `MATERIAL_CREATED` to `AuditEvent["action"]` |
| `package.json` | `test` script includes `test/curriculum-c05-01.test.mjs` |
| `docs/04-api/API-SPEC.md` | §4 amended for implemented contracts, validation, ownership, sanitization (`DEC-M05-01`–`05`) |
| `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` | Added module/material endpoint rows |
| `docs/10-tasks/PROGRESS.md` | §2F updated with approval + `C05-01` Build record |
| `docs/10-tasks/IMPLEMENTATION-LOG.md` | `C05-01` Build row appended |

## 4. Implementation Summary

1. `GET /api/v1/modules`: validates optional `?subjectId=&status=` via `moduleListQuerySchema`; applies role scoping in SQL (teacher → `created_by = session.user.id`; student → forced `status = 'published'` + subject restricted via `inArray` subquery over `classes`⋈`class_members` with `status='active'` and `classes.is_active = true`; admin → all); returns `learningObjective.{id,code,validationStatus}` from an inner join, ordered by `sort_order`, `created_at`, `id`.
2. `POST /api/v1/modules`: CSRF origin → session → role `["teacher","admin"]` → Standard rate limit → Zod parse (safe JSON) → subject existence (`404`), LO existence (`404`), LO-belongs-to-subject (`400 VALIDATION_ERROR`) → `created_by` from session, `sort_order` next in subject → `201 {id,title,status}`; audit `MODULE_CREATED`.
3. `POST /api/v1/modules/:moduleId/materials`: CSRF origin → session → role `["teacher","admin"]` → Standard rate limit → UUID path validation → Zod parse → module lookup (`404`) → `assertModuleOwner` (`403` cross-owner teacher, student `403` by role guard) → insert with `sortOrder` default next-in-module → `201 {id,moduleId,title,type}`; audit `MATERIAL_CREATED`.
4. Validation/sanitization: `https://`-only media URLs without embedded credentials; `text` requires non-empty `contentMarkdown`; media types require `mediaUrl`; Markdown strips `script`/`iframe`/`object`/`embed`/`style`/`form`/`link`/`meta`/`base` blocks, inline `on*` handlers, `javascript:`/`vbscript:`, and `data:text/html`.

## 5. Database and API Changes

- **Schema/migration**: none — `subjects`, `learning_objectives`, `learning_modules`, `learning_materials` already exist from `C01-03A`; no DDL, no migration generated or applied.
- **API**: `GET`/`POST /api/v1/modules`, `POST /api/v1/modules/:moduleId/materials` implemented per amended `API-SPEC.md` §4; `AUTHORIZATION-MATRIX.md` rows added. No `PATCH`/`DELETE` routes.

## 6. Security Implementation

- Server-side session + role guards (`requireRoleSession`, `assertModuleOwner`) on every handler; `studentId`/`createdBy` never taken from request input (`createdBy` from session only; unknown fields stripped by Zod).
- CSRF origin check first on all `POST` handlers → `403 FORBIDDEN`; Standard rate limit per user (`module-create:<id>`, `material-create:<id>`).
- Cross-owner teacher `403`, missing module `404` (`DEC-M05-01`, consistent with `DEC-M04-09`); students can never receive `draft`/`archived` modules (`DEC-M05-03`).
- XSS defenses: `https://`-only, credential-free media URLs; Markdown sanitization before persistence (`DEC-M05-04`).
- Generic error envelopes via `toErrorResponse`; no stack/secret leakage.
- Inheritance/gaps unchanged: `BLK-M01-03` (no isolated DB, migration journal `entries: []`, `DATABASE_URL` unset), `C01-03C` (`audit_logs` absent → audit no-op), `DEP-M04-11` (Playwright/axe/eslint absent), `DEF-C04-01-01` (untrusted `Origin` → `500` on `POST /codes`) remains open on `C04-01` only and is not reproduced in `C05-01` handlers (origin check precedes all work).

## 7. Tests Added or Updated

- `test/curriculum-c05-01.test.mjs` — 15 tests: schema normalization/stripping (`-01`, `-01b`), list query validation (`-02`), student status forcing (`-03`), ownership helper (`-04`), `https` URL allowlist (`-05`), Markdown sanitizer (`-06`), material type/URL rules (`-07`), audit sanitization (`-08`), module `POST` origin `403` (`-09`), unauth `401` on module `POST`/`GET` (`-10`, `-11`), material origin `403` + unauth `401` (`-12`), material invalid-UUID guard order (`-13`), route export surface (`-14`).
- `package.json` `test` script extended with the new suite.

## 8. Commands Executed and Actual Results

| # | Command | Result |
| :---: | :--- | :--- |
| 1 | `.\node_modules\.bin\tsc.cmd --noEmit` | exit `0` |
| 2 | `node --experimental-strip-types --test test/env.test.mjs test/schema.test.mjs test/auth.test.mjs test/rbac.test.mjs test/auth-security.test.mjs test/classroom-c04-01.test.mjs test/classroom-c04-02.test.mjs test/classroom-c04-03.test.mjs test/curriculum-c05-01.test.mjs` | `tests 68`, `pass 68`, `fail 0`, exit `0` (53 baseline + 15 new) |
| 3 | `node --experimental-strip-types --test test/curriculum-c05-01.test.mjs` | `tests 15`, `pass 15`, `fail 0` |
| 4 | `.\node_modules\.bin\vitest.cmd run` | `Test Files 1 passed (1)`, `Tests 2 passed (2)` |
| 5 | `.\node_modules\.bin\next.cmd build` | exit `0`; route manifest includes `/api/v1/modules`, `/api/v1/modules/[moduleId]/materials` (21 routes) |

Not run / blocked: live DB integration (owner/admin/student scoping, subject+LO persistence, cross-owner `403`) → `BLK-M01-03`; `audit_logs` row verification → `C01-03C`; Playwright/axe → `DEP-M04-11`; `eslint` → not installed. `pnpm` is not on PATH in this shell; binaries were invoked from `node_modules/.bin`.

## 9. Known Issues

1. `BLK-M01-03`: no isolated Neon branch, `_journal.json` `entries: []`, `DATABASE_URL` unset — DB-backed paths of all three endpoints unexecuted.
2. `C01-03C`: `audit_logs` table absent; `recordAuditEvent` remains a sanitized no-op.
3. Student subject scoping is intentionally broad at subject level (`DEC-M05-03`): `learning_modules` has no `class_id`, so a student enrolled in any active class of a subject sees every `published` module of that subject. Flag for Test/Review; changing it would require an approved data-model decision.
4. No module update/publish endpoint, no material listing endpoint, no UI (`DEC-M05-02`; `C05-02`/`C05-03` not authorized).
5. `C05-01` has no approval or Test/Code Review record; `M05` remains outside the formal closure chain (`M04` still `BLOCKED`/`NOT COMPLETE`).
6. `learning_modules.updated_at` is set only at insert (`updatedAt: new Date()`); no update path exists yet.

## 10. Deviations from Approved Requirements

| ID | Deviation | Rationale | Status |
| :--- | :--- | :--- | :--- |
| `DEV-C05-01-01` | `estimatedMinutes` and `status` have defaults (`30`, `draft`) in `createModuleSchema` | `DATA-DICTIONARY.md` defaults `30` and `'draft'`; `API-SPEC.md` marked both required in request | Plan-approved (`M05-IMPLEMENTATION-PLAN.md` §3); stricter clients unaffected |
| `DEV-C05-01-02` | `sortOrder` auto-assigned as next-in-subject/in-module when omitted | `learning_modules.sort_order` / `learning_materials.sort_order` `NOT NULL DEFAULT 0`; spec says optional | Plan-approved; deterministic ordering preserved |
| `DEV-C05-01-03` | `M05` plan artifacts (`M05-IMPLEMENTATION-PLAN.md`, `M05-PLAN-APPROVAL.md`, `C05-01-AUTHORIZATION.md`) created in this session before implementation | Required by `build/build C05-01.md` Phase 1; human owner responded "approved" to the `BLOCKED` report listing these as the next steps | Recorded in `M05-PLAN-APPROVAL.md` |
| `DEV-C05-01-04` | Report placed at prompt-required `docs/10-tasks/reports/C05-01-BUILD-REPORT.md`; previous same-day `BLOCKED` gate-check report at that path was overwritten | Superseded by the actual Build result; its blocked-state content is preserved in `IMPLEMENTATION-LOG.md` and `PROGRESS.md` §2F | Prompt-required path |
| `DEV-C05-01-05` | Material `POST` also has Standard rate limit keyed `material-create:<userId>` | Consistent with `NFR-M04-03`/existing mutation routes | Implementation choice |

No schema change, no new dependency, no architectural decision beyond `DEC-M05-01`–`DEC-M05-05`.

## 11. Final Implementation Status

- Approved `C05-01` scope (`T-M05-01`): **implemented**.
- Required local checks: typecheck exit 0; 68/68 node tests; 2/2 vitest; production build exit 0 including both new routes.
- Required live-DB/integration/browser checks: **BLOCKED** (`BLK-M01-03`, `C01-03C`, `DEP-M04-11`), same environment blockers as `C04-*`.
- Build Mode does **not** perform Test Mode, Code Review, or chapter approval; chapter not marked `COMPLETE`.
- `C05-02`, `C05-03`: **NOT STARTED / NOT AUTHORIZED**.

**Final status: `READY FOR TEST`**
