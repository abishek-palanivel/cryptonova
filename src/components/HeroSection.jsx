import React from 'react';

const HeroSection = ({ isDarkMode }) => {
  return (
    <section className={`hero-section py-5 ${isDarkMode ? 'bg-dark' : 'bg-light'}`}>
      <div className="container">
        <div className="row align-items-center min-vh-50">
          <div className="col-lg-6">
            <div className="hero-content">
              <h1 className="display-4 fw-bold mb-4 text-white">
                Track Crypto Like a <br />
                <span className="text-gradient">Professional</span>
              </h1>
              <p className="lead mb-4 text-white-50">
                Real-time cryptocurrency tracking with advanced analytics, 
                portfolio management, and market insights. Stay ahead of the market with CryptoNova.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-4">
                <div className="feature-badge text-white">
                  <i className="bi bi-lightning-charge-fill text-primary me-2"></i>
                  Real-time Data
                </div>
                <div className="feature-badge text-white">
                  <i className="bi bi-shield-check-fill text-success me-2"></i>
                  Secure & Reliable
                </div>
                <div className="feature-badge text-white">
                  <i className="bi bi-phone-fill text-info me-2"></i>
                  Mobile Ready
                </div>
              </div>
              <button className="btn btn-primary btn-lg px-4 py-2 rounded-pill text-white fw-bold shadow">
                <i className="bi bi-graph-up me-2"></i>
                Start Tracking
              </button>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hero-visual position-relative">
              <div className="floating-cards">
                <div className="crypto-card-demo card-1">
                  <div className="d-flex align-items-center mb-2">
                    <div className="crypto-icon bg-primary rounded-circle me-2"></div>
                    <span className="fw-bold">Bitcoin</span>
                  </div>
                  <div className="price text-success">$43,250.00</div>
                  <div className="change">+2.45%</div>
                </div>
                
                <div className="crypto-card-demo card-2">
                  <div className="d-flex align-items-center mb-2">
                    <div className="crypto-icon bg-primary rounded-circle me-2"></div>
                    <span className="fw-bold">Ethereum</span>
                  </div>
                  <div className="price text-success">$2,680.50</div>
                  <div className="change">+1.82%</div>
                </div>
                
                <div className="crypto-card-demo card-3">
                  <div className="d-flex align-items-center mb-2">
                    <div className="crypto-icon bg-info rounded-circle me-2"></div>
                    <span className="fw-bold">Solana</span>
                  </div>
                  <div className="price text-danger">$98.75</div>
                  <div className="change">-0.95%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;