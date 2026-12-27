# Milestone Roadmap (`M00`–`M15`)

Master delivery plan for the **AI-Powered Electrical Learning Platform** (**SMK Nasional Berbah — Grade X, Phase E, Basic Electricity**). Every milestone is decomposed into small, independently executable chapters (`DEVELOPMENT-WORKFLOW.md`).
> **Renumbering record (`DEC-M02-01`, human owner approval 2026-12-27)**: Active milestone plans under `docs/10-tasks/milestones/` use local IDs: requested `M01 — Database Foundation` covers roadmap `M01`–`M02` foundation work, and requested `M02 — Authentication and Authorization Foundation` corresponds to roadmap `M03` (authentication, RBAC, class-code enrollment). Roadmap numbering above is retained for registry continuity. Local M02 auth IDs (`C02-*`) are not roadmap `T-M02-01`–`03` schema tasks.


---

## M00: Planning, Governance & Architecture Approval
- **Objective**: Complete and ratify all documentation-first specifications (`0`–`8`) before writing application code.
- **Scope**: Governance (`00`), Discovery/PRD (`01`), Architecture/ADRs (`02`), Database (`03`), API/Security (`04`), UX/UI (`05`), AI/RAG (`06`), Simulation (`07`), Workflows/Tasks (`08`–`10`), Quality/Deployment (`11`–`12`).
- **Dependencies**: None.
- **Chapters**: `Ch-00.1` Discovery & Architecture (`0`–`4`), `Ch-00.2` UX, AI & Simulation (`5`–`6B`), `Ch-00.3` Tasks, Quality & Deployment (`7`–`8`).
- **Tasks**: `T-M00-01` Complete Stages `0`–`7` docs; `T-M00-02` Complete Stage `8` Quality & Deployment docs; `T-M00-03` Ratify `ADR-001`–`005` & capture school CP/ATP validation status.
- **Acceptance Criteria**: All planning folders (`00`–`12`) populated and approved; zero application code written prematurely.
- **Test Strategy**: Manual specification completeness & cross-reference audit.
- **Definition of Done**: Human sign-off on Stage `8` and updated `PROJECT-STATUS.md`.
- **Required Documentation**: `docs/00-governance/` through `docs/12-deployment/`.
- **Risks**: Delayed SMK Nasional Berbah CP/ATP validation (`BLK-01`).

---

## M01: Repository Bootstrap, Tooling & Core Utilities
- **Objective**: Initialize the Next.js App Router + TypeScript project skeleton, linting, testing harness, and shared cross-cutting utilities.
- **Scope**: `package.json`, `tsconfig.json` (`strict: true`), Tailwind + `shadcn/ui` setup, `src/lib/env.ts`, `errors.ts`, `logger.ts`, `/api/v1/health`, Vitest + Playwright config.
- **Dependencies**: `M00`.
- **Chapters**: `Ch-01.1` Next.js & Toolchain Setup; `Ch-01.2` Shared Lib (`env`, `errors`, `logger`) & Health Endpoint.
- **Tasks**: `T-M01-01` Bootstrap Next.js App Router TS strict; `T-M01-02` Configure Vitest, Playwright & ESLint; `T-M01-03` Implement `AppError`, `handleApiError`, Pino logger & `/api/v1/health`.
- **Acceptance Criteria**: `pnpm build`, `tsc --noEmit`, `vitest`, and `GET /api/v1/health` (`200 OK`) pass cleanly.
- **Test Strategy**: Unit tests on `handleApiError` & `env` Zod validation; smoke test on `/api/v1/health`.
- **Definition of Done**: CI checks green; `IMPLEMENTATION-LOG.md` updated.
- **Required Documentation**: Updated `.env.example` & `README.md`.
- **Risks**: Serverless env misconfiguration on local vs. Vercel preview.

---

