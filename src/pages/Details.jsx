// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
// import "../i18n"; // i18n config

// const Details = () => {
//   const { type, id } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [expandedKeys, setExpandedKeys] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchDetails = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(
//           `http://localhost/BINKAI-ZHIN/my-project/backend/api/getDetails.php?type=${type}&id=${id}`
//         );
//         const json = await res.json();
//         setData(json);
//       } catch (err) {
//         console.error("Fetch details error:", err);
//         setData(null);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDetails();
//   }, [type, id]);

//   const toggleExpand = (key) => {
//     setExpandedKeys((prev) =>
//       prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
//     );
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-[60vh]">
//         <p className="text-gray-500 text-lg animate-pulse">چاوەڕوان بە...</p>
//       </div>
//     );
//   }

//   if (!data) {
//     return (
//       <div className="text-center mt-20">
//         <p className="text-red-500 text-lg">داتایەک نەدۆزرایەوە!</p>
//         <button
//           className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
//           onClick={() => navigate(-1)}
//         >
//           گەڕانەوە
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto p-6 space-y-6 font-sans" >
//       {/* Back Button */}
//       <button
//         onClick={() => navigate(-1)}
//         className="flex items-center gap-2 text-indigo-500 font-medium hover:text-indigo-600 transition"
//       >
//         <ArrowLeft size={20} /> گەڕانەوە
//       </button>

//       {/* Title */}
//       <h1 className="text-4xl font-bold text-gray-900" dir="rtl">
//         {data.naw}
//       </h1>

//       {/* Type Badge */}
//       <span
//         className=" text-indigo-800 text-sm px-3 py-1 rounded-full uppercase font-medium "
//         dir="rtl"
//       >
//         {data.type}
//       </span>

//       {/* Content Grid */}
//       <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4" dir="rtl">
//         {Object.entries(data).map(([key, value]) => {
//           if (["id", "type", "naw"].includes(key)) return null;
//           const isExpanded = expandedKeys.includes(key);
//           const shortValue =
//             String(value).length > 80 ? String(value).slice(0, 80) + "..." : value;

//           return (
//             <div
//               key={key}
//               className="bg-white shadow-md rounded-lg p-4 flex flex-col transition hover:shadow-lg cursor-pointer"
//               onClick={() => toggleExpand(key)}
//             >
//               <div className="flex justify-between items-center">
//                 <span className="text-indigo-800 text-xs uppercase font-semibold">
//                   {key}
//                 </span>
//                 {String(value).length > 80 && (
//                   <span className="text-indigo-500">
//                     {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//                   </span>
//                 )}
//               </div>
//               <p className="text-gray-700 mt-2 break-words">
//                 {isExpanded ? String(value) : shortValue}
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Details;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";

// 🔹 Map keys to Kurdish labels
const KURDISH_KEYS = {
  sarnuser: "سەرنوسەر",
  xawen_imtiyaz: "خاوەن ئیمتیاز",
  sal_kat: "ساڵ و کات",
  zmara: "ژمارە",
  nrx: "نرخ",
  nawnishani_dwom: "ناونیشانی دووەم",
  zmara_para: "ژمارەی پەڕە",
  çapxana: "چاپخانە",
  babatakan: "بابەتەکان",
  taybatmandyakan: "تایبەتمەندیەکان",
  ziman: "زمان",
  dokhi_amanat: "دۆخی ئامانەت",
  jory_belge: "جۆری بەڵگە",
  naw: "ناو",
  tarikh: "تارێخ",
  muhtawa: "محتوا",
  file_path: "ڕێچکەی فایل",
  note: "تێبینی",
  content: "ناوەرۆک",
  source: "سەرچاوە",
  salli_weshandin: "ساڵی وەشاندن",
  weshangeyeki_tr: "وێشەنگەیەکی تر",
  lapera_jmwer: "لە پەڕە ژمارە",
  taybatmendi: "تایبەتمەندی",
  yadnashat: "یادناشت",
  nasinerr_zyadkrav: "ناسینەر زیادکراو",
  bestary_bemarnama: "بێستاری بەمەرنامە",
  zmani_bolge: "زمان/بەش",
  zmara_tomar: "ژمارەی تۆمار",
  bash: "بەش",
};

const Details = () => {
  const { type, id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedKeys, setExpandedKeys] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `http://localhost/BINKAI-ZHIN/my-project/backend/api/getDetails.php?type=${type}&id=${id}`
        );
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Fetch details error:", err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [type, id]);

  const toggleExpand = (key) => {
    setExpandedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-500 text-lg animate-pulse">چاوەڕوان بە...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 text-lg">داتایەک نەدۆزرایەوە!</p>
        <button
          className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
          onClick={() => navigate(-1)}
        >
          گەڕانەوە
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 font-sans">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-500 font-medium hover:text-indigo-600 transition"
      >
        <ArrowLeft size={20} /> گەڕانەوە
      </button>

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-900" dir="rtl">
        {data.naw}
      </h1>

      {/* Type Badge */}
      <span
        className="text-indigo-800 text-sm px-3 py-1 rounded-full uppercase font-medium"
        dir="rtl"
      >
        {data.type}
      </span>

      {/* Content Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4" dir="rtl">
        {Object.entries(data).map(([key, value]) => {
          if (["id", "type", "naw"].includes(key)) return null;

          const isExpanded = expandedKeys.includes(key);
          const shortValue =
            String(value).length > 80
              ? String(value).slice(0, 80) + "..."
              : value;

          return (
            <div
              key={key}
              className="bg-white shadow-md rounded-lg p-4 flex flex-col transition hover:shadow-lg cursor-pointer"
              onClick={() => toggleExpand(key)}
            >
              <div className="flex justify-between items-center">
                <span className="text-indigo-800 text-xs uppercase font-semibold">
                  {KURDISH_KEYS[key] || key}
                </span>
                {String(value).length > 80 && (
                  <span className="text-indigo-500">
                    {isExpanded ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </span>
                )}
              </div>
              <p className="text-gray-700 mt-2 break-words">
                {isExpanded ? String(value) : shortValue}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Details;
