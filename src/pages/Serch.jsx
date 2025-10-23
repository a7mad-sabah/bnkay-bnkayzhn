// import React, { useState } from 'react'
// import { SearchData } from '../SearchData'
// import { data } from 'react-router-dom';
// import Dropdown from "../components/Dropdown"; // ✅ import it
// const Serch = () => {

// const [search, setserch] = useState("");

// const Updatesearch = (e) => {

// setserch(e.target.value)

// }

//   return (
//     <div>
//       <div className="mt-10  cursor-default">
//         <style>{`
            
//                 * {
//                     font-family: 'font-myFont';
//                 }
//             `}</style>
//         <h1 className="text-3xl font-semibold text-center mx-auto">
//           Latest Blog
//         </h1>
//         <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
//           Stay ahead of the curve with fresh content on code, design, startups,
//           and everything in between.
//         </p>
//       </div>
//       <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2  justify-center items-center ">
//         <div className=" flex justify-center items-center ">
//           <div className="flex items-center border pr-4 gap-2 bg-white border-gray-500/30 h-[46px] rounded-full overflow-hidden max-w-md w-full">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="20"
//               height="20"
//               viewBox="0 0 30 30"
//               fill="#6B7280"
//             >
//               <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
//             </svg>
//             <input
//               type="text"
//               className="w-full h-full outline-none text-sm text-gray-500"
//               placeholder="گەڕان "
//               onChange={Updatesearch}
//             />
//             {/* <button
//             type="submit"
//             className="bg-indigo-500 w-32 h-9 rounded-full text-sm text-white mr-[5px]"
          
//           >
//             Search
//           </button> */}
//           </div>
//         </div>
//         <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 ">
//           <div className="flex justify-center items-center font-myFont ">
//             <Dropdown />
//           </div>
//         </div>
//         <div className="mr-15  cursor-default mt-10 flex justify-center items-center">
//           <div className=" grid grid-cols-3 gap-5 w-full">
//             {SearchData.filter((data) => {
//               if (search === "") return data;
//               else if (data.name.toLowerCase().includes(search.toLowerCase()))
//                 return data;
//               else if (data.phone.includes(search.toLowerCase())) return data;
//               else if (data.email.includes(search.toLowerCase())) return data;
//             }).map((data, index) => {
//               return (
//                 <div className="card bg-base-100 w-96 border rounded hover:shadow-2xs shadow-blue-800">
//                   <figure className="px-5 pt-5">
//                     <img
//                       src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
//                       alt="Shoes"
//                       className="rounded-xl"
//                     />
//                   </figure>
//                   <div className="card-body items-center text-center ">
//                     <div key={index}>
//                       <div>{data.name}</div>
//                       <div>{data.email}</div>
//                       <div>{data.phone}</div>
//                     </div>

//                     <div className="card-actions">
//                       {/* <button className="btn btn-primary ">Buy Now</button> */}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );


  
// }

// export default Serch
// pesh gorene cart




// xoshm nazanm
// import React, { useState } from "react";
// import { SearchData } from "../SearchData";
// import Menu from "../components/Menu";
// import { useNavigate } from "react-router-dom";
// import { BookOpen } from "lucide-react";

// const Serch = () => {
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedFilter, setSelectedFilter] = useState("all");
//   const navigate = useNavigate();

//   const itemsPerPage = 10;

//   const updateSearch = (e) => {
//     setSearch(e.target.value);
//     setCurrentPage(1);
//   };

//   // 🟢 Apply filtering based on selected radio button
//   const filteredData = SearchData.filter((data) => {
//     const term = search.toLowerCase();

//     // 🔹 1) Search bar filter
//     const matchesSearch =
//       data.name.toLowerCase().includes(term) ||
//       data.phone.toLowerCase().includes(term) ||
//       data.email.toLowerCase().includes(term);

//     // 🔹 2) Radio filter
//     let matchesRadio = true;
//     if (selectedFilter === "email") matchesRadio = data.email;
//     if (selectedFilter === "phone") matchesRadio = data.phone;
//     if (selectedFilter === "name") matchesRadio = data.name;
//     if (selectedFilter === "none") matchesRadio = false;

//     return matchesSearch && matchesRadio;
//   });

