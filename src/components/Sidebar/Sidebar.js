import React from 'react';
import './Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar__top card">
        <div className="sidebar__cover">
          <img 
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=100&fit=crop" 
            alt="Cover" 
            onError={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
              e.target.src = '';
            }}
          />
        </div>
        <div className="sidebar__profile">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face" 
            alt="Your profile" 
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/68x68/0a66c2/ffffff?text=U';
            }}
          />
        </div>
        <div className="sidebar__info">
          <h3>John Doe</h3>
          <p>Software Engineer at Tech Company</p>
        </div>
        <div className="sidebar__stats">
          <div className="sidebar__stat">
            <span>Who viewed your profile</span>
            <span className="sidebar__stat-number">52</span>
          </div>
          <div className="sidebar__stat">
            <span>Impressions of your post</span>
            <span className="sidebar__stat-number">1,530</span>
          </div>
        </div>
        <div className="sidebar__bottom">
          <p>Access exclusive tools & insights</p>
          <span><i className="fas fa-crown"></i> Try Premium for free</span>
        </div>
      </div>
      
      <div className="sidebar__recent card">
        <div className="sidebar__recent-header">
          <span>Recent</span>
        </div>
        <div className="sidebar__recent-item">
          <i className="fas fa-hashtag"></i>
          <span>javascript</span>
        </div>
        <div className="sidebar__recent-item">
          <i className="fas fa-hashtag"></i>
          <span>reactjs</span>
        </div>
        <div className="sidebar__recent-item">
          <i className="fas fa-hashtag"></i>
          <span>webdevelopment</span>
        </div>
        <div className="sidebar__recent-item">
          <i className="fas fa-hashtag"></i>
          <span>programming</span>
        </div>
        <div className="sidebar__recent-item">
          <i className="fas fa-user-friends"></i>
          <span>Frontend Developers</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;