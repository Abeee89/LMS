# `C05-01` — Curriculum & Module Domain Service + APIs — Code Review

- **Milestone**: `M05` — Curriculum, Learning Objectives, Modules & Multimedia
- **Chapter**: `C05-01` — Curriculum & Module Domain Service + APIs (`T-M05-01`)
- **Review date**: 2027-01-02
- **Reviewer role**: Principal Software Engineer / Security Reviewer (Code Review Mode)
- **Repository baseline**: branch `main`, HEAD `5713643` (`up M03`); `C05-01` implementation uncommitted in worktree
- **Mode**: Code Review only — no application source modified, no Human Approval granted

---

## 1. Review Scope

Independent review of the uncommitted `C05-01` implementation against:

- `AGENTS.md` (governance, security, DB, testing rules)
- `docs/10-tasks/milestones/M05/M05-IMPLEMENTATION-PLAN.md` (approved plan, `DEC-M05-01`–`05`, §5 acceptance criteria)
- `docs/10-tasks/milestones/M05/M05-PLAN-APPROVAL.md`, `C05-01-AUTHORIZATION.md`
- `docs/04-api/API-SPEC.md` §4, `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md`
- `docs/02-architecture/adr/ADR-001` (modular monolith) and `ADR-003` (RBAC) context
- `docs/10-tasks/reports/C05-01-BUILD-REPORT.md`
- `docs/10-tasks/reports/C05-01-TEST-REPORT.md`

Source reviewed:

- `src/modules/curriculum/validation.ts`
- `src/modules/curriculum/modules.ts`
- `src/app/api/v1/modules/route.ts`
- `src/app/api/v1/modules/[moduleId]/materials/route.ts`
- `src/modules/auth/audit.ts` (diff surface: `MODULE_CREATED`, `MATERIAL_CREATED`)
- `test/curriculum-c05-01.test.mjs`

Additional verification executed (non-mutating, temp script outside repo `C:\Users\user\AppData\Local\Temp\opencode\probe_review.mjs`): direct `sanitizeMarkdown()` probes for inline handlers, namespaced/entity-encoded protocols, and `style` payloads.

## 2. Reviewed Artifacts and Precondition Check

| # | Precondition | Evidence | Result |
| :---: | :--- | :--- | :---: |
| 1 | Build Mode reports `READY FOR TEST` | `C05-01-BUILD-REPORT.md:127` — `READY FOR TEST` | **PASS** |
| 2 | Test Mode reports `PASS` | `C05-01-TEST-REPORT.md:9,178-186` — **`FAIL`** (`DEF-C05-01-01` High open; `DEF-C05-01-02` Low open; `D-01`–`D-10` BLOCKED) | **FAIL** |
| 3 | Required approval records exist | `M05-PLAN-APPROVAL.md` (plan + waiver), `C05-01-AUTHORIZATION.md` (chapter authorization). Note: both created by the Build agent in the same session as the "approved" reply (`DEV-C05-01-03`), and `M04` remains `BLOCKED`/`NOT COMPLETE` under a recorded waiver | **PRESENT (with governance caveat)** |
| 4 | `M05` risk register exists | `docs/10-tasks/milestones/M05/` contains only `M05-IMPLEMENTATION-PLAN.md`, `M05-PLAN-APPROVAL.md`, `C05-01-AUTHORIZATION.md` — no risk register | **MISSING** |

Precondition 2 is not satisfied and precondition 4 is missing → review verdict is **`BLOCKED`** (see §11). The findings below are recorded so remediation can proceed in one pass.

## 3. Architecture Findings

- Layering is consistent with `ADR-001` (modular monolith): validation (`validation.ts`) → domain/service (`modules.ts`) → route handlers (`src/app/api/v1/...`), reusing existing `withServerDb`, `csrf`, `guards`, `rate-limit`, `errors`, `audit` utilities. No new dependencies; no schema changes; no route beyond the three authorized endpoints (export-surface test `T-C05-01-14` confirms no `PATCH`/`DELETE`/`PUT`).
- Server/client boundary: both routes are `runtime = "nodejs"`, no client imports, no secrets or provider keys in module code.
- **CR-05 (Low / Architecture)** — `createModule` and `createMaterial` each compute `sort_order` with a separate `SELECT max(...)` followed by `INSERT` outside a transaction (`src/modules/curriculum/modules.ts:179-196`, `220-239`). Two concurrent creates in the same subject/module can receive the same `sort_order`. Ordering falls back to `created_at`, `id` (`modules.ts:124-128`), so user-visible impact is minor, but the auto-order guarantee (`DEV-C05-01-02`) is racy. Remediation: wrap read+insert in `db.transaction(...)` or accept `sort_order` collisions explicitly in the spec.
- **CR-06 (Informational)** — Student scoping is intentionally subject-level (`modules.ts:92-105`): `learning_modules` has no `class_id`, so a student in any active class of a subject sees all `published` modules of that subject. This matches approved `DEC-M05-03` and is disclosed in the Build report (§9 item 3); record it as an accepted design risk rather than a defect.

