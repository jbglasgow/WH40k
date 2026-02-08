const { v4: uuidv4 } = require('uuid');
const { query } = require('../db/connection');

const getModels = async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM models ORDER BY faction, name'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching models:', error);
    res.status(500).json({ error: 'Failed to fetch models' });
  }
};

const getModelById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await query(
      'SELECT * FROM models WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Model not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching model:', error);
    res.status(500).json({ error: 'Failed to fetch model' });
  }
};

const searchModels = async (req, res) => {
  try {
    const { q, faction, type } = req.query;
    let sql = 'SELECT * FROM models WHERE 1=1';
    const params = [];

    if (q) {
      sql += ' AND (name ILIKE $' + (params.length + 1) + ' OR description ILIKE $' + (params.length + 1) + ')';
      params.push(`%${q}%`);
    }

    if (faction) {
      sql += ' AND faction = $' + (params.length + 1);
      params.push(faction);
    }

    if (type) {
      sql += ' AND type = $' + (params.length + 1);
      params.push(type);
    }

    sql += ' ORDER BY faction, name';

    const result = await query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error searching models:', error);
    res.status(500).json({ error: 'Failed to search models' });
  }
};

const createModel = async (req, res) => {
  try {
    const { name, faction, type, points_value, description, image_url } = req.body;
    const id = uuidv4();

    const result = await query(
      'INSERT INTO models (id, name, faction, type, points_value, description, image_url) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [id, name, faction, type, points_value || null, description || null, image_url || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating model:', error);
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Model with this name already exists' });
    }
    res.status(500).json({ error: 'Failed to create model' });
  }
};

const updateModel = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, faction, type, points_value, description, image_url } = req.body;

    const result = await query(
      'UPDATE models SET name = COALESCE($1, name), faction = COALESCE($2, faction), type = COALESCE($3, type), points_value = COALESCE($4, points_value), description = COALESCE($5, description), image_url = COALESCE($6, image_url), updated_at = CURRENT_TIMESTAMP WHERE id = $7 RETURNING *',
      [name, faction, type, points_value, description, image_url, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Model not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating model:', error);
    res.status(500).json({ error: 'Failed to update model' });
  }
};

module.exports = {
  getModels,
  getModelById,
  searchModels,
  createModel,
  updateModel,
};
