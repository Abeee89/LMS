# Master Task Registry (`M00`–`M15`)

- **Project**: AI-Powered Electrical Learning Platform
- **Thesis Title**: *"Pengembangan Web E-Learning Dasar Listrik Berbantuan AI Generatif di SMK Nasional Berbah"*

> **Mapping note (`DEC-M02-01`, human owner approval 2026-12-27)**: Active local `M02 — Authentication and Authorization Foundation` corresponds to roadmap `M03`; local `C02-*` auth IDs are not roadmap `T-M02-01`–`03` schema tasks. Local `C02-02` Build evidence is recorded under `docs/10-tasks/milestones/M02/`. Registry statuses below are unchanged by this mapping note.

| Task ID | Milestone | Chapter | Description | Module / Area | Status | Dependencies |
| :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| `T-M00-01` | `M00` | `Ch-00.1–2` | Complete Stages `0`–`7` documentation | `docs/` | `Done` | — |
| `T-M00-02` | `M00` | `Ch-00.3` | Complete Stage `8` Quality & Deployment docs | `docs/11-quality`, `12-deployment` | `Done` | `T-M00-01` |
| `T-M00-03` | `M00` | `Ch-00.3` | Ratify `ADR-001`–`005` & record school validation state (`C00-04`) | `docs/02-architecture/adr` | `Done` | `T-M00-02` |
| `T-M01-01` | `M01` | `Ch-01.1` | Bootstrap Next.js App Router + strict TS + Tailwind/shadcn | Root / `src/app` | `Not Started` | `M00` |
| `T-M01-02` | `M01` | `Ch-01.1` | Configure Vitest, Playwright & ESLint | Tooling | `Not Started` | `T-M01-01` |
| `T-M01-03` | `M01` | `Ch-01.2` | Implement `env.ts`, `errors.ts`, `logger.ts` & `/api/v1/health` | `src/lib` | `Not Started` | `T-M01-01` |
| `T-M02-01` | `M02` | `Ch-02.1–2` | Implement Drizzle schemas & enums for all tables | `src/db/schema` | `Not Started` | `M01` |
| `T-M02-02` | `M02` | `Ch-02.2` | Enable `pgvector` HNSW & partial `is_correct` constraint | `src/db/migrations` | `Not Started` | `T-M02-01` |
| `T-M02-03` | `M02` | `Ch-02.3` | Build idempotent `seed.ts` | `src/db/seed.ts` | `Not Started` | `T-M02-02` |
| `T-M03-01` | `M03` | `Ch-03.1` | Integrate Better Auth, HTTP-only cookies & CSRF check | `auth` | `Not Started` | `M02` |
| `T-M03-02` | `M03` | `Ch-03.1` | Implement `requireRole()` RBAC guards & `audit_logs` | `auth` / `lib/rbac.ts` | `Not Started` | `T-M03-01` |
| `T-M03-03` | `M03` | `Ch-03.2` | Implement Teacher class creation & unique class codes | `classroom` | `Not Started` | `T-M03-02` |
| `T-M03-04` | `M03` | `Ch-03.3` | Implement Student registration & enrollment endpoints | `classroom` | `Not Started` | `T-M03-03` |
| `T-M03-05` | `M03` | `Ch-03.4` | Build Indonesian `/login`, `/register` & `/admin/users` UI | `(auth)`, `(admin)` | `Not Started` | `T-M03-04` |
| `T-M04-01` | `M04` | `Ch-04.1` | Implement CSS design tokens, fonts & `StateFeedbackBanner` | `components/ui` | `Not Started` | `M03` |
| `T-M04-02` | `M04` | `Ch-04.2` | Build Student/Teacher/Admin responsive nav shells | `app/(role)` | `Not Started` | `T-M04-01` |
| `T-M04-03` | `M04` | `Ch-04.2` | Build `/profile` & notification bell popover | `app/profile` | `Not Started` | `T-M04-02` |
| `T-M05-01` | `M05` | `Ch-05.1` | Build `curriculum` service & Zod material validators | `curriculum` | `Not Started` | `M04` |
| `T-M05-02` | `M05` | `Ch-05.2` | Build Teacher module & multimedia authoring UI | `(teacher)/modules` | `Not Started` | `T-M05-01` |
| `T-M05-03` | `M05` | `Ch-05.3` | Build Student module reader & validation badges | `(student)/modules` | `Not Started` | `T-M05-01` |
| `T-M06-01` | `M06` | `Ch-06.1` | Implement `SimulationSolver` contract & precision helpers | `simulation/engine` | `Not Started` | `M01` |
| `T-M06-02` | `M06` | `Ch-06.1` | Implement & unit-test `SIM-01`–`03` | `simulation/engine` | `Not Started` | `T-M06-01` |
| `T-M06-03` | `M06` | `Ch-06.2` | Implement & unit-test `SIM-04`–`06` | `simulation/engine` | `Not Started` | `T-M06-01` |
| `T-M06-04` | `M06` | `Ch-06.3` | Implement & unit-test `SIM-07`–`09` + conservation tests | `simulation/engine` | `Not Started` | `T-M06-01` |
| `T-M07-01` | `M07` | `Ch-07.1` | Build `SimulationCanvasSVG`, meters, controls & save API | `components/simulation` | `Not Started` | `M04`, `M06` |
| `T-M07-02` | `M07` | `Ch-07.2` | Build SVG schematics & `Motion` views for `SIM-01`–`05` | `components/simulation` | `Not Started` | `T-M07-01` |
| `T-M07-03` | `M07` | `Ch-07.3` | Build SVG schematics & RC polyline plot for `SIM-06`–`09` | `components/simulation` | `Not Started` | `T-M07-01` |
| `T-M08-01` | `M08` | `Ch-08.1` | Implement assessment/question CRUD & `is_correct` stripping | `assessment` | `Not Started` | `M05` |
| `T-M08-02` | `M08` | `Ch-08.1` | Enforce `ON DELETE RESTRICT` on attempted questions | `assessment` | `Not Started` | `T-M08-01` |
| `T-M08-03` | `M08` | `Ch-08.2` | Build Teacher MCQ & LO-indicator authoring UI | `(teacher)/assessments` | `Not Started` | `T-M08-01` |
| `T-M09-01` | `M09` | `Ch-09.1` | Implement transactional 100% deterministic `scoreAttempt()` | `assessment` | `Not Started` | `M08` |
| `T-M09-02` | `M09` | `Ch-09.1` | Enforce double-submit `409` & `maxAttempts` checks | `assessment` | `Not Started` | `T-M09-01` |
| `T-M09-03` | `M09` | `Ch-09.2` | Build MCQ runner, review page & assessment history UI | `(student)/assessments` | `Not Started` | `T-M09-01` |
| `T-M10-01` | `M10` | `Ch-10.1` | Implement `LLMGateway`, 30s timeout, failover & telemetry | `ai-gateway` | `Not Started` | `M02` |
| `T-M10-02` | `M10` | `Ch-10.1` | Build Admin `/admin/ai-providers` config UI | `(admin)/ai-providers` | `Not Started` | `T-M10-01` |
| `T-M10-03` | `M10` | `Ch-10.2` | Build RAG chunker, `pgvector` retriever & `/admin/knowledge-base` | `rag` | `Not Started` | `M05`, `T-M10-01` |
| `T-M11-01` | `M11` | `Ch-11.1` | Implement 5-layer Context Assembler & prompt templates | `ai-tutor` | `Not Started` | `M07`, `M10` |
| `T-M11-02` | `M11` | `Ch-11.1` | Implement `tutor-exam-guard`, rate limits & SSE endpoint | `ai-tutor` | `Not Started` | `M09`, `T-M11-01` |
| `T-M11-03` | `M11` | `Ch-11.2` | Build responsive `AiTutorDrawer` & chat history UI | `components/tutor` | `Not Started` | `T-M11-02` |
| `T-M12-01` | `M12` | `Ch-12.1` | Implement indicator aggregator & Zod DB-truth validator | `diagnostics` | `Not Started` | `M09`, `M10` |
| `T-M12-02` | `M12` | `Ch-12.1` | Wire async diagnostic generation post-submission | `diagnostics` | `Not Started` | `T-M12-01` |
| `T-M12-03` | `M12` | `Ch-12.2` | Build `DiagnosticReportCard` & dashboard recommendations | `(student)` | `Not Started` | `T-M12-02` |
| `T-M13-01` | `M13` | `Ch-13.1` | Implement `learning_progress` & `learning_events` services | `analytics` | `Not Started` | `M07`, `M09`, `M12` |
| `T-M13-02` | `M13` | `Ch-13.1` | Build Student `/history` & dashboard progress widgets | `(student)` | `Not Started` | `T-M13-01` |
| `T-M13-03` | `M13` | `Ch-13.2` | Build Teacher `LoMasteryMatrix` & Admin `/audit-logs` | `(teacher)`, `(admin)` | `Not Started` | `T-M13-01` |
| `T-M14-01` | `M14` | `Ch-14.1` | Implement Notes/Flashcards APIs & `FlashcardFlipper` UI | `study-tools` | `Not Started` | `M05` |
| `T-M14-02` | `M14` | `Ch-14.2` | Implement deterministic XP, badges & UTC+7 streaks | `gamification` | `Not Started` | `M13` |
| `T-M14-03` | `M14` | `Ch-14.2` | Wire `GamificationStreakPill` & badge notifications | `components/` | `Not Started` | `T-M14-02` |
| `T-M15-01` | `M15` | `Ch-15.1` | Execute security checklist, RBAC & injection penetration tests | `docs/11-quality` | `Not Started` | `M03`–`M14` |
| `T-M15-02` | `M15` | `Ch-15.1` | Run performance p95, golden AI eval & WCAG 2.1 AA audit | `docs/11-quality` | `Not Started` | `M03`–`M14` |
| `T-M15-03` | `M15` | `Ch-15.2` | Sync school-validated CP/ATP & PUIL/IEC tables | `docs/01`, `07` | `Not Started` | `BLK-01` |
| `T-M15-04` | `M15` | `Ch-15.2` | Production Vercel + Neon deploy & backup/restore drill | `docs/12-deployment` | `Not Started` | `T-M15-01`–`03` |
