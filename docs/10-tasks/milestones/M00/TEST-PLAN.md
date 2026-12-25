# Milestone M00 Test & Validation Plan

> [!IMPORTANT]
> **Execution Status**: **EXECUTED (2026-12-25)** — see [C00-04-VALIDATION-REPORT.md](./C00-04-VALIDATION-REPORT.md). Results: `T-M00-TEST-01`–`06` **PASS**; M00 closed 2026-12-25 by human approval; M01 not started.

---

## 1. Required M00 Validation Suites

| Test ID | Validation Category | Procedure | Pass Criterion |
| :--- | :--- | :--- | :--- |
| **`T-M00-TEST-01`** | **Repository Structure Validation** | Inspect root and `docs/` tree (`Get-ChildItem`). | Zero `src/`, `package.json`, `node_modules/`, or Drizzle migrations; zero duplicate empty stage folders after `C00-01`. |
| **`T-M00-TEST-02`** | **Documentation Completeness Validation** | Verify presence & non-empty status of expected files across `docs/00-governance/` through `docs/12-deployment/` and `docs/10-tasks/milestones/M00/`. | 100% of planned stage `0`–`8` documents present; `PROJECT-STATUS.md` and `PROGRESS.md` match disk state. |
| **`T-M00-TEST-03`** | **`AGENTS.md` Instruction Consistency** | Cross-check `AGENTS.md` against `GOVERNANCE-RULES.md`, `SDD.md`, `TECH-STACK.md`, and `MODULE-MAP.md`. | Zero contradictions in language rules (English docs / Indonesian UI), baseline stack, or deterministic invariants. |
| **`T-M00-TEST-04`** | **Agent Workflow Validation** | Verify every file path in `.agents/workflows/README.md`, `.agents/rules/documentation-first.md`, and `docs/08-workflow/DEVELOPMENT-WORKFLOW.md` resolves cleanly. | Zero broken relative links or obsolete placeholder folder names. |
| **`T-M00-TEST-05`** | **Git Status & Change Preservation** | Inspect `git status` and `git diff` across `docs/01-discovery/`–`04-api/` and `docs/11-quality/SECURITY-CHECKLIST.md`. | Zero unauthorized edits or deletions to approved prior artifacts. |
| **`T-M00-TEST-06`** | **Milestone Acceptance Validation** | Walk through [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) and confirm human sign-off on `ADR-001`–`005` / unresolved decisions. | All `M00` exit gates checked; `M00` ready to close without starting `M01`. |
