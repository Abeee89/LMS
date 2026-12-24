# Simulation Verification & Testing Plan

Aligned with [SIMULATION-VALIDATION.md](../07-simulation/SIMULATION-VALIDATION.md) and `SIM-01`–`SIM-09`.

---

## 1. Deterministic Physics Engine Tests (Vitest)
- **Analytical Test Cases**: Execute every `TC-01..TC-04` documented across `docs/07-simulation/modules/01`–`09` against expected values within relative tolerance `≤ 1e-6`.
- **Conservation Invariants**:
  - `SIM-01`, `SIM-02`, `SIM-08`: Assert $|\sum I_{\text{in}} - \sum I_{\text{out}}| \le 10^{-9}$, $|\sum V_{\text{loop}}| \le 10^{-9}$, and $|P_{\text{source}} - \sum P_{\text{load}}| \le 10^{-9}$ across randomized valid inputs (property-based testing).
- **Fault & Boundary Guards**:
  - `R = 0 Ω` short-circuit (`SIM-01`), all switches open (`SIM-02`), `DC_A` direct across source (`SIM-04`), overload/short-circuit (`SIM-05`), ampacity exceed (`SIM-06`), `t = 0` and `t = 5τ` (`SIM-09`) must never throw or output `NaN`/`Infinity`.
- **Pure Module Isolation**: Static check confirming zero DOM (`window`, `document`), DB, or LLM imports inside `src/modules/simulation/engine/`.

---

## 2. Interactive UI & Persistence Tests (Playwright)
- Verify SVG schematics render cleanly at `1280×800` and `360×640` with zero horizontal overflow.
- Verify adjusting voltage/resistance updates `MultimeterDisplay` readouts in `< 50 ms` and triggers `role="alert"` K3 banner on `K3_TRIP`.
- Verify `POST /api/v1/simulations/:id/attempts` persists `simulation_attempts` and updates student `learning_progress` + XP.
