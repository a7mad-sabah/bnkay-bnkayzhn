// import React, { useState, useEffect, useRef } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import {
//   User,
//   ShieldCheck,
//   LogOut,
//   ChevronDown,
//   Globe,
//   Lock,
//   X,
// } from "lucide-react";
// import Logo from "../pages/Logo";

// const LANGUAGES = [
//   { code: "ku", name: "کوردی" },
//   { code: "ar", name: "عربي" },
//   { code: "fa", name: "فارسی" },
//   { code: "en", name: "English" },
// ];

// const RTL_CODES = new Set(["ku", "ar", "fa", "ckb"]);
// const ADMIN_STORAGE_KEY = "is_admin";
// const ADMIN_EVENT_NAME = "admin-status-changed";

// const readAdminState = () => {
//   try {
//     return localStorage.getItem(ADMIN_STORAGE_KEY) === "true";
//   } catch {
//     return false;
//   }
// };

// const Navbar = () => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const langKey = (i18n.language || "ku").split("-")[0].toLowerCase();
//   const isRtl = RTL_CODES.has(langKey);

//   const [selectedLang, setSelectedLang] = useState(() => {
//     return LANGUAGES.find((l) => l.code === langKey) || LANGUAGES[0];
//   });

//   const [isOpen, setIsOpen] = useState(false);
//   const [isAdmin, setIsAdmin] = useState(readAdminState);
//   const [toastMessage, setToastMessage] = useState(null);

//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const userMenuRef = useRef(null);
//   const langMenuRef = useRef(null);
//   const toastTimerRef = useRef(null);

//   const setAdminSession = (value) => {
//     setIsAdmin(value);
//     try {
//       localStorage.setItem(ADMIN_STORAGE_KEY, value ? "true" : "false");
//     } catch {
//       // ignore storage errors
//     }
//     window.dispatchEvent(new Event(ADMIN_EVENT_NAME));
//   };

//   useEffect(() => {
//     const adminRoutes = ["/AddData", "/EditData", "/DataList"];
//     if (!isAdmin && adminRoutes.includes(location.pathname)) {
//       navigate("/P404");
//     }
//   }, [location.pathname, isAdmin, navigate]);

//   useEffect(() => {
//     const currentLang = (i18n.language || "ku").split("-")[0].toLowerCase();
//     if (currentLang !== selectedLang.code) {
//       i18n.changeLanguage(selectedLang.code);
//     }
//     document.documentElement.dir = RTL_CODES.has(selectedLang.code)
//       ? "rtl"
//       : "ltr";
//   }, [selectedLang, i18n]);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
//         setShowUserMenu(false);
//       }
//       if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   useEffect(() => {
//     return () => {
//       if (toastTimerRef.current) {
//         clearTimeout(toastTimerRef.current);
//       }
//     };
//   }, []);

//   const showToast = (message) => {
//     setToastMessage(message);
//     if (toastTimerRef.current) {
//       clearTimeout(toastTimerRef.current);
//     }
//     toastTimerRef.current = setTimeout(() => {
//       setToastMessage(null);
//     }, 3000);
//   };

