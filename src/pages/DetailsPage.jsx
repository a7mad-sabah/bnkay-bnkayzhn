// import React from "react";
// import { useLocation, useParams, useNavigate } from "react-router-dom";
// import { ArrowRight } from "lucide-react";
// import Bookk from "./Bookk";
// import { BASE_URL } from "../config/api";

// /* 🔹 کوردی کردنی کلیلەکان */
// const KURDISH_KEYS = {
//   naw: "ناو",
//   sal: "ساڵ",
//   jori_balga: "جۆری بەڵگە",
//   sarnuser: "سەرنوسەر",
//   xawen_imtiyaz: "خاوەن ئیمتیاز",
//   zmara: "ژمارە",
//   nrx: "نرخ",
//   nawnishani_dwom: "ناونیشانی دووەم",
//   zmara_para: "ژمارەی پەڕە",
//   çapxana: "چاپخانە",
//   ziman: "زمان",
//   bash: "بەش",
//   taybatmendi: "تایبەتمەندی",
//   nuseran: "نووسەران",
//   dokhi_amanet: "دۆخی ئامانەت",
//   zhmaray_tomar: "ژمارەی تۆمار",
//   tagekan: "تاگەکان",
// };

// const resolveFolderName = (type, hasBalganama) => {
//   const cleanType = String(type || "")
//     .trim()
//     .toLowerCase();
//   if (hasBalganama || cleanType === "file" || cleanType === "files") {
//     return "balganama";
//   }
//   if (cleanType === "newspaper") return "rojname";
//   if (cleanType === "book") return "keteb";
//   if (cleanType === "handwritten") return "dastnows";
//   if (cleanType === "audio") return "deng";
//   if (cleanType === "video") return "videos";
//   if (cleanType === "magazine") return "govar";
//   if (cleanType === "letter") return "nama";
//   if (cleanType === "paragraph" || cleanType === "paragraphs") {
//     return "Paragraph";
//   }
//   return cleanType || "balganama";
// };

// const buildImageUrl = (rawPath, folder = "balganama") => {
//   if (!rawPath || typeof rawPath !== "string") return "";
//   const trimmed = rawPath.trim();
//   if (/^https?:\/\//i.test(trimmed)) return trimmed;

//   const cleanPath = trimmed.replace(/^(\.\.\/)+|^(api\/)?uploads\/|^\//i, "");
//   if (!cleanPath) return "";

//   const normalizedRel = cleanPath.replace(/^files\//i, `${folder}/`);
//   if (normalizedRel.includes("/")) {
//     return encodeURI(`/uploads/${normalizedRel}`);
//   }

//   return encodeURI(`/uploads/${folder}/${normalizedRel}`);
// };

// const DetailsPage = () => {
//   const { state } = useLocation();
//   const { type, id } = useParams();
//   const navigate = useNavigate();

//   // ❌ ئەگەر state نیە (refresh / direct link)
//   if (!state) {
//     return (
//       <div className="text-center mt-20">
//         <p className="text-white font-bold">
//           داتاکان بەردەست نین، تکایە بگەڕێوە
//         </p>
//         <button
//           onClick={() => navigate(-1)}
//           className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg shadow"
//         >
//           گەڕانەوە
//         </button>
//       </div>
//     );
//   }

//   /* 🔹 files / balganama / file_path → images */
//   let images = [];
//   const hasBalganama = Array.isArray(state?.balganama)
//     ? state.balganama.length > 0
//     : Boolean(state?.balganama);
//   const rawMedia = hasBalganama
//     ? state.balganama
//     : (state?.files ?? state?.file_path ?? null);

//   if (rawMedia) {
//     try {
//       const parsed =
//         typeof rawMedia === "string" ? JSON.parse(rawMedia) : rawMedia;

//       const folderName = resolveFolderName(state?.type || type, hasBalganama);

//       images = Array.isArray(parsed)
//         ? parsed
//             .map((item) => {
//               if (typeof item === "string") return item.trim();
//               if (item && typeof item === "object") {
//                 return String(item.url || item.path || item.name || "").trim();
//               }
//               return "";
//             })
//             .filter(Boolean)
//             .map((imgUrl) => {
//               const cleanName = imgUrl.split("/").pop().split("?")[0];
//               return {
//                 url: buildImageUrl(imgUrl, folderName),
//                 name: decodeURIComponent(cleanName),
//               };
//             })
//         : [];
//     } catch (err) {
//       images = [];
//     }
//   }

