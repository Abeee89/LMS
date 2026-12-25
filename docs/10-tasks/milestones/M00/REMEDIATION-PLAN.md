# Milestone M00 Remediation Plan

- **Milestone**: `M00` — Project Foundation
- **Plan Date**: 2026-12-25
- **Current Status**: `PARTIAL` — closure withheld; `M01` Not Started
- **Plan Type**: Remediation planning only — no implementation performed
- **Validation Basis**: [MILESTONE-VALIDATION-REPORT.md](./MILESTONE-VALIDATION-REPORT.md)

---

## 1. Remediation Objective

Remediate the outstanding M00 findings, complete review closure evidence without fabricating historical approvals, synchronize active documentation while preserving historical records, strengthen workflow semantic-consistency tests, and prepare M00 for final re-validation and a separate human closure decision.

This plan does **not** mark M00 `COMPLETE`, does **not** close M00, and does **not** start `M01`.

---

## 2. Required Findings and Remediation Mapping

| Finding | Severity | Remediation Chapter(s) | Outcome Required |
| :--- | :---: | :--- | :--- |
| `FND-M00-01` | HIGH | `RM00-01` | Reconcile workflow documents; align human approval gates, Build/Test separation, sequence, and cross-references. |
| `FND-M00-02` | HIGH | `RM00-03`, `RM00-04` | Complete C00-01 re-review, C00-02 initial review, and C00-03/C00-04 remediation/re-review closure using real evidence. |
| `FND-M00-03` | MEDIUM | `RM00-06` | Synchronize stale planning/status/SDD/closure documents; distinguish historical vs current status. |
| `FND-M00-04` | MEDIUM | `RM00-02` | Strengthen workflow semantic-consistency tests to detect gate/order/separation/cross-reference contradictions. |
| `FND-M00-05` | LOW | `RM00-05` | Apply minimal command/role/path/test-directory polish with no unrelated refactoring. |
| Final re-validation | — | `RM00-07` | Re-run validation, update reports, and request explicit human closure decision; do not auto-close. |


---

## 3. Remediation Chapter Map

| Chapter | Title | Primary Finding | Dependencies | Human Gate |
| :---: | :--- | :---: | :--- | :---: |
| `RM00-01` | Workflow Semantic Reconciliation | `FND-M00-01` | Approved remediation plan | Before Build; after Documentation Update |
| `RM00-02` | Workflow Semantic-Consistency Test Hardening | `FND-M00-04` | `RM00-01` | Before Build; after Documentation Update |
| `RM00-03` | C00-01 Re-Review and C00-02 Initial Code Review | `FND-M00-02` | `RM00-01`, `RM00-02` | Before Build; after Documentation Update |
| `RM00-04` | C00-03 and C00-04 Remediation/Re-Review Closure | `FND-M00-02` | `RM00-01`, `RM00-02`, `RM00-03` | Before Build; after Documentation Update |
| `RM00-05` | Minimal Command/Role/Path/Test-Directory Polish | `FND-M00-05` | `RM00-01`, `RM00-02` | Before Build; after Documentation Update |
| `RM00-06` | Documentation Synchronization and Stale-Status Cleanup | `FND-M00-03` | `RM00-01`–`RM00-05` | Before Build; after Documentation Update |
| `RM00-07` | Final M00 Re-Validation and Closure Request | Re-validation | `RM00-01`–`RM00-06` | Before Build; explicit human closure decision after Validation |

Detailed task definitions are in [REMEDIATION-TASK-BREAKDOWN.md](./REMEDIATION-TASK-BREAKDOWN.md). Tests are defined in [REMEDIATION-TEST-PLAN.md](./REMEDIATION-TEST-PLAN.md). Dependencies are shown in [REMEDIATION-DEPENDENCY-MAP.md](./REMEDIATION-DEPENDENCY-MAP.md).

---

## 4. Execution Strategy

1. **Planning approval first**: human approves this remediation plan before any workflow/documentation modification.
2. **One chapter per Build session**: execute only the assigned `RM00-xx` scope; stop after each chapter and wait for review/approval.
3. **No fabricated evidence**: historical review reports remain intact; new reviews are clearly dated and based on actual current files/commands.
4. **Canonical workflow target**: `PLAN-BUILD-TEST-WORKFLOW.md` remains the authoritative gate sequence unless the human owner explicitly chooses a different reconciliation option during `RM00-01`.
5. **No scope creep**: do not alter application architecture, ADRs, approved specifications (except the separately authorized SDD governance note correction in `RM00-06`), dependencies, migrations, or `M01` artifacts.
6. **Final gate**: `RM00-07` produces a re-validation result and asks for explicit human closure approval; no automatic completion.

---

## 5. Governance Constraints

- Preserve approved architecture; only the stale governance note in `docs/02-architecture/SDD.md` may be corrected with explicit approval in `RM00-06`.
- Preserve historical findings in `C00-01-CODE-REVIEW.md`, `C00-03-CODE-REVIEW.md`, `C00-04-CODE-REVIEW.md`, and prior closure reports; add dated re-review/current-status records instead of rewriting history.
- Keep `[REQUIRING SCHOOL VALIDATION]` markers intact; do not claim school CP/ATP or PUIL/IEC/PLN validation is complete (`BLK-01`).
- Keep `M00` status `PARTIAL` / closure withheld until `RM00-07` validation and explicit human closure approval.
- Keep `M01` **Not Started**; no M01 planning or implementation is authorized by this plan.
- Preserve human approval gates and existing security/secret-handling rules.

---

## 6. Plan Acceptance Criteria

This remediation plan is ready for execution when:

- Human owner approves the remediation plan and the chapter sequence.
- The workflow reconciliation option is explicitly fixed by the human decision recorded for `RM00-01`.
- `RM00-07` clearly requires re-validation and a separate human closure decision.
- No task claims to modify application architecture, application code, dependencies, migrations, or `M01`.
- No historical record is erased or fabricated.

---

## 7. Known Constraints and Risks

- **Workflow reconciliation requires approval**: changing `DEVELOPMENT-WORKFLOW.md` and/or `AI-AGENT-WORKFLOW.md` touches previously approved workflow instructions; `RM00-01` must stop for approval before editing.
- **Retrospective review evidence**: C00-02 was never reviewed; its new review must be labeled as a current retrospective review, not a historical 2026-12-24 review.
- **SDD correction is sensitive**: only the stale governance note may change; architecture content must remain untouched.
- **Deferred external validation**: `BLK-01` remains external and cannot be closed by this remediation.
- **Token discipline**: each chapter lists a minimum context pack; do not reload the full SDD or reimplement accepted work.

---

## 8. Final Response Requirement

After this plan is approved, each Build session must update its assigned report/tracker files and stop at its human approval gate. `RM00-07` must not mark `M00` `COMPLETE` without explicit human closure approval.
