/**
 * GDGoC Archive Telkom University — Dataset A (12 Documents), RBAC, KPIs & Anti-Duplicate Utilities
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};

(function (App) {
  "use strict";

  App.INITIAL_ARCHIVE_DOCS = [
    {
      id: "doc-01",
      title: "Hackathon Kampus AI Innovation 2027",
      version: "v1.0",
      standardFilename: "2026-2027_Technical_Proposal_HackathonKampusAIInnovation2027.pdf",
      category: "Proposal",
      division: "Technical",
      period: "2026/2027",
      uploader: "Fadhil (Lead Tech)",
      sizeMB: 4.8,
      eventDate: "2026-11-15",
      uploadDate: "2026-11-18",
      status: "Terverifikasi",
      isPinned: true
    },
    {
      id: "doc-02",
      title: "Brand Guidelines & Social Media Kit 2026",
      version: "v2.1",
      standardFilename: "2026-2027_CreativeMedia_Kepanitiaan_BrandGuidelinesSocialMediaKit.pdf",
      category: "Kepanitiaan",
      division: "Creative & Media",
      period: "2026/2027",
      uploader: "Dimas (Lead Creative)",
      sizeMB: 12.8,
      eventDate: "2026-11-10",
      uploadDate: "2026-11-14",
      status: "Terverifikasi",
      isPinned: true
    },
    {
      id: "doc-03",
      title: "Permohonan Venue Auditorium TULT",
      version: "v1.0",
      standardFilename: "2026-2027_ExternalRelations_Surat_PermohonanVenueAuditoriumTULT.pdf",
      category: "Surat",
      division: "External Relations",
      period: "2026/2027",
      uploader: "Nabila (Secretary)",
      sizeMB: 1.2,
      eventDate: "2026-11-12",
      uploadDate: "2026-11-13",
      status: "Terverifikasi",
      isPinned: false
    },
    {
      id: "doc-04",
      title: "Grand Launching GDGoC Telkom University 2026",
      version: "v1.0",
      standardFilename: "2026-2027_CoreTeam_Proposal_GrandLaunchingGDGoCTelU2026.pdf",
      category: "Proposal",
      division: "Core Team",
      period: "2026/2027",
      uploader: "Raihan (Lead GDGoC)",
      sizeMB: 5.1,
      eventDate: "2026-10-25",
      uploadDate: "2026-10-28",
      status: "Terverifikasi",
      isPinned: true
    },
    {
      id: "doc-05",
      title: "Frontend Web Study Jam Week 1 Modern Tailwind",
      version: "v1.0",
      standardFilename: "2026-2027_Technical_Materi_FrontendWebStudyJamWeek1.pdf",
      category: "Materi",
      division: "Technical",
      period: "2026/2027",
      uploader: "Fadhil (Lead Tech)",
      sizeMB: 3.4,
      eventDate: "2026-11-20",
      uploadDate: "2026-11-22",
      status: "Terverifikasi",
      isPinned: false
    },
    {
      id: "doc-06",
      title: "LPJ Welcoming Party & Onboarding Member 2026",
      version: "v0.9",
      standardFilename: "2026-2027_EventOps_LPJ_WelcomingPartyOnboarding2026.docx",
      category: "LPJ",
      division: "Event & Ops",
      period: "2026/2027",
      uploader: "Alya (Secretary)",
      sizeMB: 2.9,
      eventDate: "2026-11-05",
      uploadDate: "2026-11-16",
      status: "Menunggu Review",
      isPinned: false
    },
    {
      id: "doc-07",
      title: "SK Susunan Kepanitiaan DevFest Campus 2025",
      version: "v1.0",
      standardFilename: "2025-2026_CoreTeam_Kepanitiaan_SKDevFestCampus2025.pdf",
      category: "Kepanitiaan",
      division: "Core Team",
      period: "2025/2026",
      uploader: "Nabila (Secretary)",
      sizeMB: 1.6,
      eventDate: "2025-11-02",
      uploadDate: "2025-11-05",
      status: "Arsip Terkunci",
      isPinned: false
    },
    {
      id: "doc-08",
      title: "LPJ Akhir Kepengurusan GDGoC Tel-U 2025/2026",
      version: "v2.0",
      standardFilename: "2025-2026_CoreTeam_LPJ_LPJAkhirKepengurusan2025-2026.pdf",
      category: "LPJ",
      division: "Core Team",
      period: "2025/2026",
      uploader: "Nabila (Secretary)",
      sizeMB: 8.4,
      eventDate: "2026-06-15",
      uploadDate: "2026-06-20",
      status: "Arsip Terkunci",
      isPinned: true
    },
    {
      id: "doc-09",
      title: "Surat Kerja Sama Sponsorship Cloud Partner 2025",
      version: "v1.0",
      standardFilename: "2025-2026_ExternalRelations_Surat_SponsorshipCloudPartner2025.pdf",
      category: "Surat",
      division: "External Relations",
      period: "2025/2026",
      uploader: "Haris (External)",
      sizeMB: 1.1,
      eventDate: "2025-10-10",
      uploadDate: "2025-10-12",
      status: "Arsip Terkunci",
      isPinned: false
    },
    {
      id: "doc-10",
      title: "Modul Android Kotlin Compose Study Jam 2025",
      version: "v1.2",
      standardFilename: "2025-2026_Technical_Materi_AndroidKotlinCompose2025.pdf",
      category: "Materi",
      division: "Technical",
      period: "2025/2026",
      uploader: "Ridho (Tech Mentor)",
      sizeMB: 6.2,
      eventDate: "2025-12-01",
      uploadDate: "2025-12-04",
      status: "Arsip Terkunci",
      isPinned: false
    },
    {
      id: "doc-11",
      title: "Surat Peminjaman Ruang Multimedia Gedung Bangkit",
      version: "v1.0",
      standardFilename: "2025-2026_EventOps_Surat_PeminjamanRuangBangkit.pdf",
      category: "Surat",
      division: "Event & Ops",
      period: "2025/2026",
      uploader: "Alya (Secretary)",
      sizeMB: 0.9,
      eventDate: "2026-02-18",
      uploadDate: "2026-02-20",
      status: "Arsip Terkunci",
      isPinned: false
    },
    {
      id: "doc-12",
      title: "LPJ Solution Challenge Info Session 2024",
      version: "v1.0",
      standardFilename: "2024-2025_EventOps_LPJ_SolutionChallengeInfoSession2024.pdf",
      category: "LPJ",
      division: "Event & Ops",
      period: "2024/2025",
      uploader: "Demisioner Admin",
      sizeMB: 4.3,
      eventDate: "2025-01-20",
      uploadDate: "2025-01-25",
      status: "Arsip Terkunci",
      isPinned: false
    }
  ];

  App.ROLES_CONFIG = {
    secretary: {
      id: "secretary",
      label: "Secretary / Treasurer",
      shortLabel: "Sec/Tres",
      subtitle: "Admin Pengarsipan",
      defaultUploader: "Nabila (Secretary)",
      initials: "ST",
      accent: "#1A73E8",
      pillBg: "#E8F0FE",
      pillText: "#174EA6",
      ownDivision: null,
      canAdmin: true,
      canLockPeriod: true,
      canDeleteAny: true,
      canUpload: true,
      description: "Full CRUD, kunci periode (Read-Only), kelola hak akses & backup sistem."
    },
    head: {
      id: "head",
      label: "Head / Co-Head of Division",
      shortLabel: "Head Div",
      subtitle: "Pengelola Divisi",
      defaultUploader: "Fadhil (Lead Tech)",
      initials: "HD",
      accent: "#1E8E3E",
      pillBg: "#E6F4EA",
      pillText: "#137333",
      ownDivision: "Technical",
      canAdmin: false,
      canLockPeriod: false,
      canDeleteAny: false,
      canUpload: true,
      description: "Unggah, kelola & hapus dokumen divisi Technical, lihat & unduh semua arsip."
    },
    core: {
      id: "core",
      label: "Core Team / Staff",
      shortLabel: "Core Team",
      subtitle: "Anggota Divisi",
      defaultUploader: "Raka (Core Team)",
      initials: "CT",
      accent: "#F9AB00",
      pillBg: "#FEF7E0",
      pillText: "#7A4F01",
      ownDivision: "Core Team",
      canAdmin: false,
      canLockPeriod: false,
      canDeleteAny: false,
      canUpload: true,
      description: "Lihat, cari, unduh arsip, & unggah draft. Hapus dokumen & menu Admin dinonaktifkan."
    }
  };

  App.DIVISIONS = [
    "Core Team",
    "Technical",
    "Creative & Media",
    "Event & Ops",
    "External Relations"
  ];

  App.CATEGORIES = [
    { id: "Proposal", label: "Proposal Kegiatan", short: "Proposal", color: "#1A73E8", bg: "#E8F0FE", text: "#174EA6", cover: "assets/covers/google-blue-mesh.svg" },
    { id: "Surat", label: "Surat & Perizinan", short: "Surat", color: "#F9AB00", bg: "#FEF7E0", text: "#7A4F01", cover: "assets/covers/google-yellow-grid.svg" },
    { id: "LPJ", label: "Laporan (LPJ)", short: "LPJ", color: "#1E8E3E", bg: "#E6F4EA", text: "#137333", cover: "assets/covers/google-green-mesh.svg" },
    { id: "Materi", label: "Materi & Modul", short: "Materi", color: "#4285F4", bg: "#E8F0FE", text: "#174EA6", cover: "assets/covers/google-amber-wave.svg" },
    { id: "Kepanitiaan", label: "Kepanitiaan & SK", short: "Kepanitiaan", color: "#D93025", bg: "#FCE8E6", text: "#A50E0E", cover: "assets/covers/google-red-grid.svg" }
  ];

  App.PERIODS = ["2026/2027", "2025/2026", "2024/2025"];

  App.DEFAULT_PERIOD_LOCKS = {
    "2026/2027": false,
    "2025/2026": true,
    "2024/2025": true
  };

  App.PROPOSAL_KPIS = [
    {
      id: "kpi-1",
      code: "KPI 1",
      title: "Arsip Terpusat",
      baseline: "Belum terukur (5/12 terpisah, 3/12 chat)",
      targetM6: "95%",
      targetM12: "98%",
      bodyColor: "#E8F0FE",
      tabColor: "#D2E3FC",
      accentColor: "#1A73E8",
      inkColor: "#174EA6"
    },
    {
      id: "kpi-2",
      code: "KPI 2",
      title: "Waktu Temu Balik",
      baseline: "5–30 mnt / gagal (41.7%)",
      targetM6: "< 2 menit",
      targetM12: "< 2 menit",
      bodyColor: "#FCE8E6",
      tabColor: "#FAD2CF",
      accentColor: "#D93025",
      inkColor: "#A50E0E"
    },
    {
      id: "kpi-3",
      code: "KPI 3",
      title: "Ketepatan Unggah",
      baseline: "Belum terukur (<= H+7)",
      targetM6: "90%",
      targetM12: "95%",
      bodyColor: "#FEF7E0",
      tabColor: "#FEEFC3",
      accentColor: "#F9AB00",
      inkColor: "#7A4F01"
    },
    {
      id: "kpi-4",
      code: "KPI 4",
      title: "Penurunan File Ganda",
      baseline: "Risiko duplikasi GDrive",
      targetM6: "Turun >= 80%",
      targetM12: "Turun >= 95%",
      bodyColor: "#E6F4EA",
      tabColor: "#CEEAD6",
      accentColor: "#1E8E3E",
      inkColor: "#137333"
    }
  ];

  App.ROADMAP_PHASES = [
    { period: "Bulan 1–2", title: "Pemetaan & Baseline KPI", desc: "Inventarisasi arsip & finalisasi taksonomi folder", color: "#1A73E8", bg: "#E8F0FE", status: "Selesai" },
    { period: "Bulan 3–4", title: "Pengembangan & Uji Coba", desc: "Bangun sistem web, naming otomatis & anti-duplikat", color: "#4285F4", bg: "#E8F0FE", status: "Berjalan" },
    { period: "Bulan 5–6", title: "Migrasi & Sosialisasi", desc: "Migrasi arsip aktif & pelatihan pengurus divisi", color: "#F9AB00", bg: "#FEF7E0", status: "Berikutnya" },
    { period: "Bulan 7–12", title: "Penerapan Penuh & Monitoring", desc: "Audit H+7, evaluasi KPI 1–4 & backup berkala", color: "#1E8E3E", bg: "#E6F4EA", status: "Terjadwal" },
    { period: "Bulan 13–18", title: "Serah Terima & Lock Read-Only", desc: "Kunci periode lama & transisi kepengurusan baru", color: "#D93025", bg: "#FCE8E6", status: "Terjadwal" }
  ];

  App.INITIAL_BACKUP_LOGS = [
    { id: "bk-1", timestamp: "02/12/2026 08:00 WIB", type: "Otomatis", period: "Semua Periode", docsCount: 12, status: "Sukses", actor: "Google Drive Sync Daemon" },
    { id: "bk-2", timestamp: "25/11/2026 23:00 WIB", type: "Otomatis", period: "2026/2027", docsCount: 6, status: "Sukses", actor: "Google Drive Sync Daemon" },
    { id: "bk-3", timestamp: "18/11/2026 21:15 WIB", type: "Manual", period: "2025/2026", docsCount: 5, status: "Sukses", actor: "Nabila (Secretary)" }
  ];

  App.RBAC_MATRIX = [
    { role: "Secretary / Treasurer", badgeBg: "#E8F0FE", badgeText: "#174EA6", upload: "Semua divisi", edit: "Penuh", del: "Penuh", lock: "Ya", backup: "Ya" },
    { role: "Head / Co-Head of Division", badgeBg: "#E6F4EA", badgeText: "#137333", upload: "Divisi sendiri", edit: "Divisi sendiri", del: "Divisi sendiri", lock: "Tidak", backup: "Tidak" },
    { role: "Core Team / Staff", badgeBg: "#FEF7E0", badgeText: "#7A4F01", upload: "Draft / Umum", edit: "Tidak", del: "Tidak", lock: "Tidak", backup: "Tidak" }
  ];

  App.getCategoryMeta = function getCategoryMeta(categoryId) {
    return App.CATEGORIES.find((c) => c.id === categoryId) || App.CATEGORIES[0];
  };

  App.toCamelCase = function toCamelCase(text) {
    return String(text || "")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
  };

  App.generateStandardFilename = function generateStandardFilename(period, division, category, title, ext = "pdf") {
    const cleanPeriod = (period || "2026/2027").replace("/", "-");
    const cleanDiv = App.toCamelCase(division || "CoreTeam");
    const cleanCat = App.toCamelCase(category || "Proposal");
    const cleanTitle = App.toCamelCase(title || "NamaDokumen");
    const cleanExt = String(ext || "pdf").replace(/^\./, "").toLowerCase();
    return `${cleanPeriod}_${cleanDiv}_${cleanCat}_${cleanTitle}.${cleanExt}`;
  };

  App.computeTimeliness = function computeTimeliness(eventDateStr, uploadDateStr) {
    if (!eventDateStr || !uploadDateStr) {
      return { daysDelta: 0, onTime: true, label: "Tepat Waktu (H+0)" };
    }
    const ev = new Date(`${eventDateStr}T00:00:00`);
    const up = new Date(`${uploadDateStr}T00:00:00`);
    if (Number.isNaN(ev.getTime()) || Number.isNaN(up.getTime())) {
      return { daysDelta: 0, onTime: true, label: "Tepat Waktu" };
    }
    const delta = Math.round((up.getTime() - ev.getTime()) / (1000 * 60 * 60 * 24));
    const clamped = Math.max(delta, 0);
    if (delta <= 7) {
      return { daysDelta: clamped, onTime: true, label: `Tepat Waktu (H+${clamped} <= H+7)` };
    }
    return { daysDelta: delta, onTime: false, label: `Terlambat (H+${delta} > H+7)` };
  };

  function normalizeTitleTokens(title) {
    return String(title || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2);
  }

  App.findDuplicateDoc = function findDuplicateDoc(docs, candidate) {
    const candFilename = candidate.standardFilename.toLowerCase();
    const candTitle = candidate.title.trim().toLowerCase();
    const candTokens = normalizeTitleTokens(candidate.title);

    return docs.find((doc) => {
      if (doc.period !== candidate.period) return false;
      if (doc.standardFilename.toLowerCase() === candFilename) return true;
      if (doc.division === candidate.division && doc.category === candidate.category) {
        if (doc.title.trim().toLowerCase() === candTitle) return true;
        const docTokens = normalizeTitleTokens(doc.title);
        if (candTokens.length >= 2 && docTokens.length >= 2) {
          const overlap = candTokens.filter((t) => docTokens.includes(t)).length;
          const ratio = overlap / Math.max(candTokens.length, docTokens.length);
          if (ratio >= 0.65) return true;
        }
      }
      return false;
    });
  };

  App.incrementVersion = function incrementVersion(versionStr) {
    const match = String(versionStr || "v1.0").match(/v?(\d+)\.(\d+)/i);
    if (!match) return "v1.1";
    const major = Number(match[1]);
    const minor = Number(match[2]) + 1;
    return `v${major}.${minor}`;
  };

  App.canDeleteDocument = function canDeleteDocument(doc, roleId, periodLocks) {
    if (periodLocks[doc.period]) return false;
    if (roleId === "secretary") return true;
    if (roleId === "head") return doc.division === App.ROLES_CONFIG.head.ownDivision;
    return false;
  };

  App.getInitials = function getInitials(name) {
    const words = String(name || "GD").replace(/\(.*?\)/g, "").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "GD";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  };
})(window.GDGoCSurvey);
