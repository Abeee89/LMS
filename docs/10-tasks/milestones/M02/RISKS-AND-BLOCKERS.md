# Milestone M02 Risks, Blockers & Unresolved Decisions

> **Status**: Planning only. No decision or blocker below is resolved unless explicitly marked. `M02` Build Mode MUST NOT start until entry gates in [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) §2 are approved or waived.

## 1. Unresolved Decisions Requiring Human Sign-Off

| ID | Decision / Open Question | Evidence & Options | Impact / Gate |
| :---: | :--- | :--- | :--- |
| **`DEC-M02-01`** | **Milestone identity & renumbering** | Approved `MILESTONE-ROADMAP.md` defines `M02` as *Database Schema, Drizzle ORM, pgvector & Seed Pipeline* and `M03` as *Authentication, Server-Side RBAC & Class-Code Enrollment*. Requested `M01 — Database Foundation` absorbed roadmap `M01`/`M02`; requested `M02 — Authentication and Authorization Foundation` corresponds to roadmap `M03`. Options: (A) record renumbering (M02 auth = roadmap M03) in roadmap/trackers, or (B) keep roadmap numbering and re-label this plan `M03`. | Blocks all M02 Build/task IDs (`T-M02-*` collision with schema tasks in `TASKS.md:14-16`). |
| **`DEC-M02-02`** | **Framework/tooling baseline for auth routes** | `package.json` has only `@neondatabase/serverless`, `drizzle-orm`, `zod`, `drizzle-kit`, `typescript`; `next`, `react`, `better-auth`, `vitest`/`playwright`/eslint are not installed; `src/app/` does not exist; `tsconfig.json` has no `jsx`/Next plugin. Options: (A) approve installing Next.js App Router + approved test/lint baseline as prerequisite, or (B) scope `C02-02`–`C02-03` to framework-neutral services and defer route handlers/UI to a later approval. | Blocks `C02-02` route handler and `C02-03` API implementation, E2E/cookie tests. |
| **`DEC-M02-03`** | **Better Auth schema & driver compatibility** | `USER` table uses `users` with `password_hash`, `role`, `status`; session table uses `sessions.token`; Better Auth native models expect `user`/`session`/`account`/`verification` tables. `accounts`/`verifications` are not defined (`DEC-M01-02`). `src/db/index.ts` uses `drizzle-orm/neon-http` which does not support interactive transactions (needed for atomic registration/enrollment and Better Auth adapter). Options: ADR-006 decides (A) map fields via adapter configuration + switch auth DB driver to transaction-capable `neon-serverless`/`pg`, or (B) approve a data-dictionary addendum adding Better Auth tables. Do not invent definitions. | Blocks `C02-02` install/config and `C02-03` atomic registration; gated by `C02-01`. |
| **`DEC-M02-04`** | **Rate-limit store** | `API-SPEC.md` recommends Upstash Redis in production with in-memory sliding-window local fallback; `UPSTASH_REDIS_REST_URL`/`TOKEN` in `ENVIRONMENT-VARIABLES.md`; no dependency or env validation exists. Options: (A) in-memory limiter for M02 with interface for Redis later, or (B) install/configure Upstash now. | Blocks `T-C02-06-01`; production behavior unverified without credentials. |
| **`DEC-M02-05`** | **Teacher/Admin provisioning & first-admin bootstrap** | PRD `FR-AUTH-005`: Admin creates teacher accounts (no class code); Admin user management is roadmap `M03 Ch-03.4`; `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` in `ENVIRONMENT-VARIABLES.md` are bootstrap vars for `C01-05` seed. Options: (A) admin-created users via authenticated admin API + seed bootstrap admin, or (B) bootstrap script; specify which runs in M02 vs defer. | Blocks `T-C02-03-04`; admin API endpoint design. |
| **`DEC-M01-02`** | **`accounts`/`verifications` definitions** | Still open from M01: `DATA-DICTIONARY.md`/`ERD.md` do not define Better Auth's `accounts`/`verifications`. Options: authorized data-dictionary addendum with exact columns/constraints, or exclude and document adapter workaround. | Blocks `C02-01` ADR decision and `C02-02` schema work; do not invent columns. |

## 2. Blockers

