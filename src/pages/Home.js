import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Movie Explorer
          </h1>
          <p className="hero-subtitle">
            Discover thousands of movies, explore detailed information, and find your next favorite film.
          </p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">🎥</span>
              <h3>Browse Movies</h3>
              <p>Explore a vast collection of popular movies</p>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <h3>Detailed Info</h3>
              <p>Get comprehensive movie details and ratings</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🔍</span>
              <h3>Easy Navigation</h3>
              <p>Smooth and intuitive browsing experience</p>
            </div>
          </div>
          <div className="hero-actions">
            <Button onClick={() => navigate('/movies')} variant="primary">
              Explore Movies
            </Button>
          </div>
        </div>
      </div>
      
      <div className="info-section">
        <h2>What You Can Do</h2>
        <div className="info-grid">
          <div className="info-card">
            <h3>📝 Movie Lists</h3>
            <p>Browse through curated lists of popular and trending movies with ratings and release dates.</p>
          </div>
          <div className="info-card">
            <h3>🎬 Movie Details</h3>
            <p>Click on any movie to view detailed information including overview, cast, runtime, and more.</p>
          </div>
          <div className="info-card">
            <h3>⭐ Ratings & Reviews</h3>
            <p>See community ratings and reviews to help you decide what to watch next.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
