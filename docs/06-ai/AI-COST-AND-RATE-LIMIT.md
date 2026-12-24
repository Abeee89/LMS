# AI Cost Control, Token Budgeting & Rate Limiting

## 1. Token Budgets per Feature

| Feature | Max Input Budget | Max Output Tokens | Cost-Control Mechanism |
| :--- | :---: | :---: | :--- |
| **AI Tutor (`tutor-socratic`)** | `~5,000 tokens` | `600 tokens` | History capped at last `8` turns (`≤ 2,000 tokens`); RAG top-`5` chunks (`≤ 2,500 tokens`). |
| **AI Diagnostics (`diagnostic-feedback`)** | `~3,500 tokens` | `900 tokens` | Runs **once** per submitted attempt (`attempt_id` uniqueness guard); skips if already `'completed'`. |
| **RAG Ingestion (`embedText`)** | `800 tokens/chunk` | — | Re-indexes only modified `knowledge_documents` (hash check skips unchanged content). |

---

## 2. Rate Limits & Fair-Use Quotas

Aligned with [API-SPEC.md](../04-api/API-SPEC.md):
- **AI Tutor (`POST /api/v1/ai/tutor`)**:
  - Burst limit: **`20 requests / minute / user`** (`429 RATE_LIMITED` + `Retry-After` header).
  - Daily fair-use cap (Student): **`100 messages / day / student`** (configurable by Admin; prevents classroom abuse/scripted drain).
- **RAG Document Indexing (`POST /api/v1/admin/knowledge-documents`)**:
  - **`10 requests / minute / user`** (`Admin` / `Teacher`).

---

## 3. Telemetry & Cost Observability (`ai_request_logs`)

Every `LLMGateway` call logs non-sensitive execution metrics:
- `requestId`, `userId`, `feature` (`tutor` | `diagnostics` | `rag_embed`)
- `provider`, `model`, `promptVersion`
- `inputTokens`, `outputTokens`, `latencyMs`, `firstTokenMs`
- `fallbackUsed` (`boolean`), `status` (`success` | `timeout` | `error`)

Admin dashboard surfaces daily token consumption and fallback frequency so school administrators can adjust provider priorities or quotas proactively.