//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const currentItems = filteredData.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   const handleClick = (id) => {
//     navigate(`/details/${id}`);
//   };

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // 🟢 Handle radio filter change
//   const handleFilterChange = (value) => {
//     setSelectedFilter(value);
//     setCurrentPage(1);
//   };

//   return (
//     <div className="m-10 font-myFont">
//       {/* Header */}
//       <div className="mt-5 cursor-default text-center">
//         <h1 className="text-4xl font-semibold">Latest Blog</h1>
//         <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
//           Stay ahead of the curve with fresh content on code,
//           <br /> design, startups, and everything in between.
//         </p>
//       </div>

//       {/* 🔲 Main Two-Column Layout */}
//       <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 justify-center items-start max-w-6xl mx-auto">
//         {/* 🟢 LEFT SIDE */}
//         <div className="flex flex-col items-center w-full">
//           <div className="mb-6">
//             <Menu />
//           </div>

//           <div
//             className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full max-w-xs "
//             dir="rtl"
//           >
//             <h2 className="text-sm font-semibold text-gray-700 mb-2 text-center ">
//               ئاکامی گەڕان لە هەر کێڵگەیەکدا:
//             </h2>
//             <div className="flex flex-col space-y-2 pt-3  ">
//               {[
//                 { label: "تەواوی کێڵگەکان", value: "all" },
//                 { label: "کۆمەڵناسی", value: "name" },
//                 { label: "پیشەیی", value: "email" },
//                 { label: "عیلمی و فێرکاری", value: "phone" },
//                 // { label: "No Filter", value: "none" },
//               ].map((item) => (
//                 <label
//                   key={item.value}
//                   className="flex items-center gap-2 text-sm cursor-pointer hover:text-blue-600 transition"
//                 >
//                   <input
//                     type="radio"
//                     name="filter"
//                     checked={selectedFilter === item.value}
//                     onChange={() => handleFilterChange(item.value)}
//                     className="accent-blue-600 cursor-pointer"
//                   />
//                   <span>{item.label}</span>
//                 </label>
//               ))}
//             </div>
//           </div>
          
//         </div>
        

//         {/* 🟢 RIGHT SIDE */}
//         <div className="flex flex-col items-center w-full">
//           {/* Search bar */}
//           <div className="flex items-center border pl-4 gap-2 bg-white border-gray-500/30 h-[46px] rounded-full overflow-hidden w-full max-w-md mb-6">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="20"
//               height="20"
//               viewBox="0 0 30 30"
//               fill="#6B7280"
//             >
//               <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
//             </svg>
//             <input
//               type="text"
//               className="w-full h-full outline-none text-sm text-gray-500"
//               placeholder="Search Here ..."
//               onChange={updateSearch}
//             />
//           </div>

//           {/* Book list */}
//           <ul className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-3xl">
//             {currentItems.map((data, index) => (
//               <li
//                 key={index}
//                 onClick={() => handleClick(data.id)}
//                 className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
//               >
//                 <div className="text-blue-600">
//                   <BookOpen size={22} />
//                 </div>
//                 <div className="text-left">
//                   <div className="font-semibold text-gray-800">{data.name}</div>
//                   <div className="text-xs uppercase font-semibold text-gray-500">
//                     {data.email}
//                   </div>
//                   <div className="text-xs text-gray-400">{data.phone}</div>
//                 </div>
//               </li>
//             ))}

//             {filteredData.length === 0 && (
//               <div className="text-center text-gray-500 p-6">
//                 No results found 🙁
//               </div>
//             )}
//           </ul>

//           {/* Pagination */}
//           {filteredData.length > itemsPerPage && (
//             <div className="flex justify-center items-center mt-8 space-x-2">
//               {Array.from({ length: totalPages }, (_, index) => (
//                 <button
//                   key={index + 1}
//                   onClick={() => handlePageChange(index + 1)}
//                   className={`px-3 py-1 rounded-full text-sm font-medium ${
//                     currentPage === index + 1
//                       ? "bg-blue-600 text-white"
//                       : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                   }`}
//                 >
//                   {index + 1}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Serch;





