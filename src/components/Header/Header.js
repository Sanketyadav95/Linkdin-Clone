import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="header">
      <div className="header__content">
        <div className="header__left">
          <Link to="/" className="header__logo">
            <i className="fab fa-linkedin"></i>
          </Link>
          <div className="header__search">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search" />
          </div>
        </div>
        
        <div className="header__right">
          <Link to="/" className={`header__option ${isActive('/') ? 'active' : ''}`}>
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>
          <Link to="/mynetwork" className={`header__option ${isActive('/mynetwork') ? 'active' : ''}`}>
            <i className="fas fa-user-friends"></i>
            <span>My Network</span>
          </Link>
          <Link to="/jobs" className={`header__option ${isActive('/jobs') ? 'active' : ''}`}>
            <i className="fas fa-briefcase"></i>
            <span>Jobs</span>
          </Link>
          <Link to="/messaging" className={`header__option ${isActive('/messaging') ? 'active' : ''}`}>
            <i className="fas fa-comment-dots"></i>
            <span>Messaging</span>
          </Link>
          <Link to="/notifications" className={`header__option ${isActive('/notifications') ? 'active' : ''}`}>
            <i className="fas fa-bell"></i>
            <span>Notifications</span>
          </Link>
          <Link to="/profile" className="header__profile">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=24&h=24&fit=crop&crop=face" 
              alt="Your profile" 
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/24x24/0a66c2/ffffff?text=U';
              }}
            />
            <div className="header__profile-text">
              <span>Me</span>
              <i className="fas fa-caret-down"></i>
            </div>
          </Link>
          <div className="header__option">
            <i className="fas fa-th"></i>
            <span>Work</span>
            <i className="fas fa-caret-down"></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;