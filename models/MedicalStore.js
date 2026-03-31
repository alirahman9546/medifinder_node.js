const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  phone: { type: String },
  openTime: { type: String, default: '9:00 AM' },
  closeTime: { type: String, default: '9:00 PM' },
  isOpen24Hours: { type: Boolean, default: false },
  rating: { type: Number, default: 4.0 },
  distance: { type: String },
  medicines: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' }]
});

module.exports = mongoose.model('MedicalStore', storeSchema);