/**
 * InsightCard Component — 6 Overlapping Floe x Google M3 Visualization Cards
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  function buildDonutSvg(segments, total, centerLabel, centerSub) {
    const { escapeHtml } = App;
    const radius = 38;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const slices =
      total === 0
        ? `<circle cx="52" cy="52" r="${radius}" fill="none" stroke="#E0E3EB" stroke-width="13" />`
        : segments
            .filter((seg) => seg.count > 0)
            .map((seg) => {
              const frac = seg.count / total;
              const dash = Math.max(frac * circumference - 1.4, 0.5);
              const gap = circumference - dash;
              const html = `
                <circle
                  class="donut-slice"
                  cx="52"
                  cy="52"
                  r="${radius}"
                  fill="none"
                  stroke="${escapeHtml(seg.color)}"
                  stroke-width="13"
                  stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}"
                  stroke-dashoffset="${(-offset).toFixed(2)}"
                  transform="rotate(-90 52 52)"
                >
                  <title>${escapeHtml(seg.label)}: ${seg.count} (${seg.pct}%)</title>
                </circle>
              `;
              offset += frac * circumference;
              return html;
            })
            .join("");

    return `
      <svg class="w-[92px] h-[92px] flex-shrink-0" viewBox="0 0 104 104" role="img" aria-label="${escapeHtml(centerSub)}">
        <circle cx="52" cy="52" r="${radius}" fill="none" stroke="#F0F4F9" stroke-width="13" />
        ${slices}
        <text x="52" y="49" text-anchor="middle" fill="#1F1F1F" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700">${escapeHtml(centerLabel)}</text>
        <text x="52" y="63" text-anchor="middle" fill="#5F6368" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="600">${escapeHtml(centerSub)}</text>
      </svg>
    `;
  }

  function renderCardShell({ id, title, cover, total, validLabel, bodyHtml, isPulsed }) {
    const { ICONS, escapeHtml } = App;
    return `
      <article id="${escapeHtml(id)}" class="insight-card ${isPulsed ? "is-pulsed" : ""}">
        <div class="insight-card-inner">
          <!-- Editorial Google Geometric Mesh Cover -->
          <div class="insight-cover-wrap">
            <img src="${escapeHtml(cover)}" alt="" class="insight-cover-img" />
          </div>

          <!-- Curved White Overlapping Body -->
          <div class="insight-body-wrap">
            <div class="insight-overlap-cap" aria-hidden="true">
              <div class="insight-overlap-left"></div>
              <svg class="insight-overlap-notch" viewBox="0 0 82 23" preserveAspectRatio="none">
                <path d="M0 0 C15 0 18 22 36 22 L68 22 C76 22 80 18 82 14 L82 23 L0 23 Z"/>
              </svg>
            </div>

            <button
              type="button"
              data-action="expand-card"
              data-card-id="${escapeHtml(id)}"
              aria-label="Perluas detail ${escapeHtml(title)}"
              title="Lihat detail lengkap"
              class="insight-expand-pill"
            >
              ${ICONS.expand}
            </button>

            <div class="insight-body-content">
              <div class="flex items-center gap-1.5 text-[11.5px] text-[#5F6368] mb-1 pr-12 font-mono tabular-nums">
                <span>N = ${total}</span>
                <span class="text-[#C5CCD6]" aria-hidden="true">&bull;</span>
                <span>${escapeHtml(validLabel)}</span>
                <span class="text-[#C5CCD6]" aria-hidden="true">&bull;</span>
                <span class="inline-flex items-center gap-1 text-[#1E8E3E] font-sans font-semibold">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#34A853]" aria-hidden="true"></span>
                  Live
                </span>
              </div>

              <h3 class="font-mono text-[15px] leading-[1.35] font-semibold tracking-[-0.02em] text-[#1F1F1F] mb-4">
                ${escapeHtml(title)}
              </h3>

              <div class="flex-1 flex flex-col justify-between">
                ${bodyHtml}
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderHorizontalBars(items, compact = false) {
    const { escapeHtml } = App;
    return `
      <div class="${compact ? "space-y-1.5" : "space-y-2.5"}">
        ${items
          .map(
            (item) => `
              <div>
                <div class="flex items-center justify-between gap-2 text-[11.5px] mb-1">
                  <span class="text-[#444746] font-medium truncate" title="${escapeHtml(item.label)}">${escapeHtml(item.label)}</span>
                  <span class="font-mono text-[11px] font-semibold text-[#1F1F1F] tabular-nums flex-shrink-0">
                    ${item.count} <span class="text-[#5F6368] font-normal">(${item.pct}%)</span>
                  </span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-[#F0F4F9] overflow-hidden">
                  <div
                    class="bar-fill h-full rounded-full"
                    style="width: ${item.pct}%; background-color: ${escapeHtml(item.color)};"
                  ></div>
                </div>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  }

  function renderTakeawayFooter(label, value, toneBg, toneText) {
    const { escapeHtml } = App;
    return `
      <div class="mt-4 pt-2.5 border-t border-[#F0F4F9] flex items-center justify-between gap-2 text-[11.5px]">
        <span class="text-[#5F6368] truncate">${escapeHtml(label)}</span>
        <span
          class="px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold tabular-nums flex-shrink-0"
          style="background-color: ${escapeHtml(toneBg)}; color: ${escapeHtml(toneText)};"
        >
          ${escapeHtml(value)}
        </span>
      </div>
    `;
  }

  App.Components.renderInsightCards = function renderInsightCards(state, metrics) {
    const { escapeHtml } = App;
    const total = metrics.total;
    const validLabel = total > 0 ? "100% Valid" : "0 Data";

    /* 1. Distribusi Jabatan (Donut) */
    const rolesBody = `
      <div class="flex items-center gap-3">
        ${buildDonutSvg(metrics.roles, total, String(total), "Responden")}
        <div class="flex-1 min-w-0 space-y-2">
          ${metrics.roles
            .map(
              (r) => `
                <div class="flex items-center justify-between gap-1.5 text-[11.5px]">
                  <span class="flex items-center gap-1.5 min-w-0">
                    <span class="w-2 h-2 rounded-full flex-shrink-0" style="background-color: ${escapeHtml(r.color)};"></span>
                    <span class="text-[#444746] truncate" title="${escapeHtml(r.label)}">${escapeHtml(r.label)}</span>
                  </span>
                  <span class="font-mono text-[11px] font-semibold text-[#1F1F1F] tabular-nums flex-shrink-0">
                    ${r.count} <span class="text-[#5F6368] font-normal">(${r.pct}%)</span>
                  </span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      ${renderTakeawayFooter("Dominasi responden", `Core Team ${metrics.roles[0].pct}%`, "#E8F0FE", "#174EA6")}
    `;

    /* 2. Keterlibatan vs Kesulitan (Grouped Comparison) */
    const involvementBody = `
      <div class="space-y-3">
        <div class="p-3 rounded-[14px] bg-[#F8FAFD] border border-[#E0E3EB]">
          <div class="flex items-center justify-between text-[12px] mb-1.5">
            <span class="font-semibold text-[#1F1F1F]">Terlibat Mengelola Arsip</span>
            <span class="font-mono text-[11.5px] font-semibold text-[#1A73E8] tabular-nums">${metrics.involved.yesPct}% Ya</span>
          </div>
          <div class="w-full h-2.5 rounded-full bg-[#E8F0FE] overflow-hidden flex">
            <div class="bar-fill h-full bg-[#1A73E8]" style="width: ${metrics.involved.yesPct}%"></div>
            <div class="bar-fill h-full bg-[#D2E3FC]" style="width: ${metrics.involved.noPct}%"></div>
          </div>
          <div class="mt-1.5 flex items-center justify-between text-[11px] font-mono tabular-nums">
            <span class="text-[#174EA6] font-semibold">Ya: ${metrics.involved.yes} (${metrics.involved.yesPct}%)</span>
            <span class="text-[#5F6368]">Tidak: ${metrics.involved.no} (${metrics.involved.noPct}%)</span>
          </div>
        </div>

        <div class="p-3 rounded-[14px] bg-[#F8FAFD] border border-[#E0E3EB]">
          <div class="flex items-center justify-between text-[12px] mb-1.5">
            <span class="font-semibold text-[#1F1F1F]">Pernah Kesulitan Akses</span>
            <span class="font-mono text-[11.5px] font-semibold text-[#D93025] tabular-nums">${metrics.difficultyToggle.yesPct}% Ya</span>
          </div>
          <div class="w-full h-2.5 rounded-full bg-[#FCE8E6] overflow-hidden flex">
            <div class="bar-fill h-full bg-[#D93025]" style="width: ${metrics.difficultyToggle.yesPct}%"></div>
            <div class="bar-fill h-full bg-[#FAD2CF]" style="width: ${metrics.difficultyToggle.noPct}%"></div>
          </div>
          <div class="mt-1.5 flex items-center justify-between text-[11px] font-mono tabular-nums">
            <span class="text-[#A50E0E] font-semibold">Ya: ${metrics.difficultyToggle.yes} (${metrics.difficultyToggle.yesPct}%)</span>
            <span class="text-[#5F6368]">Tidak: ${metrics.difficultyToggle.no} (${metrics.difficultyToggle.noPct}%)</span>
          </div>
        </div>
      </div>
      ${renderTakeawayFooter("Rasio kendala akses", `${metrics.difficultyToggle.yes}/${total} pengurus`, "#FCE8E6", "#A50E0E")}
    `;

    /* 3. Top Kendala Pengarsipan (Ranked Horizontal Progress Bars) */
    const difficultiesBody = `
      ${renderHorizontalBars(metrics.difficulties)}
      ${renderTakeawayFooter("Kendala utama", `Periode lalu ${metrics.highlights.prevPeriodDiffPct}%`, "#FCE8E6", "#A50E0E")}
    `;

    /* 4. Lokasi Penyimpanan Saat Ini (Multi-select Horizontal Bar Chart) */
    const storageBody = `
      ${renderHorizontalBars(metrics.storage, true)}
      ${renderTakeawayFooter("Penyimpanan dominan", `Shared Drive ${metrics.highlights.sharedDrivePct}%`, "#FEF7E0", "#7A4F01")}
    `;

    /* 5. Waktu Pencarian Dokumen (Donut + Legend) */
    const fastPct = metrics.searchTimes[0] ? metrics.searchTimes[0].pct : 0;
    const searchTimeBody = `
      <div class="flex items-center gap-3">
        ${buildDonutSvg(metrics.searchTimes, total, `${fastPct}%`, "< 5 menit")}
        <div class="flex-1 min-w-0 space-y-2">
          ${metrics.searchTimes
            .map(
              (t) => `
                <div class="flex items-center justify-between gap-1.5 text-[11.5px]">
                  <span class="flex items-center gap-1.5 min-w-0">
                    <span class="w-2 h-2 rounded-full flex-shrink-0" style="background-color: ${escapeHtml(t.color)};"></span>
                    <span class="text-[#444746] truncate" title="${escapeHtml(t.label)}">${escapeHtml(t.label)}</span>
                  </span>
                  <span class="font-mono text-[11px] font-semibold text-[#1F1F1F] tabular-nums flex-shrink-0">
                    ${t.count} <span class="text-[#5F6368] font-normal">(${t.pct}%)</span>
                  </span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      ${renderTakeawayFooter("Gagal temukan file", `${metrics.highlights.failedFindPct}% responden`, "#FCE8E6", "#A50E0E")}
    `;

    /* 6. Skor Minat & Prioritas Fitur (Combined Highlight) */
    const interestBody = `
      <div class="space-y-3">
        <!-- Interest Scale 1-5 Strip -->
        <div class="p-2.5 rounded-[14px] bg-[#E6F4EA]/60 border border-[#CEEAD6]">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[11.5px] font-semibold text-[#137333]">Skala Minat Sistem (1–5)</span>
            <span class="font-mono text-[12.5px] font-bold text-[#137333] tabular-nums">
              ${escapeHtml(metrics.avgInterest)} / 5.0
            </span>
          </div>
          <div class="grid grid-cols-4 gap-1.5">
            ${[
              { label: "Skor 5", item: metrics.interestScale[0], bg: "#1E8E3E", fg: "#FFFFFF" },
              { label: "Skor 4", item: metrics.interestScale[1], bg: "#34A853", fg: "#FFFFFF" },
              { label: "Skor 3", item: metrics.interestScale[2], bg: "#FEEFC3", fg: "#7A4F01" },
              {
                label: "Skor 1–2",
                item: {
                  count: metrics.interestScale[3].count + metrics.interestScale[4].count,
                  pct: App.pct(metrics.interestScale[3].count + metrics.interestScale[4].count, total)
                },
                bg: "#FFFFFF",
                fg: "#5F6368"
              }
            ]
              .map(
                (bucket) => `
                  <div
                    class="rounded-[9px] px-1.5 py-1 text-center border border-black/[0.05]"
                    style="background-color: ${bucket.bg}; color: ${bucket.fg};"
                  >
                    <div class="font-mono text-[11.5px] font-bold tabular-nums">${bucket.item.count}</div>
                    <div class="text-[9.5px] opacity-90">${bucket.label}</div>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>

        <!-- Top Requested Features -->
        <div>
          <div class="text-[11px] font-semibold text-[#5F6368] mb-1.5">Prioritas Fitur (Multi-pilih)</div>
          ${renderHorizontalBars(metrics.features, true)}
        </div>
      </div>
    `;

    const cards = [
      {
        id: "card-roles",
        title: "Distribusi Jabatan",
        cover: "assets/covers/google-blue-mesh.svg",
        bodyHtml: rolesBody
      },
      {
        id: "card-involvement",
        title: "Keterlibatan vs Kesulitan",
        cover: "assets/covers/google-dual-wave.svg",
        bodyHtml: involvementBody
      },
      {
        id: "card-difficulties",
        title: "Top Kendala Pengarsipan",
        cover: "assets/covers/google-red-grid.svg",
        bodyHtml: difficultiesBody
      },
      {
        id: "card-storage",
        title: "Lokasi Penyimpanan Saat Ini",
        cover: "assets/covers/google-yellow-grid.svg",
        bodyHtml: storageBody
      },
      {
        id: "card-searchtime",
        title: "Waktu Pencarian Dokumen",
        cover: "assets/covers/google-amber-wave.svg",
        bodyHtml: searchTimeBody
      },
      {
        id: "card-interest",
        title: "Skor Minat & Prioritas Fitur",
        cover: "assets/covers/google-green-mesh.svg",
        bodyHtml: interestBody
      }
    ];

    return cards
      .map((card) =>
        renderCardShell({
          ...card,
          total,
          validLabel,
          isPulsed: state.highlightedTarget === card.id
        })
      )
      .join("");
  };
})(window.GDGoCSurvey);
