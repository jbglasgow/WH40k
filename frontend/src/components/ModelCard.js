import React, { useState } from 'react';
import axios from 'axios';

function ModelCard({ model, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    model_id: model.id,
    quantity: 1,
    painted: 0,
    assembled: 0,
    primed: 0,
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'painted' || name === 'assembled' || name === 'primed'
        ? parseInt(value) || 0
        : value
    }));
  };

  const handleAddToInventory = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/inventory', formData);
      alert('Added to inventory!');
      setIsAdding(false);
      onUpdate();
    } catch (error) {
      console.error('Error adding to inventory:', error);
      alert(error.response?.data?.error || 'Failed to add to inventory');
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">{model.name}</div>
          <div className="card-subtitle">
            <span className="faction-badge">{model.faction}</span>
            {model.type && <span style={{ marginLeft: '0.5rem', color: '#b0b0b0' }}>• {model.type}</span>}
          </div>
        </div>
      </div>

      {model.points_value && (
        <div style={{ marginBottom: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold', color: '#ffd700' }}>
          {model.points_value}pts
        </div>
      )}

      {model.description && (
        <p style={{ color: '#b0b0b0', marginBottom: '1rem', fontSize: '0.9rem' }}>
          {model.description}
        </p>
      )}

      {!isAdding ? (
        <button
          className="btn btn-primary"
          onClick={() => setIsAdding(true)}
        >
          Add to Collection
        </button>
      ) : (
        <form onSubmit={handleAddToInventory} className="form">
          <div className="form-group">
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Assembled</label>
            <input
              type="number"
              name="assembled"
              min="0"
              max={formData.quantity}
              value={formData.assembled}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Primed</label>
            <input
              type="number"
              name="primed"
              min="0"
              max={formData.assembled}
              value={formData.primed}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Painted</label>
            <input
              type="number"
              name="painted"
              min="0"
              max={formData.quantity}
              value={formData.painted}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              placeholder="Add any notes about this model..."
            />
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-primary btn-small">
              Add to Collection
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => setIsAdding(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ModelCard;
