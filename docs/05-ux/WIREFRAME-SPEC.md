# Wireframe Specifications (All 11 Core Surfaces)

All user-facing copy, navigation labels, electrical terminology, and system states are specified in **Indonesian** for **Grade X Phase E students and teachers at SMK Nasional Berbah**.

---

## 1. Admin Dashboard (`/admin/dashboard` — *Dasbor Admin*)

```text
+-----------------------------------------------------------------------+
| [Logo] SMK Nasional Berbah | Dasbor Admin        [Notifikasi] [Admin] |
+---------------+-------------------------------------------------------+
| Sidebar       | Ringkasan Sistem                                      |
| - Dasbor      | +-------------+ +-------------+ +-------------------+ |
| - Pengguna    | | Total Siswa | | Total Guru  | | Status Provider AI| |
| - Provider AI | |    128      | |      6      | | Gemini: Aktif     | |
| - Basis RAG   | +-------------+ +-------------+ +-------------------+ |
| - Log Audit   |                                                       |
| - Profil      | Kesehatan Layanan & Indeks RAG                        |
|               | [Tabel: Dokumen Kurikulum | Chunk | Status Indeks]    |
|               |                                                       |
|               | Aktivitas Audit Terbaru                               |
|               | [Feed: Perubahan Peran, Kode Kelas, Update LLM]       |
+---------------+-------------------------------------------------------+
```
- **Loading State**: 3 metric card skeletons + 5-row table shimmer.
- **Empty State**: *"Belum ada aktivitas audit atau dokumen RAG terindeks. Mulai dengan mengunggah materi kurikulum."* + CTA **Unggah Dokumen RAG**.
- **Error State**: Alert banner *"Gagal memuat status layanan sistem. Periksa koneksi database atau muat ulang."* + **Muat Ulang**.

---

## 2. Teacher Dashboard (`/teacher/dashboard` — *Dasbor Guru*)

```text
+-----------------------------------------------------------------------+
| [Logo] Dasar Teknik Ketenagalistrikan | Guru     [Notifikasi] [Bu Sari]|
+---------------+-------------------------------------------------------+
| Sidebar       | Selamat Datang, Bu Sari           [+ Buat Kelas Baru] |
| - Dasbor Guru |                                                       |
| - Kelas & Kode| Kelas Aktif                                           |
| - Modul       | +-------------------------+ +-----------------------+ |
| - Evaluasi    | | X TITL 1 (32 Siswa)     | | X TITL 2 (30 Siswa)   | |
| - Analitik    | | Kode: SMKNB26A [Salin]  | | Kode: SMKNB26B [Salin]| |
| - Profil      | +-------------------------+ +-----------------------+ |
|               |                                                       |
|               | Siswa Perlu Pendampingan (Mastery < 75%)              |
|               | [Daftar: Nama | Kelas | LO Lemah | Skor Terakhir]     |
+---------------+-------------------------------------------------------+
```
- **Loading State**: Class card skeletons + list shimmer.
- **Empty State**: *"Anda belum memiliki kelas aktif. Buat kelas pertama untuk menghasilkan kode pendaftaran siswa."* + CTA **Buat Kelas Pertama**.
- **Error State**: *"Data kelas gagal dimuat. Silakan coba beberapa saat lagi."*

---

## 3. Student Dashboard (`/dashboard` — *Dasbor Siswa*)

```text
+-----------------------------------------------------------------------+
| [Logo] Kelas: X TITL 1 | Dasbor Siswa   [Streak 5 Hari] [1.240 XP] [R]|
+---------------+-------------------------------------------------------+
| Sidebar       | Halo, Raka! Progres Dasar Listrik Fase E: [ 68% ]     |
| - Beranda     |                                                       |
| - Modul       | Rekomendasi Belajar Untukmu (AI)                      |
| - Simulasi    | +---------------------------------------------------+ |
| - Evaluasi    | | Tinjau LO-04: Rangkaian Seri & Paralel            | |
| - Catatan     | | "Skor rangkaian paralel Anda 60%. Coba Simulasi 3." | |
| - Riwayat     | | [Buka Modul 4]   [Coba Simulasi]                  | |
|               | +---------------------------------------------------+ |
|               | Lanjutkan Belajar        | Kuis Mendatang             |
|               | [Modul 3: Hukum Ohm 80%] | [Kuis Hukum Ohm - Buka]    |
+---------------+-------------------------------------------------------+
                                                       [Butuh Bantuan? Tutor AI]
```
- **Loading State**: Progress ring/bar skeleton + recommendation card shimmer.
- **Empty State**: *"Selamat datang di kelas! Belum ada modul atau kuis yang dipublikasikan oleh guru Anda."*
- **Error State**: *"Gagal memuat progres belajar. Periksa koneksi internet Anda dan coba lagi."*

