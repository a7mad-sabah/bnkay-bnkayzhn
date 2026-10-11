// import React, { useEffect, useState } from "react";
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

// const Amar = ({ onSelectType, selectedType }) => {
//   const { t, i18n } = useTranslation();

//   // Initial count ـەکان
//   const initialCounts = Object.fromEntries(
//     tabsData.map((item) => [item.key, 0]),
//   );

//   const [counts, setCounts] = useState(initialCounts);
//   const [loading, setLoading] = useState(true);

//   // وەرگرتنی ژمارەی هەموو داتاکان لە Database
//   useEffect(() => {
//     const fetchCounts = async () => {
//       setLoading(true);

//       try {
//         const res = await fetch(`${BASE_URL}getCount.php`);

//         if (!res.ok) {
//           throw new Error(`HTTP Error: ${res.status}`);
//         }

//         const data = await res.json();

//         console.log("Count Data:", data);

//         if (data.status === "success" && data.data) {
//           setCounts(data.data);
//         } else {
//           setCounts(initialCounts);
//         }
//       } catch (err) {
//         console.error("هەڵە لە وەرگرتنی داتا:", err);
//         setCounts(initialCounts);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCounts();
//   }, []);

//   // کاتێک بەشێک هەڵدەبژێردرێت
//   const handleClick = (key) => {
//     if (selectedType === key) {
//       onSelectType(null);
//     } else {
//       onSelectType(key);
//     }
//   };

//   // Loading
//   if (loading) {
//     return <p className="text-center mt-10 text-white">چاوەڕوانبە...</p>;
//   }

//   return (
//     <div
//       className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 p-2 text-white"
//       dir={i18n.language === "en" ? "ltr" : "rtl"}
//     >
//       {tabsData.map((item) => {
//         const Icon = item.icon;
//         const isActive = selectedType === item.key;

//         return (
//           <button
//             key={item.key}
//             onClick={() => handleClick(item.key)}
//             className={`
//               bg-gray-700
//               rounded-lg
//               p-2
//               flex
//               flex-col
//               items-center
//               gap-1
//               transition
//               text-white
//               ${
//                 isActive
//                   ? "border border-white shadow-md scale-[1.03]"
//                   : "shadow-sm hover:scale-[1.02]"
//               }
//             `}
//           >
//             {/* Icon */}
//             <Icon size={22} className="text-white" />

//             {/* Title */}
//             <h3 className="text-[11px] text-white text-center leading-tight">
//               {t(item.titleKey)}
//             </h3>

//             {/* Count */}
//             <p className="text-sm font-bold text-center">
//               {counts[item.key] ?? 0}
//             </p>
//           </button>
//         );
//       })}
//     </div>
//   );
// };

// export default Amar;

// import React, { useEffect, useState } from "react";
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
//   Calendar,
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

// const Amar = ({
//   onSelectType,
//   selectedType,
//   onSelectYear,
//   selectedYear,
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

//   const yearsList = ["2026", "2025", "2024", "2023", "2022"];
//   const ministriesList = [
//     { id: "edu", name: "وەزارەتی پەروەردە" },
//     { id: "higher", name: "وەزارەتی خوێندنی باڵا" },
//     { id: "culture", name: "وەزارەتی ڕۆشنبیری" },
//   ];
//   const citiesList = [
//     { id: "slemani", name: "سلێمانی" },
//     { id: "hewler", name: "هەولێر" },
//     { id: "dhok", name: "دهۆک" },
//     { id: "kirkuk", name: "کەرکووک" },
//   ];

//   useEffect(() => {
//     const fetchCounts = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch(`${BASE_URL}getCount.php`);
//         if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
//         const data = await res.json();
//         if (data.status === "success" && data.data) {
//           setCounts(data.data);
//         } else {
//           setCounts(initialCounts);
//         }
//       } catch (err) {
//         console.error("هەڵە لە وەرگرتنی داتا:", err);
//         setCounts(initialCounts);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCounts();
//   }, []);

