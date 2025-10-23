// import React from "react";
// import {
//   BookOpen,
//   FileText,
//   Image,
//   FileSpreadsheet,
//   Newspaper,
//   Mail,
//   File,
//   Layers,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const Amar = () => {
//   const navigate = useNavigate();

//   const items = [
//     {
//       icon: <Image size={40} />,
//       number: "٧٨٥",
//       title: "فۆتۆ",
//       link: "/photos",
//     },
//     {
//       icon: <FileText size={40} />,
//       number: "٥٠",
//       title: "دەستنووس",
//       link: "/manuscripts",
//     },
//     {
//       icon: <BookOpen size={40} />,
//       number: "٢٠٠٠٠",
//       title: "کتێب",
//       link: "/Books",
//     },
//     { icon: <File size={40} />, number: "٥٠", title: "فایل", link: "/Files" },
//     {
//       icon: <FileSpreadsheet size={40} />,
//       number: "٣٦٤",
//       title: "پەڕەگراف",
//       link: "/Paragraphs",
//     },
//     {
//       icon: <Newspaper size={40} />,
//       number: "٣٤٥",
//       title: "ڕۆژنامە",
//       link: "/Newspapers",
//     },
//     {
//       icon: <Mail size={40} />,
//       number: "٣٢٢",
//       title: "نامە",
//       link: "/Letters",
//     },
//     {
//       icon: <Layers size={40} />,
//       number: "٣٢٢",
//       title: "گۆڤار",
//       link: "/Magazines",
//     },
//     {
//       icon: <Layers size={40} />,
//       number: "٣٢٢",
//       title: "ڕۆژنامە",
//       link: "/Journals",
//     },
//   ];

//   return (
//     <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-6 p-6">
//       {items.map((item, index) => (
//         <div
//           key={index}
//           onClick={() => navigate(item.link)}
//           className="flex flex-col items-center justify-center border rounded-2xl shadow-md p-5 hover:bg-gray-50 transition cursor-pointer"
//         >
//           <div className="text-gray-700 mb-2">{item.icon}</div>
//           <p className="text-xl font-semibold text-gray-900">{item.number}</p>
//           <p className="text-sm text-gray-600 mt-1">{item.title}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Amar;
// kaka ta aera dezaina koanakay kartekani amar 




import React from "react";
import {
  BookOpen,
  FileText,
  Image,
  FileSpreadsheet,
  Newspaper,
  Mail,
  File,
  Layers,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Amar = () => {
  const navigate = useNavigate();

  const items = [
    {
      icon: <Image size={40} />,
      number: "٧٨٥",
      title: "فۆتۆ",
      // link: "/photos",
    },
    {
      icon: <FileText size={40} />,
      number: "٥٠",
      title: "دەستنووس",
      // link: "/manuscripts",
    },
    {
      icon: <Layers size={40} />,
      number: "٣٢٢",
      title: "ڕۆژنامە",
      // link: "/Journals",
    },

    {
      icon: <File size={40} />,
      number: "٥٠",
      title: "فایل",
      //  link: "/Files"
    },
    {
      icon: <FileSpreadsheet size={40} />,
      number: "٣٦٤",
      title: "پەڕەگراف",
      // link: "/Paragraphs",
    },
    // {
    //   icon: <Newspaper size={40} />,
    //   number: "٣٤٥",
    //   title: "ڕۆژنامە",
    //   // link: "/Newspapers",
    // },
    {
      icon: <Mail size={40} />,
      number: "٣٢٢",
      title: "نامە",
      // link: "/Letters",
    },
    {
      icon: <Layers size={40} />,
      number: "٣٢٢",
      title: "گۆڤار",
      // link: "/Magazines",
    },
    {
      icon: <BookOpen size={40} />,
      number: "٢٠٠٠٠",
      title: "کتێب",
      // link: "/Books",
    },
  ];

  return (
    <div className="grid grid-cols-8 gap-6 p-6">
      {items.map((item, index) => (
        <div
          key={index}
          onClick={() => navigate(item.link)}
          className="flex flex-col items-center justify-center rounded-2xl shadow-md p-2 hover:bg-gray-50 transition "
        >
          <div className="text-gray-700 mb-2">{item.icon}</div>
          <p className="text-xl font-semibold text-gray-900">{item.number}</p>
          <p className="text-sm text-gray-600 mt-1">{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default Amar;
