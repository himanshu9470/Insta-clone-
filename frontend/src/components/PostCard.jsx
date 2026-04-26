import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import api from '../services/api';
import CommentModal from './CommentModal';
import ConfirmModal from './ConfirmModal';
import '../styles/PostCard.css';

const PostCard = ({ post: initialPost, onUpdate }) => {
  const [post, setPost] = useState(initialPost);
  const [liking, setLiking] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/posts/${post.id}`);
      toast.success('Post deleted successfully');
      setShowDeleteConfirm(false);
      if (onUpdate) onUpdate();
    } catch (error) {
      toast.error('Failed to delete post');
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleLike = async () => {
    if (liking) return;
    setLiking(true);
    
    try {
      if (post.likedByCurrentUser) {
        // Unlike
        const response = await api.delete(`/api/posts/${post.id}/like`);
        setPost({
          ...post,
          likedByCurrentUser: false,
          likeCount: response.data.likeCount
        });
      } else {
        // Like
        const response = await api.post(`/api/posts/${post.id}/like`);
        setPost({
          ...post,
          likedByCurrentUser: true,
          likeCount: response.data.likeCount
        });
      }
      
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error toggling like:', error);
    } finally {
      setLiking(false);
    }
  };

  const handleUserClick = () => {
    navigate(`/profile/${post.user.username}`);
  };

  const handleCommentAdded = (newComment) => {
    setPost({
      ...post,
      commentCount: post.commentCount + 1
    });
  };

  return (
    <>
      <div className="post-card">
        {/* Header */}
        <div className="post-header">
          <div className="user-info" onClick={handleUserClick}>
            <img 
              src={post.user.avatarUrl || 'https://via.placeholder.com/40'} 
              alt={post.user.username}
              className="user-avatar"
            />
            <span className="username">{post.user.username}</span>
          </div>
          <div className="header-right">
            {currentUser?.id === post.user.id && (
              <button 
                className="delete-post-btn" 
                onClick={handleDeleteClick}
                disabled={deleting}
              >
                {deleting ? '...' : '🗑️'}
              </button>
            )}
            <span className="timestamp">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </span>
          </div>
        </div>
        
        {/* Image */}
        <div className="post-image">
          <img src={post.imageUrl} alt={post.caption} />
        </div>
        
        {/* Actions */}
        <div className="post-actions">
          <button 
            className={`action-btn like-btn ${post.likedByCurrentUser ? 'liked' : ''}`}
            onClick={handleLike}
            disabled={liking}
          >
            {post.likedByCurrentUser ? '❤️' : '🤍'}
          </button>
          <button 
            className="action-btn comment-btn"
            onClick={() => setShowComments(true)}
          >
            💬
          </button>
        </div>
        
        {/* Stats */}
        <div className="post-stats">
          <span className="like-count">{post.likeCount} {post.likeCount === 1 ? 'like' : 'likes'}</span>
        </div>
        
        {/* Caption */}
        <div className="post-caption">
          <span className="username" onClick={handleUserClick}>
            {post.user.username}
          </span>
          <span className="caption-text">{post.caption}</span>
        </div>
        
        {/* Comment count button */}
        {post.commentCount > 0 && (
          <button 
            className="view-comments-btn"
            onClick={() => setShowComments(true)}
          >
            View all {post.commentCount} comments
          </button>
        )}
      </div>
      
      {/* Comment Modal */}
      <CommentModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        postId={post.id}
        onCommentAdded={handleCommentAdded}
      />
      
      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Post?"
        message="Are you sure you want to delete this post? This action cannot be undone."
        confirmText="Delete"
        loading={deleting}
      />
    </>
  );
};

export default PostCard;
