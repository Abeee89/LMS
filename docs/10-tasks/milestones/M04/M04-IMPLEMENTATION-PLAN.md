# Milestone `M04` Implementation Plan — Classroom Management

- **Milestone**: `M04` — Classroom Management (requested scope; no roadmap chapter corresponds one-to-one — see §1.2)
- **Plan date**: 2027-01-01
- **Prepared by**: Plan Mode (Senior Technical Lead / Software Architect role)
- **Plan status**: **`APPROVED`** (2027-01-01, human owner) — supersedes the earlier `DRAFT / BLOCKED — NOT APPROVED` planning state; see `M04-PLAN-APPROVAL.md`
- **Plan Mode authorization**: **GRANTED** (2027-01-01, human owner)
- **Build Mode authorization**: **`C04-01` AUTHORIZED** (2027-01-01); **`C04-02` AUTHORIZED** (2027-01-01, `C04-02-AUTHORIZATION.md`; C04-01 closure gate waived for C04-02 only, `C04-01` remains NOT APPROVED); `C04-03` **AUTHORIZED** (2027-01-01, `C04-03-AUTHORIZATION.md`; C04-02 closure gate waived for C04-03 only, `C04-02` remains NOT APPROVED) — see `M04-PLAN-APPROVAL.md`
- **Upstream waiver**: `M03`/`M02` closure preconditions explicitly waived for `M04` by the human owner (`M04-PLAN-APPROVAL.md` §2); those milestone records remain `REJECTED` / `NOT COMPLETE`
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); worktree holds documentation/tracker updates plus untracked `M04.md`, `build/build C04-01.md` (0 bytes), `build/build C04-02.md` (0 bytes), `test/test_C04-01.md`, and the 2026-12-31 M03 closure artifacts
- **Governing inputs read**: see §2

---

## 0. Mandatory Precondition Check (M03 Closure)

`M04.md:13-20` makes a formal `M03` closure record a mandatory precondition and requires the plan to be labelled `DRAFT / NOT APPROVED` and not treated as authorization when that record is missing.

| Requirement | Observed state | Result |
| :--- | :--- | :---: |
| `M03` formal milestone closure record exists | `docs/10-tasks/milestones/M03/MILESTONE-CLOSURE.md` exists (untracked) | **PASS (exists only)** |
| `M03` closure decision is `COMPLETE` / approved | `MILESTONE-CLOSURE.md:7` final decision **`REJECTED`**; `:8` completion status **`NOT COMPLETE`**; `:101-102` next milestone **`NOT AUTHORIZED`** | **FAIL** |
| `M03` chapters approved | `C03-01`–`C03-05` closures all **`REJECTED`** (`MILESTONE-CLOSURE.md:34-40`) | **FAIL** |
| `M02` upstream closure approved | `M02/MILESTONE-CLOSURE.md:7-8` **`REJECTED`** / **`NOT COMPLETE`** | **FAIL** |
| `M01` schema chapters approved | `C01-01`, `C01-02`, `C01-03A` approved; `C01-03B`, `C01-03C`, `C01-04`, `C01-05` not started (`PROGRESS.md` §5) | **PARTIAL** |
| Isolated Neon database available (`BLK-M01-03`) | No isolated Neon branch; open blocker | **FAIL** |
| Migration journal | `src/db/migrations/meta/_journal.json` `entries: []` — no migration generated/applied | **FAIL** |

**Consequence**: `M04` Plan Mode was not human-authorized. This document is produced as a **draft plan only**, under the `M04.md:18` allowance ("may prepare a draft plan only if project governance explicitly permits it"), and is labelled **`DRAFT / BLOCKED — NOT APPROVED`**. It confers no authorization to implement `C04-01`, `C04-02`, or `C04-03`.

Governance condition for `M04.md:18` ("project governance explicitly permits it") is itself **unresolved**: `GOVERNANCE-RULES.md` and `PLAN-BUILD-TEST-WORKFLOW.md` define no draft-plan exception for a milestone whose predecessor is not closed. The draft is therefore prepared for **decision support only** and must be ratified or rejected by the human owner before any use.

---

## 1. Milestone Scope & Numbering

### 1.1 Requested scope (`M04.md:42`)

Classroom Management covers only approved functionality related to managing learning classes.

### 1.2 Chapter map verification

`M04.md:44-51` gives a planning baseline (`C04-01` Class CRUD, `C04-02` Student Enrollment, `C04-03` Student Management) and states it must be verified against the official roadmap and specifications.

| Baseline chapter | Verification against approved documents | Result |
| :---: | :--- | :---: |
| `C04-01` Class CRUD | Roadmap `M04` is *Design System, Role Shells & Indonesian Navigation UI* (`MILESTONE-ROADMAP.md:65-76`) — not Classroom Management. No approved `C04-*` chapter map, task breakdown, or acceptance criteria exists (`docs/10-tasks/milestones/M04/` absent). Classroom ch. coverage in the roadmap sits in `M03` (`Ch-03.2` class + code service, `Ch-03.3` enrollment flow) and `T-M03-03`/`T-M03-04`. | **UNVERIFIED — NOT IN OFFICIAL ROADMAP** |
| `C04-02` Student Enrollment | Same; enrollment endpoints already exist in code from the 2026-12-30 remediation (`src/app/api/v1/enrollments/route.ts`, `src/modules/classroom/enrollment.ts`) but are unapproved (M02/M03 chapters `REJECTED`). | **UNVERIFIED — NOT IN OFFICIAL ROADMAP** |
| `C04-03` Student Management | `AUTHORIZATION-MATRIX.md:29` mentions `POST /api/v1/classes/:classId/members/:studentId/remove` as "(roadmap)" only; not present in `API-ENDPOINT-MAP.md`; no approved specification. | **PROPOSED ONLY** |