## 4. Code Quality Findings

- TypeScript strict types throughout; no `any`; error handling uses existing `ForbiddenError` / `NotFoundError` / `ValidationError` and `toErrorResponse` (generic envelopes, no stack leakage). Naming matches project conventions. No duplicated business logic beyond the deliberate double ownership assertion (route pre-check + `createMaterial` re-assert, `modules.ts:218`, `route.ts:62`) which is defensible defense-in-depth.
- **CR-07 (Low)** — `POST /api/v1/modules` (`route.ts:58-65`) and the materials route (`route.ts:44-51`) collapse `SyntaxError` and `ZodError` into a generic `400`, but `request.json()` may also throw a `TypeError` on an empty body; that path propagates to the global handler and may surface as `500`. Same pattern exists in `C04-*`; acceptable, but a shared `parseJsonBody` helper would remove the duplication across routes.
- **CR-08 (Informational)** — `moduleListQuerySchema` treats an empty query string value (`?status=`) as a `ZodError` → `400` because `url.searchParams.get("status")` returns `""` rather than `undefined` (`route.ts:33-34`). Behaviour is safe but slightly surprising for clients; document or normalize empty strings to `undefined`.
- **CR-09 (Informational)** — Unused `ModuleListItem`/`ModuleListFilters`/`CreatedMaterial` type exports are fine; no dead functions remain in `modules.ts` (earlier `listTeacherModuleCounts`/`findModuleOwnership`/`getStudentEnrolledModuleDetail` helpers mentioned in the prior summary are absent from the final file — confirm they were removed intentionally and not dropped from scope).

## 5. Security Findings

- **CR-01 (HIGH, OPEN — same root cause as `DEF-C05-01-01`)** — `sanitizeMarkdown` (`src/modules/curriculum/validation.ts:24-41`) uses a whitespace-anchored inline-handler regex `/\son[a-z]+\s*=\s*.../` and simple protocol regexes. Independent review probes confirm the following payloads are persisted **unchanged / still dangerous**:
  - `<img src="x"onerror="alert(1)">` → unchanged (`onerror` survives)
  - `<img/src=x/onerror=alert(1)>` → unchanged (`onerror` survives)
  - `<svg/onload=alert(1)>` → unchanged (`onload` survives)
  - `<img src="x"\n/onerror=alert(1)>` → unchanged (newline before `/` not matched)
  - `<a href="java&#x73;cript:alert(1)">x</a>` → unchanged (entity-encoded scheme)
  - `<div style="width:expression(alert(1))">x</div>` → unchanged (CSS `expression`)
  - `[a](data:image/svg+xml;base64,AAA)` → unchanged (`data:text/html` rule only)
  
  Impact: stored XSS in the future `C05-03` reader if Markdown is rendered with raw HTML enabled; violates `DEC-M05-04` and acceptance criterion 8; High severity regardless of `C05-03` not being authorized yet because the sanitized value is persisted at write time. Recommended remediation: replace regex-only scrubbing with an allowlist sanitizer (e.g. `sanitize-html` restricted to safe tags/attributes, `allowedSchemes: ["https","mailto"]`) or store raw Markdown and guarantee render-time escaping/`rehype-sanitize` in `C05-03`; in either case add regression tests for every payload above. Do not attempt to patch with a wider regex alone.
