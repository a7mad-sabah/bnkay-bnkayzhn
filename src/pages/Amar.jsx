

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
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

const tabsData = [
  { key: "keteb", titleKey: "book", icon: Book },
  { key: "rojname", titleKey: "newspaper", icon: Newspaper },
  { key: "file", titleKey: "file", icon: File },
  { key: "dastnows", titleKey: "handwritten", icon: FileText },
  { key: "deng", titleKey: "audio", icon: Mic },
  { key: "photos", titleKey: "photos", icon: Image },
  { key: "video", titleKey: "video", icon: Video },
  { key: "govar", titleKey: "magazine", icon: Newspaper },
  { key: "nama", titleKey: "letter", icon: Mail },
  { key: "paragraph", titleKey: "paragraph", icon: FileText },
];

const Amar = ({ onSelectType, selectedType }) => {
  const { t, i18n } = useTranslation();
  const initialCounts = Object.fromEntries(tabsData.map((t) => [t.key, 0]));

  const [counts, setCounts] = useState(initialCounts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // const res = await fetch(
        const res = await fetch(`${BASE_URL}getCount.php`);

        //   "http://localhost/BINKAI-ZHIN/my-project/backend/api/getCount.php",
        // );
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

  
  if (loading) return <p className="text-center mt-10 text-white ">چاوەڕوانبە...</p>;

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
      className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 p-2 text-white"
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
              bg-gray-700 rounded-lg p-2
              flex flex-col items-center gap-1
              transition
              text-white
              ${
                isActive
                  ? "border border-white shadow-md scale-[1.03]"
                  : "shadow-sm hover:scale-[1.02]"
              }
            `}
          >
            {/* Icon */}
            <Icon
              size={22}
              className={isActive ? "text-white" : "text-white"}
            />

            {/* Text */}
            <h3 className="text-[11px] text-white text-center leading-tight">
              {t(item.titleKey)}
            </h3>

            <p className="text-sm font-bold text-center">{counts[item.key]}</p>
          </button>
        );
      })}
    </div>
  );
};

export default Amar;

