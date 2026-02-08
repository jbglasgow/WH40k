const express = require('express');
const router = express.Router();
const {
  getInventory,
  getInventoryStats,
  addToInventory,
  updateInventory,
  deleteFromInventory,
} = require('../controllers/inventory');

router.get('/', getInventory);
router.get('/stats', getInventoryStats);
router.post('/', addToInventory);
router.put('/:id', updateInventory);
router.delete('/:id', deleteFromInventory);

module.exports = router;
