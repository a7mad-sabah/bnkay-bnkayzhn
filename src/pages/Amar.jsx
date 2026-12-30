// import React, { useEffect, useState, useCallback } from "react";
// import {
//   Newspaper,
//   Book,
//   FileText,
//   Mic,
//   Image,
//   Video,
//   File,
//   Mail,
//   BookOpen,
//   Building2,
//   MapPin,
//   ChevronDown,
// } from "lucide-react";
// import { BASE_URL } from "../config/api";
// import { useTranslation } from "react-i18next";

// const tabsData = [
//   { key: "keteb", titleKey: "book", icon: Book },
//   { key: "rojname", titleKey: "newspaper", icon: Newspaper },
//   { key: "file", titleKey: "file", icon: File },
//   { key: "dastnows", titleKey: "handwritten", icon: FileText },
//   { key: "deng", titleKey: "audio", icon: Mic },
//   { key: "photos", titleKey: "photos", icon: Image },
//   { key: "video", titleKey: "video", icon: Video },
//   { key: "govar", titleKey: "magazine", icon: BookOpen },
//   { key: "nama", titleKey: "letter", icon: Mail },
//   { key: "paragraph", titleKey: "paragraph", icon: FileText },
// ];

// const getApiUrl = (endpoint) => {
//   const cleanBase = String(BASE_URL || "").endsWith("/")
//     ? BASE_URL
//     : `${BASE_URL}/`;
//   return `${cleanBase}${endpoint}`;
// };

// const Amar = ({
//   onSelectType,
//   selectedType,
//   onSelectMinistry,
//   selectedMinistry,
//   onSelectCity,
//   selectedCity,
// }) => {
//   const { t, i18n } = useTranslation();

//   const initialCounts = Object.fromEntries(
//     tabsData.map((item) => [item.key, 0]),
//   );

//   const [counts, setCounts] = useState(initialCounts);
//   const [loading, setLoading] = useState(true);
//   const [farmangaList, setFarmangaList] = useState([]);
//   const [citiesList, setCitiesList] = useState([]);
//   const [loadingFilters, setLoadingFilters] = useState(false);

//   const langKey = (i18n.language || "ku").split("-")[0];
//   const isRtl = ["ku", "ar", "fa"].includes(langKey);

//   const fetchCounts = useCallback(async () => {
//     setLoading(true);
//     try {
//       const res = await fetch(getApiUrl("getCount.php"), {
//         cache: "no-store",
//       });
//       if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
//       const data = await res.json();
//       if (data.status === "success" && data.data) {
//         setCounts(data.data);
//       } else {
//         setCounts(initialCounts);
//       }
//     } catch (err) {
//       console.error("هەڵە لە وەرگرتنی داتا:", err);
//       setCounts(initialCounts);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   const fetchFileFilters = useCallback(async () => {
//     setLoadingFilters(true);
//     try {
//       const res = await fetch(getApiUrl("getFileFilters.php"), {
//         cache: "no-store",
//       });
//       if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
//       const data = await res.json();

//       const rawFarmanga = data?.data?.farmanga ?? data?.farmanga ?? [];
//       const rawShwen = data?.data?.shwen ?? data?.shwen ?? [];

//       const uniqueFarmanga = Array.from(
//         new Set(
//           (Array.isArray(rawFarmanga) ? rawFarmanga : [])
//             .map((item) => (item ?? "").toString().trim())
//             .filter(Boolean),
//         ),
//       );

//       const uniqueCities = Array.from(
//         new Set(
//           (Array.isArray(rawShwen) ? rawShwen : [])
//             .map((item) => (item ?? "").toString().trim())
//             .filter(Boolean),
//         ),
//       );

//       setFarmangaList(uniqueFarmanga);
//       setCitiesList(uniqueCities);
//     } catch (err) {
//       console.error("هەڵە لە وەرگرتنی فەرمانگە و شارەکان:", err);
//     } finally {
//       setLoadingFilters(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCounts();
//     fetchFileFilters();
//   }, [fetchCounts, fetchFileFilters]);

