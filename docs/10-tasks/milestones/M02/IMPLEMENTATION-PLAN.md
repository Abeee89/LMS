# Milestone M02 — Authentication and Authorization Foundation Implementation Plan

- **Milestone**: `M02` — Authentication and Authorization Foundation (requested scope; roadmap `M03` per `DEC-M02-01` renumbering record in `MILESTONE-ROADMAP.md` and `TASKS.md`)
- **Status**: **Build in progress — C02-02 Build Mode submitted 2026-12-27; Test Mode pending human approval**
- **Build Mode**: **C02-02 implemented 2026-12-27** per human-owner approvals/waivers recorded in `RISKS-AND-BLOCKERS.md` §4. `C02-03`–`C02-06` remain `Not Started`.
- **Planning Date**: 2026-12-25
- **Repository baseline**: branch `main`, HEAD `2af0fad` (`build M02 Started`); `C02-02` worktree changes present.
- **Related Trackers**: [PROGRESS.md](../../PROGRESS.md), [IMPLEMENTATION-LOG.md](../../IMPLEMENTATION-LOG.md), [MILESTONE-ROADMAP.md](../../MILESTONE-ROADMAP.md)
- **Previous Milestone**: [M01](../M01/IMPLEMENTATION-PLAN.md) — **not closed**; `C01-03B`, `C01-03C`, `C01-04`, `C01-05` are Not Started.

---

## 1. Purpose & Planning Boundary

This plan defines how `M02` establishes secure authentication, session management, server-side role-based access control, and class-code student enrollment on the existing Neon PostgreSQL + Drizzle ORM foundation, using the approved Better Auth baseline (`ADR-003`).

Planning-only constraints honored in this document set:

- No source code, Next.js app, auth module, or UI was implemented.
- No dependencies were installed (`next`, `better-auth`, `vitest`, `playwright`, `tailwindcss` absent from `node_modules`).
- No database schema, migration, or seed was created or modified.
- No authentication or authorization code was written.
- No approved document under `docs/01-discovery/`–`docs/12-deployment/` was edited.

## 2. Entry Prerequisites & Approval Gates (blockers)

`M02` Build Mode entry for `C02-02` was authorized on 2026-12-27 by explicit human-owner submissions: milestone renumbering (`DEC-M02-01`), gate waivers for M00/M01 closure (`BLK-M02-01`, `BLK-M02-02`, `BLK-M01-01`), `ADR-006` acceptance (`DEC-M01-02`/`DEC-M02-03`), Next.js baseline (`DEC-M02-02`), in-memory rate limiter (`DEC-M02-04`), and admin-API provisioning (`DEC-M02-05`). `BLK-M01-03` remains open; all live-DB tests remain `BLOCKED`.

| ID | Gate | State 2026-12-27 | Evidence |
| :---: | :--- | :--- | :--- |
| `BLK-M02-01` | M01 formally closed | **WAIVED for M02 scope** | Human owner waiver recorded 2026-12-27 (`RISKS-AND-BLOCKERS.md` §4); M01 closure itself remains unrecorded |
| `BLK-M02-02` | M01 remaining chapters complete | **WAIVED for M02 scope** | Human owner waiver recorded 2026-12-27; `C01-03B`/`C`/`C01-04`/`C01-05` remain Not Started |
| `BLK-M01-03` | Isolated Neon dev/test database | **OPEN** | No isolated credentials; live DB/session/migration tests remain `BLOCKED` |
| `DEC-M01-02` | Better Auth `accounts`/`verifications` definitions | **RESOLVED 2026-12-27** | `ADR-006` accepted; addendum approved and implemented in Drizzle schema (`C02-02`) |
| `DEC-M01-03` / `DEC-M02-01` | Milestone identity & renumbering | **RESOLVED 2026-12-27** | Human owner selected `renumber`: M02 auth corresponds to roadmap `M03`; recorded in `MILESTONE-ROADMAP.md` and `TASKS.md` |
| `BLK-M01-01` | M00 closure gate | **WAIVED for M02 scope** | Human owner waiver recorded 2026-12-27; M00 remains `PARTIAL` |
| `DEC-M02-02` | Frontend/tooling baseline for auth endpoints | **RESOLVED 2026-12-27** | Human owner approved Next.js App Router/React baseline; installed in `package.json` |
| `DEC-M02-03` | Better Auth schema compatibility decision | **RESOLVED 2026-12-27** | `ADR-006` accepted (`Accepted` status) |
| `DEC-M02-04` | Rate-limit store for auth endpoints | **RESOLVED 2026-12-27** | Human owner selected in-memory store behind a store-agnostic interface; implementation is `C02-06` scope |
| `DEC-M02-05` | Teacher/Admin account provisioning path | **RESOLVED 2026-12-27** | Human owner selected admin-authenticated provisioning API + seed bootstrap admin; implementation is `C02-03` scope |