| ID | Blocker | Severity | Impact | Required Action / Mitigation |
| :---: | :--- | :---: | :--- | :--- |
| **`BLK-M02-01`** | **M01 not formally closed** | High | All M02 Build. `PROGRESS.md:27` records `M01` In Progress (3/7 chapters approved); no `M01-MILESTONE-VALIDATION-REPORT.md`/closure report exists. | Complete M01 chapters and validation/closure, or record an explicit human waiver before M02 Build. |
| **`BLK-M02-02`** | **M01 remaining chapters not implemented** | High | Schema gaps for M02 (`C01-03B`/`C`, `C01-04` migration REJECTED, `C01-05`). `C01-03C` provides `audit_logs`; `C01-04` provides applied migrations. | Complete or explicitly waive with documented scope for `C02-06` audit writer. |
| **`BLK-M01-01`** | **M00 closure withheld** | High | All M01/M02 Build; M00 `PARTIAL` in `M00/MILESTONE-CLOSURE.md`. | Close M00 or record explicit waiver. |
| **`BLK-M01-03`** | **Isolated Neon test DB unavailable** | High | Live DB tests for registration, session, RBAC isolation, class-code atomicity (`T-M02-06`–`17`, `22`) cannot run. | Provide isolated dev/test Neon branch/credentials or approve `BLOCKED` acceptance in writing. |
| **`BLK-01`** | **School validation deferred** | High (content/later) | Seed/curriculum lock; not M02 auth foundation if markers preserved. | Preserve `[REQUIRING SCHOOL VALIDATION]`; not an M02 auth blocker. |

## 3. Risks

| ID | Risk | Severity | Mitigation |
| :---: | :--- | :---: | :--- |
| `RSK-M02-01` | Invented Better Auth tables/columns drift from approved data dictionary | High | Enforce `ADR-006` + authorized addendum; block `DEC-M01-02`/`DEC-M02-03`; no code before approval. |
| `RSK-M02-02` | `drizzle-orm/neon-http` cannot run transactions, breaking atomic registration/enrollment and Better Auth adapter | High | ADR-006 driver decision; use transaction-capable driver for auth paths; test rollback on isolated branch. |
| `RSK-M02-03` | Session/token/secret leakage via logs, errors, or client bundle | High | Server-only env; never log passwords/tokens/secrets; secret-exposure tests; code review. |
| `RSK-M02-04` | Class-code brute force or guessing | High | CSPRNG 8-char code (~40 bits), `10/min/IP` limiter on register/enroll, short expiry/rotation, audit logging. |
| `RSK-M02-05` | Race condition exceeding `max_uses` or duplicate enrollments | High | Single transaction with row lock (`FOR UPDATE`) / atomic update; DB check + unique constraints; concurrent test. |
| `RSK-M02-06` | Client-only authorization or missing guard on a route | High | Central server `requireRole` + ownership wrapper; route audit checklist; table-driven tests. |
| `RSK-M02-07` | Cross-teacher data access / IDOR | High | Ownership enforcement in queries (`teacher_id = session.user.id`), not post-filter; isolation tests. |
| `RSK-M02-08` | Account enumeration via login/registration responses | Medium | Generic credential error; registration handles duplicate email consistently per spec (`409` vs generic) per approved API; document tradeoff. |
| `RSK-M02-09` | Cookie misconfiguration (missing `Secure` in prod / `SameSite` / `HttpOnly`) | High | Verified config and tests; environment-aware `Secure`. |
| `RSK-M02-10` | Missing Next.js/framework baseline causes route code that cannot run or typecheck | Medium | Resolve `DEC-M02-02`; TypeScript strict includes; verify handler compile and runtime test. |
| `RSK-M02-11` | Rate limiter missing/ineffective in serverless deployment | Medium | Interface-based limiter with Redis option; fail-safe behavior; document `DEC-M02-04`. |
| `RSK-M02-12` | Stale `MODULE-MAP.md` names (`class_enrollments` etc.) cause wrong table usage | Medium | Use approved `class_members` schema; record authorized doc reconciliation separately. |
| `RSK-M02-13` | Scope creep into UI/assessment/AI in auth chapters | Medium | Enforce out-of-scope lists; one chapter per Build session. |
| `RSK-M02-14` | Unapproved dependency added for auth | Medium | Dependency install is a human-approved task (`T-C02-02-01`); review lockfile diff. |

## 4. Approval Gate Summary

Before any M02 Build session, the human owner must explicitly record:

1. Disposition of `BLK-M02-01`/`BLK-M02-02` (M01 closure/remaining chapters) and `BLK-M01-01` (M00 gate).
2. Approval of `DEC-M02-01` (milestone identity/renumbering).
3. Approval of `DEC-M02-02` (framework/tooling baseline) and `DEC-M02-03` (`ADR-006` Better Auth schema/driver compatibility) and `DEC-M01-02` (`accounts`/`verifications`).
4. Approval of `DEC-M02-04` (rate-limit store) and `DEC-M02-05` (provisioning).
5. Confirmation of isolated dev/test Neon access (`BLK-M01-03`) or explicit approved waiver for blocked live tests.
6. Approval to start **one** named chapter only (`C02-01` first), following [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) and [CHAPTER-MAP.md](./CHAPTER-MAP.md).
