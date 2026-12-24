# Simulation Module 05: Electrical Protection — MCB & Fuse (`SIM-05` — *Proteksi Listrik: MCB & Sekring*)

## 1. Learning Objectives
- **LO-01 / LO-04** (`[REQUIRING SCHOOL VALIDATION]`): Understand overcurrent protection principles, compare resettable MCBs with sacrificial fuses, and distinguish overload trips from instantaneous short-circuit trips.

## 2. Electrical Theory
Protective devices interrupt excessive current before cable insulation melts or fire occurs:
- **Overload** ($1.13 I_n < I \le 1.45 I_n\text{–}3 I_n$): Bimetallic thermal trip (MCB) or slow thermal melting (Fuse) after a delay inversely proportional to overcurrent.
- **Short Circuit** ($I \ge \text{magnetic threshold}$): Instantaneous electromagnetic solenoid trip (MCB) or rapid $I^2t$ fuse link rupture.

## 3. Mathematical Formulas
- Load Current: $I_{\text{load}} = \dfrac{P_{\text{total}}}{V_{\text{sys}} \cdot \cos\varphi}$ (or $V_{\text{sys}} / R_{\text{fault}}$ during fault).
- Overcurrent Ratio: $k = \dfrac{I_{\text{load}}}{I_n}$.
- Simplified Educational Thermal-Magnetic Trip Model (`[REQUIRING SCHOOL VALIDATION]` vs. IEC 60898-1 Type B/C):
  - If $k \le 1.13$: No trip (`SAFE`).
  - If $1.13 < k < k_{\text{mag}}$ (Type B: $k_{\text{mag}} = 3\text{–}5$, Type C: $k_{\text{mag}} = 5\text{–}10$): Thermal trip time $t_{\text{trip}} = \dfrac{K_{\text{th}}}{(k^2 - 1)}$ (educational approximation).
  - If $k \ge k_{\text{mag}}$: Instantaneous magnetic trip ($t_{\text{trip}} \le 0.02\ \text{s}$).

## 4. Input Parameters
- `deviceType`: `"MCB" | "FUSE"`
- `mcbCurve`: `"B" | "C"` (used when `MCB`) `[REQUIRING SCHOOL VALIDATION]`
- `ratedCurrentIn`: `2 | 4 | 6 | 10 | 16` ($\text{A}$)
- `systemVoltage`: `220` ($\text{V AC single-phase}$)
- `connectedLoadWatts`: `0` to `5000 W` (plus `simulateShortCircuit: boolean`)

## 5. Output Parameters
- `loadCurrent` ($\text{A}$), `overloadRatio` ($k$), `tripRegion` (`AMAN` | `BEBAN_LEBIH_TERMAL` | `HUBUNG_SINGKAT_MAGNETIK`), `estimatedTripSeconds` ($\text{s} \mid \text{null}$), `isTripped` (`boolean`), `canResetDirectly` (`boolean` — `true` for MCB after fault cleared, `false` for Fuse until replaced).

## 6. Parameter Boundaries
- `ratedCurrentIn`: `{2, 4, 6, 10, 16} A`; `connectedLoadWatts`: `0–5000 W`.

## 7. Simulation Behavior
- Connecting appliances exceeding $1.45 \times I_n$ starts a visible thermal heat gauge countdown and trips the device.
- Clicking *Simulasi Hubung Singkat* trips immediately (`< 0.02 s`).
- MCB can be switched back `ON` via *Reset Tuas MCB*; Fuse requires clicking *Ganti Sekring Baru*.

## 8. Motion and Visual Interaction
- SVG MCB lever snaps down on trip; Fuse glass tube shows glowing then broken filament; thermal bar fills smoothly (`Motion`).

## 9. User Controls
- Selector *Jenis Pengaman* (`MCB Tipe B`, `MCB Tipe C`, `Sekring/Fuse`), *Arus Nominal ($I_n$)*, appliance load toggles/slider (*Beban Total Watt*), *Uji Hubung Singkat*, *Reset MCB / Ganti Sekring*.

## 10. Calculation Engine
- Pure function `solveProtectionDevice(input)` in `src/modules/simulation/engine/protection.ts`.

## 11. Error Conditions
- Attempting to reset MCB while short-circuit fault toggle remains active immediately re-trips (`K3_TRIP`).

## 12. Safety Considerations (K3)
- Teaches never replacing a blown fuse with oversized wire/foil (*"Jangan menjumper sekring dengan kawat sembarangan"*).

## 13. Assessment Opportunities
- `IND-01` / `IND-04`: Choose correct MCB $I_n$ for a given workshop load and diagnose why a breaker trips.

## 14. Deterministic Test Cases
| Case | Device / $I_n$ / Load | Expected Outputs |
| :--- | :--- | :--- |
| **TC-01** | `MCB C`, `6 A`, `220 V`, `880 W` ($\cos\varphi=1$) | `I=4.00 A`, `k=0.67`, `AMAN`, `isTripped=false` |
| **TC-02** | `MCB B`, `6 A`, `220 V`, `2640 W` | `I=12.00 A`, `k=2.00`, `BEBAN_LEBIH_TERMAL`, `isTripped=true` |
| **TC-03** | `FUSE`, `6 A`, `simulateShortCircuit=true` | `HUBUNG_SINGKAT_MAGNETIK`, `canResetDirectly=false` |