//   return (
//     <div className="max-w-7xl mx-auto p-6">
//       {/* 🔹 دوگمەی گەڕانەوەی مۆدێرن و نەرم */}
//       <button
//         onClick={() => navigate(-1)}
//         className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 mb-6"
//       >
//         <ArrowRight
//           size={18}
//           className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
//         />
//         <span>گەڕانەوە بۆ دواوە</span>
//       </button>

//       <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//         {/* 🔹 لای ڕاست: زانیارییەکان */}
//         <div className="space-y-6" dir="rtl">
//           <h2 className="font-extrabold text-2xl text-gray-800 flex items-center gap-2">
//             <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
//             زانیارییەکان
//           </h2>

//           <div className="grid grid-cols-1 gap-4">
//             {Object.entries(state).map(([key, value]) => {
//               if (
//                 [
//                   "id",
//                   "type",
//                   "files",
//                   "balganama",
//                   "file_path",
//                   "zhmaray_tomar",
//                 ].includes(key)
//               )
//                 return null;
//               if (!value) return null;

//               return (
//                 <div
//                   key={key}
//                   className="group relative bg-white/80 backdrop-blur
//                     border border-gray-200 rounded-2xl p-4
//                     shadow-sm hover:shadow-md
//                     transition-all duration-300"
//                 >
//                   <span
//                     className="absolute -top-3 right-4
//                       bg-indigo-600 text-white
//                       text-[10px] font-bold
//                       px-3 py-1 rounded-full
//                       shadow"
//                   >
//                     {KURDISH_KEYS[key] || key}
//                   </span>

//                   <p className="text-gray-900 font-semibold text-sm leading-relaxed mt-2">
//                     {[
//                       "tagekan",
//                       "dokhi_amanet",
//                       "taybatmendi",
//                       "zmara_para",
//                       "nrx",
//                       "zmara",
//                       "xawen_imtiyaz",
//                       "nawnishani_dwom",
//                     ].includes(key) ? (
//                       <span>{String(value)}</span>
//                     ) : (
//                       <span
//                         className="cursor-pointer underline hover:text-indigo-600"
//                         onClick={() => navigate(`/FieldPage/${key}/${value}`)}
//                       >
//                         {String(value)}
//                       </span>
//                     )}
//                   </p>

//                   <span
//                     className="absolute bottom-0 right-0 h-1 w-0 bg-indigo-500
//                       group-hover:w-full transition-all duration-300 rounded-b-2xl"
//                   />
//                 </div>
//               );
//             })}

//             {/* 🔹 ژمارەی تۆمار – تەنها جارێک */}
//             {state.zhmaray_tomar && (
//               <div
//                 className="relative col-span-full
//                   bg-gradient-to-br from-indigo-600 to-purple-600
//                   text-white rounded-2xl p-5 shadow-lg"
//               >
//                 <p className="text-xs opacity-90 mb-1 font-bold">
//                   {KURDISH_KEYS.zhmaray_tomar}
//                 </p>
//                 <p className="text-2xl font-extrabold tracking-wide">
//                   {state.zhmaray_tomar}
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* 🔹 لای چەپ: وێنەکان */}
//         <div className="lg:col-span-3">
//           <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 shadow-inner">
//             <Bookk images={images} loading={false} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DetailsPage;



import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Bookk from "./Bookk";

/* 🔹 کوردی کردنی کلیلەکان */
const KURDISH_KEYS = {
  naw: "ناو",
  sal: "ساڵ",
  jori_balga: "جۆری بەڵگە",
  sarnuser: "سەرنوسەر",
  xawen_imtiyaz: "خاوەن ئیمتیاز",
  zmara: "ژمارە",
  nrx: "نرخ",
  nawnishani_dwom: "ناونیشانی دووەم",
  zmara_para: "ژمارەی پەڕە",
  çapxana: "چاپخانە",
  ziman: "زمان",
  bash: "بەش",
  taybatmendi: "تایبەتمەندی",
  nuseran: "نووسەران",
  dokhi_amanet: "دۆخی ئامانەت",
  zhmaray_tomar: "ژمارەی تۆمار",
  tagekan: "تاگەکان",
};

const resolveFolderName = (type, hasBalganama) => {
  const cleanType = String(type || "")
    .trim()
    .toLowerCase();
  if (
    hasBalganama ||
    cleanType === "file" ||
    cleanType === "files" ||
    cleanType === "balganama"
  ) {
    return "file";
  }
  if (cleanType === "newspaper") return "rojname";
  if (cleanType === "book" || cleanType === "books") return "keteb";
  if (cleanType === "handwritten" || cleanType === "manuscripts")
    return "dastnows";
  if (cleanType === "audio" || cleanType === "audios") return "deng";
  if (cleanType === "video" || cleanType === "videos") return "video";
  if (cleanType === "magazine") return "govar";
  if (cleanType === "letter") return "nama";
  if (cleanType === "paragraph" || cleanType === "paragraphs") {
    return "paragraph";
  }
  return cleanType || "file";
};

