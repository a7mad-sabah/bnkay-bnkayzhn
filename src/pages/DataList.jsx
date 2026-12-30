import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import {
  FileText,
  Database,
  Code,
  RefreshCw,
  Search,
  ChevronRight,
  ChevronLeft,
  Eye,
  X,
  Download,
  Upload,
} from "lucide-react";
import { BASE_URL } from "../config/api";

const TABLES_LIST = ["govar", "rojname", "photos", "nama", "file"];
const MEDIA_COLUMNS = ["files", "balganama", "file_path"];
const HIDDEN_COLUMNS = ["media_urls", "files_urls"];
const PDF_HIDDEN_COLUMNS = [
  ...HIDDEN_COLUMNS,
  ...MEDIA_COLUMNS,
  "archive_path",
];

const VALID_DRIVE_FOLDERS = [
  "dastnows",
  "deng",
  "file",
  "govar",
  "keteb",
  "nama",
  "paragraph",
  "photos",
  "rojname",
  "video",
];

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const normalizeFolderName = (fieldKey, tabName) => {
  const cleanTab = String(tabName || "")
    .trim()
    .toLowerCase();
  if (
    fieldKey === "balganama" ||
    cleanTab === "file" ||
    cleanTab === "files" ||
    cleanTab === "balganama"
  ) {
    return "file";
  }
  if (cleanTab === "videos") return "video";
  if (cleanTab === "paragraphs") return "paragraph";
  if (cleanTab === "manuscripts") return "dastnows";
  if (cleanTab === "audios") return "deng";
  if (cleanTab === "books") return "keteb";
  if (VALID_DRIVE_FOLDERS.includes(cleanTab)) return cleanTab;
  return "file";
};

