// import React, { useState, useEffect, useRef } from "react";
// import Swal from "sweetalert2";
// import { BASE_URL } from "../config/api";

// /* ================= ADD DATA SOFT TOAST ================= */
// const AddSuccessToast = Swal.mixin({
//   toast: true,
//   position: "top",
//   showConfirmButton: false,
//   timer: 2400,
//   timerProgressBar: true,
//   background: "#111827",
//   color: "#f9fafb",
//   didOpen: (toast) => {
//     toast.addEventListener("mouseenter", Swal.stopTimer);
//     toast.addEventListener("mouseleave", Swal.resumeTimer);
//   },
// });

// /* ================= NUMBER CONVERT ================= */
// const EN_TO_KU = {
//   0: "٠",
//   1: "١",
//   2: "٢",
//   3: "٣",
//   4: "٤",
//   5: "٥",
//   6: "٦",
//   7: "٧",
//   8: "٨",
//   9: "٩",
// };

// const toKurdishNumber = (value = "") =>
//   value.toString().replace(/[0-9]/g, (d) => EN_TO_KU[d]);

// const todayISO = () => new Date().toISOString().split("T")[0];

// const formatCommaList = (val = "") =>
//   val
//     ? val
//         .split(/[،,]+/)
//         .map((item) => item.replace("#", "").trim())
//         .filter(Boolean)
//         .join("، ")
//     : "";

// const buildZncirayGshti = (fields = {}) => {
//   const key = (fields.klili_shwen ?? "").toString().trim();
//   const farmangaNum = (fields.zhmaray_farmanga ?? "").toString().trim();
//   const polen = (fields.zhmaray_polenkrdn ?? "").toString().trim();
//   if (!key && !farmangaNum && !polen) return "";
//   return `${key}${farmangaNum}-${polen}`;
// };

// const BATCH_SIZE = 20;

// const chunkArray = (arr = [], size = BATCH_SIZE) => {
//   const chunks = [];
//   for (let i = 0; i < arr.length; i += size) {
//     chunks.push(arr.slice(i, i + size));
//   }
//   return chunks;
// };

// const normalizeApiBase = () => String(BASE_URL || "").replace(/\/+$/, "");

// /* ================= TABS CONFIG ================= */
// const tabsData = [
//   {
//     label: "گۆڤار",
//     key: "govar",
//     api: `${normalizeApiBase()}/addGovar.php`,
//     fields: {
//       naw: "",
//       jori_balga: "",
//       sal_kat: "",
//       sarnuser: "",
//       xawen_imtiyaz: "",
//       zmara: "",
//       nrx: "",
//       nawnishani_dwom: "",
//       zmara_para: "",
//       چاپxana: "",
//       tagekan: "",
//       taybatmendi: "",
//       ziman: "",
//       bash: "",
//       nuseran: "",
//       file_path: [],
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "ڕۆژنامە",
//     key: "newspaper",
//     api: `${normalizeApiBase()}/addRojnama.php`,
//     fields: {
//       naw: "",
//       jori_balga: "",
//       sal_kat: "",
//       sarnuser: "",
//       xawen_imtiyaz: "",
//       zmara: "",
//       nrx: "",
//       nawnishani_dwom: "",
//       zmara_para: "",
//       چاپxana: "",
//       tagekan: "",
//       taybatmendi: "",
//       ziman: "",
//       bash: "",
//       nuseran: "",
//       file_path: [],
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "وێنە",
//     key: "photos",
//     api: `${normalizeApiBase()}/addphoto.php`,
//     fields: {
//       photo_type: "",
//       name: "",
//       sal: "",
//       photographer: "",
//       capture_location: "",
//       back_note: "",
//       photo_place: "",
//       description: "",
//       owner: "",
//       tagekan: "",
//       extra_info: "",
//       archive_path: "",
//       file_path: [],
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "نامە",
//     key: "nama",
//     api: `${normalizeApiBase()}/addname.php`,
//     fields: {
//       nusari_nama: "",
//       bo_kenardrawa: "",
//       sal: "",
//       qabare_nama: "",
//       tebini: "",
//       shweni_nardni_nama: "",
//       jori_nama: "",
//       tagekan: "",
//       nawarok: "",
//       bashi_nama: "",
//       file_path: [],
//       ziman: "",
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "بەڵگەنامە",
//     key: "files",
//     api: `${normalizeApiBase()}/addFiles.php`,
//     fields: {
//       farmanga: "",
//       zhmaray_farmanga: "",
//       zhmaray_polenkrdn: "",
//       shwen: "",
//       klili_shwen: "",
//       znciray_gshti: "",
//       nawnishani_balganama: "",
//       zhmaray_para: "",
//       tebini: "",
//       rozhi_krdnawa: "",
//       rozhi_daxstn: "",
//       babatakan: "",
//       puxta: "",
//       rekxar: "",
//       rozh: todayISO(),
//       balganama: [],
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "ڤیدیۆ",
//     key: "videos",
//     api: `${normalizeApiBase()}/addVideo.php`,
//     fields: {
//       naw: "",
//       maway_video: "",
//       sal: "",
//       shweni_winagu: "",
//       tebini: "",
//       tagekan: "",
//       bashi_video: "",
//       file_path: [],
//       ziman: "",
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "دەستنووس",
//     key: "manuscripts",
//     api: `${normalizeApiBase()}/addManuscript.php`,
//     fields: {
//       naw: "",
//       nusar: "",
//       sal: "",
//       jori_destnus: "",
//       tebini: "",
//       tagekan: "",
//       bashi_destnus: "",
//       file_path: [],
//       ziman: "",
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "پەڕەگراف",
//     key: "paragraphs",
//     api: `${normalizeApiBase()}/addParagraph.php`,
//     fields: {
//       serokeri_paragraf: "",
//       nawarok: "",
//       sal: "",
//       tebini: "",
//       tagekan: "",
//       bashi_paragraf: "",
//       file_path: [],
//       ziman: "",
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "کتێب",
//     key: "books",
//     api: `${normalizeApiBase()}/addBook.php`,
//     fields: {
//       naw: "",
//       nuseran: "",
//       sal: "",
//       chapxana: "",
//       zmara_par: "",
//       nrx: "",
//       tagekan: "",
//       taybatmendi: "",
//       ziman: "",
//       bash: "",
//       file_path: [],
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
//   {
//     label: "دەنگ",
//     key: "audios",
//     api: `${normalizeApiBase()}/addAudio.php`,
//     fields: {
//       naw: "",
//       maway_deng: "",
//       sal: "",
//       shweni_tomar: "",
//       tebini: "",
//       tagekan: "",
//       bashi_deng: "",
//       file_path: [],
//       ziman: "",
//       dokhi_amanet: "نیە",
//       zhmaray_tomar: "",
//     },
//   },
// ];

