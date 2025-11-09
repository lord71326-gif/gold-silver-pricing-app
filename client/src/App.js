import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import PriceDisplay from './components/PriceDisplay';
import PriceChart from './components/PriceChart';
import './App.css';

// Detect backend URL - works for both localhost, mobile devices, and production
const getBackendUrl = () => {
  // Use environment variable if set (for production)
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  const port = '5000';
  
  // If on localhost, use localhost
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `http://localhost:${port}`;
  }
  
  // For production (vercel, netlify, etc.), you need to set REACT_APP_API_URL
  // For now, try to use the same hostname with port 5000
  // In production, this should be your deployed backend URL
  return `${protocol}//${hostname}:${port}`;
};

const BACKEND_URL = getBackendUrl();
const socket = io(BACKEND_URL, {
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5
});

function App() {
  const [prices, setPrices] = useState({
    current: {
      gold: null,
      silver: null,
      lastUpdate: null
    },
    history: {
      gold: [],
      silver: []
    }
  });
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');

  // Fetch initial data via HTTP
  const fetchInitialData = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/prices`);
      if (response.data) {
        setPrices(response.data);
        setConnectionStatus('Connected');
      }
    } catch (error) {
      console.error('Error fetching initial data:', error);
      setConnectionStatus('Disconnected - Check if server is running');
    }
  };

  useEffect(() => {
    // Fetch initial data immediately
    fetchInitialData();

    // Set up polling as fallback (every 5 seconds)
    const pollInterval = setInterval(() => {
      fetchInitialData();
    }, 5000);

    // Listen for price updates via WebSocket
    socket.on('priceUpdate', (data) => {
      setPrices(data);
      setConnectionStatus('Connected');
    });

    socket.on('connect', () => {
      setConnectionStatus('Connected');
      console.log('Connected to server');
      // Fetch data once connected
      fetchInitialData();
    });

    socket.on('disconnect', () => {
      setConnectionStatus('Disconnected');
      console.log('Disconnected from server');
    });

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      setConnectionStatus('Connection Error');
    });

    // Cleanup on unmount
    return () => {
      clearInterval(pollInterval);
      socket.off('priceUpdate');
      socket.off('connect');
      socket.off('disconnect');
      socket.off('connect_error');
      socket.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>
          <span>💰</span>
          Gold & Silver Prices
        </h1>
        <div className="status-indicator">
          <span className={`status-dot ${connectionStatus === 'Connected' ? 'connected' : 'disconnected'}`}></span>
          <span>{connectionStatus === 'Connected' ? 'Live' : 'Offline'}</span>
        </div>
      </header>

      <div className="App-content">
        <div className="price-container">
        <PriceDisplay
          metal="Gold"
          price={prices.current.gold}
          lastUpdate={prices.current.lastUpdate}
          color="#FFD700"
          icon="🥇"
        />
        <PriceDisplay
          metal="Silver"
          price={prices.current.silver}
          lastUpdate={prices.current.lastUpdate}
          color="#C0C0C0"
          icon="🥈"
        />
        </div>

        <div className="charts-container">
          <PriceChart
            data={prices.history.gold}
            metal="Gold"
            color="#FFD700"
          />
          <PriceChart
            data={prices.history.silver}
            metal="Silver"
            color="#C0C0C0"
          />
        </div>
      </div>
    </div>
  );
}

export default App;

