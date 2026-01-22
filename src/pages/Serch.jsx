



// import React, { useState } from "react";
// import Amar from "./Amar";
// import SearchBox from "../components/SearchBox";
// import SearchResults from "../components/SearchResults";

// const Serch = () => {
//   const [query, setQuery] = useState("");

//   return (
//     <div className="m-10 font-myFont " dir="rtl">
//       <div className="text-center">
//         <h1 className="text-4xl font-semibold">بنکەی ژیــــن</h1>
//       </div>

//       <br />

//       {/* 📊 ئامار */}
//       <Amar />

//       {/* 🔍 سێرچ */}
//       <SearchBox query={query} setQuery={setQuery} />

//       {/* 📄 ئەنجامەکان */}
//       <SearchResults query={query} />
//     </div>
//   );
// };

// export default Serch;




import React, { useState } from "react";
import Amar from "./Amar";
import SearchBox from "../components/SearchBox";
import SearchResults from "../components/SearchResults";

const Serch = () => {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState(null);

  return (
    <div className="m-10 font-myFont" dir="rtl">
      <div className="text-center">
        <h1 className="text-4xl font-semibold ">بنکەی ژیــــن</h1>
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
