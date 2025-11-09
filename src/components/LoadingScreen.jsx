import React from 'react';
import Logo from './Logo';

const LoadingScreen = ({ isDarkMode }) => {
  return (
    <div className={`loading-screen d-flex flex-column justify-content-center align-items-center ${isDarkMode ? 'bg-dark text-light' : 'bg-light'}`} style={{ minHeight: '100vh' }}>
      <div className="text-center">
        <div className="loading-logo mb-4">
          <Logo size={80} />
        </div>
        
        <div className="loading-spinner mb-4">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        
        <h4 className="mb-2">Loading Market Data</h4>
        <p className="text-muted">Fetching real-time cryptocurrency prices...</p>
        
        <div className="loading-dots mt-4">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>
      
      <style jsx>{`
        .loading-logo {
          animation: pulse 2s ease-in-out infinite;
        }
        
        .loading-dots {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
        }
        
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          animation: bounce 1.4s ease-in-out infinite both;
        }
        
        .dot:nth-child(1) { animation-delay: -0.32s; }
        .dot:nth-child(2) { animation-delay: -0.16s; }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          } 40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;