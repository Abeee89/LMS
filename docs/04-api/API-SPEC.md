# API Specification (`/api/v1`)

## Conventions

- **Base URL**: `/api/v1` (Better Auth core handlers at `/api/auth/*`).
- **Success Envelope**: `{ "data": <T>, "meta"?: { "requestId": string, "pagination"?: { "page": number, "limit": number, "total": number } } }`
- **Error Envelope**: `{ "error": { "code": string, "message": string, "details"?: unknown, "requestId": string } }` (see [API-ERROR-HANDLING.md](./API-ERROR-HANDLING.md)).
- **Rate Limit Tiers**:
  - **Auth Strict**: `10 req / min / IP`
  - **AI / RAG**: `20 req / min / user`
  - **Standard Read/Write**: `120 req / min / user`
  - *(Recommended production store: Upstash Redis; local dev fallback: in-memory sliding window.)*

---

## 1. Authentication Endpoints

### `POST /api/auth/sign-in/email` (Better Auth)
- **Roles**: Public
- **Request**: `{ "email": string, "password": string }`
- **Response (`200`)**: `{ "user": { "id": uuid, "name": string, "email": string, "role": "admin"|"teacher"|"student" }, "session": { "expiresAt": iso8601 } }` + `Set-Cookie` (HTTP-only)
- **Validation**: Valid email; password min 8 chars.
- **Errors**: `401 UNAUTHORIZED` (invalid credentials), `403 FORBIDDEN` (user `inactive`/`suspended`), `429 RATE_LIMITED`.
- **Rate Limit**: Auth Strict (`10/min/IP`).

### `POST /api/auth/sign-out` (Better Auth)
- **Roles**: `admin`, `teacher`, `student`
- **Request**: `{}` (Session cookie required)
- **Response (`200`)**: `{ "data": { "success": true } }` (Clears cookie & deletes `sessions` row).
- **Errors**: `401 UNAUTHORIZED`.
- **Rate Limit**: Standard.

### `POST /api/v1/auth/register-student`
- **Roles**: Public (creates `student` only)
- **Request**: `{ "name": string, "email": string, "password": string, "classCode": string }`
- **Response (`201`)**: `{ "data": { "user": { "id": uuid, "name": string, "role": "student" }, "enrolledClass": { "id": uuid, "name": string } } }` + `Set-Cookie`
- **Validation**: `name` (2–120 chars), valid `email`, `password` (8–128 chars, complexity), `classCode` (trimmed uppercase 6–16 alphanumeric). Atomic transaction validates `class_codes.is_active`, `expires_at`, `max_uses`, and `classes.is_active` (archived class → `400 INVALID_CLASS_CODE`). Duplicate email race → `409 CONFLICT`; created user deleted if the membership transaction fails.
- **Errors**: `400 VALIDATION_ERROR`, `400 INVALID_CLASS_CODE`, `409 CONFLICT` (email already registered), `429 RATE_LIMITED`.
- **Rate Limit**: Auth Strict (`10/min/IP`).

---

## 2. Class Management Endpoints

### `GET /api/v1/classes`
- **Roles**: `admin`, `teacher`, `student`
- **Request**: Query `?academicYear=2026/2027`
- **Response (`200`)**: `{ "data": [{ "id": uuid, "name": string, "academicYear": string, "subjectId": uuid, "teacherName": string, "isActive": boolean }] }`
- **Validation**: Scoped server-side: `teacher` sees own classes (`teacher_id`), `student` sees enrolled classes (`class_members`), `admin` sees all.
- **Errors**: `401 UNAUTHORIZED`.
- **Rate Limit**: Standard.

