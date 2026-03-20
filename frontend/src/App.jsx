import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import SearchBar from './components/SearchBar';
import FilterBadges from './components/FilterBadges';
import ProductGrid from './components/ProductGrid';

function applyFilter(allProducts, filter) {
  if (!filter) return allProducts;
  let result = [...allProducts];

  // Step 1: Filter by category
  if (filter.category) {
    result = result.filter(p => p.category === filter.category);
  }
  // Step 2: Filter by maxPrice
  if (filter.maxPrice !== null) {
    result = result.filter(p => p.price <= filter.maxPrice);
  }
  // Step 3: Filter by minRating
  if (filter.minRating !== null) {
    result = result.filter(p => p.rating >= filter.minRating);
  }
  // Step 4: Sort
  if (filter.sortBy === "price_asc") result.sort((a, b) => a.price - b.price);
  if (filter.sortBy === "price_desc") result.sort((a, b) => b.price - a.price);
  if (filter.sortBy === "rating_desc") result.sort((a, b) => b.rating - a.rating);
  if (filter.sortBy === "rating_asc") result.sort((a, b) => a.rating - b.rating);

  return result;
}

function App() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(null);
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/api/products`)
      .then(res => {
        setProducts(res.data.products);
        setFiltered(res.data.products);
      })
      .catch(err => {
        console.error("Backend connection error:", err);
        setError("Could not connect to server. Make sure backend is running.");
      });
  }, []);

  const handleSearch = async (overrideQuery = null) => {
    const q = overrideQuery ?? query;
    if (!q.trim()) {
      setError("Please type something to search.");
      return;
    }
    if (q.trim().length < 3) return;

    setLoading(true);
    setError(null);

    try {
      const res = await axios.post(`${API_URL}/api/parse-filter`, { query: q });
      const parsedFilter = res.data.filter;

      if (!parsedFilter) {
        throw new Error("Invalid filter received");
      }

      setFilter(parsedFilter);
      setFiltered(applyFilter(products, parsedFilter));
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError("AI service unavailable. Check your API key.");
      } else {
        setError("Could not connect to server. Make sure backend is running.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuery("");
    setFilter(null);
    setFiltered(products);
    setError(null);
  };

  const handleSuggestionClick = (suggestionText) => {
    let match = suggestionText.match(/Try '(.+)'/);
    let textToSearch = "";
    if (match && match[1]) {
      textToSearch = match[1];
    } else {
      textToSearch = suggestionText.replace(/Did you mean\s*/i, '').replace(/\?/g, '').trim();
      if (!textToSearch) textToSearch = suggestionText;
    }
    setQuery(textToSearch);
    handleSearch(textToSearch);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Hey, do search something sir</h1>
        <p>The only search bar for you and your team</p>
      </header>

      {error && <div className="error-banner">⚠ {error}</div>}

      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={() => handleSearch()}
        loading={loading}
        onReset={handleReset}
        hasFilter={filter !== null}
        error={error}
      />

      {filter && (
        <FilterBadges
          filter={filter}
          onSuggestionClick={handleSuggestionClick}
        />
      )}

      <ProductGrid products={filtered} totalCount={products.length} />
    </div>
  );
}

export default App;
