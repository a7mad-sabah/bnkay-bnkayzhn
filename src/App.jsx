// // import React from "react";
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import Navbar from "./components/Navbar";
// // import Home from "./pages/Home";
// // import Bash from "./pages/Bash";
// // import Darbara from "./pages/Darbara";
// // import P404 from "./pages/P404";
// // import Footer from "./pages/Footer";
// // import Doc from "./pages/Doc";
// // import Section from "./pages/Section";
// // import Sectionn from "./pages/Sectionn";
// // import Sectionnn from "./pages/Sectionnn";
// // import Secti from "./pages/Secti";
// // import Chalaki from "./pages/Chalaki";
// // import Paiwandi from "./pages/Paiwandi";
// // import Ktebxana from "./pages/ktebxana";
// // import Amar from "./pages/Amar";
// // import Blawkrawa from "./pages/Blawkrawa";
// // import Photos from "./pages/Photos";
// // import Manuscripts from "./pages/Manuscripts";
// // import Books from "./pages/Books";
// // import Files from "./pages/Files";
// // import Paragraphs from "./pages/Paragraphs";
// // import Newspapers from "./pages/Newspapers";
// // import Letters from "./pages/Letters";
// // import Magazines from "./pages/Magazines";
// // import Journals from "./pages/Journals";
// // import AddData from "./pages/AddData";
// // import Details from "./pages/Details";
// // import ChalakiDetails from "./pages/ChalakiDetails";
// // import Serch from "./pages/Serch";
// // import FieldPage from "../src/pages/FieldPage";
// // import DetailsPage from "./pages/DetailsPage";
// // import EditData from "./pages/EditData";
// // import { Maximize, LogOut } from "lucide-react";

// // const App = () => {
// //   // فەنکشنی گەورەکردن و بچووککردنەوەی شاشە (Fullscreen)
// //   const toggleFullscreen = () => {
// //     if (!document.fullscreenElement) {
// //       document.documentElement.requestFullscreen().catch((err) => {
// //         alert(`Error attempting to enable fullscreen: ${err.message}`);
// //       });
// //     } else {
// //       if (document.exitFullscreen) {
// //         document.exitFullscreen();
// //       }
// //     }
// //   };

// //   // فەنکشنی چوونەدەرەوە
// //   const handleExit = () => {
// //     window.close();
// //   };

// //   return (
// //     <div className="font-myFont flex flex-col min-h-screen w-full m-0 p-0 overflow-x-hidden relative">
// //       <BrowserRouter>
// //         <Navbar />

// //         <main className="flex-grow w-full">
// //           <Routes>
// //             <Route path="/" element={<Home />} />
// //             <Route path="/bash" element={<Bash />} />
// //             <Route path="/Darbara" element={<Darbara />} />
// //             <Route path="/Doc" element={<Doc />} />
// //             <Route path="/Section" element={<Section />} />
// //             <Route path="/Sectionn" element={<Sectionn />} />
// //             <Route path="/Sectionnn" element={<Sectionnn />} />
// //             <Route path="/Secti" element={<Secti />} />
// //             <Route path="/Chalaki" element={<Chalaki />} />
// //             <Route path="/Paiwandi" element={<Paiwandi />} />
// //             <Route path="/Ktebxana" element={<Ktebxana />} />
// //             <Route path="/Amar" element={<Amar />} />
// //             <Route path="/Blawkrawa" element={<Blawkrawa />} />
// //             <Route path="/Photos" element={<Photos />} />
// //             <Route path="/Manuscripts" element={<Manuscripts />} />
// //             <Route path="/Books" element={<Books />} />
// //             <Route path="/Files" element={<Files />} />
// //             <Route path="/Paragraphs" element={<Paragraphs />} />
// //             <Route path="/Newspapers" element={<Newspapers />} />
// //             <Route path="/EditData" element={<EditData />} />
// //             <Route path="/Letters" element={<Letters />} />
// //             <Route path="/Magazines" element={<Magazines />} />
// //             <Route path="/Journals" element={<Journals />} />
// //             <Route path="/AddData" element={<AddData />} />
// //             <Route path="/serch" element={<Serch />} />
// //             <Route path="/details/:type/:id" element={<Details />} />
// //             <Route path="/field/:field/:value" element={<FieldPage />} />
// //             <Route path="/DetailsPage/:type/:id" element={<DetailsPage />} />
// //             <Route path="/chalaki/:id" element={<ChalakiDetails />} />
// //             <Route path="*" element={<P404 />} />
// //           </Routes>
// //         </main>

