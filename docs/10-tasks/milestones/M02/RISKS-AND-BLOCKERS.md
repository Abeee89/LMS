# Milestone M02 Risks, Blockers & Unresolved Decisions

> **Status (2026-12-27)**: Human-owner approvals/waivers recorded in §4. `C02-02` Build Mode implemented within approved scope; Test Mode pending human approval. `C02-03` Test Mode executed 2026-12-27 — **FAIL** (`C02-03-TEST-REPORT.md`); `C02-03` Code Review 2026-12-27 — **REJECTED** (`C02-03-CODE-REVIEW.md`; implementation/report absent, entry gate blocked Build). `C02-04` Build Mode entry check 2026-12-27 — **BLOCKED** (`C02-03` not formally approved). `C02-05` not started. `BLK-M01-03` remains open and live-DB tests remain `BLOCKED`.

## 1. Decisions (Disposition Recorded 2026-12-27)

| ID | Decision / Open Question | Evidence & Options | Disposition / Gate |
| :---: | :--- | :--- | :--- |
| **`DEC-M02-01`** | **Milestone identity & renumbering** | Approved `MILESTONE-ROADMAP.md` defines `M02` as *Database Schema, Drizzle ORM, pgvector & Seed Pipeline* and `M03` as *Authentication, Server-Side RBAC & Class-Code Enrollment*. Requested `M01 — Database Foundation` absorbed roadmap `M01`/`M02`; requested `M02 — Authentication and Authorization Foundation` corresponds to roadmap `M03`. | **RESOLVED 2026-12-27 — human owner selected renumber**: M02 auth corresponds to roadmap `M03`; recorded in `MILESTONE-ROADMAP.md` and `TASKS.md`. |
| **`DEC-M02-02`** | **Framework/tooling baseline for auth routes** | `package.json` was database-only; `next`/`react`/Better Auth were absent; `src/app/` did not exist. Options: Next.js App Router + React baseline or defer route handlers. | **RESOLVED 2026-12-27 — human owner selected Next.js App Router/React baseline**; installed for `C02-02`. |
| **`DEC-M02-03`** | **Better Auth schema & driver compatibility** | `accounts`/`verifications` were undefined (`DEC-M01-02`); `src/db/index.ts` uses non-transactional `neon-http`; `users.password_hash NOT NULL` conflicts with Better Auth credential storage. | **RESOLVED 2026-12-27 — `ADR-006` Accepted**: Better Auth + `@better-auth/drizzle-adapter`, `drizzle-orm/neon-serverless` + `Pool`, `transaction: true`, schema addendum implemented in Drizzle. |
| **`DEC-M02-04`** | **Rate-limit store** | `API-SPEC.md` recommends Upstash Redis in production with in-memory fallback; no dependency exists. Options: in-memory behind a store-agnostic interface or Upstash now. | **RESOLVED 2026-12-27 — human owner selected in-memory store behind an interface**; implementation is `C02-06` scope. |
| **`DEC-M02-05`** | **Teacher/Admin provisioning & first-admin bootstrap** | PRD `FR-AUTH-005` requires Admin-created teachers; bootstrap mechanism was undefined. Options: admin-authenticated provisioning API + seed bootstrap admin or script. | **RESOLVED 2026-12-27 — human owner selected admin-authenticated provisioning API + seed bootstrap admin**; implementation is `C02-03` scope. |
| **`DEC-M01-02`** | **`accounts`/`verifications` definitions** | `DATA-DICTIONARY.md`/`ERD.md` define only `users` and `sessions`. | **RESOLVED 2026-12-27 — `ADR-006` addendum accepted**: `accounts`, `verifications`, `sessions.updated_at`, nullable `users.image`, removal of `users.password_hash` from Drizzle model. |

## 2. Blockers

| ID | Blocker | Severity | State / Impact | Required Action / Mitigation |
| :---: | :--- | :---: | :--- | :--- |
| **`BLK-M02-01`** | **M01 not formally closed** | High | **WAIVED for M02 scope 2026-12-27**; M01 remains `In Progress`, closure record absent. | Human-owner waiver recorded; M01 closure not fabricated. |
| **`BLK-M02-02`** | **M01 remaining chapters not implemented** | High | **WAIVED for M02 scope 2026-12-27** with recorded scope; `C01-03B`/`C`, `C01-04`, `C01-05` remain Not Started. | Human-owner waiver recorded; later M02 work (`C02-06` audit logging / migrations) must not assume completion. |
| **`BLK-M01-01`** | **M00 closure withheld** | High | **WAIVED for M02 scope 2026-12-27**; M00 remains `PARTIAL`. | Human-owner waiver recorded; M00 closure not fabricated. |
| **`BLK-M01-03`** | **Isolated Neon test DB unavailable** | High | **OPEN** — live DB/auth/migration tests remain `BLOCKED`. | Provide isolated dev/test Neon credentials; do not claim live DB verification. |
| **`BLK-01`** | **School validation deferred** | High (content/later) | Open; not an M02 auth blocker while `[REQUIRING SCHOOL VALIDATION]` markers remain. | Preserve markers; require school validation before launch. |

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

