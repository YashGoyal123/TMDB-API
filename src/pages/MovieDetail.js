import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
  const API_URL = process.env.REACT_APP_TMDB_BASE_URL;

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `${API_URL}/movie/${id}?api_key=${API_KEY}&language=en-US&append_to_response=credits`
        );
        setMovie(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Failed to fetch movie details. Please try again.');
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    window.location.reload();
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  if (!movie) {
    return <ErrorMessage message="Movie not found" onRetry={handleBack} />;
  }

  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  return (
    <div className="movie-detail-page">
      {backdropUrl && (
        <div 
          className="backdrop" 
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}
      
      <div className="container">
        <div className="back-button-container">
          <Button onClick={handleBack} variant="secondary">
            ← Back
          </Button>
        </div>

        <div className="movie-detail-content">
          <div className="movie-poster">
            <img src={imageUrl} alt={movie.title} />
          </div>

          <div className="movie-info">
            <h1 className="movie-title">{movie.title}</h1>
            
            {movie.tagline && (
              <p className="movie-tagline">"{movie.tagline}"</p>
            )}

            <div className="movie-meta">
              <div className="meta-item">
                <span className="meta-label">Rating:</span>
                <span className="meta-value">⭐ {movie.vote_average.toFixed(1)}/10</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Release Date:</span>
                <span className="meta-value">
                  {movie.release_date ? new Date(movie.release_date).toLocaleDateString() : 'N/A'}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Runtime:</span>
                <span className="meta-value">{movie.runtime} min</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status:</span>
                <span className="meta-value">{movie.status}</span>
              </div>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="movie-genres">
                {movie.genres.map(genre => (
                  <span key={genre.id} className="genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="movie-section">
              <h2>Overview</h2>
              <p className="movie-overview">
                {movie.overview || 'No overview available.'}
              </p>
            </div>

            {movie.production_companies && movie.production_companies.length > 0 && (
              <div className="movie-section">
                <h2>Production Companies</h2>
                <div className="companies-list">
                  {movie.production_companies.map(company => (
                    <span key={company.id} className="company-tag">
                      {company.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {movie.budget > 0 && (
              <div className="movie-section">
                <h2>Budget</h2>
                <p className="budget-revenue">
                  ${movie.budget.toLocaleString()}
                </p>
              </div>
            )}

            {movie.revenue > 0 && (
              <div className="movie-section">
                <h2>Revenue</h2>
                <p className="budget-revenue">
                  ${movie.revenue.toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
