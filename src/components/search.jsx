import React from "react";

export default function Search({ searchText, setSearchText }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search transactions..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
    </div>
  );
}