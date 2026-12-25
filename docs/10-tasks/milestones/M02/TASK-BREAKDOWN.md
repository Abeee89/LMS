# Milestone M02 Task Breakdown

> **Status**: Planning only — no tasks executed. Task IDs follow `T-C02-<chapter>-<sequence>`. One chapter per Build session after explicit human approval.

## 1. Granular Task List

| Task ID | Chapter | Task Description | Depends On | Human Approval? | Target Files |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `T-C02-01-01` | `C02-01` | Map Better Auth models (`user`, `session`, `account`, `verification`) to existing `users`/`sessions`; field-mapping table. | Plan approval; `DEC-M01-02` awareness | No | `C02-01-IMPLEMENTATION-REPORT.md` |
| `T-C02-01-02` | `C02-01` | Assess driver/transaction compatibility (`neon-http` vs `neon-serverless`/`pg`) for Better Auth adapter; recommend option. | `T-C02-01-01` | No | `C02-01-IMPLEMENTATION-REPORT.md` |
| `T-C02-01-03` | `C02-01` | Draft `ADR-006` (Better Auth schema + driver compatibility) and data-dictionary addendum request for `accounts`/`verifications`. | `T-C02-01-01`, `T-C02-01-02` | **Yes** (ADR approval) | `docs/02-architecture/adr/ADR-006-*.md` |
| `T-C02-01-04` | `C02-01` | Verify no unauthorized source/schema change; run typecheck; verify `.env.example` placeholders only. | `T-C02-01-03` | No | `C02-01-TEST-REPORT.md` |
| `T-C02-02-01` | `C02-02` | Install approved auth/framework dependencies per approved ADR-006 and `DEC-M02-02`. | `C02-01` ADR approved | **Yes** (dependency install) | `package.json`, `pnpm-lock.yaml` |
| `T-C02-02-02` | `C02-02` | Extend `src/lib/env.ts` with auth env schema (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `APP_ORIGIN`) and `.env.example` placeholders. | `T-C02-02-01` | No | `src/lib/env.ts`, `.env.example` |
| `T-C02-02-03` | `C02-02` | Configure Better Auth instance (`src/lib/auth.ts`) with approved adapter/driver and cookie/CSRF settings. | `T-C02-02-02` | No | `src/lib/auth.ts` |
| `T-C02-02-04` | `C02-02` | Add auth handler route and verify handler/config resolution. | `T-C02-02-03` | No | `src/app/api/auth/[...all]/route.ts` |
| `T-C02-03-01` | `C02-03` | Implement `getServerSession()` verifying session row + `users.status === 'active'`. | `C02-02` | No | `src/modules/auth/session.ts` |
| `T-C02-03-02` | `C02-03` | Implement student registration service + `POST /api/v1/auth/register-student` (atomic user + enrollment). | `T-C02-03-01`; class-code validator contract | No | `src/modules/auth/register-student.ts`, route |
| `T-C02-03-03` | `C02-03` | Wire credential login/logout via Better Auth; session revocation helper on deactivation. | `T-C02-03-01` | No | `src/modules/auth/*` |
| `T-C02-03-04` | `C02-03` | Implement teacher/admin provisioning strategy per `DEC-M02-05` approval. | `DEC-M02-05` | **Yes** (provisioning decision) | `src/modules/auth/provisioning.ts` |
| `T-C02-04-01` | `C02-04` | Implement `requireRole(session, roles)` and active-user guard. | `C02-03` | No | `src/lib/rbac.ts` |
| `T-C02-04-02` | `C02-04` | Implement ownership/class-isolation helpers (`classes.teacher_id`, active `class_members`). | `T-C02-04-01` | No | `src/lib/rbac.ts` |
| `T-C02-04-03` | `C02-04` | Add typed unauthorized/forbidden errors and server guard wrapper for routes/Server Actions. | `T-C02-04-02` | No | `src/modules/auth/guards.ts` |
| `T-C02-04-04` | `C02-04` | Add table-driven RBAC/ownership/isolation tests. | `T-C02-04-03` | No | `test/rbac.test.mjs` |
| `T-C02-05-01` | `C02-05` | Implement CSPRNG class-code generator + validator (8-char uppercase alphanumeric, collision retry). | `C02-04` | No | `src/modules/classroom/class-codes.ts` |
| `T-C02-05-02` | `C02-05` | Implement `POST /api/v1/classes` and `POST /api/v1/classes/:classId/codes` (expiry, maxUses, rotation). | `T-C02-05-01` | No | `src/app/api/v1/classes/...` |
| `T-C02-05-03` | `C02-05` | Implement atomic enrollment service + `POST /api/v1/enrollments` (cap/expiry/duplicate handling). | `T-C02-05-01` | No | `src/modules/classroom/enrollment.ts`, route |
| `T-C02-05-04` | `C02-05` | Implement scoped `GET /api/v1/classes` and `GET /api/v1/classes/:classId/members`. | `T-C02-05-02` | No | API routes |
| `T-C02-06-01` | `C02-06` | Implement rate limiter (`10/min/IP` auth, `30/min/user` codes, `10/min/user` enrollment) per `DEC-M02-04`. | `C02-05`; `DEC-M02-04` | No | `src/lib/rate-limit.ts` |
| `T-C02-06-02` | `C02-06` | Implement CSRF `Origin`/`Referer` allowlist check and wire on state-changing auth routes. | `C02-02` | No | `src/lib/csrf.ts` |
| `T-C02-06-03` | `C02-06` | Implement audit log writer for auth/class-code/admin events (requires `audit_logs` from `C01-03C`). | `C02-05`; `C01-03C` | No | `src/modules/auth/audit.ts` |
| `T-C02-06-04` | `C02-06` | Execute full M02 test plan; security review; milestone validation report. | `T-C02-06-01`..`03` | **Yes** (milestone closure) | test/review/validation reports |

