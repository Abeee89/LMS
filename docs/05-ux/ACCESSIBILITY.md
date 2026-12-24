# Accessibility Specification (WCAG 2.1 Level AA)

Aligned with `NFR-USE-002` and designed for inclusive Indonesian vocational classroom use.

---

## 1. Document Language & Semantics

- Set `<html lang="id">` for Indonesian screen-reader pronunciation across all student, teacher, and admin pages.
- Enforce semantic landmark regions (`<header>`, `<nav aria-label="Navigasi Utama">`, `<main>`, `<aside aria-label="Tutor AI Listrik">`) and single `<h1>` per page.

---

## 2. Color Contrast & Non-Color State Indicators

| Check | Requirement | Implementation |
| :--- | :--- | :--- |
| **Normal Text Contrast** | **≥ 4.5 : 1** | Verified in [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) (`#0F172A` and `#475569` on `#FFFFFF`). |
| **Large Text & SVG Elements** | **≥ 3.0 : 1** | Wire strokes, resistor symbols, switch states, and chart bars use ≥ 3:1 contrast against `#F8FAFC`/`#FFFFFF`. |
| **Color-Blind Safe Encoding** | Never rely on color alone | Pass/Fail badges combine icon + Indonesian text (`✓ Lulus` / `✕ Belum Lulus`). K3 hazard states combine warning icon + text (*"Peringatan K3: Arus Berlebih"*). SVG switches show explicit `TERBUKA` / `TERTUTUP` labels. |

---

## 3. Keyboard Navigation

- **Visible Focus Rings**: Minimum `2px` high-contrast focus outline (`focus-visible:ring-2`) on all links, buttons, tabs, and inputs.
- **MCQ Assessment Runner**:
  - Options rendered as native semantic `<fieldset>` / `<legend>` radio groups navigable via `Tab` and `ArrowUp`/`ArrowDown`.
  - Logical tab order: Question → Options `A–E` → *Tandai Ragu-ragu* → *Sebelumnya* / *Lanjut* → *Navigasi Nomor Soal*.
- **Interactive Simulation Controls**:
  - Every SVG switch is a keyboard-focusable `<button role="switch" aria-checked="...">`.
  - Every parameter slider (`input[type="range"]`) is paired with a direct numeric input (`input[type="number"]`) so students can enter exact values (e.g., `12.5 V`) via keyboard without fine pointer dragging.
- **Modals & AI Tutor Drawer**: Focus trapped when open; pressing `Escape` closes the drawer and returns focus to the trigger button.

---

## 4. Screen Readers & Dynamic Live Regions

- **Multimeter & Circuit Changes**: Significant state transitions (e.g., breaker trip / K3 overload) announce via `role="alert"` (`aria-live="assertive"`): *"Peringatan K3: Hubung singkat terdeteksi, pengaman memutus rangkaian."*
- **AI Tutor Streaming**: Message container uses `aria-live="polite"` and `aria-busy={isStreaming}` so screen readers announce completed responses cleanly without interrupting mid-token.
- **Async AI Diagnostics**: Transitions from `Menyusun analisis diagnostik AI...` skeleton to finished feedback announce politely via `aria-live="polite"`.
- **Circuit Diagrams & Question Images**: Teacher-uploaded diagrams require descriptive Indonesian `alt` text (or `aria-hidden="true"` when purely decorative).

---

## 5. Reduced Motion (`prefers-reduced-motion`)

- When OS `prefers-reduced-motion: reduce` or the student's profile setting *Kurangi Animasi* is enabled:
  - `Motion` drawer/modal/card transitions fall back to instant opacity fades (`≤ 100ms`).
  - SVG animated electron-flow dashes pause and display static directional current arrows (`→`) with numeric $I$ labels.
