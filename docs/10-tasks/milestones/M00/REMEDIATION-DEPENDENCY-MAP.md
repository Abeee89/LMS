# Milestone M00 Remediation Dependency Map

## 1. Chapter Dependency Graph

```mermaid
flowchart TB
    PLAN["Remediation Plan Approved<br/>(human gate)"] --> R1["RM00-01<br/>Workflow Semantic Reconciliation"]
    R1 --> G1{"Human approval"}
    G1 -- "Approved" --> R2["RM00-02<br/>Workflow Semantic Tests"]
    R2 --> G2{"Human approval"}
    G2 -- "Approved" --> R3["RM00-03<br/>C00-01 Re-Review & C00-02 Review"]
    R3 --> G3{"Human approval"}
    G3 -- "Approved" --> R4["RM00-04<br/>C00-03/C00-04 Re-Review Closure"]
    R4 --> G4{"Human approval"}
    G4 -- "Approved" --> R5["RM00-05<br/>Minimal Polish"]
    R5 --> G5{"Human approval"}
    G5 -- "Approved" --> R6["RM00-06<br/>Documentation Synchronization"]
    R6 --> G6{"Human approval"}
    G6 -- "Approved" --> R7["RM00-07<br/>Final M00 Re-Validation"]
    R7 --> G7{"Human closure decision"}
    G7 -- "Approved" --> CLOSE["M00 Closure Decision<br/>(separate human gate)"]
    G7 -- "Changes" --> R6
    R1 -.->|"re-validation input"| R7
    R2 -.->|"test evidence"| R7
    R3 -.->|"review evidence"| R7
    R4 -.->|"review evidence"| R7
    R5 -.->|"polish evidence"| R7
    R6 -.->|"synced docs"| R7
```

---

## 2. Dependency and Finding Matrix

| Chapter | Depends On | Addresses | Blocks |
| :---: | :--- | :--- | :--- |
| `RM00-01` | Human approval of remediation plan | `FND-M00-01` | `RM00-02`, `RM00-03`, `RM00-04`, `RM00-05`, `RM00-06`, `RM00-07` |
| `RM00-02` | `RM00-01` | `FND-M00-04` | `RM00-03`, `RM00-04`, `RM00-06`, `RM00-07` |
| `RM00-03` | `RM00-01`, `RM00-02` | `FND-M00-02` (C00-01/C00-02) | `RM00-04`, `RM00-06`, `RM00-07` |
| `RM00-04` | `RM00-01`–`RM00-03` | `FND-M00-02` (C00-03/C00-04), scope traceability | `RM00-05`, `RM00-06`, `RM00-07` |
| `RM00-05` | `RM00-01`, `RM00-02` | `FND-M00-05` | `RM00-06`, `RM00-07` |
| `RM00-06` | `RM00-01`–`RM00-05` | `FND-M00-03` | `RM00-07` |

---

## 3. External and Non-Remediation Dependencies

| Item | Dependency / Status | Impact |
| :--- | :--- | :--- |
| `BLK-01` | School CP/ATP and PUIL/IEC/PLN validation still pending | Not blocking M00 remediation or M01 bootstrap; required before `M02` final seed and `M15` launch; keep markers. |
| ADRs `ADR-001`–`005` | Already `Accepted` by human approval on 2026-12-25 | Must not be altered by remediation; architecture preserved. |
| `M01` | Not started; no M01 artifacts or planning authorized | Remains `Not Started` until M00 closure is separately approved. |
| Baseline history | Git begins at `db8df26` | Pre-baseline diff remains unverifiable; carry limitation forward. |

---

## 4. Gate Rules

- Each chapter stops after Documentation Update and waits for explicit human approval before the next chapter.
- No chapter may skip its test/review gate or mark M00 COMPLETE.
- `RM00-07` may report `READY FOR HUMAN CLOSURE` only when all mandatory criteria pass; closure itself remains a separate human decision.
- `M01` remains **Not Started** throughout remediation.
