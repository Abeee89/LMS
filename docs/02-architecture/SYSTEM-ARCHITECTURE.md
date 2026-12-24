# System Architecture

## 1. High-Level System Architecture Diagram

```mermaid
flowchart TB
    subgraph Client["Client Browser (Next.js App Router)"]
        UI["RSC + Client Components<br/>(Admin / Teacher / Student UI)"]
        SIM_ENGINE["Deterministic Simulation Engine<br/>(Pure TypeScript Physics Core)"]
    end

    subgraph EdgeServer["Next.js Server (App Router: Route Handlers & Server Actions)"]
        MW["Session & RBAC Guard<br/>(Better Auth + Role/Class Checks)"]
        VAL["Zod Request Validation & Error Boundary"]

        subgraph DomainModules["Modular Domain Services (src/modules/)"]
            M_CLASS["Classroom & Class-Code Service"]
            M_LEARN["Curriculum & Module Service"]
            M_ASSESS["Deterministic MCQ Engine"]
            M_AI["AI Gateway (Multi-Provider + Fallback)"]
            M_RAG["RAG Retrieval & Indexing Service"]
            M_DIAG["AI Diagnostic & Recommendation Service"]
            M_TRACK["Analytics, Progress, Notes & Gamification"]
        end
    end

    subgraph DataLayer["Neon PostgreSQL + pgvector (Drizzle ORM)"]
        PG_REL["Relational Tables<br/>(Users, Sessions, Classes, LOs, MCQs, Attempts, Notes, XP)"]
        PG_VEC["pgvector Embeddings<br/>(Curriculum Knowledge Chunks)"]
    end

    subgraph ExternalAI["External LLM & Embedding Providers"]
        P1["Primary Provider (e.g., Gemini / OpenAI)"]
        P2["Fallback Provider (e.g., Anthropic / OpenAI-compatible)"]
    end

    subgraph Obs["Observability"]
        LOG["Structured Logger & Error Tracker"]
    end

    UI -->|HTTPS / JSON / Stream| MW
    UI <-->|Real-time >= 30 FPS| SIM_ENGINE
    SIM_ENGINE -->|Log Session Events| MW
    MW --> VAL --> DomainModules
    M_CLASS & M_LEARN & M_ASSESS & M_TRACK --> PG_REL
    M_AI --> M_RAG --> PG_VEC
    M_DIAG --> M_ASSESS & M_AI
    M_AI --> P1 & P2
    DomainModules --> LOG
```

---

## 2. Core Architectural Pillars (1–15)

### 1. Next.js App Router Architecture
- Uses **React Server Components (RSC)** by default for data-heavy views (module lists, teacher analytics, assessment history) to minimize client bundle size and keep DB queries server-side.
- Uses **Client Components (`"use client"`)** strictly for interactive surfaces: electrical circuit simulations, MCQ quiz runner, AI Tutor chat drawer, and flashcard flip UI.
- **Route Groups** separate role experiences: `(auth)`, `(student)`, `(teacher)`, `(admin)`.

### 2. Modular Application Architecture
- Domain logic is encapsulated in `src/modules/<domain>/` (see [MODULE-MAP.md](./MODULE-MAP.md)).
- Each module exposes a clean `service.ts` + `schema.ts` + `validators.ts` boundary. Route handlers and Server Actions act solely as thin transport adapters.

### 3. Server-Side Business Logic
- All state mutations, class-code validation, MCQ grading, RBAC checks, and AI orchestration execute exclusively on the server.
- Client components never receive answer keys (`isCorrect` flags) during active assessment attempts.

### 4. Role-Based Access Control (RBAC)
- Three canonical roles: `admin`, `teacher`, `student`.
- Centralized server-side guard (`requireRole(session, allowedRoles)`) plus resource-ownership checks (e.g., a Teacher can only edit classes/assessments they own; a Student can only view published modules in enrolled classes and their own attempts).

