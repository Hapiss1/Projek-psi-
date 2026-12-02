# Project Blueprint & Architecture Plan — GDGoC Archive Telkom University

> **Note**: Blueprint arsitektur sistem terpadu **GDGoC Archive Telkom University** (Manajemen Dokumen Digital & Analitik Survei Pengarsipan) memadukan anatomi layout Floe dengan Google Workspace / Material Design 3 (M3).

---

## 1. Project Overview & Scope
- **Project Name**: GDGoC Archive Telkom University — Web-Based Document Management & Survey Analytics System
- **Vision**: Platform pengarsipan digital terpusat UKM GDGoC Telkom University dengan penamaan standar otomatis, deteksi anti-duplikasi & versioning, penguncian arsip antarperiode (`Read-Only`), simulasi RBAC 3 peran, pencadangan Google Drive, serta analitik survei 12 responden & target KPI 12–18 bulan.
- **Surface Mode**: **Operate** (Workspace manajemen dokumen + analitik survei + panel admin RBAC/backup).
- **Primary User Actions**:
  1. Mencari, memfilter, meninjau (`Preview`), mengunduh, menyematkan, dan mengelola dokumen dalam Card Grid (Floe) maupun Table View.
  2. Mengunggah berkas baru dengan validasi field wajib, pratinjau penamaan standar monospace, dan deteksi duplikasi real-time (`v1.0 → v1.1`).
  3. Menganalisis data survei 12 responden secara dinamis lintas filter serta memantau 4 KPI & peta jalan 12–18 bulan.
  4. Menguji otorisasi RBAC (`Secretary/Treasurer`, `Head/Co-Head`, `Core Team/Staff`), kunci periode (`Read-Only`), dan backup/ekspor per periode.

---

## 2. Technical Architecture & Invariants
- **Core Stack**: Semantic HTML5 (`index.html`), Tailwind CSS CDN, Google M3 tokens & Floe silhouettes (`styles/tokens.css`), local geometric Google covers (`assets/covers/google-*.svg`), dan modul Vanilla JS (`<script defer>`):
  - `js/surveyData.js` — 12 responden survei + `computeSurveyMetrics()` + ikon SVG tipis + `escapeHtml()`
  - `js/archiveData.js` — 12 dokumen awal (Dataset A), RBAC matrix, KPI 1–4, roadmap 12–18 bulan, generator nama standar, kalkulator H+7, dan detektor duplikasi
  - `js/components/Sidebar.js` — Sidebar collapsible + FAB `+ Unggah Berkas` + kategori + menu Admin Khusus (`Sec/Tres`) + `Disematkan` + widget penyimpanan dinamis
  - `js/components/TopBar.js` — Search pill (`Cmd/Ctrl+F`), Period Selector (`Aktif` / `Read-Only`), dan Role Switcher RBAC
  - `js/components/RepositoryView.js` — View 1: 4 folder KPI pastel Google, banner `Read-Only`, filter divisi, sort, Card Grid & Table View
  - `js/components/UploadModal.js` — View 2: Form unggah + validasi inline + deteksi anti-duplikat + modal Preview & konfirmasi hapus
  - `js/components/InsightCard.js`, `js/components/VoiceAndTable.js`, `js/components/SurveyView.js` — View 3: Filter survei, 4 folder KPI Bab 5.1, 6 kartu chart, Voice of Members, tabel 12 responden, dan timeline 12–18 bulan
  - `js/components/AdminViews.js` — View 4: `Hak Akses & Matrix` (toggle lock periode) & `Backup Otomatis` (sync log + ekspor JSON/CSV per periode)
  - `js/app.js` — State store + `localStorage` + RBAC enforcement + keyboard shortcuts
- **Hard Technical Invariants**:
  - Invariant 1: Seluruh string dinamis di-escape via `escapeHtml()` (zero XSS).
  - Invariant 2: Nol `alert()`/`confirm()` native, nol emoji sebagai ikon UI, nol nested interactive elements, dukungan penuh `Escape` & `Cmd/Ctrl+F`.
  - Invariant 3: Lolos `node --check`, `impeccable detect --json` (`[]`), dan verifikasi live CDP di `1440px`, `768px`, `390px` mencakup 5 skenario verifikasi proposal.

---

## 3. Phase Milestones

- [x] **Phase 1**: Inspeksi skill & pembaruan `PLAN.md` / `TASK.md`
- [x] **Phase 2**: Buat `js/archiveData.js`, lengkapi ikon di `js/surveyData.js`, dan perbarui `styles/tokens.css`
- [x] **Phase 3**: Implementasikan `Sidebar`, `TopBar`, `RepositoryView`, `UploadModal`, `SurveyView`, `AdminViews`, `js/app.js`, dan `index.html`
- [x] **Phase 4**: Audit `impeccable detect --json` & verifikasi live CDP seluruh 4 view, 3 viewport, dan 5 skenario verifikasi proposal
