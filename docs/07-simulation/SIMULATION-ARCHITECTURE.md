# Hybrid Electrical Simulation Architecture

## 1. Architectural Model

The **AI-Powered Electrical Learning Platform** uses a **Hybrid Simulation Architecture** (`6B_AI & Simulation Planning.md`) that strictly separates deterministic physics from visual rendering and AI assistance:

1. **Pure TypeScript Mathematical Engine** (`src/modules/simulation/engine/`): Executes 100% deterministic electrical formulas (`V`, `I`, `R`, `P`, KCL/KVL, RC transients, cable drop, protection trip states). Zero DOM, DB, or LLM dependencies.
2. **SVG Visualization Layer + `Motion` Animations** (`src/components/simulation/`): Renders responsive IEC circuit schematics (`viewBox`), digital multimeters, and real-time physical feedback (current flow speed, bulb glow, MCB trip snap, SVG transient plots).
3. **Server Milestone Persistence** (`POST /api/v1/simulations/:id/attempts`): Records completed exploration runs, updates `learning_progress`, awards deterministic XP, and can optionally re-run the shared TypeScript solver server-side to verify `computedOutput`.
4. **Read-Only AI Assistance (`Tutor AI Listrik`)**: Receives sanitized `{ simulationId, inputState, computedOutput, k3Warnings }` snapshots to explain *why* a circuit behaves as observed—never computing circuit values itself.

---

## 2. Component & Data Flow

```mermaid
flowchart LR
    CTRL["Indonesian UI Controls<br/>(Sliders, Switches, Stepper Inputs)"] --> VAL["Zod Parameter Clamping<br/>& Safety Boundary Check"]
    VAL --> ENG["Pure TS Deterministic Engine<br/>(solveSimulation)"]
    ENG -->|"<= 50 ms, >= 30 FPS"| SVG["SVG Schematic + Motion<br/>(Current Flow, Lamp, MCB, Plot)"]
    ENG --> METER["Digital Multimeter & K3 Banner"]
    ENG -->|"On Milestone / Save"| API["POST /api/v1/simulations/:id/attempts"]
    ENG -->|"Read-Only Context"| AI["Tutor AI Listrik (Explanations Only)"]
```

---

## 3. Non-Negotiable Simulation Invariants

- **Zero Non-Determinism**: Same `inputState` + `simCode` always yields bit-identical `computedOutput` across browser and Node/Vitest.
- **No Division-by-Zero / `NaN` / `Infinity`**: Short circuits ($R = 0\ \Omega$) and open circuits ($R = \infty$) resolve cleanly via explicit fault states (`SHORT_CIRCUIT_TRIP`, `OPEN_CIRCUIT`) rather than IEEE-754 `Infinity` or `NaN`.
- **Safe K3 Pedagogy**: Dangerous states (overcurrent, thermal overload, wrong multimeter mode) trigger clear Indonesian K3 hazard warnings and virtual breaker protection—never crashing the UI.
