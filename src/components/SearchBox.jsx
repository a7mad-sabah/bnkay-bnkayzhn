
import React from "react";
import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";

const SearchBox = ({ query, setQuery }) => {
  const { t } = useTranslation();

  return (
    <div className="w-full flex justify-center mt-8 px-4 font-myFont">
      <div className="relative w-full max-w-xl group">
        {/* Glow effect - ڕۆشنایی پشتی سێرچەکە */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500 group-focus-within:opacity-60"></div>

        {/* Search Input Container */}
        <div className="relative flex items-center bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 rounded-2xl shadow-2xl transition-all duration-300 group-focus-within:border-indigo-500/80 group-focus-within:bg-slate-900/95">
          {/* Search Icon */}
          <div className="pr-4 pl-2 text-slate-400 group-focus-within:text-indigo-400 transition-colors duration-200 shrink-0">
            <Search size={19} />
          </div>

          {/* Input Field - بەکارهێنانی t() بۆ گۆڕینی زمانەکان */}
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 py-2.5 bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none font-medium pr-1 pl-3"
          />

          {/* Clear Button - دوگمەی پاککردنەوە */}
          {query && (
            <button
              onClick={() => setQuery("")}
              className="pl-3 pr-2 text-slate-400 hover:text-red-400 transition-colors p-1.5 rounded-xl hover:bg-slate-800 shrink-0"
              type="button"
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