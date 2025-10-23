import React, { useState } from "react";

const Dropdown = () => {
  const [selected, setSelected] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSelect = (value) => {
    setSelected(value);
    if (value === "admin") {
      setShowModal(true);
    } else {
      setShowModal(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      alert("بەخێربێیت ئەدمین 👑");
      setShowModal(false);
      window.location.reload(); // Refresh page
    } else {
      alert("ناو یان پاسۆرد هەڵەیە ❌");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20 space-y-4">
      {/* Dropdown */}
      <select
        value={selected}
        onChange={(e) => handleSelect(e.target.value)}
        className="p-2 border border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-400"
      >
        <option value="">-- هەڵبژێرە --</option>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-80 relative animate-fade-in">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 text-gray-600 text-xl hover:text-red-500"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-center mb-4">
              🔐 Admin Login
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Animation style */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Dropdown;
