import React, { useState, useEffect } from 'react';
import axios from 'axios';

function InventoryForm({ onSubmit }) {
  const [models, setModels] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    model_id: '',
    quantity: 1,
    painted: 0,
    assembled: 0,
    primed: 0,
    notes: '',
  });

  useEffect(() => {
    fetchModels();
  }, []);

  const fetchModels = async () => {
    try {
      const response = await axios.get('/api/models');
      setModels(response.data);
    } catch (error) {
      console.error('Error fetching models:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'painted' || name === 'assembled' || name === 'primed'
        ? parseInt(value) || 0
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.model_id) {
      alert('Please select a model');
      return;
    }
    await onSubmit(formData);
    setFormData({
      model_id: '',
      quantity: 1,
      painted: 0,
      assembled: 0,
      primed: 0,
      notes: '',
    });
    setShowForm(false);
  };

  if (!showForm) {
    return (
      <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginBottom: '2rem' }}>
        + Add to Collection
      </button>
    );
  }

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Add Model to Collection</h2>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Model *</label>
          <select
            name="model_id"
            value={formData.model_id}
            onChange={handleChange}
            required
          >
            <option value="">Select a model...</option>
            {models.map(model => (
              <option key={model.id} value={model.id}>
                {model.name} ({model.faction} - {model.type}) {model.points_value ? `- ${model.points_value}pts` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Quantity *</label>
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
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            placeholder="Add any notes about this model..."
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Add to Collection
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default InventoryForm;
