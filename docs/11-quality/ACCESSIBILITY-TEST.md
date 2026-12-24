# Accessibility Verification Plan (WCAG 2.1 Level AA)

Aligned with `NFR-USE-002` and [docs/05-ux/ACCESSIBILITY.md](../05-ux/ACCESSIBILITY.md).

---

## 1. Automated Accessibility Checks (CI)
- Run **Playwright + `@axe-core/playwright`** against every primary route (`/login`, `/register`, `/dashboard`, `/modules/[id]`, `/simulations/[simId]`, `/assessments/[id]`, `/attempts/[id]/result`, `/teacher/analytics`, `/admin/users`) in both Light Mode and optional Dark Mode.
- **Gate**: `0` critical or serious WCAG 2.1 Level AA violations (`color-contrast`, `label`, `region`, `html-has-lang`, `button-name`).

---

## 2. Manual & Keyboard Verification Matrix

| Check | Procedure | Pass Criterion |
| :--- | :--- | :--- |
| **Indonesian Language Tag** | Inspect root DOM `<html lang="id">` and screen-reader pronunciation on sample Indonesian modules. | `<html lang="id">` present on 100% of routes. |
| **Keyboard-Only Quiz Flow** | Complete full MCQ quiz using only `Tab`, `Shift+Tab`, `ArrowUp/Down`, `Enter`/`Space`. | Every option, flag toggle, navigator button, and submit modal reachable with visible `focus-visible` ring. |
| **Keyboard Simulation Controls** | Operate switches (`role="switch"`) and enter exact $V, R, C$ values via paired numeric inputs. | All parameters editable without mouse/pointer dragging. |
| **Non-Color-Only Encoding** | Inspect site under grayscale / deuteranopia filter. | K3 alerts, pass/fail badges, switch states (`TERBUKA`/`TERTUTUP`), and LO heatmap remain unambiguous via icons & text. |
| **Live Regions (`aria-live`)** | Trigger K3 short-circuit trip and stream an AI Tutor response with screen reader enabled. | `role="alert"` announces K3 trip; AI Tutor container uses `aria-live="polite"` + `aria-busy`. |
| **Reduced Motion** | Enable `prefers-reduced-motion: reduce` and profile toggle *Kurangi Animasi*. | `Motion` slides/flips simplify to `≤ 100 ms` fades; SVG current dots pause into static directional arrows. |
| **Touch Target Size** | Inspect mobile (`360×640`) interactive elements in Playwright. | Primary buttons, radio rows, and slider thumbs ≥ `44×44 px`. |
