# Deployment Architecture & Environments

## 1. Environment Matrix

| Environment | Hosting | Database | Purpose |
| :--- | :--- | :--- | :--- |
| **Local Development** | `localhost:3000` (`pnpm dev`) | Neon Dev Branch or Local Postgres (`pgvector`) | Chapter development & local testing |
| **Preview / Staging** | Vercel Preview (`sin1` Singapore) | Dedicated Neon Staging Branch (`ap-southeast-1`) | PR validation, Playwright E2E & SMK teacher UAT |
| **Production** | Vercel Production (`sin1` Singapore) | Neon Production Branch (`ap-southeast-1`, PITR on) | Live SMK Nasional Berbah Grade X delivery |

---

## 2. CI/CD Deployment Pipeline

```mermaid
flowchart LR
    PR["Pull Request -> main"] --> CI["GitHub Actions:<br/>lint + typecheck + vitest + build"]
    CI --> PREV["Vercel Preview +<br/>Neon Branch Migration"]
    PREV --> E2E["Playwright E2E &<br/>Security/A11y Smoke"]
    E2E -- "Approved & Merged" --> PROD_MIG["Run drizzle-kit migrate<br/>on Neon Production"]
    PROD_MIG --> PROD["Deploy Vercel Production (sin1)"]
    PROD --> SMOKE["Verify GET /api/v1/health (200 OK)"]
```

---

## 3. Post-Deployment Verification Checklist
- [ ] `GET /api/v1/health` returns `200 OK` (DB + `pgvector` reachable).
- [ ] Better Auth login/logout sets `HttpOnly`, `Secure`, `SameSite=Lax` cookies.
- [ ] Student cannot access `/teacher/*` or `/admin/*` (`403`).
- [ ] AI Tutor test query streams grounded Indonesian response via `LLMGateway`.
