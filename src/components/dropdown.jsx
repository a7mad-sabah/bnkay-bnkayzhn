// dropdown file

//     const [isOpen, setIsOpen] = React.useState(false);
//     const [selected, setSelected] = React.useState("Select");

//     const countries = ["Germany", "Canada", "United States", "Russia", "India"];

//     const handleSelect = (country) => {
//       setSelected(country);
//       setIsOpen(false);
//     };


// import React from 'react'

// const dropdown = () => {
//   return (
//     <div>
//       <div className="flex flex-col w-44 text-sm relative">
//         <button
//           type="button"
//           onClick={() => setIsOpen(!isOpen)}
//           className="w-full text-left px-4 pr-2 py-2 border rounded bg-white text-gray-800 border-gray-300 shadow-sm hover:bg-gray-50 focus:outline-none"
//         >
//           <span>{selected}</span>
//           <svg
//             className={`w-5 h-5 inline float-right transition-transform duration-200 ${
//               isOpen ? "rotate-0" : "-rotate-90"
//             }`}
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="#6B7280"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M19 9l-7 7-7-7"
//             />
//           </svg>
//         </button>

//         {isOpen && (
//           <ul className="w-full bg-white border border-gray-300 rounded shadow-md mt-1 py-2">
//             {countries.map((country) => (
//               <li
//                 key={country}
//                 className="px-4 py-2 hover:bg-indigo-500 hover:text-white cursor-pointer"
//                 onClick={() => handleSelect(country)}
//               >
//                 {country}
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// }

// export default dropdown



import React from "react";
import { Link } from "react-router-dom";

const Dropdown = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selected, setSelected] = React.useState("Sections");

  // You can rename these items and their routes
  const pages = [
    { name: "Section 1", path: "/Section" },
    { name: "Section 2", path: "/Sectionn" },
    { name: "Section 3", path: "/Sectionnn" },
  ];

  const handleSelect = (name) => {
    setSelected(name);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-800 hover:text-indigo-600 flex items-center gap-1 focus:outline-none"
      >
        {selected}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul className="absolute left-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-10">
          {pages.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={() => handleSelect(item.name)}
                className="block px-4 py-2 text-gray-700 hover:bg-indigo-500 hover:text-white"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
