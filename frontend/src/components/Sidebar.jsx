import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUnreadCount();
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  const fetchUnreadCount = async () => {
    try {
      const response = await api.get('/api/notifications/unread-count');
      setUnreadCount(response.data);
    } catch (error) {
      console.error('Failed to fetch unread count:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <div className="sidebar">
      <div className="sidebar-logo-container">
        <Link to="/" className="sidebar-logo">
          <span className="logo-icon">📸</span>
          <span className="logo-text">PhotoShare</span>
        </Link>
      </div>

      <div className="sidebar-nav">
        <Link to="/" className={`sidebar-link ${location.pathname === '/' ? 'active' : ''}`}>
          <span className="nav-icon">🏠</span>
          <span className="nav-text">Home</span>
        </Link>
        <Link to="#" className="sidebar-link">
          <span className="nav-icon">🎬</span>
          <span className="nav-text">Reels</span>
        </Link>
        <Link to="/messages" className={`sidebar-link ${location.pathname.startsWith('/messages') ? 'active' : ''}`}>
          <span className="nav-icon">💬</span>
          <span className="nav-text">Messages</span>
        </Link>
        <Link to="/search" className={`sidebar-link ${location.pathname === '/search' ? 'active' : ''}`}>
          <span className="nav-icon">🔍</span>
          <span className="nav-text">Search</span>
        </Link>
        <Link to="#" className="sidebar-link">
          <span className="nav-icon">🧭</span>
          <span className="nav-text">Explore</span>
        </Link>
        <Link to="/notifications" className={`sidebar-link ${location.pathname === '/notifications' ? 'active' : ''}`}>
          <div className="nav-icon-container">
            <span className="nav-icon">❤️</span>
            {unreadCount > 0 && <span className="badge">{unreadCount > 9 ? '9+' : unreadCount}</span>}
          </div>
          <span className="nav-text">Notifications</span>
        </Link>
        <Link to="/create-post" className={`sidebar-link ${location.pathname === '/create-post' ? 'active' : ''}`}>
          <span className="nav-icon">➕</span>
          <span className="nav-text">Create</span>
        </Link>
        <Link to={`/profile/${user?.username}`} className={`sidebar-link ${location.pathname.startsWith('/profile') ? 'active' : ''}`}>
          <div className="nav-avatar">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.username} />
            ) : (
              <span>{user?.username?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <span className="nav-text">Profile</span>
        </Link>
      </div>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="sidebar-link sidebar-menu-btn">
          <span className="nav-icon">☰</span>
          <span className="nav-text">More</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
