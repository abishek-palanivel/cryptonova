import React from 'react';

const StatsOverview = ({ coins, isDarkMode }) => {
  const calculateStats = () => {
    if (!coins || coins.length === 0) return null;
    
    const totalMarketCap = coins.reduce((sum, coin) => sum + (coin.market_cap || 0), 0);
    const gainers = coins.filter(coin => coin.price_change_percentage_24h > 0).length;
    const losers = coins.filter(coin => coin.price_change_percentage_24h < 0).length;
    const avgChange = coins.reduce((sum, coin) => sum + (coin.price_change_percentage_24h || 0), 0) / coins.length;
    
    return {
      totalMarketCap,
      gainers,
      losers,
      avgChange
    };
  };

  const stats = calculateStats();

  const formatMarketCap = (value) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value?.toLocaleString()}`;
  };

  if (!stats) return null;

  return (
    <section className={`stats-overview py-4 ${isDarkMode ? 'bg-dark border-secondary' : 'bg-white border-light'} border-top border-bottom`}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3 col-md-6">
            <div className="stat-item text-center">
              <div className="stat-icon mb-2">
                <i className="bi bi-currency-dollar text-primary fs-2"></i>
              </div>
              <h4 className="stat-value mb-1">{formatMarketCap(stats.totalMarketCap)}</h4>
              <p className="stat-label text-muted mb-0">Total Market Cap</p>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <div className="stat-item text-center">
              <div className="stat-icon mb-2">
                <i className="bi bi-trending-up text-success fs-2"></i>
              </div>
              <h4 className="stat-value mb-1 text-success">{stats.gainers}</h4>
              <p className="stat-label text-muted mb-0">Gainers (24h)</p>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <div className="stat-item text-center">
              <div className="stat-icon mb-2">
                <i className="bi bi-trending-down text-danger fs-2"></i>
              </div>
              <h4 className="stat-value mb-1 text-danger">{stats.losers}</h4>
              <p className="stat-label text-muted mb-0">Losers (24h)</p>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6">
            <div className="stat-item text-center">
              <div className="stat-icon mb-2">
                <i className={`bi bi-graph-${stats.avgChange >= 0 ? 'up' : 'down'} ${stats.avgChange >= 0 ? 'text-success' : 'text-danger'} fs-2`}></i>
              </div>
              <h4 className={`stat-value mb-1 ${stats.avgChange >= 0 ? 'text-success' : 'text-danger'}`}>
                {stats.avgChange >= 0 ? '+' : ''}{stats.avgChange.toFixed(2)}%
              </h4>
              <p className="stat-label text-muted mb-0">Avg Change (24h)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsOverview;