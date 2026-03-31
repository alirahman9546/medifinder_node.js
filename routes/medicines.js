const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');

// GET all medicines / search
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    let query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (category) query.category = category;
    const medicines = await Medicine.find(query);
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET categories
router.get('/categories', async (req, res) => {
  try {
    const cats = await Medicine.distinct('category');
    res.json(cats);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;