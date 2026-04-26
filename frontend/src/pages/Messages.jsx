import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { formatDistanceToNow } from 'date-fns';
import api from '../services/api';
import '../styles/Messages.css';

const Messages = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeUser, setActiveUser] = useState(null);
  
  const messagesEndRef = useRef(null);
  const [loading, setLoading] = useState(true);

  // Fetch conversations list
  const fetchConversations = async () => {
    try {
      const response = await api.get('/api/messages/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Failed to fetch conversations', error);
    }
  };

  // Fetch chat thread
  const fetchThread = async (targetUsername) => {
    try {
      const response = await api.get(`/api/messages/${targetUsername}`);
      setMessages(response.data);
      
      // Also fetch the user details to display in the header
      const userRes = await api.get(`/api/users/${targetUsername}`);
      setActiveUser(userRes.data);
      
      scrollToBottom();
    } catch (error) {
      console.error('Failed to fetch thread', error);
    }
  };

  // Initial load
  useEffect(() => {
    fetchConversations();
    if (username) {
      fetchThread(username);
    } else {
      setActiveUser(null);
    }
  }, [username]);

  // Polling for new messages
  useEffect(() => {
    const pollInterval = setInterval(() => {
      fetchConversations();
      if (username) {
        // Silent fetch for thread so it doesn't interrupt typing or scrolling too aggressively
        api.get(`/api/messages/${username}`).then(res => {
          if (res.data.length > messages.length) {
            setMessages(res.data);
            scrollToBottom();
          }
        });
      }
    }, 5000); // Poll every 5 seconds
    
    return () => clearInterval(pollInterval);
  }, [username, messages.length]);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !username) return;

    const tempMessage = newMessage;
    setNewMessage(''); // Clear input optimistically

    try {
      const response = await api.post('/api/messages', {
        username: username,
        content: tempMessage
      });
      
      setMessages(prev => [...prev, response.data]);
      fetchConversations(); // Update sidebar last message
      scrollToBottom();
    } catch (error) {
      console.error('Failed to send message', error);
      setNewMessage(tempMessage); // Restore input on failure
    }
  };

  return (
    <div className="messages-page">
      {/* Sidebar */}
      <div className={`messages-sidebar ${username ? 'hidden' : ''}`}>
        <div className="messages-header">
          <div>{currentUser?.username}</div>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
        </div>
        <div className="messages-list">
          {conversations.map(conv => (
            <Link 
              to={`/messages/${conv.otherUsername}`} 
              key={conv.otherUserId}
              className={`conversation-item ${username === conv.otherUsername ? 'active' : ''}`}
            >
              {conv.otherUserAvatarUrl ? (
                <img src={conv.otherUserAvatarUrl} alt={conv.otherUsername} className="conversation-avatar" />
              ) : (
                <div className="conversation-avatar-placeholder">
                  {conv.otherUsername.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="conversation-details">
                <div className="conversation-username">{conv.otherUsername}</div>
                <div className="conversation-last-message">
                  <span>{conv.lastMessageContent}</span>
                  {conv.lastMessageTimestamp && (
                    <>
                      <span>·</span>
                      <span>{formatDistanceToNow(new Date(conv.lastMessageTimestamp)).replace('about ', '')}</span>
                    </>
                  )}
                </div>
              </div>
              {conv.unreadCount > 0 && <div className="unread-dot"></div>}
            </Link>
          ))}
          {conversations.length === 0 && (
            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No messages found.
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`messages-main ${!username ? 'hidden' : ''}`}>
        {!username ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </div>
            <h2 className="empty-title">Your Messages</h2>
            <p className="empty-subtitle">Send private photos and messages to a friend or group.</p>
            <button className="send-message-btn">Send message</button>
          </div>
        ) : (
          <>
            <div className="chat-header">
              <button className="chat-header-back" onClick={() => navigate('/messages')}>
                &larr;
              </button>
              {activeUser && (
                <Link to={`/profile/${activeUser.username}`} className="chat-user-info">
                  {activeUser.avatarUrl ? (
                    <img src={activeUser.avatarUrl} alt={activeUser.username} className="chat-avatar" />
                  ) : (
                    <div className="chat-avatar" style={{ background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {activeUser.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="chat-username">{activeUser.username}</span>
                </Link>
              )}
            </div>
            
            <div className="chat-thread">
              {messages.map((msg, index) => {
                const isSentByMe = msg.senderId === currentUser?.id;
                return (
                  <div key={msg.id || index} className={`message-bubble-wrapper ${isSentByMe ? 'sent' : 'received'}`}>
                    <div className={`message-bubble ${isSentByMe ? 'sent' : 'received'}`}>
                      {msg.content}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="chat-input-container">
              <form className="chat-input-wrapper" onSubmit={handleSendMessage}>
                <button type="button" className="chat-send-btn" style={{ padding: '0 8px 0 0' }}>😊</button>
                <input 
                  type="text" 
                  className="chat-input" 
                  placeholder="Message..." 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                {(newMessage.trim() || null) && (
                  <button type="submit" className="chat-send-btn">Send</button>
                )}
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Messages;