//   useEffect(() => {
//     if (selectedType === "file") {
//       fetchFileFilters();
//     }
//   }, [selectedType, fetchFileFilters]);

//   const handleClick = (key) => {
//     if (selectedType === key) {
//       onSelectType(null);
//     } else {
//       onSelectType(key);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center py-8">
//         <div className="animate-pulse text-indigo-400 text-xs font-medium">
//           {t("loadingData")}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full flex justify-center px-3 md:px-6 font-myFont">
//       <style>{`
//         @keyframes amarCardIn {
//           0% {
//             opacity: 0;
//             transform: translateY(16px) scale(0.95);
//           }
//           70% {
//             opacity: 1;
//             transform: translateY(-2px) scale(1.01);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }
//         .amar-card-animate {
//           animation: amarCardIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
//         }
//       `}</style>

//       <div
//         key={langKey}
//         className="flex flex-col gap-3.5 p-3 text-white max-w-[72%] w-full"
//         dir={isRtl ? "rtl" : "ltr"}
//       >
//         {/* بەشی درۆپ‌داونەکان — تەنها کاتێک دیار دەبێت کە file هەڵبژێردرابێت */}
//         {selectedType === "file" && (
//           <div className="amar-card-animate flex flex-wrap items-center justify-between gap-2 bg-gray-900/60 backdrop-blur-md px-3 py-2 rounded-xl border border-gray-800 shadow-lg">
//             {/* فیلتەری فەرمانگەکان */}
//             <div className="flex items-center gap-1.5 flex-1 min-w-[140px] bg-gray-800/50 hover:bg-gray-800/80 border border-gray-700/60 rounded-lg px-2.5 py-1.5 transition-all">
//               <Building2 size={14} className="text-indigo-400 shrink-0" />
//               <div className="relative w-full">
//                 <select
//                   value={selectedMinistry || ""}
//                   onChange={(e) =>
//                     onSelectMinistry && onSelectMinistry(e.target.value || null)
//                   }
//                   className="w-full bg-transparent text-white text-xs focus:outline-none appearance-none cursor-pointer pe-5"
//                 >
//                   <option value="" className="bg-gray-900">
//                     {loadingFilters
//                       ? t("loading")
//                       : t("allMinistries", "هەموو فەرمانگەکان")}
//                   </option>
//                   {farmangaList.map((farmangaName) => (
//                     <option
//                       key={farmangaName}
//                       value={farmangaName}
//                       className="bg-gray-900 text-white"
//                     >
//                       {farmangaName}
//                     </option>
//                   ))}
//                 </select>
//                 <ChevronDown
//                   size={12}
//                   className={`absolute top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 ${
//                     isRtl ? "left-0" : "right-0"
//                   }`}
//                 />
//               </div>
//             </div>

//             {/* فیلتەری شارەکان */}
//             <div className="flex items-center gap-1.5 flex-1 min-w-[120px] bg-gray-800/50 hover:bg-gray-800/80 border border-gray-700/60 rounded-lg px-2.5 py-1.5 transition-all">
//               <MapPin size={14} className="text-indigo-400 shrink-0" />
//               <div className="relative w-full">
//                 <select
//                   value={selectedCity || ""}
//                   onChange={(e) =>
//                     onSelectCity && onSelectCity(e.target.value || null)
//                   }
//                   className="w-full bg-transparent text-white text-xs focus:outline-none appearance-none cursor-pointer pe-5"
//                 >
//                   <option value="" className="bg-gray-900">
//                     {loadingFilters
//                       ? t("loading")
//                       : t("allCities", "هەموو شارەکان")}
//                   </option>
//                   {citiesList.map((cityName) => (
//                     <option
//                       key={cityName}
//                       value={cityName}
//                       className="bg-gray-900 text-white"
//                     >
//                       {cityName}
//                     </option>
//                   ))}
//                 </select>
//                 <ChevronDown
//                   size={12}
//                   className={`absolute top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 ${
//                     isRtl ? "left-0" : "right-0"
//                   }`}
//                 />
//               </div>
//             </div>
//           </div>
//         )}

