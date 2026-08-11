import React from "react";
import { Calendar, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config/api";

const Chalaki = () => {
  const navigate = useNavigate();

  // ڕەسمی پێشوەختی
  const defaultImage =
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=60";

  const activities = [
    {
      id: 1,
      title: "کۆرسە تەکنەلۆژیاکان",
      date: "27/10/2025",
      location: "هەولێر - زانکۆی سلێمانی",
      description:
        "کۆرسێکی فری بۆ فێربوونی بنەمای تەکنەلۆژیا و پڕۆگرامکردن بۆ قوتابی و گەنجان.",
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
    <div className="min-h-screen bg-gray-700 py-14 px-6" dir="rtl">
      {/* --- سەردێر --- */}
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">چالاکیەکان</h1>
        <p className="text-white">
          لێرە دەتوانیت زانیاری سەربە چالاکیە نوێکان و ڕووداوەکانی ئێمە وەربگری.
        </p>
      </div>

      {/* ---- لیستی چالاکیەکان ---- */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" dir="rtl">
        {activities.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            {/* ڕەسمی چالاکی */}
            <img
              src={item.image || defaultImage}
              alt={item.title}
              className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
            />

            {/* زانیاری ناو کارت */}
            <div className="p-5 text-right" dir="rtl">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h2>

              {/* ڕێکەوت */}
              <div className="flex flex-row-reverse items-center justify-start gap-2 text-gray-500 text-sm mb-2">
                <Calendar size={16} className="text-indigo-500" />
                <span>{item.date}</span>
              </div>

              {/* شوێن */}
              <div className="flex flex-row-reverse items-center justify-start gap-2 text-gray-500 text-sm mb-4">
                <MapPin size={16} className="text-indigo-500" />
                <span>{item.location}</span>
              </div>

              {/* وەسف */}
              <p className="text-gray-600 mb-4 leading-relaxed">
                {item.description}
              </p>

              {/* دوگمەی زانیاری زیاتر */}
              <button
                onClick={() => navigate(`/chalaki/${item.id}`)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium transition"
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
