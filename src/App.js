import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { WatchlistProvider } from './context/WatchlistContext';

import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Movies from './pages/Movies';
import TvShows from './pages/TvShows';
import Detail from './pages/Detail';
import Search from './pages/Search';
import Watchlist from './pages/Watchlist';
import Login from './pages/Login';

function App() {
  return (
    <AuthProvider>
      <WatchlistProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-netflix-black text-white">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/tv-shows" element={<TvShows />} />
                <Route path="/movie/:id" element={<Detail type="movie" />} />
                <Route path="/tv-show/:id" element={<Detail type="tv" />} />
                <Route path="/search" element={<Search />} />
                <Route path="/login" element={<Login />} />
                <Route 
                  path="/watchlist" 
                  element={
                    <ProtectedRoute>
                      <Watchlist />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
            <Footer />
            <Toaster position="bottom-right" toastOptions={{
              style: {
                background: '#333',
                color: '#fff',
              },
            }} />
          </div>
        </Router>
      </WatchlistProvider>
    </AuthProvider>
  );
}

export default App;