//   const handleSelectLang = (lang) => {
//     setSelectedLang(lang);
//     setIsOpen(false);
//     i18n.changeLanguage(lang.code);
//     document.documentElement.dir = RTL_CODES.has(lang.code) ? "rtl" : "ltr";
//   };

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (username === "admin" && password === "1234") {
//       showToast(" بەخێربێیت ئەدمین!");
//       setShowModal(false);
//       setAdminSession(true);
//       setUsername("");
//       setPassword("");
//     } else {
//       showToast("❌ ناو یان پاسۆرد هەڵەیە!");
//     }
//   };

//   const navLinks = [
//     { to: "/", label: t("home") },
//     { to: "/Chalaki", label: t("activity") },
//     { to: "/ktebxana", label: t("library") },
//     { to: "/Blawkrawa", label: t("published") },
//   ];

//   return (
//     <div>
//       <style>{`
//         * {
//           font-family: 'myFont', sans-serif;
//         }
//         @keyframes navBarIn {
//           0% {
//             opacity: 0;
//             transform: translateY(-14px) scale(0.985);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }
//         @keyframes navItemIn {
//           0% {
//             opacity: 0;
//             transform: translateY(-6px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         @keyframes fade-in {
//           from { opacity: 0; transform: translateY(-8px) scale(0.98); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }
//         .navbar-animate {
//           animation: navBarIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
//         }
//         .nav-item-animate {
//           animation: navItemIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
//         }
//         .animate-fade-in {
//           animation: fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .navbar-animate,
//           .nav-item-animate,
//           .animate-fade-in {
//             animation: none;
//             opacity: 1;
//             transform: none;
//           }
//         }
//       `}</style>

//       {/* Toast Message */}
//       {toastMessage && (
//         <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-2xl shadow-2xl z-[9999] animate-bounce text-sm border border-slate-700 flex items-center gap-2">
//           <span>{toastMessage}</span>
//         </div>
//       )}

//       <Logo />

//       {/* 🔹 زۆر گرنگە: z-40 دانراوە تا هەموو ناڤباڕەکە بکەوێتە سەرووی ئۆبجێکتەکانی ناو لاپەڕەکە */}
//       <div className="mt-6 font-myFont flex justify-center px-4 md:px-8 relative z-40">
//         <header
//           key={langKey}
//           className="navbar-animate flex items-center justify-between px-8 py-3 md:py-4 shadow-xl shadow-indigo-950/20 max-w-[76%] w-full bg-slate-800/90 backdrop-blur-md rounded-2xl border border-slate-700/60 relative transition-all duration-300"
//         >
//           {/* بەشی پرۆفایل/یوزەر */}
//           <div className="relative z-50" ref={userMenuRef}>
//             {isAdmin ? (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setAdminSession(false);
//                   showToast(" گەڕایەوە بۆ باری یوزەر");
//                   navigate("/");
//                 }}
//                 className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold border border-red-500/20 transition-all duration-200 cursor-pointer"
//               >
//                 <LogOut size={15} />
//                 <span>دەرچوون</span>
//               </button>
//             ) : (
//               <div>
//                 <button
//                   type="button"
//                   onClick={() => setShowUserMenu(!showUserMenu)}
//                   className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-700/80 hover:bg-indigo-600 text-white border border-slate-600 hover:border-indigo-500 transition-all duration-200 shadow-sm cursor-pointer"
//                 >
//                   <User size={20} />
//                 </button>

//                 {showUserMenu && (
//                   <div
//                     dir={isRtl ? "rtl" : "ltr"}
//                     className={`absolute mt-3 w-44 bg-slate-900 border border-slate-700 shadow-2xl rounded-2xl p-1.5 z-[100] animate-fade-in ${
//                       isRtl ? "right-0 text-right" : "left-0 text-left"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setShowUserMenu(false);
//                         showToast(" بەخێربێیت یوزەر!");
//                       }}
//                       className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-indigo-600/30 transition-all cursor-pointer"
//                     >
//                       <User size={16} className="text-indigo-400" />
//                       <span>{t("User")}</span>
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setShowUserMenu(false);
//                         setShowModal(true);
//                       }}
//                       className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-indigo-600/30 transition-all cursor-pointer"
//                     >
//                       <ShieldCheck size={16} className="text-indigo-400" />
//                       <span>{t("Admin")}</span>
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* بەشی بەستەرەکان (Links) */}
//           <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
//             {navLinks.map((item, idx) => {
//               const isActive = location.pathname === item.to;
//               return (
//                 <Link
//                   key={item.to}
//                   to={item.to}
//                   style={{ animationDelay: `${80 + idx * 50}ms` }}
//                   className={`nav-item-animate relative py-1 transition-colors ${
//                     isActive
//                       ? "text-indigo-400 font-semibold"
//                       : "text-slate-300 hover:text-indigo-400"
//                   }`}
//                 >
//                   {item.label}
//                   {isActive && (
//                     <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-indigo-400" />
//                   )}
//                 </Link>
//               );
//             })}
//             {isAdmin && (
//               <div className="flex items-center gap-6 pr-6 border-r border-slate-700">
//                 <Link
//                   className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-xs"
//                   to="/AddData"
//                 >
//                   {t("ADD")}
//                 </Link>
//                 <Link
//                   className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-xs"
//                   to="/EditData"
//                 >
//                   {t("EDIT")}
//                 </Link>
//                 <Link
//                   className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-xs"
//                   to="/DataList"
//                 >
//                   {t("data")}
//                 </Link>
//               </div>
//             )}
//           </nav>

