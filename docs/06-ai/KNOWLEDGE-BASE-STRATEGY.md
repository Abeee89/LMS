# Knowledge Base & Indexing Strategy

## 1. Document Sources & Curriculum Validation Gate

Knowledge base content (`knowledge_documents`) feeds RAG retrieval for Grade X Phase E Basic Electricity:
1. **Approved Modules & Materials**: Synced from `learning_modules` / `learning_materials` (`Markdown` prose, worked examples, K3 checklists).
2. **Uploaded Reference PDFs / Handouts**: Uploaded by `Admin` or `Teacher` via `POST /api/v1/admin/knowledge-documents` (converted to clean Markdown before chunking).
3. **School Validation Flag**: Documents linked to `REQUIRING_SCHOOL_VALIDATION` objectives carry metadata `validationStatus: "REQUIRING_SCHOOL_VALIDATION"` until SMK Nasional Berbah teachers validate official CP/ATP materials (`BLOCKERS.md` `BLK-01`).

---

## 2. Chunking & Metadata Rules

| Parameter | Setting | Rationale |
| :--- | :--- | :--- |
| **Chunk Size** | `500–800 tokens` (approx. 1,800–2,800 chars) | Balances focused retrieval with complete conceptual explanations. |
| **Chunk Overlap** | `80–100 tokens` | Prevents splitting definitions or multi-step Ohm's Law worked examples across boundaries. |
| **Boundary Preservation** | Heading-aware (`#`, `##`, `###`) + atomic formula blocks | Never split mid-equation (e.g., $R_{\text{total}} = R_1 + R_2$) or mid-table. |
| **Required Metadata** | `{ moduleId, loCode, validationStatus, embeddingModel, chunkVersion }` | Enables scoped filtering and clean re-indexing. |

---

## 3. Atomic Ingestion & Lifecycle

1. Teacher/Admin publishes or updates a module or uploads a curriculum document.
2. Server normalizes text, splits into chunks, and calls `LLMGateway.embedText()` in batches.
3. Inside a Neon PostgreSQL transaction (`DATABASE-DESIGN.md`), old `knowledge_chunks` for that `document_id` are deleted and new chunks inserted atomically.
4. Archiving or unpublishing a module sets `knowledge_documents.is_active = false`, immediately excluding it from RAG queries without losing audit history.
