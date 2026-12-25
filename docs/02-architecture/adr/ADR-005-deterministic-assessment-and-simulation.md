# ADR-005: Deterministic Assessment Scoring & Shared Simulation Engine

- **Status**: Accepted
- **Date**: 2026-12-24
- **Ratified**: 2026-12-25 (C00-04 human approval)

## Context
MCQ grading must be 100% deterministic (`FR-ASSESS-003`, `NFR-REL-001`), and interactive electrical simulations must update at ≥ 30 FPS (`NFR-PERF-002`) with physically accurate equations.

## Decision
1. **Assessment Scoring**: Implemented as a pure server-side deterministic comparator against stored MCQ answer keys; LLMs are **never** involved in computing scores. AI diagnostics run asynchronously *after* the score is persisted.
2. **Simulation Engine**: Implemented as a pure TypeScript module (`src/modules/simulation/engine/`) with zero DB/DOM dependencies, executed client-side for real-time rendering and testable in Node/Vitest.

## Alternatives Considered
1. **Server-Side Simulation Calculation**: Adds network round-trip latency on every slider/switch interaction, violating `NFR-PERF-002`.
2. **Synchronous AI Diagnostics Inside Quiz Submit**: Risks `504` timeouts and degrades `FR-ASSESS-003` response time (`NFR-PERF-001`).

## Trade-offs & Consequences
- **Pros**: Instantaneous, fair, auditable grading; smooth 60 FPS circuit simulations; 100% unit-testable math and scoring logic.
- **Cons**: Diagnostic feedback appears a few seconds after quiz submission (asynchronous) rather than blocking the score screen.