// /* ================= LABELS ================= */
// const labelsKU = {
//   naw: "ناو",
//   jori_balga: "جۆری بەڵگە",
//   sal_kat: "ساڵ",
//   sarnuser: "سەرنووسەر",
//   xawen_imtiyaz: "خاوەنی ئیمتیاز",
//   zmara: "ژمارە",
//   nrx: "نرخ",
//   nawnishani_dwom: "ناونیشانی دووەم",
//   zmara_para: "ژمارەی پەڕە",
//   چاپxana: "چاپخانە",
//   tagekan: "تاگەکان",
//   taybatmendi: "تایبەتمەندییەکان",
//   ziman: "زمان",
//   bash: "بەش",
//   nuseran: "نووسەرەکان",
//   file_path: "فایل / وێنە",
//   dokhi_amanet: "دۆخی ئەمانەت",
//   zhmaray_tomar: "ژمارەی تۆمار",
//   name: "ناو",
//   sal: "ساڵ",
//   photo_type: "جۆری وێنە",
//   photographer: "وێنەگر",
//   capture_location: "لەبەرگرتنەوەی وێنە",
//   back_note: "تێبینی پشت وێنە",
//   photo_place: "قەبارەی وێنە",
//   description: "ناوەڕۆکی وێنە",
//   owner: "خاوەنی وێنە",
//   tags: "تاگەکان",
//   extra_info: "زانیاری زیاتر",
//   archive_path: "ئەرشیفی وێنە",
//   jori_nerdar: "جۆری نێردەر",
//   nusari_nama: "نووسەری نامە",
//   bo_kenardrawa: "بۆ کێ نێردراوە",
//   qabare_nama: "قەبارەی نامە",
//   tebini: "تێبینی",
//   shweni_nardni_nama: "شوێنی ناردنی نامە",
//   jori_nama: "جۆری نامە",
//   nawarok: "ناوەڕۆک",
//   bashi_nama: "بەشی نامە",
//   farmanga: "فەرمانگە",
//   zhmaray_farmanga: "ژمارەی فەرمانگە",
//   zhmaray_polenkrdn: "ژمارەی پۆلێنکردن",
//   shwen: "شوێن",
//   klili_shwen: "کلیلی شوێن",
//   znciray_gshti: "زنجیرەی گشتی",
//   nawnishani_balganama: "ناونیشانی بەڵگەنامە",
//   zhmaray_para: "ژمارەی پەڕە",
//   rozhi_krdnawa: "ڕۆژی کردنەوە",
//   rozhi_daxstn: "ڕۆژی داخستن",
//   babatakan: "بابەتەکان",
//   puxta: "پوختە",
//   rekxar: "ڕێکخەر",
//   rozh: "ڕۆژ",
//   balganama: "بەڵگەنامە",
//   maway_video: "ماوەی ڤیدیۆ",
//   shweni_winagu: "شوێنی تۆمارکردن",
//   bashi_video: "بەشی ڤیدیۆ",
//   nusar: "نووسەر",
//   jori_destnus: "جۆری دەستنووس",
//   bashi_destnus: "بەشی دەستنووس",
//   serokeri_paragraf: "سەرۆکەری پەڕەگراف",
//   bashi_paragraf: "بەشی پەڕەگراف",
//   chapxana: "چاپخانە",
//   zmara_par: "ژمارەی پەڕەکان",
//   maway_deng: "ماوەی دەنگ",
//   shweni_tomar: "شوێنی تۆمارکردنی دەنگ",
//   bashi_deng: "بەشی دەنگ",
// };

// /* ================= COMPONENT ================= */
// const SimpleTabs = () => {
//   const [activeTabIndex, setActiveTabIndex] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState("");
//   const [formData, setFormData] = useState(() =>
//     Object.fromEntries(tabsData.map((t) => [t.key, { ...t.fields }])),
//   );

//   const objectUrlsRef = useRef(new Map());
//   const folderInputRef = useRef(null);

//   const revokePreviewUrl = (file) => {
//     if (file instanceof File && objectUrlsRef.current.has(file)) {
//       const url = objectUrlsRef.current.get(file);
//       URL.revokeObjectURL(url);
//       objectUrlsRef.current.delete(file);
//     }
//   };

//   const revokeFilesList = (files) => {
//     if (Array.isArray(files)) {
//       files.forEach((f) => revokePreviewUrl(f));
//     }
//   };

//   useEffect(() => {
//     return () => {
//       objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
//       objectUrlsRef.current.clear();
//     };
//   }, []);

//   useEffect(() => {
//     if (folderInputRef.current) {
//       folderInputRef.current.setAttribute("webkitdirectory", "");
//       folderInputRef.current.setAttribute("directory", "");
//     }
//   }, [activeTabIndex]);

//   const activeTab = tabsData[activeTabIndex];

//   const handleChange = (tabKey, field, value) => {
//     setFormData((prev) => {
//       const prevVal = prev[tabKey]?.[field];
//       if (field === "file_path" || field === "balganama") {
//         revokeFilesList(prevVal);
//       }

//       const updatedFields = { ...prev[tabKey], [field]: value };
//       if (
//         tabKey === "files" &&
//         ["klili_shwen", "zhmaray_farmanga", "zhmaray_polenkrdn"].includes(field)
//       ) {
//         updatedFields.znciray_gshti = buildZncirayGshti(updatedFields);
//       }
//       return {
//         ...prev,
//         [tabKey]: updatedFields,
//       };
//     });
//   };

//   const handleFolderSelect = (tabKey, field, fileList) => {
//     const files = Array.from(fileList || []).filter((f) =>
//       /\.(jpg|jpeg|png|webp|gif|bmp|tif|tiff|pdf)$/i.test(f.name || ""),
//     );
//     files.sort((a, b) =>
//       (a.webkitRelativePath || a.name).localeCompare(
//         b.webkitRelativePath || b.name,
//         undefined,
//         { numeric: true, sensitivity: "base" },
//       ),
//     );
//     handleChange(tabKey, field, files);
//   };

