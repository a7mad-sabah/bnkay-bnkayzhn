// import React, { useState, useEffect, useRef } from "react";
// import { useTranslation } from "react-i18next";
// import { BASE_URL } from "../config/api";
// import Swal from "sweetalert2";

// const MEDIA_FIELDS = ["balganama", "file_path", "files"];
// const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif", "bmp", "svg"];

// const buildZncirayGshti = (row = {}) => {
//   const key = (row.klili_shwen ?? "").toString().trim();
//   const farmangaNum = (row.zhmaray_farmanga ?? "").toString().trim();
//   const polen = (row.zhmaray_polenkrdn ?? "").toString().trim();
//   if (!key && !farmangaNum && !polen) return row.znciray_gshti || "";
//   return `${key}${farmangaNum}-${polen}`;
// };

// const normalizeMediaEntry = (rawVal) => {
//   if (!rawVal) return "";
//   if (typeof rawVal === "object") {
//     return String(rawVal.url || rawVal.path || rawVal.name || "").trim();
//   }
//   return String(rawVal).trim();
// };

// const extractCleanFileName = (rawVal) => {
//   const entry = normalizeMediaEntry(rawVal);
//   if (!entry) return "";

//   if (/get_file\.php\?file=/i.test(entry)) {
//     try {
//       const parsedUrl = new URL(entry, window.location.origin);
//       const qFile = parsedUrl.searchParams.get("file");
//       if (qFile) {
//         return decodeURIComponent(qFile)
//           .replace(/\\/g, "/")
//           .replace(/^\/+/, "")
//           .trim();
//       }
//     } catch {
//       // fallback below
//     }
//   }

//   const noQuery = entry.split("?")[0].split("#")[0];
//   const noUploads = noQuery
//     .replace(/^https?:\/\/[^/]+/i, "")
//     .replace(/^[a-zA-Z]:[\\/]+/i, "")
//     .replace(/^\/?(api\/)?uploads\//i, "");
//   const normalized = noUploads.replace(/\\/g, "/").replace(/^\/+/, "");
//   try {
//     return decodeURIComponent(normalized).trim();
//   } catch {
//     return normalized.trim();
//   }
// };

// const parseMediaList = (val) => {
//   if (!val) return [];
//   if (Array.isArray(val)) {
//     return Array.from(
//       new Set(
//         val
//           .filter((item) => !(item instanceof File))
//           .map((item) => extractCleanFileName(item))
//           .filter(Boolean),
//       ),
//     );
//   }
//   if (typeof val === "string") {
//     const trimmed = val.trim();
//     if (!trimmed || trimmed === "[]" || trimmed.toLowerCase() === "null") {
//       return [];
//     }
//     try {
//       const parsed = JSON.parse(trimmed);
//       if (Array.isArray(parsed)) {
//         return Array.from(
//           new Set(
//             parsed.map((item) => extractCleanFileName(item)).filter(Boolean),
//           ),
//         );
//       }
//     } catch {
//       // ئەگەر JSON نەبوو وەک لیستەی کۆما شیکار دەکرێت
//     }
//     return Array.from(
//       new Set(
//         trimmed
//           .split(/[،,]+/)
//           .map((item) =>
//             extractCleanFileName(item.replace(/^\[|\]|"/g, "").trim()),
//           )
//           .filter(Boolean),
//       ),
//     );
//   }
//   return [];
// };

// const isImageFileName = (name = "") => {
//   const cleanName = extractCleanFileName(name).toLowerCase();
//   const ext = cleanName.split(".").pop();
//   return IMAGE_EXTENSIONS.includes(ext);
// };

// const resolveUploadFolder = (table, fieldKey) => {
//   const cleanTable = String(table || "")
//     .trim()
//     .toLowerCase();
//   const cleanField = String(fieldKey || "")
//     .trim()
//     .toLowerCase();

//   if (
//     cleanField === "balganama" ||
//     cleanTable === "file" ||
//     cleanTable === "files" ||
//     cleanField === "file_path"
//   ) {
//     return "file";
//   }
//   if (cleanTable === "videos") return "video";
//   if (cleanTable === "paragraphs") return "paragraph";
//   if (cleanTable === "manuscripts") return "dastnows";
//   if (cleanTable === "audios") return "deng";
//   if (cleanTable === "books") return "keteb";
//   return cleanTable || "file";
// };

// const getMediaUrl = (table, fieldKey, filename) => {
//   const raw = normalizeMediaEntry(filename);
//   if (!raw) return "";

//   const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");

//   if (/get_file\.php\?file=/i.test(raw)) {
//     return raw;
//   }

//   if (/^https?:\/\//i.test(raw)) {
//     const afterUploads = raw.split(/\/uploads\//i)[1];
//     if (afterUploads) {
//       const relPath = decodeURIComponent(afterUploads.split("?")[0]).replace(
//         /^\/+/,
//         "",
//       );
//       return `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`;
//     }
//     return encodeURI(raw);
//   }

//   const folder = resolveUploadFolder(table, fieldKey);
//   const noDrive = raw.replace(/^[a-zA-Z]:[\\/]+/i, "");
//   const cleanRel = noDrive
//     .replace(/\\/g, "/")
//     .replace(/^(\.\.\/)+|^(api\/)?uploads\/|^\//i, "")
//     .replace(/^(files|balganama)\//i, "file/");

//   if (!cleanRel) return "";

//   const prefix = `${folder}/`;
//   const finalRelPath = cleanRel.toLowerCase().startsWith(prefix.toLowerCase())
//     ? cleanRel
//     : `${prefix}${cleanRel}`;

//   return `${cleanBase}/get_file.php?file=${encodeURIComponent(finalRelPath)}`;
// };

// const EditData = () => {
//   const { t, i18n } = useTranslation();
//   const currentLang = (i18n.language || "ku").split("-")[0];
//   const pageDir = currentLang === "en" ? "ltr" : "rtl";

//   const [number, setNumber] = useState("");
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [updatingKey, setUpdatingKey] = useState(null);

//   // پۆپ-ئەپی لیستی وێنە و فایلەکانی ڕیکۆردێک
//   const [mediaPopup, setMediaPopup] = useState(null); // { table, rowIndex, fieldKey }
//   // پۆپ-ئەپی زووم/بینینی تاکە وێنەیەک
//   const [previewModal, setPreviewModal] = useState(null);

//   const objectUrlsRef = useRef(new Map());

//   const getOrCreateFilePreviewUrl = (fileObj) => {
//     if (!(fileObj instanceof File)) return null;
//     if (objectUrlsRef.current.has(fileObj)) {
//       return objectUrlsRef.current.get(fileObj);
//     }
//     const url = URL.createObjectURL(fileObj);
//     objectUrlsRef.current.set(fileObj, url);
//     return url;
//   };

//   const revokeFilePreviewUrl = (fileObj) => {
//     if (fileObj instanceof File && objectUrlsRef.current.has(fileObj)) {
//       const url = objectUrlsRef.current.get(fileObj);
//       URL.revokeObjectURL(url);
//       objectUrlsRef.current.delete(fileObj);
//     }
//   };

//   const closePreviewModal = () => {
//     if (previewModal?.isNew && previewModal?.fileObj) {
//       revokeFilePreviewUrl(previewModal.fileObj);
//     }
//     setPreviewModal(null);
//   };

//   useEffect(() => {
//     return () => {
//       objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
//       objectUrlsRef.current.clear();
//     };
//   }, []);

//   useEffect(() => {
//     if (!previewModal && !mediaPopup) return;
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape") {
//         if (previewModal) {
//           closePreviewModal();
//         } else if (mediaPopup) {
//           setMediaPopup(null);
//         }
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [previewModal, mediaPopup]);

//   const getFieldLabel = (key) => {
//     if (key === "id") return t("fields.id", "ID");
//     if (key === "balganama")
//       return t("fields.balganama", t("file", "Document"));
//     if (key === "file_path" || key === "files") {
//       return t("fields.file_path", t("files", "Files"));
//     }
//     return t(`fields.${key}`, key);
//   };

//   const getTableLabel = (table) => {
//     return t(`tables.${table}`, t(`types.${table}`, table));
//   };

//   const fetchRecordsByTomar = async (tomarValue) => {
//     const cleanBase = BASE_URL.replace(/\/+$/, "");
//     const res = await fetch(
//       `${cleanBase}/get_data.php?zhmaray_tomar=${encodeURIComponent(tomarValue)}`,
//       { cache: "no-store" },
//     );
//     const json = await res.json();
//     const formattedData = {};

//     Object.entries(json || {}).forEach(([table, rows]) => {
//       formattedData[table] = Array.isArray(rows)
//         ? rows.map((row) => {
//             const existingMedia = {};
//             const deletedMedia = {};
//             const newMedia = {};

