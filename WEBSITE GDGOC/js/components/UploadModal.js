/**
 * UploadModal Component — View 2 (+ Unggah Berkas, Strict Validation, Anti-Duplicate Dialog, Preview & Delete Modals)
 */
window.GDGoCSurvey = window.GDGoCSurvey || {};
window.GDGoCSurvey.Components = window.GDGoCSurvey.Components || {};

(function (App) {
  "use strict";

  function renderFieldError(errors, key) {
    if (!errors || !errors[key]) return "";
    return `<p data-field-error="true" class="mt-1 text-[11.5px] font-medium text-[#D93025]">${App.escapeHtml(errors[key])}</p>`;
  }

  App.Components.renderUploadModal = function renderUploadModal(state) {
    if (!state.uploadModalOpen) return "";
    const { ICONS, DIVISIONS, CATEGORIES, PERIODS, escapeHtml } = App;
    const form = state.uploadForm;
    const errors = state.uploadErrors || {};
    const todayIso = new Date().toISOString().slice(0, 10);

    const previewFilename = App.generateStandardFilename(
      form.period,
      form.division,
      form.category,
      form.title || "NamaDokumen",
      form.fileExt || "pdf"
    );

    const timeliness = form.eventDate
      ? App.computeTimeliness(form.eventDate, todayIso)
      : null;

    const unlockedPeriods = PERIODS.filter((p) => !state.periodLocks[p]);
    const periodOptions = (unlockedPeriods.length > 0 ? unlockedPeriods : ["2026/2027"]).map(
      (p) =>
        `<option value="${escapeHtml(p)}" ${form.period === p ? "selected" : ""}>${escapeHtml(p)} (Aktif)</option>`
    );

    return `
      <div
        data-action="close-upload-modal"
        class="fixed inset-0 bg-[#1F1F1F]/35 z-50 flex items-center justify-center p-4"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="uploadModalTitle"
          data-stop-propagation="true"
          class="bg-white rounded-[24px] border border-[#E0E3EB] shadow-2xl w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden"
        >
          <!-- Modal Header -->
          <div class="px-6 py-4 border-b border-[#E0E3EB] bg-[#F8FAFD] flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="w-9 h-9 rounded-full bg-[#E8F0FE] text-[#1A73E8] inline-flex items-center justify-center">
                ${ICONS.upload}
              </span>
              <div>
                <h2 id="uploadModalTitle" class="text-[16px] font-bold text-[#1F1F1F]">
                  Unggah Berkas Arsip Baru
                </h2>
                <p class="text-[12px] text-[#5F6368]">
                  Validasi kelengkapan metadata, penamaan standar & anti-duplikasi otomatis
                </p>
              </div>
            </div>
            <button
              type="button"
              data-action="close-upload-modal"
              aria-label="Tutup modal unggah"
              class="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#5F6368] hover:text-[#1F1F1F] hover:bg-[#E8F0FE]"
            >
              ${ICONS.close}
            </button>
          </div>

          <!-- Form Body -->
          <form id="archiveUploadForm" novalidate class="p-6 overflow-y-auto space-y-4 flex-1">
            <!-- File Dropzone -->
            <div>
              <label class="block text-[12px] font-semibold text-[#1F1F1F] mb-1.5">
                Berkas Lampiran <span class="text-[#D93025]">*</span>
              </label>
              <div
                id="archiveDropzone"
                role="button"
                tabindex="0"
                data-action="trigger-file-input"
                class="rounded-[16px] border-2 border-dashed p-4 text-center cursor-pointer transition-colors ${
                  errors.file
                    ? "border-[#D93025] bg-[#FCE8E6]/40"
                    : form.fileName
                    ? "border-[#1E8E3E] bg-[#E6F4EA]/40"
                    : "border-[#DADCE0] bg-[#F8FAFD] hover:border-[#1A73E8] hover:bg-[#E8F0FE]/30"
                }"
              >
                <div class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#E0E3EB] text-[#1A73E8] mb-1.5">
                  ${ICONS.upload}
                </div>
                <p id="dropzoneStatusText" class="text-[12.5px] font-medium text-[#1F1F1F]">
                  ${
                    form.fileName
                      ? `<span class="font-mono font-semibold text-[#137333]">${escapeHtml(form.fileName)}</span> (${Number(form.sizeMB || 1.5).toFixed(1)} MB)`
                      : `Seret berkas ke sini atau <span class="text-[#1A73E8] font-semibold">pilih dari perangkat</span>`
                  }
                </p>
                <p class="text-[11px] text-[#5F6368] mt-0.5">
                  Format wajib: <span class="font-mono">.pdf</span>, <span class="font-mono">.docx</span>, atau <span class="font-mono">.xlsx</span>
                </p>
                <input id="archiveFileInput" type="file" accept=".pdf,.docx,.xlsx" class="hidden" />
              </div>
              ${renderFieldError(errors, "file")}
            </div>

            <!-- Nama Dokumen / Kegiatan -->
            <div>
              <label for="uploadTitleInput" class="block text-[12px] font-semibold text-[#1F1F1F] mb-1">
                Nama Dokumen / Kegiatan <span class="text-[#D93025]">*</span>
              </label>
              <input
                id="uploadTitleInput"
                name="title"
                type="text"
                value="${escapeHtml(form.title)}"
                placeholder="Contoh: Hackathon Kampus AI Innovation 2027"
                class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border text-[13px] text-[#1F1F1F] placeholder-[#5F6368] focus:bg-white focus:outline-none ${
                  errors.title ? "border-[#D93025]" : "border-[#DADCE0] focus:border-[#1A73E8]"
                }"
              />
              ${renderFieldError(errors, "title")}
            </div>

            <!-- Tanggal Kegiatan & Periode -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label for="uploadEventDateInput" class="block text-[12px] font-semibold text-[#1F1F1F] mb-1">
                  Tanggal Kegiatan <span class="text-[#D93025]">*</span>
                </label>
                <input
                  id="uploadEventDateInput"
                  name="eventDate"
                  type="date"
                  value="${escapeHtml(form.eventDate)}"
                  class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border font-mono text-[12.5px] text-[#1F1F1F] focus:bg-white focus:outline-none ${
                    errors.eventDate ? "border-[#D93025]" : "border-[#DADCE0] focus:border-[#1A73E8]"
                  }"
                />
                ${
                  timeliness
                    ? `<p class="mt-1 font-mono text-[11px] font-semibold ${
                        timeliness.onTime ? "text-[#137333]" : "text-[#D93025]"
                      }">KPI 3: ${escapeHtml(timeliness.label)}</p>`
                    : ""
                }
                ${renderFieldError(errors, "eventDate")}
              </div>

              <div>
                <label for="uploadPeriodInput" class="block text-[12px] font-semibold text-[#1F1F1F] mb-1">
                  Periode Kepengurusan <span class="text-[#D93025]">*</span>
                </label>
                <select
                  id="uploadPeriodInput"
                  name="period"
                  class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border border-[#DADCE0] font-mono text-[12.5px] text-[#1F1F1F] focus:bg-white focus:outline-none focus:border-[#1A73E8]"
                >
                  ${periodOptions.join("")}
                </select>
                ${renderFieldError(errors, "period")}
              </div>
            </div>

            <!-- Divisi & Kategori -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label for="uploadDivisionInput" class="block text-[12px] font-semibold text-[#1F1F1F] mb-1">
                  Divisi <span class="text-[#D93025]">*</span>
                </label>
                <select
                  id="uploadDivisionInput"
                  name="division"
                  class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border text-[13px] text-[#1F1F1F] focus:bg-white focus:outline-none ${
                    errors.division ? "border-[#D93025]" : "border-[#DADCE0] focus:border-[#1A73E8]"
                  }"
                >
                  <option value="">-- Pilih Divisi --</option>
                  ${DIVISIONS.map(
                    (d) =>
                      `<option value="${escapeHtml(d)}" ${form.division === d ? "selected" : ""}>${escapeHtml(d)}</option>`
                  ).join("")}
                </select>
                ${renderFieldError(errors, "division")}
              </div>

              <div>
                <label for="uploadCategoryInput" class="block text-[12px] font-semibold text-[#1F1F1F] mb-1">
                  Kategori <span class="text-[#D93025]">*</span>
                </label>
                <select
                  id="uploadCategoryInput"
                  name="category"
                  class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border text-[13px] text-[#1F1F1F] focus:bg-white focus:outline-none ${
                    errors.category ? "border-[#D93025]" : "border-[#DADCE0] focus:border-[#1A73E8]"
                  }"
                >
                  <option value="">-- Pilih Kategori --</option>
                  ${CATEGORIES.map(
                    (c) =>
                      `<option value="${escapeHtml(c.id)}" ${form.category === c.id ? "selected" : ""}>${escapeHtml(c.label)}</option>`
                  ).join("")}
                </select>
                ${renderFieldError(errors, "category")}
              </div>
            </div>

            <!-- Pengunggah -->
            <div>
              <label for="uploadUploaderInput" class="block text-[12px] font-semibold text-[#1F1F1F] mb-1">
                Pengunggah / PIC <span class="text-[#D93025]">*</span>
              </label>
              <input
                id="uploadUploaderInput"
                name="uploader"
                type="text"
                value="${escapeHtml(form.uploader)}"
                placeholder="Nama pengurus pengunggah"
                class="w-full h-10 px-3.5 rounded-[12px] bg-[#F8FAFD] border text-[13px] text-[#1F1F1F] focus:bg-white focus:outline-none ${
                  errors.uploader ? "border-[#D93025]" : "border-[#DADCE0] focus:border-[#1A73E8]"
                }"
              />
              ${renderFieldError(errors, "uploader")}
            </div>

            <!-- Live Monospace Standard Naming Preview -->
            <div class="p-3.5 rounded-[16px] bg-[#E8F0FE]/70 border border-[#D2E3FC]">
              <div class="text-[11.5px] font-semibold text-[#174EA6] mb-1">
                Pratinjau Penamaan Standar Otomatis
              </div>
              <div
                id="liveStandardFilenamePreview"
                class="font-mono text-[12px] font-semibold text-[#1F1F1F] bg-white px-3 py-2 rounded-[10px] border border-[#D2E3FC] break-all"
              >
                ${escapeHtml(previewFilename)}
              </div>
              <p class="text-[11px] text-[#174EA6]/80 mt-1">
                Format: <span class="font-mono">{Periode}_{Divisi}_{Kategori}_{CamelCaseNamaDokumen}.{ext}</span>
              </p>
            </div>
          </form>

          <!-- Footer -->
          <div class="px-6 py-3.5 border-t border-[#E0E3EB] bg-[#F8FAFD] flex items-center justify-end gap-2.5">
            <button
              type="button"
              data-action="close-upload-modal"
              class="h-9 px-4 rounded-full text-[13px] font-medium text-[#444746] hover:bg-[#E0E3EB]/60 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              form="archiveUploadForm"
              class="h-9 px-5 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-[13px] font-semibold transition-colors active:scale-[0.98]"
            >
              Simpan & Arsipkan
            </button>
          </div>
        </div>
      </div>
    `;
  };

  App.Components.renderDuplicateDialog = function renderDuplicateDialog(state) {
    if (!state.pendingDuplicate) return "";
    const { ICONS, escapeHtml } = App;
    const { existingDoc, candidate } = state.pendingDuplicate;
    const nextVersion = App.incrementVersion(existingDoc.version);

    return `
      <div
        data-action="cancel-duplicate"
        class="fixed inset-0 bg-[#1F1F1F]/45 z-[60] flex items-center justify-center p-4"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dupDialogTitle"
          data-stop-propagation="true"
          class="bg-white rounded-[24px] border border-[#F6AEA9] shadow-2xl w-full max-w-md p-6 space-y-4"
        >
          <div class="w-11 h-11 rounded-[14px] bg-[#FCE8E6] text-[#D93025] inline-flex items-center justify-center">
            ${ICONS.alertTriangle}
          </div>

          <div>
            <h2 id="dupDialogTitle" class="text-[16px] font-bold text-[#1F1F1F]">
              Deteksi Berkas Duplikat (Anti-Duplikasi)
            </h2>
            <p class="text-[13px] text-[#5F6368] mt-1 leading-relaxed">
              Unggahan dihentikan sementara karena ditemukan berkas dengan nama atau topik serupa pada periode
              <span class="font-mono font-semibold text-[#1F1F1F]">${escapeHtml(existingDoc.period)}</span>:
            </p>
          </div>

          <div class="p-3.5 rounded-[14px] bg-[#FEF7E0] border border-[#FEEFC3] space-y-1.5">
            <div class="font-semibold text-[13px] text-[#1F1F1F]">${escapeHtml(existingDoc.title)}</div>
            <div class="font-mono text-[11px] font-semibold text-[#7A4F01] break-all">
              ${escapeHtml(existingDoc.standardFilename)}
            </div>
            <div class="text-[11.5px] text-[#7A4F01] flex items-center gap-2 pt-0.5">
              <span>Versi saat ini: <strong class="font-mono">${escapeHtml(existingDoc.version)}</strong></span>
              <span>&bull;</span>
              <span>Oleh: ${escapeHtml(existingDoc.uploader)}</span>
            </div>
          </div>

          <p class="text-[12.5px] text-[#5F6368]">
            Anda dapat memperbarui versi berkas lama menjadi
            <strong class="font-mono text-[#1A73E8]">${escapeHtml(nextVersion)}</strong>
            tanpa membuat entri ganda, atau membatalkan unggahan <span class="font-mono">${escapeHtml(candidate.standardFilename)}</span>.
          </p>

          <div class="flex flex-col sm:flex-row gap-2 pt-1">
            <button
              type="button"
              data-action="cancel-duplicate"
              class="flex-1 h-10 px-4 rounded-full bg-[#F0F4F9] hover:bg-[#E0E3EB] text-[#1F1F1F] text-[12.5px] font-semibold transition-colors"
            >
              Batalkan Unggahan
            </button>
            <button
              type="button"
              data-action="confirm-duplicate-update"
              class="flex-1 h-10 px-4 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-[12.5px] font-semibold transition-colors"
            >
              Perbarui Versi (${escapeHtml(nextVersion)})
            </button>
          </div>
        </div>
      </div>
    `;
  };

  App.Components.renderPreviewModal = function renderPreviewModal(state) {
    if (!state.previewDocId) return "";
    const doc = state.docs.find((d) => d.id === state.previewDocId);
    if (!doc) return "";

    const { ICONS, escapeHtml } = App;
    const cat = App.getCategoryMeta(doc.category);
    const timeliness = App.computeTimeliness(doc.eventDate, doc.uploadDate);
    const isLocked = Boolean(state.periodLocks[doc.period]);

    return `
      <div
        data-action="close-modals"
        class="fixed inset-0 bg-[#1F1F1F]/40 z-50 flex items-center justify-center p-4"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="docPreviewTitle"
          data-stop-propagation="true"
          class="bg-white rounded-[24px] border border-[#E0E3EB] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        >
          <div class="px-6 py-4 border-b border-[#E0E3EB] bg-[#F8FAFD] flex items-start justify-between gap-4">
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap mb-1">
                <span
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  style="background-color: ${escapeHtml(cat.bg)}; color: ${escapeHtml(cat.text)};"
                >${escapeHtml(cat.label)}</span>
                <span class="px-2 py-0.5 rounded-full bg-white border border-[#E0E3EB] font-mono text-[11px] font-semibold text-[#1F1F1F]">
                  ${escapeHtml(doc.version)}
                </span>
                <span class="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold ${
                  timeliness.onTime
                    ? "bg-[#E6F4EA] text-[#137333]"
                    : "bg-[#FCE8E6] text-[#A50E0E]"
                }">
                  ${escapeHtml(timeliness.label)}
                </span>
              </div>
              <h2 id="docPreviewTitle" class="text-[17px] font-bold text-[#1F1F1F] truncate">
                ${escapeHtml(doc.title)}
              </h2>
              <p class="font-mono text-[11.5px] text-[#5F6368] truncate mt-0.5">
                ${escapeHtml(doc.standardFilename)}
              </p>
            </div>
            <button
              type="button"
              data-action="close-modals"
              aria-label="Tutup pratinjau dokumen"
              class="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#5F6368] hover:text-[#1F1F1F] hover:bg-[#E8F0FE] flex-shrink-0"
            >
              ${ICONS.close}
            </button>
          </div>

          <div class="p-6 overflow-y-auto space-y-5">
            <!-- Simulated Official Document Sheet -->
            <div class="rounded-[16px] border border-[#E0E3EB] bg-[#F8FAFD] p-5">
              <div class="bg-white rounded-[12px] border border-[#E0E3EB] p-6 space-y-4">
                <div class="flex items-center justify-between gap-3 pb-3 border-b border-[#E0E3EB]">
                  <div class="flex items-center gap-2.5">
                    ${ICONS.gdgocBrand}
                    <div>
                      <div class="text-[12.5px] font-bold text-[#1F1F1F]">Google Developer Groups on Campus</div>
                      <div class="text-[11px] font-medium text-[#1A73E8]">Telkom University Chapter • Arsip Resmi</div>
                    </div>
                  </div>
                  <span class="px-2.5 py-1 rounded-full font-mono text-[10.5px] font-semibold ${
                    isLocked ? "bg-[#FEF7E0] text-[#7A4F01]" : "bg-[#E6F4EA] text-[#137333]"
                  }">
                    ${isLocked ? "READ-ONLY" : escapeHtml(doc.status.toUpperCase())}
                  </span>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]">
                  <div class="p-2.5 rounded-[10px] bg-[#F8FAFD]">
                    <div class="text-[10.5px] text-[#5F6368]">Divisi</div>
                    <div class="font-semibold text-[#1F1F1F] mt-0.5">${escapeHtml(doc.division)}</div>
                  </div>
                  <div class="p-2.5 rounded-[10px] bg-[#F8FAFD]">
                    <div class="text-[10.5px] text-[#5F6368]">Periode</div>
                    <div class="font-mono font-semibold text-[#1F1F1F] mt-0.5">${escapeHtml(doc.period)}</div>
                  </div>
                  <div class="p-2.5 rounded-[10px] bg-[#F8FAFD]">
                    <div class="text-[10.5px] text-[#5F6368]">Tgl Kegiatan</div>
                    <div class="font-mono font-semibold text-[#1F1F1F] mt-0.5">${escapeHtml(doc.eventDate)}</div>
                  </div>
                  <div class="p-2.5 rounded-[10px] bg-[#F8FAFD]">
                    <div class="text-[10.5px] text-[#5F6368]">Tgl Unggah</div>
                    <div class="font-mono font-semibold text-[#1F1F1F] mt-0.5">${escapeHtml(doc.uploadDate)}</div>
                  </div>
                </div>

                <div class="text-[13px] text-[#444746] leading-relaxed">
                  Dokumen ini tercatat pada repositori terpusat <strong>GDGoC Archive Telkom University</strong>
                  dengan ukuran berkas <span class="font-mono font-semibold">${doc.sizeMB.toFixed(1)} MB</span>
                  dan diunggah oleh <strong>${escapeHtml(doc.uploader)}</strong>. Riwayat versi aktif:
                  <span class="font-mono font-semibold text-[#1A73E8]">${escapeHtml(doc.version)}</span>.
                </div>
              </div>
            </div>
          </div>

          <div class="px-6 py-3.5 border-t border-[#E0E3EB] bg-[#F8FAFD] flex items-center justify-between gap-2 flex-wrap">
            <div class="flex items-center gap-2">
              <button
                type="button"
                data-action="download-doc"
                data-doc-id="${escapeHtml(doc.id)}"
                class="h-9 px-4 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                ${ICONS.download} <span>Unduh Berkas</span>
              </button>
              <button
                type="button"
                data-action="copy-doc-link"
                data-doc-id="${escapeHtml(doc.id)}"
                class="h-9 px-4 rounded-full bg-white border border-[#DADCE0] hover:bg-[#F0F4F9] text-[#1F1F1F] text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                ${ICONS.link} <span>Salin Tautan</span>
              </button>
            </div>
            <button
              type="button"
              data-action="close-modals"
              class="h-9 px-4 rounded-full text-[12.5px] font-medium text-[#5F6368] hover:bg-[#E0E3EB]/60"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    `;
  };

  App.Components.renderDeleteConfirmModal = function renderDeleteConfirmModal(state) {
    if (!state.pendingDeleteDocId) return "";
    const doc = state.docs.find((d) => d.id === state.pendingDeleteDocId);
    if (!doc) return "";
    const { ICONS, escapeHtml } = App;

    return `
      <div
        data-action="close-modals"
        class="fixed inset-0 bg-[#1F1F1F]/40 z-[60] flex items-center justify-center p-4"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delModalTitle"
          data-stop-propagation="true"
          class="bg-white rounded-[24px] border border-[#E0E3EB] shadow-2xl w-full max-w-md p-6 space-y-4"
        >
          <div class="w-11 h-11 rounded-[14px] bg-[#FCE8E6] text-[#D93025] inline-flex items-center justify-center">
            ${ICONS.trash}
          </div>
          <div>
            <h2 id="delModalTitle" class="text-[16px] font-bold text-[#1F1F1F]">Hapus Berkas Arsip?</h2>
            <p class="text-[13px] text-[#5F6368] mt-1">
              Berkas <strong class="text-[#1F1F1F]">${escapeHtml(doc.title)}</strong>
              (<span class="font-mono text-[11.5px]">${escapeHtml(doc.standardFilename)}</span>) akan dihapus dari repositori aktif.
            </p>
          </div>
          <div class="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              data-action="close-modals"
              class="h-9 px-4 rounded-full bg-[#F0F4F9] hover:bg-[#E0E3EB] text-[#1F1F1F] text-[12.5px] font-semibold"
            >
              Batal
            </button>
            <button
              type="button"
              data-action="confirm-delete-doc"
              data-doc-id="${escapeHtml(doc.id)}"
              class="h-9 px-5 rounded-full bg-[#D93025] hover:bg-[#B3261E] text-white text-[12.5px] font-semibold"
            >
              Ya, Hapus Berkas
            </button>
          </div>
        </div>
      </div>
    `;
  };
})(window.GDGoCSurvey);
