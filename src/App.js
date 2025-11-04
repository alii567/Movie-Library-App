import React, { useState, useEffect } from 'react';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import Watchlist from './components/Watchlist';
import { useLocalStorage } from './hooks/useLocalStorage';

// Mock data for popular movies
const mockMovies = [
    {
      id: 1,
      title: "Boomerang",
      year: 1992,
      rating: 5.9,
      genre: "Comedy, Romance",
      poster: "https://www.themoviedb.org/t/p/w1280/apwkBVaJqLuK6mxe6sOABCeNjRw.jpg",
      plot: "A successful fashion executive and notorious womanizer finds his lifestyle comically reversed when his new female boss turns out to be an even bigger womanizer than he is.",
      director: "Reginald Hudlin",
      cast: "Eddie Murphy, Robin Givens, Halle Berry",
      duration: "1h 57m"
    },
    {
      id: 2,
      title: "Rush Hour",
      year: 1998,
      rating: 7.0,
      genre: "Action, Comedy, Crime",
      poster: "https://www.themoviedb.org/t/p/w1280/we7wOLVFgxhzLzUt0qNe50xdIQZ.jpg",
      plot: "A loyal and dedicated Hong Kong Inspector teams up with a reckless and loudmouthed L.A.P.D. detective to rescue the Chinese Consul's kidnapped daughter.",
      director: "Brett Ratner",
      cast: "Jackie Chan, Chris Tucker, Tom Wilkinson",
      duration: "1h 38m"
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: "Action, Crime, Drama",
        poster: "https://www.themoviedb.org/t/p/w1280/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
        duration: "2h 32m"
      },
      {
        id: 5,
        title: "Forrest Gump",
        year: 1994,
        rating: 8.8,
        genre: "Drama, Romance",
        poster: "https://www.themoviedb.org/t/p/w1280/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
        plot: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man.",
        director: "Robert Zemeckis",
        cast: "Tom Hanks, Robin Wright, Gary Sinise",
        duration: "2h 22m"
      },
    {
      id: 5,
      title: "The Blackening",
      year: 2022,
      rating: 6.6,
      genre: "Comedy, Horror, Thriller",
      poster: "https://www.themoviedb.org/t/p/w1280/9qGW2qxxZwYCqeV1F5uQDJYTBBj.jpg",
      plot: "A group of Black friends reunite for a Juneteenth weekend getaway only to find themselves trapped in a remote cabin with a twisted killer.",
      director: "Tim Story",
      cast: "Grace Byers, Jermaine Fowler, Melvin Gregg",
      duration: "1h 37m"
    },
    {
      id: 6,
      title: "Soul",
      year: 2020,
      rating: 8.0,
      genre: "Animation, Adventure, Comedy",
      poster: "https://www.themoviedb.org/t/p/w1280/pEz5aROvfy5FBW1OTlrDO3VryWO.jpg",
      plot: "After landing the gig of a lifetime, a New York jazz pianist suddenly finds himself trapped in a strange land between Earth and the afterlife.",
      director: "Pete Docter, Kemp Powers",
      cast: "Jamie Foxx, Tina Fey, Graham Norton",
      duration: "1h 40m"
    },
    {
      id: 7,
      title: "Friday",
      year: 1995,
      rating: 7.3,
      genre: "Comedy, Drama",
      poster: "https://www.themoviedb.org/t/p/w1280/g57KcE8tbpp3RK3DlIhPkfA6DE2.jpg",
      plot: "Two homies, Smokey and Craig, smoke a dope dealer's weed and try to figure a way to get the $200 they owe the dealer by 10 p.m. that same night.",
      director: "F. Gary Gray",
      cast: "Ice Cube, Chris Tucker, Nia Long",
      duration: "1h 31m"
    },
    {
      id: 8,
      title: "Do the Right Thing",
      year: 1989,
      rating: 8.0,
      genre: "Comedy, Drama",
      poster: "https://www.themoviedb.org/t/p/w1280/63rmSDPahrH7C1gEFYzRuIBAN9W.jpg",
      plot: "On the hottest day of the year on a street in the Bedford-Stuyvesant section of Brooklyn, everyone's hate and bigotry smolders and builds until it explodes into violence.",
      director: "Spike Lee",
      cast: "Danny Aiello, Ossie Davis, Ruby Dee",
      duration: "2h 0m"
    },
    {
      id: 9,
      title: "Malcolm X",
      year: 1992,
      rating: 7.7,
      genre: "Biography, Drama, History",
      poster: "https://www.themoviedb.org/t/p/w1280/bZe75U5A2lCSQI1Ph57zno7rsCk.jpg",
      plot: "Biographical epic of the controversial and influential Black Nationalist leader, from his early life and career as a small-time gangster to his ministry as a member of the Nation of Islam.",
      director: "Spike Lee",
      cast: "Denzel Washington, Angela Bassett, Albert Hall",
      duration: "3h 22m"
    },
    {
      id: 10,
      title: "Set It Off",
      year: 1996,
      rating: 7.2,
      genre: "Action, Crime, Drama",
      poster: "https://www.themoviedb.org/t/p/w1280/wpiARyUqTfabzakAXHMIUY6Tl1A.jpg",
      plot: "Four female friends decide to rob banks in Los Angeles to improve their lives and get revenge on the system that has failed them.",
      director: "F. Gary Gray",
      cast: "Jada Pinkett Smith, Queen Latifah, Vivica A. Fox",
      duration: "2h 3m"
    }
  ];

