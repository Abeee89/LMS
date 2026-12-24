# Technology Stack & External Dependencies

## 1. Core Stack

| Layer | Selection | Rationale | Alternatives Considered |
| :--- | :--- | :--- | :--- |
| **Full-Stack Framework** | **Next.js (App Router, TypeScript)** | Unified SSR/RSC + API Route Handlers, strong type safety, rapid iteration. | Separate React SPA + Express/Fastify backend (higher operational overhead). |
| **Language** | **TypeScript (`strict: true`)** | End-to-end type safety across DB schema, domain services, simulation math, and UI. | JavaScript (lacks compile-time safety for complex circuit/assessment types). |
| **Database** | **Neon PostgreSQL** | Serverless Postgres with branching, auto-scaling, and native `pgvector` support. | Self-hosted Postgres (ops burden); SQLite (lacks `pgvector` & concurrent scale). |
| **ORM** | **Drizzle ORM + Drizzle Kit** | Lightweight, SQL-transparent, zero-binary-engine serverless compatibility, type-safe. | Prisma (heavier runtime bundle in serverless environments). |
| **Authentication** | **Better Auth** | Modern TypeScript-first auth with Drizzle adapter, secure sessions, and extensible user/role fields. | NextAuth/Auth.js (more boilerplate for custom class-code registration + RBAC); Custom JWT (security risk). |
| **Vector Search (RAG)** | **`pgvector` (inside Neon)** | Keeps relational curriculum data and vector embeddings in one transactional DB. | Pinecone / Qdrant (extra vendor, cost, and data-sync complexity). |
| **Validation** | **Zod** | Runtime schema validation + static TypeScript inference for APIs, forms, and AI outputs. | Yup / Joi (weaker TS inference). |
| **UI & Styling** | **Tailwind CSS + shadcn/ui** | Accessible, customizable, responsive components for school labs and mobile devices (`NFR-USE-001`, `NFR-USE-002`). | Material UI / Chakra (heavier runtime CSS-in-JS). |
| **AI Integration** | **Internal `LLMGateway` (Vercel AI SDK / Provider Adapters)** | Provider-independent streaming & embeddings with automatic fallback (`FR-AI-002`). | Direct OpenAI SDK calls (vendor lock-in). |
| **Testing** | **Vitest + Playwright** | Fast unit/integration tests for deterministic scoring & circuit math; E2E browser tests for RBAC & flows. | Jest (slower ESM/TS setup). |

---

## 2. External Dependencies

| Dependency | Purpose | Failure Impact & Mitigation |
| :--- | :--- | :--- |
| **Neon Cloud** | Managed PostgreSQL + `pgvector` hosting | Connection pooling + automated backups; local Postgres Docker for dev. |
| **Primary LLM Provider** (e.g., Google Gemini / OpenAI) | AI Tutor chat, embeddings, diagnostic feedback | Automatic failover to Secondary LLM Provider (`LLMGateway`). |
| **Secondary LLM Provider** (e.g., Anthropic / OpenAI-compatible) | Redundancy when primary fails or rate-limits | Graceful degradation message if all providers are unavailable; core LMS & MCQ grading remain 100% functional. |
| **Hosting Platform** (Recommended: **Vercel** or Node.js container) | Runs Next.js server & static assets | Standard Next.js build output allows migration between Vercel and Docker/VPS if needed. |
