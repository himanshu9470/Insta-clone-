import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <div className="home-container">
        <div className="welcome-card">
          <div className="welcome-avatar">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.username} />
            ) : (
              <span>{user?.username?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <h1 className="welcome-title">
            Welcome, <span className="gradient-text">{user?.fullName || user?.username}</span>!
          </h1>
          <p className="welcome-subtitle">Your Instagram clone is up and running 🎉</p>

          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-number">{user?.postCount || 0}</span>
              <span className="stat-label">Posts</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">{user?.followerCount || 0}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">{user?.followingCount || 0}</span>
              <span className="stat-label">Following</span>
            </div>
          </div>
        </div>

        <div className="roadmap-card">
          <h2 className="roadmap-title">🗺️ Development Roadmap</h2>
          <div className="phase-list">
            <div className="phase-item completed">
              <div className="phase-indicator">✅</div>
              <div className="phase-content">
                <h3>Phase 0-1: Backend Foundation</h3>
                <p>Spring Boot, JWT Auth, PostgreSQL, Database Schema</p>
              </div>
            </div>
            <div className="phase-item completed">
              <div className="phase-indicator">✅</div>
              <div className="phase-content">
                <h3>Phase 2: Authentication Frontend</h3>
                <p>Login, Register, Protected Routes, Token Management</p>
              </div>
            </div>
            <div className="phase-item upcoming">
              <div className="phase-indicator">📝</div>
              <div className="phase-content">
                <h3>Phase 3: User Profiles</h3>
                <p>Profile page, Edit bio, Avatar upload</p>
              </div>
            </div>
            <div className="phase-item upcoming">
              <div className="phase-indicator">📸</div>
              <div className="phase-content">
                <h3>Phase 4: Post Creation</h3>
                <p>Image upload, Captions, PostCard component</p>
              </div>
            </div>
            <div className="phase-item upcoming">
              <div className="phase-indicator">📰</div>
              <div className="phase-content">
                <h3>Phase 5: Feed System</h3>
                <p>Infinite scroll, Loading skeletons</p>
              </div>
            </div>
            <div className="phase-item upcoming">
              <div className="phase-indicator">❤️</div>
              <div className="phase-content">
                <h3>Phase 6-7: Likes & Comments</h3>
                <p>Heart animations, Comment threads</p>
              </div>
            </div>
            <div className="phase-item upcoming">
              <div className="phase-indicator">👥</div>
              <div className="phase-content">
                <h3>Phase 8-9: Follow & Search</h3>
                <p>Follow system, User search</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
