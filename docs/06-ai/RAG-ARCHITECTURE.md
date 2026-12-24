# RAG Architecture (`pgvector`)

## 1. Overview

Retrieval-Augmented Generation (RAG) grounds the **AI Tutor** and **AI Diagnostic Feedback** in teacher-approved Grade X Phase E Basic Electricity materials stored in **Neon PostgreSQL (`pgvector`)** (`FR-AI-003`).

---

## 2. Retrieval Pipeline

```mermaid
sequenceDiagram
    participant SVC as AI Tutor / Diagnostics
    participant EMB as LLMGateway.embedText()
    participant DB as Neon pgvector (HNSW)
    participant CTX as Prompt Context Builder

    SVC->>EMB: Embed normalized Indonesian query (+ module title)
    EMB-->>SVC: Query vector q
    SVC->>DB: Cosine similarity search (is_active = true, optional moduleId filter, topK = 5)
    DB-->>SVC: Top-5 chunks + similarity score
    SVC->>SVC: Filter chunks >= minSimilarity (0.65)
    alt >= 1 Relevant Chunk Found
        SVC->>CTX: Inject chunks + [Document Title / Section] citations
    else 0 Relevant Chunks Found
        SVC->>CTX: Inject "NO_CURRICULUM_MATCH" flag (Cite-or-Abstain mode)
    end
```

---

## 3. Retrieval Strategy & Hybrid Filtering

1. **Context-First Pre-Filtering**:
   - When the student opens the AI Tutor from a specific module (`moduleId`), retrieval runs two passes:
     - *Pass A (Scoped)*: Top-3 chunks where `knowledge_documents.module_id = moduleId` and `is_active = true`.
     - *Pass B (Cross-Module)*: Top-2 chunks across all active subject documents (supports prerequisite questions like Ohm's Law during Series/Parallel study).
2. **Similarity Threshold (`minSimilarity = 0.65`)**:
   - Chunks below `0.65` cosine similarity are discarded to avoid injecting noisy/unrelated context.
3. **Cite-or-Abstain Behavior**:
   - Every injected chunk carries `[Sumber: <title> | Bab <chunk_index>]`.
   - If zero chunks pass the threshold on a factual curriculum question, the tutor transparently states in Indonesian that the topic is not in the current module reference rather than inventing school-specific rules.
4. **HNSW Query Parameters**:
   - Uses `idx_knowledge_chunks_embedding_hnsw` (`vector_cosine_ops`, `m = 16`, `ef_construction = 64` per [INDEXING-STRATEGY.md](../03-data/INDEXING-STRATEGY.md)).