//         {/* بەشی کارتەکان (Tabs Grid) */}
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
//           {tabsData.map((item, index) => {
//             const Icon = item.icon;
//             const isActive = selectedType === item.key;

//             return (
//               <button
//                 type="button"
//                 key={item.key}
//                 onClick={() => handleClick(item.key)}
//                 style={{ animationDelay: `${index * 55}ms` }}
//                 className={`
//                   amar-card-animate
//                   group
//                   relative
//                   flex
//                   flex-col
//                   items-center
//                   justify-between
//                   p-3.5
//                   rounded-xl
//                   transition-all
//                   duration-300
//                   border
//                   cursor-pointer
//                   ${
//                     isActive
//                       ? "bg-gradient-to-b from-indigo-600/30 to-gray-900 border-indigo-500 shadow-lg shadow-indigo-500/15 scale-[1.02]"
//                       : "bg-gray-900/40 hover:bg-gray-800/60 border-gray-800 hover:border-gray-700 shadow-sm hover:-translate-y-1"
//                   }
//                 `}
//               >
//                 {/* ئایکۆن */}
//                 <div
//                   className={`
//                     p-3
//                     rounded-xl
//                     mb-2.5
//                     transition-all
//                     duration-300
//                     ${
//                       isActive
//                         ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
//                         : "bg-gray-800 text-gray-200 group-hover:bg-gray-700 group-hover:text-white group-hover:scale-105"
//                     }
//                   `}
//                 >
//                   <Icon size={24} />
//                 </div>

//                 {/* ناوی کارت */}
//                 <h3 className="text-sm font-bold text-gray-100 group-hover:text-white text-center leading-snug mb-2 line-clamp-1">
//                   {t(item.titleKey)}
//                 </h3>

//                 {/* باجی ژمارە (Badge) */}
//                 <div
//                   className={`
//                     px-2.5
//                     py-1
//                     rounded-full
//                     text-xs
//                     font-extrabold
//                     transition-all
//                     ${
//                       isActive
//                         ? "bg-indigo-400/20 text-indigo-200 border border-indigo-500/40"
//                         : "bg-gray-800/90 text-gray-300 group-hover:text-white"
//                     }
//                   `}
//                 >
//                   {counts[item.key] ?? 0}
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Amar;

import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  Newspaper,
  Book,
  FileText,
  Mic,
  Image,
  Video,
  File,
  Mail,
  BookOpen,
  Building2,
  MapPin,
  ChevronDown,
  Check,
} from "lucide-react";
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

const tabsData = [
  { key: "keteb", titleKey: "book", icon: Book },
  { key: "rojname", titleKey: "newspaper", icon: Newspaper },
  { key: "file", titleKey: "file", icon: File },
  { key: "dastnows", titleKey: "handwritten", icon: FileText },
  { key: "deng", titleKey: "audio", icon: Mic },
  { key: "photos", titleKey: "photos", icon: Image },
  { key: "video", titleKey: "video", icon: Video },
  { key: "govar", titleKey: "magazine", icon: BookOpen },
  { key: "nama", titleKey: "letter", icon: Mail },
  { key: "paragraph", titleKey: "paragraph", icon: FileText },
];

const getApiUrl = (endpoint) => {
  const cleanBase = String(BASE_URL || "").endsWith("/")
    ? BASE_URL
    : `${BASE_URL}/`;
  return `${cleanBase}${endpoint}`;
};

