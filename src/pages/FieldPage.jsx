import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles, ArrowUpLeft } from "lucide-react";
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

const DOCUMENT_TYPES = new Set(["file", "files"]);

const RESULTS_FALLBACK = {
  ku: {
    singular: "ئەنجام",
    plural: "ئەنجام",
  },
  ar: {
    singular: "نتيجة",
    plural: "نتائج",
  },
  fa: {
    singular: "نتیجه",
    plural: "نتایج",
  },
  en: {
    singular: "Result",
    plural: "Results",
  },
};

const getResultsWord = (t, lang, count) => {
  const shortLang = (lang || "ku").split("-")[0].toLowerCase();
  const fallbackObj = RESULTS_FALLBACK[shortLang] || RESULTS_FALLBACK.ku;
  const fallbackText = count === 1 ? fallbackObj.singular : fallbackObj.plural;

  const translated = t("results", {
    count,
    defaultValue: fallbackText,
  });

  if (!translated || translated === "results") {
    return fallbackText;
  }

  return translated;
};

const getTypeIcon = (type) => {
  if (DOCUMENT_TYPES.has(type)) return "📄";
  if (type === "govar") return "📰";
  if (type === "rojname") return "🗞️";
  if (type === "keteb" || type === "books") return "📘";
  if (type === "nama") return "✉️";
  if (type === "photos") return "🖼️";
  if (type === "videos") return "🎬";
  if (type === "manuscripts") return "✍️";
  if (type === "paragraphs") return "📝";
  if (type === "audios") return "🎧";
  return "📁";
};

