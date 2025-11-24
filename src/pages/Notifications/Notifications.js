import React, { useState } from 'react';
import './Notifications.css';

function Notifications() {
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'connection',
      user: 'Sarah Johnson',
      action: 'accepted your connection request',
      time: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=48&h=48&fit=crop&crop=face',
      read: false
    },
    {
      id: 2,
      type: 'like',
      user: 'Michael Chen',
      action: 'liked your post about React development',
      time: '4 hours ago',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face',
      read: false
    },
    {
      id: 3,
      type: 'comment',
      user: 'Emily Davis',
      action: 'commented on your post',
      time: '6 hours ago',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face',
      read: true
    },
    {
      id: 4,
      type: 'job',
      user: 'Google',
      action: 'You may be interested in this job opportunity',
      time: '1 day ago',
      image: 'https://via.placeholder.com/48x48/4285f4/ffffff?text=G',
      read: true
    },
    {
      id: 5,
      type: 'message',
      user: 'David Wilson',
      action: 'sent you a message',
      time: '2 days ago',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face',
      read: true
    },
    {
      id: 6,
      type: 'endorsement',
      user: 'Lisa Anderson',
      action: 'endorsed you for React.js',
      time: '3 days ago',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=48&h=48&fit=crop&crop=face',
      read: true
    },
    {
      id: 7,
      type: 'share',
      user: 'Alex Thompson',
      action: 'shared your post',
      time: '1 week ago',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=48&h=48&fit=crop&crop=face',
      read: true
    }
  ]);

  // Simulate real-time notifications
  React.useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = {
        id: Date.now(),
        type: ['like', 'comment', 'connection'][Math.floor(Math.random() * 3)],
        user: 'New User',
        action: 'interacted with your content',
        time: 'now',
        image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=48&h=48&fit=crop&crop=face',
        read: false
      };
      
      setNotifications(prev => [newNotification, ...prev]);
    }, 30000); // New notification every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type) => {
    const icons = {
      connection: 'fas fa-user-plus',
      like: 'fas fa-thumbs-up',
      comment: 'fas fa-comment',
      job: 'fas fa-briefcase',
      message: 'fas fa-envelope',
      endorsement: 'fas fa-star',
      share: 'fas fa-share'
    };
    return icons[type] || 'fas fa-bell';
  };

  const getIconColor = (type) => {
    const colors = {
      connection: '#0a66c2',
      like: '#378fe9',
      comment: '#0a66c2',
      job: '#00a0dc',
      message: '#0a66c2',
      endorsement: '#f5c842',
      share: '#0a66c2'
    };
    return colors[type] || '#666';
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(notif => notif.type === filter);

  const unreadCount = notifications.filter(notif => !notif.read).length;

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleNotificationAction = (notification) => {
    markAsRead(notification.id);
    
    // Handle different notification types
    switch (notification.type) {
      case 'connection':
        alert(`Opening ${notification.user}'s profile...`);
        break;
      case 'like':
      case 'comment':
        alert(`Opening your post that ${notification.user} interacted with...`);
        break;
      case 'message':
        alert(`Opening chat with ${notification.user}...`);
        break;
      default:
        break;
    }
  };

  return (
    <div className="notifications">
      <div className="container">
        <div className="notifications__content">
          <div className="notifications__header">
            <div className="header__left">
              <h2>Notifications</h2>
              {unreadCount > 0 && (
                <span className="unread__count">{unreadCount} unread</span>
              )}
            </div>
            <button 
              className="mark__all__read" 
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              Mark all as read
            </button>
          </div>

          <div className="notifications__filters">
            <button 
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All ({notifications.length})
            </button>
            <button 
              className={filter === 'connection' ? 'active' : ''}
              onClick={() => setFilter('connection')}
            >
              Connections ({notifications.filter(n => n.type === 'connection').length})
            </button>
            <button 
              className={filter === 'like' ? 'active' : ''}
              onClick={() => setFilter('like')}
            >
              Likes ({notifications.filter(n => n.type === 'like').length})
            </button>
            <button 
              className={filter === 'comment' ? 'active' : ''}
              onClick={() => setFilter('comment')}
            >
              Comments ({notifications.filter(n => n.type === 'comment').length})
            </button>
            <button 
              className={filter === 'message' ? 'active' : ''}
              onClick={() => setFilter('message')}
            >
              Messages ({notifications.filter(n => n.type === 'message').length})
            </button>
          </div>

          <div className="notifications__list">
            {filteredNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`notification ${!notification.read ? 'unread' : ''}`}
                onClick={() => handleNotificationAction(notification)}
              >
                <div className="notification__avatar">
                  <img 
                    src={notification.image} 
                    alt={notification.user}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=' + notification.user.charAt(0);
                    }}
                  />
                  <div 
                    className="notification__icon"
                    style={{ color: getIconColor(notification.type) }}
                  >
                    <i className={getIcon(notification.type)}></i>
                  </div>
                </div>
                <div className="notification__content">
                  <p>
                    <strong>{notification.user}</strong> {notification.action}
                  </p>
                  <span className="notification__time">{notification.time}</span>
                </div>
                <div className="notification__actions">
                  {!notification.read && <div className="unread__dot"></div>}
                  <button 
                    className="delete__btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNotification(notification.id);
                    }}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNotifications.length === 0 && (
            <div className="no__notifications">
              <i className="fas fa-bell-slash"></i>
              <h3>No notifications</h3>
              <p>You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;