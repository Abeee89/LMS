# Product Roadmap

The delivery roadmap sequences implementation into four incremental phases aligned with requirement priorities (`P0` → `P1` → `P2`) in [PRD.md](./PRD.md).

---

## Phase Overview

| Phase | Focus | Included Requirements | Milestone Exit Criteria |
| :--- | :--- | :--- | :--- |
| **Phase 1: Foundation & Core LMS** | Auth, RBAC, Class Codes, Curriculum Modules, Deterministic MCQ Assessments | `FR-AUTH-001`–`005`, `FR-LEARN-001`–`003`, `FR-ASSESS-001`–`004`, `FR-ADD-002` | Teachers generate class codes; students register, study modules, and complete deterministic MCQ quizzes with saved history. |
| **Phase 2: Simulations & Multimedia** | Interactive Electrical Simulations, Multimedia Content, Learning History & Analytics | `FR-LEARN-004`, `FR-LEARN-005`, `FR-ADD-001`, `FR-ADD-003` | Students run interactive circuit simulations linked to LOs; teachers view class/objective analytics. |
| **Phase 3: AI Tutor, RAG & Diagnostics** | Multi-Provider LLM, RAG Knowledge Base, Context-Aware AI Tutor, Diagnostic Feedback & Recommendations | `FR-AI-001`–`005` | RAG-grounded AI Tutor answers module/simulation questions; post-quiz AI diagnostics and recommendations work with provider failover. |
| **Phase 4: Study Tools & Polish** | Notes, Flashcards, Gamification, Performance & Accessibility Hardening | `FR-ADD-004`, `FR-ADD-005`, `NFR-USE-002`, `NFR-PERF-*` | Students create notes/flashcards, earn XP/badges/streaks, and all NFR benchmarks pass before school pilot. |

---

## Pre-Implementation Gate

Before Phase 1 engineering begins:
1. Approve Product Discovery & PRD (`docs/01-discovery/`).
2. Obtain school validation on CP/ATP references in [CURRICULUM-MAPPING.md](./CURRICULUM-MAPPING.md) (or confirm draft placeholders for prototype).
3. Complete System Architecture (`2_System Architecture & SDD.md`), Database Design (`3_Database Design.md`), and API/Security Planning (`4_API & Security Planning.md`).