// //         <Footer />
// //       </BrowserRouter>

// //       {/* دوگمە خێراکانی گۆشەی ڕاستی شاشە */}
// //       <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5">
// //         {/* بەتنی گەورەکردن و بچووککردنەوەی شاشە */}
// //         <button
// //           onClick={toggleFullscreen}
// //           className="p-3 rounded-full bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center border border-slate-700 dark:border-slate-300"
// //           title="گەورەکردن / بچووککردنەوەی شاشە"
// //         >
// //           <Maximize className="h-6 w-6" />
// //         </button>

// //         {/* بەتنی چوونەدەرەوە */}
// //         <button
// //           onClick={handleExit}
// //           className="p-3 rounded-full bg-red-800 text-white hover:bg-red-700 shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center border border-red-500"
// //           title="دەرچوون"
// //         >
// //           <LogOut className="h-6 w-6" />
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;

// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Bash from "./pages/Bash";
// import Darbara from "./pages/Darbara";
// import P404 from "./pages/P404";
// import Footer from "./pages/Footer";
// import Doc from "./pages/Doc";
// import Section from "./pages/Section";
// import Sectionn from "./pages/Sectionn";
// import Sectionnn from "./pages/Sectionnn";
// import Secti from "./pages/Secti";
// import Chalaki from "./pages/Chalaki";
// import Paiwandi from "./pages/Paiwandi";
// import Ktebxana from "./pages/ktebxana";
// import Amar from "./pages/Amar";
// import Blawkrawa from "./pages/Blawkrawa";
// import Photos from "./pages/Photos";
// import Manuscripts from "./pages/Manuscripts";
// import Books from "./pages/Books";
// import Files from "./pages/Files";
// import Paragraphs from "./pages/Paragraphs";
// import Newspapers from "./pages/Newspapers";
// import Letters from "./pages/Letters";
// import Magazines from "./pages/Magazines";
// import Journals from "./pages/Journals";
// import AddData from "./pages/AddData";
// import Details from "./pages/Details";
// import ChalakiDetails from "./pages/ChalakiDetails";
// import Serch from "./pages/Serch";
// import FieldPage from "../src/pages/FieldPage";
// import DetailsPage from "./pages/DetailsPage";
// import EditData from "./pages/EditData";
// import { Maximize, LogOut } from "lucide-react";

// const App = () => {
//   // فەنکشنی گەورەکردن و بچووککردنەوەی شاشە (Fullscreen)
//   const toggleFullscreen = () => {
//     if (!document.fullscreenElement) {
//       document.documentElement.requestFullscreen().catch((err) => {
//         alert(`Error attempting to enable fullscreen: ${err.message}`);
//       });
//     } else {
//       if (document.exitFullscreen) {
//         document.exitFullscreen();
//       }
//     }
//   };

//   // فەنکشنی چوونەدەرەوە
//   const handleExit = () => {
//     window.close();
//   };

//   return (
//     <div className="font-myFont flex flex-col min-h-screen w-full m-0 p-0 overflow-x-hidden relative bg-slate-900 text-slate-100 selection:bg-indigo-500 selection:text-white">
//       <BrowserRouter>
//         <Navbar />

