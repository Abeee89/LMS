# AI Tutor Workflow

Covers `FR-AI-001`–`003`, [AI-TUTOR-SPEC.md](../06-ai/AI-TUTOR-SPEC.md), and [AI-SAFETY-GUARDRAILS.md](../06-ai/AI-SAFETY-GUARDRAILS.md).

```mermaid
flowchart TD
    REQ["Student Sends Query via Widget Tutor AI<br/>(POST /api/v1/ai/tutor)"] --> RL["Rate Limit (20/min) & Daily Quota Check"]
    RL --> EXAM{"Active Assessment<br/>in_progress?"}
    EXAM -- "Yes" --> LOCK["Select tutor-exam-guard@1.0.0<br/>(Refuse Quiz Answers)"]
    EXAM -- "No" --> SOC["Select tutor-socratic@1.0.0"]
    LOCK & SOC --> CTX["Assemble Module, Material & Simulation Snapshot"]
    CTX --> RAG["pgvector HNSW Top-5 Retrieval<br/>(similarity >= 0.65)"]
    RAG --> GW["LLMGateway.streamText()<br/>(30s Timeout -> <=5s Fallback)"]
    GW -- "Success" --> STREAM["Stream Indonesian SSE + Source Citations"]
    GW -- "All Failed" --> ERR["503 AI_PROVIDER_UNAVAILABLE<br/>(Graceful Retry UI)"]
    STREAM --> SAVE["Persist ai_messages + ai_request_logs"]
```