//             const candidateKeys = new Set(MEDIA_FIELDS);
//             if (table === "file") candidateKeys.add("balganama");
//             Object.keys(row || {}).forEach((k) => {
//               if (MEDIA_FIELDS.includes(k)) {
//                 candidateKeys.add(k);
//               }
//             });

//             candidateKeys.forEach((mKey) => {
//               const rawSource =
//                 row.media_urls &&
//                 Array.isArray(row.media_urls[mKey]) &&
//                 row.media_urls[mKey].length > 0
//                   ? row.media_urls[mKey]
//                   : row[mKey];
//               const parsedList = parseMediaList(rawSource);
//               if (
//                 Object.prototype.hasOwnProperty.call(row, mKey) ||
//                 parsedList.length > 0
//               ) {
//                 existingMedia[mKey] = parsedList;
//                 deletedMedia[mKey] = [];
//                 newMedia[mKey] = [];
//               }
//             });

//             return {
//               ...row,
//               _existingMedia: existingMedia,
//               _deletedMedia: deletedMedia,
//               _newMedia: newMedia,
//             };
//           })
//         : [];
//     });

//     return formattedData;
//   };

//   const handleSearch = async (e) => {
//     if (e && e.preventDefault) e.preventDefault();
//     const cleanTomar = number.trim();
//     if (!cleanTomar) {
//       Swal.fire({
//         icon: "warning",
//         title: t("editPage.warningTitle", "ئاگاداری"),
//         text: t("editPage.enterRecordNumber", "تکایە ژمارەی تۆمار بنووسە"),
//         confirmButtonColor: "#4f46e5",
//         background: "#1f2937",
//         color: "#fff",
//       });
//       return;
//     }

//     setLoading(true);
//     try {
//       const formattedData = await fetchRecordsByTomar(cleanTomar);
//       setData(formattedData);
//     } catch (err) {
//       console.error(err);
//       Swal.fire({
//         icon: "error",
//         title: t("editPage.errorTitle", "هەڵە"),
//         text: t("editPage.searchError", "هەڵە ڕوویدا لە گەڕان!"),
//         confirmButtonColor: "#4f46e5",
//         background: "#1f2937",
//         color: "#fff",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRemoveExistingMedia = (table, rowIndex, fieldKey, fileName) => {
//     setData((prev) => {
//       if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
//       const next = { ...prev };
//       const currentRow = next[table][rowIndex];
//       const currentExisting = currentRow._existingMedia?.[fieldKey] || [];
//       const remaining = currentExisting.filter((item) => item !== fileName);
//       const currentDeleted = currentRow._deletedMedia?.[fieldKey] || [];
//       const updatedDeleted = Array.from(new Set([...currentDeleted, fileName]));

//       next[table] = [...next[table]];
//       next[table][rowIndex] = {
//         ...currentRow,
//         [fieldKey]: JSON.stringify(remaining),
//         _existingMedia: {
//           ...(currentRow._existingMedia || {}),
//           [fieldKey]: remaining,
//         },
//         _deletedMedia: {
//           ...(currentRow._deletedMedia || {}),
//           [fieldKey]: updatedDeleted,
//         },
//       };
//       return next;
//     });
//   };

//   const handleAddNewMedia = (table, rowIndex, fieldKey, fileList) => {
//     const incomingFiles = Array.from(fileList || []).filter(
//       (f) => f instanceof File,
//     );
//     if (incomingFiles.length === 0) return;

//     setData((prev) => {
//       if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
//       const next = { ...prev };
//       const currentRow = next[table][rowIndex];
//       const prevNew = currentRow._newMedia?.[fieldKey] || [];

//       const uniqueIncoming = incomingFiles.filter(
//         (inc) =>
//           !prevNew.some(
//             (existing) =>
//               existing.name === inc.name &&
//               existing.size === inc.size &&
//               existing.lastModified === inc.lastModified,
//           ),
//       );

//       if (uniqueIncoming.length === 0) return prev;

//       next[table] = [...next[table]];
//       next[table][rowIndex] = {
//         ...currentRow,
//         _newMedia: {
//           ...(currentRow._newMedia || {}),
//           [fieldKey]: [...prevNew, ...uniqueIncoming],
//         },
//       };
//       return next;
//     });
//   };

//   const handleRemoveNewMedia = (table, rowIndex, fieldKey, newIndex) => {
//     setData((prev) => {
//       if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
//       const next = { ...prev };
//       const currentRow = next[table][rowIndex];
//       const prevNew = currentRow._newMedia?.[fieldKey] || [];
//       const removedFile = prevNew[newIndex];
//       if (removedFile) {
//         revokeFilePreviewUrl(removedFile);
//       }
//       const filteredNew = prevNew.filter((_, idx) => idx !== newIndex);

//       next[table] = [...next[table]];
//       next[table][rowIndex] = {
//         ...currentRow,
//         _newMedia: {
//           ...(currentRow._newMedia || {}),
//           [fieldKey]: filteredNew,
//         },
//       };
//       return next;
//     });
//   };

//   const handleUpdate = async (table, id, updatedRow) => {
//     const actionKey = `${table}-${id}`;
//     if (updatingKey === actionKey) return;
//     setUpdatingKey(actionKey);

//     try {
//       const cleanBase = BASE_URL.replace(/\/+$/, "");
//       const isFileTable = table === "file" || table === "files";
//       const payloadRow = { ...updatedRow };
//       if (isFileTable) {
//         payloadRow.znciray_gshti = buildZncirayGshti(payloadRow);
//       }

//       const newMediaMap = payloadRow._newMedia || {};
//       const deletedMediaMap = payloadRow._deletedMedia || {};
//       const existingMediaMap = payloadRow._existingMedia || {};

//       const allNewFilesCount = Object.values(newMediaMap).reduce(
//         (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
//         0,
//       );
//       const allDeletedFilesCount = Object.values(deletedMediaMap).reduce(
//         (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
//         0,
//       );

//       Object.keys(existingMediaMap).forEach((mKey) => {
//         payloadRow[mKey] = JSON.stringify(existingMediaMap[mKey] || []);
//       });

//       let res;
//       if (allNewFilesCount > 0 || allDeletedFilesCount > 0) {
//         const formData = new FormData();
//         formData.append("table", table);
//         formData.append("id", id);

//         const textFields = { ...payloadRow };
//         delete textFields._existingMedia;
//         delete textFields._deletedMedia;
//         delete textFields._newMedia;
//         delete textFields.media_urls;
//         delete textFields.files_urls;

//         formData.append("fields", JSON.stringify(textFields));
//         formData.append(
//           "deleted_balganama",
//           JSON.stringify(deletedMediaMap.balganama || []),
//         );
//         formData.append("deleted_media", JSON.stringify(deletedMediaMap));

//         Object.entries(newMediaMap).forEach(([mKey, fileArr]) => {
//           (fileArr || []).forEach((fileObj) => {
//             if (fileObj instanceof File) {
//               formData.append(`${mKey}[]`, fileObj);
//             }
//           });
//         });

//         res = await fetch(`${cleanBase}/update_data.php`, {
//           method: "POST",
//           body: formData,
//         });
//       } else {
//         const cleanFields = { ...payloadRow };
//         delete cleanFields._existingMedia;
//         delete cleanFields._deletedMedia;
//         delete cleanFields._newMedia;
//         delete cleanFields.media_urls;
//         delete cleanFields.files_urls;

//         res = await fetch(`${cleanBase}/update_data.php`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ table, id, fields: cleanFields }),
//         });
//       }

//       const json = await res.json();
//       if (json.success || json.status === "success") {
//         await Swal.fire({
//           icon: "success",
//           title: t("editPage.successTitle", "سەرکەوتوو بوو"),
//           text: t("editPage.updateSuccess", "نوێکردنەوە بە سەرکەوتوویی کرا!"),
//           confirmButtonColor: "#4f46e5",
//           background: "#1f2937",
//           color: "#fff",
//           timer: 1500,
//           showConfirmButton: false,
//         });

//         if (number.trim()) {
//           const refreshed = await fetchRecordsByTomar(number.trim());
//           setData(refreshed);
//         }
//       } else {
//         Swal.fire({
//           icon: "error",
//           title: t("editPage.errorTitle", "هەڵە"),
//           text:
//             t("editPage.updateError", "هەڵە لە نوێکردنەوە: ") +
//             (json.error || json.message || ""),
//           confirmButtonColor: "#4f46e5",
//           background: "#1f2937",
//           color: "#fff",
//         });
//       }
//     } catch (err) {
//       console.error(err);
//       Swal.fire({
//         icon: "error",
//         title: t("editPage.errorTitle", "هەڵە"),
//         text: t("editPage.apiError", "کێشەی پەیوەندی API"),
//         confirmButtonColor: "#4f46e5",
//         background: "#1f2937",
//         color: "#fff",
//       });
//     } finally {
//       setUpdatingKey(null);
//     }
//   };

