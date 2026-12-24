# Data Lifecycle & Retention Strategy

## 1. Retention Policy by Data Category

| Data Category | Tables | Retention Policy | Deletion / Archival Mechanism |
| :--- | :--- | :--- | :--- |
| **Transient Auth** | `sessions` | Expire after session TTL (e.g., 7 days); purge expired rows after 30 days. | Scheduled cleanup job (`DELETE WHERE expires_at < now() - interval '30 days'`). |
| **Academic & Assessment Records** | `assessment_attempts`, `student_answers`, `assessment_results`, `ai_feedback` | Retained for the full academic year + school archival period (minimum 3 years). | **No hard delete** (`ON DELETE RESTRICT`); archive old classes via `classes.is_active = false`. |
| **Curriculum & Simulations** | `learning_modules`, `learning_materials`, `simulations`, `assessments` | Retained indefinitely while referenced by student history. | Soft-archive via `status = 'archived'` rather than hard delete. |
| **AI Tutor Conversations** | `ai_conversations`, `ai_messages` | Retained for 1 academic year (or until student account removal). | Eligible for archival/anonymization after cohort graduation. |
| **Notifications** | `notifications` | Read notifications purged after 90 days. | Scheduled cleanup (`WHERE is_read = true AND created_at < now() - interval '90 days'`). |
| **Audit Logs** | `audit_logs` | Minimum 2 years for security & academic integrity auditing. | **Append-only / Immutable**; `actor_id` set to `NULL` if user is ever removed. |

---

## 2. PII & Student Privacy Rules

- `users.password_hash` is never returned by any query outside `auth`.
- `student_notes` and `flashcards` are private to `student_id`.
- Teacher analytics queries only access students actively enrolled in classes owned by that `teacher_id`.
- Backups are managed via Neon Point-in-Time Recovery (PITR) on production branches.
