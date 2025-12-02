import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Card.css';

const Card = ({ movie }) => {
  const navigate = useNavigate();
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="card" onClick={handleClick}>
      <div className="card-image">
        <img src={imageUrl} alt={movie.title} />
        <div className="card-rating">
          ⭐ {movie.vote_average.toFixed(1)}
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{movie.title}</h3>
        <p className="card-date">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
      </div>
    </div>
  );
};

export default Card;
