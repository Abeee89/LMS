# Milestone M02 Chapter Map — Authentication and Authorization Foundation

> **Status**: Planning only — `M02` Build Mode **NOT STARTED**. No chapter may begin until entry gates in [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) §2 are approved/waived.

Milestone identity: requested `M02 — Authentication and Authorization Foundation` corresponds to roadmap **`M03`** (`MILESTONE-ROADMAP.md:49`) because the requested `M01 — Database Foundation` absorbed roadmap `M01`/`M02`. See `DEC-M02-01` in [RISKS-AND-BLOCKERS.md](./RISKS-AND-BLOCKERS.md).


Each chapter must satisfy its [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) entry and produce `C02-xx-IMPLEMENTATION-REPORT.md`, `C02-xx-TEST-REPORT.md`, `C02-xx-CODE-REVIEW.md`, plus `PROGRESS.md`/`IMPLEMENTATION-LOG.md` updates after approval. No chapter auto-advances.

---


## Chapter `C02-01`: Authentication Architecture & Database Compatibility

- **Objective**: Determine Better Auth integration compatibility with existing Drizzle schema and driver; record decision in an ADR before any dependency or schema change.
- **Scope**: Inspect `src/db/schema/identity.ts`, `classroom.ts`, `src/db/index.ts` (`drizzle-orm/neon-http`), `package.json`; map `users`/`sessions` to Better Auth models; assess `accounts`/`verifications` gaps (`DEC-M01-02`); assess transaction driver needs; produce `ADR-006` proposal + data-dictionary addendum request.
- **Out of Scope**: Installing packages; editing `src/db/schema/*`; generating/applying migrations; auth code/routes/UI; inventing `accounts`/`verifications` columns.
- **Dependencies**: M02 plan approval; `DEC-M01-02` disposition; `DEC-M02-03`; `C01-03A` schema.
- **Tasks**: `T-C02-01-01`, `T-C02-01-02`, `T-C02-01-03`, `T-C02-01-04`.
- **Expected Files**: `[NEW]` `docs/02-architecture/adr/ADR-006-better-auth-schema-compatibility.md` (proposal); `[NEW]` `C02-01-IMPLEMENTATION-REPORT.md`, `C02-01-TEST-REPORT.md`; `[MODIFY]` progress/log after approval.
- **Technical Requirements**: No source change without approved ADR; explicitly state mapping vs schema migration; identify driver for transactions; list required env vars (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `APP_ORIGIN`) validation rules; no secrets committed.
- **Required Tests**: `T-C02-01-01` mapping table completeness; `T-C02-01-02` typecheck unchanged repo; `T-C02-01-03` ADR link/completeness check; `T-C02-01-04` env placeholder/secret check.
- **Security Requirements**: Cookie config, secret entropy (≥32 bytes), session revocation strategy, no client-exposed secrets.
- **Documentation Deliverables**: `ADR-006` proposal; implementation/test reports; progress/log after approval.
- **Risks & Blockers**: `DEC-M01-02`, `BLK-M01-03`, `DEC-M02-02`, `DEC-M02-03`.
- **Build Mode Instructions**: Inspect only; write ADR proposal and reports; do not install dependencies or edit schema; stop for ADR approval.
- **Test Mode Instructions**: Verify mapping table, ADR presence, no code/schema diff, placeholders only.
- **Code Review Mode Instructions**: Review ADR for architecture/security/schema compliance; verdict `APPROVE`/`REQUEST CHANGES`/`BLOCKED`.
- **Approval Gate**: Human approval of `ADR-006` required before `C02-02`.
- **Acceptance Criteria**: `ADR-006` proposal is complete with model/field mapping and driver decision; typecheck passes on unchanged repo; no source/schema/dependency changes; no invented `accounts`/`verifications`.

---

## Chapter `C02-02`: Authentication Core Setup

