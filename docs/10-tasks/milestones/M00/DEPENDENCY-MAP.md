# Milestone M00 Dependency Map

## 1. Chapter & Milestone Dependency Graph

```mermaid
flowchart TB
    START(["M00 Plan Approved"]) --> C01["C00-01: Repository &<br/>Directory Reconciliation"]
    C01 --> C02["C00-02: Documentation<br/>Framework Sync"]
    C01 --> C03["C00-03: AI Agent Workflow<br/>& Instruction Alignment"]
    C02 --> C04["C00-04: Project Validation<br/>& Foundation Review"]
    C03 --> C04
    C04 --> GATE{"Human Sign-Off &<br/>ADR Ratification"}
    GATE -- "Approved" --> M01["Unblock M01 Planning<br/>(Repository Bootstrap)"]
```

---

## 2. Internal & External Dependencies

| Item | Depends On | Blocks | Notes |
| :--- | :--- | :--- | :--- |
| **`C00-01`** | Approved `M00` Plan | `C00-02`, `C00-03` | Establishes final folder layout before updating path indexes. |
| **`C00-02`** | `C00-01` | `C00-04` | Independent of `C00-03`; can run in parallel. |
| **`C00-03`** | `C00-01` | `C00-04` | Independent of `C00-02`; can run in parallel. |
| **`C00-04`** | `C00-02`, `C00-03` | `M01` | Final foundation validation & ADR ratification gate. |
| **External: `BLK-01`** | SMK Nasional Berbah Teacher Review | `M02` (final seed lock), `M05`, `M15` | Does **not** block `M00` closure if explicitly deferred with `[REQUIRING SCHOOL VALIDATION]` tags. |
