import React, { useState } from "react";

const SimpleTabs = () => {
  const tabs = [
    { label: "کتێب" },
    { label: "ڕۆژنامە" },
    { label: "نامە" },
    { label: "گۆڤار" },
    { label: "فایل" },
    { label: "فۆتۆ" },
    { label: "پەرەگراف" },
    { label: "دەستنووس" },
  ];

  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    paragraph: { title: "", content: "" },
    manuscript: { title: "", description: "" },
    photo: { title: "", image: null },
    file: { title: "", file: null },
    magazine: { name: "", issue: "", description: "" },
    letter: { sender: "", receiver: "", message: "" },
    newspaper: { name: "", date: "", summary: "" },
    book: { title: "", author: "", pages: "" },
  });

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
      alert("⚠️ تکایە بۆشاییەکان پڕبکەرەوە!");
      return;
    }

    console.log("📦 Data for", tabKey, fields);
    alert(`✅ زانیاری ${tabKey} بەسەرکەوتوویی نێردرا!`);
  };

  const renderForm = () => {
    switch (tabs[activeTab].label) {
      case "پەرەگراف":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("paragraph");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناونیشان"
              value={formData.paragraph.title}
              onChange={(e) =>
                handleChange("paragraph", "title", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="ناوەڕۆک"
              value={formData.paragraph.content}
              onChange={(e) =>
                handleChange("paragraph", "content", e.target.value)
              }
              className="w-full p-2 border rounded h-28"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              ناردن
            </button>
          </form>
        );

      case "دەستنووس":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("manuscript");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناونیشان"
              value={formData.manuscript.title}
              onChange={(e) =>
                handleChange("manuscript", "title", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="پێناسە"
              value={formData.manuscript.description}
              onChange={(e) =>
                handleChange("manuscript", "description", e.target.value)
              }
              className="w-full p-2 border rounded h-28"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      case "فۆتۆ":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("photo");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناونیشان"
              value={formData.photo.title}
              onChange={(e) => handleChange("photo", "title", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                handleChange("photo", "image", e.target.files[0])
              }
              className="w-full p-2 border rounded"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      case "فایل":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("file");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناونیشان"
              value={formData.file.title}
              onChange={(e) => handleChange("file", "title", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="file"
              onChange={(e) => handleChange("file", "file", e.target.files[0])}
              className="w-full p-2 border rounded"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      case "گۆڤار":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("magazine");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناوی گۆڤار"
              value={formData.magazine.name}
              onChange={(e) => handleChange("magazine", "name", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="text"
              placeholder="ژمارەی ژمارە"
              value={formData.magazine.issue}
              onChange={(e) =>
                handleChange("magazine", "issue", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="پێناسە"
              value={formData.magazine.description}
              onChange={(e) =>
                handleChange("magazine", "description", e.target.value)
              }
              className="w-full p-2 border rounded h-24"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      case "نامە":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("letter");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="نێرەر"
              value={formData.letter.sender}
              onChange={(e) => handleChange("letter", "sender", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="text"
              placeholder="وەردەگر"
              value={formData.letter.receiver}
              onChange={(e) =>
                handleChange("letter", "receiver", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="پەیام"
              value={formData.letter.message}
              onChange={(e) =>
                handleChange("letter", "message", e.target.value)
              }
              className="w-full p-2 border rounded h-24"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      case "ڕۆژنامە":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("newspaper");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناوی ڕۆژنامە"
              value={formData.newspaper.name}
              onChange={(e) =>
                handleChange("newspaper", "name", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <input
              type="date"
              value={formData.newspaper.date}
              onChange={(e) =>
                handleChange("newspaper", "date", e.target.value)
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="پوختە"
              value={formData.newspaper.summary}
              onChange={(e) =>
                handleChange("newspaper", "summary", e.target.value)
              }
              className="w-full p-2 border rounded h-24"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      case "کتێب":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit("book");
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="ناوی کتێب"
              value={formData.book.title}
              onChange={(e) => handleChange("book", "title", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="text"
              placeholder="نووسەر"
              value={formData.book.author}
              onChange={(e) => handleChange("book", "author", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <input
              type="number"
              placeholder="ژمارەی لاپەڕەکان"
              value={formData.book.pages}
              onChange={(e) => handleChange("book", "pages", e.target.value)}
              className="w-full p-2 border rounded"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              ناردن
            </button>
          </form>
        );

      default:
        return <p>هیچ فۆڕمێک نییە.</p>;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10" dir="rtl">
      {/* Tabs Header */}
      <div className="flex border-b border-gray-300">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`flex-1 text-center py-2 px-4 font-medium text-sm transition 
              ${
                activeTab === index
                  ? "border-b-2 border-indigo-600 text-indigo-600"
                  : "text-gray-600 hover:text-indigo-500"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4 bg-white border border-t-0 border-gray-300 rounded-b-lg shadow-sm">
        {renderForm()}
      </div>
    </div>
  );
};

export default SimpleTabs;
