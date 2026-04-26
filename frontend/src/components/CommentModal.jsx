import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { formatDistanceToNow } from 'date-fns';

const CommentModal = ({ isOpen, onClose, postId, onCommentAdded }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && postId) {
      fetchComments();
    }
  }, [isOpen, postId]);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/api/posts/${postId}/comments`);
      setComments(response.data.content);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    setSubmitting(true);
    try {
      const response = await api.post(`/api/posts/${postId}/comments`, {
        text: newComment
      });
      
      setComments([response.data, ...comments]);
      setNewComment('');
      if (onCommentAdded) onCommentAdded(response.data);
    } catch (error) {
      console.error('Error posting comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Comments</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="comments-list">
          {loading ? (
            <div className="loading-comments">Loading comments...</div>
          ) : comments.length === 0 ? (
            <div className="no-comments">No comments yet. Be the first!</div>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="comment-item">
                <img 
                  src={comment.user.avatarUrl || 'https://via.placeholder.com/32'} 
                  alt={comment.user.username}
                  className="comment-avatar"
                />
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-username">{comment.user.username}</span>
                    <span className="comment-time">
                      {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              </div>
            ))
          )}
        </div>
        
        <form onSubmit={handleSubmitComment} className="comment-form">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            disabled={submitting}
          />
          <button type="submit" disabled={submitting || !newComment.trim()}>
            {submitting ? 'Posting...' : 'Post'}
          </button>
        </form>
      </div>
      
      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        
        .modal-content {
          background: #141414;
          border-radius: 12px;
          width: 90%;
          max-width: 500px;
          max-height: 80vh;
          display: flex;
          flex-direction: column;
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        
        .close-btn {
          background: none;
          border: none;
          font-size: 1.25rem;
          cursor: pointer;
          color: #a8a8a8;
        }
        
        .comments-list {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
        }
        
        .comment-item {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        
        .comment-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .comment-content {
          flex: 1;
        }
        
        .comment-header {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }
        
        .comment-username {
          font-weight: bold;
          font-size: 0.875rem;
        }
        
        .comment-time {
          font-size: 0.75rem;
          color: #a8a8a8;
        }
        
        .comment-text {
          font-size: 0.875rem;
          word-break: break-word;
        }
        
        .loading-comments, .no-comments {
          text-align: center;
          padding: 2rem;
          color: #a8a8a8;
        }
        
        .comment-form {
          display: flex;
          padding: 1rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          gap: 0.5rem;
        }
        
        .comment-form input {
          flex: 1;
          padding: 0.5rem;
          background: #1a1a1a;
          border: 1px solid #2a2a2a;
          border-radius: 8px;
          color: #f5f5f5;
        }
        
        .comment-form button {
          padding: 0.5rem 1rem;
          background: #0095f6;
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }
        
        .comment-form button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default CommentModal;
