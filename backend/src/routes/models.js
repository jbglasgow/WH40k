const express = require('express');
const router = express.Router();
const {
  getModels,
  getModelById,
  searchModels,
  createModel,
  updateModel,
} = require('../controllers/models');

router.get('/', getModels);
router.get('/search', searchModels);
router.get('/:id', getModelById);
router.post('/', createModel);
router.put('/:id', updateModel);

module.exports = router;