//   const handleDelete = async (table, id) => {
//     const result = await Swal.fire({
//       title: t("editPage.confirmDeleteTitle", "دڵنیایت؟"),
//       text: t("editPage.confirmDeleteText", "دەتەوێت ئەم داتایە بسڕیتەوە؟"),
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#dc2626",
//       cancelButtonColor: "#4b5563",
//       confirmButtonText: t("editPage.confirmYes", "بەڵێ، بسڕەوە"),
//       cancelButtonText: t("editPage.confirmCancel", "پەشیمانبوونەوە"),
//       background: "#1f2937",
//       color: "#fff",
//     });

//     if (!result.isConfirmed) return;

//     try {
//       const cleanBase = BASE_URL.replace(/\/+$/, "");
//       const res = await fetch(`${cleanBase}/delete_data.php`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ table, id }),
//       });
//       const json = await res.json();
//       if (json.success || json.status === "success") {
//         await Swal.fire({
//           icon: "success",
//           title: t("editPage.deletedTitle", "سڕایەوە"),
//           text: t("editPage.deleteSuccess", "سڕینەوە بە سەرکەوتوویی کرا!"),
//           confirmButtonColor: "#4f46e5",
//           background: "#1f2937",
//           color: "#fff",
//           timer: 1500,
//           showConfirmButton: false,
//         });
//         if (number.trim()) {
//           const refreshed = await fetchRecordsByTomar(number.trim());
//           setData(refreshed);
//         }
//       } else {
//         Swal.fire({
//           icon: "error",
//           title: t("editPage.errorTitle", "هەڵە"),
//           text:
//             t("editPage.deleteError", "هەڵە لە سڕینەوە: ") +
//             (json.error || json.message || ""),
//           confirmButtonColor: "#4f46e5",
//           background: "#1f2937",
//           color: "#fff",
//         });
//       }
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleInputChange = (table, rowIndex, key, value) => {
//     setData((prev) => {
//       if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
//       const next = { ...prev };
//       const updatedRow = { ...next[table][rowIndex], [key]: value };

//       if (
//         (table === "file" || table === "files") &&
//         ["klili_shwen", "zhmaray_farmanga", "zhmaray_polenkrdn"].includes(key)
//       ) {
//         updatedRow.znciray_gshti = buildZncirayGshti(updatedRow);
//       }

//       next[table] = [...next[table]];
//       next[table][rowIndex] = updatedRow;
//       return next;
//     });
//   };

//   // تەنها دوگمە بۆ کردنەوەی پۆپ-ئەپی وێنە/فایلەکان + هەڵبژاردنی فایلی نوێ
//   const renderMediaBox = (table, rowIndex, fieldKey, row) => {
//     const existingList =
//       row._existingMedia?.[fieldKey] ?? parseMediaList(row[fieldKey]);
//     const newList = row._newMedia?.[fieldKey] || [];
//     const totalCount = existingList.length + newList.length;

//     return (
//       <div className="flex flex-wrap items-center gap-3 p-3 bg-gray-900/75 border border-gray-700 rounded-xl">
//         <button
//           type="button"
//           onClick={() => setMediaPopup({ table, rowIndex, fieldKey })}
//           className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold rounded-xl shadow transition-all cursor-pointer flex items-center gap-2"
//         >
//           <span>🖼️</span>
//           <span>{t("editPage.viewMediaBtn", "بینینی وێنە و فایلەکان")}</span>
//           <span className="px-2 py-0.5 rounded-full bg-black/35 text-xs">
//             {totalCount}
//           </span>
//         </button>

//         {newList.length > 0 && (
//           <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-600/40">
//             +{newList.length} {t("editPage.newBadge", "نوێ")}
//           </span>
//         )}

//         <label className="px-3.5 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs sm:text-sm font-medium rounded-xl border border-gray-600 cursor-pointer transition-colors">
//           <span>+ {t("editPage.addFilesBtn", "زیادکردنی فایل")}</span>
//           <input
//             type="file"
//             multiple
//             accept={fieldKey === "balganama" ? "image/*" : undefined}
//             onChange={(e) => {
//               handleAddNewMedia(table, rowIndex, fieldKey, e.target.files);
//               e.target.value = "";
//             }}
//             className="hidden"
//           />
//         </label>
//       </div>
//     );
//   };

//   const renderFieldInput = (table, rowIndex, key, value, row) => {
//     if (key === "id" || key === "zhmaray_tomar" || key === "znciray_gshti") {
//       return (
//         <input
//           type="text"
//           dir={key === "znciray_gshti" ? "ltr" : pageDir}
//           readOnly
//           value={value !== null && value !== undefined ? value : ""}
//           className="w-full px-4 py-2.5 bg-gray-950 border border-gray-700 rounded-xl text-indigo-200 font-semibold cursor-not-allowed shadow-inner"
//         />
//       );
//     }

//     if (key === "dokhi_amanet") {
//       return (
//         <select
//           value={value || ""}
//           onChange={(e) =>
//             handleInputChange(table, rowIndex, key, e.target.value)
//           }
//           className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
//         >
//           <option value="هەیە" className="bg-gray-900 text-white">
//             {t("editPage.available", "هەیە")}
//           </option>
//           <option value="نیە" className="bg-gray-900 text-white">
//             {t("editPage.notAvailable", "نیە")}
//           </option>
//         </select>
//       );
//     }

//     if (MEDIA_FIELDS.includes(key)) {
//       return renderMediaBox(table, rowIndex, key, row);
//     }

//     if (["rozhi_krdnawa", "rozhi_daxstn", "rozh"].includes(key)) {
//       const dateVal =
//         value && typeof value === "string" ? value.split("T")[0] : value || "";
//       return (
//         <input
//           type="date"
//           value={dateVal}
//           onChange={(e) =>
//             handleInputChange(table, rowIndex, key, e.target.value)
//           }
//           className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
//         />
//       );
//     }

//     if (["puxta", "babatakan", "tebini", "tagekan"].includes(key)) {
//       return (
//         <textarea
//           rows={3}
//           value={value !== null && value !== undefined ? value : ""}
//           onChange={(e) =>
//             handleInputChange(table, rowIndex, key, e.target.value)
//           }
//           className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner resize-y"
//         />
//       );
//     }

//     return (
//       <input
//         type="text"
//         value={value !== null && value !== undefined ? value : ""}
//         className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
//         onChange={(e) =>
//           handleInputChange(table, rowIndex, key, e.target.value)
//         }
//       />
//     );
//   };

//   const activeMediaRow =
//     mediaPopup && data?.[mediaPopup.table]?.[mediaPopup.rowIndex]
//       ? data[mediaPopup.table][mediaPopup.rowIndex]
//       : null;
//   const activeExistingMedia = activeMediaRow
//     ? (activeMediaRow._existingMedia?.[mediaPopup.fieldKey] ??
//       parseMediaList(activeMediaRow[mediaPopup.fieldKey]))
//     : [];
//   const activeNewMedia = activeMediaRow
//     ? activeMediaRow._newMedia?.[mediaPopup.fieldKey] || []
//     : [];

//   return (
//     <div className="max-w-6xl mx-auto my-6 px-6" dir={pageDir}>
//       <div className="w-full bg-gray-700 rounded-xl shadow shadow-indigo-200 p-6">
//         <div className="mb-8 text-center">
//           <h1 className="text-2xl font-bold text-white tracking-wide">
//             {t("editPage.pageTitle", "سڕینەوە و دەستکاری داتا")}
//           </h1>
//           <p className="text-sm text-gray-300 mt-1">
//             {t(
//               "editPage.pageSubtitle",
//               "ژمارەی تۆمار بنووسە بۆ دۆزینەوە و دەستکاریکردنی زانیارییەکان",
//             )}
//           </p>
//         </div>

//         <form
//           onSubmit={handleSearch}
//           className="mb-8 flex flex-col sm:flex-row items-center gap-3 justify-center"
//         >
//           <input
//             type="text"
//             value={number}
//             onChange={(e) => setNumber(e.target.value)}
//             placeholder={t(
//               "editPage.searchPlaceholder",
//               "ژمارەی تۆمار داخڵ بکە...",
//             )}
//             className="w-full sm:w-96 px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
//           />
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
//           >
//             {t("search", "گەڕان")}
//           </button>
//         </form>

//         {loading && (
//           <div className="flex justify-center items-center py-10">
//             <svg
//               className="animate-spin h-8 w-8 text-indigo-400"
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//             >
//               <circle
//                 className="opacity-25"
//                 cx="12"
//                 cy="12"
//                 r="10"
//                 stroke="currentColor"
//                 strokeWidth="4"
//               ></circle>
//               <path
//                 className="opacity-75"
//                 fill="currentColor"
//                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//               ></path>
//             </svg>
//           </div>
//         )}

//         {data &&
//           Object.entries(data).map(([table, rows]) => (
//             <div key={table} className="mb-10">
//               <h2 className="text-xl font-semibold mb-4 text-white border-b border-gray-600 pb-2 flex items-center gap-2">
//                 📂 {t("editPage.tableType", "جۆری خشتە")}:{" "}
//                 <span className="text-indigo-300">{getTableLabel(table)}</span>
//               </h2>

//               {rows.length === 0 && (
//                 <p className="text-gray-300 italic bg-gray-800 p-4 rounded-xl text-center">
//                   {t("noData", "هیچ داتایەک نەدۆزرایەوە")}
//                 </p>
//               )}

//               <div className="space-y-6">
//                 {rows.map((row, rowIndex) => {
//                   const isRowUpdating = updatingKey === `${table}-${row.id}`;
//                   return (
//                     <div
//                       key={row.id || rowIndex}
//                       className="bg-gray-800 border border-gray-600 shadow-xl rounded-2xl p-6 transition-all duration-300"
//                     >
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//                         {Object.entries(row)
//                           .filter(
//                             ([key]) =>
//                               !key.startsWith("_") &&
//                               key !== "media_urls" &&
//                               key !== "files_urls",
//                           )
//                           .map(([key, value]) => (
//                             <div
//                               key={key}
//                               className={`space-y-1.5 ${
//                                 [
//                                   "puxta",
//                                   "babatakan",
//                                   "tebini",
//                                   "tagekan",
//                                   ...MEDIA_FIELDS,
//                                 ].includes(key)
//                                   ? "md:col-span-2"
//                                   : ""
//                               }`}
//                             >
//                               <label className="block text-sm font-medium text-gray-300">
//                                 {getFieldLabel(key)}
//                               </label>
//                               {renderFieldInput(
//                                 table,
//                                 rowIndex,
//                                 key,
//                                 value,
//                                 row,
//                               )}
//                             </div>
//                           ))}
//                       </div>

//                       <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-700 justify-end">
//                         <button
//                           type="button"
//                           disabled={isRowUpdating}
//                           onClick={() => handleDelete(table, row.id)}
//                           className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-medium rounded-xl shadow-lg shadow-red-600/20 transition-all disabled:opacity-50"
//                         >
//                           {t("editPage.deleteBtn", "سڕینەوە")}
//                         </button>
//                         <button
//                           type="button"
//                           disabled={isRowUpdating}
//                           onClick={() => handleUpdate(table, row.id, row)}
//                           className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-xl shadow-lg shadow-green-600/20 transition-all disabled:opacity-50"
//                         >
//                           {isRowUpdating
//                             ? t("loading", "چاوەڕوان بە...")
//                             : t("editPage.updateBtn", "نوێکردنەوە / چاککردن")}
//                         </button>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//       </div>

//       {/* پۆپ-ئەپی بینین و بەڕێوەبردنی وێنە و فایلەکانی ڕیکۆرد */}
//       {mediaPopup && activeMediaRow && (
//         <div
//           onClick={() => setMediaPopup(null)}
//           className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-gray-900 border border-gray-700 rounded-2xl max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
//           >
//             <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-gray-800 border-b border-gray-700">
//               <div className="flex items-center gap-2.5">
//                 <span className="text-sm sm:text-base font-bold text-white">
//                   {getFieldLabel(mediaPopup.fieldKey)}
//                 </span>
//                 <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-600/30 text-indigo-200 border border-indigo-500/40">
//                   {activeExistingMedia.length + activeNewMedia.length}{" "}
//                   {t("files", "فایل")}
//                 </span>
//               </div>

//               <div className="flex items-center gap-2">
//                 <label className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors">
//                   + {t("editPage.addFilesBtn", "زیادکردنی فایل")}
//                   <input
//                     type="file"
//                     multiple
//                     accept={
//                       mediaPopup.fieldKey === "balganama"
//                         ? "image/*"
//                         : undefined
//                     }
//                     onChange={(e) => {
//                       handleAddNewMedia(
//                         mediaPopup.table,
//                         mediaPopup.rowIndex,
//                         mediaPopup.fieldKey,
//                         e.target.files,
//                       );
//                       e.target.value = "";
//                     }}
//                     className="hidden"
//                   />
//                 </label>

//                 <button
//                   type="button"
//                   onClick={() => setMediaPopup(null)}
//                   className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
//                 >
//                   {t("editPage.closeBtn", "داخستن")} ✕
//                 </button>
//               </div>
//             </div>

//             <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-950/70">
//               <div className="space-y-2">
//                 <p className="text-xs font-semibold text-gray-300">
//                   {t("editPage.existingMedia", "فایل و وێنەکانی ناو داتا")} (
//                   {activeExistingMedia.length})
//                 </p>

//                 {activeExistingMedia.length > 0 ? (
//                   <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
//                     {activeExistingMedia.map((fileName) => {
//                       const url = getMediaUrl(
//                         mediaPopup.table,
//                         mediaPopup.fieldKey,
//                         fileName,
//                       );
//                       const isImg = isImageFileName(fileName);

//                       return (
//                         <div
//                           key={fileName}
//                           onClick={() => {
//                             if (isImg) {
//                               setPreviewModal({
//                                 url,
//                                 name: fileName,
//                                 isNew: false,
//                               });
//                             }
//                           }}
//                           className={`relative group rounded-xl overflow-hidden border border-gray-700 bg-gray-900 h-28 flex flex-col justify-between ${
//                             isImg
//                               ? "cursor-pointer hover:border-indigo-400"
//                               : ""
//                           }`}
//                         >
//                           {isImg ? (
//                             <img
//                               src={url}
//                               alt={fileName}
//                               className="w-full h-full object-cover"
//                               onError={(e) => {
//                                 e.currentTarget.style.opacity = "0.25";
//                               }}
//                             />
//                           ) : (
//                             <a
//                               href={url}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               onClick={(e) => e.stopPropagation()}
//                               className="flex-1 flex flex-col items-center justify-center p-2 text-center text-indigo-300 hover:text-indigo-200"
//                             >
//                               <span className="text-xl">📄</span>
//                               <span className="text-[10px] underline mt-1">
//                                 {t("editPage.viewFile", "بینینی فایل")}
//                               </span>
//                             </a>
//                           )}

//                           <button
//                             type="button"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleRemoveExistingMedia(
//                                 mediaPopup.table,
//                                 mediaPopup.rowIndex,
//                                 mediaPopup.fieldKey,
//                                 fileName,
//                               );
//                             }}
//                             title={t(
//                               "editPage.removeFile",
//                               "سڕینەوەی ئەم فایلە",
//                             )}
//                             className="absolute top-1.5 right-1.5 bg-red-600/90 hover:bg-red-500 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow cursor-pointer z-10"
//                           >
//                             ✕
//                           </button>

//                           <div className="bg-black/80 px-2 py-1 text-[10px] text-gray-200 truncate">
//                             {fileName}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 ) : (
//                   <p className="text-xs text-gray-400 bg-gray-900/70 border border-gray-800 rounded-xl p-3">
//                     {t(
//                       "editPage.noMediaInField",
//                       "هیچ فایل یان وێنەیەک لەم خانەیەدا نییە.",
//                     )}
//                   </p>
//                 )}
//               </div>

//               {activeNewMedia.length > 0 && (
//                 <div className="space-y-2 pt-3 border-t border-gray-800">
//                   <p className="text-xs font-semibold text-emerald-300">
//                     {t("editPage.newMedia", "فایل و وێنە نوێیەکان")} (
//                     {activeNewMedia.length})
//                   </p>
//                   <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
//                     {activeNewMedia.map((fileObj, idx) => {
//                       const isImg =
//                         (fileObj.type && fileObj.type.startsWith("image/")) ||
//                         isImageFileName(fileObj.name);
//                       const previewUrl = isImg
//                         ? getOrCreateFilePreviewUrl(fileObj)
//                         : null;

//                       return (
//                         <div
//                           key={`${fileObj.name}-${fileObj.size}-${idx}`}
//                           onClick={() => {
//                             if (isImg && previewUrl) {
//                               setPreviewModal({
//                                 url: previewUrl,
//                                 name: fileObj.name,
//                                 isNew: true,
//                                 fileObj,
//                               });
//                             }
//                           }}
//                           className={`relative group rounded-xl overflow-hidden border border-emerald-600/50 bg-gray-900 h-28 flex flex-col justify-between ${
//                             isImg && previewUrl
//                               ? "cursor-pointer hover:border-emerald-400"
//                               : ""
//                           }`}
//                         >
//                           {isImg && previewUrl ? (
//                             <img
//                               src={previewUrl}
//                               alt={fileObj.name}
//                               className="w-full h-full object-cover"
//                             />
//                           ) : (
//                             <div className="flex-1 flex flex-col items-center justify-center p-2 text-center text-emerald-300">
//                               <span className="text-xl">📎</span>
//                               <span className="text-[10px]">
//                                 {t("editPage.newBadge", "نوێ")}
//                               </span>
//                             </div>
//                           )}

//                           <button
//                             type="button"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleRemoveNewMedia(
//                                 mediaPopup.table,
//                                 mediaPopup.rowIndex,
//                                 mediaPopup.fieldKey,
//                                 idx,
//                               );
//                             }}
//                             title={t(
//                               "editPage.removeNewFile",
//                               "لابردنی ئەم فایلە نوێیە",
//                             )}
//                             className="absolute top-1.5 right-1.5 bg-red-600/90 hover:bg-red-500 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow cursor-pointer z-10"
//                           >
//                             ✕
//                           </button>

//                           <div className="bg-emerald-950/90 px-2 py-1 text-[10px] text-emerald-100 truncate">
//                             {fileObj.name}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* پۆپ-ئەپی بینینی وێنە بە گەورەیی */}
//       {previewModal && (
//         <div
//           onClick={closePreviewModal}
//           className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="bg-gray-900 border border-gray-700 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
//           >
//             <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
//               <div className="flex items-center gap-2 min-w-0">
//                 <span className="text-sm font-medium text-white truncate">
//                   {previewModal.name}
//                 </span>
//                 {previewModal.isNew && (
//                   <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-900/80 text-emerald-200 border border-emerald-600/40 shrink-0">
//                     {t("editPage.newFileBadge", "فایلی نوێ")}
//                   </span>
//                 )}
//               </div>
//               <button
//                 type="button"
//                 onClick={closePreviewModal}
//                 className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
//               >
//                 {t("editPage.closeBtn", "داخستن")} ✕
//               </button>
//             </div>

//             <div className="flex-1 bg-gray-950 flex items-center justify-center p-4 overflow-auto">
//               <img
//                 src={previewModal.url}
//                 alt={previewModal.name}
//                 className="max-h-[75vh] max-w-full object-contain rounded-lg"
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EditData;

import React, { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { BASE_URL } from "../config/api";
import Swal from "sweetalert2";
import {
  Search,
  FolderOpen,
  Images,
  Plus,
  Trash2,
  Save,
  X,
  Loader2,
  FileText,
} from "lucide-react";

const MEDIA_FIELDS = ["balganama", "file_path", "files"];
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif", "bmp", "svg"];

const buildZncirayGshti = (row = {}) => {
  const key = (row.klili_shwen ?? "").toString().trim();
  const farmangaNum = (row.zhmaray_farmanga ?? "").toString().trim();
  const polen = (row.zhmaray_polenkrdn ?? "").toString().trim();
  if (!key && !farmangaNum && !polen) return row.znciray_gshti || "";
  return `${key}${farmangaNum}-${polen}`;
};

const normalizeMediaEntry = (rawVal) => {
  if (!rawVal) return "";
  if (typeof rawVal === "object") {
    return String(rawVal.url || rawVal.path || rawVal.name || "").trim();
  }
  return String(rawVal).trim();
};

const extractCleanFileName = (rawVal) => {
  const entry = normalizeMediaEntry(rawVal);
  if (!entry) return "";

  if (/get_file\.php\?file=/i.test(entry)) {
    try {
      const parsedUrl = new URL(entry, window.location.origin);
      const qFile = parsedUrl.searchParams.get("file");
      if (qFile) {
        return decodeURIComponent(qFile)
          .replace(/\\/g, "/")
          .replace(/^\/+/, "")
          .trim();
      }
    } catch {
      // fallback below
    }
  }

  const noQuery = entry.split("?")[0].split("#")[0];
  const noUploads = noQuery
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^[a-zA-Z]:[\\/]+/i, "")
    .replace(/^\/?(api\/)?uploads\//i, "");
  const normalized = noUploads.replace(/\\/g, "/").replace(/^\/+/, "");
  try {
    return decodeURIComponent(normalized).trim();
  } catch {
    return normalized.trim();
  }
};

const parseMediaList = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) {
    return Array.from(
      new Set(
        val
          .filter((item) => !(item instanceof File))
          .map((item) => extractCleanFileName(item))
          .filter(Boolean),
      ),
    );
  }
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (!trimmed || trimmed === "[]" || trimmed.toLowerCase() === "null") {
      return [];
    }
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return Array.from(
          new Set(
            parsed.map((item) => extractCleanFileName(item)).filter(Boolean),
          ),
        );
      }
    } catch {
      // fallback to comma-separated list
    }
    return Array.from(
      new Set(
        trimmed
          .split(/[،,]+/)
          .map((item) =>
            extractCleanFileName(item.replace(/^\[|\]|"/g, "").trim()),
          )
          .filter(Boolean),
      ),
    );
  }
  return [];
};

