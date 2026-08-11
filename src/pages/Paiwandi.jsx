import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { BASE_URL } from "../config/api";

const Paiwandi = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-6" dir="rtl">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2">
        {/* ------ Contact Info ------ */}
        <div className="bg-indigo-600 text-white p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">پەیوەندیمان پێوە بکە</h2>
          <p className="text-indigo-100 mb-6 leading-relaxed">
            ئەگەر پرسیارێکت هەیە، پێشنیارێک یان پەیوەندی بۆ کارەکەت، دڵنیابە
            ئێمە لە هەمان کات وەڵامدەدەین.
          </p>

          <div className="space-y-4 text-sm">
            <p className="flex items-center gap-2">
              <Mail size={18} /> info@example.com
            </p>
            <p className="flex items-center gap-2">
              <Phone size={18} /> +964 750 000 0000
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={18} /> سلێمانی، کوردستان، عێراق
            </p>
          </div>
        </div>

        {/* ------ Contact Form ------ */}
        <div className="p-10">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            فۆڕمی پەیوەندی
          </h3>

          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm mb-2">ناو</label>
              <input
                type="text"
                placeholder="ناوت بنوسە..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">ئیمەیڵ</label>
              <input
                type="email"
                placeholder="ئیمەیڵەکەت بنوسە..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">نامە</label>
              <textarea
                rows="4"
                placeholder="نامەکەت بنوسە..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition font-semibold"
            >
              ناردن
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Paiwandi;
