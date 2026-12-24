# Master Test Plan

## 1. Scope & Quality Gates

This test plan governs verification across all implementation milestones (`M01`–`M15`) for the **AI-Powered Electrical Learning Platform** (**SMK Nasional Berbah — Grade X, Phase E, Basic Electricity**).

- **Existing Security Baseline**: Cross-references [SECURITY-CHECKLIST.md](./SECURITY-CHECKLIST.md) (preserved from Stage 4).
- **Primary Tooling**: `Vitest` (unit & integration), `Playwright` (E2E, RBAC, responsive, axe-core accessibility), `TypeScript` (`tsc --noEmit`), `ESLint`.

---

## 2. Test Environments

| Environment | Database | AI Providers | Purpose |
| :--- | :--- | :--- | :--- |
| **Local Dev** | Local Postgres `pgvector` or Neon dev branch | Mocked `LLMGateway` (unit/CI) or dev sandbox key | Chapter dev & fast Vitest runs |
| **Preview / Staging** | Dedicated Neon staging branch (seeded) | Capped test provider keys | PR previews, Playwright E2E, school UAT |
| **Production** | Neon production branch (PITR enabled) | Production primary + fallback keys | Live SMK Nasional Berbah delivery (post-deploy smoke only) |

---

## 3. CI Pipeline Gates (Per Chapter PR)

1. `pnpm lint` + `pnpm typecheck` (`tsc --noEmit`) — 0 errors.
2. `pnpm test:unit` (Vitest) — deterministic scoring, simulation physics, Zod validators, RBAC helpers.
3. `pnpm test:integration` (Vitest + Neon test branch) — constraints, transactions, API isolation.
4. `pnpm build` — clean Next.js production build.
5. `pnpm test:e2e` (Playwright) — critical auth, quiz, simulation, and security flows on staging/CI.

---

## 4. Defect Severity & Release Criteria

| Severity | Definition | Release Gate |
| :---: | :--- | :--- |
| **P0 (Blocker)** | RBAC bypass, `is_correct` leak, wrong deterministic score, K3 math error, data loss | **0 allowed** (immediate halt) |
| **P1 (Critical)** | Core flow broken (login, quiz submit, simulation render, AI failover) | **0 allowed** for milestone closure |
| **P2 (Major)** | Non-blocking UI misalignment, minor responsive glitch | Must be triaged before `M15` |
| **P3 (Minor)** | Cosmetic polish | Tracked in backlog |
