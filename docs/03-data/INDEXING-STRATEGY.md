# Indexing Strategy

## 1. Relational B-Tree & Partial Indexes

| Table | Index Definition | Query Pattern Optimized |
| :--- | :--- | :--- |
| `sessions` | `idx_sessions_user_id (user_id)` | Session cleanup & user logout all. |
| `sessions` | `idx_sessions_expires_at (expires_at)` | Expired session pruning job. |
| `class_codes` | `idx_class_codes_active_code (code) WHERE is_active = true` | Fast class-code validation on student registration (`FR-AUTH-002`). |
| `class_members` | `idx_class_members_student (student_id, status)` | Student dashboard: list enrolled classes. |
| `class_members` | `idx_class_members_class (class_id, status)` | Teacher roster & cross-class RBAC check. |
| `learning_modules` | `idx_modules_subject_status (subject_id, status, sort_order)` | Student published module list. |
| `question_options` | `uidx_question_single_correct UNIQUE (question_id) WHERE is_correct = true` | Enforces 1 correct option per MCQ + fast key lookup. |
| `question_indicators` | `idx_q_indicators_lo (learning_objective_id)` | Per-LO question filtering & analytics. |
| `assessment_attempts` | `idx_attempts_student_assess (student_id, assessment_id, submitted_at DESC)` | Student assessment history (`FR-ASSESS-004`). |
| `assessment_attempts` | `idx_attempts_assessment_status (assessment_id, status)` | Teacher grading/completion overview. |
| `ai_feedback` | `idx_ai_feedback_attempt (attempt_id)` | Fetch diagnostic feedback for an attempt. |
| `ai_conversations` | `idx_ai_conv_user_updated (user_id, created_at DESC)` | Recent AI Tutor conversations. |
| `ai_messages` | `idx_ai_msg_conv_time (conversation_id, created_at ASC)` | Ordered chat history loading. |
| `learning_progress` | `idx_progress_student_lo (student_id, learning_objective_id)` | Student & teacher LO mastery dashboard (`NFR-PERF-001`). |
| `notifications` | `idx_notif_user_unread (user_id, created_at DESC) WHERE is_read = false` | Unread notification badge & feed. |
| `audit_logs` | `idx_audit_entity (entity_type, entity_id, created_at DESC)` | Security & activity auditing. |

---

## 2. `pgvector` Similarity Index (RAG)

For `knowledge_chunks.embedding` (`vector(1536)`):

```sql
CREATE INDEX idx_knowledge_chunks_embedding_hnsw
ON knowledge_chunks
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
```

- **Why HNSW over IVFFlat**: HNSW provides high recall and sub-20 ms query latency without requiring a training step when teachers/admins add or update curriculum documents.
- **Metadata Pre-Filtering**: Composite B-Tree index `idx_knowledge_chunks_doc (document_id, chunk_index)` supports fast joins to `knowledge_documents.module_id` and `is_active = true`.
