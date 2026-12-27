import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import P404 from "./pages/P404";
import Chalaki from "./pages/Chalaki";
import Ktebxana from "./pages/ktebxana";
import Amar from "./pages/Amar";
import Blawkrawa from "./pages/Blawkrawa";
import AddData from "./pages/AddData";
import Details from "./pages/Details";
import ChalakiDetails from "./pages/ChalakiDetails";
import Serch from "./pages/Serch";
import FieldPage from "../src/pages/FieldPage";
import DetailsPage from "./pages/DetailsPage";
import EditData from "./pages/EditData";
import { Maximize, LogOut, ArrowUp } from "lucide-react";
import DataList from "./pages/DataList";

const ADMIN_STORAGE_KEY = "is_admin";
const ADMIN_EVENT_NAME = "admin-status-changed";

const readAdminState = () => {
  try {
    return localStorage.getItem(ADMIN_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

const App = () => {
  const { t } = useTranslation();
  const [isAdmin, setIsAdmin] = useState(readAdminState);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scrollContainerRef = useRef(null);

  // هاوئاهەنگکردنی باری ئەدمین لەگەڵ Navbar لە ڕێگەی localStorage و event
  useEffect(() => {
    const syncAdminState = () => {
      setIsAdmin(readAdminState());
    };

    window.addEventListener("storage", syncAdminState);
    window.addEventListener(ADMIN_EVENT_NAME, syncAdminState);

    return () => {
      window.removeEventListener("storage", syncAdminState);
      window.removeEventListener(ADMIN_EVENT_NAME, syncAdminState);
    };
  }, []);

  // قەدەغەکردنی کلیکی ڕاست، کۆپی و دیباگ تەنها لە باری نا-ئەدمیندا
  useEffect(() => {
    if (isAdmin) return;

    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    const handleCopyCutPaste = (e) => {
      e.preventDefault();
    };

    const handleKeyDown = (e) => {
      if (
        e.key === "F12" ||
        (e.ctrlKey &&
          e.shiftKey &&
          (e.key === "I" || e.key === "J" || e.key === "C")) ||
        (e.ctrlKey && e.key === "U")
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyCutPaste);
    document.addEventListener("cut", handleCopyCutPaste);
    document.addEventListener("paste", handleCopyCutPaste);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyCutPaste);
      document.removeEventListener("cut", handleCopyCutPaste);
      document.removeEventListener("paste", handleCopyCutPaste);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAdmin]);

  // چاودێری سکڕۆڵی ناو کۆنتێنەرە دیاریکراوەکە
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setShowScrollTop(container.scrollTop > 300);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // سیستەمی باکەپی خۆکار هەر ١٢ سەعات جارێک لە کاتی کراوەبوونی سیستەمەکەدا
  useEffect(() => {
    const runAutoBackup = async () => {
      try {
        const lastBackupTime = Number(
          localStorage.getItem("last_backup_time") || 0,
        );
        const currentTime = Date.now();
        const twelveHours = 12 * 60 * 60 * 1000;

        if (!lastBackupTime || currentTime - lastBackupTime >= twelveHours) {
          const response = await fetch(
            "http://localhost/binkai-zhin/my-project/backend/backup.php",
          );
          const data = await response.json();

          if (data.status === "success") {
            console.log("Backup completed:", data.message);
            localStorage.setItem("last_backup_time", String(currentTime));
          } else {
            console.warn("Backup failed:", data.message);
          }
        }
      } catch (error) {
        console.error("Auto backup error:", error);
      }
    };

    runAutoBackup();

    const interval = setInterval(runAutoBackup, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // فەنکشنی گەورەکردن و بچووککردنەوەی شاشە (Fullscreen)
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        alert(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // فەنکشنی چوونەدەرەوە
  const handleExit = () => {
    window.close();
  };

  // گەڕانەوە بۆ سەرەوەی کۆنتێنەری سکڕۆڵ بە نەرمی
  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className={`font-myFont flex flex-col h-screen w-full m-0 p-0 overflow-hidden relative bg-slate-900 text-slate-100 ${
        isAdmin ? "select-text" : "select-none"
      }`}
    >
      <BrowserRouter>
        <Navbar />

        <main
          ref={scrollContainerRef}
          className="flex-1 w-full overflow-y-auto overflow-x-hidden"
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Chalaki" element={<Chalaki />} />
            <Route path="/Ktebxana" element={<Ktebxana />} />
            <Route path="/Amar" element={<Amar />} />
            <Route path="/Blawkrawa" element={<Blawkrawa />} />
            <Route path="/EditData" element={<EditData />} />
            <Route path="/AddData" element={<AddData />} />
            <Route path="/serch" element={<Serch />} />
            <Route path="/details/:type/:id" element={<Details />} />
            <Route path="/field/:field/:value" element={<FieldPage />} />
            <Route path="/DetailsPage/:type/:id" element={<DetailsPage />} />
            <Route path="/chalaki/:id" element={<ChalakiDetails />} />
            <Route path="/DataList" element={<DataList />} />
            <Route path="*" element={<P404 />} />
          </Routes>
        </main>
      </BrowserRouter>

      {/* بەتنی چوونە سەرەوە لە گۆشەی خوارەوەی لای چەپ */}
      {showScrollTop && (
        <div className="fixed bottom-6 left-6 z-50">
          <button
            type="button"
            onClick={scrollToTop}
            className="p-3.5 rounded-2xl bg-slate-800/80 hover:bg-indigo-600 backdrop-blur-xl text-slate-200 hover:text-white shadow-xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-slate-700/80 hover:border-indigo-500 group cursor-pointer"
            title={t("scrollToTop", "گەڕانەوە بۆ سەرەوە")}
            aria-label={t("scrollToTop", "گەڕانەوە بۆ سەرەوە")}
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      )}

      {/* دوگمە خێراکانی گۆشەی ڕاستی شاشە */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <button
          type="button"
          onClick={toggleFullscreen}
          className="p-3.5 rounded-2xl bg-slate-800/80 hover:bg-indigo-600 backdrop-blur-xl text-slate-200 hover:text-white shadow-xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-slate-700/80 hover:border-indigo-500 group cursor-pointer"
          title={t("toggleFullscreen", "گەورەکردن / بچووککردنەوەی شاشە")}
        >
          <Maximize className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
        </button>

        <button
          type="button"
          onClick={handleExit}
          className="p-3.5 rounded-2xl bg-rose-950/80 hover:bg-rose-600 backdrop-blur-xl text-rose-300 hover:text-white shadow-xl hover:shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-rose-900/80 hover:border-rose-500 group cursor-pointer"
          title={t("exit", "دەرچوون")}
        >
          <LogOut className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};

export default App;
