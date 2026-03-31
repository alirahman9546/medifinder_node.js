const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  manufacturer: { type: String },
  requiresPrescription: { type: Boolean, default: false },
  inStock: { type: Boolean, default: true },
  image: { type: String, default: '💊' }
});

module.exports = mongoose.model('Medicine', medicineSchema);