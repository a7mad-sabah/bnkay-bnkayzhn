import React from "react";
import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const RTL_CODES = new Set(["ku", "ar", "fa", "ckb"]);

const SearchBox = ({ query, setQuery }) => {
  const { t, i18n } = useTranslation();

  const langKey = (i18n.language || "ku").split("-")[0].toLowerCase();
  const isRtl = RTL_CODES.has(langKey);

  return (
    <div
      key={langKey}
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full flex justify-center mt-8 px-4 font-myFont"
    >
      <style>{`
        @keyframes searchBoxIn {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes clearBtnIn {
          0% {
            opacity: 0;
            transform: scale(0.75);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .searchbox-animate {
          animation: searchBoxIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .clear-btn-animate {
          animation: clearBtnIn 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .searchbox-animate,
          .clear-btn-animate {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="searchbox-animate relative w-full max-w-xl group">
        {/* Glow effect - ڕۆشنایی پشتی سێرچەکە */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 group-focus-within:opacity-65 transition-all duration-500" />

        {/* Search Input Container */}
        <div className="relative flex items-center bg-slate-900/85 backdrop-blur-xl border border-slate-700/60 rounded-2xl shadow-2xl transition-all duration-300 group-focus-within:border-indigo-500/80 group-focus-within:bg-slate-900/95 group-focus-within:-translate-y-0.5">
          {/* Search Icon */}
          <div className="ps-4 pe-2 text-slate-400 group-focus-within:text-indigo-400 group-focus-within:scale-105 transition-all duration-200 shrink-0">
            <Search size={19} />
          </div>

          {/* Input Field - بەکارهێنانی t() بۆ گۆڕینی زمانەکان */}
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 py-2.5 bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none font-medium px-2"
          />

          {/* Clear Button - دوگمەی پاککردنەوە */}
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("clearSearch", "پاککردنەوەی گەڕان")}
              className="clear-btn-animate me-2 ms-1 text-slate-400 hover:text-rose-400 active:scale-90 transition-all p-1.5 rounded-xl hover:bg-slate-800 shrink-0 cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBox;
