import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EditProfileModal from '../components/EditProfileModal';
import FollowListModal from '../components/FollowListModal';
import PostModal from '../components/PostModal';
import '../styles/Profile.css';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const [profileUser, setProfileUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [posts, setPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [showFollowListModal, setShowFollowListModal] = useState(false);
  const [followListType, setFollowListType] = useState('followers');
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeTab, setActiveTab] = useState('posts');

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    if (profileUser && !isOwnProfile) {
      checkFollowStatus();
    }
  }, [profileUser]);

  const checkFollowStatus = async () => {
    try {
      const response = await api.get(`/api/users/${profileUser.id}/is-following`);
      setIsFollowing(response.data);
    } catch (error) {
      console.error('Error checking follow status:', error);
    }
  };

  const handleFollowToggle = async () => {
    setFollowLoading(true);
    try {
      if (isFollowing) {
        await api.delete(`/api/users/${profileUser.id}/follow`);
        setIsFollowing(false);
        setProfileUser(prev => ({
          ...prev,
          followerCount: prev.followerCount - 1
        }));
        toast.success(`Unfollowed ${profileUser.username}`);
      } else {
        await api.post(`/api/users/${profileUser.id}/follow`);
        setIsFollowing(true);
        setProfileUser(prev => ({
          ...prev,
          followerCount: prev.followerCount + 1
        }));
        toast.success(`Following ${profileUser.username}`);
      }
    } catch (error) {
      console.error('Error toggling follow:', error);
      toast.error('Failed to toggle follow');
    } finally {
      setFollowLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, [username]);

  useEffect(() => {
    if (profileUser?.username) {
      if (activeTab === 'posts') {
        fetchUserPosts();
      } else if (activeTab === 'saved' && isOwnProfile) {
        fetchSavedPosts();
      }
    }
  }, [profileUser, activeTab]);

  const fetchUserPosts = async () => {
    setPostsLoading(true);
    try {
      const response = await api.get(`/api/posts/user/${username}`, {
        params: { page: 0, size: 12 }
      });
      setPosts(response.data.content);
    } catch (err) {
      console.error('Failed to fetch posts', err);
    } finally {
      setPostsLoading(false);
    }
  };

  const fetchSavedPosts = async () => {
    setPostsLoading(true);
    try {
      const response = await api.get(`/api/posts/saved`, {
        params: { page: 0, size: 12 }
      });
      setSavedPosts(response.data.content);
    } catch (err) {
      console.error('Failed to fetch saved posts', err);
    } finally {
      setPostsLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/api/users/${username}`);
      setProfileUser(response.data);
    } catch (err) {
      setError(err.response?.status === 404 ? 'User not found' : 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploadingAvatar(true);
    try {
      const response = await api.post('/api/users/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.success) {
        toast.success('Avatar updated successfully');
        setProfileUser((prev) => ({ ...prev, avatarUrl: response.data.avatarUrl }));
        // Update stored user for navbar
        const storedUser = JSON.parse(localStorage.getItem('user'));
        storedUser.avatarUrl = response.data.avatarUrl;
        localStorage.setItem('user', JSON.stringify(storedUser));
        window.location.reload();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to upload avatar');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleProfileUpdate = async (updatedData) => {
    try {
      const response = await api.put('/api/users/profile', updatedData);
      setProfileUser((prev) => ({
        ...prev,
        fullName: response.data.fullName,
        bio: response.data.bio,
      }));
      // Update stored user
      const storedUser = JSON.parse(localStorage.getItem('user'));
      storedUser.fullName = response.data.fullName;
      localStorage.setItem('user', JSON.stringify(storedUser));
      setShowEditModal(false);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const openFollowList = (type) => {
    setFollowListType(type);
    setShowFollowListModal(true);
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="profile-error">
        <div className="profile-error-card">
          <span className="error-icon">😕</span>
          <h2>{error}</h2>
          <button onClick={() => navigate('/')} className="error-home-btn">Go Home</button>
        </div>
      </div>
    );
  }

  if (!profileUser) return null;

  return (
    <>
      <div className="profile-page">
        <div className="profile-container">
          {/* Header */}
          <div className="profile-header">
            <div className="avatar-section">
              <div className="avatar-ring">
                <div className="avatar-wrapper">
                  {profileUser.avatarUrl ? (
                    <img src={profileUser.avatarUrl} alt={profileUser.username} className="profile-avatar" />
                  ) : (
                    <div className="avatar-placeholder">
                      {profileUser.username?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  {uploadingAvatar && (
                    <div className="avatar-overlay">
                      <div className="avatar-spinner"></div>
                    </div>
                  )}
                </div>
              </div>
              {isOwnProfile && (
                <label className="avatar-upload-btn" htmlFor="avatar-upload">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                    <circle cx="12" cy="13" r="4"></circle>
                  </svg>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    disabled={uploadingAvatar}
                    hidden
                  />
                </label>
              )}
            </div>

            <div className="profile-info">
              <div className="profile-top-row">
                <h1 className="profile-username">{profileUser.username}</h1>
                <div className="profile-actions">
                  {isOwnProfile ? (
                    <>
                      <button className="profile-action-btn" onClick={() => setShowEditModal(true)}>
                        Edit Profile
                      </button>
                      <button className="profile-action-btn">
                        View Archive
                      </button>
                      <button className="settings-btn">⚙️</button>
                    </>
                  ) : (
                    <>
                      <button 
                        className={`profile-action-btn ${isFollowing ? 'following' : ''}`}
                        onClick={handleFollowToggle}
                        disabled={followLoading}
                        style={{ background: isFollowing ? 'var(--bg-elevated)' : '#0095f6', color: '#fff' }}
                      >
                        {followLoading ? '...' : (isFollowing ? 'Following' : 'Follow')}
                      </button>
                      <button 
                        className="profile-action-btn"
                        onClick={() => navigate(`/messages/${profileUser.username}`)}
                      >
                        Message
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="profile-stats">
                <div className="profile-stat">
                  <span className="stat-value">{profileUser.postCount || 0}</span>
                  <span className="stat-name">posts</span>
                </div>
                <div className="profile-stat clickable" onClick={() => openFollowList('followers')}>
                  <span className="stat-value">{profileUser.followerCount || 0}</span>
                  <span className="stat-name">followers</span>
                </div>
                <div className="profile-stat clickable" onClick={() => openFollowList('following')}>
                  <span className="stat-value">{profileUser.followingCount || 0}</span>
                  <span className="stat-name">following</span>
                </div>
              </div>

              <div className="profile-bio">
                <h2 className="bio-name">{profileUser.fullName || profileUser.username}</h2>
                <p className="bio-text">
                  {profileUser.bio || "Just a simple guy with big dreams ☁️\nSmiles are free, but mine is rare 😊\nGood heart, better intentions ❤️"}
                </p>
              </div>
            </div>
          </div>

          {/* Highlights Section */}
          <div className="profile-highlights">
            <div className="highlight-item">
              <div className="highlight-ring">
                <div className="highlight-inner">+</div>
              </div>
              <span className="highlight-label">New</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-ring">
                <div className="highlight-inner">✈️</div>
              </div>
              <span className="highlight-label">Travel</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-ring">
                <div className="highlight-inner">👥</div>
              </div>
              <span className="highlight-label">Friends</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-ring">
                <div className="highlight-inner">📸</div>
              </div>
              <span className="highlight-label">Memories</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-ring">
                <div className="highlight-inner">💻</div>
              </div>
              <span className="highlight-label">Work</span>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="profile-posts-section">
            <div className="posts-tab-bar">
              <button 
                className={`posts-tab ${activeTab === 'posts' ? 'active' : ''}`}
                onClick={() => setActiveTab('posts')}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="9" height="9" rx="1"></rect>
                  <rect x="13" y="2" width="9" height="9" rx="1"></rect>
                  <rect x="2" y="13" width="9" height="9" rx="1"></rect>
                  <rect x="13" y="13" width="9" height="9" rx="1"></rect>
                </svg>
                POSTS
              </button>
              {isOwnProfile && (
                <button 
                  className={`posts-tab ${activeTab === 'saved' ? 'active' : ''}`}
                  onClick={() => setActiveTab('saved')}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                  </svg>
                  SAVED
                </button>
              )}
              <button className="posts-tab">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                  <line x1="7" y1="2" x2="7" y2="22"></line>
                  <line x1="17" y1="2" x2="17" y2="22"></line>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <line x1="2" y1="7" x2="7" y2="7"></line>
                  <line x1="2" y1="17" x2="7" y2="17"></line>
                  <line x1="17" y1="17" x2="22" y2="17"></line>
                  <line x1="17" y1="7" x2="22" y2="7"></line>
                </svg>
                REELS
              </button>
              <button className="posts-tab">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                TAGGED
              </button>
            </div>

            <div className="posts-grid">
              {postsLoading ? (
                <div className="loading-posts">Loading posts...</div>
              ) : activeTab === 'posts' ? (
                posts.length > 0 ? (
                  posts.map(post => (
                    <div 
                      key={post.id} 
                      className="grid-post" 
                      onClick={() => setSelectedPost(post)}
                    >
                      <img src={post.imageUrl} alt={post.caption} />
                      <div className="grid-post-overlay">
                        <div className="overlay-stat">
                          <span>❤️</span> {post.likeCount}
                        </div>
                        <div className="overlay-stat">
                          <span>💬</span> {post.commentCount}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-posts">
                    <div className="no-posts-icon">📸</div>
                    <h2>No Posts Yet</h2>
                    <p>Start sharing your moments.<br/>Your posts will appear here.</p>
                    {isOwnProfile && (
                      <button onClick={() => navigate('/create-post')}>Create your first post</button>
                    )}
                  </div>
                )
              ) : (
                savedPosts.length > 0 ? (
                  savedPosts.map(post => (
                    <div 
                      key={post.id} 
                      className="grid-post" 
                      onClick={() => setSelectedPost(post)}
                    >
                      <img src={post.imageUrl} alt={post.caption} />
                      <div className="grid-post-overlay">
                        <div className="overlay-stat">
                          <span>❤️</span> {post.likeCount}
                        </div>
                        <div className="overlay-stat">
                          <span>💬</span> {post.commentCount}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="no-posts">
                    <div className="no-posts-icon">🔖</div>
                    <h2>No Saved Posts Yet</h2>
                    <p>Save photos and videos that you want to see again.<br/>No one is notified, and only you can see what you've saved.</p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        user={profileUser}
        onUpdate={handleProfileUpdate}
      />

      <FollowListModal
        isOpen={showFollowListModal}
        onClose={() => setShowFollowListModal(false)}
        userId={profileUser.id}
        type={followListType}
      />

      <PostModal 
        isOpen={!!selectedPost}
        onClose={() => setSelectedPost(null)}
        post={selectedPost}
        currentUser={currentUser}
      />
    </>
  );
};

export default Profile;