**Finding** (`FND-M04-01`, High): the requested `M04 — Classroom Management` has **no corresponding entry in `MILESTONE-ROADMAP.md`** and no approved chapter map. The roadmap's `M04` is a different milestone. Chapter IDs are `PROPOSED`, not approved; the local milestone name and numbering correspondence must be resolved by the human owner (as an explicit decision record) before planning can be approved. This draft uses the requested identifiers `C04-01`–`C04-03` for traceability only.

Also unresolved: `PREREQUISITE-VALIDATION.md` §3 records a numbering collision for local `M03` vs roadmap `M04` that was never resolved by a recorded decision. This plan does not resolve it silently.

### 1.3 Dependencies on unapproved prior work

The classroom functionality proposed here **partly exists in the repository already**, produced by the 2026-12-30 "Fix the blockers, then build" remediation session (`PROGRESS.md` §2D), and was **never tested, code-reviewed, or approved**:

| Existing unapproved artifact | Path | Proposal status |
| :--- | :--- | :--- |
| Classroom domain services | `src/modules/classroom/{class-codes,validation,enrollment}.ts` | Treat as unapproved baseline to be adopted via `C04-02` Build only after formal `M02`/`M03` remediation disposition (§9) |
| Classroom routes | `src/app/api/v1/classes/route.ts`, `.../[classId]/codes/route.ts`, `.../[classId]/members/route.ts`, `src/app/api/v1/enrollments/route.ts` | Same |
| Registration-with-code flow | `src/app/api/v1/auth/register-student/route.ts` | Same; no `/register` UI exists |
| Teacher classes UI | `src/app/(app)/teacher/classes/page.tsx` (list only) | Same |
| RBAC/guards | `src/lib/rbac.ts`, `src/modules/auth/{session,guards,audit}.ts` | Same |
| Audit events | `src/modules/auth/audit.ts` `recordAuditEvent` — **no-op**, `audit_logs` table absent (`C01-03C`) | Blocker |

---

## 2. Inputs Read (Verified This Planning Session)

| Input | State |
| :--- | :--- |
| `AGENTS.md`, `docs/00-governance/GOVERNANCE-RULES.md`, `docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md` | Present |
| `docs/10-tasks/milestones/M03/MILESTONE-CLOSURE.md`, `C03-05-APPROVAL.md` | Present (untracked); verdicts `REJECTED` / `NOT COMPLETE` |
| `docs/10-tasks/PROGRESS.md`, `IMPLEMENTATION-LOG.md` (83 lines), `TASKS.md`, `BLOCKERS.md` | Present; worktree modifications are documentation only |
| `docs/10-tasks/MILESTONE-ROADMAP.md` | Present; requested M04 scope not represented |
| `docs/01-discovery/PRD.md` (`FR-AUTH-001`, `FR-AUTH-002`, `FR-AUTH-004`, `FR-AUTH-005`), `USER-STORIES.md` (`US-TCH-01`, `US-STD-01`), `SCOPE.md`, `TARGET-USERS.md` | Present |
| `docs/03-data/{DATA-DICTIONARY,DATABASE-CONSTRAINTS,DATABASE-DESIGN,DATA-LIFECYCLE,INDEXING-STRATEGY}.md` | Present; classroom tables and constraints defined |
| `docs/04-api/{API-SPEC,API-ENDPOINT-MAP,API-ERROR-HANDLING,AUTH-RBAC}.md` | Present; classroom endpoints §2–§3 of `API-SPEC.md` |
| `docs/05-ux/{SITEMAP,WIREFRAME-SPEC,USER-FLOW,COMPONENT-INVENTORY,DESIGN-SYSTEM}.md` | Present; `/teacher/classes`, `/register`, profile class-join |
| `docs/11-quality/{SECURITY-CHECKLIST,TEST-STRATEGY}.md` | Present |
| `docs/10-tasks/milestones/M02/AUTHORIZATION-MATRIX.md` | Present; target authz contract for classroom resource |
| Existing source: `src/db/schema/classroom.ts`, `src/modules/classroom/*`, `src/app/api/v1/**`, `src/app/(app)/teacher/classes/page.tsx`, `src/modules/analytics/queries.ts` | Present; committed in `d043b39` |
| Test tooling | `pnpm typecheck`, `pnpm test` (5 node suites), `pnpm test:ui` (vitest); **no Playwright, no axe, no lint script, no `test_C04-*` content** (`test/test_C04-01.md` content not verified this session — see §8 note) |

---

## 3. Requirements Analysis

### 3.1 Functional requirements mapped to approved specifications