//   const handleClick = (key) => {
//     if (selectedType === key) {
//       onSelectType(null);
//     } else {
//       onSelectType(key);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center py-12">
//         <div className="animate-pulse text-indigo-400 text-sm font-medium">
//           چاوەڕوانبە، داتا دەهێنرێت...
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="flex flex-col gap-5 p-4 text-white"
//       dir={i18n.language === "en" ? "ltr" : "rtl"}
//     >
//       {/* بەشی درۆپ‌داونەکان بە دیزاینێکی شووشەیی و نەرم (Glassmorphism) */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 bg-gray-900/60 backdrop-blur-md p-4 rounded-2xl border border-gray-800 shadow-xl">
//         {/* درۆپ‌داونی ساڵەکان */}
//         <div className="flex flex-col gap-1.5">
//           <label className="text-xs font-medium text-gray-400 flex items-center gap-1.5">
//             <Calendar size={15} className="text-indigo-400" /> ساڵ
//           </label>
//           <div className="relative">
//             <select
//               value={selectedYear || ""}
//               onChange={(e) =>
//                 onSelectYear && onSelectYear(e.target.value || null)
//               }
//               className="w-full bg-gray-800/80 hover:bg-gray-800 text-white text-sm rounded-xl px-3 py-2.5 appearance-none border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
//             >
//               <option value="">هەموو ساڵەکان</option>
//               {yearsList.map((year) => (
//                 <option
//                   key={year}
//                   value={year}
//                   className="bg-gray-900 text-white"
//                 >
//                   {year}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown
//               size={16}
//               className="absolute top-1/2 -translate-y-1/2 left-3 rtl:right-auto rtl:left-3 pointer-events-none text-gray-400"
//             />
//           </div>
//         </div>

//         {/* درۆپ‌داونی وەزارەتەکان */}
//         <div className="flex flex-col gap-1.5">
//           <label className="text-xs font-medium text-gray-400 flex items-center gap-1.5">
//             <Building2 size={15} className="text-indigo-400" /> وەزارەت
//           </label>
//           <div className="relative">
//             <select
//               value={selectedMinistry || ""}
//               onChange={(e) =>
//                 onSelectMinistry && onSelectMinistry(e.target.value || null)
//               }
//               className="w-full bg-gray-800/80 hover:bg-gray-800 text-white text-sm rounded-xl px-3 py-2.5 appearance-none border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
//             >
//               <option value="">هەموو وەزارەتەکان</option>
//               {ministriesList.map((min) => (
//                 <option
//                   key={min.id}
//                   value={min.id}
//                   className="bg-gray-900 text-white"
//                 >
//                   {min.name}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown
//               size={16}
//               className="absolute top-1/2 -translate-y-1/2 left-3 rtl:right-auto rtl:left-3 pointer-events-none text-gray-400"
//             />
//           </div>
//         </div>

//         {/* درۆپ‌داونی شارەکان */}
//         <div className="flex flex-col gap-1.5">
//           <label className="text-xs font-medium text-gray-400 flex items-center gap-1.5">
//             <MapPin size={15} className="text-indigo-400" /> شار
//           </label>
//           <div className="relative">
//             <select
//               value={selectedCity || ""}
//               onChange={(e) =>
//                 onSelectCity && onSelectCity(e.target.value || null)
//               }
//               className="w-full bg-gray-800/80 hover:bg-gray-800 text-white text-sm rounded-xl px-3 py-2.5 appearance-none border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
//             >
//               <option value="">هەموو شارەکان</option>
//               {citiesList.map((city) => (
//                 <option
//                   key={city.id}
//                   value={city.id}
//                   className="bg-gray-900 text-white"
//                 >
//                   {city.name}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown
//               size={16}
//               className="absolute top-1/2 -translate-y-1/2 left-3 rtl:right-auto rtl:left-3 pointer-events-none text-gray-400"
//             />
//           </div>
//         </div>
//       </div>

//       {/* بەشی کارتەکان (Tabs Grid) بە ئەیمۆن و پلەیتی ڕەنگی سەرنجڕاکێش */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
//         {tabsData.map((item) => {
//           const Icon = item.icon;
//           const isActive = selectedType === item.key;

