import React, { useState } from 'react';
import './InputBox.css';

function InputBox({ sendPost }) {
  const [input, setInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      sendPost(input);
      setInput('');
      setIsExpanded(false);
    }
  };

  const handleInputFocus = () => {
    setIsExpanded(true);
  };

  const handleCancel = () => {
    setInput('');
    setIsExpanded(false);
    setShowImageUpload(false);
  };

  const handlePhotoClick = () => {
    setShowImageUpload(!showImageUpload);
  };

  return (
    <div className={`inputBox card ${isExpanded ? 'expanded' : ''}`}>
      <div className="inputBox__top">
        <img 
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face" 
          alt="Your profile" 
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=U';
          }}
        />
        <form onSubmit={handleSubmit} className="inputBox__form">
          {isExpanded ? (
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What do you want to talk about?"
              rows={4}
              autoFocus
            />
          ) : (
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={handleInputFocus}
              type="text" 
              placeholder="Start a post..." 
            />
          )}
        </form>
      </div>

      {showImageUpload && (
        <div className="inputBox__upload">
          <div className="upload__area">
            <i className="fas fa-cloud-upload-alt"></i>
            <p>Drag and drop to upload, or <span>browse</span></p>
          </div>
        </div>
      )}

      {isExpanded && (
        <div className="inputBox__expanded">
          <div className="inputBox__tools">
            <button 
              type="button" 
              className="tool__button"
              onClick={handlePhotoClick}
            >
              <i className="fas fa-camera"></i>
            </button>
            <button type="button" className="tool__button">
              <i className="fas fa-video"></i>
            </button>
            <button type="button" className="tool__button">
              <i className="fas fa-file-alt"></i>
            </button>
          </div>
          <div className="inputBox__actions">
            <button type="button" onClick={handleCancel} className="cancel__button">
              Cancel
            </button>
            <button 
              type="submit" 
              onClick={handleSubmit}
              disabled={!input.trim()} 
              className="post__button"
            >
              Post
            </button>
          </div>
        </div>
      )}
      
      {!isExpanded && (
        <div className="inputBox__bottom">
          <div className="inputBox__option" onClick={handlePhotoClick}>
            <i className="fas fa-photo-video" style={{ color: '#70b5f9' }}></i>
            <span>Photo</span>
          </div>
          <div className="inputBox__option">
            <i className="fas fa-video" style={{ color: '#7fc15e' }}></i>
            <span>Video</span>
          </div>
          <div className="inputBox__option">
            <i className="fas fa-calendar-alt" style={{ color: '#e7a33e' }}></i>
            <span>Event</span>
          </div>
          <div className="inputBox__option">
            <i className="fas fa-newspaper" style={{ color: '#fc9295' }}></i>
            <span>Write article</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default InputBox;