| Req ID | Requirement | Source | Chapter |
| :--- | :--- | :--- | :---: |
| `REQ-M04-01` | Teacher creates a class with `name`, `subjectId`, `academicYear`; receives an initial unique class code | `FR-AUTH-001` (`PRD.md:18-25`), `API-SPEC.md:53-59`, `US-TCH-01` | `C04-01` |
| `REQ-M04-02` | Teacher lists own classes; student lists enrolled classes; admin lists all; scoped server-side | `API-SPEC.md:45-51`, `AUTH-RBAC.md:31-33`, `AUTHORIZATION-MATRIX.md:22` | `C04-01` |
| `REQ-M04-03` | Teacher views one owned class (incl. active code(s)); cross-owner denied | `AUTHORIZATION-MATRIX.md:24` (target contract), `API-ENDPOINT-MAP.md` — **no `GET /api/v1/classes/:classId` row yet** (`FND-M04-02`) | `C04-01` |
| `REQ-M04-04` | Teacher generates / regenerates / deactivates class codes (`maxUses`, `expiresAt`, `deactivatePrevious`), CSPRNG 8-char, unique | `FR-AUTH-001` AC2–3, `API-SPEC.md:61-67`, `USER-FLOW.md:21,48` | `C04-01` |
| `REQ-M04-05` | Student enrolls with a valid class code; atomic cap/collision handling; duplicate → `409` | `FR-AUTH-002` AC1–2, `API-SPEC.md:73-79`, `TEST-STRATEGY.md:16-17` | `C04-02` |
| `REQ-M04-06` | Student registration with class code (`register-student`) remains the onboarding path | `FR-AUTH-002`, `API-SPEC.md:33-39`, `USER-FLOW.md:20-25` | `C04-02` |
| `REQ-M04-07` | Teacher lists class members (`active` / `removed`, optional `status` filter) | `FR-AUTH-004`, `API-SPEC.md:81-86`, `API-ENDPOINT-MAP.md:12` | `C04-03` |
| `REQ-M04-08` | Teacher removes a member (`status = 'removed'`); no hard delete | `AUTHORIZATION-MATRIX.md:29` (marked roadmap), `DATA-LIFECYCLE.md:8` | `C04-03` |
| `REQ-M04-09` | All classroom mutations audited via `audit_logs` | `SECURITY-CHECKLIST.md` §9, `DATABASE-DESIGN.md:42` | `C04-01`–`03` |

### 3.2 Non-functional requirements

| Req ID | Requirement | Source |
| :--- | :--- | :--- |
| `NFR-M04-01` | Server-side RBAC on 100% of endpoints; 401/403/404 semantics; no client-side enforcement | `NFR-SEC-002`, `AUTH-RBAC.md:25-33` |
| `NFR-M04-02` | Input validation via Zod before domain services | `SECURITY-CHECKLIST.md` §3 |
| `NFR-M04-03` | Rate limits: code creation `30/min/user`, enrollment `10/min/user`, standard `120/min/user` | `API-SPEC.md:8-12`, `API-ENDPOINT-MAP.md:10-11` |
| `NFR-M04-04` | CSRF origin check on all state-changing endpoints | `AUTH-RBAC.md:16-19` |
| `NFR-M04-05` | User-facing copy and error messages in Indonesian | `GOVERNANCE-RULES.md:8-9` |
| `NFR-M04-06` | Atomic transactional enrollment; cap can never be exceeded under concurrency | `DATABASE-CONSTRAINTS.md:26`, `TEST-STRATEGY.md:17` |
| `NFR-M04-07` | Business logic separated from UI (module services vs route handlers) | `AGENTS.md` §11 |
| `NFR-M04-08` | TypeScript strict; documented error envelope | `API-ERROR-HANDLING.md` |

### 3.3 Requirements NOT approved (do not implement without a new decision)

| Gap | Evidence | Consequence |
| :--- | :--- | :---: |
| **No class update/delete/archive endpoint** in `API-ENDPOINT-MAP.md` or `API-SPEC.md` | endpoint map §2 lists only `GET`, `POST` classes and code creation | `C04-01` update/archive is **TBD** until an API spec amendment is approved |
| **No "delete class"** | `DATA-LIFECYCLE.md:8` mandates archive via `classes.is_active = false`; `DATABASE-CONSTRAINTS.md` `CASCADE` would destroy memberships | Archive, never delete |
| **No class capacity rule** | `class_codes.max_uses` is the only cap in the schema (`DATA-DICTIONARY.md:65`); no `classes.max_students` column | Cap applies per code only |
| **No member removal endpoint in approved docs** | present only in `AUTHORIZATION-MATRIX.md:29` marked `(roadmap)` | **Proposed decision `DEC-M04-01`** (§4) |
| **No `GET /api/v1/classes/:classId` row** in endpoint map | absent from `API-ENDPOINT-MAP.md` §2 although `AUTHORIZATION-MATRIX.md:24` describes it | **Proposed decision `DEC-M04-02`** |
| **No reactivation/re-enrollment policy** for a `removed` member using a new code | schema allows re-`INSERT` via `onConflictDoUpdate` (`enrollment.ts:66-69`), no approved rule | **Proposed decision `DEC-M04-03`** |
| **No subject management UI** to choose `subjectId` | `GET /api/v1/subjects` absent from endpoint map; `createClassSchema` requires a `subjectId` UUID | **Proposed decision `DEC-M04-04`** |
| **No `/register` page exists** | `USER-FLOW.md:22` specifies it; source has no `src/app/register` | `C04-02` UI gap (exists in roadmap `T-M03-05` scope) |
| **`audit_logs` table absent** | `C01-03C` not started; `recordAuditEvent` is a no-op (`audit.ts:52-56`) | **Blocker for `REQ-M04-09`** |

---

## 4. Proposed Decisions (require human approval)

