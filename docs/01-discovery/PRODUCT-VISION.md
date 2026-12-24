# Product Vision

## 1. Vision Statement

> **Empower every Grade X Phase E student at SMK Nasional Berbah to master Basic Electricity through an interactive, curriculum-aligned, and AI-assisted learning platform—combining safe virtual circuit simulations, deterministic competency assessment, and context-aware Socratic AI tutoring.**

---

## 2. Target Context

| Attribute | Value |
| :--- | :--- |
| **Institution** | SMK Nasional Berbah |
| **Grade / Phase** | Grade X — Phase E (*Fase E*) |
| **Subject** | Basic Electricity (*Dasar-Dasar Teknik Ketenagalistrikan* — subject to school validation) |
| **Governance Reference Status** | `AGENTS.md` and `docs/00-governance/` were not present in the repository during discovery; requirements are derived directly from `1_Product Discovery & PRD.md`. |

---

## 3. Product Positioning

The **AI-Powered Electrical Learning Platform** is a web-based vocational learning environment purpose-built for SMK Basic Electricity instruction. Unlike generic LMS tools or ungrounded chatbots, the platform unifies:

1. **Curriculum-Grounded Learning**: Structured modules mapped directly to Learning Objectives (`LO-xxx`), *Capaian Pembelajaran* (CP), and *Alur Tujuan Pembelajaran* (ATP) (with official CP/ATP references marked `[REQUIRING SCHOOL VALIDATION]`).
2. **Safe Interactive Simulations**: Virtual electrical circuit and instrument simulations that allow students to experiment with voltage, current, resistance, and circuit laws without physical lab hazards or equipment shortages.
3. **Deterministic Assessment**: Objective multiple-choice assessments with 100% deterministic, auditable scoring and objective-level mastery tracking.
4. **Context-Aware RAG AI Tutor & Diagnostics**: A multi-provider LLM tutoring layer grounded via Retrieval-Augmented Generation (RAG) in verified curriculum materials, providing real-time guidance, diagnostic feedback after assessments, and personalized next-step recommendations.
5. **Vocational Study & Engagement Tools**: Integrated notes, flashcards, learning history, progress analytics, and gamification to sustain student engagement.

---

## 4. Strategic Pillars

| Pillar | Description | Primary Value |
| :--- | :--- | :--- |
| **Pillar 1: Pedagogical Alignment** | Every module, simulation, and assessment indicator traces back to a defined Learning Objective and CP/ATP reference. | Ensures classroom relevance and exam readiness for Grade X Phase E. |
| **Pillar 2: Active & Safe Experimentation** | Interactive electrical simulations let students test hypotheses and observe circuit behavior safely. | Bridges the gap between theory and physical workshop practice. |
| **Pillar 3: Grounded & Responsible AI** | AI Tutor and diagnostic feedback use RAG over curated materials and never replace deterministic grading. | Prevents hallucinations, preserves grading fairness, and supports multi-provider resilience. |
| **Pillar 4: Teacher Empowerment** | Teachers manage classes via unique class codes, author/curate assessments, and view objective-level analytics. | Reduces repetitive grading and surfaces struggling students early. |

---

## 5. Long-Term Outlook

While Phase 1–4 focus on **Grade X Phase E Basic Electricity at SMK Nasional Berbah**, the modular architecture (curriculum mapping, multi-provider LLM, RAG knowledge base, and class-code multi-tenancy) is designed to scale to additional vocational subjects and grade levels in future iterations.
