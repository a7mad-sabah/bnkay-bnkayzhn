import React, { useState, useEffect, useRef } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Printer,
} from "lucide-react";
import { BASE_URL } from "../config/api";
const LOGO_URL = "/logo.png"; // یان BASE_URL + "/logo.png"

const Bookk = ({ images = [], loading }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });

  const printFrameRef = useRef(null);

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
    if (!open) return;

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
  }, [activeIndex, open]);

  const handleMouseDown = (e) => {
    if (scale === 1) return;
    setDragging(true);
    setStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPosition({
      x: e.clientX - start.x,
      y: e.clientY - start.y,
    });
  };

  const handleMouseUp = () => setDragging(false);

  /* 🖨 Print ALL images (each image on its own page) */
  const handlePrint = () => {
    const iframe = printFrameRef.current;
    const doc = iframe.contentWindow.document;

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
          ${images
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
    return <div className="h-[500px] bg-gray-200 animate-pulse rounded-xl" />;

  if (!images.length)
    return <p className="text-center text-gray-500">هیچ فایلێک نیە</p>;

  const activeImage = images[activeIndex];

  return (
    <div className="select-none">
      {/* Active Image */}
      <img
        src={activeImage.url}
        alt={activeImage.name}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onContextMenu={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        className="w-full h-[550px] object-contain rounded-xl cursor-pointer"
        onClick={() => setOpen(true)}
        style={{ userSelect: "none" }}
      />

      {/* Thumbnails */}
      <div className="flex gap-3 mt-4 overflow-x-auto">
        {images.map((img, i) => (
          <div key={i} className="flex flex-col items-center">
            <img
              src={img.url}
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              onClick={() => setActiveIndex(i)}
              className={`h-28 w-20 object-cover rounded cursor-pointer border-2 ${
                i === activeIndex ? "border-indigo-500" : "border-transparent"
              }`}
              style={{ userSelect: "none" }}
            />
            <span className="text-xs mt-1 text-gray-400">{img.name}</span>
          </div>
        ))}
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button
            className="absolute top-5 right-5 text-white"
            onClick={() => setOpen(false)}
          >
            <X size={32} />
          </button>

          <button
            className="absolute left-4 text-white"
            onClick={() =>
              setActiveIndex(
                activeIndex === 0 ? images.length - 1 : activeIndex - 1,
              )
            }
          >
            <ChevronLeft size={40} />
          </button>

          <img
            src={activeImage.url}
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{
              userSelect: "none",
              transform: `
                translate(${position.x}px, ${position.y}px)
                scale(${scale})
                rotate(${rotation}deg)
              `,
            }}
            className="max-w-[90%] max-h-[80%]"
          />

          <button
            className="absolute right-4 text-white"
            onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
          >
            <ChevronRight size={40} />
          </button>

          {/* Controls */}
          <div className="absolute bottom-6 flex gap-4 bg-black/50 px-4 py-2 rounded-full">
            <button onClick={() => setScale((s) => Math.min(s + 0.25, 3))}>
              <ZoomIn className="text-white" />
            </button>
            <button onClick={() => setScale((s) => Math.max(s - 0.25, 1))}>
              <ZoomOut className="text-white" />
            </button>
            <button onClick={() => setRotation((r) => r + 90)}>
              <RotateCcw className="text-white" />
            </button>
            <button onClick={handlePrint}>
              <Printer className="text-white" />
            </button>
          </div>

          {/* Hidden Print Frame */}
          <iframe
            ref={printFrameRef}
            style={{ display: "none" }}
            title="print-frame"
          />
        </div>
      )}
    </div>
  );
};

export default Bookk;




// import React, { useState, useEffect, useRef } from "react";
// import {
//   X,
//   ZoomIn,
//   ZoomOut,
//   ChevronLeft,
//   ChevronRight,
//   RotateCcw,
//   Printer,
// } from "lucide-react";
// import { BASE_URL } from "../config/api";

// /* 🔹 Watermark Logo */
// const LOGO_URL = "/logo.png"; // گۆڕینی بۆ لۆگۆی خۆت

// const Bookk = ({ images = [], loading }) => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [open, setOpen] = useState(false);
//   const [scale, setScale] = useState(1);
//   const [rotation, setRotation] = useState(0);

//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [dragging, setDragging] = useState(false);
//   const [start, setStart] = useState({ x: 0, y: 0 });

//   const printFrameRef = useRef(null);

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
//     if (!open) return;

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
//   }, [activeIndex, open]);

//   const handleMouseDown = (e) => {
//     if (scale === 1) return;
//     setDragging(true);
//     setStart({
//       x: e.clientX - position.x,
//       y: e.clientY - position.y,
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (!dragging) return;
//     setPosition({
//       x: e.clientX - start.x,
//       y: e.clientY - start.y,
//     });
//   };

//   const handleMouseUp = () => setDragging(false);

