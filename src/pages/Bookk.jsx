// import React, { useState, useEffect, useRef, useCallback } from "react";
// import {
//   X,
//   ZoomIn,
//   ZoomOut,
//   ChevronLeft,
//   ChevronRight,
//   RotateCcw,
//   Printer,
// } from "lucide-react";

// const Bookk = ({ images = [], loading }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [open, setOpen] = useState(false);
//   const [scale, setScale] = useState(1);
//   const [rotation, setRotation] = useState(0);
//   const [failedUrls, setFailedUrls] = useState({});

//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [dragging, setDragging] = useState(false);
//   const [start, setStart] = useState({ x: 0, y: 0 });

//   const stageRef = useRef(null);
//   const printFrameRef = useRef(null);

//   useEffect(() => {
//     setActiveIndex(0);
//     setFailedUrls({});
//   }, [images]);

//   const safeIndex =
//     images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;

//   const clampPosition = useCallback((nextX, nextY, currentScale) => {
//     if (currentScale <= 1 || !stageRef.current) {
//       return { x: 0, y: 0 };
//     }

//     const rect = stageRef.current.getBoundingClientRect();
//     const maxOffsetX = Math.max(0, ((currentScale - 1) * rect.width) / 2);
//     const maxOffsetY = Math.max(0, ((currentScale - 1) * rect.height) / 2);

//     return {
//       x: Math.min(maxOffsetX, Math.max(-maxOffsetX, nextX)),
//       y: Math.min(maxOffsetY, Math.max(-maxOffsetY, nextY)),
//     };
//   }, []);

//   /* ⛔ Disable Right Click (Global) */
//   useEffect(() => {
//     const blockContext = (e) => e.preventDefault();
//     document.addEventListener("contextmenu", blockContext);
//     return () => document.removeEventListener("contextmenu", blockContext);
//   }, []);

//   /* ⛔ Disable Ctrl + S / U / P */
//   useEffect(() => {
//     const blockKeys = (e) => {
//       if (
//         (e.ctrlKey || e.metaKey) &&
//         ["s", "u", "p"].includes(e.key.toLowerCase())
//       ) {
//         e.preventDefault();
//         e.stopPropagation();
//       }
//     };
//     document.addEventListener("keydown", blockKeys);
//     return () => document.removeEventListener("keydown", blockKeys);
//   }, []);

//   /* ⌨ Keyboard navigation */
//   useEffect(() => {
//     if (!open || !images.length) return;

//     const handleKey = (e) => {
//       if (e.key === "ArrowRight")
//         setActiveIndex((i) => (i + 1) % images.length);
//       if (e.key === "ArrowLeft")
//         setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
//       if (e.key === "Escape") setOpen(false);
//     };

//     window.addEventListener("keydown", handleKey);
//     return () => window.removeEventListener("keydown", handleKey);
//   }, [open, images.length]);

//   useEffect(() => {
//     setScale(1);
//     setRotation(0);
//     setPosition({ x: 0, y: 0 });
//     setDragging(false);
//   }, [safeIndex, open]);

//   useEffect(() => {
//     setPosition((prev) => clampPosition(prev.x, prev.y, scale));
//   }, [scale, clampPosition]);

//   const canPan = scale > 1;

//   const handleMouseDown = (e) => {
//     if (!canPan) return;
//     setDragging(true);
//     setStart({
//       x: e.clientX - position.x,
//       y: e.clientY - position.y,
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (!dragging) return;
//     const rawX = e.clientX - start.x;
//     const rawY = e.clientY - start.y;
//     setPosition(clampPosition(rawX, rawY, scale));
//   };

//   const handleMouseUp = () => setDragging(false);

//   const handleZoomIn = () => {
//     setScale((s) => Math.min(Number((s + 0.25).toFixed(2)), 3));
//   };

//   const handleZoomOut = () => {
//     setScale((s) => {
//       const next = Math.max(Number((s - 0.25).toFixed(2)), 1);
//       if (next === 1) {
//         setPosition({ x: 0, y: 0 });
//       }
//       return next;
//     });
//   };

//   const handleImageError = (url) => {
//     if (!url) return;
//     setFailedUrls((prev) => ({ ...prev, [url]: true }));
//   };

//   /* 🖨 Print ALL images (each image on its own page) */
//   const handlePrint = () => {
//     const iframe = printFrameRef.current;
//     const doc = iframe?.contentWindow?.document;
//     if (!doc) return;

