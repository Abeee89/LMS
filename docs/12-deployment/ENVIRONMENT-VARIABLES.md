# Environment Variables Catalog

All secrets are validated at server startup via `src/lib/env.ts` (Zod). Variables **without** `NEXT_PUBLIC_` are strictly server-only (`NFR-SEC-003`).

| Variable | Visibility | Required | Description |
| :--- | :---: | :---: | :--- |
| `DATABASE_URL` | Server-only | Yes | Neon PostgreSQL pooled connection string (`sslmode=require`) |
| `DIRECT_DATABASE_URL` | Server-only | Yes | Direct Neon URL for `drizzle-kit migrate` |
| `BETTER_AUTH_SECRET` | Server-only | Yes | High-entropy ≥ 32-byte signing secret |
| `BETTER_AUTH_URL` | Server-only | Yes | Canonical base URL (e.g., `https://listrik.smknb.sch.id`) |
| `APP_ORIGIN` | Server-only | Yes | Allowed CSRF `Origin` header value |
| `GEMINI_API_KEY` | Server-only | Primary AI | Primary LLM provider credential |
| `OPENAI_API_KEY` | Server-only | Fallback/Embed | Fallback LLM / pinned embedding credential |
| `ANTHROPIC_API_KEY` | Server-only | Optional | Secondary fallback LLM credential |
| `UPSTASH_REDIS_REST_URL` | Server-only | Prod | Distributed rate-limiter endpoint (optional in local dev) |
| `UPSTASH_REDIS_REST_TOKEN` | Server-only | Prod | Distributed rate-limiter token |
| `SEED_ADMIN_EMAIL` | Server-only | Bootstrap | Initial Admin bootstrap email |
| `SEED_ADMIN_PASSWORD` | Server-only | Bootstrap | Initial Admin password (rotated after first login) |
| `NEXT_PUBLIC_APP_NAME` | Public | Optional | Display label (`Belajar Listrik AI — SMK Nasional Berbah`) |

## Secret Governance Rules
- Never commit `.env` or `.env.local` to git (`.env.example` holds placeholder names only).
- Rotate `BETTER_AUTH_SECRET` and LLM API keys every semester or immediately upon suspected exposure.
