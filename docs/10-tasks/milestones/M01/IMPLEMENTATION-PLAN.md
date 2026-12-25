# Milestone M01 — Database Foundation Implementation Plan

- **Milestone**: `M01` — Database Foundation (requested scope; see roadmap conflict below)
- **Status**: **Planning — Awaiting Human Approval**
- **Build Mode**: **NOT STARTED** — no application code, dependencies, schema, migrations, or seed data may be created until explicit approval.
- **Planning Date**: 2026-12-25
- **Related Trackers**: [PROGRESS.md](../../PROGRESS.md), [IMPLEMENTATION-LOG.md](../../IMPLEMENTATION-LOG.md), [MILESTONE-ROADMAP.md](../../MILESTONE-ROADMAP.md)
- **Previous Milestone**: [M00 Closure Report](../M00/MILESTONE-CLOSURE.md) — currently `PARTIAL`; closure withheld pending remediation and re-validation.

---

## 1. Purpose & Planning Boundary

This plan defines how `M01` will establish the database foundation for the AI-Powered Electrical Learning Platform using Neon PostgreSQL, Drizzle ORM, Drizzle Kit, TypeScript, environment-based configuration, a version-controlled schema, a migration workflow, and a development seed strategy.

**Planning-only constraints honored in this document set:**

- No application code was implemented.
- No dependencies were installed and no package manager configuration was created.
- No database schema, Drizzle configuration, migration, or seed script was created.
- No migration or seed was generated, executed, or applied.
- No production database resource or credential was created.
- No `M01` chapter was marked started or complete.

## 2. Entry Prerequisites & Approval Gates

`M01` Build Mode MUST NOT begin until all of the following are satisfied or explicitly waived by the human owner:

1. **M00 gate**: `M00` is currently `PARTIAL` / closure withheld. `RM00-01` is implementation-complete but awaits human approval; `RM00-02`–`RM00-07` are not started. Resolve or explicitly waive the M00 remediation/re-validation gate before M01 Build.
2. **Roadmap reconciliation**: Approved `MILESTONE-ROADMAP.md` currently defines `M01` as *Repository Bootstrap, Tooling & Core Utilities* and `M02` as *Database Schema, Drizzle ORM, pgvector & Seed Pipeline*. This plan follows the requested `M01 — Database Foundation` scope. The human owner must approve the roadmap/task-ID reconciliation before Build.
3. **Schema decisions**: Resolve `DEC-M01-01` (PostgreSQL enum representation), `DEC-M01-02` (missing/incomplete table definitions), `DEC-M01-04` (table naming/auth schema alignment), and `DEC-M01-05` (package manager/tooling baseline) in [RISKS-AND-BLOCKERS.md](./RISKS-AND-BLOCKERS.md).
4. **Approved sources only**: Use approved `docs/03-data/` documents; do not invent columns, types, defaults, constraints, or business rules where definitions are missing.
5. **Human approval**: One chapter per Build session; stop after each chapter for human approval before advancing.

## 3. Source-of-Truth Documents

- [SDD.md](../../../02-architecture/SDD.md), [TECH-STACK.md](../../../02-architecture/TECH-STACK.md), [MODULE-MAP.md](../../../02-architecture/MODULE-MAP.md), [PROJECT-STRUCTURE.md](../../../02-architecture/PROJECT-STRUCTURE.md)
- `ADR-001`–`005` under `docs/02-architecture/adr/`
- [DATABASE-DESIGN.md](../../../03-data/DATABASE-DESIGN.md), [ERD.md](../../../03-data/ERD.md), [DATA-DICTIONARY.md](../../../03-data/DATA-DICTIONARY.md), [DATABASE-CONSTRAINTS.md](../../../03-data/DATABASE-CONSTRAINTS.md), [INDEXING-STRATEGY.md](../../../03-data/INDEXING-STRATEGY.md), [DATA-LIFECYCLE.md](../../../03-data/DATA-LIFECYCLE.md)
- [SEED-DATA-STRATEGY.md](../../../03-data/SEED-DATA-STRATEGY.md) — **actual existing seed strategy source**
- [ENVIRONMENT-VARIABLES.md](../../../12-deployment/ENVIRONMENT-VARIABLES.md), [DATABASE-MIGRATION.md](../../../12-deployment/DATABASE-MIGRATION.md)
- [TEST-PLAN.md](../../../11-quality/TEST-PLAN.md), [AGENTS.md](../../../../AGENTS.md)

