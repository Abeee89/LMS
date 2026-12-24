# AI Diagnostic Feedback Workflow

Covers `FR-AI-004`–`005` and [AI-FEEDBACK-SPEC.md](../06-ai/AI-FEEDBACK-SPEC.md).

```mermaid
sequenceDiagram
    participant SUB as Deterministic Scorer
    participant DB as Neon PostgreSQL
    participant DIAG as Diagnostics Service
    participant RAG as pgvector RAG
    participant GW as LLMGateway (Zod Object)

    SUB->>DB: Persist assessment_results + ai_feedback(status='pending')
    SUB-)DIAG: Trigger async diagnostic generation(attemptId)
    DIAG->>DB: Fetch verified lo_breakdown, student_answers & catalog allowlist
    DIAG->>RAG: Retrieve chunks for weak LO-xxx indicators
    DIAG->>GW: generateObject(diagnostic-feedback@1.0.0, DiagnosticOutputSchema)
    GW-->>DIAG: Structured JSON (strengths, weaknesses, narrative, recommendations)
    DIAG->>DIAG: Cross-check IDs & LO scores against DB truth
    alt Valid & Grounded
        DIAG->>DB: UPDATE ai_feedback='completed' + INSERT learning_recommendations
    else Validation / Provider Failure
        DIAG->>DB: UPDATE ai_feedback='failed' (Deterministic score unaffected)
    end
```
