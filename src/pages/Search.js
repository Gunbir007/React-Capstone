import { useSearchParams } from 'react-router-dom';
import { useApiFetch } from '../hooks/useApiFetch';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const { data, loading, error } = useApiFetch(query ? `/search/multi?query=${encodeURIComponent(query)}` : null);

  if (!query) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl text-gray-500">Please enter a search query.</h1>
      </div>
    );
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  const results = data?.results?.filter(item => item.media_type === 'movie' || item.media_type === 'tv') || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-netflix-red pl-3">
        Search Results for "{query}"
      </h1>
      
      {results.length === 0 ? (
        <p className="text-xl text-gray-500 text-center py-20">No results found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {results.map((item) => (
            item.media_type === 'tv' ? (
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

export default Search;