| ID | Proposal | Rationale | If rejected |
| :---: | :--- | :--- | :--- |
| `DEC-M04-01` | Add `POST /api/v1/classes/:classId/members/:studentId/remove` (owner teacher + admin) setting `class_members.status = 'removed'`; no hard delete; membership history retained | Matches `AUTHORIZATION-MATRIX.md:29` target; satisfies retention (`DATA-LIFECYCLE.md:8`) | `C04-03` reduces to list-only and the chapter is closed as list-only |
| `DEC-M04-02` | Add `GET /api/v1/classes/:classId` (owner teacher, admin; student → own enrollment view or `403` per approved spec) | Needed for a class detail UI; contract exists only in the matrix | `C04-01` detail view reads from `GET /api/v1/classes` list |
| `DEC-M04-03` | Removing a member sets `status='removed'`; re-enrollment with a valid code reactivates the same row and increments `used_count` | Existing SQL upsert already behaves this way (`enrollment.ts:58-69`) and the unique `(class_id, student_id)` constraint requires an update not an insert | Re-enrollment would need a new membership concept not in schema |
| `DEC-M04-04` | Provide subject lookup from existing seeded `subjects` only; no new `/subjects` endpoint; UI renders seeded subjects or a read-only select | No approved subject endpoint exists; inventing one is out of scope | Class creation needs an out-of-band `subjectId` |
| `DEC-M04-05` | Keep `C04-01` CRUD bounded to Create/Read/Update-`name`/Archive(`is_active=false`); delete never offered | No approved update/delete API contract; archive matches `DATA-LIFECYCLE.md:8` | `C04-01` shrinks to Create+Read |
| `DEC-M04-06` | Treat the existing unapproved classroom code as baseline input to `C04-01`–`C04-03`, to be re-verified by chapter Test + Review, not as done | Work exists and passes unit/build checks but has never been approved (`M03` closure §3) | Existing code must be discarded or re-written, which is otherwise unnecessary |

---

## 5. Chapter Breakdown — Proposed (`C04-01` → `C04-02` → `C04-03`)

All chapters below are **proposed and unapproved**. Each depends on §9 remediation plus the signature `DEC-M04-*` decisions.

### `C04-01`: Class CRUD

- **Objective**: Teacher-owned class lifecycle (create, list, view, archive) plus class-code generation/rotation.
- **Scope**:
  - `POST /api/v1/classes` — name, subjectId, academicYear; creates class and first code in one transaction.
  - `GET /api/v1/classes` — server-side scoped (teacher/student/admin), optional `academicYear` filter.
  - `POST /api/v1/classes/:classId/codes` — create/rotate code with `maxUses`, `expiresAt`, `deactivatePrevious`.
  - `GET /api/v1/classes/:classId` — owner/admin detail (`DEC-M04-02`).
  - Update class `name` and archive via `is_active=false` — only if `DEC-M04-01`/`DEC-M04-05` approved.
  - `/teacher/classes` UI: list + detail + create form + code card (`ClassCodeCard` per `COMPONENT-INVENTORY.md:37`), copy/regenerate/deactivate confirmation (`USER-FLOW.md:48`).
- **Out of scope**: Enrollment (C04-02); member roster management (C04-03); subjects CRUD; hard delete; teacher reassignment; analytics.
- **Dependencies**: M02/M03 remediation (§9); RBAC guards; schema `classes`/`class_codes`/`subjects`; approved migration/journal.
- **Functional requirements**: `REQ-M04-01`–`04`, `REQ-M04-09`.
- **Acceptance criteria**: teacher sees only own classes; admin sees all; student sees only enrolled (active) classes; codes are CSPRNG 8-char, DB-unique, CSPRNG source, rotation deactivates prior codes; `maxUses >= 1`, `expiresAt` in the future; cross-teacher access → `403`, missing class → `404`; archive leaves memberships and codes intact; Indonesian copy; Zod validation on all inputs; no secret/class code exposed on non-owner paths (`AUTHORIZATION-MATRIX.md:26`).
- **Expected UI components**: `ClassCodeCard` (proposed), `Button`, `Card`, `Input`, `Label`, `Badge`, `Alert`, `StateFeedback`, `Dialog` (regenerate confirmation).
- **API/server-action requirements**: reuse existing `/api/v1/classes` and `/codes`; add per `DEC-M04-02`/`DEC-M04-05`. All mutating handlers call `getRequestSession` → ownership guard → `assertTrustedOrigin` → limiter → Zod → service.
- **Database requirements**: none expected — existing `classes`, `class_codes`, `class_members` cover the scope. If update/archive is approved, no schema change is needed (`is_active` exists). Migration status must be resolved first (`_journal.json` entries: `[]`).
- **Authorization requirements**: `requireRoleSession(session, ["teacher","admin"])` for create/code; `requireOwnerSession` against `classes.teacherId` loaded server-side; never trust a client `teacherId` — note `classes/route.ts:122-125` currently reads `teacherId` from the payload for admins (`FND-M04-03`).
- **Validation rules**: `createClassSchema` (`name` 3–120 — `API-SPEC.md:57` says 2–120: reconcile, `subjectId` UUID, `academicYear` 4–20), `createClassCodeSchema` (`maxUses` int 1–500, `expiresAt` ISO future, `deactivatePrevious` bool), UUID path param `classId`; duplicate class name/academicYear rule **not defined** — no uniqueness constraint exists, treat duplicates as allowed unless `DEC-M04-07` is approved.
- **Error and empty states**: `400 VALIDATION_ERROR`, `403 FORBIDDEN`, `404 NOT_FOUND`; empty state "Anda belum memiliki kelas..." + CTA (per `WIREFRAME-SPEC.md:51`); loading skeleton, error alert text from `WIREFRAME-SPEC.md:52`.
- **Testing requirements**: unit tests for `createClassSchema`/`createClassCodeSchema`, scope predicates, code generator (charset/length/uniqueness properties); route tests for role/escalation/cross-owner; regression of `GET /api/v1/classes` role scoping.
- **Documentation requirements**: API-SPEC/ENDPOINT-MAP amendment for `DEC-M04-02`/`05`; chapter implementation report, test report, code review; `PROGRESS.md`/`IMPLEMENTATION-LOG.md`.
- **Definition of Done**: all tasks complete; typecheck/tests/build pass; Test `PASS`; Code Review `APPROVED`; human approval recorded; docs updated.

