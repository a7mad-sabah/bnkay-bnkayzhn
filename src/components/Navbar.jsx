
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { User } from "lucide-react"; // icon
// import Logo from "../pages/Logo";
// const Navbar = () => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   const languages = [
//     { code: "ku", name: "KD" },
//     { code: "ar", name: "Ar" },
//     { code: "fa", name: "Pr" },
//     { code: "en", name: "En" },
//   ];

//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedLang, setSelectedLang] = useState(languages[0]);
//   const [isAdmin, setIsAdmin] = useState(false);

//   const handleSelectLang = (lang) => {
//     setSelectedLang(lang);
//     setIsOpen(false);
//     i18n.changeLanguage(lang.code);
//     document.documentElement.dir =
//       lang.code === "ar" || lang.code === "fa" || lang.code === "ku"
//         ? "ltr"
//         : "ltr";
//   };

//   // ------------------------------
//   // Dropdown for User/Admin
//   // ------------------------------
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (username === "admin" && password === "1234") {
//       alert("👑 بەخێربێیت ئەدمین!");
//       setShowModal(false);
//       setIsAdmin(true);
//     } else {
//       alert("❌ ناو یان پاسۆرد هەڵەیە!");
//     }
//   };

//   return (
//     <div>
//       <style>{`
//         * {
//           font-family: 'myFont';
//         }
//       `}</style>

//       <Logo />
//       <div className="mt-10 font-myFont flex justify-center">
//         <header className="flex items-center justify-between px-6 py-3 md:py-4 shadow max-w-6xl mx-auto w-full bg-white rounded-xl relative">
//           {/* ---- Left: User Icon ---- */}
//           <div className="relative">
//             {isAdmin ? (
//               // 🔸 ئەگەر ئەدمینە، دکمه‌ی "گەڕانەوە بۆ یوزەر" پیشان بدە
//               <button
//                 onClick={() => {
//                   setIsAdmin(false);
//                   alert("🔄 گەڕایەوە بۆ باری یوزەر");
//                   navigate("/"); // 🚀 redirect بکە بۆ پەیجی سەرەکی
//                 }}
//                 className="cursor-pointer hover:text-indigo-600 relative"
//               >
//                 دەرچوون
//               </button>
//             ) : (
//               // 🔸 ئەگەر نە ئەدمینە، ئەیکۆنی یوزەر پیشان بدە
//               <div
//                 onClick={() => setShowUserMenu(!showUserMenu)}
//                 className="cursor-pointer hover:text-indigo-600 relative"
//               >
//                 <User size={26} />
//                 {/* Dropdown for User/Admin */}
//                 {showUserMenu && (
//                   <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-md w-32 border border-gray-200 z-50">
//                     <button
//                       onClick={() => {
//                         setShowUserMenu(false);
//                         alert("👤 بەخێربێیت یوزەر!");
//                       }}
//                       className="w-full text-left px-3 py-2 hover:bg-gray-100"
//                     >
//                       User
//                     </button>
//                     <button
//                       onClick={() => {
//                         setShowUserMenu(false);
//                         setShowModal(true);
//                       }}
//                       className="w-full text-left px-3 py-2 hover:bg-gray-100"
//                     >
//                       Admin
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* --- Social Media (Left Side) --- */}
//           <div className="flex items-center gap-6">
//             <a
//               href="https://www.facebook.com/prebuiltui"
//               target="_blank"
//               rel="noreferrer"
//               className=" hover:text-indigo-600 transition duration-300"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-facebook hover:scale-110 transition-transform"
//               >
//                 <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.64l.36-4h-4V7a1 1 0 0 1 1-1h3z" />
//               </svg>
//             </a>

//             <a
//               href="https://www.instagram.com/prebuiltui"
//               target="_blank"
//               rel="noreferrer"
//               className=" hover:text-indigo-600 transition duration-300"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-instagram hover:scale-110 transition-transform"
//               >
//                 <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
//                 <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//                 <line x1="17.5" x2="17.5" y1="6.5" y2="6.5" />
//               </svg>
//             </a>

//             <a
//               href="https://www.youtube.com/@prebuiltui"
//               target="_blank"
//               rel="noreferrer"
//               className=" hover:text-indigo-600 transition duration-300"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="lucide lucide-youtube hover:scale-110 transition-transform"
//               >
//                 <path d="M2.5 8.5c.2-1.6 1.3-2.9 2.9-3.1 3.7-.4 10.5-.4 14.2 0 1.6.2 2.7 1.5 2.9 3.1.3 2.2.3 5.8 0 8-.2 1.6-1.3 2.9-2.9 3.1-3.7.4-10.5.4-14.2 0-1.6-.2-2.7-1.5-2.9-3.1a57 57 0 0 1 0-8Z" />
//                 <path d="m10 15 5-3-5-3v6z" />
//               </svg>
//             </a>
//           </div>

