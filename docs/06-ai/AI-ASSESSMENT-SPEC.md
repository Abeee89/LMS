# AI Assessment Boundary Specification

## 1. Non-Negotiable Assessment Invariants

Per [PRD.md](../01-discovery/PRD.md) (`FR-ASSESS-003`, `NFR-REL-001`) and [6A_AI & Simulation Planning.md](../../6A_AI%20%26%20Simulation%20Planning.md):

1. **100% Deterministic Scoring**: All formal assessment scores (`total_score`, `max_score`, `percentage`, `passed`, and `lo_breakdown`) are computed solely by deterministic TypeScript logic comparing `student_answers.selected_option_id` against `question_options.is_correct`.
2. **AI Must Not Invent Scores**: No LLM endpoint may compute, override, round, or adjust a student's formal grade.
3. **AI Must Not Invent Answer Keys**: Answer keys (`question_options.is_correct`) are authored and verified exclusively by Teachers/Admins and protected on the server (`AUTH-RBAC.md`).
4. **Zero Student Answer-Key Leakage**: Prompt context builders never receive `question_options.is_correct` for any `in_progress` assessment attempt.

---

## 2. Allowed vs. Prohibited AI Roles in Assessment

| Assessment Stage | Allowed AI Capability | Strictly Prohibited |
| :--- | :--- | :--- |
| **Teacher Authoring (Optional Helper)** | Suggest draft Indonesian MCQ stems or distractors aligned to an `LO-xxx` when requested by a `Teacher`. | Auto-publishing AI-generated questions or setting `is_correct` without explicit Teacher review and confirmation. |
| **During Student Attempt (`in_progress`)** | Explain general Basic Electricity concepts when asked via `Tutor AI`. | Viewing answer keys, hinting which option (`A`–`E`) is correct, or solving exact active quiz items. |
| **At Submission (`POST /submit`)** | **None.** Synchronous deterministic scoring only (`≤ 500 ms`). | Any LLM call inside the grading transaction. |
| **Post-Submission (`submitted`)** | Generate `ai_feedback` and `learning_recommendations` grounded in persisted `assessment_results` (`AI-FEEDBACK-SPEC.md`). | Claiming a question was wrong if `is_correct_snapshot === true`, or inventing unrecorded misconceptions. |
