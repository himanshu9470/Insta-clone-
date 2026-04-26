import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import PostCard from '../components/PostCard';
import Stories from '../components/Stories';
import SkeletonLoader from '../components/SkeletonLoader';
import '../styles/Feed.css';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchFeed = useCallback(async (pageNum, append = false) => {
    try {
      const response = await api.get('/api/posts/feed', {
        params: { page: pageNum, size: 10 }
      });
      
      const newPosts = response.data.content;
      setHasMore(!response.data.last);
      
      if (append) {
        setPosts(prev => [...prev, ...newPosts]);
      } else {
        setPosts(newPosts);
      }
    } catch (error) {
      console.error('Error fetching feed:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    fetchFeed(0);
  }, [fetchFeed]);

  const handleScroll = useCallback(() => {
    if (loadingMore || !hasMore) return;
    
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;
    
    if (scrollTop + clientHeight >= scrollHeight - 500) {
      setLoadingMore(true);
      const nextPage = page + 1;
      setPage(nextPage);
      fetchFeed(nextPage, true);
    }
  }, [loadingMore, hasMore, page, fetchFeed]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  if (loading) {
    return (
      <div className="feed-container">
        {[1, 2, 3].map(i => <SkeletonLoader key={i} type="post" />)}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="empty-feed">
        <div className="empty-content">
          <div className="empty-icon">📸</div>
          <h2>No posts to show</h2>
          <p>Follow some users to see their posts in your feed!</p>
          <button onClick={() => window.location.href = '/search'}>
            Find People to Follow
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="feed-container">
      <Stories />
      <div className="feed-list">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
        {loadingMore && <div className="loading-more">Loading more posts...</div>}
      </div>
    </div>
  );
};

export default Feed;
