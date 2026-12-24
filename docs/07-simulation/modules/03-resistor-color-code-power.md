# Simulation Module 03: Resistor Color Code & Power Rating (`SIM-03` — *Kode Warna & Rating Daya Resistor*)

## 1. Learning Objectives
- **LO-02 / LO-03** (`[REQUIRING SCHOOL VALIDATION]`): Decode 4-band and 5-band resistor color codes (IEC 60062), compute tolerance ranges, and verify safe resistor power rating ($P_{\text{rating}}$) under load.

## 2. Electrical Theory
Carbon/metal film resistors use standardized color bands to encode significant digits, decimal multiplier, and tolerance. Every resistor also has a maximum power dissipation rating; exceeding $P_{\text{rating}}$ causes thermal overheating and component failure.

## 3. Mathematical Formulas
- **4-Band**: $R_{\text{nom}} = (10 d_1 + d_2) \times 10^{m}\ \Omega$
- **5-Band**: $R_{\text{nom}} = (100 d_1 + 10 d_2 + d_3) \times 10^{m}\ \Omega$
- **Tolerance Bounds**: $R_{\min} = R_{\text{nom}}(1 - t)$, $R_{\max} = R_{\text{nom}}(1 + t)$
- **Thermal Load**: $P_{\text{actual}} = \dfrac{V_{\text{applied}}^2}{R_{\text{nom}}}$, Load Ratio $= \dfrac{P_{\text{actual}}}{P_{\text{rating}}} \times 100\%$

## 4. Input Parameters
| Parameter | Key | Values / Range |
| :--- | :--- | :--- |
| Band Mode | `bandCount` | `4 \| 5` (IEC 60062 `[REQUIRING SCHOOL VALIDATION]`) |
| Color Bands | `bands` | Standard IEC color enums (`hitam..putih, emas, perak`) |
| Rated Power | `powerRatingWatts` | `0.25 \| 0.5 \| 1 \| 2 \| 5` ($\text{W}$) |
| Test Voltage | `appliedVoltage` | `0` to `30 V` |

## 5. Output Parameters
- `nominalResistanceOhms`, `formattedResistance` (e.g., `4.7 kΩ`), `tolerancePct`, `minResistanceOhms`, `maxResistanceOhms`, `actualPowerWatts`, `loadRatioPct`, `thermalStatus` (`AMAN` | `PERINGATAN_PANAS` | `TERBAKAR`).

## 6. Parameter Boundaries
- Band 1 cannot be `black` (`0`) in standard coding (UI restricts Band 1 to `1–9`).
- `appliedVoltage`: `0` to `30 V`.

## 7. Simulation Behavior
- Changing any color band immediately updates decoded $R_{\text{nom}} \pm t\%$ and actual dissipation under `appliedVoltage`.
- `loadRatioPct` between `80%–100%` triggers `OVERLOAD_WARNING`; `> 100%` triggers `K3_TRIP` (simulated resistor overheating).

## 8. Motion and Visual Interaction
- Large SVG axial resistor body updates band colors dynamically with smooth tint transitions.
- When `loadRatioPct > 100%`, SVG displays amber-to-red heat glow and warning badge (*"Daya Melebihi Rating!"*).

## 9. User Controls
- Toggle *4 Gelang / 5 Gelang*, interactive color dropdowns/swatches per band (*Gelang 1..5*), *Rating Daya (W)* selector, and *Tegangan Uji (V)* slider.

## 10. Calculation Engine
- Pure function `solveResistorColorCode(input)` in `src/modules/simulation/engine/resistor-color.ts`.

## 11. Error Conditions
- Invalid color placement (e.g., gold in digit band) prevented by per-band typed schemas.

## 12. Safety Considerations (K3)
- Reinforces selecting adequate watt ratings (`≥ 2×` safety margin recommended in workshop practice) to prevent burned components and fire hazards.

## 13. Assessment Opportunities
- `IND-02` / `IND-03`: Match physical color bands to resistance values and identify safe watt ratings.

## 14. Deterministic Test Cases
| Case | Inputs | Expected Outputs |
| :---: | :--- | :--- |
| **TC-01** | 4-band: `Kuning, Ungu, Merah, Emas`, `0.25W`, `5V` | `4700 Ω (4.7 kΩ) ±5%`, `[4465, 4935] Ω`, `P=0.0053 W`, `AMAN` |
| **TC-02** | 4-band: `Coklat, Hitam, Coklat, Emas` (`100 Ω`), `0.25W`, `12V` | `P=1.44 W` (`576%` of `0.25W`) → `TERBAKAR` (`K3_TRIP`) |
| **TC-03** | 5-band: `Merah, Merah, Hitam, Coklat, Coklat` | `2200 Ω (2.2 kΩ) ±1%` |
