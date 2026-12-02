/**
 * Sidebar Component — GDGoC Archive Left Navigation, FAB, Categories, RBAC Admin, Disematkan & Storage
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  App.Components.renderSidebar = function renderSidebar(state, helpers) {
    const { ICONS, CATEGORIES, ROLES_CONFIG, escapeHtml } = App;
    const roleCfg = ROLES_CONFIG[state.activeRole] || ROLES_CONFIG.secretary;
    const isLockedView =
      state.selectedPeriod !== "all" && Boolean(state.periodLocks[state.selectedPeriod]);

    const totalDocs = state.docs.length;
    const pinnedDocs = state.docs.filter((d) => d.isPinned);

    /* Dynamic cloud storage calculation: 3.60 GB base + delta from initial 12 docs */
    const initialMB = App.INITIAL_ARCHIVE_DOCS.reduce((s, d) => s + Number(d.sizeMB || 0), 0);
    const currentMB = state.docs.reduce((s, d) => s + Number(d.sizeMB || 0), 0);
    const deltaGB = (currentMB - initialMB) / 1024;
    const usedGB = Math.max(0.1, 3.6 + deltaGB);
    const totalGB = 15;
    const usedPct = Math.min(100, Math.round((usedGB / totalGB) * 100));

    function navBtnClass(active) {
      return active
        ? "bg-[#C2E7FF] text-[#001D35] font-semibold"
        : "text-[#444746] hover:bg-[#1A73E8]/[0.08] hover:text-[#1F1F1F] font-medium";
    }

    const categoriesHtml = CATEGORIES.map((cat) => {
      const count = state.docs.filter((d) => d.category === cat.id).length;
      const isActive = state.activeView === "repository" && state.selectedCategory === cat.id;
      return `
        <button
          type="button"
          data-action="select-category"
          data-category="${escapeHtml(cat.id)}"
          aria-current="${isActive ? "page" : "false"}"
          title="${escapeHtml(cat.label)}"
          class="sidebar-nav-item w-full flex items-center justify-between gap-2.5 px-3.5 py-2 rounded-full text-[13px] transition-colors active:scale-[0.98] ${navBtnClass(isActive)}"
        >
          <span class="flex items-center gap-3 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background-color: ${escapeHtml(cat.color)};"></span>
            <span class="sidebar-label truncate">${escapeHtml(cat.label)}</span>
          </span>
          <span class="sidebar-label font-mono text-[11px] tabular-nums opacity-80">${count}</span>
        </button>
      `;
    }).join("");

    const isPastArchiveActive =
      state.activeView === "repository" &&
      state.selectedPeriod !== "all" &&
      state.selectedPeriod !== "2026/2027";

    const adminHtml = roleCfg.canAdmin
      ? `
        <div class="my-3.5 border-t border-[#E0E3EB]"></div>
        <div class="sidebar-section-heading px-3 mb-1.5 flex items-center justify-between">
          <span class="text-[11px] font-semibold text-[#5F6368]">Admin Khusus</span>
          <span class="px-1.5 py-0.5 rounded-md bg-[#E8F0FE] text-[#174EA6] font-mono text-[10px] font-semibold">Sec/Tres</span>
        </div>
        <div class="space-y-0.5">
          <button
            type="button"
            data-action="switch-view"
            data-view="admin-access"
            aria-current="${state.activeView === "admin-access" ? "page" : "false"}"
            title="Hak Akses & Matrix"
            class="sidebar-nav-item w-full flex items-center gap-3 px-3.5 py-2 rounded-full text-[13px] transition-colors active:scale-[0.98] ${navBtnClass(state.activeView === "admin-access")}"
          >
            <span class="flex-shrink-0 ${state.activeView === "admin-access" ? "text-[#001D35]" : "text-[#5F6368]"}">${ICONS.shield}</span>
            <span class="sidebar-label truncate">Hak Akses & Matrix</span>
          </button>

          <button
            type="button"
            data-action="switch-view"
            data-view="admin-backup"
            aria-current="${state.activeView === "admin-backup" ? "page" : "false"}"
            title="Backup Otomatis"
            class="sidebar-nav-item w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-full text-[13px] transition-colors active:scale-[0.98] ${navBtnClass(state.activeView === "admin-backup")}"
          >
            <span class="flex items-center gap-3 min-w-0">
              <span class="flex-shrink-0 ${state.activeView === "admin-backup" ? "text-[#001D35]" : "text-[#5F6368]"}">${ICONS.cloudSync}</span>
              <span class="sidebar-label truncate">Backup Otomatis</span>
            </span>
            <span class="sidebar-label w-2 h-2 rounded-full bg-[#34A853] flex-shrink-0" title="Tersinkronisasi"></span>
          </button>
        </div>
      `
      : "";

    const pinnedHtml =
      pinnedDocs.length === 0
        ? `<p class="sidebar-label px-3 py-1.5 text-[12px] text-[#5F6368]">Klik bintang pada berkas untuk menyematkan.</p>`
        : pinnedDocs
            .map((doc) => {
              const cat = App.getCategoryMeta(doc.category);
              return `
                <div class="sidebar-pin-item group flex items-center gap-2 px-2.5 py-1.5 rounded-[12px] hover:bg-[#1A73E8]/[0.08] transition-colors">
                  <button
                    type="button"
                    data-action="preview-doc"
                    data-doc-id="${escapeHtml(doc.id)}"
                    title="${escapeHtml(doc.title)}"
                    class="flex items-center gap-2.5 min-w-0 flex-1 text-left"
                  >
                    <span
                      class="w-6 h-6 rounded-[7px] font-mono text-[9.5px] font-bold inline-flex items-center justify-center flex-shrink-0"
                      style="background-color: ${escapeHtml(cat.bg)}; color: ${escapeHtml(cat.text)};"
                    >
                      ${escapeHtml(cat.short.slice(0, 2).toUpperCase())}
                    </span>
                    <span class="sidebar-pin-title text-[12.5px] font-medium text-[#444746] group-hover:text-[#1F1F1F] truncate">
                      ${escapeHtml(doc.title)}
                    </span>
                  </button>
                  <button
                    type="button"
                    data-action="toggle-pin"
                    data-doc-id="${escapeHtml(doc.id)}"
                    aria-label="Lepas sematan ${escapeHtml(doc.title)}"
                    title="Lepas sematan"
                    class="sidebar-pin-star p-1 rounded-full hover:bg-black/5 flex-shrink-0 transition-transform active:scale-90"
                  >
                    ${ICONS.starFilled}
                  </button>
                </div>
              `;
            })
            .join("");

    return `
      <div class="flex flex-col h-full bg-white">
        <!-- Brand Header -->
        <div class="sidebar-header h-16 px-4 flex items-center justify-between flex-shrink-0 border-b border-[#E0E3EB]/70">
          <a
            href="#repo"
            data-action="switch-view"
            data-view="repository"
            class="flex items-center gap-2.5 rounded-xl py-1 pr-1 hover:opacity-90 transition-opacity min-w-0"
          >
            <span class="flex-shrink-0">${ICONS.gdgocBrand}</span>
            <div class="sidebar-brand-text min-w-0 leading-tight">
              <div class="text-[15px] font-bold tracking-[-0.02em] text-[#1F1F1F] truncate">GDGoC Archive</div>
              <div class="text-[11px] font-medium text-[#5F6368] truncate">Telkom University Chapter</div>
            </div>
          </a>

          <button
            type="button"
            data-action="toggle-sidebar"
            aria-label="${state.sidebarCollapsed ? "Perluas sidebar" : "Ciutkan sidebar"}"
            aria-expanded="${!state.sidebarCollapsed}"
            title="${state.sidebarCollapsed ? "Perluas sidebar" : "Ciutkan sidebar"}"
            class="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-full text-[#5F6368] hover:text-[#1F1F1F] hover:bg-[#1A73E8]/[0.08] transition-colors flex-shrink-0"
          >
            <span class="transition-transform duration-200 ${state.sidebarCollapsed ? "rotate-180" : ""}">
              ${ICONS.sidebarToggle}
            </span>
          </button>

          <button
            type="button"
            data-action="close-mobile-sidebar"
            aria-label="Tutup menu navigasi"
            class="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-[#5F6368] hover:text-[#1F1F1F] hover:bg-[#1A73E8]/[0.08] transition-colors flex-shrink-0"
          >
            ${ICONS.close}
          </button>
        </div>

        <!-- Primary Action FAB: + Unggah Berkas -->
        <div class="px-3.5 pt-4 pb-2 flex-shrink-0">
          <button
            type="button"
            data-action="open-upload-modal"
            ${isLockedView ? "disabled" : ""}
            title="${isLockedView ? "Periode terkunci (Read-Only): unggahan dinonaktifkan" : "Unggah berkas arsip baru"}"
            class="sidebar-nav-item w-full h-11 px-4 rounded-[16px] flex items-center gap-3 text-[13.5px] font-semibold border transition-all ${
              isLockedView
                ? "bg-[#F0F4F9] border-[#E0E3EB] text-[#9AA0A6] cursor-not-allowed"
                : "bg-white border-[#E0E3EB] text-[#1F1F1F] shadow-[0_1px_3px_rgba(60,64,67,0.14),0_4px_10px_rgba(60,64,67,0.06)] hover:bg-[#F8FAFD] hover:shadow-[0_3px_12px_rgba(26,115,232,0.16)] active:scale-[0.98]"
            }"
          >
            <span class="flex-shrink-0 ${isLockedView ? "opacity-45" : ""}">${ICONS.googlePlus}</span>
            <span class="sidebar-label truncate">${isLockedView ? "Periode Terkunci" : "Unggah Berkas"}</span>
          </button>
        </div>

        <!-- Scrollable Navigation Body -->
        <div class="flex-1 overflow-y-auto px-3 py-2">
          <!-- Main Navigation -->
          <nav aria-label="Navigasi utama" class="space-y-1">
            <button
              type="button"
              data-action="select-category"
              data-category="all"
              aria-current="${state.activeView === "repository" && state.selectedCategory === "all" && !isPastArchiveActive ? "page" : "false"}"
              title="Semua Berkas"
              class="sidebar-nav-item relative w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-[13.5px] transition-colors active:scale-[0.98] ${navBtnClass(
                state.activeView === "repository" && state.selectedCategory === "all" && !isPastArchiveActive
              )}"
            >
              <span class="flex items-center gap-3 min-w-0">
                <span class="flex-shrink-0">${ICONS.folder}</span>
                <span class="sidebar-label truncate">Semua Berkas</span>
              </span>
              <span class="sidebar-count-badge inline-flex items-center justify-center min-w-[24px] h-5 px-1.5 rounded-full bg-white/80 text-[#001D35] font-mono text-[11px] font-semibold tabular-nums">
                ${totalDocs}
              </span>
            </button>

            <button
              type="button"
              data-action="switch-view"
              data-view="survey"
              aria-current="${state.activeView === "survey" ? "page" : "false"}"
              title="Analitik Survei & KPI"
              class="sidebar-nav-item w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full text-[13.5px] transition-colors active:scale-[0.98] ${navBtnClass(state.activeView === "survey")}"
            >
              <span class="flex items-center gap-3 min-w-0">
                <span class="flex-shrink-0">${ICONS.chartBar}</span>
                <span class="sidebar-label truncate">Analitik Survei & KPI</span>
              </span>
              <span class="sidebar-label font-mono text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333]">
                12
              </span>
            </button>
          </nav>

          <!-- Kategori Dokumen -->
          <div class="my-3.5 border-t border-[#E0E3EB]"></div>
          <div class="sidebar-section-heading px-3 mb-1.5 text-[11px] font-semibold text-[#5F6368]">
            Kategori Dokumen
          </div>
          <div class="space-y-0.5">
            ${categoriesHtml}
          </div>

          <!-- Antarperiode -->
          <div class="my-3.5 border-t border-[#E0E3EB]"></div>
          <div class="sidebar-section-heading px-3 mb-1.5 text-[11px] font-semibold text-[#5F6368]">
            Antarperiode
          </div>
          <button
            type="button"
            data-action="jump-past-archive"
            aria-current="${isPastArchiveActive ? "page" : "false"}"
            title="Arsip Periode Lalu (Read-Only)"
            class="sidebar-nav-item w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-full text-[13px] transition-colors active:scale-[0.98] ${navBtnClass(isPastArchiveActive)}"
          >
            <span class="flex items-center gap-3 min-w-0">
              <span class="flex-shrink-0 text-[#F9AB00]">${ICONS.history}</span>
              <span class="sidebar-label truncate">Arsip Periode Lalu</span>
            </span>
            <span class="sidebar-label text-[#5F6368]">${ICONS.lock}</span>
          </button>

          <!-- Admin Khusus (Role-gated) -->
          ${adminHtml}

          <!-- Disematkan -->
          <div class="my-3.5 border-t border-[#E0E3EB]"></div>
          <section aria-label="Berkas disematkan">
            <h2 class="sidebar-section-heading px-3 mb-1.5 text-[11px] font-semibold text-[#5F6368]">
              Disematkan
            </h2>
            <div class="space-y-0.5">
              ${pinnedHtml}
            </div>
          </section>
        </div>

        <!-- Bottom Storage Widget -->
        <div class="sidebar-section-heading px-4 py-3.5 border-t border-[#E0E3EB] bg-[#F8FAFD]/70 flex-shrink-0">
          <div class="flex items-center justify-between text-[11.5px] font-semibold text-[#1F1F1F] mb-1.5">
            <span>Kapasitas Cloud Tel-U</span>
            <span class="font-mono text-[#1A73E8] tabular-nums">${usedPct}%</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-[#E0E3EB] overflow-hidden mb-1.5">
            <div class="h-full rounded-full bg-[#1A73E8] transition-all duration-300" style="width: ${usedPct}%"></div>
          </div>
          <div class="font-mono text-[10.5px] text-[#5F6368] tabular-nums">
            ${usedGB.toFixed(2).replace(/\.00$/, ".0")} GB dari ${totalGB} GB Terpakai
          </div>
        </div>
      </div>
    `;
  };
})(window.GDGoCSurvey);