- **Objective**: Install/configure Better Auth with approved adapter/driver and expose the auth handler route with validated server-only env.
- **Scope**: Install approved dependencies per `ADR-006`/`DEC-M02-02`; create `src/lib/auth.ts`, auth handler route `src/app/api/auth/[...all]/route.ts`; extend `src/lib/env.ts` (auth env) and `.env.example` placeholders; schema additions only if `ADR-006` approved; Next.js/tsconfig scaffolding if `DEC-M02-02` approved.
- **Out of Scope**: Login/registration UI; class-code logic; RBAC guards; rate limiting; admin user CRUD; seed; production secrets.
- **Dependencies**: `C02-01` (ADR approved); `DEC-M02-02`/`DEC-M02-03` resolved; `BLK-M01-03` for runtime checks.
- **Tasks**: `T-C02-02-01`, `T-C02-02-02`, `T-C02-02-03`, `T-C02-02-04`.
- **Expected Files**: `[NEW]` `src/lib/auth.ts`, `src/app/api/auth/[...all]/route.ts`; `[MODIFY]` `package.json`, `pnpm-lock.yaml`, `src/lib/env.ts`, `.env.example`, schema only if approved; `[NEW]` `test/test_C02-02.md`, reports.
- **Technical Requirements**: Better Auth + Drizzle adapter against approved db client; secret from env only; cookies `HttpOnly`, `Secure` (prod), `SameSite=Lax`; `trustedOrigins` from `APP_ORIGIN`; strict TypeScript; fail-fast env; no auth secret in client bundle.
- **Required Tests**: `T-C02-02-01` typecheck; `T-C02-02-02` auth env validation (missing/short secret, invalid URL rejected; no secret logged); `T-C02-02-03` handler resolves/compiles; `T-C02-02-04` config/cookie/secret-exposure inspection. DB-backed checks `BLOCKED` without `BLK-M01-03`.
- **Security Requirements**: secret ≥32 bytes; no logging of secrets/tokens/passwords; server-only handler; CSRF origin allowlist.
- **Documentation Deliverables**: Env catalog update only if authorized; implementation/test reports; progress/log after approval.
- **Risks & Blockers**: `DEC-M02-02`, `DEC-M02-03`, `BLK-M01-03`.
- **Build Mode Instructions**: Install only approved packages; no hand-rolled password hashing/session tokens; no `drizzle-kit push`; stop if ADR-006 unapproved.
- **Test Mode Instructions**: Run typecheck/env tests; mark DB checks `BLOCKED` honestly.
- **Code Review Mode Instructions**: Verify auth config vs `AUTH-RBAC.md`, cookie flags, secret handling, dependency minimality.
- **Approval Gate**: Human approval of `C02-02` before `C02-03`.
- **Acceptance Criteria**: Approved dependencies installed with lockfile; auth env validation rejects missing/short secret and invalid URLs without logging secrets; Better Auth config uses approved adapter/driver, cookie flags, and trusted origin; handler compiles; typecheck passes.

---

## Chapter `C02-03`: Login, Registration & Session Management

- **Objective**: Implement credential login/logout, student class-code registration, server session validation, and teacher/admin provisioning strategy.
- **Scope**: Login/logout via Better Auth; `POST /api/v1/auth/register-student` (atomic user + enrollment); `getServerSession()` verifying session row + `users.status='active'`; provisioning per `DEC-M02-05`; sanctioned error envelope; session revocation helper on deactivation.
- **Out of Scope**: RBAC guards (`C02-04`); class-code generation/rotation (`C02-05`); seeded sample accounts (`C01-05`); auth/registration UI pages.
- **Dependencies**: `C02-02`; class-code validator contract (owned here or shared with `C02-05`); `DEC-M02-05`; `API-SPEC.md` §1.
- **Tasks**: `T-C02-03-01`, `T-C02-03-02`, `T-C02-03-03`, `T-C02-03-04`.
- **Expected Files**: `[NEW]` `src/modules/auth/session.ts`, `src/modules/auth/register-student.ts`, `src/modules/auth/provisioning.ts`, `src/app/api/v1/auth/register-student/route.ts`; `[NEW]` `test/test_C02-03.md`, reports.
- **Technical Requirements**: password never logged; registration creates only `role='student'`; duplicate email → `409 CONFLICT`; invalid/expired/inactive/full code → `400 INVALID_CLASS_CODE`; atomic transaction for user + `class_members` + `used_count`; session cookie on success; `getServerSession()` returns null for missing/expired and flags inactive; sanitized errors.
- **Required Tests**: `T-C02-03-01` registration happy path; `T-C02-03-02` invalid/expired/disabled/full code rejection; `T-C02-03-03` duplicate email conflict; `T-C02-03-04` login/logout session lifecycle; `T-C02-03-05` inactive user rejected; DB-backed cases `BLOCKED` without `BLK-M01-03`.
- **Security Requirements**: no account enumeration; no plaintext passwords; CSRF origin check on mutations; new session token on login (fixation prevention).
- **Documentation Deliverables**: endpoint behavior notes; implementation/test reports; progress/log after approval.
- **Risks & Blockers**: `DEC-M02-05`, `BLK-M01-03`, `DEC-M02-02`.
- **Build Mode Instructions**: Use Better Auth APIs for credentials/sessions; do not store passwords manually or invent columns; stop on unresolved schema decisions.
- **Test Mode Instructions**: Run unit/static tests; DB tests `BLOCKED` if unavailable; no source edits.
- **Code Review Mode Instructions**: Verify atomicity, enumeration prevention, session validation, error codes vs API spec.
- **Approval Gate**: Human approval of `C02-03` before `C02-04`.
- **Acceptance Criteria**: Registration, login, logout, and session validation work per `API-SPEC.md`/`AUTH-RBAC.md`; invalid/expired/disabled/full codes rejected; duplicate email `409`; inactive/suspended user denied; generic credential errors; DB tests pass or are recorded `BLOCKED`.

