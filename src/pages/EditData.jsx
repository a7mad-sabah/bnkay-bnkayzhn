// import React, { useState } from "react";

// const EditData = () => {
//   const [number, setNumber] = useState("");
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const KURDISH_KEYS = {
//     naw: "ناو",
//     sal: "ساڵ",
//     jori_balga: "جۆری بەڵگە",
//     sarnuser: "سەرنوسەر",
//     xawen_imtiyaz: "خاوەن ئیمتیاز",
//     zmara: "ژمارە",
//     nrx: "نرخ",
//     nawnishani_dwom: "ناونیشانی دووەم",
//     zmara_para: "ژمارەی پەڕە",
//     çapxana: "چاپخانە",
//     ziman: "زمان",
//     bash: "بەش",
//     taybatmendi: "تایبەتمەندی",
//     nuseran: "نووسەران",
//     dokhi_amanet: "دۆخی ئامانەت",
//     zhmaray_tomar: "ژمارەی تۆمار",
//     files: "فایلەکان",
//     tagekan: "تاگەکان",
//     id: "ئایدی"
//   };

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await fetch(
//         `http://localhost/BINKAI-ZHIN/my-project/backend/api/get_data.php?zhmaray_tomar=${number}`,
//       );
//       const json = await res.json();
//       const formattedData = {};
//       Object.entries(json).forEach(([table, rows]) => {
//         formattedData[table] = rows.map((row) => ({ ...row }));
//       });
//       setData(formattedData);
//     } catch (err) {
//       console.error(err);
//       alert("هەڵە ڕویدا لە گەڕان!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdate = async (table, id, updatedRow) => {
//     try {
//       const res = await fetch(
//         "http://localhost/BINKAI-ZHIN/my-project/backend/api/update_data.php",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ table, id, fields: updatedRow }),
//         },
//       );
//       const json = await res.json();
//       if (json.success) alert("نوێکردنەوە بە سەرکەوتوویی کرا!");
//       else alert("هەڵە لە نوێکردنەوە: " + json.error);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleDelete = async (table, id) => {
//     if (!window.confirm("دڵنیایت دەتەوێت ئەم داتایە بسڕیتەوە؟")) return;
//     try {
//       const res = await fetch(
//         "http://localhost/BINKAI-ZHIN/my-project/backend/api/delete_data.php",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ table, id }),
//         },
//       );
//       const json = await res.json();
//       if (json.success) {
//         alert("سڕینەوە بە سەرکەوتوویی کرا!");
//         handleSearch({ preventDefault: () => {} });
//       } else alert("هەڵە لە سڕینەوە: " + json.error);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleInputChange = (table, rowIndex, key, value) => {
//     setData((prev) => {
//       const newData = { ...prev };
//       newData[table][rowIndex][key] = value;
//       return newData;
//     });
//   };

//   const handleFileChange = (table, rowIndex, files) => {
//     setData((prev) => {
//       const newData = { ...prev };
//       newData[table][rowIndex].files = files;
//       return newData;
//     });
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen font-sans">
//       <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
//         سڕینەوە و دەستکاری داتا
//       </h1>

//       <form
//         onSubmit={handleSearch}
//         className="mb-8 flex flex-col sm:flex-row items-center gap-3 justify-center"
//       >
//         <input
//           type="text"
//           value={number}
//           onChange={(e) => setNumber(e.target.value)}
//           placeholder="ژمارەی تۆمار"
//           className="w-full sm:w-80 border border-gray-300 rounded-xl px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
//         />
//         <button
//           type="submit"
//           className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all transform hover:scale-105"
//         >
//           گەڕان
//         </button>
//       </form>

//       {loading && (
//         <p className="text-gray-500 italic text-center animate-pulse" dir="drl">
//           لەبارکردن...
//         </p>
//       )}

//       {data &&
//         Object.entries(data).map(([table, rows]) => (
//           <div key={table} className="mb-10" dir="rtl">
//             <h2 className="text-2xl font-semibold mb-5 text-gray-700 border-b border-gray-300 pb-2">
//               {table}
//             </h2>

//             {rows.length === 0 && (
//               <p className="text-gray-500 italic">هیچ داتایەک نەدۆزرایەوە</p>
//             )}

//             {rows.map((row, rowIndex) => (
//               <div
//                 key={row.id}
//                 className="bg-white shadow-lg rounded-2xl p-6 mb-6 hover:shadow-2xl transition-shadow duration-300"
//               >
//                 {Object.entries(row).map(([key, value]) => (
//                   <div
//                     key={key}
//                     className="flex flex-col sm:flex-row items-start sm:items-center mb-3 gap-3"
//                   >
//                     <span className="font-medium w-40 text-gray-600">
//                       {KURDISH_KEYS[key] || key}:
//                     </span>

//                     {key === "zhmaray_tomar" ? (
//                       <select
//                         value={value}
//                         onChange={(e) =>
//                           handleInputChange(
//                             table,
//                             rowIndex,
//                             key,
//                             e.target.value,
//                           )
//                         }
//                         className="border border-gray-300 rounded-xl px-4 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
//                       >
//                         <option value="هەیە">هەیە</option>
//                         <option value="نیە">نیە</option>
//                       </select>
//                     ) : key === "files" ? (
//                       <input
//                         type="file"
//                         multiple
//                         onChange={(e) =>
//                           handleFileChange(table, rowIndex, e.target.files)
//                         }
//                         className="border border-gray-300 rounded-xl px-4 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
//                       />
//                     ) : (
//                       <input
//                         type="text"
//                         value={value}
//                         className="border border-gray-300 rounded-xl px-4 py-2 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
//                         onChange={(e) =>
//                           handleInputChange(
//                             table,
//                             rowIndex,
//                             key,
//                             e.target.value,
//                           )
//                         }
//                       />
//                     )}
//                   </div>
//                 ))}

//                 <div className="flex flex-wrap gap-3 mt-5">
//                   <button
//                     onClick={() => handleDelete(table, row.id)}
//                     className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition-all transform hover:scale-105"
//                   >
//                     سڕینەوە
//                   </button>
//                   <button
//                     onClick={() => handleUpdate(table, row.id, row)}
//                     className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition-all transform hover:scale-105"
//                   >
//                     چاککردن
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ))}
//     </div>
//   );
// };

