// import React from "react";
// import { BASE_URL } from "../config/api";

// const Ktebxana = () => {
//   return (
//     <div className="pt-16 pb-20 px-6 bg-slate-800/80 min-h-screen font-myFont">
//       <div
//         dir="rtl"
//         className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-lg"
//       >
//         <h1 className="text-4xl font-bold text-center text-indigo-700 mb-6 border-b-2 border-gray-200 pb-3">
//           کتێبخانەی ژیــــن
//         </h1>

//         <section className="space-y-6 leading-8 text-slate-800/80 text-justify">
//           <p>
//             پێکهاتەی بنکەی کتێبخانەی بنکەی کتێب و ڕۆژنامە لە مانگی
//             <strong> ئازاری 2009</strong> دامەزرابوو بۆ گۆڕانکاری و پەرەپێدانی
//             بوارە فکرییەکان و فەرهەنگیەکان، و بەرزکردنەوەی ئاستی زانستی
//             کوردستان.
//           </p>

//           <p>
//             کتێبخانەکە بە پێداویستی زانایان و فێرخوازان دامەزرابووە بەپشتیوانی
//             <strong> شێخ محەمەدی خال</strong>، و بە هاوبەشی د. جەمیل
//             محەمەدسەعید، مەرزا مەحموود، و هیوا شێخ مەحموود. کتێبخانەکە نێوەندێکی
//             سەرەکیە بۆ خوێندن و گەشەپێدانی زانست و ڕۆشنبیری.
//           </p>

//           <h2 className="text-2xl font-semibold text-indigo-700 mt-8">
//             ١. گەشتی کتێب
//           </h2>

//           <p>
//             کتێبەکان لە سەرانسەری کوردستان، عێراق، ئێران و تورکیا کۆکراونەتەوە
//             بە شێوەیەکی پەیوەندیدار، و پەیوەندیدان لەگەڵ زانکۆکان و ڕۆژنامە و
//             نوسەرانی ناوچەکە هەیە بۆ پەرەپێدانی فکری کوردی.
//           </p>

//           <p>
//             بەرەوپێشبردنی کتێب و زانستەکان هەمان ئەنجامەکانی خوێندن و
//             پەیوەندیدانی نێودەوڵەتی دەگات. کتێبخانەکە تا ئەم کاتە ٢٠١٨ نزیکەی{" "}
//             <strong>٢٤٣٥٣ کتێب</strong> تۆمارکردوە بە زمانی کوردی، عەرەبی،
//             فارسی، ئینگلیزی و تورکی.
//           </p>

//           <h2 className="text-2xl font-semibold text-indigo-700 mt-8">
//             ٢. تایبەتمەندییەکان
//           </h2>

//           <p>
//             کتێبخانەکە چەند تایبەتمەندییەکی گرنگی هەیە وەک سیستەمی سەرهێڵکردن و
//             پاشکەوتی کتێبەکان، پەیوەندی بە زانکۆ و فێرخوازان، بەڵگەنامەی تایید،
//             و سیستەمی گەڕان بە زمانە جیاوازەکان.
//           </p>

//           <p>
//             زۆرێک لە کتێبەکان بە هاوکارى مامۆستا د. کەمال فواد و د. هیواڵ ناعی
//             پەیوەست دەکرێن بە ئیش و توێژینەوەی فەرهەنگی.
//           </p>

//           <h2 className="text-2xl font-semibold text-indigo-700 mt-8">
//             ٣. ڕێژەنامەکاری
//           </h2>

//           <p>
//             ڕێژەنامەی کتێبخانەکە بە شێوەیەکی سیستەماتیک ڕێکخراوە بۆ چارەسەرکردنی
//             توێژینەوە و گەیاندنی ئەنجامە زانستییەکان بۆ خوێندکاران و توێژەرانی
//             ناوخۆ و دەرەکی.
//           </p>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default Ktebxana;

// import React from "react";
// import { BASE_URL } from "../config/api";
// import { BookOpen, Sparkles } from "lucide-react";

// const Ktebxana = () => {
//   return (
//     <div className="pt-6 pb-20 px-6 min-h-screen font-myFont">
//       <div
//         dir="rtl"
//         className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-md border border-slate-700/60 p-8 md:p-12 rounded-3xl shadow-2xl shadow-indigo-950/30"
//       >
//         {/* سەردێڕی سەرەکی */}
//         <div className="flex items-center justify-center gap-3 mb-8 border-b border-slate-700/80 pb-6">
//           <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shadow-inner">
//             <BookOpen size={24} />
//           </div>
//           <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">
//             کتێبخانەی <span className="text-indigo-400">ژیــــن</span>
//           </h1>
//         </div>

//         {/* ناوەرۆک */}
//         <section className="space-y-6 leading-8 text-slate-300 text-justify text-sm md:text-base">
//           <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
//             پێکهاتەی بنکەی کتێبخانەی بنکەی کتێب و ڕۆژنامە لە مانگی
//             <strong className="text-indigo-300"> ئازاری 2009</strong> دامەزرابوو
//             بۆ گۆڕانکاری و پەرەپێدانی بوارە فکرییەکان و فەرهەنگیەکان، و
//             بەرزکردنەوەی ئاستی زانستی کوردستان.
//           </p>

