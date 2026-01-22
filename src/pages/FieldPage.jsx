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
        setData(json);
      } catch (err) {
        console.error("Fetch error:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFieldData();
  }, [field, value]);

  if (loading)
    return <p className="text-center mt-20 font-bold">چاوەڕوان بە...</p>;

  if (!data.length)
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 font-bold">هیچ داتایەک نەدۆزرایەوە!</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg"
        >
          گەڕانەوە
        </button>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-6 flex flex-col gap-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-semibold mb-6 transition-colors"
      >
        <ArrowRight size={20} className="rotate-180" />
        گەڕانەوە بۆ دواوە
      </button>

      <h2 className="font-bold text-xl mb-4">گەڕان بەدوای {value}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir="rtl">
        {data.map((item) => (
          <div
            key={item.id}
            onClick={() =>
              navigate(`/Details/${item.type}/${item.id}`, {
                state: item, // ⭐ ناردنی داتای کارتەکە
              })
            }
            className="cursor-pointer bg-white shadow rounded-xl p-4 flex flex-col gap-2 hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-4">
              <span className="text-2xl">
                {item.type === "govar" && "📰"}
                {item.type === "rojnama" && "🗞️"}
                {item.type === "keteb" && "📘"}
              </span>

              <div>
                <h3 className="font-semibold">{item.naw}</h3>
                <p className="text-sm text-gray-500">{item.sarnuser}</p>
              </div>
            </div>

            {item.tagekan && (
              <div className="flex flex-wrap gap-2 mt-1">
                {item.tagekan.split(",").map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs"
                  >
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 gap-1 mt-2 text-sm text-gray-700">
              {item.xawen_imtiyaz && (
                <span>خاوەن ئیمتیاز: {item.xawen_imtiyaz}</span>
              )}
              {item.jori_balga && <span>جۆری بەڵگە: {item.jori_balga}</span>}
              {item.çapxana && <span>چاپخانە: {item.çapxana}</span>}
              {item.ziman && <span>زمان: {item.ziman}</span>}
              {item.bash && <span>بەش: {item.bash}</span>}
              {item.nuseran && <span>نووسەران: {item.nuseran}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FieldPage;
