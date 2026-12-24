# User Flows

## 1. End-to-End Flow Overview

*(Raw Mermaid diagram is maintained in [USER-FLOW.mmd](./USER-FLOW.mmd).)*

```mermaid
flowchart LR
    A["Masuk / Daftar Kode Kelas"] --> B["Dasbor Peran"]
    B --> C["Materi & Simulasi SVG + Tutor AI"]
    C --> D["Evaluasi PG (Skor Deterministik)"]
    D --> E["Diagnostik AI & Rekomendasi"]
    E --> F["Analitik Guru & Progres Siswa"]
```

---

## 2. Core User Journeys & Edge-Case Recovery

### Flow 1: Student Onboarding via Class Code (`FR-AUTH-001`, `FR-AUTH-002`)
1. **Entry**: Teacher creates a class (e.g., `X TITL 1`) on `/teacher/classes` and copies the generated 8-character code (e.g., `SMKNB26A`).
2. **Student Registration**: Student navigates to `/register`, fills in *Nama Lengkap*, *Email*, *Kata Sandi*, and *Kode Kelas*, then clicks **Daftar Akun Siswa**.
3. **Validation & Feedback**:
   - *Happy Path*: Atomic registration succeeds → student receives a welcoming toast (*"Berhasil bergabung ke kelas X TITL 1"*) and lands on `/dashboard`.
   - *Error Path*: Invalid/expired code shows inline Indonesian feedback (*"Kode kelas tidak ditemukan atau sudah kedaluwarsa. Hubungi guru Anda."*) without clearing the student's name/email fields.

### Flow 2: Learning Material & Interactive Simulation + AI Tutor (`FR-LEARN-001`..`005`, `FR-AI-001`)
1. **Module Entry**: From `/dashboard` or `/modules`, student selects a module (e.g., *Modul 3: Hukum Ohm & Daya DC*).
2. **Material Inspection**: Student reads Learning Objectives (*Tujuan Pembelajaran*), views `[PERLU VALIDASI SEKOLAH]` badge when `validation_status === 'REQUIRING_SCHOOL_VALIDATION'`, and studies text/diagrams/video.
3. **Interactive Simulation**: Student clicks **Buka Simulasi Interaktif** (`/simulations/[simId]`):
   - Adjusts Voltage ($V$), Resistance ($R$), or switch state via sliders or +/- steppers.
   - Observes immediate updates on the SVG circuit (electron flow speed, lamp glow, needle/digital multimeter) at ≥ 30 FPS (`NFR-PERF-002`).
   - If a dangerous condition occurs (e.g., $R \to 0\ \Omega$ short circuit), a K3 warning banner (*"Peringatan K3: Arus berlebih / hubung singkat terdeteksi!"*) appears and virtual breaker trips safely.
4. **Context-Aware AI Tutor**: Student clicks **Tanya Tutor AI** at any moment; the drawer pre-attaches `{ moduleId, simulationId }` context and streams a grounded Indonesian response with source citations.

### Flow 3: Assessment Execution, Deterministic Scoring & AI Diagnostics (`FR-ASSESS-001`..`004`, `FR-AI-004`, `FR-AI-005`)
1. **Pre-Start Gate**: Student views assessment rules (*Jumlah Soal*, *Batas Waktu*, *KKTP/Nilai Lulus*, *Sisa Kesempatan*) and clicks **Mulai Evaluasi**.
2. **Active Quiz Runner**:
   - Question navigator pills mark *Belum Dijawab*, *Sudah Dijawab*, and *Ditandai Ragu-ragu*.
   - **Guardrail**: If student opens *Tutor AI* during an active attempt, a clear banner explains *"Mode Ujian Aktif: Tutor AI hanya dapat menjelaskan konsep umum, bukan jawaban soal."*
   - **Auto-Save / Recovery**: Selected answers persist locally/periodically so accidental tab refresh does not lose progress before timer expiry.
3. **Submission & Deterministic Result**:
   - Clicking **Kirim Jawaban** opens a confirmation modal summarizing unanswered questions.
   - Score returns in ≤ 500 ms (`NFR-PERF-001`) on `/attempts/[attemptId]/result`.
   - **Async AI Diagnostics**: While `ai_feedback.status === 'pending'`, the diagnostic card displays a clean skeleton (*"Menyiapkan analisis diagnostik AI..."*) and transitions smoothly via `Motion` once ready. If all LLM providers fail, the deterministic score and per-LO table remain fully visible alongside a non-blocking retry button (*"Analisis AI sementara tidak tersedia. Coba Muat Ulang"*).

### Flow 4: Teacher Class Management, Authoring & Analytics (`FR-ADD-001`)
1. Teacher manages class codes (copy, regenerate with confirmation modal warning that old code stops working, or deactivate).
2. Teacher authors modules and MCQs (form enforces ≥ 4 options, exactly 1 correct answer, and ≥ 1 linked `LO-xxx` indicator before publishing).
3. Teacher inspects `/teacher/analytics` to filter class performance by module/LO and immediately spot flagged students (*Perlu Pendampingan*) below the mastery threshold.

### Flow 5: Admin Governance & AI Provider Resilience (`FR-AUTH-005`, `FR-AI-002`, `FR-AI-003`)
1. Admin creates teacher accounts or toggles user status (`active` / `suspended`) on `/admin/users`.
2. Admin sets primary/fallback LLM priority on `/admin/ai-providers` (keys remain masked/server-env only) and ingests curriculum Markdown/PDFs into the RAG vector index on `/admin/knowledge-base`.
