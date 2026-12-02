/**
 * AdminViews Component — View 4 (Hak Akses & Matrix + Backup Otomatis, Secretary/Treasurer Only)
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  App.Components.renderAdminAccessView = function renderAdminAccessView(state) {
    const { ICONS, RBAC_MATRIX, PERIODS, escapeHtml } = App;

    const matrixRows = RBAC_MATRIX.map(
      (r) => `
        <tr class="hover:bg-[#F8FAFD] transition-colors">
          <td class="py-3.5 px-4 whitespace-nowrap">
            <span
              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold"
              style="background-color: ${escapeHtml(r.badgeBg)}; color: ${escapeHtml(r.badgeText)};"
            >${escapeHtml(r.role)}</span>
          </td>
          <td class="py-3.5 px-3 text-[12.5px] text-[#1F1F1F]">${escapeHtml(r.upload)}</td>
          <td class="py-3.5 px-3 text-[12.5px] text-[#1F1F1F]">${escapeHtml(r.edit)}</td>
          <td class="py-3.5 px-3 text-[12.5px] text-[#1F1F1F]">${escapeHtml(r.del)}</td>
          <td class="py-3.5 px-3 text-[12.5px] font-semibold ${r.lock === "Ya" ? "text-[#137333]" : "text-[#5F6368]"}">${escapeHtml(r.lock)}</td>
          <td class="py-3.5 px-4 text-[12.5px] font-semibold ${r.backup === "Ya" ? "text-[#137333]" : "text-[#5F6368]"}">${escapeHtml(r.backup)}</td>
        </tr>
      `
    ).join("");

    const periodLockCards = PERIODS.map((period) => {
      const isLocked = Boolean(state.periodLocks[period]);
      const docCount = state.docs.filter((d) => d.period === period).length;
      return `
        <div class="p-4 rounded-[16px] bg-white border border-[#E0E3EB] flex items-center justify-between gap-4 shadow-[0_1px_2px_rgba(60,64,67,0.04)]">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono text-[14.5px] font-bold text-[#1F1F1F]">${escapeHtml(period)}</span>
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                isLocked ? "bg-[#FEF7E0] text-[#7A4F01]" : "bg-[#E6F4EA] text-[#137333]"
              }">
                ${isLocked ? `${ICONS.lock} Read-Only` : "Aktif"}
              </span>
            </div>
            <p class="text-[12px] text-[#5F6368] mt-1 font-mono">${docCount} dokumen tersimpan</p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked="${isLocked}"
            data-action="toggle-period-lock"
            data-period="${escapeHtml(period)}"
            class="h-9 px-4 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 border transition-colors active:scale-[0.98] ${
              isLocked
                ? "bg-[#FEF7E0] border-[#F6D57A] text-[#7A4F01] hover:bg-[#FEEFC3]"
                : "bg-[#F0F4F9] border-[#DADCE0] text-[#1F1F1F] hover:bg-[#E8F0FE] hover:text-[#174EA6]"
            }"
          >
            ${isLocked ? ICONS.unlock : ICONS.lock}
            <span>${isLocked ? "Buka Kunci" : "Kunci Read-Only"}</span>
          </button>
        </div>
      `;
    }).join("");

    return `
      <div class="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-8">
        <div>
          <h1 class="text-[22px] sm:text-[24px] font-bold tracking-[-0.025em] text-[#1F1F1F]">
            Hak Akses & Matrix RBAC
          </h1>
          <p class="mt-1 text-[13px] text-[#5F6368]">
            Konfigurasi otorisasi peran pengurus dan penguncian arsip antarperiode (Khusus Secretary / Treasurer).
          </p>
        </div>

        <!-- RBAC Matrix Table -->
        <section aria-labelledby="rbacHeading">
          <h2 id="rbacHeading" class="text-[15.5px] font-semibold text-[#1F1F1F] mb-3.5">
            Matriks Hak Akses Peran
          </h2>
          <div class="bg-white rounded-[18px] border border-[#E0E3EB] shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)] overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead class="bg-[#F8FAFD] border-b border-[#E0E3EB] text-[11.5px] font-semibold text-[#5F6368]">
                  <tr>
                    <th class="py-3 px-4">Peran (Role)</th>
                    <th class="py-3 px-3">Unggah</th>
                    <th class="py-3 px-3">Edit</th>
                    <th class="py-3 px-3">Hapus</th>
                    <th class="py-3 px-3">Kunci Periode</th>
                    <th class="py-3 px-4">Konfigurasi Backup</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#F0F4F9]">
                  ${matrixRows}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- Period Lock Controls -->
        <section aria-labelledby="lockHeading">
          <h2 id="lockHeading" class="text-[15.5px] font-semibold text-[#1F1F1F] mb-3.5">
            Kontrol Kunci Periode (Read-Only Serah Terima)
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${periodLockCards}
          </div>
        </section>
      </div>
    `;
  };

  App.Components.renderAdminBackupView = function renderAdminBackupView(state) {
    const { ICONS, PERIODS, escapeHtml } = App;
    const latestSync = state.backupLogs[0];

    const exportOptions = ["all", ...PERIODS]
      .map(
        (p) =>
          `<option value="${escapeHtml(p)}" ${state.exportPeriod === p ? "selected" : ""}>${
            p === "all" ? `Semua Periode (${state.docs.length} berkas)` : `${p} (${state.docs.filter((d) => d.period === p).length} berkas)`
          }</option>`
      )
      .join("");

    const logRows = state.backupLogs
      .map(
        (log) => `
          <tr class="hover:bg-[#F8FAFD] transition-colors">
            <td class="py-3 px-4 font-mono text-[12px] text-[#1F1F1F] whitespace-nowrap">${escapeHtml(log.timestamp)}</td>
            <td class="py-3 px-3 text-[12.5px]">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                log.type === "Manual" ? "bg-[#E8F0FE] text-[#174EA6]" : "bg-[#F0F4F9] text-[#444746]"
              }">${escapeHtml(log.type)}</span>
            </td>
            <td class="py-3 px-3 font-mono text-[12px] text-[#444746]">${escapeHtml(log.period)}</td>
            <td class="py-3 px-3 font-mono text-[12px] text-[#1F1F1F] tabular-nums">${log.docsCount} berkas</td>
            <td class="py-3 px-3 text-[12.5px] text-[#5F6368]">${escapeHtml(log.actor)}</td>
            <td class="py-3 px-4 text-right">
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333] text-[11px] font-semibold">
                ${ICONS.checkCircle} ${escapeHtml(log.status)}
              </span>
            </td>
          </tr>
        `
      )
      .join("");

    return `
      <div class="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-8">
        <div>
          <h1 class="text-[22px] sm:text-[24px] font-bold tracking-[-0.025em] text-[#1F1F1F]">
            Backup Otomatis & Ekspor Arsip
          </h1>
          <p class="mt-1 text-[13px] text-[#5F6368]">
            Pencadangan berkala repositori GDGoC Archive ke Google Drive Organisasi dan ekspor arsip per periode.
          </p>
        </div>

        <!-- Sync Status & Export Cards -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- Sync Card -->
          <div class="p-6 rounded-[18px] bg-white border border-[#E0E3EB] shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)] flex flex-col justify-between gap-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <span class="w-11 h-11 rounded-[14px] bg-[#E6F4EA] text-[#1E8E3E] inline-flex items-center justify-center">
                  ${ICONS.cloudSync}
                </span>
                <div>
                  <h2 class="text-[15.5px] font-bold text-[#1F1F1F]">Tersinkronisasi</h2>
                  <p class="text-[12.5px] text-[#5F6368]">Google Drive Organisasi • GDGoC Telkom University</p>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#137333] font-mono text-[11px] font-semibold">
                100% Aman
              </span>
            </div>

            <div class="p-3.5 rounded-[14px] bg-[#F8FAFD] border border-[#E0E3EB] text-[12.5px] text-[#444746] flex items-center justify-between gap-2">
              <span>Sinkronisasi terakhir:</span>
              <span class="font-mono font-semibold text-[#1F1F1F]">
                ${latestSync ? escapeHtml(latestSync.timestamp) : "Belum ada"}
              </span>
            </div>

            <button
              type="button"
              data-action="run-backup-now"
              class="h-10 px-5 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
            >
              ${ICONS.cloudSync}
              <span>Jalankan Backup Sekarang</span>
            </button>
          </div>

          <!-- Export per Period Card -->
          <div class="p-6 rounded-[18px] bg-white border border-[#E0E3EB] shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)] flex flex-col justify-between gap-4">
            <div>
              <h2 class="text-[15.5px] font-bold text-[#1F1F1F]">Ekspor Arsip per Periode</h2>
              <p class="text-[12.5px] text-[#5F6368] mt-1">
                Unduh rekap metadata arsip resmi dalam format JSON atau CSV untuk serah terima kepengurusan.
              </p>
            </div>

            <div>
              <label for="exportPeriodSelect" class="block text-[12px] font-semibold text-[#444746] mb-1.5">
                Pilih Periode Ekspor
              </label>
              <select
                id="exportPeriodSelect"
                class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border border-[#DADCE0] font-mono text-[12.5px] text-[#1F1F1F] focus:bg-white focus:outline-none focus:border-[#1A73E8]"
              >
                ${exportOptions}
              </select>
            </div>

            <div class="flex items-center gap-2.5">
              <button
                type="button"
                data-action="export-archive"
                data-format="json"
                class="flex-1 h-10 px-4 rounded-full bg-white border border-[#DADCE0] hover:bg-[#E8F0FE] hover:border-[#AECBFA] hover:text-[#174EA6] text-[#1F1F1F] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                ${ICONS.download} <span>Ekspor JSON</span>
              </button>
              <button
                type="button"
                data-action="export-archive"
                data-format="csv"
                class="flex-1 h-10 px-4 rounded-full bg-white border border-[#DADCE0] hover:bg-[#E6F4EA] hover:border-[#CEEAD6] hover:text-[#137333] text-[#1F1F1F] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                ${ICONS.download} <span>Ekspor CSV</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Activity Audit Log -->
        <section aria-labelledby="auditLogHeading">
          <div class="flex items-center gap-2.5 mb-3.5">
            <h2 id="auditLogHeading" class="text-[15.5px] font-semibold text-[#1F1F1F]">
              Log Aktivitas Backup & Audit
            </h2>
            <span class="px-2 py-0.5 rounded-full bg-[#F0F4F9] font-mono text-[11px] font-semibold text-[#444746] tabular-nums">
              ${state.backupLogs.length}
            </span>
          </div>
          <div class="bg-white rounded-[18px] border border-[#E0E3EB] shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)] overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead class="bg-[#F8FAFD] border-b border-[#E0E3EB] text-[11.5px] font-semibold text-[#5F6368]">
                  <tr>
                    <th class="py-3 px-4">Waktu</th>
                    <th class="py-3 px-3">Tipe</th>
                    <th class="py-3 px-3">Periode</th>
                    <th class="py-3 px-3">Jumlah Berkas</th>
                    <th class="py-3 px-3">Aktor</th>
                    <th class="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#F0F4F9]">
                  ${logRows}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    `;
  };
})(window.GDGoCSurvey);
