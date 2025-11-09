import React from 'react';
import './PriceDisplay.css';

function PriceDisplay({ metal, price, lastUpdate, color, icon }) {
  const formatPrice = (price) => {
    if (price === null || price === undefined) return 'Loading...';
    // Use Indian number formatting with ₹ symbol
    return `₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Get unit based on metal type (Indian market standards)
  const getUnit = () => {
    return metal === 'Gold' ? 'per 10 grams' : 'per kg';
  };

  return (
    <div className="price-card" style={{ borderTopColor: color }}>
      <div className="price-header">
        <span className="metal-icon">{icon}</span>
        <h2>{metal}</h2>
      </div>
      <div className="price-value" style={{ color: color }}>
        {formatPrice(price)}
      </div>
      <div className="price-label">{getUnit()}</div>
      <div className="price-update">
        Last update: {formatTime(lastUpdate)}
      </div>
      {price !== null && (
        <div className="price-trend">
          <span className="trend-indicator">●</span>
          <span>Live</span>
        </div>
      )}
    </div>
  );
}

export default PriceDisplay;

