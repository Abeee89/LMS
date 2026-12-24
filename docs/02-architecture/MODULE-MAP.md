# Module Map & Data Ownership

## 1. Domain Modules

The application is partitioned into cohesive server-side domain modules under `src/modules/`. Cross-module interaction is permitted **only through exported service functions**, never by directly querying another module's internal database tables.

| Module | Responsibility | Owned Entities / Tables | Allowed Dependencies |
| :--- | :--- | :--- | :--- |
| **`auth`** | Better Auth configuration, session lookup, RBAC guards (`requireRole`), Admin user management. | `users`, `sessions`, `accounts`, `verifications` | None (foundational) |
| **`classroom`** | Class creation, Teacher-generated unique class codes, student enrollment validation. | `classes`, `class_enrollments`, `class_codes` | `auth` |
| **`curriculum`** | CP/ATP mapping metadata, Learning Objectives (`LO-xxx`), Learning Modules, Materials, Multimedia refs. | `learning_objectives`, `modules`, `materials` | `auth`, `classroom` |
| **`simulation`** | Pure TS deterministic electrical circuit math engine, simulation presets, simulation session/milestone logging. | `simulations`, `simulation_runs` | `auth`, `curriculum` |
| **`assessment`** | MCQ bank, Teacher assessment authoring, 100% deterministic scoring, attempt & answer history. | `assessments`, `questions`, `question_options`, `assessment_attempts`, `attempt_answers` | `auth`, `classroom`, `curriculum` |
| **`rag`** | Document chunking, embedding generation, `pgvector` similarity retrieval. | `knowledge_documents`, `knowledge_chunks` | `curriculum`, `ai-gateway` |
| **`ai-gateway`** | Multi-provider LLM adapter registry, fallback routing, timeouts, token/latency telemetry. | `llm_provider_configs`, `ai_request_logs` | `auth` |
| **`ai-tutor`** | Context-aware Socratic tutor chat, active-assessment guardrails, conversation history. | `tutor_conversations`, `tutor_messages` | `auth`, `curriculum`, `rag`, `ai-gateway` |
| **`diagnostics`** | Post-assessment AI diagnostic feedback & personalized learning recommendations. | `diagnostic_reports`, `learning_recommendations` | `assessment`, `curriculum`, `rag`, `ai-gateway` |
| **`analytics`** | Teacher/Admin dashboards, student progress (`LO` mastery), learning history timeline. | `learning_events`, `objective_progress` | `classroom`, `curriculum`, `assessment`, `simulation` |
| **`study-tools`** | Student personal notes & flashcards (flip-card study state). | `student_notes`, `flashcard_decks`, `flashcards` | `auth`, `curriculum` |
| **`gamification`** | Deterministic XP calculation, achievement badges, daily study streaks. | `user_xp`, `badges`, `user_badges`, `study_streaks` | `auth`, `analytics` |

---

## 2. Internal Communication Rules

1. **No Circular Dependencies**: Dependency direction flows strictly downward/inward toward `auth` and `curriculum`.
2. **Event / Hook Pattern for Side Effects**: When `assessment.submitAttempt()` completes deterministic scoring, it persists the score immediately and emits/triggers non-blocking follow-ups (`analytics.recordProgress`, `gamification.awardXp`, `diagnostics.generateAsync`).
3. **Pure Simulation Core**: `src/modules/simulation/engine/` has **zero** server/DB imports so it can execute both in the browser (for ≥ 30 FPS UI) and in Node/Vitest (for unit tests and optional server verification).