---

## 4. Authentication Pages (`/login`, `/register` — *Masuk & Daftar*)

```text
+-----------------------------------------------------------------------+
|                  SMK Nasional Berbah — Belajar Listrik AI             |
|                                                                       |
|   +---------------------------------------------------------------+   |
|   | [Tab: Masuk]   [Tab: Daftar Siswa]                            |   |
|   |                                                               |   |
|   | Nama Lengkap      : [______________________________]          |   |
|   | Email Sekolah     : [______________________________]          |   |
|   | Kata Sandi        : [______________________________] (Lihat)  |   |
|   | Kode Kelas (Guru) : [ SMKNB26A ]                              |   |
|   |   "Minta kode kelas 6-8 karakter dari guru pengampu Anda."    |   |
|   |                                                               |   |
|   |            [ Daftar Sekarang & Gabung Kelas ]                 |   |
|   +---------------------------------------------------------------+   |
+-----------------------------------------------------------------------+
```
- **Loading State**: Button spinner *"Memverifikasi Kode Kelas..."* with inputs disabled to prevent double submit.
- **Empty / Initial State**: Clean form with clear Indonesian helper text under *Kode Kelas*.
- **Error State**: Inline alert box *"Kode kelas tidak valid atau sudah kedaluwarsa. Pastikan penulisan benar atau hubungi guru Anda."* / *"Email atau kata sandi salah."*

---

## 5. Learning Material Pages (`/modules/[moduleId]` — *Materi Pembelajaran*)

```text
+-----------------------------------------------------------------------+
| <- Kembali ke Daftar Modul | Modul 3: Hukum Ohm & Daya Listrik DC     |
+-----------------------------------------------------------------------+
| Banner Tujuan Pembelajaran (LO-03)   [Status: PERLU VALIDASI SEKOLAH] |
| "Siswa mampu menerapkan Hukum Ohm (V = I x R) dan daya (P = V x I)."  |
+-----------------------------------------------+-----------------------+
| Konten Materi (Markdown + Rumus + Media)      | Aksi Cepat            |
| 1. Konsep Dasar Tegangan, Arus & Hambatan     | [Tandai Selesai]      |
|    [Diagram Rangkaian Tertutup SVG/PNG]       | [Buka Simulasi SIM-02]|
| 2. Contoh Perhitungan & Studi Kasus Bengkel   | [Buat Catatan]        |
| 3. Video Penjelasan (Embed Responsif)         | [Buat Kartu Belajar]  |
| 4. Unduh Lembar Kerja PDF                     | [Tanya Tutor AI]      |
+-----------------------------------------------+-----------------------+
```
- **Loading State**: Article prose skeleton + media placeholder block.
- **Empty State**: *"Materi untuk modul ini sedang disiapkan oleh guru."*
- **Error State**: *"Dokumen/video gagal dimuat. Klik untuk memuat ulang media."*

---

## 6. Interactive Simulation Workspace (`/simulations/[simId]` — *Lab Virtual*)