//         <main className="flex-grow w-full">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/bash" element={<Bash />} />
//             <Route path="/Darbara" element={<Darbara />} />
//             <Route path="/Doc" element={<Doc />} />
//             <Route path="/Section" element={<Section />} />
//             <Route path="/Sectionn" element={<Sectionn />} />
//             <Route path="/Sectionnn" element={<Sectionnn />} />
//             <Route path="/Secti" element={<Secti />} />
//             <Route path="/Chalaki" element={<Chalaki />} />
//             <Route path="/Paiwandi" element={<Paiwandi />} />
//             <Route path="/Ktebxana" element={<Ktebxana />} />
//             <Route path="/Amar" element={<Amar />} />
//             <Route path="/Blawkrawa" element={<Blawkrawa />} />
//             <Route path="/Photos" element={<Photos />} />
//             <Route path="/Manuscripts" element={<Manuscripts />} />
//             <Route path="/Books" element={<Books />} />
//             <Route path="/Files" element={<Files />} />
//             <Route path="/Paragraphs" element={<Paragraphs />} />
//             <Route path="/Newspapers" element={<Newspapers />} />
//             <Route path="/EditData" element={<EditData />} />
//             <Route path="/Letters" element={<Letters />} />
//             <Route path="/Magazines" element={<Magazines />} />
//             <Route path="/Journals" element={<Journals />} />
//             <Route path="/AddData" element={<AddData />} />
//             <Route path="/serch" element={<Serch />} />
//             <Route path="/details/:type/:id" element={<Details />} />
//             <Route path="/field/:field/:value" element={<FieldPage />} />
//             <Route path="/DetailsPage/:type/:id" element={<DetailsPage />} />
//             <Route path="/chalaki/:id" element={<ChalakiDetails />} />
//             <Route path="*" element={<P404 />} />
//           </Routes>
//         </main>

//         <Footer />
//       </BrowserRouter>

//       {/* 🔹 دوگمە خێراکانی گۆشەی ڕاستی شاشە (بە دیزاینی مۆدێرن و Glassmorphism) */}
//       <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
//         {/* بەتنی گەورەکردن و بچووککردنەوەی شاشە */}
//         <button
//           onClick={toggleFullscreen}
//           className="p-3.5 rounded-2xl bg-slate-800/80 hover:bg-indigo-600 backdrop-blur-xl text-slate-200 hover:text-white shadow-xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-slate-700/80 hover:border-indigo-500 group"
//           title="گەورەکردن / بچووککردنەوەی شاشە"
//         >
//           <Maximize className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
//         </button>

