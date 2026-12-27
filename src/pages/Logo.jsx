// import React from "react";
// import { useTranslation } from "react-i18next";
// import logo from "../assets/logo.png";
// import { useNavigate } from "react-router-dom";

// const Logo = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();

//   const goHome = () => {
//     navigate("/"); // دەچێتە لاپەڕەی سەرەکی
//   };

//   return (
//     <div className="flex flex-col justify-center items-center pt-8 space-y-2">
//       <button type="button" onClick={goHome}>
//         <img
//           src={logo}
//           alt={t("logoAlt")}
//           className="w-20 h-20 cursor-pointer hover:scale-105 transition-transform duration-300"
//         />
//       </button>
//       <p className="text-xs text-white font-medium tracking-wide">
//         {t("centerName")}
//       </p>
//     </div>
//   );
// };

// export default Logo;

import React from "react";
import { useTranslation } from "react-i18next";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Logo = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const goHome = () => {
    navigate("/"); // دەچێتە لاپەڕەی سەرەکی
  };

  return (
    <div className="flex flex-col justify-center items-center pt-8 space-y-2.5">
      <button
        type="button"
        onClick={goHome}
        className="group p-1.5 rounded-3xl bg-slate-800/80 border border-slate-700/70 hover:border-indigo-500/70 shadow-lg shadow-indigo-950/30 hover:shadow-indigo-500/20 transition-all duration-300 cursor-pointer"
        aria-label={t("logoAlt")}
      >
        <img
          src={logo}
          alt={t("logoAlt")}
          className="w-20 h-20 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
        />
      </button>
      <p className="text-xs text-slate-200 font-medium tracking-wide">
        {t("centerName")}
      </p>
    </div>
  );
};

export default Logo;