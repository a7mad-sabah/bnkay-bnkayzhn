import React from "react";
import { Newspaper, BookOpen, PenSquare } from "lucide-react";
import { BASE_URL } from "../config/api";

const Blawkrawa = () => {
  const posts = [
    {
      id: 1,
      title: "کتێبی نوێی 'خوێندنەوەی دیجیتاڵی'",
      category: "کتێب",
      date: "٢٨/١٠/٢٠٢٥",
      description:
        "کتێبێکی نوێ بڵاوکراوە کە باس لە چۆنیەتی گەشەی خوێندنەوە لە سەردەمێ دیجیتاڵی دەکات، و چۆن تەکنەلۆژیا دەبێتە هاوکاری زانست.",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
    },
    {
      id: 2,
      title: "ڕۆژنامەی 'پەروەردە و فەرھەنگ' بڵاوکرا",
      category: "ڕۆژنامە",
      date: "٢٥/١٠/٢٠٢٥",
      description:
        "ڕۆژنامەیەکی نوێی فەرھەنگی و زانستی بڵاوکراوە بۆ تێکەڵکردنی خوێندن، فێرکاری و پەرەسەندن لە نێوان نیشتمانیان.",
      image:
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop",
      icon: <Newspaper className="w-5 h-5 text-indigo-600" />,
    },
    {
      id: 3,
      title: "توێژینەوەی 'ژینگە و فەرھەنگی خوێندن'",
      category: "توێژینەوە",
      date: "٢٠/١٠/٢٠٢٥",
      description:
        "ئەم توێژینەوەیە بە ژمارەیەکی زۆر خوێنەر و مامۆستا دەستگەیشتووە و باس دەکات لە پەیوەندی نێوان ژینگە، خوێندن و پەرەسەندنی کتێب.",
      image:
        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop",
      icon: <PenSquare className="w-5 h-5 text-indigo-600" />,
    },
  ];

  return (
    <div className="mt-10 font-myFont text-gray-800" dir="rtl">
      <style>{`
        * {
          font-family: 'myFont', sans-serif;
        }
      `}</style>

      {/* سەردێڕ */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white">بڵاوکراوەکان</h1>
        <p className="text-white max-w-2xl mx-auto mt-2">
          لێرە دەتوانیت نوێترین بڵاوکراوەکان و کتێب و ڕۆژنامە و توێژینەوەی
          زانستی بدۆزیتەوە کە لە بنکەی کتێبخانەکەمانەوە دەنشرێن.
        </p>
      </div>

      {/* لیستی بڵاوکراوەکان */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 max-w-6xl mx-auto px-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-xl transition-all duration-300"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 flex flex-col justify-between h-[230px]">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {post.icon}
                  <span className="text-sm text-indigo-600 font-semibold">
                    {post.category}
                  </span>
                </div>
                <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <p className="text-xs text-slate-400 mt-4">{post.date}</p>
            </div>
          </div>
        ))}
      </div>

      {/* بەشی ئەنجام */}
      {/* <div className="text-center mt-16 mb-10">
        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">
          پەیوەندیمان پێوە بکە
        </h2>
        <p className="text-slate-600 max-w-xl mx-auto" dir="rtl">
          ئەگەر دەتەوێت بەشدار بیت لە بڵاوکردنەوەی کتێب، وتار یان توێژینەوە لە
          بنکەی ئێمە، دەتوانیت پەیوەندیمان پێوە بکەیت و بە بەشێکی ئاکتیڤی
          کتێبخانەکە ببیت.
        </p>
      </div> */}
    </div>
  );
};

export default Blawkrawa;
