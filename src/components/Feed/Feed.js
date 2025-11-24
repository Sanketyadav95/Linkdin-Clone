import React, { useState } from 'react';
import './Feed.css';
import InputBox from '../InputBox/InputBox';
import Post from '../Post/Post';

function Feed() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      description: 'Product Manager at Google',
      message: 'Excited to share that our team just launched a new feature that will help millions of users worldwide! The journey from concept to launch has been incredible. Thanks to everyone who contributed to making this happen. 🚀',
      photoUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b830?w=50&h=50&fit=crop&crop=face',
      timestamp: '2 hours ago',
      likes: 142,
      comments: 23,
      shares: 8,
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      name: 'Michael Chen',
      description: 'Software Engineer at Microsoft',
      message: 'Just finished reading "Clean Code" by Robert Martin. Highly recommend it to any developer looking to improve their coding practices. The principles in this book have completely changed how I approach software development.',
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
      timestamp: '4 hours ago',
      likes: 89,
      comments: 15,
      shares: 12
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      description: 'UX Designer at Adobe',
      message: 'Design thinking workshop completed! It\'s amazing how putting users at the center of everything we do can lead to breakthrough innovations. Looking forward to applying these insights to our upcoming projects.',
      photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
      timestamp: '6 hours ago',
      likes: 156,
      comments: 31,
      shares: 19,
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      name: 'David Kim',
      description: 'Data Scientist at Netflix',
      message: 'Machine learning continues to amaze me! Just implemented a recommendation system that improved user engagement by 25%. The power of data and algorithms to create better user experiences is truly remarkable.',
      photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
      timestamp: '8 hours ago',
      likes: 203,
      comments: 42,
      shares: 28
    },
    {
      id: 5,
      name: 'Lisa Wang',
      description: 'Marketing Director at Spotify',
      message: 'Thrilled to announce our latest campaign launch! Music has the power to bring people together, and we\'re seeing incredible engagement across all demographics. Thank you to our amazing creative team! 🎵',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&crop=face',
      timestamp: '1 day ago',
      likes: 178,
      comments: 26,
      shares: 15,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop'
    }
  ]);

  const sendPost = (message) => {
    if (message.trim()) {
      const newPost = {
        id: Date.now(), // Use timestamp for unique ID
        name: 'John Doe',
        description: 'Software Engineer at Tech Company',
        message: message.trim(),
        photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
        timestamp: 'now',
        likes: 0,
        comments: 0,
        shares: 0
      };

      setPosts([newPost, ...posts]);
    }
  };

  return (
    <div className="feed">
      <InputBox sendPost={sendPost} />
      
      {posts.map(post => (
        <Post
          key={post.id}
          name={post.name}
          description={post.description}
          message={post.message}
          photoUrl={post.photoUrl}
          timestamp={post.timestamp}
          likes={post.likes}
          comments={post.comments}
          shares={post.shares}
          image={post.image}
        />
      ))}
    </div>
  );
}

export default Feed;