//           {/* 🔹 بەشی هەڵبژاردنی زمان - زۆرباش ڕێککراوە بە z-[100] */}
//           <div className="relative z-50" ref={langMenuRef}>
//             <button
//               type="button"
//               onClick={() => setIsOpen(!isOpen)}
//               className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-700/80 hover:bg-slate-700 text-white text-xs font-medium border border-slate-600 hover:border-slate-500 transition-all duration-200 cursor-pointer"
//             >
//               <Globe size={15} className="text-indigo-400" />
//               <span>{selectedLang.name}</span>
//               <ChevronDown
//                 size={14}
//                 className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
//               />
//             </button>

//             {isOpen && (
//               <ul
//                 dir={isRtl ? "rtl" : "ltr"}
//                 className={`absolute mt-3 w-32 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl py-1.5 z-[100] animate-fade-in ${
//                   isRtl ? "left-0" : "right-0"
//                 }`}
//               >
//                 {LANGUAGES.map((lang) => (
//                   <li
//                     key={lang.code}
//                     className={`px-3.5 py-2 cursor-pointer text-xs transition-colors ${
//                       lang.code === selectedLang.code
//                         ? "bg-indigo-600 text-white font-semibold"
//                         : "text-slate-300 hover:bg-indigo-600/30 hover:text-white"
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

//       {/* مۆدڵی چوونیەژوورەوە */}
//       {showModal && (
//         <div className="fixed inset-0 flex items-center justify-center bg-slate-950/70 backdrop-blur-md z-[999] p-4">
//           <div
//             className="bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 w-80 relative animate-fade-in text-right"
//             dir="rtl"
//           >
//             <button
//               type="button"
//               onClick={() => setShowModal(false)}
//               className="absolute top-4 left-4 text-slate-400 hover:text-red-400 transition-colors bg-slate-800 p-1.5 rounded-xl cursor-pointer"
//             >
//               <X size={16} />
//             </button>

//             <div className="flex flex-col items-center mb-6">
//               <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-2 border border-indigo-500/30">
//                 <Lock size={22} />
//               </div>
//               <h2 className="text-lg font-bold text-white">
//                 چوونەژوورەوەی ئەدەمین
//               </h2>
//               <p className="text-xs text-slate-400 mt-1">
//                 تکایە زانیارییەکان بنووسە
//               </p>
//             </div>

//             <form
//               onSubmit={handleLogin}
//               className="space-y-4"
//               autoComplete="off"
//             >
//               <div>
//                 <label className="block text-xs font-medium text-slate-300 mb-1.5">
//                   ناوی بەکارهێنەر
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Username"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                   autoComplete="off"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-medium text-slate-300 mb-1.5">
//                   وشەی تێپەڕ
//                 </label>
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                   autoComplete="new-password"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 transition-all text-sm mt-2 cursor-pointer"
//               >
//                 چوونەژوورەوە
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Navbar;

import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  User,
  ShieldCheck,
  LogOut,
  ChevronDown,
  Globe,
  Lock,
  X,
} from "lucide-react";
import Logo from "../pages/Logo";

const LANGUAGES = [
  { code: "ku", name: "کوردی" },
  { code: "ar", name: "عربي" },
  { code: "fa", name: "فارسی" },
  { code: "en", name: "English" },
];

const RTL_CODES = new Set(["ku", "ar", "fa", "ckb"]);
const ADMIN_STORAGE_KEY = "is_admin";
const ADMIN_EVENT_NAME = "admin-status-changed";