## M02: Database Schema, Drizzle ORM, `pgvector` & Seed Pipeline
- **Objective**: Implement all Neon PostgreSQL + Drizzle ORM schemas, `pgvector` extension, initial migrations, and idempotent seed script.
- **Scope**: `src/db/index.ts`, `src/db/schema/*` (all 24+ tables & enums from `DATA-DICTIONARY.md`), HNSW index, `src/db/seed.ts`.
- **Dependencies**: `M01`, `ADR-002`.
- **Chapters**: `Ch-02.1` Core Identity, Classroom & Curriculum Schemas; `Ch-02.2` Assessment, AI/RAG (`pgvector`), Analytics & Governance Schemas; `Ch-02.3` Migrations & Idempotent Seed.
- **Tasks**: `T-M02-01` Define Drizzle enums & relational tables; `T-M02-02` Enable `pgvector` + HNSW index + partial unique `is_correct` constraint; `T-M02-03` Build idempotent `seed.ts`.
- **Acceptance Criteria**: Migration applies cleanly on Neon dev branch; `seed.ts` runs twice idempotently with zero errors.
- **Test Strategy**: Integration test verifying unique, check, partial `is_correct`, and `RESTRICT` FK constraints.
- **Definition of Done**: Schema matches `DATA-DICTIONARY.md` & `DATABASE-CONSTRAINTS.md` 100%.
- **Required Documentation**: `docs/03-data/` migration notes if any index adjusted.
- **Risks**: `pgvector` dimension mismatch if embedding model changes later.

---

## M03: Authentication, Server-Side RBAC & Class-Code Enrollment
- **Objective**: Deliver Better Auth sessions, Admin user management, Teacher unique class-code generation, and Student class-code registration.
- **Scope**: `src/modules/auth/`, `src/modules/classroom/`, `/api/auth/[...all]`, `/api/v1/auth/register-student`, `/api/v1/classes`, `/api/v1/classes/:id/codes`, `/api/v1/enrollments`, `/api/v1/admin/users`, `src/lib/rbac.ts`, Indonesian `/login` & `/register` pages.
- **Dependencies**: `M02`, `ADR-003`.
- **Chapters**: `Ch-03.1` Better Auth Integration & `rbac.ts` Guards; `Ch-03.2` Teacher Class & Unique Class-Code Service; `Ch-03.3` Student Registration & Enrollment Flow; `Ch-03.4` Admin User Management & Indonesian Auth UI.
- **Tasks**: `T-M03-01` Configure Better Auth + HTTP-only cookies + CSRF origin check; `T-M03-02` Implement `requireRole()` + `audit_logs` helper; `T-M03-03` Implement class creation & unique code generator/revocation; `T-M03-04` Build transactional `/register-student` & `/enrollments`; `T-M03-05` Build `/login`, `/register`, and `/admin/users` UI.
- **Acceptance Criteria**: Students join only with active valid codes; deactivated users' sessions are revoked immediately; unauthorized role/class calls return `403`.
- **Test Strategy**: Integration tests for RBAC matrix, expired/full class codes, and Playwright E2E registration/login.
- **Definition of Done**: All Auth & RBAC items in `SECURITY-CHECKLIST.md` verified.
- **Required Documentation**: `docs/10-tasks/milestones/MILESTONE_03/` specs & `PROGRESS.md`.
- **Risks**: Class-code brute force (mitigated by `10/min/IP` rate limit).

---

## M04: Design System, Role Shells & Indonesian Navigation UI
- **Objective**: Implement the Tailwind + `shadcn/ui` design tokens, `Motion` reduced-motion primitives, responsive role shells, and profile/settings pages.
- **Scope**: `DESIGN-SYSTEM.md` CSS variables, `Plus Jakarta Sans` + `JetBrains Mono`, Student/Teacher/Admin sidebar & mobile bottom nav, `/profile` & `/notifications` feed, `StateFeedbackBanner`.
- **Dependencies**: `M03`.
- **Chapters**: `Ch-04.1` Design Tokens, Typography & `StateFeedbackBanner`; `Ch-04.2` Role-Scoped Navigation Shells & Profile/Settings.
- **Tasks**: `T-M04-01` Implement CSS tokens & dark/light theme support; `T-M04-02` Build responsive Student/Teacher/Admin layout shells; `T-M04-03` Build `/profile` (password change, reduce-motion toggle, class join).
- **Acceptance Criteria**: Desktop (`1280px`) and mobile (`360px`) layouts pass visual & contrast checks; all copy in Indonesian.
- **Test Strategy**: Playwright responsive viewport smoke tests & axe-core accessibility scan.
- **Definition of Done**: Matches `SITEMAP.md`, `DESIGN-SYSTEM.md`, and `ACCESSIBILITY.md`.
- **Required Documentation**: Component usage notes in `IMPLEMENTATION-LOG.md`.
- **Risks**: Contrast regressions in optional dark mode.

