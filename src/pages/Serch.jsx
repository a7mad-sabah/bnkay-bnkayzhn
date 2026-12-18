import React, { useState } from "react";
import Amar from "./Amar";
import SearchBox from "../components/SearchBox";
import SearchResults from "../components/SearchResults";
import { useTranslation } from "react-i18next";

const Serch = () => {
  const { t, i18n } = useTranslation();
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState(null);
  const [selectedMinistry, setSelectedMinistry] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const handleSelectType = (type) => {
    setSelectedType(type);
    if (type !== "file") {
      setSelectedMinistry(null);
      setSelectedCity(null);
    }
  };

  return (
    <div
      className="m-6 font-myFont"
      dir={i18n.language === "en" ? "ltr" : "rtl"}
    >
      <div className="text-center">
        <br />
        <h1 className="text-lg sm:text-xl font-semibold text-white">
          {t("searchPageTitle")}
        </h1>
      </div>

      <br />

      {/* 📊 ئامار و فلتەرەکانی بەڵگەنامە */}
      <Amar
        selectedType={selectedType}
        onSelectType={handleSelectType}
        selectedMinistry={selectedMinistry}
        onSelectMinistry={setSelectedMinistry}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
      />

      {/* 🔍 سێرچ */}
      <SearchBox query={query} setQuery={setQuery} />

      {/* 📄 ئەنجامەکان */}
      <SearchResults
        query={query}
        type={selectedType}
        farmanga={selectedMinistry}
        shwen={selectedCity}
      />
    </div>
  );
};

export default Serch;