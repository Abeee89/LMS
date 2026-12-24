# Assessment Workflow

Covers `FR-ASSESS-001`–`004` and [AI-ASSESSMENT-SPEC.md](../06-ai/AI-ASSESSMENT-SPEC.md).

```mermaid
sequenceDiagram
    actor T as Teacher
    actor S as Student
    participant API as /api/v1/assessments & /attempts
    participant ENG as Deterministic MCQ Scorer
    participant DB as Neon PostgreSQL

    T->>API: Create Assessment + Questions (>=4 options, 1 is_correct, >=1 LO indicator)
    T->>API: Publish Assessment
    S->>API: POST /api/v1/assessments/:id/attempts
    API->>DB: Verify class_members & maxAttempts -> INSERT in_progress attempt
    API-->>S: Questions + Options (is_correct OMITTED)

    S->>API: POST /api/v1/attempts/:attemptId/submit
    API->>DB: BEGIN TX: verify status == 'in_progress'
    API->>ENG: Compare selectedOptionId vs question_options.is_correct (0% LLM)
    ENG->>DB: INSERT student_answers(is_correct_snapshot) + assessment_results(lo_breakdown)
    ENG->>DB: UPDATE attempt='submitted' + learning_progress + XP
    DB-->>S: 200 OK Deterministic Score (<= 500 ms)
    API-)DB: Trigger Async AI Diagnostic Job (AI-FEEDBACK-WORKFLOW)
```

## Invariants
- Re-submitting a submitted attempt returns `409 ATTEMPT_ALREADY_SUBMITTED`.
- Questions referenced by `student_answers` cannot be hard-deleted (`ON DELETE RESTRICT`).
