# Milestone M02 Security Plan — Authentication & Authorization Foundation

> **Status**: Planning only — no controls implemented. Mapped to `SECURITY-CHECKLIST.md`, `AUTH-RBAC.md`, and OWASP Authentication / Session Management / Access Control guidance.

## 1. Threat Model (M02 Scope)

| Asset | Threat | Control (chapter) |
| :--- | :--- | :--- |
| User credentials (`password_hash`) | Plaintext storage, weak hashing, leakage | Better Auth built-in password hashing; never log/return; `C02-02`, `C02-03` |
| Session tokens / cookies | Theft via XSS, interception, fixation | `HttpOnly`, `Secure` (prod), `SameSite=Lax`; new session token on login; `C02-02`, `C02-03` |
| Auth endpoints | Brute force, credential stuffing, class-code guessing | Rate limit `10/min/IP` auth & register; `10/min/user` enrollment; generic errors; `C02-06` |
| Class codes | Predictable codes, reuse, over-cap enrollment, concurrent race | CSPRNG, DB unique, expiry, `max_uses` check, rotation/revoke, atomic transaction; `C02-05` |
| Role / ownership boundaries | Privilege escalation, cross-teacher access, student reading other classes | Server-side `requireRole` + ownership/class-isolation guards; deny-by-default; `C02-04` |
| State-changing requests | CSRF | `SameSite=Lax` + `Origin`/`Referer` allowlist (`APP_ORIGIN`); `C02-06` |
| Env secrets | Exposure in client bundle, logs, VCS | `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `APP_ORIGIN` server-only; `.env` ignored; redacted errors; `C02-02` |
| Admin actions | Unauthorized role/status change, audit tampering | `admin`-only guard; revoke sessions on deactivation; audit log metadata; `C02-03`, `C02-06` |
| User status | Deactivated/suspended user retaining access | `getServerSession()` rejects non-active; sessions deleted on deactivation; `C02-03` |

## 2. Authentication Security Controls

- **Password storage**: Better Auth's built-in secure password hashing (scrypt-based); no custom hashing; minimum password length 8 per `API-SPEC.md` (max 128); no password in logs/errors.
- **Registration**: `POST /api/v1/auth/register-student` creates `role='student'` only and enrolls into a class via an active code; all in one transaction; failure rolls back all inserts.
- **Session management**: DB-backed sessions (`sessions` row with expiry); `getServerSession()` verifies expiry and `users.status === 'active'`; logout deletes the session; deactivation revokes all sessions.
- **Session fixation**: New session/token issued on login by Better Auth.
- **Account enumeration**: Credential failures return the same `401 UNAUTHORIZED` message; duplicate registration follows `API-SPEC.md` (`409 CONFLICT`) with documented tradeoff (`RSK-M02-08`).
- **Secret management**: `BETTER_AUTH_SECRET` ≥32 bytes high-entropy; never logged; `.env` ignored; `.env.example` placeholders only.

## 3. Authorization Security Controls

- Server-side only enforcement: `requireRole(session, roles)` and ownership/class-isolation helpers; no client-only checks.
- Default deny: missing session → `401`; disallowed role → `403`; cross-owner/cross-class → `403`.
- Student isolation: access only to published modules/assessments for classes with active `class_members` rows; own attempts/conversations/notes only.
- Teacher isolation: only `classes`/`class_codes`/`class_members` where `classes.teacher_id = session.user.id`.
- Admin: system-wide actions are `admin`-only and produce `audit_logs` rows.
- Role values sourced from DB user row (`user_role` enum), never from request payload or client storage.

## 4. Class-Code Security Controls

- Generation: CSPRNG (`crypto.randomInt`/`randomBytes`) over uppercase A–Z + 0–9, 8 characters (~40 bits entropy); collision retry against `class_codes.code` UNIQUE.
- Storage: plaintext code in `class_codes.code` per approved data dictionary (`varchar(16) UNIQUE`); never logged in full in audit/application logs.
- Lifecycle: `is_active` flag, optional `expires_at` (future-only on create), optional `max_uses` (≥1), `used_count` bounded by DB check; rotation/deactivation invalidates old codes; revocation via `is_active=false`.
- Validation: active, non-expired, under-cap, class active; code is not a reusable student password; a student enrolls once per class (`class_members` UNIQUE).
- Atomicity: enrollment validation + membership insert + `used_count` increment inside one transaction using row-level locking (`FOR UPDATE`) to prevent race over cap.

## 5. Rate Limiting & Abuse Prevention

| Endpoint | Limit | Response |
| :--- | :--- | :--- |
| `/api/auth/sign-in/email`, `/api/v1/auth/register-student` | `10 req / min / IP` | `429 RATE_LIMITED` + `Retry-After` |
| `POST /api/v1/classes/:classId/codes` | `30 req / min / user` | `429 RATE_LIMITED` + `Retry-After` |
| `POST /api/v1/enrollments` | `10 req / min / user` | `429 RATE_LIMITED` + `Retry-After` |

- Store decision pending `DEC-M02-04`; in-memory local fallback allowed, Upstash Redis recommended for production.
- Limiter keyed safely; IP extraction must not trust arbitrary client headers beyond the approved hosting platform.

## 6. CSRF Protection

- `SameSite=Lax` cookies plus `Origin`/`Referer` verification against `APP_ORIGIN` allowlist on every state-changing (`POST`/`PUT`/`PATCH`/`DELETE`) browser-facing route and Server Action.
- Missing/mismatched origin → `403 FORBIDDEN`.
- Better Auth core handler's built-in CSRF/trusted-origin checks configured with `APP_ORIGIN`/`BETTER_AUTH_URL`.

## 7. Audit Logging

- Events: `USER_ROLE_CHANGED`, `USER_DEACTIVATED`, `CLASS_CODE_CREATED`, `CLASS_CODE_REVOKED`, failed login (rate-limited summary), enrollment.
- Metadata restricted to non-sensitive identifiers (`actor_id`, `entity_type`, `entity_id`, action, ip); never passwords, session tokens, or secrets.
- Depends on `audit_logs` table (`C01-03C`); if absent, record blocker rather than inventing schema.

## 8. Verification Mapping

| Control | Test ID (`TEST-PLAN.md`) |
| :--- | :--- |
| Auth env validation / secret redaction | `T-M02-03`, `T-M02-21` |
| Cookie flags / handler config | `T-M02-05` |
| Registration atomicity & invalid code rejection | `T-M02-06`, `T-M02-07`, `T-M02-16` |
| Session lifecycle / inactive user | `T-M02-09`, `T-M02-10` |
| RBAC & ownership/class isolation | `T-M02-11`, `T-M02-12`, `T-M02-13` |
| Class-code entropy/uniqueness/lifecycle | `T-M02-14`, `T-M02-15` |
| Rate limiting & CSRF | `T-M02-18`, `T-M02-19` |
| Account enumeration & audit logging | `T-M02-20`, `T-M02-22` |
| Checklist verification | `T-M02-23` |

All controls are `NOT RUN` at planning time. OWASP alignment summary: Authentication Cheat Sheet (password policy, no enumeration), Session Management (cookie attrs, rotation on login, logout invalidation, expiry), Access Control (deny by default, server-side checks, ownership validation), CSRF Prevention (SameSite + origin check), Brute Force Protection (rate limits).
