# Simulation Module 02: Series and Parallel Circuits (`SIM-02` — *Rangkaian Seri & Paralel*)

## 1. Learning Objectives
- **LO-04** (`[REQUIRING SCHOOL VALIDATION]`): Calculate equivalent resistance ($R_{\text{eq}}$), branch currents, and node/component voltage drops in series, parallel, and mixed configurations.

## 2. Electrical Theory
- **Series**: Current is identical through every active component; total resistance is the sum of resistances; source voltage divides across loads. If any series switch opens, total current drops to zero.
- **Parallel**: Voltage across every closed branch equals source voltage; total current is the sum of branch currents; adding parallel branches decreases $R_{\text{eq}}$.

## 3. Mathematical Formulas
- **Series** ($n$ closed loads): $R_{\text{eq}} = \sum_{i=1}^{n} R_i$, $I = \dfrac{V_s}{R_{\text{eq}}}$, $V_i = I \cdot R_i$, $P_i = I^2 R_i$.
- **Parallel** (for each closed branch $i$): $G_{\text{eq}} = \sum_{i \in \text{closed}} \dfrac{1}{R_i}$, $R_{\text{eq}} = \dfrac{1}{G_{\text{eq}}}$, $I_i = \dfrac{V_s}{R_i}$, $I_{\text{total}} = \sum I_i$.

## 4. Input Parameters
| Parameter | Key | Unit | Default |
| :--- | :--- | :---: | :---: |
| Topology Mode | `topology` | `"series" \| "parallel"` | `"series"` |
| Source Voltage | `voltage` | $\text{V}$ | `12` |
| Load Resistances | `resistors` (`R1, R2, R3`) | $\Omega$ | `[10, 20, 30]` |
| Branch Switches | `switches` (`S1, S2, S3`) | `boolean[]` | `[true, true, true]` |

## 5. Output Parameters
- `equivalentResistance` ($\Omega$ or `null` if open), `totalCurrent` ($\text{A}$), `totalPower` ($\text{W}$), `branchCurrents` ($\text{A}[]$), `componentVoltages` ($\text{V}[]$), `componentPowers` ($\text{W}[]$).

## 6. Parameter Boundaries
- `voltage`: `1` to `24 V`
- `R1, R2, R3`: `1` to `1000 Ω` (each)
- Max safe total current: `5 A`

## 7. Simulation Behavior
- Switching `topology` restructures the circuit instantaneously.
- In `series`, opening any switch sets all currents to `0 A` (`OPEN_CIRCUIT`).
- In `parallel`, opening `S2` turns off branch 2 while branches 1 and 3 continue operating independently at full $V_s$.

## 8. Motion and Visual Interaction
- Each load (lamp/resistor) displays proportional brightness (`P_i`) and current-flow dot speed proportional to `I_i`.
- Topology transition smoothly morphs/switches the SVG schematic view.

## 9. User Controls
- Segmented selector: *Rangkaian Seri* / *Rangkaian Paralel*.
- Sliders/inputs for $V_s$, $R_1$, $R_2$, $R_3$, and individual branch switches $S_1, S_2, S_3$.

## 10. Calculation Engine
- Pure function `solveSeriesParallel(input)` in `src/modules/simulation/engine/series-parallel.ts`.

## 11. Error Conditions
- All switches open in parallel → `equivalentResistance: null`, `totalCurrent: 0`, status `OPEN_CIRCUIT`.
- Low parallel resistance causing $I_{\text{total}} > 5\ \text{A}$ → `K3_TRIP`.

## 12. Safety Considerations (K3)
- Demonstrates why adding too many parallel appliances overloads main circuit current (*beban berlebih instalasi paralel*).

## 13. Assessment Opportunities
- `IND-04`: Compare lamp brightness when removing a branch in series vs. parallel.

## 14. Deterministic Test Cases
| Case | Configuration | Expected Outputs |
| :---: | :--- | :--- |
| **TC-01** | `series`, `V=12V`, `R=[10,20,30]`, all closed | `R_eq=60 Ω`, `I=0.20 A`, `V=[2, 4, 6] V` |
| **TC-02** | `series`, `S2=false` | `I=0 A`, all branches `0 A`, `OPEN_CIRCUIT` |
| **TC-03** | `parallel`, `V=12V`, `R=[12,6,12]`, `S=[true,true,false]` | `R_eq=4 Ω`, `I_total=3.00 A`, `I=[1, 2, 0] A` |
