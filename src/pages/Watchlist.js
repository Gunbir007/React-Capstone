import { useContext } from 'react';
import { WatchlistContext } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';

const Watchlist = () => {
  const { watchlist } = useContext(WatchlistContext);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-netflix-red pl-3">My Watchlist</h1>
      {watchlist.length === 0 ? (
        <div className="text-center text-gray-500 py-20">
          <p className="text-xl">Your watchlist is empty.</p>
          <p>Add some movies or TV shows!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {watchlist.map((item) => (
            item.media_type === 'tv' || item.name ? (
              <TvShowCard key={item.id} tvShow={item} />
            ) : (
              <MovieCard key={item.id} movie={item} />
            )
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
