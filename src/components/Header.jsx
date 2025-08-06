import React from 'react';
import { NavLink } from 'react-router-dom';

function Header({ user, handleLogout, toggleTheme, theme }) {
  return (
    <header className="header">
      <div className="logo">
        <NavLink to="/">ArtFolio</NavLink>
      </div>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/marketplace">Marketplace</NavLink>
        <NavLink to="/qna">Q&A</NavLink>
        <NavLink to="/create" className="button">Create Post</NavLink>
      </nav>
      <div className="nav-right">
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        {user ? (
          <>
            <NavLink to="/profile">{user.username || 'Profile'}</NavLink>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </div>
    </header>
  );
}

export default Header;