import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import NotFound from './NotFound';
import LoadingSpinner from '../components/LoadingSpinner';

function PostDetail({ posts, setPosts, user, updatePost, deletePost }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [commentText, setCommentText] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ title: '', description: '' });

    useEffect(() => {
        setTimeout(() => {
            const foundPost = posts.find(p => p.id.toString() === id);
            setPost(foundPost);
            if (foundPost) {
                setEditData({ title: foundPost.title, description: foundPost.description });
            }
            setLoading(false);
        }, 300);
    }, [id, posts]);

    const handleUpvote = () => {
        if (user === 'guest') return;
        const updatedPost = { ...post, upvotes: post.upvotes + 1 };
        setPost(updatedPost);
        updatePost(updatedPost);
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!commentText.trim() || user === 'guest') return;
        const newComment = { user: user.username, text: commentText };
        const updatedPost = { ...post, comments: [...post.comments, newComment] };
        setPost(updatedPost);
        updatePost(updatedPost);
        setCommentText('');
    };
    
    const handleEditSubmit = (e) => {
        e.preventDefault();
        const updatedPost = { ...post, ...editData };
        updatePost(updatedPost);
        setPost(updatedPost);
        setIsEditing(false);
    };

    const handleDelete = () => {
        if(window.confirm("Are you sure you want to delete this post?")){
            deletePost(post.id);
        }
    };

    if (loading) return <LoadingSpinner />;
    if (!post) return <NotFound />;

    const isAuthor = user && user.username === post.author;

    return (
        <div className="post-detail-container">
            {isEditing ? (
                <form onSubmit={handleEditSubmit} className="form-container">
                    <div className="form-group">
                        <label>Title</label>
                        <input type="text" value={editData.title} onChange={e => setEditData({...editData, title: e.target.value})} />
                    </div>
                     <div className="form-group">
                        <label>Description</label>
                        <textarea value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})}></textarea>
                    </div>
                    <button type="submit">Save Changes</button>
                    <button type="button" onClick={() => setIsEditing(false)} style={{marginLeft: '1rem'}}>Cancel</button>
                </form>
            ) : (
                <>
                    {post.image && <img src={post.image} alt={post.title} className="post-detail-image" />}
                    
                    <div className="post-detail-header">
                        <h1 className="post-detail-title">{post.title}</h1>
                        <p className="post-detail-meta">
                            Posted by {post.author} on {new Date(post.timestamp).toLocaleDateString()}
                        </p>
                         {post.forSale && <p style={{color: 'var(--accent)', fontWeight: 'bold'}}>On Sale for ${post.price}</p>}
                    </div>

                    <p>{post.description}</p>
                    
                    <div className="post-interaction">
                        <button onClick={handleUpvote} className="upvote-btn" disabled={user === 'guest'}>
                            ❤️ {post.upvotes} Upvotes
                        </button>
                        {isAuthor && (
                            <>
                                <button onClick={() => setIsEditing(true)}>Edit</button>
                                <button onClick={handleDelete} style={{backgroundColor: '#c62828'}}>Delete</button>
                            </>
                        )}
                    </div>
                </>
            )}

            <div className="comments-section">
                <h2>Comments ({post.comments.length})</h2>
                {user && user !== 'guest' ? (
                    <form onSubmit={handleCommentSubmit} className="comment-form">
                        <textarea
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Add a comment..."
                        />
                        <button type="submit">Post Comment</button>
                    </form>
                ) : <p><Link to="/login">Login</Link> to leave a comment.</p> }

                <div className="comments-list">
                    {post.comments.map((comment, index) => (
                        <div key={index} className="comment">
                            <p><strong>{comment.user}:</strong> {comment.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PostDetail;