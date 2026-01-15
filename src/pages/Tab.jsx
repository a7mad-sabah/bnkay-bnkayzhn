

import React, { useState } from "react";

const tabsData = [
  {
    label: "گۆڤار",
    key: "govar",
    api: "http://localhost/BINKAI-ZHIN/my-project/backend/api/addGovar.php",
  },
  {
    label: "ڕۆژنامە",
    key: "newspaper",
    api: "http://localhost/BINKAI-ZHIN/my-project/backend/api/addRojnama.php",
  },
];

const defaultFields = {
  naw: "",
  sal_kat: "",
  sarnuser: "",
  xawen_imtiyaz: "",
  zmara: "",
  nrx: "",
  nawnishani_dwom: "",
  zmara_para: "",
  çapxana: "",
  babatakan: "",
  taybatmandyakan: "",
  ziman: "",
  zmara_tomar: "",
  bash: "",
  dokhi_amanat: "نیە",
};

const placeholdersKU = {
  naw: "ناو",
  sal_kat: "ساڵی دەرچوون",
  sarnuser: "سەرنووسەر",
  xawen_imtiyaz: "خاوەنی ئیمتیاز",
  zmara: "ژمارە",
  nrx: "نرخ",
  nawnishani_dwom: "ناونیشانی دووەم",
  zmara_para: "ژمارەی پارەدان",
  çapxana: "چاپخانە",
  babatakan: "بابەتەکان",
  taybatmandyakan: "تایبەتمەندییەکان",
  ziman: "زمان",
  zmara_tomar: "ژمارەی تۆمار",
  bash: "بەش",
  dokhi_amanat: "دۆخی ئەمانەت",
};

const SimpleTabs = ({ setCounts }) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [formData, setFormData] = useState({
    govar: { ...defaultFields },
    newspaper: { ...defaultFields },
  });

  const activeTab = tabsData[activeTabIndex];

  const handleChange = (tabKey, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [tabKey]: { ...prev[tabKey], [field]: value },
    }));
  };

  const handleSubmit = (tabKey) => {
    const fields = formData[tabKey];

    const emptyField = Object.values(fields).some(
      (v) => v === "" || v === null
    );
    if (emptyField) {
      alert("⚠️ تکایە هەموو خانەکان پڕ بکەرەوە");
      return;
    }

    const apiUrl = tabsData.find((t) => t.key === tabKey)?.api;
    if (!apiUrl) {
      alert("❌ API نەدۆزرایەوە");
      return;
    }

    const form = new FormData();
    Object.entries(fields).forEach(([k, v]) => form.append(k, v));

    fetch(apiUrl, { method: "POST", body: form })
      .then(async (res) => {
        const text = await res.text();
        try {
          return JSON.parse(text);
        } catch {
          console.error("API Response:", text);
          throw new Error("Invalid JSON");
        }
      })
      .then((data) => {
        if (data.status === "success") {
          alert("✅ بەسەرکەوتوویی تۆمارکرا");

          setFormData((prev) => ({
            ...prev,
            [tabKey]: Object.fromEntries(
              Object.keys(prev[tabKey]).map((k) => [
                k,
                k === "dokhi_amanat" ? "نیە" : "",
              ])
            ),
          }));
        } else {
          alert(data.message || "❌ هەڵە ڕویدا");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("❌ وەڵامی API دروست نیە");
      });
  };

  const renderForm = () => {
    const fields = formData[activeTab.key];

    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(activeTab.key);
        }}
        className="space-y-3"
      >
        {Object.keys(fields).map((field) => {
          if (field === "babatakan" || field === "taybatmandyakan") {
            return (
              <textarea
                key={field}
                value={fields[field]}
                placeholder={placeholdersKU[field]}
                onChange={(e) =>
                  handleChange(activeTab.key, field, e.target.value)
                }
                className="w-full p-2 border rounded h-24"
              />
            );
          }

          if (field === "dokhi_amanat") {
            return (
              <select
                key={field}
                value={fields[field]}
                onChange={(e) =>
                  handleChange(activeTab.key, field, e.target.value)
                }
                className="w-full p-2 border rounded"
              >
                <option value="هەیە">هەیە</option>
                <option value="نیە">نیە</option>
              </select>
            );
          }

          if (field === "sal_kat") {
            return (
              <input
                key={field}
                type="number"
                min="1800"
                max="2099"
                value={fields[field]}
                placeholder={placeholdersKU[field]}
                onChange={(e) =>
                  handleChange(activeTab.key, field, e.target.value)
                }
                className="w-full p-2 border rounded"
              />
            );
          }

          return (
            <input
              key={field}
              type="text"
              value={fields[field]}
              placeholder={placeholdersKU[field]}
              onChange={(e) =>
                handleChange(activeTab.key, field, e.target.value)
              }
              className="w-full p-2 border rounded"
            />
          );
        })}

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          ناردن
        </button>
      </form>
    );
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10" dir="rtl">
      <div className="flex border-b">
        {tabsData.map((tab, index) => (
          <button
            key={tab.key}
            onClick={() => setActiveTabIndex(index)}
            className={`flex-1 py-2 ${
              activeTabIndex === index
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-4 border rounded-b">{renderForm()}</div>
    </div>
  );
};

export default SimpleTabs;
