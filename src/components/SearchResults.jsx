import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchResults = ({ query }) => {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch(
          `http://localhost/BINKAI-ZHIN/my-project/backend/api/search.php?q=${encodeURIComponent(
            query,
          )}`,
        );

        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error("Search error:", err);
        setResults([]);
      }
    };

    fetchData();
  }, [query]);

  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      {results.map((item) => (
        <div
          key={`${item.type}-${item.id}`}
          onClick={() => navigate(`/details/${item.type}/${item.id}`)}
          className="w-full max-w-md cursor-pointer bg-white shadow rounded-xl p-4 flex flex-col gap-2 hover:bg-gray-50"
        >
          <div className="flex items-center gap-4">
            <span className="text-2xl">
              {item.type === "govar" && "📰"}
              {item.type === "rojname" && "🗞️"}
              {item.type === "keteb" && "📘"}
              {item.type === "photos" && "🖼️"} {/* تابی وێنە */}
              {item.type === "nama" && "✉️"} {/* تابی نامە */}
            </span>

            <div>
              {/* =====================
                   Conditional fields
              ====================== */}
              {item.type === "nama" ? (
                <>
                  <h3 className="font-semibold">{item.nusari_nama}</h3>
                  <p className="text-sm text-gray-500">
                    {item.sal} | {item.ziman}
                  </p>
                </>
              ) : item.type === "photos" ? (
                <>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.sal}</p>
                </>
              ) : (
                <>
                  <h3 className="font-semibold">{item.naw}</h3>
                  <p className="text-sm text-gray-500">{item.sarnuser}</p>
                </>
              )}
            </div>
          </div>

          {/* ✅ نمایش تاگەکان */}
          {item.tagekan && (
            <div className="flex flex-wrap gap-2 mt-1">
              {item.tagekan.split(",").map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SearchResults;
