/**
 * GDGoC Archive Telkom University — Unified Application State, RBAC, Validation & Event Controller
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};

(function (App) {
  "use strict";

  const STORAGE_KEY = "gdgoc_archive_unified_v1";
  const ALLOWED_EXTS = ["pdf", "docx", "xlsx"];

  function clone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.docs)) return null;
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  const saved = loadPersisted();

  function createDefaultUploadForm(roleId, periodLocks, selectedPeriod) {
    const roleCfg = App.ROLES_CONFIG[roleId] || App.ROLES_CONFIG.secretary;
    const unlockedPeriod =
      selectedPeriod !== "all" && !periodLocks[selectedPeriod]
        ? selectedPeriod
        : App.PERIODS.find((p) => !periodLocks[p]) || "2026/2027";
    return {
      fileName: "",
      fileExt: "pdf",
      sizeMB: 0,
      title: "",
      eventDate: "",
      period: unlockedPeriod,
      division: roleCfg.ownDivision || "",
      category: "",
      uploader: roleCfg.defaultUploader
    };
  }

  const state = {
    activeView: "repository", // repository | survey | admin-access | admin-backup
    activeRole: "secretary", // secretary | head | core
    sidebarCollapsed: false,
    mobileSidebarOpen: false,
    searchQuery: "",
    selectedPeriod: "2026/2027", // "2026/2027" | "2025/2026" | "2024/2025" | "all"
    selectedCategory: "all",
    selectedDivision: "all",
    repoSort: "newest",
    viewMode: "grid", // grid | table
    openPopover: null,

    docs: saved ? saved.docs : clone(App.INITIAL_ARCHIVE_DOCS),
    periodLocks: saved && saved.periodLocks ? saved.periodLocks : clone(App.DEFAULT_PERIOD_LOCKS),
    backupLogs: saved && Array.isArray(saved.backupLogs) ? saved.backupLogs : clone(App.INITIAL_BACKUP_LOGS),
    exportPeriod: "all",

    /* Upload & Anti-Duplicate */
    uploadModalOpen: false,
    uploadForm: createDefaultUploadForm("secretary", App.DEFAULT_PERIOD_LOCKS, "2026/2027"),
    uploadErrors: {},
    pendingDuplicate: null,

    /* Modals */
    previewDocId: null,
    pendingDeleteDocId: null,
    expandedCardId: null,
    inspectedRespondentId: null,

    /* Survey View State */
    surveyFilters: { role: "all", involved: "all", difficulty: "all" },
    showAllSuggestions: false,
    highlightedTarget: null
  };

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          docs: state.docs,
          periodLocks: state.periodLocks,
          backupLogs: state.backupLogs
        })
      );
    } catch (_err) {
      /* Ignore quota errors */
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("m3Toast");
    const msg = document.getElementById("m3ToastMessage");
    if (!el || !msg) return;
    msg.textContent = message;
    el.classList.remove("translate-y-4", "opacity-0", "pointer-events-none");
    el.classList.add("translate-y-0", "opacity-100");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("translate-y-4", "opacity-0", "pointer-events-none");
      el.classList.remove("translate-y-0", "opacity-100");
    }, 2800);
  }

  function getFilteredDocs() {
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = state.docs.filter((doc) => {
      if (state.selectedPeriod !== "all" && doc.period !== state.selectedPeriod) {
        return false;
      }
      if (state.selectedCategory !== "all" && doc.category !== state.selectedCategory) {
        return false;
      }
      if (state.selectedDivision !== "all" && doc.division !== state.selectedDivision) {
        return false;
      }
      if (q) {
        const hay = [
          doc.title,
          doc.standardFilename,
          doc.category,
          doc.division,
          doc.period,
          doc.uploader,
          doc.status,
          doc.version
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (state.repoSort === "nameAsc") return a.title.localeCompare(b.title);
      if (state.repoSort === "sizeDesc") return Number(b.sizeMB) - Number(a.sizeMB);
      return String(b.uploadDate).localeCompare(String(a.uploadDate));
    });
  }

  function getFilteredSurveyRows() {
    const q = state.searchQuery.trim().toLowerCase();
    return App.SURVEY_RESPONSES.filter((row) => {
      if (state.surveyFilters.role !== "all" && row.roleShort !== state.surveyFilters.role) {
        return false;
      }
      if (state.surveyFilters.involved !== "all" && row.involvedInArchiving !== state.surveyFilters.involved) {
        return false;
      }
      if (state.surveyFilters.difficulty !== "all" && row.experiencedDifficulty !== state.surveyFilters.difficulty) {
        return false;
      }
      if (q) {
        const hay = [
          `#${row.id}`,
          row.timestamp,
          row.role,
          row.roleShort,
          row.difficulties.join(" "),
          row.storageLocations.join(" "),
          row.searchTime,
          `skor ${row.interestScore}`,
          row.neededFeatures.join(" "),
          row.suggestion
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderSurveyDetailModals(surveyRows, metrics) {
    const { ICONS, escapeHtml, isSubstantiveSuggestion } = App;
    let html = "";

    if (state.expandedCardId) {
      const cardMeta = {
        "card-roles": { title: "Distribusi Jabatan", items: metrics.roles },
        "card-involvement": {
          title: "Keterlibatan vs Kesulitan",
          items: [
            { label: "Terlibat mengelola arsip (Ya)", count: metrics.involved.yes, pct: metrics.involved.yesPct, color: "#1A73E8" },
            { label: "Tidak terlibat mengelola arsip", count: metrics.involved.no, pct: metrics.involved.noPct, color: "#9AA0A6" },
            { label: "Pernah kesulitan akses (Ya)", count: metrics.difficultyToggle.yes, pct: metrics.difficultyToggle.yesPct, color: "#D93025" },
            { label: "Tidak pernah kesulitan", count: metrics.difficultyToggle.no, pct: metrics.difficultyToggle.noPct, color: "#34A853" }
          ]
        },
        "card-difficulties": { title: "Top Kendala Pengarsipan", items: metrics.difficulties },
        "card-storage": { title: "Lokasi Penyimpanan Saat Ini", items: metrics.storage },
        "card-searchtime": { title: "Waktu Pencarian Dokumen", items: metrics.searchTimes },
        "card-interest": { title: "Skor Minat & Prioritas Fitur", items: metrics.features }
      };
      const meta = cardMeta[state.expandedCardId];
      if (meta) {
        html += `
          <div data-action="close-modals" class="fixed inset-0 bg-[#1F1F1F]/35 z-50 flex items-center justify-center p-4">
            <div role="dialog" aria-modal="true" aria-labelledby="expandModalTitle" data-stop-propagation="true" class="bg-white rounded-[24px] border border-[#E0E3EB] shadow-2xl w-full max-w-xl max-h-[88vh] flex flex-col overflow-hidden">
              <div class="px-6 py-4 border-b border-[#E0E3EB] bg-[#F8FAFD] flex items-start justify-between gap-3">
                <div>
                  <span class="font-mono text-[11px] font-semibold text-[#1A73E8]">N = ${metrics.total} Responden Terfilter</span>
                  <h2 id="expandModalTitle" class="font-mono text-[17px] font-bold text-[#1F1F1F] mt-0.5">${escapeHtml(meta.title)}</h2>
                </div>
                <button type="button" data-action="close-modals" aria-label="Tutup modal detail" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#5F6368] hover:bg-[#E8F0FE]">${ICONS.close}</button>
              </div>
              <div class="p-6 overflow-y-auto space-y-3">
                ${meta.items
                  .map(
                    (it) => `
                      <div>
                        <div class="flex items-center justify-between text-[13px] mb-1">
                          <span class="font-medium text-[#1F1F1F]">${escapeHtml(it.label)}</span>
                          <span class="font-mono text-[12px] font-semibold tabular-nums">${it.count} (${it.pct}%)</span>
                        </div>
                        <div class="w-full h-2 rounded-full bg-[#F0F4F9] overflow-hidden">
                          <div class="h-full rounded-full" style="width:${it.pct}%; background-color:${escapeHtml(it.color)};"></div>
                        </div>
                      </div>
                    `
                  )
                  .join("")}
              </div>
              <div class="px-6 py-3.5 border-t border-[#E0E3EB] bg-[#F8FAFD] flex justify-end">
                <button type="button" data-action="close-modals" class="h-9 px-5 rounded-full bg-[#1A73E8] text-white text-[13px] font-semibold">Tutup</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    if (state.inspectedRespondentId) {
      const row = App.SURVEY_RESPONSES.find((r) => r.id === state.inspectedRespondentId);
      if (row) {
        html += `
          <div data-action="close-modals" class="fixed inset-0 bg-[#1F1F1F]/35 z-50 flex items-center justify-center p-4">
            <div role="dialog" aria-modal="true" aria-labelledby="respModalTitle" data-stop-propagation="true" class="bg-white rounded-[24px] border border-[#E0E3EB] shadow-2xl w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden">
              <div class="px-6 py-4 border-b border-[#E0E3EB] bg-[#F8FAFD] flex items-start justify-between gap-3">
                <div>
                  <span class="font-mono text-[11px] font-semibold text-[#1A73E8]">Responden #${String(row.id).padStart(2, "0")} • ${escapeHtml(row.timestamp)}</span>
                  <h2 id="respModalTitle" class="text-[16px] font-bold text-[#1F1F1F] mt-0.5">${escapeHtml(row.role)}</h2>
                </div>
                <button type="button" data-action="close-modals" aria-label="Tutup detail responden" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#5F6368] hover:bg-[#E8F0FE]">${ICONS.close}</button>
              </div>
              <div class="p-6 overflow-y-auto space-y-4 text-[13px]">
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-3 rounded-[12px] bg-[#F8FAFD] border border-[#E0E3EB]"><div class="text-[11px] text-[#5F6368]">Kelola Dokumen</div><div class="font-semibold mt-0.5">${escapeHtml(row.involvedInArchiving)}</div></div>
                  <div class="p-3 rounded-[12px] bg-[#F8FAFD] border border-[#E0E3EB]"><div class="text-[11px] text-[#5F6368]">Pernah Kesulitan</div><div class="font-semibold mt-0.5">${escapeHtml(row.experiencedDifficulty)}</div></div>
                  <div class="p-3 rounded-[12px] bg-[#F8FAFD] border border-[#E0E3EB]"><div class="text-[11px] text-[#5F6368]">Waktu Cari</div><div class="font-mono text-[12px] font-semibold mt-0.5">${escapeHtml(row.searchTime)}</div></div>
                  <div class="p-3 rounded-[12px] bg-[#E6F4EA] border border-[#CEEAD6]"><div class="text-[11px] text-[#137333]">Skor Minat</div><div class="font-mono text-[14px] font-bold text-[#137333] mt-0.5">${row.interestScore} / 5</div></div>
                </div>
                <div>
                  <div class="text-[11.5px] font-semibold text-[#5F6368] mb-1">Fitur Dibutuhkan</div>
                  <div class="flex flex-wrap gap-1.5">${row.neededFeatures.map((f) => `<span class="px-2.5 py-0.5 rounded-full bg-[#E8F0FE] text-[#174EA6] text-[11.5px] font-medium">${escapeHtml(f)}</span>`).join("")}</div>
                </div>
                <div>
                  <div class="text-[11.5px] font-semibold text-[#5F6368] mb-1">Saran</div>
                  <div class="p-3 rounded-[12px] bg-[#F8FAFD] border border-[#E0E3EB]">${
                    isSubstantiveSuggestion(row.suggestion)
                      ? `“${escapeHtml(row.suggestion)}”`
                      : `<span class="italic text-[#5F6368]">Tidak ada saran tambahan (${escapeHtml(row.suggestion || "kosong")})</span>`
                  }</div>
                </div>
              </div>
              <div class="px-6 py-3.5 border-t border-[#E0E3EB] bg-[#F8FAFD] flex justify-end">
                <button type="button" data-action="close-modals" class="h-9 px-5 rounded-full bg-[#1A73E8] text-white text-[13px] font-semibold">Tutup</button>
              </div>
            </div>
          </div>
        `;
      }
    }
    return html;
  }

  function renderAll(options = { preserveSearchFocus: false }) {
    const sidebarEl = document.getElementById("sidebarRoot");
    const backdropEl = document.getElementById("mobileBackdrop");
    const topBarEl = document.getElementById("topBarRoot");
    const workspaceEl = document.getElementById("workspaceRoot");
    const overlayEl = document.getElementById("overlayRoot");

    if (sidebarEl) {
      sidebarEl.classList.toggle("is-collapsed", state.sidebarCollapsed);
      sidebarEl.classList.toggle("-translate-x-full", !state.mobileSidebarOpen);
      sidebarEl.classList.toggle("translate-x-0", state.mobileSidebarOpen);
      sidebarEl.innerHTML = App.Components.renderSidebar(state);
    }
    if (backdropEl) {
      backdropEl.classList.toggle("hidden", !state.mobileSidebarOpen);
    }
    if (topBarEl && !options.preserveSearchFocus) {
      topBarEl.innerHTML = App.Components.renderTopBar(state);
    }

    const filteredSurveyRows = getFilteredSurveyRows();
    const surveyMetrics = App.computeSurveyMetrics(filteredSurveyRows);

    if (workspaceEl) {
      if (state.activeView === "survey") {
        workspaceEl.innerHTML = App.Components.renderSurveyView(state, filteredSurveyRows, surveyMetrics);
      } else if (state.activeView === "admin-access" && state.activeRole === "secretary") {
        workspaceEl.innerHTML = App.Components.renderAdminAccessView(state);
      } else if (state.activeView === "admin-backup" && state.activeRole === "secretary") {
        workspaceEl.innerHTML = App.Components.renderAdminBackupView(state);
      } else {
        const filteredDocs = getFilteredDocs();
        workspaceEl.innerHTML = App.Components.renderRepositoryView(state, filteredDocs);
      }
    }

    if (overlayEl) {
      overlayEl.innerHTML =
        App.Components.renderUploadModal(state) +
        App.Components.renderDuplicateDialog(state) +
        App.Components.renderPreviewModal(state) +
        App.Components.renderDeleteConfirmModal(state) +
        renderSurveyDetailModals(filteredSurveyRows, surveyMetrics);
    }
  }

  function handleFileSelection(file) {
    if (!file) return;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!ALLOWED_EXTS.includes(ext)) {
      state.uploadForm.fileName = "";
      state.uploadForm.fileExt = "pdf";
      state.uploadForm.sizeMB = 0;
      state.uploadErrors = {
        ...state.uploadErrors,
        file: `Format .${ext || "tidak dikenal"} tidak didukung. Gunakan .pdf, .docx, atau .xlsx.`
      };
      renderAll();
      return;
    }

    state.uploadForm.fileName = file.name;
    state.uploadForm.fileExt = ext;
    state.uploadForm.sizeMB = Math.max(0.2, Number((file.size / (1024 * 1024)).toFixed(1)));
    if (!state.uploadForm.title) {
      state.uploadForm.title = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ").trim();
    }
    delete state.uploadErrors.file;
    renderAll();
  }

  function syncUploadFormFromDom() {
    const titleEl = document.getElementById("uploadTitleInput");
    const dateEl = document.getElementById("uploadEventDateInput");
    const periodEl = document.getElementById("uploadPeriodInput");
    const divEl = document.getElementById("uploadDivisionInput");
    const catEl = document.getElementById("uploadCategoryInput");
    const upEl = document.getElementById("uploadUploaderInput");

    if (titleEl) state.uploadForm.title = titleEl.value;
    if (dateEl) state.uploadForm.eventDate = dateEl.value;
    if (periodEl) state.uploadForm.period = periodEl.value;
    if (divEl) state.uploadForm.division = divEl.value;
    if (catEl) state.uploadForm.category = catEl.value;
    if (upEl) state.uploadForm.uploader = upEl.value;
  }

  function updateLiveFilenamePreviewInPlace() {
    syncUploadFormFromDom();
    const previewEl = document.getElementById("liveStandardFilenamePreview");
    if (previewEl) {
      previewEl.textContent = App.generateStandardFilename(
        state.uploadForm.period,
        state.uploadForm.division,
        state.uploadForm.category,
        state.uploadForm.title || "NamaDokumen",
        state.uploadForm.fileExt || "pdf"
      );
    }
  }

  function submitUploadForm() {
    syncUploadFormFromDom();
    const f = state.uploadForm;
    const errors = {};

    if (!f.fileName) {
      errors.file = "Berkas lampiran wajib dipilih (.pdf, .docx, atau .xlsx).";
    }
    if (!f.title || !f.title.trim()) {
      errors.title = "Nama dokumen / kegiatan wajib diisi.";
    }
    if (!f.eventDate) {
      errors.eventDate = "Tanggal kegiatan wajib diisi untuk evaluasi KPI H+7.";
    }
    if (!f.period) {
      errors.period = "Periode kepengurusan wajib dipilih.";
    } else if (state.periodLocks[f.period]) {
      errors.period = `Periode ${f.period} sedang terkunci (Read-Only).`;
    }
    if (!f.division) {
      errors.division = "Divisi penyelenggara wajib dipilih.";
    }
    if (!f.category) {
      errors.category = "Kategori dokumen wajib dipilih.";
    }
    if (!f.uploader || !f.uploader.trim()) {
      errors.uploader = "Nama pengunggah wajib diisi.";
    }

    if (Object.keys(errors).length > 0) {
      state.uploadErrors = errors;
      renderAll();
      showToast("Lengkapi seluruh field wajib sebelum mengunggah.");
      return;
    }

    const todayIso = new Date().toISOString().slice(0, 10);
    const standardFilename = App.generateStandardFilename(
      f.period,
      f.division,
      f.category,
      f.title.trim(),
      f.fileExt || "pdf"
    );

    const candidate = {
      id: `doc-${Date.now()}`,
      title: f.title.trim(),
      version: "v1.0",
      standardFilename,
      category: f.category,
      division: f.division,
      period: f.period,
      uploader: f.uploader.trim(),
      sizeMB: Number(f.sizeMB) || 1.8,
      eventDate: f.eventDate,
      uploadDate: todayIso,
      status: state.activeRole === "core" ? "Menunggu Review" : "Terverifikasi",
      isPinned: false
    };

    const existingDoc = App.findDuplicateDoc(state.docs, candidate);
    if (existingDoc) {
      state.pendingDuplicate = { existingDoc, candidate };
      renderAll();
      return;
    }

    state.docs.unshift(candidate);
    state.uploadModalOpen = false;
    state.uploadErrors = {};
    state.activeView = "repository";
    state.selectedPeriod = candidate.period;
    persistState();
    renderAll();
    showToast(`Berkas "${candidate.standardFilename}" berhasil diarsipkan`);
  }

  function downloadDocumentFile(doc) {
    const timeliness = App.computeTimeliness(doc.eventDate, doc.uploadDate);
    const text = [
      "GDGoC TELKOM UNIVERSITY — ARCHIVE REPOSITORY",
      "============================================",
      `Judul Dokumen     : ${doc.title}`,
      `Nama Standar      : ${doc.standardFilename}`,
      `Versi             : ${doc.version}`,
      `Periode           : ${doc.period}`,
      `Divisi            : ${doc.division}`,
      `Kategori          : ${doc.category}`,
      `Pengunggah        : ${doc.uploader}`,
      `Tanggal Kegiatan  : ${doc.eventDate}`,
      `Tanggal Unggah    : ${doc.uploadDate} (${timeliness.label})`,
      `Ukuran            : ${doc.sizeMB.toFixed(1)} MB`,
      `Status            : ${doc.status}`
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = doc.standardFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Mengunduh ${doc.standardFilename}`);
  }

  function exportArchive(format) {
    const period = state.exportPeriod || "all";
    const rows =
      period === "all" ? state.docs : state.docs.filter((d) => d.period === period);
    const safePeriod = period.replace("/", "-");
    let content = "";
    let mime = "application/json;charset=utf-8";
    let ext = "json";

    if (format === "csv") {
      ext = "csv";
      mime = "text/csv;charset=utf-8";
      const header = [
        "id",
        "title",
        "version",
        "standardFilename",
        "category",
        "division",
        "period",
        "uploader",
        "sizeMB",
        "eventDate",
        "uploadDate",
        "status"
      ];
      const lines = [
        header.join(","),
        ...rows.map((r) =>
          header.map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(",")
        )
      ];
      content = lines.join("\n");
    } else {
      content = JSON.stringify(
        {
          organization: "GDGoC Telkom University",
          exportedAt: new Date().toISOString(),
          period,
          totalDocuments: rows.length,
          documents: rows
        },
        null,
        2
      );
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `GDGoC_Archive_${safePeriod}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Ekspor ${ext.toUpperCase()} (${rows.length} berkas) berhasil diunduh`);
  }

  function handleAction(el) {
    const action = el.dataset.action;

    switch (action) {
      case "toggle-sidebar":
        state.sidebarCollapsed = !state.sidebarCollapsed;
        state.openPopover = null;
        renderAll();
        break;

      case "open-mobile-sidebar":
        state.mobileSidebarOpen = true;
        state.openPopover = null;
        renderAll();
        break;

      case "close-mobile-sidebar":
        state.mobileSidebarOpen = false;
        renderAll();
        break;

      case "switch-view": {
        const view = el.dataset.view || "repository";
        if ((view === "admin-access" || view === "admin-backup") && state.activeRole !== "secretary") {
          showToast("Menu Admin hanya dapat diakses oleh Secretary / Treasurer.");
          return;
        }
        state.activeView = view;
        state.mobileSidebarOpen = false;
        state.openPopover = null;
        renderAll();
        break;
      }

      case "select-category": {
        const cat = el.dataset.category || "all";
        state.activeView = "repository";
        state.selectedCategory = cat;
        if (cat === "all" && state.selectedPeriod !== "all" && state.periodLocks[state.selectedPeriod]) {
          state.selectedPeriod = "2026/2027";
        }
        state.mobileSidebarOpen = false;
        state.openPopover = null;
        renderAll();
        break;
      }

      case "jump-past-archive":
        state.activeView = "repository";
        state.selectedPeriod = "2025/2026";
        state.selectedCategory = "all";
        state.mobileSidebarOpen = false;
        state.openPopover = null;
        renderAll();
        showToast("Menampilkan Arsip Periode Lalu 2025/2026 (Read-Only)");
        break;

      case "select-period": {
        const p = el.dataset.period || "2026/2027";
        state.selectedPeriod = p;
        state.activeView = "repository";
        state.openPopover = null;
        renderAll();
        break;
      }

      case "switch-role": {
        const nextRole = el.dataset.role;
        if (nextRole && App.ROLES_CONFIG[nextRole]) {
          state.activeRole = nextRole;
          state.openPopover = null;
          if (
            nextRole !== "secretary" &&
            (state.activeView === "admin-access" || state.activeView === "admin-backup")
          ) {
            state.activeView = "repository";
          }
          renderAll();
          showToast(`Peran aktif beralih ke ${App.ROLES_CONFIG[nextRole].label}`);
        }
        break;
      }

      case "toggle-popover": {
        const key = el.dataset.popover;
        state.openPopover = state.openPopover === key ? null : key;
        renderAll();
        break;
      }

      case "select-division":
        state.selectedDivision = el.dataset.division || "all";
        renderAll();
        break;

      case "set-repo-sort":
        state.repoSort = el.dataset.sort || "newest";
        state.openPopover = null;
        renderAll();
        break;

      case "set-view-mode":
        state.viewMode = el.dataset.mode === "table" ? "table" : "grid";
        renderAll();
        break;

      case "reset-repo-filters":
        state.searchQuery = "";
        state.selectedCategory = "all";
        state.selectedDivision = "all";
        state.selectedPeriod = "all";
        renderAll();
        showToast("Filter repositori direset");
        break;

      case "clear-search":
        state.searchQuery = "";
        renderAll();
        const searchEl = document.getElementById("globalSearchInput");
        if (searchEl) searchEl.focus();
        break;

      case "open-upload-modal": {
        const isLocked =
          state.selectedPeriod !== "all" && Boolean(state.periodLocks[state.selectedPeriod]);
        if (isLocked) {
          showToast(`Periode ${state.selectedPeriod} terkunci (Read-Only).`);
          return;
        }
        state.uploadForm = createDefaultUploadForm(
          state.activeRole,
          state.periodLocks,
          state.selectedPeriod
        );
        state.uploadErrors = {};
        state.pendingDuplicate = null;
        state.uploadModalOpen = true;
        state.openPopover = null;
        state.mobileSidebarOpen = false;
        renderAll();
        break;
      }

      case "close-upload-modal":
        state.uploadModalOpen = false;
        state.uploadErrors = {};
        state.pendingDuplicate = null;
        renderAll();
        break;

      case "trigger-file-input": {
        const fileInput = document.getElementById("archiveFileInput");
        if (fileInput) fileInput.click();
        break;
      }

      case "cancel-duplicate":
        state.pendingDuplicate = null;
        renderAll();
        showToast("Unggahan dibatalkan untuk mencegah file ganda");
        break;

      case "confirm-duplicate-update": {
        if (!state.pendingDuplicate) return;
        const { existingDoc, candidate } = state.pendingDuplicate;
        const target = state.docs.find((d) => d.id === existingDoc.id);
        if (target) {
          const nextVer = App.incrementVersion(target.version);
          target.version = nextVer;
          target.standardFilename = candidate.standardFilename;
          target.sizeMB = candidate.sizeMB;
          target.eventDate = candidate.eventDate;
          target.uploadDate = candidate.uploadDate;
          target.uploader = candidate.uploader;
          target.status = candidate.status;
          persistState();
          state.pendingDuplicate = null;
          state.uploadModalOpen = false;
          state.uploadErrors = {};
          state.activeView = "repository";
          renderAll();
          showToast(`Versi berkas "${target.title}" diperbarui menjadi ${nextVer}`);
        }
        break;
      }

      case "toggle-pin": {
        const id = el.dataset.docId;
        const doc = state.docs.find((d) => d.id === id);
        if (doc) {
          doc.isPinned = !doc.isPinned;
          state.openPopover = null;
          persistState();
          renderAll();
          showToast(doc.isPinned ? `"${doc.title}" disematkan` : `Sematan "${doc.title}" dilepas`);
        }
        break;
      }

      case "preview-doc":
        state.previewDocId = el.dataset.docId || null;
        state.openPopover = null;
        renderAll();
        break;

      case "download-doc": {
        const doc = state.docs.find((d) => d.id === el.dataset.docId);
        if (doc) downloadDocumentFile(doc);
        state.openPopover = null;
        renderAll();
        break;
      }

      case "copy-doc-link": {
        const doc = state.docs.find((d) => d.id === el.dataset.docId);
        if (doc) {
          const link = `https://archive.gdgoc-telu.org/files/${doc.standardFilename}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).catch(() => {});
          }
          showToast(`Tautan ${doc.standardFilename} disalin`);
        }
        state.openPopover = null;
        renderAll();
        break;
      }

      case "request-delete-doc": {
        const doc = state.docs.find((d) => d.id === el.dataset.docId);
        if (!doc) return;
        if (!App.canDeleteDocument(doc, state.activeRole, state.periodLocks)) {
          showToast("Akses ditolak: Anda tidak memiliki izin menghapus berkas ini.");
          return;
        }
        state.pendingDeleteDocId = doc.id;
        state.openPopover = null;
        renderAll();
        break;
      }

      case "confirm-delete-doc": {
        const doc = state.docs.find((d) => d.id === el.dataset.docId);
        if (doc && App.canDeleteDocument(doc, state.activeRole, state.periodLocks)) {
          state.docs = state.docs.filter((d) => d.id !== doc.id);
          state.pendingDeleteDocId = null;
          if (state.previewDocId === doc.id) state.previewDocId = null;
          persistState();
          renderAll();
          showToast(`Berkas "${doc.title}" dihapus`);
        }
        break;
      }

      case "toggle-period-lock": {
        if (state.activeRole !== "secretary") {
          showToast("Hanya Secretary / Treasurer yang dapat mengubah kunci periode.");
          return;
        }
        const period = el.dataset.period;
        if (period && period in state.periodLocks) {
          state.periodLocks[period] = !state.periodLocks[period];
          persistState();
          renderAll();
          showToast(
            state.periodLocks[period]
              ? `Periode ${period} dikunci (Read-Only)`
              : `Kunci periode ${period} dibuka (Aktif)`
          );
        }
        break;
      }

      case "run-backup-now": {
        if (state.activeRole !== "secretary") return;
        const now = new Date();
        const pad = (n) => String(n).padStart(2, "0");
        const stamp = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(
          now.getHours()
        )}:${pad(now.getMinutes())} WIB`;
        state.backupLogs.unshift({
          id: `bk-${Date.now()}`,
          timestamp: stamp,
          type: "Manual",
          period: "Semua Periode",
          docsCount: state.docs.length,
          status: "Sukses",
          actor: App.ROLES_CONFIG[state.activeRole].defaultUploader
        });
        persistState();
        renderAll();
        showToast("Sinkronisasi backup ke Google Drive selesai");
        break;
      }

      case "export-archive": {
        const selectEl = document.getElementById("exportPeriodSelect");
        if (selectEl) state.exportPeriod = selectEl.value;
        exportArchive(el.dataset.format || "json");
        break;
      }

      case "set-survey-filter": {
        const k = el.dataset.filterKey;
        const v = el.dataset.filterValue;
        if (k && k in state.surveyFilters) state.surveyFilters[k] = v;
        state.openPopover = null;
        renderAll();
        break;
      }

      case "reset-survey-filters":
        state.searchQuery = "";
        state.surveyFilters = { role: "all", involved: "all", difficulty: "all" };
        state.openPopover = null;
        renderAll();
        showToast("Filter survei direset ke 12 responden");
        break;

      case "toggle-all-suggestions":
        state.showAllSuggestions = !state.showAllSuggestions;
        renderAll();
        break;

      case "expand-card":
        state.expandedCardId = el.dataset.cardId || null;
        state.inspectedRespondentId = null;
        state.openPopover = null;
        renderAll();
        break;

      case "inspect-respondent":
        state.inspectedRespondentId = Number(el.dataset.respondentId) || null;
        state.expandedCardId = null;
        state.openPopover = null;
        renderAll();
        break;

      case "close-modals":
        state.previewDocId = null;
        state.pendingDeleteDocId = null;
        state.expandedCardId = null;
        state.inspectedRespondentId = null;
        renderAll();
        break;

      default:
        break;
    }
  }

  function bindGlobalEvents() {
    document.addEventListener("click", (event) => {
      const actionEl = event.target.closest("[data-action]");
      if (actionEl) {
        if (actionEl.tagName === "A") event.preventDefault();
        event.stopPropagation();
        handleAction(actionEl);
        return;
      }

      if (event.target.closest("[data-stop-propagation='true']")) return;

      if (state.openPopover && !event.target.closest(".m3-popover")) {
        state.openPopover = null;
        renderAll();
      }
    });

    document.addEventListener("input", (event) => {
      const t = event.target;
      if (!t) return;
      if (t.id === "globalSearchInput") {
        state.searchQuery = t.value;
        renderAll({ preserveSearchFocus: true });
        return;
      }
      if (t.closest && t.closest("#archiveUploadForm")) {
        updateLiveFilenamePreviewInPlace();
      }
    });

    document.addEventListener("change", (event) => {
      const t = event.target;
      if (!t) return;
      if (t.id === "archiveFileInput" && t.files && t.files[0]) {
        handleFileSelection(t.files[0]);
        return;
      }
      if (t.id === "exportPeriodSelect") {
        state.exportPeriod = t.value;
        return;
      }
      if (t.closest && t.closest("#archiveUploadForm")) {
        syncUploadFormFromDom();
        if (t.id === "uploadEventDateInput") {
          renderAll();
        } else {
          updateLiveFilenamePreviewInPlace();
        }
      }
    });

    document.addEventListener("dragover", (event) => {
      const dz = event.target.closest && event.target.closest("#archiveDropzone");
      if (dz) {
        event.preventDefault();
        dz.classList.add("border-[#1A73E8]", "bg-[#E8F0FE]/50");
      }
    });

    document.addEventListener("dragleave", (event) => {
      const dz = event.target.closest && event.target.closest("#archiveDropzone");
      if (dz) {
        dz.classList.remove("border-[#1A73E8]", "bg-[#E8F0FE]/50");
      }
    });

    document.addEventListener("drop", (event) => {
      const dz = event.target.closest && event.target.closest("#archiveDropzone");
      if (dz) {
        event.preventDefault();
        dz.classList.remove("border-[#1A73E8]", "bg-[#E8F0FE]/50");
        if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
          handleFileSelection(event.dataTransfer.files[0]);
        }
      }
    });

    document.addEventListener("submit", (event) => {
      if (event.target && event.target.id === "archiveUploadForm") {
        event.preventDefault();
        submitUploadForm();
      }
    });

    document.addEventListener("keydown", (event) => {
      const isModF = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f";
      if (isModF) {
        event.preventDefault();
        const input = document.getElementById("globalSearchInput");
        if (input) {
          input.focus();
          input.select();
        }
        return;
      }

      if (event.key === "Escape") {
        let changed = false;
        if (state.pendingDuplicate) {
          state.pendingDuplicate = null;
          changed = true;
        } else if (state.uploadModalOpen) {
          state.uploadModalOpen = false;
          state.uploadErrors = {};
          changed = true;
        } else if (
          state.previewDocId ||
          state.pendingDeleteDocId ||
          state.expandedCardId ||
          state.inspectedRespondentId
        ) {
          state.previewDocId = null;
          state.pendingDeleteDocId = null;
          state.expandedCardId = null;
          state.inspectedRespondentId = null;
          changed = true;
        }
        if (state.openPopover) {
          state.openPopover = null;
          changed = true;
        }
        if (state.mobileSidebarOpen) {
          state.mobileSidebarOpen = false;
          changed = true;
        }
        if (changed) renderAll();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    bindGlobalEvents();
  });
})(window.GDGoCSurvey);
