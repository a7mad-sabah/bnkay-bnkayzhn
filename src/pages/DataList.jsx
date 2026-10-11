// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   Download,
//   FileText,
//   Database,
//   Code,
//   RefreshCw,
//   Search,
//   ChevronRight,
//   ChevronLeft,
// } from "lucide-react";
// import { BASE_URL } from "../config/api";

// // 🔹 فەرهەنگی وەرگێڕانی کۆڵۆمەکان بۆ هەر چوار زمانەکە
// const COLUMN_TRANSLATIONS = {
//   ku: {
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
//     tagekan: "تاگەکان",
//   },
//   ar: {
//     naw: "الاسم",
//     sal: "السنة",
//     jori_balga: "نوع الوثيقة",
//     sarnuser: "رئيس التحرير",
//     xawen_imtiyaz: "صاحب الامتياز",
//     zmara: "العدد",
//     nrx: "السعر",
//     nawnishani_dwom: "العنوان الثاني",
//     zmara_para: "رقم الصفحة",
//     çapxana: "المطبعة",
//     ziman: "اللغة",
//     bash: "القسم",
//     taybatmendi: "الخصائص",
//     nuseran: "المؤلفون",
//     dokhi_amanet: "حالة الأمانة",
//     zhmaray_tomar: "رقم السجل",
//     tagekan: "الوسوم",
//   },
//   fa: {
//     naw: "نام",
//     sal: "سال",
//     jori_balga: "نوع مدرک",
//     sarnuser: "سردبیر",
//     xawen_imtiyaz: "صاحب امتیاز",
//     zmara: "شماره",
//     nrx: "قیمت",
//     nawnishani_dwom: "آدرس دوم",
//     zmara_para: "شماره صفحه",
//     çapxana: "چاپخانه",
//     ziman: "زبان",
//     bash: "بخش",
//     taybatmendi: "ویژگی",
//     nuseran: "نویسندگان",
//     dokhi_amanet: "وضعیت امانت",
//     zhmaray_tomar: "شماره ثبت",
//     tagekan: "برچسب‌ها",
//   },
//   en: {
//     naw: "Name",
//     sal: "Year",
//     jori_balga: "Document Type",
//     sarnuser: "Editor",
//     xawen_imtiyaz: "Concessionaire",
//     zmara: "Issue",
//     nrx: "Price",
//     nawnishani_dwom: "Second Address",
//     zmara_para: "Page Number",
//     çapxana: "Press",
//     ziman: "Language",
//     bash: "Department",
//     taybatmendi: "Property",
//     nuseran: "Authors",
//     dokhi_amanet: "Deposit Status",
//     zhmaray_tomar: "Record Number",
//     tagekan: "Tags",
//   },
// };

// const DataList = () => {
//   const { t, i18n } = useTranslation();

//   const [data, setData] = useState({
//     govar: [],
//     rojname: [],
//     photos: [],
//     nama: [],
//   });
//   const [activeTab, setActiveTab] = useState("govar");
//   const [searchId, setSearchId] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [toast, setToast] = useState(null);

//   // Pagination states (۲۰ داتا لە هەر پەڕەیەکدا)
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 20;

//   const showToast = (msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(null), 3000);
//   };

//   // هێنانی داتاکان لە PHP API
//   const fetchDatabaseData = async (zhmarayTomar = "") => {
//     setLoading(true);
//     try {
//       let url = `${BASE_URL}get_data.php`;
//       if (zhmarayTomar) {
//         url += `?zhmaray_tomar=${zhmarayTomar}`;
//       }

//       const response = await fetch(url);
//       const result = await response.json();

//       if (result && typeof result === "object") {
//         setData(result);
//         showToast(
//           t("toastSuccess", "✨ داتاکان بە سەرکەوتوویی لە داتابەیسەوە هێنران!"),
//         );
//         setCurrentPage(1);
//       } else {
//         showToast(t("toastError", "⚠ هەڵە لە وەرگرتنی داتا لە داتابەیس!"));
//       }
//     } catch (error) {
//       console.error("Error fetching data:", error);
//       showToast(
//         t("toastServerErr", "❌ کێشە لە پەیوەندیکردن بە سێرڤەرەوە هەیە!"),
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDatabaseData();
//   }, []);

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [activeTab]);

//   const handleSearch = (e) => {
//     e.preventDefault();
//     fetchDatabaseData(searchId);
//   };

