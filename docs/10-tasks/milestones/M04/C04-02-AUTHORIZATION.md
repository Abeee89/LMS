# Human Owner Waiver & `C04-02` Build Authorization

- **Milestone**: `M04` — Classroom Management
- **Chapter**: `C04-02` — Student Enrollment
- **Date**: 2027-01-01
- **Recorded by**: Human project owner approval, recorded in session by the Build agent
- **Repository baseline**: branch `main`, HEAD `d043b39` (`test M03 C05`); `C04-01` and M04 records uncommitted in the worktree

## 1. Observed Precondition State

- `C04-01-APPROVAL.md` decision: **`REJECTED`**; `C04-01` **NOT APPROVED** (QA verdict `FAIL`, Code Review `BLOCKED`, `DEF-C04-01-01`/`-02`/`-03` open); `C04-02` recorded as **NOT AUTHORIZED**.
- `M04-PLAN-APPROVAL.md` §1: `C04-02` Build Mode **NOT AUTHORIZED**.

## 2. Human Owner Decision

The human project owner explicitly selected, in the 2027-01-01 session:

> Waive gate, authorize C04-02 (Recommended) — Record an explicit human-owner waiver of the C04-01 completion precondition for C04-02 only, keep C04-01 NOT APPROVED, and authorize C04-02 Student Enrollment Build Mode now.

## 3. Recorded Dispositions

| Item | Disposition |
| :--- | :--- |
| `C04-01` completion precondition for `C04-02` | **WAIVED for `C04-02` only** by human owner; `C04-01` remains **NOT APPROVED** and its closure record is unchanged |
| `C04-01` open defects (`DEF-C04-01-01`–`-04`, `CR-C04-01-00`) | **NOT rectified by this waiver**; remain open on `C04-01`; not closed or reclassified |
| `C04-02` Build Mode (`T-C04-02-01`–`T-C04-02-05`) | **AUTHORIZED** (this chapter only) |
| `DEC-M04-08` student join UI (`/register` and existing-student join) | **AUTHORIZED** within `C04-02` scope as approved in `M04-PLAN-APPROVAL.md` §3 |
| `C04-03` Build Mode | **NOT AUTHORIZED** |

## 4. Constraints Preserved

- No `M03`/`M02` record rewritten; `C04-01` not marked approved; no chapter marked `COMPLETE`.
- No schema change or migration; live DB verification remains `BLOCKED` (`BLK-M01-03`, empty migration journal).
- `audit_logs` remains absent (`C01-03C`); `recordAuditEvent` remains a sanitized no-op.
- `C04-02` completion requires Test `PASS`, Code Review `APPROVED`, and separate human approval; Build Mode stops at `READY FOR TEST`.

## 5. Consistency Check

- Authorization granted by explicit human owner response in the 2027-01-01 session; recorded here at the human owner's direction.
- `PROGRESS.md` §2E and `IMPLEMENTATION-LOG.md` record this waiver and the `C04-02` Build entry.
- `C04-01-APPROVAL.md` (`REJECTED` / `NOT APPROVED`) remains unchanged.
