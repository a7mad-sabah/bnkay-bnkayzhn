// Navbar file , main page 
// import React from 'react'
// import { IoIosArrowUp } from "react-icons/io";
// import { GrLanguage } from "react-icons/gr";
// import { Link } from 'react-router-dom';
// import Doc from "../pages/Doc"
// const Navbar = () => {
//   return (
//     //  className='fixed left-0 right-0 z-50 py-4
//     <div className="mt-5">
//       <div>
//         <header class="flex items-center justify-between px-6 py-3 md:py-4 shadow max-w-5xl rounded-full mx-auto w-full bg-white ">
//           <a href="">
//             <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/prebuiltuiDummyLogo.svg" />
//           </a>
//           <nav
//             id="menu"
//             class="max-md:absolute max-md:top-0 max-md:left-0 max-md:overflow-hidden items-center justify-center max-md:h-full max-md:w-0 transition-[width] bg-white/50 backdrop-blur flex-col md:flex-row flex gap-8 text-gray-900 text-sm font-normal"
//           >
//             <Link class="hover:text-indigo-600" to="/">
//               Home
//             </Link>

//             <Link class="hover:text-indigo-600" to="/Bash">
//               Section

//             </Link>
//             <Link class="hover:text-indigo-600" to="/doc">
//               Docs
//             </Link>

//             <Link class="hover:text-indigo-600" to="/Darbara">
//               About
//             </Link>

//             {/* <button id="closeMenu" class="md:hidden text-gray-600">
//             <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
//                 stroke-linecap="round" stroke-linejoin="round">
//                 <path d="M6 18L18 6M6 6l12 12" />
//             </svg>
//         </button> */}
//           </nav>

//           <div class="flex items-center space-x-4">
//           <button class="size-8 flex items-center justify-center hover:bg-gray-100 transition border border-slate-300 rounded-md">
//             <svg
//               width="15"
//               height="15"
//               viewBox="0 0 15 15"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 d="M7.5 10.39a2.889 2.889 0 1 0 0-5.779 2.889 2.889 0 0 0 0 5.778M7.5 1v.722m0 11.556V14M1 7.5h.722m11.556 0h.723m-1.904-4.596-.511.51m-8.172 8.171-.51.511m-.001-9.192.51.51m8.173 8.171.51.511"
//                 stroke="#353535"
//                 stroke-width="1.5"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               />
//             </svg>
//           </button>
//             {/* <a
//               class="hidden md:flex bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition"
//               href="#"
//             >
//               Sign up
//             </a> */}
//           </div>
//         </header>
//         {/* 
// <script>
//     const openMenu = document.getElementById('openMenu');
//     const closeMenu = document.getElementById('closeMenu');
//     const menu = document.getElementById('menu');

//     openMenu.addEventListener('click', () => {
//         menu.classList.remove('max-md:w-0');
//         menu.classList.add('max-md:w-full');
//     });

//     closeMenu.addEventListener('click', () => {
//         menu.classList.remove('max-md:w-full');
//         menu.classList.add('max-md:w-0');
//     });
// </script> */}
//       </div>
//     </div>
//   );
// }

// export default Navbar


import React from "react";
import { Link } from "react-router-dom";
import Dropdown from "./dropdown"; // ✅ import it

const Navbar = () => {
  return (
    <div className="mt-5">
      <header className="flex items-center justify-between px-6 py-3 md:py-4 shadow max-w-5xl rounded-full mx-auto w-full bg-white">
        <a href="#">
          <img
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/prebuiltuiDummyLogo.svg"
            alt="Logo"
          />
        </a>

        <nav className="flex items-center gap-8 text-gray-900 text-sm font-normal">
          <Link className="hover:text-indigo-600" to="/">
            Home
          </Link>

          {/* 🧭 Replace Section link with dropdown */}
          <Dropdown />

          <Link className="hover:text-indigo-600" to="/doc">
            Docs
          </Link>

          <Link className="hover:text-indigo-600" to="/darbara">
            About
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="size-8 flex items-center justify-center hover:bg-gray-100 transition border border-slate-300 rounded-md">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 10.39a2.889 2.889 0 1 0 0-5.779 2.889 2.889 0 0 0 0 5.778M7.5 1v.722m0 11.556V14M1 7.5h.722m11.556 0h.723m-1.904-4.596-.511.51m-8.172 8.171-.51.511m-.001-9.192.51.51m8.173 8.171.51.511"
                stroke="#353535"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>
    </div>
  );
};

export default Navbar;