### `C04-02`: Student Enrollment

- **Objective**: Student joins a class with a teacher-issued code (existing and new students), with atomic cap and duplicate handling.
- **Scope**:
  - `POST /api/v1/enrollments` (student role) — returns `{ classId, className, joinedAt }`.
  - `POST /api/v1/auth/register-student` — atomic user + membership + `used_count` transaction (existing baseline).
  - Student-facing `/register` page with code field (per `USER-FLOW.md:22`, `WIREFRAME-SPEC.md:93-102`) — only if authorized under this chapter or an explicit note that it belongs to roadmap `T-M03-05`.
  - Existing-student join entry point (profile "Gabung Kode Kelas", `WIREFRAME-SPEC.md:268`) — pull-in from roadmap `T-M04-03`; propose as C04-02 task only if approved (`DEC-M04-08` pending).
- **Out of scope**: code generation (C04-01); roster management (C04-03); invite emails; capacity beyond `max_uses`; admin-initiated enrollment.
- **Dependencies**: `C04-01` approved; `classes`, `class_codes`, `class_members`; rate limiter; `DEC-M04-03` for re-enrollment semantics.
- **Functional requirements**: `REQ-M04-05`–`06`.
- **Acceptance criteria**: invalid/expired/inactive/full (`used_count >= max_uses`) code → `400 INVALID_CLASS_CODE`; already active member → `409 CONFLICT`; enrollment and `used_count` increment in one transaction with row lock; cap never exceeded under concurrency; direct self-enrollment only (body cannot name another student); student role only; rate limit `10/min/user`; normalized uppercase/trimmed code; Indonesian error copy.
- **Expected UI components**: enrollment form, inline `Alert` errors, disabled-while-submitting button spinner ("Memverifikasi Kode Kelas..." per `WIREFRAME-SPEC.md:100`).
- **API/server-action requirements**: existing routes; move validation to Zod schemas; ensure enrollment uses the transactional `neon-serverless` client (`db.transaction`, `FOR UPDATE`).
- **Database requirements**: none; reuse tables/constraints (`UNIQUE (class_id, student_id)`, `class_codes_usage_check`).
- **Authorization requirements**: `requireRoleSession(session, ["student"])`; `studentId` always derived from session; no client-supplied `studentId`; unauthenticated → `401`.
- **Validation rules**: code trimmed/uppercased `^[A-Z0-9]{6,16}$`; reject malformed codes before DB lookup; registration fields per `registerStudentSchema`.
- **Error and empty states**: `400 INVALID_CLASS_CODE`; `409 CONFLICT` already enrolled; `409 CONFLICT` duplicate email; `429 RATE_LIMITED`; form-level inline errors.
- **Testing requirements**: role tests (teacher/admin → `403`); cap boundary + concurrency (integration, needs isolated DB); duplicate enrollment; expired/inactive/max-uses code; malformed code; normalized input; transaction rollback test.
- **Documentation requirements**: enrollment flow notes; API-SPEC consistency for `register-student` + `enrollments`; reports; trackers.
- **Definition of Done**: as C04-01 plus the concurrency test verified against the isolated DB.

### `C04-03`: Student Management

- **Objective**: Teacher roster view and membership lifecycle for a class.
- **Scope**:
  - `GET /api/v1/classes/:classId/members` with `?status=active|removed` (owner/admin only).
  - `POST /api/v1/classes/:classId/members/:studentId/remove` — `status = 'removed'` (`DEC-M04-01`).
  - `/teacher/classes/[classId]` member list view; optional remove action with confirmation.
- **Out of scope**: changing a student's account data; password reset; cross-class moves; hard delete; messaging/emailing; removing membership via code invalidation; permanent ban.
- **Dependencies**: `C04-01` (owner class reads), `C04-02` (enrollment creates members), `DEC-M04-01`, `audit_logs` for the removal audit (`C01-03C`).
- **Functional requirements**: `REQ-M04-07`–`09`.
- **Acceptance criteria**: owner teacher sees only own class members; removed members shown only when `status=removed`; remove sets `status='removed'` and leaves the row; membership `status='removed'` denies student access to that class (`requireClassMembership`); removed student keeps prior records; cross-teacher `403`/`404`; admin allowed; no student emails exposed to students.
- **Expected UI components**: member table/list, status `Badge`, `Alert` for errors, confirmation `Dialog`, `StateFeedback` when empty.
- **API/server-action requirements**: new remove endpoint per `DEC-M04-01`; existing members GET route reviewed for owner-enforcement consistency (it currently returns `404` for non-owner — align with `AUTHORIZATION-MATRIX.md` `403` expectation or record the deviation as `DEC-M04-09`).
- **Database requirements**: no schema change; `class_members.status` already supports `removed`.
- **Authorization requirements**: teacher-owner check via `requireClassOwner`; admin allowed; students denied on the teacher endpoints; a student may see only their own membership if an approved spec says so.
- **Validation rules**: UUID `classId` and `studentId`; `status` ∈ `{active, removed}`; reject removal of a non-existent membership (`404`); idempotent removal (`removed` already → `200`/`409`, must be decided — `DEC-M04-10`).
- **Error and empty states**: `403`, `404`, empty roster message ("Belum ada siswa yang terdaftar..."), success confirmation in Indonesian.
- **Testing requirements**: owner-only access; cross-class isolation; removal effect on student's `requireClassMembership`; idempotency; audit event (once `audit_logs` exists).
- **Documentation requirements**: endpoint listing, authorization matrix update, reports; trackers.
- **Definition of Done**: as C04-01 with `audit_logs` dependency resolved or explicitly waived.

