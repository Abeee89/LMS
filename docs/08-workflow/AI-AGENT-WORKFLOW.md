# AI Agent Workflow

Defines how AI agents and human operators collaborate across project initialization, product/specification planning, milestone and chapter delivery, documentation synchronization, progress tracking, validation, and session resumption.

[AGENTS.md](../../AGENTS.md) is the primary project instruction file. This workflow supports approved architecture and specifications; no AI role or command may override the SDD, approved ADRs, or human decisions.

## 1. Principles

- **Documentation-first:** Planning and approval precede implementation; approved documents under `docs/01-discovery/`–`docs/12-deployment/` are preserved unless explicit human approval allows a change.
- **Human approval gates:** Stop after planning and after each chapter's Documentation Update, and before milestone closure, ADR ratification, destructive operations, migrations, or deployment.
- **One chapter per Build session:** Never bundle chapters or milestones; use explicit `Mxx` and `Cxx-yy` identifiers.
- **Evidence-first:** Report only executed verification; never fabricate test results or mark tasks DONE without evidence.
- **Tool-agnostic:** `.agents/` files are Markdown instructions, not tool-specific automation.

## 2. Agent Roles

Roles are responsibility profiles, not independent autonomous services. One session may apply several roles, but every role must read `AGENTS.md`, load only relevant approved documents, and stop on ambiguity or conflict.

| Role | Primary Responsibilities | Required Inputs | Must Not |
| :--- | :--- | :--- | :--- |
| **Specify Agent** | Convert discovery into bounded specifications, acceptance criteria, and FR/US traceability. | `docs/01-discovery/`, `docs/09-specifications/`, active milestone scope. | Implement code; invent curriculum references; alter approved scope silently. |
| **Planner Agent** | Decompose phases, milestones, and chapters into tasks, dependencies, context packs, test plans, and gates. | `docs/10-tasks/MILESTONE-ROADMAP.md`, relevant specs, blockers. | Implement features; run migrations; start another milestone. |
| **Architect Agent** | Maintain architecture decisions, module boundaries, data flow, and technology constraints; document alternatives in ADRs. | SDD, ADRs, `TECH-STACK.md`, `MODULE-MAP.md`, `PROJECT-STRUCTURE.md`. | Change approved architecture without an approved ADR; ignore blockers. |
| **Builder Agent** | Implement only the assigned chapter using strict TypeScript, schema validation, server-side RBAC, error handling, and deterministic invariants; keep changes small. | Approved chapter plan, assigned tasks, relevant specs/ADRs, existing code. | Touch unrelated code; expose secrets; run destructive commands, migrations, or deployment without approval. |
| **Tester Agent** | Execute approved tests, record exact commands/evidence, classify results, and report defects. | Test plan, acceptance criteria, chapter files, existing tests. | Fabricate results; silently patch implementation to force a pass. |
| **Reviewer Agent** | Check architecture compliance, quality, typing, security/RBAC, database consistency, errors, performance, tests, and documentation consistency. | SDD, `SECURITY-CHECKLIST.md`, acceptance criteria, test report, changed files. | Merge/deploy; override human decisions; approve without evidence. |
| **AI Engineer** | Implement provider-independent AI, RAG, AI Tutor, and diagnostic services per `docs/06-ai/`; keep credentials server-side; validate and ground outputs. | `docs/06-ai/`, relevant ADRs, security checklist, chapter spec. | Expose API keys; delegate deterministic scoring or electrical calculations to an LLM; bypass guardrails/rate limits. |
| **Electrical Subject Matter Expert** | Validate formulas, SI units, safety ranges, deterministic test cases, and standard references (`PUIL`, `IEC`, `PLN`). | `docs/07-simulation/`, curriculum mapping, simulation specs. | Invent school CP/ATP or approve unverified standards; remove `[REQUIRING SCHOOL VALIDATION]` without evidence. |
| **Technical Writer** | Synchronize affected specs, diagrams, progress, implementation log, and blockers with actual verified state. | Implementation/test/review reports, changed files, documentation standards. | Mark stale documentation complete; overwrite approved docs or user changes without approval. |

## 3. Workflow Phases and Commands

The single authoritative canonical gate sequence and gate model are defined in [PLAN-BUILD-TEST-WORKFLOW.md](./PLAN-BUILD-TEST-WORKFLOW.md). [DEVELOPMENT-WORKFLOW.md](./DEVELOPMENT-WORKFLOW.md) and [Agent Workflow Index](../../.agents/workflows/README.md) align with it for Stages `9`–`17`; they must not define a conflicting sequence or gate model:

