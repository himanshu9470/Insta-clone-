import React, { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import '../styles/StoryUploadModal.css';

const StoryUploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File must be less than 5MB');
      return;
    }

    setSelectedFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('image', selectedFile);

    setUploading(true);
    const toastId = toast.loading('Uploading your story...');
    
    try {
      await api.post('/api/stories', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Story published successfully!', { id: toastId });
      onUploadSuccess();
      handleClose();
    } catch (error) {
      console.error('Error uploading story:', error);
      toast.error('Failed to upload story. Please try again.', { id: toastId });
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    onClose();
  };

  return (
    <div className="story-modal-overlay">
      <div className="story-modal-content">
        <div className="story-modal-header">
          <h2>Create Story</h2>
          <button className="story-modal-close-btn" onClick={handleClose}>&times;</button>
        </div>
        
        <div className="story-modal-body">
          {!previewUrl ? (
            <div 
              className="story-dropzone"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="story-dropzone-icon">📸</span>
              <p className="story-dropzone-text">Click to select a photo</p>
              <p className="story-dropzone-subtext">JPG, PNG up to 5MB</p>
            </div>
          ) : (
            <div className="story-preview-container">
              <img 
                src={previewUrl} 
                alt="Story Preview" 
                className="story-preview-image"
              />
              <button 
                onClick={() => { setSelectedFile(null); setPreviewUrl(null); }}
                className="story-preview-remove-btn"
                title="Remove image"
              >
                &times;
              </button>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/*"
            style={{ display: 'none' }}
          />
        </div>

        <div className="story-modal-footer">
          <button className="story-btn-secondary" onClick={handleClose} disabled={uploading}>
            Cancel
          </button>
          <button 
            className="story-btn-primary" 
            onClick={handleUpload} 
            disabled={!selectedFile || uploading}
          >
            {uploading ? 'Sharing...' : 'Share to Story'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoryUploadModal;
