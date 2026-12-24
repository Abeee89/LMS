# User Stories

All user stories are organized by role and mapped to Functional Requirement IDs defined in [PRD.md](./PRD.md).

---

## 1. Admin User Stories

| ID | User Story | Linked FR(s) |
| :--- | :--- | :--- |
| **US-ADM-01** | As an **Admin**, I want to create, update, deactivate, and assign roles (`Admin`, `Teacher`, `Student`) to user accounts, so that only authorized SMK Nasional Berbah users access the platform. | `FR-AUTH-004`, `FR-AUTH-005` |
| **US-ADM-02** | As an **Admin**, I want to configure multiple LLM providers (e.g., primary and fallback endpoints/models) and API credentials, so that the AI Tutor and diagnostics remain available if one provider fails or hits rate limits. | `FR-AI-002` |
| **US-ADM-03** | As an **Admin**, I want to upload, index, and manage curriculum reference documents in the RAG knowledge base, so that AI responses are grounded in approved Basic Electricity materials. | `FR-AI-003` |
| **US-ADM-04** | As an **Admin**, I want to view system-wide usage, session, and AI provider health analytics, so that I can monitor platform reliability and resource consumption. | `FR-ADD-001` |

---

## 2. Teacher User Stories

| ID | User Story | Linked FR(s) |
| :--- | :--- | :--- |
| **US-TCH-01** | As a **Teacher**, I want to create a class and generate a unique, shareable class code (with optional expiry/regeneration), so that only my Grade X Phase E students can enroll in my class. | `FR-AUTH-001` |
| **US-TCH-02** | As a **Teacher**, I want to organize learning modules aligned to Learning Objectives (`LO-xxx`) and CP/ATP references, so that students follow a structured Basic Electricity sequence. | `FR-LEARN-001`, `FR-LEARN-002`, `FR-LEARN-003` |
| **US-TCH-03** | As a **Teacher**, I want to attach multimedia content (diagrams, circuit schematics, videos, PDFs) and link interactive electrical simulations to modules, so that students can visualize and practice concepts safely. | `FR-LEARN-004`, `FR-LEARN-005` |
| **US-TCH-04** | As a **Teacher**, I want to create, edit, and publish multiple-choice assessments mapped to specific Learning Objectives, so that student competency is evaluated accurately and deterministically. | `FR-ASSESS-001`, `FR-ASSESS-002`, `FR-ASSESS-003` |
| **US-TCH-05** | As a **Teacher**, I want to view class-level and student-level analytics (scores, objective mastery, simulation completion, learning history), so that I can identify struggling students and common misconceptions early. | `FR-ADD-001`, `FR-ADD-002`, `FR-ADD-003` |

---

## 3. Student User Stories

| ID | User Story | Linked FR(s) |
| :--- | :--- | :--- |
| **US-STD-01** | As a **Student**, I want to register an account using a valid Teacher-generated class code, so that I am automatically enrolled in my Basic Electricity class. | `FR-AUTH-002` |
| **US-STD-02** | As a **Student**, I want to log in securely and maintain an authenticated session across study activities, so that my progress and assessment history are protected. | `FR-AUTH-003` |
| **US-STD-03** | As a **Student**, I want to browse learning modules, view clear Learning Objectives, and study multimedia materials, so that I understand what I need to master in Phase E Basic Electricity. | `FR-LEARN-001`, `FR-LEARN-002`, `FR-LEARN-003`, `FR-LEARN-004` |
| **US-STD-04** | As a **Student**, I want to run interactive electrical simulations (adjusting voltage, resistance, switches, and measuring instruments), so that I can observe circuit behavior without lab hazards. | `FR-LEARN-005` |
| **US-STD-05** | As a **Student**, I want to take multiple-choice assessments and immediately receive an accurate, deterministic score plus my past assessment history, so that I can track my performance over time. | `FR-ASSESS-001`, `FR-ASSESS-003`, `FR-ASSESS-004` |
| **US-STD-06** | As a **Student**, I want to chat with a context-aware AI Tutor while viewing a module, simulation, or question, so that I get curriculum-grounded explanations without leaving the lesson. | `FR-AI-001`, `FR-AI-003` |
| **US-STD-07** | As a **Student**, I want to receive AI-generated diagnostic feedback after an assessment and personalized learning recommendations, so that I know which Learning Objectives to review next. | `FR-AI-004`, `FR-AI-005` |
| **US-STD-08** | As a **Student**, I want to view my learning progress and learning history, create personal notes and flashcards, and earn gamification rewards (XP, badges, streaks), so that I stay organized and motivated. | `FR-ADD-002`, `FR-ADD-003`, `FR-ADD-004`, `FR-ADD-005` |