## 2. Minimum Context Pack per Chapter

| Chapter | Minimum Files to Read |
| :---: | :--- |
| `C02-01` | `AGENTS.md`, `M02/IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `ADR-003`, `ERD.md`, `DATA-DICTIONARY.md` §2, `DATABASE-CONSTRAINTS.md`, `src/db/schema/identity.ts`, `classroom.ts`, `src/db/index.ts`, `src/lib/env.ts`, `package.json` |
| `C02-02` | `AGENTS.md`, approved ADR-006, `API-SPEC.md` §1, `AUTH-RBAC.md` §1–§2, `ENVIRONMENT-VARIABLES.md`, `src/lib/env.ts`, `.env.example`, `src/db/index.ts` |
| `C02-03` | `AGENTS.md`, `API-SPEC.md` §1, `AUTH-RBAC.md` §1–§2, `API-ERROR-HANDLING.md`, `DATA-DICTIONARY.md` §2, `src/db/schema/identity.ts`, `classroom.ts`, `SECURITY-CHECKLIST.md` §1–§3 |
| `C02-04` | `AGENTS.md`, `AUTHORIZATION-MATRIX.md`, `AUTH-RBAC.md` §3, `SECURITY-CHECKLIST.md` §1/§8, `src/db/schema/classroom.ts`, `API-ERROR-HANDLING.md` |
| `C02-05` | `AGENTS.md`, `API-SPEC.md` §2–§3, `PRD.md` `FR-AUTH-001`/`002`, `DATABASE-CONSTRAINTS.md`, `INDEXING-STRATEGY.md`, `src/db/schema/classroom.ts`, `AUTHORIZATION-MATRIX.md` |
| `C02-06` | `AGENTS.md`, `SECURITY-CHECKLIST.md`, `API-SPEC.md` rate-limit tiers, `TEST-STRATEGY.md` §A–§B, `TEST-PLAN.md`, `SECURITY-PLAN.md`, `ENVIRONMENT-VARIABLES.md` |

## 3. Decision & Blocker Gates Before Specific Tasks

- `BLK-M02-01`/`BLK-M02-02` (M01 closure and remaining M01 chapters) resolved or explicitly waived before any M02 Build task.
- `DEC-M02-01` milestone identity/renumbering approved before Build to avoid task-ID collision with roadmap `T-M02-*` (schema) and `T-M03-*` (auth).
- `DEC-M02-02` (Next.js/React/test/lint baseline absent) approved before `T-C02-02-01` or any route handler task.
- `DEC-M02-03` (`ADR-006` Better Auth schema/driver compatibility) approved before install or schema edits.
- `DEC-M02-04` (rate-limit store) approved before `T-C02-06-01`.
- `DEC-M02-05` (teacher/admin provisioning) approved before `T-C02-03-04`.
- `DEC-M01-02` (`accounts`/`verifications`) resolved or excluded before `C02-02` writes auth persistence.
- `BLK-M01-03` (isolated Neon DB) resolved or waived in writing before live DB tests (`T-C02-03-*`, `C02-05` DB tests).

## 4. Execution Rules

- One chapter per Build session; do not bundle chapters.
- Per chapter: Plan (approved) → Build → Human Approval → Test → Human Approval → Code Review → Human Approval → Docs update → next chapter.
- Never run migrations, seeds, or auth tests against production.
- Record actual outcomes as `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, or `DEFERRED`; never claim unexecuted tests passed.
- Do not silently change approved architecture, schema, or docs under `docs/01-discovery/`–`docs/12-deployment/`.
- Stop affected work on unresolved ambiguity and request human approval.
