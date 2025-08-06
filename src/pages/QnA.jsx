import React from 'react';
import Post from '../components/Post';

function QnA({ posts }) {
  const questionPosts = posts.filter(post => post.type === 'question');

  return (
    <div>
      <h1>Q&A Forum</h1>
      <p>Ask questions, share knowledge, and learn from fellow artists.</p>
      
      <div className="post-grid">
        {questionPosts.length > 0 ? (
          questionPosts.map(post => <Post key={post.id} post={post} />)
        ) : (
          <p>No questions have been asked yet.</p>
        )}
      </div>
    </div>
  );
}

export default QnA;