import React from 'react';
import Post from '../components/Post';

function Marketplace({ posts }) {
  const onSalePosts = posts.filter(post => post.forSale);
  const commissionableUsers = []; // In a real app, you'd fetch users with profile.selling === 'contract'

  return (
    <div>
      <h1>Marketplace</h1>
      <p>Browse artworks for sale or find artists available for commission.</p>

      <h2>Artworks for Sale</h2>
      {onSalePosts.length > 0 ? (
        <div className="post-grid">
          {onSalePosts.map(post => <Post key={post.id} post={post} />)}
        </div>
      ) : (
        <p>No artworks are currently listed for sale.</p>
      )}

      <h2 style={{ marginTop: '3rem' }}>Artists Open for Commissions</h2>
      {commissionableUsers.length > 0 ? (
          <div></div>
      ) : (
          <p>This feature is coming soon! Check back later to find artists available for contract work.</p>
      )}
    </div>
  );
}

export default Marketplace;