# ADR-004: Multi-Provider LLM Gateway with Automatic Fallback

- **Status**: Accepted
- **Date**: 2026-12-24
- **Ratified**: 2026-12-25 (C00-04 human approval)

## Context
AI Tutor, RAG embeddings, and diagnostic feedback must not depend on a single LLM vendor (`FR-AI-002`, `NFR-REL-002`).

## Decision
Introduce an internal **`LLMGateway`** abstraction (`src/modules/ai-gateway/`) exposing `generateText()`, `streamText()`, and `embedText()` backed by configurable provider adapters (e.g., Gemini, OpenAI, Anthropic) with ordered failover and a 30-second timeout.

## Alternatives Considered
1. **Direct Vendor SDK Calls (e.g., `@google/genai` or `openai` directly in routes)**: Fast initially, but causes vendor lock-in and breaks the app during single-provider outages or quota limits.

## Trade-offs & Consequences
- **Pros**: Zero vendor lock-in, automatic failover (`≤ 5s` switch on failure), centralized token/latency logging, and server-only API key isolation (`NFR-SEC-003`).
- **Cons**: Embedding vector dimensions must remain consistent across configured embedding models (or re-indexed if the embedding model changes).