//   const handleRemoveSelectedFile = (tabKey, field, indexToRemove) => {
//     setFormData((prev) => {
//       const currentList = Array.isArray(prev[tabKey]?.[field])
//         ? prev[tabKey][field]
//         : [];
//       const removed = currentList[indexToRemove];
//       if (removed) {
//         revokePreviewUrl(removed);
//       }
//       const nextList = currentList.filter((_, idx) => idx !== indexToRemove);
//       return {
//         ...prev,
//         [tabKey]: {
//           ...prev[tabKey],
//           [field]: nextList,
//         },
//       };
//     });
//   };

//   const handleSubmit = async (tab) => {
//     const fields = { ...formData[tab.key] };
//     const cleanTags = formatCommaList(fields.tagekan);
//     const cleanBabatakan = formatCommaList(fields.babatakan);
//     if (tab.key === "files") {
//       fields.znciray_gshti = buildZncirayGshti(fields);
//     }

//     const mediaKey = tab.key === "files" ? "balganama" : "file_path";
//     const mediaFiles = Array.isArray(fields[mediaKey]) ? fields[mediaKey] : [];

//     const empty = Object.entries(fields).some(([key, value]) => {
//       if (key === "zhmaray_tomar") return false;
//       if (key === "file_path" || key === "balganama") {
//         return !Array.isArray(value) || value.length === 0;
//       }
//       return (
//         value === "" ||
//         value === null ||
//         value === undefined ||
//         value.toString().trim() === ""
//       );
//     });

//     if (empty) {
//       Swal.fire({
//         icon: "warning",
//         title: "خانەکان تەواو نین",
//         text: "تکایە هەموو خانە پێویستەکان و فایلەکان پڕ بکەرەوە.",
//       });
//       return;
//     }

//     const chunks = chunkArray(mediaFiles, BATCH_SIZE);
//     let recordId = null;
//     let lastResponseData = null;

//     setLoading(true);
//     try {
//       for (let i = 0; i < chunks.length; i++) {
//         setUploadProgress(
//           chunks.length > 1
//             ? `زیادکردنی بەشی ${i + 1} لە ${chunks.length} بۆ یەک ڕیکۆرد (${mediaFiles.length} فایل)...`
//             : "ناردنی زانیارییەکان...",
//         );

//         const form = new FormData();
//         Object.entries(fields).forEach(([key, value]) => {
//           if (
//             key === "zhmaray_tomar" ||
//             key === "file_path" ||
//             key === "balganama"
//           ) {
//             return;
//           }
//           if (key === "tagekan") {
//             form.append("tagekan", cleanTags);
//           } else if (key === "babatakan") {
//             form.append("babatakan", cleanBabatakan);
//           } else {
//             form.append(key, value);
//           }
//         });

//         chunks[i].forEach((file) => {
//           form.append(`${mediaKey}[]`, file);
//         });

//         if (recordId) {
//           form.append("record_id", String(recordId));
//           form.append("append_files", "1");
//         }
//         form.append("batch_index", String(i));
//         form.append("total_batches", String(chunks.length));

//         const res = await fetch(tab.api, { method: "POST", body: form });
//         const data = await res.json();
//         if (data.status !== "success") {
//           throw new Error(data.message || "هەڵە لە ناردن");
//         }

//         const returnedId = data.data?.id ?? data.id ?? null;
//         if (i === 0 && chunks.length > 1 && !returnedId) {
//           throw new Error(
//             "سێرڤەر record_id نەناردووەتەوە؛ بۆ پاراستنی یەک ڕیکۆرد، API دەبێت id بگەڕێنێتەوە.",
//           );
//         }
//         if (returnedId) {
//           recordId = returnedId;
//         }
//         lastResponseData = data;
//       }

//       setLoading(false);
//       setUploadProgress("");

//       AddSuccessToast.fire({
//         icon: "success",
//         title: "هەموو فایلەکان لە یەک ڕیکۆرددا سەیڤ کران",
//       });

//       revokeFilesList(fields.file_path);
//       revokeFilesList(fields.balganama);

//       const generatedTomar =
//         lastResponseData?.data?.zhmaray_tomar ?? recordId ?? "";

//       setFormData((prev) => ({
//         ...prev,
//         [tab.key]: {
//           ...tab.fields,
//           ...(tab.key === "files"
//             ? {
//                 rozh: todayISO(),
//                 balganama: [],
//                 znciray_gshti: "",
//                 zhmaray_tomar: generatedTomar,
//               }
//             : {
//                 zhmaray_tomar: generatedTomar,
//               }),
//         },
//       }));
//     } catch (err) {
//       setLoading(false);
//       setUploadProgress("");
//       Swal.fire({
//         icon: "error",
//         title: "ناردن سەرکەوتوو نەبوو",
//         text: err?.message || "کێشەیەک لە کاتی ناردنی بەشەکان ڕوویدا.",
//       });
//     }
//   };

//   const renderSelectedMediaPreview = (field, filesList) => {
//     if (!Array.isArray(filesList) || filesList.length === 0) return null;

//     return (
//       <div className="flex flex-wrap gap-2 pt-2 max-h-40 overflow-y-auto">
//         {filesList.map((file, idx) => (
//           <div
//             key={`${file.name}-${file.size}-${idx}`}
//             className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-600 text-xs text-gray-200"
//           >
//             <span className="truncate max-w-[220px]">{file.name}</span>
//             <button
//               type="button"
//               onClick={() =>
//                 handleRemoveSelectedFile(activeTab.key, field, idx)
//               }
//               title="لابردن"
//               className="text-red-400 hover:text-red-300 font-bold cursor-pointer"
//             >
//               ✕
//             </button>
//           </div>
//         ))}
//       </div>
//     );
//   };

//   /* ================= RENDER FIELD ================= */
//   const renderField = (field, fields) => {
//     if (field === "zhmaray_tomar") return null;

//     const isFullWidth = [
//       "tagekan",
//       "taybatmendi",
//       "nuseran",
//       "nawarok",
//       "description",
//       "back_note",
//       "tebini",
//       "extra_info",
//       "babatakan",
//       "puxta",
//     ].includes(field);

