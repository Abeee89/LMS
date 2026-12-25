# Milestone M02 Acceptance Criteria & Definition of Done

> **Status**: Planning only. All criteria are pending; `M02` is **Not Started**. `M02` Build Mode requires explicit approval of [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) and closure of entry gates.

## 1. Per-Chapter Acceptance Criteria

| Chapter | Measurable Acceptance Criteria |
| :---: | :--- |
| **`C02-01`** | 1. Better Auth model → existing schema mapping table is complete and references approved sources; 2. `ADR-006` documents driver/transaction requirement and schema compatibility decision with approval status; 3. No source, schema, migration, dependency, or approved-doc change is made outside the ADR proposal; 4. `accounts`/`verifications` are not invented. |
| **`C02-02`** | 1. Approved Better Auth dependency set installed with lockfile; 2. Auth env (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `APP_ORIGIN`) validated fail-fast server-side, placeholders only in `.env.example`; 3. Better Auth configured with approved adapter/driver, cookies (`HttpOnly`, `Secure` in prod, `SameSite=Lax`) and trusted origin; 4. Handler route compiles; 5. `pnpm typecheck` PASS. |
| **`C02-03`** | 1. Student registration requires a valid active non-expired under-cap class code and creates `role='student'` + `class_members` + `used_count` atomically; 2. Duplicate email → `409`; invalid/expired/disabled/full code → `400 INVALID_CLASS_CODE`; 3. Login/logout creates/destroys session; 4. `getServerSession()` rejects missing/expired session and inactive/suspended user; 5. Credential errors do not enumerate accounts. |
| **`C02-04`** | 1. `requireRole` returns `401` without session, `403` for disallowed role; 2. active-user guard rejects non-active status; 3. ownership helpers enforce `classes.teacher_id` and active `class_members` isolation; 4. role matrix and ownership/isolation tests pass (unit; live DB where available). |
| **`C02-05`** | 1. Class codes are CSPRNG-generated 8-char uppercase alphanumeric and DB-unique; 2. expiry, `max_uses`, `used_count` cap, rotation/deactivation and revocation behave per `API-SPEC.md`; 3. enrollment is atomic, duplicate enrollment → `409`, cap never exceeded; 4. teacher-only owner checks return `403` cross-teacher; 5. scoped listings match role. |
| **`C02-06`** | 1. Auth endpoints enforce `10/min/IP`; code creation `30/min/user`; enrollment `10/min/user`; `429 RATE_LIMITED` + `Retry-After`; 2. CSRF origin check rejects missing/mismatched origin on mutations; 3. audit logging records approved events without secrets; 4. full `TEST-PLAN.md` executed with evidence; 5. security review and `M02-MILESTONE-VALIDATION-REPORT.md` produced; 6. no unresolved High/Critical findings. |

## 2. Milestone M02 Definition of Done

- [ ] `M01` closure is formally recorded (validation report + closure report) or explicitly waived by the human owner (`BLK-M02-01`/`02`).
- [ ] Milestone identity/renumbering conflict (`DEC-M02-01`) is resolved in the approved tracker/roadmap.
- [ ] `DEC-M01-02`, `DEC-M02-02`–`DEC-M02-05`, `BLK-M01-01`, `BLK-M01-03` are resolved or explicitly waived in writing.
- [ ] `ADR-006` ratified (Better Auth schema/driver compatibility).
- [ ] All chapters `C02-01`–`C02-06` implemented one per Build session, tested, reviewed, and human-approved in order.
- [ ] All planned tests in [TEST-PLAN.md](./TEST-PLAN.md) executed with recorded evidence; any `BLOCKED` test has an explicit approved waiver.
- [ ] Authentication, session validation, server-side RBAC, ownership/class isolation, and class-code enrollment match `AUTH-RBAC.md`, `API-SPEC.md`, `SECURITY-CHECKLIST.md`.
- [ ] No plaintext password, secret, token, or credential appears in source, logs, client bundle, or committed files.
- [ ] No production database/auth operations, no `drizzle-kit push`, no unapproved dependencies.
- [ ] Documentation/tracker updates complete (`PROGRESS.md`, `IMPLEMENTATION-LOG.md`, chapter reports, validation report).
- [ ] `M03`/next milestone has not started.

## 3. Required Evidence at Closure

- Per-chapter implementation report, test report, and code review report with findings disposition.
- `ADR-006` approval record; decision/blocker register updates.
- Auth env validation evidence (no secret leakage).
- Role matrix and ownership/class-isolation test evidence.
- Class-code entropy/uniqueness/expiry/cap/atomicity evidence.
- Rate-limit and CSRF test evidence.
- Final `M02-MILESTONE-VALIDATION-REPORT.md` with human sign-off.

## 4. Explicit Non-Acceptance

Planning documents alone do not satisfy M02 acceptance. Any unexecuted test claimed as pass, invented `accounts`/`verifications` schema, unapproved decision, client-only authorization, secret exposure, or premature chapter/milestone closure blocks acceptance.
