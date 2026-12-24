# Simulation UI & Visualization Standard

Aligned with [DESIGN-SYSTEM.md](../05-ux/DESIGN-SYSTEM.md), [RESPONSIVE-DESIGN.md](../05-ux/RESPONSIVE-DESIGN.md), and [ACCESSIBILITY.md](../05-ux/ACCESSIBILITY.md).

---

## 1. Visual Schematic & Symbol Standards (IEC)

All circuit schematics render inside a responsive `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid meet">`:
- **Conductors**: Active energized closed paths use `#1D4ED8` (stroke `3px`); de-energized/open paths use `#94A3B8` (dashed/muted); faulted/overloaded paths pulse `#B91C1C` (`--semantic-hazard`) alongside a warning badge.
- **Standard IEC Symbols**:
  - DC Source (`+` / `−` parallel long/short bars), Resistor (rectangular IEC box), Lamp (circle with `×`), Switch (pivoting contact + explicit Indonesian label `TERBUKA` / `TERTUTUP`), MCB/Fuse (IEC breaker symbol with trip lever), Capacitor (two equal parallel plates), Voltmeter `(V)`, Ammeter `(A)`.
- **Indonesian Readouts**: `Tegangan (V)`, `Arus (I)`, `Hambatan (R)`, `Daya (P)`, `Energi (E)`, `Status Rangkaian`.

---

## 2. Motion & Visual Feedback (`Motion` Library)

| Phenomenon | Visual Representation | Reduced-Motion Fallback |
| :--- | :--- | :--- |
| **Current Flow ($I > 0$)** | Animated SVG `stroke-dashoffset` dots moving along closed loops; velocity scales monotonically with $\log(1 + \|I\|)$ (capped for readability). | Static directional arrows (`→`) with numeric $I$ badge. |
| **Load / Lamp Power** | Radial yellow/amber glow opacity scales smoothly with $P / P_{\text{rated}}$; overheating turns outline crimson + smoke/heat icon. | Static opacity + explicit text tag (`Nyala Redup` / `Terang` / `Beban Berlebih`). |
| **MCB / Fuse Trip** | Crisp spring toggle snap (`150ms`) on breaker lever + `#B91C1C` K3 banner (*"Peringatan K3: Pengaman Memutus Rangkaian"*). | Instant state switch + K3 alert banner (`role="alert"`). |
| **Multimeter / RC Curve** | Smooth animated SVG polyline draw / needle transition (`150ms`). | Instant polyline & digital readout update. |

---

## 3. Control Standards

- Every continuous parameter provides **both** a touch-friendly slider (`44×44 px` thumb) and a keyboard-editable numeric input with unit suffix (`V`, `Ω`, `m`, `µF`).
- Every workspace provides a **Reset Parameter** button returning to module defaults and a **Catat Progres Simulasi** action (or automatic milestone logging).
