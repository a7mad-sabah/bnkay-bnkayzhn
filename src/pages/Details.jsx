// import React, { useEffect, useState, useMemo } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowRight, Hash } from "lucide-react";
// import Bookk from "./Bookk";
// import { BASE_URL } from "../config/api";
// import { useTranslation } from "react-i18next";

// const FALLBACK_LABELS = {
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
//   zhmaray_tomar: "ژمارەی تۆمار",
// };

// const HIDDEN_KEYS = new Set([
//   "id",
//   "type",
//   "files",
//   "balganama",
//   "file_path",
//   "zhmaray_tomar",
// ]);

// const NON_LINKABLE_KEYS = new Set([
//   "dokhi_amanet",
//   "zmara_para",
//   "zhmaray_para",
//   "zhmaray_farmanga",
//   "zhmaray_polenkrdn",
//   "znciray_gshti",
//   "nrx",
//   "zmara",
//   "xawen_imtiyaz",
//   "nawnishani_dwom",
//   "description",
//   "zhmaray_tomar",
//   "nawarok",
//   "photo_place",
//   "qabare_nama",
//   "tebini",
//   "back_note",
//   "archive_path",
//   "extra_info",
//   "owner",
//   "puxta",
//   "rozhi_krdnawa",
//   "rozhi_daxstn",
//   "rozh",
// ]);

// const MULTI_VALUE_KEYS = new Set([
//   "nuseran",
//   "bash",
//   "tagekan",
//   "babatakan",
//   "ziman",
//   "tags",
//   "taybatmendi",
//   "rekxar",
//   "farmanga",
// ]);

// const LONG_TEXT_KEYS = new Set([
//   "puxta",
//   "description",
//   "tebini",
//   "back_note",
//   "extra_info",
// ]);

// const TAG_BUTTON_CLASS =
//   "px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/90 hover:bg-indigo-600/30 text-slate-200 hover:text-indigo-200 border border-slate-700/80 hover:border-indigo-500/50 transition-all cursor-pointer";

// const safeDecode = (value = "") => {
//   try {
//     return decodeURIComponent(value);
//   } catch {
//     return value;
//   }
// };

// const extractCleanFileName = (rawPath = "") => {
//   const str = String(rawPath || "").trim();
//   if (!str) return "بێ ناو";

//   const fileParamMatch = str.match(/[?&]file=([^&]+)/i);
//   if (fileParamMatch) {
//     const decodedRel = safeDecode(fileParamMatch[1]).split("?")[0];
//     const lastSeg = decodedRel.split("/").pop();
//     if (lastSeg && !/^get_file\.php$/i.test(lastSeg)) {
//       return lastSeg;
//     }
//   }

//   const withoutQuery = str.split("?")[0];
//   const lastSeg = safeDecode(withoutQuery.split("/").pop() || "");
//   if (!lastSeg || /^get_file\.php$/i.test(lastSeg)) {
//     return "بێ ناو";
//   }
//   return lastSeg;
// };

// const resolveFolderName = (type, hasBalganama) => {
//   const cleanType = String(type || "")
//     .trim()
//     .toLowerCase();
//   if (
//     hasBalganama ||
//     cleanType === "file" ||
//     cleanType === "files" ||
//     cleanType === "balganama"
//   ) {
//     return "file";
//   }
//   if (cleanType === "newspaper") return "rojname";
//   if (cleanType === "book" || cleanType === "books") return "keteb";
//   if (cleanType === "handwritten" || cleanType === "manuscripts")
//     return "dastnows";
//   if (cleanType === "audio" || cleanType === "audios") return "deng";
//   if (cleanType === "video" || cleanType === "videos") return "video";
//   if (cleanType === "magazine") return "govar";
//   if (cleanType === "letter") return "nama";
//   if (cleanType === "paragraph" || cleanType === "paragraphs") {
//     return "paragraph";
//   }
//   return cleanType || "file";
// };

// const buildImageUrl = (rawPath, folder = "file") => {
//   if (!rawPath || typeof rawPath !== "string") return "";
//   const trimmed = rawPath.trim();
//   const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");