//     doc.open();
//     doc.write(`
//       <html>
//         <head>
//           <style>
//             @media print {
//               body {
//                 margin: 0;
//                 padding: 20px;
//               }
//               .page {
//                 page-break-after: always;
//                 display: flex;
//                 justify-content: center;
//                 align-items: center;
//                 height: 100vh;
//               }
//               img {
//                 max-width: 100%;
//                 max-height: 100%;
//                 object-fit: contain;
//               }
//             }
//           </style>
//         </head>
//         <body>
//           ${images
//             .map(
//               (img) => `
//                 <div class="page">
//                   <img src="${img.url}" />
//                 </div>
//               `,
//             )
//             .join("")}
//         </body>
//       </html>
//     `);
//     doc.close();

//     iframe.contentWindow.focus();
//     iframe.contentWindow.print();
//   };

//   if (loading)
//     return <div className="h-[500px] bg-gray-200 animate-pulse rounded-xl" />;

//   if (!images.length)
//     return <p className="text-center text-gray-500">هیچ فایلێک نیە</p>;

//   const activeImage = images[safeIndex];
//   const isActiveFailed = Boolean(failedUrls[activeImage.url]);

//   return (
//     <div className="select-none">
//       {/* Active Image */}
//       {isActiveFailed ? (
//         <div
//           onClick={() => setOpen(true)}
//           className="w-full h-[550px] flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/60 text-slate-400 text-sm gap-2 cursor-pointer"
//         >
//           <span>وێنەکە نەخوێنرایەوە</span>
//           <span className="text-xs text-slate-500 break-all px-4">
//             {activeImage.url}
//           </span>
//         </div>
//       ) : (
//         <img
//           src={activeImage.url}
//           alt={activeImage.name}
//           draggable={false}
//           onError={() => handleImageError(activeImage.url)}
//           onDragStart={(e) => e.preventDefault()}
//           onContextMenu={(e) => e.preventDefault()}
//           onMouseDown={(e) => e.preventDefault()}
//           className="w-full h-[550px] object-contain rounded-xl cursor-pointer"
//           onClick={() => setOpen(true)}
//           style={{ userSelect: "none" }}
//         />
//       )}

//       {/* Thumbnails */}
//       <div className="flex gap-3 mt-4 overflow-x-auto">
//         {images.map((img, i) => (
//           <div key={i} className="flex flex-col items-center">
//             {failedUrls[img.url] ? (
//               <div
//                 onClick={() => setActiveIndex(i)}
//                 className={`h-28 w-20 flex items-center justify-center text-[10px] text-center text-slate-400 bg-slate-950 rounded cursor-pointer border-2 ${
//                   i === safeIndex ? "border-indigo-500" : "border-slate-800"
//                 }`}
//               >
//                 بێ وێنە
//               </div>
//             ) : (
//               <img
//                 src={img.url}
//                 alt={img.name}
//                 draggable={false}
//                 onError={() => handleImageError(img.url)}
//                 onDragStart={(e) => e.preventDefault()}
//                 onContextMenu={(e) => e.preventDefault()}
//                 onClick={() => setActiveIndex(i)}
//                 className={`h-28 w-20 object-cover rounded cursor-pointer border-2 ${
//                   i === safeIndex ? "border-indigo-500" : "border-transparent"
//                 }`}
//                 style={{ userSelect: "none" }}
//               />
//             )}
//             <span className="text-xs mt-1 text-gray-400">{img.name}</span>
//           </div>
//         ))}
//       </div>

//       {/* Modal */}
//       {open && (
//         <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4 md:p-8">
//           <button
//             type="button"
//             className="absolute top-5 right-5 text-white hover:text-indigo-400 transition-colors cursor-pointer z-20"
//             onClick={() => setOpen(false)}
//           >
//             <X size={32} />
//           </button>

//           <button
//             type="button"
//             className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-indigo-400 transition-colors cursor-pointer z-20"
//             onClick={() =>
//               setActiveIndex(
//                 safeIndex === 0 ? images.length - 1 : safeIndex - 1,
//               )
//             }
//           >
//             <ChevronLeft size={40} />
//           </button>

