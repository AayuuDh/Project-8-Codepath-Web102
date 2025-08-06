import React, { useState, useEffect } from 'react';
import Post from '../components/Post';
import LoadingSpinner from '../components/LoadingSpinner';

function HomePage({ posts, user }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('creation time');
  const [filteredPosts, setFilteredPosts] = useState(posts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let tempPosts = [...posts];

      if (sortBy === 'upvotes count') {
        tempPosts.sort((a, b) => b.upvotes - a.upvotes);
      } else {
        tempPosts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      }

      // Searching
      if (searchTerm) {
        tempPosts = tempPosts.filter(post =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.author.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      setFilteredPosts(tempPosts);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [posts, searchTerm, sortBy]);


  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {user === 'guest' && (
        <div className="guest-warning">
          <p>
            <strong>Guest Mode:</strong> You are viewing the site with limited access. 
            You cannot post, comment, like, or engage with the marketplace.
          </p>
        </div>
      )}

      <h1>Home Feed</h1>
      <div className="home-filters">
        <input
          type="text"
          placeholder="Search by title or username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="creation time">Sort by Newest</option>
          <option value="upvotes count">Sort by Upvotes</option>
        </select>
      </div>

      <div className="post-grid">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => <Post key={post.id} post={post} />)
        ) : (
          <p>No posts found.</p>
        )}
      </div>
    </div>
  );
}

export default HomePage;