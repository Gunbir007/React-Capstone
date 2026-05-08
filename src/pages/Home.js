import { useApiFetch } from '../hooks/useApiFetch';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { Link } from 'react-router-dom';

const Home = () => {
  const { data: trendingMovies, loading: moviesLoading, error: moviesError } = useApiFetch('/trending/movie/day');
  const { data: trendingTv, loading: tvLoading, error: tvError } = useApiFetch('/trending/tv/day');

  if (moviesLoading || tvLoading) return <LoadingSpinner />;
  if (moviesError || tvError) return <ErrorMessage message={moviesError || tvError} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 text-center py-10 bg-gradient-to-b from-gray-900 to-netflix-black rounded-lg">
        <h1 className="text-5xl font-bold mb-4">Welcome to <span className="text-netflix-red">Netfilm</span></h1>
        <p className="text-xl text-gray-400">Discover your next favorite movie or TV show.</p>
      </section>

      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold border-l-4 border-netflix-red pl-3">Trending Movies</h2>
          <Link to="/movies" className="text-sm text-gray-400 hover:text-white">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {trendingMovies?.results?.slice(0, 10).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold border-l-4 border-netflix-red pl-3">Trending TV Shows</h2>
          <Link to="/tv-shows" className="text-sm text-gray-400 hover:text-white">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {trendingTv?.results?.slice(0, 10).map((show) => (
            <TvShowCard key={show.id} tvShow={show} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