const buildImageUrl = (rawPath, folder = "file") => {
  if (!rawPath || typeof rawPath !== "string") return "";
  const trimmed = rawPath.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const cleanPath = trimmed.replace(/^(\.\.\/)+|^(api\/)?uploads\/|^\//i, "");
  if (!cleanPath) return "";

  const normalizedRel = cleanPath.replace(
    /^(files|balganama|videos|manuscripts|audios|books|paragraphs)\//i,
    `${folder}/`,
  );
  if (normalizedRel.includes("/")) {
    return encodeURI(`/uploads/${normalizedRel}`);
  }

  return encodeURI(`/uploads/${folder}/${normalizedRel}`);
};

const DetailsPage = () => {
  const { state } = useLocation();
  const { type } = useParams();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="text-center mt-20">
        <p className="text-white font-bold">
          داتاکان بەردەست نین، تکایە بگەڕێوە
        </p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg shadow"
        >
          گەڕانەوە
        </button>
      </div>
    );
  }

  let images = [];
  const hasBalganama = Array.isArray(state?.balganama)
    ? state.balganama.length > 0
    : Boolean(state?.balganama);
  const rawMedia = hasBalganama
    ? state.balganama
    : (state?.files ?? state?.file_path ?? null);

  if (rawMedia) {
    try {
      const parsed =
        typeof rawMedia === "string" ? JSON.parse(rawMedia) : rawMedia;

      const folderName = resolveFolderName(state?.type || type, hasBalganama);

      images = Array.isArray(parsed)
        ? parsed
            .map((item) => {
              if (typeof item === "string") return item.trim();
              if (item && typeof item === "object") {
                return String(item.url || item.path || item.name || "").trim();
              }
              return "";
            })
            .filter(Boolean)
            .map((imgUrl) => {
              const cleanName = imgUrl.split("/").pop().split("?")[0];
              return {
                url: buildImageUrl(imgUrl, folderName),
                name: decodeURIComponent(cleanName),
              };
            })
        : [];
    } catch (err) {
      images = [];
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 mb-6"
      >
        <ArrowRight
          size={18}
          className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
        />
        <span>گەڕانەوە بۆ دواوە</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="space-y-6" dir="rtl">
          <h2 className="font-extrabold text-2xl text-gray-800 flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
            زانیارییەکان
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {Object.entries(state).map(([key, value]) => {
              if (
                [
                  "id",
                  "type",
                  "files",
                  "balganama",
                  "file_path",
                  "zhmaray_tomar",
                ].includes(key)
              )
                return null;
              if (!value) return null;

              return (
                <div
                  key={key}
                  className="group relative bg-white/80 backdrop-blur
                    border border-gray-200 rounded-2xl p-4
                    shadow-sm hover:shadow-md
                    transition-all duration-300"
                >
                  <span
                    className="absolute -top-3 right-4
                      bg-indigo-600 text-white
                      text-[10px] font-bold
                      px-3 py-1 rounded-full
                      shadow"
                  >
                    {KURDISH_KEYS[key] || key}
                  </span>

                  <p className="text-gray-900 font-semibold text-sm leading-relaxed mt-2">
                    {[
                      "tagekan",
                      "dokhi_amanet",
                      "taybatmendi",
                      "zmara_para",
                      "nrx",
                      "zmara",
                      "xawen_imtiyaz",
                      "nawnishani_dwom",
                    ].includes(key) ? (
                      <span>{String(value)}</span>
                    ) : (
                      <span
                        className="cursor-pointer underline hover:text-indigo-600"
                        onClick={() => navigate(`/FieldPage/${key}/${value}`)}
                      >
                        {String(value)}
                      </span>
                    )}
                  </p>

                  <span
                    className="absolute bottom-0 right-0 h-1 w-0 bg-indigo-500
                      group-hover:w-full transition-all duration-300 rounded-b-2xl"
                  />
                </div>
              );
            })}

            {state.zhmaray_tomar && (
              <div
                className="relative col-span-full
                  bg-gradient-to-br from-indigo-600 to-purple-600
                  text-white rounded-2xl p-5 shadow-lg"
              >
                <p className="text-xs opacity-90 mb-1 font-bold">
                  {KURDISH_KEYS.zhmaray_tomar}
                </p>
                <p className="text-2xl font-extrabold tracking-wide">
                  {state.zhmaray_tomar}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 shadow-inner">
            <Bookk images={images} loading={false} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
