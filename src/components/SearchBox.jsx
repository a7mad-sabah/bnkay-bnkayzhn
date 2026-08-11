import React from "react";

const SearchBox = ({ query, setQuery }) => {
  return (
    <div className="flex justify-center mt-10 text-white">
      <input
        type="text"
        placeholder="🔍 گەڕان ..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full max-w-md h-12 px-4 rounded-full border outline-none"
      />
    </div>
  );
};

export default SearchBox;