### `POST /api/v1/classes`
- **Roles**: `teacher`, `admin`
- **Request**: `{ "name": string, "subjectId": uuid, "academicYear": string }`
- **Response (`201`)**: `{ "data": { "id": uuid, "name": string, "initialClassCode": { "id": uuid, "code": string } } }`
- **Validation**: `name` (2–120 chars), `subjectId` must exist. `classes.teacher_id` is always the session user; a client-supplied `teacherId` is ignored. Class and initial class code are created in one transaction (`CREATE` with CSPRNG 8-char code, DB-unique retry). Duplicate `name` + `academicYear` is allowed (`DEC-M04-07`).
- **Errors**: `400 VALIDATION_ERROR`, `403 FORBIDDEN`, `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `GET /api/v1/classes/:classId` *(amended 2027-01-01, `DEC-M04-02`)*
- **Roles**: `admin`, `teacher` (owner only), `student` (active enrolled only)
- **Response (`200`)**: `{ "data": { "id": uuid, "name": string, "academicYear": string, "subjectId": uuid, "subjectName": string, "teacherName": string, "isActive": boolean, "createdAt": iso8601, "activeCodes"?: [{ "id": uuid, "code": string, "maxUses": number\|null, "usedCount": number, "expiresAt": iso8601\|null, "createdAt": iso8601 }] } }` — `activeCodes` is returned only to the owner teacher and admin; it is omitted for students (`AUTHORIZATION-MATRIX.md:26`).
- **Validation**: `classId` UUID. Class code values are never returned to students.
- **Errors**: `400 VALIDATION_ERROR` (invalid UUID), `401 UNAUTHORIZED`, `403 FORBIDDEN` (cross-owner teacher, non-member or removed student), `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `PATCH /api/v1/classes/:classId` *(amended 2027-01-01, `DEC-M04-05`)*
- **Roles**: `teacher` (owner only), `admin`
- **Request**: `{ "name"?: string, "isActive"?: false }` — at least one field required.
- **Response (`200`)**: `{ "data": { "id": uuid, "name": string, "isActive": boolean } }`
- **Validation**: `name` (2–120 chars); `isActive` accepts only `false` (archive/archive-only lifecycle per `DATA-LIFECYCLE.md:8`); `isActive: true` (reactivation) is rejected. Archiving sets `classes.is_active = false` and keeps class codes and memberships intact. No hard delete endpoint is provided (`DELETE` not supported); requests with neither field → `400 VALIDATION_ERROR`. Unknown fields are stripped.
- **Errors**: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN` (cross-owner teacher, student), `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `POST /api/v1/classes/:classId/codes`
- **Roles**: `teacher` (owner only), `admin`
- **Request**: `{ "maxUses"?: number, "expiresAt"?: iso8601, "deactivatePrevious"?: boolean }`
- **Response (`201`)**: `{ "data": { "id": uuid, "code": string, "isActive": true, "expiresAt": iso8601|null } }`
- **Validation**: `classId` UUID; `maxUses >= 1`; `expiresAt` in future. Generates cryptographically random unique 8-char code.
- **Errors**: `403 FORBIDDEN` (not class owner), `404 NOT_FOUND`.
- **Rate Limit**: `30 req / min / user`.

---

## 3. Student Enrollment Endpoints

