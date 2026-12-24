# Project Structure

Recommended Next.js App Router + Modular Monolith directory layout:

```text
src/
├── app/                          # Next.js App Router (UI & HTTP transport only)
│   ├── (auth)/                   # Login, Student Class-Code Registration
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (student)/                # Student workspace (RBAC: student)
│   │   ├── dashboard/page.tsx
│   │   ├── modules/[moduleId]/page.tsx
│   │   ├── simulations/[simId]/page.tsx
│   │   ├── assessments/[assessmentId]/page.tsx
│   │   ├── history/page.tsx
│   │   └── study-tools/page.tsx  # Notes & Flashcards
│   ├── (teacher)/                # Teacher workspace (RBAC: teacher)
│   │   ├── classes/page.tsx      # Class creation & class-code management
│   │   ├── modules/page.tsx      # Module & material authoring
│   │   ├── assessments/page.tsx  # MCQ authoring & LO mapping
│   │   └── analytics/page.tsx    # Class & LO mastery analytics
│   ├── (admin)/                  # Admin workspace (RBAC: admin)
│   │   ├── users/page.tsx
│   │   ├── ai-providers/page.tsx # Multi-provider LLM config
│   │   └── knowledge-base/page.tsx
│   └── api/
│       ├── auth/[...all]/route.ts # Better Auth handler
│       └── v1/
│           ├── classroom/        # Class code & enrollment endpoints
│           ├── assessments/      # Submit attempt, fetch history
│           ├── simulations/      # Log simulation milestones
│           ├── ai/
│           │   ├── tutor/route.ts       # Streaming RAG AI Tutor
│           │   └── diagnostics/route.ts # Fetch/trigger diagnostic feedback
│           └── health/route.ts
├── components/                   # Reusable UI components (Tailwind + shadcn/ui)
│   ├── ui/                       # Base primitives
│   ├── simulation/               # Interactive circuit canvas & meters
│   ├── tutor/                    # Context-aware AI Tutor drawer
│   └── assessment/               # MCQ runner & review components
├── db/                           # Drizzle ORM & Neon connection
│   ├── index.ts                  # Neon + Drizzle client
│   ├── migrations/               # Drizzle Kit SQL migrations
│   └── schema/                   # Modular Drizzle table definitions
├── modules/                      # Server-side domain logic (see MODULE-MAP.md)
│   ├── auth/
│   ├── classroom/
│   ├── curriculum/
│   ├── simulation/
│   │   └── engine/               # Pure TS electrical math (client + server safe)
│   ├── assessment/
│   ├── rag/
│   ├── ai-gateway/
│   ├── ai-tutor/
│   ├── diagnostics/
│   ├── analytics/
│   ├── study-tools/
│   └── gamification/
└── lib/                          # Cross-cutting utilities
    ├── errors.ts                 # AppError hierarchy & handleApiError()
    ├── logger.ts                 # Structured JSON logger
    ├── env.ts                    # Zod-validated environment variables
    └── rbac.ts                   # Server-side role & ownership guards
```
