

// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowRight } from "lucide-react";
// import { BASE_URL } from "../config/api";
// import { useTranslation } from "react-i18next";

// // const BASE_URL = "http://localhost/BINKAI-ZHIN/my-project/backend/";

// const FieldPage = () => {
//     const { t, i18n } = useTranslation();
//   const { field, value } = useParams();
//   const navigate = useNavigate();

//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchFieldData = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(
//           `${BASE_URL}getFieldData.php?field=${field}&value=${encodeURIComponent(
//             value,
//           )}`,
//         );
//         const json = await res.json();
//         setData(Array.isArray(json) ? json : []);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         setData([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFieldData();
//   }, [field, value]);

//   if (loading) {
//     return (
//       <p className="text-center mt-20 font-bold animate-pulse text-white">
//         چاوەڕوان بە...
//         {t("")}
//       </p>
//     );
//   }

//   if (!data.length) {
//     return (
//       <div className="text-center mt-20 space-y-4">
//         <p className="font-bold text-white">هیچ داتایەک نەدۆزرایەوە</p>
//         <button
//           onClick={() => navigate(-1)}
//           className="px-4 py-2 bg-indigo-500 text-white rounded-lg"
//         >
//           گەڕانەوە
//           {t("")}
//         </button>
//       </div>
//     );
//   }

//   return (
    
//     <div className="max-w-5xl mx-auto p-6 flex flex-col gap-6">
//       {/* 🔙 Back */}

//       <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 text-white hover:text-indigo-800 font-semibold mb-6 transition-colors"
//       >
//         <ArrowRight size={20} className="rotate-180" /> گەڕانەوە بۆ دواوە
//       </button>



//       {/* 🔍 Title */}
//       <h2 className="font-extrabold text-xl text-white">
//         ئەنجامەکانی گەڕان بۆ : <span className="text-white">{value}</span>
//       </h2>

//       {/* 📦 Results */}
//       <div
//         className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2"
//         dir="rtl"
//       >
//         {data.map((item) => (
//           <div
//             key={`${item.type}-${item.id}`}
//             onClick={() => navigate(`/Details/${item.type}/${item.id}`)}
//             className="cursor-pointer bg-white border border-gray-200
//                        shadow-sm rounded-2xl p-4
//                        hover:shadow-md hover:bg-gray-50
//                        transition-all"
//           >
//             <div className="flex items-center gap-4">
//               <span className="text-2xl">
//                 {item.type === "govar" && "📰"}
//                 {item.type === "rojname" && "🗞️"}
//                 {item.type === "keteb" && "📘"}
//                 {item.type === "nama" && "✉️"}
//                 {item.type === "photos" && "🖼️"}
//               </span>

//               <div>
//                 {item.type === "nama" ? (
//                   <>
//                     <h3 className="font-semibold">
//                       لە {item.nusari_nama} | بۆ {item.bo_kenardrawa}{" "}
//                     </h3>
//                     {/* <p className="text-sm text-gray-500">{item.bo_kenardrawa}</p> */}
//                   </>
//                 ) : item.type === "photos" ? (
//                   <>
//                     <h3 className="font-semibold">{item.name}</h3>
//                     <p className="text-sm text-gray-500">{item.sal}</p>
//                   </>
//                 ) : (
//                   <>
//                     <h3 className="font-semibold">
//                       {item.naw} | {item.zmara}{" "}
//                     </h3>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* 🏷️ Tags */}
//             {/* {item.tagekan && (
//               <div className="flex flex-wrap gap-2 mt-3">
//                 {item.tagekan.split(",").map((tag) => (
//                   <span
//                     key={tag}
//                     className="px-2 py-1 bg-indigo-100
//                                text-indigo-700 rounded-full text-xs"
//                   >
//                     #{tag.trim()}
//                   </span>
//                 ))}
//               </div>
//             )} */}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default FieldPage;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

const FieldPage = () => {
  const { t } = useTranslation();
  const { field, value } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFieldData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${BASE_URL}getFieldData.php?field=${field}&value=${encodeURIComponent(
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
      <p className="text-center mt-20 font-bold animate-pulse text-white">
        {t("loading")}
      </p>
    );
  }

  if (!data.length) {
    return (
      <div className="text-center mt-20 space-y-4">
        <p className="font-bold text-white">{t("noData")}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg"
        >
          {t("back")}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 flex flex-col gap-6">
      {/* 🔙 Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-white hover:text-indigo-800 font-semibold mb-6 transition-colors"
      >
        <ArrowRight size={20} className="rotate-180" />
        {t("goBack")}
      </button>

      {/* 🔍 Title */}
      <h2 className="font-extrabold text-xl text-white">
        {t("searchResultsFor")} : <span className="text-white">{value}</span>
      </h2>

      {/* 📦 Results */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2"
        dir="rtl"
      >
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

              <div>
                {item.type === "nama" ? (
                  <h3 className="font-semibold">
                    {t("from")} {item.nusari_nama} | {t("to")}{" "}
                    {item.bo_kenardrawa}
                  </h3>
                ) : item.type === "photos" ? (
                  <>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.sal}</p>
                  </>
                ) : (
                  <h3 className="font-semibold">
                    {item.naw} | {item.zmara}
                  </h3>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FieldPage;