### `POST /api/v1/enrollments`
- **Roles**: `student`
- **Request**: `{ "classCode": string }`
- **Response (`201`)**: `{ "data": { "classId": uuid, "className": string, "joinedAt": iso8601 } }`
- **Validation**: Active, non-expired, under-capacity `classCode`; active class (`classes.is_active`; archived class → `400 INVALID_CLASS_CODE`); student not already active in class. `classCode` is trimmed/uppercased; unknown body fields (e.g. `studentId`) are stripped. Re-enrollment after removal reactivates the same `class_members` row and increments `used_count` in one transaction (`DEC-M04-03`, `POST /api/v1/enrollments` amended 2027-01-01). A row lock on the code row serializes concurrent enrollments; the `class_codes_usage_check` constraint remains the backstop. No `GET /api/v1/enrollments` handler exists (`FND-M04-04` removed in `C04-02`).
- **Errors**: `400 VALIDATION_ERROR`, `400 INVALID_CLASS_CODE`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 CONFLICT` (already enrolled), `429 RATE_LIMITED`.
- **Rate Limit**: `10 req / min / user`.

### `GET /api/v1/classes/:classId/members`
- **Roles**: `teacher` (owner), `admin`
- **Request**: Query `?status=active|removed` (default `active`)
- **Response (`200`)**: `{ "data": [{ "memberId": uuid, "studentId": uuid, "name": string, "email": string, "status": "active"|"removed", "joinedAt": iso8601 }] }`
- **Validation**: `classId` UUID; `status` ∈ `{active, removed}` (invalid → `400 VALIDATION_ERROR`). Cross-owner teacher → `403 FORBIDDEN`; nonexistent class → `404 NOT_FOUND` (`DEC-M04-09`; amended 2027-01-01 in `C04-03` — previously returned `404` for cross-owner).
- **Errors**: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `POST /api/v1/classes/:classId/members/:studentId/remove`
- **Roles**: `teacher` (owner), `admin` (`DEC-M04-01`, amended 2027-01-01 in `C04-03`)
- **Request**: No body. `classId`, `studentId` are UUID path parameters.
- **Response (`200`)**: `{ "data": { "classId": uuid, "studentId": uuid, "status": "removed", "alreadyRemoved": boolean } }`
- **Validation**: `classId` and `studentId` must be UUIDs. Sets `class_members.status = 'removed'` only; the row and membership history are retained; the student account and `users` data are not modified; `class_codes.used_count` is not decremented. Removal is idempotent (`DEC-M04-10`): an already `removed` membership returns `200` with `alreadyRemoved: true`; a membership that does not exist for the class → `404 NOT_FOUND`.
- **Errors**: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN` (wrong role, non-owner teacher, untrusted origin, inactive user), `404 NOT_FOUND` (class or membership missing), `429 RATE_LIMITED`.
- **Audit**: `CLASS_MEMBER_REMOVED` via `recordAuditEvent` (no-op until `C01-03C`).
- **Rate Limit**: Standard (`120/min/user`).

---

## 4. Material & Module Management Endpoints

### `GET /api/v1/modules` *(implemented 2027-01-02, `C05-01`, `DEC-M05-03`)*
- **Roles**: `admin`, `teacher`, `student`
- **Request**: Query `?subjectId=uuid&status=published|draft|archived` (both optional)
- **Response (`200`)**: `{ "data": [{ "id": uuid, "title": string, "learningObjective": { "id": uuid, "code": string, "validationStatus": string }, "estimatedMinutes": number, "status": string }] }`
- **Validation**: Server-side SQL scoping — `teacher` → own modules (`learning_modules.created_by = session.user.id`); `student` → forced `status = 'published'` and only subjects of classes where an active `class_members` row exists on an `is_active` class (`DEC-M05-03`); `admin` → all. Student-supplied `?status=` is ignored. Results ordered by `sort_order`, `created_at`, `id`.
- **Errors**: `400 VALIDATION_ERROR` (invalid `subjectId`/`status`), `401 UNAUTHORIZED`.
- **Rate Limit**: Standard.

