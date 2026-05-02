import { useState } from "react";

function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  const handleSearch = () => {
    if (onSearch) {
      onSearch(text);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-3 flex flex-col md:flex-row gap-3">
      
      <input
        type="text"
        placeholder="Search events, concerts, sports..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 px-4 py-3 outline-none rounded-xl border border-gray-200"
      />

      <button
        onClick={handleSearch}
        className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl hover:opacity-90"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;