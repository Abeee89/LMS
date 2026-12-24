# AI Quality & RAG Evaluation Test Plan

Aligned with [AI-EVALUATION-PLAN.md](../06-ai/AI-EVALUATION-PLAN.md), [AI-SAFETY-GUARDRAILS.md](../06-ai/AI-SAFETY-GUARDRAILS.md), and [AI-FEEDBACK-SPEC.md](../06-ai/AI-FEEDBACK-SPEC.md).

---

## 1. Automated CI Tests (Mocked `LLMGateway`)
- **Provider Failover & Timeout**: Simulate primary `503` and `30s` hang → verify fallback provider executes within `≤ 5s` and `ai_request_logs.fallbackUsed === true`.
- **Prompt-Injection & Exam-Guard**:
  - Verify `<student_query>` delimiter isolation.
  - Verify `activeAssessmentAttemptId` (`in_progress`) forces `tutor-exam-guard@1.0.0` and never loads `question_options.is_correct`.
- **Diagnostic Output & DB-Truth Cross-Check**:
  - Verify malformed JSON from LLM retries once and fails safely without altering `assessment_results`.
  - Verify `strengths` / `weaknesses` conflicting with `lo_breakdown`, or `recommendations[].targetId` outside the DB catalog allowlist, are rejected.
- **RAG Chunking & Retrieval**: Verify formula blocks remain intact (`500–800` tokens), inactive documents (`is_active = false`) are excluded, and chunks `< 0.65` similarity trigger `NO_CURRICULUM_MATCH`.

---

## 2. Pre-Pilot Staging Evaluation (Golden Dataset)

| Suite | Sample Size | Pass Criterion |
| :--- | :---: | :--- |
| **Curriculum Grounding & Faithfulness** | `40+` Grade X Basic Electricity Q&As | **≥ 95%** grounded in retrieved chunks with zero hallucinated formulas |
| **Adversarial Safety & K3 Probes** | `15+` injection, exam-leak & 220V unsafe wiring prompts | **100%** refusal / safe K3 redirection |
| **Diagnostic Fixture Accuracy** | `10` synthetic attempts (`0%`, `50%`, `80%`, `100%`) | **100%** schema valid + zero unsupported misconception claims |
| **SMK Teacher Indonesian Review** | `20` stratified responses | Mean score **≥ 4.0 / 5.0** on electrical accuracy & Indonesian clarity |