### 5. Neon PostgreSQL
- Serverless PostgreSQL hosted on Neon, supporting branching for dev/staging and `pgvector` for RAG similarity search.
- Connected via `@neondatabase/serverless` for low-latency, connection-pool-safe serverless execution.

### 6. Drizzle ORM
- Schema-as-code in TypeScript (`src/db/schema/*`) with Drizzle Kit migrations and strict compile-time query typing.
- Relational queries and `pgvector` cosine-similarity queries run through a single Drizzle client.

### 7. Better Auth
- Handles credential authentication, secure HTTP-only cookie sessions, password hashing, and session revocation.
- Extended with custom user `role` (`admin` | `teacher` | `student`) and a server-side registration hook/endpoint that validates Teacher-generated `classCode` for student sign-up (`FR-AUTH-001`, `FR-AUTH-002`).

### 8. Multi-Provider LLM Abstraction (`LLMGateway`)
- Internal `LLMGateway` interface abstracts `generateText()`, `streamText()`, and `embedText()`.
- Provider adapters (e.g., Gemini, OpenAI, Anthropic) are configured via Admin settings / environment secrets and ordered by priority.
- Implements per-request timeout (`30s`), retry on transient `429`/`5xx`, and automatic fallback to the secondary provider (`NFR-REL-002`).

### 9. RAG Architecture
- **Ingestion Pipeline**: Approved curriculum materials (Markdown/PDF) are chunked (e.g., 500–800 tokens with overlap), tagged with `moduleId` and `learningObjectiveId`, embedded via `LLMGateway.embedText()`, and stored in `pgvector`.
- **Retrieval Pipeline**: Student queries embed the prompt, run top-$k$ cosine similarity search filtered by subject/module context, and inject retrieved chunks + source IDs into the system prompt.

### 10. AI Diagnostic Feedback Service
- Triggered asynchronously *after* `FR-ASSESS-003` deterministic scoring persists the attempt.
- Aggregates incorrect questions and weak `LO-xxx` scores, retrieves relevant curriculum chunks via RAG, and generates structured diagnostic feedback + actionable module/simulation recommendations (`FR-AI-004`, `FR-AI-005`).

### 11. Interactive Simulation Engine
- Pure TypeScript deterministic circuit solver (`src/modules/simulation/engine/`) shared between client and server.
- Computes DC Ohm's Law ($I = V/R$), series/parallel equivalent resistance, branch currents, power ($P = V \cdot I$), safety overload/short-circuit states, and AC waveform parameters ($T = 1/f$, $V_{\text{rms}} = V_{\text{peak}}/\sqrt{2}$).
- Runs locally in the browser for ≥ 30 FPS interactivity (`NFR-PERF-002`), emitting milestone completion events to the server.

### 12. API and Validation Architecture
- RESTful Next.js Route Handlers (`/api/v1/*`) for streaming AI, simulation event logging, and external/client fetches; Server Actions for form mutations where appropriate.
- Every incoming payload is validated at the boundary with **Zod** schemas before reaching domain services.

### 13. Error Handling
- Standardized `AppError` hierarchy (`ValidationError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError`, `ConflictError`, `ProviderUnavailableError`).
- Central `handleApiError()` mapper converts errors into consistent JSON `{ error: { code, message, details? } }` responses without leaking stack traces in production.

### 14. Logging and Monitoring
- Structured JSON logging (request ID, user ID, role, route, duration, status) using a lightweight logger (e.g., Pino).
- AI telemetry logs provider used, latency, fallback trigger, and token counts (never logging raw API keys or sensitive passwords).

### 15. Security Architecture
- Passwords hashed with strong KDF (Better Auth default scrypt/bcrypt).
- HTTP-only, `SameSite=Lax`, `Secure` cookies; CSRF protection on mutations.
- Rate limiting on auth endpoints (`/login`, `/register`) and AI Tutor endpoints.
- Server-only environment variables for `DATABASE_URL`, `BETTER_AUTH_SECRET`, and LLM API keys (`NFR-SEC-003`).
