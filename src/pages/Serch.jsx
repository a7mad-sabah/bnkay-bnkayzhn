// import React, { useState } from "react";
// import { SearchData } from "../SearchData";
// import { useNavigate } from "react-router-dom";
// import Amar from "../pages/Amar";

// const Serch = () => {
//   const navigate = useNavigate();
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedTypes, setSelectedTypes] = useState([]);
//   const [selectedCategories, setSelectedCategories] = useState([]);

//   // ✅ هەنگاو ٤: خوێندنەوەی داتا لە localStorage یان بەکارهێنانی داتای سەرەکی
//   const savedData = localStorage.getItem("SearchData");
//   const [dataList, setDataList] = useState(
//     savedData ? JSON.parse(savedData) : SearchData
//   );

//   const itemsPerPage = 10;

//   const updateSearch = (e) => {
//     setSearch(e.target.value);
//     setCurrentPage(1);
//   };

//   const filteredData = dataList.filter((data) => {
//     const term = search.toLowerCase();
//     const matchesSearch =
//       data.name.toLowerCase().includes(term) ||
//       data.phone.toLowerCase().includes(term) ||
//       data.email.toLowerCase().includes(term);

//     const matchesType =
//       selectedTypes.length === 0 || selectedTypes.includes(data.type);

//     const matchesCategory =
//       selectedCategories.length === 0 ||
//       selectedCategories.includes(data.typessub);

//     return matchesSearch && matchesType && matchesCategory;
//   });

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

//   // ✅ هەنگاو ٢: گۆڕینی زانیاری و پاشەویستکردنی بە localStorage
//   const handleClick = (id) => {
//     const updatedData = dataList.map((item) =>
//       item.id === id ? { ...item, viewed: true, lastOpened: new Date() } : item
//     );

//     setDataList(updatedData);
//     localStorage.setItem("SearchData", JSON.stringify(updatedData));

//     navigate(`/details/${id}`);
//   };

//   const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);


//   const toggleType = (value) => {
//     setSelectedTypes((prev) =>
//       prev.includes(value)
//         ? prev.filter((type) => type !== value)
//         : [...prev, value]
//     );
//   };

//   const toggleCategory = (value) => {
//     setSelectedCategories((prev) =>
//       prev.includes(value)
//         ? prev.filter((cat) => cat !== value)
//         : [...prev, value]
//     );
//   };

//   // ✅ Pagination Component
//   const Pagination = () => (
//     <div className="flex items-center justify-between w-full max-w-80 text-gray-500 font-medium mt-6">
//       <button
//         onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
//         disabled={currentPage === 1}
//         aria-label="prev"
//         className={`rounded-full bg-slate-200/50 ${
//           currentPage === 1 ? "opacity-40 cursor-not-allowed" : ""
//         }`}
//       >
//         ◀
//       </button>

//       <div className="flex items-center gap-2 text-sm font-medium">
//         {[...Array(totalPages)].map((_, i) => (
//           <button
//             key={i}
//             onClick={() => handlePageChange(i + 1)}
//             className={`h-10 w-10 flex items-center justify-center aspect-square rounded-full ${
//               currentPage === i + 1
//                 ? "text-indigo-500 border border-indigo-200"
//                 : ""
//             }`}
//           >
//             {i + 1}
//           </button>
//         ))}
//       </div>

//       <button
//         onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
//         disabled={currentPage === totalPages}
//         aria-label="next"
//         className={`rounded-full bg-slate-200/50 ${
//           currentPage === totalPages ? "opacity-40 cursor-not-allowed" : ""
//         }`}
//       >
//         ▶
//       </button>
//     </div>
//   );

//   return (
//     <div className="m-10 font-myFont">
//       <div className="mt-5 cursor-default text-center">
//         <h1 className="text-4xl font-semibold ">بنکەی ژیــــن</h1>

//       </div>
// <br/>
//       <Amar />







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

  return (
    <div className="m-10 font-myFont " dir="rtl">
      <div className="text-center">
        <h1 className="text-4xl font-semibold">بنکەی ژیــــن</h1>
      </div>

      <br />

      {/* 📊 ئامار */}
      <Amar />

      {/* 🔍 سێرچ */}
      <SearchBox query={query} setQuery={setQuery} />

      {/* 📄 ئەنجامەکان */}
      <SearchResults query={query} />
    </div>
  );
};

export default Serch;