//   // ۱. داگرتن بە شێوەی JSON
//   const downloadJSON = () => {
//     const dataStr =
//       "data:text/json;charset=utf-8," +
//       encodeURIComponent(JSON.stringify(data, null, 2));
//     const downloadAnchor = document.createElement("a");
//     downloadAnchor.setAttribute("href", dataStr);
//     downloadAnchor.setAttribute("download", "database_export.json");
//     document.body.appendChild(downloadAnchor);
//     downloadAnchor.click();
//     downloadAnchor.remove();
//     showToast(t("toastJSON", "✅ داتا بە سەرکەوتوویی بە شێوەی JSON دابەزی!"));
//   };

//   // ۲. داگرتن بە شێوەی SQL
//   const downloadSQL = () => {
//     let sqlContent = "";
//     Object.keys(data).forEach((table) => {
//       sqlContent += `-- Table: ${table}\n`;
//       if (Array.isArray(data[table]) && data[table].length > 0) {
//         const columns = Object.keys(data[table][0]).join(", ");
//         data[table].forEach((item) => {
//           const values = Object.values(item)
//             .map((val) =>
//               typeof val === "string"
//                 ? `'${val.replace(/'/g, "''")}'`
//                 : val !== null
//                   ? val
//                   : "NULL",
//             )
//             .join(", ");
//           sqlContent += `INSERT INTO ${table} (${columns}) VALUES (${values});\n`;
//         });
//       }
//       sqlContent += "\n";
//     });

//     const blob = new Blob([sqlContent], { type: "text/plain;charset=utf-8" });
//     const url = URL.createObjectURL(blob);
//     const downloadAnchor = document.createElement("a");
//     downloadAnchor.href = url;
//     downloadAnchor.download = "database_export.sql";
//     document.body.appendChild(downloadAnchor);
//     downloadAnchor.click();
//     downloadAnchor.remove();
//     showToast(t("toastSQL", "✅ داتا بە سەرکەوتوویی بە شێوەی SQL دابەزی!"));
//   };

//   // ۳. داگرتنی PDF
//   const downloadPDF = () => {
//     window.print();
//     showToast(t("toastPDF", "🖨 پەڕەی چاپکردن بۆ PDF کرایەوە!"));
//   };

//   const tablesList = ["govar", "rojname", "photos", "nama"];
//   const currentTableData = data[activeTab] || [];

