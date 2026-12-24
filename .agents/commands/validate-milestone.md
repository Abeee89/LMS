# Command: `validate-milestone`

- **References**: [AGENTS.md](../../AGENTS.md), [documentation-first.md](../rules/documentation-first.md), [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md), [GOVERNANCE-RULES.md](../../docs/00-governance/GOVERNANCE-RULES.md)
- **Purpose**: Validate whether one milestone satisfies all acceptance criteria before formal closure.
- **Role**: Reviewer Agent / Technical Lead
- **Required input**: Explicit milestone ID (`Mxx`), milestone plan package, all chapter reports, and current trackers.

## Required Reads (minimum)

- `AGENTS.md`
- Milestone `IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `ACCEPTANCE-CRITERIA.md`, `TEST-PLAN.md`, and `RISKS-AND-BLOCKERS.md`
- Chapter test, review, and documentation reports
- Relevant ADRs and blockers

## Steps

1. Confirm every required chapter is implemented, tested, reviewed, and documented; flag missing evidence.
2. Verify all required test suites were actually executed and passed, or record explicit deferrals approved by the human owner.
3. Walk through each acceptance criterion and record actual status with evidence.
4. Check ADRs and unresolved decisions: require explicit human sign-off before changing `Proposed` → `Accepted`; keep unvalidated school curriculum items visible.
5. Verify no next milestone has started prematurely and no out-of-scope changes exist.
6. Create or update the assigned milestone validation/closure report; stop for final human approval.

## Guardrails

- Do not silently mark a milestone complete while tests or criteria are unresolved.
- Do not promote ADRs, clear blockers, or start the next milestone without explicit human approval.
- Do not claim verification without evidence.

## Stop / Approval Gate

Stop after presenting the validation result. Milestone closure and next-milestone authorization require explicit human approval.
