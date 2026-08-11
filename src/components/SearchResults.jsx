


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config/api";

const SearchResults = ({ query, type }) => {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query || query.length < 2) {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      try {
        // const res = await fetch(
        //   `http://localhost/BINKAI-ZHIN/my-project/backend/api/search.php?q=${encodeURIComponent(
        //     query,
        //   )}${type ? `&type=${type}` : ""}`,


        const res = await fetch(
          `${BASE_URL}search.php?q=${encodeURIComponent(query)}${
            type ? `&type=${type}` : ""
          }`,
        );

        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error("Search error:", err);
        setResults([]);
      }
    };

    fetchData();
  }, [query, type]);

  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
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
              {item.type === "photos" && "🖼️"}
              {item.type === "nama" && "✉️"}
            </span>

            <div>
              {item.type === "nama" ? (
                <>
                  <h3 className="font-semibold">
                    لە {item.nusari_nama} | بۆ {item.bo_kenardrawa}{" "}
                  </h3>
                  {/* <p className="text-sm text-gray-500">{item.bo_kenardrawa}</p> */}
                </>
              ) : item.type === "photos" ? (
                <>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.sal}</p>
                </>
              ) : (
                <>
                  <h3 className="font-semibold">
                    {item.naw} | {item.zmara}{" "}
                  </h3>
                </>
              )}
            </div>
          </div>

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