//   // Pagination Logic (۲۰ داتا لە هەر پەڕەیەکدا)
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = currentTableData.slice(
//     indexOfFirstItem,
//     indexOfLastItem,
//   );
//   const totalPages = Math.ceil(currentTableData.length / itemsPerPage);

//   const currentLang = ["ku", "ar", "fa", "en"].includes(i18n.language)
//     ? i18n.language
//     : "ku";
//   const isRtl = ["ku", "ar", "fa"].includes(currentLang);

//   // کارکرد بۆ گۆڕینی ناوی کۆڵۆمەکان بەپێی زمانەکە
//   const getColumnName = (colKey) => {
//     return (
//       COLUMN_TRANSLATIONS[currentLang]?.[colKey] ||
//       COLUMN_TRANSLATIONS["ku"]?.[colKey] ||
//       colKey
//     );
//   };

//   return (
//     <div
//       className="max-w-[85%] mx-auto mt-8 p-6 bg-slate-900 border border-slate-700/60 rounded-2xl shadow-xl text-right"
//       dir={isRtl ? "rtl" : "ltr"}
//     >
//       {/* Toast */}
//       {toast && (
//         <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-2xl shadow-2xl z-50 text-xs border border-slate-700 flex items-center gap-2">
//           <span>{toast}</span>
//         </div>
//       )}

//       {/* Header & Controls */}
//       <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
//         <div>
//           <h1 className="text-xl font-bold text-white">
//             {t("title", "بەڕێوەبردنی داتاکانی داتابەیس")}
//           </h1>
//           <p className="text-xs text-slate-400 mt-1">
//             {t(
//               "subtitle",
//               "هێنانی ڕاستەوخۆی داتا لە MySQL و دابەزاندنی بە چەند شێوازێک",
//             )}
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2.5 items-center">
//           <button
//             onClick={() => {
//               setSearchId("");
//               fetchDatabaseData("");
//             }}
//             className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-medium transition-all"
//           >
//             <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
//             <span>{t("refresh", "نوێکردنەوە")}</span>
//           </button>

//           <button
//             onClick={downloadPDF}
//             className="flex items-center gap-2 px-3.5 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-xl text-xs font-medium transition-all"
//           >
//             <FileText size={15} />
//             <span>{t("pdf", "داگرتنی PDF")}</span>
//           </button>

//           <button
//             onClick={downloadSQL}
//             className="flex items-center gap-2 px-3.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-medium transition-all"
//           >
//             <Database size={15} />
//             <span>{t("sql", "داگرتنی SQL")}</span>
//           </button>

//           <button
//             onClick={downloadJSON}
//             className="flex items-center gap-2 px-3.5 py-2 bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 border border-amber-500/30 rounded-xl text-xs font-medium transition-all"
//           >
//             <Code size={15} />
//             <span>{t("json", "داگرتنی JSON")}</span>
//           </button>
//         </div>
//       </div>

//       {/* گەڕان بەپێی ژمارەی تۆمار */}
//       <form
//         onSubmit={handleSearch}
//         className="flex gap-2 mb-6 items-center bg-slate-800/60 p-3 rounded-xl border border-slate-700"
//       >
//         <div className="flex items-center gap-2 flex-grow">
//           <Search size={16} className="text-slate-400" />
//           <input
//             type="number"
//             placeholder={t(
//               "searchPlaceholder",
//               "گەڕان بەپێی ژمارەی تۆمار (zhmaray_tomar)...",
//             )}
//             value={searchId}
//             onChange={(e) => setSearchId(e.target.value)}
//             className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
//           />
//         </div>
//         <button
//           type="submit"
//           className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-all"
//         >
//           {t("searchBtn", "گەڕان")}
//         </button>
//       </form>

//       {/* تابەکانی خشتەکان */}
//       <div className="flex flex-wrap gap-2 mb-4 border-b border-slate-800 pb-3">
//         {tablesList.map((tblKey) => (
//           <button
//             key={tblKey}
//             onClick={() => setActiveTab(tblKey)}
//             className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
//               activeTab === tblKey
//                 ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
//                 : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
//             }`}
//           >
//             {t(`tables.${tblKey}`, tblKey)} (
//             {Array.isArray(data[tblKey]) ? data[tblKey].length : 0})
//           </button>
//         ))}
//       </div>

//       {/* خشتەی پیشاندانی داتاکان */}
//       <div className="overflow-x-auto rounded-xl border border-slate-700 min-h-[250px]">
//         {loading ? (
//           <div className="flex justify-center items-center py-20 text-slate-400 text-xs">
//             {t("loading", "چاوەڕوان بە، داتا لە داتابەیسەوە دەهێنرێت...")}
//           </div>
//         ) : currentItems.length > 0 ? (
//           <table className="w-full text-right text-xs text-slate-300">
//             <thead className="bg-slate-800 text-slate-200 border-b border-slate-700">
//               <tr>
//                 {Object.keys(currentItems[0]).map((col) => (
//                   <th key={col} className="p-3.5 whitespace-nowrap">
//                     {getColumnName(col)}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-800">
//               {currentItems.map((row, idx) => (
//                 <tr
//                   key={idx}
//                   className="hover:bg-slate-800/50 transition-colors"
//                 >
//                   {Object.values(row).map((val, vIdx) => (
//                     <td
//                       key={vIdx}
//                       className="p-3.5 whitespace-nowrap max-w-xs truncate"
//                     >
//                       {val !== null ? String(val) : "-"}
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         ) : (
//           <div className="flex justify-center items-center py-20 text-slate-400 text-xs">
//             {t("noData", "هیچ داتایەک لەم خشتەیەدا نەدۆزراوەتەوە.")}
//           </div>
//         )}
//       </div>

//       {/* Pagination Controls */}
//       {totalPages > 1 && (
//         <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
//           <div>
//             {t("page", "پەڕەی")} {currentPage} {t("of", "لە")} {totalPages}
//           </div>
//           <div className="flex gap-2">
//             <button
//               onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//               className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 rounded-lg transition-all"
//             >
//               {isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
//               <span>{t("prev", "پێشوو")}</span>
//             </button>
//             <button
//               onClick={() =>
//                 setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//               }
//               disabled={currentPage === totalPages}
//               className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 rounded-lg transition-all"
//             >
//               <span>{t("next", "دواتر")}</span>
//               {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DataList;
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
  Download,
  FileText,
  Database,
  Code,
  RefreshCw,
  Search,
  ChevronRight,
  ChevronLeft,
  Eye,
  X,
} from "lucide-react";
import { BASE_URL } from "../config/api";

