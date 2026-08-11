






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

const KU_TO_EN = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

const toKurdishNumber = (value = "") =>
  value.toString().replace(/[0-9]/g, (d) => EN_TO_KU[d]);

const toEnglishNumber = (value = "") =>
  value.replace(/[٠-٩]/g, (d) => KU_TO_EN[d]);

/* ================= TABS CONFIG ================= */
const tabsData = [
  {
    label: "گۆڤار",
    key: "govar",
    // api: "http://localhost/BINKAI-ZHIN/my-project/backend/api/addGovar.php",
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
      çapxana: "",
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
    // api: "http://localhost/BINKAI-ZHIN/my-project/backend/api/addRojnama.php",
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
      çapxana: "",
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
    // api: "http://localhost/BINKAI-ZHIN/my-project/backend/api/addphoto.php",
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
      zhmaray_tomar: "", // <-- ژمارەی تۆمار
    },
  },
  {
    label: "نامە",
    key: "nama",
    // api: "http://localhost/BINKAI-ZHIN/my-project/backend/api/addname.php",
    api: `${BASE_URL}addname.php`,
    fields: {
      // jori_nerdar: "",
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
      zhmaray_tomar: "", // <-- ژمارەی تۆمار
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
  çapxana: "چاپخانە",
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
  jori_nama: "جۆری نامە ",
  nawarok: "ناوەڕۆک",
  bashi_nama: "بەشی نامە",
};

/* ================= COMPONENT ================= */
const SimpleTabs = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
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
      .split(/[،,]+/) // ✅ تەنها کامای عەرەبی و ئینگلیزی
      .map((t) => t.replace("#", "").trim())
      .filter(Boolean)
      .join("، "); // دوبارە بە کاما کوردی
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

    fetch(tab.api, { method: "POST", body: form })
      .then((res) => res.json())
      .then((data) => {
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
      .catch(() => alert("❌ کێشەی پەیوەندی API"));
  };

  /* ================= RENDER FIELD ================= */
  const renderField = (field, fields) => {
    if (field === "zhmaray_tomar") return null;

    if (["tagekan", "taybatmendi", "nuseran"].includes(field)) {
      return (
        <div key={field} className="space-y-1">
          <label className="text-sm font-medium text-white">{labelsKU[field]}</label>
          <textarea
            className="w-full p-2 border rounded h-24"
            value={fields[field]}
            onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
          />
        </div>
      );
    }

    if (field === "dokhi_amanet") {
      return (
        <div key={field} className="space-y-1">
          <label className="text-sm font-medium text-white">
            {labelsKU[field]}
          </label>
          <select
            className="w-full p-2 border rounded text-white"
            value={fields[field]}
            onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
          >
            <option className="text-black" value="هەیە">
              هەیە
            </option>
            <option className="text-black" value="نیە">
              نیە
            </option>
          </select>
        </div>
      );
    }

    if (field === "file_path") {
      return (
        <div key={field} className="space-y-1 ">
          <label className="text-sm font-medium text-white ">{labelsKU[field]}</label>
          <input
            type="file"
            multiple
            className="w-full p-2 border rounded"
            onChange={(e) =>
              handleChange(activeTab.key, field, Array.from(e.target.files))
            }
          />
        </div>
      );
    }


    // ================== DEFAULT TEXT FIELD ==================
    return (
      <div key={field} className="space-y-1">
        <label className="text-sm font-medium text-white">
          {labelsKU[field]}
        </label>
        <input
          type="text"
          className="w-full p-2 border rounded text-white"
          value={fields[field]}
          onChange={(e) => handleChange(activeTab.key, field, e.target.value)}
        />
      </div>
    );
  };
const BASE_URL = import.meta.env.VITE_API_URL;

  return (
    <div className="max-w-3xl mx-auto mt-10" dir="rtl">
      <div className="flex border-b text-white">
        {tabsData.map((tab, i) => (
          <button
            key={tab.key}
            onClick={() => setActiveTabIndex(i)}
            className={`px-4 py-2 ${
              i === activeTabIndex
                ? "border-b-2 border-white text-white"
                : "text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(activeTab);
        }}
        className="p-4 border rounded-b mt-2 space-y-3 text-white bg-gray-700"
      >
        {formData[activeTab.key].zhmaray_tomar && (
          <div className="space-y-1">
            <label className="text-sm font-medium">ژمارەی تۆمار</label>
            <input
              disabled
              className="w-full p-2 border rounded text-white"
              value={toKurdishNumber(formData[activeTab.key].zhmaray_tomar)}
            />
          </div>
        )}

        {Object.keys(formData[activeTab.key]).map((field) =>
          renderField(field, formData[activeTab.key]),
        )}

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          ناردن
        </button>
      </form>
    </div>
  );
};

export default SimpleTabs;

