

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { SearchData } from "../SearchData";
import {
  ArrowLeft,
  Calendar,
  BookOpen,
  Newspaper,
  FileText,
  File,
  PenSquare,
  FileArchive,
  Image as Photo,
  FileDown,
} from "lucide-react";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = React.useState(null);
  const [fileOpen, setFileOpen] = React.useState(false);

  const savedData = localStorage.getItem("SearchData");
  const dataList = savedData ? JSON.parse(savedData) : SearchData;
  const item = dataList.find((d) => d.id === parseInt(id));

  if (!item) {
    return (
      <div className="p-10 text-center text-gray-600">
        <p>زانیاری نەدۆزرایەوە 😕</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
        >
          گەڕانەوە
        </button>
      </div>
    );
  }

  const renderIcon = () => {
    switch (item.type) {
      case "book":
        return <BookOpen size={26} className="text-blue-600" />;
      case "magazine":
        return <Newspaper size={26} className="text-blue-600" />;
      case "letter":
        return <FileText size={26} className="text-blue-600" />;
      case "paragraph":
        return <File size={26} className="text-blue-600" />;
      case "photo":
        return <Photo size={26} className="text-blue-600" />;
      case "manuscript":
        return <PenSquare size={26} className="text-blue-600" />;
      case "file":
        return <FileArchive size={26} className="text-blue-600" />;
      default:
        return <BookOpen size={26} className="text-blue-600" />;
    }
  };

  const faqsData = [
    {
      question: "لیستی ئه‌وه‌ی له‌ به‌ڵگه‌ له‌ به‌رده‌سته‌",
      answer: [
        "ژمارەی تۆمار",
        "ژمارەی دۆزینەوە",
        "ناوی گشتی مەواد",
        "شوێنی ڕاگرتن",
        "بەش",
        "دۆخی تۆمار",
        "دۆخی ئه‌مانه‌ت",
      ],
    },
    {
      question: "فایلەکان",
      files: [
        { name: "فایلی پەیوەندیدار", url: "/files/sample.pdf" },
        { name: "راپۆرتی کتێب", url: "/files/sample.pdf" },
      ],
    },
  ];

  const handleOpenFile = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="p-8 max-w-2xl mx-auto font-myFont">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft size={18} />
        گەڕانەوە
      </button>

      <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-8">
        <div className="flex items-center gap-4 mb-6">
          {renderIcon()}
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              {item.name}
            </h1>
            <p className="text-gray-500 text-sm">{item.typessub}</p>
          </div>
        </div>

        <div className="space-y-3 text-gray-700" dir="rtl">
          {/* <p>
            <strong>ژمارەی تەلەفۆن:</strong> {item.phone}
          </p>
          <p>
            <strong>ئیمەیڵ:</strong> {item.email}
          </p>
          <p>
            <strong>جۆر:</strong> {item.type}
          </p>
          <p>
            <strong>جۆری بابەت:</strong> {item.typessub}
          </p> */}
          <p>
            <strong>جۆری به‌ڵگه‌:</strong>
          </p>
          <p>
            <strong>سه‌رناسێنه‌ر:</strong>
          </p>
          <p>
            <strong>پۆلێنکردنی کۆنگرێس:</strong>
          </p>
          <p>
            <strong>ناو:</strong>
          </p>
          <p>
            <strong>وه‌شانگه‌:</strong>
          </p>
          <p>
            <strong>ساڵی وه‌شاندن:</strong>
          </p>
          <p>
            <strong>وه‌شانگه‌ێکی تر:</strong>
          </p>
          <p>
            <strong>لاپه‌ڕه‌ ژمێر:</strong>
          </p>
          <p>
            <strong>تایبه‌تمه‌ندی:</strong>
          </p>
          <p>
            <strong>یادداشت :</strong>
          </p>
          <p>
            <strong>ناسێنه‌ری زیادکراو:</strong>
          </p>
          <p>
            <strong>بابه‌ته‌کان:</strong>
          </p>
          <p>
            <strong>پوخته‌:</strong>
          </p>
          <p>
            <strong>به‌سته‌ری به‌مارنامه‌:</strong>
          </p>
          <p>
            <strong>زمانی به‌ڵگه‌:</strong>
          </p>
        </div>

        <div className="mt-8 border-t pt-6" dir="rtl">
          <div className="flex flex-col gap-3">
            {faqsData.map((faq, index) => (
              <div key={index} className="flex flex-col items-start w-full">
                <div
                  className="flex items-center justify-between w-full cursor-pointer bg-gradient-to-r from-indigo-50 to-white border border-indigo-100 p-3 rounded"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  <h2 className="text-sm font-medium">{faq.question}</h2>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`${
                      openIndex === index ? "rotate-180" : ""
                    } transition-all duration-500 ease-in-out`}
                  >
                    <path
                      d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2"
                      stroke="#1D293D"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {faq.answer && (
                  <div
                    className={`transition-all duration-500 overflow-hidden w-full ${
                      openIndex === index
                        ? "max-h-[300px] opacity-100 pt-3"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <table className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg">
                      <thead className="bg-indigo-50">
                        <tr>
                          {faq.answer.map((col, i) => (
                            <th
                              key={i}
                              className="px-2 py-2 border text-center"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="px-2 py-2 border text-center">
                            {item.name}
                          </td>
                          <td className="px-2 py-2 border text-center">
                            {item.phone}
                          </td>
                          <td className="px-2 py-2 border text-center">
                            {item.email}
                          </td>
                          <td className="px-2 py-2 border text-center">
                            هەولێر
                          </td>
                          <td className="px-2 py-2 border text-center">
                            {item.typessub}
                          </td>
                          <td className="px-2 py-2 border text-center">
                            #{item.id}
                          </td>
                          <td className="px-2 py-2 border text-center">
                            {item.type}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                {faq.files && (
                  <div
                    className={`transition-all duration-500 overflow-hidden w-full ${
                      openIndex === index
                        ? "max-h-[400px] opacity-100 pt-3"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {faq.files.map((file, i) => (
                        <div
                          key={i}
                          onClick={() => handleOpenFile(file.url)}
                          className="border border-gray-200 shadow-sm rounded-xl p-4 flex items-center justify-between hover:bg-indigo-50 cursor-pointer transition"
                        >
                          <div className="flex items-center gap-2">
                            <FileDown className="text-indigo-600" />
                            <span>{file.name}</span>
                          </div>
                          <span className="text-xs text-gray-500">PDF</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {item.lastOpened && (
          <div
            className="mt-8 pt-4 border-t flex items-center gap-2 text-gray-500 text-sm"
            dir="rtl"
          >
            <Calendar size={16} />
            <span>
              دوایین کاتێک کراوە: {new Date(item.lastOpened).toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Details;
