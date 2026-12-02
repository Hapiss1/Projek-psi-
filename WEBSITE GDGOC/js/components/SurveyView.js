/**
 * SurveyView Component — View 3 (Analitik Survei 12 Responden, 4 Proposal KPIs & 12–18 Month Roadmap)
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  function renderSurveyFilterControls(state, metrics) {
    const { ICONS, escapeHtml } = App;
    const defs = [
      {
        key: "role",
        label: "Jabatan",
        options: [
          { value: "all", label: "All" },
          { value: "Core Team / Staff", label: "Core Team / Staff" },
          { value: "Head / Co-Head", label: "Head / Co-Head" },
          { value: "Secretary / Treasurer", label: "Secretary / Treasurer" }
        ]
      },
      {
        key: "involved",
        label: "Terlibat Mengelola",
        options: [
          { value: "all", label: "All" },
          { value: "Ya", label: "Ya" },
          { value: "Tidak", label: "Tidak" }
        ]
      },
      {
        key: "difficulty",
        label: "Pernah Kesulitan",
        options: [
          { value: "all", label: "All" },
          { value: "Ya, pernah", label: "Ya, pernah" },
          { value: "Tidak", label: "Tidak" }
        ]
      }
    ];

    const hasActive =
      state.surveyFilters.role !== "all" ||
      state.surveyFilters.involved !== "all" ||
      state.surveyFilters.difficulty !== "all" ||
      state.searchQuery.trim() !== "";

    const pills = defs
      .map((def) => {
        const currentVal = state.surveyFilters[def.key];
        const currentOpt = def.options.find((o) => o.value === currentVal) || def.options[0];
        const isOpen = state.openPopover === `survey-filter-${def.key}`;
        const active = currentVal !== "all";

        const menu = isOpen
          ? `
            <div role="menu" aria-label="Filter ${escapeHtml(def.label)}" class="m3-popover absolute left-0 sm:right-0 sm:left-auto top-[calc(100%+6px)] min-w-[196px] py-1.5 z-40">
              ${def.options
                .map(
                  (opt) => `
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked="${opt.value === currentVal}"
                      data-action="set-survey-filter"
                      data-filter-key="${escapeHtml(def.key)}"
                      data-filter-value="${escapeHtml(opt.value)}"
                      class="w-full px-3.5 py-2 text-left text-[12.5px] flex items-center justify-between ${
                        opt.value === currentVal
                          ? "bg-[#E8F0FE] text-[#174EA6] font-semibold"
                          : "text-[#444746] hover:bg-[#F0F4F9]"
                      }"
                    >
                      <span>${escapeHtml(opt.label)}</span>
                      ${opt.value === currentVal ? `<span class="text-[#1A73E8]">${ICONS.check}</span>` : ""}
                    </button>
                  `
                )
                .join("")}
            </div>
          `
          : "";

        return `
          <div class="relative flex-shrink-0">
            <button
              type="button"
              data-action="toggle-popover"
              data-popover="survey-filter-${escapeHtml(def.key)}"
              aria-expanded="${isOpen}"
              aria-haspopup="menu"
              class="h-9 px-3.5 rounded-full text-[12.5px] inline-flex items-center gap-1.5 border transition-colors ${
                active
                  ? "bg-[#E8F0FE] border-[#AECBFA] text-[#174EA6]"
                  : "bg-white border-[#DADCE0] hover:bg-[#F0F4F9] text-[#1F1F1F]"
              }"
            >
              <span class="${active ? "text-[#174EA6]/80" : "text-[#5F6368]"}">${escapeHtml(def.label)}:</span>
              <span class="font-semibold">${escapeHtml(currentOpt.label)}</span>
              <span class="${active ? "text-[#1A73E8]" : "text-[#5F6368]"}">${ICONS.chevronDown}</span>
            </button>
            ${menu}
          </div>
        `;
      })
      .join("");

    return `
      <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-7">
        <div>
          <h1 class="text-[22px] sm:text-[24px] leading-[1.2] font-bold tracking-[-0.025em] text-[#1F1F1F]">
            Analitik Survei & Target KPI
          </h1>
          <p class="mt-1 text-[13px] text-[#5F6368]">
            Survei Internal 17–18 Nov 2026 (N = ${metrics.total}/${App.SURVEY_RESPONSES.length} Responden) & Target Proposal Bab 5.1
          </p>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          ${pills}
          <button
            type="button"
            data-action="reset-survey-filters"
            aria-label="Reset filter survei"
            title="Reset filter survei"
            ${hasActive ? "" : "disabled"}
            class="w-9 h-9 rounded-full inline-flex items-center justify-center border transition-colors ${
              hasActive
                ? "bg-[#FCE8E6] border-[#F6AEA9] text-[#D93025] hover:bg-[#FAD2CF]"
                : "bg-white border-[#E0E3EB] text-[#9AA0A6] cursor-not-allowed opacity-70"
            }"
          >
            ${ICONS.reset}
          </button>
        </div>
      </div>
    `;
  }

  function renderProposalKpiFolders() {
    const { PROPOSAL_KPIS, escapeHtml } = App;
    return PROPOSAL_KPIS.map(
      (kpi) => `
        <article
          class="folder-card"
          style="--folder-body: ${escapeHtml(kpi.bodyColor)}; --folder-tab: ${escapeHtml(kpi.tabColor)}; --folder-accent: ${escapeHtml(kpi.accentColor)}; --folder-ink: ${escapeHtml(kpi.inkColor)};"
        >
          <div class="folder-back-header">
            <div class="folder-back-tab"></div>
            <svg class="folder-back-curve" viewBox="0 0 28 18" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0 C11 0 13 11 28 11 L28 18 L0 18 Z"/>
            </svg>
            <div class="folder-back-rim"></div>
          </div>

          <div class="folder-front-wrap">
            <div class="folder-front-header">
              <div class="folder-front-tab"></div>
              <svg class="folder-front-curve" viewBox="0 0 24 11" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0 C9 0 11 11 24 11 L0 11 Z"/>
              </svg>
            </div>

            <div class="folder-front-body">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded-full bg-white/75 font-mono text-[10.5px] font-bold" style="color: ${escapeHtml(kpi.inkColor)};">
                  ${escapeHtml(kpi.code)}
                </span>
                <span class="font-mono text-[11px] font-semibold" style="color: ${escapeHtml(kpi.inkColor)};">
                  Target B12: ${escapeHtml(kpi.targetM12)}
                </span>
              </div>

              <div class="my-2">
                <h3 class="font-mono text-[14px] font-semibold text-[#1F1F1F] truncate">
                  ${escapeHtml(kpi.title)}
                </h3>
                <p class="text-[11.5px] mt-0.5 leading-snug" style="color: ${escapeHtml(kpi.inkColor)};">
                  Awal: ${escapeHtml(kpi.baseline)}
                </p>
              </div>

              <div class="folder-divider pt-2.5 flex items-center justify-between text-[11px] font-mono font-semibold" style="color: ${escapeHtml(kpi.inkColor)};">
                <span>Bulan 6: ${escapeHtml(kpi.targetM6)}</span>
                <span>Bulan 12: ${escapeHtml(kpi.targetM12)}</span>
              </div>
            </div>
          </div>
        </article>
      `
    ).join("");
  }

  function renderRoadmapTimeline() {
    const { ROADMAP_PHASES, escapeHtml } = App;
    return `
      <section aria-labelledby="roadmapHeading" class="mb-9">
        <div class="flex items-center gap-2.5 mb-4">
          <h2 id="roadmapHeading" class="text-[16px] font-semibold text-[#1F1F1F]">
            Peta Jalan Implementasi (12–18 Bulan)
          </h2>
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E6F4EA] font-mono text-[11px] font-semibold text-[#137333]">
            5 Fase
          </span>
        </div>

        <div class="bg-white rounded-[18px] border border-[#E0E3EB] p-5 shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)]">
          <div class="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
            ${ROADMAP_PHASES.map(
              (phase, idx) => `
                <div class="relative p-3.5 rounded-[14px] bg-[#F8FAFD] border border-[#E0E3EB] flex flex-col justify-between gap-2">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <span
                        class="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold"
                        style="background-color: ${escapeHtml(phase.bg)}; color: ${escapeHtml(phase.color)};"
                      >${escapeHtml(phase.period)}</span>
                      <span class="font-mono text-[10.5px] font-semibold text-[#5F6368]">0${idx + 1}</span>
                    </div>
                    <h3 class="text-[13px] font-bold text-[#1F1F1F] leading-snug">
                      ${escapeHtml(phase.title)}
                    </h3>
                    <p class="text-[11.5px] text-[#5F6368] mt-1 leading-relaxed">
                      ${escapeHtml(phase.desc)}
                    </p>
                  </div>
                  <div class="pt-2 border-t border-[#E0E3EB]/80 flex items-center gap-1.5 text-[11px] font-semibold" style="color: ${escapeHtml(phase.color)};">
                    <span class="w-1.5 h-1.5 rounded-full" style="background-color: ${escapeHtml(phase.color)};"></span>
                    <span>${escapeHtml(phase.status)}</span>
                  </div>
                </div>
              `
            ).join("")}
          </div>
        </div>
      </section>
    `;
  }

  App.Components.renderSurveyView = function renderSurveyView(state, filteredSurveyRows, metrics) {
    const { renderInsightCards, renderVoiceSection, renderDataTableSection } = App.Components;

    return `
      <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        ${renderSurveyFilterControls(state, metrics)}

        <!-- 4 Folder-Tab KPI Cards (Proposal Bab 5.1) -->
        <section aria-labelledby="kpiFoldersHeading" class="mb-9">
          <div class="flex items-center gap-2.5 mb-3.5">
            <h2 id="kpiFoldersHeading" class="text-[16px] font-semibold text-[#1F1F1F]">
              Target KPI Pengarsipan (Bab 5.1)
            </h2>
            <span class="inline-flex items-center justify-center min-w-[26px] h-[22px] px-2 rounded-full bg-[#E8F0FE] font-mono text-[11.5px] font-semibold text-[#174EA6] tabular-nums">
              4
            </span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            ${renderProposalKpiFolders()}
          </div>
        </section>

        <!-- 6 Overlapping Insight Cards -->
        <section aria-labelledby="surveyChartsHeading" class="mb-9">
          <div class="flex items-center gap-2.5 mb-4">
            <h2 id="surveyChartsHeading" class="text-[16px] font-semibold text-[#1F1F1F]">
              Visualisasi Hasil Survei
            </h2>
            <span class="inline-flex items-center justify-center min-w-[26px] h-[22px] px-2 rounded-full bg-[#E8F0FE] font-mono text-[11.5px] font-semibold text-[#174EA6] tabular-nums">
              6
            </span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
            ${renderInsightCards(state, metrics)}
          </div>
        </section>

        <!-- Peta Jalan 12-18 Bulan -->
        ${renderRoadmapTimeline()}

        <!-- Voice of Members -->
        ${renderVoiceSection(state, filteredSurveyRows, metrics)}

        <!-- Raw Data Table (12 Rows) -->
        ${renderDataTableSection(filteredSurveyRows)}
      </div>
    `;
  };
})(window.GDGoCSurvey);
