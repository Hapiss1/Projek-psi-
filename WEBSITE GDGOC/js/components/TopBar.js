/**
 * TopBar Component — Google Workspace Pill Search, Period Selector & RBAC Role Switcher
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  App.Components.renderTopBar = function renderTopBar(state) {
    const { ICONS, PERIODS, ROLES_CONFIG, escapeHtml } = App;
    const roleCfg = ROLES_CONFIG[state.activeRole] || ROLES_CONFIG.secretary;
    const hasSearch = state.searchQuery.trim().length > 0;
    const isPeriodOpen = state.openPopover === "period-dropdown";
    const isRoleOpen = state.openPopover === "role-dropdown";

    const isSelectedLocked =
      state.selectedPeriod !== "all" && Boolean(state.periodLocks[state.selectedPeriod]);

    const periodLabel =
      state.selectedPeriod === "all" ? "Semua Periode" : state.selectedPeriod;
    const periodBadge =
      state.selectedPeriod === "all"
        ? `<span class="px-1.5 py-0.5 rounded-full bg-[#E8F0FE] text-[#174EA6] text-[10px] font-semibold">Gabungan</span>`
        : isSelectedLocked
        ? `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#FEF7E0] text-[#7A4F01] text-[10px] font-semibold">${ICONS.lock} Read-Only</span>`
        : `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333] text-[10px] font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-[#34A853]"></span> Aktif</span>`;

    const periodMenu = isPeriodOpen
      ? `
        <div
          role="menu"
          aria-label="Pilih periode kepengurusan"
          class="m3-popover absolute right-0 top-[calc(100%+8px)] w-60 py-1.5 z-50"
        >
          <div class="px-3.5 py-1.5 text-[11px] font-semibold text-[#5F6368]">Periode Kepengurusan</div>
          ${PERIODS.map((p) => {
            const locked = Boolean(state.periodLocks[p]);
            const selected = state.selectedPeriod === p;
            return `
              <button
                type="button"
                role="menuitemradio"
                aria-checked="${selected}"
                data-action="select-period"
                data-period="${escapeHtml(p)}"
                class="w-full px-3.5 py-2 text-left text-[12.5px] flex items-center justify-between gap-2 transition-colors ${
                  selected ? "bg-[#E8F0FE] text-[#174EA6] font-semibold" : "text-[#444746] hover:bg-[#F0F4F9]"
                }"
              >
                <span class="flex items-center gap-2 font-mono">
                  <span class="w-2 h-2 rounded-full ${locked ? "bg-[#F9AB00]" : "bg-[#34A853]"}"></span>
                  <span>${escapeHtml(p)}</span>
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] ${locked ? "text-[#7A4F01]" : "text-[#137333]"}">
                  ${locked ? `${ICONS.lock} Read-Only` : "Aktif"}
                </span>
              </button>
            `;
          }).join("")}
          <div class="my-1 border-t border-[#E0E3EB]"></div>
          <button
            type="button"
            role="menuitemradio"
            aria-checked="${state.selectedPeriod === "all"}"
            data-action="select-period"
            data-period="all"
            class="w-full px-3.5 py-2 text-left text-[12.5px] flex items-center justify-between gap-2 transition-colors ${
              state.selectedPeriod === "all" ? "bg-[#E8F0FE] text-[#174EA6] font-semibold" : "text-[#444746] hover:bg-[#F0F4F9]"
            }"
          >
            <span>Semua Periode</span>
            <span class="font-mono text-[11px] text-[#5F6368]">${state.docs.length}</span>
          </button>
        </div>
      `
      : "";

    const roleMenu = isRoleOpen
      ? `
        <div
          role="menu"
          aria-label="Ganti peran pengguna RBAC"
          class="m3-popover absolute right-0 top-[calc(100%+8px)] w-72 p-2.5 z-50"
        >
          <div class="px-2 py-1 text-[11px] font-semibold text-[#5F6368] mb-1">
            Simulasi RBAC (Skenario Verifikasi #5)
          </div>
          <div class="space-y-1">
            ${Object.values(ROLES_CONFIG)
              .map((r) => {
                const active = state.activeRole === r.id;
                return `
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked="${active}"
                    data-action="switch-role"
                    data-role="${escapeHtml(r.id)}"
                    class="w-full p-2.5 rounded-[12px] text-left flex items-start gap-2.5 border transition-colors ${
                      active
                        ? "bg-[#E8F0FE]/75 border-[#AECBFA]"
                        : "bg-white border-transparent hover:bg-[#F0F4F9]"
                    }"
                  >
                    <span
                      class="w-8 h-8 rounded-full font-mono text-[11px] font-bold text-white inline-flex items-center justify-center flex-shrink-0 mt-0.5"
                      style="background-color: ${escapeHtml(r.accent)};"
                    >${escapeHtml(r.initials)}</span>
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center justify-between gap-1">
                        <span class="text-[12.5px] font-semibold text-[#1F1F1F] truncate">${escapeHtml(r.label)}</span>
                        ${active ? `<span class="text-[#1A73E8] flex-shrink-0">${ICONS.check}</span>` : ""}
                      </div>
                      <div class="text-[11px] font-medium text-[#5F6368]">${escapeHtml(r.subtitle)}</div>
                      <p class="text-[11px] text-[#5F6368] mt-0.5 leading-snug">${escapeHtml(r.description)}</p>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    const searchPlaceholder =
      state.activeView === "survey"
        ? "Cari responden, jabatan, kendala, fitur, atau saran..."
        : "Cari arsip proposal, LPJ, surat, materi, kepanitiaan...";

    return `
      <div class="h-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFD]/95 border-b border-[#E0E3EB] flex items-center justify-between gap-3">
        <!-- Left: Mobile Drawer Button + Google Workspace Search Pill -->
        <div class="flex items-center gap-3 flex-1 min-w-0 max-w-xl">
          <button
            type="button"
            data-action="open-mobile-sidebar"
            aria-label="Buka menu navigasi"
            class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#E0E3EB] text-[#444746] hover:bg-[#F0F4F9] transition-colors flex-shrink-0"
          >
            ${ICONS.menu}
          </button>

          <label
            for="globalSearchInput"
            class="relative flex items-center w-full max-w-[460px] h-11 px-4 rounded-full bg-[#F0F4F9] border border-transparent hover:bg-[#E7EEF8]/75 focus-within:bg-white focus-within:border-[#1A73E8]/35 focus-within:shadow-[0_2px_12px_rgba(26,115,232,0.12)] focus-within:ring-2 focus-within:ring-[#1A73E8]/20 transition-all cursor-text"
          >
            <span class="text-[#5F6368] mr-3 flex-shrink-0">${ICONS.search}</span>
            <input
              id="globalSearchInput"
              type="search"
              value="${escapeHtml(state.searchQuery)}"
              placeholder="${escapeHtml(searchPlaceholder)}"
              autocomplete="off"
              aria-label="${escapeHtml(searchPlaceholder)}"
              class="w-full bg-transparent text-[13.5px] text-[#1F1F1F] placeholder-[#5F6368] focus:outline-none min-w-0"
            />
            ${
              hasSearch
                ? `<button
                    type="button"
                    data-action="clear-search"
                    aria-label="Hapus pencarian"
                    class="ml-2 p-1 rounded-full text-[#5F6368] hover:text-[#1F1F1F] hover:bg-[#F0F4F9] transition-colors flex-shrink-0"
                  >
                    ${ICONS.close}
                  </button>`
                : `<span class="hidden sm:inline-flex items-center gap-1 ml-2 flex-shrink-0" aria-hidden="true">
                    <kbd class="m3-kbd">&#8984;</kbd>
                    <kbd class="m3-kbd">F</kbd>
                  </span>`
            }
          </label>
        </div>

        <!-- Right: Period Selector + RBAC Role Switcher -->
        <div class="flex items-center gap-2 flex-shrink-0">
          <!-- Period Dropdown -->
          <div class="relative">
            <button
              type="button"
              data-action="toggle-popover"
              data-popover="period-dropdown"
              aria-expanded="${isPeriodOpen}"
              aria-haspopup="menu"
              class="h-10 px-3 rounded-full bg-white border border-[#DADCE0] hover:bg-[#F0F4F9] inline-flex items-center gap-2 text-[12.5px] font-medium text-[#1F1F1F] transition-colors active:scale-[0.98]"
            >
              <span class="text-[#1A73E8] hidden sm:inline">${ICONS.calendar}</span>
              <span class="font-mono font-semibold tabular-nums">${escapeHtml(periodLabel)}</span>
              <span class="hidden md:inline-flex">${periodBadge}</span>
              <span class="text-[#5F6368] transition-transform duration-150 ${isPeriodOpen ? "rotate-180" : ""}">
                ${ICONS.chevronDown}
              </span>
            </button>
            ${periodMenu}
          </div>

          <!-- RBAC Role Switcher Pill -->
          <div class="relative">
            <button
              type="button"
              data-action="toggle-popover"
              data-popover="role-dropdown"
              aria-expanded="${isRoleOpen}"
              aria-haspopup="menu"
              aria-label="Ganti peran RBAC"
              class="h-10 pl-3 pr-2 rounded-full bg-white border border-[#DADCE0] hover:bg-[#F0F4F9] inline-flex items-center gap-2 transition-colors active:scale-[0.98]"
            >
              <div class="hidden xl:flex flex-col text-right leading-tight">
                <span class="text-[12px] font-semibold text-[#1F1F1F]">${escapeHtml(roleCfg.label)}</span>
                <span class="text-[10.5px] font-medium" style="color: ${escapeHtml(roleCfg.accent)};">
                  ${escapeHtml(roleCfg.subtitle)}
                </span>
              </div>
              <span
                class="w-7 h-7 rounded-full font-mono text-[11px] font-bold text-white inline-flex items-center justify-center flex-shrink-0"
                style="background-color: ${escapeHtml(roleCfg.accent)};"
              >
                ${escapeHtml(roleCfg.initials)}
              </span>
              <span class="text-[#5F6368] transition-transform duration-150 ${isRoleOpen ? "rotate-180" : ""}">
                ${ICONS.chevronDown}
              </span>
            </button>
            ${roleMenu}
          </div>
        </div>
      </div>
    `;
  };
})(window.GDGoCSurvey);
