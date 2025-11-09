// React import not needed for functional components

const CoinCard = ({ coin, onToggleFavorite, isFavorite, isDarkMode }) => {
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

  const getPriceChangeColor = (change) => {
    return change >= 0 ? 'text-success' : 'text-danger';
  };



  return (
    <div className={`card h-100 shadow-sm`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="d-flex align-items-center">
            <img 
              src={coin.image} 
              alt={coin.name}
              className="me-2 rounded-circle"
              style={{ width: '40px', height: '40px' }}
            />
            <div>
              <h6 className="card-title mb-0 fw-bold">{coin.name}</h6>
              <small className="text-muted text-uppercase fw-medium">{coin.symbol}</small>
            </div>
          </div>
          <button
            className={`btn btn-sm rounded-pill ${isFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Toggling favorite for:', coin.id, 'Current state:', isFavorite);
              onToggleFavorite(coin.id);
            }}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        </div>
        
        <div className="mb-3">
          <h4 className="mb-2 fw-bold">{formatPrice(coin.current_price)}</h4>
          <div className={`d-flex align-items-center ${getPriceChangeColor(coin.price_change_percentage_24h)}`}>
            <i className={`bi ${coin.price_change_percentage_24h >= 0 ? 'bi-trending-up' : 'bi-trending-down'} me-1`}></i>
            <span className="fw-semibold">
              {coin.price_change_percentage_24h >= 0 ? '+' : ''}
              {coin.price_change_percentage_24h?.toFixed(2)}%
            </span>
            <small className="text-muted ms-1">(24h)</small>
          </div>
        </div>
        
        <div className="row text-center g-3">
          <div className="col-6">
            <div className="p-2 rounded bg-opacity-10 bg-primary">
              <small className="text-muted d-block mb-1">Market Cap</small>
              <strong className="d-block">{formatMarketCap(coin.market_cap)}</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="p-2 rounded bg-opacity-10 bg-success">
              <small className="text-muted d-block mb-1">Rank</small>
              <strong className="d-block">#{coin.market_cap_rank}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinCard;