# AI System Architecture

## 1. Purpose & Design Boundary

This document defines the educational AI architecture for the **AI-Powered Electrical Learning Platform** (**SMK Nasional Berbah — Grade X, Phase E, Basic Electricity / *Dasar-Dasar Teknik Ketenagalistrikan***).

### Hard Boundaries (Non-Negotiable Invariants)
1. **100% Deterministic Assessment Scoring**: Formal MCQ grading (`FR-ASSESS-003`) runs exclusively in deterministic TypeScript code against `question_options.is_correct`. AI never computes, adjusts, or invents scores.
2. **100% Deterministic Electrical Calculations**: Circuit math (`V`, `I`, `R`, `P`, AC waveform) runs in `src/modules/simulation/engine/`. AI only explains concepts and results.
3. **Evidence-Grounded Diagnostics**: Post-assessment AI feedback (`FR-AI-004`) can only reference verified `student_answers`, `question_indicators`, and `lo_breakdown` from the submitted attempt—never claiming unsupported misconceptions.
4. **Language Policy**: System architecture and code documentation are in **English**; all AI Tutor responses, diagnostic narratives, and recommendations are generated in **Indonesian** for Grade X SMK students.

---

## 2. End-to-End AI Data Flow

```mermaid
flowchart TB
    subgraph Client["Client UI (Indonesian)"]
        TUTOR_UI["Widget Tutor AI Listrik"]
        RES_UI["Halaman Hasil & Diagnostik"]
        ADM_UI["Admin Knowledge Base UI"]
    end

    subgraph Server["Next.js Server Layer (RBAC + Zod Validated)"]
        API_TUTOR["POST /api/v1/ai/tutor"]
        API_SUBMIT["POST /api/v1/attempts/:id/submit"]
        API_KB["POST /api/v1/admin/knowledge-documents"]

        DET_SCORE["Deterministic MCQ Scorer<br/>(0% LLM)"]
        CTX_ASM["Context Assembler<br/>(Module, Material, Sim, Exam Lock)"]
        GUARD["Safety & Prompt Injection Guard"]
        DIAG_SVC["AI Diagnostic & Recommendation Service"]
        RAG_SVC["RAG Retrieval & Indexing Service"]
        PR_REG["Versioned Prompt Registry + Zod Output Validator"]
    end

    subgraph Gateway["LLMGateway (Provider-Independent)"]
        GW["Router + 30s Timeout + <=5s Failover"]
        P1["Primary: Gemini Adapter"]
        P2["Fallback: OpenAI / Anthropic Adapter"]
        EMB["Pinned Embedding Adapter"]
    end

    subgraph DB["Neon PostgreSQL + pgvector"]
        PG_REL["ai_conversations, ai_messages,<br/>ai_feedback, learning_recommendations,<br/>assessment_results, ai_request_logs"]
        PG_VEC["knowledge_documents &<br/>knowledge_chunks (HNSW)"]
    end

    TUTOR_UI --> API_TUTOR --> CTX_ASM --> GUARD --> RAG_SVC
    RAG_SVC <--> PG_VEC
    RAG_SVC --> PR_REG --> GW
    GW --> P1
    P1 -- "Failure / Timeout" --> P2
    PR_REG --> PG_REL

    API_SUBMIT --> DET_SCORE --> PG_REL
    DET_SCORE -. "Async Trigger" .-> DIAG_SVC
    DIAG_SVC --> RAG_SVC
    DIAG_SVC --> PR_REG

    ADM_UI --> API_KB --> RAG_SVC --> EMB
```

---

## 3. Core AI Services (`src/modules/`)

| Module | Responsibilities | Dependencies |
| :--- | :--- | :--- |
| **`ai-gateway`** | Provider abstraction, ordered failover, timeout/retry, token & latency telemetry. | Server env secrets |
| **`rag`** | Curriculum chunking, embedding generation, `pgvector` HNSW cosine similarity retrieval. | `ai-gateway`, `curriculum` |
| **`ai-tutor`** | Context assembly (module/material/simulation/exam lock), conversation history, streaming SSE. | `rag`, `ai-gateway`, `curriculum` |
| **`diagnostics`** | Async post-submission diagnostic analysis, Zod-validated structured feedback, recommendations. | `assessment`, `rag`, `ai-gateway` |