> **Required document discrepancy**: `docs/03-data/SEED-STRATEGY.md` is missing. The repository contains `docs/03-data/SEED-DATA-STRATEGY.md`; this plan uses the existing actual file as the seed source and records the missing required path as `BLK-M01-02`.

## 4. Scope

**In scope (planning targets for approved Build sessions):**

- Neon PostgreSQL connection and environment contract (`DATABASE_URL`, `DIRECT_DATABASE_URL`), secure configuration, and connectivity validation strategy.
- Minimal TypeScript/Drizzle ORM/Drizzle Kit tooling setup and schema organization in `src/db/`.
- Version-controlled Drizzle schema matching approved ERD/data dictionary/constraints/indexes, including `pgvector` HNSW and `vector(1536)` where approved.
- Migration generation/review/application workflow on isolated development/test branches, plus recovery strategy.
- Idempotent development seed pipeline per `SEED-DATA-STRATEGY.md`.
- Database-level constraint, index, isolation, answer-key storage, and data-integrity verification planning.

**Out of scope:**

- Authentication implementation, UI, API endpoints, AI provider integration, AI Tutor, RAG runtime services, simulation runtime, and assessment scoring implementation.
- Production database provisioning, production migrations, production seeding, deployments, and credential creation.
- Filling schema gaps with invented definitions; modifying approved `docs/01-discovery/`–`docs/12-deployment/` documents without authorization.
- Starting `M02` or any later milestone; starting the next chapter without human approval.

## 5. Chapter Structure Summary

`C01-03` is refined into three smaller chapters because the approved schema spans multiple domains and cannot be safely reviewed as one large Build session. Initial candidate `C01-04` is split into migration workflow and development seed pipeline so each has independent acceptance evidence.

| Chapter | Name | Objective | Primary Output |
| :---: | :--- | :--- | :--- |
| `C01-01` | Neon PostgreSQL Foundation | Secure environment contract and connection strategy | DB env validation, `.env.example`, connection strategy |
| `C01-02` | Drizzle ORM & Tooling Setup | Minimal TypeScript/Drizzle/Drizzle Kit tooling and client | `package.json`, `tsconfig.json`, `drizzle.config.ts`, `src/db/index.ts` |
| `C01-03A` | Identity, Classroom & Curriculum Schema | Approved identity, classroom, curriculum, and simulation schema | Schema modules and constraint/index tests |
| `C01-03B` | Assessment & AI/RAG Schema | Approved assessment, AI feedback/conversation, RAG schema | Schema modules, partial unique index, pgvector HNSW plan/tests |
| `C01-03C` | Progress, Study Tools, Gamification & Governance Schema | Approved progress/governance schema; conditional study/gamification definitions | Schema modules; gap gate for undefined tables |
| `C01-04` | Migration Workflow & Recovery | Version-controlled migration generation, review, dev/test application, recovery | `src/db/migrations/` SQL and migration validation |
| `C01-05` | Development Seed Pipeline | Deterministic idempotent dev seed from approved strategy | `src/db/seed.ts` and seed verification |

Detailed chapter definitions: [CHAPTER-MAP.md](./CHAPTER-MAP.md). Granular tasks and context packs: [TASK-BREAKDOWN.md](./TASK-BREAKDOWN.md).

## 6. Implementation Order