// 🔹 فەرهەنگی وەرگێڕانی کۆڵۆمەکان بۆ هەر چوار زمانەکە
const COLUMN_TRANSLATIONS = {
  ku: {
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
    tagekan: "تاگەکان",
    files: "پەڕگەکان",
  },
  ar: {
    naw: "الاسم",
    sal: "السنة",
    jori_balga: "نوع الوثيقة",
    sarnuser: "رئيس التحرير",
    xawen_imtiyaz: "صاحب الامتياز",
    zmara: "العدد",
    nrx: "السعر",
    nawnishani_dwom: "العنوان الثاني",
    zmara_para: "رقم الصفحة",
    çapxana: "المطبعة",
    ziman: "اللغة",
    bash: "القسم",
    taybatmendi: "الخصائص",
    nuseran: "المؤلفون",
    dokhi_amanet: "حالة الأمانة",
    zhmaray_tomar: "رقم السجل",
    tagekan: "الوسوم",
    files: "الملفات",
  },
  fa: {
    naw: "نام",
    sal: "سال",
    jori_balga: "نوع مدرک",
    sarnuser: "سردبیر",
    xawen_imtiyaz: "صاحب امتیاز",
    zmara: "شماره",
    nrx: "قیمت",
    nawnishani_dwom: "آدرس دوم",
    zmara_para: "شماره صفحه",
    çapxana: "چاپخانه",
    ziman: "زبان",
    bash: "بخش",
    taybatmendi: "ویژگی",
    nuseran: "نویسندگان",
    dokhi_amanet: "وضعیت امانت",
    zhmaray_tomar: "شماره ثبت",
    tagekan: "برچسب‌ها",
    files: "فایل‌ها",
  },
  en: {
    naw: "Name",
    sal: "Year",
    jori_balga: "Document Type",
    sarnuser: "Editor",
    xawen_imtiyaz: "Concessionaire",
    zmara: "Issue",
    nrx: "Price",
    nawnishani_dwom: "Second Address",
    zmara_para: "Page Number",
    çapxana: "Press",
    ziman: "Language",
    bash: "Department",
    taybatmendi: "Property",
    nuseran: "Authors",
    dokhi_amanet: "Deposit Status",
    zhmaray_tomar: "Record Number",
    tagekan: "Tags",
    files: "Files",
  },
};