```text
+-----------------------------------------------------------------------+
| <- Modul 3 | SIM-02: Simulator Hukum Ohm       [Reset] [Catat Progres]|
+-----------------------------------------------+-----------------------+
| Kanvas Rangkaian Listrik (SVG Interaktif)     | Panel Kontrol & Meter |
|                                               |                       |
|   (+)---[ Saklar: TERTUTUP ]---( A )---+      | Tegangan Sumber (V)   |
|    |                                   |      | [====o-------] 12.0 V |
|  [Sumber]                           [ Beban ] |                       |
|  [12.0 V]                           [ R=6 Ω ] | Hambatan Beban (R)    |
|    |                                   |      | [===o--------]  6.0 Ω |
|   (-)------------( V )-----------------+      |                       |
|                                               | Pembacaan Multimeter  |
| [!] Peringatan K3 (muncul jika arus > batas): | Arus (I) :  2.00 A    |
| "Arus berlebih! Pengaman memutus rangkaian."  | Daya (P) : 24.00 W    |
|                                               | [Tanya Tutor AI]      |
+-----------------------------------------------+-----------------------+
```
- **Loading State**: SVG canvas frame with centered *"Menyiapkan instrumen laboratorium virtual..."*.
- **Empty State**: Preset selector prompt if accessed via `/simulations` root (*"Pilih percobaan simulasi listrik untuk memulai."*).
- **Error State**: *"Gagal menyimpan riwayat percobaan ke server. Perhitungan lokal tetap berjalan—coba simpan ulang."*

---

## 7. Assessment Interface (`/assessments/[assessmentId]` — *Antarmuka Evaluasi*)

```text
+-----------------------------------------------------------------------+
| Evaluasi Modul 3: Hukum Ohm           Sisa Waktu: [ 14:32 ]   [Kirim] |
+-----------------------------------------------+-----------------------+
| Soal No. 4 dari 10              [LO-03]       | Navigasi Nomor Soal   |
|                                               | [1✓][2✓][3⚑][4•][5 ]  |
| Sebuah resistor 12 Ω dihubungkan ke sumber    | [6 ][7 ][8 ][9 ][10 ] |
| tegangan DC 24 V. Berapakah arus yang         |                       |
| mengalir pada rangkaian tersebut?             | Keterangan:           |
|                                               | ✓ Dijawab  ⚑ Ragu     |
| ( ) A. 0,5 A                                  |                       |
| (*) B. 2,0 A                                  | [!] Tutor AI dalam    |
| ( ) C. 12,0 A                                 | Mode Ujian Terbatas   |
| ( ) D. 288,0 A                                |                       |
|                                               | [<- Sebelumnya] [Lanjut]|
+-----------------------------------------------+-----------------------+
```
- **Loading State**: Question card skeleton before attempt initialization completes.
- **Empty State**: *"Belum ada soal pada evaluasi ini."* (or *"Kesempatan pengerjaan sudah habis."*)
- **Error State**: *"Koneksi terputus saat mengirim jawaban. Jawaban Anda aman tersimpan lokal—klik Kirim Ulang."*

---

## 8. AI Feedback Interface (`/attempts/[attemptId]/result` — *Hasil & Diagnostik AI*)

```text
+-----------------------------------------------------------------------+
| Hasil Evaluasi: Kuis Hukum Ohm (Percobaan #1)                         |
+-----------------------------------------------------------------------+
| +--------------------------+  +-------------------------------------+ |
| | SKOR DETERMINISTIK       |  | Penguasaan Tujuan Pembelajaran (LO) | |
| |         80 / 100         |  | LO-02 Dasar Besaran  : 100% [Lulus] | |
| |   Status: LULUS (KKTP 75)|  | LO-03 Hukum Ohm      :  60% [Latih] | |
| +--------------------------+  +-------------------------------------+ |
|                                                                       |
| Analisis Diagnostik AI (Berdasarkan Hasil Pasti & Kurikulum)          |
| +-------------------------------------------------------------------+ |
| | "Anda menguasai konversi satuan (LO-02), namun masih keliru saat  | |
| | menghitung daya listrik dari V dan R (P = V²/R). Tinjau Modul 3." | |
| | Rekomendasi: [Buka Sub-Bab Daya]  [Jalankan Simulasi SIM-02]      | |
| +-------------------------------------------------------------------+ |
| Pembahasan Soal (Sesuai Kebijakan Guru)                               |
| [Daftar Soal 1..10 dengan Jawaban Anda vs Kunci Jawaban]              |
+-----------------------------------------------------------------------+
```
- **Loading State (Async Diagnostics)**: Deterministic score renders immediately; diagnostic panel shows animated skeleton *"Menyusun umpan balik diagnostik AI..."*.
- **Empty State**: When 100% score achieved, displays positive reinforcement (*"Luar biasa! Semua indikator tujuan pembelajaran tercapai."*).
- **Error State**: *"Diagnostik AI sementara tidak tersedia (layanan AI sibuk). Skor akhir Anda tetap tercatat dengan aman."* + **Coba Muat Ulang Diagnostik**.

