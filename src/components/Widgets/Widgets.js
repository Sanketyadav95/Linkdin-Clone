import React from 'react';
import './Widgets.css';

function Widgets() {
  const newsArticles = [
    {
      heading: 'Tech companies hiring again',
      subtitle: '4,568 readers'
    },
    {
      heading: 'Remote work trends in 2024',
      subtitle: '3,245 readers'
    },
    {
      heading: 'AI transforms workplace',
      subtitle: '5,123 readers'
    },
    {
      heading: 'Startup funding increases',
      subtitle: '2,891 readers'
    },
    {
      heading: 'New programming languages',
      subtitle: '1,987 readers'
    }
  ];

  const suggestedConnections = [
    {
      name: 'Alex Thompson',
      title: 'Senior Developer at Meta',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      mutualConnections: 12
    },
    {
      name: 'Maria Garcia',
      title: 'Product Designer at Apple',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&crop=face',
      mutualConnections: 8
    },
    {
      name: 'James Wilson',
      title: 'Data Analyst at Amazon',
      image: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=40&h=40&fit=crop&crop=face',
      mutualConnections: 15
    }
  ];

  return (
    <div className="widgets">
      <div className="widgets__news card">
        <div className="widgets__header">
          <h2>LinkedIn News</h2>
          <i className="fas fa-info-circle"></i>
        </div>
        
        {newsArticles.map((article, index) => (
          <div key={index} className="widgets__article">
            <div className="widgets__article-left">
              <div className="widgets__bullet">•</div>
            </div>
            <div className="widgets__article-right">
              <h4>{article.heading}</h4>
              <p>{article.subtitle}</p>
            </div>
          </div>
        ))}
        
        <div className="widgets__show-more">
          Show more <i className="fas fa-arrow-down"></i>
        </div>
      </div>

      <div className="widgets__connections card">
        <div className="widgets__header">
          <h2>Add to your feed</h2>
          <i className="fas fa-info-circle"></i>
        </div>
        
        {suggestedConnections.map((connection, index) => (
          <div key={index} className="widgets__connection">
            <div className="widgets__connection-left">
              <img 
                src={connection.image} 
                alt={`${connection.name}'s profile`}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=U';
                }}
              />
            </div>
            <div className="widgets__connection-right">
              <h4>{connection.name}</h4>
              <p>{connection.title}</p>
              <span>{connection.mutualConnections} mutual connections</span>
              <button className="widgets__follow-btn">+ Follow</button>
            </div>
          </div>
        ))}
        
        <div className="widgets__show-more">
          View all recommendations <i className="fas fa-arrow-right"></i>
        </div>
      </div>

      <div className="widgets__footer">
        <div className="widgets__footer-links">
          <button className="footer-link">About</button>
          <button className="footer-link">Accessibility</button>
          <button className="footer-link">Help Center</button>
          <button className="footer-link">Privacy & Terms</button>
          <button className="footer-link">Ad Choices</button>
          <button className="footer-link">Advertising</button>
          <button className="footer-link">Business Services</button>
          <button className="footer-link">Get the LinkedIn app</button>
          <button className="footer-link">More</button>
        </div>
        <div className="widgets__copyright">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" 
            alt="LinkedIn logo" 
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span>LinkedIn Corporation © 2024</span>
        </div>
      </div>
    </div>
  );
}

export default Widgets;