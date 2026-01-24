

import React, { useEffect, useState } from "react";
import {
  Layers,
  Newspaper,
  Book,
  FileText,
  Mic,
  Image,
  Video,
  File,
  Mail,
} from "lucide-react";

const tabsData = [
  { key: "keteb", title: "کتێب", icon: Book },
  { key: "rojname", title: "ڕۆژنامە", icon: Newspaper },
  { key: "file", title: "فایل", icon: File },
  { key: "dastnows", title: "دەستنوس", icon: FileText },
  { key: "deng", title: "دەنگ", icon: Mic },
  { key: "photos", title: "وێنە", icon: Image },
  { key: "video", title: "ڤیدیۆ", icon: Video },
  { key: "govar", title: "گۆڤار", icon: Newspaper },
  { key: "nama", title: "نامە", icon: Mail },
  { key: "paragraph", title: "پەرەگراف", icon: FileText },
];

const Amar = ({ onSelectType, selectedType }) => {
  const initialCounts = Object.fromEntries(tabsData.map((t) => [t.key, 0]));

  const [counts, setCounts] = useState(initialCounts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const res = await fetch(
          "http://localhost/BINKAI-ZHIN/my-project/backend/api/getCount.php",
        );
        const data = await res.json();

        if (data.status === "success") {
          const newCounts = {};
          tabsData.forEach((t) => {
            newCounts[t.key] = data.data[t.key] ?? 0;
          });
          setCounts(newCounts);
        }
      } catch (err) {
        console.error("هەڵە لە وەرگرتنی داتا:", err);
        setCounts(initialCounts);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  if (loading) return <p className="text-center mt-10">چاوەڕوانبە...</p>;

  const handleClick = (key) => {
    // 🔁 دووبارە کلیک = unselect
    if (selectedType === key) {
      onSelectType(null);
    } else {
      onSelectType(key);
    }
  };

  return (
    <div
      className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 p-2"
      dir="rtl"
    >
      {tabsData.map((item) => {
        const Icon = item.icon;
        const isActive = selectedType === item.key;

        return (
          <button
            key={item.key}
            onClick={() => handleClick(item.key)}
            className={`
              bg-white rounded-lg p-2
              flex flex-col items-center gap-1
              transition
              ${
                isActive
                  ? "border border-indigo-600 shadow-md scale-[1.03]"
                  : "shadow-sm hover:scale-[1.02]"
              }
            `}
          >
            {/* Icon */}
            <Icon
              size={22}
              className={isActive ? "text-indigo-600" : "text-gray-500"}
            />

            {/* Text */}
            <h3 className="text-[11px] text-gray-600 text-center leading-tight">
              {item.title}
            </h3>

            <p className="text-sm font-bold text-center">{counts[item.key]}</p>
          </button>
        );
      })}
    </div>
  );
};

export default Amar;

