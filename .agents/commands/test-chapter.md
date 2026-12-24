# Command: `test-chapter`

- **References**: [AGENTS.md](../../AGENTS.md), [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md), [TEST-PLAN.md](../../docs/10-tasks/milestones/M00/TEST-PLAN.md), [ACCEPTANCE-CRITERIA.md](../../docs/10-tasks/milestones/M00/ACCEPTANCE-CRITERIA.md)
- **Purpose**: Execute the approved tests for one chapter and report actual evidence without fabrication.
- **Role**: Tester Agent
- **Required input**: Explicit milestone and chapter IDs (`Mxx`, `Cxx-yy`), test procedure for the chapter, and implementation files/reports.

## Required Reads (minimum)

- `AGENTS.md`
- Active milestone `TEST-PLAN.md` and `ACCEPTANCE-CRITERIA.md`
- Chapter test procedure (for example `test/test_Cxx-yy.md` when present)
- Chapter implementation report, changed files, and existing test files

## Steps

1. Verify the chapter under test and the approved scope; confirm no unrelated changes were included.
2. Execute every applicable check (typecheck, lint, unit/integration/E2E/security/simulation checks) and record the exact commands and observed output.
3. Evaluate each test against expected results and assign one status: `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, or `DEFERRED`.
4. Report defects with evidence and impact; do not silently change production code to make a test pass.
5. Create or update the assigned test report (for example `docs/10-tasks/milestones/<Mxx>/Cxx-yy-TEST-REPORT.md`) only when assigned.
6. Stop and present results, evidence, unresolved defects, and the next gate.

## Guardrails

- Never claim a test passed unless it was actually executed and verified.
- Distinguish environment limitations (`BLOCKED`) from defects (`FAIL`).
- Do not implement fixes, next chapters, or unrelated scope inside Test Mode.

## Stop / Approval Gate

Stop after reporting results. Return defects to Build Mode or wait for human approval before `review-code`.