- **CR-02 (MEDIUM, OPEN — `DEF-C05-01-02`)** — `createMaterialSchema` (`validation.ts:87-113`) accepts `mediaUrl` on `type: "text"` and `contentMarkdown` on media types, and `createMaterial` (`modules.ts:227-239`) persists both whenever present. Mixed-field payloads violate the API contract in `API-SPEC.md` §4 and can create contradictory records (e.g. a `pdf` row carrying unsanitized-in-future Markdown). Remediation: use a discriminated union on `type` or `.strip()`/reject cross-field keys in `superRefine`.
- **CR-03 (LOW, OPEN — `DEF-C05-01-03`)** — `isAllowedMediaUrl` (`validation.ts:43-53`) accepts loopback/private hosts (`https://localhost`, `127.0.0.1`, `[::1]`). The server never fetches the URL, but student browsers will load it. Remediation: reject loopback/private/link-local hostnames and non-public IP literals, or record an explicit accepted-risk decision.
- **CR-10 (MEDIUM, Security dependency for `C05-03`)** — Even after CR-01, `contentMarkdown` is persisted as raw Markdown (HTML-permitting). The security control is only complete if the reader renders Markdown with HTML disabled or with a second sanitizer pass. This must be an explicit requirement on `C05-03` authorization; currently no document states it. Add to the `C05-03` spec before authorizing it.
- Verified controls: `assertTrustedOrigin` precedes session (both `POST` routes; `403` before `401`), `requireRoleSession(["teacher","admin"])` on writes and `["admin","teacher","student"]` on `GET`, `createdBy` always from session (unknown body fields stripped, `T-C05-01-01`), `assertModuleOwner` enforces `created_by === user.id` or admin before insert, `404` for missing module, no `PATCH`/`DELETE`, rate limit keyed per user on both mutations, `AuditEvent` metadata limited to identifiers/status/type, no secrets. No IDOR path found in static review; runtime cross-owner verification remains blocked (`BLK-M01-03`).

## 6. Database and API Findings

- SQL scoping is applied in the query, not post-filtering: teacher → `created_by = user.id`, student → `status = 'published'` + `inArray(subjectId, <active enrolled classes subquery>)`, admin → unfiltered (`modules.ts:80-128`). Matches `DEC-M05-03` / criterion 4.
- Subject and learning-objective existence checks plus LO-belongs-to-subject validation are correct (`modules.ts:155-177`); no transaction is needed for those read-only checks, but see CR-05 for `sort_order`.
- API contract consistency: response shapes (`{data: [...]}`, `{data: {id,title,status}}`, `{data: {id,moduleId,title,type}}`) align with `API-SPEC.md` §4; error envelopes align with existing routes; `201` on both `POST`s.
- **CR-11 (Low)** — `GET /api/v1/modules` has no pagination/limit on the returned list. Fine for school-scale data and not required by the spec; note as a future `NFR` consideration.
- Schema consistency: no DDL/migration changes; existing enums (`publish_status`, `material_type`) reused via string enums in `validation.ts`. `MODULE_STATUSES` includes `"archived"` which matches the DB enum while `CREATABLE_MODULE_STATUSES` restricts creation to `draft|published` — correct.
- Audit calls are wired after successful insert (`route.ts:71-79`, `66-74`), remain a no-op until `C01-03C`; blocked DB evidence `D-01`–`D-10` (`BLK-M01-03`).

## 7. Frontend Findings

Not applicable — `C05-02`/`C05-03` are not authorized; no UI files in `C05-01` scope. No accessibility/responsive/state review possible. See CR-10 for the `C05-03` rendering requirement.

## 8. Testing Findings

- Added suite `test/curriculum-c05-01.test.mjs` (15 tests) covers schema normalization/stripping, query validation, student status forcing, ownership helper, `https` URL allowlist, basic sanitizer cases, material rules, audit sanitization, CSRF `403`, auth `401`, and export surface. Baseline 68/68 node + 2/2 vitest + `tsc` 0 + `next build` 0 (per Test report).
- **CR-04 (MEDIUM, Testing)** — Regression coverage gap: the sanitizer bypass payloads from CR-01 are not in the test suite (`T-C05-01-06` only asserts the whitespace-separated `onerror` case). No test covers mixed material fields (CR-02), loopback URLs (CR-03), or invalid-UUID guard order with an authenticated session (`T-C05-01-13` asserts `401`, which exercises auth-before-UUID, not the UUID branch). Add tests for each after remediation.
- **CR-12 (Low, Testing)** — DB-backed cases `D-01`–`D-10` are unexecuted (`BLK-M01-03`, `C01-03C`); authorization/IDOR coverage is therefore static/helper-level only. Per `M05-IMPLEMENTATION-PLAN.md` §7, this must be resolved before the chapter can be marked complete.

