import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/Search.css';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(true);
  const navigate = useNavigate();

  // Load suggestions on mount
  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    setLoadingSuggestions(true);
    try {
      const response = await api.get('/api/users/suggestions');
      setSuggestions(response.data);
    } catch (error) {
      console.error('Failed to fetch suggestions:', error);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.trim()) {
        searchUsers(query);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const searchUsers = async (searchQuery) => {
    setLoading(true);
    try {
      const response = await api.get('/api/users/search', {
        params: { query: searchQuery }
      });
      setResults(response.data);
    } catch (error) {
      console.error('Failed to search users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (username) => {
    navigate(`/profile/${username}`);
  };

  return (
    <div className="search-page">
      <div className="search-container">
        <h2>Search</h2>
        
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by username or name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div className="search-results">
          {loading && <div className="search-message">Searching...</div>}
          
          {!loading && query && results.length === 0 && (
            <div className="search-message">No results found for "{query}"</div>
          )}

          {!loading && query && results.map(user => (
            <div 
              key={user.id} 
              className="search-result-item"
              onClick={() => handleUserClick(user.username)}
            >
              <img 
                src={user.avatarUrl || 'https://via.placeholder.com/50'} 
                alt={user.username} 
                className="result-avatar"
              />
              <div className="result-info">
                <span className="result-username">{user.username}</span>
                <span className="result-fullname">{user.fullName}</span>
              </div>
            </div>
          ))}

          {!query && (
            <div className="suggestions-section">
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>Suggested for you</h3>
              {loadingSuggestions ? (
                <div className="search-message">Loading suggestions...</div>
              ) : suggestions.length === 0 ? (
                <div className="search-message">No suggestions available</div>
              ) : (
                suggestions.map(user => (
                  <div 
                    key={user.id} 
                    className="search-result-item"
                    onClick={() => handleUserClick(user.username)}
                  >
                    <img 
                      src={user.avatarUrl || 'https://via.placeholder.com/50'} 
                      alt={user.username} 
                      className="result-avatar"
                    />
                    <div className="result-info">
                      <span className="result-username">{user.username}</span>
                      <span className="result-fullname">{user.fullName}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
