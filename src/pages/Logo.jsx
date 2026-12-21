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
    <div className="flex flex-col justify-center items-center pt-8 space-y-2">
      <button type="button" onClick={goHome}>
        <img
          src={logo}
          alt={t("logoAlt")}
          className="w-20 h-20 cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </button>
      <p className="text-xs text-white font-medium tracking-wide">
        {t("centerName")}
      </p>
    </div>
  );
};

export default Logo;
