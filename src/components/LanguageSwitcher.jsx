import React from "react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <select
      onChange={(e) => changeLanguage(e.target.value)}
      value={i18n.language}
      className="border p-2 rounded-md"
    >
      <option value="ku">کوردی</option>
      <option value="fa">فارسی</option>
      <option value="en">English</option>
    </select>
  );
};

export default LanguageSwitcher;