const isImageFileName = (name = "") => {
  const cleanName = extractCleanFileName(name).toLowerCase();
  const ext = cleanName.split(".").pop();
  return IMAGE_EXTENSIONS.includes(ext);
};

const resolveUploadFolder = (table, fieldKey) => {
  const cleanTable = String(table || "")
    .trim()
    .toLowerCase();
  const cleanField = String(fieldKey || "")
    .trim()
    .toLowerCase();

  if (
    cleanField === "balganama" ||
    cleanTable === "file" ||
    cleanTable === "files" ||
    cleanField === "file_path"
  ) {
    return "file";
  }
  if (cleanTable === "videos") return "video";
  if (cleanTable === "paragraphs") return "paragraph";
  if (cleanTable === "manuscripts") return "dastnows";
  if (cleanTable === "audios") return "deng";
  if (cleanTable === "books") return "keteb";
  return cleanTable || "file";
};

const getMediaUrl = (table, fieldKey, filename) => {
  const raw = normalizeMediaEntry(filename);
  if (!raw) return "";

  const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");

  if (/get_file\.php\?file=/i.test(raw)) {
    return raw;
  }

  if (/^https?:\/\//i.test(raw)) {
    const afterUploads = raw.split(/\/uploads\//i)[1];
    if (afterUploads) {
      const relPath = decodeURIComponent(afterUploads.split("?")[0]).replace(
        /^\/+/,
        "",
      );
      return `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`;
    }
    return encodeURI(raw);
  }

  const folder = resolveUploadFolder(table, fieldKey);
  const noDrive = raw.replace(/^[a-zA-Z]:[\\/]+/i, "");
  const cleanRel = noDrive
    .replace(/\\/g, "/")
    .replace(/^(\.\.\/)+|^(api\/)?uploads\/|^\//i, "")
    .replace(/^(files|balganama)\//i, "file/");

  if (!cleanRel) return "";

  const prefix = `${folder}/`;
  const finalRelPath = cleanRel.toLowerCase().startsWith(prefix.toLowerCase())
    ? cleanRel
    : `${prefix}${cleanRel}`;

  return `${cleanBase}/get_file.php?file=${encodeURIComponent(finalRelPath)}`;
};

const swalTheme = {
  background: "#0f172a",
  color: "#f8fafc",
  confirmButtonColor: "#6366f1",
};

const EditData = () => {
  const { t, i18n } = useTranslation();
  const currentLang = (i18n.language || "ku").split("-")[0];
  const pageDir = currentLang === "en" ? "ltr" : "rtl";

  const [number, setNumber] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [updatingKey, setUpdatingKey] = useState(null);

  const [mediaPopup, setMediaPopup] = useState(null);
  const [previewModal, setPreviewModal] = useState(null);

  const objectUrlsRef = useRef(new Map());

  const getOrCreateFilePreviewUrl = (fileObj) => {
    if (!(fileObj instanceof File)) return null;
    if (objectUrlsRef.current.has(fileObj)) {
      return objectUrlsRef.current.get(fileObj);
    }
    const url = URL.createObjectURL(fileObj);
    objectUrlsRef.current.set(fileObj, url);
    return url;
  };

  const revokeFilePreviewUrl = (fileObj) => {
    if (fileObj instanceof File && objectUrlsRef.current.has(fileObj)) {
      const url = objectUrlsRef.current.get(fileObj);
      URL.revokeObjectURL(url);
      objectUrlsRef.current.delete(fileObj);
    }
  };

  const closePreviewModal = () => {
    if (previewModal?.isNew && previewModal?.fileObj) {
      revokeFilePreviewUrl(previewModal.fileObj);
    }
    setPreviewModal(null);
  };

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    if (!previewModal && !mediaPopup) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (previewModal) {
          closePreviewModal();
        } else if (mediaPopup) {
          setMediaPopup(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewModal, mediaPopup]);

  const getFieldLabel = (key) => {
    if (key === "id") return t("fields.id", "ID");
    if (key === "balganama")
      return t("fields.balganama", t("file", "Document"));
    if (key === "file_path" || key === "files") {
      return t("fields.file_path", t("files", "Files"));
    }
    return t(`fields.${key}`, key);
  };

  const getTableLabel = (table) => {
    return t(`tables.${table}`, t(`types.${table}`, table));
  };

  const fetchRecordsByTomar = async (tomarValue) => {
    const cleanBase = BASE_URL.replace(/\/+$/, "");
    const res = await fetch(
      `${cleanBase}/get_data.php?zhmaray_tomar=${encodeURIComponent(tomarValue)}`,
      { cache: "no-store" },
    );
    const json = await res.json();
    const formattedData = {};

    Object.entries(json || {}).forEach(([table, rows]) => {
      formattedData[table] = Array.isArray(rows)
        ? rows.map((row) => {
            const existingMedia = {};
            const deletedMedia = {};
            const newMedia = {};

            const candidateKeys = new Set(MEDIA_FIELDS);
            if (table === "file") candidateKeys.add("balganama");
            Object.keys(row || {}).forEach((k) => {
              if (MEDIA_FIELDS.includes(k)) {
                candidateKeys.add(k);
              }
            });

            candidateKeys.forEach((mKey) => {
              const rawSource =
                row.media_urls &&
                Array.isArray(row.media_urls[mKey]) &&
                row.media_urls[mKey].length > 0
                  ? row.media_urls[mKey]
                  : row[mKey];
              const parsedList = parseMediaList(rawSource);
              if (
                Object.prototype.hasOwnProperty.call(row, mKey) ||
                parsedList.length > 0
              ) {
                existingMedia[mKey] = parsedList;
                deletedMedia[mKey] = [];
                newMedia[mKey] = [];
              }
            });

            return {
              ...row,
              _existingMedia: existingMedia,
              _deletedMedia: deletedMedia,
              _newMedia: newMedia,
            };
          })
        : [];
    });

    return formattedData;
  };

  const handleSearch = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const cleanTomar = number.trim();
    if (!cleanTomar) {
      Swal.fire({
        icon: "warning",
        title: t("editPage.warningTitle", "ئاگاداری"),
        text: t("editPage.enterRecordNumber", "تکایە ژمارەی تۆمار بنووسە"),
        ...swalTheme,
      });
      return;
    }

    setLoading(true);
    try {
      const formattedData = await fetchRecordsByTomar(cleanTomar);
      setData(formattedData);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: t("editPage.errorTitle", "هەڵە"),
        text: t("editPage.searchError", "هەڵە ڕوویدا لە گەڕان!"),
        ...swalTheme,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveExistingMedia = (table, rowIndex, fieldKey, fileName) => {
    setData((prev) => {
      if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
      const next = { ...prev };
      const currentRow = next[table][rowIndex];
      const currentExisting = currentRow._existingMedia?.[fieldKey] || [];
      const remaining = currentExisting.filter((item) => item !== fileName);
      const currentDeleted = currentRow._deletedMedia?.[fieldKey] || [];
      const updatedDeleted = Array.from(new Set([...currentDeleted, fileName]));

      next[table] = [...next[table]];
      next[table][rowIndex] = {
        ...currentRow,
        [fieldKey]: JSON.stringify(remaining),
        _existingMedia: {
          ...(currentRow._existingMedia || {}),
          [fieldKey]: remaining,
        },
        _deletedMedia: {
          ...(currentRow._deletedMedia || {}),
          [fieldKey]: updatedDeleted,
        },
      };
      return next;
    });
  };

  const handleAddNewMedia = (table, rowIndex, fieldKey, fileList) => {
    const incomingFiles = Array.from(fileList || []).filter(
      (f) => f instanceof File,
    );
    if (incomingFiles.length === 0) return;

    setData((prev) => {
      if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
      const next = { ...prev };
      const currentRow = next[table][rowIndex];
      const prevNew = currentRow._newMedia?.[fieldKey] || [];

      const uniqueIncoming = incomingFiles.filter(
        (inc) =>
          !prevNew.some(
            (existing) =>
              existing.name === inc.name &&
              existing.size === inc.size &&
              existing.lastModified === inc.lastModified,
          ),
      );

      if (uniqueIncoming.length === 0) return prev;

      next[table] = [...next[table]];
      next[table][rowIndex] = {
        ...currentRow,
        _newMedia: {
          ...(currentRow._newMedia || {}),
          [fieldKey]: [...prevNew, ...uniqueIncoming],
        },
      };
      return next;
    });
  };

  const handleRemoveNewMedia = (table, rowIndex, fieldKey, newIndex) => {
    setData((prev) => {
      if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
      const next = { ...prev };
      const currentRow = next[table][rowIndex];
      const prevNew = currentRow._newMedia?.[fieldKey] || [];
      const removedFile = prevNew[newIndex];
      if (removedFile) {
        revokeFilePreviewUrl(removedFile);
      }
      const filteredNew = prevNew.filter((_, idx) => idx !== newIndex);

      next[table] = [...next[table]];
      next[table][rowIndex] = {
        ...currentRow,
        _newMedia: {
          ...(currentRow._newMedia || {}),
          [fieldKey]: filteredNew,
        },
      };
      return next;
    });
  };

  const handleUpdate = async (table, id, updatedRow) => {
    const actionKey = `${table}-${id}`;
    if (updatingKey === actionKey) return;
    setUpdatingKey(actionKey);

    try {
      const cleanBase = BASE_URL.replace(/\/+$/, "");
      const isFileTable = table === "file" || table === "files";
      const payloadRow = { ...updatedRow };
      if (isFileTable) {
        payloadRow.znciray_gshti = buildZncirayGshti(payloadRow);
      }

      const newMediaMap = payloadRow._newMedia || {};
      const deletedMediaMap = payloadRow._deletedMedia || {};
      const existingMediaMap = payloadRow._existingMedia || {};

      const allNewFilesCount = Object.values(newMediaMap).reduce(
        (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
        0,
      );
      const allDeletedFilesCount = Object.values(deletedMediaMap).reduce(
        (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
        0,
      );

      Object.keys(existingMediaMap).forEach((mKey) => {
        payloadRow[mKey] = JSON.stringify(existingMediaMap[mKey] || []);
      });

      let res;
      if (allNewFilesCount > 0 || allDeletedFilesCount > 0) {
        const formData = new FormData();
        formData.append("table", table);
        formData.append("id", id);

        const textFields = { ...payloadRow };
        delete textFields._existingMedia;
        delete textFields._deletedMedia;
        delete textFields._newMedia;
        delete textFields.media_urls;
        delete textFields.files_urls;

        formData.append("fields", JSON.stringify(textFields));
        formData.append(
          "deleted_balganama",
          JSON.stringify(deletedMediaMap.balganama || []),
        );
        formData.append("deleted_media", JSON.stringify(deletedMediaMap));

        Object.entries(newMediaMap).forEach(([mKey, fileArr]) => {
          (fileArr || []).forEach((fileObj) => {
            if (fileObj instanceof File) {
              formData.append(`${mKey}[]`, fileObj);
            }
          });
        });

        res = await fetch(`${cleanBase}/update_data.php`, {
          method: "POST",
          body: formData,
        });
      } else {
        const cleanFields = { ...payloadRow };
        delete cleanFields._existingMedia;
        delete cleanFields._deletedMedia;
        delete cleanFields._newMedia;
        delete cleanFields.media_urls;
        delete cleanFields.files_urls;

        res = await fetch(`${cleanBase}/update_data.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ table, id, fields: cleanFields }),
        });
      }

      const json = await res.json();
      if (json.success || json.status === "success") {
        await Swal.fire({
          icon: "success",
          title: t("editPage.successTitle", "سەرکەوتوو بوو"),
          text: t("editPage.updateSuccess", "نوێکردنەوە بە سەرکەوتوویی کرا!"),
          ...swalTheme,
          timer: 1500,
          showConfirmButton: false,
        });

        if (number.trim()) {
          const refreshed = await fetchRecordsByTomar(number.trim());
          setData(refreshed);
        }
      } else {
        Swal.fire({
          icon: "error",
          title: t("editPage.errorTitle", "هەڵە"),
          text:
            t("editPage.updateError", "هەڵە لە نوێکردنەوە: ") +
            (json.error || json.message || ""),
          ...swalTheme,
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: t("editPage.errorTitle", "هەڵە"),
        text: t("editPage.apiError", "کێشەی پەیوەندی API"),
        ...swalTheme,
      });
    } finally {
      setUpdatingKey(null);
    }
  };

  const handleDelete = async (table, id) => {
    const result = await Swal.fire({
      title: t("editPage.confirmDeleteTitle", "دڵنیایت؟"),
      text: t("editPage.confirmDeleteText", "دەتەوێت ئەم داتایە بسڕیتەوە؟"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      cancelButtonColor: "#334155",
      confirmButtonText: t("editPage.confirmYes", "بەڵێ، بسڕەوە"),
      cancelButtonText: t("editPage.confirmCancel", "پەشیمانبوونەوە"),
      background: "#0f172a",
      color: "#f8fafc",
    });

    if (!result.isConfirmed) return;

    try {
      const cleanBase = BASE_URL.replace(/\/+$/, "");
      const res = await fetch(`${cleanBase}/delete_data.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, id }),
      });
      const json = await res.json();
      if (json.success || json.status === "success") {
        await Swal.fire({
          icon: "success",
          title: t("editPage.deletedTitle", "سڕایەوە"),
          text: t("editPage.deleteSuccess", "سڕینەوە بە سەرکەوتوویی کرا!"),
          ...swalTheme,
          timer: 1500,
          showConfirmButton: false,
        });
        if (number.trim()) {
          const refreshed = await fetchRecordsByTomar(number.trim());
          setData(refreshed);
        }
      } else {
        Swal.fire({
          icon: "error",
          title: t("editPage.errorTitle", "هەڵە"),
          text:
            t("editPage.deleteError", "هەڵە لە سڕینەوە: ") +
            (json.error || json.message || ""),
          ...swalTheme,
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (table, rowIndex, key, value) => {
    setData((prev) => {
      if (!prev || !prev[table] || !prev[table][rowIndex]) return prev;
      const next = { ...prev };
      const updatedRow = { ...next[table][rowIndex], [key]: value };

      if (
        (table === "file" || table === "files") &&
        ["klili_shwen", "zhmaray_farmanga", "zhmaray_polenkrdn"].includes(key)
      ) {
        updatedRow.znciray_gshti = buildZncirayGshti(updatedRow);
      }

      next[table] = [...next[table]];
      next[table][rowIndex] = updatedRow;
      return next;
    });
  };

  const renderMediaBox = (table, rowIndex, fieldKey, row) => {
    const existingList =
      row._existingMedia?.[fieldKey] ?? parseMediaList(row[fieldKey]);
    const newList = row._newMedia?.[fieldKey] || [];
    const totalCount = existingList.length + newList.length;

    return (
      <div className="flex flex-wrap items-center gap-3 p-3.5 bg-slate-950/70 border border-slate-800/80 rounded-2xl">
        <button
          type="button"
          onClick={() => setMediaPopup({ table, rowIndex, fieldKey })}
          className="px-4 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-100 border border-indigo-400/40 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-2"
        >
          <Images size={15} className="text-indigo-300" />
          <span>{t("editPage.viewMediaBtn", "بینینی وێنە و فایلەکان")}</span>
          <span
            dir="ltr"
            className="px-2 py-0.5 rounded-full bg-slate-900/80 border border-indigo-400/25 text-xs font-mono"
          >
            {totalCount}
          </span>
        </button>

        {newList.length > 0 && (
          <span
            dir="ltr"
            className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 font-mono"
          >
            +{newList.length} {t("editPage.newBadge", "نوێ")}
          </span>
        )}

        <label className="px-3.5 py-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs sm:text-sm font-medium rounded-xl border border-slate-700/75 hover:border-indigo-400/40 cursor-pointer transition-colors flex items-center gap-1.5">
          <Plus size={14} className="text-indigo-300" />
          <span>{t("editPage.addFilesBtn", "زیادکردنی فایل")}</span>
          <input
            type="file"
            multiple
            accept={fieldKey === "balganama" ? "image/*" : undefined}
            onChange={(e) => {
              handleAddNewMedia(table, rowIndex, fieldKey, e.target.files);
              e.target.value = "";
            }}
            className="hidden"
          />
        </label>
      </div>
    );
  };

  const renderFieldInput = (table, rowIndex, key, value, row) => {
    if (key === "id" || key === "zhmaray_tomar" || key === "znciray_gshti") {
      return (
        <input
          type="text"
          dir={key === "znciray_gshti" ? "ltr" : pageDir}
          readOnly
          value={value !== null && value !== undefined ? value : ""}
          className="w-full px-4 py-2.5 bg-slate-950/85 border border-indigo-400/30 rounded-2xl text-indigo-200 font-mono font-semibold cursor-not-allowed text-sm"
        />
      );
    }

    if (key === "dokhi_amanet") {
      return (
        <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-slate-950/75 border border-slate-800">
          {[
            { val: "هەیە", label: t("editPage.available", "هەیە") },
            { val: "نیە", label: t("editPage.notAvailable", "نیە") },
          ].map((opt) => {
            const active = (value || "نیە") === opt.val;
            return (
              <button
                key={opt.val}
                type="button"
                onClick={() => handleInputChange(table, rowIndex, key, opt.val)}
                className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-indigo-500/25 text-indigo-100 border border-indigo-400/45 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 border border-transparent"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      );
    }

    if (MEDIA_FIELDS.includes(key)) {
      return renderMediaBox(table, rowIndex, key, row);
    }

    if (["rozhi_krdnawa", "rozhi_daxstn", "rozh"].includes(key)) {
      const dateVal =
        value && typeof value === "string" ? value.split("T")[0] : value || "";
      return (
        <input
          type="date"
          dir="ltr"
          value={dateVal}
          onChange={(e) =>
            handleInputChange(table, rowIndex, key, e.target.value)
          }
          className="w-full px-4 py-2.5 bg-slate-800/70 border border-slate-700/75 rounded-2xl text-slate-100 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm font-mono"
        />
      );
    }

    if (["puxta", "babatakan", "tebini", "tagekan"].includes(key)) {
      return (
        <textarea
          rows={3}
          value={value !== null && value !== undefined ? value : ""}
          onChange={(e) =>
            handleInputChange(table, rowIndex, key, e.target.value)
          }
          className="w-full px-4 py-2.5 bg-slate-800/70 border border-slate-700/75 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-y text-sm"
        />
      );
    }

    return (
      <input
        type="text"
        value={value !== null && value !== undefined ? value : ""}
        className="w-full px-4 py-2.5 bg-slate-800/70 border border-slate-700/75 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
        onChange={(e) =>
          handleInputChange(table, rowIndex, key, e.target.value)
        }
      />
    );
  };

  const activeMediaRow =
    mediaPopup && data?.[mediaPopup.table]?.[mediaPopup.rowIndex]
      ? data[mediaPopup.table][mediaPopup.rowIndex]
      : null;
  const activeExistingMedia = activeMediaRow
    ? (activeMediaRow._existingMedia?.[mediaPopup.fieldKey] ??
      parseMediaList(activeMediaRow[mediaPopup.fieldKey]))
    : [];
  const activeNewMedia = activeMediaRow
    ? activeMediaRow._newMedia?.[mediaPopup.fieldKey] || []
    : [];

  return (
    <div
      className="max-w-6xl mx-auto my-8 px-4 md:px-6 font-myFont"
      dir={pageDir}
    >
      <style>{`
        @keyframes editShellIn {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes editCardIn {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .edit-shell {
          animation: editShellIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .edit-card {
          animation: editCardIn 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .edit-shell,
          .edit-card {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="edit-shell relative rounded-3xl p-[1.25px] bg-gradient-to-br from-indigo-400/30 via-slate-700/50 to-sky-300/20 shadow-2xl shadow-slate-950/60">
        <div className="w-full bg-slate-900/90 backdrop-blur-2xl rounded-[calc(1.5rem-1.25px)] p-6 md:p-8 border border-slate-800/70">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-white tracking-wide">
              {t("editPage.pageTitle", "سڕینەوە و دەستکاری داتا")}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {t(
                "editPage.pageSubtitle",
                "ژمارەی تۆمار بنووسە بۆ دۆزینەوە و دەستکاریکردنی زانیارییەکان",
              )}
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mb-8 flex flex-col sm:flex-row items-center gap-3 justify-center"
          >
            <input
              type="text"
              dir="ltr"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder={t(
                "editPage.searchPlaceholder",
                "ژمارەی تۆمار داخڵ بکە...",
              )}
              className="w-full sm:w-96 px-4 py-3 bg-slate-800/75 border border-slate-700/80 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all font-mono text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3 bg-indigo-500/85 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-950/50 border border-indigo-400/40 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <Search size={16} />
              <span>{t("search", "گەڕان")}</span>
            </button>
          </form>

          {loading && (
            <div className="flex justify-center items-center py-10">
              <Loader2 size={30} className="animate-spin text-indigo-300" />
            </div>
          )}

          {data &&
            Object.entries(data).map(([table, rows]) => (
              <div key={table} className="mb-10 last:mb-0">
                <h2 className="text-lg font-semibold mb-4 text-white border-b border-slate-800 pb-2.5 flex items-center gap-2">
                  <FolderOpen size={18} className="text-indigo-300" />
                  <span>{t("editPage.tableType", "جۆری خشتە")}:</span>
                  <span className="text-indigo-300">
                    {getTableLabel(table)}
                  </span>
                </h2>

                {rows.length === 0 && (
                  <p className="text-slate-400 bg-slate-950/60 border border-slate-800/80 p-4 rounded-2xl text-center text-sm">
                    {t("noData", "هیچ داتایەک نەدۆزرایەوە")}
                  </p>
                )}

                <div className="space-y-6">
                  {rows.map((row, rowIndex) => {
                    const isRowUpdating = updatingKey === `${table}-${row.id}`;
                    return (
                      <div
                        key={row.id || rowIndex}
                        className="edit-card bg-slate-950/60 border border-slate-800/85 shadow-xl rounded-2xl p-6 transition-all duration-300"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          {Object.entries(row)
                            .filter(
                              ([key]) =>
                                !key.startsWith("_") &&
                                key !== "media_urls" &&
                                key !== "files_urls",
                            )
                            .map(([key, value]) => (
                              <div
                                key={key}
                                className={`space-y-1.5 ${
                                  [
                                    "puxta",
                                    "babatakan",
                                    "tebini",
                                    "tagekan",
                                    ...MEDIA_FIELDS,
                                  ].includes(key)
                                    ? "md:col-span-2"
                                    : ""
                                }`}
                              >
                                <label className="block text-xs font-semibold text-slate-300">
                                  {getFieldLabel(key)}
                                </label>
                                {renderFieldInput(
                                  table,
                                  rowIndex,
                                  key,
                                  value,
                                  row,
                                )}
                              </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800 justify-end">
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => handleDelete(table, row.id)}
                            className="px-5 py-2.5 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-400/35 font-semibold rounded-xl transition-all disabled:opacity-50 flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
                          >
                            <Trash2 size={15} />
                            <span>{t("editPage.deleteBtn", "سڕینەوە")}</span>
                          </button>
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => handleUpdate(table, row.id, row)}
                            className="px-5 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-100 border border-emerald-400/40 font-semibold rounded-xl transition-all disabled:opacity-50 flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
                          >
                            <Save size={15} />
                            <span>
                              {isRowUpdating
                                ? t("loading", "چاوەڕوان بە...")
                                : t(
                                    "editPage.updateBtn",
                                    "نوێکردنەوە / چاککردن",
                                  )}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* پۆپ-ئەپی بینین و بەڕێوەبردنی وێنە و فایلەکانی ڕیکۆرد */}
      {mediaPopup && activeMediaRow && (
        <div
          onClick={() => setMediaPopup(null)}
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-950/80 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="text-sm sm:text-base font-bold text-white">
                  {getFieldLabel(mediaPopup.fieldKey)}
                </span>
                <span
                  dir="ltr"
                  className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/35 font-mono"
                >
                  {activeExistingMedia.length + activeNewMedia.length}{" "}
                  {t("files", "فایل")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <label className="px-3 py-1.5 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-100 border border-indigo-400/35 text-xs font-semibold rounded-xl cursor-pointer transition-colors flex items-center gap-1.5">
                  <Plus size={13} />
                  <span>{t("editPage.addFilesBtn", "زیادکردنی فایل")}</span>
                  <input
                    type="file"
                    multiple
                    accept={
                      mediaPopup.fieldKey === "balganama"
                        ? "image/*"
                        : undefined
                    }
                    onChange={(e) => {
                      handleAddNewMedia(
                        mediaPopup.table,
                        mediaPopup.rowIndex,
                        mediaPopup.fieldKey,
                        e.target.files,
                      );
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setMediaPopup(null)}
                  className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/35 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>{t("editPage.closeBtn", "داخستن")}</span>
                  <X size={13} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-950/60">
              <div className="space-y-2">
                <p
                  dir="ltr"
                  className="text-xs font-semibold text-slate-300 font-mono"
                >
                  {t("editPage.existingMedia", "فایل و وێنەکانی ناو داتا")} (
                  {activeExistingMedia.length})
                </p>

                {activeExistingMedia.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {activeExistingMedia.map((fileName) => {
                      const url = getMediaUrl(
                        mediaPopup.table,
                        mediaPopup.fieldKey,
                        fileName,
                      );
                      const isImg = isImageFileName(fileName);

                      return (
                        <div
                          key={fileName}
                          onClick={() => {
                            if (isImg) {
                              setPreviewModal({
                                url,
                                name: fileName,
                                isNew: false,
                              });
                            }
                          }}
                          className={`relative group rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 h-28 flex flex-col justify-between ${
                            isImg
                              ? "cursor-pointer hover:border-indigo-400/70"
                              : ""
                          }`}
                        >
                          {isImg ? (
                            <img
                              src={url}
                              alt={fileName}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.opacity = "0.25";
                              }}
                            />
                          ) : (
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex-1 flex flex-col items-center justify-center p-2 text-center text-indigo-300 hover:text-indigo-200"
                            >
                              <FileText size={20} />
                              <span className="text-[10px] underline mt-1">
                                {t("editPage.viewFile", "بینینی فایل")}
                              </span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveExistingMedia(
                                mediaPopup.table,
                                mediaPopup.rowIndex,
                                mediaPopup.fieldKey,
                                fileName,
                              );
                            }}
                            title={t(
                              "editPage.removeFile",
                              "سڕینەوەی ئەم فایلە",
                            )}
                            className="absolute top-1.5 right-1.5 bg-rose-600/90 hover:bg-rose-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow cursor-pointer z-10"
                          >
                            <X size={12} />
                          </button>

                          <div className="bg-slate-950/85 px-2 py-1 text-[10px] text-slate-200 truncate">
                            {fileName}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 bg-slate-900/70 border border-slate-800 rounded-xl p-3">
                    {t(
                      "editPage.noMediaInField",
                      "هیچ فایل یان وێنەیەک لەم خانەیەدا نییە.",
                    )}
                  </p>
                )}
              </div>

              {activeNewMedia.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-slate-800">
                  <p
                    dir="ltr"
                    className="text-xs font-semibold text-emerald-300 font-mono"
                  >
                    {t("editPage.newMedia", "فایل و وێنە نوێیەکان")} (
                    {activeNewMedia.length})
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {activeNewMedia.map((fileObj, idx) => {
                      const isImg =
                        (fileObj.type && fileObj.type.startsWith("image/")) ||
                        isImageFileName(fileObj.name);
                      const previewUrl = isImg
                        ? getOrCreateFilePreviewUrl(fileObj)
                        : null;

                      return (
                        <div
                          key={`${fileObj.name}-${fileObj.size}-${idx}`}
                          onClick={() => {
                            if (isImg && previewUrl) {
                              setPreviewModal({
                                url: previewUrl,
                                name: fileObj.name,
                                isNew: true,
                                fileObj,
                              });
                            }
                          }}
                          className={`relative group rounded-xl overflow-hidden border border-emerald-500/45 bg-slate-900 h-28 flex flex-col justify-between ${
                            isImg && previewUrl
                              ? "cursor-pointer hover:border-emerald-400"
                              : ""
                          }`}
                        >
                          {isImg && previewUrl ? (
                            <img
                              src={previewUrl}
                              alt={fileObj.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="flex-1 flex flex-col items-center justify-center p-2 text-center text-emerald-300">
                              <FileText size={20} />
                              <span className="text-[10px] mt-1">
                                {t("editPage.newBadge", "نوێ")}
                              </span>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveNewMedia(
                                mediaPopup.table,
                                mediaPopup.rowIndex,
                                mediaPopup.fieldKey,
                                idx,
                              );
                            }}
                            title={t(
                              "editPage.removeNewFile",
                              "لابردنی ئەم فایلە نوێیە",
                            )}
                            className="absolute top-1.5 right-1.5 bg-rose-600/90 hover:bg-rose-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow cursor-pointer z-10"
                          >
                            <X size={12} />
                          </button>

                          <div className="bg-emerald-950/90 px-2 py-1 text-[10px] text-emerald-100 truncate">
                            {fileObj.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* پۆپ-ئەپی بینینی وێنە بە گەورەیی */}
      {previewModal && (
        <div
          onClick={closePreviewModal}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-sm font-medium text-white truncate">
                  {previewModal.name}
                </span>
                {previewModal.isNew && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 shrink-0">
                    {t("editPage.newFileBadge", "فایلی نوێ")}
                  </span>
                )}\
              </div>
              <button
                type="button"
                onClick={closePreviewModal}
                className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/35 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors cursor-pointer shrink-0 flex items-center gap-1"
              >
                <span>{t("editPage.closeBtn", "داخستن")}</span>
                <X size={13} />
              </button>
            </div>

            <div className="flex-1 bg-slate-950 flex items-center justify-center p-4 overflow-auto">
              <img
                src={previewModal.url}
                alt={previewModal.name}
                className="max-h-[75vh] max-w-full object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditData;