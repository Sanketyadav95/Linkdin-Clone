import React, { useState } from 'react';
import './Post.css';

function Post({ name, description, message, photoUrl, timestamp, likes, comments, shares, image }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [commentCount, setCommentCount] = useState(comments);
  const [shareCount, setShareCount] = useState(shares);
  const [showComments, setShowComments] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [postComments, setPostComments] = useState([
    {
      id: 1,
      name: "Alex Thompson",
      text: "Great post! Thanks for sharing this insight.",
      time: "2h",
      likes: 3,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Maria Garcia",
      text: "This is exactly what I needed to read today. Very inspiring!",
      time: "1h",
      likes: 7,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face"
    }
  ]);

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  const handleComment = () => {
    setShowComments(!showComments);
  };

  const handleShare = () => {
    setShowShareMenu(!showShareMenu);
  };

  const handleSave = () => {
    setSaved(!saved);
  };

  const addComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        name: "John Doe",
        text: newComment.trim(),
        time: "now",
        likes: 0,
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
      };
      setPostComments([...postComments, comment]);
      setCommentCount(commentCount + 1);
      setNewComment('');
    }
  };

  const handleShareOption = (type) => {
    setShareCount(shareCount + 1);
    setShowShareMenu(false);
    // In real app, would handle different share types
    console.log(`Shared via ${type}`);
  };

  return (
    <div className="post card">
      <div className="post__header">
        <div className="post__info">
          <img 
            src={photoUrl} 
            alt={`${name}'s profile`}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/48x48/0a66c2/ffffff?text=U';
            }}
          />
          <div className="post__details">
            <h3>{name}</h3>
            <p>{description}</p>
            <span className="post__timestamp">{timestamp}</span>
          </div>
        </div>
        <div className="post__options" 
             role="button" 
             tabIndex={0} 
             aria-label="More options"
             onClick={() => setShowMoreOptions(!showMoreOptions)}>
          <i className="fas fa-ellipsis-h"></i>
          {showMoreOptions && (
            <div className="post__dropdown">
              <div className="dropdown__item" onClick={handleSave}>
                <i className={`far ${saved ? 'fas' : 'far'} fa-bookmark`}></i>
                {saved ? 'Unsave' : 'Save'} post
              </div>
              <div className="dropdown__item">
                <i className="fas fa-eye-slash"></i>
                Hide post
              </div>
              <div className="dropdown__item">
                <i className="fas fa-flag"></i>
                Report post
              </div>
              <div className="dropdown__item">
                <i className="fas fa-user-minus"></i>
                Unfollow {name}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="post__body">
        <p>{message}</p>
        {image && (
          <div className="post__image">
            <img 
              src={image} 
              alt="Post content"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>

      <div className="post__stats">
        <div className="post__stats-left">
          <div className="post__reaction-icons">
            <i className="fas fa-thumbs-up"></i>
            <i className="fas fa-heart"></i>
            <i className="fas fa-lightbulb"></i>
          </div>
          <span>{likeCount}</span>
        </div>
        <div className="post__stats-right">
          <span onClick={handleComment} className="clickable">{commentCount} comments</span>
          <span>•</span>
          <span>{shareCount} shares</span>
        </div>
      </div>

      <div className="post__buttons">
        <div 
          className={`post__button ${liked ? 'liked' : ''}`} 
          onClick={handleLike}
          role="button" 
          tabIndex={0}
          aria-label={liked ? 'Unlike this post' : 'Like this post'}
          onKeyDown={(e) => e.key === 'Enter' && handleLike()}
        >
          <i className="fas fa-thumbs-up"></i>
          <span>Like</span>
        </div>
        <div className="post__button" 
             role="button" 
             tabIndex={0} 
             aria-label="Comment on this post"
             onClick={handleComment}>
          <i className="fas fa-comment"></i>
          <span>Comment</span>
        </div>
        <div className="post__button share__button" 
             role="button" 
             tabIndex={0} 
             aria-label="Share this post"
             onClick={handleShare}>
          <i className="fas fa-share"></i>
          <span>Share</span>
          {showShareMenu && (
            <div className="share__dropdown">
              <div className="share__option" onClick={() => handleShareOption('repost')}>
                <i className="fas fa-retweet"></i>
                <div>
                  <strong>Repost</strong>
                  <p>Instantly bring this to others' attention</p>
                </div>
              </div>
              <div className="share__option" onClick={() => handleShareOption('repost-with-thoughts')}>
                <i className="fas fa-edit"></i>
                <div>
                  <strong>Repost with your thoughts</strong>
                  <p>Add your perspective to this post</p>
                </div>
              </div>
              <div className="share__option" onClick={() => handleShareOption('send')}>
                <i className="fas fa-paper-plane"></i>
                <div>
                  <strong>Send in a message</strong>
                  <p>Share in a private message</p>
                </div>
              </div>
              <div className="share__option" onClick={() => handleShareOption('copy-link')}>
                <i className="fas fa-link"></i>
                <div>
                  <strong>Copy link to post</strong>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="post__button" role="button" tabIndex={0} aria-label="Send this post">
          <i className="fas fa-paper-plane"></i>
          <span>Send</span>
        </div>
      </div>

      {showComments && (
        <div className="post__comments">
          <div className="comment__input">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
              alt="Your profile"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/32x32/0a66c2/ffffff?text=U';
              }}
            />
            <form onSubmit={addComment} className="comment__form">
              <input
                type="text"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button type="submit" disabled={!newComment.trim()}>
                Post
              </button>
            </form>
          </div>
          
          <div className="comments__list">
            {postComments.map((comment) => (
              <div key={comment.id} className="comment">
                <img 
                  src={comment.avatar} 
                  alt={comment.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/32x32/0a66c2/ffffff?text=' + comment.name.charAt(0);
                  }}
                />
                <div className="comment__content">
                  <div className="comment__header">
                    <h4>{comment.name}</h4>
                    <span>{comment.time}</span>
                  </div>
                  <p>{comment.text}</p>
                  <div className="comment__actions">
                    <button className="comment__like">
                      <i className="fas fa-thumbs-up"></i> 
                      Like {comment.likes > 0 && `(${comment.likes})`}
                    </button>
                    <button className="comment__reply">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;