//           {/* ---- Center: Navigation ---- */}
//           <nav className="flex items-center gap-6 text-gray-900 text-sm font-normal">
//             {isAdmin && (
//               <Link className="hover:text-indigo-600" to="/AddData">
//                 {t("ADD")}
//               </Link>
//             )}
//             <Link className="hover:text-indigo-600" to="/Darbara">
//               {t("about")}
//             </Link>
//             <Link className="hover:text-indigo-600" to="/Paiwandi">
//               {t("contact")}
//             </Link>
//             <Link className="hover:text-indigo-600" to="/Blawkrawa">
//               {t("published")}
//             </Link>
//             <Link className="hover:text-indigo-600" to="/ktebxana">
//               {t("library")}
//             </Link>
//             <Link className="hover:text-indigo-600" to="/Chalaki">
//               {t("activity")}
//             </Link>
//             <Link className="hover:text-indigo-600 font-myFont" to="/">
//               {t("home")}
//             </Link>
//           </nav>

//           {/* ---- Right: Language ---- */}
//           <div className="relative text-sm">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="group flex items-center justify-between w-24 text-left px-2 py-2 border rounded bg-white text-gray-700 border-gray-300 shadow-sm hover:bg-gray-50"
//             >
//               <span>{selectedLang.name}</span>
//               <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
//                 <path
//                   d="M5 8L10 13L15 8"
//                   stroke="#6B7280"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>

//             {isOpen && (
//               <ul className="absolute right-0 w-24 bg-white border border-gray-300 rounded shadow-md mt-1 py-1 z-10">
//                 {languages.map((lang) => (
//                   <li
//                     key={lang.code}
//                     className={`px-3 py-2 cursor-pointer ${
//                       lang.code === selectedLang.code
//                         ? "bg-indigo-500 text-white"
//                         : "hover:bg-indigo-500 hover:text-white"
//                     }`}
//                     onClick={() => handleSelectLang(lang)}
//                   >
//                     {lang.name}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </header>
//       </div>

//       {/* ---- Modal Popup ---- */}
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm z-50">
//           <div className="bg-white rounded-2xl shadow-lg p-6 w-80 relative animate-fade-in">
//             <button
//               onClick={() => setShowModal(false)}
//               className="absolute top-2 right-3 text-gray-600 text-xl hover:text-red-500"
//             >
//               ✕
//             </button>
//             <h2 className="text-xl font-semibold text-center mb-4">
//               🔐 Admin Login
//             </h2>

//             <form onSubmit={handleLogin} className="space-y-3">
//               <input
//                 type="text"
//                 placeholder="Username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 className="p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
//               />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
//               />
//               <button
//                 type="submit"
//                 className="w-full bg-indigo-500 text-white p-2 rounded-md hover:bg-indigo-600 transition"
//               >
//                 Login
//               </button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* ---- Animation ---- */}
//       <style>{`
//         @keyframes fade-in {
//           from { opacity: 0; transform: scale(0.95); }
//           to { opacity: 1; transform: scale(1); }
//         }
//         .animate-fade-in {
//           animation: fade-in 0.3s ease-in-out;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Navbar;







