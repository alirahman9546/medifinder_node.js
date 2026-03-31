const express = require('express');
const router = express.Router();
const MedicalStore = require('../models/MedicalStore');

// GET all stores / search by city
router.get('/', async (req, res) => {
  try {
    const { city, search } = req.query;
    let query = {};
    if (city) query.city = { $regex: city, $options: 'i' };
    if (search) query.name = { $regex: search, $options: 'i' };
    const stores = await MedicalStore.find(query).populate('medicines');
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET stores that have a specific medicine
router.get('/by-medicine/:medicineId', async (req, res) => {
  try {
    const stores = await MedicalStore.find({ medicines: req.params.medicineId }).populate('medicines');
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;