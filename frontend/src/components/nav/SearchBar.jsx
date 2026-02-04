import React, { useState } from 'react';
import { useProducts } from '../../hooks/shopHooks';
import { useNavigate } from 'react-router-dom';


const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const products = useProducts();
  const navigate = useNavigate();

  // Get unique product titles
  const allSuggestions = Array.from(new Set(products.map(p => p.title)));

  const handleChange = e => {
    const val = e.target.value;
    setQuery(val);
    setSuggestions(val ? allSuggestions.filter(s => s.toLowerCase().includes(val.toLowerCase())) : []);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
    // Optionally navigate to a search results page or filter products
    if (navigate) {
      navigate(`/products?search=${encodeURIComponent(suggestion)}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      if (navigate) {
        navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      }
      setSuggestions([]);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} autoComplete="off">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search for products, brands..."
        style={{width:'100%',padding:'10px 16px',fontSize:18,borderRadius:8,border:'1px solid #ccc'}}
      />
      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map(s => (
            <div key={s} className="suggestion-item" onClick={() => handleSuggestionClick(s)} style={{cursor:'pointer'}}>{s}</div>
          ))}
        </div>
      )}
    </form>
  );
};

export default SearchBar;
