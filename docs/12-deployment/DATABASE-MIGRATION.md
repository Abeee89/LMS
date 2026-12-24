# Database Migration Strategy

Aligned with [DATABASE-DESIGN.md](../03-data/DATABASE-DESIGN.md) using **Drizzle Kit** and **Neon Branching**.

---

## 1. Migration Workflow
1. Edit TypeScript table schemas in `src/db/schema/*.ts`.
2. Generate SQL migration: `drizzle-kit generate` (commit SQL files under `src/db/migrations/`).
3. Inspect generated SQL for `CREATE EXTENSION IF NOT EXISTS vector;`, HNSW indexes, and `ON DELETE RESTRICT` constraints.
4. Test migration against an isolated **Neon dev/staging branch** + run `vitest` integration tests.
5. Apply to production before/during deployment via `DIRECT_DATABASE_URL` (`drizzle-kit migrate`).

---

## 2. Zero-Downtime & Rollback Rules
- **Expand-and-Contract**: Add new nullable columns/tables first; never drop or rename live columns in the same release as application code changes.
- **Rollback**: Prefer forward-fix migrations or Neon **Point-in-Time Recovery (PITR)** / branch restore to pre-migration timestamp if a destructive failure occurs. Never run `drizzle-kit push` against Staging or Production.
