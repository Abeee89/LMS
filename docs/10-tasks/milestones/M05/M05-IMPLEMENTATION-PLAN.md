# Milestone `M05` Implementation Plan — Curriculum, Learning Objectives, Modules & Multimedia

- **Milestone**: `M05` (roadmap `M05`, `MILESTONE-ROADMAP.md:79-90`)
- **Date**: 2027-01-02
- **Recorded by**: Build agent, from the human owner's approval in the 2027-01-02 session
- **Repository baseline**: branch `main`, HEAD `5713643` (`up M03`)
- **Status**: **`APPROVED`** (see `M05-PLAN-APPROVAL.md`)
- **Sources**: `MILESTONE-ROADMAP.md:79-90`, `PRD.md` `FR-LEARN-001`–`004`, `API-SPEC.md` §4, `DATA-DICTIONARY.md` (`subjects`, `learning_objectives`, `learning_modules`, `learning_materials`), `AUTH-RBAC.md` §3, `LEARNING-WORKFLOW.md`, `SITEMAP.md`, `src/db/schema/curriculum.ts`

---

## 1. Objective

Enable Teachers to author and publish curriculum modules and materials (text, diagram, video, PDF) mapped to Learning Objectives, and Students to read published modules with LO + validation-status visibility.

## 2. Scope (roadmap)

- In scope: `src/modules/curriculum/`, `/api/v1/modules`, `/api/v1/modules/:moduleId/materials`, `/teacher/modules`, `/modules`, `/modules/[moduleId]`; tasks `T-M05-01`–`T-M05-03`.
- Out of scope: simulations (`M06`/`M07`), assessments (`M08`), RAG ingestion (`M10`), student progress/`learning_progress` writes (`M13`), file upload storage, subjects/LO CRUD endpoints (not in `API-SPEC.md`), hard delete of modules.
- Schema: no new tables required. `C01-03A` already defines `subjects`, `learning_objectives`, `learning_modules`, `learning_materials` and enums `publish_status`, `validation_status`, `material_type`.

## 3. Chapter Map

| Chapter | Title | Scope (approved docs only) | Depends on | Status |
| :---: | :--- | :--- | :---: | :---: |
| `C05-01` | Curriculum & Module Domain Service + APIs | `src/modules/curriculum/` service + Zod validators (https media URL, Markdown sanitization), `GET`/`POST /api/v1/modules`, `POST /api/v1/modules/:moduleId/materials` (`T-M05-01`) | approved JWT-free session RBAC (`C03-*`/`C04-*` baseline) | **AUTHORIZED** (2027-01-02) |
| `C05-02` | Teacher Module Authoring UI | `/teacher/modules` authoring screens + module publish controls (requires `C05-01` + an approved module update/publish endpoint decision) | `C05-01`, `DEC-M05-02` | NOT AUTHORIZED |
| `C05-03` | Student Material Reader & Validation Badges | `/modules`, `/modules/[moduleId]` reader, LO banner + `[PERLU VALIDASI SEKOLAH]` badge | `C05-01`, `C05-02` | NOT AUTHORIZED |

## 4. Approved Decisions (`DEC-M05-01`–`05`)

| ID | Decision |
| :---: | :--- |
| `DEC-M05-01` | Module ownership is `learning_modules.created_by`. Owner teacher or admin may attach materials; cross-owner teacher → `403 FORBIDDEN`; missing module → `404 NOT_FOUND` (consistent with `DEC-M04-09`). |
| `DEC-M05-02` | No module `PATCH`/`DELETE` and no material listing endpoint are added in `C05-01`; publish/unpublish editing is deferred to `C05-02` pending an API-SPEC amendment. |
| `DEC-M05-03` | Student `GET /api/v1/modules` returns only `status = 'published'` modules whose `subjectId` matches a `classes.subjectId` where the student has an `active` `class_members` row and the class is `is_active`. Requested `?status=` is ignored for students. |
| `DEC-M05-04` | Material URL validation accepts only `https://` URLs without embedded credentials; Markdown content is stripped of `<script>`/`<iframe>`/inline event handlers/`javascript:` before persistence. |
| `DEC-M05-05` | Audit events `MODULE_CREATED`, `MATERIAL_CREATED` are recorded via `recordAuditEvent` (sanitized no-op until `C01-03C` `audit_logs` exists). |

## 5. Acceptance Criteria (M05)

| # | Criterion | Source |
| :---: | :--- | :--- |
| 1 | Teacher can create a module (`subjectId`, `learningObjectiveId`, `title`, `estimatedMinutes`, optional `summary`, optional `status` draft/published) | `FR-LEARN-002`, `API-SPEC.md:125-130` |
| 2 | Module's Learning Objective must exist and belong to the module's subject | `FR-LEARN-001` |
| 3 | Students never receive `draft`/`archived` modules; they receive only published modules for their enrolled classes' subjects | `FR-LEARN-002`, `DEC-M05-03` |
| 4 | `GET /api/v1/modules` supports `?subjectId=`; role scoping is applied in SQL, not post-filtered | `API-ENDPOINT-MAP.md:16` |
| 5 | Owner teacher/admin can attach a material; `text` requires `contentMarkdown`; `diagram`/`video`/`pdf` require an `https://` `mediaUrl` | `FR-LEARN-004`, `API-SPEC.md:132-138` |
| 6 | Cross-owner teacher is denied (`403`); missing module is `404`; invalid input is `400 VALIDATION_ERROR` | `AUTH-RBAC.md` §3, `DEC-M05-01` |
| 7 | All endpoints return `401` unauthenticated; `403` for wrong role or inactive user; state changes enforce CSRF origin | `AUTH-RBAC.md` §1–2 |
| 8 | Zod validates all input; unknown fields are stripped | `DEC-M05-04` |
| 9 | Audit calls wired for module/material creation | `DEC-M05-05` |
| 10 | `tsc --noEmit`, node tests, `vitest`, `next build` pass | `NFR-M04-08` equivalent |

## 6. Test Plan (M05)

- **Unit**: Zod schemas (`createModuleSchema`, `createMaterialSchema`), `https` URL validator, Markdown sanitizer, RBAC scope helpers, audit sanitization.
- **API/route**: CSRF origin `403`, unauthenticated `401`, export surface (`GET`/`POST` only), validation `400`.
- **DB integration / cross-owner / student isolation**: **BLOCKED** (`BLK-M01-03`, `_journal.json` `entries: []`, `DATABASE_URL` unset).
- **UI / E2E / axe**: `C05-02`/`C05-03` scope; Playwright/axe absent (`DEP-M04-11`).
- **Regression**: existing 53 node tests, 2 vitest, typecheck, build.

## 7. Definition of Done (per chapter)

Test Mode `PASS` (or documented environment `BLOCKED` consistent with prior chapters), Code Review `APPROVED`, human approval recorded, docs updated.