### `POST /api/v1/modules` *(implemented 2027-01-02, `C05-01`)*
- **Roles**: `teacher`, `admin`
- **Request**: `{ "subjectId": uuid, "learningObjectiveId": uuid, "title": string, "summary"?: string, "estimatedMinutes"?: number, "status"?: "draft"|"published" }` (`estimatedMinutes` default `30`, `status` default `draft`; server sets `created_by` from session and `sort_order` to next in subject)
- **Response (`201`)**: `{ "data": { "id": uuid, "title": string, "status": string } }`
- **Validation**: `title` 3–200 chars; `summary` ≤ 2000 chars; `learningObjectiveId` must exist and belong to `subjectId`; `subjectId` must exist. Unknown fields stripped. Audit `MODULE_CREATED`.
- **Errors**: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `POST /api/v1/modules/:moduleId/materials` *(implemented 2027-01-02, `C05-01`, `DEC-M05-01`)*
- **Roles**: `teacher` (owner via `learning_modules.created_by`), `admin`
- **Request**: `{ "title": string, "type": "text"|"diagram"|"video"|"pdf", "contentMarkdown"?: string, "mediaUrl"?: string, "sortOrder"?: number }`
- **Response (`201`)**: `{ "data": { "id": uuid, "moduleId": uuid, "title": string, "type": string } }`
- **Validation**: `title` 3–200 chars; `type = 'text'` requires non-empty `contentMarkdown`; `diagram`/`video`/`pdf` require `https://` `mediaUrl` with no embedded credentials (`DEC-M05-04`); `contentMarkdown` is sanitized (script/iframe/object/embed/form tags, inline `on*` handlers, `javascript:`/`vbscript:`/`data:text/html` removed) before persistence; `sortOrder` defaults to next in module. Unknown fields stripped. Audit `MATERIAL_CREATED`.
- **Errors**: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN` (wrong role, cross-owner teacher, untrusted origin, inactive user), `404 NOT_FOUND` (module missing).
- **Rate Limit**: Standard.

---

## 5. Assessment Endpoints

### `GET /api/v1/assessments`
- **Roles**: `admin`, `teacher`, `student`
- **Request**: Query `?classId=uuid`
- **Response (`200`)**: `{ "data": [{ "id": uuid, "classId": uuid, "title": string, "passingScore": number, "timeLimitMinutes": number|null, "status": string }] }`
- **Validation**: `student` sees only `published` assessments in enrolled classes.
- **Errors**: `403 FORBIDDEN` (not enrolled in `classId`).
- **Rate Limit**: Standard.

### `POST /api/v1/assessments`
- **Roles**: `teacher` (class owner), `admin`
- **Request**: `{ "classId": uuid, "title": string, "description"?: string, "passingScore": number, "timeLimitMinutes"?: number, "maxAttempts"?: number, "showCorrectAfterSubmit"?: boolean }`
- **Response (`201`)**: `{ "data": { "id": uuid, "title": string, "status": "draft" } }`
- **Validation**: `passingScore` 0–100; `timeLimitMinutes >= 1`; `maxAttempts >= 1`.
- **Errors**: `400 VALIDATION_ERROR`, `403 FORBIDDEN`.
- **Rate Limit**: Standard.

### `GET /api/v1/assessments/:assessmentId`
- **Roles**: `admin`, `teacher`, `student`
- **Response (`200`)**: Assessment metadata + questions + options. **Security**: If `role === 'student'`, `question_options.is_correct` is **strictly omitted**.
- **Errors**: `403 FORBIDDEN`, `404 NOT_FOUND`.
- **Rate Limit**: Standard.

---

## 6. Question Bank Endpoints

### `POST /api/v1/assessments/:assessmentId/questions`
- **Roles**: `teacher` (owner), `admin`
- **Request**: `{ "prompt": string, "imageUrl"?: string, "points": number, "options": [{ "label": "A"|"B"|"C"|"D"|"E", "optionText": string, "isCorrect": boolean }], "indicators": [{ "learningObjectiveId": uuid, "indicatorCode": string, "indicatorText": string }] }`
- **Response (`201`)**: `{ "data": { "id": uuid, "prompt": string, "optionsCount": number } }`
- **Validation**: `options.length >= 4`; **exactly 1** option has `isCorrect === true`; `indicators.length >= 1`; `points > 0`.
- **Errors**: `400 VALIDATION_ERROR`, `403 FORBIDDEN`, `409 CONFLICT` (cannot mutate if attempts exist unless creating new version).
- **Rate Limit**: Standard.

### `DELETE /api/v1/questions/:questionId`
- **Roles**: `teacher` (owner), `admin`
- **Response (`200`)**: `{ "data": { "deleted": true } }`
- **Validation**: Blocked if `student_answers` references `questionId` (`ON DELETE RESTRICT`).
- **Errors**: `403 FORBIDDEN`, `404 NOT_FOUND`, `409 CONFLICT`.
- **Rate Limit**: Standard.

---

## 7. Assessment Submission Endpoints

### `POST /api/v1/assessments/:assessmentId/attempts`
- **Roles**: `student` (enrolled in assessment's class)
- **Request**: `{}`
- **Response (`201`)**: `{ "data": { "attemptId": uuid, "attemptNumber": number, "startedAt": iso8601, "expiresAt": iso8601|null } }`
- **Validation**: Assessment `status === 'published'`; `attemptNumber <= maxAttempts` (if set).
- **Errors**: `403 FORBIDDEN`, `409 CONFLICT` (max attempts reached or active attempt exists).
- **Rate Limit**: `30 req / min / user`.

### `POST /api/v1/attempts/:attemptId/submit`
- **Roles**: `student` (attempt owner only)
- **Request**: `{ "answers": [{ "questionId": uuid, "selectedOptionId": uuid|null }] }`
- **Response (`200`)**: `{ "data": { "attemptId": uuid, "totalScore": number, "maxScore": number, "percentage": number, "passed": boolean, "loBreakdown": Record<string, { "correct": number, "total": number, "accuracy": number }> } }`
- **Validation**: `attempt.status === 'in_progress'`; executes deterministic scoring inside DB transaction (`NFR-REL-001`, `≤ 500 ms`); triggers async `ai_feedback` generation.
- **Errors**: `403 FORBIDDEN`, `404 NOT_FOUND`, `409 ATTEMPT_ALREADY_SUBMITTED`.
- **Rate Limit**: `15 req / min / user`.

---

## 8. Assessment Results Endpoints

### `GET /api/v1/attempts/:attemptId/result`
- **Roles**: `student` (owner), `teacher` (class owner), `admin`
- **Response (`200`)**: Result summary + per-question review (`selectedOptionId`, `isCorrectSnapshot`, and `correctOptionId` only if teacher/admin OR `showCorrectAfterSubmit === true`).
- **Errors**: `403 FORBIDDEN`, `404 NOT_FOUND`, `409 CONFLICT` (attempt not yet submitted).
- **Rate Limit**: Standard.

### `GET /api/v1/students/me/attempts`
- **Roles**: `student`
- **Request**: Query `?classId=uuid&page=1&limit=20`
- **Response (`200`)**: Paginated list of student's past assessment attempts and scores (`FR-ASSESS-004`).
- **Rate Limit**: Standard.

---

## 9. AI Feedback & Recommendations Endpoints

### `GET /api/v1/attempts/:attemptId/feedback`
- **Roles**: `student` (owner), `teacher` (class owner), `admin`
- **Response (`200`)**: `{ "data": { "id": uuid, "attemptId": uuid, "status": "pending"|"completed"|"failed", "summaryMarkdown": string|null, "weakObjectives": string[], "providerUsed": string } }`
- **Errors**: `403 FORBIDDEN`, `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `GET /api/v1/recommendations`
- **Roles**: `student`
- **Response (`200`)**: `{ "data": [{ "id": uuid, "targetType": "module"|"simulation"|"flashcard", "targetId": uuid, "reason": string }] }`
- **Rate Limit**: Standard.

