# Active Task Board & Sprint Tracker — GDGoC Archive Telkom University

> **Current Objective**: Sistem terpadu GDGoC Archive Telkom University (Repositori Dokumen, Anti-Duplikat Upload, Analitik Survei & KPI, serta Panel Admin RBAC/Backup) selesai dibangun dan lulus seluruh verifikasi empiris.  
> **Status**: Completed & Verified  
> **Last Updated**: 2026-12-02

---

## 📌 Active Checklist

Legend:
- `[ ]` Pending
- `[/]` In Progress (`[CURRENT FOCUS]`)
- `[x]` Completed & Empirically Verified

### Sprint 1: Data Modules & Design Tokens
- [x] Perbarui `PLAN.md` dan `TASK.md` sesuai spesifikasi lengkap proposal *(Verified)*
- [x] Buat `js/archiveData.js` (Dataset A 12 dokumen, RBAC, KPI 1–4, Roadmap 12–18 bulan, standard filename, H+7, anti-duplikat) dan lengkapi ikon SVG di `js/surveyData.js` *(Verified)*

### Sprint 2: Core Shell & 4 Application Views
- [x] Perbarui `js/components/Sidebar.js` (+ FAB `+ Unggah Berkas`, nav utama, 5 kategori, Arsip Periode Lalu, Admin Khusus role-gated, Disematkan, widget Kapasitas Cloud) *(Verified)*
- [x] Perbarui `js/components/TopBar.js` (search pill `⌘ F`, Period Selector Aktif/Read-Only, RBAC Role Switcher) *(Verified)*
- [x] Buat `js/components/RepositoryView.js` (4 folder summary pastel, Read-Only banner, filter divisi, sort, Card Grid Floe & Table View, aksi dokumen sesuai RBAC) *(Verified)*
- [x] Buat `js/components/UploadModal.js` (validasi ketat field wajib, dropzone `.pdf/.docx/.xlsx`, preview nama standar monospace, deteksi anti-duplikasi & update versi, Preview Modal H+7, Delete Modal) *(Verified)*
- [x] Buat `js/components/SurveyView.js` (filter dinamis survei, 4 folder KPI Bab 5.1, 6 kartu visualisasi, Voice of Members, tabel 12 responden, peta jalan 12–18 bulan) *(Verified)*
- [x] Buat `js/components/AdminViews.js` (`Hak Akses & Matrix` + toggle lock periode & `Backup Otomatis` + log sync + ekspor JSON/CSV per periode) *(Verified)*
- [x] Rakit `js/app.js` dan `index.html`, bersihkan file tidak terpakai *(Verified)*

### Sprint 3: Verification & Quality Gate (5 Proposal Scenarios)
- [x] `node --check` seluruh 11 modul JS & `impeccable.cmd detect --json` — hasil `[]` (0 temuan) *(Verified)*
- [x] Verifikasi CDP di `1440px`, `768px`, `390px` (0 horizontal overflow, 0 broken images, 0 console/page errors) *(Verified)*
- [x] Uji 5 Skenario Proposal: (1) validasi form unggah kosong ditolak (5 pesan error inline), (2) anti-duplikasi & update versi `v1.0 → v1.1` tanpa file ganda, (3) periode terkunci `Read-Only` menonaktifkan unggah & hapus, (4) analitik survei 12 responden dinamis + 4 KPI & peta jalan 12–18 bulan, (5) simulasi RBAC 3 peran (`Secretary/Treasurer`, `Head/Co-Head`, `Core Team/Staff`) *(Verified)*

---

## 🚧 Blockers, Findings & Technical Notes

- **Verified Visual & Functional Checks**:
  - Perbaikan akhir mengatasi overlap badge `v1.0` pada kolom judul di Table View dan menata bar filter divisi menjadi baris wrap utuh agar `External Relations` tampil tanpa scrollbar horizontal.
  - Seluruh 11 modul JS, `impeccable detect --json`, serta 19 assertion CDP lulus tanpa error.
- **Blockers**: Tidak ada.

---

## 🎯 Next Immediate Steps

1. Buka `index.html` di browser untuk mencoba seluruh 4 view dan 5 skenario verifikasi proposal secara interaktif.
