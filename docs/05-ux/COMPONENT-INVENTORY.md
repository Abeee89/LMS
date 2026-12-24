# Reusable Component Inventory

Components follow the `src/components/` structure defined in [PROJECT-STRUCTURE.md](../02-architecture/PROJECT-STRUCTURE.md), combining `shadcn/ui` primitives (`src/components/ui/`) with domain-specific components.

---

## 1. Base Primitives (`src/components/ui/` — `shadcn/ui` + Tailwind)

| Component | Purpose | Key Variants / States |
| :--- | :--- | :--- |
| `Button` | Primary & secondary actions | `primary`, `secondary`, `outline`, `destructive`, `loading` (with Indonesian spinner label) |
| `Card` | Content & metric containers | Default, interactive hover, highlighted recommendation |
| `Badge` | Status & validation markers | `VALIDATED`, `REQUIRING_SCHOOL_VALIDATION` (*Perlu Validasi Sekolah*), `Lulus`, `Belum Lulus` |
| `Input` / `Select` / `Slider` | Form & simulation controls | Error state with `aria-describedby`, tabular numeric stepper |
| `Dialog` / `Sheet` | Modals & AI Tutor slide-over | Confirmation (*Kirim Evaluasi?*), slide-over drawer (`desktop`) / bottom sheet (`mobile`) |
| `Tabs` | Auth & Workspace switching | Keyboard arrow-key navigable |
| `Skeleton` / `Alert` | Loading & Error/Warning states | Shimmer placeholders; K3 hazard (`destructive`), info, warning |

---

## 2. Domain Components

### 2.1 Simulation Components (`src/components/simulation/`)
- **`SimulationCanvasSVG`**: Renders interactive SVG circuit schematics (DC source, switches, series/parallel resistors, lamps, voltmeters/ammeters) with `viewBox` scaling and animated current indicators.
- **`MultimeterDisplay`**: Tabular-mono digital readout card displaying $V$ (Volt), $I$ (Ampere), $R$ (Ohm), $P$ (Watt), and safety breaker status (*Normal* / *Trip K3*).
- **`CircuitControlPanel`**: Synchronized slider + numeric input controls for circuit parameters with safe min/max bounds and reset button (*Reset Parameter*).

### 2.2 Assessment & Diagnostic Components (`src/components/assessment/`)
- **`McqQuestionCard`**: Displays question stem, optional circuit image (`alt` text required), radio options (`A`–`E`), and *Tandai Ragu-ragu* toggle. Never receives `is_correct` during active attempts.
- **`QuestionNavigatorGrid`**: Numbered pill grid showing answered, flagged, and current question states.
- **`DiagnosticReportCard`**: Displays deterministic score badge, per-LO mastery progress bars, async `pending` skeleton, RAG-grounded feedback markdown, and clickable recommended next steps.

### 2.3 AI Tutor Components (`src/components/tutor/`)
- **`AiTutorDrawer`**: Persistent floating trigger button (*Tutor AI*) opening a responsive drawer/sheet with active module/simulation context chip, streaming message list, citation pills, and active-exam guardrail banner.

### 2.4 Classroom, Analytics & Study Components
- **`ClassCodeCard`** *(Teacher)*: Displays active class code in monospace font with one-click *Salin Kode* and *Perbarui Kode* confirmation dialog.
- **`LoMasteryMatrix`** *(Teacher)*: Heatmap table mapping students vs. Learning Objectives (`LO-01`..`LO-06`) with color + icon + percentage indicators.
- **`FlashcardFlipper`** *(Student)*: Interactive flip card using `Motion` spring animation with *Perlu Diulang* / *Sudah Paham* self-rating buttons.
- **`GamificationStreakPill`** *(Header/Student)*: Compact XP counter and daily streak badge.
- **`StateFeedbackBanner`** *(Shared)*: Standardized empty, loading, and recoverable error state wrapper with Indonesian retry CTAs.
