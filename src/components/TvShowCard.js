import { memo } from 'react';
import { Link } from 'react-router-dom';
import { TMDB_IMAGE_BASE_URL } from '../services/api';

const TvShowCard = memo(({ tvShow }) => {
  return (
    <Link to={`/tv-show/${tvShow.id}`} className="group relative block overflow-hidden rounded-md transition-transform hover:scale-105">
      {tvShow.poster_path ? (
        <img
          src={`${TMDB_IMAGE_BASE_URL}${tvShow.poster_path}`}
          alt={tvShow.name}
          className="w-full h-auto object-cover"
        />
      ) : (
        <div className="w-full aspect-[2/3] bg-gray-800 flex items-center justify-center text-center p-4">
          <span>{tvShow.name}</span>
        </div>
      )}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100">
        <h3 className="text-white font-bold">{tvShow.name}</h3>
        <p className="text-gray-300 text-sm">{tvShow.first_air_date?.split('-')[0]}</p>
        <div className="flex items-center mt-1">
          <span className="text-yellow-500 mr-1">★</span>
          <span>{tvShow.vote_average?.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
});

export default TvShowCard;
