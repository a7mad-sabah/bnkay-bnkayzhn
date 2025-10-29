import React from "react";
import {
  BookOpen,
  FileText,
  Image,
  FileSpreadsheet,
  Mail,
  File,
  Layers,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Amar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const items = [
    { icon: <Image size={40} />, number: "٧٨٥", title: t("photo") },
    { icon: <FileText size={40} />, number: "٥٠", title: t("manuscript") },
    { icon: <Layers size={40} />, number: "٣٢٢", title: t("journal") },
    { icon: <File size={40} />, number: "٥٠", title: t("file") },
    {
      icon: <FileSpreadsheet size={40} />,
      number: "٣٦٤",
      title: t("paragraph"),
    },
    { icon: <Mail size={40} />, number: "٣٢٢", title: t("letter") },
    { icon: <Layers size={40} />, number: "٣٢٢", title: t("magazine") },
    { icon: <BookOpen size={40} />, number: "٢٠٠٠٠", title: t("book") },
  ];

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="p-6">

      {/* ناوەڕۆک */}
      <div className="grid grid-cols-8 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            onClick={() => navigate(item.link)}
            className="flex flex-col items-center justify-center rounded-2xl shadow-md p-2 hover:bg-gray-50 transition"
          >
            <div className="text-gray-700 mb-2">{item.icon}</div>
            <p className="text-xl font-semibold text-gray-900">{item.number}</p>
            <p className="text-sm text-gray-600 mt-1">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Amar;
