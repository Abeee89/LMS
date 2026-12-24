# Test Strategy

## 1. Testing Pyramid & Coverage Targets

| Layer | Tooling | Target Scope | Target Coverage / Rule |
| :--- | :--- | :--- | :--- |
| **Unit Tests** | Vitest | `simulation/engine/*`, deterministic MCQ `scoreAttempt()`, Zod schemas, `LLMGateway` failover mocks | **100%** branch coverage on scoring & circuit math |
| **Integration Tests** | Vitest + Neon Test Branch | Drizzle transactions, constraints (`UNIQUE`, `RESTRICT`, partial `is_correct`), API handlers, RBAC | Every `/api/v1/*` endpoint tested for `200/201`, `400`, `401`, `403`, `409` |
| **E2E Browser Tests** | Playwright | Auth + class code, student quiz flow, SVG simulation, Teacher authoring, Admin RBAC | Desktop (`1280×800`) + Mobile (`360×640`) |

---

## 2. Domain-Specific Test Requirements

### A. Authentication & Better Auth Session Testing
- Student registration rejects invalid, expired, inactive, and full (`used_count >= max_uses`) class codes with `400 INVALID_CLASS_CODE`.
- Concurrent student sign-ups against `max_uses = 1` succeed for at most 1 student inside the DB transaction.
- Deactivating a user (`status = 'inactive'`) deletes all active `sessions` rows and rejects subsequent requests with `401`/`403`.
- Auth cookies verified for `HttpOnly`, `SameSite=Lax`, and `Secure` (production).

### B. Server-Side RBAC & Cross-Class Isolation Testing
- Matrix tests verify `Student` receives `403` on all `/teacher/*`, `/admin/*`, and `/api/v1/admin/*` routes.
- `Teacher A` receives `403` when reading or mutating `Teacher B`'s classes, class codes, assessments, or analytics.
- `Student A` (not enrolled in `Class B`) receives `403` on `Class B` assessments, and cannot read `Student B`'s attempts, notes, flashcards, or AI conversations.
- `GET /api/v1/assessments/:id` for `student` is asserted **never** to contain `is_correct` or `isCorrect` anywhere in the JSON payload.

### C. Database & Transaction Testing
- Verify `student_answers` + `assessment_results` + `assessment_attempts` update atomically; simulated mid-transaction error rolls back completely.
- Verify `DELETE /api/v1/questions/:id` returns `409 CONFLICT` once referenced by `student_answers` (`ON DELETE RESTRICT`).

### D. Security Testing
- Verify rate limiters return `429 RATE_LIMITED` + `Retry-After` on auth (`> 10/min/IP`) and AI Tutor (`> 20/min/user`).
- Verify state-changing requests with invalid `Origin` header are blocked (`403`).
- Verify `learning_materials.mediaUrl` rejects `javascript:` and `data:` payloads.
