# Database Design

## 1. Overview

This document defines the relational and vector database architecture for the **AI-Powered Electrical Learning Platform** (**SMK Nasional Berbah — Grade X, Phase E, Basic Electricity**) on **Neon PostgreSQL** using **Drizzle ORM** and **`pgvector`**.

*(Note: `AGENTS.md` and `docs/00-governance/` were not present in the repository. This design aligns with [docs/01-discovery/PRD.md](../01-discovery/PRD.md), [docs/02-architecture/MODULE-MAP.md](../02-architecture/MODULE-MAP.md), and [ADR-002](../02-architecture/adr/ADR-002-neon-drizzle-pgvector.md).)*

---

## 2. Core Architectural Guarantees

| Requirement | Database Design Enforcement |
| :--- | :--- |
| **Separate Student Answers from Correct Answers** | `question_options.is_correct` is stored solely on `question_options`; `student_answers` stores `selected_option_id` and `is_correct_snapshot`. |
| **Protect Answer Keys** | `question_options.is_correct` is never selected in student quiz-taking queries; API DTOs omit it until post-submission review (when allowed by teacher policy). |
| **Maintain Assessment History** | `assessment_attempts`, `student_answers`, and `assessment_results` are append-only historical records with `ON DELETE RESTRICT` on referenced assessments/questions that have attempts. |
| **Support Multiple Classes & Teacher Ownership** | `classes.teacher_id` establishes ownership; `class_codes` supports multiple/rotatable codes per class; `class_members` links students to one or more classes. |
| **Prevent Unauthorized Cross-Class Access** | All class-scoped queries join through `class_members` / `classes.teacher_id` on the server; `uuid` primary keys prevent ID enumeration. |
| **Traceable AI Feedback** | `ai_feedback.attempt_id` has a mandatory foreign key to `assessment_attempts.id` and optional `result_id` to `assessment_results.id`. |
| **pgvector RAG Support** | `knowledge_documents` and `knowledge_chunks` store chunked curriculum text and `vector(1536)` embeddings (configurable per `ADR-004` before first index) with an HNSW cosine index. |

---

## 3. Normalization & Consistency Validation

- **Third Normal Form (3NF)**:
  - Repeating groups (options, indicators, answers, messages) are normalized into child tables (`question_options`, `question_indicators`, `student_answers`, `ai_messages`).
  - No transitive dependencies in core reference tables (`subjects`, `learning_objectives`, `learning_modules`, `classes`).
- **Intentional Historical Snapshots (Controlled Denormalization)**:
  - `student_answers.is_correct_snapshot` and `assessment_results.lo_breakdown` preserve exact deterministic grading state even if a teacher later edits question text or option wording for future attempts.
  - `assessment_results.total_score`, `max_score`, and `percentage` are persisted atomically with submission for O(1) analytics and auditability (`NFR-REL-001`).

---

## 4. Transactional Requirements

All multi-table state changes execute inside PostgreSQL `BEGIN ... COMMIT` transactions via Drizzle `db.transaction(async (tx) => { ... })`:

1. **Student Class-Code Registration (`FR-AUTH-002`)**:
   - Lock/validate `class_codes` (`is_active = true`, `expires_at IS NULL OR expires_at > now()`, `max_uses` not exceeded).
   - Insert `users` (`role = 'student'`), insert `class_members`, increment `class_codes.used_count`, and write `audit_logs`.
2. **Assessment Submission & Deterministic Scoring (`FR-ASSESS-003`)**:
   - Verify `assessment_attempts.status = 'in_progress'` (prevent double-submission).
   - Fetch `questions` + `question_options.is_correct` + `question_indicators`.
   - Compute deterministic score and per-LO breakdown in TypeScript.
   - Insert `student_answers` rows, insert `assessment_results`, update `assessment_attempts` (`status = 'submitted'`, `submitted_at = now()`), and upsert `learning_progress`.
3. **RAG Document Re-Indexing (`FR-AI-003`)**:
   - Delete old `knowledge_chunks` for `document_id` and batch-insert new chunks + embeddings atomically so retrieval never sees half-indexed documents.

---

## 5. Migration Strategy (Drizzle Kit + Neon)

- **Schema-as-Code**: Drizzle TypeScript schemas in `src/db/schema/*.ts` are the single source of truth.
- **Branching Workflow**:
  1. Test schema changes on an isolated **Neon dev branch**.
  2. Generate SQL migrations with `drizzle-kit generate` and review SQL manually (especially `pgvector` extension `CREATE EXTENSION IF NOT EXISTS vector;` and HNSW indexes).
  3. Apply to staging branch, run integration tests, then apply to production during maintenance/deploy via `drizzle-kit migrate`.
- **Zero-Downtime Rule**: Additive columns/tables first; never drop or rename live columns without a two-step expand-and-contract migration.