//         {/* بەتنی چوونەدەرەوە */}
//         <button
//           onClick={handleExit}
//           className="p-3.5 rounded-2xl bg-rose-950/80 hover:bg-rose-600 backdrop-blur-xl text-rose-300 hover:text-white shadow-xl hover:shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-rose-900/80 hover:border-rose-500 group"
//           title="دەرچوون"
//         >
//           <LogOut className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Darbara from "./pages/Darbara";
import P404 from "./pages/P404";
import Footer from "./pages/Footer";
import Chalaki from "./pages/Chalaki";
import Paiwandi from "./pages/Paiwandi";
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
import { Maximize, LogOut } from "lucide-react";
import DataList from "./pages/DataList"; // 🔹 زیادکردنی فایلی داتاکان
const App = () => {
  // قەدەغەکردنی کلیکی ڕاست، کۆپی و ديباگ کردن
  useEffect(() => {
    // ڕێگری لە کلیکی ڕاست
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    // ڕێگری لە کۆپی، بڕین و پەیست
    const handleCopyCutPaste = (e) => {
      e.preventDefault();
    };

    // ڕێگری لە کلیلەکانی F12 و Ctrl+Shift+I / Ctrl+U بۆ کردنەوەی Source Code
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

    // لابردنی listenerکان لە کاتی لابردنی کامپۆنێنتەکە
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyCutPaste);
      document.removeEventListener("cut", handleCopyCutPaste);
      document.removeEventListener("paste", handleCopyCutPaste);
      document.removeEventListener("keydown", handleKeyDown);
    };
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

  return (
    // زیادکردنی کلاسەکانی select-none بۆ ئەوەی تێکست دیار نەکرێت (Highlight نەبێت)
    <div className="font-myFont flex flex-col min-h-screen w-full m-0 p-0 overflow-x-hidden relative bg-slate-900 text-slate-100 select-none">
      <BrowserRouter>
        <Navbar />

        <main className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Darbara" element={<Darbara />} />
            <Route path="/Chalaki" element={<Chalaki />} />
            <Route path="/Paiwandi" element={<Paiwandi />} />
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
            <Route path="/DataList" element={<DataList />} />{" "}
            {/* 🔹 ڕووتەی پەیجی داتاکان */}
            <Route path="*" element={<P404 />} />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>

      {/* 🔹 دوگمە خێراکانی گۆشەی ڕاستی شاشە (بە دیزاینی مۆدێرن و Glassmorphism) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* بەتنی گەورەکردن و بچووککردنەوەی شاشە */}
        <button
          onClick={toggleFullscreen}
          className="p-3.5 rounded-2xl bg-slate-800/80 hover:bg-indigo-600 backdrop-blur-xl text-slate-200 hover:text-white shadow-xl hover:shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-slate-700/80 hover:border-indigo-500 group"
          title="گەورەکردن / بچووککردنەوەی شاشە"
        >
          <Maximize className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
        </button>

        {/* بەتنی چوونەدەرەوە */}
        <button
          onClick={handleExit}
          className="p-3.5 rounded-2xl bg-rose-950/80 hover:bg-rose-600 backdrop-blur-xl text-rose-300 hover:text-white shadow-xl hover:shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-rose-900/80 hover:border-rose-500 group"
          title="دەرچوون"
        >
          <LogOut className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};

export default App;


















// import React, { useEffect } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import Bash from "./pages/Bash";
// import Darbara from "./pages/Darbara";
// import P404 from "./pages/P404";
// import Footer from "./pages/Footer";
// import Doc from "./pages/Doc";
// import Section from "./pages/Section";
// import Sectionn from "./pages/Sectionn";
// import Sectionnn from "./pages/Sectionnn";
// import Secti from "./pages/Secti";
// import Chalaki from "./pages/Chalaki";
// import Paiwandi from "./pages/Paiwandi";
// import Ktebxana from "./pages/ktebxana";
// import Amar from "./pages/Amar";
// import Blawkrawa from "./pages/Blawkrawa";
// import Photos from "./pages/Photos";
// import Manuscripts from "./pages/Manuscripts";
// import Books from "./pages/Books";
// import Files from "./pages/Files";
// import Paragraphs from "./pages/Paragraphs";
// import Newspapers from "./pages/Newspapers";
// import Letters from "./pages/Letters";
// import Magazines from "./pages/Magazines";
// import Journals from "./pages/Journals";
// import AddData from "./pages/AddData";
// import Details from "./pages/Details";
// import ChalakiDetails from "./pages/ChalakiDetails";
// import Serch from "./pages/Serch";
// import FieldPage from "../src/pages/FieldPage";
// import DetailsPage from "./pages/DetailsPage";
// import EditData from "./pages/EditData";
// import { Maximize, LogOut } from "lucide-react";

// const App = () => {
//   // قەدەغەکردنی کلیکی ڕاست، کۆپی و ديباگ کردن + ناچارکردنی شاشە بە Fullscreen
//   useEffect(() => {
//     // داوای Fullscreen دەکات یەکسەر دوای کردنەوەی ئەپەکە
//     const enableFullscreen = () => {
//       if (!document.fullscreenElement) {
//         document.documentElement.requestFullscreen().catch((err) => {
//           console.log(`Fullscreen error: ${err.message}`);
//         });
//       }
//     };

//     // ڕێگری لە دەرچوون لە Fullscreen بە دوگمەی ESC (ئەگەر سەکۆکان ڕێگەی پێبدەن)
//     const handleFullscreenChange = () => {
//       if (!document.fullscreenElement) {
//         // ئەگەر بە هەر هۆکارێک شاشەکە بچووک بووەوە، ڕاستەوخۆ دەیگەڕێنینەوە سەر Fullscreen
//         // مەگەر لە کاتی چوونەدەرەوەی ڕاستەقینەدا نەبێت
//         enableFullscreen();
//       }
//     };

//     // یەکەمجار کە ئەپەکە دەکرێتەوە (پێویستی بە یەک کلیکە لەسەر پەڕە لەلایەن بەکارهێنەرەوە بەپێی سیاسەتی وێبگەڕ)
//     const handleFirstClick = () => {
//       enableFullscreen();
//       window.removeEventListener("click", handleFirstClick);
//     };

//     window.addEventListener("click", handleFirstClick);
//     document.addEventListener("fullscreenchange", handleFullscreenChange);

//     const handleContextMenu = (e) => e.preventDefault();
//     const handleCopyCutPaste = (e) => e.preventDefault();

//     const handleKeyDown = (e) => {
//       if (
//         e.key === "F12" ||
//         (e.ctrlKey &&
//           e.shiftKey &&
//           (e.key === "I" || e.key === "J" || e.key === "C")) ||
//         (e.ctrlKey && e.key === "U") ||
//         e.key === "Escape" // ڕێگری لە کلیلێ ESC بۆ ئەوەی لە Fullscreen نەچێتە دەرەوە
//       ) {
//         e.preventDefault();
//       }
//     };

//     document.addEventListener("contextmenu", handleContextMenu);
//     document.addEventListener("copy", handleCopyCutPaste);
//     document.addEventListener("cut", handleCopyCutPaste);
//     document.addEventListener("paste", handleCopyCutPaste);
//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("click", handleFirstClick);
//       document.removeEventListener("fullscreenchange", handleFullscreenChange);
//       document.removeEventListener("contextmenu", handleContextMenu);
//       document.removeEventListener("copy", handleCopyCutPaste);
//       document.removeEventListener("cut", handleCopyCutPaste);
//       document.removeEventListener("paste", handleCopyCutPaste);
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, []);

