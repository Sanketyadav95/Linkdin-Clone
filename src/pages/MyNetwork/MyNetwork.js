import React from 'react';
import './MyNetwork.css';

function MyNetwork() {
  const connections = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Software Engineer at Google",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
      mutualConnections: 12
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Product Manager at Microsoft",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      mutualConnections: 8
    },
    {
      id: 3,
      name: "Emily Davis",
      title: "UX Designer at Apple",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      mutualConnections: 15
    }
  ];

  const suggestions = [
    {
      id: 4,
      name: "David Wilson",
      title: "Data Scientist at Netflix",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      mutualConnections: 5
    },
    {
      id: 5,
      name: "Lisa Anderson",
      title: "Marketing Director at Spotify",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
      mutualConnections: 3
    }
  ];

  return (
    <div className="mynetwork">
      <div className="container">
        <div className="mynetwork__content">
          <div className="mynetwork__left">
            <div className="network__card">
              <h2>Manage my network</h2>
              <div className="network__stats">
                <div className="network__stat">
                  <i className="fas fa-user-friends"></i>
                  <div>
                    <span>Connections</span>
                    <strong>500+</strong>
                  </div>
                </div>
                <div className="network__stat">
                  <i className="fas fa-address-book"></i>
                  <div>
                    <span>Contacts</span>
                    <strong>1,234</strong>
                  </div>
                </div>
                <div className="network__stat">
                  <i className="fas fa-users"></i>
                  <div>
                    <span>Following & followers</span>
                    <strong>89</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="network__card">
              <h3>People you may know</h3>
              {suggestions.map((person) => (
                <div key={person.id} className="network__suggestion">
                  <img 
                    src={person.image} 
                    alt={person.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80/0a66c2/ffffff?text=' + person.name.charAt(0);
                    }}
                  />
                  <div className="suggestion__info">
                    <h4>{person.name}</h4>
                    <p>{person.title}</p>
                    <span>{person.mutualConnections} mutual connections</span>
                  </div>
                  <button className="connect__btn">Connect</button>
                </div>
              ))}
            </div>
          </div>

          <div className="mynetwork__right">
            <div className="network__card">
              <h3>Recent connections</h3>
              {connections.map((person) => (
                <div key={person.id} className="network__connection">
                  <img 
                    src={person.image} 
                    alt={person.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80/0a66c2/ffffff?text=' + person.name.charAt(0);
                    }}
                  />
                  <div className="connection__info">
                    <h4>{person.name}</h4>
                    <p>{person.title}</p>
                    <span>Connected 2 days ago</span>
                  </div>
                  <button className="message__btn">Message</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyNetwork;