# Simulation Module 04: Digital Multimeter (`SIM-04` — *Multimeter Digital*)

## 1. Learning Objectives
- **LO-05** (`[REQUIRING SCHOOL VALIDATION]`): Select the correct multimeter selector mode (`DC V`, `AC V`, `DC A`, `Ω`, Continuity) and probe connection topology (parallel vs. series vs. de-energized) safely.

## 2. Electrical Theory
- **Voltmeter**: High internal impedance ($R_v \to 10\ \text{M}\Omega$); connected in **parallel** across a component.
- **Ammeter**: Very low internal shunt impedance ($R_a \to 0.01\ \Omega$); connected in **series**. Connecting an Ammeter in parallel across a voltage source creates a dangerous short circuit!
- **Ohmmeter**: Uses an internal test battery; must be connected only when the external circuit power is **OFF** (de-energized).

## 3. Mathematical Formulas
- DC Voltage across load: $V_{\text{meas}} = p \cdot V_{\text{true}}$ where $p \in \{+1, -1\}$ reflects probe polarity.
- AC RMS Voltage: $V_{\text{rms}} = \dfrac{V_{\text{peak}}}{\sqrt{2}}$ (shows `0.00` if DC circuit measured on `AC V` without AC coupling, or vice versa).
- Series Current: $I_{\text{meas}} = p \cdot \dfrac{V_s}{R_{\text{load}}}$.
- Overload Check: Display shows `OL` if $|x| > \text{rangeMax}$.

## 4. Input Parameters
- `selectorMode`: `"OFF" | "DC_V" | "AC_V" | "DC_A" | "OHM" | "CONTINUITY"`
- `manualRange`: `"AUTO" | "200m" | "2" | "20" | "200" | "600"`
- `probeConnection`: `"PARALLEL_LOAD" | "SERIES_LOOP" | "PARALLEL_SOURCE_DIRECT"`
- `probePolarity`: `"NORMAL" | "REVERSED"`
- `circuitPowerOn`: `boolean`, `sourceVoltage` ($\text{V}$), `loadResistance` ($\Omega$)

## 5. Output Parameters
- `displayText` (e.g., `"12.00 V"`, `"-12.00 V"`, `"OL"`, `"0.00"`), `beepContinuity` (`boolean`), `meterFuseBlown` (`boolean`), `connectionStatus` (`VALID` | `POLARITY_REVERSED` | `WRONG_RANGE` | `K3_METER_HAZARD`).

## 6. Parameter Boundaries
- `sourceVoltage`: `0` to `240 V`; `loadResistance`: `1` to `100,000 Ω`.
- Standard CAT II / CAT III classroom context `[REQUIRING SCHOOL VALIDATION]`.

## 7. Simulation Behavior
- `DC_A` + `PARALLEL_SOURCE_DIRECT` (or across energized source) immediately triggers `K3_TRIP` (blown internal multimeter fuse).
- `OHM` / `CONTINUITY` with `circuitPowerOn === true` triggers `INVALID_PROBE` K3 alert (*"Matikan sumber daya sebelum mengukur hambatan!"*).
- Reversing red/black probes on `DC_V` or `DC_A` displays a negative sign (`-`).

## 8. Motion and Visual Interaction
- Rotary dial SVG rotates smoothly (`150ms`) to selected mode; red & black probe leads animate onto chosen test points; LCD displays crisp tabular-mono segments.

## 9. User Controls
- Rotary mode dial buttons, range selector, probe placement preset buttons (*Paralel Beban*, *Seri Rangkaian*, *Langsung ke Sumber*), *Tukar Polaritas Probe*, and circuit power switch.

## 10. Calculation Engine
- Pure function `solveDigitalMultimeter(input)` in `src/modules/simulation/engine/multimeter.ts`.

## 11. Error Conditions
- Measuring `24 V` on `2 V` manual range returns `"OL"` (`WRONG_RANGE`) without crashing.

## 12. Safety Considerations (K3)
- Explicitly trains students never to measure resistance on energized circuits and never to place Ammeter probes across a live voltage source.

## 13. Assessment Opportunities
- `IND-05`: Diagnostic troubleshooting scenarios asking students to read values and spot hazardous probe connections.

## 14. Deterministic Test Cases
| Case | Mode / Range / Connection / Power | Expected Output |
| :--- | :--- | :--- |
| **TC-01** | `DC_V`, `20`, `PARALLEL_LOAD`, `On`, `12V`, `100Ω`, `NORMAL` | `displayText: "12.00 V"`, `VALID` |
| **TC-02** | `DC_V`, `2`, `PARALLEL_LOAD`, `On`, `12V` | `displayText: "OL"`, `WRONG_RANGE` |
| **TC-03** | `DC_A`, `AUTO`, `PARALLEL_SOURCE_DIRECT`, `On`, `12V` | `meterFuseBlown: true`, `K3_TRIP` |
| **TC-04** | `OHM`, `AUTO`, `PARALLEL_LOAD`, `On`, `100Ω` | `INVALID_PROBE` (*Matikan sumber daya*) |
