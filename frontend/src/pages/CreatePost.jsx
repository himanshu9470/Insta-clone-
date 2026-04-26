import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../utils/cropImage';
import api from '../services/api';
import '../styles/CreatePost.css';

const CreatePost = () => {
  const { user } = useAuth();
  const [caption, setCaption] = useState('');
  
  // Original selected image URL for cropper
  const [originalImage, setOriginalImage] = useState(null);
  
  // Final cropped blob and preview URL
  const [croppedImageBlob, setCroppedImageBlob] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  
  // Cropper state
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isCropping, setIsCropping] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        toast.error('Please select an image file');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        toast.error('File size must be less than 10MB');
        return;
      }
      const url = URL.createObjectURL(file);
      setOriginalImage(url);
      setIsCropping(true);
      setError('');
      
      // Reset previous state
      setCroppedImageBlob(null);
      setImagePreview('');
      setCaption('');
    }
  };

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCropConfirm = async () => {
    try {
      const croppedBlob = await getCroppedImg(originalImage, croppedAreaPixels);
      setCroppedImageBlob(croppedBlob);
      setImagePreview(URL.createObjectURL(croppedBlob));
      setIsCropping(false);
    } catch (e) {
      console.error(e);
      toast.error('Failed to crop image');
    }
  };

  const handleCancelCrop = () => {
    setOriginalImage(null);
    setIsCropping(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!croppedImageBlob) {
      setError('Please select and crop an image');
      toast.error('Please select and crop an image');
      return;
    }
    if (!caption.trim()) {
      setError('Please add a caption');
      toast.error('Please add a caption');
      return;
    }

    const formData = new FormData();
    // Use a default filename since it's a blob
    formData.append('image', croppedImageBlob, 'post.jpg');
    formData.append('caption', caption);

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/api/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Success - navigate to profile
      toast.success('Post shared successfully! 🎉');
      navigate(`/profile/${user.username}`);
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to create post. Please try again.';
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-container">
      <div className="create-post-card">
        <h1>{isCropping ? 'Crop Image' : 'Create New Post'}</h1>
        {error && <div className="error-message">{error}</div>}
        
        {isCropping ? (
          <div className="cropper-section">
            <div className="cropper-container">
              <Cropper
                image={originalImage}
                crop={crop}
                zoom={zoom}
                aspect={1} // 1:1 Square
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            <div className="cropper-controls">
              <input
                type="range"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                aria-labelledby="Zoom"
                onChange={(e) => setZoom(e.target.value)}
                className="zoom-range"
              />
            </div>
            <div className="form-actions">
              <button type="button" onClick={handleCancelCrop} className="cancel-btn">
                Cancel
              </button>
              <button type="button" onClick={handleCropConfirm} className="submit-btn">
                Confirm Crop
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="image-upload-section">
              {imagePreview ? (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                  <button 
                    type="button" 
                    className="remove-image"
                    onClick={() => {
                      setCroppedImageBlob(null);
                      setImagePreview('');
                      setOriginalImage(null);
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="upload-placeholder">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: 'none' }}
                  />
                  <div className="upload-icon">📸</div>
                  <p>Click to select an image</p>
                  <small>JPG, PNG, GIF up to 10MB</small>
                </label>
              )}
            </div>
            
            {imagePreview && (
              <div className="caption-section">
                <textarea
                  placeholder="Write a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  maxLength="2200"
                  rows="4"
                  disabled={loading}
                />
                <small>{caption.length}/2200</small>
              </div>
            )}
            
            <div className="form-actions">
              <button 
                type="button" 
                onClick={() => navigate(-1)}
                className="cancel-btn"
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading || !croppedImageBlob}
              >
                {loading ? 'Sharing...' : 'Share Post'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CreatePost;
