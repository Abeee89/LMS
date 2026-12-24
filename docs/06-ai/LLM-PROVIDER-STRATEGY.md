# Multi-Provider LLM Strategy

## 1. Provider-Independent Service Layer (`LLMGateway`)

Per `FR-AI-002` and [ADR-004](../02-architecture/adr/ADR-004-multi-provider-llm-gateway.md), no feature module (`ai-tutor`, `diagnostics`, `rag`) imports vendor SDKs directly. All calls pass through `LLMGateway` (implemented over AI SDK / thin provider adapters):

```typescript
export interface LLMGateway {
  streamText(req: LLMTextRequest): Promise<LLMStreamResult>;
  generateText(req: LLMTextRequest): Promise<LLMTextResult>;
  generateObject<T>(req: LLMObjectRequest<T>): Promise<LLMObjectResult<T>>;
  embedText(req: LLMEmbeddingRequest): Promise<LLMEmbeddingResult>;
}
```

---

## 2. Chat & Structured Generation Failover Policy

| Order | Illustrative Provider Role | Timeout | Failover Trigger |
| :---: | :--- | :---: | :--- |
| **1 (Primary)** | Google Gemini (e.g., `gemini-2.5-flash` / configurable via Admin) | `30,000 ms` | HTTP `429`, `5xx`, network error, or timeout |
| **2 (Fallback)** | OpenAI / Anthropic / OpenAI-compatible endpoint | `30,000 ms` | Initiates within `≤ 5 seconds` of primary failure (`NFR-REL-002`) |
| **3 (Exhausted)** | Graceful Degradation | — | Returns `503 AI_PROVIDER_UNAVAILABLE`; core LMS, simulations & MCQ scoring remain unaffected |

- **Retry Rule**: Maximum 1 immediate retry on transient `502/503` before switching to the fallback provider. Do not retry `400` schema/content errors on the same provider.
- **Configuration & Secret Isolation (`NFR-SEC-003`)**:
  - Provider priority, active flags, and model IDs are stored in `llm_provider_configs` (editable by `Admin` via `PUT /api/v1/admin/ai-providers`).
  - API keys (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`) live **only** in server environment variables and are never serialized to clients.

---

## 3. Embedding Provider Consistency Policy

> [!IMPORTANT]
> Unlike chat generation, vector embeddings are **not interchangeable at query time**. Mixing embeddings from different models or dimensions inside one `pgvector` HNSW index invalidates cosine similarity scores.

1. **Pinned Embedding Model**: One active embedding model (e.g., `1536`-dim OpenAI `text-embedding-3-small` or `768`-dim Gemini `text-embedding-004` matching the deployed `knowledge_chunks.embedding` schema) is pinned per index generation.
2. **Version Metadata**: Each `knowledge_chunks` batch records `embedding_model` and `prompt/chunk_version` in `metadata`.
3. **Migration on Model Switch**: Switching embedding providers requires running an atomic re-indexing job across `knowledge_documents` before querying with the new model.
