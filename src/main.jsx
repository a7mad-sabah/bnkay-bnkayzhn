import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./i18n"; // 🔥 بەم شێوەیە




createRoot(document.getElementById('root')).render(
  <StrictMode >
    <App />
  </StrictMode>,
)




// import React, { StrictMode, useEffect } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import "./i18n"; // 🌍 وەرگێڕان

// // 🛡️ پاراستنی گشتی
// function ProtectedApp() {
//   useEffect(() => {
//     // 1️⃣ ڕاگرتنی کلیکی ڕاست
//     const disableRightClick = (e) => e.preventDefault();
//     document.addEventListener("contextmenu", disableRightClick);

//     // 2️⃣ ڕاگرتنی Copy, Paste, Cut
//     const blockKeys = (e) => {
//       if (e.ctrlKey && ["c", "v", "x", "u"].includes(e.key.toLowerCase())) {
//         e.preventDefault();
//       }
//     };
//     document.addEventListener("keydown", blockKeys);

//     // 3️⃣ ڕاگرتنی F12 و Inspect
//     const disableInspect = (e) => {
//       if (
//         e.key === "F12" ||
//         (e.ctrlKey &&
//           e.shiftKey &&
//           ["i", "j", "c"].includes(e.key.toLowerCase()))
//       ) {
//         e.preventDefault();
//       }
//     };
//     document.addEventListener("keydown", disableInspect);

//     // 4️⃣ ڕاگرتنی Screenshot بەشێوەی سادە
//     const stopScreenshot = () => {
//       document.body.style.display = "none";
//       setTimeout(() => {
//         document.body.style.display = "block";
//       }, 1);
//     };
//     window.addEventListener("keyup", (e) => {
//       if (e.key === "PrintScreen") {
//         stopScreenshot();
//         alert("🚫 سکرین شۆت ڕێگەپێنەدراوە!");
//       }
//     });

//     // 🧹 پاککردنەوەی event‌ەکان لە کاتی unmount
//     return () => {
//       document.removeEventListener("contextmenu", disableRightClick);
//       document.removeEventListener("keydown", blockKeys);
//       document.removeEventListener("keydown", disableInspect);
//       window.removeEventListener("keyup", stopScreenshot);
//     };
//   }, []);

//   return <App />;
// }

// // ⚙️ دامەزراندنی روتی سەرەکی
// const root = createRoot(document.getElementById("root"));
// root.render(
//   <StrictMode>
//     <ProtectedApp />
//   </StrictMode>
// );
