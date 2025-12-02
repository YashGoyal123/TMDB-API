import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Card from '../components/Card';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Button from '../components/Button';
import '../styles/SearchResults.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q');
  
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
  const API_URL = process.env.REACT_APP_TMDB_BASE_URL;

  useEffect(() => {
    const searchMovies = async (pageNum) => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `${API_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${pageNum}`
        );
        
        if (pageNum === 1) {
          setMovies(response.data.results);
        } else {
          setMovies(prev => [...prev, ...response.data.results]);
        }
        
        setTotalResults(response.data.total_results);
        setTotalPages(response.data.total_pages);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Failed to search movies. Please try again.');
        setLoading(false);
      }
    };

    if (!query) {
      navigate('/movies');
      return;
    }
    setPage(1);
    setMovies([]);
    searchMovies(1);
  }, [query, navigate]);

  const searchMovies = async (pageNum) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `${API_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${pageNum}`
      );
      
      if (pageNum === 1) {
        setMovies(response.data.results);
      } else {
        setMovies(prev => [...prev, ...response.data.results]);
      }
      
      setTotalResults(response.data.total_results);
      setTotalPages(response.data.total_pages);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to search movies. Please try again.');
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    searchMovies(nextPage);
  };

  const handleRetry = () => {
    setPage(1);
    searchMovies(1);
  };

  if (loading && page === 1) {
    return <Loader />;
  }

  if (error && movies.length === 0) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="search-results-page">
      <div className="container">
        <div className="search-header">
          <Button onClick={() => navigate(-1)} variant="secondary">
            ← Back
          </Button>
          <div className="search-info">
            <h1>Search Results for: "{query}"</h1>
            <p className="results-count">
              {totalResults > 0 
                ? `Found ${totalResults} ${totalResults === 1 ? 'movie' : 'movies'}`
                : 'No movies found'
              }
            </p>
          </div>
        </div>

        {movies.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🎬</div>
            <h2>No movies found</h2>
            <p>Try searching with different keywords</p>
            <Button onClick={() => navigate('/movies')} variant="primary">
              Browse Popular Movies
            </Button>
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
                    Load More Results ({movies.length} of {totalResults})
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

export default SearchResults;
