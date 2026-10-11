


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
        <br/>
        <h1 className="text-3x2 font-semibold text-white">لێرەدا ئەو بەشە هەڵبژێرە کە ئەتەوێت گەڕان بکەیت بۆی</h1>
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
