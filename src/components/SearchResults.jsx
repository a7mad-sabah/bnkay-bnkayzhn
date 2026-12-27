// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Sparkles, ArrowUpLeft } from "lucide-react";
// import { BASE_URL } from "../config/api";
// import { useTranslation } from "react-i18next";

// const SearchResults = ({ query, type, farmanga, shwen }) => {
//   const { t, i18n } = useTranslation();
//   const [results, setResults] = useState([]);
//   const navigate = useNavigate();

//   const isRtl = ["ku", "ar", "fa", "ckb"].some((lng) =>
//     (i18n.language || "").toLowerCase().startsWith(lng),
//   );

//   const hasQuery = Boolean(query && query.trim().length >= 2);
//   const hasFileFilter = Boolean(type === "file" && (farmanga || shwen));

//   useEffect(() => {
//     if (!hasQuery && !hasFileFilter) {
//       setResults([]);
//       return;
//     }

//     const fetchData = async () => {
//       try {
//         const params = new URLSearchParams();
//         if (hasQuery) params.append("q", query.trim());
//         if (type) params.append("type", type);
//         if (type === "file" && farmanga) params.append("farmanga", farmanga);
//         if (type === "file" && shwen) params.append("shwen", shwen);

//         const res = await fetch(`${BASE_URL}search.php?${params.toString()}`);
//         const data = await res.json();
//         setResults(Array.isArray(data) ? data : []);
//       } catch (err) {
//         console.error("Search error:", err);
//         setResults([]);
//       }
//     };

//     fetchData();
//   }, [query, type, farmanga, shwen, hasQuery, hasFileFilter]);

//   if (!hasQuery && !hasFileFilter) return null;

//   return (
//     <div
//       className="mt-8 max-w-7xl mx-auto px-4 font-myFont"
//       dir={isRtl ? "rtl" : "ltr"}
//     >
//       {/* 🔹 ژمارەی ئەنجامەکان */}
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
//           <Sparkles size={16} className="text-indigo-400" />
//           <span>{t("searchResultsTitle", "ئەنجامەکانی گەڕان")}</span>
//         </h3>
//         <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/50">
//           {results.length} {t("resultsFound", "ئەنجام دۆزرایەوە")}
//         </span>
//       </div>

//       {/* 📦 لیستی کارتەکان */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {results.map((item) => (
//           <div
//             key={`${item.type}-${item.id}`}
//             onClick={() => navigate(`/details/${item.type}/${item.id}`)}
//             className="group relative cursor-pointer bg-slate-200 hover:bg-slate-300 border border-slate-300 hover:border-indigo-500 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
//           >
//             <div>
//               {/* ئایکۆن و جۆر */}
//               <div className="flex items-center justify-between mb-3">
//                 <span className="w-10 h-10 rounded-xl bg-slate-300 border border-slate-400/50 flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform duration-300">
//                   {item.type === "govar" && "📰"}
//                   {item.type === "rojname" && "🗞️"}
//                   {item.type === "keteb" && "📘"}
//                   {item.type === "photos" && "🖼️"}
//                   {item.type === "nama" && "✉️"}
//                   {item.type === "file" && "📁"}
//                 </span>

//                 <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-300 text-slate-800 border border-slate-400/40">
//                   {t(`types.${item.type}`, item.type)}
//                 </span>
//               </div>

