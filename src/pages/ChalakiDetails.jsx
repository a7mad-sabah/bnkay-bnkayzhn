import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { BASE_URL } from "../config/api";

const ChalakiDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-14 px-6" >
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6 ml-100"
      >
        <ArrowLeft size={18} />
        گەڕانەوە
      </button>

      <div className="bg-white rounded-2xl shadow-md p-8 max-w-2xl mx-auto text-right">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          زانیاری چالاکی #{id}
        </h1>
        <p className="text-gray-600 leading-relaxed">
          ئەم پەیجە زانیاری گشتیی چالاکیەکە نیشان دەدات بە ID = {id}. دەتوانیت
          لێرە داتای پڕە لەسەرەوە بخەیتەوە.
        </p>
      </div>
    </div>
  );
};

export default ChalakiDetails;