//     if (isFullWidth) {
//       return (
//         <div key={field} className="col-span-1 md:col-span-2 space-y-2">
//           <label className="block text-sm font-medium text-white">
//             {labelsKU[field] || field}
//           </label>
//           <textarea
//             required
//             className="w-full px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all h-28 resize-none shadow-inner"
//             value={fields[field]}
//             placeholder={`${labelsKU[field] || field} لێرە بنووسە...`}
//             onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
//           />
//         </div>
//       );
//     }

//     if (field === "dokhi_amanet") {
//       return (
//         <div key={field} className="space-y-2">
//           <label className="block text-sm font-medium text-white">
//             {labelsKU[field] || field}
//           </label>
//           <select
//             required
//             className="w-full px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
//             value={fields[field]}
//             onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
//           >
//             <option value="هەیە" className="bg-gray-800 text-white">
//               هەیە
//             </option>
//             <option value="نیە" className="bg-gray-800 text-white">
//               نیە
//             </option>
//           </select>
//         </div>
//       );
//     }

//     if (field === "balganama" || field === "file_path") {
//       const isBalganama = field === "balganama";

//       return (
//         <div key={field} className="col-span-1 md:col-span-2 space-y-2">
//           <div className="flex flex-wrap items-center justify-between gap-2">
//             <label className="block text-sm font-medium text-white">
//               {labelsKU[field] || field}{" "}
//               {isBalganama ? "(وێنەی بەڵگەنامە)" : ""}
//             </label>

//             <button
//               type="button"
//               onClick={() => folderInputRef.current?.click()}
//               className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"
//             >
//               📁 هەڵبژاردنی فۆڵدەر
//             </button>
//           </div>

//           <input
//             ref={folderInputRef}
//             type="file"
//             multiple
//             className="hidden"
//             onChange={(e) =>
//               handleFolderSelect(activeTab.key, field, e.target.files)
//             }
//           />

//           <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-gray-600 border-dashed rounded-xl cursor-pointer bg-gray-800 hover:bg-gray-750 transition-all group">
//             <div className="flex flex-col items-center justify-center py-4">
//               <p className="mb-1 text-sm text-gray-300 group-hover:text-white">
//                 <span className="font-semibold">
//                   {isBalganama
//                     ? "وێنەکانی بەڵگەنامە لێرە دابنە"
//                     : "فایلەکان لێرە دابنە"}
//                 </span>{" "}
//                 یان بۆ هەڵبژاردن کلیک بکە
//               </p>
//               <p className="text-xs text-gray-400">
//                 {fields[field]?.length > 0
//                   ? `📂 ${fields[field].length} فایل هەڵبژێردراوە (هەمووی لە یەک ڕیکۆرد بە دەستەی ${BATCH_SIZE})`
//                   : "دەتوانیت فۆڵدەر یان چەند فایلێک هەڵبژێریت"}
//               </p>
//             </div>
//             <input
//               type="file"
//               accept={isBalganama ? "image/*" : undefined}
//               multiple
//               className="hidden"
//               onChange={(e) =>
//                 handleChange(activeTab.key, field, Array.from(e.target.files))
//               }
//             />
//           </label>
//           {renderSelectedMediaPreview(field, fields[field])}
//         </div>
//       );
//     }

//     if (field === "znciray_gshti") {
//       return (
//         <div key={field} className="space-y-2">
//           <label className="block text-sm font-medium text-white">
//             {labelsKU[field] || field}
//           </label>
//           <input
//             type="text"
//             dir="ltr"
//             readOnly
//             required
//             className="w-full px-4 py-2.5 bg-gray-900/90 border border-indigo-500/50 rounded-xl text-indigo-200 font-semibold tracking-wider placeholder-gray-500 focus:outline-none cursor-not-allowed shadow-inner text-left"
//             value={fields[field]}
//             placeholder="S5-32"
//           />
//         </div>
//       );
//     }

//     const isDateField = ["rozhi_krdnawa", "rozhi_daxstn", "rozh"].includes(
//       field,
//     );

//     return (
//       <div key={field} className="space-y-2">
//         <label className="block text-sm font-medium text-white">
//           {labelsKU[field] || field}
//         </label>
//         <input
//           required
//           type={isDateField ? "date" : "text"}
//           className="w-full px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
//           value={fields[field]}
//           placeholder={`${labelsKU[field] || field}...`}
//           onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
//         />
//       </div>
//     );
//   };