//           <p className="px-2">
//             کتێبخانەکە بە پێداویستی زانایان و فێرخوازان دامەزرابووە بەپشتیوانی
//             <strong className="text-indigo-300"> شێخ محەمەدی خال</strong>، و بە
//             هاوبەشی د. جەمیل محەمەدسەعید، مەرزا مەحموود، و هیوا شێخ مەحموود.
//             کتێبخانەکە نێوەندێکی سەرەکیە بۆ خوێندن و گەشەپێدانی زانست و
//             ڕۆشنبیری.
//           </p>

//           <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
//             <Sparkles size={18} />
//             <span>١. گەشتی کتێب</span>
//           </h2>

//           <p className="px-2">
//             کتێبەکان لە سەرانسەری کوردستان، عێراق، ئێران و تورکیا کۆکراونەتەوە
//             بە شێوەیەکی پەیوەندیدار، و پەیوەندیدان لەگەڵ زانکۆکان و ڕۆژنامە و
//             نوسەرانی ناوچەکە هەیە بۆ پەرەپێدانی فکری کوردی.
//           </p>

//           <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
//             بەرەوپێشبردنی کتێب و زانستەکان هەمان ئەنجامەکانی خوێندن و
//             پەیوەندیدانی نێودەوڵەتی دەگات. کتێبخانەکە تا ئەم کاتە ٢٠١٨ نزیکەی{" "}
//             <strong className="text-indigo-300">٢٤٣٥٣ کتێب</strong> تۆمارکردوە
//             بە زمانی کوردی، عەرەبی، فارسی، ئینگلیزی و تورکی.
//           </p>

//           <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
//             <Sparkles size={18} />
//             <span>٢. تایبەتمەندییەکان</span>
//           </h2>

//           <p className="px-2">
//             کتێبخانەکە چەند تایبەتمەندییەکی گرنگی هەیە وەک سیستەمی سەرهێڵکردن و
//             پاشکەوتی کتێبەکان، پەیوەندی بە زانکۆ و فێرخوازان، بەڵگەنامەی تایید،
//             و سیستەمی گەڕان بە زمانە جیاوازەکان.
//           </p>

//           <p className="px-2">
//             زۆرێک لە کتێبەکان بە هاوکارى مامۆستا د. کەمال فواد و د. هیواڵ ناعی
//             پەیوەست دەکرێن بە ئیش و توێژینەوەی فەرهەنگی.
//           </p>

//           <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
//             <Sparkles size={18} />
//             <span>٣. ڕێژەنامەکاری</span>
//           </h2>

//           <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
//             ڕێژەنامەی کتێبخانەکە بە شێوەیەکی سیستەماتیک ڕێکخراوە بۆ چارەسەرکردنی
//             توێژینەوە و گەیاندنی ئەنجامە زانستییەکان بۆ خوێندکاران و توێژەرانی
//             ناوخۆ و دەرەکی.
//           </p>
//         </section>
//       </div>
//     </div>
//   );
// };

// Ktebxana.displayName = "Ktebxana";

// export default Ktebxana;

import React from "react";
import { BASE_URL } from "../config/api";
import { BookOpen, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const Ktebxana = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="pt-6 pb-20 px-6 min-h-screen font-myFont">
      <div
        dir={i18n.language === "en" ? "ltr" : "rtl"}
        className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-md border border-slate-700/60 p-8 md:p-12 rounded-3xl shadow-2xl shadow-indigo-950/30"
      >
        {/* سەردێڕی سەرەکی */}
        <div className="flex items-center justify-center gap-3 mb-8 border-b border-slate-700/80 pb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shadow-inner">
            <BookOpen size={24} />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">
            {t("libTitlePrefix")}{" "}
            <span className="text-indigo-400">{t("libTitleName")}</span>
          </h1>
        </div>

        {/* ناوەرۆک */}
        <section className="space-y-6 leading-8 text-slate-300 text-justify text-sm md:text-base">
          <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
            {t("libIntroPart1")}{" "}
            <strong className="text-indigo-300">{t("libEstablishDate")}</strong>{" "}
            {t("libIntroPart2")}
          </p>

          <p className="px-2">
            {t("libFoundersPart1")}{" "}
            <strong className="text-indigo-300">{t("libFoundersName")}</strong>
            {t("libFoundersPart2")}
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
            <Sparkles size={18} />
            <span>{t("libSection1Title")}</span>
          </h2>

          <p className="px-2">{t("libSection1Desc1")}</p>

          <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
            {t("libSection1Desc2Part1")}{" "}
            <strong className="text-indigo-300">
              {t("libSection1BookCount")}
            </strong>{" "}
            {t("libSection1Desc2Part2")}
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
            <Sparkles size={18} />
            <span>{t("libSection2Title")}</span>
          </h2>

          <p className="px-2">{t("libSection2Desc1")}</p>

          <p className="px-2">{t("libSection2Desc2")}</p>

          <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
            <Sparkles size={18} />
            <span>{t("libSection3Title")}</span>
          </h2>

          <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
            {t("libSection3Desc")}
          </p>
        </section>
      </div>
    </div>
  );
};

Ktebxana.displayName = "Ktebxana";

export default Ktebxana;