---

## M05: Curriculum, Learning Objectives, Modules & Multimedia
- **Objective**: Enable Teachers to author/publish curriculum modules, materials, and multimedia, and Students to study them with `LO` traceability.
- **Scope**: `src/modules/curriculum/`, `/api/v1/modules`, `/api/v1/modules/:id/materials`, `/teacher/modules`, `/modules`, `/modules/[moduleId]`.
- **Dependencies**: `M04`.
- **Chapters**: `Ch-05.1` Curriculum & Module Domain Service + APIs; `Ch-05.2` Teacher Module Authoring UI; `Ch-05.3` Student Material Reader & Validation Badges.
- **Tasks**: `T-M05-01` Build `curriculum` service & Zod URL/Markdown validators; `T-M05-02` Build Teacher module/material CRUD UI; `T-M05-03` Build Student module reader with `LO` & `[PERLU VALIDASI SEKOLAH]` badges.
- **Acceptance Criteria**: Draft modules hidden from students; published modules render Markdown, formulas, diagrams, video, and PDF links responsively.
- **Test Strategy**: Integration tests for draft isolation & XSS/URL sanitization; E2E module study flow.
- **Definition of Done**: `FR-LEARN-001`–`004` acceptance criteria verified.
- **Required Documentation**: `CURRICULUM-MAPPING.md` validation status synced.
- **Risks**: Unvalidated school CP/ATP content (`BLK-01`).

---

## M06: Deterministic Simulation Core Engine (`SIM-01`–`SIM-09`)
- **Objective**: Implement and exhaustively unit-test all 9 pure TypeScript electrical simulation solvers (`src/modules/simulation/engine/`).
- **Scope**: `SIM-01` through `SIM-09` deterministic solvers, Zod input clamping, epsilon short-circuit/open-circuit guards, and K3 alert generators.
- **Dependencies**: `M01`, `ADR-005`, `docs/07-simulation/`.
- **Chapters**: `Ch-06.1` Core Engine Contract & `SIM-01`–`03` (Ohm, Series/Parallel, Resistor); `Ch-06.2` `SIM-04`–`06` (Multimeter, MCB/Fuse, Cable Sizing); `Ch-06.3` `SIM-07`–`09` (Power/Energy, Kirchhoff, Capacitor RC).
- **Tasks**: `T-M06-01` Implement `SimulationSolver` contract & `formatUnit`; `T-M06-02` Implement & test `SIM-01`–`03`; `T-M06-03` Implement & test `SIM-04`–`06`; `T-M06-04` Implement & test `SIM-07`–`09` + conservation checks.
- **Acceptance Criteria**: 100% of deterministic test cases in `docs/07-simulation/modules/` pass with zero `NaN`/`Infinity` faults.
- **Test Strategy**: Vitest physics & conservation test suite (`KCL`/`KVL`/`Power` residual `≤ 1e-9`).
- **Definition of Done**: Zero DOM/DB imports in `engine/`; 100% solver branch coverage.
- **Required Documentation**: Update `SIMULATION-VALIDATION.md` test results.
- **Risks**: Standards tables (`PUIL`, `IEC`) pending teacher validation (`BLK-01`).

---

