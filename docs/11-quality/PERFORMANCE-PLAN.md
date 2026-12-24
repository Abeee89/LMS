# Performance & Load Verification Plan

Aligned with `NFR-PERF-001`, `NFR-PERF-002`, `NFR-PERF-003`, and `NFR-REL-002`.

---

## 1. Performance Benchmarks

| Metric | Target | Measurement Method |
| :--- | :---: | :--- |
| **Core API Latency (p95)** | **≤ 500 ms** | k6 / Autocannon load test at **100 concurrent virtual users** (1 SMK computer lab cohort + mobile users) on `/modules`, `/assessments/:id`, `/attempts/:id/submit`, `/progress/me`. |
| **Simulation Calculation Latency** | **< 50 ms** (UI **≥ 30 FPS**) | Vitest `performance.now()` micro-benchmark across `SIM-01`–`SIM-09` (`< 1 ms` expected) + Playwright frame timing during rapid slider scrubs. |
| **RAG `pgvector` Retrieval** | **≤ 50 ms** | PostgreSQL `EXPLAIN ANALYZE` verifying `idx_knowledge_chunks_embedding_hnsw` index scan on seeded chunks. |
| **AI Tutor First-Token Latency** | **≤ 3.0 s** (median) | End-to-end SSE timing telemetry (`firstTokenMs` in `ai_request_logs`) under normal provider health. |
| **LLM Failover Switch Time** | **≤ 5.0 s** | Automated test simulating primary `503`/hang verifying failover completion overhead. |
| **Frontend Web Vitals (Lab & Mobile)** | **LCP ≤ 2.5 s**, **CLS ≤ 0.1** | Lighthouse / Playwright performance trace on 4G mobile throttling profile. |

---

## 2. Bottleneck Mitigations Verified Under Load
- `POST /api/v1/attempts/:id/submit` never awaits LLM calls (diagnostics run asynchronously).
- Composite B-Tree indexes (`INDEXING-STRATEGY.md`) prevent full table scans on `assessment_attempts` and `learning_progress`.
