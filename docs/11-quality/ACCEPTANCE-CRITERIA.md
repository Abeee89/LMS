# Master Acceptance Criteria Matrix

Release sign-off requires **100% pass** on all criteria below prior to production pilot at **SMK Nasional Berbah**.

| Area | Measurable Acceptance Criterion | Verification Source |
| :--- | :--- | :--- |
| **Auth & RBAC** | Class-code registration works atomically; deactivated users lose sessions immediately; 0 cross-role/cross-class bypasses (`403`). | `TEST-STRATEGY.md`, `SECURITY-CHECKLIST.md` |
| **Deterministic Scoring** | 100% identical scores on identical MCQ submissions; `is_correct` absent from student quiz payloads; `≤ 500 ms` p95 submit latency. | `TEST-STRATEGY.md`, `PERFORMANCE-PLAN.md` |
| **Electrical Simulations** | All 9 modules (`SIM-01`–`SIM-09`) pass analytical & conservation checks (`≤ 1e-6` / `≤ 1e-9`), K3 fault guards, and ≥ 30 FPS rendering. | `SIMULATION-TEST.md` |
| **AI & RAG Quality** | `≥ 95%` RAG grounding on golden set; `100%` exam-guard & injection pass rate; `≤ 5s` provider failover; API keys server-only. | `AI-QUALITY-TEST.md`, `SECURITY-CHECKLIST.md` |
| **Usability & Accessibility** | All user-facing copy in Indonesian; 0 critical/serious axe-core WCAG 2.1 AA violations; keyboard-only quiz & simulation operation verified. | `ACCESSIBILITY-TEST.md` |
| **School Curriculum Gate** | All `[REQUIRING SCHOOL VALIDATION]` items in `CURRICULUM-MAPPING.md` & `SIMULATION-VALIDATION.md` verified by SMK Nasional Berbah teachers. | `CURRICULUM-MAPPING.md`, `BLOCKERS.md` |
| **Deployment Readiness** | Preview/Staging E2E green, Neon PITR backup/restore drill verified, `/api/v1/health` & monitoring alerts active. | `docs/12-deployment/` |