//   if (/^https?:\/\//i.test(trimmed)) {
//     const afterUploads = trimmed.split(/\/uploads\//i)[1];
//     if (afterUploads) {
//       const relPath = safeDecode(afterUploads.split("?")[0]).replace(
//         /^\/+/,
//         "",
//       );
//       return `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`;
//     }
//     return encodeURI(trimmed);
//   }

//   const fileParamMatch = trimmed.match(/[?&]file=([^&]+)/i);
//   if (fileParamMatch) {
//     const relPath = safeDecode(fileParamMatch[1]).replace(/^\/+/, "");
//     return `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`;
//   }

//   const noDrive = trimmed.replace(/^[a-zA-Z]:[\\/]+/i, "");
//   const normalizedSlashes = noDrive.replace(/\\/g, "/");
//   const cleanPath = normalizedSlashes.replace(
//     /^(\.\.\/)+|^(api\/)?uploads\/|^\//i,
//     "",
//   );
//   if (!cleanPath) return "";

//   const normalizedRel = cleanPath.replace(
//     /^(files|balganama|videos|manuscripts|audios|books|paragraphs)\//i,
//     `${folder}/`,
//   );
//   const finalRel = normalizedRel.includes("/")
//     ? normalizedRel
//     : `${folder}/${normalizedRel}`;

//   return `${cleanBase}/get_file.php?file=${encodeURIComponent(finalRel)}`;
// };

// const parseMediaList = (rawValue, folder) => {
//   if (!rawValue) return [];
//   let list = rawValue;
//   if (typeof rawValue === "string") {
//     const trimmed = rawValue.trim();
//     if (!trimmed || trimmed === "[]") return [];
//     try {
//       list = JSON.parse(trimmed);
//     } catch {
//       list = trimmed.includes(",") ? trimmed.split(",") : [trimmed];
//     }
//   }
//   if (!Array.isArray(list)) return [];
//   return list
//     .map((item) => {
//       if (typeof item === "string") {
//         const raw = item.trim();
//         if (!raw) return null;
//         return {
//           url: buildImageUrl(raw, folder),
//           name: extractCleanFileName(raw),
//         };
//       }
//       if (item && typeof item === "object") {
//         const raw = String(item.url || item.path || item.name || "").trim();
//         if (!raw) return null;
//         const explicitName = String(item.name || "").trim();
//         const name =
//           explicitName && !/^get_file\.php$/i.test(explicitName)
//             ? extractCleanFileName(explicitName)
//             : extractCleanFileName(raw);
//         return {
//           url: buildImageUrl(raw, folder),
//           name,
//         };
//       }
//       return null;
//     })
//     .filter(Boolean);
// };

// const Details = () => {
//   const { t, i18n } = useTranslation();
//   const { type, id } = useParams();
//   const navigate = useNavigate();

//   const [data, setData] = useState(null);
//   const [images, setImages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [zoomLevel, setZoomLevel] = useState(100);
//   const [handToolActive, setHandToolActive] = useState(false);

//   const isRtl = ["ku", "ar", "fa"].includes(i18n.language);

//   const getFieldLabel = (key) => {
//     const translated = t(`fields.${key}`, { defaultValue: "" });
//     if (translated && translated !== `fields.${key}`) {
//       return translated;
//     }
//     return FALLBACK_LABELS[key] || key;
//   };

//   const navigateToField = (key, rawValue) => {
//     const cleanVal = String(rawValue).trim();
//     if (!cleanVal) return;
//     const encoded =
//       key === "tagekan" && !cleanVal.startsWith("#")
//         ? encodeURIComponent(`#${cleanVal}`)
//         : encodeURIComponent(cleanVal);
//     navigate(`/field/${key}/${encoded}`);
//   };

//   useEffect(() => {
//     const controller = new AbortController();

//     const fetchDetails = async () => {
//       try {
//         setLoading(true);
//         setImages([]);
//         const cleanBase = BASE_URL.replace(/\/+$/, "");
//         const res = await fetch(
//           `${cleanBase}/getDetails.php?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`,
//           { signal: controller.signal },
//         );
//         const json = await res.json();

