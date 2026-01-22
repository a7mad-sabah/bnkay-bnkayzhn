import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
  name: "ناو",
  photo_type: "جۆری وێنە",
  photographer: "وێنەگر",
  capture_location: "لەبەرگرتنەوەی وێنە",
  back_note: "تێبینی پشت وێنە",
  photo_place: "قەبارەی وێنە",
  description: "ناوەڕۆکی وێنە",
  owner: "خاوەنی وێنە",
  tags: "تاگەکان",
  extra_info: "زانیاری زیاتر",
  archive_path: "ئەرشیفی وێنە",
  jori_nerdar: "جۆری نێردەر",
  nusari_nama: "نووسەری نامە",
  bo_kenardrawa: "بۆ کێ نێردراوە",
  qabare_nama: "قەبارەی نامە",
  tebini: "تێبینی",
  shweni_nardni_nama: "شوێنی ناردنی نامە",
  jori_nama: "جۆری نامە ",
  nawarok: "ناوەڕۆک",
  bashi_nama: "بەشی نامە",
};

const BASE_URL = "http://localhost/BINKAI-ZHIN/my-project/backend/";

const Details = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${BASE_URL}api/getDetails.php?type=${type}&id=${id}`,
        );
        const json = await res.json();

        if (json?.error) {
          console.error("Server Error:", json.error);
          setData(null);
        } else {
          setData(json);

          // 🔹 چاککردنی لۆژیکی وێنەکان
          if (json?.files) {
            try {
              // ئەگەر ئەی پی ئایەکە پێشتر فایلی کردبێت بە Array، پێویست بە پارس ناکات
              const parsed =
                typeof json.files === "string"
                  ? JSON.parse(json.files)
                  : json.files;

              if (Array.isArray(parsed)) {
                const fixedImages = parsed.map((imgUrl) => ({
                  url: imgUrl, // ئێستا لینکەکە بە کاملی لە PHP-وە دێت
                  name: imgUrl.split("/").pop(),
                }));
                setImages(fixedImages);
              }
            } catch (err) {
              console.error("Error parsing files:", err);
              setImages([]);
            }
          }
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [type, id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="animate-pulse text-gray-500 font-bold">چاوەڕوان بە...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 font-bold">داتایەک نەدۆزرایەوە!</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg shadow"
        >
          گەڕانەوە
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* دوگمەی گەڕانەوە */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-semibold mb-6 transition-colors"
      >
        <ArrowRight size={20} className="rotate-180" /> گەڕانەوە بۆ دواوە
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 🔹 لای ڕاست: زانیارییەکان */}
        <div className="space-y-6" dir="rtl">
          <h2 className="font-extrabold text-2xl text-gray-800 flex items-center gap-2">
            <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
            زانیارییەکان
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
            {Object.entries(data).map(([key, value]) => {
              if (["id", "type", "files", "zhmaray_tomar"].includes(key))
                return null;
              if (!value || value === "null") return null;

              return (
                <div
                  key={key}
                  className="group relative bg-white/80 backdrop-blur
                       border border-gray-200 rounded-2xl p-4
                       shadow-sm hover:shadow-md
                       transition-all duration-300"
                >
                  {/* label */}
                  <span
                    className="absolute -top-3 right-4
                         bg-indigo-600 text-white
                         text-[10px] font-bold
                         px-3 py-1 rounded-full
                         shadow"
                  >
                    {KURDISH_KEYS[key] || key}
                  </span>

                  {/* value as link (filtered) */}
                  <div className="text-gray-900 font-semibold text-sm leading-relaxed mt-2">
                    {[
                      "tagekan",
                      "dokhi_amanet",
                      "taybatmendi",
                      "zmara_para",
                      "nrx",
                      "zmara",
                      "xawen_imtiyaz",
                      "nawnishani_dwom",
                      "zhmaray_tomar",
                      "nawarok",
                      "qabare_nama",
                      "tebini",
                      "back_note",
                      "archive_path",
                      "extra_info",
                      "owner",
                      "tags",
                    ].includes(key) ? (
                      <span>{String(value)}</span>
                    ) : (
                      <span
                        className="cursor-pointer underline hover:text-indigo-600"
                        onClick={() => navigate(`/field/${key}/${value}`)}
                      >
                        {String(value)}
                      </span>
                    )}
                  </div>

                  {/* hover line */}
                  <span
                    className="absolute bottom-0 right-0 h-1 w-0 bg-indigo-500
                             group-hover:w-full transition-all duration-300 rounded-b-2xl"
                  ></span>
                </div>
              );
            })}

            {/* 🔹 ژمارەی تۆمار (Highlight Card) */}
            {data.zhmaray_tomar && (
              <div
                className="relative col-span-full
                   bg-gradient-to-br from-indigo-600 to-purple-600
                   text-white rounded-2xl p-5 shadow-lg"
              >
                <p className="text-xs opacity-90 mb-1 font-bold">
                  {KURDISH_KEYS["zhmaray_tomar"] || "ژمارەی تۆمار"}
                </p>
                <p className="text-2xl font-extrabold tracking-wide">
                  {data.zhmaray_tomar}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 🔹 لای چەپ: پیشاندەری وێنەکان (Gallery) */}
        <div className="lg:col-span-3">
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 shadow-inner">
            <Bookk images={images} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
