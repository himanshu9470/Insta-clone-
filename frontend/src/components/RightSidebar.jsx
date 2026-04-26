import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import Footer from './Footer';
import '../styles/RightSidebar.css';

const RightSidebar = () => {
  const { user } = useAuth();
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchSuggestions();
    }
  }, [user]);

  const fetchSuggestions = async () => {
    try {
      const response = await api.get('/api/users/suggestions');
      setSuggestedUsers(response.data.slice(0, 5)); // Show max 5 suggestions
    } catch (error) {
      console.error('Failed to fetch suggestions:', error);
    }
  };

  const handleUserClick = (username) => {
    navigate(`/profile/${username}`);
  };

  if (!user) return null;

  return (
    <div className="right-sidebar">
      {/* Current User Profile Snippet */}
      <div className="rs-profile">
        <Link to={`/profile/${user.username}`} className="rs-avatar">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.username} />
          ) : (
            <span>{user.username.charAt(0).toUpperCase()}</span>
          )}
        </Link>
        <div className="rs-user-info">
          <Link to={`/profile/${user.username}`} className="rs-username">
            {user.username}
          </Link>
          <span className="rs-fullname">{user.fullName || user.username}</span>
        </div>
        <button className="rs-switch-btn">Switch</button>
      </div>

      {/* Suggested Users */}
      <div className="rs-suggestions">
        <div className="rs-suggestions-header">
          <span className="rs-suggestions-title">Suggested for you</span>
          <button className="rs-see-all-btn">See All</button>
        </div>

        <div className="rs-suggestions-list">
          {suggestedUsers.map(suggested => (
            <div key={suggested.id} className="rs-suggested-user">
              <div 
                className="rs-avatar small" 
                onClick={() => handleUserClick(suggested.username)}
                style={{ cursor: 'pointer' }}
              >
                {suggested.avatarUrl ? (
                  <img src={suggested.avatarUrl} alt={suggested.username} />
                ) : (
                  <span>{suggested.username.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="rs-user-info">
                <span 
                  className="rs-username" 
                  onClick={() => handleUserClick(suggested.username)}
                  style={{ cursor: 'pointer' }}
                >
                  {suggested.username}
                </span>
                <span className="rs-subtitle">Suggested for you</span>
              </div>
              <button 
                className="rs-follow-btn"
                onClick={() => handleUserClick(suggested.username)}
              >
                View
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer in Sidebar */}
      <div className="rs-footer-wrapper">
        <Footer />
      </div>
    </div>
  );
};

export default RightSidebar;