//           return (
//             <button
//               key={item.key}
//               onClick={() => handleClick(item.key)}
//               className={`
//                 group
//                 relative
//                 flex
//                 flex-col
//                 items-center
//                 justify-between
//                 p-3.5
//                 rounded-2xl
//                 transition-all
//                 duration-300
//                 border
//                 cursor-pointer
//                 ${
//                   isActive
//                     ? "bg-gradient-to-b from-indigo-600/30 to-gray-900 border-indigo-500 shadow-lg shadow-indigo-500/10 scale-[1.02]"
//                     : "bg-gray-900/40 hover:bg-gray-800/60 border-gray-800 hover:border-gray-700 shadow-sm hover:-translate-y-0.5"
//                 }
//               `}
//             >
//               {/* ئایکۆن لەناو بازنەیەکی بچووکدا بۆ جوانی زیاتر */}
//               <div
//                 className={`
//                   p-2.5
//                   rounded-xl
//                   mb-2
//                   transition-colors
//                   duration-300
//                   ${
//                     isActive
//                       ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
//                       : "bg-gray-800 text-gray-300 group-hover:bg-gray-700 group-hover:text-white"
//                   }
//                 `}
//               >
//                 <Icon size={20} />
//               </div>

//               {/* ناونیشانی کەتەگۆری */}
//               <h3 className="text-xs font-medium text-gray-300 group-hover:text-white text-center leading-tight mb-2 line-clamp-1">
//                 {t(item.titleKey)}
//               </h3>

//               {/* ژمارەی داتا */}
//               <div
//                 className={`
//                   px-2.5
//                   py-0.5
//                   rounded-full
//                   text-xs
//                   font-bold
//                   transition-all
//                   ${
//                     isActive
//                       ? "bg-indigo-400/20 text-indigo-300 border border-indigo-500/30"
//                       : "bg-gray-800/80 text-gray-400 group-hover:text-gray-200"
//                   }
//                 `}
//               >
//                 {counts[item.key] ?? 0}
//               </div>
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Amar;

import React, { useEffect, useState } from "react";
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
  Calendar,
  Building2,
  MapPin,
  ChevronDown,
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

