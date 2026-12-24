# Simulation Module 01: Ohm's Law (`SIM-01` — *Hukum Ohm*)

## 1. Learning Objectives
- **LO-02 / LO-03** (`[REQUIRING SCHOOL VALIDATION]`): Analyze the linear relationship between Voltage ($V$), Current ($I$), and Resistance ($R$), and compute DC Power ($P$) in a closed single-loop circuit.

## 2. Electrical Theory
In a linear ohmic DC circuit, electric current ($I$) flowing through a conductor is directly proportional to the applied voltage ($V$) and inversely proportional to the resistance ($R$). Opening the switch breaks the loop ($I = 0\ \text{A}$).

## 3. Mathematical Formulas
- Current: $I = \dfrac{V}{R}$ (when switch is closed and $R > 0$)
- Power dissipated: $P = V \cdot I = \dfrac{V^2}{R} = I^2 \cdot R$
- Conductance: $G = \dfrac{1}{R}$

## 4. Input Parameters
| Parameter | Key | Unit | Default |
| :--- | :--- | :---: | :---: |
| Source Voltage | `voltage` | $\text{V}$ | `12` |
| Load Resistance | `resistance` | $\Omega$ | `6` |
| Switch State | `switchClosed` | `boolean` | `true` |
| Fuse/Trip Threshold | `maxSafeCurrent` | $\text{A}$ | `5` |

## 5. Output Parameters
| Parameter | Key | Unit |
| :--- | :--- | :---: |
| Circuit Current | `current` | $\text{A}$ |
| Power Dissipated | `power` | $\text{W}$ |
| Voltage Across Load | `loadVoltage` | $\text{V}$ |
| Overcurrent Flag | `isOvercurrent` | `boolean` |

## 6. Parameter Boundaries
- `voltage`: `0` to `48 V` (step `0.5 V`)
- `resistance`: `0` to `1000 Ω` (step `1 Ω`; `0 Ω` triggers short-circuit guard)
- `maxSafeCurrent`: `5 A` (fixed safe educational threshold)

## 7. Simulation Behavior
- When `switchClosed === false`: `current = 0`, `power = 0`, `loadVoltage = 0`, status `OPEN_CIRCUIT`.
- When `switchClosed === true` and `resistance === 0` (with `voltage > 0`) OR `V / R > maxSafeCurrent`: triggers `K3_TRIP`, trips virtual breaker (`current = 0`), and shows K3 alert.
- Otherwise computes $I$, $P$, and updates $I$-$V$ curve point.

## 8. Motion and Visual Interaction
- SVG loop shows animated current dots moving at speed proportional to $I$.
- Resistor/lamp icon glows warmer as $P$ increases; live $I$-$V$ mini-graph plots active $(V, I)$ point.
- Respects `prefers-reduced-motion` (static arrows + numeric badge).

## 9. User Controls
- Slider + numeric input for *Tegangan Sumber (V)* and *Hambatan (Ω)*.
- Toggle switch *Saklar Rangkaian* (`TERTUTUP` / `TERBUKA`) and *Reset Parameter*.

## 10. Calculation Engine
- Pure function `solveOhmsLaw(input)` in `src/modules/simulation/engine/ohms-law.ts`. Zero DOM/LLM dependencies.

## 11. Error Conditions
- Out-of-range inputs clamped via Zod schema.
- `R = 0 Ω` with `V > 0` safely returns `K3_TRIP` (never `Infinity` or `NaN`).

## 12. Safety Considerations (K3)
- Alerts in Indonesian: *"Peringatan K3: Arus melebihi batas aman (5 A). Hambatan terlalu kecil menyebabkan hubung singkat / panas berlebih!"*

## 13. Assessment Opportunities
- Linked to `IND-03`: Students predict $I$ when $V$ doubles or $R$ halves, then verify in `SIM-01` before taking MCQ quiz.

## 14. Deterministic Test Cases
| Case | Inputs (`V`, `R`, `switchClosed`) | Expected Outputs | Status |
| :---: | :--- | :--- | :--- |
| **TC-01** | `12 V`, `6 Ω`, `true` | `I = 2.00 A`, `P = 24.00 W` | `NORMAL` |
| **TC-02** | `24 V`, `12 Ω`, `false` | `I = 0.00 A`, `P = 0.00 W` | `OPEN_CIRCUIT` |
| **TC-03** | `24 V`, `2 Ω`, `true` | `I_raw = 12 A > 5 A` → tripped (`I = 0 A`) | `K3_TRIP` |
| **TC-04** | `12 V`, `0 Ω`, `true` | Short-circuit guard triggered | `K3_TRIP` |
