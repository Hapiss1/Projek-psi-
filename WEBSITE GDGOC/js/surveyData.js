/**
 * GDGoC Telkom University Archiving Survey — Exact 12-Row Dataset & Dynamic Analytics Engine
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};

(function (App) {
  "use strict";

  App.escapeHtml = function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  App.SURVEY_RESPONSES = [
    {
      id: 1,
      timestamp: "17/11/2026 19:36:00",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Head / Co-Head of Division (Ketua / Wakil Divisi)",
      roleShort: "Head / Co-Head",
      involvedInArchiving: "Ya",
      experiencedDifficulty: "Ya, pernah",
      difficulties: ["Tidak pernah"],
      storageLocations: [
        "Google Drive bersama (Shared Drive)",
        "Folder kepanitiaan masing-masing secara terpisah"
      ],
      searchTime: "< 5 menit",
      interestScore: 3,
      neededFeatures: ["Backup data otomatis"],
      suggestion: "-"
    },
    {
      id: 2,
      timestamp: "17/11/2026 19:36:33",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Head / Co-Head of Division (Ketua / Wakil Divisi)",
      roleShort: "Head / Co-Head",
      involvedInArchiving: "Ya",
      experiencedDifficulty: "Ya, pernah",
      difficulties: [
        "Dokumen sulit ditemukan",
        "Tidak ada standar pengarsipan yang jelas"
      ],
      storageLocations: ["Google Drive bersama (Shared Drive)"],
      searchTime: "5–15 menit",
      interestScore: 4,
      neededFeatures: [
        "Penyimpanan terpusat",
        "Pencarian dokumen",
        "Kategorisasi dokumen",
        "Pengaturan hak akses",
        "Backup data otomatis",
        "Pengelolaan antar periode"
      ],
      suggestion: "tidak"
    },
    {
      id: 3,
      timestamp: "17/11/2026 19:38:25",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Tidak",
      difficulties: ["Tidak pernah"],
      storageLocations: ["Tidak tahu / tidak terpusat"],
      searchTime: "Tidak pernah berhasil menemukan dokumen yang dicari",
      interestScore: 4,
      neededFeatures: [
        "Penyimpanan terpusat",
        "Pencarian dokumen",
        "Kategorisasi dokumen",
        "Pengelolaan antar periode"
      ],
      suggestion: "-"
    },
    {
      id: 4,
      timestamp: "17/11/2026 19:47:46",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Tidak",
      difficulties: ["Tidak pernah"],
      storageLocations: ["-"],
      searchTime: "< 5 menit",
      interestScore: 5,
      neededFeatures: [
        "Penyimpanan terpusat",
        "Pencarian dokumen",
        "Kategorisasi dokumen",
        "Pengaturan hak akses",
        "Backup data otomatis",
        "Pengelolaan antar periode"
      ],
      suggestion: "-"
    },
    {
      id: 5,
      timestamp: "17/11/2026 19:52:56",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Tidak",
      difficulties: ["Tidak pernah"],
      storageLocations: [
        "Google Drive bersama (Shared Drive)",
        "Grup chat (WhatsApp, LINE, Telegram, dll.)",
        "Folder kepanitiaan masing-masing secara terpisah"
      ],
      searchTime: "< 5 menit",
      interestScore: 5,
      neededFeatures: [
        "Penyimpanan terpusat",
        "Pencarian dokumen",
        "Kategorisasi dokumen",
        "Pengaturan hak akses",
        "Backup data otomatis",
        "Pengelolaan antar periode"
      ],
      suggestion:
        "jujur jangan sampe double ke akses gitu loh, kadang di organisasi lain tu pernah kaya jadi double gitu ke simpen di gdrive nya"
    },
    {
      id: 6,
      timestamp: "17/11/2026 19:53:35",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Tidak",
      difficulties: ["Tidak pernah"],
      storageLocations: ["Tidak tahu / tidak terpusat"],
      searchTime: "Tidak pernah berhasil menemukan dokumen yang dicari",
      interestScore: 5,
      neededFeatures: ["Backup data otomatis", "Pengelolaan antar periode"],
      suggestion: ""
    },
    {
      id: 7,
      timestamp: "17/11/2026 19:57:26",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Ya",
      experiencedDifficulty: "Ya, pernah",
      difficulties: ["Kesulitan mendapat arsip periode sebelumnya"],
      storageLocations: ["Folder kepanitiaan masing-masing secara terpisah"],
      searchTime: "< 5 menit",
      interestScore: 5,
      neededFeatures: ["Pencarian dokumen", "Pengelolaan antar periode"],
      suggestion:
        "Semoga ada pengelolaan data yang terstruktur agar mudah di akses dan tidak bingung mencari refrensi"
    },
    {
      id: 8,
      timestamp: "17/11/2026 20:21:00",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Tidak",
      difficulties: ["Kesulitan mendapat arsip periode sebelumnya"],
      storageLocations: ["Google Drive bersama (Shared Drive)"],
      searchTime: "< 5 menit",
      interestScore: 4,
      neededFeatures: [
        "Penyimpanan terpusat",
        "Kategorisasi dokumen",
        "Backup data otomatis",
        "Pengelolaan antar periode"
      ],
      suggestion: "Semoga bisa untuk mengelola data antar periode secara mudah"
    },
    {
      id: 9,
      timestamp: "17/11/2026 20:25:18",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Ya",
      experiencedDifficulty: "Tidak",
      difficulties: ["Tidak pernah"],
      storageLocations: [
        "Google Drive bersama (Shared Drive)",
        "Grup chat (WhatsApp, LINE, Telegram, dll.)",
        "Folder kepanitiaan masing-masing secara terpisah"
      ],
      searchTime: "< 5 menit",
      interestScore: 5,
      neededFeatures: ["Penyimpanan terpusat", "Pencarian dokumen"],
      suggestion: "Membuat sistem yang mencakup semua kebutuhan dokumen organisasi"
    },
    {
      id: 10,
      timestamp: "18/11/2026 0:21:56",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Secretary / Treasurer (Sekretaris / Bendahara)",
      roleShort: "Secretary / Treasurer",
      involvedInArchiving: "Ya",
      experiencedDifficulty: "Ya, pernah",
      difficulties: [
        "Kesulitan mendapat arsip periode sebelumnya",
        "Tidak ada standar pengarsipan yang jelas"
      ],
      storageLocations: [
        "Google Drive bersama (Shared Drive)",
        "Laptop/perangkat pribadi pengurus",
        "Grup chat (WhatsApp, LINE, Telegram, dll.)",
        "Folder kepanitiaan masing-masing secara terpisah"
      ],
      searchTime: "5–15 menit",
      interestScore: 5,
      neededFeatures: [
        "Pencarian dokumen",
        "Kategorisasi dokumen",
        "Pengelolaan antar periode"
      ],
      suggestion: ""
    },
    {
      id: 11,
      timestamp: "18/11/2026 1:01:54",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Secretary / Treasurer (Sekretaris / Bendahara)",
      roleShort: "Secretary / Treasurer",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Ya, pernah",
      difficulties: [
        "Dokumen sulit ditemukan",
        "Kesulitan mendapat arsip periode sebelumnya"
      ],
      storageLocations: ["Google Drive bersama (Shared Drive)"],
      searchTime: "< 5 menit",
      interestScore: 5,
      neededFeatures: ["Penyimpanan terpusat", "Kategorisasi dokumen"],
      suggestion: ""
    },
    {
      id: 12,
      timestamp: "18/11/2026 11:43:47",
      isActiveMember: true,
      period: "Periode Saat Ini",
      role: "Core Team / Staff (Anggota Divisi)",
      roleShort: "Core Team / Staff",
      involvedInArchiving: "Tidak",
      experiencedDifficulty: "Tidak",
      difficulties: ["Tidak pernah"],
      storageLocations: ["-"],
      searchTime: "15–30 menit",
      interestScore: 5,
      neededFeatures: [
        "Penyimpanan terpusat",
        "Pencarian dokumen",
        "Kategorisasi dokumen",
        "Backup data otomatis",
        "Pengelolaan antar periode"
      ],
      suggestion: "-"
    }
  ];

  App.isSubstantiveSuggestion = function isSubstantiveSuggestion(text) {
    const clean = String(text || "").trim().toLowerCase();
    return clean !== "" && clean !== "-" && clean !== "tidak" && clean !== "tidak ada";
  };

  App.pct = function pct(count, total) {
    if (!total) return 0;
    return Number(((count / total) * 100).toFixed(1));
  };

  App.computeSurveyMetrics = function computeSurveyMetrics(rows) {
    const total = rows.length;
    const activeCount = rows.filter((r) => r.isActiveMember).length;

    /* 1. Role Distribution */
    const roleOrder = [
      { key: "Core Team / Staff", label: "Core Team / Staff", color: "#1A73E8", bg: "#E8F0FE", text: "#174EA6" },
      { key: "Head / Co-Head", label: "Head / Co-Head", color: "#34A853", bg: "#E6F4EA", text: "#137333" },
      { key: "Secretary / Treasurer", label: "Secretary / Treasurer", color: "#FBBC04", bg: "#FEF7E0", text: "#7A4F01" },
      { key: "Lead / Co-Lead", label: "Lead / Co-Lead", color: "#EA4335", bg: "#FCE8E6", text: "#A50E0E" }
    ];
    const roles = roleOrder.map((item) => {
      const count = rows.filter((r) => r.roleShort === item.key).length;
      return { ...item, count, pct: App.pct(count, total) };
    });

    /* 2. Involvement vs Difficulty */
    const involvedYes = rows.filter((r) => r.involvedInArchiving === "Ya").length;
    const involvedNo = rows.filter((r) => r.involvedInArchiving === "Tidak").length;
    const diffYes = rows.filter((r) => r.experiencedDifficulty === "Ya, pernah").length;
    const diffNo = rows.filter((r) => r.experiencedDifficulty === "Tidak").length;

    /* 3. Top Archiving Difficulties (multi-select) */
    const difficultyDefs = [
      { key: "Kesulitan mendapat arsip periode sebelumnya", label: "Kesulitan arsip periode sebelumnya", color: "#D93025" },
      { key: "Dokumen sulit ditemukan", label: "Dokumen sulit ditemukan", color: "#EA4335" },
      { key: "Tidak ada standar pengarsipan yang jelas", label: "Tidak ada standar pengarsipan", color: "#F28B82" },
      { key: "Tidak pernah", label: "Tidak pernah / lainnya", color: "#9AA0A6" }
    ];
    const difficulties = difficultyDefs
      .map((item) => {
        const count = rows.filter((r) => r.difficulties.includes(item.key)).length;
        return { ...item, count, pct: App.pct(count, total) };
      })
      .sort((a, b) => {
        if (a.key === "Tidak pernah") return 1;
        if (b.key === "Tidak pernah") return -1;
        return b.count - a.count;
      });

    /* 4. Current Storage Locations (multi-select) */
    const storageDefs = [
      { key: "Google Drive bersama (Shared Drive)", label: "Shared Drive (GDrive)", color: "#1A73E8" },
      { key: "Folder kepanitiaan masing-masing secara terpisah", label: "Folder kepanitiaan terpisah", color: "#F9AB00" },
      { key: "Grup chat (WhatsApp, LINE, Telegram, dll.)", label: "Grup chat (WA/LINE/Telegram)", color: "#4285F4" },
      { key: "Tidak tahu / tidak terpusat", label: "Tidak tahu / tidak terpusat", color: "#EA4335" },
      { key: "-", label: "Kosong / -", color: "#9AA0A6" },
      { key: "Laptop/perangkat pribadi pengurus", label: "Laptop pribadi pengurus", color: "#FBBC04" }
    ];
    const storage = storageDefs
      .map((item) => {
        const count = rows.filter((r) => r.storageLocations.includes(item.key)).length;
        return { ...item, count, pct: App.pct(count, total) };
      })
      .sort((a, b) => b.count - a.count);

    /* 5. Retrieval / Search Time */
    const timeDefs = [
      { key: "< 5 menit", label: "< 5 menit", color: "#1E8E3E" },
      { key: "5–15 menit", label: "5–15 menit", color: "#1A73E8" },
      { key: "Tidak pernah berhasil menemukan dokumen yang dicari", label: "Gagal temukan dokumen", color: "#D93025" },
      { key: "15–30 menit", label: "15–30 menit", color: "#F9AB00" },
      { key: "> 30 menit", label: "> 30 menit", color: "#9AA0A6" }
    ];
    const searchTimes = timeDefs.map((item) => {
      const count = rows.filter((r) => r.searchTime === item.key).length;
      return { ...item, count, pct: App.pct(count, total) };
    });

    /* 6. Interest Score & Top Requested Features */
    const scoreSum = rows.reduce((acc, r) => acc + r.interestScore, 0);
    const avgInterest = total ? (scoreSum / total).toFixed(2) : "0.00";
    const highInterestCount = rows.filter((r) => r.interestScore >= 4).length;
    const highInterestPct = App.pct(highInterestCount, total);

    const interestScale = [5, 4, 3, 2, 1].map((score) => {
      const count = rows.filter((r) => r.interestScore === score).length;
      const color = score === 5 ? "#1E8E3E" : score === 4 ? "#34A853" : score === 3 ? "#FBBC04" : "#DADCE0";
      return { score, count, pct: App.pct(count, total), color };
    });

    const featureDefs = [
      { key: "Pengelolaan antar periode", color: "#1E8E3E" },
      { key: "Penyimpanan terpusat", color: "#1A73E8" },
      { key: "Pencarian dokumen", color: "#4285F4" },
      { key: "Kategorisasi dokumen", color: "#34A853" },
      { key: "Backup data otomatis", color: "#F9AB00" },
      { key: "Pengaturan hak akses", color: "#5F6368" }
    ];
    const features = featureDefs
      .map((item) => {
        const count = rows.filter((r) => r.neededFeatures.includes(item.key)).length;
        return { label: item.key, color: item.color, count, pct: App.pct(count, total) };
      })
      .sort((a, b) => b.count - a.count);

    const sharedDriveCount = rows.filter((r) =>
      r.storageLocations.includes("Google Drive bersama (Shared Drive)")
    ).length;
    const failedFindCount = rows.filter(
      (r) => r.searchTime === "Tidak pernah berhasil menemukan dokumen yang dicari"
    ).length;
    const prevPeriodDiffCount = rows.filter((r) =>
      r.difficulties.includes("Kesulitan mendapat arsip periode sebelumnya")
    ).length;

    return {
      total,
      activeCount,
      activePct: App.pct(activeCount, total),
      roles,
      involved: {
        yes: involvedYes,
        yesPct: App.pct(involvedYes, total),
        no: involvedNo,
        noPct: App.pct(involvedNo, total)
      },
      difficultyToggle: {
        yes: diffYes,
        yesPct: App.pct(diffYes, total),
        no: diffNo,
        noPct: App.pct(diffNo, total)
      },
      difficulties,
      storage,
      searchTimes,
      avgInterest,
      highInterestCount,
      highInterestPct,
      interestScale,
      features,
      highlights: {
        sharedDrivePct: App.pct(sharedDriveCount, total),
        failedFindPct: App.pct(failedFindCount, total),
        prevPeriodDiffPct: App.pct(prevPeriodDiffCount, total),
        interPeriodFeaturePct: App.pct(
          rows.filter((r) => r.neededFeatures.includes("Pengelolaan antar periode")).length,
          total
        )
      },
      substantiveSuggestions: rows.filter((r) => App.isSubstantiveSuggestion(r.suggestion))
    };
  };

  App.NAV_ITEMS = [
    { id: "overview", label: "Overview", icon: "overview", target: "topAnchor" },
    { id: "demografi", label: "Demografi & Peran", icon: "demografi", target: "card-roles" },
    { id: "kendala", label: "Kendala Pengarsipan", icon: "kendala", target: "card-difficulties" },
    { id: "storage", label: "Penyimpanan & Waktu", icon: "storage", target: "card-storage" },
    { id: "fitur", label: "Prioritas Fitur", icon: "fitur", target: "card-interest" },
    { id: "responden", label: "Saran & Data Responden", icon: "responden", target: "section-voice" }
  ];

  App.PINNED_INSIGHTS = [
    {
      id: "pin-interperiod",
      title: "75% Butuh Antar Periode",
      target: "card-interest",
      badgeBg: "#E6F4EA",
      badgeColor: "#1E8E3E",
      badgeLabel: "75"
    },
    {
      id: "pin-interest",
      title: "Skor Minat 4.58 / 5.0",
      target: "card-interest",
      badgeBg: "#E8F0FE",
      badgeColor: "#1A73E8",
      badgeLabel: "4.6"
    },
    {
      id: "pin-access",
      title: "41.7% Kesulitan Akses",
      target: "card-involvement",
      badgeBg: "#FCE8E6",
      badgeColor: "#D93025",
      badgeLabel: "42"
    },
    {
      id: "pin-antidup",
      title: "Anti Duplikasi GDrive",
      target: "section-voice",
      badgeBg: "#FEF7E0",
      badgeColor: "#7A4F01",
      badgeLabel: "GD"
    }
  ];

  App.ICONS = {
    gdgocBrand: `<svg class="w-8 h-8" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#F0F4F9"/>
      <path d="M15 11.5L7.5 20L15 28.5" stroke="#4285F4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M15 11.5L11.2 15.8" stroke="#EA4335" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M25 11.5L32.5 20L25 28.5" stroke="#34A853" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M25 28.5L28.8 24.2" stroke="#FBBC04" stroke-width="3.6" stroke-linecap="round"/>
    </svg>`,
    sidebarToggle: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3"/>
      <line x1="9" y1="4" x2="9" y2="20"/>
      <polyline points="15 9 12.5 12 15 15"/>
    </svg>`,
    overview: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>
    </svg>`,
    demografi: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="9" cy="8.5" r="3.2"/>
      <path d="M3.5 19c.6-3.1 2.8-4.8 5.5-4.8s4.9 1.7 5.5 4.8"/>
      <circle cx="16.5" cy="9.5" r="2.4"/>
      <path d="M16.5 14.5c2 0 3.6 1.2 4 3.5"/>
    </svg>`,
    kendala: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10.4 4.3L3.2 17a1.8 1.8 0 0 0 1.6 2.7h14.4a1.8 1.8 0 0 0 1.6-2.7L13.6 4.3a1.8 1.8 0 0 0-3.2 0z"/>
      <line x1="12" y1="9.5" x2="12" y2="13.5"/>
      <circle cx="12" cy="16.4" r="0.8" fill="currentColor" stroke="none"/>
    </svg>`,
    storage: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="7" ry="2.8"/>
      <path d="M5 6.5v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.5"/>
      <path d="M5 12v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V12"/>
    </svg>`,
    fitur: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3l2.4 5.2 5.6.7-4.1 3.9 1 5.6L12 15.7 7.1 18.4l1-5.6L4 8.9l5.6-.7L12 3z"/>
    </svg>`,
    responden: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2.5"/>
      <line x1="4" y1="9.5" x2="20" y2="9.5"/>
      <line x1="9.5" y1="9.5" x2="9.5" y2="20"/>
    </svg>`,
    users: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 5 18.5V20"/>
      <circle cx="11" cy="8.5" r="3.5"/>
      <path d="M19 8v6M16 11h6"/>
    </svg>`,
    search: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="6.8"/>
      <line x1="16.2" y1="16.2" x2="20" y2="20"/>
    </svg>`,
    chevronDown: `<svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="5.5 7.5 10 12 14.5 7.5"/>
    </svg>`,
    reset: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/>
      <polyline points="3 3 3 8 8 8"/>
    </svg>`,
    expand: `<svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="12.5 4 16 4 16 7.5"/>
      <line x1="11.5" y1="8.5" x2="16" y2="4"/>
      <polyline points="7.5 16 4 16 4 12.5"/>
      <line x1="8.5" y1="11.5" x2="4" y2="16"/>
    </svg>`,
    dotsVertical: `<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="8" cy="3.5" r="1.25"/>
      <circle cx="8" cy="8" r="1.25"/>
      <circle cx="8" cy="12.5" r="1.25"/>
    </svg>`,
    starFilled: `<svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="#FBBC04" aria-hidden="true">
      <path d="M10 2.2l2.35 4.76 5.25.76-3.8 3.7.9 5.23L10 14.18l-4.7 2.47.9-5.23-3.8-3.7 5.25-.76L10 2.2z"/>
    </svg>`,
    close: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18"/>
      <line x1="18" y1="6" x2="6" y2="18"/>
    </svg>`,
    menu: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7"/>
      <line x1="4" y1="12" x2="20" y2="12"/>
      <line x1="4" y1="17" x2="20" y2="17"/>
    </svg>`,
    check: `<svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="4.5 10.5 8.5 14.5 15.5 6.5"/>
    </svg>`,
    quote: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.5 7.5C6.8 8.7 5.5 10.9 5.5 13.5c0 2 1.4 3.5 3.3 3.5 1.7 0 3-1.3 3-3s-1.2-2.9-2.8-2.9c-.3 0-.6.05-.9.15.3-1.3 1.2-2.2 2.4-2.8L9.5 7.5zm8 0c-2.7 1.2-4 3.4-4 6 0 2 1.4 3.5 3.3 3.5 1.7 0 3-1.3 3-3s-1.2-2.9-2.8-2.9c-.3 0-.6.05-.9.15.3-1.3 1.2-2.2 2.4-2.8L17.5 7.5z"/>
    </svg>`,
    googlePlus: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4.5V12" stroke="#EA4335" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M12 12V19.5" stroke="#34A853" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M4.5 12H12" stroke="#FBBC04" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M12 12H19.5" stroke="#4285F4" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
    folder: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4.3l2 2.2h6.7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10z"/>
    </svg>`,
    chartBar: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="4" y1="20" x2="20" y2="20"/>
      <rect x="6" y="12" width="3" height="8" rx="0.8"/>
      <rect x="11" y="7" width="3" height="13" rx="0.8"/>
      <rect x="16" y="4" width="3" height="16" rx="0.8"/>
    </svg>`,
    history: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3.5 12a8.5 8.5 0 1 0 2.5-6.1L3.5 8.5"/>
      <polyline points="3.5 4 3.5 8.5 8 8.5"/>
      <polyline points="12 7.5 12 12 15 14"/>
    </svg>`,
    shield: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3.5l7 3v5.2c0 4.4-2.9 7.5-7 8.8-4.1-1.3-7-4.4-7-8.8V6.5l7-3z"/>
      <polyline points="9 12 11.2 14.2 15.5 9.8"/>
    </svg>`,
    cloudSync: `<svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 18h10.5a3.5 3.5 0 0 0 .6-6.95A5.5 5.5 0 0 0 7.4 9.2 4 4 0 0 0 7 18z"/>
      <polyline points="10 13.5 12 11.5 14 13.5"/>
      <line x1="12" y1="11.5" x2="12" y2="16"/>
    </svg>`,
    lock: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9.5" rx="2"/>
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>
    </svg>`,
    unlock: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9.5" rx="2"/>
      <path d="M8 11V7.5a4 4 0 0 1 7.6-1.7"/>
    </svg>`,
    grid: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/>
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/>
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/>
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>
    </svg>`,
    list: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <line x1="8" y1="6.5" x2="20" y2="6.5"/>
      <line x1="8" y1="12" x2="20" y2="12"/>
      <line x1="8" y1="17.5" x2="20" y2="17.5"/>
      <circle cx="4.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      <circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none"/>
      <circle cx="4.5" cy="17.5" r="1" fill="currentColor" stroke="none"/>
    </svg>`,
    eye: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/>
      <circle cx="12" cy="12" r="2.6"/>
    </svg>`,
    download: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 4v11"/>
      <polyline points="7.5 11.5 12 16 16.5 11.5"/>
      <path d="M5 19.5h14"/>
    </svg>`,
    link: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4L10.8 6.3"/>
      <path d="M14 10.5a4.5 4.5 0 0 0-6.4 0l-2.1 2.1a4.5 4.5 0 1 0 6.4 6.4l1.3-1.3"/>
    </svg>`,
    trash: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="4.5 6.5 19.5 6.5"/>
      <path d="M9 6.5V4.8A1.3 1.3 0 0 1 10.3 3.5h3.4A1.3 1.3 0 0 1 15 4.8v1.7"/>
      <path d="M6.5 6.5l.8 12.2a1.8 1.8 0 0 0 1.8 1.8h5.8a1.8 1.8 0 0 0 1.8-1.8l.8-12.2"/>
    </svg>`,
    starOutline: `<svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 2.5l2.25 4.56 5.03.73-3.64 3.55.86 5.01L10 14l-4.5 2.35.86-5.01-3.64-3.55 5.03-.73L10 2.5z"/>
    </svg>`,
    calendar: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/>
      <line x1="8" y1="3.5" x2="8" y2="7"/>
      <line x1="16" y1="3.5" x2="16" y2="7"/>
      <line x1="4" y1="10.5" x2="20" y2="10.5"/>
    </svg>`,
    fileDoc: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6.5 3.5h7.5l4.5 4.5v12a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6.5 3.5z"/>
      <polyline points="14 3.5 14 8 18.5 8"/>
      <line x1="8.5" y1="12.5" x2="15.5" y2="12.5"/>
      <line x1="8.5" y1="16" x2="13" y2="16"/>
    </svg>`,
    upload: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 16V5"/>
      <polyline points="7.5 9.5 12 5 16.5 9.5"/>
      <path d="M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1"/>
    </svg>`,
    alertTriangle: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10.4 4.3L3.2 17a1.8 1.8 0 0 0 1.6 2.7h14.4a1.8 1.8 0 0 0 1.6-2.7L13.6 4.3a1.8 1.8 0 0 0-3.2 0z"/>
      <line x1="12" y1="9.5" x2="12" y2="13.5"/>
      <circle cx="12" cy="16.4" r="0.8" fill="currentColor" stroke="none"/>
    </svg>`,
    checkCircle: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <polyline points="8.5 12.2 10.9 14.6 15.8 9.6"/>
    </svg>`
  };
})(window.GDGoCSurvey);