//           <div
//             ref={stageRef}
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//             onMouseLeave={handleMouseUp}
//             className="relative w-full max-w-5xl h-[74vh] rounded-2xl border border-white/15 bg-black/60 overflow-hidden flex items-center justify-center shadow-2xl"
//             style={{
//               cursor: canPan ? (dragging ? "grabbing" : "grab") : "default",
//             }}
//           >
//             {isActiveFailed ? (
//               <div className="text-center text-slate-300 space-y-2 px-4">
//                 <p className="text-sm font-semibold">
//                   وێنەکە لە سێرڤەرەوە نەگەڕایەوە
//                 </p>
//                 <p className="text-xs text-slate-400 break-all">
//                   {activeImage.url}
//                 </p>
//               </div>
//             ) : (
//               <img
//                 src={activeImage.url}
//                 alt={activeImage.name}
//                 draggable={false}
//                 onError={() => handleImageError(activeImage.url)}
//                 onDragStart={(e) => e.preventDefault()}
//                 onContextMenu={(e) => e.preventDefault()}
//                 style={{
//                   userSelect: "none",
//                   transform: `
//                     translate(${position.x}px, ${position.y}px)
//                     scale(${scale})
//                     rotate(${rotation}deg)
//                   `,
//                 }}
//                 className="max-w-full max-h-full object-contain transition-transform duration-150"
//               />
//             )}
//           </div>

//           <button
//             type="button"
//             className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-indigo-400 transition-colors cursor-pointer z-20"
//             onClick={() => setActiveIndex((safeIndex + 1) % images.length)}
//           >
//             <ChevronRight size={40} />
//           </button>

//           <div className="mt-5 flex items-center gap-3 bg-black/70 border border-white/15 px-4 py-2 rounded-full backdrop-blur-sm z-20">
//             <button
//               type="button"
//               onClick={handleZoomIn}
//               title="Zoom In"
//               className="p-1.5 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
//             >
//               <ZoomIn size={20} />
//             </button>
//             <button
//               type="button"
//               onClick={handleZoomOut}
//               title="Zoom Out"
//               className="p-1.5 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
//             >
//               <ZoomOut size={20} />
//             </button>
//             <button
//               type="button"
//               onClick={() => setRotation((r) => r + 90)}
//               title="Rotate"
//               className="p-1.5 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
//             >
//               <RotateCcw size={20} />
//             </button>
//             <button
//               type="button"
//               onClick={handlePrint}
//               title="Print"
//               className="p-1.5 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
//             >
//               <Printer size={20} />
//             </button>
//           </div>

//           <iframe
//             ref={printFrameRef}
//             style={{ display: "none" }}
//             title="print-frame"
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Bookk;

import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Printer,
  Maximize2,
  FileText,
} from "lucide-react";

const isPdfFile = (name = "", url = "") =>
  /\.pdf(\?.*)?$/i.test(String(name || url).trim());

