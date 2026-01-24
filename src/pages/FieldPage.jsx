

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BASE_URL = "http://localhost/BINKAI-ZHIN/my-project/backend/";

const FieldPage = () => {
  const { field, value } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFieldData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${BASE_URL}api/getFieldData.php?field=${field}&value=${encodeURIComponent(
            value,
          )}`,
        );
        const json = await res.json();
        setData(Array.isArray(json) ? json : []);
      } catch (err) {
        console.error("Fetch error:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFieldData();
  }, [field, value]);

  if (loading) {
    return (
      <p className="text-center mt-20 font-bold animate-pulse">
        چاوەڕوان بە...
      </p>
    );
  }

  if (!data.length) {
    return (
      <div className="text-center mt-20 space-y-4">
        <p className="font-bold text-gray-600">هیچ داتایەک نەدۆزرایەوە</p>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg"
        >
          گەڕانەوە
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 flex flex-col gap-6">
      {/* 🔙 Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-600 font-semibold"
      >
        <ArrowRight size={20} className="rotate-180" /> گەڕانەوە
      </button>

      {/* 🔍 Title */}
      <h2 className="font-extrabold text-xl">
        ئەنجامەکانی گەڕان بۆ: <span className="text-indigo-600">{value}</span>
      </h2>

      {/* 📦 Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir="rtl">
        {data.map((item) => (
          <div
            key={`${item.type}-${item.id}`}
            onClick={() => navigate(`/Details/${item.type}/${item.id}`)}
            className="cursor-pointer bg-white border border-gray-200
                       shadow-sm rounded-2xl p-4
                       hover:shadow-md hover:bg-gray-50
                       transition-all"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">
                {item.type === "govar" && "📰"}
                {item.type === "rojname" && "🗞️"}
                {item.type === "keteb" && "📘"}
                {item.type === "nama" && "✉️"}
                {item.type === "photos" && "🖼️"}
              </span>

              <div className="flex-1">
                <h3 className="font-bold text-gray-800">
                  {item.naw || item.name || item.photo_type || "بێ ناو"}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.sarnuser || item.photographer || item.nusari_nama || ""}
                </p>
              </div>
            </div>

            {/* 🏷️ Tags */}
            {item.tagekan && (
              <div className="flex flex-wrap gap-2 mt-3">
                {item.tagekan.split(",").map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-indigo-100
                               text-indigo-700 rounded-full text-xs"
                  >
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FieldPage;