import React, { useState } from "react";
import { SearchData } from "../SearchData";
import Menu from "../components/Menu";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import Amar from "../pages/Amar"
const Serch = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState([]); // 🟢 array of selected filters
  const navigate = useNavigate();

  const itemsPerPage = 10;

  const updateSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  // 🟢 Handle checkbox change
  const handleFilterChange = (value) => {
    setSelectedFilters(
      (prev) =>
        prev.includes(value)
          ? prev.filter((f) => f !== value) // remove if already selected
          : [...prev, value] // add new filter
    );
    setCurrentPage(1);
  };

  // 🟢 Filter logic
  const filteredData = SearchData.filter((data) => {
    const term = search.toLowerCase();
    const matchesSearch =
      data.name.toLowerCase().includes(term) ||
      data.phone.toLowerCase().includes(term) ||
      data.email.toLowerCase().includes(term);

    if (selectedFilters.length === 0) return matchesSearch; // no filters selected → all show

    // 🔹 Apply selected filters
    return (
      matchesSearch &&
      selectedFilters.some((filter) => {
        if (filter === "name") return data.name;
        if (filter === "email") return data.email;
        if (filter === "phone") return data.phone;
        if (filter === "science") return data.science;
        if (filter === "culture") return data.culture;
        if (filter === "technology") return data.technology;
        if (filter === "health") return data.health;
        if (filter === "business") return data.business;
        return false;
      })
    );
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleClick = (id) => {
    navigate(`/details/${id}`);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="m-10 font-myFont">
      {/* Header */}
      <div className="mt-5 cursor-default text-center">
        <h1 className="text-4xl font-semibold">Latest Blog</h1>
        <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
          Stay ahead of the curve with fresh content on code,
          <br /> design, startups, and everything in between.
        </p>
      </div>




<Amar/>






      {/* 🔲 Layout */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10 justify-center items-start max-w-6xl mx-auto">
        {/* 🟢 LEFT SIDE */}
        <div className="flex flex-col items-center w-full">
          <div className="mb-6">
            <Menu />
          </div>

          <div
            className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 w-full max-w-xs"
            dir="rtl"
          >
            <h2 className="text-sm font-semibold text-gray-700 mb-2 text-center">
              فلتەربکە بەپێی کێڵگە:
            </h2>

            {/* 🟢 Checkbox filters */}
            <div className="flex flex-col space-y-2 pt-3">
              {[
                { label: "تەواوی کێڵگەکان", value: "all" },
                { label: "کۆمەڵناسی", value: "name" },
                { label: "پیشەیی", value: "email" },
                { label: "عیلمی و فێرکاری", value: "phone" },
                { label: "زانستی", value: "science" },
                { label: "کەلتوری", value: "culture" },
                { label: "تەکنەلۆژی", value: "technology" },
                { label: "تەندروستی", value: "health" },
                { label: "بازرگانی", value: "business" },
              ].map((item) => (
                <label
                  key={item.value}
                  className="flex items-center gap-2 text-sm cursor-pointer hover:text-blue-600 transition"
                >
                  <input
                    type="checkbox"
                    name="filter"
                    checked={selectedFilters.includes(item.value)}
                    onChange={() => handleFilterChange(item.value)}
                    className="accent-blue-600 cursor-pointer"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* 🟢 RIGHT SIDE */}
        <div className="flex flex-col items-center w-full">
          {/* Search bar */}
          <div className="flex items-center border pl-4 gap-2 bg-white border-gray-500/30 h-[46px] rounded-full overflow-hidden w-full max-w-md mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 30 30"
              fill="#6B7280"
            >
              <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
            </svg>
            <input
              type="text"
              className="w-full h-full outline-none text-sm text-gray-500"
              placeholder="Search Here ..."
              onChange={updateSearch}
            />
          </div>

          {/* Book list */}
          <ul className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-3xl">
            {currentItems.map((data, index) => (
              <li
                key={index}
                onClick={() => handleClick(data.id)}
                className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
              >
                <div className="text-blue-600">
                  <BookOpen size={22} />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-800">{data.name}</div>
                  <div className="text-xs uppercase font-semibold text-gray-500">
                    {data.email}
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

          {/* Pagination */}
          {filteredData.length > itemsPerPage && (
            <div className="flex justify-center items-center mt-8 space-x-2">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  onClick={() => handlePageChange(index + 1)}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Serch;
