# Simulation Workflow

Covers `FR-LEARN-005` and [SIMULATION-ARCHITECTURE.md](../07-simulation/SIMULATION-ARCHITECTURE.md).

```mermaid
flowchart TD
    OPEN["Student Opens /simulations/[simId]"] --> INIT["Load Preset Config & Render SVG Schematic"]
    INIT --> INTERACT["Student Adjusts V / R / C / Switch / Dial"]
    INTERACT --> SOLVE["Pure TS Engine: solveSimulation(input)<br/>(<= 50 ms, >= 30 FPS)"]
    SOLVE --> CHECK{"Safety / Status Check"}
    CHECK -- "K3_TRIP" --> ALERT["Show Indonesian K3 Alert Banner + Trip SVG Breaker"]
    CHECK -- "NORMAL / OPEN" --> UPDATE["Update SVG Animations (Motion) & Multimeter Readout"]
    ALERT & UPDATE --> SAVE{"Save Milestone?"}
    SAVE -- "Yes" --> API["POST /api/v1/simulations/:id/attempts<br/>(Optional Server Verification + Progress + XP)"]
    UPDATE -. "Ask Why" .-> TUTOR["Forward Read-Only Snapshot to AI Tutor"]
```