---

## Chapter `C02-04`: Role-Based Access Control

- **Objective**: Deliver server-side role guards and ownership/class-isolation helpers for all protected routes and Server Actions.
- **Scope**: `src/lib/rbac.ts` (`requireRole`, ownership checks on `classes.teacher_id`, active `class_members` joins), typed `SessionUser`/role types, `401`/`403` error helpers, server guard wrapper pattern; unit tests with mocked sessions/DB rows.
- **Out of Scope**: Business endpoints; client-side guards as security; database RLS; audit persistence (in `C02-06`).
- **Dependencies**: `C02-03`; `C01-03A` (`users`, `classes`, `class_members`).
- **Tasks**: `T-C02-04-01`, `T-C02-04-02`, `T-C02-04-03`, `T-C02-04-04`.
- **Expected Files**: `[NEW]` `src/lib/rbac.ts`, `src/modules/auth/guards.ts`, `test/rbac.test.mjs`; `[NEW]` `test/test_C02-04.md`, reports.
- **Technical Requirements**: `requireRole(session, allowedRoles)` → `401` no session, `403` disallowed role; active-user guard rejects `status !== 'active'`; ownership helpers throw typed `ForbiddenError`; all server-side; role union from `user_role` enum.
- **Required Tests**: `T-C02-04-01` role matrix; `T-C02-04-02` unauthenticated → 401; `T-C02-04-03` cross-teacher ownership → 403; `T-C02-04-04` student class isolation (active vs removed membership).
- **Security Requirements**: deny-by-default; no privilege escalation path; never trust request-body role; constant error shape.
- **Documentation Deliverables**: Implementation/test reports; progress/log after approval.
- **Risks & Blockers**: DB-backed guard tests depend on `C02-02`/`C02-03` and `BLK-M01-03`.
- **Build Mode Instructions**: Pure guards + table-driven tests; no route wiring beyond shared helper.
- **Test Mode Instructions**: Execute table-driven tests; mark DB integration `BLOCKED` if unavailable.
- **Code Review Mode Instructions**: Bypass/privilege-escalation/IDOR review; compare with `AUTHORIZATION-MATRIX.md`.
- **Approval Gate**: Human approval of `C02-04` before `C02-05`.
- **Acceptance Criteria**: `requireRole`/active-user guards return `401`/`403` correctly; ownership and active-membership helpers enforce server-side isolation; table-driven RBAC/isolation tests pass.

---

## Chapter `C02-05`: Classroom Registration Code Foundation

