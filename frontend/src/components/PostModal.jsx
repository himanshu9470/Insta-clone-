import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import api from '../services/api';
import toast from 'react-hot-toast';
import '../styles/PostModal.css';

const PostModal = ({ isOpen, onClose, post, currentUser }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && post) {
      fetchComments();
      checkLikeStatus();
      checkSaveStatus();
      setLikeCount(post.likeCount);
      
      // Prevent background scrolling
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, post]);

  const fetchComments = async () => {
    try {
      const response = await api.get(`/api/posts/${post.id}/comments?size=50`);
      setComments(response.data.content);
    } catch (error) {
      console.error('Failed to fetch comments', error);
    }
  };

  const checkLikeStatus = async () => {
    try {
      const response = await api.get(`/api/posts/${post.id}/is-liked`);
      setIsLiked(response.data);
    } catch (error) {
      console.error('Failed to check like status', error);
    }
  };

  const checkSaveStatus = async () => {
    try {
      const response = await api.get(`/api/posts/${post.id}/is-saved`);
      setIsSaved(response.data);
    } catch (error) {
      console.error('Failed to check save status', error);
    }
  };

  const handleLike = async () => {
    try {
      if (isLiked) {
        await api.delete(`/api/posts/${post.id}/like`);
        setLikeCount(prev => prev - 1);
        setIsLiked(false);
      } else {
        await api.post(`/api/posts/${post.id}/like`);
        setLikeCount(prev => prev + 1);
        setIsLiked(true);
      }
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleSave = async () => {
    try {
      const response = await api.post(`/api/posts/${post.id}/save`);
      setIsSaved(response.data); // Backend returns the new saved status boolean
      if (response.data) {
        toast.success('Post saved');
      } else {
        toast.success('Post removed from saved');
      }
    } catch (error) {
      toast.error('Failed to save post');
    }
  };

  const handleShare = () => {
    const postUrl = `${window.location.origin}/post/${post.id}`;
    navigator.clipboard.writeText(postUrl)
      .then(() => toast.success('Link copied to clipboard!'))
      .catch(() => toast.error('Failed to copy link'));
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmitting(true);
    try {
      const response = await api.post(`/api/posts/${post.id}/comments`, {
        text: newComment
      });
      setComments([response.data, ...comments]);
      setNewComment('');
    } catch (error) {
      toast.error('Failed to post comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen || !post) return null;

  return (
    <div className="post-modal-overlay" onClick={onClose}>
      <button className="post-modal-close" onClick={onClose}>&times;</button>
      
      <div className="post-modal-content" onClick={e => e.stopPropagation()}>
        {/* Left Side: Image */}
        <div className="post-modal-image-container">
          <img src={post.imageUrl} alt={post.caption} className="post-modal-image" />
        </div>

        {/* Right Side: Details */}
        <div className="post-modal-sidebar">
          {/* Header */}
          <div className="post-modal-header">
            <div className="post-modal-user-info">
              {post.user.avatarUrl ? (
                <img src={post.user.avatarUrl} alt={post.user.username} className="post-modal-avatar" />
              ) : (
                <div className="post-modal-avatar" style={{ background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {post.user.username.charAt(0).toUpperCase()}
                </div>
              )}
              <Link to={`/profile/${post.user.username}`} className="post-modal-username" onClick={onClose}>
                {post.user.username}
              </Link>
            </div>
            <button className="post-modal-more">•••</button>
          </div>

          {/* Comments Section */}
          <div className="post-modal-comments">
            {/* Original Caption */}
            {post.caption && (
              <div className="comment-item">
                {post.user.avatarUrl ? (
                  <img src={post.user.avatarUrl} alt={post.user.username} className="comment-avatar" />
                ) : (
                  <div className="comment-avatar" style={{ background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {post.user.username.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="comment-content">
                  <Link to={`/profile/${post.user.username}`} className="comment-username" onClick={onClose}>
                    {post.user.username}
                  </Link>
                  <span className="comment-text">{post.caption}</span>
                  <div className="comment-meta">
                    <span>{formatDistanceToNow(new Date(post.createdAt))} ago</span>
                  </div>
                </div>
              </div>
            )}

            {/* List of Comments */}
            {comments.map(comment => (
              <div key={comment.id} className="comment-item">
                {comment.user.avatarUrl ? (
                  <img src={comment.user.avatarUrl} alt={comment.user.username} className="comment-avatar" />
                ) : (
                  <div className="comment-avatar" style={{ background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {comment.user.username.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="comment-content">
                  <Link to={`/profile/${comment.user.username}`} className="comment-username" onClick={onClose}>
                    {comment.user.username}
                  </Link>
                  <span className="comment-text">{comment.text}</span>
                  <div className="comment-meta">
                    <span>{formatDistanceToNow(new Date(comment.createdAt))} ago</span>
                    <button className="comment-like-btn">Reply</button>
                  </div>
                </div>
                <button className="comment-like-btn">♡</button>
              </div>
            ))}
          </div>

          {/* Actions Section */}
          <div className="post-modal-actions-section">
            <div className="post-modal-actions">
              <div className="post-actions-left">
                <button className={`post-action-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
                  {isLiked ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  )}
                </button>
                <button className="post-action-btn" onClick={() => document.getElementById('modal-comment-input').focus()}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </button>
                <button className="post-action-btn" onClick={handleShare}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>
              <button className="post-action-btn" onClick={handleSave}>
                {isSaved ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                )}
              </button>
            </div>
            
            <div className="post-modal-likes">{likeCount} likes</div>
            <div className="post-modal-time">{formatDistanceToNow(new Date(post.createdAt))} ago</div>
          </div>

          {/* Add Comment Input */}
          <form className="post-modal-add-comment" onSubmit={handleCommentSubmit}>
            <button type="button" className="post-action-btn" style={{ marginRight: '10px' }}>😊</button>
            <input 
              id="modal-comment-input"
              type="text" 
              placeholder="Add a comment..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={submitting}
            />
            <button 
              type="submit" 
              className="post-modal-post-btn"
              disabled={!newComment.trim() || submitting}
            >
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
