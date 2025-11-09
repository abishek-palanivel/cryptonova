import { useState } from 'react';
import CoinCard from './CoinCard';

const CryptoTable = ({ coins, favorites, onToggleFavorite, isDarkMode, loading, onHideHero, showTitle = true }) => {
  const [sortBy, setSortBy] = useState('market_cap_rank');
  const [sortOrder, setSortOrder] = useState('asc');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const sortedCoins = [...coins].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    }).format(price);
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(2)}M`;
    }
    return `$${marketCap?.toLocaleString()}`;
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading cryptocurrency data...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
        {showTitle && (
          <div>
            <h2 className="mb-1">
              <i className="bi bi-graph-up text-primary me-2"></i>
              Live Cryptocurrency Prices
            </h2>
            <p className="text-muted mb-0">Real-time market data • Updates every 30 seconds</p>
          </div>
        )}
        <div className="d-flex gap-2">
          <div className="btn-group" role="group">
            <button
              className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <i className="bi bi-grid-3x3-gap me-1"></i>
              Grid
            </button>
            <button
              className={`btn ${viewMode === 'table' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setViewMode('table')}
              title="Table View"
            >
              <i className="bi bi-table me-1"></i>
              Table
            </button>
          </div>
          {onHideHero && (
            <button 
              className="btn btn-outline-secondary"
              onClick={onHideHero}
              title="Hide Dashboard"
            >
              <i className="bi bi-eye-slash"></i>
            </button>
          )}
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="row g-3">
          {sortedCoins.map((coin) => (
            <div key={coin.id} className="col-lg-3 col-md-4 col-sm-6">
              <CoinCard
                coin={coin}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favorites.includes(coin.id)}
                isDarkMode={isDarkMode}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="table-responsive">
          <table className={`table table-hover ${isDarkMode ? 'table-dark' : ''}`}>
            <thead>
              <tr>
                <th scope="col">
                  <button 
                    className="btn btn-link p-0 text-decoration-none"
                    onClick={() => handleSort('market_cap_rank')}
                  >
                    Rank {sortBy === 'market_cap_rank' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th scope="col">Coin</th>
                <th scope="col">
                  <button 
                    className="btn btn-link p-0 text-decoration-none"
                    onClick={() => handleSort('current_price')}
                  >
                    Price {sortBy === 'current_price' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th scope="col">
                  <button 
                    className="btn btn-link p-0 text-decoration-none"
                    onClick={() => handleSort('price_change_percentage_24h')}
                  >
                    24h Change {sortBy === 'price_change_percentage_24h' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th scope="col">
                  <button 
                    className="btn btn-link p-0 text-decoration-none"
                    onClick={() => handleSort('market_cap')}
                  >
                    Market Cap {sortBy === 'market_cap' && (sortOrder === 'asc' ? '↑' : '↓')}
                  </button>
                </th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedCoins.map((coin) => (
                <tr key={coin.id}>
                  <td>#{coin.market_cap_rank}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <img 
                        src={coin.image} 
                        alt={coin.name}
                        className="me-2"
                        style={{ width: '24px', height: '24px' }}
                      />
                      <div>
                        <div className="fw-bold">{coin.name}</div>
                        <small className="text-muted text-uppercase">{coin.symbol}</small>
                      </div>
                    </div>
                  </td>
                  <td>{formatPrice(coin.current_price)}</td>
                  <td>
                    <span className={coin.price_change_percentage_24h >= 0 ? 'text-success' : 'text-danger'}>
                      <i className={`bi ${coin.price_change_percentage_24h >= 0 ? 'bi-trending-up' : 'bi-trending-down'} me-1`}></i>
                      {coin.price_change_percentage_24h?.toFixed(2)}%
                    </span>
                  </td>
                  <td>{formatMarketCap(coin.market_cap)}</td>
                  <td>
                    <button
                      className={`btn btn-sm ${favorites.includes(coin.id) ? 'btn-danger' : 'btn-outline-danger'}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log('Table: Toggling favorite for:', coin.id);
                        onToggleFavorite(coin.id);
                      }}
                    >
                      <i className={`bi ${favorites.includes(coin.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CryptoTable;