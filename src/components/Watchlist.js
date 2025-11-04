import React from 'react';
import MovieCard from './MovieCard';

const Watchlist = ({ watchlist, onMovieClick, onAddToWatchlist }) => {
  return (
    <section 
      className="watchlist"
      aria-labelledby="watchlist-heading"
    >
      <h2 id="watchlist-heading" className="section-title">
        My Watchlist ({watchlist.length})
      </h2>
      
      {watchlist.length === 0 ? (
        <div className="empty-watchlist" role="status">
          <p>Your watchlist is empty.</p>
          <p>Add movies from the popular movies list to get started!</p>
        </div>
      ) : (
        <div className="movies-grid">
          {watchlist.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onMovieClick={onMovieClick}
              onAddToWatchlist={onAddToWatchlist}
              isInWatchlist={true}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Watchlist;