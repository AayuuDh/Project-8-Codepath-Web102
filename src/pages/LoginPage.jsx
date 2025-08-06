import React, { useState } from 'react';

function LoginPage({ onLogin, onGuestLogin }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username.trim());
    }
  };

  return (
    <div className="login-container">
      <h1>Welcome to ArtFolio</h1>
      <p>A community for artists to share, learn, and grow.</p>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Choose a username"
          required
        />
        <button type="submit">Login</button>
      </form>
      <p style={{ margin: '1rem 0' }}>or</p>
      <button onClick={onGuestLogin} className="guest-btn">
        Enter as a Guest
      </button>
    </div>
  );
}

export default LoginPage;