---

## 6. Database and API Analysis

### 6.1 Database

- **Schema already exists** (approved `C01-03A`): `classes`, `class_codes`, `class_members` (`src/db/schema/classroom.ts`); `subjects` in `curriculum.ts`; `class_member_status` enum.
- **No schema change is required** for the proposed scope. `classes.is_active` supports archive; `class_members.status` supports removal; `class_codes` already carries `max_uses`, `used_count`, `expires_at`, `is_active`.
- **Proposed schema changes: none.** If the human owner approves a class-level capacity, an `ADD COLUMN classes.max_students` would be needed — that is **not proposed here** (`API-SPEC.md` has no capacity field; only per-code `max_uses`).
- **Migration requirements**: `src/db/migrations/meta/_journal.json` has `entries: []` — there is no generated migration, so no environment can contain these tables yet. A migration must be generated and applied to an isolated Neon branch before any live verification. This is a **prerequisite, not part of this plan** (`BLK-M01-03`).
- **Constraints relevant to acceptance**: `class_codes.code` UNIQUE; `class_codes_usage_check`; `class_members(class_id, student_id)` UNIQUE; partial index `idx_class_codes_active_code`; `idx_class_members_class(class_id, status)`.
- **Data lifecycle**: no hard delete of classes; archive via `is_active=false`; memberships retained. Deleting a class would `CASCADE` members/codes — never expose a delete that cascades.
- **Schema inconsistencies observed (documented, not fixed)**: `MODULE-MAP.md:10`/`DATA-FLOW.md:13` still reference `class_enrollments` and `/api/v1/classroom/...`; `AUTHORIZATION-MATRIX.md:66-67` already recorded the path discrepancy. Approved docs must not be edited silently.

### 6.2 API / Server Actions

| Endpoint | State | Gap |
| :--- | :---: | :--- |
| `POST /api/v1/classes` | Exists (unapproved) | `teacherId` read from payload for admin (`FND-M04-03`); `name` min length 3 vs spec 2; rate-limit key — needs review |
| `GET /api/v1/classes` | Exists (unapproved) | `student` branch lacks `orderBy`; verify no removed membership leak (it filters `status='active'`) |
| `GET /api/v1/classes/:classId` | **Missing** | `DEC-M04-02` |
| `PATCH`/`DELETE /api/v1/classes/:classId` | **Not in spec** | `DEC-M04-05` |
| `POST /api/v1/classes/:classId/codes` | Exists (unapproved) | Wizard branch is fine; ensure consistent 403/404 mapping (`requireOwnerSession` returns 403 for non-owner — check) |
| `POST /api/v1/enrollments` | Exists (unapproved) | Re-enrollment behavior `DEC-M04-03`; `GET` handler in the same file returns raw member rows and takes arbitrary `classId` — out of approved spec (`FND-M04-04`) |
| `GET /api/v1/classes/:classId/members` | Exists (unapproved) | Returns `404` for cross-owner instead of `403`; no pagination |
| `POST /api/v1/classes/:classId/members/:studentId/remove` | **Missing** | `DEC-M04-01` |
| `POST /api/v1/auth/register-student` | Exists (unapproved) | Registration order: `signUpEmail` outside the transaction, compensating `delete(users)` — must be reviewed; race between the pre-check and the lock exists |
| `GET /api/v1/subjects` | **Missing** | `DEC-M04-04` |

- **Server Actions**: none exist. Proposal: use Route Handlers as the single API surface (existing convention) rather than adding a second server-action layer; forms may call the API.

---

## 7. Security Analysis

| ID | Risk | Severity | Control |
| :---: | :--- | :---: | :--- |
| `SEC-M04-01` | IDOR on `classId`: teacher A reads/mutates teacher B's class via UUID | High | Ownership check from DB `classes.teacherId` before every read/write; `requireOwnerSession`; never trust a client `teacherId` (`FND-M04-03` must be fixed) |
| `SEC-M04-02` | Privilege escalation: student or teacher self-assigning role / accessing admin-only actions | High | `requireRoleSession` with explicit allowlists; role read from session user (DB), never a header/body claim |
| `SEC-M04-03` | Cross-class student leak: student reads members or classes they were removed from | High | Join `class_members` with `status='active'` and `studentId = session.user.id` inside the SQL predicate |
| `SEC-M04-04` | Class-code brute force | Medium | `10/min/user` on enrollment, `10/min/IP` on registration, CSPRNG 8-char alphabet (36^8 ≈ 2.8e12); invalid code must not reveal whether a code exists | 
| `SEC-M04-05` | Cap race: concurrent enrollments exceed `max_uses` | High | `SELECT ... FOR UPDATE` on the code row inside one transaction + DB check constraint |
| `SEC-M04-06` | Enumeration via error codes: distinguishing 403 vs 404 | Low–Medium | Match the approved matrix; consistent Indonesian error envelope; decide 403 vs 404 for cross-owner and document it |
| `SEC-M04-07` | CSRF on create/code/enroll/remove | Medium | `assertTrustedOrigin` on all POST/PATCH/DELETE; `SameSite=Lax`; verify CSRF exists on every new route |
| `SEC-M04-08` | Rate-limit bypass via key choice (`user.id` vs IP); in-memory limiter resets | Medium | Use the approved store interface; document the in-memory limitation (already `DEC-M02-04`) |
| `SEC-M04-09` | Mass assignment of class/member fields | Medium | Only Zod-allowed fields; never spread client JSON into `values()` |
| `SEC-M04-10` | Class code secret leakage in listings/logs | Medium | Never return codes to students; `sanitizeAuditMetadata` strips `code` keys (already present); do not render codes on non-owner responses |
| `SEC-M04-11` | Audit trail absent (`audit_logs`) | High | Blocker: `REQ-M04-09` cannot be tested until `C01-03C` exists; record a waiver or sequence `C01-03C` first |

