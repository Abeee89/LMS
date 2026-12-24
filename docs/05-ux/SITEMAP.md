# Sitemap & Information Architecture

## 1. Overview

This sitemap defines the route hierarchy and role-scoped navigation for the **AI-Powered Electrical Learning Platform** (**SMK Nasional Berbah — Grade X, Phase E, Basic Electricity / *Dasar-Dasar Teknik Ketenagalistrikan***).

- **Documentation Language**: English
- **User-Facing Navigation Labels**: Indonesian (`AGENTS.md` Section 2)
- **Route Alignment**: Matches Next.js App Router groups in [PROJECT-STRUCTURE.md](../02-architecture/PROJECT-STRUCTURE.md).

---

## 2. Visual Sitemap

```mermaid
flowchart TB
    ROOT["/ (Landing / Redirect by Role)"] --> AUTH["(auth) Public Routes"]
    AUTH --> LOGIN["/login — Masuk"]
    AUTH --> REG["/register — Daftar dengan Kode Kelas"]

    ROOT --> STD["(student) Workspace Siswa"]
    STD --> STD_DASH["/dashboard — Dasbor Siswa"]
    STD --> STD_MODS["/modules — Modul Pembelajaran"]
    STD_MODS --> STD_MOD_D["/modules/[moduleId] — Materi & Tujuan Belajar"]
    STD --> STD_SIMS["/simulations — Laboratorium Virtual"]
    STD_SIMS --> STD_SIM_D["/simulations/[simId] — Workspace Simulasi SVG"]
    STD --> STD_ASMS["/assessments — Evaluasi & Kuis"]
    STD_ASMS --> STD_ASM_D["/assessments/[assessmentId] — Pengerjaan Kuis"]
    STD_ASMS --> STD_RES["/attempts/[attemptId]/result — Hasil & Diagnostik AI"]
    STD --> STD_HIST["/history — Riwayat Belajar"]
    STD --> STD_TOOLS["/study-tools — Catatan & Kartu Belajar"]
    STD --> STD_PROF["/profile — Profil & Pengaturan"]

    ROOT --> TCH["(teacher) Workspace Guru"]
    TCH --> TCH_DASH["/teacher/dashboard — Dasbor Guru"]
    TCH --> TCH_CLS["/teacher/classes — Kelola Kelas & Kode Kelas"]
    TCH --> TCH_MOD["/teacher/modules — Kelola Modul & Materi"]
    TCH --> TCH_ASM["/teacher/assessments — Kelola Evaluasi & Bank Soal"]
    TCH --> TCH_ANA["/teacher/analytics — Analitik Pembelajaran"]
    TCH --> TCH_PROF["/teacher/profile — Profil & Pengaturan"]

    ROOT --> ADM["(admin) Workspace Admin"]
    ADM --> ADM_DASH["/admin/dashboard — Dasbor Admin"]
    ADM --> ADM_USR["/admin/users — Manajemen Pengguna & Peran"]
    ADM --> ADM_AI["/admin/ai-providers — Konfigurasi Provider AI"]
    ADM --> ADM_KB["/admin/knowledge-base — Basis Pengetahuan RAG"]
    ADM --> ADM_LOG["/admin/audit-logs — Log Audit Sistem"]
    ADM --> ADM_PROF["/admin/profile — Profil & Pengaturan"]
```

---

## 3. Navigation Structure by Role

### 3.1 Student Primary Navigation (*Navigasi Siswa*)
| Nav Item (Indonesian UI) | Route | Icon Concept | Linked Surface |
| :--- | :--- | :--- | :--- |
| **Beranda** | `/dashboard` | Home | Student Dashboard |
| **Modul Belajar** | `/modules` | BookOpen | Curriculum Modules & Materials |
| **Lab Simulasi** | `/simulations` | Zap / CircuitBoard | Interactive SVG Simulation Workspace |
| **Evaluasi** | `/assessments` | ClipboardCheck | MCQ Assessment & History |
| **Catatan & Kartu** | `/study-tools` | StickyNote | Notes & Flashcards (`FR-ADD-004`) |
| **Riwayat** | `/history` | History | Learning History Timeline |
| **Profil** | `/profile` | UserCog | Profile & Settings |

### 3.2 Teacher Primary Navigation (*Navigasi Guru*)
| Nav Item (Indonesian UI) | Route | Icon Concept | Linked Surface |
| :--- | :--- | :--- | :--- |
| **Dasbor Guru** | `/teacher/dashboard` | LayoutDashboard | Teacher Overview |
| **Kelas & Kode** | `/teacher/classes` | Users | Class Creation & Class Code Generator |
| **Modul & Materi** | `/teacher/modules` | Layers | Module, LO & Multimedia Authoring |
| **Evaluasi & Soal** | `/teacher/assessments` | FileCheck | MCQ Assessment & Indicator Authoring |
| **Analitik** | `/teacher/analytics` | BarChart3 | Class & LO Mastery Analytics |
| **Profil** | `/teacher/profile` | UserCog | Profile & Settings |

### 3.3 Admin Primary Navigation (*Navigasi Admin*)
| Nav Item (Indonesian UI) | Route | Icon Concept | Linked Surface |
| :--- | :--- | :--- | :--- |
| **Dasbor Admin** | `/admin/dashboard` | ShieldCheck | System Health & Overview |
| **Pengguna** | `/admin/users` | UsersCog | Account & RBAC Management |
| **Provider AI** | `/admin/ai-providers` | Cpu | Multi-Provider LLM Priority & Status |
| **Basis Pengetahuan** | `/admin/knowledge-base` | Database | RAG Document Indexing |
| **Log Audit** | `/admin/audit-logs` | ScrollText | Immutable Security & Activity Logs |
| **Profil** | `/admin/profile` | UserCog | Profile & Settings |

---

## 4. Global Persistent Shell Elements

1. **Top Header Bar**: Institution badge (*SMK Nasional Berbah — Fase E*), active class selector (when enrolled in multiple classes), **Notifikasi** bell popover, and user avatar menu (*Profil*, *Pengaturan*, *Keluar*).
2. **Floating / Docked AI Tutor Widget (*Tutor AI Listrik*)**: Available on Student and Teacher learning/simulation/review routes; expands into a contextual slide-over drawer (`desktop`) or full-height sheet (`mobile`).
3. **Role Guard Redirects**: Unauthenticated users hitting protected routes redirect to `/login`; cross-role route access displays an Indonesian `403 Akses Ditolak` boundary with a safe return button to the user's own dashboard.
