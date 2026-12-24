# Security Verification Checklist

Pre-release security checklist aligned with [4_API & Security Planning.md](../../4_API%20%26%20Security%20Planning.md) and [AUTH-RBAC.md](../04-api/AUTH-RBAC.md).

## 1. Server-Side RBAC
- [ ] Every `/api/v1/*` Route Handler and Server Action calls `requireRole()` on the server.
- [ ] Student accounts cannot invoke Teacher or Admin endpoints (`403 Forbidden` verified by integration tests).
- [ ] Admin role assignment (`PATCH /api/v1/admin/users/:id`) is restricted strictly to `admin`.

## 2. Session Validation & Secure Cookies
- [ ] Session cookies are set with `HttpOnly`, `SameSite=Lax`, and `Secure` (in production).
- [ ] Expired sessions or `inactive`/`suspended` user accounts are rejected with `401`/`403` and cannot access cached data.
- [ ] Deactivating a user immediately deletes/invalidates all active `sessions` rows.

## 3. Input Validation
- [ ] 100% of API request bodies, query params, and path UUIDs are validated via Zod schemas before reaching domain services.
- [ ] `learning_materials.mediaUrl` rejects `javascript:` or non-HTTPS URLs.

## 4. Rate Limiting
- [ ] Auth endpoints (`/api/auth/sign-in/email`, `/api/v1/auth/register-student`) enforce strict rate limiting (`10/min/IP`) to prevent brute force & class-code guessing.
- [ ] AI Tutor (`/api/v1/ai/tutor`) enforces per-user rate limiting (`20/min/user`) to prevent quota exhaustion.

## 5. CSRF Considerations
- [ ] State-changing endpoints verify `Origin`/`Referer` against `APP_ORIGIN` in addition to `SameSite=Lax` cookies.

## 6. API Key & Secret Protection
- [ ] `DATABASE_URL`, `BETTER_AUTH_SECRET`, and all LLM provider API keys exist only in server-side env vars (`NFR-SEC-003`).
- [ ] `GET` Admin AI provider endpoints never serialize API keys or secrets to the browser.

## 7. Prompt Injection Defense & Academic Integrity
- [ ] Student queries to `/api/v1/ai/tutor` are wrapped in delimited user blocks (`<student_query>`) and never concatenated into system instructions.
- [ ] Active-assessment guardrail (`activeAssessmentAttemptId` in `in_progress` state) prevents the AI Tutor from outputting direct quiz answers.
- [ ] `question_options.is_correct` is never returned in `GET /api/v1/assessments/:id` for `student` role.

## 8. Data Access Isolation
- [ ] Teachers can only access classes, members, assessments, and analytics where `classes.teacher_id === session.user.id`.
- [ ] Students can only access published modules/assessments for classes in which they hold an active `class_members` record.
- [ ] Students can only view their own `assessment_attempts`, `ai_conversations`, `student_notes`, and `flashcards`.

## 9. Audit Logging
- [ ] Security-sensitive events (`USER_ROLE_CHANGED`, `USER_DEACTIVATED`, `CLASS_CODE_CREATED`, `ASSESSMENT_SUBMITTED`, `AI_PROVIDER_UPDATED`) write immutable rows to `audit_logs`.
- [ ] Logs never record plaintext passwords, session tokens, or LLM API keys.