//         if (json?.error || json?.status === "error") {
//           console.error("Server Error:", json.error || json.message);
//           setData(null);
//         } else {
//           setData(json);
//           const hasFilesArray =
//             Array.isArray(json?.files) && json.files.length > 0;
//           const hasBalganama = Array.isArray(json?.balganama)
//             ? json.balganama.length > 0
//             : Boolean(
//                 json?.balganama && String(json.balganama).trim() !== "[]",
//               );
//           const rawMedia = hasFilesArray
//             ? json.files
//             : hasBalganama
//               ? json.balganama
//               : (json?.file_path ?? null);
//           const folderName = resolveFolderName(
//             json?.type || type,
//             hasBalganama,
//           );
//           setImages(parseMediaList(rawMedia, folderName));
//         }
//       } catch (err) {
//         if (err.name !== "AbortError") {
//           console.error("Fetch error:", err);
//           setData(null);
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     };

//     fetchDetails();
//     return () => controller.abort();
//   }, [type, id]);

//   const visibleEntries = useMemo(() => {
//     if (!data || typeof data !== "object") return [];
//     return Object.entries(data).filter(([key, value]) => {
//       if (HIDDEN_KEYS.has(key)) return false;
//       if (value === null || value === undefined) return false;
//       const str = String(value).trim();
//       return str !== "" && str.toLowerCase() !== "null";
//     });
//   }, [data]);

//   if (loading) {
//     return (
//       <div className="max-w-7xl mx-auto p-6 md:p-8 font-myFont animate-pulse">
//         <div className="h-11 w-32 bg-slate-800 rounded-2xl mb-8" />
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//           <div className="space-y-4 bg-slate-900/60 p-5 rounded-3xl border border-slate-800">
//             <div className="h-6 w-36 bg-slate-800 rounded-lg" />
//             <div className="h-14 bg-slate-800/80 rounded-xl" />
//             <div className="h-14 bg-slate-800/80 rounded-xl" />
//             <div className="h-24 bg-slate-800/80 rounded-xl" />
//           </div>
//           <div className="lg:col-span-3 h-[420px] bg-slate-900/60 rounded-3xl border border-slate-800" />
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="max-w-md mx-auto text-center mt-20 p-8 rounded-3xl bg-slate-900/80 border border-slate-800 font-myFont">
//         <p className="text-red-400 font-bold text-xl">{t("common.noData")}</p>
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-500 transition-colors text-base font-semibold cursor-pointer"
//         >
//           {t("common.goBack")}
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto p-6 md:p-8 font-myFont">
//       <button
//         type="button"
//         onClick={() => navigate(-1)}
//         className="group inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-800/80 hover:bg-indigo-600 text-white text-base font-semibold shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 mb-8 cursor-pointer print:hidden"
//       >
//         <ArrowRight
//           size={20}
//           className={`transition-transform duration-300 ${
//             isRtl
//               ? "rotate-0 group-hover:translate-x-1"
//               : "rotate-180 group-hover:-translate-x-1"
//           }`}
//         />
//         <span>{t("common.goBack")}</span>
//       </button>

//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
//         <aside
//           dir={isRtl ? "rtl" : "ltr"}
//           className="lg:sticky lg:top-6 bg-slate-900/75 rounded-3xl p-5 md:p-6 border border-slate-800/90 shadow-xl space-y-5 min-w-0"
//         >
//           <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
//             <h2 className="text-xl font-extrabold text-white flex items-center gap-2.5">
//               <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full shadow-md shadow-indigo-400/50" />
//               {t("details.info")}
//             </h2>
//           </div>

//           {data.zhmaray_tomar && (
//             <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between gap-2">
//               <div>
//                 <p className="text-[11px] text-indigo-300 font-semibold uppercase tracking-wider">
//                   {getFieldLabel("zhmaray_tomar")}
//                 </p>
//                 <p className="text-lg font-extrabold text-white mt-0.5">
//                   {data.zhmaray_tomar}
//                 </p>
//               </div>
//               <Hash className="w-5 h-5 text-indigo-400 shrink-0" />
//             </div>
//           )}

