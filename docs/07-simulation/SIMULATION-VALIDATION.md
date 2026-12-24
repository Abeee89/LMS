# Simulation Validation & Standards Verification

## 1. Accuracy & Conservation Verification Rules

Every simulation solver must pass automated Vitest verification suites before release:

| Verification Category | Pass Criterion |
| :--- | :--- |
| **Analytical Exactness** | Computed outputs match closed-form hand calculations within relative tolerance `≤ 1e-6` (and exact display rounding). |
| **Kirchhoff Conservation** | For every closed DC circuit (`SIM-01`, `SIM-02`, `SIM-08`), node KCL residual $|\sum I_{\text{in}} - \sum I_{\text{out}}| \le 10^{-9}$ and loop KVL residual $|\sum V| \le 10^{-9}$. |
| **Power Conservation** | Total source power equals total load + cable dissipation: $|P_{\text{source}} - \sum P_{\text{dissipated}}| \le 10^{-9}$. |
| **Boundary & Fault Safety** | Min/max parameter bounds, `R = 0`, all switches open, and reversed probes never produce `NaN`, `Infinity`, or uncaught exceptions. |
| **Client-Server Parity** | Running `solve(input)` in browser and Node produces identical `output`, `status`, and `k3AlertsId`. |

---

## 2. Standards Requiring Teacher Verification (`[REQUIRING SCHOOL VALIDATION]`)

The following technical assumptions and reference tables are used as industry-standard educational baselines and **must be verified by SMK Nasional Berbah Basic Electricity teachers**:

- [ ] **PUIL 2011 / SNI 0225 / IEC 60364** NYA/NYM copper conductor ampacity ($I_{\text{z}}$) table and max voltage drop ($\Delta V \le 2\%$ lighting / $\le 5\%$ power or general Grade X simplification) for `SIM-06` (*Cable Sizing*) — **[REQUIRING SCHOOL VALIDATION]**
- [ ] **IEC 60898-1 MCB Trip Curves (Type B vs. Type C)** and thermal overload delay curve simplification for `SIM-05` (*Electrical Protection*) — **[REQUIRING SCHOOL VALIDATION]**
- [ ] **IEC 60062 Resistor Color Codes** (4-band vs. 5-band scope and standard power ratings $0.25\text{ W}\text{–}5\text{ W}$) for `SIM-03` — **[REQUIRING SCHOOL VALIDATION]**
- [ ] **PLN Electricity Tariff Reference** (e.g., R-1/TR 900 VA or 1300 VA Rp/kWh) for `SIM-07` cost estimator — **[REQUIRING SCHOOL VALIDATION]**
- [ ] **Grade X Phase E Scope Depth** for `SIM-08` (2-loop Kirchhoff) and `SIM-09` (Capacitor RC transient equations) — **[REQUIRING SCHOOL VALIDATION]**
