// import React from "react";
// import { BASE_URL } from "../config/api";
// import { BookOpen, Sparkles } from "lucide-react";
// import { useTranslation } from "react-i18next";

// const Ktebxana = () => {
//   const { t, i18n } = useTranslation();

//   return (
//     <div className="pt-6 pb-20 px-6 min-h-screen font-myFont">
//       <div
//         dir={i18n.language === "en" ? "ltr" : "rtl"}
//         className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-md border border-slate-700/60 p-8 md:p-12 rounded-3xl shadow-2xl shadow-indigo-950/30"
//       >
//         {/* سەردێڕی سەرەکی */}
//         <div className="flex items-center justify-center gap-3 mb-8 border-b border-slate-700/80 pb-6">
//           <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shadow-inner">
//             <BookOpen size={24} />
//           </div>
//           <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">
//             {t("libTitlePrefix")}{" "}
//             <span className="text-indigo-400">{t("libTitleName")}</span>
//           </h1>
//         </div>

//         {/* ناوەرۆک */}
//         <section className="space-y-6 leading-8 text-slate-300 text-justify text-sm md:text-base">
//           <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
//             {t("libIntroPart1")}{" "}
//             <strong className="text-indigo-300">{t("libEstablishDate")}</strong>{" "}
//             {t("libIntroPart2")}
//           </p>

//           <p className="px-2">
//             {t("libFoundersPart1")}{" "}
//             <strong className="text-indigo-300">{t("libFoundersName")}</strong>
//             {t("libFoundersPart2")}
//           </p>

//           <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
//             <Sparkles size={18} />
//             <span>{t("libSection1Title")}</span>
//           </h2>

//           <p className="px-2">{t("libSection1Desc1")}</p>

//           <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
//             {t("libSection1Desc2Part1")}{" "}
//             <strong className="text-indigo-300">
//               {t("libSection1BookCount")}
//             </strong>{" "}
//             {t("libSection1Desc2Part2")}
//           </p>

//           <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
//             <Sparkles size={18} />
//             <span>{t("libSection2Title")}</span>
//           </h2>

//           <p className="px-2">{t("libSection2Desc1")}</p>

//           <p className="px-2">{t("libSection2Desc2")}</p>

//           <h2 className="text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2">
//             <Sparkles size={18} />
//             <span>{t("libSection3Title")}</span>
//           </h2>

//           <p className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50">
//             {t("libSection3Desc")}
//           </p>
//         </section>
//       </div>
//     </div>
//   );
// };

// Ktebxana.displayName = "Ktebxana";

// export default Ktebxana;

import React from "react";
import { BookOpen, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const Ktebxana = () => {
  const { t, i18n } = useTranslation();

  const langKey = (i18n.language || "ku").split("-")[0].toLowerCase();
  const isRtl = ["ku", "ar", "fa", "ckb"].includes(langKey);

  return (
    <div className="pt-6 pb-20 px-6 min-h-screen font-myFont">
      <style>{`
        @keyframes libCardIn {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes libBlockIn {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .lib-card-animate {
          animation: libCardIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .lib-block-animate {
          animation: libBlockIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .lib-card-animate,
          .lib-block-animate {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div
        key={langKey}
        dir={isRtl ? "rtl" : "ltr"}
        className="lib-card-animate max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-md border border-slate-700/60 p-8 md:p-12 rounded-3xl shadow-2xl shadow-indigo-950/30"
      >
        {/* سەردێڕی سەرەکی */}
        <div
          style={{ animationDelay: "60ms" }}
          className="lib-block-animate flex items-center justify-center gap-3 mb-8 border-b border-slate-700/80 pb-6"
        >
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
          <p
            style={{ animationDelay: "120ms" }}
            className="lib-block-animate bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50"
          >
            {t("libIntroPart1")}{" "}
            <strong className="text-indigo-300">{t("libEstablishDate")}</strong>{" "}
            {t("libIntroPart2")}
          </p>

          <p
            style={{ animationDelay: "180ms" }}
            className="lib-block-animate px-2"
          >
            {t("libFoundersPart1")}{" "}
            <strong className="text-indigo-300">{t("libFoundersName")}</strong>
            {t("libFoundersPart2")}
          </p>

          <h2
            style={{ animationDelay: "240ms" }}
            className="lib-block-animate text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2"
          >
            <Sparkles size={18} />
            <span>{t("libSection1Title")}</span>
          </h2>

          <p
            style={{ animationDelay: "290ms" }}
            className="lib-block-animate px-2"
          >
            {t("libSection1Desc1")}
          </p>

          <p
            style={{ animationDelay: "340ms" }}
            className="lib-block-animate bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50"
          >
            {t("libSection1Desc2Part1")}{" "}
            <strong className="text-indigo-300">
              {t("libSection1BookCount")}
            </strong>{" "}
            {t("libSection1Desc2Part2")}
          </p>

          <h2
            style={{ animationDelay: "390ms" }}
            className="lib-block-animate text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2"
          >
            <Sparkles size={18} />
            <span>{t("libSection2Title")}</span>
          </h2>

          <p
            style={{ animationDelay: "440ms" }}
            className="lib-block-animate px-2"
          >
            {t("libSection2Desc1")}
          </p>

          <p
            style={{ animationDelay: "490ms" }}
            className="lib-block-animate px-2"
          >
            {t("libSection2Desc2")}
          </p>

          <h2
            style={{ animationDelay: "540ms" }}
            className="lib-block-animate text-xl md:text-2xl font-bold text-indigo-400 mt-8 flex items-center gap-2"
          >
            <Sparkles size={18} />
            <span>{t("libSection3Title")}</span>
          </h2>

          <p
            style={{ animationDelay: "590ms" }}
            className="lib-block-animate bg-slate-800/60 p-4 rounded-2xl border border-slate-700/50"
          >
            {t("libSection3Desc")}
          </p>
        </section>
      </div>
    </div>
  );
};

Ktebxana.displayName = "Ktebxana";

export default Ktebxana;