---

## 10. AI Tutor Endpoints

### `POST /api/v1/ai/tutor`
- **Roles**: `student`, `teacher`
- **Request**: `{ "conversationId"?: uuid, "message": string, "context": { "moduleId"?: uuid, "simulationId"?: uuid, "activeAssessmentAttemptId"?: uuid } }`
- **Response (`200`)**: `text/event-stream` (Server-Sent Events streaming grounded response + final `citations` event).
- **Validation**: `message` 1–2000 chars; prompt-injection delimiter wrapping; if `activeAssessmentAttemptId` is `in_progress`, system prompt enforces Socratic refusal of direct quiz answers.
- **Errors**: `400 VALIDATION_ERROR`, `429 RATE_LIMITED`, `503 AI_PROVIDER_UNAVAILABLE`.
- **Rate Limit**: AI / RAG (`20 req / min / user`).

### `GET /api/v1/ai/conversations`
- **Roles**: `student`, `teacher`
- **Response (`200`)**: List of user's own `ai_conversations` + recent message counts.
- **Rate Limit**: Standard.

---

## 11. Simulation Persistence Endpoints

### `GET /api/v1/simulations`
- **Roles**: `admin`, `teacher`, `student`
- **Request**: Query `?moduleId=uuid`
- **Response (`200`)**: List of simulation presets (`id`, `code`, `title`, `engineType`, `defaultConfig`).
- **Rate Limit**: Standard.

