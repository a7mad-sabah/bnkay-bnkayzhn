import React, { useState } from "react";
import { BASE_URL } from "../config/api";
import Swal from "sweetalert2";

const EditData = () => {
  const [number, setNumber] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const KURDISH_KEYS = {
    naw: "ناو",
    sal: "ساڵ",
    jori_balga: "جۆری بەڵگە",
    sarnuser: "سەرنوسەر",
    xawen_imtiyaz: "خاوەن ئیمتیاز",
    zmara: "ژمارە",
    nrx: "نرخ",
    nawnishani_dwom: "ناونیشانی دووەم",
    zmara_para: "ژمارەی پەڕە",
    çapxana: "چاپخانە",
    ziman: "زمان",
    bash: "بەش",
    taybatmendi: "تایبەتمەندی",
    nuseran: "نووسەران",
    dokhi_amanet: "دۆخی ئامانەت",
    zhmaray_tomar: "ژمارەی تۆمار",
    files: "فایلەکان",
    tagekan: "تاگەکان",
    id: "ئایدی",
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!number.trim()) {
      Swal.fire({
        icon: "warning",
        title: "ئاگاداری",
        text: "تکایە ژمارەی تۆمار بنووسە",
        confirmButtonColor: "#4f46e5",
        background: "#1f2937",
        color: "#fff",
      });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `${BASE_URL}get_data.php?zhmaray_tomar=${number}`,
      );
      const json = await res.json();
      const formattedData = {};
      Object.entries(json).forEach(([table, rows]) => {
        formattedData[table] = rows.map((row) => ({ ...row }));
      });
      setData(formattedData);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "هەڵە",
        text: "هەڵە ڕوویدا لە گەڕان!",
        confirmButtonColor: "#4f46e5",
        background: "#1f2937",
        color: "#fff",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (table, id, updatedRow) => {
    try {
      const res = await fetch(`${BASE_URL}update_data.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, id, fields: updatedRow }),
      });
      const json = await res.json();
      if (json.success) {
        Swal.fire({
          icon: "success",
          title: "سەرکەوتوو بوو",
          text: "نوێکردنەوە بە سەرکەوتوویی کرا!",
          confirmButtonColor: "#4f46e5",
          background: "#1f2937",
          color: "#fff",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "هەڵە",
          text: "هەڵە لە نوێکردنەوە: " + json.error,
          confirmButtonColor: "#4f46e5",
          background: "#1f2937",
          color: "#fff",
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "هەڵە",
        text: "کێشەی پەیوەندی API",
        confirmButtonColor: "#4f46e5",
        background: "#1f2937",
        color: "#fff",
      });
    }
  };

  const handleDelete = async (table, id) => {
    const result = await Swal.fire({
      title: "دڵنیایت؟",
      text: "دەتەوێت ئەم داتایە بسڕیتەوە؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#4b5563",
      confirmButtonText: "بەڵێ، بسڕەوە",
      cancelButtonText: "پەشیمانبوونەوە",
      background: "#1f2937",
      color: "#fff",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`${BASE_URL}delete_data.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table, id }),
      });
      const json = await res.json();
      if (json.success) {
        Swal.fire({
          icon: "success",
          title: "سڕایەوە",
          text: "سڕینەوە بە سەرکەوتوویی کرا!",
          confirmButtonColor: "#4f46e5",
          background: "#1f2937",
          color: "#fff",
          timer: 2000,
          showConfirmButton: false,
        });
        handleSearch({ preventDefault: () => {} });
      } else {
        Swal.fire({
          icon: "error",
          title: "هەڵە",
          text: "هەڵە لە سڕینەوە: " + json.error,
          confirmButtonColor: "#4f46e5",
          background: "#1f2937",
          color: "#fff",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (table, rowIndex, key, value) => {
    setData((prev) => {
      const newData = { ...prev };
      newData[table][rowIndex][key] = value;
      return newData;
    });
  };

  const handleFileChange = (table, rowIndex, files) => {
    setData((prev) => {
      const newData = { ...prev };
      newData[table][rowIndex].files = files;
      return newData;
    });
  };

  return (
    <div className="max-w-6xl mx-auto my-6 px-6" dir="rtl">
      <div className="w-full bg-gray-700 rounded-xl shadow shadow-indigo-200 p-6">
        {/* Header Title */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white tracking-wide">
            سڕینەوە و دەستکاری داتا
          </h1>
          <p className="text-sm text-gray-300 mt-1">
            ژمارەی تۆمار بنووسە بۆ دۆزینەوە و دەستکاریکردنی زانیارییەکان
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="mb-8 flex flex-col sm:flex-row items-center gap-3 justify-center"
        >
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="ژمارەی تۆمار داخڵ بکە..."
            className="w-full sm:w-96 px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-600/30 transition-all duration-200 flex items-center justify-center gap-2"
          >
            گەڕان
          </button>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-10">
            <svg
              className="animate-spin h-8 w-8 text-indigo-400"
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
          </div>
        )}

        {/* Results Sections */}
        {data &&
          Object.entries(data).map(([table, rows]) => (
            <div key={table} className="mb-10">
              <h2 className="text-xl font-semibold mb-4 text-white border-b border-gray-600 pb-2 flex items-center gap-2">
                📂 جۆری خشتە: <span className="text-indigo-300">{table}</span>
              </h2>

              {rows.length === 0 && (
                <p className="text-gray-300 italic bg-gray-800 p-4 rounded-xl text-center">
                  هیچ داتایەک لەم بەشەدا نەدۆزرایەوە
                </p>
              )}

              <div className="space-y-6">
                {rows.map((row, rowIndex) => (
                  <div
                    key={row.id || rowIndex}
                    className="bg-gray-800 border border-gray-600 shadow-xl rounded-2xl p-6 transition-all duration-300"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {Object.entries(row).map(([key, value]) => (
                        <div key={key} className="space-y-1.5">
                          <label className="block text-sm font-medium text-gray-300">
                            {KURDISH_KEYS[key] || key}
                          </label>

                          {key === "dokhi_amanet" ? (
                            <select
                              value={value || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  table,
                                  rowIndex,
                                  key,
                                  e.target.value,
                                )
                              }
                              className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
                            >
                              <option
                                value="هەیە"
                                className="bg-gray-900 text-white"
                              >
                                هەیە
                              </option>
                              <option
                                value="نیە"
                                className="bg-gray-900 text-white"
                              >
                                نیە
                              </option>
                            </select>
                          ) : key === "files" ? (
                            <input
                              type="file"
                              multiple
                              onChange={(e) =>
                                handleFileChange(
                                  table,
                                  rowIndex,
                                  e.target.files,
                                )
                              }
                              className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-xl text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500"
                            />
                          ) : (
                            <input
                              type="text"
                              value={
                                value !== null && value !== undefined
                                  ? value
                                  : ""
                              }
                              className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
                              onChange={(e) =>
                                handleInputChange(
                                  table,
                                  rowIndex,
                                  key,
                                  e.target.value,
                                )
                              }
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-700 justify-end">
                      <button
                        onClick={() => handleDelete(table, row.id)}
                        className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-medium rounded-xl shadow-lg shadow-red-600/20 transition-all"
                      >
                        سڕینەوە
                      </button>
                      <button
                        onClick={() => handleUpdate(table, row.id, row)}
                        className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-xl shadow-lg shadow-green-600/20 transition-all"
                      >
                        نوێکردنەوە / چاککردن
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default EditData;
