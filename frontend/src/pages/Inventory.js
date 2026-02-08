import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InventoryForm from '../components/InventoryForm';

function Inventory({ onUpdate }) {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/inventory');
      setInventory(response.data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this inventory item?')) {
      try {
        await axios.delete(`/api/inventory/${id}`);
        fetchInventory();
        onUpdate();
      } catch (error) {
        console.error('Error deleting inventory:', error);
      }
    }
  };

  const handleAdd = async (data) => {
    try {
      await axios.post('/api/inventory', data);
      fetchInventory();
      onUpdate();
      setEditingId(null);
    } catch (error) {
      console.error('Error adding to inventory:', error);
      alert('Failed to add to inventory');
    }
  };

  if (loading) {
    return <div className="empty-state"><h2>Loading inventory...</h2></div>;
  }

  return (
    <div>
      <h1>My Collection</h1>
      
      <InventoryForm onSubmit={handleAdd} />

      {inventory.length === 0 ? (
        <div className="empty-state">
          <h2>No items in inventory yet</h2>
          <p>Add your first model to get started!</p>
        </div>
      ) : (
        <div className="grid">
          {inventory.map(item => (
            <div key={item.id} className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">{item.name}</div>
                  <div className="card-subtitle">
                    <span className="faction-badge">{item.faction}</span>
                  </div>
                </div>
              </div>

              <div className="stats">
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Quantity:</strong> {item.quantity}
                </div>
                
                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Painted:</strong> {item.painted}/{item.quantity}
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${(item.painted / item.quantity) * 100}%`
                      }}
                    >
                      {item.quantity > 0 ? `${Math.round((item.painted / item.quantity) * 100)}%` : '0%'}
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '0.5rem' }}>
                  <strong>Assembled:</strong> {item.assembled}/{item.quantity}
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${(item.assembled / item.quantity) * 100}%`
                      }}
                    >
                      {item.quantity > 0 ? `${Math.round((item.assembled / item.quantity) * 100)}%` : '0%'}
                    </div>
                  </div>
                </div>

                {item.notes && (
                  <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(220, 47, 2, 0.1)', borderRadius: '4px' }}>
                    <strong>Notes:</strong> {item.notes}
                  </div>
                )}
              </div>

              <div className="button-group" style={{ marginTop: '1rem' }}>
                <button className="btn btn-danger btn-small" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Inventory;
