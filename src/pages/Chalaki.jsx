import React from "react";
import { Calendar, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config/api";

const Chalaki = () => {
  const navigate = useNavigate();

  const defaultImage =
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=60";

  const activities = [
    {
      id: 1,
      title: "کۆرسە تەکنەلۆژیاکان",
      date: "27/10/2025",
      location: "هەولێر - زانکۆی سلێمانی",
      description:
        "کۆرسێکی فڕێ بۆ فێربوونی بنەمای تەکنەلۆژیا و پڕۆگرامکردن بۆ قوتابی و گەنجان.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=60",
    },
    {
      id: 2,
      title: "ۆرکشۆپی فێرکاری AI",
      date: "10/11/2025",
      location: "دهۆک - هەولێر ",
      description:
        "فێربوونی بنەمای AI و ChatGPT و چۆنیەتی بەکاربردنیان لە پڕۆژەکانی خۆت.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=60",
    },
    {
      id: 3,
      title: "چالاکی پاککردنەوەی ژینگە",
      date: "15/11/2025",
      location: "پارکی شانەدەر - هەولێر",
      description:
        "یەکێتییەکی خۆبەخشانە بۆ پاراستنی ژینگە و پاککردنەوەی پارکە گشتییەکان.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=60",
    },
  ];

  return (
    <div className="mt-10 font-myFont text-gray-800" dir="rtl">
      <style>{`
        * {
          font-family: 'myFont', sans-serif;
        }
      `}</style>

      {/* --- سەردێر --- */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">چالاکیەکان</h1>
        <p className="text-white max-w-2xl mx-auto mt-2">
          لێرە دەتوانیت زانیاری سەربە چالاکیە نوێکان و ڕووداوەکانی ئێمە وەربگری.
        </p>
      </div>

      {/* ---- لیستی چالاکیەکان ---- */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 max-w-6xl mx-auto px-4">
        {activities.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <img
              src={item.image || defaultImage}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-5 flex flex-col justify-between flex-grow">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  {item.title}
                </h2>

                {/* ڕێکەوت */}
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1.5">
                  <Calendar size={16} className="text-indigo-600 shrink-0" />
                  <span>{item.date}</span>
                </div>

                {/* شوێن */}
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <MapPin size={16} className="text-indigo-600 shrink-0" />
                  <span>{item.location}</span>
                </div>

                {/* وەسف */}
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* دوگمەی زانیاری زیاتر */}
              <button
                onClick={() => navigate(`/chalaki/${item.id}`)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl font-medium transition text-sm shadow-md hover:shadow-indigo-500/20"
              >
                زانیاری زیاتر
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chalaki;
