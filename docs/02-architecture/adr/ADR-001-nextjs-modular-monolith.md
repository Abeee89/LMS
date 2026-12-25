# ADR-001: Next.js App Router Modular Monolith

- **Status**: Accepted
- **Date**: 2026-12-24
- **Ratified**: 2026-12-25 (C00-04 human approval)

## Context
The platform requires a unified web UI for three roles (`Admin`, `Teacher`, `Student`), server-side business logic, streaming AI responses, interactive simulations, and strict RBAC.

## Decision
Adopt a **Next.js App Router Modular Monolith** where UI routes (`src/app/`) and domain modules (`src/modules/*`) live in a single deployable TypeScript codebase with strict module boundaries.

## Alternatives Considered
1. **Separate React SPA + Express/NestJS Backend**: Cleaner physical split, but duplicates TypeScript configs, auth session sharing, and deployment pipelines for a single-school thesis/production scope.
2. **Microservices**: Over-engineered for ~100 concurrent school users; introduces distributed tracing/network failure complexity.

## Trade-offs & Consequences
- **Pros**: Single deployment, shared Zod/TS types between client and server, React Server Components reduce client JS, low operational cost.
- **Cons**: Requires disciplined code boundaries (`MODULE-MAP.md`) to prevent UI components from importing DB tables directly.
- **Reversibility**: High-volume modules (e.g., `rag` or `diagnostics`) can be extracted into separate workers later if needed because they already sit behind service interfaces.