function App() {
  const [currentView, setCurrentView] = useState('popular');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist] = useLocalStorage('movieWatchlist', []);
  const [loading, setLoading] = useState(true);

  // Simulate loading delay for better UX
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setCurrentView('details');
  };

  const handleBackToList = () => {
    setSelectedMovie(null);
    setCurrentView('popular');
  };

  const handleAddToWatchlist = (movie) => {
    setWatchlist(prev => {
      const isAlreadyInWatchlist = prev.some(m => m.id === movie.id);
      if (isAlreadyInWatchlist) {
        // Remove from watchlist
        return prev.filter(m => m.id !== movie.id);
      } else {
        // Add to watchlist
        return [...prev, movie];
      }
    });
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'details':
        return (
          <MovieDetails
            movie={selectedMovie}
            onBack={handleBackToList}
            onAddToWatchlist={handleAddToWatchlist}
            isInWatchlist={watchlist.some(m => m.id === selectedMovie?.id)}
          />
        );
      case 'watchlist':
        return (
          <Watchlist
            watchlist={watchlist}
            onMovieClick={handleMovieClick}
            onAddToWatchlist={handleAddToWatchlist}
          />
        );
      case 'popular':
      default:
        return (
          <MovieList
            movies={mockMovies}
            onMovieClick={handleMovieClick}
            onAddToWatchlist={handleAddToWatchlist}
            watchlist={watchlist}
            loading={loading}
            title="Popular Movies"
          />
        );
    }
  };

  return (
    <div className="app" role="main">
      <header className="app-header">
        <h1 className="app-title">Movie Library</h1>
        <p className="app-subtitle">Discover, save, and organize your favorite movies</p>
      </header>

      <nav className="app-nav" aria-label="Main navigation">
        <button
          className={`nav-btn ${currentView === 'popular' ? 'active' : ''}`}
          onClick={() => {
            setSelectedMovie(null);
            setCurrentView('popular');
          }}
          aria-pressed={currentView === 'popular'}
        >
          Popular Movies
        </button>
        <button
          className={`nav-btn ${currentView === 'watchlist' ? 'active' : ''}`}
          onClick={() => {
            setSelectedMovie(null);
            setCurrentView('watchlist');
          }}
          aria-pressed={currentView === 'watchlist'}
        >
          My Watchlist ({watchlist.length})
        </button>
      </nav>

      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;