//   /* 🖨 Print ALL images */
//   const handlePrint = () => {
//     const iframe = printFrameRef.current;
//     const doc = iframe.contentWindow.document;

//     doc.open();
//     doc.write(`
//       <html>
//         <head>
//           <style>
//             @media print {
//               body { margin: 0; padding: 20px; }
//               .page {
//                 page-break-after: always;
//                 display: flex;
//                 justify-content: center;
//                 align-items: center;
//                 height: 100vh;
//                 position: relative;
//               }
//               img.main {
//                 max-width: 100%;
//                 max-height: 100%;
//                 object-fit: contain;
//               }
//               img.watermark {
//                 position: absolute;
//                 bottom: 20px;
//                 right: 20px;
//                 width: 150px;
//                 opacity: 0.25;
//               }
//             }
//           </style>
//         </head>
//         <body>
//           ${images
//             .map(
//               (img) => `
//                 <div class="page">
//                   <img class="main" src="${img.url}" />
//                   <img class="watermark" src="${LOGO_URL}" />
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

//   const activeImage = images[activeIndex];

//   return (
//     <div className="select-none">
//       {/* Active Image with Watermark */}
//       <div
//         className="relative w-full h-[550px] cursor-pointer"
//         onClick={() => setOpen(true)}
//       >
//         <img
//           src={activeImage.url}
//           alt={activeImage.name}
//           draggable={false}
//           onDragStart={(e) => e.preventDefault()}
//           onContextMenu={(e) => e.preventDefault()}
//           className="w-full h-full object-contain rounded-xl"
//           style={{ userSelect: "none" }}
//         />

//         {/* 🔹 Watermark */}
//         <img
//           src={LOGO_URL}
//           className="absolute inset-0 m-auto w-32 opacity-25 pointer-events-none"
//           alt="watermark"
//         />
//       </div>

//       {/* Thumbnails */}
//       <div className="flex gap-3 mt-4 overflow-x-auto">
//         {images.map((img, i) => (
//           <div key={i} className="flex flex-col items-center">
//             <img
//               src={img.url}
//               draggable={false}
//               onDragStart={(e) => e.preventDefault()}
//               onContextMenu={(e) => e.preventDefault()}
//               onClick={() => setActiveIndex(i)}
//               className={`h-28 w-20 object-cover rounded cursor-pointer border-2 ${
//                 i === activeIndex ? "border-indigo-500" : "border-transparent"
//               }`}
//               style={{ userSelect: "none" }}
//             />
//             <span className="text-xs mt-1 text-gray-400">{img.name}</span>
//           </div>
//         ))}
//       </div>

//       {/* Modal */}
//       {open && (
//         <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
//           <button
//             className="absolute top-5 right-5 text-white"
//             onClick={() => setOpen(false)}
//           >
//             <X size={32} />
//           </button>

//           <button
//             className="absolute left-4 text-white"
//             onClick={() =>
//               setActiveIndex(
//                 activeIndex === 0 ? images.length - 1 : activeIndex - 1,
//               )
//             }
//           >
//             <ChevronLeft size={40} />
//           </button>

//           {/* Image + Watermark in Modal */}
//           <div className="relative">
//             <img
//               src={activeImage.url}
//               draggable={false}
//               onDragStart={(e) => e.preventDefault()}
//               onContextMenu={(e) => e.preventDefault()}
//               onMouseDown={handleMouseDown}
//               onMouseMove={handleMouseMove}
//               onMouseUp={handleMouseUp}
//               onMouseLeave={handleMouseUp}
//               style={{
//                 userSelect: "none",
//                 transform: `
//                   translate(${position.x}px, ${position.y}px)
//                   scale(${scale})
//                   rotate(${rotation}deg)
//                 `,
//               }}
//               className="max-w-[90%] max-h-[80%]"
//             />
//             {/* 🔹 Watermark in Modal */}
//             <img
//               src={LOGO_URL}
//               className="absolute top-1/2 left-1/2 w-32 opacity-25 pointer-events-none 
//              -translate-x-1/2 -translate-y-1/2"
//               alt="watermark"
//             />
//             ;{" "}
//           </div>

//           <button
//             className="absolute right-4 text-white"
//             onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
//           >
//             <ChevronRight size={40} />
//           </button>

//           {/* Controls */}
//           <div className="absolute bottom-6 flex gap-4 bg-black/50 px-4 py-2 rounded-full">
//             <button onClick={() => setScale((s) => Math.min(s + 0.25, 3))}>
//               <ZoomIn className="text-white" />
//             </button>
//             <button onClick={() => setScale((s) => Math.max(s - 0.25, 1))}>
//               <ZoomOut className="text-white" />
//             </button>
//             <button onClick={() => setRotation((r) => r + 90)}>
//               <RotateCcw className="text-white" />
//             </button>
//             <button onClick={handlePrint}>
//               <Printer className="text-white" />
//             </button>
//           </div>

//           {/* Hidden Print Frame */}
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


