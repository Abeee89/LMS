# Authentication & Role-Based Access Control (RBAC)

## 1. Session & Cookie Security (Better Auth)

- **Authentication Provider**: Better Auth backed by Neon PostgreSQL (`users`, `sessions`).
- **Cookie Flags**:
  - `HttpOnly = true` (prevents XSS JavaScript access to session token).
  - `Secure = true` (enforced in production HTTPS).
  - `SameSite = Lax` (protects against CSRF while allowing normal top-level navigation).
- **Session Validation**: Every protected `/api/v1/*` Route Handler and Server Action calls `getServerSession()` and verifies:
  1. Valid, non-expired `sessions` row exists.
  2. `users.status === 'active'` (inactive/suspended users are rejected with `403 FORBIDDEN`).

---

## 2. CSRF & Origin Protection

- State-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`) verify the `Origin` / `Referer` header against the configured `APP_ORIGIN` allowlist (in addition to `SameSite=Lax` cookies).
- Requests missing a valid origin in browser-facing mutations are rejected with `403 FORBIDDEN`.

---

## 3. Server-Side RBAC & Data Access Isolation

Authorization happens in two mandatory layers on the server:

1. **Role Guard (`requireRole(session, allowedRoles)`)**:
   - Rejects unauthenticated callers with `401 UNAUTHORIZED`.
   - Rejects authenticated callers lacking the required role (`admin`, `teacher`, `student`) with `403 FORBIDDEN`.
2. **Resource Ownership & Class Isolation Guard**:
   - **Teacher**: Can read/modify only `classes`, `class_codes`, `assessments`, and `analytics` where `classes.teacher_id === session.user.id`.
   - **Student**: Can read/attempt only `assessments` and `modules` belonging to classes where an active `class_members` record exists for `session.user.id`, and can read/write only their own `assessment_attempts`, `ai_conversations`, `student_notes`, and `flashcards`.
   - **Admin**: System-wide access, audited via `audit_logs`.

---

## 4. Prompt Injection & AI Guardrails

- **Context Delimiting**: User messages to `/api/v1/ai/tutor` are strictly placed in the `user` message role and wrapped in XML/markdown delimiters (`<student_query>...</student_query>`), never interpolated into system instructions.
- **Active Assessment Lock**: When `context.activeAssessmentAttemptId` maps to an `in_progress` attempt, the system prompt instructs the model to refuse giving direct answers or solving the exact test item, offering conceptual hints only.
- **Secret Isolation**: `LLMGateway` keys live exclusively in server environment variables (`NFR-SEC-003`).
