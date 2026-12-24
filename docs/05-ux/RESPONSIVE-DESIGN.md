# Responsive Design Specification

## 1. Breakpoint Strategy

Designed for both **SMK Nasional Berbah computer lab desktops** (`1280×800+`) and **student smartphones** (`360×640+`) per `NFR-USE-001`.

| Tier | Width Range | Tailwind Prefix | Target Devices |
| :--- | :--- | :--- | :--- |
| **Mobile** | `360px – 767px` | Default / `sm:` | Student Android smartphones |
| **Tablet** | `768px – 1023px` | `md:` | Tablets, small school netbooks |
| **Desktop** | `1024px – 1279px` | `lg:` | Laptops |
| **Lab Wide** | `≥ 1280px` | `xl:` | SMK computer lab monitors & projectors |

---

## 2. Layout Adaptations by Surface

| Surface | Desktop (`≥ 1024px`) | Tablet (`768px–1023px`) | Mobile (`360px–767px`) |
| :--- | :--- | :--- | :--- |
| **Global Shell** | Fixed left sidebar (`240px`) + top header | Collapsible drawer sidebar + top header | Bottom navigation bar (4–5 key items) + top header drawer |
| **Student / Teacher / Admin Dashboards** | 3-column KPI grid + 2-column content split | 2-column KPI grid + stacked panels | Single-column vertical stack (`gap-4`) |
| **Learning Material (`/modules/[id]`)** | 8-col reading pane + 4-col sticky *Aksi Cepat* card | 12-col reading pane + bottom action bar | Full-width prose + sticky bottom bar (*Simulasi*, *Tutor AI*) |
| **Simulation Workspace (`/simulations/[id]`)** | 7-col SVG Canvas + 5-col *Panel Kontrol & Multimeter* | 12-col SVG Canvas + 2-col controls/meters below | **Sticky top SVG Canvas** (`viewBox` scaled, max 38vh) + scrollable *Parameter* & *Multimeter* panels below |
| **Assessment Runner (`/assessments/[id]`)** | 8-col active question + 4-col *Navigasi Nomor Soal* | 8-col question + 4-col navigator | Full-width question + collapsible *Daftar Soal* sheet + sticky *Sebelumnya / Lanjut* footer |
| **AI Tutor Widget (*Tutor AI Listrik*)** | `420px` right-docked slide-over drawer | `380px` slide-over drawer | Full-height (`90vh`) bottom sheet with virtual keyboard safe-area padding |
| **Analytics Tables (`LoMasteryMatrix`)** | Full matrix table with sticky student-name column | Horizontal scroll table with sticky first column | Card-per-student summary list with expandable LO badges |

---

## 3. Touch & Performance Constraints

- **Minimum Touch Target**: All interactive buttons, MCQ option rows, switches, and slider thumbs must have a minimum hit area of **`44×44 px`** on touch devices.
- **SVG Scaling**: `SimulationCanvasSVG` uses proportional `viewBox="0 0 800 450"` with `preserveAspectRatio="xMidYMid meet"` so schematics never clip or require horizontal scrolling.
- **Prevent Layout Shift**: Skeleton loaders match the final card/chart height to keep Cumulative Layout Shift (`CLS`) near zero.