const readAdminState = () => {
  try {
    return localStorage.getItem(ADMIN_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const langKey = (i18n.language || "ku").split("-")[0].toLowerCase();
  const isRtl = RTL_CODES.has(langKey);

  const [selectedLang, setSelectedLang] = useState(() => {
    return LANGUAGES.find((l) => l.code === langKey) || LANGUAGES[0];
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(readAdminState);
  const [toastMessage, setToastMessage] = useState(null);

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const userMenuRef = useRef(null);
  const langMenuRef = useRef(null);
  const toastTimerRef = useRef(null);

  const setAdminSession = (value) => {
    setIsAdmin(value);
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, value ? "true" : "false");
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(ADMIN_EVENT_NAME));
  };

  useEffect(() => {
    const adminRoutes = ["/AddData", "/EditData", "/DataList"];
    if (!isAdmin && adminRoutes.includes(location.pathname)) {
      navigate("/P404");
    }
  }, [location.pathname, isAdmin, navigate]);

  useEffect(() => {
    const currentLang = (i18n.language || "ku").split("-")[0].toLowerCase();
    if (currentLang !== selectedLang.code) {
      i18n.changeLanguage(selectedLang.code);
    }
    document.documentElement.dir = RTL_CODES.has(selectedLang.code)
      ? "rtl"
      : "ltr";
  }, [selectedLang, i18n]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleSelectLang = (lang) => {
    setSelectedLang(lang);
    setIsOpen(false);
    i18n.changeLanguage(lang.code);
    document.documentElement.dir = RTL_CODES.has(lang.code) ? "rtl" : "ltr";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      showToast("بەخێربێیت ئەدمین!");
      setShowModal(false);
      setAdminSession(true);
      setUsername("");
      setPassword("");
    } else {
      showToast("❌ ناو یان پاسۆرد هەڵەیە!");
    }
  };

  const navLinks = [
    { to: "/", label: t("home") },
    { to: "/Chalaki", label: t("activity") },
    { to: "/ktebxana", label: t("library") },
    { to: "/Blawkrawa", label: t("published") },
  ];

  return (
    <div>
      <style>{`
        * {
          font-family: 'myFont', sans-serif;
        }
        @keyframes navBarIn {
          0% {
            opacity: 0;
            transform: translateY(-14px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes navItemIn {
          0% {
            opacity: 0;
            transform: translateY(-6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fluidStrokeFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .navbar-animate {
          animation: navBarIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .nav-item-animate {
          animation: navItemIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-fade-in {
          animation: fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .nav-fluid-stroke {
          position: relative;
          border-radius: 1rem;
          padding: 1.5px;
          background: linear-gradient(
            120deg,
            rgba(99, 102, 241, 0.65),
            rgba(56, 189, 248, 0.35),
            rgba(168, 85, 247, 0.6),
            rgba(99, 102, 241, 0.25),
            rgba(56, 189, 248, 0.65)
          );
          background-size: 300% 300%;
          animation: fluidStrokeFlow 9s ease-in-out infinite;
          box-shadow: 0 20px 45px -20px rgba(79, 70, 229, 0.38);
        }
        .nav-fluid-stroke::before {
          content: "";
          position: absolute;
          inset: -6px;
          border-radius: 1.35rem;
          background:
            radial-gradient(
              circle at 20% 50%,
              rgba(99, 102, 241, 0.22),
              transparent 55%
            ),
            radial-gradient(
              circle at 80% 50%,
              rgba(56, 189, 248, 0.16),
              transparent 55%
            );
          filter: blur(14px);
          z-index: -1;
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .navbar-animate,
          .nav-item-animate,
          .animate-fade-in,
          .nav-fluid-stroke {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* Toast Message */}
      {toastMessage && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-2xl shadow-2xl z-[9999] animate-bounce text-sm border border-slate-700 flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      <Logo />

      {/* 🔹 زۆر گرنگە: z-40 دانراوە تا هەموو ناڤباڕەکە بکەوێتە سەرووی ئۆبجێکتەکانی ناو لاپەڕەکە */}
      <div className="mt-6 font-myFont flex justify-center px-4 md:px-8 relative z-40">
        <div
          key={langKey}
          className="navbar-animate nav-fluid-stroke max-w-[76%] w-full transition-all duration-300"
        >
          <header className="flex items-center justify-between px-8 py-3 md:py-4 w-full bg-slate-900/92 backdrop-blur-xl rounded-[calc(1rem-1.5px)] relative">
            {/* بەشی پرۆفایل/یوزەر */}
            <div className="relative z-50" ref={userMenuRef}>
              {isAdmin ? (
                <button
                  type="button"
                  onClick={() => {
                    setAdminSession(false);
                    showToast("گەڕایەوە بۆ باری یوزەر");
                    navigate("/");
                  }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold border border-red-500/20 transition-all duration-200 cursor-pointer"
                >
                  <LogOut size={15} />
                  <span>دەرچوون</span>
                </button>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800/90 hover:bg-indigo-600 text-white border border-slate-700 hover:border-indigo-500 transition-all duration-200 shadow-sm cursor-pointer"
                  >
                    <User size={20} />
                  </button>

                  {showUserMenu && (
                    <div
                      dir={isRtl ? "rtl" : "ltr"}
                      className={`absolute mt-3 w-44 bg-slate-900 border border-slate-700 shadow-2xl rounded-2xl p-1.5 z-[100] animate-fade-in ${
                        isRtl ? "right-0 text-right" : "left-0 text-left"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setShowUserMenu(false);
                          showToast("بەخێربێیت یوزەر!");
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-indigo-600/30 transition-all cursor-pointer"
                      >
                        <User size={16} className="text-indigo-400" />
                        <span>{t("User")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowUserMenu(false);
                          setShowModal(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-indigo-600/30 transition-all cursor-pointer"
                      >
                        <ShieldCheck size={16} className="text-indigo-400" />
                        <span>{t("Admin")}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* بەشی بەستەرەکان (Links) */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              {navLinks.map((item, idx) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    style={{ animationDelay: `${80 + idx * 50}ms` }}
                    className={`nav-item-animate relative py-1 transition-colors ${
                      isActive
                        ? "text-indigo-400 font-semibold"
                        : "text-slate-300 hover:text-indigo-400"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-indigo-400" />
                    )}
                  </Link>
                );
              })}
              {isAdmin && (
                <div className="flex items-center gap-6 pr-6 border-r border-slate-700">
                  <Link
                    className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-xs"
                    to="/AddData"
                  >
                    {t("ADD")}
                  </Link>
                  <Link
                    className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-xs"
                    to="/EditData"
                  >
                    {t("EDIT")}
                  </Link>
                  <Link
                    className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-xs"
                    to="/DataList"
                  >
                    {t("data")}
                  </Link>
                </div>
              )}
            </nav>

            {/* 🔹 بەشی هەڵبژاردنی زمان - زۆرباش ڕێککراوە بە z-[100] */}
            <div className="relative z-50" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 hover:border-slate-500 transition-all duration-200 cursor-pointer"
              >
                <Globe size={15} className="text-indigo-400" />
                <span>{selectedLang.name}</span>
                <ChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isOpen && (
                <ul
                  dir={isRtl ? "rtl" : "ltr"}
                  className={`absolute mt-3 w-32 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl py-1.5 z-[100] animate-fade-in ${
                    isRtl ? "left-0" : "right-0"
                  }`}
                >
                  {LANGUAGES.map((lang) => (
                    <li
                      key={lang.code}
                      className={`px-3.5 py-2 cursor-pointer text-xs transition-colors ${
                        lang.code === selectedLang.code
                          ? "bg-indigo-600 text-white font-semibold"
                          : "text-slate-300 hover:bg-indigo-600/30 hover:text-white"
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
      </div>

      {/* مۆدڵی چوونیەژوورەوە */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-950/70 backdrop-blur-md z-[999] p-4">
          <div
            className="bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 w-80 relative animate-fade-in text-right"
            dir="rtl"
          >
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute top-4 left-4 text-slate-400 hover:text-red-400 transition-colors bg-slate-800 p-1.5 rounded-xl cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-2 border border-indigo-500/30">
                <Lock size={22} />
              </div>
              <h2 className="text-lg font-bold text-white">
                چوونەژوورەوەی ئەدەمین
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                تکایە زانیارییەکان بنووسە
              </p>
            </div>

            <form
              onSubmit={handleLogin}
              className="space-y-4"
              autoComplete="off"
            >
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  ناوی بەکارهێنەر
                </label>
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  autoComplete="off"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  وشەی تێپەڕ
                </label>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  autoComplete="new-password"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 transition-all text-sm mt-2 cursor-pointer"
              >
                چوونەژوورەوە
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;