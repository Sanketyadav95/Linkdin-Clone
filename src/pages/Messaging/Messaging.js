import React, { useState } from 'react';
import './Messaging.css';

function Messaging() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(new Set([1, 3]));

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      lastMessage: "Thanks for connecting! Looking forward to our collaboration.",
      time: "2m",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=48&h=48&fit=crop&crop=face",
      online: true,
      unread: 2
    },
    {
      id: 2,
      name: "Michael Chen",
      lastMessage: "The project timeline looks good. Let's schedule a meeting.",
      time: "1h",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face",
      online: false,
      unread: 0
    },
    {
      id: 3,
      name: "Emily Davis",
      lastMessage: "Great work on the design mockups!",
      time: "3h",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face",
      online: true,
      unread: 1
    },
    {
      id: 4,
      name: "David Wilson",
      lastMessage: "Can you review the data analysis report?",
      time: "1d",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face",
      online: false,
      unread: 0
    }
  ]);

  const [messages, setMessages] = useState({
    1: [
      {
        id: 1,
        text: "Hi! Thanks for accepting my connection request.",
        sender: "other",
        time: "10:30 AM",
        read: true
      },
      {
        id: 2,
        text: "Hello Sarah! Great to connect with you.",
        sender: "me",
        time: "10:32 AM",
        read: true
      },
      {
        id: 3,
        text: "Thanks for connecting! Looking forward to our collaboration.",
        sender: "other",
        time: "10:35 AM",
        read: false
      }
    ],
    2: [
      {
        id: 1,
        text: "The project timeline looks good. Let's schedule a meeting.",
        sender: "other",
        time: "9:15 AM",
        read: true
      }
    ],
    3: [
      {
        id: 1,
        text: "Great work on the design mockups!",
        sender: "other",
        time: "7:45 AM",
        read: false
      }
    ],
    4: [
      {
        id: 1,
        text: "Can you review the data analysis report?",
        sender: "other",
        time: "Yesterday",
        read: true
      }
    ]
  });

  const currentChat = conversations.find(chat => chat.id === selectedChat);
  const currentMessages = messages[selectedChat] || [];

  const sendMessage = () => {
    if (newMessage.trim() && selectedChat) {
      const newMsg = {
        id: Date.now(),
        text: newMessage.trim(),
        sender: "me",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: true
      };

      setMessages(prev => ({
        ...prev,
        [selectedChat]: [...(prev[selectedChat] || []), newMsg]
      }));

      // Update conversation last message
      setConversations(prev => prev.map(conv => 
        conv.id === selectedChat 
          ? { ...conv, lastMessage: newMessage.trim(), time: "now", unread: 0 }
          : conv
      ));

      setNewMessage('');
      
      // Simulate typing indicator and auto-response
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Simulate auto-response
        const autoResponse = {
          id: Date.now() + 1,
          text: "Thanks for your message! I'll get back to you soon.",
          sender: "other",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false
        };
        
        setMessages(prev => ({
          ...prev,
          [selectedChat]: [...(prev[selectedChat] || []), autoResponse]
        }));
        
        setConversations(prev => prev.map(conv => 
          conv.id === selectedChat 
            ? { ...conv, lastMessage: autoResponse.text, time: "now", unread: 1 }
            : conv
        ));
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const markAsRead = (chatId) => {
    setConversations(prev => prev.map(conv => 
      conv.id === chatId ? { ...conv, unread: 0 } : conv
    ));
    
    setMessages(prev => ({
      ...prev,
      [chatId]: prev[chatId]?.map(msg => ({ ...msg, read: true })) || []
    }));
  };

  const handleChatSelect = (chatId) => {
    setSelectedChat(chatId);
    markAsRead(chatId);
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="messaging">
      <div className="container">
        <div className="messaging__content">
          <div className="messaging__sidebar">
            <div className="messaging__header">
              <h2>Messaging</h2>
              <button className="compose__btn">
                <i className="fas fa-pen"></i>
              </button>
            </div>
            <div className="messaging__search">
              <i className="fas fa-search"></i>
              <input 
                type="text" 
                placeholder="Search messages" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="conversations__list">
              {filteredConversations.map((chat) => (
                <div 
                  key={chat.id} 
                  className={`conversation ${selectedChat === chat.id ? 'active' : ''}`}
                  onClick={() => handleChatSelect(chat.id)}
                >
                  <div className="conversation__avatar">
                    <img 
                      src={chat.image} 
                      alt={chat.name}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=' + chat.name.charAt(0);
                      }}
                    />
                    {onlineUsers.has(chat.id) && <div className="online__indicator"></div>}
                  </div>
                  <div className="conversation__info">
                    <div className="conversation__top">
                      <h4>{chat.name}</h4>
                      <span className="conversation__time">{chat.time}</span>
                    </div>
                    <p className={`conversation__preview ${chat.unread > 0 ? 'unread' : ''}`}>
                      {chat.lastMessage}
                    </p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="unread__badge">{chat.unread}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="messaging__main">
            {currentChat ? (
              <>
                <div className="chat__header">
                  <div className="chat__user">
                    <img 
                      src={currentChat.image} 
                      alt={currentChat.name}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=' + currentChat.name.charAt(0);
                      }}
                    />
                    <div>
                      <h3>{currentChat.name}</h3>
                      <span className={`status ${onlineUsers.has(currentChat.id) ? 'online' : 'offline'}`}>
                        {onlineUsers.has(currentChat.id) ? 'Active now' : 'Offline'}
                      </span>
                    </div>
                  </div>
                  <div className="chat__actions">
                    <button onClick={() => alert('Voice call feature coming soon!')}>
                      <i className="fas fa-phone"></i>
                    </button>
                    <button onClick={() => alert('Video call feature coming soon!')}>
                      <i className="fas fa-video"></i>
                    </button>
                    <button onClick={() => alert('More options coming soon!')}>
                      <i className="fas fa-ellipsis-h"></i>
                    </button>
                  </div>
                </div>

                <div className="chat__messages">
                  {currentMessages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`message ${message.sender === 'me' ? 'sent' : 'received'}`}
                    >
                      <div className="message__content">
                        <p>{message.text}</p>
                        <span className="message__time">{message.time}</span>
                        {message.sender === 'me' && (
                          <span className="message__status">
                            <i className={`fas ${message.read ? 'fa-check-double' : 'fa-check'}`}></i>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="message received">
                      <div className="message__content typing">
                        <div className="typing__indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="chat__input">
                  <button 
                    className="attachment__btn"
                    onClick={() => alert('File attachment feature coming soon!')}
                  >
                    <i className="fas fa-paperclip"></i>
                  </button>
                  <button 
                    className="emoji__btn"
                    onClick={() => alert('Emoji picker coming soon!')}
                  >
                    <i className="fas fa-smile"></i>
                  </button>
                  <div className="input__container">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Write a message..."
                      rows="1"
                    />
                    <button 
                      className="send__btn" 
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                    >
                      <i className="fas fa-paper-plane"></i>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="no__chat">
                <h3>Select a conversation to start messaging</h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Messaging;