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
        : "rtl";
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
      alert(" بەخێربێیت ئەدمین!");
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
      <div className="mt-6 font-myFont flex justify-center">
        <header className="flex items-center justify-between px-6 py-3 md:py-4 shadow shadow-indigo-200 max-w-6xl mx-auto w-full bg-gray-700 rounded-xl relative">
          {/* ---- Left: User Icon ---- */}
          <div className="relative">
            {isAdmin ? (
              <button
                onClick={() => {
                  setIsAdmin(false);
                  alert("🔄 گەڕایەوە بۆ باری یوزەر");
                  navigate("/");
                }}
                className="cursor-pointer hover:text-indigo-600 relative text-white"
              >
                دەرچوون
              </button>
            ) : (
              <div
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="cursor-pointer hover:text-indigo-600 relative"
              >
                <User size={26} className="text-white" />
                {showUserMenu && (
                  <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-md w-32 border border-gray-200 z-50">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        alert("👤 بەخێربێیت یوزەر!");
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      {t("User")}{" "}
                    </button>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        setShowModal(true);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100"
                    >
                      {t("Admin")}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ---- Center: Navigation ---- */}
          <nav className="flex items-center gap-6 text-gray-900 text-sm font-normal">
            {isAdmin && (
              <>
                <Link
                  className="hover:text-indigo-600 text-white "
                  to="/EditData"
                >
                  {t("EDIT")}{" "}
                  {/* دەتوانی لە فایلە ترانسلەیتەکانت کلیلێکی "EDIT" زیاد بکەیت */}
                </Link>
                <Link
                  className="hover:text-indigo-600 text-white"
                  to="/AddData"
                >
                  {t("ADD")}
                </Link>
                {/* تابێکی نوێ بۆ چاکسازی */}
              </>
            )}

            <Link className="hover:text-indigo-600 text-white " to="/Blawkrawa">
              {t("published")}
            </Link>
            <Link className="hover:text-indigo-600 text-white" to="/ktebxana">
              {t("library")}
            </Link>
            <Link className="hover:text-indigo-600 text-white" to="/Chalaki">
              {t("activity")}
            </Link>
            <Link
              className="hover:text-indigo-600 font-myFont text-white"
              to="/"
            >
              {t("home")}
            </Link>
          </nav>

          {/* ---- Right: Language ---- */}
          <div className="relative text-sm  ">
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


