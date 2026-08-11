


import React, { useState } from "react";
import Amar from "./Amar";
import SearchBox from "../components/SearchBox";
import SearchResults from "../components/SearchResults";
import { BASE_URL } from "../config/api";

const Serch = () => {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState(null);

  return (
    <div className="m-6 font-myFont" dir="rtl">
      <div className="text-center">
        {/* <h1 className="text-4xl font-semibold text-white">بنکەی ژیــــن</h1> */}
      </div>

      <br />

      {/* 📊 ئامار */}
      <Amar selectedType={selectedType} onSelectType={setSelectedType} />

      {/* 🔍 سێرچ */}
      <SearchBox query={query} setQuery={setQuery} />

      {/* 📄 ئەنجامەکان */}
      <SearchResults query={query} type={selectedType} />
    </div>
  );
};

export default Serch;