## M07: Interactive SVG Simulation Workspace & Persistence
- **Objective**: Build the interactive SVG schematics, `Motion` feedback, digital multimeter UI, and server persistence for `SIM-01`–`SIM-09`.
- **Scope**: `src/components/simulation/`, `/simulations`, `/simulations/[simId]`, `POST /api/v1/simulations/:id/attempts`.
- **Dependencies**: `M04`, `M05`, `M06`.
- **Chapters**: `Ch-07.1` Shared `SimulationCanvasSVG`, `MultimeterDisplay`, `CircuitControlPanel` & Persistence API; `Ch-07.2` Visual Schematics for `SIM-01`–`05`; `Ch-07.3` Visual Schematics & RC Plot for `SIM-06`–`09`.
- **Tasks**: `T-M07-01` Build workspace shell, `44×44` touch controls, and persistence API; `T-M07-02` Build SVG views for `SIM-01`–`05`; `T-M07-03` Build SVG views + RC polyline plot for `SIM-06`–`09`.
- **Acceptance Criteria**: Real-time updates ≥ 30 FPS (`< 50 ms`); K3 hazard alerts announce via `role="alert"`; reduced-motion fallback works.
- **Test Strategy**: Component tests + Playwright mobile/desktop simulation interaction & persistence E2E.
- **Definition of Done**: All 9 simulations playable and logged to `simulation_attempts`.
- **Required Documentation**: `IMPLEMENTATION-LOG.md` & `PROGRESS.md`.
- **Risks**: Mobile SVG crowding (mitigated by sticky top `viewBox` layout).

---

## M08: MCQ Question Bank & Teacher Assessment Authoring
- **Objective**: Enable Teachers to build, configure, and publish MCQ assessments with protected answer keys and LO competency indicators.
- **Scope**: `/api/v1/assessments`, `/api/v1/assessments/:id/questions`, `/api/v1/questions/:id`, `/teacher/assessments`.
- **Dependencies**: `M05`.
- **Chapters**: `Ch-08.1` Assessment & Question Bank Service + Answer-Key Isolation; `Ch-08.2` Teacher Assessment Authoring UI.
- **Tasks**: `T-M08-01` Implement assessment/question CRUD + 1-correct-option enforcement; `T-M08-02` Implement `RESTRICT` guard on attempted questions; `T-M08-03` Build Teacher MCQ & indicator authoring UI.
- **Acceptance Criteria**: Teacher cannot publish invalid MCQs (`< 4` options or `≠ 1` correct); student `GET` DTOs strictly strip `is_correct`.
- **Test Strategy**: API integration tests verifying `is_correct` absence for students & `409` on referenced question deletion.
- **Definition of Done**: `FR-ASSESS-001` & `FR-ASSESS-002` verified.
- **Required Documentation**: `PROGRESS.md` updated.
- **Risks**: Accidental leakage of `is_correct` in nested Drizzle relations.

---

## M09: Student Assessment Runner, 100% Deterministic Scoring & History
- **Objective**: Deliver the student MCQ quiz runner, transactional deterministic scoring engine, and assessment history review.
- **Scope**: `/api/v1/assessments/:id/attempts`, `/api/v1/attempts/:id/submit`, `/api/v1/attempts/:id/result`, `/api/v1/students/me/attempts`, `/assessments/[assessmentId]`, `/attempts/[attemptId]/result`.
- **Dependencies**: `M08`, `ADR-005`.
- **Chapters**: `Ch-09.1` Deterministic Scoring Engine & Transactional Submission API; `Ch-09.2` Student Quiz Runner (Local Auto-Save & Timer) & Result History UI.
- **Tasks**: `T-M09-01` Implement atomic `scoreAttempt()` + `lo_breakdown` calculation; `T-M09-02` Implement double-submit `409` & `maxAttempts` enforcement; `T-M09-03` Build accessible MCQ runner & result/history pages.
- **Acceptance Criteria**: Identical answers always yield identical scores (100% deterministic); submission completes in `≤ 500 ms` p95.
- **Test Strategy**: Vitest scoring determinism suite + Playwright E2E quiz submission & keyboard navigation.
- **Definition of Done**: `FR-ASSESS-003` & `FR-ASSESS-004` verified.
- **Required Documentation**: `PROGRESS.md` updated.
- **Risks**: Timer expiry race condition during slow network submit.

---