// export default EditData;


import React, { useState } from "react";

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
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost/BINKAI-ZHIN/my-project/backend/api/get_data.php?zhmaray_tomar=${number}`,
      );
      const json = await res.json();
      const formattedData = {};
      Object.entries(json).forEach(([table, rows]) => {
        formattedData[table] = rows.map((row) => ({ ...row }));
      });
      setData(formattedData);
    } catch (err) {
      console.error(err);
      alert("هەڵە ڕویدا لە گەڕان!");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (table, id, updatedRow) => {
    try {
      const res = await fetch(
        "http://localhost/BINKAI-ZHIN/my-project/backend/api/update_data.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ table, id, fields: updatedRow }),
        },
      );
      const json = await res.json();
      if (json.success) alert("نوێکردنەوە بە سەرکەوتوویی کرا!");
      else alert("هەڵە لە نوێکردنەوە: " + json.error);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (table, id) => {
    if (!window.confirm("دڵنیایت دەتەوێت ئەم داتایە بسڕیتەوە؟")) return;
    try {
      const res = await fetch(
        "http://localhost/BINKAI-ZHIN/my-project/backend/api/delete_data.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ table, id }),
        },
      );
      const json = await res.json();
      if (json.success) {
        alert("سڕینەوە بە سەرکەوتوویی کرا!");
        handleSearch({ preventDefault: () => {} });
      } else alert("هەڵە لە سڕینەوە: " + json.error);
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
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
        سڕینەوە و دەستکاری داتا
      </h1>

      <form
        onSubmit={handleSearch}
        className="mb-8 flex flex-col sm:flex-row items-center gap-3 justify-center"
      >
        <input
          type="text"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="ژمارەی تۆمار داخڵ بکە"
          className="w-full sm:w-80 border border-gray-300 rounded-xl px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
      dir="rtl"
      />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all transform hover:scale-105"
        >
          گەڕان
        </button>
      </form>

      {loading && (
        <p className="text-gray-500 italic text-center animate-pulse" dir="rtl">
          لەبارکردن...
        </p>
      )}

      {data &&
        Object.entries(data).map(([table, rows]) => (
          <div key={table} className="mb-10" dir="rtl">
            <h2 className="text-2xl font-semibold mb-5 text-gray-700 border-b border-gray-300 pb-2">
              {table}
            </h2>

            {rows.length === 0 && (
              <p className="text-gray-500 italic">هیچ داتایەک نەدۆزرایەوە</p>
            )}

            {rows.map((row, rowIndex) => (
              <div
                key={row.id}
                className="bg-white shadow-lg rounded-2xl p-6 mb-6 hover:shadow-2xl transition-shadow duration-300"
              >
                {Object.entries(row).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex flex-col sm:flex-row items-start sm:items-center mb-3 gap-3"
                  >
                    <span className="font-medium w-40 text-gray-600">
                      {KURDISH_KEYS[key] || key}:
                    </span>

                    <div className="flex-1 w-full">
                      {key === "zhmaray_tomar" ? (
                        <select
                          value={value}
                          onChange={(e) =>
                            handleInputChange(
                              table,
                              rowIndex,
                              key,
                              e.target.value,
                            )
                          }
                          className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
                        >
                          <option value="هەیە">هەیە</option>
                          <option value="نیە">نیە</option>
                        </select>
                      ) : key === "files" ? (
                        <input
                          type="file"
                          multiple
                          onChange={(e) =>
                            handleFileChange(table, rowIndex, e.target.files)
                          }
                          className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
                        />
                      ) : (
                        <input
                          type="text"
                          value={value}
                          className="border border-gray-300 rounded-xl px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 shadow-sm"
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
                  </div>
                ))}

                <div className="flex flex-wrap gap-3 mt-5">
                  <button
                    onClick={() => handleDelete(table, row.id)}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition-all transform hover:scale-105"
                  >
                    سڕینەوە
                  </button>
                  <button
                    onClick={() => handleUpdate(table, row.id, row)}
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition-all transform hover:scale-105"
                  >
                    چاککردن
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
};

export default EditData;