### `POST /api/v1/simulations/:simulationId/attempts`
- **Roles**: `student`
- **Request**: `{ "inputState": Record<string, unknown>, "computedOutput": Record<string, unknown>, "completed": boolean, "durationSeconds": number }`
- **Response (`201`)**: `{ "data": { "id": uuid, "completed": boolean, "xpAwarded": number } }`
- **Validation**: `durationSeconds >= 0`; server optionally validates `computedOutput` using shared pure TS simulation engine.
- **Errors**: `400 VALIDATION_ERROR`, `404 NOT_FOUND`.
- **Rate Limit**: `60 req / min / user`.

---

## 12. Learning Analytics & Progress Endpoints

### `GET /api/v1/analytics/classes/:classId`
- **Roles**: `teacher` (class owner), `admin`
- **Request**: Query `?moduleId=uuid`
- **Response (`200`)**: `{ "data": { "averageScore": number, "completionRate": number, "loMastery": [{ "loCode": string, "avgAccuracy": number, "belowThresholdCount": number }], "flaggedStudents": [{ "studentId": uuid, "name": string, "weakLOs": string[] }] } }`
- **Errors**: `403 FORBIDDEN`, `404 NOT_FOUND`.
- **Rate Limit**: Standard.

### `GET /api/v1/progress/me`
- **Roles**: `student`
- **Response (`200`)**: `{ "data": { "overallCompletionPct": number, "loProgress": [{ "loId": uuid, "code": string, "status": string, "masteryScore": number|null }], "xp": { "totalXp": number, "streakDays": number } } }`
- **Rate Limit**: Standard.

---

## 13. Admin Endpoints

### `GET /api/v1/admin/users` & `POST /api/v1/admin/users` & `PATCH /api/v1/admin/users/:userId`
- **Roles**: `admin` only
- **Request (`POST`)**: `{ "name": string, "email": string, "password": string, "role": "admin"|"teacher"|"student" }`
- **Request (`PATCH`)**: `{ "role"?: "admin"|"teacher"|"student", "status"?: "active"|"inactive"|"suspended" }`
- **Validation**: Deactivating a user revokes all `sessions` rows for `userId` and writes `audit_logs`.
- **Errors**: `403 FORBIDDEN`, `409 CONFLICT`.
- **Rate Limit**: Standard.

### `PUT /api/v1/admin/ai-providers`
- **Roles**: `admin` only
- **Request**: `{ "providers": [{ "provider": "gemini"|"openai"|"anthropic", "model": string, "priority": number, "isActive": boolean }] }`
- **Validation**: API keys are stored in server env/encrypted secrets—never returned in `GET` responses (`NFR-SEC-003`).
- **Rate Limit**: `20 req / min / user`.

### `POST /api/v1/admin/knowledge-documents`
- **Roles**: `admin`, `teacher`
- **Request**: `{ "moduleId"?: uuid, "title": string, "contentMarkdown": string }`
- **Response (`202` / `201`)**: Chunks text, generates embeddings via `LLMGateway.embedText()`, and atomically replaces `knowledge_chunks`.
- **Rate Limit**: `10 req / min / user`.

### `GET /api/v1/admin/audit-logs`
- **Roles**: `admin` only
- **Request**: Query `?actorId=uuid&action=string&page=1&limit=50`
- **Response (`200`)**: Paginated immutable audit log records.
- **Rate Limit**: Standard.