//               {/* ناوەرۆکی سەرەکی کارت */}
//               <div className="space-y-1 mb-4">
//                 {item.type === "file" ? (
//                   <>
//                     {(item.farmanga || item.shwen) && (
//                       <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
//                         {item.farmanga && (
//                           <span>
//                             {t("fields.farmanga", "فەرمانگە")}: {item.farmanga}
//                           </span>
//                         )}
//                         {item.farmanga && item.shwen && (
//                           <span className="text-gray-600 font-normal mx-1.5">
//                             |
//                           </span>
//                         )}
//                         {item.shwen && (
//                           <span>
//                             {t("fields.shwen", "شوێن")}: {item.shwen}
//                           </span>
//                         )}
//                       </h3>
//                     )}
//                     {item.znciray_gshti && (
//                       <p
//                         className="text-xs text-indigo-900 font-semibold"
//                         dir="ltr"
//                       >
//                         {item.znciray_gshti}
//                       </p>
//                     )}
//                   </>
//                 ) : item.type === "nama" ? (
//                   <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
//                     {t("card.from", "لە")} {item.nusari_nama}{" "}
//                     <span className="text-gray-600 font-normal">|</span>{" "}
//                     {t("card.to", "بۆ")} {item.bo_kenardrawa}
//                   </h3>
//                 ) : item.type === "photos" ? (
//                   <>
//                     <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors">
//                       {item.name}
//                     </h3>
//                     {item.sal && (
//                       <p className="text-xs text-gray-700">{item.sal}</p>
//                     )}
//                   </>
//                 ) : (
//                   <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
//                     {item.naw}{" "}
//                     {item.zmara && (
//                       <span className="text-indigo-800 font-medium">
//                         | {t("fields.zmara", "ژمارە")}: {item.zmara}
//                       </span>
//                     )}
//                   </h3>
//                 )}
//               </div>
//             </div>

//             {/* تەکەکان (Tags) ئەگەر هەبن */}
//             {item.tagekan && (
//               <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-300/80">
//                 {item.tagekan
//                   .split(",")
//                   .slice(0, 3)
//                   .map((tag) => (
//                     <span
//                       key={tag}
//                       className="px-2 py-0.5 bg-slate-300 text-slate-800 rounded-md text-[11px] font-medium border border-slate-400/40"
//                     >
//                       #{tag.trim()}
//                     </span>
//                   ))}
//               </div>
//             )}

//             {/* تیری بچووک لە گۆشە بۆ نیشاندانی کلیککردن */}
//             <div className="absolute top-4 left-4 text-slate-500 group-hover:text-indigo-700 transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 duration-300">
//               <ArrowUpLeft size={16} />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SearchResults;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowUpLeft } from "lucide-react";
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

