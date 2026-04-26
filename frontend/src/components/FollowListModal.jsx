import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/FollowListModal.css';

const FollowListModal = ({ isOpen, onClose, userId, type }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && userId && type) {
      fetchUsers();
    }
  }, [isOpen, userId, type]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/api/users/${userId}/${type}`);
      setUsers(response.data);
    } catch (error) {
      console.error(`Error fetching ${type}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (username) => {
    onClose();
    navigate(`/profile/${username}`);
  };

  if (!isOpen) return null;

  return (
    <div className="follow-modal-overlay" onClick={onClose}>
      <div className="follow-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="follow-modal-header">
          <h3>{type === 'followers' ? 'Followers' : 'Following'}</h3>
          <button className="follow-close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="follow-users-list">
          {loading ? (
            <div className="follow-loading">Loading...</div>
          ) : users.length === 0 ? (
            <div className="follow-empty">No {type} yet.</div>
          ) : (
            users.map(user => (
              <div 
                key={user.id} 
                className="follow-user-item"
                onClick={() => handleUserClick(user.username)}
              >
                <img 
                  src={user.avatarUrl || 'https://via.placeholder.com/44'} 
                  alt={user.username}
                  className="follow-avatar"
                />
                <div className="follow-user-info">
                  <span className="follow-username">{user.username}</span>
                  <span className="follow-fullname">{user.fullName}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FollowListModal;
