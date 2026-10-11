import React, { useState } from "react";
import { BASE_URL } from "../config/api";

/* ================= NUMBER CONVERT ================= */
const EN_TO_KU = {
  0: "٠",
  1: "١",
  2: "٢",
  3: "٣",
  4: "٤",
  5: "٥",
  6: "٦",
  7: "٧",
  8: "٨",
  9: "٩",
};

const toKurdishNumber = (value = "") =>
  value.toString().replace(/[0-9]/g, (d) => EN_TO_KU[d]);

/* ================= TABS CONFIG ================= */
const tabsData = [
  {
    label: "گۆڤار",
    key: "govar",
    api: `${BASE_URL}addGovar.php`,
    fields: {
      naw: "",
      jori_balga: "",
      sal_kat: "",
      sarnuser: "",
      xawen_imtiyaz: "",
      zmara: "",
      nrx: "",
      nawnishani_dwom: "",
      zmara_para: "",
      چاپxana: "",
      tagekan: "",
      taybatmendi: "",
      ziman: "",
      bash: "",
      nuseran: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "ڕۆژنامە",
    key: "newspaper",
    api: `${BASE_URL}addRojnama.php`,
    fields: {
      naw: "",
      jori_balga: "",
      sal_kat: "",
      sarnuser: "",
      xawen_imtiyaz: "",
      zmara: "",
      nrx: "",
      nawnishani_dwom: "",
      zmara_para: "",
      چاپxana: "",
      tagekan: "",
      taybatmendi: "",
      ziman: "",
      bash: "",
      nuseran: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "وێنە",
    key: "photos",
    api: `${BASE_URL}addphoto.php`,
    fields: {
      photo_type: "",
      name: "",
      sal: "",
      photographer: "",
      capture_location: "",
      back_note: "",
      photo_place: "",
      description: "",
      owner: "",
      tagekan: "",
      extra_info: "",
      archive_path: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "نامە",
    key: "nama",
    api: `${BASE_URL}addname.php`,
    fields: {
      nusari_nama: "",
      bo_kenardrawa: "",
      sal: "",
      qabare_nama: "",
      tebini: "",
      shweni_nardni_nama: "",
      jori_nama: "",
      tagekan: "",
      nawarok: "",
      bashi_nama: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "فایل",
    key: "files",
    api: `${BASE_URL}addFiles.php`,
    fields: {
      naw: "",
      jori_fayl: "",
      sal: "",
      qabare: "",
      tebini: "",
      tagekan: "",
      bashi_fayl: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "ڤیدیۆ",
    key: "videos",
    api: `${BASE_URL}addVideo.php`,
    fields: {
      naw: "",
      maway_video: "",
      sal: "",
      shweni_winagu: "",
      tebini: "",
      tagekan: "",
      bashi_video: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "دەستنووس",
    key: "manuscripts",
    api: `${BASE_URL}addManuscript.php`,
    fields: {
      naw: "",
      nusar: "",
      sal: "",
      jori_destnus: "",
      tebini: "",
      tagekan: "",
      bashi_destnus: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "پەڕەگراف",
    key: "paragraphs",
    api: `${BASE_URL}addParagraph.php`,
    fields: {
      serokeri_paragraf: "",
      nawarok: "",
      sal: "",
      tebini: "",
      tagekan: "",
      bashi_paragraf: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "کتێب",
    key: "books",
    api: `${BASE_URL}addBook.php`,
    fields: {
      naw: "",
      nuseran: "",
      sal: "",
      chapxana: "",
      zmara_par: "",
      nrx: "",
      tagekan: "",
      taybatmendi: "",
      ziman: "",
      bash: "",
      file_path: [],
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
  {
    label: "دەنگ",
    key: "audios",
    api: `${BASE_URL}addAudio.php`,
    fields: {
      naw: "",
      maway_deng: "",
      sal: "",
      shweni_tomar: "",
      tebini: "",
      tagekan: "",
      bashi_deng: "",
      file_path: [],
      ziman: "",
      dokhi_amanet: "نیە",
      zhmaray_tomar: "",
    },
  },
];

/* ================= LABELS ================= */
const labelsKU = {
  naw: "ناو",
  jori_balga: "جۆری بەڵگە",
  sal_kat: "ساڵ",
  sarnuser: "سەرنووسەر",
  xawen_imtiyaz: "خاوەنی ئیمتیاز",
  zmara: "ژمارە",
  nrx: "نرخ",
  nawnishani_dwom: "ناونیشانی دووەم",
  zmara_para: "ژمارەی پەڕە",
  چاپxana: "چاپخانە",
  tagekan: "تاگەکان",
  taybatmendi: "تایبەتمەندییەکان",
  ziman: "زمان",
  bash: "بەش",
  nuseran: "نووسەرەکان",
  file_path: "فایل / وێنە",
  dokhi_amanet: "دۆخی ئەمانەت",
  name: "ناو",
  sal: "ساڵ",
  photo_type: "جۆری وێنە",
  photographer: "وێنەگر",
  capture_location: "لەبەرگرتنەوەی وێنە",
  back_note: "تێبینی پشت وێنە",
  photo_place: "قەبارەی وێنە",
  description: "ناوەڕۆکی وێنە",
  owner: "خاوەنی وێنە",
  tags: "تاگەکان",
  extra_info: "زانیاری زیاتر",
  archive_path: "ئەرشیفی وێنە",
  jori_nerdar: "جۆری نێردەر",
  nusari_nama: "نووسەری نامە",
  bo_kenardrawa: "بۆ کێ نێردراوە",
  qabare_nama: "قەبارەی نامە",
  tebini: "تێبینی",
  shweni_nardni_nama: "شوێنی ناردنی نامە",
  jori_nama: "جۆری نامە",
  nawarok: "ناوەڕۆک",
  bashi_nama: "بەشی نامە",
  jori_fayl: "جۆری فایل",
  qabare: "قەبارە",
  bashi_fayl: "بەشی فایل",
  maway_video: "ماوەی ڤیدیۆ",
  shweni_winagu: "شوێنی تۆمارکردن",
  bashi_video: "بەشی ڤیدیۆ",
  nusar: "نووسەر",
  jori_destnus: "جۆری دەستنووس",
  bashi_destnus: "بەشی دەستنووس",
  serokeri_paragraf: "سەرۆکەری پەڕەگراف",
  bashi_paragraf: "بەشی پەڕەگراف",
  chapxana: "چاپخانە",
  zmara_par: "ژمارەی پەڕەکان",
  maway_deng: "ماوەی دەنگ",
  shweni_tomar: "شوێنی تۆمارکردنی دەنگ",
  bashi_deng: "بەشی دەنگ",
};

/* ================= COMPONENT ================= */
const SimpleTabs = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(() =>
    Object.fromEntries(tabsData.map((t) => [t.key, { ...t.fields }])),
  );

  const activeTab = tabsData[activeTabIndex];

  const handleChange = (tabKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [tabKey]: { ...prev[tabKey], [field]: value },
    }));
  };

  const handleSubmit = (tab) => {
    const fields = { ...formData[tab.key] };

    const empty = Object.entries(fields).some(([key, value]) => {
      if (key === "zhmaray_tomar") return false;
      if (key === "file_path") return value.length === 0;
      return value === "" || value === null;
    });

    if (empty) {
      alert("⚠️ تکایە هەموو خانەکان پڕ بکەرەوە");
      return;
    }

    const cleanTags = fields.tagekan
      ? fields.tagekan
          .split(/[،,]+/)
          .map((t) => t.replace("#", "").trim())
          .filter(Boolean)
          .join("، ")
      : "";

    const form = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      if (key === "file_path") {
        value.forEach((f) => form.append("file_path[]", f));
      } else if (key === "tagekan") {
        form.append("tagekan", cleanTags);
      } else {
        form.append(key, value);
      }
    });

    setLoading(true);
    fetch(tab.api, { method: "POST", body: form })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.status === "success") {
          alert("✅ نوێکراوە بە سەرکەوتوویی");
          setFormData((prev) => ({
            ...prev,
            [tab.key]: {
              ...tab.fields,
              zhmaray_tomar: data.data.zhmaray_tomar,
            },
          }));
        } else {
          alert(data.message || "❌ هەڵە ڕوویدا");
        }
      })
      .catch(() => {
        setLoading(false);
        alert("❌ کێشەی پەیوەندی API");
      });
  };

  /* ================= RENDER FIELD ================= */
  const renderField = (field, fields) => {
    if (field === "zhmaray_tomar") return null;

    const isFullWidth = [
      "tagekan",
      "taybatmendi",
      "nuseran",
      "nawarok",
      "description",
      "back_note",
      "tebini",
      "extra_info",
    ].includes(field);

    if (isFullWidth) {
      return (
        <div key={field} className="col-span-1 md:col-span-2 space-y-2">
          <label className="block text-sm font-medium text-white">
            {labelsKU[field] || field}
          </label>
          <textarea
            className="w-full px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all h-28 resize-none shadow-inner"
            value={fields[field]}
            placeholder={`${labelsKU[field] || field} لێرە بنووسە...`}
            onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
          />
        </div>
      );
    }

    if (field === "dokhi_amanet") {
      return (
        <div key={field} className="space-y-2">
          <label className="block text-sm font-medium text-white">
            {labelsKU[field] || field}
          </label>
          <select
            className="w-full px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
            value={fields[field]}
            onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
          >
            <option value="هەیە" className="bg-gray-800 text-white">
              هەیە
            </option>
            <option value="نیە" className="bg-gray-800 text-white">
              نیە
            </option>
          </select>
        </div>
      );
    }

    if (field === "file_path") {
      return (
        <div key={field} className="col-span-1 md:col-span-2 space-y-2">
          <label className="block text-sm font-medium text-white">
            {labelsKU[field] || field}
          </label>
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-600 border-dashed rounded-xl cursor-pointer bg-gray-800 hover:bg-gray-750 transition-all group">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-3 text-gray-300 group-hover:text-indigo-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                ></path>
              </svg>
              <p className="mb-1 text-sm text-gray-300 group-hover:text-white">
                <span className="font-semibold">فایلەکان لێرە دابنە</span> یان
                بۆ هەڵبژاردن کلیک بکە
              </p>
              <p className="text-xs text-gray-400">
                {fields[field]?.length > 0
                  ? `📂 ${fields[field].length} فایل هەڵبژێردراوە`
                  : "پشتیوانی چەند فایلێک دەكات"}
              </p>
            </div>
            <input
              type="file"
              multiple
              className="hidden"
              onChange={(e) =>
                handleChange(activeTab.key, field, Array.from(e.target.files))
              }
            />
          </label>
        </div>
      );
    }

    return (
      <div key={field} className="space-y-2">
        <label className="block text-sm font-medium text-white">
          {labelsKU[field] || field}
        </label>
        <input
          type="text"
          className="w-full px-4 py-2.5 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
          value={fields[field]}
          placeholder={`${labelsKU[field] || field}...`}
          onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
        />
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto my-6 px-6" dir="rtl">
      <div className="w-full bg-gray-700 rounded-xl shadow shadow-indigo-200 p-6">
        {/* Header Title */}
        <div className="mb-6 text-center">
          <h2 className="text-xl font-bold text-white tracking-wide">
            سیستەمی تۆمارکردنی زانیاری
          </h2>
          <p className="text-sm text-gray-300 mt-1">
            تکایە بەش و خانەکان بە وردی پڕ بکەرەوە
          </p>
        </div>

        {/* Tabs Navigation - دڵنیابوونەوە لە ڕیزکردنی گونجاو و خلیسکاندنی ئاسۆیی بۆ هەموو تابسەکان */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-gray-800 rounded-xl mb-6">
          {tabsData.map((tab, i) => (
            <button
              key={tab.key}
              onClick={() => setActiveTabIndex(i)}
              className={`flex-auto min-w-[90px] max-w-[150px] py-2.5 px-3 rounded-lg text-sm font-medium transition-all duration-200 text-center truncate ${
                i === activeTabIndex
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-gray-300 hover:text-white hover:bg-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Form Container */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(activeTab);
          }}
          className="space-y-6"
        >
          {formData[activeTab.key].zhmaray_tomar && (
            <div className="p-4 bg-indigo-900/50 border border-indigo-700 rounded-xl flex items-center justify-between text-indigo-100 shadow-inner">
              <span className="text-sm font-medium">ژمارەی تۆماری سیستەم:</span>
              <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg font-bold tracking-widest text-lg">
                {toKurdishNumber(formData[activeTab.key].zhmaray_tomar)}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Object.keys(formData[activeTab.key]).map((field) =>
              renderField(field, formData[activeTab.key]),
            )}
          </div>

          <div className="pt-4 flex justify-end border-t border-gray-600">
            <button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>چاوەڕوان بە...</span>
                </>
              ) : (
                <span>ناردنی زانیاریەکان</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SimpleTabs;
