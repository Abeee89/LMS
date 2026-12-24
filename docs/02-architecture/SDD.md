# Software Design Document (SDD)

## 1. Executive Summary

This Software Design Document (SDD) defines the technical architecture for the **AI-Powered Electrical Learning Platform** serving **SMK Nasional Berbah (Grade X — Phase E, Basic Electricity)**.

The system is architected as a **Next.js App Router Modular Monolith** backed by **Neon PostgreSQL** (with `pgvector`), **Drizzle ORM**, and **Better Auth**, integrating a **deterministic electrical simulation engine**, a **100% deterministic MCQ assessment engine**, and a **provider-independent RAG + Multi-Provider LLM layer**.

*(Governance Note: `AGENTS.md` and `docs/00-governance/` were not present in the repository; this SDD aligns with [docs/01-discovery/PRD.md](../01-discovery/PRD.md) and [2_System Architecture & SDD.md](../../2_System%20Architecture%20%26%20SDD.md).)*

---

## 2. Architecture Document Index

| Document | Purpose |
| :--- | :--- |
| [SYSTEM-ARCHITECTURE.md](./SYSTEM-ARCHITECTURE.md) | System-wide Mermaid diagram and detailed design of all 15 architectural pillars. |
| [TECH-STACK.md](./TECH-STACK.md) | Technology selections, rationale, alternatives, and external dependencies. |
| [MODULE-MAP.md](./MODULE-MAP.md) | Domain module boundaries, data ownership matrix, and internal communication rules. |
| [PROJECT-STRUCTURE.md](./PROJECT-STRUCTURE.md) | Directory layout for Next.js App Router, `src/modules/`, `src/db/`, and `src/lib/`. |
| [DATA-FLOW.md](./DATA-FLOW.md) | End-to-end Mermaid sequence diagrams for auth, assessment, RAG AI tutor, and simulations. |
| [adr/](./adr/) | Architecture Decision Records (`ADR-001` to `ADR-005`) documenting alternatives and trade-offs. |

---

## 3. Design Principles

| Principle | Architectural Enforcement |
| :--- | :--- |
| **Separation of Concerns** | UI components (`src/app`, `src/components`) contain zero business or SQL logic; domain logic resides in `src/modules/*`. |
| **Maintainability & Reusability** | Shared validation schemas (Zod), electrical math helpers, and UI primitives are centralized and typed end-to-end. |
| **Type Safety** | Strict TypeScript (`strict: true`), Drizzle-inferred DB types, and Zod-validated API contracts. |
| **Server-Side Authorization** | Every Server Action and API Route Handler verifies Better Auth session + RBAC role + resource ownership before executing. |
| **Deterministic Electrical & Assessment Logic** | Both circuit calculations and MCQ grading use pure, deterministic TypeScript functions—never delegated to an LLM. |
| **Provider-Independent AI Integration** | All LLM calls go through an internal `LLMGateway` interface with multi-provider fallback (`FR-AI-002`). |
| **Scalable Module Boundaries** | Modules communicate via typed service interfaces and own their respective database schemas (`MODULE-MAP.md`). |

---

## 4. Architectural Risks & Mitigations

| Risk | Severity | Mitigation |
| :--- | :---: | :--- |
| **LLM Provider Outage / Rate Limits** | High | `LLMGateway` supports ordered primary/fallback providers, timeouts (`30s`), and graceful degradation (`NFR-REL-002`). |
| **AI Hallucination in Electrical Concepts** | High | Strict RAG grounding (`pgvector`) over teacher-approved materials + prompt guardrails + source citations (`FR-AI-003`). |
| **Academic Dishonesty via AI Tutor** | Medium | Context-aware tutor mode blocks direct answer-giving when `context.mode === "active_assessment"`. |
| **Latency Spikes During Quiz Submission** | Medium | Deterministic MCQ scoring runs synchronously (≤ 500 ms); AI diagnostic feedback runs asynchronously after score persistence. |
| **Neon Cold Starts / Connection Limits** | Medium | Use Neon serverless HTTP/pooled driver (`@neondatabase/serverless`) with Drizzle ORM. |
| **Unvalidated Curriculum Content** | Medium | Curriculum metadata supports `validationStatus` (`REQUIRING_SCHOOL_VALIDATION` vs. `VALIDATED`) until school sign-off. |
