# Skill: Chapter Delivery (Token-Efficient)

## When to Use

A new session is asked to plan, build, test, review, or document one approved chapter (`Mxx` / `Cxx-yy`).

## Required Context

- [AGENTS.md](../../AGENTS.md)
- [documentation-first.md](../rules/documentation-first.md)
- [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md)
- Active milestone `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `ACCEPTANCE-CRITERIA.md`, and the chapter's minimum context pack

## Procedure

1. Confirm the explicit milestone/chapter IDs and current gate from `docs/10-tasks/PROGRESS.md` and `IMPLEMENTATION-LOG.md`.
2. Load only the files listed for that chapter, plus files directly modified; reference the SDD/ADRs instead of copying them.
3. Use the matching command in `.agents/commands/`: `plan-chapter` → `build-chapter` → `test-chapter` → `review-code` → `update-docs` → `update-progress`.
4. Keep changes inside the assigned chapter; preserve approved docs and user modifications.
5. Report verification with actual commands/evidence and stop at the next human approval gate.

## Guardrails

- Never bundle multiple chapters or milestones in one Build session.
- Never start application code, install dependencies, migrate data, or deploy without explicit approval.
- Stop on ambiguity or conflict; do not silently change architecture or deterministic assessment/simulation rules.
- Do not fabricate test results or mark work DONE without executed verification.
