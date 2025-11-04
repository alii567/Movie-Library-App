import React from 'react';

const MovieDetails = ({ movie, onBack, onAddToWatchlist, isInWatchlist }) => {
  if (!movie) return null;

  return (
    <div 
      className="movie-details"
      role="dialog"
      aria-labelledby="movie-details-title"
      aria-modal="true"
    >
      <div className="movie-details-header">
        <button 
          className="back-button"
          onClick={onBack}
          aria-label="Go back to movie list"
        >
          ← Back
        </button>
        <h1 id="movie-details-title" className="movie-details-title">
          {movie.title}
        </h1>
      </div>
      
      <div className="movie-details-content">
        <div className="movie-details-poster">
          <img 
            src={movie.poster} 
            alt={`Poster for ${movie.title}`}
          />
        </div>
        
        <div className="movie-details-info">
          <div className="movie-meta">
            <span className="movie-year">{movie.year}</span>
            <span className="movie-rating">Rating: {movie.rating}/10</span>
            <span className="movie-genre">{movie.genre}</span>
          </div>
          
          <p className="movie-plot">{movie.plot}</p>
          
          <div className="movie-actions">
            <button 
              className={`watchlist-btn large ${isInWatchlist ? 'in-watchlist' : ''}`}
              onClick={() => onAddToWatchlist(movie)}
              aria-label={isInWatchlist ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
            >
              {isInWatchlist ? '✓ Added to Watchlist' : '+ Add to Watchlist'}
            </button>
          </div>
          
          <div className="movie-additional-info">
            <h3>Additional Information</h3>
            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Cast:</strong> {movie.cast}</p>
            <p><strong>Duration:</strong> {movie.duration}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;