- **Objective**: Implement teacher class/code lifecycle and student enrollment using code, consuming `C02-04` guards.
- **Scope**: `POST /api/v1/classes`, `POST /api/v1/classes/:classId/codes`, `POST /api/v1/enrollments`, `GET /api/v1/classes` (scoped), `GET /api/v1/classes/:classId/members`; CSPRNG 8-char uppercase alphanumeric code with collision retry; expiry, `max_uses`, rotation, revocation; atomic enrollment (validate code, insert `class_members`, increment `used_count`, duplicate `409`).
- **Out of Scope**: UI pages; admin user CRUD; seed; bulk import; notifications.
- **Dependencies**: `C02-04`; `C01-03A` (`classes`, `class_codes`, `class_members`); `API-SPEC.md` §2–§3.
- **Tasks**: `T-C02-05-01`, `T-C02-05-02`, `T-C02-05-03`, `T-C02-05-04`.
- **Expected Files**: `[NEW]` `src/modules/classroom/class-codes.ts`, `enrollment.ts`, `validation.ts`; route handlers `src/app/api/v1/classes/...`, `src/app/api/v1/enrollments/route.ts`; `[NEW]` `test/test_C02-05.md`, reports.
- **Technical Requirements**: code alphabet uppercase A–Z0–9, 8 chars; DB unique constraint retry; UTC timestamps; `expiresAt` future; `maxUses >= 1`; `used_count` increment in same transaction; `class_members` unique constraint guarantees duplicate prevention; teacher-owner check; student enrolls only self.
- **Required Tests**: `T-C02-05-01` code generation uniqueness/format; `T-C02-05-02` enrollment happy path + duplicate prevention; `T-C02-05-03` expired/disabled/cap-reached rejection; `T-C02-05-04` rotation deactivates previous; `T-C02-05-05` cross-teacher `403`; `T-C02-05-06` concurrent cap atomicity (DB required).
- **Security Requirements**: CSPRNG only; code not derived from IDs; no code in logs; rate-limit hook wired in `C02-06`.
- **Documentation Deliverables**: code format/entropy note; implementation/test reports; progress/log after approval.
- **Risks & Blockers**: `BLK-M01-03`; `DEC-M02-04`; `DEC-M02-02`.
- **Build Mode Instructions**: no schema change unless approved; never weaken DB constraints; transactions for enrollment.
- **Test Mode Instructions**: unit tests for generator/validator; DB tests `BLOCKED` when unavailable.
- **Code Review Mode Instructions**: atomicity, race conditions, IDOR, entropy, constraint reliance.
- **Approval Gate**: Human approval of `C02-05` before `C02-06`.
- **Acceptance Criteria**: CSPRNG 8-char codes are unique under DB constraint; expiry/max-uses/rotation/revocation work; atomic enrollment prevents cap race and duplicate membership; scoped listings match role; cross-teacher requests `403`.

---

## Chapter `C02-06`: Authentication Security & Validation

- **Objective**: Harden auth endpoints (rate limiting, CSRF, audit logging), execute full M02 test plan, produce security review and milestone validation evidence.
- **Scope**: Rate limiter (`10/min/IP` auth, `30/min/user` code creation, `10/min/user` enrollment; dev in-memory store, optional Upstash Redis per `DEC-M02-04`); CSRF origin helper wired on state-changing routes; audit log writer (`USER_ROLE_CHANGED`, `USER_DEACTIVATED`, `CLASS_CODE_CREATED`, login failures) via `audit_logs` (`C01-03C`, else record blocker); execute all tests; security checklist mapping; final validation report.
- **Out of Scope**: New features; UI; production deployment; next milestone.
- **Dependencies**: `C02-05`; `C01-03C` (`audit_logs`) or waiver; `BLK-M01-03`; `DEC-M02-04`.
- **Tasks**: `T-C02-06-01`, `T-C02-06-02`, `T-C02-06-03`, `T-C02-06-04`.
- **Expected Files**: `[NEW]` `src/lib/rate-limit.ts`, `src/lib/csrf.ts`, `src/modules/auth/audit.ts`, `test/auth-security.test.mjs`; `[NEW]` `test/test_C02-06.md`, `C02-06-*` reports, `M02-MILESTONE-VALIDATION-REPORT.md`.
- **Technical Requirements**: `429 RATE_LIMITED` + `Retry-After`; safe IP extraction; CSRF rejects missing/mismatched `Origin`/`Referer`; audit metadata excludes secrets/passwords/tokens; verbatim evidence.
- **Required Tests**: `T-C02-06-01` rate-limit boundary; `T-C02-06-02` CSRF origin rejection; `T-C02-06-03` secret/error leakage scan; `T-C02-06-04` audit log recording; `T-C02-06-05` regression suite; `T-C02-06-06` security checklist verification.
- **Security Requirements**: OWASP mapping documented; no secret in logs; `Retry-After` present; auth limiters fail-safe.
- **Documentation Deliverables**: `SECURITY-PLAN.md` status; test/review/validation reports; `PROGRESS.md`, `IMPLEMENTATION-LOG.md`.
- **Risks & Blockers**: `BLK-M01-03`; `C01-03C`; `DEC-M02-04`.
- **Build Mode Instructions**: implement hardening only; do not alter approved behavior; record blockers instead of skipping.
- **Test Mode Instructions**: execute every applicable test; honest status; no source edits.
- **Code Review Mode Instructions**: full security review; findings + verdict; stop for milestone approval.
- **Acceptance Criteria**: Rate limiting (`10/min/IP`, `30/min/user`, `10/min/user`) returns `429 RATE_LIMITED` + `Retry-After`; CSRF origin check rejects invalid origin; audit events recorded without secrets; full test plan, security review, and validation report completed; no unresolved High/Critical findings.
- **Approval Gate**: Human approval of `C02-06`, review, and milestone validation before M02 closure.
