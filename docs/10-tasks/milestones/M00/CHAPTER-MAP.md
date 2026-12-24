# Milestone M00 Chapter Map

---

## Chapter `C00-01`: Repository and Project Initialization Reconciliation

- **Objective**: Verify repository hygiene, reconcile Stage-0 empty `.gitkeep` folders with the actual Stage 5–8 documentation hierarchy, and establish a clean Git foundation without introducing application code.
- **Scope**: Directory audit of `docs/`, handling of superseded empty folders (`05-ux-ui`, `06-ai-simulation`, `07-planning`, `08-deployment`, `09-chapters`), `.gitignore` check, and `REPOSITORY-AUDIT.md` refresh.
- **Out of Scope**: Creating `package.json`, installing Node packages, creating `src/`, running migrations, or modifying approved `docs/01-discovery/`–`04-api/` / `11-quality/`.
- **Dependencies**: Approved `M00` implementation plan.
- **Tasks**: `T-C00-01-01`, `T-C00-01-02`, `T-C00-01-03` (see [TASK-BREAKDOWN.md](./TASK-BREAKDOWN.md)).
- **Expected Files to Create / Modify**:
  - `[MODIFY]` `docs/00-governance/REPOSITORY-AUDIT.md`
  - `[DELETE]` Empty superseded `.gitkeep` placeholders in `docs/05-ux-ui/`, `06-ai-simulation/`, `07-planning/`, `08-deployment/`, `09-chapters/` *(pending human confirmation in `M00` review)*
  - `[NEW/VERIFY]` `.gitignore` (ensure `.env*`, `node_modules/`, `.next/` rules are ready for `M01`)
- **Technical Requirements**: Non-destructive verification; preserve all non-empty files across `docs/00`–`12`.
- **Required Tests**: `T-M00-TEST-01` (Repository Structure Validation), `T-M00-TEST-05` (Git Status & Preservation).
- **Documentation Updates**: Refresh `docs/00-governance/REPOSITORY-AUDIT.md`.
- **Acceptance Criteria**: Zero duplicate empty stage folders; `REPOSITORY-AUDIT.md` accurately lists every folder in `docs/`; approved docs untouched.
- **Definition of Done**: `C00-01` tasks complete, structure & git checks pass, and no app code exists.
- **Risks & Blockers**: Accidental removal of a non-empty folder if not verified empty first.

---

## Chapter `C00-02`: Documentation Framework Setup & Synchronization

- **Objective**: Align governance standards and project-tracking documents with the actual completed Stage `0`–`8` documentation and thesis metadata.
- **Scope**: Update status trackers, folder standards, thesis title metadata, and milestone `M00` progress logs across `docs/00-governance/` and `docs/10-tasks/`.
- **Out of Scope**: Rewriting technical content inside `docs/01-discovery/` through `docs/09-specifications/`, `docs/11-quality/`, or `docs/12-deployment/`.
- **Dependencies**: `C00-01`.
- **Tasks**: `T-C00-02-01`, `T-C00-02-02`, `T-C00-02-03`.
- **Expected Files to Create / Modify**:
  - `[MODIFY]` `docs/00-governance/DOCUMENTATION-STANDARDS.md`
  - `[MODIFY]` `docs/00-governance/PROJECT-STATUS.md`
  - `[MODIFY]` `docs/00-governance/BLOCKERS.md`
  - `[MODIFY]` `docs/10-tasks/PROGRESS.md`, `TASKS.md`, `BLOCKERS.md`, `IMPLEMENTATION-LOG.md`
- **Technical Requirements**: English documentation; consistent ID prefixes (`FR-*`, `NFR-*`, `T-C00-*`, `ADR-*`); preserve `[REQUIRING SCHOOL VALIDATION]` markers.
- **Required Tests**: `T-M00-TEST-02` (Documentation Completeness Validation).
- **Documentation Updates**: All governance & task tracking files reflect Stage `0`–`8` completion and `M00` chapter status.
- **Acceptance Criteria**: Zero contradictions between `PROJECT-STATUS.md`, `PROGRESS.md`, and actual directories on disk.
- **Definition of Done**: All trackers synchronized and verified against `docs/` directory listing.
- **Risks & Blockers**: `BLK-01` (CP/ATP validation) must remain visibly tracked, not prematurely cleared.