import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { User } from "lucide-react"; // icon
import Logo from "../pages/Logo";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const languages = [
    { code: "ku", name: "KD" },
    { code: "ar", name: "Ar" },
    { code: "fa", name: "Pr" },
    { code: "en", name: "En" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSelectLang = (lang) => {
    setSelectedLang(lang);
    setIsOpen(false);
    i18n.changeLanguage(lang.code);
    document.documentElement.dir =
      lang.code === "ar" || lang.code === "fa" || lang.code === "ku"
        ? "ltr"
        : "ltr";
  };

  // ------------------------------
  // Dropdown for User/Admin
  // ------------------------------
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      alert("👑 بەخێربێیت ئەدمین!");
      setShowModal(false);
      setIsAdmin(true);
    } else {
      alert("❌ ناو یان پاسۆرد هەڵەیە!");
    }
  };

  return (
    <div>
      <style>{`
        * {
          font-family: 'myFont';
        }
      `}</style>

      <Logo />
      <div className="mt-10 font-myFont flex justify-center">
        <header className="flex items-center justify-between px-6 py-3 md:py-4 shadow max-w-6xl mx-auto w-full bg-white rounded-xl relative">
          {/* ---- Left: User Icon ---- */}
          <div className="relative">
            {isAdmin ? (
              <button
                onClick={() => {
                  setIsAdmin(false);
                  alert("🔄 گەڕایەوە بۆ باری یوزەر");
                  navigate("/");
                }}
                className="cursor-pointer hover:text-indigo-600 relative"
              >
                دەرچوون
              </button>
            ) : (
              <div
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="cursor-pointer hover:text-indigo-600 relative"
              >
                <User size={26} />
                {showUserMenu && (
                  <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-md w-32 border border-gray-200 z-50">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        alert("👤 بەخێربێیت یوزەر!");
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      User
                    </button>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        setShowModal(true);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      Admin
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* --- Social Media (Left Side) --- */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.facebook.com/prebuiltui"
              target="_blank"
              rel="noreferrer"
              className=" hover:text-indigo-600 transition duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-facebook hover:scale-110 transition-transform"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.64l.36-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/prebuiltui"
              target="_blank"
              rel="noreferrer"
              className=" hover:text-indigo-600 transition duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-instagram hover:scale-110 transition-transform"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.5" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/@prebuiltui"
              target="_blank"
              rel="noreferrer"
              className=" hover:text-indigo-600 transition duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-youtube hover:scale-110 transition-transform"
              >
                <path d="M2.5 8.5c.2-1.6 1.3-2.9 2.9-3.1 3.7-.4 10.5-.4 14.2 0 1.6.2 2.7 1.5 2.9 3.1.3 2.2.3 5.8 0 8-.2 1.6-1.3 2.9-2.9 3.1-3.7.4-10.5.4-14.2 0-1.6-.2-2.7-1.5-2.9-3.1a57 57 0 0 1 0-8Z" />
                <path d="m10 15 5-3-5-3v6z" />
              </svg>
            </a>
          </div>

          {/* ---- Center: Navigation ---- */}
          <nav className="flex items-center gap-6 text-gray-900 text-sm font-normal">
            {isAdmin && (
              <Link className="hover:text-indigo-600" to="/AddData">
                {t("ADD")}
              </Link>
            )}
            <Link className="hover:text-indigo-600" to="/Darbara">
              {t("about")}
            </Link>
            <Link className="hover:text-indigo-600" to="/Paiwandi">
              {t("contact")}
            </Link>
            <Link className="hover:text-indigo-600" to="/Blawkrawa">
              {t("published")}
            </Link>
            <Link className="hover:text-indigo-600" to="/ktebxana">
              {t("library")}
            </Link>
            <Link className="hover:text-indigo-600" to="/Chalaki">
              {t("activity")}
            </Link>
            <Link className="hover:text-indigo-600 font-myFont" to="/">
              {t("home")}
            </Link>
          </nav>

          {/* ---- Right: Language ---- */}
          <div className="relative text-sm">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="group flex items-center justify-between w-24 text-left px-2 py-2 border rounded bg-white text-gray-700 border-gray-300 shadow-sm hover:bg-gray-50"
            >
              <span>{selectedLang.name}</span>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 8L10 13L15 8"
                  stroke="#6B7280"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {isOpen && (
              <ul className="absolute right-0 w-24 bg-white border border-gray-300 rounded shadow-md mt-1 py-1 z-10">
                {languages.map((lang) => (
                  <li
                    key={lang.code}
                    className={`px-3 py-2 cursor-pointer ${
                      lang.code === selectedLang.code
                        ? "bg-indigo-500 text-white"
                        : "hover:bg-indigo-500 hover:text-white"
                    }`}
                    onClick={() => handleSelectLang(lang)}
                  >
                    {lang.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>
      </div>

      {/* ---- Modal Popup ---- */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-80 relative animate-fade-in">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 text-gray-600 text-xl hover:text-red-500"
            >
              ✕
            </button>
            <h2 className="text-xl font-semibold text-center mb-4">
              🔐 Admin Login
            </h2>

            {/* ✅ پەیوەندیەکانی سەیڤکردن قەدەغە کرا */}
            <form
              onSubmit={handleLogin}
              className="space-y-3"
              autoComplete="off"
            >
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
                autoComplete="off"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
                autoComplete="new-password"
              />
              <button
                type="submit"
                className="w-full bg-indigo-500 text-white p-2 rounded-md hover:bg-indigo-600 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Navbar;