## M10: Multi-Provider `LLMGateway` & RAG `pgvector` Pipeline
- **Objective**: Implement provider-independent `LLMGateway` with automatic failover and the `pgvector` document chunking/retrieval pipeline.
- **Scope**: `src/modules/ai-gateway/`, `src/modules/rag/`, `/api/v1/admin/ai-providers`, `/api/v1/admin/knowledge-documents`, `/admin/ai-providers`, `/admin/knowledge-base`.
- **Dependencies**: `M05`, `ADR-004`.
- **Chapters**: `Ch-10.1` `LLMGateway` Adapters, Failover & Telemetry (`ai_request_logs`); `Ch-10.2` RAG Chunker, `pgvector` HNSW Retriever & Admin KB UI.
- **Tasks**: `T-M10-01` Implement Gemini/OpenAI/Anthropic adapters + `30s` timeout + `≤ 5s` failover; `T-M10-02` Implement Admin provider priority UI (masked keys); `T-M10-03` Implement atomic document chunking, embedding & `minSimilarity >= 0.65` retrieval.
- **Acceptance Criteria**: Simulated primary outage seamlessly fails over to secondary provider; API keys never exposed to client.
- **Test Strategy**: Mocked-provider Vitest tests for failover, timeout, and chunking boundaries.
- **Definition of Done**: `FR-AI-002` & `FR-AI-003` verified.
- **Required Documentation**: `AI-EVALUATION-PLAN.md` baseline fixture status.
- **Risks**: Embedding dimension mismatch (`LLM-PROVIDER-STRATEGY.md`).

---

## M11: Context-Aware AI Tutor (`Tutor AI Listrik`) & Exam Guardrails
- **Objective**: Build the streaming Indonesian AI Tutor widget aware of active modules, materials, live simulation state, and exam-mode restrictions.
- **Scope**: `src/modules/ai-tutor/`, `/api/v1/ai/tutor`, `/api/v1/ai/conversations`, `AiTutorDrawer`.
- **Dependencies**: `M07`, `M09`, `M10`.
- **Chapters**: `Ch-11.1` Context Assembler, Exam-Guard & Streaming SSE Endpoint; `Ch-11.2` Persistent `AiTutorDrawer` UI & Conversation History.
- **Tasks**: `T-M11-01` Implement 5-layer context assembler & `<student_query>` injection wrapper; `T-M11-02` Enforce `tutor-exam-guard` during `in_progress` attempts & `20/min` rate limit; `T-M11-03` Build responsive drawer/bottom-sheet with citation pills.
- **Acceptance Criteria**: Streaming first-token `≤ 3s` under normal conditions; blocks direct quiz answers during active tests; persists chat history per user.
- **Test Strategy**: Adversarial prompt-injection & exam-guard integration tests + golden Q&A evaluation.
- **Definition of Done**: `FR-AI-001` & `AI-SAFETY-GUARDRAILS.md` verified.
- **Required Documentation**: Golden suite results logged.
- **Risks**: Provider rate limits during classroom lab bursts.

---

## M12: Async AI Diagnostic Feedback & Personalized Recommendations
- **Objective**: Deliver post-assessment AI diagnostic analysis and DB-grounded learning recommendations without blocking deterministic grading.
- **Scope**: `src/modules/diagnostics/`, `/api/v1/attempts/:id/feedback`, `/api/v1/recommendations`, `DiagnosticReportCard`.
- **Dependencies**: `M09`, `M10`.
- **Chapters**: `Ch-12.1` Diagnostic Aggregator, Zod Truth-Validator & Async Job; `Ch-12.2` Diagnostic & Recommendation UI Integration.
- **Tasks**: `T-M12-01` Implement indicator aggregator + `DiagnosticOutputSchema` cross-checker; `T-M12-02` Wire async trigger after `submitAttempt()`; `T-M12-03` Build Indonesian diagnostic & recommendation cards on Result & Student Dashboard.
- **Acceptance Criteria**: Diagnostics never alter scores or invent weak LOs/links; graceful retry shown if AI unavailable.
- **Test Strategy**: Vitest truth-validation tests (rejecting hallucinated LOs/UUIDs) + Playwright async polling test.
- **Definition of Done**: `FR-AI-004` & `FR-AI-005` verified.
- **Required Documentation**: `IMPLEMENTATION-LOG.md` updated.
- **Risks**: Structured JSON output failures on weaker fallback models (mitigated by 1 retry + schema validation).

---

