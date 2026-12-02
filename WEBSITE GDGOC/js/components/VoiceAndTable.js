/**
 * VoiceAndTable Component — Section 3 (Voice of Members) & Section 4 (Data Responden)
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  function getRoleChipStyle(roleShort) {
    if (roleShort === "Head / Co-Head") {
      return "bg-[#E6F4EA] text-[#137333] border-[#CEEAD6]";
    }
    if (roleShort === "Secretary / Treasurer") {
      return "bg-[#FEF7E0] text-[#7A4F01] border-[#FEEFC3]";
    }
    return "bg-[#E8F0FE] text-[#174EA6] border-[#D2E3FC]";
  }

  function getTimeChipStyle(searchTime) {
    if (searchTime === "< 5 menit") {
      return "bg-[#E6F4EA] text-[#137333]";
    }
    if (searchTime === "5–15 menit") {
      return "bg-[#E8F0FE] text-[#174EA6]";
    }
    if (searchTime === "15–30 menit") {
      return "bg-[#FEF7E0] text-[#7A4F01]";
    }
    return "bg-[#FCE8E6] text-[#A50E0E]";
  }

  function getScoreChipStyle(score) {
    if (score >= 5) return "bg-[#1E8E3E] text-white";
    if (score === 4) return "bg-[#E6F4EA] text-[#137333] border border-[#CEEAD6]";
    return "bg-[#FEF7E0] text-[#7A4F01] border border-[#FEEFC3]";
  }

  App.Components.renderVoiceSection = function renderVoiceSection(state, rows, metrics) {
    const { ICONS, escapeHtml, isSubstantiveSuggestion } = App;
    const substantive = metrics.substantiveSuggestions;
    const displayRows = state.showAllSuggestions ? rows : substantive;

    const accentPalette = ["#1A73E8", "#34A853", "#F9AB00", "#EA4335"];

    const quotesHtml =
      displayRows.length === 0
        ? `
          <div class="rounded-[18px] bg-white border border-dashed border-[#DADCE0] px-6 py-8 text-center">
            <p class="text-[13px] text-[#5F6368]">
              Tidak ada saran terbuka pada filter aktif saat ini.
            </p>
          </div>
        `
        : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${displayRows
              .map((row, idx) => {
                const isSubstantive = isSubstantiveSuggestion(row.suggestion);
                const dotColor = accentPalette[idx % accentPalette.length];
                const textDisplay = isSubstantive
                  ? `“${escapeHtml(row.suggestion)}”`
                  : `<span class="italic text-[#5F6368]">Tidak ada saran tambahan (${escapeHtml(row.suggestion || "kosong")})</span>`;

                return `
                  <article class="bg-white rounded-[18px] border border-[#E0E3EB] p-5 shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_12px_rgba(60,64,67,0.03)] hover:shadow-[0_4px_16px_rgba(60,64,67,0.1)] transition-shadow flex flex-col justify-between gap-4">
                    <div class="flex items-start gap-3">
                      <span
                        class="w-8 h-8 rounded-[10px] inline-flex items-center justify-center flex-shrink-0 mt-0.5"
                        style="background-color: ${dotColor}18; color: ${dotColor};"
                      >
                        ${ICONS.quote}
                      </span>
                      <p class="text-[14px] leading-[1.6] text-[#1F1F1F]">
                        ${textDisplay}
                      </p>
                    </div>

                    <div class="pt-3 border-t border-[#F0F4F9] flex items-center justify-between gap-2 flex-wrap">
                      <div class="flex items-center gap-2">
                        <span class="font-mono text-[11px] font-semibold text-[#5F6368]">#${row.id}</span>
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getRoleChipStyle(row.roleShort)}">
                          ${escapeHtml(row.roleShort)}
                        </span>
                      </div>
                      <span class="font-mono text-[11px] text-[#5F6368] tabular-nums">
                        ${escapeHtml(row.timestamp)}
                      </span>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        `;

    return `
      <section id="section-voice" aria-labelledby="voiceHeading" class="mb-9">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-2.5">
            <h2 id="voiceHeading" class="text-[16px] font-semibold tracking-[-0.015em] text-[#1F1F1F]">
              Saran & Harapan Pengurus
            </h2>
            <span class="inline-flex items-center justify-center min-w-[26px] h-[22px] px-2 rounded-full bg-[#E8F0FE] font-mono text-[11.5px] font-semibold text-[#174EA6] tabular-nums">
              ${displayRows.length}
            </span>
          </div>

          <button
            type="button"
            data-action="toggle-all-suggestions"
            aria-pressed="${state.showAllSuggestions}"
            class="self-start sm:self-auto h-8 px-3.5 rounded-full text-[12px] font-medium border transition-colors active:scale-[0.98] ${
              state.showAllSuggestions
                ? "bg-[#C2E7FF] border-[#7FCFFF] text-[#001D35]"
                : "bg-white border-[#DADCE0] text-[#444746] hover:bg-[#F0F4F9]"
            }"
          >
            ${
              state.showAllSuggestions
                ? `Tampilkan saran substantif saja (${substantive.length})`
                : `Tampilkan semua responden (${rows.length})`
            }
          </button>
        </div>

        ${quotesHtml}
      </section>
    `;
  };

  App.Components.renderDataTableSection = function renderDataTableSection(rows) {
    const { escapeHtml } = App;

    const bodyRows =
      rows.length === 0
        ? `
          <tr>
            <td colspan="6" class="px-5 py-10 text-center text-[13px] text-[#5F6368]">
              Tidak ada responden yang sesuai dengan filter atau pencarian saat ini.
            </td>
          </tr>
        `
        : rows
            .map((row) => {
              const shortTime =
                row.searchTime === "Tidak pernah berhasil menemukan dokumen yang dicari"
                  ? "Gagal menemukan"
                  : row.searchTime;

              const featureTags = row.neededFeatures
                .slice(0, 3)
                .map(
                  (feat) =>
                    `<span class="inline-block px-2 py-0.5 rounded-full bg-[#F0F4F9] text-[#444746] text-[10.5px] font-medium">${escapeHtml(feat)}</span>`
                )
                .join("");

              const extraCount =
                row.neededFeatures.length > 3
                  ? `<span class="inline-block px-2 py-0.5 rounded-full bg-[#E8F0FE] text-[#174EA6] font-mono text-[10.5px] font-semibold">+${row.neededFeatures.length - 3}</span>`
                  : "";

              return `
                <tr class="hover:bg-[#F8FAFD] transition-colors">
                  <td class="py-3 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      data-action="inspect-respondent"
                      data-respondent-id="${row.id}"
                      class="font-mono text-[12px] font-semibold text-[#1A73E8] hover:underline"
                    >
                      #${String(row.id).padStart(2, "0")}
                    </button>
                    <div class="font-mono text-[10.5px] text-[#5F6368] tabular-nums">${escapeHtml(row.timestamp)}</div>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getRoleChipStyle(row.roleShort)}">
                      ${escapeHtml(row.roleShort)}
                    </span>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap text-[12px]">
                    <div class="flex items-center gap-1.5">
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        row.involvedInArchiving === "Ya"
                          ? "bg-[#E8F0FE] text-[#174EA6]"
                          : "bg-[#F0F4F9] text-[#5F6368]"
                      }">Kelola: ${escapeHtml(row.involvedInArchiving)}</span>
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        row.experiencedDifficulty === "Ya, pernah"
                          ? "bg-[#FCE8E6] text-[#A50E0E]"
                          : "bg-[#F0F4F9] text-[#5F6368]"
                      }">Kendala: ${row.experiencedDifficulty === "Ya, pernah" ? "Ya" : "Tidak"}</span>
                    </div>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium ${getTimeChipStyle(row.searchTime)}">
                      ${escapeHtml(shortTime)}
                    </span>
                  </td>
                  <td class="py-3 px-3 whitespace-nowrap text-center">
                    <span class="inline-flex items-center justify-center w-7 h-7 rounded-full font-mono text-[12px] font-bold tabular-nums ${getScoreChipStyle(row.interestScore)}">
                      ${row.interestScore}
                    </span>
                  </td>
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-1 flex-wrap max-w-[300px]">
                      ${featureTags}
                      ${extraCount}
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("");

    return `
      <section id="section-table" aria-labelledby="tableHeading">
        <div class="flex items-center justify-between gap-3 mb-4">
          <div class="flex items-center gap-2.5">
            <h2 id="tableHeading" class="text-[16px] font-semibold tracking-[-0.015em] text-[#1F1F1F]">
              Data Responden
            </h2>
            <span class="inline-flex items-center justify-center min-w-[26px] h-[22px] px-2 rounded-full bg-[#F0F4F9] font-mono text-[11.5px] font-semibold text-[#444746] tabular-nums">
              ${rows.length}
            </span>
          </div>
          <span class="text-[12px] text-[#5F6368] hidden sm:inline">
            Klik nomor ID responden untuk melihat rincian jawaban lengkap
          </span>
        </div>

        <div class="bg-white rounded-[18px] border border-[#E0E3EB] shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)] overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead class="bg-[#F8FAFD] border-b border-[#E0E3EB] text-[11.5px] font-semibold text-[#5F6368]">
                <tr>
                  <th class="py-3 px-4">ID & Waktu</th>
                  <th class="py-3 px-3">Jabatan</th>
                  <th class="py-3 px-3">Status Keterlibatan</th>
                  <th class="py-3 px-3">Waktu Cari</th>
                  <th class="py-3 px-3 text-center">Minat</th>
                  <th class="py-3 px-4">Fitur Dibutuhkan</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#F0F4F9] text-[12.5px] text-[#1F1F1F]">
                ${bodyRows}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  };
})(window.GDGoCSurvey);