//           <div className="divide-y divide-slate-800/80">
//             {visibleEntries.map(([key, value]) => {
//               const isLinkable = !NON_LINKABLE_KEYS.has(key);
//               const isMulti = MULTI_VALUE_KEYS.has(key);
//               const isLongText = LONG_TEXT_KEYS.has(key);

//               const items = isMulti
//                 ? String(value)
//                     .split(/[،,#]/)
//                     .map((item) => item.trim())
//                     .filter(Boolean)
//                 : [];

//               return (
//                 <div key={key} className="py-3.5 first:pt-1 last:pb-1">
//                   <div className="flex items-center justify-between gap-2 mb-1.5">
//                     <span className="text-xs tracking-wide text-indigo-300/90 font-semibold">
//                       {getFieldLabel(key)}
//                     </span>
//                   </div>

//                   {isMulti ? (
//                     <div className="flex flex-wrap gap-1.5 mt-1">
//                       {items.map((trimmed, idx) => (
//                         <button
//                           key={`${key}-${idx}`}
//                           type="button"
//                           onClick={() => navigateToField(key, trimmed)}
//                           className={TAG_BUTTON_CLASS}
//                         >
//                           {trimmed}
//                         </button>
//                       ))}
//                     </div>
//                   ) : isLinkable ? (
//                     <div className="flex flex-wrap gap-1.5 mt-1">
//                       <button
//                         type="button"
//                         dir={key === "znciray_gshti" ? "ltr" : undefined}
//                         onClick={() => navigateToField(key, value)}
//                         className={`${TAG_BUTTON_CLASS} ${
//                           key === "znciray_gshti"
//                             ? "text-left font-mono font-semibold"
//                             : ""
//                         }`}
//                       >
//                         {String(value)}
//                       </button>
//                     </div>
//                   ) : (
//                     <div
//                       dir={key === "znciray_gshti" ? "ltr" : undefined}
//                       className={`text-white break-words whitespace-pre-line ${
//                         isLongText
//                           ? "text-sm leading-relaxed text-slate-200 bg-slate-950/50 p-3 rounded-xl border border-slate-800/70"
//                           : "text-base font-medium leading-snug"
//                       } ${key === "znciray_gshti" ? "text-left font-mono font-semibold" : ""}`}
//                     >
//                       {String(value)}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </aside>

//         <div className="lg:col-span-3 min-w-0">
//           <div className="bg-slate-900/80 rounded-3xl p-4 md:p-6 border border-slate-700/60 shadow-2xl backdrop-blur-md overflow-hidden">
//             <Bookk
//               images={images}
//               loading={loading}
//               zoomLevel={zoomLevel}
//               setZoomLevel={setZoomLevel}
//               handToolActive={handToolActive}
//               setHandToolActive={setHandToolActive}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Details;

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight, Hash } from "lucide-react";
import Bookk from "./Bookk";
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

const FALLBACK_LABELS = {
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
  zhmaray_tomar: "ژمارەی تۆمار",
};

const HIDDEN_KEYS = new Set([
  "id",
  "type",
  "files",
  "balganama",
  "file_path",
  "zhmaray_tomar",
]);

const NON_LINKABLE_KEYS = new Set([
  "dokhi_amanet",
  "zmara_para",
  "zhmaray_para",
  "zhmaray_farmanga",
  "zhmaray_polenkrdn",
  "znciray_gshti",
  "nrx",
  "zmara",
  "xawen_imtiyaz",
  "nawnishani_dwom",
  "description",
  "zhmaray_tomar",
  "nawarok",
  "photo_place",
  "qabare_nama",
  "tebini",
  "back_note",
  "archive_path",
  "extra_info",
  "owner",
  "puxta",
  "rozhi_krdnawa",
  "rozhi_daxstn",
  "rozh",
]);

const MULTI_VALUE_KEYS = new Set([
  "nuseran",
  "bash",
  "tagekan",
  "babatakan",
  "ziman",
  "tags",
  "taybatmendi",
  "rekxar",
  "farmanga",
]);

const LONG_TEXT_KEYS = new Set([
  "puxta",
  "description",
  "tebini",
  "back_note",
  "extra_info",
]);