const DataList = () => {
  const { t, i18n } = useTranslation();
  const importInputRef = useRef(null);
  const printFrameRef = useRef(null);

  const [data, setData] = useState({
    govar: [],
    rojname: [],
    photos: [],
    nama: [],
    file: [],
  });
  const [activeTab, setActiveTab] = useState("govar");
  const [searchId, setSearchId] = useState("");
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [toast, setToast] = useState(null);

  const [modalFiles, setModalFiles] = useState(null);
  const [modalFieldKey, setModalFieldKey] = useState("files");
  const [previewFile, setPreviewFile] = useState(null);
  const [imgLoadError, setImgLoadError] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (previewFile) {
          setPreviewFile(null);
          setImgLoadError(false);
        } else if (modalFiles !== null) {
          setModalFiles(null);
          setModalFieldKey("files");
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewFile, modalFiles]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchDatabaseData = async (zhmarayTomar = "", silentToast = false) => {
    setLoading(true);
    try {
      const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");
      let url = `${cleanBase}/get_data.php`;
      if (zhmarayTomar) {
        url += `?zhmaray_tomar=${encodeURIComponent(zhmarayTomar)}`;
      }

      const response = await fetch(url);
      const result = await response.json();

      if (result && typeof result === "object") {
        setData((prev) => ({
          ...prev,
          ...result,
          file: Array.isArray(result.file)
            ? result.file
            : Array.isArray(result.files)
              ? result.files
              : [],
        }));
        if (!silentToast) {
          showToast(t("toastSuccess"));
        }
        setCurrentPage(1);
      } else if (!silentToast) {
        showToast(t("toastError"));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      if (!silentToast) {
        showToast(t("toastServerErr"));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabaseData();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDatabaseData(searchId);
  };

  const handleImportBackup = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!["sql", "json"].includes(ext)) {
      showToast(t("dataList.importInvalidFormat"));
      e.target.value = "";
      return;
    }

    setImporting(true);
    try {
      const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");
      const formData = new FormData();
      formData.append("backup", file);

      const response = await fetch(`${cleanBase}/import_data.php`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        showToast(result.message || t("dataList.importError"));
        return;
      }

      showToast(result.message || t("dataList.importSuccess"));
      await fetchDatabaseData(searchId, true);
    } catch (error) {
      console.error("Error importing backup:", error);
      showToast(t("toastServerErr"));
    } finally {
      setImporting(false);
      e.target.value = "";
    }
  };

  const downloadJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "database_export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(t("toastJSON"));
  };

  const downloadSQL = () => {
    let sqlContent = "";
    Object.keys(data).forEach((table) => {
      sqlContent += `-- Table: ${table}\n`;
      if (Array.isArray(data[table]) && data[table].length > 0) {
        const columns = Object.keys(data[table][0])
          .filter((c) => !HIDDEN_COLUMNS.includes(c))
          .join(", ");
        data[table].forEach((item) => {
          const values = Object.entries(item)
            .filter(([k]) => !HIDDEN_COLUMNS.includes(k))
            .map(([, val]) =>
              typeof val === "string"
                ? `'${val.replace(/'/g, "''")}'`
                : val !== null
                  ? val
                  : "NULL",
            )
            .join(", ");
          sqlContent += `INSERT INTO ${table} (${columns}) VALUES (${values});\n`;
        });
      }
      sqlContent += "\n";
    });

    const blob = new Blob([sqlContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.href = url;
    downloadAnchor.download = "database_export.sql";
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(t("toastSQL"));
  };

  const currentTableData = Array.isArray(data[activeTab])
    ? data[activeTab]
    : [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = currentTableData.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(currentTableData.length / itemsPerPage);

  const currentLang = (i18n.language || "ku").split("-")[0];
  const isRtl = ["ku", "ar", "fa"].includes(currentLang);

  const getColumnName = (colKey) => {
    if (colKey === "çapxana" && t("fields.çapxana", { defaultValue: "" })) {
      return t("fields.çapxana");
    }
    if (t(`dataList.columns.${colKey}`, { defaultValue: "" })) {
      return t(`dataList.columns.${colKey}`);
    }
    if (t(`fields.${colKey}`, { defaultValue: "" })) {
      return t(`fields.${colKey}`);
    }
    return colKey;
  };

  const getTabLabel = (tblKey) => {
    if (tblKey === "file") {
      return t("tables.file", { defaultValue: t("file", tblKey) });
    }
    return t(`tables.${tblKey}`, {
      defaultValue: t(`types.${tblKey}`, tblKey),
    });
  };

  const parseFilesArray = (rawVal) => {
    if (!rawVal) return [];
    if (Array.isArray(rawVal)) {
      return rawVal.flatMap((entry) =>
        Array.isArray(entry) ? entry : [entry],
      );
    }
    const trimmed = String(rawVal).trim();
    if (!trimmed || trimmed === "[]" || trimmed === "0") return [];

    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.flatMap((entry) =>
          Array.isArray(entry) ? entry : [entry],
        );
      }
      if (parsed) return [parsed];
    } catch {
      // fallback comma-separated
    }

    return trimmed
      .replace(/^\[|\]$/g, "")
      .split(/[،,]+/)
      .map((s) => s.replace(/^["']|["']$/g, "").trim())
      .filter(Boolean);
  };

  const downloadPDF = () => {
    const iframe = printFrameRef.current;
    const win = iframe?.contentWindow;
    if (!win) return;

    const sectionTitle = getTabLabel(activeTab);
    const trimmedSearch = searchId.trim();
    const visibleCols =
      currentTableData.length > 0
        ? Object.keys(currentTableData[0]).filter(
            (col) => !PDF_HIDDEN_COLUMNS.includes(col),
          )
        : [];

    const headerHtml = visibleCols
      .map((col) => `<th>${escapeHtml(getColumnName(col))}</th>`)
      .join("");

    const rowsHtml = currentTableData
      .map((row) => {
        const cells = visibleCols
          .map((col) => {
            const val = row[col];
            const cellText =
              val !== null && val !== undefined ? String(val) : "-";
            return `<td>${escapeHtml(cellText)}</td>`;
          })
          .join("");
        return `<tr>${cells}</tr>`;
      })
      .join("");

    const metaParts = [
      `${escapeHtml(t("dataList.pdfSectionLabel", { defaultValue: "Section" }))}: ${escapeHtml(sectionTitle)}`,
      `${escapeHtml(t("dataList.pdfTotalRecords", { defaultValue: "Records" }))}: ${currentTableData.length}`,
    ];
    if (trimmedSearch) {
      metaParts.push(
        `${escapeHtml(t("searchResultsFor"))}: ${escapeHtml(trimmedSearch)}`,
      );
    }

    const doc = win.document;
    doc.open();
    doc.write(`
      <!doctype html>
      <html dir="${isRtl ? "rtl" : "ltr"}" lang="${escapeHtml(currentLang)}">
        <head>
          <meta charset="utf-8" />
          <title>${escapeHtml(sectionTitle)}</title>
          <style>
            @page {
              size: A4 landscape;
              margin: 12mm;
            }
            body {
              font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif;
              color: #0f172a;
              margin: 0;
              direction: ${isRtl ? "rtl" : "ltr"};
              text-align: ${isRtl ? "right" : "left"};
            }
            .header {
              margin-bottom: 12px;
              border-bottom: 2px solid #1e293b;
              padding-bottom: 8px;
            }
            .title {
              font-size: 18px;
              font-weight: 700;
              margin: 0 0 4px;
            }
            .meta {
              font-size: 12px;
              color: #475569;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 10px;
            }
            th, td {
              border: 1px solid #cbd5e1;
              padding: 5px 6px;
              word-break: break-word;
            }
            th {
              background: #f1f5f9;
              font-weight: 700;
            }
            tr:nth-child(even) td {
              background: #f8fafc;
            }
            .empty {
              text-align: center;
              padding: 24px;
              color: #64748b;
              font-size: 13px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 class="title">${escapeHtml(t("title"))} — ${escapeHtml(sectionTitle)}</h1>
            <div class="meta">${metaParts.join("  |  ")}</div>
          </div>
          ${
            currentTableData.length > 0
              ? `<table><thead><tr>${headerHtml}</tr></thead><tbody>${rowsHtml}</tbody></table>`
              : `<div class="empty">${escapeHtml(t("noData"))}</div>`
          }
        </body>
      </html>
    `);
    doc.close();

    win.focus();
    setTimeout(() => {
      win.print();
      showToast(t("toastPDF"));
    }, 150);
  };

  const buildSingleFileUrl = (fileItem, fieldKey, tabName) => {
    const rawStr =
      typeof fileItem === "object" && fileItem !== null
        ? fileItem.url || fileItem.path || fileItem.name || ""
        : String(fileItem || "");

    const trimmed = rawStr.trim();
    if (!trimmed) {
      return { fileName: "", fileUrl: "", relPath: "" };
    }

    const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");

    if (/get_file\.php\?file=/i.test(trimmed)) {
      try {
        const parsedUrl = new URL(trimmed, window.location.origin);
        const qFile = parsedUrl.searchParams.get("file") || "";
        const relPath = decodeURIComponent(qFile)
          .replace(/\\/g, "/")
          .replace(/^\/+/, "");
        const cleanName = decodeURIComponent(
          (relPath.split("/").pop() || "").split("?")[0],
        );
        return {
          fileName: cleanName,
          relPath,
          fileUrl: `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`,
        };
      } catch {
        const cleanName = decodeURIComponent(
          (trimmed.split("/").pop() || "").split("?")[0],
        );
        return { fileName: cleanName, relPath: cleanName, fileUrl: trimmed };
      }
    }

    if (/^https?:\/\//i.test(trimmed)) {
      const afterUploads = trimmed.split(/\/uploads\//i)[1];
      const cleanName = decodeURIComponent(
        (trimmed.split("/").pop() || "").split("?")[0],
      );
      if (afterUploads) {
        const relPath = decodeURIComponent(afterUploads.split("?")[0]).replace(
          /^\/+/,
          "",
        );
        return {
          fileName: cleanName,
          relPath,
          fileUrl: `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`,
        };
      }
      return {
        fileName: cleanName,
        relPath: cleanName,
        fileUrl: encodeURI(trimmed),
      };
    }

    const folderName = normalizeFolderName(fieldKey, tabName);
    const noDrive = trimmed.replace(/^[a-zA-Z]:[\\/]+/i, "");
    const normalizedSlashes = noDrive.replace(/\\/g, "/");
    const cleanRel = normalizedSlashes.replace(
      /^(\.\.\/)+|^(api\/)?uploads\/|^\//i,
      "",
    );
    const normalizedRel = cleanRel.replace(
      /^(files|balganama|videos|manuscripts|audios|books|paragraphs)\//i,
      `${folderName}/`,
    );

    const parts = normalizedRel.split("/").filter(Boolean);
    const finalRelPath =
      parts.length >= 2 && VALID_DRIVE_FOLDERS.includes(parts[0].toLowerCase())
        ? `${parts[0].toLowerCase()}/${parts.slice(1).join("/")}`
        : `${folderName}/${parts.join("/")}`;

    const cleanName = decodeURIComponent(
      (finalRelPath.split("/").pop() || "").split("?")[0],
    );

    return {
      fileName: cleanName,
      relPath: finalRelPath,
      fileUrl: `${cleanBase}/get_file.php?file=${encodeURIComponent(finalRelPath)}`,
    };
  };

  const openFilesModal = (val, fieldKey, row = null) => {
    setModalFieldKey(fieldKey);
    const preferredList =
      row?.media_urls &&
      Array.isArray(row.media_urls[fieldKey]) &&
      row.media_urls[fieldKey].length > 0
        ? row.media_urls[fieldKey]
        : val;

    setModalFiles(preferredList);
    setImgLoadError(false);

    const parsed = parseFilesArray(preferredList);
    if (parsed.length === 1) {
      const { fileName, fileUrl, relPath } = buildSingleFileUrl(
        parsed[0],
        fieldKey,
        activeTab,
      );
      if (fileUrl) {
        setPreviewFile({ name: fileName, url: fileUrl, relPath });
      }
    }
  };

  const closeFilesModal = () => {
    setModalFiles(null);
    setModalFieldKey("files");
    setPreviewFile(null);
    setImgLoadError(false);
  };

  const isImageUrl = (name = "") =>
    /\.(jpg|jpeg|png|gif|webp|bmp|svg)(\?.*)?$/i.test(String(name).trim());

  const isPdfUrl = (name = "") => /\.pdf(\?.*)?$/i.test(String(name).trim());

  return (
    <div
      className={`max-w-[85%] mx-auto mt-8 p-6 bg-slate-900 border border-slate-700/60 rounded-2xl shadow-xl relative ${
        isRtl ? "text-right" : "text-left"
      }`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <iframe
        ref={printFrameRef}
        title="datalist-pdf-print-frame"
        className="hidden"
      />

      {toast && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-2xl shadow-2xl z-50 text-xs border border-slate-700 flex items-center gap-2">
          <span>{toast}</span>
        </div>
      )}

      <input
        ref={importInputRef}
        type="file"
        accept=".sql,.json"
        onChange={handleImportBackup}
        className="hidden"
      />

      {modalFiles !== null && (
        <div
          onClick={closeFilesModal}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-40 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative"
          >
            <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-3">
              <h3 className="text-white font-bold text-sm">
                {t("dataList.filesModalTitle")}
              </h3>
              <button
                type="button"
                onClick={closeFilesModal}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto text-xs text-slate-300 space-y-3 pe-1">
              {modalFiles === "0" || !modalFiles ? (
                <p className="text-center text-slate-500 py-6">
                  {t("dataList.noFiles")}
                </p>
              ) : (
                (() => {
                  const filesList = parseFilesArray(modalFiles);
                  const validFiles = filesList
                    .map((item) =>
                      buildSingleFileUrl(item, modalFieldKey, activeTab),
                    )
                    .filter((f) => Boolean(f.fileUrl));

                  return validFiles.length > 0 ? (
                    <div className="space-y-2.5">
                      {validFiles.map(
                        ({ fileName, fileUrl, relPath }, fIdx) => {
                          const isImg =
                            isImageUrl(fileName) || isImageUrl(relPath);

                          return (
                            <div
                              key={fIdx}
                              className="flex items-center justify-between gap-3 p-3 bg-slate-900/80 rounded-xl border border-slate-700/60 shadow-inner hover:border-slate-600 transition-all"
                            >
                              <div className="flex items-center gap-2.5 overflow-hidden">
                                {isImg ? (
                                  <img
                                    src={fileUrl}
                                    alt={fileName}
                                    className="w-12 h-12 rounded-lg object-cover border border-slate-700 shrink-0 bg-slate-950"
                                  />
                                ) : (
                                  <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-lg shrink-0">
                                    <FileText size={16} />
                                  </div>
                                )}
                                <span
                                  className="truncate max-w-[200px] text-slate-200 font-medium"
                                  dir="ltr"
                                >
                                  {fileName}
                                </span>
                              </div>
                              <div className="flex gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setImgLoadError(false);
                                    setPreviewFile({
                                      name: fileName,
                                      url: fileUrl,
                                      relPath,
                                    });
                                  }}
                                  className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 rounded-lg transition-all font-medium cursor-pointer"
                                >
                                  {t("dataList.preview")}
                                </button>
                                <a
                                  href={fileUrl}
                                  download={fileName}
                                  className="px-3 py-1.5 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 rounded-lg transition-all font-medium"
                                >
                                  {t("dataList.download")}
                                </a>
                              </div>
                            </div>
                          );
                        },
                      )}
                    </div>
                  ) : (
                    <p className="text-center text-slate-500 py-6">
                      {t("dataList.noFiles")}
                    </p>
                  );
                })()
              )}
            </div>
          </div>
        </div>
      )}

      {previewFile && (
        <div
          onClick={() => {
            setPreviewFile(null);
            setImgLoadError(false);
          }}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm flex justify-center items-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex justify-between items-center px-5 py-3.5 bg-slate-800 border-b border-slate-700">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText size={17} className="text-indigo-400 shrink-0" />
                <span
                  className="text-sm font-semibold text-white truncate"
                  dir="ltr"
                >
                  {previewFile.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewFile.url}
                  download={previewFile.name}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/25 hover:bg-indigo-600/40 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-medium transition-all"
                >
                  <Download size={14} />
                  <span>{t("dataList.download")}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewFile(null);
                    setImgLoadError(false);
                  }}
                  className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  {t("dataList.close")} ✕
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-950 flex flex-col items-center justify-center p-4 overflow-auto gap-3">
              {isImageUrl(previewFile.name) ||
              isImageUrl(previewFile.relPath) ? (
                <>
                  <img
                    src={previewFile.url}
                    alt={previewFile.name}
                    onError={() => setImgLoadError(true)}
                    className="max-h-[70vh] max-w-full object-contain rounded-lg"
                  />
                  {imgLoadError && (
                    <div className="text-xs text-red-300 bg-red-950/50 border border-red-700/50 rounded-xl px-4 py-2 text-center">
                      {t("dataList.imageLoadFailed")}
                    </div>
                  )}
                </>
              ) : isPdfUrl(previewFile.name) ||
                isPdfUrl(previewFile.relPath) ? (
                <iframe
                  src={previewFile.url}
                  title={previewFile.name}
                  className="w-full h-[75vh] rounded-lg border border-slate-800 bg-white"
                />
              ) : (
                <div className="text-center space-y-4 py-10">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
                    <FileText size={32} />
                  </div>
                  <p className="text-sm text-slate-200 font-medium" dir="ltr">
                    {previewFile.name}
                  </p>
                  <a
                    href={previewFile.url}
                    download={previewFile.name}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-medium transition-all"
                  >
                    <Download size={15} />
                    <span>{t("dataList.downloadFile")}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">{t("title")}</h1>
          <p className="text-xs text-slate-400 mt-1">{t("subtitle")}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 items-center">
          <button
            type="button"
            onClick={() => {
              setSearchId("");
              fetchDatabaseData("");
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-medium transition-all cursor-pointer"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span>{t("refresh")}</span>
          </button>

          <button
            type="button"
            disabled={importing}
            onClick={() => importInputRef.current?.click()}
            className="flex items-center gap-2 px-3.5 py-2 bg-sky-600/20 hover:bg-sky-600/30 disabled:opacity-50 text-sky-300 border border-sky-500/30 rounded-xl text-xs font-medium transition-all cursor-pointer"
          >
            <Upload size={15} className={importing ? "animate-bounce" : ""} />
            <span>
              {importing ? t("dataList.importing") : t("dataList.importBackup")}
            </span>
          </button>

          <button
            type="button"
            onClick={downloadPDF}
            className="flex items-center gap-2 px-3.5 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-xl text-xs font-medium transition-all cursor-pointer"
          >
            <FileText size={15} />
            <span>{t("pdf")}</span>
          </button>

          <button
            type="button"
            onClick={downloadSQL}
            className="flex items-center gap-2 px-3.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-medium transition-all cursor-pointer"
          >
            <Database size={15} />
            <span>{t("sql")}</span>
          </button>

          {/* <button
            type="button"
            onClick={downloadJSON}
            className="flex items-center gap-2 px-3.5 py-2 bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 border border-amber-500/30 rounded-xl text-xs font-medium transition-all cursor-pointer"
          >
            <Code size={15} />
            <span>{t("json")}</span>
          </button> */}
        </div>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex gap-2 mb-6 items-center bg-slate-800/60 p-3 rounded-xl border border-slate-700"
      >
        <div className="flex items-center gap-2 flex-grow">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder={t("dataList.searchByRecordPlaceholder")}
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-all cursor-pointer"
        >
          {t("searchBtn")}
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mb-4 border-b border-slate-800 pb-3">
        {TABLES_LIST.map((tblKey) => (
          <button
            type="button"
            key={tblKey}
            onClick={() => setActiveTab(tblKey)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              activeTab === tblKey
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {getTabLabel(tblKey)} (
            {Array.isArray(data[tblKey]) ? data[tblKey].length : 0})
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-700 min-h-[250px]">
        {loading ? (
          <div className="flex justify-center items-center py-20 text-slate-400 text-xs">
            {t("loadingData")}
          </div>
        ) : currentItems.length > 0 ? (
          <table
            className={`w-full text-xs text-slate-300 ${
              isRtl ? "text-right" : "text-left"
            }`}
          >
            <thead className="bg-slate-800 text-slate-200 border-b border-slate-700">
              <tr>
                {Object.keys(currentItems[0])
                  .filter((col) => !HIDDEN_COLUMNS.includes(col))
                  .map((col) => (
                    <th key={col} className="p-3.5 whitespace-nowrap">
                      {getColumnName(col)}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {currentItems.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  className="hover:bg-slate-800/50 transition-colors"
                >
                  {Object.entries(row)
                    .filter(([colKey]) => !HIDDEN_COLUMNS.includes(colKey))
                    .map(([colKey, val], vIdx) => (
                      <td
                        key={vIdx}
                        className="p-3.5 whitespace-nowrap max-w-xs truncate"
                      >
                        {MEDIA_COLUMNS.includes(colKey) ? (
                          val === "0" || val === 0 || !val || val === "[]" ? (
                            <span>0</span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openFilesModal(val, colKey, row)}
                              className="p-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 rounded-lg transition-all inline-flex items-center gap-1 cursor-pointer"
                              title={t("dataList.showFiles")}
                            >
                              <Eye size={14} />
                            </button>
                          )
                        ) : val !== null && val !== undefined ? (
                          String(val)
                        ) : (
                          "-"
                        )}
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex justify-center items-center py-20 text-slate-400 text-xs">
            {t("noData")}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
          <div>
            {t("page")} {currentPage} {t("of")} {totalPages}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 rounded-lg transition-all cursor-pointer"
            >
              {isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
              <span>{t("prev")}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 rounded-lg transition-all cursor-pointer"
            >
              <span>{t("next")}</span>
              {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataList;
