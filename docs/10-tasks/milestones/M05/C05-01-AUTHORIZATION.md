# `C05-01` — Build Authorization

- **Milestone**: `M05` — Curriculum, Learning Objectives, Modules & Multimedia
- **Chapter**: `C05-01` — Curriculum & Module Domain Service + APIs (`T-M05-01`)
- **Date**: 2027-01-02
- **Recorded by**: Human project owner approval in the 2027-01-02 session ("approved"), recorded by the Build agent
- **Repository baseline**: branch `main`, HEAD `5713643` (`up M03`)

## 1. Authorization

| Item | Disposition |
| :--- | :--- |
| `M04` completion precondition | **WAIVED for `M05`/`C05-01` only** (`M05-PLAN-APPROVAL.md` §2); `M04` remains `BLOCKED` / `NOT COMPLETE` |
| `M05-IMPLEMENTATION-PLAN.md` + `DEC-M05-01`–`DEC-M05-05` | **APPROVED** |
| `C05-01` Build Mode (`T-M05-01`) | **AUTHORIZED** — curriculum service + validators + `GET`/`POST /api/v1/modules`, `POST /api/v1/modules/:moduleId/materials` |
| `C05-02`, `C05-03` | **NOT AUTHORIZED** |

## 2. Approved `C05-01` Scope

1. `src/modules/curriculum/validation.ts` — Zod schemas (`createModuleSchema`, `createMaterialSchema`, status filter), `https`-only media URL validator, Markdown sanitizer.
2. `src/modules/curriculum/modules.ts` — `listModules` (role-scoped in SQL), `createModule`, `createMaterial`, pure scope/ownership helpers.
3. `GET /api/v1/modules`, `POST /api/v1/modules`, `POST /api/v1/modules/:moduleId/materials` per `API-SPEC.md` §4.
4. Audit events `MODULE_CREATED`, `MATERIAL_CREATED` (sanitized no-op until `C01-03C`).
5. Unit/handler tests; API-SPEC §4 amendment; `AUTHORIZATION-MATRIX.md` module rows.

Out of scope: UI screens (`C05-02`/`C05-03`), module `PATCH`/`DELETE`, material listing, uploads, progress tracking, RAG ingestion, subjects/LO CRUD.

## 3. Constraints

- No schema change/migration; live DB verification `BLOCKED` (`BLK-M01-03`).
- No new dependency; existing guard/error/rate-limit/audit utilities reused.
- Build Mode stops at `READY FOR TEST`; no Test Mode, Code Review, or approval performed here.
