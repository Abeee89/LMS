# Milestone M00 Risks, Blockers & Unresolved Decisions

## 1. Unresolved Decisions Requiring Human Sign-Off (`C00-04` Gate)

| ID | Decision / Open Question | Options & Recommendation | Impact |
| :---: | :--- | :--- | :--- |
| **`DEC-01`** | **Ratification of `ADR-001`–`005`** (`docs/02-architecture/adr/`) | Move `Status: Proposed` → `Accepted` after final review of modular monolith, Neon+Drizzle+`pgvector`, Better Auth RBAC, `LLMGateway`, and deterministic engine. | Gates `M01`–`M03` |
| **`DEC-02`** | **`pgvector` Embedding Dimension** | Confirm `vector(1536)` (OpenAI-compatible) vs. `vector(768)` (Gemini-compatible) before `M02` schema migration. | Gates `M02`, `M10` |
| **`DEC-03`** | **Superseded Stage-0 Empty Folders** | Remove the 5 empty `.gitkeep` folders (`05-ux-ui`, `06-ai-simulation`, `07-planning`, `08-deployment`, `09-chapters`) during `C00-01`. | Clean `docs/` layout |
| **`DEC-04`** | **Deployment Hosting Target** | Confirm Vercel (`sin1`) + Neon (`ap-southeast-1`) vs. containerized Node.js. | Gates `M01`, `M15` |

---

## 2. Risks & Blockers

| ID | Risk / Blocker | Severity | Mitigation |
| :---: | :--- | :---: | :--- |
| **`BLK-01`** | **Official SMK Nasional Berbah CP/ATP & PUIL/IEC/PLN Tables Missing** | High | Keep `[REQUIRING SCHOOL VALIDATION]` tags in `CURRICULUM-MAPPING.md` and `SIMULATION-VALIDATION.md`; do not block `M00` foundation or `M01` bootstrap, but require teacher validation before `M02` final seed & `M15` launch. |
| **`RSK-M00-01`** | **Status Tracker & Folder Name Drift** | Medium | Explicitly resolved in `C00-01` and `C00-02` without altering approved technical specs. |
| **`RSK-M00-02`** | **Premature Implementation Before Approval** | High | Enforced by `.agents/rules/documentation-first.md` and `C00-04` human gate. |

---

## 3. Human Approval Record (2026-12-25)

- **`DEC-01`**: `ADR-001`–`005` ratified (`Status: Accepted`).
- **`DEC-02`**: `pgvector` embedding dimension confirmed as `vector(1536)` (documented baseline).
- **`DEC-04`**: Hosting target confirmed as Vercel (`sin1`) + Neon (`ap-southeast-1`) (documented baseline).
- **`BLK-01`**: School CP/ATP and PUIL/IEC/PLN validation deferral confirmed; `[REQUIRING SCHOOL VALIDATION]` markers remain preserved and must be resolved before final seed/lock and launch.
- **`C00-04` review findings**: Human owner approved `C00-04` and `M00` closure; findings `FND-C00-04-02`–`06` are accepted/deferred to separately approved post-M00 documentation cleanup. `M01` remains not started.
