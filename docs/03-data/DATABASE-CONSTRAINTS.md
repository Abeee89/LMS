# Database Constraints & Cascading Behavior

## 1. Unique Constraints

| Table | Constraint | Purpose |
| :--- | :--- | :--- |
| `users` | `UNIQUE (email)` | Prevent duplicate user accounts. |
| `sessions` | `UNIQUE (token)` | Ensure unique session lookup. |
| `subjects` | `UNIQUE (code)` | Unique subject identifier. |
| `class_codes` | `UNIQUE (code)` | Guarantee collision-free class codes (`FR-AUTH-001`). |
| `class_members` | `UNIQUE (class_id, student_id)` | Prevent duplicate enrollment in the same class. |
| `learning_objectives` | `UNIQUE (subject_id, code)` | Unique `LO-xxx` per subject. |
| `simulations` | `UNIQUE (code)` | Unique simulation identifier (`SIM-01`). |
| `assessment_attempts` | `UNIQUE (assessment_id, student_id, attempt_number)` | Prevent duplicate attempt sequence numbers. |
| `student_answers` | `UNIQUE (attempt_id, question_id)` | One answer row per question per attempt. |
| `assessment_results` | `UNIQUE (attempt_id)` | Strictly 1 deterministic result per attempt. |
| `learning_progress` | `UNIQUE (student_id, module_id, learning_objective_id)` | Upsert-safe progress tracking. |
| `user_badges` | `UNIQUE (user_id, badge_id)` | Prevent duplicate badge awards. |

---

## 2. Check & Domain Constraints

| Table | Check Constraint | Purpose |
| :--- | :--- | :--- |
| `class_codes` | `CHECK (used_count >= 0 AND (max_uses IS NULL OR used_count <= max_uses))` | Enforce optional enrollment cap atomically. |
| `questions` | `CHECK (points > 0)` | Ensure positive question weights. |
| `assessments` | `CHECK (passing_score >= 0 AND passing_score <= 100)` | Valid percentage threshold. |
| `assessment_results` | `CHECK (total_score >= 0 AND max_score >= total_score AND percentage >= 0 AND percentage <= 100)` | Guarantee deterministic score bounds. |
| `learning_progress` | `CHECK (mastery_score IS NULL OR (mastery_score >= 0 AND mastery_score <= 100))` | Valid mastery percentage. |

> [!IMPORTANT]
> **Single Correct Option Enforcement**: `question_options` uses a partial unique index `UNIQUE (question_id) WHERE is_correct = true` (see [INDEXING-STRATEGY.md](./INDEXING-STRATEGY.md)) to guarantee at the database level that each MCQ has **at most one** correct answer.

---

## 3. Foreign Key Cascading Behavior

| Relationship | `ON DELETE` Rule | Rationale |
| :--- | :--- | :--- |
| `sessions.user_id → users.id` | `CASCADE` | Deleting a user removes active sessions. |
| `classes.teacher_id → users.id` | `RESTRICT` | Cannot delete a teacher who owns active classes without reassignment. |
| `class_codes.class_id → classes.id` | `CASCADE` | Codes belong strictly to their class. |
| `class_members.class_id → classes.id` | `CASCADE` | Membership ends if class is deleted. |
| `learning_materials.module_id → learning_modules.id` | `CASCADE` | Materials belong to their module. |
| `question_options.question_id → questions.id` | `CASCADE` | Options belong to their question. |
| `assessment_attempts.assessment_id → assessments.id` | `RESTRICT` | **Preserves assessment history**; assessments with attempts must be archived, not deleted. |
| `student_answers.attempt_id → assessment_attempts.id` | `CASCADE` | Answers belong to their attempt. |
| `student_answers.question_id → questions.id` | `RESTRICT` | **Protects historical answer integrity**; questions with attempts cannot be hard-deleted. |
| `assessment_results.attempt_id → assessment_attempts.id` | `CASCADE` | Result is 1:1 with its attempt. |
| `ai_feedback.attempt_id → assessment_attempts.id` | `CASCADE` | Feedback is tied to its attempt. |
| `ai_messages.conversation_id → ai_conversations.id` | `CASCADE` | Messages belong to their conversation. |
| `knowledge_chunks.document_id → knowledge_documents.id` | `CASCADE` | Re-indexing or removing a document cleans up its chunks. |
| `audit_logs.actor_id → users.id` | `SET NULL` | **Audit logs are immutable**; user deletion preserves the audit trail. |