const SearchResults = ({ query, type, farmanga, shwen }) => {
  const { t, i18n } = useTranslation();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const langKey = (i18n.language || "ku").split("-")[0].toLowerCase();
  const isRtl = ["ku", "ar", "fa", "ckb"].includes(langKey);

  const hasQuery = Boolean(query && query.trim().length >= 2);
  const hasFileFilter = Boolean(type === "file" && (farmanga || shwen));

  useEffect(() => {
    if (!hasQuery && !hasFileFilter) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      try {
        const cleanBase = String(BASE_URL || "").replace(/\/+$/, "");
        const params = new URLSearchParams();
        if (hasQuery) params.append("q", query.trim());
        if (type) params.append("type", type);
        if (type === "file" && farmanga) params.append("farmanga", farmanga);
        if (type === "file" && shwen) params.append("shwen", shwen);

        const res = await fetch(
          `${cleanBase}/search.php?${params.toString()}`,
          { signal: controller.signal },
        );
        const data = await res.json();
        setResults(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Search error:", err);
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => controller.abort();
  }, [query, type, farmanga, shwen, hasQuery, hasFileFilter]);

  if (!hasQuery && !hasFileFilter) return null;

  const animationKey = `${langKey}-${query || ""}-${type || ""}-${farmanga || ""}-${shwen || ""}-${results.length}`;

  return (
    <div
      className="mt-8 max-w-7xl mx-auto px-4 font-myFont"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <style>{`
        @keyframes searchCardIn {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .search-card-animate {
          animation: searchCardIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* 🔹 ژمارەی ئەنجامەکان */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
          <Sparkles size={16} className="text-indigo-400" />
          <span>{t("searchResultsTitle", "ئەنجامەکانی گەڕان")}</span>
        </h3>
        <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/50">
          {loading
            ? t("loadingData", "چاوەڕوانبە، داتا دەهێنرێت...")
            : `${results.length} ${t("resultsFound", "ئەنجام دۆزرایەوە")}`}
        </span>
      </div>

      {/* 📦 لیستی کارتەکان */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-36 rounded-2xl bg-slate-800/50 border border-slate-700/60 animate-pulse p-5"
            />
          ))}
        </div>
      ) : (
        <div
          key={animationKey}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {results.map((item, index) => (
            <div
              key={`${item.type}-${item.id}`}
              onClick={() => navigate(`/details/${item.type}/${item.id}`)}
              style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
              className="search-card-animate group relative cursor-pointer bg-slate-200 hover:bg-slate-300 border border-slate-300 hover:border-indigo-500 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <div>
                {/* ئایکۆن و جۆر */}
                <div className="flex items-center justify-between mb-3">
                  <span className="w-10 h-10 rounded-xl bg-slate-300 border border-slate-400/50 flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {item.type === "govar" && "📰"}
                    {item.type === "rojname" && "🗞️"}
                    {item.type === "keteb" && "📘"}
                    {item.type === "photos" && "🖼️"}
                    {item.type === "nama" && "✉️"}
                    {item.type === "file" && "📁"}
                  </span>

                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-300 text-slate-800 border border-slate-400/40">
                    {t(`types.${item.type}`, item.type)}
                  </span>
                </div>

                {/* ناوەرۆکی سەرەکی کارت */}
                <div className="space-y-1 mb-4">
                  {item.type === "file" ? (
                    <>
                      {(item.farmanga || item.shwen) && (
                        <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                          {item.farmanga && (
                            <span>
                              {t("fields.farmanga", "فەرمانگە")}:{" "}
                              {item.farmanga}
                            </span>
                          )}
                          {item.farmanga && item.shwen && (
                            <span className="text-gray-600 font-normal mx-1.5">
                              |
                            </span>
                          )}
                          {item.shwen && (
                            <span>
                              {t("fields.shwen", "شوێن")}: {item.shwen}
                            </span>
                          )}
                        </h3>
                      )}
                      {item.znciray_gshti && (
                        <p
                          className="text-xs text-indigo-900 font-semibold"
                          dir="ltr"
                        >
                          {item.znciray_gshti}
                        </p>
                      )}
                    </>
                  ) : item.type === "nama" ? (
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                      {t("card.from", "لە")} {item.nusari_nama}{" "}
                      <span className="text-gray-600 font-normal">|</span>{" "}
                      {t("card.to", "بۆ")} {item.bo_kenardrawa}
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
                  ) : (
                    <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                      {item.naw}{" "}
                      {item.zmara && (
                        <span className="text-indigo-800 font-medium">
                          | {t("fields.zmara", "ژمارە")}: {item.zmara}
                        </span>
                      )}
                    </h3>
                  )}
                </div>
              </div>

              {/* تەکەکان (Tags) ئەگەر هەبن */}
              {item.tagekan && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-300/80">
                  {item.tagekan
                    .split(/[،,]+/)
                    .slice(0, 3)
                    .map((tag, idx) => {
                      const cleanTag = tag.trim();
                      if (!cleanTag) return null;
                      return (
                        <span
                          key={`${cleanTag}-${idx}`}
                          className="px-2 py-0.5 bg-slate-300 text-slate-800 rounded-md text-[11px] font-medium border border-slate-400/40"
                        >
                          #{cleanTag}
                        </span>
                      );
                    })}
                </div>
              )}

              {/* تیری بچووک لە گۆشە بۆ نیشاندانی کلیککردن */}
              <div className="absolute top-4 left-4 text-slate-500 group-hover:text-indigo-700 transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 duration-300">
                <ArrowUpLeft size={16} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;