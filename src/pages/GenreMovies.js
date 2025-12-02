import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Card from '../components/Card';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Button from '../components/Button';
import '../styles/GenreMovies.css';

const GenreMovies = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [genreName, setGenreName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
  const API_URL = process.env.REACT_APP_TMDB_BASE_URL;

  const genreMap = {
    28: 'Action',
    12: 'Adventure',
    16: 'Animation',
    35: 'Comedy',
    80: 'Crime',
    99: 'Documentary',
    18: 'Drama',
    10751: 'Family',
    14: 'Fantasy',
    36: 'History',
    27: 'Horror',
    10402: 'Music',
    9648: 'Mystery',
    10749: 'Romance',
    878: 'Science Fiction',
    10770: 'TV Movie',
    53: 'Thriller',
    10752: 'War',
    37: 'Western'
  };

  useEffect(() => {
    setGenreName(genreMap[id] || 'Movies');
    fetchGenreMovies(1);
  }, [id]);

  const fetchGenreMovies = async (pageNum) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `${API_URL}/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc&with_genres=${id}&page=${pageNum}`
      );
      
      if (pageNum === 1) {
        setMovies(response.data.results);
      } else {
        setMovies(prev => [...prev, ...response.data.results]);
      }
      
      setTotalPages(response.data.total_pages);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch movies. Please try again.');
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchGenreMovies(nextPage);
  };

  const handleRetry = () => {
    setPage(1);
    fetchGenreMovies(1);
  };

  if (loading && page === 1) {
    return <Loader />;
  }

  if (error && movies.length === 0) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="genre-movies-page">
      <div className="container">
        <div className="genre-page-header">
          <Button onClick={() => navigate(-1)} variant="secondary">
            ← Back
          </Button>
          <div className="genre-page-info">
            <h1>{genreName} Movies</h1>
            <p>Explore popular {genreName.toLowerCase()} movies</p>
          </div>
        </div>

        {movies.length === 0 ? (
          <div className="no-results">
            <p>No movies found in this genre</p>
          </div>
        ) : (
          <>
            <div className="movie-grid">
              {movies.map(movie => (
                <Card key={movie.id} movie={movie} />
              ))}
            </div>
            
            {page < totalPages && (
              <div className="load-more-container">
                {loading ? (
                  <div className="loading-more">Loading more...</div>
                ) : (
                  <button className="load-more-btn" onClick={handleLoadMore}>
                    Load More Movies
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default GenreMovies;
