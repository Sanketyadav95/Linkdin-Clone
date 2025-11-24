import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="notfound">
      <div className="container">
        <div className="notfound__content">
          <div className="notfound__card">
            <i className="fas fa-exclamation-triangle"></i>
            <h1>Page not found</h1>
            <p>The page you're looking for doesn't exist.</p>
            <Link to="/" className="home__btn">
              Go back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;