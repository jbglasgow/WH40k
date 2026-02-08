const { v4: uuidv4 } = require('uuid');
const { query } = require('../db/connection');

const getInventory = async (req, res) => {
  try {
    const result = await query(
      `SELECT i.*, m.name, m.faction, m.type, m.points_value 
       FROM inventory i
       JOIN models m ON i.model_id = m.id
       ORDER BY m.faction, m.name`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
};

const getInventoryStats = async (req, res) => {
  try {
    const result = await query(
      `SELECT 
         COUNT(DISTINCT model_id) as total_models,
         SUM(quantity) as total_units,
         SUM(painted) as total_painted,
         SUM(assembled) as total_assembled,
         SUM(primed) as total_primed
       FROM inventory`
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching inventory stats:', error);
    res.status(500).json({ error: 'Failed to fetch inventory stats' });
  }
};

const addToInventory = async (req, res) => {
  try {
    const { model_id, quantity, painted = 0, assembled = 0, primed = 0, notes } = req.body;
    const id = uuidv4();

    // Check if model exists
    const modelCheck = await query('SELECT id FROM models WHERE id = $1', [model_id]);
    if (modelCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Model not found' });
    }

    // Check if inventory entry already exists
    const existingCheck = await query(
      'SELECT id FROM inventory WHERE model_id = $1',
      [model_id]
    );

    if (existingCheck.rows.length > 0) {
      return res.status(400).json({ error: 'Model already in inventory. Use update instead.' });
    }

    const result = await query(
      'INSERT INTO inventory (id, model_id, quantity, painted, assembled, primed, notes) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [id, model_id, quantity, painted, assembled, primed, notes || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding to inventory:', error);
    res.status(500).json({ error: 'Failed to add to inventory' });
  }
};

const updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, painted, assembled, primed, notes } = req.body;

    const result = await query(
      `UPDATE inventory 
       SET quantity = COALESCE($1, quantity),
           painted = COALESCE($2, painted),
           assembled = COALESCE($3, assembled),
           primed = COALESCE($4, primed),
           notes = COALESCE($5, notes),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [quantity, painted, assembled, primed, notes, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Inventory entry not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating inventory:', error);
    res.status(500).json({ error: 'Failed to update inventory' });
  }
};

const deleteFromInventory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await query(
      'DELETE FROM inventory WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Inventory entry not found' });
    }

    res.json({ message: 'Inventory entry deleted' });
  } catch (error) {
    console.error('Error deleting inventory:', error);
    res.status(500).json({ error: 'Failed to delete inventory entry' });
  }
};

module.exports = {
  getInventory,
  getInventoryStats,
  addToInventory,
  updateInventory,
  deleteFromInventory,
};