## M13: Learning Analytics, Student Progress & Learning History
- **Objective**: Deliver student progress bars, chronological learning history, and teacher/admin class-level LO mastery analytics.
- **Scope**: `src/modules/analytics/`, `/api/v1/analytics/classes/:classId`, `/api/v1/progress/me`, `/history`, `/teacher/analytics`, `/admin/audit-logs`.
- **Dependencies**: `M07`, `M09`, `M12`.
- **Chapters**: `Ch-13.1` Progress & History Event Aggregation; `Ch-13.2` Teacher `LoMasteryMatrix` & Admin Audit Viewer.
- **Tasks**: `T-M13-01` Implement `learning_progress` & `learning_events` aggregation; `T-M13-02` Build `/history` & student dashboard progress widgets; `T-M13-03` Build Teacher LO heatmap & below-threshold student flagging.
- **Acceptance Criteria**: Teachers view analytics strictly for their own classes; students view only their own progress & history.
- **Test Strategy**: Cross-class isolation integration tests + Playwright analytics filtering E2E.
- **Definition of Done**: `FR-ADD-001`, `FR-ADD-002`, `FR-ADD-003` verified.
- **Risks**: Slow aggregation queries on large cohorts (mitigated by composite indexes in `INDEXING-STRATEGY.md`).

---

## M14: Study Tools (Notes & Flashcards) & Deterministic Gamification
- **Objective**: Implement student personal notes, interactive `Motion` flip flashcards, and deterministic XP/badges/streaks.
- **Scope**: `src/modules/study-tools/`, `src/modules/gamification/`, `/study-tools`, `FlashcardFlipper`, `GamificationStreakPill`.
- **Dependencies**: `M05`, `M13`.
- **Chapters**: `Ch-14.1` Notes & Flashcard CRUD + Study Mode; `Ch-14.2` Deterministic XP, Badges & Streak Engine.
- **Tasks**: `T-M14-01` Implement private notes & flashcard APIs + `/study-tools` UI; `T-M14-02` Implement idempotent XP/badge/streak awarding hooks; `T-M14-03` Wire `GamificationStreakPill` & `notifications` alerts.
- **Acceptance Criteria**: Notes/flashcards isolated per `student_id`; duplicate badge/XP awards prevented (`UNIQUE (user_id, badge_id)`).
- **Test Strategy**: Unit tests on streak/XP idempotency + Playwright flashcard flip & reduced-motion E2E.
- **Definition of Done**: `FR-ADD-004` & `FR-ADD-005` verified.
- **Risks**: Streak timezone edge cases (`Asia/Jakarta` UTC+7 handling).

---

## M15: End-to-End Hardening, School Validation & Production Launch
- **Objective**: Execute full QA, security, performance, accessibility, and school curriculum validation gates prior to SMK Nasional Berbah deployment.
- **Scope**: `docs/11-quality/` & `docs/12-deployment/` verification, Vercel + Neon production setup, school CP/ATP content sign-off, pilot launch.
- **Dependencies**: `M00`–`M14`, `BLK-01`.
- **Chapters**: `Ch-15.1` Security, Performance & WCAG 2.1 AA Audit; `Ch-15.2` School Validation Sync, Staging Rehearsal & Production Cutover.
- **Tasks**: `T-M15-01` Execute full `SECURITY-CHECKLIST.md` & penetration/RBAC tests; `T-M15-02` Run load/p95 latency & WCAG AA audit; `T-M15-03` Replace `[REQUIRING SCHOOL VALIDATION]` items with validated CP/ATP; `T-M15-04` Production deploy, backup/restore drill & monitoring check.
- **Acceptance Criteria**: Zero `P0`/`P1` defects; API p95 `≤ 500 ms`; all `NFR-*` and `AI-EVALUATION-PLAN.md` targets met.
- **Test Strategy**: Full Vitest + Playwright E2E + k6/load test + manual SMK teacher UAT.
- **Definition of Done**: Production live, monitored, and signed off by stakeholders.
- **Required Documentation**: Finalized `CURRICULUM-MAPPING.md`, release notes, and `PROGRESS.md` at 100%.
- **Risks**: Unresolved `BLK-01` delaying official curriculum lock.
