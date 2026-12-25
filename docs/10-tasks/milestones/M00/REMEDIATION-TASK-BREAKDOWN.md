# Milestone M00 Remediation Task Breakdown

Each chapter is a separate Build session. Stop after each chapter for human approval. Do not start `M01`.

---

## RM00-01 — Workflow Semantic Reconciliation

- **Task ID**: `RM00-01`
- **Finding ID**: `FND-M00-01` (carryover `FND-C00-03-01` / `FND-C00-04-02`)
- **Objective**: Remove contradictory workflow instructions and align human approval gates, Build/Test separation, and canonical sequence.
- **Scope**: Reconcile `DEVELOPMENT-WORKFLOW.md`, `PLAN-BUILD-TEST-WORKFLOW.md`, `AI-AGENT-WORKFLOW.md`, and `.agents/workflows/README.md`. Preserve existing historical review/approval records. No application code or architecture change.
- **Expected files**: `docs/08-workflow/DEVELOPMENT-WORKFLOW.md`; `docs/08-workflow/PLAN-BUILD-TEST-WORKFLOW.md` (only if needed for authoritative declaration); `docs/08-workflow/AI-AGENT-WORKFLOW.md`; `.agents/workflows/README.md` (only if a reference requires alignment).
- **Dependencies**: Approved remediation plan; human decision on authoritative workflow option.
- **Implementation steps**:
  1. Compare current flowcharts/statements against `PLAN-BUILD-TEST-WORKFLOW.md` canonical sequence.
  2. With human approval, update `DEVELOPMENT-WORKFLOW.md` to include the post-documentation human approval gate and separate Build/Test stages, or declare `PLAN-BUILD-TEST-WORKFLOW.md` authoritative and remove contradictory claims.
  3. Correct `AI-AGENT-WORKFLOW.md` line 33 cross-reference so it claims only what is actually defined in each document.
  4. Recheck `.agents/workflows/README.md` for consistency.
- **Required tests**: `T-RM00-01-01`–`05` in [REMEDIATION-TEST-PLAN.md](./REMEDIATION-TEST-PLAN.md).
- **Documentation updates**: Append a dated remediation entry to `IMPLEMENTATION-LOG.md` and update `PROGRESS.md` only after verification and approval gate.
- **Acceptance criteria**: All workflow documents agree on sequence and approval gates; Build and Test are distinct; no false cross-reference; links/path checks pass.
- **Definition of Done**: Approved workflow edits verified by tests; no contradictory statements remain; stopped for human approval before `RM00-02`.
- **Risk**: Whole-workflow rewrite could introduce new drift or disturb approved instructions. Keep changes minimal and record the authoritative decision.
- **Review requirements**: Reviewer verifies semantic consistency across all four files and confirms no unrelated architecture/process scope changes.

---

## RM00-02 — Workflow Semantic-Consistency Test Hardening

- **Task ID**: `RM00-02`
- **Finding ID**: `FND-M00-04`
- **Objective**: Strengthen tests so conflicting gates, incorrect ordering, missing checkpoints, Build/Test conflicts, invalid cross-references, and contradictory statements are detected.
- **Scope**: Add/update a reproduction test procedure and test evidence against the reconciled workflow documents. No application feature work.
- **Expected files**: `test/test_RM00-02.md` (or approved equivalent test procedure); `RM00-02-TEST-REPORT.md`.
- **Dependencies**: `RM00-01`.
- **Implementation steps**:
  1. Define explicit assertions for canonical sequence and human gates.
  2. Add negative-case checks that fail when a gate is omitted, stages are combined, or cross-references are false.
  3. Run checks against reconciled workflow files and record exact evidence.
  4. Record any residual contradiction as a finding rather than suppressing it.
- **Required tests**: `T-RM00-02-01`–`06` in [REMEDIATION-TEST-PLAN.md](./REMEDIATION-TEST-PLAN.md).
- **Documentation updates**: Test report, `IMPLEMENTATION-LOG.md`, `PROGRESS.md`.
- **Acceptance criteria**: Test procedure detects all listed failure classes and passes on reconciled docs; evidence includes commands/observations.
- **Definition of Done**: Test procedure and report exist; all required tests pass; stopped for human approval.
- **Risk**: A link-only check can give false confidence; use explicit semantic assertions/manual checklist as specified.
- **Review requirements**: Reviewer confirms tests would have failed on the historical conflicting state and now pass on current files.

---

## RM00-03 — C00-01 Re-Review and C00-02 Initial Code Review

