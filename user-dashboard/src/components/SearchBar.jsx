import React, { forwardRef } from 'react';
import '../styles/SearchBar.css';

const SearchBar = forwardRef(({ value, onChange, placeholder }, ref) => {
  return (
    <div className="search-container">
      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          ref={ref}
          type="text"
          className="search-input"
          placeholder={placeholder || "Search users by name..."}
          value={value}
          onChange={onChange}
        />
        {value && (
          <button className="clear-btn" onClick={() => onChange({ target: { value: '' } })}>
            ✕
          </button>
        )}
      </div>
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;