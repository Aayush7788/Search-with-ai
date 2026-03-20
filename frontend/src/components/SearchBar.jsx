import React from 'react';

function SearchBar({ query, setQuery, onSearch, loading, onReset, hasFilter, error }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <input 
          type="text" 
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Try: 'cheap electronics', 'highly rated books', 'best kitchen under $25'..."
        />
        {(query.length > 0 && query.trim().length < 3 && !error) && (
          <div className="inline-hint">Please enter at least 3 characters</div>
        )}
      </div>
      <button className="search-button" onClick={onSearch} disabled={loading}>
        {loading && <div className="spinner"></div>}
        <span>Search</span>
      </button>

      {hasFilter && (
        <button className="reset-button" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}

export default SearchBar;
