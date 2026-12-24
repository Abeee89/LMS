# Simulation Module 09: Capacitor Charging & Discharging (`SIM-09` — *Pengisian & Pengosongan Kapasitor*)

## 1. Learning Objectives
- **LO-02 / LO-06** (`[REQUIRING SCHOOL VALIDATION]`): Analyze RC time constant ($\tau = R \cdot C$), exponential voltage/current transient curves during charging and discharging, and energy stored in a capacitor.

## 2. Electrical Theory
A capacitor resists instantaneous voltage changes by accumulating electric charge ($Q = C \cdot V$). Through a series resistor $R$, the capacitor charges toward $V_s$ or discharges toward $0\ \text{V}$ over approximately $5\tau$ ($99.3\%$).

## 3. Mathematical Formulas
- Time Constant: $\tau = R \cdot C$ (seconds, with $C$ in Farads: $C_{\text{F}} = C_{\mu\text{F}} \times 10^{-6}$)
- **Charging** (from $0\ \text{V}$):
  $$V_c(t) = V_s \left(1 - e^{-t/\tau}\right), \quad I(t) = \dfrac{V_s}{R} e^{-t/\tau}$$
- **Discharging** (from initial $V_0 = V_s$):
  $$V_c(t) = V_s e^{-t/\tau}, \quad I(t) = -\dfrac{V_s}{R} e^{-t/\tau}$$
- Stored Energy: $E(t) = \dfrac{1}{2} C V_c(t)^2$ (Joules / mJ)

## 4. Input Parameters
- `mode`: `"CHARGE" | "DISCHARGE"`
- `sourceVoltage` ($V_s$): `1` to `24 V`
- `resistanceOhms` ($R$): `100` to `100,000 Ω`
- `capacitanceMicroF` ($C$): `10` to `4700 µF`
- `elapsedTimeSeconds` ($t$): `0` to `5 * tau` (scrubbable or played via deterministic timer)

## 5. Output Parameters
- `tauSeconds`, `fullChargeTime5Tau`, `capacitorVoltage` ($V_c(t)$), `circuitCurrentMa` ($I(t)$ in $\text{mA}$), `storedEnergyMj` ($\text{mJ}$), `chargePercentage`, `curvePoints` (`101` deterministic `{ t, vc, iMa }` samples across $[0, 5\tau]$).

## 6. Parameter Boundaries
- `R >= 100 Ω`, `C >= 10 µF` (ensures $\tau \ge 1\text{ ms}$ and avoids unbounded surge current).

## 7. Simulation Behavior
- Switching between *Isi Muatan (Charge)* and *Kosongkan Muatan (Discharge)* updates the 3-position SPDT switch in the SVG circuit and plots the exact analytical SVG polyline over $[0, 5\tau]$ with a marker at $t = 1\tau$ ($63.2\%$ / $36.8\%$) and $t = 5\tau$ ($99.3\%$).

## 8. Motion and Visual Interaction
- SVG capacitor plates display progressive charge density (`+` / `−` opacity); live playhead sweeps smoothly across the SVG polyline plot (`Motion`), with instant jump in `prefers-reduced-motion`.

## 9. User Controls
- Selector *Mode Saklar* (`PENGISIAN` / `PENGOSONGAN`), sliders for $V_s$, $R$, $C$, and playback controls (*Putar*, *Jeda*, *Geser Waktu $t$*).

## 10. Calculation Engine
- Pure function `solveCapacitorRC(input)` in `src/modules/simulation/engine/capacitor-rc.ts`.

## 11. Error Conditions
- Negative `t` clamped to `0`; `R <= 0` or `C <= 0` rejected by Zod bounds.

## 12. Safety Considerations (K3)
- Teaches safe capacitor discharge procedure (*"Kapasitor menyimpan muatan berbahaya meskipun sumber listrik sudah dimatikan—kosongkan melalui resistor beban sebelum menyentuh terminal"*).

## 13. Assessment Opportunities
- `IND-02` / `IND-06`: Compute $\tau = R \cdot C$ and identify $V_c$ at $t = 1\tau$ and $t = 5\tau$.

## 14. Deterministic Test Cases
| Case | Mode / $V_s$ / $R$ / $C$ / $t$ | Expected Outputs |
| :--- | :--- | :--- |
| **TC-01** | `CHARGE`, `10 V`, `10 kΩ`, `100 µF`, `t = 1.0 s` ($\tau=1\text{ s}$) | `τ=1.00 s`, `Vc=6.32 V` ($1-e^{-1}$), `I=0.368 mA` |
| **TC-02** | `CHARGE`, `10 V`, `10 kΩ`, `100 µF`, `t = 5.0 s` ($5\tau$) | `Vc=9.93 V` (`99.33%`) |
| **TC-03** | `DISCHARGE`, `10 V`, `10 kΩ`, `100 µF`, `t = 1.0 s` | `Vc=3.68 V` ($e^{-1}$), `I=-0.368 mA` |
