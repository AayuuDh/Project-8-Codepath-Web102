import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import Profile from './pages/Profile';
import Marketplace from './pages/Marketplace';
import QnA from './pages/QnA';
import CreatePost from './pages/CreatePost';
import PostDetail from './pages/PostDetail';
import NotFound from './pages/NotFound';
import { allInitialPosts } from './data/initialData';

function App() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState(allInitialPosts);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleLogin = (username) => {
    const newUser = { username, profile: { skills: {}, interestedIn: [], selling: 'no' } };
    setUser(newUser);
    navigate('/profile-setup');
  };

  const handleGuestLogin = () => {
    setUser('guest');
    navigate('/');
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };
  
  const handleProfileSave = (profileData) => {
    setUser(prevUser => ({...prevUser, profile: profileData }));
    navigate('/profile');
  };

  const addPost = (newPost) => {
    setPosts(prevPosts => [
      {
        ...newPost,
        id: Date.now(),
        timestamp: new Date(),
        upvotes: 0,
        comments: [],
        author: user.username,
      },
      ...prevPosts,
    ]);
  };
  
  const updatePost = (updatedPost) => {
    setPosts(posts.map(p => p.id === updatedPost.id ? updatedPost : p));
  };
  
  const deletePost = (postId) => {
     setPosts(posts.filter(p => p.id !== postId));
     navigate('/');
  };

  const showHeaderFooter = location.pathname !== '/login' && location.pathname !== '/profile-setup';

  return (
    <>
      {showHeaderFooter && <Header user={user} handleLogout={handleLogout} toggleTheme={toggleTheme} theme={theme} />}
      <main className="main-content">
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={handleLogin} onGuestLogin={handleGuestLogin} />} />
          
          <Route path="/profile-setup" element={<Profile user={user} onSave={handleProfileSave} isSetup={true} />} />
          <Route path="/profile" element={<Profile user={user} onSave={handleProfileSave} />} />
          
          <Route path="/" element={<HomePage posts={posts} user={user} />} />
          <Route path="/marketplace" element={<Marketplace posts={posts} />} />
          <Route path="/qna" element={<QnA posts={posts} />} />
          <Route path="/create" element={user && user !== 'guest' ? <CreatePost addPost={addPost} /> : <LoginPage onLogin={handleLogin} onGuestLogin={handleGuestLogin} />} />
          <Route path="/post/:id" element={<PostDetail posts={posts} setPosts={setPosts} user={user} updatePost={updatePost} deletePost={deletePost} />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {showHeaderFooter && <Footer />}
    </>
  );
}

export default App;