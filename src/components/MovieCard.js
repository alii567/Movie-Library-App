import React from 'react';

const MovieCard = ({ movie, onMovieClick, onAddToWatchlist, isInWatchlist }) => {
  return (
    <div 
      className="movie-card" 
      role="article"
      aria-label={`Movie: ${movie.title}`}
    >
      <div className="movie-poster-container">
        <img 
          src={movie.poster} 
          alt={`Poster for ${movie.title}`}
          className="movie-poster"
          onClick={() => onMovieClick(movie)}
          tabIndex="0"
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onMovieClick(movie);
            }
          }}
        />
        <button 
          className={`watchlist-btn ${isInWatchlist ? 'in-watchlist' : ''}`}
          onClick={() => onAddToWatchlist(movie)}
          aria-label={isInWatchlist ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
        >
          {isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
        </button>
      </div>
      <div className="movie-info">
        <h3 
          className="movie-title"
          onClick={() => onMovieClick(movie)}
          tabIndex="0"
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onMovieClick(movie);
            }
          }}
          role="button"
          aria-label={`View details for ${movie.title}`}
        >
          {movie.title}
        </h3>
        <p className="movie-year">{movie.year}</p>
        <p className="movie-rating">Rating: {movie.rating}/10</p>
      </div>
    </div>
  );
};

export default MovieCard;