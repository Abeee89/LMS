# Simulation Module 08: Kirchhoff's Laws (`SIM-08` — *Hukum Kirchhoff: KCL & KVL*)

## 1. Learning Objectives
- **LO-04** (`[REQUIRING SCHOOL VALIDATION]`): Verify Kirchhoff's Current Law (KCL: $\sum I_{\text{masuk}} = \sum I_{\text{keluar}}$ at any node) and Kirchhoff's Voltage Law (KVL: $\sum V = 0$ around any closed loop) in a 2-loop DC circuit.

## 2. Electrical Theory
In multi-source or multi-loop DC circuits that cannot be reduced to pure series/parallel combinations, KCL enforces charge conservation at junctions and KVL enforces energy conservation around closed meshes.

## 3. Mathematical Formulas
Two-loop circuit with sources $V_1, V_2$ and resistors $R_1$ (left), $R_2$ (right), $R_3$ (shared center branch):
- Mesh equations (clockwise $I_1$ in Loop 1, $I_2$ in Loop 2):
  $$(R_1 + R_3) I_1 - R_3 I_2 = V_1$$
  $$-R_3 I_1 + (R_2 + R_3) I_2 = -V_2$$
- Determinant: $\Delta = (R_1 + R_3)(R_2 + R_3) - R_3^2 = R_1 R_2 + R_1 R_3 + R_2 R_3 > 0$
- Closed-form / Gaussian solution:
  $$I_1 = \dfrac{V_1(R_2 + R_3) - V_2 R_3}{\Delta}, \quad I_2 = \dfrac{V_1 R_3 - V_2(R_1 + R_3)}{\Delta}, \quad I_3 = I_1 - I_2$$
- Verification checks: `kclResidual = |(I_1) - (I_2 + I_3)|` and `kvlLoop1Residual = |V_1 - I_1 R_1 - I_3 R_3|`.

## 4. Input Parameters
- `v1` (`0` to `24 V`), `v2` (`0` to `24 V`), `r1`, `r2`, `r3` (`1` to `500 Ω`).

## 5. Output Parameters
- `i1`, `i2`, `i3` (signed $\text{A}$; negative indicates reverse of assumed arrow), `vR1`, `vR2`, `vR3` ($\text{V}$), `kclResidual`, `kvlLoop1Residual`, `kvlLoop2Residual`.

## 6. Parameter Boundaries
- `R1, R2, R3 >= 1 Ω` (guarantees $\Delta \ge 3 > 0$, preventing singular matrix); `V1, V2` in `0–24 V`.

## 7. Simulation Behavior
- If $I_3 < 0$, the SVG center-branch arrow reverses direction automatically so students visually understand actual current flow vs. assumed mesh direction.
- Displays live KCL node equation readout and KVL loop sum (`= 0.00 V`).

## 8. Motion and Visual Interaction
- Dual-loop SVG schematic with animated current arrows reversing dynamically when sign flips; clicking a loop highlights its KVL path (`Motion`).

## 9. User Controls
- Sliders/inputs for $V_1, V_2, R_1, R_2, R_3$ and loop highlight tabs (*Tinjau Simpul A (KCL)*, *Tinjau Loop 1*, *Tinjau Loop 2*).

## 10. Calculation Engine
- Pure function `solveKirchhoffTwoLoop(input)` in `src/modules/simulation/engine/kirchhoff.ts`.

## 11. Error Conditions
- Safeguard $|\Delta| > 10^{-12}$ before division; any out-of-range resistor clamped `>= 1 Ω`.

## 12. Safety Considerations (K3)
- Explains hazards of connecting unequal DC voltage sources in parallel without balancing/limiting resistance.

## 13. Assessment Opportunities
- `IND-04`: Compute branch currents $I_1, I_2, I_3$ and verify node current balance.

## 14. Deterministic Test Cases
| Case | Inputs ($V_1, V_2, R_1, R_2, R_3$) | Expected Outputs |
| :--- | :--- | :--- |
| **TC-01** | `12 V, 6 V, 4 Ω, 4 Ω, 2 Ω` | $\Delta=32$, `I1=1.875 A`, `I2=-0.375 A`, `I3=2.25 A`, residuals `< 1e-9` |
| **TC-02** | `10 V, 10 V, 5 Ω, 5 Ω, 10 Ω` | $\Delta=125$, `I1=0.40 A`, `I2=-0.40 A`, `I3=0.80 A`, residuals `< 1e-9` |
| **TC-03** | `12 V, 0 V, 6 Ω, 6 Ω, 6 Ω` | $\Delta=108$, `I1=1.333 A`, `I2=0.667 A`, `I3=0.667 A`, residuals `< 1e-9` |
