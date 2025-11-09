import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsOverview from './components/StatsOverview';
import CryptoTable from './components/CryptoTable';
import LoadingScreen from './components/LoadingScreen';
import { fetchCryptoData } from './utils/api';

function App() {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showHero, setShowHero] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'favorites'

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('cryptonova-favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    
    const savedTheme = localStorage.getItem('cryptonova-theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.setAttribute('data-bs-theme', 'dark');
    }
  }, []);

  // Fetch crypto data
  useEffect(() => {
    const loadCryptoData = async () => {
      try {
        setLoading(true);
        const data = await fetchCryptoData();
        setCoins(data);
        setFilteredCoins(data);
        setError(null);
      } catch (err) {
        setError('Failed to load cryptocurrency data. Please try again later.');
        console.error('Error loading crypto data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCryptoData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(loadCryptoData, 30000);
    return () => clearInterval(interval);
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('cryptonova-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleSearch = (query) => {
    const filtered = coins.filter(coin =>
      coin.name.toLowerCase().includes(query.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCoins(filtered);
  };

  const toggleFavorite = (coinId) => {
    console.log('toggleFavorite called with:', coinId);
    console.log('Current favorites:', favorites);
    
    setFavorites(prev => {
      const isCurrentlyFavorite = prev.includes(coinId);
      const newFavorites = isCurrentlyFavorite
        ? prev.filter(id => id !== coinId)
        : [...prev, coinId];
      
      console.log('New favorites:', newFavorites);
      return newFavorites;
    });
  };

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    
    if (newTheme) {
      document.body.setAttribute('data-bs-theme', 'dark');
      localStorage.setItem('cryptonova-theme', 'dark');
    } else {
      document.body.removeAttribute('data-bs-theme');
      localStorage.setItem('cryptonova-theme', 'light');
    }
  };

  if (loading && coins.length === 0) {
    return <LoadingScreen isDarkMode={isDarkMode} />;
  }

  return (
    <div className={`App ${isDarkMode ? 'bg-dark text-light' : 'bg-light'}`} style={{ minHeight: '100vh' }}>
      <Navbar 
        onSearch={handleSearch}
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      
      {showHero && currentView === 'dashboard' && (
        <>
          <HeroSection isDarkMode={isDarkMode} />
          <StatsOverview coins={coins} isDarkMode={isDarkMode} />
        </>
      )}
      
      <main style={{ paddingTop: (showHero && currentView === 'dashboard') ? '0' : '100px', paddingBottom: '60px' }}>
        {error ? (
          <div className="container mt-4">
            <div className="alert alert-danger glass-effect" role="alert">
              <h4 className="alert-heading">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                Connection Error
              </h4>
              <p className="mb-3">{error}</p>
              <button 
                className="btn btn-outline-danger rounded-pill"
                onClick={() => window.location.reload()}
              >
                <i className="bi bi-arrow-clockwise me-2"></i>
                Retry
              </button>
            </div>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' ? (
              <>
                {!showHero && (
                  <div className="container mt-4 mb-3">
                    <button 
                      className="btn btn-outline-primary rounded-pill"
                      onClick={() => setShowHero(true)}
                    >
                      <i className="bi bi-house-fill me-2"></i>
                      Show Dashboard
                    </button>
                  </div>
                )}
                <CryptoTable
                  coins={filteredCoins}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  isDarkMode={isDarkMode}
                  loading={loading}
                  onHideHero={() => setShowHero(false)}
                />
              </>
            ) : (
              // Favorites View
              <div className="container mt-4">
                <div className="d-flex align-items-center mb-4">
                  <i className="bi bi-heart-fill text-danger me-3" style={{ fontSize: '2rem' }}></i>
                  <div>
                    <h2 className="mb-1">Your Favorites</h2>
                    <p className="text-muted mb-0">
                      {favorites.length === 0 
                        ? 'No favorites added yet. Start by adding some coins to your watchlist!' 
                        : `${favorites.length} cryptocurrency${favorites.length !== 1 ? 's' : ''} in your watchlist`
                      }
                    </p>
                  </div>
                </div>
                
                {favorites.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="bi bi-heart text-muted mb-3" style={{ fontSize: '4rem' }}></i>
                    <h4 className="text-muted mb-3">No Favorites Yet</h4>
                    <p className="text-muted mb-4">
                      Browse cryptocurrencies and click the heart icon to add them to your favorites.
                    </p>
                    <button 
                      className="btn btn-primary rounded-pill px-4"
                      onClick={() => setCurrentView('dashboard')}
                    >
                      <i className="bi bi-graph-up me-2"></i>
                      Browse Cryptocurrencies
                    </button>
                  </div>
                ) : (
                  <CryptoTable
                    coins={coins.filter(coin => favorites.includes(coin.id))}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                    isDarkMode={isDarkMode}
                    loading={loading}
                    showTitle={false}
                  />
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="py-4 mt-auto">
        <div className="container text-center">
          <small className="text-muted">
            Powered by <a href="https://coingecko.com" target="_blank" rel="noopener noreferrer" className="text-decoration-none text-primary">CoinGecko API</a>
          </small>
        </div>
      </footer>
    </div>
  );
}

export default App;
