// import React from "react";
// import { Link } from "react-router-dom";

// const Dropdown = () => {
//   const [isOpen, setIsOpen] = React.useState(false);
//   const [selected, setSelected] = React.useState("هەموو بەڵگەکان");

//   // You can rename these items and their routes
//   const pages = [
//     { name: "هەموو بەڵگەکان", path: "/" },
//     { name: "دەقە چاپیەکان", path: "/Section" },
//     { name: "دەستنوس", path: "/Sectionn" },
//     { name: "دەنگ", path: "/Sectionnn" },
//     { name: "فایل و پرۆگرامی کۆمپیتەری", path: "/Secti" },
//   ];

//   const handleSelect = (name) => {
//     setSelected(name);
//     setIsOpen(false);
//   };

//   return (
//     <div className="relative " dir="rtl">
//       {/* Dropdown Button */}
//       {/* <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         className="text-gray-800 hover:text-indigo-600 flex items-center gap-1 focus:outline-none"
//       >
//         {selected}
//         <svg
//           className={`w-4 h-4 transition-transform duration-200 ${
//             isOpen ? "rotate-180" : "rotate-0"
//           }`}
//           xmlns="http://www.w3.org/2000/svg"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M19 9l-7 7-7-7"
//           />
//         </svg>
//       </button>
//  */}
//       {/* Dropdown Menu */}
//       {/* {isOpen && (
//         <ul className="absolute left-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-10 font-myFont ">
//           {pages.map((item) => (
//             <li key={item.name}>
//               <Link
//                 to={item.path}
//                 onClick={() => handleSelect(item.name)}
//                 className="block px-4 py-2 text-gray-700 hover:bg-indigo-500 hover:text-white"
//               >
//                 {item.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       )} */}
//     </div>
//   );
// };

// export default Dropdown;

import React from 'react'

const Menu = () => {
  return (
    <div></div>
  )
}

export default Menu
 

