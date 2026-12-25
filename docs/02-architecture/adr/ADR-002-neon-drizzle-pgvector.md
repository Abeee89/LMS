# ADR-002: Neon PostgreSQL + Drizzle ORM + pgvector

- **Status**: Accepted
- **Date**: 2026-12-24
- **Ratified**: 2026-12-25 (C00-04 human approval)

## Context
The platform needs relational storage (users, classes, modules, LOs, MCQs, attempts, analytics) and vector similarity search for RAG over Basic Electricity curriculum materials.

## Decision
Use **Neon PostgreSQL** with **Drizzle ORM** and the **`pgvector`** extension in the same database instance.

## Alternatives Considered
1. **Neon + Drizzle + External Vector DB (Pinecone / Qdrant)**: Adds a second vendor, extra network hop, and eventual-consistency sync issues when teachers update or unpublish curriculum materials.
2. **Prisma ORM**: Mature, but heavier serverless cold-start footprint and less transparent SQL for custom `pgvector` cosine-similarity queries.

## Trade-offs & Consequences
- **Pros**: Single source of truth (curriculum modules and their vector chunks stay transactionally consistent), zero extra vector DB cost, serverless-friendly `@neondatabase/serverless` driver.
- **Cons**: Vector index performance must be monitored if the knowledge base grows to millions of chunks (not expected for Grade X Phase E Basic Electricity).
