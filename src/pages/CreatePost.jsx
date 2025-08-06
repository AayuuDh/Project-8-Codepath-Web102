import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreatePost({ addPost }) {
  const [postType, setPostType] = useState('artwork');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [forSale, setForSale] = useState(false);
  const [price, setPrice] = useState('');
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) {
        alert("Title is required!");
        return;
    }
    
    const newPost = {
      type: postType,
      title,
      description,
      image: postType === 'artwork' ? imageUrl : null,
      forSale: postType === 'artwork' ? forSale : false,
      price: postType === 'artwork' && forSale ? Number(price) : null,
    };

    addPost(newPost);
    navigate('/');
  };

  return (
    <div className="form-container">
      <h1>Create a New Post</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>What are you posting?</label>
          <select value={postType} onChange={(e) => setPostType(e.target.value)}>
            <option value="artwork">Artwork</option>
            <option value="question">Question</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description (Optional)</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {postType === 'artwork' && (
          <>
            <div className="form-group">
              <label htmlFor="image">Upload Image</label>
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
              />
              {imageUrl && <img src={imageUrl} alt="Preview" style={{maxWidth: '200px', marginTop: '1rem'}}/>}
            </div>
            <div className="form-group checkbox-group">
              <input
                type="checkbox"
                id="forSale"
                checked={forSale}
                onChange={(e) => setForSale(e.target.checked)}
              />
              <label htmlFor="forSale">This artwork is for sale</label>
            </div>
            {forSale && (
              <div className="form-group">
                <label htmlFor="price">Price ($)</label>
                <input
                  type="number"
                  id="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g., 100"
                />
              </div>
            )}
          </>
        )}
        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

export default CreatePost;