const TAG_BUTTON_CLASS =
  "px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/90 hover:bg-indigo-600/30 text-slate-200 hover:text-indigo-200 border border-slate-700/80 hover:border-indigo-500/50 transition-all cursor-pointer";

const safeDecode = (value = "") => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const extractCleanFileName = (rawPath = "") => {
  const str = String(rawPath || "").trim();
  if (!str) return "بێ ناو";

  const fileParamMatch = str.match(/[?&]file=([^&]+)/i);
  if (fileParamMatch) {
    const decodedRel = safeDecode(fileParamMatch[1]).split("?")[0];
    const lastSeg = decodedRel.split("/").pop();
    if (lastSeg && !/^get_file\.php$/i.test(lastSeg)) {
      return lastSeg;
    }
  }

  const withoutQuery = str.split("?")[0];
  const lastSeg = safeDecode(withoutQuery.split("/").pop() || "");
  if (!lastSeg || /^get_file\.php$/i.test(lastSeg)) {
    return "بێ ناو";
  }
  return lastSeg;
};

const resolveFolderName = (type, hasBalganama) => {
  const cleanType = String(type || "")
    .trim()
    .toLowerCase();
  if (
    hasBalganama ||
    cleanType === "file" ||
    cleanType === "files" ||
    cleanType === "balganama"
  ) {
    return "file";
  }
  if (cleanType === "newspaper") return "rojname";
  if (cleanType === "book" || cleanType === "books") return "keteb";
  if (cleanType === "handwritten" || cleanType === "manuscripts")
    return "dastnows";
  if (cleanType === "audio" || cleanType === "audios") return "deng";
  if (cleanType === "video" || cleanType === "videos") return "video";
  if (cleanType === "magazine") return "govar";
  if (cleanType === "letter") return "nama";
  if (cleanType === "paragraph" || cleanType === "paragraphs") {
    return "paragraph";
  }
  return cleanType || "file";
};