//   return (
//     <div className="max-w-6xl mx-auto my-6 px-6" dir="rtl">
//       <div className="w-full bg-gray-700 rounded-xl shadow shadow-indigo-200 p-6">
//         <div className="mb-6 text-center">
//           <h2 className="text-xl font-bold text-white tracking-wide">
//             سیستەمی تۆمارکردنی زانیاری
//           </h2>
//           <p className="text-sm text-gray-300 mt-1">
//             تکایە بەش و خانەکان بە وردی پڕ بکەرەوە
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2 p-1.5 bg-gray-800 rounded-xl mb-6">
//           {tabsData.map((tab, i) => (
//             <button
//               type="button"
//               key={tab.key}
//               onClick={() => setActiveTabIndex(i)}
//               className={`flex-auto min-w-[90px] max-w-[150px] py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 text-center truncate cursor-pointer ${
//                 i === activeTabIndex
//                   ? "bg-indigo-600 text-white shadow-md"
//                   : "text-gray-300 hover:text-white hover:bg-gray-700"
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             handleSubmit(activeTab);
//           }}
//           className="space-y-6"
//         >
//           {formData[activeTab.key].zhmaray_tomar && (
//             <div className="p-4 bg-indigo-900/50 border border-indigo-700 rounded-xl flex items-center justify-between text-indigo-100 shadow-inner">
//               <span className="text-sm font-medium">ژمارەی تۆماری سیستەم:</span>
//               <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg font-bold tracking-widest text-lg">
//                 {toKurdishNumber(formData[activeTab.key].zhmaray_tomar)}
//               </span>
//             </div>
//           )}

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             {Object.keys(formData[activeTab.key]).map((field) =>
//               renderField(field, formData[activeTab.key]),
//             )}
//           </div>

//           <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-600">
//             <span className="text-xs text-indigo-200">
//               {uploadProgress || ""}
//             </span>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
//             >
//               {loading ? (
//                 <span>{uploadProgress || "چاوەڕوان بە..."}</span>
//               ) : (
//                 <span>ناردنی زانیاریەکان</span>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default SimpleTabs;

import React, { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";
import {
  FolderUp,
  FilePlus2,
  Hash,
  X,
  Send,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { BASE_URL } from "../config/api";

/* ================= ADD DATA SOFT TOAST ================= */
const AddSuccessToast = Swal.mixin({
  toast: true,
  position: "top",
  showConfirmButton: false,
  timer: 2400,
  timerProgressBar: true,
  background: "#0f172a",
  color: "#f8fafc",
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});

/* ================= NUMBER CONVERT (ALWAYS ENGLISH 0-9) ================= */
const toEnglishDigits = (value = "") =>
  String(value ?? "")
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));

const todayISO = () => new Date().toISOString().split("T")[0];

const formatCommaList = (val = "") =>
  val
    ? val
        .split(/[،,]+/)
        .map((item) => item.replace("#", "").trim())
        .filter(Boolean)
        .join("، ")
    : "";

const buildZncirayGshti = (fields = {}) => {
  const key = (fields.klili_shwen ?? "").toString().trim();
  const farmangaNum = toEnglishDigits(fields.zhmaray_farmanga ?? "").trim();
  const polen = toEnglishDigits(fields.zhmaray_polenkrdn ?? "").trim();
  if (!key && !farmangaNum && !polen) return "";
  return `${key}${farmangaNum}-${polen}`;
};

const formatFileSize = (bytes = 0) => {
  if (!bytes) return "0 KB";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const BATCH_SIZE = 20;

const chunkArray = (arr = [], size = BATCH_SIZE) => {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
};

const normalizeApiBase = () => String(BASE_URL || "").replace(/\/+$/, "");

/* ================= TABS CONFIG ================= */
const tabsData = [
  {
    label: "گۆڤار",
    key: "govar",
    api: `${normalizeApiBase()}/addGovar.php`,
    fields: {
      naw: "",
      jori_balga: "",
      sal_kat: "",
      sarnuser: "",
      xawen_imtiyaz: "",
      zmara: "",
      nrx: "",
      nawnishani_dwom: "",
      zmara_para: "",
      چاپxana: "",
      tagekan: "",
      taybatmendi: "",
      ziman: "",
      bash: "",
      nuseran: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "ڕۆژنامە",
    key: "newspaper",
    api: `${normalizeApiBase()}/addRojnama.php`,
    fields: {
      naw: "",
      jori_balga: "",
      sal_kat: "",
      sarnuser: "",
      xawen_imtiyaz: "",
      zmara: "",
      nrx: "",
      nawnishani_dwom: "",
      zmara_para: "",
      چاپxana: "",
      tagekan: "",
      taybatmendi: "",
      ziman: "",
      bash: "",
      nuseran: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "وێنە",
    key: "photos",
    api: `${normalizeApiBase()}/addphoto.php`,
    fields: {
      photo_type: "",
      name: "",
      sal: "",
      photographer: "",
      capture_location: "",
      back_note: "",
      photo_place: "",
      description: "",
      owner: "",
      tagekan: "",
      extra_info: "",
      archive_path: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "نامە",
    key: "nama",
    api: `${normalizeApiBase()}/addname.php`,
    fields: {
      nusari_nama: "",
      bo_kenardrawa: "",
      sal: "",
      qabare_nama: "",
      tebini: "",
      shweni_nardni_nama: "",
      jori_nama: "",
      tagekan: "",
      nawarok: "",
      bashi_nama: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "بەڵگەنامە",
    key: "files",
    api: `${normalizeApiBase()}/addFiles.php`,
    fields: {
      farmanga: "",
      zhmaray_farmanga: "",
      zhmaray_polenkrdn: "",
      shwen: "",
      klili_shwen: "",
      znciray_gshti: "",
      nawnishani_balganama: "",
      zhmaray_para: "",
      tebini: "",
      rozhi_krdnawa: "",
      rozhi_daxstn: "",
      babatakan: "",
      puxta: "",
      rekxar: "",
      rozh: todayISO(),
      balganama: [],
      zhmaray_tomar: "",
    },
  },
  {
    label: "ڤیدیۆ",
    key: "videos",
    api: `${normalizeApiBase()}/addVideo.php`,
    fields: {
      naw: "",
      maway_video: "",
      sal: "",
      shweni_winagu: "",
      tebini: "",
      tagekan: "",
      bashi_video: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "دەستنووس",
    key: "manuscripts",
    api: `${normalizeApiBase()}/addManuscript.php`,
    fields: {
      naw: "",
      nusar: "",
      sal: "",
      jori_destnus: "",
      tebini: "",
      tagekan: "",
      bashi_destnus: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "پەڕەگراف",
    key: "paragraphs",
    api: `${normalizeApiBase()}/addParagraph.php`,
    fields: {
      serokeri_paragraf: "",
      nawarok: "",
      sal: "",
      tebini: "",
      tagekan: "",
      bashi_paragraf: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "کتێب",
    key: "books",
    api: `${normalizeApiBase()}/addBook.php`,
    fields: {
      naw: "",
      nuseran: "",
      sal: "",
      chapxana: "",
      zmara_par: "",
      nrx: "",
      tagekan: "",
      taybatmendi: "",
      ziman: "",
      bash: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "دەنگ",
    key: "audios",
    api: `${normalizeApiBase()}/addAudio.php`,
    fields: {
      naw: "",
      maway_deng: "",
      sal: "",
      shweni_tomar: "",
      tebini: "",
      tagekan: "",
      bashi_deng: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
];

/* ================= LABELS ================= */
const labelsKU = {
  naw: "ناو",
  jori_balga: "جۆری بەڵگە",
  sal_kat: "ساڵ",
  sarnuser: "سەرنووسەر",
  xawen_imtiyaz: "خاوەنی ئیمتیاز",
  zmara: "ژمارە",
  nrx: "نرخ",
  nawnishani_dwom: "ناونیشانی دووەم",
  zmara_para: "ژمارەی پەڕە",
  چاپxana: "چاپخانە",
  tagekan: "تاگەکان",
  taybatmendi: "تایبەتمەندییەکان",
  ziman: "زمان",
  bash: "بەش",
  nuseran: "نووسەرەکان",
  file_path: "فایل / وێنە",
  dokhi_amanet: "دۆخی ئەمانەت",
  zhmaray_tomar: "ژمارەی تۆمار",
  name: "ناو",
  sal: "ساڵ",
  photo_type: "جۆری وێنە",
  photographer: "وێنەگر",
  capture_location: "لەبەرگرتنەوەی وێنە",
  back_note: "تێبینی پشت وێنە",
  photo_place: "قەبارەی وێنە",
  description: "ناوەڕۆکی وێنە",
  owner: "خاوەنی وێنە",
  tags: "تاگەکان",
  extra_info: "زانیاری زیاتر",
  archive_path: "ئەرشیفی وێنە",
  jori_nerdar: "جۆری نێردەر",
  nusari_nama: "نووسەری نامە",
  bo_kenardrawa: "بۆ کێ نێردراوە",
  qabare_nama: "قەبارەی نامە",
  tebini: "تێبینی",
  shweni_nardni_nama: "شوێنی ناردنی نامە",
  jori_nama: "جۆری نامە",
  nawarok: "ناوەڕۆک",
  bashi_nama: "بەشی نامە",
  farmanga: "فەرمانگە",
  zhmaray_farmanga: "ژمارەی فەرمانگە",
  zhmaray_polenkrdn: "ژمارەی پۆلێنکردن",
  shwen: "شوێن",
  klili_shwen: "کلیلی شوێن",
  znciray_gshti: "زنجیرەی گشتی",
  nawnishani_balganama: "ناونیشانی بەڵگەنامە",
  zhmaray_para: "ژمارەی پەڕە",
  rozhi_krdnawa: "ڕۆژی کردنەوە",
  rozhi_daxstn: "ڕۆژی داخستن",
  babatakan: "بابەتەکان",
  puxta: "پوختە",
  rekxar: "ڕێکخەر",
  rozh: "ڕۆژ",
  balganama: "بەڵگەنامە",
  maway_video: "ماوەی ڤیدیۆ",
  shweni_winagu: "شوێنی تۆمارکردن",
  bashi_video: "بەشی ڤیدیۆ",
  nusar: "نووسەر",
  jori_destnus: "جۆری دەستنووس",
  bashi_destnus: "بەشی دەستنووس",
  serokeri_paragraf: "سەرۆکەری پەڕەگراف",
  bashi_paragraf: "بەشی پەڕەگراف",
  chapxana: "چاپخانە",
  zmara_par: "ژمارەی پەڕەکان",
  maway_deng: "ماوەی دەنگ",
  shweni_tomar: "شوێنی تۆمارکردنی دەنگ",
  bashi_deng: "بەشی دەنگ",
};

const NUMERIC_INPUT_FIELDS = new Set([
  "sal_kat",
  "sal",
  "zmara",
  "nrx",
  "zmara_para",
  "zmara_par",
  "zhmaray_farmanga",
  "zhmaray_polenkrdn",
  "zhmaray_para",
]);

/* ================= COMPONENT ================= */
const SimpleTabs = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [formData, setFormData] = useState(() =>
    Object.fromEntries(tabsData.map((t) => [t.key, { ...t.fields }])),
  );

  const objectUrlsRef = useRef(new Map());
  const folderInputRef = useRef(null);

  const revokePreviewUrl = (file) => {
    if (file instanceof File && objectUrlsRef.current.has(file)) {
      const url = objectUrlsRef.current.get(file);
      URL.revokeObjectURL(url);
      objectUrlsRef.current.delete(file);
    }
  };

  const revokeFilesList = (files) => {
    if (Array.isArray(files)) {
      files.forEach((f) => revokePreviewUrl(f));
    }
  };

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    if (folderInputRef.current) {
      folderInputRef.current.setAttribute("webkitdirectory", "");
      folderInputRef.current.setAttribute("directory", "");
    }
  }, [activeTabIndex]);

  const activeTab = tabsData[activeTabIndex];

  const handleChange = (tabKey, field, value) => {
    const normalizedValue =
      typeof value === "string" && NUMERIC_INPUT_FIELDS.has(field)
        ? toEnglishDigits(value)
        : value;

    setFormData((prev) => {
      const prevVal = prev[tabKey]?.[field];
      if (field === "file_path" || field === "balganama") {
        revokeFilesList(prevVal);
      }

      const updatedFields = { ...prev[tabKey], [field]: normalizedValue };
      if (
        tabKey === "files" &&
        ["klili_shwen", "zhmaray_farmanga", "zhmaray_polenkrdn"].includes(field)
      ) {
        updatedFields.znciray_gshti = buildZncirayGshti(updatedFields);
      }
      return {
        ...prev,
        [tabKey]: updatedFields,
      };
    });
  };

  const handleFolderSelect = (tabKey, field, fileList) => {
    const files = Array.from(fileList || []).filter((f) =>
      /\.(jpg|jpeg|png|webp|gif|bmp|tif|tiff|pdf)$/i.test(f.name || ""),
    );
    files.sort((a, b) =>
      (a.webkitRelativePath || a.name).localeCompare(
        b.webkitRelativePath || b.name,
        undefined,
        { numeric: true, sensitivity: "base" },
      ),
    );
    handleChange(tabKey, field, files);
  };

  const handleRemoveSelectedFile = (tabKey, field, indexToRemove) => {
    setFormData((prev) => {
      const currentList = Array.isArray(prev[tabKey]?.[field])
        ? prev[tabKey][field]
        : [];
      const removed = currentList[indexToRemove];
      if (removed) {
        revokePreviewUrl(removed);
      }
      const nextList = currentList.filter((_, idx) => idx !== indexToRemove);
      return {
        ...prev,
        [tabKey]: {
          ...prev[tabKey],
          [field]: nextList,
        },
      };
    });
  };

  const handleSubmit = async (tab) => {
    const fields = { ...formData[tab.key] };
    const cleanTags = formatCommaList(fields.tagekan);
    const cleanBabatakan = formatCommaList(fields.babatakan);
    if (tab.key === "files") {
      fields.znciray_gshti = buildZncirayGshti(fields);
    }

    const mediaKey = tab.key === "files" ? "balganama" : "file_path";
    const mediaFiles = Array.isArray(fields[mediaKey]) ? fields[mediaKey] : [];

    const empty = Object.entries(fields).some(([key, value]) => {
      if (key === "zhmaray_tomar") return false;
      if (key === "file_path" || key === "balganama") {
        return !Array.isArray(value) || value.length === 0;
      }
      return (
        value === "" ||
        value === null ||
        value === undefined ||
        value.toString().trim() === ""
      );
    });

    if (empty) {
      Swal.fire({
        icon: "warning",
        title: "خانەکان تەواو نین",
        text: "تکایە هەموو خانە پێویستەکان و فایلەکان پڕ بکەرەوە.",
        background: "#0f172a",
        color: "#f8fafc",
        confirmButtonColor: "#6366f1",
      });
      return;
    }

    const chunks = chunkArray(mediaFiles, BATCH_SIZE);
    let recordId = null;
    let lastResponseData = null;

    setLoading(true);
    try {
      for (let i = 0; i < chunks.length; i++) {
        setUploadProgress(
          chunks.length > 1
            ? toEnglishDigits(
                `Batch ${i + 1}/${chunks.length} (${mediaFiles.length} files)...`,
              )
            : "Sending data...",
        );

        const form = new FormData();
        Object.entries(fields).forEach(([key, value]) => {
          if (
            key === "zhmaray_tomar" ||
            key === "file_path" ||
            key === "balganama"
          ) {
            return;
          }
          if (key === "tagekan") {
            form.append("tagekan", cleanTags);
          } else if (key === "babatakan") {
            form.append("babatakan", cleanBabatakan);
          } else if (
            typeof value === "string" &&
            NUMERIC_INPUT_FIELDS.has(key)
          ) {
            form.append(key, toEnglishDigits(value));
          } else {
            form.append(key, value);
          }
        });

        chunks[i].forEach((file) => {
          form.append(`${mediaKey}[]`, file);
        });

        if (recordId) {
          form.append("record_id", String(recordId));
          form.append("append_files", "1");
        }
        form.append("batch_index", String(i));
        form.append("total_batches", String(chunks.length));

        const res = await fetch(tab.api, { method: "POST", body: form });
        const data = await res.json();
        if (data.status !== "success") {
          throw new Error(data.message || "هەڵە لە ناردن");
        }

        const returnedId = data.data?.id ?? data.id ?? null;
        if (i === 0 && chunks.length > 1 && !returnedId) {
          throw new Error(
            "سێرڤەر record_id نەناردووەتەوە؛ بۆ پاراستنی یەک ڕیکۆرد، API دەبێت id بگەڕێنێتەوە.",
          );
        }
        if (returnedId) {
          recordId = returnedId;
        }
        lastResponseData = data;
      }

      setLoading(false);
      setUploadProgress("");

      AddSuccessToast.fire({
        icon: "success",
        title: "هەموو فایلەکان لە یەک ڕیکۆرددا سەیڤ کران",
      });

      revokeFilesList(fields.file_path);
      revokeFilesList(fields.balganama);

      const generatedTomar = toEnglishDigits(
        lastResponseData?.data?.zhmaray_tomar ?? recordId ?? "",
      );

      setFormData((prev) => ({
        ...prev,
        [tab.key]: {
          ...tab.fields,
          ...(tab.key === "files"
            ? {
                rozh: todayISO(),
                balganama: [],
                znciray_gshti: "",
                zhmaray_tomar: generatedTomar,
              }
            : {
                zhmaray_tomar: generatedTomar,
              }),
        },
      }));
    } catch (err) {
      setLoading(false);
      setUploadProgress("");
      Swal.fire({
        icon: "error",
        title: "ناردن سەرکەوتوو نەبوو",
        text: err?.message || "کێشەیەک لە کاتی ناردنی بەشەکان ڕوویدا.",
        background: "#0f172a",
        color: "#f8fafc",
        confirmButtonColor: "#6366f1",
      });
    }
  };

  const renderSelectedMediaPreview = (field, filesList) => {
    if (!Array.isArray(filesList) || filesList.length === 0) return null;

    const totalBytes = filesList.reduce((acc, f) => acc + (f?.size || 0), 0);

    return (
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span dir="ltr">
            {toEnglishDigits(
              `${filesList.length} files · ${formatFileSize(totalBytes)}`,
            )}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
          {filesList.map((file, idx) => (
            <div
              key={`${file.name}-${file.size}-${idx}`}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-700/70 text-xs text-slate-200"
            >
              <span className="truncate max-w-[220px]">{file.name}</span>
              <button
                type="button"
                onClick={() =>
                  handleRemoveSelectedFile(activeTab.key, field, idx)
                }
                title="لابردن"
                className="text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  /* ================= RENDER FIELD ================= */
  const renderField = (field, fields) => {
    if (field === "zhmaray_tomar") return null;

    const isFullWidth = [
      "tagekan",
      "taybatmendi",
      "nuseran",
      "nawarok",
      "description",
      "back_note",
      "tebini",
      "extra_info",
      "babatakan",
      "puxta",
    ].includes(field);

    if (isFullWidth) {
      return (
        <div key={field} className="col-span-1 md:col-span-2 space-y-2">
          <label className="block text-xs font-semibold text-slate-200 tracking-wide">
            {labelsKU[field] || field}
          </label>
          <textarea
            required
            className="w-full px-4 py-3 bg-slate-800/70 border border-slate-700/75 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all h-28 resize-none"
            value={fields[field]}
            placeholder={`${labelsKU[field] || field} لێرە بنووسە...`}
            onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
          />
        </div>
      );
    }

    if (field === "dokhi_amanet") {
      return (
        <div key={field} className="space-y-2">
          <label className="block text-xs font-semibold text-slate-200 tracking-wide">
            {labelsKU[field] || field}
          </label>
          <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-slate-950/70 border border-slate-800">
            {["نیە", "هەیە"].map((option) => {
              const active = fields[field] === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleChange(activeTab.key, field, option)}
                  className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-indigo-500/25 text-indigo-100 border border-indigo-400/45 shadow-sm"
                      : "text-slate-400 hover:text-slate-200 border border-transparent"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (field === "balganama" || field === "file_path") {
      const isBalganama = field === "balganama";

      return (
        <div key={field} className="col-span-1 md:col-span-2 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="block text-xs font-semibold text-slate-200 tracking-wide">
              {labelsKU[field] || field}{" "}
              {isBalganama ? "(وێنەی بەڵگەنامە)" : ""}
            </label>

            <button
              type="button"
              onClick={() => folderInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 border border-indigo-400/35 text-xs font-medium transition-all cursor-pointer"
            >
              <FolderUp size={14} />
              <span>هەڵبژاردنی فۆڵدەر</span>
            </button>
          </div>

          <input
            ref={folderInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) =>
              handleFolderSelect(activeTab.key, field, e.target.files)
            }
          />

          <label className="flex flex-col items-center justify-center w-full h-32 border border-dashed border-slate-700/80 hover:border-indigo-400/60 rounded-2xl cursor-pointer bg-slate-950/50 hover:bg-slate-800/50 transition-all group">
            <div className="flex flex-col items-center justify-center py-4 px-3 text-center">
              <FilePlus2
                size={22}
                className="text-indigo-300/80 mb-2 group-hover:scale-105 transition-transform"
              />
              <p className="mb-1 text-xs sm:text-sm text-slate-300 group-hover:text-white">
                <span className="font-semibold text-indigo-200">
                  {isBalganama
                    ? "وێنەکانی بەڵگەنامە لێرە دابنە"
                    : "فایلەکان لێرە دابنە"}
                </span>{" "}
                یان بۆ هەڵبژاردن کلیک بکە
              </p>
              <p dir="ltr" className="text-xs text-slate-400">
                {fields[field]?.length > 0
                  ? toEnglishDigits(
                      `${fields[field].length} files selected · batch ${BATCH_SIZE}`,
                    )
                  : "Folder or multiple files"}
              </p>
            </div>
            <input
              type="file"
              accept={isBalganama ? "image/*" : undefined}
              multiple
              className="hidden"
              onChange={(e) =>
                handleChange(activeTab.key, field, Array.from(e.target.files))
              }
            />
          </label>
          {renderSelectedMediaPreview(field, fields[field])}
        </div>
      );
    }

    if (field === "znciray_gshti") {
      return (
        <div key={field} className="space-y-2">
          <label className="block text-xs font-semibold text-slate-200 tracking-wide">
            {labelsKU[field] || field}
          </label>
          <input
            type="text"
            dir="ltr"
            readOnly
            required
            className="w-full px-4 py-2.5 bg-slate-950/80 border border-indigo-400/35 rounded-2xl text-indigo-200 font-mono font-semibold tracking-wider placeholder-slate-500 focus:outline-none cursor-not-allowed text-left text-sm"
            value={fields[field]}
            placeholder="S5-32"
          />
        </div>
      );
    }

    const isDateField = ["rozhi_krdnawa", "rozhi_daxstn", "rozh"].includes(
      field,
    );
    const isNumeric = NUMERIC_INPUT_FIELDS.has(field);

    return (
      <div key={field} className="space-y-2">
        <label className="block text-xs font-semibold text-slate-200 tracking-wide">
          {labelsKU[field] || field}
        </label>
        <input
          required
          type={isDateField ? "date" : "text"}
          dir={isDateField || isNumeric ? "ltr" : undefined}
          inputMode={isNumeric ? "numeric" : undefined}
          className={`w-full px-4 py-2.5 bg-slate-800/70 border border-slate-700/75 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:border-indigo-400/70 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm ${
            isNumeric ? "font-mono text-left" : ""
          }`}
          value={fields[field]}
          placeholder={`${labelsKU[field] || field}...`}
          onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
        />
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto my-8 px-4 md:px-6 font-myFont" dir="rtl">
      <style>{`
        @keyframes simpleTabsCardIn {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes tabPanelIn {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .simpletabs-shell {
          animation: simpleTabsCardIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .simpletabs-panel {
          animation: tabPanelIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .simpletabs-shell,
          .simpletabs-panel {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="simpletabs-shell relative rounded-3xl p-[1.25px] bg-gradient-to-br from-indigo-400/30 via-slate-700/50 to-sky-300/20 shadow-2xl shadow-slate-950/60">
        <div className="w-full bg-slate-900/90 backdrop-blur-2xl rounded-[calc(1.5rem-1.25px)] p-6 md:p-8 border border-slate-800/70">
          {/* Header */}
          <div className="mb-7 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/25 text-indigo-200 text-xs font-medium mb-3">
              <Layers size={14} className="text-indigo-300" />
              <span>{activeTab.label}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">
              سیستەمی تۆمارکردنی زانیاری
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              تکایە بەش و خانەکان بە وردی پڕ بکەرەوە
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 p-2 bg-slate-950/75 border border-slate-800/80 rounded-2xl mb-7">
            {tabsData.map((tab, i) => {
              const isSelected = i === activeTabIndex;
              return (
                <button
                  type="button"
                  key={tab.key}
                  onClick={() => setActiveTabIndex(i)}
                  className={`flex-auto min-w-[92px] max-w-[155px] py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 text-center whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "bg-indigo-500/25 text-indigo-100 border border-indigo-400/45 shadow-md shadow-indigo-950/40"
                      : "text-slate-300/85 hover:text-white hover:bg-slate-800/70 border border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form
            key={activeTab.key}
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(activeTab);
            }}
            className="simpletabs-panel space-y-6"
          >
            {formData[activeTab.key].zhmaray_tomar && (
              <div className="p-4 bg-indigo-500/10 border border-indigo-400/30 rounded-2xl flex items-center justify-between text-indigo-100">
                <span className="text-xs sm:text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-indigo-300" />
                  <span>ژمارەی تۆماری سیستەم:</span>
                </span>
                <span
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-indigo-500/25 border border-indigo-400/40 text-white rounded-xl font-mono font-bold tracking-wider text-base"
                >
                  <Hash size={15} className="text-indigo-200" />
                  {toEnglishDigits(formData[activeTab.key].zhmaray_tomar)}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {Object.keys(formData[activeTab.key]).map((field) =>
                renderField(field, formData[activeTab.key]),
              )}
            </div>

            <div className="pt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80">
              <span dir="ltr" className="text-xs font-mono text-indigo-200/90">
                {uploadProgress || ""}
              </span>

              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto px-8 py-3 bg-indigo-500/85 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-950/50 border border-indigo-400/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={16} />
                <span>
                  {loading
                    ? uploadProgress || "چاوەڕوان بە..."
                    : "ناردنی زانیاریەکان"}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SimpleTabs;