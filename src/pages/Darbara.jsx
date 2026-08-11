import React from "react";
import { BASE_URL } from "../config/api";

const Darbara = () => {
return (
  <div className="mt-10 font-myFont text-gray-800" dir="rtl">
    <style>{`
      * {
        font-family: 'myFont', sans-serif;
      }
    `}</style>

    {/* سەردێڕ */}
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-3 text-indigo-700">
        دەربارەی کتێبخانەکەمان
      </h1>
      <p className="text-slate-500 max-w-2xl mx-auto">
        کتێبخانەکەمان شوێنێکە بۆ خوێندن، پەیوەندیکردن و پەرەسەندنی زانست و
        فەرھەنگ. ئێمە هەوڵ دەدەین کتێب و زانیاری بگەیەنین بۆ هەموو کەسێک بە
        ئاسانترین ڕێگا.
      </p>
    </div>

    {/* بەشە ڤیزووالەکان */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 max-w-6xl mx-auto px-4">
      {/* کارتەکان */}
      {[
        {
          title: "دۆزینەوەی کتێب",
          desc: "بە سیستەمی گەشەی‌پێدراوی دۆزینەوە، دەتوانیت کتێبەکانی دڵخوازت بە خێرایی بدۆزیتەوە لە ناو کتێبخانە.",
          img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
        },
        {
          title: "پارێزگاری لە کتێب و ڕۆژنامەکان",
          desc: "کتێبخانەکەمان بە سیستەمە نوێیەکان پارێزگاری دەکات لە کتێب و ڕۆژنامەی کۆن بۆ هەڵگرتنی مێژووی فەرھەنگی و زانستی.",
          img: "https://images.unsplash.com/photo-1581091215367-59ab6b748184?q=80&w=800&auto=format&fit=crop",
        },
        {
          title: "خزمەتگوزاری کتێبخانەکان",
          desc: "ئێمە پێشکەشکاری چەندین خزمەتین بۆ خوێنەر و ڕووناکبیری کوردی، وەک نیشاندانی کتێب، خوێندنەوەی ڕوژانە و پەیوەندیکردن بە کتێبخانە دیجیتاڵیەکان.",
          img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="relative group transition-all duration-500 hover:scale-105 rounded-2xl overflow-hidden shadow-lg"
        >
          <img
            className="w-full h-80 object-cover object-center"
            src={item.img}
            alt={item.title}
          />
          <div className="absolute inset-0 flex flex-col justify-end p-8 text-white bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
            <h1 className="text-2xl font-semibold">{item.title}</h1>
            <p className="text-sm mt-2">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>

    {/* بەشی ئەنجام */}
    <div className="max-w-3xl mx-auto text-center mt-12 mb-16">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-3">
        دەرئەنجامی ئێمە
      </h2>
      <p className="text-slate-600 leading-relaxed">
        ئەرمانجی ئێمە پاراستنی فەرھەنگ و زانستە کوردییەکانە، و بەرهەم <br />
        هێنانی فێرکاری و خوێندنەوەی دیجیتاڵی بۆ هەموو کەسێک.
      </p>
    </div>
  </div>
);
};

export default Darbara;
