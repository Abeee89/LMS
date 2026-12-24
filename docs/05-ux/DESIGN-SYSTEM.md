# Design System & Tokens

## 1. Visual Direction

Designed for **Indonesian Grade X Vocational High School (SMK) classrooms and computer labs**:
- **Light-First High-Contrast Palette**: Crisp white/slate surfaces for sharp legibility on classroom projectors and school lab monitors, with optional Dark Mode CSS variables for home evening study.
- **Electrical Engineering Clarity**: Technical values, units (`V`, `A`, `Ω`, `W`, `Hz`), and class codes use tabular monospace typography; semantic colors distinguish normal operation from K3 electrical hazards.

---

## 2. Color Tokens (CSS Variables / Tailwind Mapping)

| Token | Light Mode (Default) | Dark Mode (Optional) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8FAFC` (Slate 50) | `#0F172A` (Slate 900) | Page background |
| `--bg-surface` | `#FFFFFF` | `#1E293B` (Slate 800) | Cards, panels, modals |
| `--bg-subtle` | `#F1F5F9` (Slate 100) | `#334155` (Slate 700) | Secondary panels, table headers |
| `--text-primary` | `#0F172A` (Slate 900) | `#F8FAFC` (Slate 50) | Headings, body copy (Contrast ≥ 15:1 on white) |
| `--text-secondary` | `#475569` (Slate 600) | `#CBD5E1` (Slate 300) | Captions, metadata (Contrast ≥ 5.7:1 on white) |
| `--border-default` | `#CBD5E1` (Slate 300) | `#475569` (Slate 600) | Card & input borders |
| `--brand-primary` | `#1D4ED8` (Blue 700) | `#3B82F6` (Blue 500) | Primary CTAs, active nav, links (≥ 6.7:1 w/ white text) |
| `--accent-volt` | `#D97706` (Amber 600) | `#F59E0B` (Amber 500) | Voltage highlights, XP streaks, caution |
| `--semantic-safe` | `#15803D` (Green 700) | `#22C55E` (Green 500) | Passed KKTP, closed safe circuit, mastered LO |
| `--semantic-hazard` | `#B91C1C` (Red 700) | `#EF4444` (Red 500) | K3 short-circuit alert, validation errors, failed threshold |
| `--semantic-info` | `#0369A1` (Sky 700) | `#38BDF8` (Sky 400) | AI Tutor badges, RAG citations |

---

## 3. Typography Scale

- **Primary UI Font**: `Plus Jakarta Sans` (fallback `Inter`, `system-ui`, `sans-serif`) — high legibility for Indonesian prose.
- **Technical / Numeric Font**: `JetBrains Mono` (`tabular-nums`) — for circuit meters (`12.00 V`, `2.00 A`), equations, timers, and class codes (`SMKNB26A`).

| Token | Size / Line-Height | Weight | Usage |
| :--- | :--- | :--- | :--- |
| `--text-display` | `1.875rem` (30px) / `2.25rem` | `700` | Page titles (*Dasbor Siswa*) |
| `--text-h2` | `1.375rem` (22px) / `1.875rem` | `600` | Section headers |
| `--text-h3` | `1.125rem` (18px) / `1.625rem` | `600` | Card & module titles |
| `--text-body` | `1rem` (16px) / `1.5rem` | `400` | Learning materials, quiz questions |
| `--text-sm` | `0.875rem` (14px) / `1.25rem` | `400`/`500` | Form labels, table cells, badges |
| `--text-mono-meter` | `1.5rem` (24px) / `2rem` | `700` | Digital multimeter readouts |

---

## 4. Spacing, Layout Grid & Radius

- **Base Unit**: `4px` (`0.25rem`).
- **Standard Card Padding**: `20px` (`p-5`) desktop, `16px` (`p-4`) mobile.
- **Section Gap**: `24px` (`gap-6`).
- **Border Radius**: `--radius-sm: 6px` (badges/inputs), `--radius-md: 10px` (cards), `--radius-lg: 16px` (drawers/modals).
- **Elevation**: Subtle borders (`1px solid var(--border-default)`) + minimal shadow (`0 1px 3px rgba(15,23,42,0.08)`) for crisp hierarchy without visual clutter.

---

## 5. Motion Tokens (`Motion` Library Baseline)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--motion-fast` | `150ms cubic-bezier(0.2, 0, 0, 1)` | Button hover, radio selection, tooltip |
| `--motion-panel` | `250ms cubic-bezier(0.16, 1, 0.3, 1)` | AI Tutor drawer slide, modal enter |
| `--motion-flip` | `350ms spring(stiffness: 260, damping: 24)` | Study flashcard flip (`FR-ADD-004`) |
| `--motion-pulse` | SVG `stroke-dashoffset` proportional to current $I$ | Electron/current flow indicator in SVG simulations |

> **Accessibility Rule**: All `Motion` and SVG current-flow animations must respect `@media (prefers-reduced-motion: reduce)` and user profile toggle (`Kurangi Animasi`).
