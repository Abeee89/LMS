# Deterministic Simulation Engine Specification

## 1. Module Contract (`src/modules/simulation/engine/`)

Every simulation implements a pure, stateless solver interface so it runs identically in the browser (≥ 30 FPS per `NFR-PERF-002`) and in server/Vitest unit suites:

```typescript
export interface SimulationResult<TOutput> {
  output: TOutput;
  status: "NORMAL" | "OPEN_CIRCUIT" | "OVERLOAD_WARNING" | "K3_TRIP" | "INVALID_PROBE";
  k3AlertsId: string[]; // Indonesian safety alerts shown in UI
  isValid: boolean;
}

export interface SimulationSolver<TInput, TOutput> {
  readonly code: SimulationCode;
  readonly inputSchema: z.ZodType<TInput>;
  solve(input: TInput): SimulationResult<TOutput>;
}
```

---

## 2. Numerical Precision & Guard Rules

1. **Input Sanitization**: Every solver validates and clamps inputs via Zod before computing (`V`, `R`, `C`, `L`, `I_n`).
2. **Epsilon Guard (`EPS = 1e-9`)**:
   - Denominators `< 1e-9` (e.g., $R_{\text{eq}} \approx 0$ with closed switch and active source) transition immediately to `K3_TRIP` (short-circuit protection) instead of dividing by zero.
   - Equivalent parallel conductance $\sum (1 / R_i)$ skips open switches (`switchClosed === false`) cleanly; if all branches are open, $I_{\text{total}} = 0\ \text{A}$ and status is `OPEN_CIRCUIT`.
3. **Deterministic Rounding**: Internal physics keeps full IEEE-754 `double` precision; display formatting rounds consistently (e.g., `2` decimal places for `V`, `I`, `P`, or auto-ranging `mA`/`µF`) via a shared `formatUnit(value, unit)` helper.
4. **Time-Domain Transients (`SIM-09` Capacitor RC)**:
   - Uses exact analytical closed-form equations ($V_c(t) = V_s(1 - e^{-t/\tau})$ and $V_c(t) = V_0 e^{-t/\tau}$) sampled at fixed deterministic timestamps $t_k = k \cdot \Delta t$ ($k = 0 \dots 100$ over $0 \dots 5\tau$) so curves are immune to frame-rate jitter.
5. **Linear Mesh Solver (`SIM-08` Kirchhoff)**:
   - Uses deterministic $2 \times 2$ / $3 \times 3$ Gaussian elimination with partial pivoting and checks determinant $|\det(A)| > 10^{-12}$.