---

## 9. AI Tutor Chat Widget (*Tutor AI Listrik* — Global Drawer / Sheet)

```text
+---------------------------------------+
| [⚡] Tutor AI Listrik         [Tutup] |
| Konteks: Modul 3 • Hukum Ohm (LO-03)  |
+---------------------------------------+
| [AI] Halo! Ada yang ingin ditanyakan  |
| tentang rangkaian di Modul 3?         |
|                                       |
| [Siswa] Kenapa arus naik kalau R      |
| diperkecil?                           |
|                                       |
| [AI] Sesuai Hukum Ohm (I = V / R),    |
| pada tegangan tetap, hambatan (R)     |
| berbanding terbalik dengan arus (I)...|
| Sumber: [Modul 3 - Hukum Ohm]         |
+---------------------------------------+
| [Ketik pertanyaan listrik... ] [Kirim]|
+---------------------------------------+
```
- **Loading State**: Streaming token cursor + *"Tutor AI sedang mengetik..."* indicator.
- **Empty State**: Suggested starter chips (*"Jelaskan rumus V = I × R"*, *"Cara membaca amperemeter"*).
- **Error State**: *"Layanan Tutor AI sedang mengalami gangguan sementara. Silakan coba lagi atau baca ringkasan modul."* + **Kirim Ulang**.

---

## 10. Learning Analytics (`/teacher/analytics` — *Analitik Pembelajaran*)

```text
+-----------------------------------------------------------------------+
| Analitik Pembelajaran: Kelas X TITL 1     Filter: [Semua Modul v]     |
+-----------------------------------------------------------------------+
| Rata-rata Kelas: 78.4 | Tuntas KKTP: 76% | Simulasi Selesai: 84%      |
|                                                                       |
| Peta Penguasaan Tujuan Pembelajaran (Heatmap LO)                      |
| LO-01 K3 Listrik [92% Hijau] | LO-03 Hukum Ohm [64% Kuning]           |
| LO-02 Besaran    [85% Hijau] | LO-04 Seri-Paralel [58% Merah]         |
|                                                                       |
| Tabel Siswa (Urutkan berdasarkan Penguasaan Terendah)                 |
| [Nama | Progres Modul | Rata-rata Kuis | LO Lemah | Aksi: Lihat Detail]|
+-----------------------------------------------------------------------+
```
- **Loading State**: KPI cards + heatmap grid + table row skeletons.
- **Empty State**: *"Belum ada data evaluasi atau aktivitas simulasi untuk kelas ini."*
- **Error State**: *"Gagal memuat laporan analitik. Coba muat ulang halaman."*

---

## 11. Profile and Settings (`/profile` — *Profil & Pengaturan*)

```text
+-----------------------------------------------------------------------+
| Profil & Pengaturan Akun                                              |
+-----------------------------------------------------------------------+
| Informasi Pengguna                                                    |
| Nama Lengkap : Raka Pratama       Peran : Siswa (X TITL 1)            |
| Email        : raka@smknb.sch.id  Gabung: 12 Juli 2026                |
|                                                                       |
| Kelas Terdaftar (Siswa) / Kelola Keamanan                             |
| - X TITL 1 — Dasar Teknik Ketenagalistrikan  [+ Gabung Kode Kelas]    |
|                                                                       |
| Preferensi Tampilan & Aksesibilitas                                   |
| [x] Kurangi Animasi (Reduce Motion)   Tema: [Terang (Kelas) v]        |
|                                                                       |
| Keamanan Akun                                                         |
| [Ubah Kata Sandi]                     [Keluar dari Semua Perangkat]   |
+-----------------------------------------------------------------------+
```
- **Loading State**: Form field skeletons.
- **Empty State**: For students with no enrolled classes yet: *"Belum terdaftar di kelas mana pun. Masukkan kode kelas dari guru Anda."*
- **Error State**: Inline validation error (*"Kata sandi baru minimal 8 karakter."*) or toast failure notice.
