import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/GenreSection.css';

const GenreSection = ({ title, movies, genreId }) => {
  const navigate = useNavigate();

  const imageUrl = (posterPath) => {
    return posterPath 
      ? `https://image.tmdb.org/t/p/w500${posterPath}`
      : 'https://via.placeholder.com/500x750?text=No+Image';
  };

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`);
  };

  const handleSeeAll = () => {
    navigate(`/genre/${genreId}`);
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="genre-section">
      <div className="genre-header">
        <h2 className="genre-title">{title}</h2>
        <button className="see-all-btn" onClick={handleSeeAll}>
          See All →
        </button>
      </div>
      <div className="genre-scroll-container">
        <div className="genre-movies-row">
          {movies.map(movie => (
            <div
              key={movie.id}
              className="genre-movie-card"
              onClick={() => handleMovieClick(movie.id)}
            >
              <div className="genre-movie-poster">
                <img src={imageUrl(movie.poster_path)} alt={movie.title} />
                <div className="genre-movie-rating">
                  ⭐ {movie.vote_average.toFixed(1)}
                </div>
              </div>
              <div className="genre-movie-info">
                <h3 className="genre-movie-title">{movie.title}</h3>
                <p className="genre-movie-year">
                  {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GenreSection;
