import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GenreSection from '../components/GenreSection';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import '../styles/MovieList.css';

const MovieList = () => {
  const [genreMovies, setGenreMovies] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
  const API_URL = process.env.REACT_APP_TMDB_BASE_URL;

  const genres = [
    { id: 28, name: 'Action' },
    { id: 35, name: 'Comedy' },
    { id: 18, name: 'Drama' },
    { id: 27, name: 'Horror' },
    { id: 10749, name: 'Romance' },
    { id: 878, name: 'Science Fiction' },
    { id: 53, name: 'Thriller' },
    { id: 16, name: 'Animation' },
    { id: 12, name: 'Adventure' },
    { id: 14, name: 'Fantasy' }
  ];

  useEffect(() => {
    fetchAllGenres();
  }, []);

  const fetchAllGenres = async () => {
    try {
      setLoading(true);
      setError(null);

      const requests = genres.map(genre =>
        axios.get(
          `${API_URL}/discover/movie?api_key=${API_KEY}&language=en-US&sort_by=popularity.desc&with_genres=${genre.id}&page=1`
        )
      );

      const responses = await Promise.all(requests);
      
      const moviesData = {};
      responses.forEach((response, index) => {
        moviesData[genres[index].id] = {
          name: genres[index].name,
          movies: response.data.results.slice(0, 10)
        };
      });

      setGenreMovies(moviesData);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to fetch movies. Please try again.');
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchAllGenres();
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  return (
    <div className="movie-list-page">
      <div className="page-header-banner">
        <div className="container">
          <h1>Explore Movies by Genre</h1>
          <p>Discover amazing movies across different genres</p>
        </div>
      </div>

      <div className="genres-container">
        {genres.map(genre => (
          <GenreSection
            key={genre.id}
            title={genreMovies[genre.id]?.name || genre.name}
            movies={genreMovies[genre.id]?.movies || []}
            genreId={genre.id}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
