# Agent Workflow Index (Stages 0–17)

[AGENTS.md](../../AGENTS.md) is the primary project instruction file. This index maps the Stage `0`–`17` source prompts (`0_*`–`17_*` at the repository root) to the current documentation and delivery paths.

Implementation-only targets under `src/` and `tests/` are created from `M01` onward per [PROJECT-STRUCTURE.md](../../docs/02-architecture/PROJECT-STRUCTURE.md). Until then, stages `9`–`17` map to the existing documentation and tracking locations below.

| Stage | Source Prompt File | Target Output Paths | Notes |
| :---: | :--- | :--- | :--- |
| `0` | `0_Initialize Project.md` | `AGENTS.md`, `.agents/`, `docs/00-governance/` | Governance, instructions, agent assets |
| `1` | `1_Product Discovery & PRD.md` | `docs/01-discovery/` | Product discovery and PRD |
| `2` | `2_System Architecture & SDD.md` | `docs/02-architecture/` | SDD, architecture, stack, ADRs |
| `3` | `3_Database Design.md` | `docs/03-data/` | Database design and constraints |
| `4` | `4_API & Security Planning.md` | `docs/04-api/`, `docs/11-quality/SECURITY-CHECKLIST.md` | API and security specifications |
| `5` | `5_UX_UI Planning.md` | `docs/05-ux/` | UX/UI, design system, accessibility |
| `6A` | `6A_AI & Simulation Planning.md` | `docs/06-ai/` | AI, RAG, tutor, diagnostics, guardrails |
| `6B` | `6B_AI & Simulation Planning.md` | `docs/07-simulation/` | Simulation architecture and `SIM-01`–`SIM-09` |
| `7` | `7_Workflow, Task & Specification Planning.md` | `docs/08-workflow/`, `docs/09-specifications/`, `docs/10-tasks/` | Workflows, templates, roadmap and milestone plans |
| `8` | `8_Quality & Deployment Planning.md` | `docs/11-quality/`, `docs/12-deployment/` | QA and deployment plans |
| `9` | `9_plan_implementation.md` | `docs/10-tasks/milestones/` | Milestone planning package (`IMPLEMENTATION-PLAN.md`, `CHAPTER-MAP.md`, `TASK-BREAKDOWN.md`, `TEST-PLAN.md`, `ACCEPTANCE-CRITERIA.md`) |
| `10` | `10_Build_Chapter x.md` | `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md` | One chapter implementation; source under `src/` from `M01` |
| `11` | `11_Build_Test_Chapter x .md` | `test/`, `docs/11-quality/`, `docs/10-tasks/milestones/` | Chapter tests and test report |
| `12` | `12_Code Review.md` | `docs/10-tasks/milestones/`, `docs/11-quality/SECURITY-CHECKLIST.md` | Code review report and security checks |
| `13` | `13_Update Documentation & Progress.md` | `docs/10-tasks/PROGRESS.md`, `docs/10-tasks/IMPLEMENTATION-LOG.md`, affected `docs/` specifications | Documentation synchronization |
| `14` | `14_Milestone Closure.md` | `docs/10-tasks/milestones/`, `docs/10-tasks/PROGRESS.md` | Milestone validation and closure |
| `15` | `15_AI Tutor implementation workflow.md` | `docs/06-ai/`, `docs/08-workflow/AI-TUTOR-WORKFLOW.md` | AI Tutor implementation from `M11` |
| `16` | `16_AI Diagnostic Feedback implementation workflow.md` | `docs/06-ai/`, `docs/08-workflow/AI-FEEDBACK-WORKFLOW.md` | AI diagnostic feedback from `M12` |
| `17` | `17_Simulation implementation workflow.md` | `docs/07-simulation/`, `docs/08-workflow/SIMULATION-WORKFLOW.md` | Simulation implementation from `M06`/`M07` |

## Chapter Execution Workflow

Single authoritative canonical gate sequence and gate model (defined in [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md)):

`Plan → Human Approval → Build One Chapter → Test One Chapter → Code Review → Documentation Update → Human Approval → Next Chapter`

- Build (`10`) and Test (`11`) are distinct stages; human approval is required before Build and after Documentation Update.

- Use explicit milestone and chapter identifiers (`Mxx`, `Cxx-yy`).
- Use the matching procedure in [.agents/commands/](../commands/README.md): `plan-chapter`, `build-chapter`, `test-chapter`, `review-code`, `update-docs`, `update-progress`, and `validate-milestone`.
- Stop at every human approval gate. Never start the next chapter, milestone, or milestone closure automatically.
- Stop when requirements are ambiguous, conflicting, or would alter approved architecture.

## Token Efficiency & Resume

- Load only the minimum context pack defined in the active milestone `TASK-BREAKDOWN.md`, plus files directly touched by the current chapter.
- Reference approved documents by path instead of copying their content; avoid reloading the entire SDD or unrelated milestones.
- Execute one chapter per Build session and one milestone at a time.
- Maintain `docs/10-tasks/PROGRESS.md` and `docs/10-tasks/IMPLEMENTATION-LOG.md` with concise, evidence-based entries.
- Resume with the `resume-project` command: read `AGENTS.md`, trackers, blockers, the active milestone plan, latest chapter reports, and repository status before proposing the next step.

## Related Sources

- [AGENTS.md](../../AGENTS.md)
- [documentation-first.md](../rules/documentation-first.md)
- [AI-AGENT-WORKFLOW.md](../../docs/08-workflow/AI-AGENT-WORKFLOW.md)
- [PLAN-BUILD-TEST-WORKFLOW.md](../../docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md)
- [DEVELOPMENT-WORKFLOW.md](../../docs/08-workflow/DEVELOPMENT-WORKFLOW.md)