1. `C01-01` — Neon PostgreSQL Foundation
2. `C01-02` — Drizzle ORM & Tooling Setup
3. `C01-03A` — Identity, Classroom & Curriculum Schema
4. `C01-03B` — Assessment & AI/RAG Schema
5. `C01-03C` — Progress, Study Tools, Gamification & Governance Schema
6. `C01-04` — Migration Workflow & Recovery
7. `C01-05` — Development Seed Pipeline

One chapter per Build session. Stop after each chapter for review, tests, documentation update, and explicit human approval.

## 7. Chapter Dependencies

- `C01-01` is the environment/security prerequisite for `C01-02`.
- `C01-02` establishes the tooling/client required by all schema chapters.
- `C01-03A` establishes identity/classroom/curriculum foundations required by `C01-03B` and `C01-03C`.
- `C01-03B` and `C01-03C` complete the schema before `C01-04`.
- `C01-04` produces the migration baseline required by `C01-05`.
- `C01-05` requires approved schema, migration baseline, and seed strategy; `BLK-01` school-validation markers remain preserved.

See [DEPENDENCY-MAP.md](./DEPENDENCY-MAP.md) for the graph and external gates.

## 8. Tooling & Security Constraints

- Stack baseline: Neon PostgreSQL, Drizzle ORM, Drizzle Kit, strict TypeScript; `pgvector` where approved.
- Package manager: `pnpm` is referenced by the roadmap and test plan, but no package manager configuration exists; confirm under `DEC-M01-05`.
- Environment: `DATABASE_URL` (pooled Neon, `sslmode=require`), `DIRECT_DATABASE_URL` (direct connection for migrations), `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`.
- Secrets MUST remain server-side and out of source control; `.env` is ignored; `.env.example` contains placeholders only.
- Never use `drizzle-kit push` against staging or production; use reviewed migrations and expand-and-contract practices.
- Migration recovery via forward-fix or Neon branch/PITR restore; no destructive production operations.
- Deterministic database/domain constraints only; no electrical calculations or assessment scoring are implemented in M01.

## 9. Verification Strategy

All verification is planned and currently `NOT RUN — planning only`. The test plan covers environment validation, connectivity, Drizzle configuration, strict type checking, schema validation, migration generation, FK/unique/check constraints, indexes (including pgvector HNSW), seed idempotency, data integrity, class-data isolation, answer-key storage protection, and migration recovery where supported.

See [TEST-PLAN.md](./TEST-PLAN.md) and [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md).

## 10. Risks, Blockers & Unresolved Decisions

See [RISKS-AND-BLOCKERS.md](./RISKS-AND-BLOCKERS.md) for:

- `DEC-M01-01` PostgreSQL enum representation.
- `DEC-M01-02` incomplete/undefined tables (`accounts`, `verifications`, `llm_provider_configs`, `ai_request_logs`, `learning_events`, `objective_progress`, and incomplete supporting table definitions).
- `DEC-M01-03` roadmap/scope conflict.
- `DEC-M01-04` `class_enrollments` vs `class_members` naming and Better Auth alignment.
- `DEC-M01-05` package manager/tooling baseline.
- `BLK-M01-01` M00 closure gate; `BLK-M01-02` missing seed document; `BLK-01` school validation deferral.

## 11. Deliverables

- Seven planning documents in `docs/10-tasks/milestones/M01/` (this plan, chapter map, task breakdown, test plan, dependency map, acceptance criteria, risks/blockers).
- During approved Build sessions only: source/config files listed in [CHAPTER-MAP.md](./CHAPTER-MAP.md), per-chapter test reports, implementation reports, and required documentation/tracker updates.

## 12. Exit Gate

`M01` cannot be marked complete until every chapter is implemented, reviewed, tested, and approved; all unresolved high-severity findings and decisions are closed or explicitly waived; `M00` gate is resolved or explicitly waived; and evidence confirms schema, migrations, seed, and tests match the approved specifications. **Planning alone does not satisfy the M01 exit gate.**
