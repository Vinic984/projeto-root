const express = require('express');
const router = express.Router();
const { getAll, createItem, updateItem, deleteItem } = require('../itemsController');

router.get('/', getAll);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

module.exports = router;
