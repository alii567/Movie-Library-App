import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ 
  movies, 
  onMovieClick, 
  onAddToWatchlist, 
  watchlist,
  title = "Popular Movies",
  loading = false 
}) => {
  if (loading) {
    return (
      <section 
        className="movie-list loading"
        aria-label="Loading movies"
      >
        <div className="skeleton-loader">
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="skeleton-card">
              <div className="skeleton-poster"></div>
              <div className="skeleton-title"></div>
              <div className="skeleton-year"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section 
      className="movie-list"
      aria-labelledby="movies-heading"
    >
      <h2 id="movies-heading" className="section-title">{title}</h2>
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onMovieClick={onMovieClick}
            onAddToWatchlist={onAddToWatchlist}
            isInWatchlist={watchlist.some(m => m.id === movie.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default MovieList;