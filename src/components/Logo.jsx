import React from 'react';

const Logo = ({ size = 32, className = "" }) => {
  return (
    <div className={`d-flex align-items-center ${className}`}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="me-2"
      >
        {/* Outer ring - represents global/universal */}
        <circle 
          cx="20" 
          cy="20" 
          r="18" 
          stroke="url(#gradient1)" 
          strokeWidth="2" 
          fill="none"
        />
        
        {/* Inner diamond - represents crypto/digital */}
        <path 
          d="M20 6 L30 20 L20 34 L10 20 Z" 
          fill="url(#gradient2)" 
          stroke="url(#gradient1)" 
          strokeWidth="1"
        />
        
        {/* Central star - represents nova/explosion */}
        <path 
          d="M20 12 L22 18 L28 18 L23 22 L25 28 L20 24 L15 28 L17 22 L12 18 L18 18 Z" 
          fill="url(#gradient3)"
        />
        
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f093fb" />
            <stop offset="100%" stopColor="#f5576c" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffecd2" />
            <stop offset="100%" stopColor="#fcb69f" />
          </linearGradient>
        </defs>
      </svg>
      
      <span className="fw-bold fs-4 text-gradient">
        Crypto<span className="text-primary">Nova</span>
      </span>
    </div>
  );
};

export default Logo;