const CustomDropdown = ({
  icon: Icon,
  value,
  placeholder,
  options,
  onChange,
  isRtl,
  disabled = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (nextValue) => {
    onChange(nextValue);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative flex-1 min-w-[160px] z-30">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
          open
            ? "bg-slate-800/95 border-indigo-400/70 text-white shadow-md shadow-indigo-950/40"
            : value
              ? "bg-indigo-500/15 border-indigo-400/45 text-indigo-100 hover:bg-indigo-500/20"
              : "bg-slate-800/70 hover:bg-slate-800/95 border-slate-700/70 text-slate-200"
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Icon size={14} className="text-indigo-300 shrink-0" />
          <span className="truncate font-medium">{value || placeholder}</span>
        </span>
        <ChevronDown
          size={13}
          className={`text-slate-400 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-indigo-300" : ""
          }`}
        />
      </button>

      {open && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className={`amar-dropdown-animate absolute mt-2 w-full min-w-[200px] max-h-60 overflow-y-auto rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 shadow-2xl shadow-slate-950/70 p-1.5 z-[90] ${
            isRtl ? "right-0 text-right" : "left-0 text-left"
          }`}
        >
          <button
            type="button"
            onClick={() => handleSelect(null)}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
              !value
                ? "bg-indigo-500/25 text-indigo-100 font-semibold"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="truncate">{placeholder}</span>
            {!value && <Check size={13} className="text-indigo-300 shrink-0" />}
          </button>

          {options.map((option) => {
            const isSelected = value === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => handleSelect(option)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer mt-0.5 ${
                  isSelected
                    ? "bg-indigo-500/25 text-indigo-100 font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className="truncate">{option}</span>
                {isSelected && (
                  <Check size={13} className="text-indigo-300 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Amar = ({
  onSelectType,
  selectedType,
  onSelectMinistry,
  selectedMinistry,
  onSelectCity,
  selectedCity,
}) => {
  const { t, i18n } = useTranslation();

  const initialCounts = Object.fromEntries(
    tabsData.map((item) => [item.key, 0]),
  );

  const [counts, setCounts] = useState(initialCounts);
  const [loading, setLoading] = useState(true);
  const [farmangaList, setFarmangaList] = useState([]);
  const [citiesList, setCitiesList] = useState([]);
  const [loadingFilters, setLoadingFilters] = useState(false);

  const langKey = (i18n.language || "ku").split("-")[0];
  const isRtl = ["ku", "ar", "fa"].includes(langKey);

  const fetchCounts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(getApiUrl("getCount.php"), {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      const data = await res.json();
      if (data.status === "success" && data.data) {
        setCounts(data.data);
      } else {
        setCounts(initialCounts);
      }
    } catch (err) {
      console.error("هەڵە لە وەرگرتنی داتا:", err);
      setCounts(initialCounts);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFileFilters = useCallback(async () => {
    setLoadingFilters(true);
    try {
      const res = await fetch(getApiUrl("getFileFilters.php"), {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      const data = await res.json();

      const rawFarmanga = data?.data?.farmanga ?? data?.farmanga ?? [];
      const rawShwen = data?.data?.shwen ?? data?.shwen ?? [];

      const uniqueFarmanga = Array.from(
        new Set(
          (Array.isArray(rawFarmanga) ? rawFarmanga : [])
            .map((item) => (item ?? "").toString().trim())
            .filter(Boolean),
        ),
      );

      const uniqueCities = Array.from(
        new Set(
          (Array.isArray(rawShwen) ? rawShwen : [])
            .map((item) => (item ?? "").toString().trim())
            .filter(Boolean),
        ),
      );

      setFarmangaList(uniqueFarmanga);
      setCitiesList(uniqueCities);
    } catch (err) {
      console.error("هەڵە لە وەرگرتنی فەرمانگە و شارەکان:", err);
    } finally {
      setLoadingFilters(false);
    }
  }, []);

  useEffect(() => {
    fetchCounts();
    fetchFileFilters();
  }, [fetchCounts, fetchFileFilters]);

  useEffect(() => {
    if (selectedType === "file") {
      fetchFileFilters();
    }
  }, [selectedType, fetchFileFilters]);

  const handleClick = (key) => {
    if (selectedType === key) {
      onSelectType(null);
    } else {
      onSelectType(key);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-pulse text-indigo-400 text-xs font-medium">
          {t("loadingData")}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center px-3 md:px-6 font-myFont">
      <style>{`
        @keyframes amarCardIn {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.95);
          }
          70% {
            opacity: 1;
            transform: translateY(-2px) scale(1.01);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes amarDropdownIn {
          0% {
            opacity: 0;
            transform: translateY(-6px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .amar-card-animate {
          animation: amarCardIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .amar-dropdown-animate {
          animation: amarDropdownIn 0.18s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .amar-card-animate,
          .amar-dropdown-animate {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div
        key={langKey}
        className="flex flex-col gap-3.5 p-3 text-white max-w-[72%] w-full"
        dir={isRtl ? "rtl" : "ltr"}
      >
        {/* بەشی درۆپ‌داونەکان — تەنها کاتێک دیار دەبێت کە file هەڵبژێردرابێت */}
        {selectedType === "file" && (
          <div className="amar-card-animate flex flex-wrap items-center justify-between gap-2.5 bg-slate-900/75 backdrop-blur-xl px-3.5 py-2.5 rounded-2xl border border-slate-700/70 shadow-lg relative z-30">
            <CustomDropdown
              icon={Building2}
              value={selectedMinistry}
              placeholder={
                loadingFilters
                  ? t("loading")
                  : t("allMinistries", "هەموو فەرمانگەکان")
              }
              options={farmangaList}
              onChange={(val) => onSelectMinistry && onSelectMinistry(val)}
              isRtl={isRtl}
              disabled={loadingFilters}
            />

            <CustomDropdown
              icon={MapPin}
              value={selectedCity}
              placeholder={
                loadingFilters ? t("loading") : t("allCities", "هەموو شارەکان")
              }
              options={citiesList}
              onChange={(val) => onSelectCity && onSelectCity(val)}
              isRtl={isRtl}
              disabled={loadingFilters}
            />
          </div>
        )}

        {/* بەشی کارتەکان (Tabs Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {tabsData.map((item, index) => {
            const Icon = item.icon;
            const isActive = selectedType === item.key;

            return (
              <button
                type="button"
                key={item.key}
                onClick={() => handleClick(item.key)}
                style={{ animationDelay: `${index * 55}ms` }}
                className={`
                  amar-card-animate
                  group
                  relative
                  flex
                  flex-col
                  items-center
                  justify-between
                  p-3.5
                  rounded-xl
                  transition-all
                  duration-300
                  border
                  cursor-pointer
                  ${
                    isActive
                      ? "bg-gradient-to-b from-indigo-600/30 to-gray-900 border-indigo-500 shadow-lg shadow-indigo-500/15 scale-[1.02]"
                      : "bg-gray-900/40 hover:bg-gray-800/60 border-gray-800 hover:border-gray-700 shadow-sm hover:-translate-y-1"
                  }
                `}
              >
                {/* ئایکۆن */}
                <div
                  className={`
                    p-3
                    rounded-xl
                    mb-2.5
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
                        : "bg-gray-800 text-gray-200 group-hover:bg-gray-700 group-hover:text-white group-hover:scale-105"
                    }
                  `}
                >
                  <Icon size={24} />
                </div>

                {/* ناوی کارت */}
                <h3 className="text-sm font-bold text-gray-100 group-hover:text-white text-center leading-snug mb-2 line-clamp-1">
                  {t(item.titleKey)}
                </h3>

                {/* باجی ژمارە (Badge) */}
                <div
                  className={`
                    px-2.5
                    py-1
                    rounded-full
                    text-xs
                    font-extrabold
                    transition-all
                    ${
                      isActive
                        ? "bg-indigo-400/20 text-indigo-200 border border-indigo-500/40"
                        : "bg-gray-800/90 text-gray-300 group-hover:text-white"
                    }
                  `}
                >
                  {counts[item.key] ?? 0}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Amar;