const DataList = () => {
  const { t, i18n } = useTranslation();

  const [data, setData] = useState({
    govar: [],
    rojname: [],
    photos: [],
    nama: [],
  });
  const [activeTab, setActiveTab] = useState("govar");
  const [searchId, setSearchId] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Modal states بۆ پیشاندانی فایلەکان
  const [modalFiles, setModalFiles] = useState(null);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchDatabaseData = async (zhmarayTomar = "") => {
    setLoading(true);
    try {
      let url = `${BASE_URL}get_data.php`;
      if (zhmarayTomar) {
        url += `?zhmaray_tomar=${zhmarayTomar}`;
      }

      const response = await fetch(url);
      const result = await response.json();

      if (result && typeof result === "object") {
        setData(result);
        showToast(
          t("toastSuccess", "✨ داتاکان بە سەرکەوتوویی لە داتابەیسەوە هێنران!"),
        );
        setCurrentPage(1);
      } else {
        showToast(t("toastError", "⚠ هەڵە لە وەرگرتنی داتا لە داتابەیس!"));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      showToast(
        t("toastServerErr", "❌ کێشە لە پەیوەندیکردن بە سێرڤەرەوە هەیە!"),
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabaseData();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDatabaseData(searchId);
  };

  const downloadJSON = () => {
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "database_export.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(t("toastJSON", "✅ داتا بە سەرکەوتوویی بە شێوەی JSON دابەزی!"));
  };

  const downloadSQL = () => {
    let sqlContent = "";
    Object.keys(data).forEach((table) => {
      sqlContent += `-- Table: ${table}\n`;
      if (Array.isArray(data[table]) && data[table].length > 0) {
        const columns = Object.keys(data[table][0]).join(", ");
        data[table].forEach((item) => {
          const values = Object.values(item)
            .map((val) =>
              typeof val === "string"
                ? `'${val.replace(/'/g, "''")}'`
                : val !== null
                  ? val
                  : "NULL",
            )
            .join(", ");
          sqlContent += `INSERT INTO ${table} (${columns}) VALUES (${values});\n`;
        });
      }
      sqlContent += "\n";
    });

    const blob = new Blob([sqlContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement("a");
    downloadAnchor.href = url;
    downloadAnchor.download = "database_export.sql";
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(t("toastSQL", "✅ داتا بە سەرکەوتوویی بە شێوەی SQL دابەزی!"));
  };

  const downloadPDF = () => {
    window.print();
    showToast(t("toastPDF", "🖨 پەڕەی چاپکردن بۆ PDF کرایەوە!"));
  };

  const tablesList = ["govar", "rojname", "photos", "nama"];
  const currentTableData = data[activeTab] || [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = currentTableData.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(currentTableData.length / itemsPerPage);

  const currentLang = ["ku", "ar", "fa", "en"].includes(i18n.language)
    ? i18n.language
    : "ku";
  const isRtl = ["ku", "ar", "fa"].includes(currentLang);

  const getColumnName = (colKey) => {
    return (
      COLUMN_TRANSLATIONS[currentLang]?.[colKey] ||
      COLUMN_TRANSLATIONS["ku"]?.[colKey] ||
      colKey
    );
  };

  return (
    <div
      className="max-w-[85%] mx-auto mt-8 p-6 bg-slate-900 border border-slate-700/60 rounded-2xl shadow-xl text-right relative"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-3 rounded-2xl shadow-2xl z-50 text-xs border border-slate-700 flex items-center gap-2">
          <span>{toast}</span>
        </div>
      )}

      {/* Files Modal */}
      {modalFiles !== null && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
            <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-3">
              <h3 className="text-white font-bold text-sm">
                {t("filesModalTitle", "فایلەکانی هاوپێچکراو")}
              </h3>
              <button
                onClick={() => setModalFiles(null)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto text-xs text-slate-300 space-y-3 pr-1">
              {modalFiles === "0" || !modalFiles ? (
                <p className="text-center text-slate-500 py-6">
                  {t("noFiles", "هیچ فایلێک نییە")}
                </p>
              ) : (
                (() => {
                  let filesList = [];
                  try {
                    filesList =
                      typeof modalFiles === "string"
                        ? JSON.parse(modalFiles)
                        : modalFiles;
                  } catch (e) {
                    filesList = [modalFiles];
                  }

                  if (!Array.isArray(filesList)) {
                    filesList = [filesList];
                  }

                  // ڕێڕەوی ڕاستەقینەی فۆڵدەر بەپێی تابی ئێستا (govar, rojname, ...)
                  const fileBaseUrl = BASE_URL.replace(
                    "api/",
                    `uploads/${activeTab}/`,
                  );

                  return filesList.length > 0 ? (
                    <div className="space-y-2.5">
                      {filesList.map((file, fIdx) => {
                        const fileName =
                          typeof file === "string"
                            ? file
                            : file.name || file.url;
                        const fileUrl =
                          typeof file === "string"
                            ? `${fileBaseUrl}${file}`
                            : file.url.startsWith("http")
                              ? file.url
                              : `${fileBaseUrl}${file.url}`;

                        const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(
                          fileName,
                        );

                        return (
                          <div
                            key={fIdx}
                            className="flex items-center justify-between p-3 bg-slate-900/80 rounded-xl border border-slate-700/60 shadow-inner hover:border-slate-600 transition-all"
                          >
                            <div className="flex items-center gap-2.5 overflow-hidden">
                              <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-lg">
                                <FileText size={16} />
                              </div>
                              <span className="truncate max-w-[220px] text-slate-200 font-medium">
                                {fileName}
                              </span>
                            </div>
                            <div className="flex gap-2 shrink-0">
                              {isImage && (
                                <a
                                  href={fileUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 rounded-lg transition-all font-medium"
                                >
                                  پیشاندان
                                </a>
                              )}
                              <a
                                href={fileUrl}
                                download
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 rounded-lg transition-all font-medium"
                              >
                                داگرتن
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-center text-slate-500 py-6">
                      {t("noFiles", "هیچ فایلێک نییە")}
                    </p>
                  );
                })()
              )}
            </div>
          </div>
        </div>
      )}

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-xl font-bold text-white">
            {t("title", "بەڕێوەبردنی داتاکانی داتابەیس")}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {t(
              "subtitle",
              "هێنانی ڕاستەوخۆی داتا لە MySQL و دابەزاندنی بە چەند شێوازێک",
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 items-center">
          <button
            onClick={() => {
              setSearchId("");
              fetchDatabaseData("");
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-medium transition-all"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span>{t("refresh", "نوێکردنەوە")}</span>
          </button>

          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-3.5 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-xl text-xs font-medium transition-all"
          >
            <FileText size={15} />
            <span>{t("pdf", "داگرتنی PDF")}</span>
          </button>

          <button
            onClick={downloadSQL}
            className="flex items-center gap-2 px-3.5 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-medium transition-all"
          >
            <Database size={15} />
            <span>{t("sql", "داگرتنی SQL")}</span>
          </button>

          <button
            onClick={downloadJSON}
            className="flex items-center gap-2 px-3.5 py-2 bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 border border-amber-500/30 rounded-xl text-xs font-medium transition-all"
          >
            <Code size={15} />
            <span>{t("json", "داگرتنی JSON")}</span>
          </button>
        </div>
      </div>

      {/* گەڕان بەپێی ژمارەی تۆمار */}
      <form
        onSubmit={handleSearch}
        className="flex gap-2 mb-6 items-center bg-slate-800/60 p-3 rounded-xl border border-slate-700"
      >
        <div className="flex items-center gap-2 flex-grow">
          <Search size={16} className="text-slate-400" />
          <input
            type="number"
            placeholder={t(
              "searchPlaceholder",
              "گەڕان بەپێی ژمارەی تۆمار (zhmaray_tomar)...",
            )}
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium transition-all"
        >
          {t("searchBtn", "گەڕان")}
        </button>
      </form>

      {/* تابەکانی خشتەکان */}
      <div className="flex flex-wrap gap-2 mb-4 border-b border-slate-800 pb-3">
        {tablesList.map((tblKey) => (
          <button
            key={tblKey}
            onClick={() => setActiveTab(tblKey)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeTab === tblKey
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {t(`tables.${tblKey}`, tblKey)} (
            {Array.isArray(data[tblKey]) ? data[tblKey].length : 0})
          </button>
        ))}
      </div>

      {/* خشتەی پیشاندانی داتاکان */}
      <div className="overflow-x-auto rounded-xl border border-slate-700 min-h-[250px]">
        {loading ? (
          <div className="flex justify-center items-center py-20 text-slate-400 text-xs">
            {t("loading", "چاوەڕوان بە، داتا لە داتابەیسەوە دەهێنرێت...")}
          </div>
        ) : currentItems.length > 0 ? (
          <table className="w-full text-right text-xs text-slate-300">
            <thead className="bg-slate-800 text-slate-200 border-b border-slate-700">
              <tr>
                {Object.keys(currentItems[0]).map((col) => (
                  <th key={col} className="p-3.5 whitespace-nowrap">
                    {getColumnName(col)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {currentItems.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-800/50 transition-colors"
                >
                  {Object.entries(row).map(([colKey, val], vIdx) => (
                    <td
                      key={vIdx}
                      className="p-3.5 whitespace-nowrap max-w-xs truncate"
                    >
                      {colKey === "files" ? (
                        val === "0" || val === 0 || !val ? (
                          <span>0</span>
                        ) : (
                          <button
                            onClick={() => setModalFiles(val)}
                            className="p-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 rounded-lg transition-all inline-flex items-center gap-1"
                            title="پیشاندانی فایلەکان"
                          >
                            <Eye size={14} />
                          </button>
                        )
                      ) : val !== null ? (
                        String(val)
                      ) : (
                        "-"
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex justify-center items-center py-20 text-slate-400 text-xs">
            {t("noData", "هیچ داتایەک لەم خشتەیەدا نەدۆزراوەتەوە.")}
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
          <div>
            {t("page", "پەڕەی")} {currentPage} {t("of", "لە")} {totalPages}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 rounded-lg transition-all"
            >
              {isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
              <span>{t("prev", "پێشوو")}</span>
            </button>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 rounded-lg transition-all"
            >
              <span>{t("next", "دواتر")}</span>
              {isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataList;