import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowUpLeft } from "lucide-react";
import { BASE_URL } from "../config/api";

const SearchResults = ({ query, type }) => {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}search.php?q=${encodeURIComponent(query)}${
            type ? `&type=${type}` : ""
          }`,
        );

        const data = await res.json();
        setResults(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Search error:", err);
        setResults([]);
      }
    };

    fetchData();
  }, [query, type]);

  if (!query || query.length < 2) return null;

  return (
    <div className="mt-8 max-w-7xl mx-auto px-4" dir="rtl">
      {/* 🔹 ژمارەی ئەنجامەکان */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
          <Sparkles size={16} className="text-indigo-400" />
          <span>ئەنجامی گەڕان</span>
        </h3>
        <span className="text-xs text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/50">
          {results.length} ئەنجام دۆزراوەتەوە
        </span>
      </div>

      {/* 📦 لیستی کارتەکان (پاشبنەما ڕەساسی و دەقەکان ڕەش) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {results.map((item) => (
          <div
            key={`${item.type}-${item.id}`}
            onClick={() => navigate(`/details/${item.type}/${item.id}`)}
            className="group relative cursor-pointer bg-slate-200 hover:bg-slate-300 border border-slate-300 hover:border-indigo-500 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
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
                </span>

                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-300 text-slate-800 border border-slate-400/40">
                  {item.type}
                </span>
              </div>

              {/* ناوەرۆکی سەرەکی کارت (دەقەکان ڕەش کراون) */}
              <div className="space-y-1 mb-4">
                {item.type === "nama" ? (
                  <h3 className="font-bold text-gray-900 text-sm group-hover:text-indigo-900 transition-colors leading-relaxed">
                    لە {item.nusari_nama}{" "}
                    <span className="text-gray-600 font-normal">|</span> بۆ{" "}
                    {item.bo_kenardrawa}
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
                        | ژمارە: {item.zmara}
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
                  .split(",")
                  .slice(0, 3)
                  .map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-slate-300 text-slate-800 rounded-md text-[11px] font-medium border border-slate-400/40"
                    >
                      #{tag.trim()}
                    </span>
                  ))}
              </div>
            )}

            {/* تیری بچووک لە گۆشە بۆ نیشاندانی کلیککردن */}
            <div className="absolute top-4 left-4 text-slate-500 group-hover:text-indigo-700 transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 duration-300">
              <ArrowUpLeft size={16} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
