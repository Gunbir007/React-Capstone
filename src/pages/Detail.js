import { useParams } from 'react-router-dom';
import { useApiFetch } from '../hooks/useApiFetch';
import { TMDB_IMAGE_BASE_URL, TMDB_IMAGE_BASE_URL_ORIGINAL } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useContext } from 'react';
import { WatchlistContext } from '../context/WatchlistContext';
import { Plus, Trash2 } from 'lucide-react';

const Detail = ({ type }) => {
  const { id } = useParams();
  const { data, loading, error } = useApiFetch(`/${type}/${id}?append_to_response=credits`);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useContext(WatchlistContext);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const title = data.title || data.name;
  const releaseDate = data.release_date || data.first_air_date;
  const inWatchlist = isInWatchlist(data.id);

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(data.id);
    } else {
      addToWatchlist({ ...data, media_type: type });
    }
  };

  return (
    <div>
      <div 
        className="w-full h-[60vh] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${TMDB_IMAGE_BASE_URL_ORIGINAL}${data.backdrop_path})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black to-transparent"></div>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="container mx-auto px-4 h-full flex items-end pb-12 relative z-10">
          <div className="flex flex-col md:flex-row items-end md:items-start gap-8">
            <img 
              src={`${TMDB_IMAGE_BASE_URL}${data.poster_path}`} 
              alt={title} 
              className="w-48 rounded-md shadow-2xl hidden md:block"
            />
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-2">{title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-300 mb-6">
                <span>{releaseDate?.split('-')[0]}</span>
                <span>★ {data.vote_average?.toFixed(1)}</span>
                <span className="flex gap-2">
                  {data.genres?.map(g => <span key={g.id} className="bg-gray-800 px-2 py-1 rounded">{g.name}</span>)}
                </span>
              </div>
              <p className="text-lg text-gray-200 max-w-3xl mb-8 leading-relaxed">
                {data.overview}
              </p>
              <button 
                onClick={handleWatchlistToggle}
                className={`flex items-center gap-2 px-6 py-3 rounded font-bold transition ${
                  inWatchlist ? 'bg-gray-600 hover:bg-red-700' : 'bg-netflix-red hover:bg-red-700'
                }`}
              >
                {inWatchlist ? (
                  <><Trash2 size={20} /> Remove from Watchlist</>
                ) : (
                  <><Plus size={20} /> Add to Watchlist</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {data.credits?.cast?.length > 0 && (
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-6 border-l-4 border-netflix-red pl-3">Cast</h2>
          <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
            {data.credits.cast.slice(0, 10).map(actor => (
              <div key={actor.id} className="min-w-[120px] text-center">
                {actor.profile_path ? (
                  <img 
                    src={`${TMDB_IMAGE_BASE_URL}${actor.profile_path}`} 
                    alt={actor.name} 
                    className="w-24 h-24 object-cover rounded-full mx-auto mb-2"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gray-800 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-xs text-gray-500">No Image</span>
                  </div>
                )}
                <p className="font-bold text-sm">{actor.name}</p>
                <p className="text-xs text-gray-400">{actor.character}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