const buildImageUrl = (rawPath, folder = "file") => {
  if (!rawPath || typeof rawPath !== "string") return "";
  const trimmed = rawPath.trim();
  const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");

  if (/^https?:\/\//i.test(trimmed)) {
    const afterUploads = trimmed.split(/\/uploads\//i)[1];
    if (afterUploads) {
      const relPath = safeDecode(afterUploads.split("?")[0]).replace(
        /^\/+/,
        "",
      );
      return `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`;
    }
    return encodeURI(trimmed);
  }

  const fileParamMatch = trimmed.match(/[?&]file=([^&]+)/i);
  if (fileParamMatch) {
    const relPath = safeDecode(fileParamMatch[1]).replace(/^\/+/, "");
    return `${cleanBase}/get_file.php?file=${encodeURIComponent(relPath)}`;
  }

  const noDrive = trimmed.replace(/^[a-zA-Z]:[\\/]+/i, "");
  const normalizedSlashes = noDrive.replace(/\\/g, "/");
  const cleanPath = normalizedSlashes.replace(
    /^(\.\.\/)+|^(api\/)?uploads\/|^\//i,
    "",
  );
  if (!cleanPath) return "";

  const normalizedRel = cleanPath.replace(
    /^(files|balganama|videos|manuscripts|audios|books|paragraphs)\//i,
    `${folder}/`,
  );
  const finalRel = normalizedRel.includes("/")
    ? normalizedRel
    : `${folder}/${normalizedRel}`;

  return `${cleanBase}/get_file.php?file=${encodeURIComponent(finalRel)}`;
};

const parseMediaList = (rawValue, folder) => {
  if (!rawValue) return [];
  let list = rawValue;
  if (typeof rawValue === "string") {
    const trimmed = rawValue.trim();
    if (!trimmed || trimmed === "[]") return [];
    try {
      list = JSON.parse(trimmed);
    } catch {
      list = trimmed.includes(",") ? trimmed.split(",") : [trimmed];
    }
  }
  if (!Array.isArray(list)) return [];
  return list
    .map((item) => {
      if (typeof item === "string") {
        const raw = item.trim();
        if (!raw) return null;
        return {
          url: buildImageUrl(raw, folder),
          name: extractCleanFileName(raw),
        };
      }
      if (item && typeof item === "object") {
        const raw = String(item.url || item.path || item.name || "").trim();
        if (!raw) return null;
        const explicitName = String(item.name || "").trim();
        const name =
          explicitName && !/^get_file\.php$/i.test(explicitName)
            ? extractCleanFileName(explicitName)
            : extractCleanFileName(raw);
        return {
          url: buildImageUrl(raw, folder),
          name,
        };
      }
      return null;
    })
    .filter(Boolean);
};

const Details = () => {
  const { t, i18n } = useTranslation();
  const { type, id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [handToolActive, setHandToolActive] = useState(false);

  const langKey = (i18n.language || "ku").split("-")[0].toLowerCase();
  const isRtl = ["ku", "ar", "fa", "ckb"].includes(langKey);

  const getFieldLabel = (key) => {
    const translated = t(`fields.${key}`, { defaultValue: "" });
    if (translated && translated !== `fields.${key}`) {
      return translated;
    }
    return FALLBACK_LABELS[key] || key;
  };

  const navigateToField = (key, rawValue) => {
    const cleanVal = String(rawValue).trim();
    if (!cleanVal) return;
    const encoded =
      key === "tagekan" && !cleanVal.startsWith("#")
        ? encodeURIComponent(`#${cleanVal}`)
        : encodeURIComponent(cleanVal);
    navigate(`/field/${key}/${encoded}`);
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setImages([]);
        const cleanBase = BASE_URL.replace(/\/+$/, "");
        const res = await fetch(
          `${cleanBase}/getDetails.php?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`,
          { signal: controller.signal },
        );
        const json = await res.json();

        if (json?.error || json?.status === "error") {
          console.error("Server Error:", json.error || json.message);
          setData(null);
        } else {
          setData(json);
          const hasFilesArray =
            Array.isArray(json?.files) && json.files.length > 0;
          const hasBalganama = Array.isArray(json?.balganama)
            ? json.balganama.length > 0
            : Boolean(
                json?.balganama && String(json.balganama).trim() !== "[]",
              );
          const rawMedia = hasFilesArray
            ? json.files
            : hasBalganama
              ? json.balganama
              : (json?.file_path ?? null);
          const folderName = resolveFolderName(
            json?.type || type,
            hasBalganama,
          );
          setImages(parseMediaList(rawMedia, folderName));
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Fetch error:", err);
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDetails();
    return () => controller.abort();
  }, [type, id]);

  const visibleEntries = useMemo(() => {
    if (!data || typeof data !== "object") return [];
    return Object.entries(data).filter(([key, value]) => {
      if (HIDDEN_KEYS.has(key)) return false;
      if (value === null || value === undefined) return false;
      const str = String(value).trim();
      return str !== "" && str.toLowerCase() !== "null";
    });
  }, [data]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6 md:p-8 font-myFont animate-pulse">
        <div className="h-11 w-32 bg-slate-800 rounded-2xl mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="space-y-4 bg-slate-900/60 p-5 rounded-3xl border border-slate-800">
            <div className="h-6 w-36 bg-slate-800 rounded-lg" />
            <div className="h-14 bg-slate-800/80 rounded-xl" />
            <div className="h-14 bg-slate-800/80 rounded-xl" />
            <div className="h-24 bg-slate-800/80 rounded-xl" />
          </div>
          <div className="lg:col-span-3 h-[420px] bg-slate-900/60 rounded-3xl border border-slate-800" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-md mx-auto text-center mt-20 p-8 rounded-3xl bg-slate-900/80 border border-slate-800 font-myFont">
        <p className="text-red-400 font-bold text-xl">{t("common.noData")}</p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-6 px-6 py-2.5 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-500 transition-colors text-base font-semibold cursor-pointer"
        >
          {t("common.goBack")}
        </button>
      </div>
    );
  }

  const viewerKey = `${type || ""}-${id || ""}-${images.length}`;

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-8 font-myFont">
      <style>{`
        @keyframes detailsPanelIn {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes detailsRowIn {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes detailsViewerIn {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .details-aside-animate {
          animation: detailsPanelIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .details-row-animate {
          animation: detailsRowIn 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .details-viewer-animate {
          animation: detailsViewerIn 0.52s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .details-aside-animate,
          .details-row-animate,
          .details-viewer-animate {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <button
        type="button"
        onClick={() => navigate(-1)}
        className="group inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-800/80 hover:bg-indigo-600 text-white text-base font-semibold shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 mb-8 cursor-pointer print:hidden"
      >
        <ArrowRight
          size={20}
          className={`transition-transform duration-300 ${
            isRtl
              ? "rotate-0 group-hover:translate-x-1"
              : "rotate-180 group-hover:-translate-x-1"
          }`}
        />
        <span>{t("common.goBack")}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <aside
          key={`${langKey}-${type || ""}-${id || ""}`}
          dir={isRtl ? "rtl" : "ltr"}
          className="details-aside-animate lg:sticky lg:top-6 bg-slate-900/75 rounded-3xl p-5 md:p-6 border border-slate-800/90 shadow-xl space-y-5 min-w-0"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full shadow-md shadow-indigo-400/50" />
              {t("details.info")}
            </h2>
          </div>

          {data.zhmaray_tomar && (
            <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] text-indigo-300 font-semibold uppercase tracking-wider">
                  {getFieldLabel("zhmaray_tomar")}
                </p>
                <p className="text-lg font-extrabold text-white mt-0.5">
                  {data.zhmaray_tomar}
                </p>
              </div>
              <Hash className="w-5 h-5 text-indigo-400 shrink-0" />
            </div>
          )}

          <div className="divide-y divide-slate-800/80">
            {visibleEntries.map(([key, value], index) => {
              const isLinkable = !NON_LINKABLE_KEYS.has(key);
              const isMulti = MULTI_VALUE_KEYS.has(key);
              const isLongText = LONG_TEXT_KEYS.has(key);

              const items = isMulti
                ? String(value)
                    .split(/[،,#]/)
                    .map((item) => item.trim())
                    .filter(Boolean)
                : [];

              return (
                <div
                  key={key}
                  style={{ animationDelay: `${Math.min(index, 10) * 35}ms` }}
                  className="details-row-animate py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs tracking-wide text-indigo-300/90 font-semibold">
                      {getFieldLabel(key)}
                    </span>
                  </div>

                  {isMulti ? (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {items.map((trimmed, idx) => (
                        <button
                          key={`${key}-${idx}`}
                          type="button"
                          onClick={() => navigateToField(key, trimmed)}
                          className={TAG_BUTTON_CLASS}
                        >
                          {trimmed}
                        </button>
                      ))}
                    </div>
                  ) : isLinkable ? (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      <button
                        type="button"
                        dir={key === "znciray_gshti" ? "ltr" : undefined}
                        onClick={() => navigateToField(key, value)}
                        className={`${TAG_BUTTON_CLASS} ${
                          key === "znciray_gshti"
                            ? "text-left font-mono font-semibold"
                            : ""
                        }`}
                      >
                        {String(value)}
                      </button>
                    </div>
                  ) : (
                    <div
                      dir={key === "znciray_gshti" ? "ltr" : undefined}
                      className={`text-white break-words whitespace-pre-line ${
                        isLongText
                          ? "text-sm leading-relaxed text-slate-200 bg-slate-950/50 p-3 rounded-xl border border-slate-800/70"
                          : "text-base font-medium leading-snug"
                      } ${key === "znciray_gshti" ? "text-left font-mono font-semibold" : ""}`}
                    >
                      {String(value)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <div
          key={viewerKey}
          className="details-viewer-animate lg:col-span-3 min-w-0"
        >
          <div className="bg-slate-900/80 rounded-3xl p-4 md:p-6 border border-slate-700/60 shadow-2xl backdrop-blur-md overflow-hidden">
            <Bookk
              images={images}
              loading={loading}
              zoomLevel={zoomLevel}
              setZoomLevel={setZoomLevel}
              handToolActive={handToolActive}
              setHandToolActive={setHandToolActive}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;