No client-side role checks are relied upon anywhere in the proposal; all enforcement is server-side.

---

## 8. Test Plan (M04)

### 8.1 Test levels

| Level | Scope | Command/Vehicle | Status if run now |
| :--- | :--- | :--- | :---: |
| Unit | Zod schemas, code generator properties, scope predicates, status validation | `pnpm test` (node test runner) | Would be `NOT RUN` until chapters are built |
| Integration (DB) | Enrollment atomicity, cap race, unique conflict → `409`, ownership queries | Needs isolated Neon branch + migration | **BLOCKED** (`BLK-M01-03`, `_journal.json` empty) |
| Authorization | Role matrix for each endpoint; cross-owner; cross-class; self-only enrollment | node/DB integration | **BLOCKED** until DB exists |
| API route | Status codes, envelope, CSRF, rate limits | route handler invocation tests | **BLOCKED** partly (limiter present; session needs DB) |
| UI | Rendering of `/teacher/classes`, empty/loading/error, form submit | vitest + Testing Library; Playwright absent | **BLOCKED** (no Playwright) |
| Accessibility | Landmarks, labels, focus, contrast, `role="alert"` | axe absent | **BLOCKED** |
| Regression | Existing `pnpm test` suites (31 tests), `pnpm test:ui` (2), `pnpm build` | runnable | **PASS** (baseline only) |

### 8.2 Required scenarios (proposed IDs — not yet executed)

| ID | Scenario | Expected |
| :---: | :--- | :--- |
| `T-M04-01` | Teacher creates a class with valid payload | `201`; class persisted with `teacherId = session.user.id`; initial code returned |
| `T-M04-02` | Teacher creates class with another `teacherId` in the body | Field ignored/rejected; ownership remains the session user |
| `T-M04-03` | Student calls create-class or create-code | `403 FORBIDDEN` |
| `T-M04-04` | Teacher A reads/mutates Teacher B's class (id, codes, members) | `403` (or approved 404 equivalent) |
| `T-M04-05` | Cross-role `GET /api/v1/classes` scoping | Teacher: own only; Student: active-enrolled only; Admin: all |
| `T-M04-06` | Code generation properties | 8 chars, `^[A-Z0-9]{8}$`, unique, CSPRNG source |
| `T-M04-07` | Code rotation with `deactivatePrevious=true` | Previous codes `is_active=false`; new code usable |
| `T-M04-08` | `maxUses` / `expiresAt` validation | Future expiry only; `maxUses >= 1`; invalid → `400` |
| `T-M04-09` | Enrollment success | `201`; `class_members` row active; `used_count` +1 in same transaction |
| `T-M04-10` | Invalid / expired / inactive / max-uses code | `400 INVALID_CLASS_CODE`; no membership; no count change |
| `T-M04-11` | Duplicate active enrollment | `409 CONFLICT`; count unchanged |
| `T-M04-12` | Re-enrollment after removal | Per `DEC-M04-03` (proposed: reactivate same row) |
| `T-M04-13` | Concurrent enrollment at `max_uses=1` | Exactly one succeeds; cap never exceeded |
| `T-M04-14` | Teacher enrolls via `POST /api/v1/enrollments` | `403` |
| `T-M04-15` | `studentId` supplied in the body is ignored | Denied or ignored; only self enrolls |
| `T-M04-16` | Unauthenticated access to any classroom endpoint | `401 UNAUTHORIZED` |
| `T-M04-17` | Inactive/suspended user | `403 FORBIDDEN` |
| `T-M04-18` | Missing or invalid `Origin` on mutations | `403 FORBIDDEN` |
| `T-M04-19` | Rate limits for code creation and enrollment | `429 RATE_LIMITED` per spec tiers |
| `T-M04-20` | Members list owner-only; `status` filter | Active only by default; `removed` listed on request |
| `T-M04-21` | Remove member (if `DEC-M04-01`) | `status='removed'`; row retained; student loses class access |
| `T-M04-22` | Removed student re-reads the class/members | Denied (`403`/`404`) |
| `T-M04-23` | Audit event emitted for create/code/enroll/remove | Row in `audit_logs` (BLOCKED until `C01-03C`) |
| `T-M04-24` | Regressions: `pnpm test`, `pnpm test:ui`, `pnpm typecheck`, `pnpm build` | All pass |

`test/test_C04-01.md` exists untracked (not read this session) and `test/test_C04-02.md` is absent — chapter test prompts are not part of the approved plan.

---

## 9. Implementation Sequence & Entry Prerequisites

### 9.1 Preconditions before any `M04` Build (in order)

1. `M02` disposition: record Test/Code Review/approval for the committed 2026-12-30 remediation work, or an explicit human waiver; re-run `M02` closure.
2. `M03` disposition: close the `C03-01`–`C03-05` chain or waive; record why `M03` remains `NOT COMPLETE` yet `M04` may proceed (explicit human decision, no assumed approval).
3. Record the numbering decision (requested `M04 — Classroom Management` vs roadmap `M04`); confirm chapter IDs `C04-01`–`C04-03`.
4. Approve `DEC-M04-01`–`DEC-M04-06` (and `DEC-M04-07`–`DEC-M04-10` as raised).
5. Provide isolated Neon branch (`BLK-M01-03`) and apply a generated migration (`_journal.json` empty today).
6. Decide `audit_logs` (`C01-03C`): implement it, or waive `REQ-M04-09` for `M04`.
7. Approve `M04-IMPLEMENTATION-PLAN.md`, `M04-CHAPTER-MAP.md`, `M04-TASK-BREAKDOWN.md`, `M04-TEST-PLAN.md`, `M04-ACCEPTANCE-CRITERIA.md`, `M04-DEPENDENCY-AND-RISK-REGISTER.md` and authorize `C04-01` Build Mode.