## 3. Source-of-Truth Documents

- `AGENTS.md`, [SDD.md](../../../02-architecture/SDD.md), [TECH-STACK.md](../../../02-architecture/TECH-STACK.md), [MODULE-MAP.md](../../../02-architecture/MODULE-MAP.md), [PROJECT-STRUCTURE.md](../../../02-architecture/PROJECT-STRUCTURE.md)
- `ADR-001`, `ADR-002`, [ADR-003 Better Auth with Server-Side RBAC & Class-Code Enrollment](../../../02-architecture/adr/ADR-003-better-auth-rbac.md)
- [ERD.md](../../../03-data/ERD.md), [DATABASE-DESIGN.md](../../../03-data/DATABASE-DESIGN.md), [DATA-DICTIONARY.md](../../../03-data/DATA-DICTIONARY.md), [DATABASE-CONSTRAINTS.md](../../../03-data/DATABASE-CONSTRAINTS.md), [INDEXING-STRATEGY.md](../../../03-data/INDEXING-STRATEGY.md), [DATA-LIFECYCLE.md](../../../03-data/DATA-LIFECYCLE.md)
- [API-SPEC.md](../../../04-api/API-SPEC.md), [AUTH-RBAC.md](../../../04-api/AUTH-RBAC.md), [API-ERROR-HANDLING.md](../../../04-api/API-ERROR-HANDLING.md), [API-ENDPOINT-MAP.md](../../../04-api/API-ENDPOINT-MAP.md)
- [SECURITY-CHECKLIST.md](../../../11-quality/SECURITY-CHECKLIST.md), [TEST-STRATEGY.md](../../../11-quality/TEST-STRATEGY.md)
- [ENVIRONMENT-VARIABLES.md](../../../12-deployment/ENVIRONMENT-VARIABLES.md), [DATABASE-MIGRATION.md](../../../12-deployment/DATABASE-MIGRATION.md)
- [PRD.md](../../../01-discovery/PRD.md) `FR-AUTH-001`–`FR-AUTH-005`
- Existing implementation: `src/db/schema/identity.ts`, `enums.ts`, `classroom.ts`, `src/db/index.ts`, `src/lib/env.ts`, `drizzle.config.ts`, `package.json`, `tsconfig.json`

## 4. Authentication Architecture Evaluation (Better Auth)

Evidence inspected from the actual repository (`package.json`, `src/db/schema/identity.ts`, `src/db/schema/classroom.ts`, `src/db/index.ts`, `src/lib/env.ts`, `node_modules`):

