# Simulation Module 07: Power and Energy (`SIM-07` — *Daya & Energi Listrik*)

## 1. Learning Objectives
- **LO-02 / LO-03 / LO-06** (`[REQUIRING SCHOOL VALIDATION]`): Differentiate Active Power ($P$, Watt), Apparent Power ($S$, VA), and Reactive Power ($Q$, VAR), compute electrical energy consumption in Wh/kWh, and estimate daily/monthly energy costs.

## 2. Electrical Theory
Power is the rate of electrical energy transfer, while energy is power integrated over operating duration. In AC loads with inductive/capacitive components (motors, ballasts), power factor ($\cos\varphi < 1$) increases apparent current ($S$) relative to useful work ($P$).

## 3. Mathematical Formulas
- Active Power: $P = V \cdot I \cdot \cos\varphi\ (\text{W})$ (for DC: $\cos\varphi = 1 \Rightarrow P = V \cdot I$)
- Apparent Power: $S = V \cdot I\ (\text{VA})$
- Reactive Power: $Q = V \cdot I \cdot \sin\varphi = \sqrt{S^2 - P^2}\ (\text{VAR})$
- Energy Consumption: $E_{\text{Wh}} = P \cdot t_{\text{hours}}$, $E_{\text{kWh}} = \dfrac{P \cdot t_{\text{hours}}}{1000}$
- Estimated Cost: $\text{Cost} = E_{\text{kWh}} \times \text{Tariff}_{\text{Rp/kWh}}$ (`[REQUIRING SCHOOL VALIDATION]`)

## 4. Input Parameters
- `mode`: `"DC" | "AC_SINGLE_PHASE"`
- `voltage` ($\text{V}$), `current` ($\text{A}$), `powerFactor` (`0.5` to `1.0`, locked `1.0` in DC)
- `hoursPerDay` (`0.5` to `24`), `days` (`1` to `30`), `tariffPerKwhIdr` (default `1444.70` `[REQUIRING SCHOOL VALIDATION]`)

## 5. Output Parameters
- `activePowerWatts`, `apparentPowerVA`, `reactivePowerVAR`, `energyWh`, `energyKwh`, `estimatedCostIdr`.

## 6. Parameter Boundaries
- `voltage`: `1–240 V`; `current`: `0–20 A`; `powerFactor`: `0.5–1.0`.

## 7. Simulation Behavior
- Adjusting $\cos\varphi$ dynamically updates the SVG **Power Triangle** (*Segitiga Daya* $P, Q, S$) and spinning kWh meter rate.
- Supports quick household/workshop appliance presets (*Lampu LED 15W*, *Setrika 350W*, *Bor Listrik 500W*).

## 8. Motion and Visual Interaction
- SVG spinning kWh disk / digital pulse LED speeds up proportionally to $P$; Power Triangle edges resize smoothly (`Motion`).

## 9. User Controls
- Appliance presets, DC/AC toggle, sliders for $V$, $I$, $\cos\varphi$, daily usage hours, and days.

## 10. Calculation Engine
- Pure function `solvePowerAndEnergy(input)` in `src/modules/simulation/engine/power-energy.ts`.

## 11. Error Conditions
- Negative duration or `cosφ > 1` rejected by Zod bounds.

## 12. Safety Considerations (K3)
- Highlights how low power factor draws higher current ($I = P/(V\cos\varphi)$) for the same mechanical output, stressing cables and MCBs.

## 13. Assessment Opportunities
- `IND-03` / `IND-06`: Compute kWh usage over 30 days and distinguish W vs. VA.

## 14. Deterministic Test Cases
| Case | Inputs ($V, I, \cos\varphi, t, \text{days}$) | Expected Outputs |
| :--- | :--- | :--- |
| **TC-01** | `AC`, `220 V`, `5 A`, `1.0`, `2 h`, `30 d` | `P=1100 W`, `S=1100 VA`, `Q=0`, `E=66.00 kWh` |
| **TC-02** | `AC`, `220 V`, `5 A`, `0.8`, `1 h`, `1 d` | `P=880 W`, `S=1100 VA`, `Q=660 VAR`, `E=0.88 kWh` |
