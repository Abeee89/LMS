# Milestone M00 Remediation Test Plan

- **Milestone**: `M00` — Project Foundation
- **Plan Date**: 2026-12-25
- **Scope**: Tests required to close `FND-M00-01`–`FND-M00-05` and re-validate M00
- **Rule**: Tests are executed in their assigned chapter; do not bundle chapters or start `M01`.

---

## 1. Test Matrix

| Test ID | Chapter | Requirement | Procedure | Pass Criterion |
| :---: | :---: | :--- | :--- | :--- |
| `T-RM00-01-01` | `RM00-01` | Canonical sequence consistency | Compare workflow sequence in `DEVELOPMENT-WORKFLOW.md`, `PLAN-BUILD-TEST-WORKFLOW.md`, `AI-AGENT-WORKFLOW.md`, `.agents/workflows/README.md`, and `AGENTS.md`. | All documents agree on `Plan → Human Approval → Build → Test → Review → Documentation Update → Human Approval → Next` or explicitly point to one authoritative sequence with no contradictory alternative. |
| `T-RM00-01-02` | `RM00-01` | Human approval gates | Inspect flowcharts/steps and command stop gates. | Human approval appears before Build and after Documentation Update; no path continues to next chapter without approval; 11 command stop gates remain present. |
| `T-RM00-01-03` | `RM00-01` | Build/Test separation | Inspect stage names, roles, and flowchart transitions. | Build and Test are separate stages; no canonical sequence combines them; Builder/Tester role separation remains. |
| `T-RM00-01-04` | `RM00-01` | Correct cross-references | Check every workflow link/reference, especially `AI-AGENT-WORKFLOW.md` section 3. | Referenced files define the claimed content; no false claim that the canonical sequence is in both documents unless true. |
| `T-RM00-01-05` | `RM00-01` | Documentation integrity | Run Markdown link/fence scan across `AGENTS.md`, `.agents/`, `docs/`. | `0` broken relative links; `0` unclosed fences; no unrelated architecture changes. |
| `T-RM00-02-01` | `RM00-02` | Detect conflicting approval gates | Run semantic test procedure against current workflow docs and negative checklist cases (missing pre-Build/post-doc gate). | Test passes on reconciled docs and fails for a missing-gate negative case. |
| `T-RM00-02-02` | `RM00-02` | Detect ordering errors | Test expected Plan → Build → Test → Review → Docs → Approval sequence and reject out-of-order variants. | Current docs pass; incorrect ordering negative case fails. |
| `T-RM00-02-03` | `RM00-02` | Detect missing checkpoints | Verify both human approval checkpoints and command stop gates; negative case removes a checkpoint. | Current docs pass; negative case fails. |
| `T-RM00-02-04` | `RM00-02` | Detect Build/Test separation conflict | Check combined Build & Test stage is absent from canonical workflow and roles remain separate. | Current docs pass; combined-stage negative case fails. |
| `T-RM00-02-05` | `RM00-02` | Detect invalid cross-references | Test referenced paths/claims and false cross-reference pattern. | Current docs pass; invalid/false reference negative case fails. |
| `T-RM00-02-06` | `RM00-02` | Detect contradictory statements | Compare semantic statements across all workflow documents and record matrix. | No contradiction; test report lists each source and result. |
| `T-RM00-03-01` | `RM00-03` | C00-01 re-review exists | Inspect `C00-01-RE-REVIEW.md` and original `C00-01-CODE-REVIEW.md`. | New dated re-review exists; original preserved; evidence references actual fixes/test report; no fabricated history. |
| `T-RM00-03-02` | `RM00-03` | C00-01 findings dispositioned | Verify each original finding is marked remediated/verified or still open with evidence. | No unsubstantiated closure; no open high finding. |
| `T-RM00-03-03` | `RM00-03` | C00-02 initial review exists | Inspect `C00-02-CODE-REVIEW.md`. | Review exists, is dated as current retrospective review, covers actual C00-02 deliverables, and does not claim historical review. |
| `T-RM00-03-04` | `RM00-03` | C00-02 recommendation evidence | Check C00-02 review evidence against test report and files. | Recommendation is evidence-backed; any open finding recorded; no fabricated approval. |
| `T-RM00-04-01` | `RM00-04` | C00-03 high finding closure | Re-run semantic workflow tests and inspect re-review. | `FND-C00-03-01` / `FND-C00-04-02` resolved by reconciled docs and verified; historical reports preserved. |
| `T-RM00-04-02` | `RM00-04` | C00-03/C00-04 review re-review | Inspect `C00-03-RE-REVIEW.md` and `C00-04-RE-REVIEW.md`. | Dated re-reviews exist; each original finding has evidence-backed disposition; no open high finding. |
| `T-RM00-04-03` | `RM00-04` | Scope traceability disposition | Check approved scope amendment/disposition in planning artifacts or log. | C00-03 expanded deliverables are explicitly approved/dispositioned without erasing history. |
| `T-RM00-04-04` | `RM00-04` | C00-04 closure claims corrected | Verify prior closure claims are labeled historical and current status remains PARTIAL/withheld until final gate. | No current document falsely claims M00 COMPLETE. |
| `T-RM00-04-05` | `RM00-04` | No high findings remain | Audit remediation findings list and review reports. | Zero unresolved critical/high findings remain, or explicit human-approved disposition exists with evidence (final closure still requires human gate). |
| `T-RM00-05-01` | `RM00-05` | Command polish | Inspect affected commands. | `test-chapter.md` no longer hardcodes M00 links; `plan-chapter.md` path has no stray space. |
| `T-RM00-05-02` | `RM00-05` | Role clarity | Inspect command/workflow role references. | `Technical Lead` role is defined or remapped consistently; no ambiguity. |
| `T-RM00-05-03` | `RM00-05` | Identifier wording | Inspect `.agents/commands/README.md`. | Statement scoped to commands where applicable; no contradiction with init/resume commands. |
| `T-RM00-05-04` | `RM00-05` | Test-directory terminology | Compare `.agents/workflows/README.md` with `PROJECT-STRUCTURE.md` and `test/`. | No false claim that `PROJECT-STRUCTURE.md` defines `tests/`; terminology consistent or clearly marked placeholder. |
| `T-RM00-06-01` | `RM00-06` | Stale status fields updated | Inspect `IMPLEMENTATION-PLAN.md`, `RISKS-AND-BLOCKERS.md`, `PROJECT-STATUS.md`, `PROGRESS.md`, blockers, audit. | Active status reflects current remediation state; no unresolved label contradicts approval record; historical records preserved. |
| `T-RM00-06-02` | `RM00-06` | SDD governance note | Inspect `docs/02-architecture/SDD.md` line 9 and diff. | Stale note corrected/removed with explicit approval; no architecture content changed. |
| `T-RM00-06-03` | `RM00-06` | Historical vs current distinction | Inspect prior closure reports and validation reports. | Historical approval/closure claims clearly labeled; current status consistent with `PARTIAL`/withheld until RM00-07. |
| `T-RM00-06-04` | `RM00-06` | Markers and blockers preserved | Scan `[REQUIRING SCHOOL VALIDATION]` and blockers. | No markers removed; `BLK-01` remains active/deferred and documented. |
| `T-RM00-06-05` | `RM00-06` | Repository counts/links | Count docs/M00 files; run link/fence scan. | Document counts match disk; `0` broken links; `0` unclosed fences. |
| `T-RM00-07-01` | `RM00-07` | Final re-validation | Re-run `T-M00-TEST-01`–`06` and all `T-RM00-*` checks. | All pass or every gap is recorded with status; no false COMPLETE. |
| `T-RM00-07-02` | `RM00-07` | Scope preservation | Check root/docs/Git state. | No app code, dependencies, migrations, or M01 artifacts; approved architecture preserved except authorized SDD note. |
| `T-RM00-07-03` | `RM00-07` | Git and preservation | Check Git status/diff and baseline history limitation. | Working tree clean after commit; approved-doc diff limited to authorized changes; limitation documented. |
| `T-RM00-07-04` | `RM00-07` | Human closure gate | Inspect validation/closure reports and `PROGRESS.md`. | M00 remains unclosed/awaiting human approval unless explicit human sign-off is recorded; M01 not started. |

---

## 2. Semantic Workflow Consistency Requirements

The `RM00-02` test procedure must explicitly detect these failure classes:

1. **Conflicting approval gates** — a workflow path omits pre-Build or post-documentation human approval.
2. **Incorrect ordering** — Plan, Build, Test, Review, Documentation Update, Approval appear out of order.
3. **Missing approval checkpoints** — flowchart or command stop-gate omits a checkpoint.
4. **Build/Test separation conflicts** — combined stage or Builder/Tester role overlap in canonical flow.
5. **Invalid cross-references** — links/claims reference a document that does not define the claimed sequence.
6. **Contradictory statements** — two documents assert different canonical sequences or gate rules.

Use deterministic path/text assertions plus a recorded manual semantic matrix. A link-only check is insufficient; negative cases must demonstrate each failure class is detectable.

---

## 3. Test Evidence Requirements

- Record exact commands/observations and file line references in each chapter test report.
- Distinguish `PASS`, `FAIL`, `PARTIAL`, `BLOCKED`, `NOT RUN`, and `DEFERRED`.
- Do not mark findings resolved without evidence; do not fabricate historical review dates or approvals.
- Final validation (`RM00-07`) must preserve `M00` status `PARTIAL`/closure withheld until explicit human approval.
