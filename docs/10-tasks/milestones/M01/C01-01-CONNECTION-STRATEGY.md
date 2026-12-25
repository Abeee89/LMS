# C01-01 Neon PostgreSQL Connection Strategy

- **Milestone**: `M01` — Database Foundation
- **Chapter**: `C01-01` — Neon PostgreSQL Foundation
- **Status**: Implemented for `C01-01`; `C01-02` Drizzle baseline implemented; code-review remediation applied; awaiting final chapter approval

## 1. Environment Contract

| Variable | Visibility | Purpose | Validation |
| :--- | :---: | :--- | :--- |
| `DATABASE_URL` | Server-only | Pooled Neon connection used by runtime application queries | PostgreSQL URL with credentials, database name, and `sslmode=require` |
| `DIRECT_DATABASE_URL` | Server-only | Direct Neon connection reserved for migration tooling | PostgreSQL URL with credentials, database name, and `sslmode=require` |

`src/lib/env.ts` validates both variables with Zod and fails fast with field-level diagnostics. Error messages include field names and validation rules only; they do not echo connection strings or credentials.

## 2. Connection & Branch Strategy

- **Runtime queries** use the pooled `DATABASE_URL` to respect Neon connection pooling and serverless cold-start behavior (`ADR-002`).
- **Migration tooling** uses `DIRECT_DATABASE_URL`; migrations must never run through the pooled runtime URL.
- **Development/testing** uses an isolated Neon development/test branch; tests must not target production or staging data.
- **Staging** uses a dedicated Neon branch for preview/UAT validation when later milestones require it.
- **Production** uses the production Neon branch with PITR enabled; production resource creation and migration execution are outside `C01-01` and require later explicit approval.
- **Secrets**: `.env` and `.env.*` are ignored by Git except `.env.example`; `.env.example` contains placeholders only. Credentials must remain server-side and must not be exposed to client code or logs.

## 3. Connectivity Validation Procedure

1. Provide isolated development/test credentials in the local server environment (never in Git).
2. Run `parseDatabaseEnv()` to validate `DATABASE_URL` and `DIRECT_DATABASE_URL` before any connection attempt.
3. The `C01-02` Drizzle/Neon client is configured; run a read-only connectivity smoke query against the isolated development/test branch using the validated runtime connection.
4. Record failures with safe diagnostics only: variable name, failure category, and host/database presence without passwords or full connection strings.
5. If credentials or `pgvector` capability are unavailable, record the connectivity check as `BLOCKED` rather than `PASS`.
6. In `C01-04`, verify `CREATE EXTENSION IF NOT EXISTS vector` and the approved HNSW index on the isolated branch before any production discussion.

## 4. Recovery & Safety

- Prefer forward-fix migrations or Neon Point-in-Time Recovery (PITR) / branch restore to a pre-migration timestamp.
- Never run `drizzle-kit push` against staging or production (`DATABASE-MIGRATION.md`).
- Do not create production database resources, execute production migrations, or run destructive operations during `C01-01`.
- Rotate credentials immediately if a connection string is suspected to be exposed.

## 5. Current Gate Status

- No `.env` file or real database credentials exist in the repository.
- Actual database connectivity remains **BLOCKED** until an isolated Neon development/test branch and credentials are provided; `C01-02` configured the approved driver and dedicated runtime/migration environment selectors.