- **Task ID**: `RM00-03`
- **Finding ID**: `FND-M00-02` (C00-01 and C00-02 portion)
- **Objective**: Complete review closure evidence without fabricating historical approvals.
- **Scope**: Create a new dated re-review record for C00-01 based on current evidence; create a dated retrospective `C00-02-CODE-REVIEW.md` reviewing existing C00-02 deliverables. Preserve original review history.
- **Expected files**: `docs/10-tasks/milestones/M00/C00-01-RE-REVIEW.md`; `docs/10-tasks/milestones/M00/C00-02-CODE-REVIEW.md`; tracker/log entries.
- **Dependencies**: `RM00-01`, `RM00-02`.
- **Implementation steps**:
  1. Read C00-01 original review, fixes/test evidence, and current relevant files.
  2. Write a separate C00-01 re-review with actual scope, evidence, residual findings, and recommendation.
  3. Review C00-02 deliverables against governance/documentation criteria; label review as current retrospective review, not a historical 2026-12-24 review.
  4. Do not mark C00-02 review complete if evidence is missing; record findings.
- **Required tests**: `T-RM00-03-01`–`04`.
- **Documentation updates**: New review records; `IMPLEMENTATION-LOG.md`; `PROGRESS.md`.
- **Acceptance criteria**: Both review records exist, are accurate and dated, reference actual evidence, preserve historical findings, and do not claim fabricated past review.
- **Definition of Done**: Review records verified; no open high finding from these reviews unless explicitly recorded; stopped for human approval.
- **Risk**: Confusing retrospective review with historical evidence. Label dates and scope explicitly.
- **Review requirements**: Senior Reviewer/Tech Lead verifies evidence integrity and recommends pass or changes.

---

## RM00-04 — C00-03 and C00-04 Remediation/Re-Review Closure

- **Task ID**: `RM00-04`
- **Finding ID**: `FND-M00-02` (C00-03/C00-04 portion); supports closure of `FND-C00-03-01`/`FND-C00-04-02` and scope traceability findings `FND-C00-03-02`/`FND-C00-04-04`.
- **Objective**: Re-review C00-03 and C00-04 after workflow/test remediation and close or explicitly disposition all required findings.
- **Scope**: Verify `RM00-01`/`RM00-02` remediate high findings; record approved C00-03 scope amendment/disposition in planning artifacts if human approves; issue dated re-review records. Do not rewrite original review findings.
- **Expected files**: `docs/10-tasks/milestones/M00/C00-03-RE-REVIEW.md`; `docs/10-tasks/milestones/M00/C00-04-RE-REVIEW.md`; `TASK-BREAKDOWN.md` and `CHAPTER-MAP.md` (approved scope amendment only); tracker/log entries.
- **Dependencies**: `RM00-01`, `RM00-02`, `RM00-03`.
- **Implementation steps**:
  1. Re-run semantic workflow tests and inspect remediated files.
  2. Re-evaluate C00-03/C00-04 review findings against evidence.
  3. Record approved C00-03 expanded-deliverable disposition/scope amendment if authorized; otherwise record unresolved finding.
  4. Publish re-review recommendations; no high finding may remain open for final closure.
- **Required tests**: `T-RM00-04-01`–`05`.
- **Documentation updates**: Re-review records; planning scope records; `IMPLEMENTATION-LOG.md`; `PROGRESS.md`.
- **Acceptance criteria**: High findings remediated or explicitly resolved by human decision with evidence; re-reviews accurate; historical findings preserved.
- **Definition of Done**: Re-review records complete; no unresolved high finding remains; stopped for human approval.
- **Risk**: Re-review could inadvertently rewrite approved review history or broaden scope; use append-only/dated records and minimal edits.
- **Review requirements**: Reviewer/Tech Lead verifies original findings are traceable and each disposition is evidence-backed.

---

## RM00-05 — Minimal Command/Role/Path/Test-Directory Polish

- **Task ID**: `RM00-05`
- **Finding ID**: `FND-M00-05` (carryover `FND-C00-04-05` / low findings)
- **Objective**: Apply minimal, targeted polish to commands, roles, paths, and test-directory terminology.
- **Scope**: Only items in `FND-C00-04-05`: `test-chapter.md` generic links, `plan-chapter.md` path spacing, `Technical Lead` role clarification, command identifier wording, and `tests/` vs `test/` terminology. No unrelated refactor.
- **Expected files**: `.agents/commands/test-chapter.md`; `.agents/commands/plan-chapter.md`; `.agents/commands/README.md`; `.agents/commands/validate-milestone.md` (only if role clarification requires it); `.agents/workflows/README.md`; `docs/08-workflow/AI-AGENT-WORKFLOW.md`; relevant docs note.
- **Dependencies**: `RM00-01`, `RM00-02`.
- **Implementation steps**:
  1. Inspect exact affected lines and choose minimal wording.
  2. Replace M00-specific hardcoding with placeholders or explicit examples.
  3. Fix malformed path; clarify `Technical Lead`; scope identifier requirement wording; standardize test-directory references.
  4. Recheck all links and workflow consistency tests.
