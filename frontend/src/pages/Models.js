import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ModelCard from '../components/ModelCard';

function Models({ onUpdate }) {
  const [models, setModels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [factionFilter, setFactionFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [factions, setFactions] = useState([]);

  useEffect(() => {
    fetchModels();
  }, [searchTerm, factionFilter]);

  const fetchModels = async () => {
    try {
      setLoading(true);
      let url = '/api/models/search?';
      if (searchTerm) url += `q=${encodeURIComponent(searchTerm)}&`;
      if (factionFilter) url += `faction=${encodeURIComponent(factionFilter)}`;

      const response = await axios.get(url);
      setModels(response.data);
      
      // Extract unique factions
      const uniqueFactions = [...new Set(response.data.map(m => m.faction).filter(Boolean))];
      setFactions(uniqueFactions.sort());
    } catch (error) {
      console.error('Error fetching models:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Model Database</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="form">
          <div className="form-group">
            <label>Search Models</label>
            <input
              type="text"
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Filter by Faction</label>
            <select value={factionFilter} onChange={(e) => setFactionFilter(e.target.value)}>
              <option value="">All Factions</option>
              {factions.map(faction => (
                <option key={faction} value={faction}>
                  {faction}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="empty-state"><h2>Loading models...</h2></div>
      ) : models.length === 0 ? (
        <div className="empty-state">
          <h2>No models found</h2>
          <p>Try adjusting your search filters</p>
        </div>
      ) : (
        <div className="grid">
          {models.map(model => (
            <ModelCard key={model.id} model={model} onUpdate={onUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Models;
