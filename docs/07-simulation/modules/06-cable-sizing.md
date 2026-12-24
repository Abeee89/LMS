# Simulation Module 06: Cable Sizing (`SIM-06` — *Pemilihan Penampang Kabel*)

## 1. Learning Objectives
- **LO-01 / LO-03** (`[REQUIRING SCHOOL VALIDATION]`): Select an adequate copper conductor cross-sectional area ($A$ in $\text{mm}^2$) satisfying both ampacity (*KHA — Kuat Hantar Arus*) and allowable voltage drop ($\Delta V\%$) limits.

## 2. Electrical Theory
Undersized cables overheat due to $I^2 R_{\text{cable}}$ losses (risking insulation fire) and cause excessive voltage drop over long runs, starving motors and lamps of rated voltage.

## 3. Mathematical Formulas
- Load Current: $I = \dfrac{P}{V \cdot \cos\varphi}$
- Single-Phase 2-Wire Loop Voltage Drop: $\Delta V = \dfrac{2 \cdot I \cdot L \cdot \rho}{A}$ (where copper resistivity $\rho = 0.0172\ \Omega\cdot\text{mm}^2/\text{m}$ at $20^\circ\text{C}$ `[REQUIRING SCHOOL VALIDATION]`)
- Percentage Voltage Drop: $\Delta V\% = \dfrac{\Delta V}{V} \times 100\%$
- Cable Power Loss: $P_{\text{loss}} = I^2 \cdot \left(\dfrac{2 \cdot L \cdot \rho}{A}\right)$
- Reference KHA Table (NYA/NYM Copper in conduit/air — **PUIL 2011 / SNI 0225 `[REQUIRING SCHOOL VALIDATION]`**):
  - `1.5 mm²` → `15 A` | `2.5 mm²` → `20 A` | `4.0 mm²` → `27 A` | `6.0 mm²` → `34 A` | `10.0 mm²` → `46 A`

## 4. Input Parameters
- `loadPowerWatts`: `100` to `8000 W`
- `voltage`: `220 V` (single-phase AC) or `12 V` / `24 V` (DC comparison mode)
- `powerFactor`: `0.8` to `1.0` (for AC)
- `cableLengthMeters`: `5` to `150 m`
- `crossSectionMm2`: `1.5 | 2.5 | 4 | 6 | 10` ($\text{mm}^2$)

## 5. Output Parameters
- `loadCurrentAmps`, `ratedAmpacityKHA`, `voltageDropVolts`, `voltageDropPct`, `loadVoltageReceived`, `cableLossWatts`, `ampacityPass` (`boolean`), `voltageDropPass` (`boolean`, e.g., $\Delta V\% \le 2\%$ or $\le 5\%$ `[REQUIRING SCHOOL VALIDATION]`), `recommendedMinMm2`.

## 6. Parameter Boundaries
- `cableLengthMeters`: `5–150 m`; `loadPowerWatts`: `100–8000 W`.

## 7. Simulation Behavior
- If $I > \text{KHA}(A)$, triggers `K3_TRIP` thermal hazard (*"Arus beban melebihi KHA kabel! Risiko isolasi meleleh."*).
- If $I \le \text{KHA}(A)$ but $\Delta V\% > \text{limit}$, shows `OVERLOAD_WARNING` (*"Drop tegangan terlalu besar; perbesar penampang kabel."*).

## 8. Motion and Visual Interaction
- SVG displays cross-sectional copper core thickness scaling with `crossSectionMm2`, cable thermal glow if $I > \text{KHA}$, and voltage meter comparison at source vs. load end.

## 9. User Controls
- Load power slider, cable length slider (`m`), conductor size selector (`1.5`–`10 mm²`), voltage/$\cos\varphi$ preset.

## 10. Calculation Engine
- Pure function `solveCableSizing(input)` in `src/modules/simulation/engine/cable-sizing.ts`.

## 11. Error Conditions
- Zero/negative length or cross-section blocked by Zod schema.

## 12. Safety Considerations (K3)
- Emphasizes PUIL/SNI compliance and matching MCB rating $I_n \le \text{KHA}$ so the breaker protects the cable.

## 13. Assessment Opportunities
- `IND-01` / `IND-03`: Calculate voltage drop on a long workshop extension line and select minimum safe $\text{mm}^2$.

## 14. Deterministic Test Cases
| Case | Inputs ($P, V, \cos\varphi, L, A$) | Expected Outputs |
| :--- | :--- | :--- |
| **TC-01** | `2200 W`, `220 V`, `1.0`, `20 m`, `2.5 mm²` | `I=10.00 A <= 20 A`, `ΔV=2.75 V (1.25%)`, `PASS` |
| **TC-02** | `4400 W`, `220 V`, `1.0`, `10 m`, `1.5 mm²` | `I=20.00 A > 15 A KHA` → `ampacityPass=false` (`K3_TRIP`) |
| **TC-03** | `240 W`, `12 V DC`, `1.0`, `15 m`, `1.5 mm²` | `I=20.00 A > 15 A` & huge $\Delta V\%$ → `FAIL` |
