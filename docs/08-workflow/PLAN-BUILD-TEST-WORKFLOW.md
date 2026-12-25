# Plan → Build → Test → Review → Documentation Workflow

**Authoritative canonical workflow and gate model** for the **AI-Powered Electrical Learning Platform**. All other workflow documents ([DEVELOPMENT-WORKFLOW.md](./DEVELOPMENT-WORKFLOW.md), [AI-AGENT-WORKFLOW.md](./AI-AGENT-WORKFLOW.md), and `.agents/workflows/README.md`) must align with this document and must not define a conflicting sequence, gate model, or Build/Test separation.

Canonical sequence: Plan → Human Approval → Build One Chapter → Test One Chapter → Code Review → Documentation Update → Human Approval → Next Chapter.

After approval, the `Next chapter` transition restarts the sequence at **Plan**; milestone closure follows `validate-milestone` and explicit human sign-off.

```mermaid
flowchart LR
    P["Plan chapter<br/>(plan-chapter)"] --> G1{"Human approval?"}
    G1 -- "Changes" --> P
    G1 -- "Approved" --> B["Build one chapter<br/>(build-chapter)"]
    B --> T["Test one chapter<br/>(test-chapter)"]
    T -- "FAIL / PARTIAL" --> B
    T -- "PASS" --> R["Code review<br/>(review-code)"]
    R -- "Changes requested" --> B
    R -- "Approved" --> D["Update docs & progress<br/>(update-docs, update-progress)"]
    D --> G2{"Human approval?"}
    G2 -- "Changes" --> D
    G2 -- "Approved" --> N{"More chapters?"}
    N -- "Yes: plan next chapter" --> P
    N -- "No: milestone validation" --> V["Milestone validation<br/>(validate-milestone)"]
    V --> G3{"Human sign-off?"}
    G3 -- "Changes / open items" --> D
    G3 -- "Approved" --> C["Milestone closure"]
```

## 1. Phase Contract

| Phase | Primary Role | Command | Required Inputs | Required Outputs | Exit / Gate |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Plan** | Specify / Planner | `plan-chapter` (or `plan-milestone`, `plan-phase`) | Explicit `Mxx`/`Cxx-yy`, approved specs, milestone plan | Bounded plan: tasks, files, tests, doc updates, risks | Human approval before Build |
| **Build One Chapter** | Builder | `build-chapter` | Approved plan, assigned tasks, minimum context pack | Small reviewable changes, actual verification notes | Stop on ambiguity; submit to Test |
| **Test One Chapter** | Tester | `test-chapter` | Test plan, acceptance criteria, implementation | Test report with actual evidence and status | Defects → Build; `PASS` → Review |
| **Code Review** | Reviewer | `review-code` | SDD, security checklist, acceptance criteria, test report, changes | Findings + `APPROVE` / `REQUEST CHANGES` / `BLOCKED` | Changes → Build; approval → Docs |
| **Documentation Update** | Technical Writer | `update-docs`, `update-progress` | Implementation/test/review reports | Updated affected specs, `PROGRESS.md`, `IMPLEMENTATION-LOG.md` | Human approval before next chapter |
| **Milestone Validation** | Reviewer / Technical Lead | `validate-milestone` | All chapter reports, acceptance criteria, ADRs, blockers | Validation/closure report and explicit sign-off request | Human sign-off; no auto next milestone |

## 2. Human Approval Gates

1. **Before Build:** the chapter plan/specification and task scope are approved.
2. **After Documentation Update:** chapter results, verification, and tracker updates are reviewed; human approval is required before starting the next chapter.
3. **Before Milestone Closure:** unresolved ADRs, blockers, and school validation items are explicitly ratified or deferred.
4. **Always required for:** destructive commands, production migrations, deployments, secrets/configuration changes, and architecture deviations.

After each chapter, stop and wait for approval. Never continue to the next chapter automatically.

## 3. Scope, Context & Token Rules

- Use explicit milestone and chapter identifiers (`Mxx`, `Cxx-yy`); implement only tasks assigned in the approved `TASK-BREAKDOWN.md`.
- Load only the chapter's minimum context pack plus files directly modified; reference approved documents instead of duplicating them.
- Execute one chapter per Build session; never bundle multiple chapters or milestones.
- Keep changes small and reviewable; preserve user modifications and approved documents under `docs/01-discovery/`–`docs/12-deployment/`.
- Avoid unrelated refactors, features, dependency changes, or architecture decisions.
- Stop when requirements are ambiguous or conflicting and document the blocker.

## 4. Status Vocabulary

Use these statuses consistently in test and milestone reports:

- `PASS` — executed and met the expected result.
- `FAIL` — executed and did not meet the expected result.
- `PARTIAL` — some checks passed while defects or gaps remain.
- `BLOCKED` — cannot execute due to a dependency or approval gate.
- `NOT RUN` — applicable check was not executed.
- `DEFERRED` — explicitly postponed with recorded approval.

Do not mark a chapter or task DONE without executed verification and required acceptance.

## 5. Documentation & Progress Updates

After verified chapter work, update only affected documentation:

- Affected specifications, API/DB/workflow notes, and ADR references where required.
- `docs/10-tasks/PROGRESS.md` (chapter/milestone status).
- `docs/10-tasks/IMPLEMENTATION-LOG.md` (chronological entry with evidence).
- `docs/10-tasks/TASKS.md` and `BLOCKERS.md` when tasks or blockers change.

Preserve `[REQUIRING SCHOOL VALIDATION]` markers until school validation is recorded. Never mark documentation complete while stale.

## 6. Resumption

Use the `resume-project` command to recover state from documentation:

1. Read `AGENTS.md`, `docs/10-tasks/PROGRESS.md`, `IMPLEMENTATION-LOG.md`, `TASKS.md`, and `BLOCKERS.md`.
2. Read the active milestone plan package and latest chapter test/review reports.
3. Inspect repository status if Git is initialized; note user modifications.
4. State completed work, pending work, blockers, the current gate, and the minimal next context.
5. Propose the next command and wait for human approval before executing it.

## 7. References

- [AGENTS.md](../../AGENTS.md)
- [AI-AGENT-WORKFLOW.md](./AI-AGENT-WORKFLOW.md)
- [DEVELOPMENT-WORKFLOW.md](./DEVELOPMENT-WORKFLOW.md)
- [GOVERNANCE-RULES.md](../00-governance/GOVERNANCE-RULES.md)
- [documentation-first.md](../../.agents/rules/documentation-first.md)
- [Agent Commands](../../.agents/commands/README.md)
- [M00 Task Breakdown](../10-tasks/milestones/M00/TASK-BREAKDOWN.md)
- [M00 Acceptance Criteria](../10-tasks/milestones/M00/ACCEPTANCE-CRITERIA.md)
- [SECURITY-CHECKLIST.md](../11-quality/SECURITY-CHECKLIST.md)
