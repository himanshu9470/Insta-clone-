import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import StoryUploadModal from './StoryUploadModal';
import '../styles/Stories.css';

const Stories = () => {
  const { user } = useAuth();
  const [userStories, setUserStories] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchStoriesFeed();
    }
  }, [user]);

  const fetchStoriesFeed = async () => {
    try {
      const response = await api.get('/api/stories/feed');
      setUserStories(response.data);
    } catch (error) {
      console.error('Failed to fetch stories feed:', error);
    }
  };

  const handleMyStoryClick = () => {
    // If they already have a story, maybe they want to view it (for now navigate to profile)
    // But if they don't, open the upload modal
    if (hasMyStory) {
      navigate(`/profile/${user?.username}`);
    } else {
      setShowUploadModal(true);
    }
  };

  // Find if current user has an active story
  const currentUserStoryData = userStories.find(s => s.userId === user?.id);
  const hasMyStory = !!currentUserStoryData;
  const otherStories = userStories.filter(s => s.userId !== user?.id);

  return (
    <>
      <div className="stories-container">
        {/* Current User Story */}
        <div className="story-item" onClick={handleMyStoryClick}>
          <div className={`story-avatar-container ${hasMyStory ? 'has-story' : 'my-story'}`} style={{ cursor: 'pointer' }}>
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="Your Story" className="story-avatar" />
            ) : (
              <div className="story-avatar placeholder">
                {user?.username?.charAt(0).toUpperCase()}
              </div>
            )}
            {!hasMyStory && <div className="add-story-btn">+</div>}
          </div>
          <span className="story-username">Your Story</span>
        </div>

      {/* Followed Users Stories */}
      {otherStories.map((storyData) => (
        <div 
          key={storyData.userId} 
          className="story-item"
          onClick={() => navigate(`/profile/${storyData.username}`)}
        >
          <div className="story-avatar-container has-story">
            {storyData.avatarUrl ? (
              <img src={storyData.avatarUrl} alt={storyData.username} className="story-avatar" />
            ) : (
              <div className="story-avatar placeholder">
                {storyData.username.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <span className="story-username">{storyData.username}</span>
        </div>
      ))}
    </div>
    
    <StoryUploadModal 
      isOpen={showUploadModal}
      onClose={() => setShowUploadModal(false)}
      onUploadSuccess={fetchStoriesFeed}
    />
    </>
  );
};

export default Stories;