## 9. Scope Compliance

- No unauthorized features: no module `PATCH`/`DELETE`, no material listing/update/delete, no uploads, no `learning_progress`, no RAG ingestion, no subjects/LO CRUD, no UI (`DEC-M05-02`).
- No unapproved business rules: defaults `estimatedMinutes: 30` / `status: "draft"` and auto `sort_order` are disclosed as `DEV-C05-01-01`/`-02` and match `DATA-DICTIONARY.md`.
- No undocumented schema changes: zero DDL/migrations; only additive `AuditEvent` union members in `src/modules/auth/audit.ts`.
- Governance: `M05-PLAN-APPROVAL.md` and `C05-01-AUTHORIZATION.md` were authored by the Build agent from a one-word human "approved" reply and waive `M04` closure and `C01-03C`. This is recorded and consistent with the `C04-02`/`C04-03` precedent, but it is a self-recorded approval; note for the human owner to confirm at the formal approval gate. The `M05` risk register required by the review prompt does not exist (see §2 row 4).

## 10. Finding Summary

| ID | Severity | Area | Location | Status |
| :---: | :---: | :--- | :--- | :---: |
| CR-01 | **HIGH** | Security / Markdown sanitization (`DEF-C05-01-01`) | `src/modules/curriculum/validation.ts:24-41` | OPEN |
| CR-02 | MEDIUM | Security / input validation (`DEF-C05-01-02`) | `src/modules/curriculum/validation.ts:87-113`, `modules.ts:227-239` | OPEN |
| CR-10 | MEDIUM | Security dependency for `C05-03` renderer | `docs/10-tasks/milestones/M05/` | OPEN (spec gap) |
| CR-04 | MEDIUM | Testing / regression coverage | `test/curriculum-c05-01.test.mjs` | OPEN |
| CR-03 | LOW | Security / media URL policy (`DEF-C05-01-03`) | `src/modules/curriculum/validation.ts:43-53` | OPEN |
| CR-05 | LOW | Concurrency of auto `sort_order` | `src/modules/curriculum/modules.ts:179-196, 220-239` | OPEN |
| CR-07 | LOW | JSON body parse error handling duplication | `route.ts:58-65`, `materials/route.ts:44-51` | OPEN |
| CR-12 | LOW | DB-backed authorization tests blocked | Test report §4.3 | BLOCKED |
| CR-06 | INFORMATIONAL | Student subject-level scoping (approved `DEC-M05-03`) | `modules.ts:92-105` | Accepted |
| CR-08 | INFORMATIONAL | Empty query string `?status=` → `400` | `modules/route.ts:33-34` | Accepted |
| CR-09 | INFORMATIONAL | Confirm removed helper functions were intentional | `src/modules/curriculum/modules.ts` | For confirmation |
| CR-11 | INFORMATIONAL | No pagination on module list | `modules.ts:73-141` | Future NFR |

## 11. Final Verdict

**`BLOCKED`**

Reasons:

1. **Precondition failure** — Test Mode reports **`FAIL`** (`C05-01-TEST-REPORT.md` §13), not `PASS`; `DEF-C05-01-01` (High) maps to **CR-01 (HIGH, OPEN)**. Per the review gate, `APPROVED` / `APPROVED WITH MINOR ISSUES` cannot be issued while a High security finding and a failing Test verdict remain unresolved. This review is therefore recorded as `BLOCKED`, not `CHANGES REQUIRED`-approved; the underlying remediation list is CR-01, CR-02, CR-03, CR-04, CR-10 (plus optional CR-05/CR-07).
2. **Missing artifact** — `M05` risk register is absent from `docs/10-tasks/milestones/M05/` (precondition 4).
3. **DB verification still blocked** — `BLK-M01-03` and `C01-03C` leave `D-01`–`D-10` unexecuted (CR-12).

If the precondition were satisfied after remediation, this review's disposition would be **`CHANGES REQUIRED`** (not approvable) until CR-01 (High) is fixed and re-tested to `PASS`.

Not performed: application source modification, Human Approval, `C05-02`/`C05-03`. Await explicit next instruction (expected: Build Mode remediation for `DEF-C05-01-01`/`DEF-C05-01-02`/`DEF-C05-01-03` + regression tests, then re-run Test Mode, then re-review).