`Plan → Human Approval → Build One Chapter → Test One Chapter → Code Review → Documentation Update → Human Approval → Next Chapter`

| Phase | Reusable Commands | Primary Output | Gate |
| :--- | :--- | :--- | :--- |
| Initialization / planning | `init-project`, `plan-phase`, `plan-milestone`, `plan-chapter` | Approved foundation or plan package | Human approval before Build |
| Chapter implementation | `build-chapter` | One chapter's bounded changes | Submission to Test |
| Chapter testing | `test-chapter` | Test report with actual evidence | Defects → Build; pass → Review |
| Code review | `review-code` | Review report and recommendation | Changes → Build; approval → Docs |
| Documentation & progress | `update-docs`, `update-progress` | Synchronized specs and trackers | Human approval before next chapter |
| Milestone closure | `validate-milestone` | Milestone validation/closure report | Explicit human sign-off before next milestone |
| Session recovery | `resume-project` | State summary and next recommended gate | Human direction before execution |

Command files live in [.agents/commands/](../../.agents/commands/README.md) and each references `AGENTS.md` and the relevant approved documents.

## 4. Token Efficiency & Context Loading

- Load only the **Minimum Context Pack** for the active chapter defined in its milestone `TASK-BREAKDOWN.md`.
- Reference approved documents by path; do not repeat the SDD, PRD, or full roadmap in prompts or summaries.
- Execute one chapter per Build session and avoid loading unrelated milestones, historical logs, or whole directories.
- Keep reports concise: changed files, decisions, actual tests, deviations, blockers, and the next gate.
- Reuse existing templates under `docs/00-governance/templates/`, `docs/09-specifications/`, and `.agents/templates/`.

## 5. Documentation, Progress & Resumption

- After verified chapter work, update affected docs, `docs/10-tasks/PROGRESS.md`, and `docs/10-tasks/IMPLEMENTATION-LOG.md`; keep `TASKS.md` and `BLOCKERS.md` synchronized where applicable.
- Preserve unresolved ADRs, blockers, and `[REQUIRING SCHOOL VALIDATION]` markers.
- Resume a later session via `resume-project`: read `AGENTS.md`, trackers, blockers, the active milestone plan, latest reports, and repository status (if Git is initialized). Do not assume completion from memory or stale labels.
- See [Progress Tracking](../../docs/10-tasks/PROGRESS.md) and [Implementation Log](../../docs/10-tasks/IMPLEMENTATION-LOG.md).

## 6. Safety & Governance

- Never expose API keys, credentials, or secrets in prompts, code, logs, or documentation.
- Never run destructive commands, production migrations, or deployments without explicit human approval.
- Preserve existing user modifications and approved documents; do not overwrite or delete them without explicit approval.
- Never fabricate test results or mark tasks DONE without executed verification.
- Stop when requirements are ambiguous, conflicting, or would alter approved architecture; present options and request approval.
- Require human approval before advancing to the next chapter or milestone.

## 7. Tool Compatibility

- `AGENTS.md` remains the primary instruction file for all tools.
- `.agents/rules/`, `.agents/workflows/`, `.agents/commands/`, `.agents/skills/`, and `.agents/templates/` are plain Markdown assets.
- Do not claim that custom `.agents/commands/` are automatically supported by every AI coding tool. Use them as referenced instructions, or copy them into a tool's supported configuration only with human approval.
- Do not assume tools, binaries, or npm scripts exist unless they are present in the repository.

## 8. References

- [AGENTS.md](../../AGENTS.md)
- [GOVERNANCE-RULES.md](../00-governance/GOVERNANCE-RULES.md)
- [DOCUMENTATION-STANDARDS.md](../00-governance/DOCUMENTATION-STANDARDS.md)
- [PLAN-BUILD-TEST-WORKFLOW.md](./PLAN-BUILD-TEST-WORKFLOW.md)
- [DEVELOPMENT-WORKFLOW.md](./DEVELOPMENT-WORKFLOW.md)
- [documentation-first.md](../../.agents/rules/documentation-first.md)
- [Agent Workflow Index](../../.agents/workflows/README.md)
- [Agent Commands](../../.agents/commands/README.md)
- [M00 Task Breakdown](../10-tasks/milestones/M00/TASK-BREAKDOWN.md)
- [SECURITY-CHECKLIST.md](../11-quality/SECURITY-CHECKLIST.md)