const FieldPage = () => {
  const { t, i18n } = useTranslation();
  const { field, value } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const isRtl = ["ku", "ar", "fa"].includes(
    (i18n.language || "ku").split("-")[0],
  );

  useEffect(() => {
    const fetchFieldData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${BASE_URL}getFieldData.php?field=${encodeURIComponent(field)}&value=${encodeURIComponent(
            value,
          )}`,
        );
        const json = await res.json();
        setData(Array.isArray(json) ? json : []);
      } catch (err) {
        console.error("Fetch error:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFieldData();
  }, [field, value]);

  if (loading) {
    return (
      <p className="text-center mt-20 font-bold animate-pulse text-white">
        {t("loading")}
      </p>
    );
  }

  if (!data.length) {
    return (
      <div className="text-center mt-20 space-y-4">
        <p className="font-bold text-white">{t("noData")}</p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl transition-all cursor-pointer"
        >
          {t("back")}
        </button>
      </div>
    );
  }

  const resultsLabel = getResultsWord(t, i18n.language, data.length);
  const farmangaLabel = t("fields.farmanga", "فەرمانگە");
  const shwenLabel = t("fields.shwen", "شوێن");

  return (
    <div
      className="max-w-7xl mx-auto p-6 flex flex-col gap-6"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* 🔹 دوگمەی گەڕانەوەی مۆدێرن و نەرم */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 w-fit cursor-pointer"
      >
        <ArrowRight
          size={18}
          className={`transition-transform duration-300 ${
            isRtl
              ? "rotate-0 group-hover:translate-x-1"
              : "rotate-180 group-hover:-translate-x-1"
          }`}
        />
        <span>{t("goBack")}</span>
      </button>

      {/* 🔍 سەرنووسە و زانیاری گەڕان */}
      <div className="flex items-center justify-between">
        <h2 className="font-extrabold text-xl text-white flex items-center gap-2">
          <Sparkles size={18} className="text-indigo-400" />
          <span>{t("searchResultsFor")} :</span>
          <span className="text-indigo-300 font-semibold">{value}</span>
        </h2>
        <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/50">
          {data.length} {resultsLabel}
        </span>
      </div>

      {/* 📦 لیستی کارتەکان (پاشبنەما ڕەساسی و دەقەکان ڕەش) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data.map((item) => {
          const isDocument = DOCUMENT_TYPES.has(item.type);
          const rawTags = item.tagekan || item.babatakan || "";
          const tagList = String(rawTags)
            .split(/[،,]+/)
            .map((tag) => tag.replace(/^#/, "").trim())
            .filter(Boolean)
            .slice(0, 3);

          return (
            <div
              key={`${item.type}-${item.id}`}
              onClick={() => navigate(`/Details/${item.type}/${item.id}`)}
              className="group relative cursor-pointer bg-slate-200 hover:bg-slate-300 border border-slate-300 hover:border-indigo-500 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* ئایکۆن و جۆر */}
                <div className="flex items-center justify-between mb-3">
                  <span className="w-10 h-10 rounded-xl bg-slate-300 border border-slate-400/50 flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {getTypeIcon(item.type)}
                  </span>

                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-300 text-slate-800 border border-slate-400/40">
                    {isDocument
                      ? t("tables.file", t("file", "بەڵگەنامە"))
                      : t(`tables.${item.type}`, item.type)}
                  </span>
                </div>

                {/* ناوەرۆکی سەرەکی کارت (دەقەکان ڕەش و ڕوون) */}
                <div className="space-y-1 mb-4">
                  {item.type === "nama" ? (
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                      {t("from")} {item.nusari_nama}{" "}
                      <span className="text-gray-600 font-normal">|</span>{" "}
                      {t("to")} {item.bo_kenardrawa}
                    </h3>
                  ) : item.type === "photos" ? (
                    <>
                      <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors">
                        {item.name}
                      </h3>
                      {item.sal && (
                        <p className="text-xs text-gray-700">{item.sal}</p>
                      )}
                    </>
                  ) : isDocument ? (
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                      {farmangaLabel} : {item.farmanga || "-"}{" "}
                      <span className="text-gray-600 font-normal">|</span>{" "}
                      {shwenLabel} : {item.shwen || "-"}
                    </h3>
                  ) : (
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                      {item.naw}{" "}
                      {item.zmara && (
                        <span className="text-indigo-800 font-medium">
                          | ژمارە: {item.zmara}
                        </span>
                      )}
                    </h3>
                  )}
                </div>
              </div>

              {/* تەکەکان (Tags) ئەگەر هەبن */}
              {tagList.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-300/80">
                  {tagList.map((tag, tagIdx) => (
                    <span
                      key={`${tag}-${tagIdx}`}
                      className="px-2 py-0.5 bg-slate-300 text-slate-800 rounded-md text-[11px] font-medium border border-slate-400/40"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* تیری بچووک لە گۆشە بۆ نیشاندانی کلیککردن */}
              <div className="absolute top-4 left-4 text-slate-500 group-hover:text-indigo-700 transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 duration-300">
                <ArrowUpLeft size={16} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FieldPage;








// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowRight, Sparkles, ArrowUpLeft } from "lucide-react";
// import { BASE_URL } from "../config/api";
// import { useTranslation } from "react-i18next";

// const DOCUMENT_TYPES = new Set(["file", "files"]);

// const RESULTS_FALLBACK = {
//   ku: {
//     singular: "ئەنجام",
//     plural: "ئەنجام",
//   },
//   ar: {
//     singular: "نتيجة",
//     plural: "نتائج",
//   },
//   fa: {
//     singular: "نتیجه",
//     plural: "نتایج",
//   },
//   en: {
//     singular: "Result",
//     plural: "Results",
//   },
// };

// const getResultsWord = (t, lang, count) => {
//   const shortLang = (lang || "ku").split("-")[0].toLowerCase();
//   const fallbackObj = RESULTS_FALLBACK[shortLang] || RESULTS_FALLBACK.ku;
//   const fallbackText = count === 1 ? fallbackObj.singular : fallbackObj.plural;

//   const translated = t("results", {
//     count,
//     defaultValue: fallbackText,
//   });

//   if (!translated || translated === "results") {
//     return fallbackText;
//   }

//   return translated;
// };

// const getTypeIcon = (type) => {
//   if (DOCUMENT_TYPES.has(type)) return "📄";
//   if (type === "govar") return "📰";
//   if (type === "rojname") return "🗞️";
//   if (type === "keteb" || type === "books") return "📘";
//   if (type === "nama") return "✉️";
//   if (type === "photos") return "🖼️";
//   if (type === "videos") return "🎬";
//   if (type === "manuscripts") return "✍️";
//   if (type === "paragraphs") return "📝";
//   if (type === "audios") return "🎧";
//   return "📁";
// };

// const FieldPage = () => {
//   const { t, i18n } = useTranslation();
//   const { field, value } = useParams();
//   const navigate = useNavigate();

//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const isRtl = ["ku", "ar", "fa"].includes(
//     (i18n.language || "ku").split("-")[0],
//   );

//   useEffect(() => {
//     const fetchFieldData = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(
//           `${BASE_URL}getFieldData.php?field=${encodeURIComponent(field)}&value=${encodeURIComponent(
//             value,
//           )}`,
//         );
//         const json = await res.json();
//         setData(Array.isArray(json) ? json : []);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         setData([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFieldData();
//   }, [field, value]);

//   if (loading) {
//     return (
//       <p className="text-center mt-20 font-bold animate-pulse text-white">
//         {t("loading")}
//       </p>
//     );
//   }

//   if (!data.length) {
//     return (
//       <div className="text-center mt-20 space-y-4">
//         <p className="font-bold text-white">{t("noData")}</p>
//         <button
//           type="button"
//           onClick={() => navigate(-1)}
//           className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl transition-all cursor-pointer"
//         >
//           {t("back")}
//         </button>
//       </div>
//     );
//   }

//   const resultsLabel = getResultsWord(t, i18n.language, data.length);
//   const farmangaLabel = t("fields.farmanga", "فەرمانگە");
//   const shwenLabel = t("fields.shwen", "شوێن");

//   return (
//     <div
//       className="max-w-7xl mx-auto p-6 flex flex-col gap-6"
//       dir={isRtl ? "rtl" : "ltr"}
//     >
//       {/* 🔹 دوگمەی گەڕانەوەی مۆدێرن و نەرم */}
//       <button
//         type="button"
//         onClick={() => navigate(-1)}
//         className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 w-fit cursor-pointer"
//       >
//         <ArrowRight
//           size={18}
//           className={`transition-transform duration-300 ${
//             isRtl
//               ? "rotate-0 group-hover:translate-x-1"
//               : "rotate-180 group-hover:-translate-x-1"
//           }`}
//         />
//         <span>{t("goBack")}</span>
//       </button>

//       {/* 🔍 سەرنووسە و زانیاری گەڕان */}
//       <div className="flex items-center justify-between">
//         <h2 className="font-extrabold text-xl text-white flex items-center gap-2">
//           <Sparkles size={18} className="text-indigo-400" />
//           <span>{t("searchResultsFor")} :</span>
//           <span className="text-indigo-300 font-semibold">{value}</span>
//         </h2>
//         <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/50">
//           {data.length} {resultsLabel}
//         </span>
//       </div>

//       {/* 📦 لیستی کارتەکان (پاشبنەما ڕەساسی و دەقەکان ڕەش) */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {data.map((item) => {
//           const isDocument = DOCUMENT_TYPES.has(item.type);

//           return (
//             <div
//               key={`${item.type}-${item.id}`}
//               onClick={() => navigate(`/Details/${item.type}/${item.id}`)}
//               className="group relative cursor-pointer bg-slate-200 hover:bg-slate-300 border border-slate-300 hover:border-indigo-500 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
//             >
//               <div>
//                 {/* ئایکۆن و جۆر */}
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="w-10 h-10 rounded-xl bg-slate-300 border border-slate-400/50 flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform duration-300">
//                     {getTypeIcon(item.type)}
//                   </span>

//                   <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-300 text-slate-800 border border-slate-400/40">
//                     {isDocument
//                       ? t("tables.file", t("file", "بەڵگەنامە"))
//                       : t(`tables.${item.type}`, item.type)}
//                   </span>
//                 </div>

//                 {/* ناوەرۆکی سەرەکی کارت (دەقەکان ڕەش و ڕوون) */}
//                 <div className="space-y-1">
//                   {item.type === "nama" ? (
//                     <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
//                       {t("from")} {item.nusari_nama}{" "}
//                       <span className="text-gray-600 font-normal">|</span>{" "}
//                       {t("to")} {item.bo_kenardrawa}
//                     </h3>
//                   ) : item.type === "photos" ? (
//                     <>
//                       <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors">
//                         {item.name}
//                       </h3>
//                       {item.sal && (
//                         <p className="text-xs text-gray-700">{item.sal}</p>
//                       )}
//                     </>
//                   ) : isDocument ? (
//                     <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
//                       {farmangaLabel} : {item.farmanga || "-"}{" "}
//                       <span className="text-gray-600 font-normal">|</span>{" "}
//                       {shwenLabel} : {item.shwen || "-"}
//                     </h3>
//                   ) : (
//                     <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
//                       {item.naw}{" "}
//                       {item.zmara && (
//                         <span className="text-indigo-800 font-medium">
//                           | ژمارە: {item.zmara}
//                         </span>
//                       )}
//                     </h3>
//                   )}
//                 </div>
//               </div>

//               {/* تیری بچووک لە گۆشە بۆ نیشاندانی کلیککردن */}
//               <div className="absolute top-4 left-4 text-slate-500 group-hover:text-indigo-700 transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 duration-300">
//                 <ArrowUpLeft size={16} />
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default FieldPage;