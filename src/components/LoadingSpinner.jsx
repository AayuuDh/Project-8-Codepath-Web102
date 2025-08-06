import React from 'react';
import loadingGif from '../assets/loading.gif';

const LoadingSpinner = () => (
  <div className="loading-overlay">
    <img src={loadingGif} alt="Loading..." />
  </div>
);

export default LoadingSpinner;