| Area | Finding | Status |
| :--- | :--- | :---: |
| Better Auth installed | Not in `package.json`; `node_modules/better-auth` absent | Planned, not installed |
| Next.js App Router host | No `next` dependency, no `src/app/`; `tsconfig.json` has no `jsx`, `plugins`, or Next include | **Not ready** — `DEC-M02-02` |
| Drizzle adapter | `drizzle-orm@^0.45.4` present; `src/db/index.ts` uses `drizzle-orm/neon-http` (`neon` HTTP driver) | **Gap**: Better Auth Drizzle adapter requires a transactional/session-capable driver; `neon-http` cannot run interactive transactions. Likely needs `drizzle-orm/neon-serverless` (`Pool`/`WebSocket`) or `pg` for auth paths. ADR-006 required. |
| `users` table mapping | `id uuid defaultRandom()`, `name varchar(120)`, `email varchar(255) unique`, `email_verified boolean`, `password_hash text`, `role user_role`, `status user_status`, `created_at`, `updated_at` | **Compatible with extension, not native Better Auth `user` shape** — Better Auth core expects its own `user`/`account`/`session`/`verification` model; mapping needs `modelName`/field mapping or an ADR-approved schema change |
| `sessions` table mapping | `id uuid`, `user_id`, `token text unique`, `expires_at`, `ip_address`, `user_agent`, `created_at` | **Partial**: Better Auth session stores token; column is `token` not `session.token` hash-style; compatible via adapter mapping or ADR |
| `accounts` table | **Not defined** in `DATA-DICTIONARY.md`/`ERD.md`; `DEC-M01-02` open | **BLOCKED** — must not invent; ADR-006 + data-dictionary addendum required |
| `verifications` table | **Not defined**; `DEC-M01-02` open | **BLOCKED** — same |
| Password hashing | Better Auth built-in scrypt; `users.password_hash text` matches storage shape | Compatible if Better Auth owns writes; direct inserts must not bypass hashing |
| UUIDv7 | Not required by approved docs; schema uses `gen_random_uuid()` (UUIDv4) | No change proposed; Better Auth `advanced.database.generateId` can keep `defaultRandom()` |
| Session lifecycle | `sessions.expires_at`, `ON DELETE CASCADE`; `users.status` (`active`/`inactive`/`suspended`) | Compatible; revocation service required to delete sessions on deactivation |
| Cookie configuration | `AUTH-RBAC.md`: `HttpOnly`, `Secure` in production, `SameSite=Lax`; `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `APP_ORIGIN` env | `src/lib/env.ts` validates only DB URLs; auth env schema required |
| Callbacks / endpoint design | `/api/auth/[...all]`, `/api/v1/auth/register-student`, `/api/v1/classes`, `/api/v1/classes/:classId/codes`, `/api/v1/enrollments`, `/api/v1/admin/users` | Defined in `API-SPEC.md`; none implemented |
| Server-side session validation | `getServerSession()` pattern per `AUTH-RBAC.md` | Planned in `src/modules/auth/` |
| CSRF / origin check | Origin/Referer allowlist `APP_ORIGIN` | Planned (`src/lib/csrf.ts` or route middleware) |

**Conclusion**: Better Auth remains viable, but the approved schema/driver/framework baseline is **incomplete for direct integration**. A dedicated `C02-01` chapter must produce `ADR-006` (schema + driver compatibility) before any install or code change. No duplicate auth tables will be created outside an approved ADR/data-dictionary addendum.

## 5. Chapter Structure Summary

| Chapter | Name | Objective | Primary Output |
| :---: | :--- | :--- | :--- |
| `C02-01` | Authentication Architecture & Database Compatibility | Decide Better Auth schema/driver compatibility; ADR proposal; data-dictionary addendum request | `ADR-006` proposal, compatibility findings, approved mapping |
| `C02-02` | Authentication Core Setup | Install/configure Better Auth + Drizzle adapter, auth handler route, auth env validation, session foundation | `src/modules/auth/*`, `/api/auth/[...all]`, env schema |
| `C02-03` | Login, Registration & Session Management | Credential login/logout, student class-code registration workflow, teacher/admin provisioning, session validation | Auth services, `/api/v1/auth/register-student`, `/api/v1/admin/users` foundation |
| `C02-04` | Role-Based Access Control | `requireRole`, ownership/class isolation guards, route/API/Server Action protection | `src/lib/rbac.ts`, guard tests |
| `C02-05` | Classroom Registration Code Foundation | Teacher class-code generation, validation, expiry/rotation/revocation, enrollment transaction, duplicate prevention | `src/modules/classroom/*`, class endpoints |
| `C02-06` | Authentication Security & Validation | Rate limiting, CSRF, audit logging, auth/authorization/session test suite, security review, milestone validation | Hardening, test reports, validation report |

Detailed chapter definitions: [CHAPTER-MAP.md](./CHAPTER-MAP.md). Tasks and context packs: [TASK-BREAKDOWN.md](./TASK-BREAKDOWN.md). Flows: [AUTHENTICATION-FLOW.md](./AUTHENTICATION-FLOW.md). Authorization matrix: [AUTHORIZATION-MATRIX.md](./AUTHORIZATION-MATRIX.md).

## 6. Chapter Dependencies & Execution Order

`C02-01` → `C02-02` → `C02-03` → `C02-04` → `C02-05` → `C02-06`

- `C02-01` gates all code: no Better Auth install or schema change until `ADR-006` is approved.
- `C02-02` establishes Better Auth + session retrieval used by every later chapter.
- `C02-03` login/session lifecycle must exist before `C02-04` guards can be exercised.
- `C02-04` RBAC guards are consumed by `C02-05` class endpoints.
- `C02-05` class-code enrollment completes the auth flow; `C02-06` hardens and validates the milestone.

See [DEPENDENCY-MAP.md](./DEPENDENCY-MAP.md).

## 7. Security Architecture Summary

- Server-side session validation on every protected `/api/v1/*` route and Server Action; `users.status !== 'active'` rejected `403`.
- Cookies: `HttpOnly`, `Secure` (prod), `SameSite=Lax`; CSRF origin allowlist `APP_ORIGIN`.
- Server-side RBAC two layers: role guard (`requireRole`) + ownership/class isolation guard (`class_members.status='active'`, `classes.teacher_id`).
- Password hashing delegated to Better Auth; no custom plaintext/weak hashing; secrets only in server env (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `APP_ORIGIN`).
- Class codes: 8-char uppercase alphanumeric from cryptographically secure randomness (min entropy ~40 bits), hashed/opaque storage or unique `code` column per approved `varchar(16)`, expiry, `max_uses`, `used_count` check, atomic enrollment transaction, revoke on regeneration.
- Rate limits: auth endpoints `10/min/IP`, code generation `30/min/user`, enrollment `10/min/user`; `429 RATE_LIMITED` + `Retry-After`.
- Audit logging of `USER_ROLE_CHANGED`, `USER_DEACTIVATED`, `CLASS_CODE_CREATED`, login failures (metadata only, no secrets).

See [SECURITY-PLAN.md](./SECURITY-PLAN.md).

## 8. Verification Strategy

All verification is `NOT RUN — planning only`. Coverage planned: auth env config, Better Auth install/typecheck, login/logout/session, cookie flags, CSRF origin, RBAC matrix, ownership isolation, class-code generation/uniqueness/expiry/revocation/usage cap, duplicate enrollment, rate limits, secret leakage, audit logs, regression.

See [TEST-PLAN.md](./TEST-PLAN.md) and [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md).

## 9. Risks, Blockers & Unresolved Decisions

See [RISKS-AND-BLOCKERS.md](./RISKS-AND-BLOCKERS.md): `BLK-M01-03`, `BLK-M01-01`, `DEC-M01-02`, `DEC-M01-03`/`DEC-M02-01` (milestone identity), `DEC-M02-02` (Next.js/frontend baseline), `DEC-M02-03` (Better Auth schema compatibility), `DEC-M02-04` (rate-limit store), `DEC-M02-05` (admin/teacher provisioning), plus `RSK-M02-*` risks.

## 10. Tooling & Security Constraints

- Stack baseline: Neon PostgreSQL, Drizzle ORM, Drizzle Kit, strict TypeScript, Better Auth, Next.js App Router, Tailwind/shadcn (UI only in roadmap `M04`/auth UI as approved).
- Package manager: `pnpm` (`packageManager: pnpm@12.30.1`), Node `>=24.0.0`.
- Do not add dependencies outside the approved auth/framework baseline without approval; do not add `drizzle-kit push` to staging/production.
- Never run migrations/seed/auth tests against production; no production credentials.
- No client-side role checks as the sole gate; no secrets in client bundles.

## 11. Deliverables

Planning (this package):

- `IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `TEST-PLAN.md`, `DEPENDENCY-MAP.md`, `ACCEPTANCE-CRITERIA.md`, `RISKS-AND-BLOCKERS.md`, `SECURITY-PLAN.md`, `AUTHENTICATION-FLOW.md`, `AUTHORIZATION-MATRIX.md`
- ADR proposal request: `docs/02-architecture/adr/ADR-006-*.md` (to be created during `C02-01` Build, not now)

During approved Build sessions only: source/config files listed in [CHAPTER-MAP.md](./CHAPTER-MAP.md), per-chapter implementation/test/review reports, tracker updates.

## 12. Exit Gate

`M02` cannot be marked complete until every chapter (`C02-01`–`C02-06`) is implemented, tested, reviewed, documented, and human-approved; Better Auth + schema compatibility is ratified by ADR; live DB/session/RBAC/class-code tests executed with evidence or explicit waiver; no unresolved High/Critical findings; `M01` closure recorded or explicitly waived; `M02` final validation report produced. **Planning alone does not satisfy the M02 exit gate.**