const Amar = ({
  onSelectType,
  selectedType,
  onSelectYear,
  selectedYear,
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

  const yearsList = ["2026", "2025", "2024", "2023", "2022"];
  const ministriesList = [
    { id: "edu", name: "وەزارەتی پەروەردە" },
    { id: "higher", name: "وەزارەتی خوێندنی باڵا" },
    { id: "culture", name: "وەزارەتی ڕۆشنبیری" },
  ];
  const citiesList = [
    { id: "slemani", name: "سلێمانی" },
    { id: "hewler", name: "هەولێر" },
    { id: "dhok", name: "دهۆک" },
    { id: "kirkuk", name: "کەرکووک" },
  ];

  useEffect(() => {
    const fetchCounts = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${BASE_URL}getCount.php`);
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
    };

    fetchCounts();
  }, []);

  const handleClick = (key) => {
    if (selectedType === key) {
      onSelectType(null);
    } else {
      onSelectType(key);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-pulse text-indigo-400 text-sm font-medium">
          چاوەڕوانبە، داتا دەهێنرێت...
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-4 p-4 text-white"
      dir={i18n.language === "en" ? "ltr" : "rtl"}
    >
      {/* بەشی درۆپ‌داونەکان - مۆدێرن، بچووک و ڕیزکراو لە یەک هێڵدا */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-gray-900/60 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-gray-800 shadow-xl">
        {/* فیلتەری ساڵ */}
        <div className="flex items-center gap-2 flex-1 min-w-[130px] bg-gray-800/50 hover:bg-gray-800/80 border border-gray-700/60 rounded-xl px-2.5 py-1.5 transition-all">
          <Calendar size={14} className="text-indigo-400 shrink-0" />
          <div className="relative w-full">
            <select
              value={selectedYear || ""}
              onChange={(e) =>
                onSelectYear && onSelectYear(e.target.value || null)
              }
              className="w-full bg-transparent text-white text-xs focus:outline-none appearance-none cursor-pointer pr-4"
            >
              <option value="" className="bg-gray-900">
                هەموو ساڵەکان
              </option>
              {yearsList.map((year) => (
                <option
                  key={year}
                  value={year}
                  className="bg-gray-900 text-white"
                >
                  {year}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute top-1/2 -translate-y-1/2 left-0 rtl:right-auto rtl:left-0 pointer-events-none text-gray-400"
            />
          </div>
        </div>

        {/* فیلتەری وەزارەت */}
        <div className="flex items-center gap-2 flex-1 min-w-[150px] bg-gray-800/50 hover:bg-gray-800/80 border border-gray-700/60 rounded-xl px-2.5 py-1.5 transition-all">
          <Building2 size={14} className="text-indigo-400 shrink-0" />
          <div className="relative w-full">
            <select
              value={selectedMinistry || ""}
              onChange={(e) =>
                onSelectMinistry && onSelectMinistry(e.target.value || null)
              }
              className="w-full bg-transparent text-white text-xs focus:outline-none appearance-none cursor-pointer pr-4"
            >
              <option value="" className="bg-gray-900">
                هەموو وەزارەتەکان
              </option>
              {ministriesList.map((min) => (
                <option
                  key={min.id}
                  value={min.id}
                  className="bg-gray-900 text-white"
                >
                  {min.name}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute top-1/2 -translate-y-1/2 left-0 rtl:right-auto rtl:left-0 pointer-events-none text-gray-400"
            />
          </div>
        </div>

        {/* فیلتەری شار */}
        <div className="flex items-center gap-2 flex-1 min-w-[130px] bg-gray-800/50 hover:bg-gray-800/80 border border-gray-700/60 rounded-xl px-2.5 py-1.5 transition-all">
          <MapPin size={14} className="text-indigo-400 shrink-0" />
          <div className="relative w-full">
            <select
              value={selectedCity || ""}
              onChange={(e) =>
                onSelectCity && onSelectCity(e.target.value || null)
              }
              className="w-full bg-transparent text-white text-xs focus:outline-none appearance-none cursor-pointer pr-4"
            >
              <option value="" className="bg-gray-900">
                هەموو شارەکان
              </option>
              {citiesList.map((city) => (
                <option
                  key={city.id}
                  value={city.id}
                  className="bg-gray-900 text-white"
                >
                  {city.name}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute top-1/2 -translate-y-1/2 left-0 rtl:right-auto rtl:left-0 pointer-events-none text-gray-400"
            />
          </div>
        </div>
      </div>

      {/* بەشی کارتەکان (Tabs Grid) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {tabsData.map((item) => {
          const Icon = item.icon;
          const isActive = selectedType === item.key;

          return (
            <button
              key={item.key}
              onClick={() => handleClick(item.key)}
              className={`
                group
                relative
                flex
                flex-col
                items-center
                justify-between
                p-3.5
                rounded-2xl
                transition-all
                duration-300
                border
                cursor-pointer
                ${
                  isActive
                    ? "bg-gradient-to-b from-indigo-600/30 to-gray-900 border-indigo-500 shadow-lg shadow-indigo-500/10 scale-[1.02]"
                    : "bg-gray-900/40 hover:bg-gray-800/60 border-gray-800 hover:border-gray-700 shadow-sm hover:-translate-y-0.5"
                }
              `}
            >
              <div
                className={`
                  p-2.5 
                  rounded-xl 
                  mb-2 
                  transition-colors
                  duration-300
                  ${
                    isActive
                      ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30"
                      : "bg-gray-800 text-gray-300 group-hover:bg-gray-700 group-hover:text-white"
                  }
                `}
              >
                <Icon size={20} />
              </div>

              <h3 className="text-xs font-medium text-gray-300 group-hover:text-white text-center leading-tight mb-2 line-clamp-1">
                {t(item.titleKey)}
              </h3>

              <div
                className={`
                  px-2.5 
                  py-0.5 
                  rounded-full 
                  text-xs 
                  font-bold 
                  transition-all
                  ${
                    isActive
                      ? "bg-indigo-400/20 text-indigo-300 border border-indigo-500/30"
                      : "bg-gray-800/80 text-gray-400 group-hover:text-gray-200"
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
  );
};

export default Amar;