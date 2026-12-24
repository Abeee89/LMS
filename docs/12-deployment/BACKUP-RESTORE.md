# Backup & Restore Strategy

## 1. Backup Policy (Neon PostgreSQL)
- **Continuous PITR**: Neon Point-in-Time Recovery enabled on Production branch (minimum **7–30 day** retention window per Neon plan).
- **Pre-Migration Snapshots**: Create a named Neon snapshot/branch immediately before applying any Production schema migration (`M02`+ releases) or bulk RAG re-indexing.
- **RPO / RTO Targets**:
  - **RPO (Recovery Point Objective)**: `≤ 5 minutes` (via Neon WAL/PITR).
  - **RTO (Recovery Time Objective)**: `≤ 30 minutes` for full database restoration.

---

## 2. Restore & Verification Drill Procedure
1. Create a new Neon restore branch from the target PITR timestamp (`t_restore`).
2. Point Staging `DATABASE_URL` temporarily to the restore branch.
3. Run verification queries:
   - Row counts on `users`, `classes`, `assessment_attempts`, `assessment_results`, `knowledge_chunks`.
   - Smoke test `/api/v1/health` and sample historical attempt review (`GET /api/v1/attempts/:id/result`).
4. In Production emergencies, promote the verified restore branch or update `DATABASE_URL` in Vercel and redeploy.
5. Conduct at least **1 restore drill** prior to SMK Nasional Berbah pilot launch (`T-M15-04`) and once per academic semester thereafter.