//   // فەنکشنی چوونەدەرەوە (تاکە ڕێگا بۆ دەرچوون لە Fullscreen و داخستنی پەنجەرە)
//   const handleExit = () => {
//     // لێرەدا دەتوانین Fullscreen لابەین پێش داخستن یان داخستنی ڕاستەوخۆ
//     if (document.fullscreenElement) {
//       document.exitFullscreen().catch(() => {});
//     }
//     window.close();
//   };

//   return (
//     <div className="font-myFont flex flex-col min-h-screen w-full m-0 p-0 overflow-x-hidden relative bg-slate-900 text-slate-100 select-none">
//       <BrowserRouter>
//         <Navbar />

//         <main className="flex-grow w-full">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/bash" element={<Bash />} />
//             <Route path="/Darbara" element={<Darbara />} />
//             <Route path="/Doc" element={<Doc />} />
//             <Route path="/Section" element={<Section />} />
//             <Route path="/Sectionn" element={<Sectionn />} />
//             <Route path="/Sectionnn" element={<Sectionnn />} />
//             <Route path="/Secti" element={<Secti />} />
//             <Route path="/Chalaki" element={<Chalaki />} />
//             <Route path="/Paiwandi" element={<Paiwandi />} />
//             <Route path="/Ktebxana" element={<Ktebxana />} />
//             <Route path="/Amar" element={<Amar />} />
//             <Route path="/Blawkrawa" element={<Blawkrawa />} />
//             <Route path="/Photos" element={<Photos />} />
//             <Route path="/Manuscripts" element={<Manuscripts />} />
//             <Route path="/Books" element={<Books />} />
//             <Route path="/Files" element={<Files />} />
//             <Route path="/Paragraphs" element={<Paragraphs />} />
//             <Route path="/Newspapers" element={<Newspapers />} />
//             <Route path="/EditData" element={<EditData />} />
//             <Route path="/Letters" element={<Letters />} />
//             <Route path="/Magazines" element={<Magazines />} />
//             <Route path="/Journals" element={<Journals />} />
//             <Route path="/AddData" element={<AddData />} />
//             <Route path="/serch" element={<Serch />} />
//             <Route path="/details/:type/:id" element={<Details />} />
//             <Route path="/field/:field/:value" element={<FieldPage />} />
//             <Route path="/DetailsPage/:type/:id" element={<DetailsPage />} />
//             <Route path="/chalaki/:id" element={<ChalakiDetails />} />
//             <Route path="*" element={<P404 />} />
//           </Routes>
//         </main>

//         <Footer />
//       </BrowserRouter>

//       {/* 🔹 دوگمەی چوونەدەرەوە تەنها لە گۆشەی ڕاست */}
//       <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
//         {/* بەتنی چوونەدەرەوە */}
//         <button
//           onClick={handleExit}
//           className="p-3.5 rounded-2xl bg-rose-950/80 hover:bg-rose-600 backdrop-blur-xl text-rose-300 hover:text-white shadow-xl hover:shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-rose-900/80 hover:border-rose-500 group"
//           title="دەرچوون"
//         >
//           <LogOut className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default App;