const Bookk = ({
  images = [],
  loading,
  zoomLevel,
  setZoomLevel,
  handToolActive,
  setHandToolActive,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [failedUrls, setFailedUrls] = useState({});

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });

  const stageRef = useRef(null);
  const printFrameRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
    setFailedUrls({});
  }, [images]);

  const safeIndex =
    images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;

  const clampPosition = useCallback((nextX, nextY, currentScale) => {
    if (currentScale <= 1 || !stageRef.current) {
      return { x: 0, y: 0 };
    }

    const rect = stageRef.current.getBoundingClientRect();
    const maxOffsetX = Math.max(0, ((currentScale - 1) * rect.width) / 2);
    const maxOffsetY = Math.max(0, ((currentScale - 1) * rect.height) / 2);

    return {
      x: Math.min(maxOffsetX, Math.max(-maxOffsetX, nextX)),
      y: Math.min(maxOffsetY, Math.max(-maxOffsetY, nextY)),
    };
  }, []);

  /* ⛔ Disable Right Click (Global) */
  useEffect(() => {
    const blockContext = (e) => e.preventDefault();
    document.addEventListener("contextmenu", blockContext);
    return () => document.removeEventListener("contextmenu", blockContext);
  }, []);

  /* ⛔ Disable Ctrl + S / U / P */
  useEffect(() => {
    const blockKeys = (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        ["s", "u", "p"].includes(e.key.toLowerCase())
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    document.addEventListener("keydown", blockKeys);
    return () => document.removeEventListener("keydown", blockKeys);
  }, []);

  /* ⌨ Keyboard navigation */
  useEffect(() => {
    if (!open || !images.length) return;

    const handleKey = (e) => {
      if (e.key === "ArrowRight")
        setActiveIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, images.length]);

  useEffect(() => {
    setScale(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    setDragging(false);
  }, [safeIndex, open]);

  useEffect(() => {
    setPosition((prev) => clampPosition(prev.x, prev.y, scale));
    if (typeof setZoomLevel === "function") {
      setZoomLevel(Math.round(scale * 100));
    }
  }, [scale, clampPosition, setZoomLevel]);

  const canPan = scale > 1 || Boolean(handToolActive);

  const handleMouseDown = (e) => {
    if (!canPan) return;
    setDragging(true);
    setStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    const rawX = e.clientX - start.x;
    const rawY = e.clientY - start.y;
    setPosition(clampPosition(rawX, rawY, scale));
  };

  const handleMouseUp = () => setDragging(false);

  const handleZoomIn = () => {
    setScale((s) => Math.min(Number((s + 0.25).toFixed(2)), 3));
  };

  const handleZoomOut = () => {
    setScale((s) => {
      const next = Math.max(Number((s - 0.25).toFixed(2)), 1);
      if (next === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const handleResetView = () => {
    setScale(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    if (typeof setHandToolActive === "function") {
      setHandToolActive(false);
    }
  };

  const handleImageError = (url) => {
    if (!url) return;
    setFailedUrls((prev) => ({ ...prev, [url]: true }));
  };

  /* 🖨 Print ALL images (each image on its own page) */
  const handlePrint = () => {
    const iframe = printFrameRef.current;
    const doc = iframe?.contentWindow?.document;
    if (!doc) return;

    const printableImages = images.filter(
      (img) => !isPdfFile(img.name, img.url),
    );

    doc.open();
    doc.write(`
      <html>
        <head>
          <style>
            @media print {
              body {
                margin: 0;
                padding: 20px;
              }
              .page {
                page-break-after: always;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
              }
              img {
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
              }
            }
          </style>
        </head>
        <body>
          ${printableImages
            .map(
              (img) => `
                <div class="page">
                  <img src="${img.url}" />
                </div>
              `,
            )
            .join("")}
        </body>
      </html>
    `);
    doc.close();

    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  };

  if (loading)
    return (
      <div className="h-[500px] bg-slate-800/60 animate-pulse rounded-xl" />
    );

  if (!images.length)
    return <p className="text-center text-gray-500">هیچ فایلێک نیە</p>;

  const activeImage = images[safeIndex];
  const isActiveFailed = Boolean(failedUrls[activeImage.url]);
  const isActivePdf = isPdfFile(activeImage.name, activeImage.url);

  const modalContent = open ? (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 w-screen h-screen bg-slate-950/95 backdrop-blur-md z-[9999] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between px-5 md:px-8 py-3.5 bg-slate-900/95 border-b border-slate-800 z-20 shrink-0"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="px-2.5 py-1 rounded-lg bg-indigo-600/25 text-indigo-300 border border-indigo-500/30 text-xs font-bold shrink-0">
            {safeIndex + 1} / {images.length}
          </span>
          <span className="text-sm font-semibold text-white truncate">
            {activeImage.name}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          title="داخستن"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          <X size={18} />
          <span>داخستن</span>
        </button>
      </div>

      {/* Fullscreen Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden px-12 md:px-20 py-4"
      >
        {images.length > 1 && (
          <button
            type="button"
            className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/85 hover:bg-indigo-600 text-white border border-slate-700/80 transition-all cursor-pointer z-20"
            onClick={() =>
              setActiveIndex(
                safeIndex === 0 ? images.length - 1 : safeIndex - 1,
              )
            }
            title="پێشوو"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        <div
          ref={stageRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative w-full h-full flex items-center justify-center overflow-hidden"
          style={{
            cursor: canPan ? (dragging ? "grabbing" : "grab") : "default",
          }}
        >
          {isActivePdf ? (
            <iframe
              src={activeImage.url}
              title={activeImage.name}
              className="w-full h-full rounded-xl border border-slate-800 bg-white"
            />
          ) : isActiveFailed ? (
            <div className="text-center text-slate-300 space-y-2 px-4">
              <p className="text-sm font-semibold">
                وێنەکە لە سێرڤەرەوە نەگەڕایەوە
              </p>
              <p className="text-xs text-slate-400 break-all">
                {activeImage.url}
              </p>
            </div>
          ) : (
            <img
              src={activeImage.url}
              alt={activeImage.name}
              draggable={false}
              onError={() => handleImageError(activeImage.url)}
              onDragStart={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              style={{
                userSelect: "none",
                transform: `
                  translate(${position.x}px, ${position.y}px)
                  scale(${scale})
                  rotate(${rotation}deg)
                `,
              }}
              className="w-full h-full object-contain transition-transform duration-150"
            />
          )}
        </div>

        {images.length > 1 && (
          <button
            type="button"
            className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/85 hover:bg-indigo-600 text-white border border-slate-700/80 transition-all cursor-pointer z-20"
            onClick={() => setActiveIndex((safeIndex + 1) % images.length)}
            title="دواتر"
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>

      {/* Bottom Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-center pb-5 pt-2 px-4 shrink-0 z-20"
      >
        <div className="flex items-center gap-2.5 bg-slate-900/95 border border-slate-700/80 px-4 py-2 rounded-full backdrop-blur-md shadow-2xl">
          <button
            type="button"
            onClick={handleZoomIn}
            title="Zoom In"
            className="p-2 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ZoomIn size={20} />
          </button>
          <span className="text-xs font-mono text-slate-300 min-w-[46px] text-center">
            {zoomLevel ?? Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomOut}
            title="Zoom Out"
            className="p-2 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ZoomOut size={20} />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title="Reset View"
            className="p-2 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Maximize2 size={18} />
          </button>
          <button
            type="button"
            onClick={() => setRotation((r) => r + 90)}
            title="Rotate"
            className="p-2 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <RotateCcw size={20} />
          </button>
          <button
            type="button"
            onClick={handlePrint}
            title="Print"
            className="p-2 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Printer size={20} />
          </button>
        </div>
      </div>

      <iframe
        ref={printFrameRef}
        style={{ display: "none" }}
        title="print-frame"
      />
    </div>
  ) : null;

  return (
    <div className="select-none">
      {/* Active Image / File */}
      {isActivePdf ? (
        <div
          onClick={() => setOpen(true)}
          className="w-full h-[550px] flex flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-slate-200 gap-3 cursor-pointer hover:border-indigo-500 transition-colors"
        >
          <FileText size={48} className="text-indigo-400" />
          <span className="text-sm font-semibold">{activeImage.name}</span>
          <span className="text-xs text-slate-400">
            کلیک بکە بۆ کردنەوە بە تەواوی شاشە
          </span>
        </div>
      ) : isActiveFailed ? (
        <div
          onClick={() => setOpen(true)}
          className="w-full h-[550px] flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/60 text-slate-400 text-sm gap-2 cursor-pointer"
        >
          <span>وێنەکە نەخوێنرایەوە</span>
          <span className="text-xs text-slate-500 break-all px-4">
            {activeImage.url}
          </span>
        </div>
      ) : (
        <img
          src={activeImage.url}
          alt={activeImage.name}
          draggable={false}
          onError={() => handleImageError(activeImage.url)}
          onDragStart={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
          className="w-full h-[550px] object-contain rounded-xl cursor-pointer"
          onClick={() => setOpen(true)}
          style={{ userSelect: "none" }}
        />
      )}

      {/* Thumbnails */}
      <div className="flex gap-3 mt-4 overflow-x-auto">
        {images.map((img, i) => {
          const isThumbPdf = isPdfFile(img.name, img.url);
          return (
            <div key={i} className="flex flex-col items-center">
              {isThumbPdf ? (
                <div
                  onClick={() => setActiveIndex(i)}
                  className={`h-28 w-20 flex flex-col items-center justify-center gap-1 text-[10px] text-slate-300 bg-slate-950 rounded cursor-pointer border-2 ${
                    i === safeIndex ? "border-indigo-500" : "border-slate-800"
                  }`}
                >
                  <FileText size={20} className="text-indigo-400" />
                  <span>PDF</span>
                </div>
              ) : failedUrls[img.url] ? (
                <div
                  onClick={() => setActiveIndex(i)}
                  className={`h-28 w-20 flex items-center justify-center text-[10px] text-center text-slate-400 bg-slate-950 rounded cursor-pointer border-2 ${
                    i === safeIndex ? "border-indigo-500" : "border-slate-800"
                  }`}
                >
                  بێ وێنە
                </div>
              ) : (
                <img
                  src={img.url}
                  alt={img.name}
                  draggable={false}
                  onError={() => handleImageError(img.url)}
                  onDragStart={(e) => e.preventDefault()}
                  onContextMenu={(e) => e.preventDefault()}
                  onClick={() => setActiveIndex(i)}
                  className={`h-28 w-20 object-cover rounded cursor-pointer border-2 ${
                    i === safeIndex ? "border-indigo-500" : "border-transparent"
                  }`}
                  style={{ userSelect: "none" }}
                />
              )}
              <span className="text-xs mt-1 text-gray-400">{img.name}</span>
            </div>
          );
        })}
      </div>

      {typeof document !== "undefined" &&
        createPortal(modalContent, document.body)}
    </div>
  );
};

export default Bookk;