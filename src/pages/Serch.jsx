import React, { useState } from "react";
import { SearchData } from "../SearchData";
import Menu from "../components/Menu";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Newspaper,
  FileText,
  File,
  PenSquare,
  FileArchive,
  Image as Photo,
} from "lucide-react";
import Amar from "../pages/Amar";

const Serch = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // ✅ هەنگاو ٤: خوێندنەوەی داتا لە localStorage یان بەکارهێنانی داتای سەرەکی
  const savedData = localStorage.getItem("SearchData");
  const [dataList, setDataList] = useState(
    savedData ? JSON.parse(savedData) : SearchData
  );

  const itemsPerPage = 10;

  const updateSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const filteredData = dataList.filter((data) => {
    const term = search.toLowerCase();
    const matchesSearch =
      data.name.toLowerCase().includes(term) ||
      data.phone.toLowerCase().includes(term) ||
      data.email.toLowerCase().includes(term);

    const matchesType =
      selectedTypes.length === 0 || selectedTypes.includes(data.type);

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(data.typessub);

    return matchesSearch && matchesType && matchesCategory;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  // ✅ هەنگاو ٢: گۆڕینی زانیاری و پاشەویستکردنی بە localStorage
  const handleClick = (id) => {
    const updatedData = dataList.map((item) =>
      item.id === id ? { ...item, viewed: true, lastOpened: new Date() } : item
    );

    setDataList(updatedData);
    localStorage.setItem("SearchData", JSON.stringify(updatedData));

    navigate(`/details/${id}`);
  };

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  const types = [
    { label: "کتێب", value: "book", icon: <BookOpen size={18} /> },
    { label: "گۆڤار", value: "magazine", icon: <Newspaper size={18} /> },
    { label: "نامە", value: "letter", icon: <FileText size={18} /> },
    { label: "پەڕەگراف", value: "paragraph", icon: <File size={18} /> },
    { label: "فۆتۆ", value: "photo", icon: <Photo size={18} /> },
    { label: "ڕۆژنامە", value: "newspaper", icon: <Newspaper size={18} /> },
    { label: "فایل", value: "file", icon: <FileArchive size={18} /> },
    { label: "دەسنوس", value: "manuscript", icon: <PenSquare size={18} /> },
  ];

  const typessub = [
    { labe2: "کۆمەڵناسی", value: "کۆمەڵناسی" },
    { labe2: "زانستی", value: "زانستی" },
    { labe2: "کەلتوری", value: "کەلتوری" },
    { labe2: "تەکنەلۆژی", value: "تەکنەلۆژی" },
    { labe2: "تەندروستی", value: "تەندروستی" },
    { labe2: "بازرگانی", value: "بازرگانی" },
    { labe2: "پیشەیی", value: "پیشەیی" },
    { labe2: "عیلمی و فێرکاری", value: "عیلمی و فێرکاری" },
  ];

  const toggleType = (value) => {
    setSelectedTypes((prev) =>
      prev.includes(value)
        ? prev.filter((type) => type !== value)
        : [...prev, value]
    );
  };

  const toggleCategory = (value) => {
    setSelectedCategories((prev) =>
      prev.includes(value)
        ? prev.filter((cat) => cat !== value)
        : [...prev, value]
    );
  };

  // ✅ Pagination Component
  const Pagination = () => (
    <div className="flex items-center justify-between w-full max-w-80 text-gray-500 font-medium mt-6">
      <button
        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="prev"
        className={`rounded-full bg-slate-200/50 ${
          currentPage === 1 ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        ◀
      </button>

      <div className="flex items-center gap-2 text-sm font-medium">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => handlePageChange(i + 1)}
            className={`h-10 w-10 flex items-center justify-center aspect-square rounded-full ${
              currentPage === i + 1
                ? "text-indigo-500 border border-indigo-200"
                : ""
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <button
        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="next"
        className={`rounded-full bg-slate-200/50 ${
          currentPage === totalPages ? "opacity-40 cursor-not-allowed" : ""
        }`}
      >
        ▶
      </button>
    </div>
  );

  return (
    <div className="m-10 font-myFont">
      <div className="mt-5 cursor-default text-center">
        <h1 className="text-4xl font-semibold">Latest Blog</h1>
        <p className="text-sm text-slate-500 mt-8 max-w-lg mx-auto">
          Stay ahead of the curve with fresh content on code,
          <br /> design, startups, and everything in between.
        </p>
      </div>

      <Amar />

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 justify-center items-start max-w-6xl mx-auto">
        {/* چەپ */}
        <div className="flex flex-col items-center w-full">
          <div className="mb-6">
            <Menu />
          </div>

          {/* جۆر */}
          <div
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full max-w-sm mt-6"
            dir="rtl"
          >
            <h2 className="text-sm font-semibold text-gray-700 mb-3 text-center">
              دیاری کردنی جۆر:
            </h2>

            <div className="grid grid-cols-3 gap-2 pt-3 text-sm">
              {types.map((item) => (
                <label
                  key={item.value}
                  className={`flex items-center gap-1 cursor-pointer p-2 rounded-md transition ${
                    selectedTypes.includes(item.value)
                      ? "bg-blue-100 text-blue-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(item.value)}
                    onChange={() => toggleType(item.value)}
                    className="accent-blue-600 cursor-pointer"
                  />
                  {item.icon}
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* کێڵگە */}
          <div
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full max-w-xs mt-6"
            dir="rtl"
          >
            <h2 className="text-sm font-semibold text-gray-700 mb-3 text-center">
              جۆری بابەت:
            </h2>

            <div className="grid grid-cols-3 gap-2 pt-3 text-sm">
              {typessub.map((item) => (
                <label
                  key={item.value}
                  className={`flex items-center gap-1 cursor-pointer p-2 rounded-md transition ${
                    selectedCategories.includes(item.value)
                      ? "bg-blue-100 text-blue-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(item.value)}
                    onChange={() => toggleCategory(item.value)}
                    className="accent-blue-600 cursor-pointer"
                  />
                  <span>{item.labe2}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* راست */}
        <div className="flex flex-col items-center w-full">
          <div
            className="flex items-center border pr-4 gap-2 bg-white border-gray-500/30 h-[46px] rounded-full overflow-hidden w-full max-w-md mb-6"
            dir="rtl"
          >
            <input
              type="text"
              className="w-full h-full outline-none text-sm text-gray-500 pr-3"
              placeholder=" 🔍 گەڕان ..."
              onChange={updateSearch}
            />
          </div>

          <ul className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-3xl">
            {currentItems.map((data, index) => (
              <li
                key={index}
                onClick={() => handleClick(data.id)}
                className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
              >
                <div className="text-blue-600">
                  {data.type === "book" && <BookOpen size={22} />}
                  {data.type === "magazine" && <Newspaper size={22} />}
                  {data.type === "letter" && <FileText size={22} />}
                  {data.type === "paragraph" && <File size={22} />}
                  {data.type === "photo" && <Photo size={22} />}
                  {data.type === "newspaper" && <Newspaper size={22} />}
                  {data.type === "manuscript" && <PenSquare size={22} />}
                  {data.type === "file" && <FileArchive size={22} />}
                </div>

                <div className="text-left">
                  <div className="font-semibold text-gray-800">{data.name}</div>
                  <div className="text-xs uppercase font-semibold text-gray-500">
                    {data.typessub}
                  </div>
                  <div className="text-xs text-gray-400">{data.phone}</div>
                </div>
              </li>
            ))}

            {filteredData.length === 0 && (
              <div className="text-center text-gray-500 p-6">
                هیچ ئەنجامێک نەدۆزرایەوە 🙁
              </div>
            )}
          </ul>

          {/* ✅ Pagination */}
          {totalPages > 1 && <Pagination />}
        </div>
      </div>
    </div>
  );
};

export default Serch;



// import React, { useState } from "react";
// import { SearchData } from "../SearchData";
// import Menu from "../components/Menu";
// import { useNavigate } from "react-router-dom";
// import {
//   BookOpen,
//   Newspaper,
//   FileText,
//   File,
//   PenSquare,
//   FileArchive,
//   Image as Photo,
// } from "lucide-react";
// import Amar from "../pages/Amar";

// const Serch = () => {
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedTypes, setSelectedTypes] = useState([]);
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const navigate = useNavigate();
//   const itemsPerPage = 10;

//   const updateSearch = (e) => {
//     setSearch(e.target.value);
//     setCurrentPage(1);
//   };

//   const filteredData = SearchData.filter((data) => {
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
//   const currentItems = filteredData.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   const handleClick = (id) => navigate(`/details/${id}`);
//   const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

//   const types = [
//     { label: "کتێب", value: "book", icon: <BookOpen size={18} /> },
//     { label: "گۆڤار", value: "magazine", icon: <Newspaper size={18} /> },
//     { label: "نامە", value: "letter", icon: <FileText size={18} /> },
//     { label: "پەڕەگراف", value: "paragraph", icon: <File size={18} /> },
//     { label: "فۆتۆ", value: "photo", icon: <Photo size={18} /> },
//     { label: "ڕۆژنامە", value: "newspaper", icon: <Newspaper size={18} /> },
//     { label: "فایل", value: "file", icon: <FileArchive size={18} /> },
//     { label: "دەسنوس", value: "manuscript", icon: <PenSquare size={18} /> },
//   ];

//   const typessub = [
//     { labe2: "کۆمەڵناسی", value: "کۆمەڵناسی" },
//     { labe2: "زانستی", value: "زانستی" },
//     { labe2: "کەلتوری", value: "کەلتوری" },
//     { labe2: "تەکنەلۆژی", value: "تەکنەلۆژی" },
//     { labe2: "تەندروستی", value: "تەندروستی" },
//     { labe2: "بازرگانی", value: "بازرگانی" },
//     { labe2: "پیشەیی", value: "پیشەیی" },
//     { labe2: "عیلمی و فێرکاری", value: "عیلمی و فێرکاری" },
//   ];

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
//         <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
//           <path
//             d="M22.499 12.85a.9.9 0 0 1 .57.205l.067.06a.9.9 0 0 1 .06 1.206l-.06.066-5.585 5.586-.028.027.028.027 5.585 5.587a.9.9 0 0 1 .06 1.207l-.06.066a.9.9 0 0 1-1.207.06l-.066-.06-6.25-6.25a1 1 0 0 1-.158-.212l-.038-.08a.9.9 0 0 1-.03-.606l.03-.083a1 1 0 0 1 .137-.226l.06-.066 6.25-6.25a.9.9 0 0 1 .635-.263Z"
//             fill="#475569"
//             stroke="#475569"
//             strokeWidth=".078"
//           />
//         </svg>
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
//         <svg
//           className="rotate-180"
//           width="40"
//           height="40"
//           viewBox="0 0 40 40"
//           fill="none"
//         >
//           <path
//             d="M22.499 12.85a.9.9 0 0 1 .57.205l.067.06a.9.9 0 0 1 .06 1.206l-.06.066-5.585 5.586-.028.027.028.027 5.585 5.587a.9.9 0 0 1 .06 1.207l-.06.066a.9.9 0 0 1-1.207.06l-.066-.06-6.25-6.25a1 1 0 0 1-.158-.212l-.038-.08a.9.9 0 0 1-.03-.606l.03-.083a1 1 0 0 1 .137-.226l.06-.066 6.25-6.25a.9.9 0 0 1 .635-.263Z"
//             fill="#475569"
//             stroke="#475569"
//             strokeWidth=".078"
//           />
//         </svg>
//       </button>
//     </div>
//   );

//   return (
//     <div className="m-10 font-myFont">
//       <div className="mt-5 cursor-default text-center">
//         <h1 className="text-4xl font-semibold">Latest Blog</h1>
//         <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
//           Stay ahead of the curve with fresh content on code,
//           <br /> design, startups, and everything in between.
//         </p>
//       </div>

//       <Amar />

//       <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 justify-center items-start max-w-6xl mx-auto">
//         {/* لای چەپ */}
//         <div className="flex flex-col items-center w-full">
//           <div className="mb-6">
//             <Menu />
//           </div>

//           {/* چێکبۆکسەکانی جۆر */}
//           <div
//             className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full max-w-sm mt-6"
//             dir="rtl"
//           >
//             <h2 className="text-sm font-semibold text-gray-700 mb-3 text-center">
//               دیاری کردنی جۆر:
//             </h2>

//             <div className="grid grid-cols-3 gap-2 pt-3 text-sm">
//               {types.map((item) => (
//                 <label
//                   key={item.value}
//                   className={`flex items-center gap-1 cursor-pointer p-2 rounded-md transition ${
//                     selectedTypes.includes(item.value)
//                       ? "bg-blue-100 text-blue-700"
//                       : "hover:bg-gray-100"
//                   }`}
//                 >
//                   <input
//                     type="checkbox"
//                     checked={selectedTypes.includes(item.value)}
//                     onChange={() => toggleType(item.value)}
//                     className="accent-blue-600 cursor-pointer"
//                   />
//                   {item.icon}
//                   <span>{item.label}</span>
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* چێکبۆکسەکانی کێڵگە */}
//           <div
//             className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full max-w-xs mt-6"
//             dir="rtl"
//           >
//             <h2 className="text-sm font-semibold text-gray-700 mb-3 text-center">
//               جۆری بابەت:
//             </h2>

//             <div className="grid grid-cols-3 gap-2 pt-3 text-sm">
//               {typessub.map((item) => (
//                 <label
//                   key={item.value}
//                   className={`flex items-center gap-1 cursor-pointer p-2 rounded-md transition ${
//                     selectedCategories.includes(item.value)
//                       ? "bg-blue-100 text-blue-700"
//                       : "hover:bg-gray-100"
//                   }`}
//                 >
//                   <input
//                     type="checkbox"
//                     checked={selectedCategories.includes(item.value)}
//                     onChange={() => toggleCategory(item.value)}
//                     className="accent-blue-600 cursor-pointer"
//                   />
//                   <span>{item.labe2}</span>
//                 </label>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* لای راست */}
//         <div className="flex flex-col items-center w-full">
//           <div
//             className="flex items-center border pr-4 gap-2 bg-white border-gray-500/30 h-[46px] rounded-full overflow-hidden w-full max-w-md mb-6"
//             dir="rtl"
//           >
//             <input
//               type="text"
//               className="w-full h-full outline-none text-sm text-gray-500 pr-3"
//               placeholder=" 🔍 گەڕان ..."
//               onChange={updateSearch}
//             />
//           </div>

//           {/* ✅ دەرکەوتنی کارتەکان تەنها لە کاتی گەڕان */}
//           <ul className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-3xl">
//             {search.trim() === "" ? (
//               <div className="text-center text-gray-400 p-6">
//                 🔍 تکایە وشەیەک بنووسە بۆ گەڕان
//               </div>
//             ) : currentItems.length > 0 ? (
//               currentItems.map((data, index) => (
//                 <li
//                   key={index}
//                   onClick={() => handleClick(data.id)}
//                   className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
//                 >
//                   <div className="text-blue-600">
//                     {data.type === "book" && <BookOpen size={22} />}
//                     {data.type === "magazine" && <Newspaper size={22} />}
//                     {data.type === "letter" && <FileText size={22} />}
//                     {data.type === "paragraph" && <File size={22} />}
//                     {data.type === "photo" && <Photo size={22} />}
//                     {data.type === "newspaper" && <Newspaper size={22} />}
//                     {data.type === "manuscript" && <PenSquare size={22} />}
//                     {data.type === "file" && <FileArchive size={22} />}
//                   </div>

//                   <div className="text-left">
//                     <div className="font-semibold text-gray-800">
//                       {data.name}
//                     </div>
//                     <div className="text-xs uppercase font-semibold text-gray-500">
//                       {data.typessub}
//                     </div>
//                     <div className="text-xs text-gray-400">{data.phone}</div>
//                   </div>
//                 </li>
//               ))
//             ) : (
//               <div className="text-center text-gray-500 p-6">
//                 هیچ ئەنجامێک نەدۆزرایەوە 🙁
//               </div>
//             )}
//           </ul>

//           {/* ✅ Pagination */}
//           {search.trim() !== "" && totalPages > 1 && <Pagination />}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Serch;