### 9.2 Dependency-aware order

1. **`C04-01` Class CRUD** — foundation: class ownership and class codes are prerequisites for enrollment.
2. **`C04-02` Student Enrollment** — consumes `classes`/`class_codes` produced by `C04-01`; cannot be tested without a class and a usable code.
3. **`C04-03` Student Management** — consumes memberships created by `C04-02`; requires `C04-01` ownership reads and `DEC-M04-01`.

Rationale: each chapter's acceptance tests need rows produced by its predecessor (a code needs a class; a roster needs a member; removal needs a member). Chapters are sequential per `PLAN-BUILD-TEST-WORKFLOW.md`; no bundling.

---

## 10. Documentation Plan (this planning session)

| Artifact | Action |
| :--- | :--- |
| `docs/10-tasks/milestones/M04/M04-IMPLEMENTATION-PLAN.md` | Created (this file) — `DRAFT / BLOCKED — NOT APPROVED` |
| `docs/10-tasks/milestones/M04/M04-CHAPTER-MAP.md` | Created — proposed chapter map |
| `docs/10-tasks/milestones/M04/M04-TASK-BREAKDOWN.md` | Created — proposed tasks |
| `docs/10-tasks/milestones/M04/M04-ACCEPTANCE-CRITERIA.md` | Created — proposed criteria |
| `docs/10-tasks/milestones/M04/M04-TEST-PLAN.md` | Created — proposed test plan |
| `docs/10-tasks/milestones/M04/M04-DEPENDENCY-AND-RISK-REGISTER.md` | Created — dependencies, decisions, risks |
| `docs/04-api/API-SPEC.md`, `API-ENDPOINT-MAP.md` | **Not modified** — amendments proposed as `DEC-M04-01`/`02`/`05`; only after approval |
| `docs/10-tasks/PROGRESS.md`, `IMPLEMENTATION-LOG.md`, `TASKS.md`, `BLOCKERS.md` | Planned: append a plan-record row noting `DRAFT` plan created, no approval granted and no status change |
| `docs/03-data/*` | **Not modified** — no schema change proposed |
| `docs/11-quality/*` | **Not modified** — test plan and security checklist updates proposed in the `M04` artifacts; upstream checklists untouched |

Approved documents under `docs/01-discovery/`–`docs/12-deployment/` are not overwritten.

---

## 11. Final Report — `M04` Scope Summary

- **Plan status**: **`DRAFT / BLOCKED — NOT APPROVED`**
- **Scope summary**: requested `M04 — Classroom Management` (create/view/update/archive class, class-code lifecycle, student enrollment by code, class roster and membership removal).
- **Chapter map**: `PROPOSED` `C04-01` → `C04-02` → `C04-03`; **not verified against the official roadmap** — the roadmap has no `M04 — Classroom Management` (`FND-M04-01`).
- **Chapter dependencies**: `C04-01` ← M03/M02 remediation, RBAC guards, migration; `C04-02` ← `C04-01`; `C04-03` ← `C04-01` + `C04-02`.
- **Major implementation decisions (proposed, unapproved)**: `DEC-M04-01` remove endpoint (`status='removed'`); `DEC-M04-02` class detail endpoint; `DEC-M04-03` re-enrollment reactivates the same row; `DEC-M04-04` subjects read from seeded data; `DEC-M04-05` no hard delete, archive only; `DEC-M04-06` existing unapproved code adopted as baseline input to be re-verified.
- **Database and API impact**: no schema change proposed; migration must exist before verification; API additions proposed only via `DEC-M04-01`/`02`/`05`; existing classroom routes require review fixes (`FND-M04-03`, `FND-M04-04`).
- **Security risks**: IDOR on `classId`, client-supplied `teacherId` (`FND-M04-03`), cross-class student leakage, cap race, code brute force, missing audit trail (`audit_logs`).
- **Testing strategy**: unit (Zod/generator/scope) + DB integration (atomicity, cap race, isolation) + route/authorization tests + UI/a11y once Playwright/axe exist; live DB blocked by `BLK-M01-03` and an empty migration journal.
- **Unresolved decisions**: numbering/roadmap correspondence; draft-plan governance exception; chapter IDs; `DEC-M04-01`–`DEC-M04-10`; class capacity; duplicate class name; removal idempotency; 403 vs 404 for cross-owner; `audit_logs` waiver; who owns RCA of the unapproved code baseline.
- **Human approval gates required**: (1) accept/reject the `REJECTED` `M03` closure decision; (2) explicit authorization for `M04` Plan Mode; (3) numbering decision; (4) approval of this plan set; (5) chapter-by-chapter Build authorization with the canonical flow unchanged (Build → Test → Code Review → Docs → Human approval → next chapter). **No chapter or milestone is marked COMPLETE; no approval record is fabricated.**
- **Recommended next step**: human owner decides `M03`/`M02` remediation and numbering; if the draft is to proceed, approve `DEC-M04-*` and re-run this plan against an approved roadmap entry before authorizing `C04-01` Build Mode.

**STOP.** No implementation, migration, data modification, or Build Mode action is taken. Awaiting explicit human approval.
