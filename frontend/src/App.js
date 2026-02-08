import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Inventory from './pages/Inventory';
import Models from './pages/Models';
import './App.css';

function App() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/inventory/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="navbar-container">
            <Link to="/" className="navbar-logo">
              ⚔️ WH40k Collection Tracker
            </Link>
            <div className="nav-menu">
              <Link to="/" className="nav-link">Inventory</Link>
              <Link to="/models" className="nav-link">Models</Link>
            </div>
          </div>
        </nav>

        <div className="stats-bar">
          {stats && (
            <div className="stats-container">
              <div className="stat">
                <span className="stat-label">Models:</span>
                <span className="stat-value">{stats.total_models || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Units:</span>
                <span className="stat-value">{stats.total_units || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Painted:</span>
                <span className="stat-value">{stats.total_painted || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Assembled:</span>
                <span className="stat-value">{stats.total_assembled || 0}</span>
              </div>
            </div>
          )}
        </div>

        <div className="container">
          <Routes>
            <Route path="/" element={<Inventory onUpdate={fetchStats} />} />
            <Route path="/models" element={<Models onUpdate={fetchStats} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
