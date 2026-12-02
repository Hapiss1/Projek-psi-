/**
 * RepositoryView Component — View 1 (Semua Berkas): 4 Pastel Folder Cards, Read-Only Banner, Card Grid & Table View
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  function renderFolderSummaryCards(state) {
    const { ICONS, escapeHtml } = App;
    const totalDocs = state.docs.length;
    const activePeriodKey = state.selectedPeriod === "all" ? "2026/2027" : state.selectedPeriod;
    const periodDocs = state.docs.filter((d) => d.period === activePeriodKey);
    const isPeriodLocked = Boolean(state.periodLocks[activePeriodKey]);
    const draftLpjDocs = state.docs.filter((d) => d.status === "Menunggu Review");

    const onTimeCount = state.docs.filter(
      (d) => App.computeTimeliness(d.eventDate, d.uploadDate).onTime
    ).length;
    const onTimePct = App.pct(onTimeCount, totalDocs);

    const uniqueUploaders = Array.from(new Set(state.docs.map((d) => d.uploader))).slice(0, 3);
    const extraUploaders = Math.max(0, new Set(state.docs.map((d) => d.uploader)).size - 3);

    const folders = [
      {
        title: "Total Dokumen",
        metric: `${totalDocs} berkas`,
        sub: "Terarsip Digital",
        footerRight: `${state.docs.filter((d) => d.status === "Terverifikasi").length} terverifikasi`,
        bodyColor: "#E8F0FE",
        tabColor: "#D2E3FC",
        accentColor: "#1A73E8",
        inkColor: "#174EA6",
        action: "select-category",
        dataAttr: `data-category="all"`,
        avatars: uniqueUploaders.map((u, idx) => ({
          label: App.getInitials(u),
          bg: ["#1A73E8", "#34A853", "#F9AB00"][idx % 3],
          fg: idx === 2 ? "#1F1F1F" : "#FFFFFF",
          title: u
        })),
        extraCount: extraUploaders
      },
      {
        title: "Periode Terpilih",
        metric: `${periodDocs.length} berkas`,
        sub: `${activePeriodKey} • ${isPeriodLocked ? "Read-Only" : "Aktif"}`,
        footerRight: isPeriodLocked ? "Terkunci" : "Bisa unggah",
        bodyColor: "#E6F4EA",
        tabColor: "#CEEAD6",
        accentColor: "#1E8E3E",
        inkColor: "#137333",
        action: "select-period",
        dataAttr: `data-period="${escapeHtml(activePeriodKey)}"`,
        avatars: [
          { label: activePeriodKey.slice(2, 4), bg: "#1E8E3E", fg: "#FFFFFF", title: activePeriodKey }
        ],
        extraCount: 0
      },
      {
        title: "Draft / Review LPJ",
        metric: `${draftLpjDocs.length} menunggu`,
        sub: `Tepat waktu <= H+7: ${onTimePct}%`,
        footerRight: `${draftLpjDocs.length} perlu cek`,
        bodyColor: "#FEF7E0",
        tabColor: "#FEEFC3",
        accentColor: "#F9AB00",
        inkColor: "#7A4F01",
        action: "select-category",
        dataAttr: `data-category="LPJ"`,
        avatars: [
          { label: "H7", bg: "#F9AB00", fg: "#1F1F1F", title: "KPI Ketepatan Unggah <= H+7" }
        ],
        extraCount: 0
      },
      {
        title: "Backup & Anti-Duplikat",
        metric: "Tersinkronisasi",
        sub: "100% Aman · Google Drive",
        footerRight: "0 file ganda",
        bodyColor: "#FCE8E6",
        tabColor: "#FAD2CF",
        accentColor: "#D93025",
        inkColor: "#A50E0E",
        action: state.activeRole === "secretary" ? "switch-view" : "open-upload-modal",
        dataAttr: state.activeRole === "secretary" ? `data-view="admin-backup"` : "",
        avatars: [
          { label: "GD", bg: "#D93025", fg: "#FFFFFF", title: "Google Drive Sync" }
        ],
        extraCount: 0
      }
    ];

    return folders
      .map((f) => {
        const avatarHtml = f.avatars
          .map(
            (a) => `
              <span
                title="${escapeHtml(a.title)}"
                class="w-6 h-6 rounded-full font-mono text-[10px] font-bold inline-flex items-center justify-center ring-2"
                style="background-color: ${escapeHtml(a.bg)}; color: ${escapeHtml(a.fg)}; --tw-ring-color: ${escapeHtml(f.bodyColor)};"
              >${escapeHtml(a.label)}</span>
            `
          )
          .join("");

        const extraBadge =
          f.extraCount > 0
            ? `<span
                class="w-6 h-6 rounded-full font-mono text-[10px] font-semibold inline-flex items-center justify-center ring-2"
                style="background-color: ${escapeHtml(f.tabColor)}; color: ${escapeHtml(f.inkColor)}; --tw-ring-color: ${escapeHtml(f.bodyColor)};"
              >+${f.extraCount}</span>`
            : "";

        return `
          <article
            class="folder-card"
            style="--folder-body: ${escapeHtml(f.bodyColor)}; --folder-tab: ${escapeHtml(f.tabColor)}; --folder-accent: ${escapeHtml(f.accentColor)}; --folder-ink: ${escapeHtml(f.inkColor)};"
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

              <div class="folder-front-body relative">
                <button
                  type="button"
                  data-action="${escapeHtml(f.action)}"
                  ${f.dataAttr}
                  aria-label="Buka ringkasan ${escapeHtml(f.title)}"
                  class="absolute inset-0 rounded-[0_16px_18px_18px] z-0"
                ></button>

                <div class="flex items-start justify-between gap-2 relative z-[1] pointer-events-none">
                  <span class="font-mono text-[12px] font-bold tabular-nums" style="color: ${escapeHtml(f.inkColor)};">
                    ${escapeHtml(f.metric)}
                  </span>
                  <span
                    class="w-7 h-7 rounded-full inline-flex items-center justify-center border border-black/[0.08] bg-white/55 flex-shrink-0"
                    style="color: ${escapeHtml(f.inkColor)};"
                    aria-hidden="true"
                  >
                    ${ICONS.dotsVertical}
                  </span>
                </div>

                <div class="my-2 relative z-[1] pointer-events-none">
                  <h3 class="font-mono text-[14.5px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#1F1F1F] truncate">
                    ${escapeHtml(f.title)}
                  </h3>
                  <p class="text-[11.5px] mt-0.5 truncate" style="color: ${escapeHtml(f.inkColor)};">
                    ${escapeHtml(f.sub)}
                  </p>
                </div>

                <div class="folder-divider pt-2.5 flex items-center justify-between gap-2 relative z-[1] pointer-events-none">
                  <div class="flex items-center -space-x-1.5">
                    ${avatarHtml}
                    ${extraBadge}
                  </div>
                  <span class="font-mono text-[11px] font-medium tabular-nums truncate" style="color: ${escapeHtml(f.inkColor)};">
                    ${escapeHtml(f.footerRight)}
                  </span>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderReadOnlyBanner(state) {
    const { ICONS, ROLES_CONFIG, escapeHtml } = App;
    if (state.selectedPeriod === "all") return "";
    const isLocked = Boolean(state.periodLocks[state.selectedPeriod]);
    if (!isLocked) return "";

    const canToggleLock = ROLES_CONFIG[state.activeRole]?.canLockPeriod;

    return `
      <div
        role="status"
        class="mb-6 px-4 py-3.5 rounded-[16px] bg-[#FEF7E0] border border-[#F6D57A] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div class="flex items-start sm:items-center gap-3 text-[13px] text-[#7A4F01]">
          <span class="w-8 h-8 rounded-full bg-[#FEEFC3] text-[#7A4F01] inline-flex items-center justify-center flex-shrink-0">
            ${ICONS.lock}
          </span>
          <p class="leading-snug">
            <strong class="font-semibold">Arsip periode ${escapeHtml(state.selectedPeriod)} terkunci (Read-Only)</strong>
            sebagai referensi serah terima kepengurusan. Perubahan dan unggahan dinonaktifkan.
          </p>
        </div>

        ${
          canToggleLock
            ? `<button
                type="button"
                data-action="toggle-period-lock"
                data-period="${escapeHtml(state.selectedPeriod)}"
                class="self-start sm:self-auto h-8 px-3.5 rounded-full bg-white border border-[#E6C56B] text-[#7A4F01] hover:bg-[#FEEFC3] text-[12px] font-semibold inline-flex items-center gap-1.5 flex-shrink-0 transition-colors active:scale-[0.98]"
              >
                ${ICONS.unlock}
                <span>Buka Kunci Periode</span>
              </button>`
            : ""
        }
      </div>
    `;
  }

  function renderStatusBadge(status) {
    const { escapeHtml } = App;
    if (status === "Terverifikasi") {
      return `<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#137333]"><span class="w-1.5 h-1.5 rounded-full bg-[#34A853]"></span>Terverifikasi</span>`;
    }
    if (status === "Menunggu Review") {
      return `<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A4F01]"><span class="w-1.5 h-1.5 rounded-full bg-[#F9AB00]"></span>Menunggu Review</span>`;
    }
    return `<span class="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5F6368]"><span class="w-1.5 h-1.5 rounded-full bg-[#9AA0A6]"></span>${escapeHtml(status)}</span>`;
  }

  function renderCardGrid(docs, state) {
    const { ICONS, escapeHtml } = App;

    return `
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
        ${docs
          .map((doc) => {
            const cat = App.getCategoryMeta(doc.category);
            const canDelete = App.canDeleteDocument(doc, state.activeRole, state.periodLocks);
            const menuKey = `doc-menu-${doc.id}`;
            const isMenuOpen = state.openPopover === menuKey;

            const menuPopover = isMenuOpen
              ? `
                <div
                  role="menu"
                  aria-label="Aksi untuk ${escapeHtml(doc.title)}"
                  class="m3-popover absolute right-3 top-[92px] w-48 py-1.5 z-40"
                >
                  <button type="button" role="menuitem" data-action="preview-doc" data-doc-id="${escapeHtml(doc.id)}" class="w-full px-3.5 py-2 text-left text-[12.5px] text-[#1F1F1F] hover:bg-[#F0F4F9] flex items-center gap-2">
                    ${ICONS.eye} <span>Preview Dokumen</span>
                  </button>
                  <button type="button" role="menuitem" data-action="download-doc" data-doc-id="${escapeHtml(doc.id)}" class="w-full px-3.5 py-2 text-left text-[12.5px] text-[#1F1F1F] hover:bg-[#F0F4F9] flex items-center gap-2">
                    ${ICONS.download} <span>Unduh Berkas</span>
                  </button>
                  <button type="button" role="menuitem" data-action="copy-doc-link" data-doc-id="${escapeHtml(doc.id)}" class="w-full px-3.5 py-2 text-left text-[12.5px] text-[#1F1F1F] hover:bg-[#F0F4F9] flex items-center gap-2">
                    ${ICONS.link} <span>Salin Tautan</span>
                  </button>
                  <button type="button" role="menuitem" data-action="toggle-pin" data-doc-id="${escapeHtml(doc.id)}" class="w-full px-3.5 py-2 text-left text-[12.5px] text-[#1F1F1F] hover:bg-[#F0F4F9] flex items-center gap-2">
                    ${doc.isPinned ? ICONS.starFilled : ICONS.starOutline}
                    <span>${doc.isPinned ? "Lepas Sematan" : "Sematkan Berkas"}</span>
                  </button>
                  ${
                    canDelete
                      ? `
                        <div class="my-1 border-t border-[#E0E3EB]"></div>
                        <button type="button" role="menuitem" data-action="request-delete-doc" data-doc-id="${escapeHtml(doc.id)}" class="w-full px-3.5 py-2 text-left text-[12.5px] text-[#D93025] hover:bg-[#FCE8E6]/60 flex items-center gap-2">
                          ${ICONS.trash} <span>Hapus Dokumen</span>
                        </button>
                      `
                      : ""
                  }
                </div>
              `
              : "";

            return `
              <article class="insight-card group" data-doc-card="${escapeHtml(doc.id)}">
                <div class="insight-card-inner">
                  <button
                    type="button"
                    data-action="preview-doc"
                    data-doc-id="${escapeHtml(doc.id)}"
                    aria-label="Buka preview ${escapeHtml(doc.title)}"
                    class="insight-cover-wrap w-full block text-left p-0 border-0"
                  >
                    <img src="${escapeHtml(cat.cover)}" alt="" class="insight-cover-img" />
                  </button>

                  <div class="insight-body-wrap">
                    <div class="insight-overlap-cap" aria-hidden="true">
                      <div class="insight-overlap-left"></div>
                      <svg class="insight-overlap-notch" viewBox="0 0 82 23" preserveAspectRatio="none">
                        <path d="M0 0 C15 0 18 22 36 22 L68 22 C76 22 80 18 82 14 L82 23 L0 23 Z"/>
                      </svg>
                    </div>

                    <button
                      type="button"
                      data-action="toggle-popover"
                      data-popover="${escapeHtml(menuKey)}"
                      aria-label="Menu berkas ${escapeHtml(doc.title)}"
                      aria-expanded="${isMenuOpen}"
                      aria-haspopup="menu"
                      class="insight-expand-pill"
                    >
                      ${ICONS.dotsVertical}
                    </button>

                    <div class="insight-body-content flex-1 justify-between">
                      <div>
                        <div class="flex items-center gap-2 text-[11px] text-[#5F6368] mb-1.5 pr-12 flex-wrap">
                          <span class="font-mono font-semibold text-[#1F1F1F]">${escapeHtml(doc.period)}</span>
                          <span aria-hidden="true">&bull;</span>
                          ${renderStatusBadge(doc.status)}
                        </div>

                        <button
                          type="button"
                          data-action="preview-doc"
                          data-doc-id="${escapeHtml(doc.id)}"
                          class="text-left w-full group/title"
                        >
                          <h3 class="font-mono text-[14.5px] leading-[1.35] font-semibold tracking-[-0.02em] text-[#1F1F1F] group-hover/title:text-[#1A73E8] transition-colors line-clamp-2">
                            ${escapeHtml(doc.title)}
                          </h3>
                        </button>

                        <p class="mt-1.5 font-mono text-[10.5px] text-[#5F6368] truncate" title="${escapeHtml(doc.standardFilename)}">
                          ${escapeHtml(doc.standardFilename)}
                        </p>

                        <div class="mt-3 flex items-center gap-1.5 flex-wrap">
                          <span
                            class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                            style="background-color: ${escapeHtml(cat.bg)}; color: ${escapeHtml(cat.text)};"
                          >${escapeHtml(doc.category)}</span>
                          <span class="px-2.5 py-0.5 rounded-full bg-[#F0F4F9] text-[#444746] text-[11px] font-medium">
                            ${escapeHtml(doc.division)}
                          </span>
                          <span class="px-2 py-0.5 rounded-full bg-[#F8FAFD] border border-[#E0E3EB] font-mono text-[10.5px] font-semibold text-[#444746]">
                            ${escapeHtml(doc.version)}
                          </span>
                        </div>
                      </div>

                      <div class="mt-4 pt-3 border-t border-[#F0F4F9] flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                          <span
                            class="w-6 h-6 rounded-full font-mono text-[10px] font-bold text-white inline-flex items-center justify-center flex-shrink-0"
                            style="background-color: ${escapeHtml(cat.color)};"
                          >${escapeHtml(App.getInitials(doc.uploader))}</span>
                          <span class="text-[11.5px] text-[#5F6368] truncate">${escapeHtml(doc.uploader)}</span>
                        </div>

                        <div class="flex items-center gap-1.5 flex-shrink-0">
                          <span class="font-mono text-[11px] text-[#5F6368] tabular-nums">${doc.sizeMB.toFixed(1)} MB</span>
                          <button
                            type="button"
                            data-action="toggle-pin"
                            data-doc-id="${escapeHtml(doc.id)}"
                            aria-label="${doc.isPinned ? "Lepas sematan" : "Sematkan"} ${escapeHtml(doc.title)}"
                            class="p-1 rounded-full hover:bg-[#F0F4F9] transition-colors ${doc.isPinned ? "text-[#FBBC04]" : "text-[#9AA0A6] hover:text-[#5F6368]"}"
                          >
                            ${doc.isPinned ? ICONS.starFilled : ICONS.starOutline}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                ${menuPopover}
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderTableView(docs, state) {
    const { ICONS, escapeHtml } = App;

    return `
      <div class="bg-white rounded-[18px] border border-[#E0E3EB] shadow-[0_1px_2px_rgba(60,64,67,0.05),0_4px_14px_rgba(60,64,67,0.04)] overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="bg-[#F8FAFD] border-b border-[#E0E3EB] text-[11.5px] font-semibold text-[#5F6368]">
              <tr>
                <th class="py-3 px-4">Nama Dokumen & Standar Penamaan</th>
                <th class="py-3 px-3">Kategori</th>
                <th class="py-3 px-3">Divisi</th>
                <th class="py-3 px-3">Periode</th>
                <th class="py-3 px-3">Diunggah Oleh</th>
                <th class="py-3 px-3">Ukuran</th>
                <th class="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#F0F4F9] text-[12.5px] text-[#1F1F1F]">
              ${docs
                .map((doc) => {
                  const cat = App.getCategoryMeta(doc.category);
                  const canDelete = App.canDeleteDocument(doc, state.activeRole, state.periodLocks);
                  const isLocked = Boolean(state.periodLocks[doc.period]);

                  return `
                    <tr class="hover:bg-[#F8FAFD] transition-colors" data-doc-row="${escapeHtml(doc.id)}">
                      <td class="py-3 px-4 max-w-[330px]">
                        <div class="flex items-start gap-2.5 min-w-0">
                          <button
                            type="button"
                            data-action="toggle-pin"
                            data-doc-id="${escapeHtml(doc.id)}"
                            aria-label="${doc.isPinned ? "Lepas sematan" : "Sematkan"} ${escapeHtml(doc.title)}"
                            class="mt-0.5 p-1 rounded-full hover:bg-[#F0F4F9] flex-shrink-0 ${doc.isPinned ? "text-[#FBBC04]" : "text-[#9AA0A6]"}"
                          >
                            ${doc.isPinned ? ICONS.starFilled : ICONS.starOutline}
                          </button>
                          <div class="min-w-0 flex-1 overflow-hidden">
                            <button
                              type="button"
                              data-action="preview-doc"
                              data-doc-id="${escapeHtml(doc.id)}"
                              class="w-full max-w-full text-left font-semibold text-[#1F1F1F] hover:text-[#1A73E8] transition-colors flex items-center gap-1.5 min-w-0"
                            >
                              <span class="truncate min-w-0">${escapeHtml(doc.title)}</span>
                              <span class="px-1.5 py-0.5 rounded bg-[#F0F4F9] font-mono text-[10px] font-semibold text-[#444746] flex-shrink-0">${escapeHtml(doc.version)}</span>
                            </button>
                            <div class="font-mono text-[10.5px] text-[#5F6368] truncate mt-0.5" title="${escapeHtml(doc.standardFilename)}">
                              ${escapeHtml(doc.standardFilename)}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td class="py-3 px-3 whitespace-nowrap">
                        <span
                          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                          style="background-color: ${escapeHtml(cat.bg)}; color: ${escapeHtml(cat.text)};"
                        >${escapeHtml(doc.category)}</span>
                      </td>

                      <td class="py-3 px-3 whitespace-nowrap text-[#444746] font-medium">
                        ${escapeHtml(doc.division)}
                      </td>

                      <td class="py-3 px-3 whitespace-nowrap">
                        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold ${
                          isLocked ? "bg-[#FEF7E0] text-[#7A4F01]" : "bg-[#E6F4EA] text-[#137333]"
                        }">
                          ${isLocked ? ICONS.lock : ""}
                          ${escapeHtml(doc.period)}
                        </span>
                      </td>

                      <td class="py-3 px-3 whitespace-nowrap text-[#5F6368]">
                        ${escapeHtml(doc.uploader)}
                      </td>

                      <td class="py-3 px-3 whitespace-nowrap font-mono text-[12px] text-[#444746] tabular-nums">
                        ${doc.sizeMB.toFixed(1)} MB
                      </td>

                      <td class="py-3 px-4 whitespace-nowrap text-right">
                        <div class="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            data-action="preview-doc"
                            data-doc-id="${escapeHtml(doc.id)}"
                            title="Preview Dokumen"
                            aria-label="Preview ${escapeHtml(doc.title)}"
                            class="p-1.5 rounded-full text-[#5F6368] hover:text-[#1A73E8] hover:bg-[#E8F0FE] transition-colors"
                          >
                            ${ICONS.eye}
                          </button>
                          <button
                            type="button"
                            data-action="download-doc"
                            data-doc-id="${escapeHtml(doc.id)}"
                            title="Unduh Berkas"
                            aria-label="Unduh ${escapeHtml(doc.title)}"
                            class="p-1.5 rounded-full text-[#5F6368] hover:text-[#1E8E3E] hover:bg-[#E6F4EA] transition-colors"
                          >
                            ${ICONS.download}
                          </button>
                          <button
                            type="button"
                            data-action="copy-doc-link"
                            data-doc-id="${escapeHtml(doc.id)}"
                            title="Salin Link"
                            aria-label="Salin tautan ${escapeHtml(doc.title)}"
                            class="p-1.5 rounded-full text-[#5F6368] hover:text-[#1A73E8] hover:bg-[#E8F0FE] transition-colors"
                          >
                            ${ICONS.link}
                          </button>
                          ${
                            canDelete
                              ? `<button
                                  type="button"
                                  data-action="request-delete-doc"
                                  data-doc-id="${escapeHtml(doc.id)}"
                                  title="Hapus Dokumen"
                                  aria-label="Hapus ${escapeHtml(doc.title)}"
                                  class="p-1.5 rounded-full text-[#5F6368] hover:text-[#D93025] hover:bg-[#FCE8E6] transition-colors"
                                >
                                  ${ICONS.trash}
                                </button>`
                              : ""
                          }
                        </div>
                      </td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  App.Components.renderRepositoryView = function renderRepositoryView(state, filteredDocs) {
    const { ICONS, DIVISIONS, escapeHtml } = App;
    const isSortOpen = state.openPopover === "repo-sort";
    const sortOptions = [
      { value: "newest", label: "Terbaru Diunggah" },
      { value: "nameAsc", label: "Nama A–Z" },
      { value: "sizeDesc", label: "Ukuran File" }
    ];
    const currentSort = sortOptions.find((o) => o.value === state.repoSort) || sortOptions[0];

    const divisionTabs = ["all", ...DIVISIONS]
      .map((div) => {
        const active = state.selectedDivision === div;
        const label = div === "all" ? "Semua" : div;
        return `
          <button
            type="button"
            data-action="select-division"
            data-division="${escapeHtml(div)}"
            aria-pressed="${active}"
            class="h-8 px-3.5 rounded-full text-[12.5px] font-medium whitespace-nowrap border transition-colors active:scale-[0.98] ${
              active
                ? "bg-[#1F1F1F] border-[#1F1F1F] text-white"
                : "bg-white border-[#DADCE0] text-[#444746] hover:bg-[#F0F4F9]"
            }"
          >
            ${escapeHtml(label)}
          </button>
        `;
      })
      .join("");

    const sortMenu = isSortOpen
      ? `
        <div role="menu" aria-label="Urutkan berkas" class="m3-popover absolute right-0 top-[calc(100%+6px)] w-48 py-1.5 z-40">
          ${sortOptions
            .map(
              (opt) => `
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked="${state.repoSort === opt.value}"
                  data-action="set-repo-sort"
                  data-sort="${escapeHtml(opt.value)}"
                  class="w-full px-3.5 py-2 text-left text-[12.5px] flex items-center justify-between ${
                    state.repoSort === opt.value
                      ? "bg-[#E8F0FE] text-[#174EA6] font-semibold"
                      : "text-[#444746] hover:bg-[#F0F4F9]"
                  }"
                >
                  <span>${escapeHtml(opt.label)}</span>
                  ${state.repoSort === opt.value ? `<span class="text-[#1A73E8]">${ICONS.check}</span>` : ""}
                </button>
              `
            )
            .join("")}
        </div>
      `
      : "";

    const listBody =
      filteredDocs.length === 0
        ? `
          <div class="rounded-[18px] bg-white border border-dashed border-[#DADCE0] px-6 py-12 text-center">
            <h3 class="font-mono text-[15px] font-semibold text-[#1F1F1F] mb-1.5">Tidak ada berkas yang sesuai</h3>
            <p class="text-[13px] text-[#5F6368] max-w-md mx-auto mb-4">
              Ubah kata kunci pencarian, pilih periode lain, atau reset filter divisi dan kategori.
            </p>
            <button
              type="button"
              data-action="reset-repo-filters"
              class="h-9 px-4 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-[12.5px] font-semibold transition-colors"
            >
              Reset Filter Repositori
            </button>
          </div>
        `
        : state.viewMode === "grid"
        ? renderCardGrid(filteredDocs, state)
        : renderTableView(filteredDocs, state);

    const activeCatLabel =
      state.selectedCategory === "all"
        ? "Repositori Dokumen"
        : App.getCategoryMeta(state.selectedCategory).label;

    return `
      <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <!-- Page Title Row -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 class="text-[22px] sm:text-[24px] leading-[1.2] font-bold tracking-[-0.025em] text-[#1F1F1F]">
              ${escapeHtml(activeCatLabel)}
            </h1>
            <p class="mt-1 text-[13px] text-[#5F6368]">
              Sistem Pengarsipan Digital UKM GDGoC Telkom University
            </p>
          </div>

          <button
            type="button"
            data-action="switch-view"
            data-view="survey"
            class="self-start sm:self-auto h-9 px-4 rounded-full bg-[#E8F0FE] hover:bg-[#D2E3FC] text-[#174EA6] text-[12.5px] font-semibold inline-flex items-center gap-2 transition-colors active:scale-[0.98]"
          >
            ${ICONS.chartBar}
            <span>Lihat Analitik Survei & KPI</span>
          </button>
        </div>

        <!-- Read-Only Banner for Locked Past Periods -->
        ${renderReadOnlyBanner(state)}

        <!-- Top 4 Pastel Summary Folder Cards -->
        <section aria-labelledby="repoFoldersHeading" class="mb-8">
          <div class="flex items-center gap-2.5 mb-3.5">
            <h2 id="repoFoldersHeading" class="text-[15.5px] font-semibold text-[#1F1F1F]">Ringkasan Arsip</h2>
            <span class="inline-flex items-center justify-center min-w-[24px] h-[22px] px-2 rounded-full bg-[#E8F0FE] font-mono text-[11.5px] font-semibold text-[#174EA6] tabular-nums">4</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            ${renderFolderSummaryCards(state)}
          </div>
        </section>

        <!-- Division Filter Pills + Sort + Card/Table Toggle -->
        <section aria-labelledby="docsSectionHeading">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div class="flex items-center gap-2.5">
              <h2 id="docsSectionHeading" class="text-[15.5px] font-semibold text-[#1F1F1F] whitespace-nowrap">
                Daftar Berkas
              </h2>
              <span class="inline-flex items-center justify-center min-w-[24px] h-[22px] px-2 rounded-full bg-[#F0F4F9] font-mono text-[11.5px] font-semibold text-[#444746] tabular-nums">
                ${filteredDocs.length}
              </span>
            </div>

            <div class="flex items-center gap-2 flex-wrap">
              <!-- Sort Pill -->
              <div class="relative">
                <button
                  type="button"
                  data-action="toggle-popover"
                  data-popover="repo-sort"
                  aria-expanded="${isSortOpen}"
                  aria-haspopup="menu"
                  class="h-9 px-3.5 rounded-full bg-white border border-[#DADCE0] hover:bg-[#F0F4F9] text-[12.5px] font-medium text-[#1F1F1F] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span class="text-[#5F6368]">Urutkan:</span>
                  <span>${escapeHtml(currentSort.label)}</span>
                  <span class="text-[#5F6368]">${ICONS.chevronDown}</span>
                </button>
                ${sortMenu}
              </div>

              <!-- View Mode Toggle (Grid / Table) -->
              <div class="inline-flex items-center p-0.5 rounded-full bg-[#F0F4F9] border border-[#E0E3EB]" role="group" aria-label="Mode tampilan">
                <button
                  type="button"
                  data-action="set-view-mode"
                  data-mode="grid"
                  aria-pressed="${state.viewMode === "grid"}"
                  title="Tampilan Kartu (Grid)"
                  class="h-8 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
                    state.viewMode === "grid"
                      ? "bg-white text-[#1A73E8] shadow-sm"
                      : "text-[#5F6368] hover:text-[#1F1F1F]"
                  }"
                >
                  ${ICONS.grid}
                  <span class="hidden sm:inline">Kartu</span>
                </button>
                <button
                  type="button"
                  data-action="set-view-mode"
                  data-mode="table"
                  aria-pressed="${state.viewMode === "table"}"
                  title="Tampilan Tabel"
                  class="h-8 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
                    state.viewMode === "table"
                      ? "bg-white text-[#1A73E8] shadow-sm"
                      : "text-[#5F6368] hover:text-[#1F1F1F]"
                  }"
                >
                  ${ICONS.list}
                  <span class="hidden sm:inline">Tabel</span>
                </button>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 flex-wrap mb-4" aria-label="Filter divisi">
            ${divisionTabs}
          </div>

          ${listBody}
        </section>
      </div>
    `;
  };
})(window.GDGoCSurvey);