- **Required tests**: `T-RM00-05-01`–`04`.
- **Documentation updates**: Affected command/workflow docs; `IMPLEMENTATION-LOG.md`; `PROGRESS.md`.
- **Acceptance criteria**: All listed polish items addressed; no unrelated files changed; links/tests pass.
- **Definition of Done**: Verified polish changes; stopped for human approval.
- **Risk**: Wording changes can alter workflow semantics; keep edits minimal and run semantic tests.
- **Review requirements**: Reviewer confirms changes are polish-only and do not conflict with RM00-01 canonical workflow.

---

## RM00-06 — Documentation Synchronization and Stale-Status Cleanup

- **Task ID**: `RM00-06`
- **Finding ID**: `FND-M00-03` (plus final stale-document sync)
- **Objective**: Synchronize stale planning/status/architecture notes while preserving historical records and distinguishing historical vs current status.
- **Scope**: Update `IMPLEMENTATION-PLAN.md` status; reconcile `RISKS-AND-BLOCKERS.md` section 1 with approval record; correct only the stale governance note in `SDD.md` (explicit approval required); label prior closure claims as historical and align `PROJECT-STATUS`, `PROGRESS`, blockers, audit, and closure/validation reports with actual state. Preserve `BLK-01` markers.
- **Expected files**: `docs/10-tasks/milestones/M00/IMPLEMENTATION-PLAN.md`; `RISKS-AND-BLOCKERS.md`; `C00-04-VALIDATION-REPORT.md`; `C00-04-TEST-REPORT.md`; `MILESTONE-VALIDATION-REPORT.md`; `MILESTONE-CLOSURE.md`; `docs/02-architecture/SDD.md` (governance note only, with explicit authorization); `docs/00-governance/PROJECT-STATUS.md`; `BLOCKERS.md`; `docs/10-tasks/PROGRESS.md`; `BLOCKERS.md`; `REPOSITORY-AUDIT.md`; `IMPLEMENTATION-LOG.md`.
- **Dependencies**: `RM00-01`–`RM00-05`.
- **Implementation steps**:
  1. Inventory stale statements and map each to current authority.
  2. Update active status fields; retain historical entries with dates and explicit labels.
  3. Reconcile decisions table with human approval record; do not erase approval records.
  4. Correct SDD note under explicit approval; do not alter architecture content.
  5. Refresh counts/link references and verify trackers match disk.
- **Required tests**: `T-RM00-06-01`–`05`.
- **Documentation updates**: All affected documents; `IMPLEMENTATION-LOG.md`.
- **Acceptance criteria**: Active docs match repository/approval state; historical records preserved; no stale closure claim presented as current M00 closure; links/fences clean.
- **Definition of Done**: Documentation sync verified; stopped for human approval.
- **Risk**: Erasing history or changing architecture content. Use minimal diffs and explicit labels.
- **Review requirements**: Technical Writer/Tech Lead verifies historical preservation and consistency.

---

## RM00-07 — Final M00 Re-Validation and Closure Request

- **Task ID**: `RM00-07`
- **Finding ID**: Re-validation of `FND-M00-01`–`FND-M00-05`
- **Objective**: Re-run final M00 validation against remediated repository and prepare a closure decision request.
- **Scope**: Re-execute `T-M00-TEST-01`–`06` plus remediation tests; update validation/closure reports; request human closure decision. Do not auto-close M00 or start M01.
- **Expected files**: `docs/10-tasks/milestones/M00/MILESTONE-VALIDATION-REPORT.md`; `MILESTONE-CLOSURE.md`; `PROGRESS.md`; `IMPLEMENTATION-LOG.md`; `TEST-PLAN.md` execution header if applicable.
- **Dependencies**: `RM00-01`–`RM00-06`.
- **Implementation steps**:
  1. Verify no app code/M01/dependency/migration artifacts.
  2. Re-run workflow semantic tests and review closure evidence checks.
  3. Re-scan Markdown links/fences; verify Git status and approved-doc preservation.
  4. Update validation/closure reports with actual results and open findings.
  5. If all mandatory criteria pass, set report status `READY FOR HUMAN CLOSURE`; otherwise retain `PARTIAL`/`BLOCKED` and list gaps.
- **Required tests**: All `T-RM00-*` plus `T-M00-TEST-01`–`06`.
- **Documentation updates**: Validation/closure reports, `PROGRESS.md`, `IMPLEMENTATION-LOG.md`.
- **Acceptance criteria**: Evidence-backed validation report; no open high finding; explicit human approval gate before M00 closure or M01 planning.
- **Definition of Done**: Re-validation complete and human decision requested; M00 remains unclosed and M01 not started until approval.
- **Risk**: Prematurely marking COMPLETE or starting M01; enforce stop gate explicitly.
- **Review requirements**: Technical Lead/QA Lead confirms evidence and closure criteria; final closure requires human sign-off.
