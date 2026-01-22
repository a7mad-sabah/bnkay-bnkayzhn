




import React, { useState, useEffect } from "react";
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from "lucide-react";

const Bookk = ({ images = [], loading }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });

  if (loading)
    return <div className="h-[500px] bg-gray-200 animate-pulse rounded-xl" />;

  if (!images.length)
    return <p className="text-center text-gray-500">هیچ فایلێک نیە</p>;

  const activeImage = images[activeIndex];

  /* Keyboard */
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

  return (
    <>
      {/* Active */}
      <img
        src={activeImage.url}
        alt={activeImage.name}
        className="w-full h-[550px] object-contain rounded-xl cursor-pointer"
        onClick={() => setOpen(true)}
        draggable={false}
      />

      {/* Thumbs */}
      <div className="flex gap-3 mt-4 overflow-x-auto">
        {images.map((img, i) => (
          <div key={i} className="flex flex-col items-center">
            <img
              src={img.url}
              onClick={() => setActiveIndex(i)}
              className={`h-28 w-20 object-cover rounded cursor-pointer border-2 ${
                i === activeIndex ? "border-indigo-500" : "border-transparent"
              }`}
              draggable={false}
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
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            }}
            className="max-w-[90%] max-h-[80%]"
          />

          <button
            className="absolute right-4 text-white"
            onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
          >
            <ChevronRight size={40} />
          </button>

          <div className="absolute bottom-6 flex gap-4 bg-black/50 px-4 py-2 rounded-full">
            <button onClick={() => setScale((s) => Math.min(s + 0.25, 3))}>
              <ZoomIn className="text-white" />
            </button>
            <button onClick={() => setScale((s) => Math.max(s - 0.25, 1))}>
              <ZoomOut className="text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Bookk;
