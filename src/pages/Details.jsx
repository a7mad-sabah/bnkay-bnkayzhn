

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Bookk from "./Bookk";
import { BASE_URL } from "../config/api";
import { useTranslation } from "react-i18next";

/* 🔹 کوردی کردنی کلیلەکان */
const FIELD_KEYS = [
  "naw",
  "sal",
  "jori_balga",
  "sarnuser",
  "xawen_imtiyaz",
  "zmara",
  "nrx",
  "nawnishani_dwom",
  "zmara_para",
  "çapxana",
  "ziman",
  "bash",
  "taybatmendi",
  "nuseran",
  "dokhi_amanet",
  "zhmaray_tomar",
  "tagekan",
  "name",
  "photo_type",
  "photographer",
  "capture_location",
  "back_note",
  "photo_place",
  "description",
  "owner",
  "tags",
  "extra_info",
  "archive_path",
  "jori_nerdar",
  "nusari_nama",
  "bo_kenardrawa",
  "qabare_nama",
  "tebini",
  "shweni_nardni_nama",
  "jori_nama",
  "nawarok",
  "bashi_nama",
];

const Details = () => {
  const { t, i18n } = useTranslation();
  const { type, id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // پشکنینی ئەوەی ئایا زمانەکە RTL هەیە یان نەخێر (کوردی، عەرەبی، فارسی)
  const isRtl = ["ku", "ar", "fa"].includes(i18n.language);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${BASE_URL}getDetails.php?type=${type}&id=${id}`,
        );
        const json = await res.json();

        if (json?.error) {
          console.error("Server Error:", json.error);
          setData(null);
        } else {
          setData(json);

          if (json?.files) {
            try {
              const parsed =
                typeof json.files === "string"
                  ? JSON.parse(json.files)
                  : json.files;

              if (Array.isArray(parsed)) {
                const fixedImages = parsed.map((imgUrl) => ({
                  url: imgUrl,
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
        <p className="animate-pulse text-gray-500 font-bold">
          {t("common.loading")}
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 font-bold">{t("common.noData")}</p>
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
      {/* دوگمەی گەڕانەوەی مۆدێرن و نەرم (بە پێی زمانەکە ئاڕاستەکەی دەگۆڕێت) */}
      <button
        onClick={() => navigate(-1)}
        className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-indigo-600 text-white text-sm font-medium shadow-lg hover:shadow-indigo-500/25 border border-slate-700 hover:border-indigo-500 transition-all duration-300 mb-6"
      >
        <ArrowRight
          size={18}
          className={`transition-transform duration-300 ${
            isRtl
              ? "rotate-0 group-hover:translate-x-1"
              : "rotate-180 group-hover:-translate-x-1"
          }`}
        />
        <span>{t("common.goBack")}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 🔹 لای ڕاست: زانیارییەکان */}
        <div className="space-y-6" dir="rtl">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            {t("details.info")}
          </h2>

          <div className="space-y-2">
            {Object.entries(data).map(([key, value]) => {
              if (["id", "type", "files", "zhmaray_tomar"].includes(key))
                return null;
              if (!value || value === "null") return null;

              const isLinkable = ![
                "dokhi_amanet",
                "zmara_para",
                "nrx",
                "zmara",
                "xawen_imtiyaz",
                "nawnishani_dwom",
                "description",
                "zhmaray_tomar",
                "nawarok",
                "photo_place",
                "qabare_nama",
                "tebini",
                "back_note",
                "archive_path",
                "extra_info",
                "owner",
              ].includes(key);

              return (
                <div key={key} className="border-b border-gray-200 py-2">
                  {/* Label */}
                  <div className="text-[11px] uppercase tracking-wide text-white mb-0.5">
                    {t(`fields.${key}`, key)}
                  </div>

                  {/* Value */}
                  <div className="text-white text-sm leading-relaxed break-words whitespace-normal">
                    {[
                      "nuseran",
                      "bash",
                      "tagekan",
                      "ziman",
                      "tags",
                      "taybatmendi",
                    ].includes(key) ? (
                      String(value)
                        .split(/[،#]/)
                        .map((item, index, arr) => {
                          const trimmed = item.trim();
                          return (
                            <span key={index}>
                              <span
                                onClick={() =>
                                  navigate(`/field/${key}/${trimmed}`)
                                }
                                className="cursor-pointer hover:underline hover:text-indigo-600 transition-colors"
                              >
                                {trimmed}
                              </span>
                              {index !== arr.length - 1 && " ، "}
                            </span>
                          );
                        })
                    ) : (
                      <span
                        className={
                          isLinkable
                            ? "cursor-pointer hover:underline hover:text-indigo-600 transition-colors"
                            : ""
                        }
                        onClick={() => {
                          if (isLinkable) {
                            navigate(`/field/${key}/${value}`);
                          }
                        }}
                      >
                        {String(value)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* ژمارەی تۆمار */}
            {data.zhmaray_tomar && (
              <div className="pt-3 border-gray-300">
                <p className="text-xs text-white">
                  {t("fields.zhmaray_tomar")}{" "}
                </p>
                <p className="text-base font-semibold text-white">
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