## 4. Approval Gate Summary & Human Decision Record

| Date | Record | Disposition |
| :--- | :--- | :--- |
| 2026-12-27 | Human-owner form response (M02 gate resolution) | `milestone_identity: renumber`; `gate_waivers: waive_closure`; `adr006: accept`; `framework: nextjs`; `rate_limit: memory`; `provisioning: admin_api`. |
| 2026-12-27 | `DEC-M02-01` | **RESOLVED** — M02 auth corresponds to roadmap `M03`; task IDs remain M02 auth IDs per recorded renumbering. |
| 2026-12-27 | `BLK-M02-01`, `BLK-M02-02`, `BLK-M01-01` | **WAIVED for M02 scope** — closure/remaining M01 chapters are not fabricated; scope limit recorded. |
| 2026-12-27 | `DEC-M01-02`, `DEC-M02-03`, `ADR-006` | **RESOLVED/ACCEPTED** — Better Auth + Drizzle adapter + request-scoped `neon-serverless` `Pool` + approved schema addendum. |
| 2026-12-27 | `DEC-M02-02` | **RESOLVED** — Next.js App Router + React baseline. |
| 2026-12-27 | `DEC-M02-04` | **RESOLVED** — in-memory limiter behind a store-agnostic interface; implementation in `C02-06`. |
| 2026-12-27 | `DEC-M02-05` | **RESOLVED** — admin-authenticated provisioning API + seed bootstrap admin; implementation in `C02-03`. |
| 2026-12-27 | `BLK-M01-03` | **OPEN** — no isolated Neon credentials; live DB tests remain `BLOCKED`. |
| 2026-12-27 | `C02-02` Build Mode | Authorized and implemented within scope; Test Mode awaiting explicit human approval. |
| 2026-12-27 | `C02-03` Build Mode entry check | **BLOCKED at entry gate** — human commit `e511898` ("build M02 C03 Start") committed `C02-02` Build changes and `build/build C02-03.md`, but no post-Build `C02-02` Test Mode or Code Review approval is recorded (`C02-02-TEST-REPORT.md` and `C02-02-CODE-REVIEW.md` remain the pre-Build FAIL/REJECTED reports; `PROGRESS.md` §2B still says Test Mode pending human approval and `C02-03` not authorized; line 59 above states these approvals do not authorize `C02-03`). No `C02-03` source, schema, dependency, or migration changes made. |
| 2026-12-27 | `C02-03` Test Mode | Executed against unchanged `HEAD` `e511898`: implementation and `C02-03-IMPLEMENTATION-REPORT.md` absent; `C02-03-TEST-REPORT.md` recorded **FAIL** (`T-M02-06`–`T-M02-10`; `DEF-C02-03-01` Critical, `DEF-C02-03-02`–`05` High); baseline `tsc --noEmit` PASS, 20/20 existing tests PASS, static secret scan PASS, `drizzle-kit check` PASS (placeholder env); live DB `BLOCKED` (`BLK-M01-03`); no source/schema/dependency change as required by Test Mode rules. |
| 2026-12-27 | `C02-03` Code Review | Reviewed against `HEAD` `e511898`: no C02-03 implementation or `C02-03-IMPLEMENTATION-REPORT.md`; `FND-C02-03-01` Critical, `FND-C02-03-02`–`04` High, `FND-C02-03-05` Medium, `FND-C02-03-06` Low, `FND-C02-03-07` Informational; baseline `tsc --noEmit` PASS, 20/20 tests PASS, `drizzle-kit check` PASS (placeholder env); live DB `BLOCKED` (`BLK-M01-03`); no source/schema/dependency change. | **REJECTED** — not approved; return to Build only after entry-gate resolution and explicit authorization; stopped before `C02-04`. |
| 2026-12-27 | `C02-04` Build Mode entry check | **BLOCKED at entry gate** — commit `74030f3` ("build M02 C04 started") added `build/build C02-04.md` and `test/test_C02-04.md` only; `build/build C02-04.md:48-50` requires formal `C02-03` approval. Repository state: `C02-03-IMPLEMENTATION-REPORT.md` absent; `C02-03-TEST-REPORT.md` `FAIL`; `C02-03-CODE-REVIEW.md` `REJECTED` with `FND-C02-03-01` Critical and `FND-C02-03-02`–`04` High open; C02-03 login/registration/session/logout not validated. Baseline `tsc --noEmit` PASS, 20/20 tests PASS. No `C02-04` source, schema, dependency, or migration change made; no `src/modules/auth/*` exists. |

> These approvals/waivers do not close M00 or M01, do not resolve `BLK-M01-03`, do not authorize migrations, and do not authorize `C02-03`.
