// import React, { useEffect, useState } from "react";
// import { Layers, Newspaper,Book, } from "lucide-react";

// const Amar = () => {
//   const [counts, setCounts] = useState({
//     govar: 0,
//     newspaper: 0,
//     dastnows: 0,
//     deng: 0,
//     foto: 0,
//     keteb: 0,
//     video: 0, 
//    });

//   useEffect(() => {
//     const fetchCounts = async () => {
//       const res = await fetch(
//         "http://localhost/BINKAI-ZHIN/my-project/backend/api/getCount.php"
//       );
//       const data = await res.json();
//       if (data.status === "success") {
//         setCounts({
//           govar: data.data.govar,
//           newspaper: data.data.newspaper,
//         });
//       }
//     };

//     fetchCounts();
//   }, []);

//   const cards = [
//     {
//       key: "govar",
//       title: "گۆڤار",
//       icon: <Layers size={40} />,
//       count: counts.govar,
//     },
//     {
//       key: "newspaper",
//       title: "ڕۆژنامە",
//       icon: <Newspaper size={40} />,
//       count: counts.newspaper,
//     },
//     {
//       key: "dastnows",
//       title: "دەستنوس",
//       icon: <Newspaper size={40} />,
//       count: counts.dastnows,
//     },
//     {
//       key: "deng",
//       title: "دەنگ",
//       icon: <Newspaper size={40} />,
//       count: counts.deng,
//     },
//     {
//       key: "foto",
//       title: "وێنە",
//       icon: <Newspaper size={40} />,
//       count: counts.foto,
//     },
//     {
//       key: "keteb",
//       title: "کتێب",
//       icon: <Book size={40} />,
//       count: counts.keteb,
//     },
//     {
//       key: "video",
//       title: "ڤیدیۆ",
//       icon: <Newspaper size={40} />,
//       count: counts.video,
//     },
//   ];

//   return (
//     <div className="grid grid-cols-5 gap-4 p-6" dir="rtl">
//       {cards.map((item) => (
//         <div
//           key={item.key}
//           className="bg-white shadow rounded-xl p-5 flex items-center gap-4"
//         >
//           <div className="text-indigo-600">{item.icon}</div>
//           <div>
//             <h3 className="text-gray-600">{item.title}</h3>
//             <p className="text-2xl font-bold">{item.count}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Amar;



import React, { useEffect, useState } from "react";
import {
  Layers,
  Newspaper,
  Book,
  FileText,
  Mic,
  Image,
  Video,
  File,
  AlignLeft,
} from "lucide-react";

const Amar = () => {
  const [counts, setCounts] = useState({
    govar: 0,
    newspaper: 0,
    dastnows: 0,
    deng: 0,
    foto: 0,
    keteb: 0,
    video: 0,
    file: 0,
    paragraph: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const res = await fetch(
          "http://localhost/BINKAI-ZHIN/my-project/backend/api/getCount.php"
        );
        const data = await res.json();

        if (data.status === "success") {
          setCounts({
            govar: data.data.govar ?? 0,
            newspaper: data.data.newspaper ?? 0,
            dastnows: data.data.dastnows ?? 0,
            deng: data.data.deng ?? 0,
            foto: data.data.foto ?? 0,
            keteb: data.data.keteb ?? 0,
            video: data.data.video ?? 0,
            file: data.data.file ?? 0,
            paragraph: data.data.paragraph ?? 0,
          });
        }
      } catch (error) {
        console.error("هەڵە لە وەرگرتنی داتا:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  const cards = [
    { key: "govar", title: "گۆڤار", icon: <Layers size={36} /> },
    { key: "newspaper", title: "ڕۆژنامە", icon: <Newspaper size={36} /> },
    { key: "dastnows", title: "دەستنوس", icon: <FileText size={36} /> },
    { key: "deng", title: "دەنگ", icon: <Mic size={36} /> },
    { key: "foto", title: "وێنە", icon: <Image size={36} /> },
    { key: "keteb", title: "کتێب", icon: <Book size={36} /> },
    { key: "video", title: "ڤیدیۆ", icon: <Video size={36} /> },
    { key: "file", title: "فایل", icon: <File size={36} /> },
    { key: "paragraph", title: "پەرەگراف", icon: <AlignLeft size={36} /> },
  ];

  if (loading) {
    return <p className="text-center mt-10">چاوەڕوانبە...</p>;
  }

  return (
    <div
      className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 p-6"
      dir="rtl"
    >
      {cards.map((item) => (
        <div
          key={item.key}
          className="bg-white shadow rounded-xl p-3 flex items-center gap-3"
        >
          <div className="text-indigo-600">{item.icon}</div>
          <div>
            <h3 className="text-gray-600 text-sm">{item.title}</h3>
            <p className="text-2xl font-bold">{counts[item.key]}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Amar;
