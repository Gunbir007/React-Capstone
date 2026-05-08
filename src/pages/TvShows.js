import { useApiFetch } from '../hooks/useApiFetch';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const TvShows = () => {
  const { data, loading, error } = useApiFetch('/tv/popular');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-netflix-red pl-3">Popular TV Shows</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {data?.results?.map((show) => (
          <TvShowCard key={show.id} tvShow={show} />
        ))}
      </div>
    </div>
  );
};

export default TvShows;