---

## Chapter `C00-03`: AI Agent Workflow and Instruction Setup

- **Objective**: Ensure `AGENTS.md` and `.agents/` instructions, rules, and workflow indexes accurately reference the final documentation paths, templates, and chapter execution workflow.
- **Scope**: Review and align `AGENTS.md`, `.agents/README.md`, `.agents/rules/documentation-first.md`, and `.agents/workflows/README.md` with `docs/08-workflow/DEVELOPMENT-WORKFLOW.md` and `docs/09-specifications/`.
- **Out of Scope**: Implementing AI Tutor (`M11`), LLMGateway (`M10`), or modifying `15_`–`17_` prompt specs.
- **Dependencies**: `C00-01` (independent of `C00-02`).
- **Tasks**: `T-C00-03-01`, `T-C00-03-02`.
- **Expected Files to Create / Modify**:
  - `[MODIFY]` `.agents/workflows/README.md` (align target directories `docs/05-ux/`..`docs/12-deployment/`)
  - `[VERIFY/MODIFY]` `AGENTS.md`, `.agents/rules/documentation-first.md` (verify thesis title & non-overwrite scope includes `docs/05`–`12`)
- **Technical Requirements**: Strict consistency with `SDD.md`, `TECH-STACK.md`, `MODULE-MAP.md`, and `DEVELOPMENT-WORKFLOW.md`.
- **Required Tests**: `T-M00-TEST-03` (`AGENTS.md` Instruction Consistency), `T-M00-TEST-04` (Agent Workflow Validation).
- **Documentation Updates**: Updated `.agents/workflows/README.md` and `IMPLEMENTATION-LOG.md` entry.
- **Acceptance Criteria**: Every stage `0`–`17` in `.agents/workflows/README.md` resolves to existing directories/files; `AGENTS.md` rules match `GOVERNANCE-RULES.md`.
- **Definition of Done**: Agent instruction files pass consistency checks with zero broken path references.
- **Risks & Blockers**: Conflicting folder references between `.agents/` and `docs/08-workflow/` if not checked together.

---

## Chapter `C00-04`: Project Validation and Foundation Review

- **Objective**: Run full `M00` validation checks, surface unresolved ADRs and school validation gates for human sign-off, and formally close `M00` prior to `M01` planning.
- **Scope**: Execute `TEST-PLAN.md` validation checks, compile `M00` closure report, record human ratification of `ADR-001`–`005` (if approved), and gate `M01`.
- **Out of Scope**: Starting `M01` implementation, installing dependencies, or writing source code.
- **Dependencies**: `C00-02`, `C00-03`.
- **Tasks**: `T-C00-04-01`, `T-C00-04-02`, `T-C00-04-03`.
- **Expected Files to Create / Modify**:
  - `[MODIFY]` `docs/02-architecture/adr/ADR-001`–`005` *(only upon explicit user ratification: `Proposed` → `Accepted`)*
  - `[MODIFY]` `docs/10-tasks/PROGRESS.md` & `IMPLEMENTATION-LOG.md` (mark `M00` 100% closed)
- **Technical Requirements**: Human approval required before changing any ADR status or clearing `M00` exit gate.
- **Required Tests**: `T-M00-TEST-06` (Milestone Acceptance Validation) + re-run `T-M00-TEST-01`..`05`.
- **Documentation Updates**: Final `M00` closure summary in `PROGRESS.md` and `IMPLEMENTATION-LOG.md`.
- **Acceptance Criteria**: All 6 validation checks pass; unresolved decisions explicitly approved or documented as deferred risks (`BLK-01`).
- **Definition of Done**: Explicit human sign-off recorded; repository ready for `M01` planning (`9_plan_implementation.md` for `M01`).
- **Risks & Blockers**: Unratified ADRs (`BLK-02`) or missing school CP/ATP (`BLK-01`) must be explicitly accepted as non-blocking for `M01` bootstrap or resolved first.
