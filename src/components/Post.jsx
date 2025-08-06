import React from 'react';
import { useNavigate } from 'react-router-dom';

function Post({ post }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/post/${post.id}`);
  };

  const formattedDate = new Date(post.timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="post-card" onClick={handleClick}>
      {post.image && (
        <div className="post-image-container">
          <img src={post.image} alt={post.title} />
          {post.forSale && <span className="post-badge">${post.price} - On Sale</span>}
        </div>
      )}
      <div className="post-content">
        <h3 className="post-title">{post.title}</h3>
        <div className="post-meta">
          <span className="post-author">by {post.author}</span>
          <span>{post.upvotes} ❤️</span>
        </div>
        <div className="post-meta">
            <small>{formattedDate}</small>
        </div>
      </div>
    </div>
  );
}

export default Post;