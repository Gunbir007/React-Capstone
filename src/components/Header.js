import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${query}`);
      setQuery('');
    }
  };

  return (
    <header className="bg-netflix-black text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
        <Link to="/" className="text-3xl font-bold text-netflix-red mb-4 md:mb-0">
          NETFILM
        </Link>
        <nav className="flex space-x-6 mb-4 md:mb-0">
          <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          <Link to="/movies" className="hover:text-gray-300 transition">Movies</Link>
          <Link to="/tv-shows" className="hover:text-gray-300 transition">TV Shows</Link>
          <Link to="/watchlist" className="hover:text-gray-300 transition">Watchlist</Link>
        </nav>
        <form onSubmit={handleSearch} className="flex items-center bg-gray-800 rounded-md overflow-hidden">
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-white px-3 py-1 focus:outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="bg-netflix-red p-2 hover:bg-red-700 transition">
            <Search size={20} />
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
