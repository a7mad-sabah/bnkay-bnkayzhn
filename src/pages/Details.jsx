import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { SearchData } from "../SearchData";
import {
  ArrowLeft,
  Calendar,
  Phone,
  Mail,
  BookOpen,
  Newspaper,
  FileText,
  File,
  PenSquare,
  FileArchive,
  Image as Photo,
} from "lucide-react";

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // داتا لە localStorage یان داتای سەرەکی
  const savedData = localStorage.getItem("SearchData");
  const dataList = savedData ? JSON.parse(savedData) : SearchData;

  // دۆزینەوەی ئەو ئایتەمەی کلیک کراوە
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

  // هەڵبژاردنی ئایکۆنەکە بەپێی جۆر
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

  return (
    <div className="p-8 max-w-2xl mx-auto font-myFont">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft size={18} />
        گەڕانەوە
      </button>

      {/* Card */}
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
          <p>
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
          </p>

          {item.lastOpened && (
            <p className="flex items-center gap-2 text-gray-500 text-sm">
              <Calendar size={16} />
              دوایین کاتێک کراوە: {new Date(item.lastOpened).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Details;
