import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import api from '../services/api';
import '../styles/Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
    markAllAsRead();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/api/notifications', {
        params: { page: 0, size: 20 }
      });
      setNotifications(response.data.content);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put('/api/notifications/read-all');
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };

  const handleNotificationClick = (notification) => {
    if (notification.type === 'FOLLOW') {
      navigate(`/profile/${notification.actor.username}`);
    } else if (notification.type === 'LIKE' || notification.type === 'COMMENT') {
      // In a fully featured app, we'd navigate to the specific post.
      // For now, we'll navigate to the user's profile where the post is.
      navigate(`/profile/${notification.actor.username}`); // Navigating to actor's profile or current user's profile
    }
  };

  const renderNotificationMessage = (notification) => {
    switch (notification.type) {
      case 'LIKE':
        return 'liked your post.';
      case 'COMMENT':
        return 'commented on your post.';
      case 'FOLLOW':
        return 'started following you.';
      default:
        return 'interacted with you.';
    }
  };

  if (loading) {
    return (
      <div className="notifications-page">
        <div className="notifications-container">
          <div className="loading-state">Loading notifications...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="notifications-page">
      <div className="notifications-container">
        <h2>Notifications</h2>
        
        <div className="notifications-list">
          {notifications.length === 0 ? (
            <div className="empty-notifications">
              <div className="empty-icon">🔔</div>
              <p>No notifications yet</p>
            </div>
          ) : (
            notifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification-item ${!notification.read ? 'unread' : ''}`}
                onClick={() => handleNotificationClick(notification)}
              >
                <img 
                  src={notification.actor.avatarUrl || 'https://via.placeholder.com/40'} 
                  alt={notification.actor.username} 
                  className="actor-avatar"
                />
                
                <div className="notification-content">
                  <p>
                    <span className="actor-username">{notification.actor.username}</span>
                    {' '}
                    <span className="notification-text">{renderNotificationMessage(notification)}</span>
                  </p>
                  <span className="notification-time">
                    {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                  </span>
                </div>

                {notification.postImageUrl && (
                  <img 
                    src={notification.postImageUrl} 
                    alt="Post thumbnail" 
                    className="post-thumbnail"
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
